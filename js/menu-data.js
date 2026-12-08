/*
 * Data menu DUMMY Kedai Kopi Senja.
 * Semua nama, harga, dan deskripsi di sini adalah contoh, silakan ganti
 * dengan menu asli kapan saja.
 *
 * Field `cuaca` berisi skor kecocokan 0–3 untuk tiap kategori cuaca:
 *   panas, cerah, berawan, hujan, badai, dingin
 * Semakin tinggi skornya, semakin cocok menu itu untuk cuaca tersebut.
 */
var MENU_KEDAI = [
  {
    id: "es-kopi-susu-senja",
    nama: "Es Kopi Susu Senja",
    kategori: "Kopi Dingin",
    harga: 22000,
    emoji: "🧋",
    deskripsi: "Espresso, susu segar, dan gula aren. Andalan kedai.",
    cuaca: { panas: 3, cerah: 3, berawan: 2, hujan: 0, badai: 0, dingin: 0 }
  },
  {
    id: "cold-brew-jeruk",
    nama: "Cold Brew Jeruk Kintamani",
    kategori: "Kopi Dingin",
    harga: 28000,
    emoji: "🍊",
    deskripsi: "Cold brew 18 jam dengan perasan jeruk segar.",
    cuaca: { panas: 3, cerah: 2, berawan: 1, hujan: 0, badai: 0, dingin: 0 }
  },
  {
    id: "kopi-tonik",
    nama: "Kopi Tonik Lemon",
    kategori: "Kopi Dingin",
    harga: 27000,
    emoji: "🫧",
    deskripsi: "Espresso di atas air tonik dan irisan lemon. Segar dan sedikit pahit.",
    cuaca: { panas: 3, cerah: 3, berawan: 1, hujan: 0, badai: 0, dingin: 0 }
  },
  {
    id: "es-teh-rosella",
    nama: "Es Teh Rosella Madu",
    kategori: "Non-Kopi",
    harga: 18000,
    emoji: "🌺",
    deskripsi: "Teh bunga rosella, madu hutan, dan es batu.",
    cuaca: { panas: 3, cerah: 2, berawan: 1, hujan: 0, badai: 0, dingin: 0 }
  },
  {
    id: "affogato",
    nama: "Affogato Vanila",
    kategori: "Dessert",
    harga: 30000,
    emoji: "🍨",
    deskripsi: "Satu scoop es krim vanila yang disiram espresso panas.",
    cuaca: { panas: 2, cerah: 3, berawan: 2, hujan: 0, badai: 0, dingin: 0 }
  },
  {
    id: "kopi-tubruk",
    nama: "Kopi Tubruk Gayo",
    kategori: "Kopi Panas",
    harga: 15000,
    emoji: "☕",
    deskripsi: "Kopi tubruk klasik dari biji Gayo, diseduh dengan gula batu.",
    cuaca: { panas: 0, cerah: 1, berawan: 2, hujan: 3, badai: 2, dingin: 3 }
  },
  {
    id: "cappuccino",
    nama: "Cappuccino Senja",
    kategori: "Kopi Panas",
    harga: 25000,
    emoji: "🥛",
    deskripsi: "Espresso dengan busa susu tebal dan taburan kayu manis.",
    cuaca: { panas: 0, cerah: 1, berawan: 3, hujan: 2, badai: 1, dingin: 2 }
  },
  {
    id: "v60",
    nama: "Manual Brew V60",
    kategori: "Kopi Panas",
    harga: 26000,
    emoji: "🫖",
    deskripsi: "Seduh manual biji single origin pilihan hari ini.",
    cuaca: { panas: 0, cerah: 2, berawan: 3, hujan: 1, badai: 0, dingin: 1 }
  },
  {
    id: "wedang-jahe",
    nama: "Kopi Jahe Rempah",
    kategori: "Kopi Panas",
    harga: 20000,
    emoji: "🫚",
    deskripsi: "Kopi hitam dengan jahe bakar, serai, dan kayu manis. Menghangatkan badan.",
    cuaca: { panas: 0, cerah: 0, berawan: 1, hujan: 3, badai: 3, dingin: 3 }
  },
  {
    id: "coklat-panas",
    nama: "Cokelat Panas Marshmallow",
    kategori: "Non-Kopi",
    harga: 24000,
    emoji: "🍫",
    deskripsi: "Cokelat pekat dengan marshmallow panggang di atasnya.",
    cuaca: { panas: 0, cerah: 0, berawan: 1, hujan: 3, badai: 3, dingin: 3 }
  },
  {
    id: "teh-tarik",
    nama: "Teh Tarik Panas",
    kategori: "Non-Kopi",
    harga: 17000,
    emoji: "🍵",
    deskripsi: "Teh hitam dan susu kental manis yang ditarik sampai berbusa.",
    cuaca: { panas: 0, cerah: 1, berawan: 2, hujan: 2, badai: 1, dingin: 2 }
  },
  {
    id: "matcha-latte",
    nama: "Matcha Latte",
    kategori: "Non-Kopi",
    harga: 26000,
    emoji: "🍃",
    deskripsi: "Matcha Jepang dan susu, bisa panas atau dingin.",
    cuaca: { panas: 2, cerah: 2, berawan: 3, hujan: 1, badai: 0, dingin: 1 }
  },
  {
    id: "pisang-goreng",
    nama: "Pisang Goreng Keju",
    kategori: "Camilan",
    harga: 18000,
    emoji: "🍌",
    deskripsi: "Pisang kepok goreng renyah dengan parutan keju dan susu.",
    cuaca: { panas: 0, cerah: 1, berawan: 2, hujan: 3, badai: 2, dingin: 2 }
  },
  {
    id: "indomie-telur",
    nama: "Mi Kuah Telur Senja",
    kategori: "Makanan",
    harga: 20000,
    emoji: "🍜",
    deskripsi: "Mi kuah pedas dengan telur, sawi, dan cabai rawit.",
    cuaca: { panas: 0, cerah: 0, berawan: 1, hujan: 3, badai: 3, dingin: 3 }
  },
  {
    id: "roti-bakar",
    nama: "Roti Bakar Srikaya",
    kategori: "Camilan",
    harga: 16000,
    emoji: "🍞",
    deskripsi: "Roti tebal panggang dengan selai srikaya dan mentega.",
    cuaca: { panas: 1, cerah: 2, berawan: 3, hujan: 2, badai: 1, dingin: 1 }
  },
  {
    id: "croissant",
    nama: "Croissant Mentega",
    kategori: "Camilan",
    harga: 22000,
    emoji: "🥐",
    deskripsi: "Croissant renyah yang dipanggang tiap pagi.",
    cuaca: { panas: 1, cerah: 3, berawan: 2, hujan: 1, badai: 0, dingin: 1 }
  },
  {
    id: "salad-buah",
    nama: "Salad Buah Yoghurt",
    kategori: "Dessert",
    harga: 21000,
    emoji: "🍓",
    deskripsi: "Potongan buah segar dengan yoghurt dan granola.",
    cuaca: { panas: 3, cerah: 3, berawan: 1, hujan: 0, badai: 0, dingin: 0 }
  },
  {
    id: "wedang-ronde",
    nama: "Wedang Ronde",
    kategori: "Non-Kopi",
    harga: 19000,
    emoji: "🥣",
    deskripsi: "Bola ketan isi kacang dalam kuah jahe hangat.",
    cuaca: { panas: 0, cerah: 0, berawan: 1, hujan: 2, badai: 3, dingin: 3 }
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = MENU_KEDAI;
}
