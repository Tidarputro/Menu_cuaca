// Jalankan dengan: npm test
const test = require("node:test");
const assert = require("node:assert");
const MENU = require("../js/menu-data.js");
const { KATEGORI_CUACA, tentukanKategori, rekomendasikan } = require("../js/rekomendasi.js");

test("kode cuaca WMO dipetakan ke kategori yang benar", () => {
  assert.strictEqual(tentukanKategori(95, 27), "badai");
  assert.strictEqual(tentukanKategori(63, 26), "hujan");
  assert.strictEqual(tentukanKategori(81, 30), "hujan");
  assert.strictEqual(tentukanKategori(0, 33), "panas");
  assert.strictEqual(tentukanKategori(0, 28), "cerah");
  assert.strictEqual(tentukanKategori(3, 27), "berawan");
  assert.strictEqual(tentukanKategori(2, 18), "dingin");
  assert.strictEqual(tentukanKategori(71, 0), "dingin");
});

test("setiap kategori cuaca menghasilkan tepat 3 menu berbeda", () => {
  for (const kat of Object.keys(KATEGORI_CUACA)) {
    for (let i = 0; i < 20; i++) {
      const hasil = rekomendasikan(MENU, kat, 3);
      assert.strictEqual(hasil.length, 3, kat);
      assert.strictEqual(new Set(hasil.map((m) => m.id)).size, 3, kat);
    }
  }
});

test("rekomendasi hanya berisi menu yang cocok (skor >= 2)", () => {
  for (const kat of Object.keys(KATEGORI_CUACA)) {
    for (let i = 0; i < 20; i++) {
      rekomendasikan(MENU, kat, 3).forEach((m) => assert.ok(m.cuaca[kat] >= 2, `${m.nama} @ ${kat}`));
    }
  }
});

test("saat hujan tidak merekomendasikan minuman es", () => {
  const hasil = rekomendasikan(MENU, "hujan", 3);
  hasil.forEach((m) => assert.notStrictEqual(m.kategori, "Kopi Dingin"));
});

test("kategori cuaca tak dikenal ditolak", () => {
  assert.throws(() => rekomendasikan(MENU, "salju-ungu", 3));
});
