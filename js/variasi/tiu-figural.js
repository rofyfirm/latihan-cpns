// Templat variasi TIU figural. Pembantu dan aturan penulisannya ada di js/inti.js.

const BENDA = [{ p: 1 }, { b: 1 }, { L: 1 }];

/* ---------- Figural ---------- */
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
templat('sudut', 'TIU', 'Figural', R => {
  const a = R.ri(0, 3), d = R.satu([1, 3]), I = R.kocok([0, 3, 4]).slice(0, 2), f = i => ({ s: 4, c: (a + d * i) % 4, i: I[i % 2] }), b = f(4);
  return [{ teks: FS, baris: [0, 1, 2, 3].map(f).concat('?') }, [b, { ...b, i: I[1] }, { ...b, c: (b.c + 1) % 4 }, { ...b, c: (b.c + 3) % 4 }, { ...b, c: (b.c + 2) % 4, i: I[1] }], `Titik bergerak ${d === 1 ? 'searah' : 'berlawanan arah'} jarum jam dari sudut ke sudut, dan bentuk di tengah bergantian.`, 'Setelah empat langkah titik kembali ke sudut awal, dan bentuk tengah pada gambar kelima sama dengan gambar pertama.'];
});
templat('tukarisi', 'TIU', 'Figural', R => {
  const [a, b, c, d] = R.kocok([0, 3, 4, 5, 6]), t = R.ri(0, 1), g = t ? { g: 1 } : {};
  return [{ teks: FA, baris: [{ s: a, i: b, ...g }, { s: b, i: a }, ':', { s: c, i: d, ...g }, '?'] }, [{ s: d, i: c }, { s: d, i: c, g: 1 }, { s: c, i: d }, { s: d, i: a }, { s: b, i: c }], `Bentuk luar dan dalam bertukar tempat${t ? ', dan bentuk dalam berubah menjadi putih' : ''}.`, 'Sebutkan dengan kata: “A berisi B” menjadi “B berisi A”. Setelah itu cek warnanya.'];
});
templat('putaranalogi', 'TIU', 'Figural', R => {
  const [x, y] = R.kocok(BENDA), d = R.satu([90, 180, 270]), a = R.ri(0, 3) * 90, b = R.ri(0, 3) * 90, f = (o, r) => ({ ...o, r: ptr(r) }), h = b + d;
  return [{ teks: FA, baris: [f(x, a), f(x, a + d), ':', f(y, b), '?'] }, [f(y, h), f(y, h + 90), f(y, h + 180), f(y, h + 270), f(y, h + 45)], `Gambar berputar ${d === 270 ? '90° berlawanan arah' : d + '° searah'} jarum jam.`, 'Tentukan putaran dari satu ujung gambar pertama, lalu terapkan pada ujung gambar ketiga.'];
});
templat('titiksisi', 'TIU', 'Figural', R => {
  const k = R.satu([-1, 0]), S = R.kocok([3, 4, 5, 6]), x = R.satu([3, 4, 5]), sal = R.satu([1, -2].map(z => x + k + z).filter(z => z > 0 && z <= 6)), beda = { s: x, d: sal }, sama = S.map(s => ({ s, d: s + k }));
  return [{ teks: FB, baris: [] }, [beda, ...sama], k ? 'Pada empat gambar, titik kurang satu dari banyak sisi. Satu gambar melanggar aturan itu.' : 'Pada empat gambar, titik sama banyak dengan sisi. Satu gambar melanggar aturan itu.', 'Tulis pasangan sisi dan titik di setiap gambar, lalu bandingkan selisihnya.'];
});
templat('kisiputar', 'TIU', 'Figural', R => {
  const o = R.satu(BENDA), a = R.ri(0, 7) * 45, k = R.satu([45, 90]), b = R.satu([45, 90, 135]), f = (r, c) => ({ ...o, r: ptr(a + b * r + k * c) }), g = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) g.push(r + c === 4 ? '?' : f(r, c)); const h = f(2, 2).r;
  return [{ teks: FK, kisi: g }, [{ ...o, r: h }, ...R.kocok([45, 90, 135, 180, 225, 270, 315]).slice(0, 4).map(z => ({ ...o, r: ptr(h + z) }))], `Setiap langkah ke kanan memutar gambar ${k}° searah jarum jam.`, 'Kerjakan baris terakhir saja: lanjutkan putaran dari kotak kedua ke kotak ketiga. Kolom dipakai untuk mengecek.'];
});
templat('gabung', 'TIU', 'Figural', R => {
  const L = R.kocok([0, 3, 4, 5, 6]), P = [[L[0], L[1]], [L[2], L[0]], [L[3], L[2]]], g = P.flatMap(([a, b], i) => [{ s: a }, { s: b }, i === 2 ? '?' : { s: a, i: b }]), [a, b] = P[2];
  return [{ teks: FK, kisi: g }, [{ s: a, i: b }, { s: b, i: a }, { s: a, i: L[0] }, { s: a, i: a }, { s: L[0], i: b }], 'Kolom ketiga menggabungkan dua kolom sebelumnya: kolom pertama menjadi bentuk luar, kolom kedua menjadi bentuk dalam.', 'Buktikan aturannya pada baris pertama, lalu terapkan pada baris terakhir. Urutan luar dan dalam sering ditukar oleh pengecoh.'];
});
templat('papancatur', 'TIU', 'Figural', R => {
  const B = R.kocok([0, 3, 4, 5, 6]).slice(0, 4), w = R.ri(0, 1), f = (s, h) => h ? { s, f: 1 } : { s }, g = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) g.push(r + c === 4 ? '?' : f(B[r], (r + c + w) % 2)); const h = w % 2;
  return [{ teks: FK, kisi: g }, [f(B[2], h), f(B[2], !h), f(B[1], h), f(B[0], h), f(B[3], h)], 'Bentuknya tetap di setiap baris, dan warnanya berselang-seling.', 'Baris menentukan bentuk. Setelah itu warna kotak terakhir sama dengan kotak kiri atas.'];
});
