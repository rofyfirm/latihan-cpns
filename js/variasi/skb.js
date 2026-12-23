// Templat variasi SKB umum. Pembantu dan aturan penulisannya ada di js/inti.js.

const AKHLAK = [
  ['Berorientasi Pelayanan', ['memahami dan memenuhi kebutuhan masyarakat', 'bersikap ramah, cekatan, solutif, dan dapat diandalkan', 'melakukan perbaikan tiada henti']],
  ['Akuntabel', ['melaksanakan tugas dengan jujur, bertanggung jawab, cermat, dan disiplin', 'menggunakan barang milik negara secara bertanggung jawab, efektif, dan efisien', 'tidak menyalahgunakan kewenangan jabatan']],
  ['Kompeten', ['meningkatkan kompetensi diri untuk menjawab tantangan yang selalu berubah', 'membantu orang lain belajar', 'melaksanakan tugas dengan kualitas terbaik']],
  ['Harmonis', ['menghargai setiap orang apa pun latar belakangnya', 'suka menolong orang lain', 'membangun lingkungan kerja yang kondusif']],
  ['Loyal', ['memegang teguh ideologi Pancasila dan UUD 1945 serta setia kepada NKRI', 'menjaga nama baik instansi dan negara', 'menjaga rahasia jabatan dan negara']],
  ['Adaptif', ['cepat menyesuaikan diri menghadapi perubahan', 'terus berinovasi dan mengembangkan kreativitas', 'bertindak proaktif']],
  ['Kolaboratif', ['memberi kesempatan kepada berbagai pihak untuk berkontribusi', 'terbuka dalam bekerja sama untuk menghasilkan nilai tambah', 'menggerakkan pemanfaatan berbagai sumber daya untuk tujuan bersama']],
];
const DISIPLIN = [['ringan', ['teguran lisan', 'teguran tertulis', 'pernyataan tidak puas secara tertulis']], ['sedang', ['pemotongan tunjangan kinerja 25% selama 6 bulan', 'pemotongan tunjangan kinerja 25% selama 9 bulan', 'pemotongan tunjangan kinerja 25% selama 12 bulan']], ['berat', ['penurunan jabatan setingkat lebih rendah selama 12 bulan', 'pembebasan dari jabatan menjadi jabatan pelaksana selama 12 bulan', 'pemberhentian dengan hormat tidak atas permintaan sendiri']]];
/* ---------- Manajemen ASN ---------- */
templat('akhlak', 'SKB', 'Manajemen ASN', R => {
  const [a, ...l] = R.kocok(AKHLAK), p = R.satu(a[1]);
  return [`Dalam core values BerAKHLAK, panduan perilaku “${p}” termasuk nilai …`, [a[0], ...l.slice(0, 4).map(x => `${x[0]}|Contoh perilakunya: ${x[1][0]}.`)], `Panduan perilaku ${a[0]}: ${a[1].join('; ')}.`, 'Cari kata kuncinya: kebutuhan masyarakat (Pelayanan), jujur dan wewenang (Akuntabel), belajar (Kompeten), menghargai (Harmonis), rahasia dan nama baik (Loyal), perubahan (Adaptif), bekerja sama (Kolaboratif).'];
});
templat('disiplin', 'SKB', 'Manajemen ASN', R => {
  const [a, b, c] = R.kocok(DISIPLIN), k = R.kocok([...b[1].map(x => [x, b[0]]), ...c[1].map(x => [x, c[0]])]).slice(0, 4);
  return [`Menurut PP Nomor 94 Tahun 2021, yang termasuk hukuman disiplin tingkat ${a[0]} adalah …`, [R.satu(a[1]), ...k.map(x => `${x[0]}|Ini tingkat ${x[1]}.`)], `Hukuman tingkat ${a[0]}: ${a[1].join('; ')}.`, 'Ringan = kata-kata, sedang = uang, berat = jabatan.'];
});
templat('jabatan', 'SKB', 'Manajemen ASN', R => {
  const M = ['jabatan pimpinan tinggi utama', 'jabatan pimpinan tinggi madya', 'jabatan pimpinan tinggi pratama', 'jabatan administrator', 'jabatan pengawas'], N = ['jabatan fungsional', 'jabatan pelaksana'];
  return [`Menurut UU Nomor 20 Tahun 2023, yang termasuk jabatan nonmanajerial adalah …`, [R.satu(N), ...R.kocok(M).slice(0, 4).map(x => x + '|Ini jabatan manajerial.')], 'Jabatan nonmanajerial hanya dua: fungsional dan pelaksana.', 'Manajerial berarti memimpin unit. Tiga jenjang pimpinan tinggi, administrator, dan pengawas semuanya manajerial.'];
});

const URUSAN = [['absolut', ['politik luar negeri', 'pertahanan', 'keamanan', 'yustisi', 'moneter dan fiskal nasional', 'agama']], ['wajib pelayanan dasar', ['pendidikan', 'kesehatan', 'pekerjaan umum dan penataan ruang', 'perumahan rakyat dan kawasan permukiman', 'sosial']], ['wajib nonpelayanan dasar', ['tenaga kerja', 'pangan', 'pertanahan', 'lingkungan hidup', 'perhubungan', 'komunikasi dan informatika', 'penanaman modal']], ['pilihan', ['kelautan dan perikanan', 'pariwisata', 'pertanian', 'kehutanan', 'perdagangan', 'perindustrian', 'transmigrasi']]];
/* ---------- Pemerintahan dan regulasi ---------- */
templat('urusan', 'SKB', 'Pemerintahan dan regulasi', R => {
  const [a, ...l] = R.kocok(URUSAN), s = l.flatMap(x => x[1].map(y => [y, x[0]])), k = R.kocok(s).slice(0, 4), b = R.satu(a[1]);
  return [`Yang termasuk urusan pemerintahan ${a[0]} menurut UU Nomor 23 Tahun 2014 adalah …`, [b, ...k.map(x => `${x[0]}|Ini urusan ${x[1]}.`)], `Urusan ${a[0]} antara lain ${a[1].slice(0, 5).join(', ')}.`, 'Absolut milik pusat, pelayanan dasar menyangkut kebutuhan pokok warga, dan pilihan bergantung pada potensi daerah.'];
});

/* ---------- Keuangan dan kinerja ---------- */
templat('integrasi', 'SKB', 'Keuangan dan kinerja', R => {
  const a = R.ri(12, 17) * 5, b = R.ri(12, 18) * 5, h = a * .4 + b * .6; if (a === b) return null;
  return [`Nilai SKD ${R.satu(NAMA_ORANG)} ${angka(a * 5.5)} dari maksimal 550 dan nilai SKB-nya ${b * 5} dari maksimal 500. Jika bobotnya 40% SKD dan 60% SKB, nilai akhirnya dalam skala 100 adalah …`, lima(h, [[(a + b) / 2, 'Ini rata-rata biasa tanpa bobot.'], [a * .6 + b * .4, 'Bobot SKD dan SKB tertukar.'], [b, 'Ini nilai SKB saja.']]), `SKD: ${angka(a * 5.5)} ÷ 5,5 = ${a}. SKB: ${b * 5} ÷ 5 = ${b}. Nilai akhir: ${angka(a * .4)} + ${angka(b * .6)} = ${angka(h)}.`, 'Ubah dulu ke skala 100, baru dikalikan bobot. Hasilnya harus berada di antara kedua nilai dan lebih dekat ke SKB.'];
});
templat('serapan', 'SKB', 'Keuangan dan kinerja', R => {
  const pagu = R.ri(4, 20) * 50, p = R.ri(9, 18) * 5, t = pagu * p / 100, a = Math.round(t * .4), b = t - a; if (!Number.isInteger(t)) return null;
  return [`Pagu anggaran sebuah kegiatan Rp${angka(pagu)} juta. Realisasi semester I Rp${angka(a)} juta dan semester II Rp${angka(b)} juta. Persentase serapan anggarannya adalah …`, lima(p, [[100 - p, 'Ini persentase sisa anggaran.'], [Math.round(b / pagu * 100), 'Baru menghitung semester II.']], v => angka(v) + '%', 5), `Total realisasi ${angka(a)} + ${angka(b)} = ${angka(t)}. ${angka(t)} ÷ ${angka(pagu)} = ${p}%.`, 'Hitung 10% dari pagu dulu, lalu taksir berapa kali muat di total realisasi.'];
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

/* ---------- Istilah lintas materi ---------- */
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
