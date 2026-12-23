// Bentuk data: id unik, lima pilihan berbeda, catatan benar, tidak ada soal kembar.
const { BANK, VARIASI, TRIK, baca, berkas, T, salah } = require('./muat');
const id = new Set(), soal = new Map();
for (const q of BANK) {
  if (id.has(q.id)) salah('id kembar', q.id); id.add(q.id);
  const s = JSON.stringify(q.q), umum = /Manakah gambar|Kalimat|Kelompok kata|Penulisan|Simpulan yang/.test(s), k = s + (umum ? JSON.stringify(q.o.map(T).sort()) : '');
  if (soal.has(k)) salah('soal kembar', q.id, soal.get(k)); soal.set(k, q.id);
  if (!q.x || !q.t || q.o.length !== 5 || new Set(q.o.map(T)).size !== 5) salah('struktur', q.id);
  if (/undefined|NaN|\|\|/.test(JSON.stringify(q))) salah('teks rusak', q.id);
  if (typeof q.o[0] === 'string') {
    if (q.o[0].includes('|')) salah('kunci tidak boleh punya catatan', q.id);
    if (q.o.some(o => o.split('|').length > 2 || o.endsWith('|') || /\d\.\d{4,}/.test(o))) salah('penulisan pilihan', q.id, q.o);
  }
}
if (new Set(VARIASI.map(v => v.id)).size !== VARIASI.length) salah('id templat kembar');
const materi = new Set(BANK.map(q => q.tes + '|' + q.sub));
VARIASI.forEach(v => { if (!materi.has(v.tes + '|' + v.sub)) salah('materi templat tidak dikenal', v.id); });
TRIK.forEach(t => { if (!materi.has(t[0] + '|' + t[1]) || t.length !== 7) salah('trik', t[2]); });
baca('js/app.js').match(/const JEBAK = \[(.*?)\]/)[1].match(/\w+/g).forEach(i => { if (!id.has(i)) salah('soal jebakan di beranda tidak ada', i); });
berkas.forEach(baca);
console.log(`${BANK.length} soal tetap, ${VARIASI.length} templat variasi`);
