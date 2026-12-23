// Dimuat paling awal: wadah soal, wadah templat variasi, dan pembantu yang dipakai bersama.

/* ---------- wadah soal ---------- */
const BANK = [];
const tambah = (tes, sub, daftar) => daftar.forEach(([id, q, o, x, t]) => BANK.push({ id, tes, sub, q, o, x, t }));

/* ---------- wadah variasi ---------- */
// Setiap templat menghasilkan soal dengan angka, nama, atau susunan berbeda.
// buat(R) mengembalikan [pertanyaan, [benar, ...pengecoh], pembahasan, trik], atau null jika angka acaknya
// tidak cocok lalu diulang. R adalah alat acak berbenih, jadi benih yang sama selalu menghasilkan soal yang sama.
const VARIASI = [];
const templat = (id, tes, sub, buat) => VARIASI.push({ id: 'v.' + id, tes, sub, buat });
const alat = acak => {
  const ri = (a, b) => a + Math.floor(acak() * (b - a + 1));
  const kocok = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  return { ri, kocok, satu: a => a[ri(0, a.length - 1)] };
};
// Bentuk soal lengkap dari id "v.nama.benih"
const buatVariasi = (id, rng, hash) => {
  const [, nama, benih = '0'] = id.split('.'), t = VARIASI.find(v => v.id === 'v.' + nama);
  if (!t) return undefined;
  for (let k = 0; k < 200; k++) { const h = t.buat(alat(rng(hash(nama + benih + '#' + k)))); if (h && h[1]) return { id, tes: t.tes, sub: t.sub, q: h[0], o: h[1], x: h[2], t: h[3] }; }
};

/* ---------- pembantu angka dan teks ---------- */
const FORMAT_ANGKA = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });
const angka = n => FORMAT_ANGKA.format(n);
const rp = n => 'Rp' + angka(n);
const jamTeks = v => { const m = Math.round(v * 60); return String(Math.floor(m / 60) % 24).padStart(2, '0') + '.' + String(m % 60).padStart(2, '0'); };
const Besar = s => s[0].toUpperCase() + s.slice(1);
const NAMA_ORANG = ['Adi', 'Bima', 'Citra', 'Dewi', 'Eko', 'Fitri', 'Gilang', 'Hani', 'Intan', 'Joko', 'Kartika', 'Lukman', 'Maya', 'Nanda', 'Putri', 'Rizal', 'Sari', 'Tono', 'Wulan', 'Yusuf'];
// Susun lima pilihan unik. kandidat: [nilai, catatan]; sisanya diisi angka di sekitar jawaban.
const lima = (benar, kandidat = [], fmt = angka, langkah = 1) => {
  const ada = new Set([fmt(benar)]), o = [fmt(benar)];
  const coba = (v, c) => { const t = fmt(v); if (o.length < 5 && v > 0 && !ada.has(t)) { ada.add(t); o.push(c ? t + '|' + c : t); } };
  kandidat.forEach(([v, c]) => coba(v, c));
  for (let k = 1; o.length < 5; k++) { coba(benar + k * langkah); coba(benar - k * langkah); }
  return o;
};

/* ---------- perbandingan kuantitatif ---------- */
const K = { '>': 'x > y', '<': 'x < y', '=': 'x = y', '?': 'Hubungan x dan y tidak dapat ditentukan', '2': 'x = 2y' };
const KURUT = Object.values(K);
const kuan = (kunci, catatan = {}) => [K[kunci], ...Object.keys(K).filter(k => k !== kunci).map(k => K[k] + (catatan[k] ? '|' + catatan[k] : ''))];

/* ---------- figural ---------- */
const FA = 'Gambar 1 berubah menjadi gambar 2. Dengan aturan yang sama, gambar 3 berubah menjadi …',
  FS = 'Gambar berikutnya adalah …',
  FB = 'Manakah gambar yang tidak sekelompok dengan yang lain?',
  FK = 'Gambar yang tepat untuk mengisi kotak kosong adalah …';
const ptr = r => ((r % 360) + 360) % 360;
