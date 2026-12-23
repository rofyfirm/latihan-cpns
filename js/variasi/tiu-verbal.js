// Templat variasi TIU verbal. Pembantu dan aturan penulisannya ada di js/inti.js.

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

/* ---------- Analogi ---------- */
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

/* ---------- Silogisme ---------- */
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

/* ---------- Analitis ---------- */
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
