// Memuat berkas soal persis seperti index.html, lalu menyediakan alat periksa.
const fs = require('fs'), path = require('path');
const akar = path.join(__dirname, '..'), baca = f => fs.readFileSync(path.join(akar, f), 'utf8');
const berkas = [...baca('index.html').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const { BANK, VARIASI, TRIK, buatVariasi } = new Function(berkas.filter(f => f !== 'js/app.js').map(baca).join('\n') + ';return { BANK, VARIASI, TRIK, buatVariasi }')();
// sama dengan hash() dan rng() di app.js
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const rng = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const T = o => typeof o === 'string' ? o.split('|')[0] : JSON.stringify(o); // teks pilihan tanpa catatan
const perm = a => a.length < 2 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
let masalah = 0;
const salah = (...a) => { masalah++; process.exitCode = 1; if (masalah <= 25) console.log('X', ...a); };
process.on('exit', () => console.log(masalah ? `${masalah} masalah` : 'lolos'));
module.exports = { BANK, VARIASI, TRIK, baca, berkas, T, perm, salah, variasi: id => buatVariasi(id, rng, hash), Q: Object.fromEntries(BANK.map(q => [q.id, q])) };
