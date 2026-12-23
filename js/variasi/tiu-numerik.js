// Templat variasi TIU numerik. Pembantu dan aturan penulisannya ada di js/inti.js.

const bulat = n => Math.abs(n - Math.round(n)) < 1e-9;
const fpb = (a, b) => b ? fpb(b, a % b) : a;
const pecah = (a, b) => { const g = fpb(a, b); return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`; };
const satuan = s => v => angka(v) + ' ' + s;
const angkaD = n => n.toLocaleString('id-ID', { maximumFractionDigits: 4 });
const kuanAB = (x, y, c) => kuan(Math.abs(x - y) < 1e-9 ? '=' : x > y ? '>' : '<', c);

/* ---------- Berhitung ---------- */
templat('persen', 'TIU', 'Berhitung', R => {
  const [p, a, b] = R.satu([['12,5%', 1, 8], ['37,5%', 3, 8], ['62,5%', 5, 8], ['87,5%', 7, 8], ['16⅔%', 1, 6], ['83⅓%', 5, 6], ['66⅔%', 2, 3]]), k = R.ri(12, 60), n = b * k;
  return [`${p} × ${angka(n)} = …`, lima(a * k, [[(b - a) * k, `Ini ${angka(n)} dikurangi jawaban yang benar.`], [(a + 1) * k], [n / 10, 'Ini 10% saja.']], angka, k > 30 ? 4 : 2), `${p} = ${a}/${b}. ${angka(n)} ÷ ${b} = ${k}${a > 1 ? `, lalu ${k} × ${a} = ${angka(a * k)}` : ''}.`, `Ubah ${p} menjadi ${a}/${b}. Bagi dulu, baru kali, supaya angkanya tetap kecil.`];
});
templat('selisih', 'TIU', 'Berhitung', R => {
  const s = R.satu([50, 100, 200]), b = R.ri(Math.ceil(s * .1), Math.floor(s * .4)), a = s - b, h = s * (a - b);
  return [`${a}² − ${b}² = …`, lima(h, [[(a - b) ** 2, `Ini (${a} − ${b})², bukan selisih kuadratnya.`], [a * a, `Ini baru ${a}².`], [s * s, `Ini (${a} + ${b})².`]], angka, s), `(${a} + ${b})(${a} − ${b}) = ${s} × ${a - b} = ${angka(h)}.`, `Jumlahkan dulu: ${a} + ${b} = ${s}. Jika bulat, pakai a² − b² = (a + b)(a − b).`];
});
templat('operasi', 'TIU', 'Berhitung', R => {
  const b = R.ri(3, 9), k = R.ri(4, 12), a = b * k, c = R.ri(2, 6), d = R.ri(5, 15), e = R.ri(2, 9), h = k * c - d + e;
  return [`${a} ÷ ${b} × ${c} − ${d} + ${e} = …`, h > 0 ? lima(h, [[h - 2 * e, `${d} + ${e} dijumlahkan dulu, padahal kerjakan dari kiri.`]]) : null, `${a} ÷ ${b} = ${k}, ${k} × ${c} = ${k * c}, lalu ${k * c} − ${d} + ${e} = ${h}.`, 'Kali dan bagi setingkat, tambah dan kurang setingkat. Kerjakan yang setingkat dari kiri ke kanan.'];
});
templat('cepat', 'TIU', 'Berhitung', R => {
  const [m, d, z] = R.satu([[25, 4, 100], [125, 8, 1000]]), k = R.ri(6, 24), n = d * k, h = m * n;
  return [`${m} × ${n} = …`, lima(h, [[k * z * 10, 'Kelebihan satu nol.'], [k * z / 10, 'Kurang satu nol.']], angka, m * 2), `${n} ÷ ${d} = ${k}, lalu ${k} × ${angka(z)} = ${angka(h)}.`, `${m} = ${angka(z)} ÷ ${d}. Bagi ${d}, lalu tambahkan nolnya.`];
});
templat('kuadratlima', 'TIU', 'Berhitung', R => {
  const a = R.ri(2, 12), n = a * 10 + 5;
  return [`${n}² = …`, lima(n * n, [[a * a * 100 + 25, `Digit depannya dihitung ${a} × ${a}.`], [(a * (a + 1) + 1) * 100 + 25]], angka, 100), `${a} × ${a + 1} = ${a * (a + 1)}, lalu tempelkan 25: ${angka(n * n)}.`, 'Kuadrat bilangan berakhiran 5: angka depan × (angka depan + 1), lalu tempelkan 25.'];
});
templat('sebaran', 'TIU', 'Berhitung', R => {
  const a = R.ri(12, 48), z = R.satu([100, 50, 200]), b = R.ri(11, z - 11), t = R.satu([1, -1]), c = t > 0 ? z - b : b, b2 = t > 0 ? b : z + c, h = a * z;
  return [`${a} × ${b2} ${t > 0 ? '+' : '−'} ${a} × ${c} = …`, lima(h, [[a * Math.abs(t > 0 ? b2 - c : b2 + c), `Tanda di dalam kurungnya terbalik.`], [h + a], [h - a]], angka, a * 10), `${a} × (${b2} ${t > 0 ? '+' : '−'} ${c}) = ${a} × ${z} = ${angka(h)}.`, `Kedua suku memuat ${a}. Keluarkan, lalu hitung isi kurungnya yang ternyata bulat.`];
});
templat('persenbalik', 'TIU', 'Berhitung', R => {
  const p = R.satu([5, 15, 20, 25, 30, 35, 40, 45, 60, 75]), n = R.ri(4, 40) * 20, h = n * p / 100;
  return [`Jika ${p}% dari sebuah bilangan adalah ${angka(h)}, bilangan itu adalah …`, lima(n, [[h * p / 100, `Dikalikan ${p}%, padahal harus dibagi.`], [h * (100 + p) / 100, `Ditambah ${p}%.`], [h * 10, 'Ini jika persennya 10%.']], angka, 20), `${angka(h)} ÷ ${p}% = ${angka(h)} × 100 ÷ ${p} = ${angka(n)}.`, `Cari nilai 5% dulu: ${angka(h)} ÷ ${p / 5} = ${angka(h / (p / 5))}. Lalu kalikan 20.`];
});
templat('pecahandari', 'TIU', 'Berhitung', R => {
  const [a, b] = R.satu([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5]]), [c, d] = R.satu([[1, 3], [3, 4], [4, 5], [5, 6], [3, 8]]), n = b * d * R.ri(3, 15), h = n * a * c / (b * d);
  if (!bulat(n * c / d)) return null;
  return [`${a}/${b} dari ${c}/${d} dari ${angka(n)} adalah …`, lima(h, [[n * c / d, `Ini baru ${c}/${d} dari ${angka(n)}.`], [n * a / b, `Ini baru ${a}/${b} dari ${angka(n)}.`]], angka, Math.max(1, Math.round(h / 12))), `${c}/${d} × ${angka(n)} = ${angka(n * c / d)}, lalu × ${a}/${b} = ${angka(h)}.`, 'Kata “dari” berarti kali. Bagi dengan penyebutnya dulu supaya angkanya mengecil.'];
});
templat('operator', 'TIU', 'Berhitung', R => {
  const p = R.ri(2, 5), q = R.ri(1, 4), a = R.ri(2, 9), b = R.ri(2, 9), t = R.ri(0, 2); if (a === b) return null;
  const [r, f, u] = [[`${p}a + ${q === 1 ? "" : q}b`, (a, b) => p * a + q * b, `${p} × ${a} + ${q} × ${b}`], [`a² + ${q === 1 ? "" : q}b`, (a, b) => a * a + q * b, `${a * a} + ${q} × ${b}`], [`ab + ${p}`, (a, b) => a * b + p, `${a} × ${b} + ${p}`]][t], h = f(a, b);
  return [`Jika a ◇ b = ${r}, nilai ${a} ◇ ${b} adalah …`, lima(h, [[t < 2 ? f(b, a) : a * (b + p), t < 2 ? 'Nilai a dan b tertukar.' : `${b} + ${p} dijumlahkan lebih dulu.`], [a + b, 'Simbolnya dianggap penjumlahan biasa.'], [a * b, 'Simbolnya dianggap perkalian biasa.']]), `${u} = ${h}.`, `Tulis a = ${a} dan b = ${b} di samping rumus sebelum menghitung.`];
});
templat('jumlahasli', 'TIU', 'Berhitung', R => {
  const n = R.ri(2, 12) * 5, t = R.ri(0, 2), [q, h, x] = [[`1 + 2 + 3 + … + ${n}`, n * (n + 1) / 2, `${n} × ${n + 1} ÷ 2`], [`1 + 3 + 5 + … + ${2 * n - 1}`, n * n, `Ada ${n} bilangan ganjil, jadi ${n}²`], [`2 + 4 + 6 + … + ${2 * n}`, n * (n + 1), `${n} × ${n + 1}`]][t];
  return [`${q} = …`, lima(h, [[t === 0 ? n * n / 2 : t === 1 ? n * (n + 1) : n * n, 'Rumusnya tertukar dengan jenis deret lain.'], [h + n], [h - n]], angka, 5), `${x} = ${angka(h)}.`, ['Rumus: n(n + 1) ÷ 2.', 'Jumlah n bilangan ganjil pertama adalah n².', 'Jumlah n bilangan genap pertama adalah n(n + 1).'][t]];
});
templat('sisa', 'TIU', 'Berhitung', R => {
  const b = R.satu([7, 8, 9, 11, 12, 13]), k = R.ri(11, 60), s = R.ri(1, b - 1), n = b * k + s, l = R.kocok([...Array(b).keys()].filter(x => x && x !== s)).slice(0, 4);
  return [`Sisa pembagian ${angka(n)} oleh ${b} adalah …`, [String(s), ...l.map(String)], `${b} × ${k} = ${angka(b * k)}, jadi sisanya ${n} − ${b * k} = ${s}.`, `Kurangi dengan kelipatan ${b} yang mudah, misalnya ${b * 10}, sampai tersisa angka kecil.`];
});
templat('bagidesimal', 'TIU', 'Berhitung', R => {
  const [d, m] = R.satu([[.5, 2], [.25, 4], [.125, 8], [.2, 5], [.05, 20]]), n = R.ri(3, 30) / R.satu([1, 2]), h = n * m;
  return [`${angka(n)} ÷ ${angkaD(d)} = …`, lima(h, [[n * d, 'Dikalikan, bukan dibagi.'], [h * 10, 'Letak koma bergeser.'], [h / 10, 'Letak koma bergeser.']], angka, m), `Membagi dengan ${angkaD(d)} sama dengan mengalikan ${m}: ${angka(n)} × ${m} = ${angka(h)}.`, 'Hafalkan: ÷ 0,5 = × 2, ÷ 0,25 = × 4, ÷ 0,125 = × 8, ÷ 0,2 = × 5, ÷ 0,05 = × 20.'];
});
templat('linear', 'TIU', 'Berhitung', R => {
  const x = R.ri(2, 15), a = R.ri(4, 9), c = R.ri(1, a - 1), b = R.ri(2, 20), d = a * x - b - c * x; if (d === 0) return null;
  const s = d > 0 ? `+ ${d}` : `− ${-d}`;
  return [`Jika ${a}x − ${b} = ${c === 1 ? '' : c}x ${s}, nilai x adalah …`, lima(x, [[(b + d) / (a + c), 'Koefisien x dijumlahkan, padahal harus dikurangkan.'], [Math.abs(d - b) / (a - c), `Tanda ${b} saat pindah ruas keliru.`]]), `${a}x − ${c === 1 ? '' : c}x = ${b} ${s}, jadi ${a - c === 1 ? '' : a - c}x = ${b + d} dan x = ${x}.`, 'Kumpulkan x di sisi yang koefisiennya lebih besar. Setelah itu uji satu pilihan ke persamaan awal.'];
});
templat('fpbkpk', 'TIU', 'Berhitung', R => {
  const g = R.satu([4, 6, 8, 12, 15]), [m, n] = R.satu([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]), a = g * m, b = g * n, k = g * m * n, t = R.ri(0, 1);
  return [`${t ? 'Kelipatan persekutuan terkecil (KPK)' : 'Faktor persekutuan terbesar (FPB)'} dari ${a} dan ${b} adalah …`, lima(t ? k : g, [[t ? g : k, `Ini ${t ? 'FPB' : 'KPK'}-nya.`], [t ? a * b : g / 2, t ? 'Ini hasil kali keduanya, belum tentu yang terkecil.' : 'Ini faktor persekutuan, tetapi belum yang terbesar.'], [b - a === g ? g * 3 : b - a]], angka, t ? g : 1), t ? `Kelipatan ${b}: ${[1, 2, 3, 4, 5].slice(0, m).map(i => b * i).join(', ')}. Yang pertama habis dibagi ${a} adalah ${k}.` : `${a} = ${g} × ${m} dan ${b} = ${g} × ${n}. Faktor bersama terbesarnya ${g}.`, 'FPB × KPK selalu sama dengan hasil kali kedua bilangan. Jika satu sudah ketemu, yang lain tinggal dibagi.'];
});
templat('akarjumlah', 'TIU', 'Berhitung', R => {
  const a = R.ri(12, 48), b = R.ri(3, 9), t = R.satu([1, -1]), h = a + t * b;
  return [`√${angka(a * a)} ${t > 0 ? '+' : '−'} ∛${angka(b ** 3)} = …`, lima(h, [[a - t * b, 'Tandanya terbalik.'], [a, 'Ini baru akar kuadratnya.'], [h + 10], [h - 10]]), `√${angka(a * a)} = ${a} dan ∛${angka(b ** 3)} = ${b}. Hasilnya ${h}.`, `Apit dengan puluhan: ${Math.floor(a / 10) * 10}² = ${angka((Math.floor(a / 10) * 10) ** 2)}. Lalu cocokkan digit terakhirnya.`];
});

/* ---------- Deret ---------- */
templat('naik', 'TIU', 'Deret', R => {
  const d0 = R.ri(1, 6), t = R.ri(1, 5), s = [R.ri(2, 20)]; for (let i = 0; i < 6; i++) s.push(s[i] + d0 + t * i);
  const d = i => s[i + 1] - s[i];
  return [s.slice(0, 6).join(', ') + ', …', lima(s[6], [[s[5] + d(4), `Selisihnya dianggap tetap ${d(4)}.`], [s[6] + d(5) + t, 'Ini suku sesudahnya.']]), `Selisihnya ${[0, 1, 2, 3, 4].map(d).join(', ')}, jadi berikutnya ${d(5)}. ${s[5]} + ${d(5)} = ${s[6]}.`, `Selisih dari selisihnya tetap ${t}. Tulis dua baris selisih, lalu lanjutkan dari bawah.`];
});
templat('selang', 'TIU', 'Deret', R => {
  const a = R.ri(2, 12), b = R.ri(20, 40), p = R.ri(2, 7), q = -R.ri(1, 4), s = []; for (let i = 0; i < 4; i++) s.push(a + p * i, b + q * i);
  return [s.slice(0, 7).join(', ') + ', …', lima(s[7], [[s[6] + p, 'Ini lanjutan deret posisi ganjil.'], [s[5], 'Ini suku genap sebelumnya.']]), `Posisi ganjil: ${[0, 2, 4, 6].map(i => s[i]).join(', ')} (naik ${p}). Posisi genap: ${[1, 3, 5].map(i => s[i]).join(', ')} (turun ${-q}), lalu ${s[7]}.`, 'Angkanya naik turun, jadi baca dengan melompati satu angka. Suku ke-8 termasuk deret genap.'];
});
templat('ganti', 'TIU', 'Deret', R => {
  const m = R.ri(2, 3), k = R.ri(2, 6), s = [R.ri(k + 1, 9)]; for (let i = 0; i < 6; i++) s.push(i % 2 ? s[i] - k : s[i] * m);
  return [s.slice(0, 6).join(', ') + ', …', lima(s[6], [[s[5] * m, `Giliran operasinya kurang ${k}, bukan kali ${m}.`], [s[5] + k, 'Tandanya terbalik.']], angka, 2), `Operasinya bergantian: ×${m}, −${k}. Giliran berikutnya −${k}: ${s[5]} − ${k} = ${s[6]}.`, `Lihat pasangan ${s[0]}→${s[1]} dan ${s[2]}→${s[3]}. Keduanya dikali ${m}, jadi di antaranya ada operasi lain.`];
});
templat('fibo', 'TIU', 'Deret', R => {
  const s = [R.ri(1, 6), R.ri(3, 9)]; while (s.length < 7) s.push(s.at(-1) + s.at(-2));
  return [s.slice(0, 6).join(', ') + ', …', lima(s[6], [[s[5] + s[3], 'Yang dijumlahkan melewati satu suku.'], [s[5] * 2, 'Dianggap berlipat dua.']]), `Setiap suku adalah jumlah dua suku sebelumnya: ${s[4]} + ${s[5]} = ${s[6]}.`, 'Jika selisihnya mengulang angka dari deret itu sendiri, polanya penjumlahan dua suku sebelumnya.'];
});
templat('huruf', 'TIU', 'Deret', R => {
  const d = R.ri(1, 3), s = [R.ri(1, 5)]; for (let i = 0; i < 5; i++) s.push(s[i] + d + (i % 2 ? 1 : 0));
  const H = n => String.fromCharCode(64 + n), x = s[5], l = [x, x + 1, x - 1, x + 2, x - 2];
  return [s.slice(0, 5).map(H).join(', ') + ', …', l.map(H), `Angkanya ${s.slice(0, 5).join(', ')}. Lompatannya bergantian ${d} dan ${d + 1}, jadi berikutnya +${s[5] - s[4]} = ${x}, yaitu ${H(x)}.`, 'Pakai patokan E5, J10, O15, T20, Y25 untuk mengubah huruf ke angka dengan cepat.'];
});
templat('kalitetap', 'TIU', 'Deret', R => {
  const m = R.satu([2, 3, 4]), a = R.ri(1, 6), s = [a]; for (let i = 0; i < 5; i++) s.push(s[i] * m);
  return [s.slice(0, 5).map(angka).join(', ') + ', …', lima(s[5], [[s[4] + s[4] - s[3], 'Selisihnya dianggap tetap.'], [s[4] * (m + 1), `Dikalikan ${m + 1}.`], [s[4] + s[3], 'Dianggap penjumlahan dua suku.']], angka, m * 4), `Setiap suku dikali ${m}: ${angka(s[4])} × ${m} = ${angka(s[5])}.`, 'Bagi suku kedua dengan suku pertama, lalu cek sekali lagi pada pasangan berikutnya.'];
});
templat('kuadratgeser', 'TIU', 'Deret', R => {
  const k = R.satu([-1, 1, 2, 3, 5, -2]), a = R.ri(2, 6), s = [0, 1, 2, 3, 4, 5].map(i => (a + i) ** 2 + k), h = s[5];
  return [s.slice(0, 5).join(', ') + ', …', lima(h, [[(a + 5) ** 2, `Lupa ${k > 0 ? 'ditambah' : 'dikurangi'} ${Math.abs(k)}.`], [2 * s[4] - s[3], 'Selisihnya dianggap tetap.']]), `Polanya kuadrat ${k > 0 ? 'ditambah' : 'dikurangi'} ${Math.abs(k)}. Berikutnya ${a + 5}² ${k > 0 ? '+' : '−'} ${Math.abs(k)} = ${h}.`, 'Selisih yang selalu naik 2 menandakan deret kuadrat. Lanjutkan selisihnya, atau cari kuadrat terdekat.'];
});
templat('kalitambah', 'TIU', 'Deret', R => {
  const m = R.satu([2, 3]), k = R.satu([-2, -1, 1, 2, 3]), s = [R.ri(3, 8)]; for (let i = 0; i < 5; i++) s.push(s[i] * m + k);
  return [s.slice(0, 5).map(angka).join(', ') + ', …', lima(s[5], [[s[4] * m, `Lupa ${k > 0 ? 'ditambah' : 'dikurangi'} ${Math.abs(k)}.`], [s[4] * m - k, 'Tandanya terbalik.'], [2 * s[4] - s[3], 'Selisihnya dianggap tetap.']]), `Setiap suku × ${m} lalu ${k > 0 ? '+' : '−'} ${Math.abs(k)}: ${angka(s[4])} × ${m} ${k > 0 ? '+' : '−'} ${Math.abs(k)} = ${angka(s[5])}.`, `Suku berikutnya hampir ${m} kali lipat. Hitung sisanya pada dua pasangan untuk memastikan.`];
});
templat('turun', 'TIU', 'Deret', R => {
  const d = R.ri(1, 5), t = R.ri(1, 4), s = [R.ri(90, 180)]; for (let i = 0; i < 6; i++) s.push(s[i] - d - t * i); if (s[6] < 5) return null;
  const e = i => s[i] - s[i + 1];
  return [s.slice(0, 6).join(', ') + ', …', lima(s[6], [[s[5] - e(4), `Pengurangnya dianggap tetap ${e(4)}.`], [s[5] - e(5) - t, 'Pengurangnya melompat satu langkah.']]), `Pengurangnya ${[0, 1, 2, 3, 4].map(e).join(', ')}, jadi berikutnya ${e(5)}. ${s[5]} − ${e(5)} = ${s[6]}.`, 'Tulis pengurangnya saja. Polanya lebih sederhana daripada angka di soal.'];
});
templat('sisip', 'TIU', 'Deret', R => {
  const d = R.ri(2, 6), t = R.ri(1, 4), s = [R.ri(2, 15)]; for (let i = 0; i < 5; i++) s.push(s[i] + d + t * i); const k = R.ri(2, 3);
  return [s.map((x, i) => i === k ? '…' : x).join(', ') + '<br><br>Angka yang tepat untuk mengisi titik-titik adalah …', lima(s[k], [[(s[k - 1] + s[k + 1]) / 2, 'Diambil tengah, padahal selisihnya tidak tetap.'], [s[k - 1] + s[k - 1] - s[k - 2], 'Selisihnya dianggap tetap.']]), `Selisihnya ${[0, 1, 2, 3, 4].map(i => s[i + 1] - s[i]).join(', ')}. ${s[k - 1]} + ${s[k] - s[k - 1]} = ${s[k]}.`, 'Cek dari dua arah. Angka yang benar harus cocok dengan suku sebelum dan sesudahnya.'];
});
templat('selangkali', 'TIU', 'Deret', R => {
  const m = R.satu([2, 3]), a = R.ri(1, 4), b = R.ri(15, 40), q = R.ri(2, 6), s = []; for (let i = 0; i < 4; i++) s.push(a * m ** i, b - q * i); if (new Set(s).size < 7) return null;
  return [s.slice(0, 6).join(', ') + ', …', lima(s[6], [[s[7], 'Ini lanjutan deret posisi genap.'], [s[4] * (m + 1)], [s[4] + s[4] - s[2], 'Selisihnya dianggap tetap.']]), `Posisi ganjil: ${[0, 2, 4].map(i => s[i]).join(', ')} (× ${m}), lalu ${s[6]}. Posisi genap: ${[1, 3, 5].map(i => s[i]).join(', ')} (− ${q}).`, 'Dua deret berselang boleh memakai operasi yang berbeda. Kerjakan yang ditanya saja.'];
});
templat('hurufangka', 'TIU', 'Deret', R => {
  const a = R.ri(1, 4), d = R.ri(2, 4), b = R.ri(2, 9), e = R.ri(2, 5), H = n => String.fromCharCode(64 + n), f = i => H(a + d * i) + (b + e * i); if (a + d * 4 + 1 > 26) return null;
  const x = a + d * 4, y = b + e * 4;
  return [[0, 1, 2, 3].map(f).join(', ') + ', …', [H(x) + y, H(x) + (y + 1) + '|Angkanya kelebihan satu.', H(x - 1) + y + '|Hurufnya kurang satu.', H(x + 1) + y + '|Hurufnya kelebihan satu.', H(x) + (y - e) + '|Angkanya belum bertambah.'], `Huruf maju ${d}, dan angka naik ${e}. Berikutnya ${H(x)}${y}.`, 'Hitung angkanya dulu karena lebih cepat. Biasanya langsung menyisakan dua atau tiga pilihan.'];
});
templat('tigasuku', 'TIU', 'Deret', R => {
  const s = [R.ri(1, 3), R.ri(1, 4), R.ri(2, 5)]; while (s.length < 7) s.push(s.at(-1) + s.at(-2) + s.at(-3));
  return [s.slice(0, 6).join(', ') + ', …', lima(s[6], [[s[5] + s[4], 'Hanya dua suku terakhir yang dijumlahkan.'], [s[5] * 2, 'Dianggap berlipat dua.']]), `Setiap suku adalah jumlah tiga suku sebelumnya: ${s[3]} + ${s[4]} + ${s[5]} = ${s[6]}.`, 'Jika jumlah dua suku terakhir selalu kurang dari suku berikutnya, tambahkan satu suku lagi.'];
});
templat('bagikali', 'TIU', 'Deret', R => {
  const p = 2, q = R.satu([3, 5]), a = 2 ** 3 * R.ri(1, 5), s = [a]; for (let i = 0; i < 6; i++) s.push(i % 2 ? s[i] * q : s[i] / p); if (!s.every(Number.isInteger)) return null;
  return [s.slice(0, 5).join(', ') + ', …', lima(s[5], [[s[4] * q, `Gilirannya bagi 2, bukan kali ${q}.`], [s[4] - 2], [s[4] + s[3], 'Dianggap penjumlahan dua suku.']]), `Operasinya bergantian ÷2 dan ×${q}. ${s[4]} ÷ 2 = ${s[5]}.`, 'Angka yang turun lalu naik tajam menandakan dua operasi bergantian. Hitung gilirannya.'];
});
templat('duasuku', 'TIU', 'Deret', R => {
  const d = R.ri(1, 6), t = R.ri(1, 4), s = [R.ri(2, 20)]; for (let i = 0; i < 7; i++) s.push(s[i] + d + t * i); const [x, y] = [s[5], s[6]], l = s[4] - s[3];
  return [s.slice(0, 5).join(', ') + ', …, …', [`${x} dan ${y}`, `${s[4] + l} dan ${s[4] + 2 * l}|Selisihnya dianggap tetap ${l}.`, `${x} dan ${y - t}|Selisih kedua belum bertambah.`, `${x + t} dan ${y + t}`, `${x} dan ${y + t}`], `Selisihnya ${[0, 1, 2, 3].map(i => s[i + 1] - s[i]).join(', ')}, lalu ${s[5] - s[4]} dan ${s[6] - s[5]}. Hasilnya ${x} dan ${y}.`, 'Hitung suku pertama dan coret pilihan. Suku kedua hanya diperlukan jika masih ada yang sama.'];
});

/* ---------- Perbandingan kuantitatif ---------- */
templat('tukar', 'TIU', 'Perbandingan kuantitatif', R => {
  const a = R.ri(3, 19) * 4 + 1, b = R.ri(3, 17) * 5, g = R.satu([0, 0, 5, -5]), x = a * b, y = b * (a + g);
  return [`x = ${a}% dari ${b}<br>y = ${b}% dari ${a + g}`, kuan(x === y ? '=' : x > y ? '>' : '<'), `x = ${a} × ${b} ÷ 100 = ${angka(x / 100)}. y = ${b} × ${a + g} ÷ 100 = ${angka(y / 100)}.`, g ? `${a}% dari ${b} sama dengan ${b}% dari ${a}. Jadi cukup bandingkan ${a} dengan ${a + g}.` : 'a% dari b selalu sama dengan b% dari a, jadi tidak perlu dihitung.'];
});
templat('pecahan', 'TIU', 'Perbandingan kuantitatif', R => {
  const k = R.ri(2, 5), a = R.ri(9, 20), b = a + R.ri(1, 6), t = R.satu([0, 1]), P = n => `${n}/${n + k}`;
  return [`x = ${P(t ? b : a)}<br>y = ${P(t ? a : b)}`, kuan(t ? '>' : '<', { '=': 'Selisih pembilang dan penyebutnya sama, tetapi nilainya berbeda.' }), `Keduanya kurang dari 1. ${P(a)} kurang ${k}/${a + k}, dan ${P(b)} kurang ${k}/${b + k}. Kekurangan ${P(b)} lebih kecil, jadi nilainya lebih besar.`, 'Selisih pembilang dan penyebut sama dan nilainya di bawah 1: yang angkanya lebih besar nilainya lebih besar.'];
});
templat('akar', 'TIU', 'Perbandingan kuantitatif', R => {
  const n = R.ri(4, 15), t = R.ri(0, 2), s = ['', 'x > 0<br>', 'x < 0<br>'][t];
  return [`${s}x² = ${n * n}<br>y = ${n}`, kuan(['?', '=', '<'][t], t ? { '?': 'Tanda x sudah ditentukan, jadi nilainya pasti.' } : { '=': `x juga bisa −${n}.` }), t === 0 ? `x bisa ${n} atau −${n}, jadi hubungannya tidak pasti.` : `x bisa ${n} atau −${n}, tetapi syaratnya hanya mengizinkan x = ${t === 1 ? n : '−' + n}.`, 'Setiap x² punya dua akar. Cari syarat seperti x > 0 atau x < 0 sebelum menjawab “tidak dapat ditentukan”.'];
});
templat('silang', 'TIU', 'Perbandingan kuantitatif', R => {
  const b = R.ri(5, 13), d = R.ri(5, 13), a = R.ri(2, b - 1), c = Math.max(1, Math.min(d - 1, Math.round(a * d / b) + R.ri(-1, 1))); if (b === d) return null;
  return [`x = ${a}/${b}<br>y = ${c}/${d}`, kuanAB(a * d, c * b), `Kali silang: ${a} × ${d} = ${a * d} dan ${c} × ${b} = ${c * b}. Jadi x ${a * d === c * b ? '=' : a * d > c * b ? '>' : '<'} y.`, 'Kalikan pembilang kiri dengan penyebut kanan, lalu sebaliknya. Yang lebih besar menunjukkan pecahan yang lebih besar.'];
});
templat('duadiskon', 'TIU', 'Perbandingan kuantitatif', R => {
  const a = R.satu([10, 20, 30, 40]), b = R.satu([10, 20, 30]), g = R.satu([0, 0, -5, -a * b / 100]), t = a + b + g, x = 100 - t, y = (100 - a) * (100 - b) / 100;
  return [`Harga awal kedua barang sama.<br>x = harga setelah diskon ${angka(t)}%<br>y = harga setelah diskon ${a}%, lalu ${b}%`, kuanAB(x, y, { '=': 'Diskon bertahap tidak boleh dijumlahkan.' }), `x = ${angka(x)}% dari harga awal. y = ${100 - a}% × ${100 - b}% = ${angka(y)}% dari harga awal.`, `Diskon ${a}% lalu ${b}% setara dengan ${a} + ${b} − ${angka(a * b / 100)} = ${angka(a + b - a * b / 100)}%.`];
});
templat('jarakbanding', 'TIU', 'Perbandingan kuantitatif', R => {
  const v = R.ri(4, 9) * 10, w = R.ri(4, 9) * 10, m = R.satu([30, 36, 40, 45, 48, 60]), n = R.satu([30, 36, 40, 45, 48, 54]), x = v * m / 60, y = w * n / 60; if (v === w || !bulat(x) || !bulat(y)) return null;
  return [`x = jarak yang ditempuh dalam ${m} menit dengan kecepatan ${v} km/jam<br>y = jarak yang ditempuh dalam ${n} menit dengan kecepatan ${w} km/jam`, kuanAB(x, y), `x = ${v} × ${m}/60 = ${angka(x)} km. y = ${w} × ${n}/60 = ${angka(y)} km.`, `Pembagi 60 sama di kedua sisi. Cukup bandingkan ${v} × ${m} dengan ${w} × ${n}.`];
});
templat('ratabanding', 'TIU', 'Perbandingan kuantitatif', R => {
  const a = R.ri(10, 60), l = [0, 1, 2, 3].map(() => a + R.ri(-8, 8)), r = l.reduce((p, q) => p + q) / 4, y = Math.round(r) + R.ri(-1, 1); if (new Set(l).size < 4) return null;
  return [`x = rata-rata dari ${l.join(', ')}<br>y = ${y}`, kuanAB(r, y), `Jumlahnya ${r * 4}. x = ${r * 4} ÷ 4 = ${angka(r)}.`, `Hitung selisih tiap angka dari ${y}: ${l.map(v => v - y < 0 ? '−' + (y - v) : '+' + (v - y)).join(', ')}. Jumlahnya ${r === y ? 'nol, jadi sama' : r > y ? 'positif, jadi x lebih besar' : 'negatif, jadi x lebih kecil'}.`];
});
templat('pangkatbanding', 'TIU', 'Perbandingan kuantitatif', R => {
  const g = R.satu([5, 10, 20]), [a, p, b, q] = R.satu([[2, 3, 3, 2], [2, 5, 5, 2], [3, 3, 5, 2], [2, 4, 4, 2], [4, 3, 8, 2], [2, 5, 6, 2], [3, 4, 9, 2], [2, 7, 5, 3], [3, 2, 2, 3]]), U = n => [...String(n)].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join(''), x = a ** p, y = b ** q;
  return [`x = ${a}${U(p * g)}<br>y = ${b}${U(q * g)}`, kuanAB(x, y, { [x > y ? '<' : '>']: 'Jangan hanya melihat bilangan pokok atau pangkatnya.' }), `x = (${a}${U(p)})${U(g)} = ${x}${U(g)}. y = (${b}${U(q)})${U(g)} = ${y}${U(g)}. Pangkatnya sama, jadi bandingkan ${x} dan ${y}.`, `Samakan pangkat dengan FPB-nya, yaitu ${g}. Setelah itu cukup bandingkan bilangan pokoknya.`];
});
templat('taksama', 'TIU', 'Perbandingan kuantitatif', R => {
  const [a, b, c] = R.kocok(NAMA_ORANG), t = R.ri(0, 2), [s, l] = R.satu([['usia', 'lebih tua daripada'], ['tinggi', 'lebih tinggi daripada'], ['tabungan', 'lebih banyak daripada tabungan']]), d = [[`${a} ${l} ${b}. ${b} ${l} ${c}.`, '>', `${a} di atas ${b}, dan ${b} di atas ${c}. Jadi x > y.`], [`${b} ${l} ${a}. ${c} ${l} ${b}.`, '<', `${c} di atas ${b}, dan ${b} di atas ${a}. Jadi x < y.`], [`${a} ${l} ${b}. ${c} ${l} ${b}.`, '?', `Keduanya di atas ${b}, tetapi ${a} dan ${c} tidak pernah dibandingkan.`]][t];
  const q = s === 'tabungan' ? d[0].replace(/(^|\. )(\w)/g, '$1Tabungan $2') : d[0];
  return [`${q}<br>x = ${s} ${a}<br>y = ${s} ${c}`, kuan(d[1]), d[2], 'Tulis dengan tanda >. Rantai yang menyambung bisa dibandingkan, sedangkan yang bercabang tidak.'];
});
templat('bidang', 'TIU', 'Perbandingan kuantitatif', R => {
  const s = R.ri(5, 12), k = R.ri(-2, 3), p = s + R.ri(1, 4), l = 2 * s - p + R.satu([0, 0, k]); if (l < 1) return null;
  return [`x = luas persegi bersisi ${s} cm<br>y = luas persegi panjang ${p} cm × ${l} cm`, kuanAB(s * s, p * l), `x = ${s * s} cm² dan y = ${p} × ${l} = ${p * l} cm².`, p + l === 2 * s ? 'Kelilingnya sama, jadi persegi pasti lebih luas. Tidak perlu dihitung.' : `Bandingkan ${p} × ${l} dengan ${s}². Jika ${p} + ${l} tidak lebih dari ${2 * s}, persegi pasti lebih luas.`];
});

/* ---------- Soal cerita ---------- */
templat('rata', 'TIU', 'Soal cerita', R => {
  const n = R.ri(6, 24), a = R.ri(65, 78), d = R.satu([1, 1, 2, -1]), h = a + d + n * d;
  if (h > 100 || h < 40) return null;
  return [`Rata-rata nilai ${n} peserta adalah ${a}. Setelah nilai seorang peserta baru digabungkan, rata-ratanya menjadi ${a + d}. Berapa nilai peserta baru itu?`, lima(h, [[a + n * d, 'Kenaikan untuk peserta baru sendiri belum dihitung.'], [a + d, 'Nilai ini tidak akan mengubah rata-rata.'], [a + 2 * d]]), `Total baru ${n + 1} × ${a + d} = ${angka((n + 1) * (a + d))}. Total lama ${n} × ${a} = ${angka(n * a)}. Selisihnya ${h}.`, `Rata-rata baru + (jumlah lama × perubahan) = ${a + d} + ${n} × (${d < 0 ? '−1' : d}) = ${h}.`];
});
templat('pekerja', 'TIU', 'Soal cerita', R => {
  const y = R.satu([10, 12, 15, 16, 20]), k = R.ri(2, 5), p = R.ri(2, 4), x = y * (k + 1) / k; if (!Number.isInteger(x)) return null;
  const awal = k * p, tot = (k + 1) * p;
  return [`Sebuah pekerjaan selesai dalam ${x} hari oleh ${awal} orang. Agar selesai dalam ${y} hari, berapa pekerja yang harus ditambahkan?`, lima(p, [[tot, 'Ini jumlah total pekerja, bukan tambahannya.'], [x - y, 'Ini selisih harinya.']]), `Beban ${awal} × ${x} = ${awal * x} orang-hari. Untuk ${y} hari perlu ${tot} orang, jadi tambahannya ${tot} − ${awal} = ${p}.`, 'Hari berkurang, pekerja bertambah (berbalik nilai). Garis bawahi kata “ditambahkan” sebelum memilih.'];
});
templat('laju', 'TIU', 'Soal cerita', R => {
  const [a, b, h] = R.satu([[60, 40, 48], [30, 20, 24], [90, 60, 72], [60, 30, 40], [80, 48, 60], [70, 30, 42], [45, 30, 36], [100, 60, 75], [120, 80, 96], [60, 20, 30]]), n = R.satu(NAMA_ORANG);
  return [`${n} pergi dengan kecepatan ${a} km/jam dan pulang melalui jalan yang sama dengan kecepatan ${b} km/jam. Berapa kecepatan rata-ratanya untuk seluruh perjalanan?`, lima(h, [[(a + b) / 2, 'Ini rata-rata biasa. Waktu tempuh pulang lebih lama, jadi tidak seimbang.']], v => angka(v) + ' km/jam', 3), `Rata-rata = jarak total ÷ waktu total = 2 × ${a} × ${b} ÷ (${a} + ${b}) = ${h} km/jam.`, `Hasilnya selalu di bawah rata-rata biasa (${angka((a + b) / 2)}). Coret semua pilihan yang sama atau lebih besar.`];
});
templat('papasan', 'TIU', 'Soal cerita', R => {
  const a = R.ri(4, 8) * 10, b = R.ri(4, 9) * 10, w = R.satu([1.5, 2, 2.5, 3]), j = R.ri(6, 9), d = (a + b) * w, jam = v => { const m = Math.round(v * 60); return String(Math.floor(m / 60)).padStart(2, '0') + '.' + String(m % 60).padStart(2, '0'); };
  const [p, q] = R.kocok(NAMA_ORANG);
  return [`Jarak dua kota ${d} km. Pukul ${jam(j)} ${p} berangkat dari kota pertama dengan kecepatan ${a} km/jam, dan pada saat yang sama ${q} berangkat dari kota kedua menuju ${p} dengan kecepatan ${b} km/jam. Pukul berapa mereka berpapasan?`, lima(j + w, [[j + w + 1, 'Kelebihan satu jam.'], [j + w - .5]], jam, .25), `Keduanya mendekat, jadi kecepatannya dijumlahkan: ${a + b} km/jam. ${d} ÷ ${a + b} = ${angka(w)} jam, jadi mereka bertemu pukul ${jam(j + w)}.`, 'Berlawanan arah dijumlahkan, searah dikurangkan. Ingat 0,5 jam adalah 30 menit, bukan 50 menit.'];
});
templat('diskon', 'TIU', 'Soal cerita', R => {
  const a = R.satu([10, 20, 30, 40, 50]), b = R.satu([10, 20]), h = R.ri(2, 12) * 1e5, k = h * (100 - a) * (100 - b) / 1e4, x = R.satu(['Jaket', 'Tas', 'Kipas angin', 'Sepatu', 'Printer', 'Meja kerja']);
  return [`${x} seharga ${rp(h)} mendapat diskon ${a}%, lalu diskon tambahan ${b}%. Berapa harga yang harus dibayar?`, lima(k, [[h * (100 - a - b) / 100, `Diskon dijumlahkan menjadi ${a + b}%, padahal diskon kedua dihitung dari harga baru.`], [h * (100 - a) / 100, 'Ini baru diskon pertama.'], [h - k, 'Ini besar potongannya, bukan yang dibayar.']], rp, h / 50), `${rp(h)} × ${100 - a}% = ${rp(h * (100 - a) / 100)}. Lalu × ${100 - b}% = ${rp(k)}.`, `Kalikan sisa persennya: ${angka((100 - a) / 100)} × ${angka((100 - b) / 100)} = ${angka((100 - a) * (100 - b) / 1e4)}. Cukup sekali kali dengan harga awal.`];
});
templat('untung', 'TIU', 'Soal cerita', R => {
  const p = R.satu([10, 20, 25, 30, 40, 50, 60]), b = R.ri(3, 20) * 2e4, j = b * (100 + p) / 100;
  return [`Sebuah barang dibeli ${rp(b)} dan dijual ${rp(j)}. Persentase keuntungannya adalah …`, lima(p, [[Math.round(p / (100 + p) * 100), 'Dibagi harga jual, padahal pembaginya harga beli.'], [100 - p]], v => v + '%', 5), `Untung ${rp(j - b)}. ${rp(j - b)} ÷ ${rp(b)} = ${p}%.`, 'Persentase untung selalu dibagi harga beli. Pilihan yang sedikit lebih kecil biasanya hasil membagi dengan harga jual.'];
});
templat('bersama', 'TIU', 'Soal cerita', R => {
  const [a, b, h] = R.satu([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [5, 20, 4], [12, 24, 8], [20, 30, 12], [8, 24, 6], [6, 30, 5], [10, 40, 8], [15, 30, 10]]), [p, q] = R.kocok(NAMA_ORANG);
  return [`${p} dapat menyelesaikan pekerjaan dalam ${a} jam, sedangkan ${q} dalam ${b} jam. Jika bekerja bersama, pekerjaan selesai dalam …`, lima(h, [[(a + b) / 2, 'Ini rata-rata. Bekerja bersama pasti lebih cepat dari yang tercepat.'], [a + b, 'Waktunya dijumlahkan.'], [b - a]], v => angka(v) + ' jam'), `Per jam: 1/${a} + 1/${b} = 1/${h}. Jadi selesai dalam ${h} jam.`, `Kali dibagi jumlah: ${a} × ${b} ÷ ${a + b} = ${h}. Hasilnya harus di bawah ${a} jam.`];
});
templat('himpunan', 'TIU', 'Soal cerita', R => {
  const k = R.ri(5, 15), a = k + R.ri(6, 20), b = k + R.ri(6, 20), t = R.ri(2, 9), n = a + b - k + t, [x, y] = R.satu([['kopi', 'teh'], ['bulu tangkis', 'futsal'], ['bahasa Inggris', 'komputer'], ['membaca', 'menulis']]);
  return [`Dari ${n} pegawai, ${a} orang menyukai ${x}, ${b} orang menyukai ${y}, dan ${t} orang tidak menyukai keduanya. Berapa orang yang menyukai keduanya?`, lima(k, [[a + b - n, `${t} orang yang tidak menyukai keduanya belum diperhitungkan.`], [n - t, 'Ini jumlah yang menyukai minimal satu.'], [a - k, `Ini yang hanya menyukai ${x}.`]]), `Minimal satu: ${n} − ${t} = ${n - t}. Keduanya: ${a} + ${b} − ${n - t} = ${k}.`, 'Keduanya = A + B + tidak keduanya − total. Satu baris hitungan, tanpa diagram.'];
});
templat('banding', 'TIU', 'Soal cerita', R => {
  const [a, b] = R.satu([[2, 3], [3, 5], [4, 7], [5, 8], [3, 7], [2, 5], [5, 9]]), k = R.ri(3, 9), [p, q] = R.kocok(NAMA_ORANG), t = R.satu([0, 1]);
  const h = t ? (a + b) * k : (b - a) * k;
  return [`Perbandingan uang ${p} dan ${q} adalah ${a} : ${b}. ${t ? `Selisih uang mereka Rp${(b - a) * k}.000` : `Jumlah uang mereka Rp${(a + b) * k}.000`}. Berapa ${t ? 'jumlah' : 'selisih'} uang mereka?`, lima(h * 1000, [[a * k * 1000, `Ini uang ${p}.`], [b * k * 1000, `Ini uang ${q}.`], [k * 1000, 'Ini nilai satu bagian.']], rp, 2000), `${t ? `Selisih ${b - a} bagian` : `Jumlah ${a + b} bagian`}, jadi satu bagian Rp${k}.000. ${t ? `Jumlahnya ${a + b}` : `Selisihnya ${b - a}`} bagian, yaitu ${rp(h * 1000)}.`, 'Cari nilai satu bagian, lalu langsung kalikan dengan bagian yang ditanya. Uang masing-masing tidak perlu dihitung.'];
});
templat('umur', 'TIU', 'Soal cerita', R => {
  const a = R.ri(5, 14), m = R.satu([3, 4, 5]), n = m - 1, t = a * (m - n) / (n - 1); if (!Number.isInteger(t) || t < 2 || m * a > 65) return null;
  return [`Umur ayah sekarang ${m} kali umur anaknya. ${t} tahun lagi, umur ayah ${n} kali umur anaknya. Umur anak sekarang adalah …`, lima(a, [[a + t, `Ini umur anak ${t} tahun lagi.`], [a * m, 'Ini umur ayah sekarang.']], satuan('tahun')), `${m}a + ${t} = ${n}(a + ${t}), jadi a = ${n * t} − ${t} = ${a}.`, `Uji pilihan. ${a} dan ${m * a}, lalu ${t} tahun lagi ${a + t} dan ${m * a + t}: ${m * a + t} = ${n} × ${a + t}.`];
});
templat('bunga', 'TIU', 'Soal cerita', R => {
  const p = R.ri(2, 20) * 1e6, b = R.satu([4, 5, 6, 8, 9, 12]), t = R.satu([3, 4, 6, 8, 9]), h = p * b / 100 * t / 12;
  return [`${R.satu(NAMA_ORANG)} menabung ${rp(p)} dengan bunga tunggal ${b}% per tahun. Bunga yang diterima setelah ${t} bulan adalah …`, lima(h, [[p * b / 100, 'Ini bunga satu tahun penuh.'], [p * b / 1200, 'Ini bunga satu bulan.']], rp, Math.round(h / 8)), `Bunga setahun ${rp(p * b / 100)}. ${t}/12 bagiannya ${rp(h)}.`, 'Hitung bunga setahun dulu, lalu ambil pecahan bulannya: 3 bulan ¼, 4 bulan ⅓, 6 bulan ½, 8 bulan ⅔, 9 bulan ¾.'];
});
templat('debit', 'TIU', 'Soal cerita', R => {
  const p = R.ri(5, 20) / 10, l = R.ri(5, 12) / 10, t = R.ri(4, 10) / 10, d = R.satu([5, 8, 10, 12, 15, 20]), v = Math.round(p * l * t * 1e3), h = v / d; if (!Number.isInteger(h)) return null;
  return [`Sebuah bak berukuran ${angka(p)} m × ${angka(l)} m × ${angka(t)} m diisi keran dengan debit ${d} liter per menit. Bak kosong itu akan penuh dalam …`, lima(h, [[h / 10, 'Letak nol keliru saat mengubah m³ ke liter.'], [h * 10, 'Letak nol keliru.']], satuan('menit'), 5), `Volume ${angka(v)} liter. ${angka(v)} ÷ ${d} = ${angka(h)} menit.`, 'Ubah ke desimeter: 1 dm³ = 1 liter. Ukuran bak tinggal dikalikan 10 di setiap sisi.'];
});
templat('rataduagrup', 'TIU', 'Soal cerita', R => {
  const m = R.ri(1, 4), n = R.ri(1, 4), k = R.ri(4, 10), a = R.ri(60, 75), b = a + R.ri(4, 15), h = (m * a + n * b) / (m + n); if (m === n || !bulat(h)) return null;
  return [`Rata-rata nilai ${m * k} peserta kelompok A adalah ${a}, dan rata-rata ${n * k} peserta kelompok B adalah ${b}. Rata-rata gabungannya adalah …`, lima(h, [[(a + b) / 2, 'Ini rata-rata biasa, padahal jumlah pesertanya berbeda.'], [(n * a + m * b) / (m + n), 'Bobotnya tertukar.']]), `(${m * k} × ${a} + ${n * k} × ${b}) ÷ ${(m + n) * k} = ${h}.`, `Perbandingan pesertanya ${m / fpb(m, n)} : ${n / fpb(m, n)}. Hasilnya lebih dekat ke kelompok yang lebih banyak.`];
});
templat('terowongan', 'TIU', 'Soal cerita', R => {
  const v = R.satu([10, 15, 20, 25]), t = R.ri(15, 40), p = R.ri(8, 25) * 10, l = v * t - p; if (l < 100) return null;
  return [`Kereta sepanjang ${p} m melewati terowongan sepanjang ${angka(l)} m dengan kecepatan ${angka(v * 3.6)} km/jam. Waktu yang diperlukan sampai seluruh kereta keluar adalah …`, lima(t, [[Math.round(l / v), 'Panjang keretanya belum ditambahkan.'], [Math.round((l + p) / (v * 3.6)), 'Kecepatannya belum diubah ke m/detik.']], satuan('detik'), 2), `${angka(v * 3.6)} km/jam = ${v} m/detik. (${p} + ${angka(l)}) ÷ ${v} = ${t} detik.`, 'Tambahkan panjang kereta, dan bagi kecepatan dengan 3,6 untuk mendapat m/detik.'];
});
templat('susul', 'TIU', 'Soal cerita', R => {
  const a = R.ri(3, 6) * 10, d = R.satu([10, 20, 30]), w = R.satu([.5, 1, 1.5, 2]), t = a * w / d, j = R.ri(6, 9), [p, q] = R.kocok(NAMA_ORANG); if (!bulat(t * 4) || t > 5) return null;
  return [`Pukul ${jamTeks(j)} ${p} berangkat dengan kecepatan ${a} km/jam. Pukul ${jamTeks(j + w)} ${q} menyusul lewat jalan yang sama dengan kecepatan ${a + d} km/jam. ${q} menyusul ${p} pada pukul …`, lima(j + w + t, [[j + t, `Waktunya dihitung dari keberangkatan ${p}.`], [j + w + t + 1], [j + w + t - .5]], jamTeks, .25), `Jarak awal ${angka(a * w)} km dan selisih kecepatan ${d} km/jam. ${angka(a * w)} ÷ ${d} = ${angka(t)} jam setelah pukul ${jamTeks(j + w)}.`, 'Waktu menyusul = jarak awal ÷ selisih kecepatan, dihitung dari orang yang berangkat belakangan.'];
});
templat('naikpersen', 'TIU', 'Soal cerita', R => {
  const a = R.ri(4, 30) * 20, p = R.satu([5, 10, 15, 20, 25, 30, 35, 40]), t = R.satu([1, -1]), b = a * (100 + t * p) / 100, [s, u] = R.satu([['Jumlah pemohon layanan', 'orang'], ['Produksi padi sebuah desa', 'ton'], ['Jumlah pengunjung museum', 'orang'], ['Jumlah kendaraan yang parkir', 'unit']]);
  if (!Number.isInteger(b)) return null;
  return [`${s} berubah dari ${angka(a)} ${u} menjadi ${angka(b)} ${u}. Persentase ${t > 0 ? 'kenaikannya' : 'penurunannya'} adalah …`, lima(p, [[Math.round(Math.abs(b - a) / b * 100), 'Dibagi angka baru, padahal pembaginya angka awal.'], [100 - p]], v => v + '%', 5), `Selisih ${angka(Math.abs(b - a))}. ${angka(Math.abs(b - a))} ÷ ${angka(a)} = ${p}%.`, `Hitung 10% dari angka awal (${angka(a / 10)}), lalu lihat berapa kali muat di selisihnya.`];
});
templat('sisapecahan', 'TIU', 'Soal cerita', R => {
  const [a, b] = R.satu([[1, 2], [1, 3], [1, 4], [2, 5]]), [c, d] = R.satu([[1, 2], [1, 3], [1, 4], [2, 3], [3, 5]]), n = b * d * R.ri(2, 9), h = n * (b - a) * (d - c) / (b * d), x = R.satu(['beras', 'gula', 'kopi', 'tepung']); if (!Number.isInteger(h)) return null;
  return [`Sebuah toko memiliki ${n} kg ${x}. Hari pertama terjual ${a}/${b} dari persediaan, dan hari kedua terjual ${c}/${d} dari sisanya. Sisa ${x} sekarang adalah …`, lima(h, [[n * (1 - a / b - c / d), `${c}/${d} dihitung dari persediaan awal, bukan dari sisa.`], [n - h, `Ini jumlah yang terjual.`], [n * (b - a) / b, 'Ini sisa setelah hari pertama.']], satuan('kg')), `${n} × ${b - a}/${b} = ${n * (b - a) / b} kg, lalu × ${d - c}/${d} = ${h} kg.`, `Kalikan bagian yang tersisa: ${b - a}/${b} × ${d - c}/${d}. Kata “dari sisanya” adalah kuncinya.`];
});
templat('tiang', 'TIU', 'Soal cerita', R => {
  const j = R.satu([4, 5, 6, 8, 10, 12]), n = R.ri(8, 30), t = R.ri(0, 1), L = j * n;
  return [t ? `Sebuah taman berbentuk lingkaran memiliki keliling ${L} m. Di sekelilingnya dipasang lampu setiap ${j} m. Banyak lampu yang diperlukan adalah …` : `Di sepanjang jalan lurus ${L} m dipasang tiang setiap ${j} m, termasuk di kedua ujungnya. Banyak tiang yang diperlukan adalah …`, lima(t ? n : n + 1, [[t ? n + 1 : n, t ? 'Pada garis tertutup tidak perlu ditambah 1.' : 'Tiang di ujung pertama belum dihitung.'], [n - 1]]), t ? `${L} ÷ ${j} = ${n}. Lampu pertama sekaligus menjadi lampu terakhir.` : `${L} ÷ ${j} = ${n} jarak, jadi tiangnya ${n} + 1 = ${n + 1}.`, 'Garis lurus dengan kedua ujung: jarak + 1. Garis tertutup: sama dengan banyak jarak.'];
});
templat('panitia', 'TIU', 'Soal cerita', R => {
  const n = R.ri(5, 9), k = R.ri(2, 3), t = R.ri(0, 1), P = k === 2 ? n * (n - 1) : n * (n - 1) * (n - 2), C = P / (k === 2 ? 2 : 6), h = t ? P : C, jab = k === 2 ? 'ketua dan sekretaris' : 'ketua, sekretaris, dan bendahara';
  return [`Dari ${n} calon akan dipilih ${k} orang ${t ? `sebagai ${jab}` : 'sebagai anggota panitia tanpa jabatan khusus'}. Banyak ${t ? 'susunan' : 'cara memilih'} yang mungkin adalah …`, lima(h, [[t ? C : P, t ? 'Ini kombinasi, padahal jabatannya berbeda.' : 'Ini permutasi, padahal tidak ada jabatan.'], [n * k, 'Hanya mengalikan kedua angka di soal.'], [n ** k, 'Satu orang dianggap boleh dipilih berulang.']], angka, k), t ? `${[...Array(k).keys()].map(i => n - i).join(' × ')} = ${P}.` : `${[...Array(k).keys()].map(i => n - i).join(' × ')} ÷ ${k === 2 ? 2 : 6} = ${C}.`, 'Ada jabatan berarti urutan penting (permutasi). Tanpa jabatan, bagi lagi dengan k! (kombinasi).'];
});
templat('jabat', 'TIU', 'Soal cerita', R => {
  const n = R.ri(6, 20), h = n * (n - 1) / 2, t = R.ri(0, 1);
  return [t ? `Dalam turnamen, ${n} tim saling bertanding tepat satu kali. Banyak pertandingan seluruhnya adalah …` : `Dalam pertemuan ${n} orang, setiap orang berjabat tangan tepat satu kali dengan setiap orang lain. Banyak jabat tangan adalah …`, lima(h, [[n * (n - 1), 'Setiap pasangan dihitung dua kali.'], [n * (n + 1) / 2, 'Memakai n + 1, bukan n − 1.'], [n * n / 2]], angka, 2), `${n} × ${n - 1} ÷ 2 = ${h}.`, 'Setiap orang berpasangan dengan n − 1 orang lain. Bagi dua karena A–B sama dengan B–A.'];
});
templat('skala', 'TIU', 'Soal cerita', R => {
  const s = R.satu([5e4, 1e5, 2e5, 2.5e5, 5e5, 1e6, 1.5e6, 2e6]), c = R.ri(4, 24) / 2, h = s * c / 1e5;
  return [`Pada peta berskala 1 : ${angka(s)}, jarak dua kota adalah ${angka(c)} cm. Jarak sebenarnya adalah …`, lima(h, [[h * 10, 'Kelebihan satu nol.'], [h / 10, 'Kurang satu nol.']], satuan('km'), Math.max(1, s / 1e5)), `${angka(c)} × ${angka(s)} = ${angka(c * s)} cm = ${angka(h)} km.`, `Coret lima nol: 1 cm mewakili ${angka(s / 1e5)} km. Lalu kalikan ${angka(c)}.`];
});
templat('stok', 'TIU', 'Soal cerita', R => {
  const o = R.ri(10, 40), d = R.ri(8, 24), t = R.satu([1, -1]) * R.ri(2, 10), b = o + t, h = o * d / b; if (!Number.isInteger(h) || h === d) return null;
  return [`Persediaan makanan cukup untuk ${o} orang selama ${d} hari. Jika ${t > 0 ? `datang ${t} orang lagi` : `${-t} orang pergi`}, persediaan cukup untuk …`, lima(h, [[Math.round(b * d / o), 'Dianggap senilai, padahal berbalik nilai.'], [Math.abs(d - t), 'Hanya mengurangkan angka di soal.']], satuan('hari')), `${o} × ${d} = ${o * d} porsi. ${o * d} ÷ ${b} = ${h} hari.`, `Orang ${t > 0 ? 'bertambah, jadi harinya harus berkurang' : 'berkurang, jadi harinya harus bertambah'}. Coret pilihan yang arahnya salah.`];
});
templat('tangkibocor', 'TIU', 'Soal cerita', R => {
  const [a, b, h] = R.satu([[4, 12, 6], [3, 6, 6], [6, 12, 12], [2, 6, 3], [5, 20, 20 / 3], [6, 30, 7.5], [8, 24, 12], [3, 12, 4], [4, 20, 5], [10, 15, 30], [6, 18, 9]]); if (!bulat(h * 2)) return null;
  return [`Sebuah keran mengisi tangki sampai penuh dalam ${a} jam. Kebocoran di dasarnya mengosongkan tangki penuh dalam ${b} jam. Jika keran dibuka saat tangki kosong dan bocor, tangki akan penuh dalam …`, lima(h, [[Math.round(a * b / (a + b) * 100) / 100, 'Dijumlahkan, padahal kebocoran mengurangi isi.'], [b - a, 'Waktunya dikurangkan.'], [a + b, 'Waktunya dijumlahkan.']], satuan('jam')), `Per jam: 1/${a} − 1/${b} = ${pecah(b - a, a * b)}. Jadi ${angka(h)} jam.`, `Kali dibagi selisih: ${a} × ${b} ÷ ${b - a}. Hasilnya harus lebih dari ${a} jam.`];
});
templat('campur', 'TIU', 'Soal cerita', R => {
  const m = R.ri(1, 5), n = R.ri(1, 5), a = R.ri(4, 12) * 1e4, b = a + R.ri(1, 6) * 1e4, h = (m * a + n * b) / (m + n), x = R.satu(['kopi', 'teh', 'beras ketan', 'kacang']); if (m === n || !bulat(h / 1000)) return null;
  return [`Pedagang mencampur ${m} kg ${x} seharga ${rp(a)}/kg dengan ${n} kg ${x} seharga ${rp(b)}/kg. Harga campuran per kg adalah …`, lima(h, [[(a + b) / 2, 'Ini rata-rata biasa, padahal beratnya berbeda.'], [(n * a + m * b) / (m + n), 'Bobotnya tertukar.']], rp, 2000), `(${m} × ${rp(a)} + ${n} × ${rp(b)}) ÷ ${m + n} = ${rp(h)}.`, `Mulai dari ${rp(a)}, lalu tambah selisih × ${n}/${m + n}: ${rp(b - a)} × ${n}/${m + n} = ${rp(h - a)}.`];
});
templat('gantinilai', 'TIU', 'Soal cerita', R => {
  const n = R.satu([4, 5, 6, 8, 10]), r = R.ri(60, 85), d = R.satu([-3, -2, -1, 1, 2, 3]), a = r + R.ri(-8, 8), b = a + n * d; if (b < 30 || b > 100) return null;
  return [`Rata-rata nilai ${n} siswa adalah ${r}. Setelah nilai seorang siswa dikoreksi dari ${a} menjadi ${b}, rata-ratanya menjadi …`, lima(r + d, [[r - d, `Seharusnya ${d > 0 ? 'naik' : 'turun'}.`], [r + n * d, 'Perubahannya belum dibagi banyak siswa.'], [b, 'Ini nilai yang sudah dikoreksi.']]), `Total ${d > 0 ? 'bertambah' : 'berkurang'} ${Math.abs(n * d)}. Dibagi ${n} siswa menjadi ${Math.abs(d)}, jadi rata-ratanya ${r + d}.`, 'Bagi perubahan total dengan banyak data. Total semula tidak perlu dihitung.'];
});
templat('hari', 'TIU', 'Soal cerita', R => {
  const D = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], a = R.ri(0, 6), n = R.ri(20, 200), t = R.satu([1, -1]), i = (((a + t * n) % 7) + 7) % 7, l = R.kocok([0, 1, 2, 3, 4, 5, 6].filter(x => x !== i)).slice(0, 4);
  return [`Hari ini ${D[a]}. ${n} hari ${t > 0 ? 'lagi' : 'yang lalu'} adalah hari …`, [D[i], ...l.map(x => D[x] + (x === a ? `|${n} bukan kelipatan 7.` : ''))], `${n} ÷ 7 bersisa ${n % 7}. ${t > 0 ? 'Maju' : 'Mundur'} ${n % 7} hari dari ${D[a]} adalah ${D[i]}.`, 'Buang kelipatan 7 (70, 140, 35, …), lalu hitung sisanya saja.'];
});
templat('tukaruang', 'TIU', 'Soal cerita', R => {
  const k = R.satu([[15000, 'dolar Amerika Serikat'], [12500, 'dolar Singapura'], [4000, 'riyal'], [3500, 'ringgit'], [20000, 'pound sterling']]), n = R.ri(4, 40) * 5, b = R.satu([25000, 50000]), u = k[0] * n + b, h = n;
  if (u % 1000) return null;
  return [`Misalkan 1 ${k[1]} bernilai ${rp(k[0])}. ${R.satu(NAMA_ORANG)} menukar ${rp(u)} dan dikenai biaya ${rp(b)} yang dipotong lebih dulu. Uang asing yang diterima adalah …`, lima(h, [[Math.round(u / k[0]), 'Biayanya belum dipotong.'], [Math.round((u + b) / k[0]), 'Biayanya ditambahkan.']], v => angka(v) + ' ' + k[1], 5), `${rp(u)} − ${rp(b)} = ${rp(u - b)}. Dibagi ${angka(k[0])} menjadi ${n}.`, 'Potong biaya sebelum membagi. Coret tiga nol di kedua angka supaya pembagiannya ringan.'];
});
templat('bangun', 'TIU', 'Soal cerita', R => {
  const a = R.satu([10, 20, 30, 40, 50]), b = R.satu([10, 20, 30, -10, -20]), h = a + b + a * b / 100; if (h <= 0 || !Number.isInteger(h)) return null;
  return [`Panjang sebuah persegi panjang bertambah ${a}% dan lebarnya ${b > 0 ? 'bertambah' : 'berkurang'} ${Math.abs(b)}%. Luasnya bertambah …`, lima(h, [[a + b, 'Persentasenya hanya dijumlahkan.'], [100 + h, 'Ini luas baru terhadap luas lama.'], [Math.abs(a * b / 100), 'Ini hanya hasil kali kedua persen.']], v => v + '%'), `${angka(1 + a / 100)} × ${angka(1 + b / 100)} = ${angka(1 + h / 100)}, jadi bertambah ${h}%.`, `Rumus cepat: a + b + ab/100 = ${a} ${b < 0 ? '−' : '+'} ${Math.abs(b)} ${b < 0 ? '−' : '+'} ${Math.abs(a * b / 100)} = ${h}.`];
});
