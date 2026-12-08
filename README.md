# Kedai Kopi Senja — Menu Sesuai Cuaca

Aplikasi web sederhana yang menampilkan **3 rekomendasi menu** Kedai Kopi Senja
berdasarkan cuaca saat ini di lokasi pengunjung.

> Semua menu di aplikasi ini adalah **data dummy** (contoh). Ganti dengan menu
> asli di `js/menu-data.js`.

## Cara kerja

1. Browser meminta izin lokasi. Kalau ditolak, dipakai lokasi bawaan (Jakarta).
2. Cuaca saat ini diambil dari [Open-Meteo](https://open-meteo.com/) (gratis, tanpa API key).
3. Kode cuaca dan suhu diubah jadi salah satu kategori:
   `panas`, `cerah`, `berawan`, `hujan`, `badai`, `dingin`.
4. Setiap menu punya skor kecocokan 0–3 per kategori cuaca. Tiga menu dengan skor
   tertinggi dipilih, diusahakan dari kategori menu yang berbeda (misalnya satu kopi,
   satu non-kopi, satu camilan). Tombol **Acak lagi** memberi kombinasi lain.
5. Cuaca juga bisa dipilih manual lewat dropdown, berguna kalau internet mati
   atau untuk mencoba-coba.

| Kategori | Aturan                                    |
|----------|-------------------------------------------|
| badai    | kode WMO 95–99 (badai petir)              |
| hujan    | kode WMO 51–67, 80–82 (gerimis/hujan)     |
| dingin   | salju, atau suhu di bawah 22°C            |
| panas    | suhu 31°C ke atas                         |
| cerah    | langit cerah (kode 0–1)                   |
| berawan  | selain di atas (berawan, berkabut)        |

## Struktur

```
index.html              halaman utama
css/style.css           tampilan (warna langit berubah mengikuti cuaca)
js/menu-data.js         data menu dummy + skor cuaca
js/rekomendasi.js       logika kategori cuaca & pemilihan 3 menu
js/app.js               ambil lokasi/cuaca & tampilkan ke halaman
tests/                  tes logika rekomendasi
```

## Menjalankan secara lokal

Tidak perlu build. Cukup buka `index.html` di browser, atau jalankan server lokal
(disarankan supaya izin lokasi bekerja):

```bash
npm start
```

lalu buka http://localhost:8080.

## Tes

```bash
npm test
```

## Mengganti menu

Edit `js/menu-data.js`. Tiap item:

```js
{
  id: "es-kopi-susu-senja",
  nama: "Es Kopi Susu Senja",
  kategori: "Kopi Dingin",
  harga: 22000,
  emoji: "🧋",
  deskripsi: "Espresso, susu segar, dan gula aren.",
  cuaca: { panas: 3, cerah: 3, berawan: 2, hujan: 0, badai: 0, dingin: 0 }
}
```

Pastikan tiap kategori cuaca punya minimal 3 menu dengan skor 2 atau lebih,
lalu jalankan `npm test` untuk mengecek.
