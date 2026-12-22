// Templat variasi lanjutan. Aturannya sama dengan variasi.js: buat(R) → [pertanyaan, pilihan, pembahasan, trik],
// jawaban benar di urutan pertama, dan null berarti angka acaknya tidak cocok lalu diulang.
const bulat = n => Math.abs(n - Math.round(n)) < 1e-9;
const jamTeks = v => { const m = Math.round(v * 60); return String(Math.floor(m / 60) % 24).padStart(2, '0') + '.' + String(m % 60).padStart(2, '0'); };
const fpb = (a, b) => b ? fpb(b, a % b) : a;
const pecah = (a, b) => { const g = fpb(a, b); return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`; };
const satuan = s => v => angka(v) + ' ' + s;

/* ---------- Berhitung ---------- */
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
const angkaD = n => n.toLocaleString('id-ID', { maximumFractionDigits: 4 });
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
const kuanAB = (x, y, c) => kuan(Math.abs(x - y) < 1e-9 ? '=' : x > y ? '>' : '<', c);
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

/* ---------- Silogisme dan analitis ---------- */
templat('kontraposisi', 'TIU', 'Silogisme', R => {
  const [p, np, q, nq] = R.satu(SYARAT);
  return [`Pernyataan yang setara dengan “Jika ${p}, maka ${q}” adalah …`, [`Jika ${nq}, maka ${np}`, `Jika ${q}, maka ${p}|Ini konvers dan tidak setara.`, `Jika ${np}, maka ${nq}|Ini invers dan tidak setara.`, `${Besar(p)} dan ${nq}|Ini justru ingkarannya.`, `Jika ${p}, maka ${nq}|Ini bertentangan.`], 'Kontraposisi selalu setara: jika akibatnya tidak terjadi, syaratnya pasti tidak terjadi.', 'Balik urutannya dan ingkari keduanya. Kerjakan dua-duanya, jangan hanya salah satu.'];
});
templat('ingkaran', 'TIU', 'Silogisme', R => {
  const [a, b, nb] = R.satu([['pegawai', 'hadir', 'tidak hadir'], ['peserta', 'membawa alat tulis', 'tidak membawa alat tulis'], ['kendaraan dinas', 'laik jalan', 'tidak laik jalan'], ['laporan', 'sudah diperiksa', 'belum diperiksa'], ['warga', 'mengikuti kerja bakti', 'tidak mengikuti kerja bakti'], ['lampu jalan', 'menyala', 'tidak menyala']]), t = R.ri(0, 1);
  return t ? [`Ingkaran dari “Semua ${a} ${b}” adalah …`, [`Ada ${a} yang ${nb}`, `Semua ${a} ${nb}|Ini terlalu kuat. Satu saja sudah cukup.`, `Ada ${a} yang ${b}|Pernyataan ini tidak membantah.`, `Tidak ada ${a} yang ${nb}|Ini sama dengan pernyataan semula.`, `Sebagian besar ${a} ${b}|Jumlahnya tidak menjadi ukuran.`], `“Semua” gugur jika ada satu ${a} yang ${nb}.`, '“Semua” diingkari dengan “ada yang tidak”.'] : [`Ingkaran dari “Ada ${a} yang ${b}” adalah …`, [`Semua ${a} ${nb}`, `Ada ${a} yang ${nb}|Pernyataan ini bisa benar bersama pernyataan semula.`, `Semua ${a} ${b}|Ini justru memperkuat.`, `Sebagian ${a} ${nb}|Ini belum membantah.`, `Tidak semua ${a} ${b}|Masih mungkin ada yang ${b}.`], `“Ada yang ${b}” hanya salah jika tidak satu pun ${b}.`, '“Ada” atau “sebagian” diingkari dengan “semua tidak”.'];
});
templat('atau', 'TIU', 'Silogisme', R => {
  const [k, a, b] = R.satu([['Rapat diadakan', 'di aula', 'di ruang sidang'], ['Rombongan berangkat', 'naik kereta', 'naik bus'], ['Laporan disimpan', 'di lemari besi', 'di ruang arsip'], ['Pelatihan dimulai', 'pada hari Senin', 'pada hari Rabu'], ['Dokumen dikirim', 'lewat pos', 'lewat surel']]), t = R.ri(0, 1), [x, y] = t ? [a, b] : [b, a], w = k.split(' '), kk = w[0] + ' tidak ' + w.slice(1).join(' ');
  return [`${k} ${a} atau ${b}.<br>${kk} ${x}.<br><br>Simpulan yang tepat adalah …`, [`${k} ${y}`, `${kk} ${y}|Salah satunya harus terjadi.`, `${k} ${a} dan ${b}|Bertentangan dengan premis kedua.`, `${w[0]} dibatalkan|Tidak ada dalam premis.`, 'Tidak dapat ditarik simpulan|Satu kemungkinan sudah gugur.'], 'Hanya ada dua kemungkinan. Jika satu gugur, yang lain pasti.', '“Atau” ditambah satu penyangkalan berarti pilih sisanya.'];
});
templat('rantai', 'TIU', 'Silogisme', R => {
  const L = R.satu([[['anggaran cair', 'anggaran tidak cair'], ['jalan diperbaiki', 'jalan tidak diperbaiki'], ['waktu tempuh berkurang', 'waktu tempuh tidak berkurang']], [['hujan turun terus', 'hujan tidak turun terus'], ['sungai meluap', 'sungai tidak meluap'], ['warga mengungsi', 'warga tidak mengungsi']], [['pelatihan diadakan', 'pelatihan tidak diadakan'], ['petugas menguasai aplikasi', 'petugas tidak menguasai aplikasi'], ['pelayanan lebih cepat', 'pelayanan tidak lebih cepat']]]), t = R.ri(0, 2), [a, b, c] = L, k = 'Tidak dapat ditarik simpulan yang pasti';
  const d = [[a[0], [Besar(c[0]), Besar(c[1]) + '|Bertentangan dengan rantainya.', Besar(b[1]) + '|Bertentangan dengan premis pertama.', `Belum tentu ${b[0]}|Syaratnya terpenuhi.`, k + '|Rantainya lengkap.'], `${Besar(a[0])} → ${b[0]} → ${c[0]}.`], [c[1], [Besar(a[1]), Besar(a[0]) + '|Jika ini terjadi, ujung rantainya pasti terjadi.', Besar(b[0]) + '|Bertentangan dengan premis kedua.', `Belum tentu ${a[1]}|Ujung rantainya disangkal, jadi pasti.`, k + '|Rantainya bisa ditelusuri mundur.'], `${Besar(c[1])} → ${b[1]} → ${a[1]}.`], [c[0], [k, Besar(a[0]) + '|Akibatnya bisa muncul karena sebab lain.', Besar(b[0]) + '|Ini juga tidak bisa dipastikan.', Besar(a[1]) + '|Ini juga tidak bisa dipastikan.', Besar(b[1]) + '|Ini juga tidak bisa dipastikan.'], 'Yang diketahui hanya ujungnya. Rantai tidak boleh dibaca dari belakang tanpa penyangkalan.']][t];
  return [`Jika ${a[0]}, maka ${b[0]}.<br>Jika ${b[0]}, maka ${c[0]}.<br>${Besar(d[0])}.<br><br>Simpulan yang tepat adalah …`, d[1], d[2], 'Maju jika syarat pertama terjadi. Mundur sambil mengingkari jika ujungnya tidak terjadi. Selain itu, tidak ada simpulan.'];
});
templat('jadwal', 'TIU', 'Analitis', R => {
  const D = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'], K = R.kocok(['Keuangan', 'Umum', 'Hukum', 'Humas', 'Kepegawaian', 'Perencanaan']).slice(0, 5), i = R.ri(1, 4), j = R.kocok([0, 1, 2, 3, 4].filter(x => x !== i && x !== i - 1));
  const p = [`Bagian ${K[i - 1]} rapat tepat sehari sebelum Bagian ${K[i]}.`, `Bagian ${K[j[0]]} rapat pada hari ${D[j[0]]}.`, `Bagian ${K[j[1]]} rapat pada hari ${D[j[1]]}.`], sisa = [0, 1, 2, 3, 4].filter(x => x !== j[0] && x !== j[1]);
  // cari semua susunan yang memenuhi petunjuk; pakai hanya jika tunggal
  const cara = []; for (let a = 0; a < 4; a++) if (sisa.includes(a) && sisa.includes(a + 1)) cara.push(a); if (cara.length !== 1) return null;
  const t = R.satu([i, i - 1, j[2]]);
  return [`Lima bagian (${[...K].sort().join(', ')}) mengadakan rapat pada Senin sampai Jumat, satu bagian per hari. ${R.kocok(p).join(' ')}<br><br>Bagian ${K[t]} rapat pada hari …`, [D[t], ...D.filter((_, n) => n !== t)], `Setelah dua hari terisi, tersisa ${sisa.map(x => D[x]).join(', ')}. Bagian ${K[i - 1]} dan ${K[i]} harus berurutan, jadi menempati ${D[i - 1]} dan ${D[i]}. Bagian ${K[j[2]]} mendapat ${D[j[2]]}.`, 'Isi hari yang disebut pasti dulu. Pasangan yang berurutan biasanya hanya muat di satu tempat.'];
});
templat('posisi', 'TIU', 'Analitis', R => {
  const n = R.ri(18, 45), a = R.ri(4, n - 6), t = R.ri(0, 1), h = n - a + 1, o = R.satu(NAMA_ORANG); if (h === a) return null;
  return t ? [`Dalam sebuah barisan, ${o} berada di urutan ke-${a} dari depan dan ke-${h} dari belakang. Banyak orang dalam barisan itu adalah …`, lima(n, [[n + 1, `${o} dihitung dua kali.`], [n - 1, 'Dikurangi dua, padahal cukup satu.']]), `${a} + ${h} − 1 = ${n}.`, 'Jumlah = posisi depan + posisi belakang − 1, karena orangnya dihitung dua kali.'] : [`Barisan terdiri atas ${n} orang. ${o} berada di urutan ke-${a} dari depan. Urutannya dari belakang adalah ke-…`, lima(h, [[n - a, 'Lupa ditambah 1.'], [h + 1]]), `${n} − ${a} + 1 = ${h}.`, 'Uji versi kecil: dari 3 orang, urutan ke-1 dari depan adalah ke-3 dari belakang (3 − 1 + 1).'];
});
templat('polakode', 'TIU', 'Analitis', R => {
  const p = R.ri(2, 4), q = R.satu([-3, -2, -1, 1, 2, 3]), t = R.ri(0, 1), f = x => t ? x * x + q : p * x + q, [a, b, c, d] = R.kocok([2, 3, 4, 5, 6, 7, 8, 9]), L = [a, b, c].sort((x, y) => x - y);
  return [`Sebuah mesin mengubah angka dengan aturan yang sama: ${L.map(x => `${x} → ${f(x)}`).join(', ')}. Angka ${d} akan menjadi …`, lima(f(d), [[t ? d * d : p * d, `Lupa ${q > 0 ? 'ditambah' : 'dikurangi'} ${Math.abs(q)}.`], [t ? d * d - q : p * d - q, 'Tandanya terbalik.']]), `Aturannya ${t ? 'kuadrat' : `kali ${p}`} lalu ${q > 0 ? 'tambah' : 'kurang'} ${Math.abs(q)}: ${t ? d * d : p * d} ${q > 0 ? '+' : '−'} ${Math.abs(q)} = ${f(d)}.`, 'Tebak aturan dari satu pasangan, lalu uji pada dua pasangan lain sebelum memakainya.'];
});

/* ---------- Figural ---------- */
const tikFS = 'Gambar berikutnya adalah …', tikFA = 'Gambar 1 berubah menjadi gambar 2. Dengan aturan yang sama, gambar 3 berubah menjadi …', tikFB = 'Manakah gambar yang tidak sekelompok dengan yang lain?', tikFK = 'Gambar yang tepat untuk mengisi kotak kosong adalah …';
const w360 = x => ((x % 360) + 360) % 360;
templat('sudut', 'TIU', 'Figural', R => {
  const a = R.ri(0, 3), d = R.satu([1, 3]), I = R.kocok([0, 3, 4]).slice(0, 2), f = i => ({ s: 4, c: (a + d * i) % 4, i: I[i % 2] }), b = f(4);
  return [{ teks: tikFS, baris: [0, 1, 2, 3].map(f).concat('?') }, [b, { ...b, i: I[1] }, { ...b, c: (b.c + 1) % 4 }, { ...b, c: (b.c + 3) % 4 }, { ...b, c: (b.c + 2) % 4, i: I[1] }], `Titik bergerak ${d === 1 ? 'searah' : 'berlawanan arah'} jarum jam dari sudut ke sudut, dan bentuk di tengah bergantian.`, 'Setelah empat langkah titik kembali ke sudut awal, dan bentuk tengah pada gambar kelima sama dengan gambar pertama.'];
});
templat('tukarisi', 'TIU', 'Figural', R => {
  const [a, b, c, d] = R.kocok([0, 3, 4, 5, 6]), t = R.ri(0, 1), g = t ? { g: 1 } : {};
  return [{ teks: tikFA, baris: [{ s: a, i: b, ...g }, { s: b, i: a }, ':', { s: c, i: d, ...g }, '?'] }, [{ s: d, i: c }, { s: d, i: c, g: 1 }, { s: c, i: d }, { s: d, i: a }, { s: b, i: c }], `Bentuk luar dan dalam bertukar tempat${t ? ', dan bentuk dalam berubah menjadi putih' : ''}.`, 'Sebutkan dengan kata: “A berisi B” menjadi “B berisi A”. Setelah itu cek warnanya.'];
});
templat('putaranalogi', 'TIU', 'Figural', R => {
  const [x, y] = R.kocok(BENDA), d = R.satu([90, 180, 270]), a = R.ri(0, 3) * 90, b = R.ri(0, 3) * 90, f = (o, r) => ({ ...o, r: w360(r) }), h = b + d;
  return [{ teks: tikFA, baris: [f(x, a), f(x, a + d), ':', f(y, b), '?'] }, [f(y, h), f(y, h + 90), f(y, h + 180), f(y, h + 270), f(y, h + 45)], `Gambar berputar ${d === 270 ? '90° berlawanan arah' : d + '° searah'} jarum jam.`, 'Tentukan putaran dari satu ujung gambar pertama, lalu terapkan pada ujung gambar ketiga.'];
});
templat('titiksisi', 'TIU', 'Figural', R => {
  const k = R.satu([-1, 0]), S = R.kocok([3, 4, 5, 6]), x = R.satu([3, 4, 5]), sal = R.satu([1, -2].map(z => x + k + z).filter(z => z > 0 && z <= 6)), beda = { s: x, d: sal }, sama = S.map(s => ({ s, d: s + k }));
  return [{ teks: tikFB, baris: [] }, [beda, ...sama], k ? 'Pada empat gambar, titik kurang satu dari banyak sisi. Satu gambar melanggar aturan itu.' : 'Pada empat gambar, titik sama banyak dengan sisi. Satu gambar melanggar aturan itu.', 'Tulis pasangan sisi dan titik di setiap gambar, lalu bandingkan selisihnya.'];
});
templat('kisiputar', 'TIU', 'Figural', R => {
  const o = R.satu(BENDA), a = R.ri(0, 7) * 45, k = R.satu([45, 90]), b = R.satu([45, 90, 135]), f = (r, c) => ({ ...o, r: w360(a + b * r + k * c) }), g = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) g.push(r + c === 4 ? '?' : f(r, c)); const h = f(2, 2).r;
  return [{ teks: tikFK, kisi: g }, [{ ...o, r: h }, ...R.kocok([45, 90, 135, 180, 225, 270, 315]).slice(0, 4).map(z => ({ ...o, r: w360(h + z) }))], `Setiap langkah ke kanan memutar gambar ${k}° searah jarum jam.`, 'Kerjakan baris terakhir saja: lanjutkan putaran dari kotak kedua ke kotak ketiga. Kolom dipakai untuk mengecek.'];
});
templat('gabung', 'TIU', 'Figural', R => {
  const L = R.kocok([0, 3, 4, 5, 6]), P = [[L[0], L[1]], [L[2], L[0]], [L[3], L[2]]], g = P.flatMap(([a, b], i) => [{ s: a }, { s: b }, i === 2 ? '?' : { s: a, i: b }]), [a, b] = P[2];
  return [{ teks: tikFK, kisi: g }, [{ s: a, i: b }, { s: b, i: a }, { s: a, i: L[0] }, { s: a, i: a }, { s: L[0], i: b }], 'Kolom ketiga menggabungkan dua kolom sebelumnya: kolom pertama menjadi bentuk luar, kolom kedua menjadi bentuk dalam.', 'Buktikan aturannya pada baris pertama, lalu terapkan pada baris terakhir. Urutan luar dan dalam sering ditukar oleh pengecoh.'];
});
templat('papancatur', 'TIU', 'Figural', R => {
  const B = R.kocok([0, 3, 4, 5, 6]).slice(0, 4), w = R.ri(0, 1), f = (s, h) => h ? { s, f: 1 } : { s }, g = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) g.push(r + c === 4 ? '?' : f(B[r], (r + c + w) % 2)); const h = w % 2;
  return [{ teks: tikFK, kisi: g }, [f(B[2], h), f(B[2], !h), f(B[1], h), f(B[0], h), f(B[3], h)], 'Bentuknya tetap di setiap baris, dan warnanya berselang-seling.', 'Baris menentukan bentuk. Setelah itu warna kotak terakhir sama dengan kotak kiri atas.'];
});

/* ---------- TWK ---------- */
// Tabel pasal: [pasal, pokok isi]. Bunyi dicocokkan dengan naskah UUD 1945.
const PASAL = [
  ['Pasal 1 ayat (1)', 'negara kesatuan yang berbentuk republik'], ['Pasal 1 ayat (2)', 'kedaulatan berada di tangan rakyat'], ['Pasal 1 ayat (3)', 'Indonesia adalah negara hukum'],
  ['Pasal 7', 'masa jabatan presiden dan wakil presiden'], ['Pasal 18', 'pemerintahan daerah'], ['Pasal 20A', 'fungsi dan hak DPR'], ['Pasal 22', 'peraturan pemerintah pengganti undang-undang'], ['Pasal 22E', 'pemilihan umum'],
  ['Pasal 23E', 'Badan Pemeriksa Keuangan'], ['Pasal 24B', 'Komisi Yudisial'], ['Pasal 24C', 'Mahkamah Konstitusi'], ['Pasal 26', 'warga negara dan penduduk'], ['Pasal 27 ayat (1)', 'kesamaan kedudukan dalam hukum dan pemerintahan'],
  ['Pasal 27 ayat (2)', 'hak atas pekerjaan dan penghidupan yang layak'], ['Pasal 27 ayat (3)', 'hak dan kewajiban dalam upaya pembelaan negara'], ['Pasal 28', 'kemerdekaan berserikat dan berkumpul'], ['Pasal 29 ayat (2)', 'kemerdekaan memeluk agama dan beribadat'],
  ['Pasal 30 ayat (1)', 'usaha pertahanan dan keamanan negara'], ['Pasal 31 ayat (1)', 'hak mendapat pendidikan'], ['Pasal 31 ayat (4)', 'anggaran pendidikan sekurang-kurangnya 20%'], ['Pasal 32 ayat (2)', 'bahasa daerah sebagai kekayaan budaya nasional'],
  ['Pasal 33 ayat (1)', 'perekonomian berasas kekeluargaan'], ['Pasal 33 ayat (3)', 'penguasaan bumi, air, dan kekayaan alam'], ['Pasal 34 ayat (1)', 'fakir miskin dan anak telantar'], ['Pasal 35', 'bendera negara'], ['Pasal 36', 'bahasa negara'], ['Pasal 36A', 'lambang negara'], ['Pasal 36B', 'lagu kebangsaan'], ['Pasal 37', 'perubahan UUD'],
];
templat('pasal', 'TWK', 'UUD 1945', R => {
  const [a, ...l] = R.kocok(PASAL).slice(0, 5), t = R.ri(0, 1);
  return t ? [`Dalam UUD 1945, ketentuan tentang ${a[1]} terdapat pada …`, [a[0], ...l.map(x => `${x[0]}|Tentang ${x[1]}.`)], `${a[0]} mengatur ${a[1]}.`, 'Kelompokkan: 1 bentuk negara, 18 daerah, 19–22B DPR dan DPD, 24 kehakiman, 27–34 warga negara, 35–36C atribut negara, 37 perubahan.'] : [`${a[0]} UUD 1945 mengatur tentang …`, [a[1], ...l.map(x => `${x[1]}|Diatur dalam ${x[0]}.`)], `${a[0]} mengatur ${a[1]}.`, 'Coret dulu pilihan dari bab yang jauh. Angka pasal yang berdekatan biasanya membahas tema yang sama.'];
});
const LEMBAGA = [
  ['Majelis Permusyawaratan Rakyat', 'mengubah dan menetapkan UUD'], ['Dewan Perwakilan Rakyat', 'memegang kekuasaan membentuk undang-undang'], ['Presiden', 'memegang kekuasaan pemerintahan'], ['Mahkamah Agung', 'menguji peraturan di bawah undang-undang terhadap undang-undang'],
  ['Mahkamah Konstitusi', 'menguji undang-undang terhadap UUD'], ['Komisi Yudisial', 'mengusulkan pengangkatan hakim agung'], ['Badan Pemeriksa Keuangan', 'memeriksa pengelolaan dan tanggung jawab keuangan negara'], ['Dewan Perwakilan Daerah', 'mengajukan rancangan undang-undang yang berkaitan dengan otonomi daerah kepada DPR'],
];
templat('lembaga', 'TWK', 'UUD 1945', R => {
  const [a, ...l] = R.kocok(LEMBAGA).slice(0, 5), t = R.ri(0, 1);
  return t ? [`Lembaga yang menurut UUD 1945 ${a[1]} adalah …`, [a[0], ...l.map(x => `${x[0]}|Lembaga ini ${x[1]}.`)], `Menurut UUD 1945, ${a[0]} ${a[1]}.`, 'Cari kata kerja di soal: mengubah UUD (MPR), membentuk (DPR), menguji (MA atau MK), mengusulkan hakim agung (KY), memeriksa keuangan (BPK).'] : [`Menurut UUD 1945, ${a[0]} …`, [a[1], ...l.map(x => `${x[1]}|Ini kewenangan ${x[0]}.`)], `${a[0]} ${a[1]}.`, 'MA dan MK paling sering ditukar. MK selalu berurusan dengan undang-undang terhadap UUD.'];
});
const SILA = [['pertama', 'bintang', 'Ketuhanan Yang Maha Esa', ['menghormati ibadah pemeluk agama lain', 'tidak memaksakan agama kepada orang lain', 'bekerja sama antarpemeluk agama dalam menjaga kerukunan']], ['kedua', 'rantai', 'Kemanusiaan yang Adil dan Beradab', ['menolong korban kecelakaan tanpa memandang asalnya', 'tidak bersikap semena-mena terhadap orang lain', 'menggalang dana untuk pengungsi di negara lain']], ['ketiga', 'pohon beringin', 'Persatuan Indonesia', ['memakai bahasa Indonesia dalam pertemuan yang dihadiri banyak suku', 'mendahulukan kepentingan bangsa di atas kepentingan golongan', 'bangga memakai produk dalam negeri']], ['keempat', 'kepala banteng', 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan', ['menerima hasil rapat meskipun usulnya ditolak', 'memakai hak pilih dalam pemilihan ketua RT', 'membahas aturan lingkungan bersama semua warga']], ['kelima', 'padi dan kapas', 'Keadilan Sosial bagi Seluruh Rakyat Indonesia', ['membagi bantuan sesuai kebutuhan tanpa pilih kasih', 'hidup hemat dan tidak bergaya mewah', 'menghargai hasil karya orang lain']]];
templat('sila', 'TWK', 'Pancasila', R => {
  const [a, ...l] = R.kocok(SILA), t = R.ri(0, 2), p = R.satu(a[3]);
  return [[`Sikap “${p}” paling mencerminkan sila …`, [Besar(a[0]), ...l.map(x => `${Besar(x[0])}|Contohnya ${x[3][0]}.`)], `Sikap itu termasuk pengamalan sila ${a[0]}, ${a[2]}.`, 'Cari kata kuncinya: agama (1), menolong sesama (2), bangsa dan persatuan (3), musyawarah atau memilih (4), adil dan karya (5).'], [`Lambang sila ${a[0]} Pancasila adalah …`, [a[1], ...l.map(x => `${x[1]}|Lambang sila ${x[0]}.`)], `Sila ${a[0]}, ${a[2]}, dilambangkan dengan ${a[1]}.`, 'Urutannya: bintang, rantai, beringin, banteng, padi dan kapas.'], [`Pada perisai Garuda Pancasila, ${a[1]} melambangkan sila …`, [a[2], ...l.map(x => `${x[2]}|Lambangnya ${x[1]}.`)], `${Besar(a[1])} melambangkan sila ${a[0]}, yaitu ${a[2]}.`, 'Beringin tempat berteduh bersama (persatuan), banteng suka berkumpul (musyawarah).']][t];
});
const TOKOH = [['Sayuti Melik', 'mengetik naskah proklamasi'], ['Fatmawati', 'menjahit bendera pusaka'], ['Mohammad Natsir', 'mengajukan Mosi Integral tahun 1950'], ['Wage Rudolf Supratman', 'menciptakan lagu Indonesia Raya'], ['Mpu Tantular', 'menulis kakawin Sutasoma'], ['Soetomo', 'mendirikan Budi Utomo bersama pelajar STOVIA'], ['Ki Hajar Dewantara', 'mendirikan Taman Siswa'], ['Djuanda Kartawidjaja', 'mengumumkan deklarasi tentang wilayah perairan Indonesia tahun 1957'], ['Laksamana Maeda', 'menyediakan rumahnya untuk perumusan naskah proklamasi']];
templat('tokoh', 'TWK', 'Sejarah dan NKRI', R => {
  const [a, ...l] = R.kocok(TOKOH).slice(0, 5), t = R.ri(0, 1);
  return t ? [`Tokoh yang ${a[1]} adalah …`, [a[0], ...l.map(x => `${x[0]}|Perannya ${x[1]}.`)], `${a[0]} ${a[1]}.`, 'Pasangkan tokoh dengan satu kata kerja: mengetik, menjahit, menciptakan, mendirikan, mengajukan.'] : [`Peran ${a[0]} dalam sejarah Indonesia adalah …`, [a[1], ...l.map(x => `${x[1]}|Ini peran ${x[0]}.`)], `${a[0]} ${a[1]}.`, 'Coret peran yang zamannya jauh berbeda. Biasanya langsung tersisa dua atau tiga pilihan.'];
});
templat('gariswaktu', 'TWK', 'Sejarah dan NKRI', R => {
  const T = [['Berdirinya Budi Utomo', 1908], ['Sumpah Pemuda', 1928], ['Proklamasi Kemerdekaan', 1945], ['Serangan Umum 1 Maret', 1949], ['Kembali ke negara kesatuan', 1950], ['Konferensi Asia Afrika', 1955], ['Deklarasi Djuanda', 1957], ['Dekrit Presiden 5 Juli', 1959], ['Pepera di Irian Barat', 1969], ['Perubahan pertama UUD 1945', 1999]];
  const p = R.kocok(T).slice(0, 3).sort((a, b) => a[1] - b[1]), U = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 1, 0]].map(u => u.map(i => p[i][0]).join(' – '));
  return ['Urutan peristiwa dari yang paling awal adalah …', U, `${p.map(x => `${x[0]} (${x[1]})`).join(', ')}.`, 'Tentukan peristiwa paling awal dulu, lalu coret pilihan yang tidak diawali peristiwa itu.'];
});
templat('awalandi', 'TWK', 'Bahasa Indonesia', R => {
  const [s, k, t] = R.satu([['Dokumen itu', 'simpan', 'atas lemari'], ['Surat undangan', 'letakkan', 'dalam map'], ['Poster kegiatan', 'pasang', 'depan kantor'], ['Kendaraan tamu', 'parkir', 'samping gedung'], ['Kursi tambahan', 'tata', 'belakang aula'], ['Berkas pelamar', 'kumpulkan', 'ruang rapat'], ['Formulir', 'isi', 'loket pertama'], ['Kotak saran', 'taruh', 'dekat pintu']]);
  const f = (a, b) => `${s} ${a ? 'di' : 'di '}${k} ${b ? 'di ' : 'di'}${t}.`;
  return ['Penulisan yang tepat sesuai ejaan terdapat pada kalimat …', [f(1, 1), f(0, 1) + `|“Di${k}” kata kerja pasif, jadi dirangkai.`, f(1, 0) + `|“Di ${t.split(' ')[0]}” menunjukkan tempat, jadi dipisah.`, f(0, 0) + '|Kedua penulisannya terbalik.', `${s} di-${k} di ${t}.|Awalan tidak memakai tanda hubung.`], `“Di${k}” adalah kata kerja, jadi dirangkai. “Di ${t}” menunjukkan tempat, jadi dipisah.`, 'Uji dengan awalan “me-”. Jika bisa diganti menjadi kata kerja aktif, tulis serangkai.'];
});
templat('pasangankata', 'TWK', 'Bahasa Indonesia', R => {
  const K = [['bukan', 'melainkan', x => `${x[0]} bukan ${x[1]}, … ${x[2]}.`, [['Yang dibahas', 'anggaran', 'jadwal kegiatan'], ['Tujuan rapat ini', 'mencari kesalahan', 'mencari penyelesaian'], ['Ia', 'staf magang', 'pegawai tetap']]], ['tidak', 'tetapi', x => `${x[0]} tidak ${x[1]}, … ${x[2]}.`, [['Usul itu', 'ditolak', 'ditunda'], ['Kantor itu', 'besar', 'tertata rapi'], ['Hasilnya', 'sempurna', 'cukup memuaskan']]], ['baik', 'maupun', x => `Baik ${x[0]} … ${x[1]} ${x[2]}.`, [['pimpinan', 'staf', 'wajib mengikuti apel'], ['warga', 'petugas', 'harus menjaga kebersihan']]], ['tidak hanya', 'tetapi juga', x => `${x[0]} tidak hanya ${x[1]}, … ${x[2]}.`, [['Pelatihan itu', 'menambah ilmu', 'memperluas jaringan'], ['Aplikasi ini', 'cepat', 'mudah dipakai']]], ['antara', 'dan', x => `Perjanjian antara ${x[0]} … ${x[1]} ${x[2]}.`, [['kedua desa', 'pemerintah kabupaten', 'sudah ditandatangani'], ['penjual', 'pembeli', 'harus dibuat tertulis']]]];
  const a = R.satu(K), l = R.kocok(['melainkan', 'tetapi', 'maupun', 'tetapi juga', 'dan', 'sehingga', 'dengan'].filter(x => x !== a[1] && !(a[1].startsWith('tetapi') && x.startsWith('tetapi')))).slice(0, 4);
  return [`${a[2](R.satu(a[3]))}<br><br>Kata yang tepat untuk mengisi titik-titik adalah …`, [a[1], ...l], `Kata “${a[0]}” berpasangan dengan “${a[1]}”.`, 'Hafalkan pasangannya: bukan – melainkan, tidak – tetapi, baik – maupun, tidak hanya – tetapi juga, antara – dan.'];
});

/* ---------- SKB ---------- */
// Tabel istilah per rumpun: [istilah, ciri]. Definisi diringkas dari undang-undang yang disebut.
const ISTILAH = [
  ['Pelayanan dan administrasi', 'Menurut UU Nomor 43 Tahun 2009, arsip', '', [['aktif', 'frekuensi penggunaannya tinggi atau terus-menerus'], ['inaktif', 'frekuensi penggunaannya telah menurun'], ['statis', 'memiliki nilai kesejarahan dan berketerangan dipermanenkan'], ['vital', 'menjadi persyaratan dasar kelangsungan operasional pencipta arsip'], ['terjaga', 'berkaitan dengan keberadaan dan kelangsungan hidup bangsa dan negara']], 'Aktif dan inaktif dibedakan oleh frekuensi pakai, statis oleh nilai sejarah, vital oleh kelangsungan operasi.'],
  ['Pelayanan dan administrasi', 'Menurut UU Nomor 30 Tahun 2014, istilah untuk', '', [['atribusi', 'pemberian kewenangan oleh UUD 1945 atau undang-undang'], ['delegasi', 'pelimpahan kewenangan dengan tanggung jawab beralih ke penerima'], ['mandat', 'pelimpahan kewenangan dengan tanggung jawab tetap pada pemberi'], ['dispensasi', 'persetujuan yang menjadi pengecualian terhadap larangan atau perintah'], ['konsesi', 'persetujuan dari kesepakatan pengelolaan fasilitas umum atau sumber daya alam'], ['diskresi', 'keputusan untuk mengatasi persoalan konkret saat aturan tidak mengatur atau tidak jelas']], 'Tiga sumber wewenang: atribusi diberi undang-undang, delegasi pindah tanggung jawab, mandat tetap pada pemberi.'],
  ['Pemerintahan dan regulasi', 'Menurut UU Nomor 23 Tahun 2014, istilah untuk', '', [['desentralisasi', 'penyerahan urusan pemerintahan oleh pusat kepada daerah otonom'], ['dekonsentrasi', 'pelimpahan sebagian urusan pusat kepada gubernur sebagai wakil pemerintah pusat'], ['tugas pembantuan', 'penugasan kepada daerah otonom untuk melaksanakan sebagian urusan'], ['urusan absolut', 'urusan yang sepenuhnya menjadi kewenangan pemerintah pusat'], ['urusan konkuren', 'urusan yang dibagi antara pusat, provinsi, dan kabupaten/kota']], 'Penyerahan = desentralisasi, pelimpahan = dekonsentrasi, penugasan = tugas pembantuan.'],
  ['Keuangan dan kinerja', 'Istilah pemeriksaan atau pengendalian untuk', '', [['pemeriksaan keuangan', 'pemeriksaan atas laporan keuangan'], ['pemeriksaan kinerja', 'pemeriksaan atas aspek ekonomi, efisiensi, dan efektivitas'], ['pemeriksaan dengan tujuan tertentu', 'pemeriksaan di luar pemeriksaan keuangan dan kinerja'], ['penilaian risiko', 'unsur SPIP berupa pengenalan dan analisis kemungkinan kejadian yang mengancam tujuan'], ['pemantauan pengendalian intern', 'unsur SPIP berupa penilaian mutu pengendalian dari waktu ke waktu']], 'Tiga jenis pemeriksaan BPK: keuangan (laporannya), kinerja (hasil dan hematnya), tujuan tertentu (selain keduanya).'],
];
ISTILAH.forEach(([sub, awal, , l, t], n) => templat('istilah' + 'abcd'[n], 'SKB', sub, R => {
  const [a, ...k] = R.kocok(l).slice(0, 5), arsip = n === 0;
  return R.ri(0, 1) ? [`${awal} ${arsip ? 'yang ' : ''}“${a[1]}” ${arsip ? 'disebut arsip' : 'adalah'} …`, [a[0], ...k.map(x => `${x[0]}|Cirinya: ${x[1]}.`)], `Ciri ${arsip ? 'arsip ' : ''}${a[0]}: ${a[1]}.`, t] : [`Ciri ${arsip ? 'arsip ' : ''}${a[0]} adalah …`, [a[1], ...k.map(x => `${x[1]}|Ini ciri ${arsip ? 'arsip ' : ''}${x[0]}.`)], `Ciri ${arsip ? 'arsip ' : ''}${a[0]}: ${a[1]}.`, t];
}));
const URUSAN = [['absolut', ['politik luar negeri', 'pertahanan', 'keamanan', 'yustisi', 'moneter dan fiskal nasional', 'agama']], ['wajib pelayanan dasar', ['pendidikan', 'kesehatan', 'pekerjaan umum dan penataan ruang', 'perumahan rakyat dan kawasan permukiman', 'sosial']], ['wajib nonpelayanan dasar', ['tenaga kerja', 'pangan', 'pertanahan', 'lingkungan hidup', 'perhubungan', 'komunikasi dan informatika', 'penanaman modal']], ['pilihan', ['kelautan dan perikanan', 'pariwisata', 'pertanian', 'kehutanan', 'perdagangan', 'perindustrian', 'transmigrasi']]];
templat('urusan', 'SKB', 'Pemerintahan dan regulasi', R => {
  const [a, ...l] = R.kocok(URUSAN), s = l.flatMap(x => x[1].map(y => [y, x[0]])), k = R.kocok(s).slice(0, 4), b = R.satu(a[1]);
  return [`Yang termasuk urusan pemerintahan ${a[0]} menurut UU Nomor 23 Tahun 2014 adalah …`, [b, ...k.map(x => `${x[0]}|Ini urusan ${x[1]}.`)], `Urusan ${a[0]} antara lain ${a[1].slice(0, 5).join(', ')}.`, 'Absolut milik pusat, pelayanan dasar menyangkut kebutuhan pokok warga, dan pilihan bergantung pada potensi daerah.'];
});
const DISIPLIN = [['ringan', ['teguran lisan', 'teguran tertulis', 'pernyataan tidak puas secara tertulis']], ['sedang', ['pemotongan tunjangan kinerja 25% selama 6 bulan', 'pemotongan tunjangan kinerja 25% selama 9 bulan', 'pemotongan tunjangan kinerja 25% selama 12 bulan']], ['berat', ['penurunan jabatan setingkat lebih rendah selama 12 bulan', 'pembebasan dari jabatan menjadi jabatan pelaksana selama 12 bulan', 'pemberhentian dengan hormat tidak atas permintaan sendiri']]];
templat('disiplin', 'SKB', 'Manajemen ASN', R => {
  const [a, b, c] = R.kocok(DISIPLIN), k = R.kocok([...b[1].map(x => [x, b[0]]), ...c[1].map(x => [x, c[0]])]).slice(0, 4);
  return [`Menurut PP Nomor 94 Tahun 2021, yang termasuk hukuman disiplin tingkat ${a[0]} adalah …`, [R.satu(a[1]), ...k.map(x => `${x[0]}|Ini tingkat ${x[1]}.`)], `Hukuman tingkat ${a[0]}: ${a[1].join('; ')}.`, 'Ringan = kata-kata, sedang = uang, berat = jabatan.'];
});
templat('jabatan', 'SKB', 'Manajemen ASN', R => {
  const M = ['jabatan pimpinan tinggi utama', 'jabatan pimpinan tinggi madya', 'jabatan pimpinan tinggi pratama', 'jabatan administrator', 'jabatan pengawas'], N = ['jabatan fungsional', 'jabatan pelaksana'];
  return [`Menurut UU Nomor 20 Tahun 2023, yang termasuk jabatan nonmanajerial adalah …`, [R.satu(N), ...R.kocok(M).slice(0, 4).map(x => x + '|Ini jabatan manajerial.')], 'Jabatan nonmanajerial hanya dua: fungsional dan pelaksana.', 'Manajerial berarti memimpin unit. Tiga jenjang pimpinan tinggi, administrator, dan pengawas semuanya manajerial.'];
});
templat('swot', 'SKB', 'Keuangan dan kinerja', R => {
  const S = [['kekuatan (strength)', 'dari dalam dan menguntungkan', ['pegawai unit ini sudah terlatih memakai aplikasi terbaru', 'instansi memiliki gedung layanan yang luas dan mudah dijangkau', 'prosedur kerja unit sudah tertata dan terdokumentasi']], ['kelemahan (weakness)', 'dari dalam dan merugikan', ['jumlah petugas loket di unit ini kurang', 'peralatan kantor sudah tua dan sering rusak', 'arsip unit belum tertata']], ['peluang (opportunity)', 'dari luar dan menguntungkan', ['jaringan internet di wilayah itu makin luas berkat program pusat', 'perguruan tinggi setempat menawarkan kerja sama', 'minat masyarakat terhadap layanan daring meningkat']], ['ancaman (threat)', 'dari luar dan merugikan', ['serangan siber terhadap situs pemerintah makin sering', 'cuaca ekstrem sering memutus jalan menuju kantor layanan', 'harga bahan bangunan naik di pasaran']]], [a, ...l] = R.kocok(S), k = R.satu(a[2]);
  return [`Dalam analisis SWOT sebuah instansi ditemukan bahwa ${k}. Kondisi ini termasuk …`, [a[0], ...l.map(x => `${x[0]}|Ini berasal ${x[1]}.`), 'sasaran strategis|Ini hasil perencanaan, bukan unsur SWOT.'], `Kondisi itu berasal ${a[1]}.`, 'Ajukan dua pertanyaan: dari dalam atau luar, lalu menguntungkan atau merugikan.'];
});
templat('risiko', 'SKB', 'Keuangan dan kinerja', R => {
  const N = R.kocok(['kebocoran data', 'keterlambatan pengadaan', 'kerusakan peralatan', 'kesalahan pencatatan', 'pemadaman listrik', 'kekurangan petugas']).slice(0, 5), s = N.map(n => [n, R.ri(1, 5), R.ri(1, 5)]), v = s.map(x => x[1] * x[2]), m = Math.max(...v); if (v.filter(x => x === m).length > 1) return null;
  const i = v.indexOf(m), o = s.map((x, j) => `${Besar(x[0])}|Tingkat risikonya ${x[1]} × ${x[2]} = ${v[j]}.`);
  return [`Tingkat risiko dihitung dari kemungkinan × dampak.<br>${s.map(x => `${Besar(x[0])}: kemungkinan ${x[1]}, dampak ${x[2]}`).join('<br>')}<br><br>Risiko yang harus ditangani lebih dulu adalah …`, [Besar(N[i]), ...o.filter((_, j) => j !== i)], `${Besar(N[i])} memiliki tingkat risiko tertinggi: ${s[i][1]} × ${s[i][2]} = ${m}.`, 'Kalikan, jangan dijumlahkan. Mulai dari baris yang kedua angkanya sama-sama besar.'];
});
templat('capaian', 'SKB', 'Keuangan dan kinerja', R => {
  const t = R.ri(4, 40) * 10, p = R.satu([60, 70, 75, 80, 85, 90, 95, 105, 110, 120, 125]), r = t * p / 100, [x, u] = R.satu([['berkas yang diselesaikan', 'berkas'], ['pegawai yang dilatih', 'orang'], ['desa yang didampingi', 'desa'], ['izin yang diterbitkan', 'izin']]); if (!Number.isInteger(r)) return null;
  return [`Target ${x} adalah ${angka(t)} ${u}, dan realisasinya ${angka(r)} ${u}. Persentase capaian kinerjanya adalah …`, lima(p, [[Math.round(t / r * 100), 'Pembilang dan penyebutnya tertukar.'], [Math.abs(100 - p), 'Ini selisihnya dari target.']], v => v + '%', 5), `${angka(r)} ÷ ${angka(t)} × 100% = ${p}%.`, `10% dari target adalah ${angka(t / 10)}. Hitung berapa kali muat di realisasi.`];
});
