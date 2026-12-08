/* Menghubungkan data menu, cuaca, dan tampilan. */
(function () {
  var R = window.Rekomendasi;
  var LOKASI_BAWAAN = { lat: -6.2, lon: 106.8167, nama: "Jakarta" };

  var el = {
    ikon: document.getElementById("cuaca-ikon"),
    label: document.getElementById("cuaca-label"),
    detail: document.getElementById("cuaca-detail"),
    pesan: document.getElementById("pesan-cuaca"),
    daftar: document.getElementById("daftar-rekomendasi"),
    lengkap: document.getElementById("menu-lengkap"),
    btnLokasi: document.getElementById("btn-lokasi"),
    btnAcak: document.getElementById("btn-acak"),
    pilih: document.getElementById("pilih-cuaca")
  };

  var state = { kategori: null, kategoriOtomatis: null };

  function rupiah(n) {
    return "Rp" + n.toLocaleString("id-ID");
  }

  function buatElemen(tag, kelas, teks) {
    var e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (teks != null) e.textContent = teks;
    return e;
  }

  function tampilkanRekomendasi() {
    if (!state.kategori) return;
    var info = R.KATEGORI_CUACA[state.kategori];
    el.pesan.textContent = info.ikon + " " + info.pesan;

    var hasil = R.rekomendasikan(MENU_KEDAI, state.kategori, 3);
    el.daftar.innerHTML = "";
    hasil.forEach(function (item) {
      var li = buatElemen("li", "kartu");
      li.appendChild(buatElemen("div", "kartu__emoji", item.emoji));
      var isi = buatElemen("div", "kartu__isi");
      isi.appendChild(buatElemen("span", "kartu__kategori", item.kategori));
      isi.appendChild(buatElemen("h3", "kartu__nama", item.nama));
      isi.appendChild(buatElemen("p", "kartu__desk", item.deskripsi));
      isi.appendChild(buatElemen("p", "kartu__harga", rupiah(item.harga)));
      li.appendChild(isi);
      el.daftar.appendChild(li);
    });
    el.btnAcak.disabled = false;
  }

  function tampilkanMenuLengkap() {
    var grup = {};
    MENU_KEDAI.forEach(function (item) {
      (grup[item.kategori] = grup[item.kategori] || []).push(item);
    });
    Object.keys(grup).forEach(function (kat) {
      var blok = buatElemen("div", "grup");
      blok.appendChild(buatElemen("h3", "grup__judul", kat));
      var ul = buatElemen("ul", "grup__list");
      grup[kat].forEach(function (item) {
        var li = buatElemen("li", "baris");
        li.appendChild(buatElemen("span", "baris__nama", item.emoji + " " + item.nama));
        li.appendChild(buatElemen("span", "baris__titik"));
        li.appendChild(buatElemen("span", "baris__harga", rupiah(item.harga)));
        ul.appendChild(li);
      });
      blok.appendChild(ul);
      el.lengkap.appendChild(blok);
    });
  }

  function setCuaca(kategori, detail) {
    state.kategori = kategori;
    var info = R.KATEGORI_CUACA[kategori];
    el.ikon.textContent = info.ikon;
    el.label.textContent = info.label;
    el.detail.textContent = detail;
    document.body.dataset.cuaca = kategori;
    tampilkanRekomendasi();
  }

  function ambilCuaca(lat, lon, namaTempat) {
    el.label.textContent = "Mengecek cuaca…";
    var url =
      "https://api.open-meteo.com/v1/forecast?latitude=" + lat +
      "&longitude=" + lon + "&current=temperature_2m,weather_code&timezone=auto";

    return fetch(url)
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        var suhu = data.current.temperature_2m;
        var kode = data.current.weather_code;
        var kategori = R.tentukanKategori(kode, suhu);
        state.kategoriOtomatis = kategori;
        if (!el.pilih.value) {
          setCuaca(kategori, Math.round(suhu) + "°C di " + namaTempat);
        }
      })
      .catch(function () {
        state.kategoriOtomatis = "cerah";
        if (!el.pilih.value) {
          setCuaca("cerah", "Gagal mengambil data cuaca. Pilih cuaca secara manual di samping.");
        }
      });
  }

  function pakaiLokasi() {
    if (!navigator.geolocation) {
      ambilCuaca(LOKASI_BAWAAN.lat, LOKASI_BAWAAN.lon, LOKASI_BAWAAN.nama);
      return;
    }
    el.label.textContent = "Mencari lokasimu…";
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        ambilCuaca(pos.coords.latitude.toFixed(3), pos.coords.longitude.toFixed(3), "lokasimu");
      },
      function () {
        ambilCuaca(LOKASI_BAWAAN.lat, LOKASI_BAWAAN.lon, LOKASI_BAWAAN.nama + " (lokasi tidak diizinkan)");
      },
      { timeout: 8000, maximumAge: 600000 }
    );
  }

  // Isi pilihan cuaca manual.
  Object.keys(R.KATEGORI_CUACA).forEach(function (kunci) {
    var info = R.KATEGORI_CUACA[kunci];
    var opt = document.createElement("option");
    opt.value = kunci;
    opt.textContent = info.ikon + " " + info.label;
    el.pilih.appendChild(opt);
  });

  el.pilih.addEventListener("change", function () {
    if (el.pilih.value) {
      setCuaca(el.pilih.value, "Dipilih manual");
    } else if (state.kategoriOtomatis) {
      setCuaca(state.kategoriOtomatis, "Kembali ke cuaca otomatis");
    } else {
      pakaiLokasi();
    }
  });

  el.btnLokasi.addEventListener("click", function () {
    el.pilih.value = "";
    pakaiLokasi();
  });

  el.btnAcak.addEventListener("click", tampilkanRekomendasi);

  tampilkanMenuLengkap();
  pakaiLokasi();
})();
