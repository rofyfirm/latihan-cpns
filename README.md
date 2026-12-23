# Latihan CPNS

Situs latihan soal CPNS (TIU, TWK, TKP, dan SKB umum) dengan koreksi, pembahasan, dan trik cepat.

**Buka situs:** https://rofyfirm.github.io/latihan-cpns/

HTML, CSS, dan JavaScript biasa tanpa proses build. Progres pengguna tersimpan di browser masing-masing (`localStorage`).

## Struktur

```
index.html            halaman dan urutan pemuatan berkas
css/style.css         tampilan
js/
  inti.js             wadah soal dan pembantu bersama, dimuat paling awal
  soal/               soal tetap, satu berkas per kategori
    tiu-verbal.js     analogi, silogisme, analitis
    tiu-numerik.js    berhitung, deret, perbandingan kuantitatif, soal cerita
    tiu-figural.js    soal gambar
    twk.js  tkp.js  skb.js
  variasi/            templat yang membuat soal dengan angka atau isi berganti-ganti
  trik.js             isi halaman Trik cepat
  app.js              latihan, simulasi, hitung cepat, dan progres
tes/                  pemeriksaan otomatis
```

`index.html` harus tetap di folder teratas karena GitHub Pages membacanya dari sana.

## Menjalankan di komputer sendiri

```bash
npm start
```

Lalu buka http://localhost:8765. Perlu Python 3.

## Menambah soal

Buka berkas kategorinya di `js/soal/`, cari materinya, lalu tambahkan satu baris:

```js
['tw181', 'Pertanyaan …', ['Jawaban benar', 'Pengecoh|Alasan salahnya', 'Pengecoh', 'Pengecoh', 'Pengecoh'], 'Pembahasan.', 'Trik cepat.'],
```

- Jawaban benar **selalu di urutan pertama**. Urutannya diacak saat ditampilkan.
- Harus ada tepat lima pilihan. Teks setelah `|` muncul jika pilihan itu dipilih.
- Untuk TKP, urutkan pilihan dari nilai 5 sampai 1.
- Id harus unik, dan id lama jangan diubah karena progres pengguna tersimpan berdasarkan id.

## Memeriksa

Jalankan sebelum mengunggah perubahan. Perlu Node.js 22 atau lebih baru.

```bash
npm test
```

| Berkas | Yang diperiksa |
|---|---|
| `tes/struktur.test.js` | id unik, lima pilihan berbeda, tidak ada soal kembar |
| `tes/kunci.test.js` | kunci hitungan dan analitis, dihitung ulang |
| `tes/variasi.test.js` | setiap templat variasi dengan 2.500 benih acak |

Tes tidak memeriksa kebenaran fakta di TWK dan SKB. Cocokkan sendiri dengan naskah resmi, karena peraturan dapat berubah.
