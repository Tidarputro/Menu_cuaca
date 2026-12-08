/*
 * Logika rekomendasi menu berdasarkan cuaca.
 * Tidak bergantung pada DOM supaya bisa diuji dengan Node.
 */
(function (root) {
  var KATEGORI_CUACA = {
    panas: { label: "Panas Terik", ikon: "🔥", pesan: "Gerah banget! Yang dingin dan segar paling pas." },
    cerah: { label: "Cerah", ikon: "☀️", pesan: "Langit cerah, cocok buat ngopi santai di teras." },
    berawan: { label: "Berawan", ikon: "⛅", pesan: "Adem dan teduh, waktunya kopi yang pelan-pelan dinikmati." },
    hujan: { label: "Hujan", ikon: "🌧️", pesan: "Hujan di luar, hangatkan diri dulu di dalam." },
    badai: { label: "Badai", ikon: "⛈️", pesan: "Petir di luar. Tetap di kedai saja, ada yang hangat-hangat." },
    dingin: { label: "Dingin", ikon: "🌬️", pesan: "Udara dingin, butuh yang bikin badan hangat." }
  };

  /**
   * Ubah kode cuaca WMO (dipakai Open-Meteo) dan suhu (°C) menjadi
   * salah satu kategori di KATEGORI_CUACA.
   */
  function tentukanKategori(kodeWmo, suhu) {
    var kode = Number(kodeWmo);
    var t = Number(suhu);

    if (kode >= 95) return "badai";
    if ((kode >= 51 && kode <= 67) || (kode >= 80 && kode <= 82)) return "hujan";
    if ((kode >= 71 && kode <= 77) || kode === 85 || kode === 86) return "dingin";
    if (!isNaN(t) && t < 22) return "dingin";
    if (!isNaN(t) && t >= 31) return "panas";
    if (kode === 0 || kode === 1) return "cerah";
    return "berawan";
  }

  /**
   * Pilih `jumlah` menu terbaik untuk kategori cuaca.
   * Urutan: skor tertinggi dulu, seri diacak, dan diusahakan kategori menu
   * berbeda-beda supaya rekomendasinya tidak isinya kopi semua.
   *
   * @param {Array} menu daftar menu
   * @param {string} kategoriCuaca kunci dari KATEGORI_CUACA
   * @param {number} [jumlah=3]
   * @param {function} [acak=Math.random] sumber angka acak (untuk pengujian)
   */
  function rekomendasikan(menu, kategoriCuaca, jumlah, acak) {
    jumlah = jumlah || 3;
    acak = acak || Math.random;

    if (!KATEGORI_CUACA[kategoriCuaca]) {
      throw new Error("Kategori cuaca tidak dikenal: " + kategoriCuaca);
    }

    var kandidat = menu
      .map(function (item) {
        return { item: item, skor: item.cuaca[kategoriCuaca] || 0, undian: acak() };
      })
      .filter(function (k) { return k.skor > 0; })
      .sort(function (a, b) { return b.skor - a.skor || a.undian - b.undian; });

    var terpilih = [];
    var kategoriDipakai = {};

    // Putaran 1: ambil yang cocok (skor >= 2) dengan kategori menu berbeda.
    kandidat.forEach(function (k) {
      if (terpilih.length < jumlah && k.skor >= 2 && !kategoriDipakai[k.item.kategori]) {
        terpilih.push(k);
        kategoriDipakai[k.item.kategori] = true;
      }
    });

    // Putaran 2: kalau masih kurang, isi dengan sisa skor tertinggi.
    kandidat.forEach(function (k) {
      if (terpilih.length < jumlah && terpilih.indexOf(k) === -1) {
        terpilih.push(k);
      }
    });

    return terpilih
      .sort(function (a, b) { return b.skor - a.skor || a.undian - b.undian; })
      .map(function (k) { return k.item; });
  }

  var api = {
    KATEGORI_CUACA: KATEGORI_CUACA,
    tentukanKategori: tentukanKategori,
    rekomendasikan: rekomendasikan
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.Rekomendasi = api;
  }
})(this);
