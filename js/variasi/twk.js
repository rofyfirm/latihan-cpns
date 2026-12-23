// Templat variasi TWK. Pembantu dan aturan penulisannya ada di js/inti.js.

const SILA = [['pertama', 'bintang', 'Ketuhanan Yang Maha Esa', ['menghormati ibadah pemeluk agama lain', 'tidak memaksakan agama kepada orang lain', 'bekerja sama antarpemeluk agama dalam menjaga kerukunan']], ['kedua', 'rantai', 'Kemanusiaan yang Adil dan Beradab', ['menolong korban kecelakaan tanpa memandang asalnya', 'tidak bersikap semena-mena terhadap orang lain', 'menggalang dana untuk pengungsi di negara lain']], ['ketiga', 'pohon beringin', 'Persatuan Indonesia', ['memakai bahasa Indonesia dalam pertemuan yang dihadiri banyak suku', 'mendahulukan kepentingan bangsa di atas kepentingan golongan', 'bangga memakai produk dalam negeri']], ['keempat', 'kepala banteng', 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan', ['menerima hasil rapat meskipun usulnya ditolak', 'memakai hak pilih dalam pemilihan ketua RT', 'membahas aturan lingkungan bersama semua warga']], ['kelima', 'padi dan kapas', 'Keadilan Sosial bagi Seluruh Rakyat Indonesia', ['membagi bantuan sesuai kebutuhan tanpa pilih kasih', 'hidup hemat dan tidak bergaya mewah', 'menghargai hasil karya orang lain']]];
/* ---------- Pancasila ---------- */
templat('sila', 'TWK', 'Pancasila', R => {
  const [a, ...l] = R.kocok(SILA), t = R.ri(0, 2), p = R.satu(a[3]);
  return [[`Sikap “${p}” paling mencerminkan sila …`, [Besar(a[0]), ...l.map(x => `${Besar(x[0])}|Contohnya ${x[3][0]}.`)], `Sikap itu termasuk pengamalan sila ${a[0]}, ${a[2]}.`, 'Cari kata kuncinya: agama (1), menolong sesama (2), bangsa dan persatuan (3), musyawarah atau memilih (4), adil dan karya (5).'], [`Lambang sila ${a[0]} Pancasila adalah …`, [a[1], ...l.map(x => `${x[1]}|Lambang sila ${x[0]}.`)], `Sila ${a[0]}, ${a[2]}, dilambangkan dengan ${a[1]}.`, 'Urutannya: bintang, rantai, beringin, banteng, padi dan kapas.'], [`Pada perisai Garuda Pancasila, ${a[1]} melambangkan sila …`, [a[2], ...l.map(x => `${x[2]}|Lambangnya ${x[1]}.`)], `${Besar(a[1])} melambangkan sila ${a[0]}, yaitu ${a[2]}.`, 'Beringin tempat berteduh bersama (persatuan), banteng suka berkumpul (musyawarah).']][t];
});

// Tabel pasal: [pasal, pokok isi]. Bunyi dicocokkan dengan naskah UUD 1945.
const PASAL = [
  ['Pasal 1 ayat (1)', 'negara kesatuan yang berbentuk republik'], ['Pasal 1 ayat (2)', 'kedaulatan berada di tangan rakyat'], ['Pasal 1 ayat (3)', 'Indonesia adalah negara hukum'],
  ['Pasal 7', 'masa jabatan presiden dan wakil presiden'], ['Pasal 18', 'pemerintahan daerah'], ['Pasal 20A', 'fungsi dan hak DPR'], ['Pasal 22', 'peraturan pemerintah pengganti undang-undang'], ['Pasal 22E', 'pemilihan umum'],
  ['Pasal 23E', 'Badan Pemeriksa Keuangan'], ['Pasal 24B', 'Komisi Yudisial'], ['Pasal 24C', 'Mahkamah Konstitusi'], ['Pasal 26', 'warga negara dan penduduk'], ['Pasal 27 ayat (1)', 'kesamaan kedudukan dalam hukum dan pemerintahan'],
  ['Pasal 27 ayat (2)', 'hak atas pekerjaan dan penghidupan yang layak'], ['Pasal 27 ayat (3)', 'hak dan kewajiban dalam upaya pembelaan negara'], ['Pasal 28', 'kemerdekaan berserikat dan berkumpul'], ['Pasal 29 ayat (2)', 'kemerdekaan memeluk agama dan beribadat'],
  ['Pasal 30 ayat (1)', 'usaha pertahanan dan keamanan negara'], ['Pasal 31 ayat (1)', 'hak mendapat pendidikan'], ['Pasal 31 ayat (4)', 'anggaran pendidikan sekurang-kurangnya 20%'], ['Pasal 32 ayat (2)', 'bahasa daerah sebagai kekayaan budaya nasional'],
  ['Pasal 33 ayat (1)', 'perekonomian berasas kekeluargaan'], ['Pasal 33 ayat (3)', 'penguasaan bumi, air, dan kekayaan alam'], ['Pasal 34 ayat (1)', 'fakir miskin dan anak telantar'], ['Pasal 35', 'bendera negara'], ['Pasal 36', 'bahasa negara'], ['Pasal 36A', 'lambang negara'], ['Pasal 36B', 'lagu kebangsaan'], ['Pasal 37', 'perubahan UUD'],
];
const LEMBAGA = [
  ['Majelis Permusyawaratan Rakyat', 'mengubah dan menetapkan UUD'], ['Dewan Perwakilan Rakyat', 'memegang kekuasaan membentuk undang-undang'], ['Presiden', 'memegang kekuasaan pemerintahan'], ['Mahkamah Agung', 'menguji peraturan di bawah undang-undang terhadap undang-undang'],
  ['Mahkamah Konstitusi', 'menguji undang-undang terhadap UUD'], ['Komisi Yudisial', 'mengusulkan pengangkatan hakim agung'], ['Badan Pemeriksa Keuangan', 'memeriksa pengelolaan dan tanggung jawab keuangan negara'], ['Dewan Perwakilan Daerah', 'mengajukan rancangan undang-undang yang berkaitan dengan otonomi daerah kepada DPR'],
];
/* ---------- UUD 1945 ---------- */
templat('pasal', 'TWK', 'UUD 1945', R => {
  const [a, ...l] = R.kocok(PASAL).slice(0, 5), t = R.ri(0, 1);
  return t ? [`Dalam UUD 1945, ketentuan tentang ${a[1]} terdapat pada …`, [a[0], ...l.map(x => `${x[0]}|Tentang ${x[1]}.`)], `${a[0]} mengatur ${a[1]}.`, 'Kelompokkan: 1 bentuk negara, 18 daerah, 19–22B DPR dan DPD, 24 kehakiman, 27–34 warga negara, 35–36C atribut negara, 37 perubahan.'] : [`${a[0]} UUD 1945 mengatur tentang …`, [a[1], ...l.map(x => `${x[1]}|Diatur dalam ${x[0]}.`)], `${a[0]} mengatur ${a[1]}.`, 'Coret dulu pilihan dari bab yang jauh. Angka pasal yang berdekatan biasanya membahas tema yang sama.'];
});
templat('lembaga', 'TWK', 'UUD 1945', R => {
  const [a, ...l] = R.kocok(LEMBAGA).slice(0, 5), t = R.ri(0, 1);
  return t ? [`Lembaga yang menurut UUD 1945 ${a[1]} adalah …`, [a[0], ...l.map(x => `${x[0]}|Lembaga ini ${x[1]}.`)], `Menurut UUD 1945, ${a[0]} ${a[1]}.`, 'Cari kata kerja di soal: mengubah UUD (MPR), membentuk (DPR), menguji (MA atau MK), mengusulkan hakim agung (KY), memeriksa keuangan (BPK).'] : [`Menurut UUD 1945, ${a[0]} …`, [a[1], ...l.map(x => `${x[1]}|Ini kewenangan ${x[0]}.`)], `${a[0]} ${a[1]}.`, 'MA dan MK paling sering ditukar. MK selalu berurusan dengan undang-undang terhadap UUD.'];
});

const PERISTIWA = [['Berdirinya Budi Utomo', '20 Mei 1908'], ['Sumpah Pemuda', '28 Oktober 1928'], ['Pidato Soekarno tentang dasar negara di sidang BPUPKI', '1 Juni 1945'], ['Perumusan Piagam Jakarta', '22 Juni 1945'], ['Pengesahan UUD 1945 oleh PPKI', '18 Agustus 1945'], ['Pertempuran Surabaya yang diperingati sebagai Hari Pahlawan', '10 November 1945'], ['Serangan Umum di Yogyakarta', '1 Maret 1949'], ['Penyerahan kedaulatan dari Belanda setelah KMB', '27 Desember 1949'], ['Deklarasi Djuanda', '13 Desember 1957'], ['Dekrit Presiden kembali ke UUD 1945', '5 Juli 1959']];
const TOKOH = [['Sayuti Melik', 'mengetik naskah proklamasi'], ['Fatmawati', 'menjahit bendera pusaka'], ['Mohammad Natsir', 'mengajukan Mosi Integral tahun 1950'], ['Wage Rudolf Supratman', 'menciptakan lagu Indonesia Raya'], ['Mpu Tantular', 'menulis kakawin Sutasoma'], ['Soetomo', 'mendirikan Budi Utomo bersama pelajar STOVIA'], ['Ki Hajar Dewantara', 'mendirikan Taman Siswa'], ['Djuanda Kartawidjaja', 'mengumumkan deklarasi tentang wilayah perairan Indonesia tahun 1957'], ['Laksamana Maeda', 'menyediakan rumahnya untuk perumusan naskah proklamasi']];
/* ---------- Sejarah dan NKRI ---------- */
templat('tanggal', 'TWK', 'Sejarah dan NKRI', R => {
  const [a, ...l] = R.kocok(PERISTIWA), t = R.ri(0, 1), s = l.slice(0, 4);
  return t ? [`${a[0]} terjadi pada tanggal …`, [a[1], ...s.map(x => `${x[1]}|${x[0]}.`)], `${a[0]} terjadi pada ${a[1]}.`, 'Urutkan peristiwa di garis waktu: 1908 organisasi, 1928 persatuan, 1945 kemerdekaan, 1949 pengakuan, 1957 laut, 1959 dekrit.'] : [`Peristiwa yang terjadi pada ${a[1]} adalah …`, [a[0], ...s.map(x => `${x[0]}|Terjadi pada ${x[1]}.`)], `${a[1]} adalah tanggal peristiwa berikut: ${a[0]}.`, 'Coret dulu berdasarkan tahunnya. Setelah itu biasanya hanya tersisa satu atau dua pilihan.'];
});
templat('tokoh', 'TWK', 'Sejarah dan NKRI', R => {
  const [a, ...l] = R.kocok(TOKOH).slice(0, 5), t = R.ri(0, 1);
  return t ? [`Tokoh yang ${a[1]} adalah …`, [a[0], ...l.map(x => `${x[0]}|Perannya ${x[1]}.`)], `${a[0]} ${a[1]}.`, 'Pasangkan tokoh dengan satu kata kerja: mengetik, menjahit, menciptakan, mendirikan, mengajukan.'] : [`Peran ${a[0]} dalam sejarah Indonesia adalah …`, [a[1], ...l.map(x => `${x[1]}|Ini peran ${x[0]}.`)], `${a[0]} ${a[1]}.`, 'Coret peran yang zamannya jauh berbeda. Biasanya langsung tersisa dua atau tiga pilihan.'];
});
templat('gariswaktu', 'TWK', 'Sejarah dan NKRI', R => {
  const T = [['Berdirinya Budi Utomo', 1908], ['Sumpah Pemuda', 1928], ['Proklamasi Kemerdekaan', 1945], ['Serangan Umum 1 Maret', 1949], ['Kembali ke negara kesatuan', 1950], ['Konferensi Asia Afrika', 1955], ['Deklarasi Djuanda', 1957], ['Dekrit Presiden 5 Juli', 1959], ['Pepera di Irian Barat', 1969], ['Perubahan pertama UUD 1945', 1999]];
  const p = R.kocok(T).slice(0, 3).sort((a, b) => a[1] - b[1]), U = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 1, 0]].map(u => u.map(i => p[i][0]).join(' – '));
  return ['Urutan peristiwa dari yang paling awal adalah …', U, `${p.map(x => `${x[0]} (${x[1]})`).join(', ')}.`, 'Tentukan peristiwa paling awal dulu, lalu coret pilihan yang tidak diawali peristiwa itu.'];
});

const BAKU = [['apotek', 'apotik'], ['analisis', 'analisa'], ['izin', 'ijin'], ['risiko', 'resiko'], ['aktivitas', 'aktifitas'], ['kualitas', 'kwalitas'], ['praktik', 'praktek'], ['nasihat', 'nasehat'], ['jadwal', 'jadual'], ['sistem', 'sistim'], ['karier', 'karir'], ['objek', 'obyek'], ['kuitansi', 'kwitansi'], ['mengubah', 'merubah'], ['antre', 'antri'], ['atlet', 'atlit'], ['ijazah', 'ijasah'], ['November', 'Nopember'], ['standar', 'standard'], ['teladan', 'tauladan'], ['hakikat', 'hakekat'], ['saksama', 'seksama'], ['cendekiawan', 'cendikiawan'], ['detail', 'detil']];
/* ---------- Bahasa Indonesia ---------- */
templat('baku', 'TWK', 'Bahasa Indonesia', R => {
  const k = R.kocok(BAKU), g = i => k.slice(i * 4, i * 4 + 4), salah = [1, 2, 3, 4].map(i => { const w = g(i), x = R.ri(0, 3); return w.map((p, n) => p[n === x ? 1 : 0]).join(', ') + `|“${w[x][1]}” tidak baku, seharusnya “${w[x][0]}”.`; });
  return ['Kelompok kata yang semuanya baku adalah …', [g(0).map(p => p[0]).join(', '), ...salah], `Semua kata berikut baku menurut KBBI: ${g(0).map(p => p[0]).join(', ')}.`, 'Cukup temukan satu kata tidak baku di setiap pilihan, lalu coret. Pasangan yang sering diuji: ' + R.kocok(BAKU).slice(0, 3).map(p => `${p[0]} (bukan ${p[1]})`).join(', ') + '.'];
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
