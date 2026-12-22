// Pembangkit variasi: setiap templat menghasilkan soal dengan angka, nama, atau susunan berbeda.
// buat(R) mengembalikan [pertanyaan, [benar, pengecoh...], pembahasan, trik]. R adalah alat acak berbenih,
// sehingga benih yang sama selalu menghasilkan soal yang sama.
const VARIASI = [];
const templat = (id, tes, sub, buat) => VARIASI.push({ id: 'v.' + id, tes, sub, buat });
const alat = acak => {
  const ri = (a, b) => a + Math.floor(acak() * (b - a + 1));
  const kocok = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  return { ri, kocok, satu: a => a[ri(0, a.length - 1)] };
};
const angka = n => n.toLocaleString('id-ID', { maximumFractionDigits: 2 });
// Susun lima pilihan unik. kandidat: [nilai, catatan]; sisanya diisi angka di sekitar jawaban.
const lima = (benar, kandidat = [], fmt = angka, langkah = 1) => {
  const ada = new Set([fmt(benar)]), o = [fmt(benar)];
  const coba = (v, c) => { const t = fmt(v); if (o.length < 5 && v > 0 && !ada.has(t)) { ada.add(t); o.push(c ? t + '|' + c : t); } };
  kandidat.forEach(([v, c]) => coba(v, c));
  for (let k = 1; o.length < 5; k++) { coba(benar + k * langkah); coba(benar - k * langkah); }
  return o;
};
const rp = n => 'Rp' + angka(n);

/* ---------- TIU: Berhitung ---------- */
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

/* ---------- TIU: Deret ---------- */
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

/* ---------- TIU: Perbandingan kuantitatif ---------- */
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

/* ---------- TIU: Soal cerita ---------- */
const NAMA_ORANG = ['Adi', 'Bima', 'Citra', 'Dewi', 'Eko', 'Fitri', 'Gilang', 'Hani', 'Intan', 'Joko', 'Kartika', 'Lukman', 'Maya', 'Nanda', 'Putri', 'Rizal', 'Sari', 'Tono', 'Wulan', 'Yusuf'];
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

/* ---------- TIU: Verbal ---------- */
const RELASI = [
  ['alat ukur : besaran yang diukur', 'mengukur', [['Termometer', 'Suhu'], ['Barometer', 'Tekanan udara'], ['Higrometer', 'Kelembapan udara'], ['Anemometer', 'Kecepatan angin'], ['Altimeter', 'Ketinggian'], ['Speedometer', 'Laju kendaraan']]],
  ['hewan : suaranya', 'bersuara', [['Kuda', 'Meringkik'], ['Kambing', 'Mengembik'], ['Ayam jantan', 'Berkokok'], ['Singa', 'Mengaum'], ['Anjing', 'Menggonggong'], ['Sapi', 'Melenguh']]],
  ['profesi : alat kerjanya', 'bekerja dengan alat', [['Penebang kayu', 'Kapak'], ['Penjahit', 'Jarum'], ['Petani', 'Cangkul'], ['Nelayan', 'Jala'], ['Pelukis', 'Kuas'], ['Tukang kayu', 'Gergaji']]],
  ['bahan : hasil olahannya', 'diolah menjadi', [['Kedelai', 'Tempe'], ['Gandum', 'Terigu'], ['Susu', 'Keju'], ['Tanah liat', 'Gerabah'], ['Tebu', 'Gula'], ['Karet', 'Ban']]],
  ['ilmu : objek yang dipelajari', 'mempelajari', [['Botani', 'Tumbuhan'], ['Zoologi', 'Hewan'], ['Astronomi', 'Benda langit'], ['Geologi', 'Batuan bumi'], ['Mikologi', 'Jamur'], ['Demografi', 'Penduduk']]],
  ['kendaraan : jalurnya', 'melintas di', [['Kereta', 'Rel'], ['Mobil', 'Jalan raya'], ['Kapal', 'Laut'], ['Pesawat', 'Udara']]],
  ['kata : lawan katanya', 'berlawanan arti dengan', [['Hemat', 'Boros'], ['Rajin', 'Malas'], ['Sementara', 'Permanen'], ['Pasang', 'Surut'], ['Langka', 'Lazim'], ['Maju', 'Mundur']]],
  ['kata : persamaan katanya', 'searti dengan', [['Absah', 'Sah'], ['Mandiri', 'Swadaya'], ['Imbauan', 'Seruan'], ['Hibah', 'Pemberian']]],
];
templat('relasi', 'TIU', 'Analogi', R => {
  const [r, ...lain] = R.kocok(RELASI), [s, b] = R.kocok(r[2]), balik = R.kocok(r[2]).find(p => p !== s && p !== b), simetris = /lawan kata|persamaan/.test(r[0]);
  const T = p => p.join(' : '), kec = lain.slice(0, simetris ? 4 : 3).map(l => T(R.satu(l[2])) + '|Hubungannya ' + l[0] + '.');
  if (!simetris) kec.unshift(balik[1] + ' : ' + balik[0] + '|Hubungannya benar, tetapi urutannya terbalik.');
  return [T(s).toUpperCase() + ' = … : …', [T(b), ...kec], `${s[0]} ${r[1]} ${s[1].toLowerCase()}, dan ${b[0].toLowerCase()} ${r[1]} ${b[1].toLowerCase()}. Polanya ${r[0]}.`, `Buat kalimat penghubung “A ${r[1]} B”, lalu tempelkan ke setiap pilihan. Cek juga arahnya.`];
});
const SYARAT = [
  ['hujan turun', 'hujan tidak turun', 'lapangan basah', 'lapangan tidak basah'], ['anggaran disetujui', 'anggaran tidak disetujui', 'proyek dimulai', 'proyek tidak dimulai'],
  ['Rian lulus ujian', 'Rian tidak lulus ujian', 'Rian mendapat hadiah', 'Rian tidak mendapat hadiah'], ['jaringan terputus', 'jaringan tidak terputus', 'layanan daring berhenti', 'layanan daring tidak berhenti'],
  ['harga pupuk naik', 'harga pupuk tidak naik', 'biaya tanam bertambah', 'biaya tanam tidak bertambah'], ['pimpinan hadir', 'pimpinan tidak hadir', 'rapat dibuka', 'rapat tidak dibuka'],
];
const Besar = s => s[0].toUpperCase() + s.slice(1);
templat('jikamaka', 'TIU', 'Silogisme', R => {
  const [p, np, q, nq] = R.satu(SYARAT), t = R.ri(0, 3), kosong = 'Tidak dapat ditarik simpulan yang pasti';
  const d = [
    [p, [Besar(q), Besar(nq) + '|Bertentangan dengan premis pertama.', Besar(np) + '|Bertentangan dengan premis kedua.', `Belum tentu ${q}|Syaratnya terpenuhi, jadi akibatnya pasti.`, kosong + '|Syaratnya terpenuhi, jadi bisa disimpulkan.'], 'Syaratnya terpenuhi, jadi akibatnya pasti terjadi (modus ponens).'],
    [nq, [Besar(np), Besar(p) + '|Jika ini terjadi, akibatnya juga pasti terjadi.', Besar(q) + '|Bertentangan dengan premis kedua.', `Belum tentu ${np}|Akibatnya tidak terjadi, jadi syaratnya pasti tidak terjadi.`, kosong + '|Akibatnya disangkal, jadi bisa disimpulkan.'], 'Akibatnya tidak terjadi, jadi syaratnya pasti tidak terjadi (modus tollens).'],
    [q, [kosong, Besar(p) + '|Jebakan utama. Akibat yang sama bisa punya sebab lain.', Besar(np) + '|Ini juga tidak bisa dipastikan.', Besar(nq) + '|Bertentangan dengan premis kedua.', `Setiap kali ${q}, pasti ${p}|Ini membalik arah premis.`], 'Yang diketahui hanya akibatnya. Sebabnya bisa hal lain, jadi tidak ada simpulan yang pasti.'],
    [np, [kosong, Besar(nq) + '|Jebakan utama. Akibatnya masih bisa terjadi karena sebab lain.', Besar(q) + '|Ini juga tidak bisa dipastikan.', Besar(p) + '|Bertentangan dengan premis kedua.', `Setiap kali ${np}, pasti ${nq}|Premis tidak menyatakan ini.`], 'Syaratnya tidak terjadi, tetapi akibatnya masih bisa terjadi karena sebab lain.'],
  ][t];
  return [`Jika ${p}, maka ${q}.<br>${Besar(d[0])}.<br><br>Simpulan yang tepat adalah …`, d[1], d[2], 'Yang sah hanya dua: syarat terjadi maka akibat terjadi, dan akibat tidak terjadi maka syarat tidak terjadi. Dua pola lain tidak dapat disimpulkan.'];
});
templat('kuantor', 'TIU', 'Silogisme', R => {
  const [a, b, c] = R.satu([['peserta pelatihan', 'penerima sertifikat', 'staf keuangan'], ['anggota koperasi', 'pemilik buku tabungan', 'warga RT 05'], ['relawan', 'pemakai rompi biru', 'mahasiswa'], ['pendonor darah', 'orang yang lolos pemeriksaan kesehatan', 'pegawai dinas'], ['pustakawan', 'pembaca arsip kuno', 'penghuni asrama']]), t = R.ri(0, 3);
  const [k1, k2, jaw, x] = [
    ['Semua', 'Semua', 0, `Semua ${c} berada di dalam kelompok ${a}, dan semua ${a} berada di dalam kelompok ${b}.`], ['Semua', 'Sebagian', 1, `Hanya sebagian ${c} yang masuk kelompok ${a}, dan bagian itulah yang pasti termasuk ${b}.`],
    ['Sebagian', 'Semua', 4, `Hanya sebagian ${a} yang termasuk ${b}. Bisa jadi ${c} berada di bagian yang lain.`], ['Sebagian', 'Sebagian', 4, 'Dua premis “sebagian” tidak menjamin kedua kelompok beririsan.']][t];
  const o = [`Semua ${c} adalah ${b}`, t === 0 ? `Sebagian ${c} bukan ${b}` : `Sebagian ${c} adalah ${b}`, `Tidak ada ${c} yang merupakan ${b}`, `Semua ${b} adalah ${c}`, `Hubungan ${c} dan ${b} tidak dapat disimpulkan`];
  return [`${k1} ${a} adalah ${b}.<br>${k2} ${c} adalah ${a}.<br><br>Simpulan yang tepat adalah …`, [o[jaw], ...o.filter((_, i) => i !== jaw)], x, `Penghubungnya “${a}”. Premis yang memuat penghubung di depan harus “semua”. Jika “sebagian”, rantainya putus.`];
});
templat('urutan', 'TIU', 'Analitis', R => {
  const o = R.kocok(NAMA_ORANG).slice(0, 5), [hal, naik, turun] = R.satu([['Nilai', 'lebih tinggi daripada', 'lebih rendah daripada'], ['Usia', 'lebih tua daripada', 'lebih muda daripada'], ['Gaji', 'lebih besar daripada', 'lebih kecil daripada']]);
  const p = R.kocok([0, 1, 2, 3]).map(i => R.ri(0, 1) ? `${hal} ${o[i]} ${naik} ${o[i + 1]}.` : `${hal} ${o[i + 1]} ${turun} ${o[i]}.`), t = R.ri(1, 3), ket = ['', 'kedua dari atas', 'tepat di tengah', 'kedua dari bawah'][t];
  return [p.join(' ') + `<br><br>Jika diurutkan dari yang ${naik.split(' ')[1] === 'tua' ? 'tertua' : 'ter' + naik.split(' ')[1]}, siapa yang berada di urutan ${ket}?`, [o[t], ...o.filter((_, i) => i !== t)], `Urutannya: ${o.join(' > ')}. Urutan ${ket} adalah ${o[t]}.`, 'Ubah semua kalimat ke arah yang sama (pakai tanda >), lalu sambungkan nama yang muncul dua kali.'];
});
templat('sandi', 'TIU', 'Analitis', R => {
  const [a, b] = R.kocok(['BUKU', 'MEJA', 'DESA', 'KOTA', 'PENA', 'DANA', 'KAMI', 'PETA', 'GAJI', 'BIDANG', 'KERJA', 'TUGAS']), k = R.satu([1, 2, 3, -1, -2]), g = (w, k) => [...w].map(c => String.fromCharCode((c.charCodeAt(0) - 65 + k + 26) % 26 + 65)).join('');
  const s = [k, -k, k + 1, k - 1, k + 2, k - 2, k + 3, k - 3].filter(x => x !== 0).map(x => g(b, x));
  return [`Dalam sebuah sandi, ${a} ditulis ${g(a, k)}. Dengan aturan yang sama, ${b} ditulis …`, [...new Set(s)].slice(0, 5).map((t, i) => t + (i === 1 ? '|Arah geserannya terbalik.' : i ? '|Besar geserannya keliru.' : '')), `Setiap huruf ${k > 0 ? 'maju' : 'mundur'} ${Math.abs(k)}: ${a[0]} menjadi ${g(a[0], k)}. Jadi ${b} menjadi ${g(b, k)}.`, 'Cukup geser huruf pertama dan huruf terakhir, lalu cocokkan dengan pilihan. Biasanya hanya satu yang cocok.'];
});

/* ---------- TIU: Figural ---------- */
const BENDA = [{ p: 1 }, { b: 1 }, { L: 1 }];
templat('putar', 'TIU', 'Figural', R => {
  const b = R.satu(BENDA), d = R.satu([45, 90, 135, -45, -90, -135]), a = R.ri(0, 7) * 45, m = x => ((x % 360) + 360) % 360, f = x => ({ ...b, r: m(x) }), h = m(a + 4 * d);
  const kec = R.kocok([0, 45, 90, 135, 180, 225, 270, 315].filter(x => x !== h)).slice(0, 4);
  return [{ teks: 'Gambar berikutnya adalah …', baris: [0, 1, 2, 3].map(i => f(a + i * d)).concat('?') }, [f(h), ...kec.map(f)], `Gambar berputar ${Math.abs(d)}° ${d > 0 ? 'searah' : 'berlawanan arah'} jarum jam setiap langkah.`, 'Ikuti satu ujung gambar saja dan bayangkan jam dinding. Satu langkah 45° sama dengan 1,5 jam, dan 90° sama dengan 3 jam.'];
});
templat('cermin', 'TIU', 'Figural', R => {
  const b = R.satu(BENDA.slice(1)), r = R.kocok([0, 45, 90, 135, 180, 225, 270, 315]), m = R.satu([0, 1]), f = (x, c) => c ? { ...b, r: x, m: 1 } : { ...b, r: x };
  return [{ teks: 'Manakah gambar yang tidak sekelompok dengan yang lain?', baris: [] }, [f(r[0], !m), ...r.slice(1, 5).map(x => f(x, m))], 'Empat gambar sama dan hanya diputar. Satu gambar adalah bayangan cermin.', 'Putar setiap gambar di kepala sampai tegak, lalu lihat arah bukaannya: kanan atau kiri. Yang berbeda sendiri adalah hasil cermin.'];
});
templat('sisi', 'TIU', 'Figural', R => {
  const a = R.ri(3, 4), n = R.satu([1, 0]), w = R.ri(0, 1), s = i => ({ s: a + i, ...((i + w) % 2 ? { f: 1 } : {}) }), d = i => ({ s: a + i % 2 + (n ? 0 : 1), d: i + 1 });
  if (n) { const b = s(3), l = { ...b }; if (l.f) delete l.f; else l.f = 1; return [{ teks: 'Gambar berikutnya adalah …', baris: [s(0), s(1), s(2), '?'] }, [b, l, { ...b, s: a + 2 }, { ...l, s: a + 2 }, { ...b, s: a + 4 }], 'Jumlah sisi bertambah satu dan warnanya bergantian hitam-putih.', 'Tentukan warnanya dulu karena langsung mencoret beberapa pilihan. Setelah itu hitung sisinya.']; }
  const b = d(4), l = d(3).s; return [{ teks: 'Gambar berikutnya adalah …', baris: [d(0), d(1), d(2), d(3), '?'] }, [b, { s: l, d: 5 }, { s: b.s, d: 4 }, { s: b.s, d: 6 }, { s: l, d: 6 }], 'Bentuk luarnya bergantian dan jumlah titiknya bertambah satu.', 'Bentuk ke-5 selalu sama dengan bentuk ke-1 dan ke-3. Tinggal hitung titiknya.'];
});
templat('matriks', 'TIU', 'Figural', R => {
  const B = R.kocok([0, 3, 4, 5, 6]).slice(0, 3), I = R.kocok([0, 3, 4]), sel = (r, k) => ({ s: B[(r + k) % 3], i: I[(r + 2 * k) % 3] }), b = sel(2, 2), g = []; for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) g.push(r + k === 4 ? '?' : sel(r, k));
  const s2 = B.filter(x => x !== b.s), i2 = I.filter(x => x !== b.i);
  return [{ teks: 'Gambar yang tepat untuk mengisi kotak kosong adalah …', kisi: g }, [b, { s: b.s, i: i2[0] }, { s: b.s, i: i2[1] }, { s: s2[0], i: b.i }, { s: s2[1], i: b.i }], 'Setiap baris memuat tiga bentuk luar dan tiga bentuk dalam yang berbeda, masing-masing satu kali.', 'Kerjakan seperti sudoku: cari bentuk luar yang belum ada di baris itu, lalu bentuk dalam yang belum ada.'];
});

/* ---------- TWK ---------- */
const BAKU = [['apotek', 'apotik'], ['analisis', 'analisa'], ['izin', 'ijin'], ['risiko', 'resiko'], ['aktivitas', 'aktifitas'], ['kualitas', 'kwalitas'], ['praktik', 'praktek'], ['nasihat', 'nasehat'], ['jadwal', 'jadual'], ['sistem', 'sistim'], ['karier', 'karir'], ['objek', 'obyek'], ['kuitansi', 'kwitansi'], ['mengubah', 'merubah'], ['antre', 'antri'], ['atlet', 'atlit'], ['ijazah', 'ijasah'], ['November', 'Nopember'], ['standar', 'standard'], ['teladan', 'tauladan'], ['hakikat', 'hakekat'], ['saksama', 'seksama'], ['cendekiawan', 'cendikiawan'], ['detail', 'detil']];
templat('baku', 'TWK', 'Bahasa Indonesia', R => {
  const k = R.kocok(BAKU), g = i => k.slice(i * 4, i * 4 + 4), salah = [1, 2, 3, 4].map(i => { const w = g(i), x = R.ri(0, 3); return w.map((p, n) => p[n === x ? 1 : 0]).join(', ') + `|“${w[x][1]}” tidak baku, seharusnya “${w[x][0]}”.`; });
  return ['Kelompok kata yang semuanya baku adalah …', [g(0).map(p => p[0]).join(', '), ...salah], `Semua kata berikut baku menurut KBBI: ${g(0).map(p => p[0]).join(', ')}.`, 'Cukup temukan satu kata tidak baku di setiap pilihan, lalu coret. Pasangan yang sering diuji: ' + R.kocok(BAKU).slice(0, 3).map(p => `${p[0]} (bukan ${p[1]})`).join(', ') + '.'];
});
const PERISTIWA = [['Berdirinya Budi Utomo', '20 Mei 1908'], ['Sumpah Pemuda', '28 Oktober 1928'], ['Pidato Soekarno tentang dasar negara di sidang BPUPKI', '1 Juni 1945'], ['Perumusan Piagam Jakarta', '22 Juni 1945'], ['Pengesahan UUD 1945 oleh PPKI', '18 Agustus 1945'], ['Pertempuran Surabaya yang diperingati sebagai Hari Pahlawan', '10 November 1945'], ['Serangan Umum di Yogyakarta', '1 Maret 1949'], ['Penyerahan kedaulatan dari Belanda setelah KMB', '27 Desember 1949'], ['Deklarasi Djuanda', '13 Desember 1957'], ['Dekrit Presiden kembali ke UUD 1945', '5 Juli 1959']];
templat('tanggal', 'TWK', 'Sejarah dan NKRI', R => {
  const [a, ...l] = R.kocok(PERISTIWA), t = R.ri(0, 1), s = l.slice(0, 4);
  return t ? [`${a[0]} terjadi pada tanggal …`, [a[1], ...s.map(x => `${x[1]}|${x[0]}.`)], `${a[0]} terjadi pada ${a[1]}.`, 'Urutkan peristiwa di garis waktu: 1908 organisasi, 1928 persatuan, 1945 kemerdekaan, 1949 pengakuan, 1957 laut, 1959 dekrit.'] : [`Peristiwa yang terjadi pada ${a[1]} adalah …`, [a[0], ...s.map(x => `${x[0]}|Terjadi pada ${x[1]}.`)], `${a[1]} adalah tanggal peristiwa berikut: ${a[0]}.`, 'Coret dulu berdasarkan tahunnya. Setelah itu biasanya hanya tersisa satu atau dua pilihan.'];
});

/* ---------- SKB ---------- */
const AKHLAK = [
  ['Berorientasi Pelayanan', ['memahami dan memenuhi kebutuhan masyarakat', 'bersikap ramah, cekatan, solutif, dan dapat diandalkan', 'melakukan perbaikan tiada henti']],
  ['Akuntabel', ['melaksanakan tugas dengan jujur, bertanggung jawab, cermat, dan disiplin', 'menggunakan barang milik negara secara bertanggung jawab, efektif, dan efisien', 'tidak menyalahgunakan kewenangan jabatan']],
  ['Kompeten', ['meningkatkan kompetensi diri untuk menjawab tantangan yang selalu berubah', 'membantu orang lain belajar', 'melaksanakan tugas dengan kualitas terbaik']],
  ['Harmonis', ['menghargai setiap orang apa pun latar belakangnya', 'suka menolong orang lain', 'membangun lingkungan kerja yang kondusif']],
  ['Loyal', ['memegang teguh ideologi Pancasila dan UUD 1945 serta setia kepada NKRI', 'menjaga nama baik instansi dan negara', 'menjaga rahasia jabatan dan negara']],
  ['Adaptif', ['cepat menyesuaikan diri menghadapi perubahan', 'terus berinovasi dan mengembangkan kreativitas', 'bertindak proaktif']],
  ['Kolaboratif', ['memberi kesempatan kepada berbagai pihak untuk berkontribusi', 'terbuka dalam bekerja sama untuk menghasilkan nilai tambah', 'menggerakkan pemanfaatan berbagai sumber daya untuk tujuan bersama']],
];
templat('akhlak', 'SKB', 'Manajemen ASN', R => {
  const [a, ...l] = R.kocok(AKHLAK), p = R.satu(a[1]);
  return [`Dalam core values BerAKHLAK, panduan perilaku “${p}” termasuk nilai …`, [a[0], ...l.slice(0, 4).map(x => `${x[0]}|Contoh perilakunya: ${x[1][0]}.`)], `Panduan perilaku ${a[0]}: ${a[1].join('; ')}.`, 'Cari kata kuncinya: kebutuhan masyarakat (Pelayanan), jujur dan wewenang (Akuntabel), belajar (Kompeten), menghargai (Harmonis), rahasia dan nama baik (Loyal), perubahan (Adaptif), bekerja sama (Kolaboratif).'];
});
templat('integrasi', 'SKB', 'Keuangan dan kinerja', R => {
  const a = R.ri(12, 17) * 5, b = R.ri(12, 18) * 5, h = a * .4 + b * .6; if (a === b) return null;
  return [`Nilai SKD ${R.satu(NAMA_ORANG)} ${angka(a * 5.5)} dari maksimal 550 dan nilai SKB-nya ${b * 5} dari maksimal 500. Jika bobotnya 40% SKD dan 60% SKB, nilai akhirnya dalam skala 100 adalah …`, lima(h, [[(a + b) / 2, 'Ini rata-rata biasa tanpa bobot.'], [a * .6 + b * .4, 'Bobot SKD dan SKB tertukar.'], [b, 'Ini nilai SKB saja.']]), `SKD: ${angka(a * 5.5)} ÷ 5,5 = ${a}. SKB: ${b * 5} ÷ 5 = ${b}. Nilai akhir: ${angka(a * .4)} + ${angka(b * .6)} = ${angka(h)}.`, 'Ubah dulu ke skala 100, baru dikalikan bobot. Hasilnya harus berada di antara kedua nilai dan lebih dekat ke SKB.'];
});
templat('serapan', 'SKB', 'Keuangan dan kinerja', R => {
  const pagu = R.ri(4, 20) * 50, p = R.ri(9, 18) * 5, t = pagu * p / 100, a = Math.round(t * .4), b = t - a; if (!Number.isInteger(t)) return null;
  return [`Pagu anggaran sebuah kegiatan Rp${angka(pagu)} juta. Realisasi semester I Rp${angka(a)} juta dan semester II Rp${angka(b)} juta. Persentase serapan anggarannya adalah …`, lima(p, [[100 - p, 'Ini persentase sisa anggaran.'], [Math.round(b / pagu * 100), 'Baru menghitung semester II.']], v => angka(v) + '%', 5), `Total realisasi ${angka(a)} + ${angka(b)} = ${angka(t)}. ${angka(t)} ÷ ${angka(pagu)} = ${p}%.`, 'Hitung 10% dari pagu dulu, lalu taksir berapa kali muat di total realisasi.'];
});

// Bentuk soal lengkap dari id "v.nama.benih"
const buatVariasi = (id, rng, hash) => {
  const [, nama, benih = '0'] = id.split('.'), t = VARIASI.find(v => v.id === 'v.' + nama);
  if (!t) return undefined;
  for (let k = 0; k < 200; k++) { const h = t.buat(alat(rng(hash(nama + benih + '#' + k)))); if (h && h[1]) return { id, tes: t.tes, sub: t.sub, q: h[0], o: h[1], x: h[2], t: h[3] }; }
};
