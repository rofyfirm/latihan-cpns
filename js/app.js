{
const $ = id => document.getElementById(id);
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const rng = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// Q[id] mencari soal tetap di BANK, atau membuat soal variasi dari id "v.nama.benih"
const simpananQ = Object.fromEntries(BANK.map(q => [q.id, q]));
const Q = new Proxy(simpananQ, { get: (o, id) => { if (typeof id === 'string' && !Object.hasOwn(o, id)) { if (!id.startsWith('v.')) return undefined; const q = buatVariasi(id, rng, hash); if (q) o[id] = q; return q; } return o[id]; } });
const dasar = id => id.split('.').slice(0, 2).join('.'); // catatan nilai variasi digabung per templat
const variasiBaru = v => Q[v.id + '.' + Math.floor(Math.random() * 1e9).toString(36)];
const TES = ['TIU', 'TWK', 'TKP', 'SKB'];
const NAMA = { TIU: 'Tes Intelegensia Umum', TWK: 'Tes Wawasan Kebangsaan', TKP: 'Tes Karakteristik Pribadi', SKB: 'SKB umum' };
const SUB = [...new Set(BANK.map(q => q.tes + '|' + q.sub))];
const KUNCI = 'latihan-cpns-1';
const AWAL = { st: {}, tanda: {}, set: null, sim: null, riwayat: [], rekor: {}, hero: 0 };
let S = structuredClone(AWAL);

const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(S)); } catch {} };
const muat = d => {
  if (!d) try { d = JSON.parse(localStorage.getItem(KUNCI)); } catch {}
  if (d && typeof d === 'object') S = { ...structuredClone(AWAL), ...d };
  for (const k of ['set', 'sim']) if (S[k] && !(Array.isArray(S[k].ids) && S[k].ids.every(i => Q[i]))) S[k] = null;
};

/* ---------- acak ---------- */
const acak = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const urutan = (q, benih) => {
  const n = q.o.map((_, i) => i);
  if (q.sub === 'Perbandingan kuantitatif') return n.sort((a, b) => KURUT.indexOf(q.o[a].split('|')[0]) - KURUT.indexOf(q.o[b].split('|')[0]));
  return acak(n, rng(hash(q.id + benih)));
};

/* ---------- gambar figural ---------- */
const poli = (n, R, cx = 50, cy = 50) => {
  if (!n) return `<circle cx="${cx}" cy="${cy}" r="${R}"`;
  const a0 = n === 4 ? -135 : -90, p = [];
  for (let i = 0; i < n; i++) { const a = (a0 + i * 360 / n) * Math.PI / 180; p.push((cx + R * Math.cos(a)).toFixed(1) + ',' + (cy + R * Math.sin(a)).toFixed(1)); }
  return `<polygon points="${p.join(' ')}"`;
};
const BENTUK = { 0: 'lingkaran', 3: 'segitiga', 4: 'persegi', 5: 'segi lima', 6: 'segi enam', 7: 'segi tujuh', 8: 'segi delapan' };
const teksFig = f => [
  f.s != null && BENTUK[f.s] + (f.f ? ' hitam' : ' putih'), f.i != null && 'berisi ' + BENTUK[f.i] + (f.g ? ' hitam' : ''), f.d && f.d + ' titik',
  f.c != null && 'titik di sudut ' + ['kiri atas', 'kanan atas', 'kanan bawah', 'kiri bawah'][f.c], f.p && `panah ${f.r}°`, f.b && `bendera ${f.m ? 'cermin ' : ''}${f.r}°`, f.L && `siku ${f.m ? 'cermin ' : ''}${f.r}°`, f.t != null && `titik ${f.t}°`,
].filter(Boolean).join(', ');
const fig = f => {
  const st = 'stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  let g = '';
  if (f.s != null) g += poli(f.s, f.s === 4 ? 46 : 38, 50, f.s === 3 ? 56 : 50) + ` fill="${f.f ? 'currentColor' : 'none'}" ${st}/>`;
  if (f.i != null) g += poli(f.i, f.i === 4 ? 17 : 14, 50, f.s === 3 ? 58 : 50) + ` fill="${f.g ? 'currentColor' : 'none'}" ${st}/>`;
  if (f.d) { const y0 = f.s === 3 ? 62 : 50, P = { 1: [[0, 0]], 2: [[-8, 0], [8, 0]], 3: [[0, -8], [-8, 6], [8, 6]], 4: [[-8, -8], [8, -8], [-8, 8], [8, 8]], 5: [[-11, -11], [11, -11], [0, 0], [-11, 11], [11, 11]], 6: [[-10, -13], [10, -13], [-10, 0], [10, 0], [-10, 13], [10, 13]] }[f.d];
    g += P.map(([x, y]) => `<circle cx="${50 + x}" cy="${y0 + y}" r="4" fill="currentColor"/>`).join(''); }
  if (f.c != null) { const [x, y] = [[29, 29], [71, 29], [71, 71], [29, 71]][f.c]; g += `<circle cx="${x}" cy="${y}" r="6" fill="currentColor"/>`; }
  const T = `transform="rotate(${f.r || 0} 50 50)${f.m ? ' translate(100 0) scale(-1 1)' : ''}"`;
  if (f.p) g += `<g ${T}><path d="M50 82V20M34 38L50 20L66 38" fill="none" ${st}/></g>`;
  if (f.b) g += `<g ${T}><path d="M42 86V14" fill="none" ${st}/><path d="M42 14L76 28L42 44Z" fill="currentColor" ${st}/></g>`;
  if (f.L) g += `<g ${T}><path d="M34 18V78H74" fill="none" ${st}/><circle cx="74" cy="78" r="7" fill="currentColor"/></g>`;
  if (f.t != null) { const a = (f.t - 90) * Math.PI / 180; g += `<circle cx="${50 + 34 * Math.cos(a)}" cy="${50 + 34 * Math.sin(a)}" r="6" fill="currentColor"/>`; }
  return `<svg class="fig" viewBox="0 0 100 100" role="img" aria-label="${teksFig(f)}">${g}</svg>`;
};
const sel = c => c === '?' ? '<span class="kosong">?</span>' : c === ':' ? '<b>:</b>' : fig(c);
const tanya = q => typeof q.q === 'string' ? q.q : q.q.teks + (q.q.kisi ? `<div class="kisi">${q.q.kisi.map(sel).join('')}</div>` : q.q.baris.length ? `<div class="baris">${q.q.baris.map(sel).join('')}</div>` : '');

/* ---------- kartu soal ---------- */
const HURUF = 'ABCDE';
// pilih: indeks asli jawaban (0 = benar) atau null; buka: tampilkan koreksi
const kartu = (id, benih, pilih, buka, judul) => {
  const q = Q[id], u = urutan(q, benih), tkp = q.tes === 'TKP', gbr = typeof q.o[0] === 'object';
  const opsi = u.map((i, n) => {
    const [t, c] = gbr ? [fig(q.o[i])] : q.o[i].split('|');
    let k = '', ket = '';
    if (buka) {
      if (i === 0) k = 'ok'; else if (i === pilih && !tkp) k = 'no'; else if (i === pilih) k = 'pilih';
      if (tkp) ket = `<small class="bbt">Nilai ${5 - i}${i === pilih ? ', pilihan Anda' : ''}</small>`;
      else if (i === pilih && c) ket = `<small>${c}</small>`;
    } else if (i === pilih) k = 'pilih';
    return `<button type="button" class="${k}" data-pilih="${i}" ${buka ? 'disabled' : ''} aria-pressed="${i === pilih}"><span class="bulat">${HURUF[n]}</span><span>${t}${ket}</span></button>`;
  }).join('');
  let b = '';
  if (buka) {
    const kunci = HURUF[u.indexOf(0)];
    const v = pilih == null ? ['s', `Kosong. Jawabannya ${kunci}.`] : tkp ? [pilih < 2 ? 'b' : 's', `Nilai ${5 - pilih} dari 5${pilih ? `. Terbaik: ${kunci}.` : '.'}`] : pilih === 0 ? ['b', 'Benar'] : ['s', `Belum tepat. Jawabannya ${kunci}.`];
    b = `<div class="bahas" role="status"><p class="vonis ${v[0]}">${v[1]}</p><p>${q.x}</p><p class="trk"><b>Trik cepat.</b> ${q.t}</p></div>`;
  }
  return `<div class="meta"><span>${judul ? judul + ' · ' : ''}${q.tes} · ${q.sub}</span><button type="button" class="tanda" data-tanda="${id}">${S.tanda[id] ? 'Hapus tanda' : 'Tandai soal'}</button></div><div class="tanya">${tanya(q)}</div><div class="opsi${gbr ? ' gambar' : ''}">${opsi}</div>${b}`;
};
const catat = (id, pilih) => { const k = dasar(id), s = S.st[k] || (S.st[k] = { n: 0, b: 0 }); s.n++; const ok = pilih === 0; if (ok) s.b++; s.l = ok ? 1 : 0; };
const klikTanda = e => { const t = e.target.closest('[data-tanda]'); if (!t) return false; const id = t.dataset.tanda; if (S.tanda[id]) delete S.tanda[id]; else S.tanda[id] = 1; t.textContent = S.tanda[id] ? 'Hapus tanda' : 'Tandai soal'; simpan(); return true; };

/* ---------- beranda ---------- */
const JEBAK = ['sc4', 'pk4', 'si3', 'sc2', 'pk2', 'fg9', 'si8', 'tw2', 'dr2', 'sc6'];
let heroPilih = null;
const hero = () => {
  const id = JEBAK[S.hero % JEBAK.length];
  $('soal-hero').innerHTML = kartu(id, 'hero', heroPilih, heroPilih != null, 'Soal jebakan') + (heroPilih != null ? '<p class="aksi"><button type="button" class="tbl biru" data-lagi>Soal jebakan lain</button></p>' : '');
};
$('soal-hero').onclick = e => {
  if (klikTanda(e)) return;
  if (e.target.closest('[data-lagi]')) { S.hero++; heroPilih = null; simpan(); return hero(); }
  const b = e.target.closest('[data-pilih]'); if (!b || heroPilih != null) return;
  heroPilih = +b.dataset.pilih; catat(JEBAK[S.hero % JEBAK.length], heroPilih); simpan(); hero(); materi();
};
const bar = (nama, ket, isi, maks, ambang, teks) => {
  const p = Math.min(100, isi / maks * 100);
  return `<div class="bar"><b>${nama}<small>${ket}</small></b><div><span>${teks}</span><div class="rel"><i class="${ambang && isi < ambang ? 'kurang' : ''}" style="width:${p}%"></i>${ambang ? `<u style="left:calc(${ambang / maks * 100}% - 2px)"></u>` : ''}</div></div></div>`;
};
$('target').innerHTML = [['TWK', '30 soal, benar bernilai 5', 65, 150], ['TIU', '35 soal, benar bernilai 5', 80, 175], ['TKP', '45 soal, tiap pilihan 1 sampai 5', 166, 225]].map(([n, k, a, m]) => bar(n, k, a, m, 0, `minimal ${a} dari ${m}`)).join('');
const tuntas = k => { const l = BANK.filter(q => q.tes + '|' + q.sub === k); return [l.filter(q => S.st[q.id]?.l === 1).length, l.length, l.filter(q => S.st[q.id]).length]; };
const materi = () => $('materi').innerHTML = TES.map(t => `<div><h3>${NAMA[t]}</h3><ul>${SUB.filter(k => k.startsWith(t + '|')).map(k => { const [b, n, c] = tuntas(k); return `<li><button type="button" data-sub="${k}">${k.split('|')[1]}<span>${c ? `${b} benar dari ${n}` : `${n} soal`}${VARIASI.some(v => v.tes + '|' + v.sub === k) ? ' + variasi' : ''}</span></button></li>`; }).join('')}</ul></div>`).join('');
document.addEventListener('click', e => { const b = e.target.closest('[data-sub]'); if (!b) return; $('p-sub').value = b.dataset.sub; $('p-mode').value = 'baru'; if (mulaiSet()) location.hash = 'latihan'; });

/* ---------- latihan ---------- */
$('p-sub').innerHTML = `<option value="semua">Semua materi</option>` + TES.map(t => `<optgroup label="${NAMA[t]}"><option value="${t}">Semua ${t}</option>${SUB.filter(k => k.startsWith(t + '|')).map(k => `<option value="${k}">${k.split('|')[1]}</option>`).join('')}</optgroup>`).join('');
$('p-sub').value = 'TIU';
const mulaiSet = () => {
  const m = $('p-sub').value, mode = $('p-mode').value;
  const cocok = q => m === 'semua' || q.tes === m || q.tes + '|' + q.sub === m;
  let vr = VARIASI.filter(cocok);
  if (mode === 'salah') vr = vr.filter(v => S.st[v.id]?.l === 0); else if (m.includes('|')) vr = [...vr, ...vr, ...vr];
  let l = acak([...BANK.filter(cocok), ...vr.map(variasiBaru)]);
  if (mode === 'salah') l = l.filter(q => S.st[dasar(q.id)]?.l === 0);
  if (mode === 'tanda') l = acak(Object.keys(S.tanda).map(i => Q[i]).filter(q => q && cocok(q)));
  if (mode === 'baru') { const v = q => { const s = S.st[q.id]; return !s ? 0 : s.l ? 2 : 1; }; l.sort((a, b) => v(a) - v(b)); }
  if (!l.length) { $('p-info').textContent = mode === 'salah' ? 'Belum ada soal yang salah di materi ini.' : 'Belum ada soal yang ditandai di materi ini.'; return false; }
  $('p-info').textContent = '';
  S.set = { ids: l.slice(0, +$('p-n').value).map(q => q.id), i: 0, jwb: {}, benih: String(Math.random()), wkt: {} };
  tMulai = Date.now(); simpan(); latihan(); return true;
};
let tMulai = Date.now();
const latihan = () => {
  const s = S.set, sudah = s.ids.filter(i => s.jwb[i] != null);
  $('p-peta').innerHTML = s.ids.map((id, n) => { const j = s.jwb[id]; return `<button type="button" data-ke="${n}" aria-label="Soal ${n + 1}" class="${j == null ? '' : j === 0 ? 'b' : 's'} ${n === s.i ? 'kini' : ''}">${n + 1}</button>`; }).join('');
  if (s.i >= s.ids.length) {
    const b = s.ids.filter(i => s.jwb[i] === 0).length, w = Object.values(s.wkt), rata = w.length ? Math.round(w.reduce((a, c) => a + c, 0) / w.length) : 0;
    const lemah = Object.entries(sudah.filter(i => s.jwb[i] !== 0).reduce((o, i) => (o[Q[i].sub] = (o[Q[i].sub] || 0) + 1, o), {})).sort((a, c) => c[1] - a[1])[0];
    $('p-soal').innerHTML = `<h2>${b} benar dari ${s.ids.length} soal</h2><p>Rata-rata ${rata} detik per soal. ${lemah ? `Paling banyak meleset di ${lemah[0]} (${lemah[1]} soal).` : 'Semua soal yang dijawab tepat.'}</p><p>Klik nomor merah di atas untuk membaca lagi pembahasannya.</p><p class="aksi"><button type="button" class="tbl biru" data-baru>Set baru</button>${lemah ? '<button type="button" class="tbl garis" data-ulang>Ulangi yang salah</button>' : ''}</p>`;
    return;
  }
  const id = s.ids[s.i], j = s.jwb[id] ?? null, t = s.wkt[id];
  $('p-soal').innerHTML = kartu(id, s.benih, j, j != null, `Soal ${s.i + 1} dari ${s.ids.length}`) +
    `<p class="aksi" style="margin:18px 0 0;align-items:center">${s.i ? '<button type="button" class="tbl garis" data-ke="' + (s.i - 1) + '">Sebelumnya</button>' : ''}<button type="button" class="tbl ${j != null ? 'biru' : 'garis'}" data-ke="${s.i + 1}">${s.i + 1 === s.ids.length ? 'Lihat hasil' : j != null ? 'Berikutnya' : 'Lewati'}</button>${t != null ? `<span class="kecil">${t} detik. Target ujian sekitar 55 detik per soal.</span>` : ''}</p>`;
};
const keSoal = n => { S.set.i = n; tMulai = Date.now(); simpan(); latihan(); if ($('p-soal').getBoundingClientRect().top < 60) $('p-peta').scrollIntoView(); };
const jawabSet = i => { const s = S.set, id = s.ids[s.i]; if (!id || s.jwb[id] != null) return; s.jwb[id] = i; s.wkt[id] = Math.min(600, Math.round((Date.now() - tMulai) / 1000)); catat(id, i); simpan(); latihan(); };
$('v-latihan').onclick = e => {
  if (klikTanda(e)) return;
  const k = e.target.closest('[data-ke]'); if (k) return keSoal(+k.dataset.ke);
  const p = e.target.closest('[data-pilih]'); if (p) return jawabSet(+p.dataset.pilih);
  if (e.target.closest('[data-baru]')) mulaiSet();
  if (e.target.closest('[data-ulang]')) { const s = S.set; S.set = { ids: s.ids.filter(i => s.jwb[i]), i: 0, jwb: {}, wkt: {}, benih: String(Math.random()) }; tMulai = Date.now(); simpan(); latihan(); }
};
$('atur').onsubmit = e => { e.preventDefault(); mulaiSet(); };
document.addEventListener('keydown', e => {
  if ($('v-latihan').hidden || !S.set || /INPUT|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  const n = HURUF.indexOf(e.key.toUpperCase()), id = S.set.ids[S.set.i];
  if (id && n >= 0 && e.key.length === 1) jawabSet(urutan(Q[id], S.set.benih)[n]);
  if (e.key === 'ArrowRight' && id) keSoal(S.set.i + 1);
  if (e.key === 'ArrowLeft' && S.set.i > 0) keSoal(S.set.i - 1);
});

/* ---------- simulasi ---------- */
const PAKET = {
  tiu: { nama: 'TIU saja', menit: 32, ket: 'Verbal, numerik, dan figural dengan jumlah soal seperti ujian.', isi: { TIU: 35 } },
  skd: { nama: 'SKD lengkap', menit: 100, ket: 'TWK 30, TIU 35, dan TKP 45, sama dengan format ujian.', isi: { TWK: 30, TIU: 35, TKP: 45 } },
  skb: { nama: 'SKB umum', menit: 45, ket: 'ASN, pelayanan, pemerintahan, dan keuangan. Tidak memuat materi teknis jabatan.', isi: { SKB: 50 } },
};
const maks = v => v.n * 5, AMBANG = { TWK: 65, TIU: 80, TKP: 166 };
const jadi = q => q.buat ? variasiBaru(q) : q;
const ambil = (t, n) => {
  if (t !== 'TIU') return acak([...BANK, ...VARIASI].filter(q => q.tes === t)).slice(0, n).map(jadi);
  const jatah = { Analogi: 5, Silogisme: 4, Analitis: 3, Berhitung: 4, Deret: 4, 'Perbandingan kuantitatif': 3, 'Soal cerita': 5, Figural: 7 };
  return Object.entries(jatah).flatMap(([s, k]) => acak([...BANK, ...VARIASI].filter(q => q.sub === s)).slice(0, k)).map(jadi);
};
let konfirmasi = false, saring = 'salah', hasil = null;
const nilai = (ids, jwb) => { const r = {}; ids.forEach(id => { const t = Q[id].tes, j = jwb[id]; r[t] ??= { s: 0, b: 0, n: 0, k: 0 }; r[t].n++; if (j == null) r[t].k++; else if (t === 'TKP') r[t].s += 5 - j; else if (j === 0) r[t].s += 5; if (j === 0) r[t].b++; }); return r; };
const durasi = ms => { const d = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(d / 60); return m + ':' + String(d % 60).padStart(2, '0'); };
const simulasi = () => {
  const s = S.sim;
  if (hasil) return tampilHasil();
  if (!s) {
    $('sim').innerHTML = `<h1>Simulasi berwaktu</h1><p>Koreksi baru muncul setelah selesai, seperti ujian sebenarnya. Jika halaman ditutup, waktu tetap berjalan dan jawaban tersimpan di browser ini.</p><div class="paket">${Object.entries(PAKET).map(([k, p]) => `<article><h3>${p.nama}</h3><strong>${Object.values(p.isi).reduce((a, b) => a + b)} soal</strong><p>${p.menit} menit. ${p.ket}</p><button type="button" class="tbl ${k === 'tiu' ? 'kuning' : 'biru'}" data-paket="${k}">Mulai</button></article>`).join('')}</div>${S.riwayat.length ? '<h2>Hasil sebelumnya</h2>' + riwayat() : ''}`;
    return;
  }
  const id = s.ids[s.i], kosong = s.ids.filter(i => s.jwb[i] == null).length;
  $('sim').innerHTML = `<div class="simatas"><b>${PAKET[s.k].nama}</b><span class="jam" id="jam" role="timer">${durasi(s.akhir - Date.now())}</span><button type="button" class="tbl garis" data-selesai>Selesai</button></div>
  ${konfirmasi ? `<div class="tanyakan"><p><b>Akhiri simulasi?</b> ${kosong ? `Masih ada ${kosong} soal kosong.` : 'Semua soal sudah dijawab.'}</p><p class="aksi" style="margin:0"><button type="button" class="tbl biru" data-ya>Akhiri dan lihat nilai</button><button type="button" class="tbl garis" data-tidak>Lanjut mengerjakan</button></p></div>` : ''}
  <div class="simdua"><div class="lembar">${kartu(id, s.benih, s.jwb[id] ?? null, false, `Soal ${s.i + 1}`)}<p class="aksi" style="margin:18px 0 0">${s.i ? '<button type="button" class="tbl garis" data-ke="' + (s.i - 1) + '">Sebelumnya</button>' : ''}<button type="button" class="tbl garis" data-ragu>${s.ragu[id] ? 'Batal ragu-ragu' : 'Ragu-ragu'}</button>${s.i + 1 < s.ids.length ? `<button type="button" class="tbl biru" data-ke="${s.i + 1}">Berikutnya</button>` : '<button type="button" class="tbl biru" data-selesai>Selesai</button>'}</p></div>
  <div><p class="kecil">Hitam: terjawab. Kuning: ragu-ragu. Kosong: ${kosong} soal.</p><div class="peta" id="s-peta">${s.ids.map((x, n) => `<button type="button" data-ke="${n}" aria-label="Soal ${n + 1}" class="${s.ragu[x] ? 'ragu' : s.jwb[x] != null ? 'isi1' : ''} ${n === s.i ? 'kini' : ''}">${n + 1}</button>`).join('')}</div></div></div>`;
};
const gambarSim = () => { const g = $('s-peta')?.scrollTop || 0; simulasi(); if ($('s-peta')) $('s-peta').scrollTop = g; };
const akhiri = () => {
  const s = S.sim, r = nilai(s.ids, s.jwb);
  s.ids.forEach(id => { if (s.jwb[id] != null) catat(id, s.jwb[id]); });
  S.riwayat.unshift({ k: s.k, t: Date.now(), r }); S.riwayat = S.riwayat.slice(0, 20);
  hasil = { ...s, r }; S.sim = null; konfirmasi = false; saring = 'salah'; simpan(); simulasi(); materi(); if (!$('v-simulasi').hidden) scrollTo(0, 0);
};
const tampilHasil = () => {
  const h = hasil, t = Object.keys(h.r), adaAmbang = t.filter(x => AMBANG[x]), lulus = adaAmbang.every(x => h.r[x].s >= AMBANG[x]), tot = t.reduce((a, x) => a + h.r[x].s, 0);
  const kurang = adaAmbang.filter(x => h.r[x].s < AMBANG[x]).map(x => `${x} kurang ${AMBANG[x] - h.r[x].s} poin`);
  const lihat = h.ids.map((id, n) => [id, n]).filter(([id]) => saring === 'semua' || (saring === 'kosong' ? h.jwb[id] == null : h.jwb[id] !== 0));
  $('sim').innerHTML = `<h1>${!adaAmbang.length ? `Nilai ${tot} dari ${maks(h.r.SKB)}` : lulus ? `Nilai ${tot}, ambang batas terpenuhi` : `Nilai ${tot}, ambang batas belum terpenuhi`}</h1><p>${kurang.length ? kurang.join(', ') + '. ' : ''}${adaAmbang.length ? 'Garis kuning menunjukkan ambang batas formasi umum.' : 'SKB dinilai dengan peringkat dan ketentuan instansi, jadi tidak ada garis ambang di sini.'}</p>
  ${t.map(x => bar(x, `${h.r[x].b} terbaik, ${h.r[x].k} kosong dari ${h.r[x].n}`, h.r[x].s, maks(h.r[x]), AMBANG[x], `${h.r[x].s} dari ${maks(h.r[x])}`)).join('')}
  <p class="aksi" style="margin:22px 0"><button type="button" class="tbl biru" data-tutup>Simulasi lain</button></p>
  <h2>Koreksi dan pembahasan</h2><div style="max-width:320px"><label for="s-saring">Tampilkan</label><select id="s-saring"><option value="salah">Yang salah atau kosong</option><option value="kosong">Yang kosong</option><option value="semua">Semua soal</option></select></div>
  <div class="ulas">${lihat.map(([id, n]) => `<div class="lembar">${kartu(id, h.benih, h.jwb[id] ?? null, true, `Soal ${n + 1}`)}</div>`).join('') || '<p>Tidak ada soal di kelompok ini.</p>'}</div>`;
  $('s-saring').value = saring;
};
const tgl = t => new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const riwayat = () => S.riwayat.slice(0, 8).map(h => Object.entries(h.r).map(([x, v]) => bar(x, `${PAKET[h.k].nama}, ${tgl(h.t)}`, v.s, maks(v), AMBANG[x], `${v.s} dari ${maks(v)}`)).join('')).join('');
$('v-simulasi').onclick = e => {
  if (klikTanda(e)) return;
  const f = s => e.target.closest(s), s = S.sim;
  const p = f('[data-paket]');
  if (p) { const k = p.dataset.paket, d = PAKET[k]; S.sim = { k, ids: Object.entries(d.isi).flatMap(([t, n]) => ambil(t, n)).map(q => q.id), i: 0, jwb: {}, ragu: {}, benih: String(Math.random()), akhir: Date.now() + d.menit * 6e4 }; simpan(); simulasi(); return scrollTo(0, 0); }
  if (f('[data-tutup]')) { hasil = null; simulasi(); return scrollTo(0, 0); }
  if (!s || hasil) return;
  if (f('[data-ya]')) return akhiri();
  if (f('[data-tidak]')) konfirmasi = false;
  else if (f('[data-selesai]')) { konfirmasi = true; gambarSim(); return scrollTo(0, 0); }
  else if (f('[data-ke]')) s.i = +f('[data-ke]').dataset.ke;
  else if (f('[data-ragu]')) { const id = s.ids[s.i]; if (s.ragu[id]) delete s.ragu[id]; else s.ragu[id] = 1; }
  else if (f('[data-pilih]')) s.jwb[s.ids[s.i]] = +f('[data-pilih]').dataset.pilih;
  else return;
  simpan(); gambarSim();
};
$('v-simulasi').onchange = e => { if (e.target.id === 's-saring') { saring = e.target.value; tampilHasil(); } };
setInterval(() => { const s = S.sim; if (!s) return; const sisa = s.akhir - Date.now(); if (sisa <= 0) return akhiri(); const j = $('jam'); if (j) { j.textContent = durasi(sisa); j.classList.toggle('gawat', sisa < 3e5); } }, 1000);

/* ---------- trik ---------- */
const trik = () => {
  const c = $('t-cari').value.trim().toLowerCase();
  const l = TRIK.filter(t => t.join(' ').toLowerCase().includes(c));
  $('t-daftar').innerHTML = l.map(([tes, sub, j, kapan, lama, cepat, jebak]) => `<article class="trikc"><div><h3>${j}</h3><p>${kapan}</p><button type="button" class="link" data-sub="${tes}|${sub}">Latih ${sub}</button></div><div><div class="banding"><div><small>Cara biasa</small>${lama}</div><div class="trk"><small>Cara cepat</small>${cepat}</div></div><p><b>Awas:</b> ${jebak}</p></div></article>`).join('') || '<p>Tidak ada trik yang cocok. Coba kata lain, misalnya “persen” atau “silogisme”.</p>';
};
$('t-cari').oninput = trik;

/* ---------- hitung cepat ---------- */
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), satu = a => a[ri(0, a.length - 1)], rb = n => n.toLocaleString('id-ID');
const GEN = {
  persen: () => { const [p, a, b] = satu([['12,5%', 1, 8], ['37,5%', 3, 8], ['62,5%', 5, 8], ['87,5%', 7, 8], ['16⅔%', 1, 6], ['33⅓%', 1, 3], ['66⅔%', 2, 3], ['75%', 3, 4]]), k = ri(3, 30); return [`${p} × ${rb(b * k)}`, a * k, `${p} = ${a}/${b}, jadi ${rb(b * k)} ÷ ${b}${a > 1 ? ' × ' + a : ''} = ${rb(a * k)}.`]; },
  kali: () => { const [m, d, z] = satu([[5, 2, 10], [25, 4, 100], [125, 8, 1000]]), k = ri(3, 24), n = d * k; return [`${m} × ${n}`, m * n, `${n} ÷ ${d} = ${k}, lalu × ${rb(z)} = ${rb(m * n)}.`]; },
  sekitar: () => { const c = satu([20, 30, 40, 50, 60, 100]), d = ri(1, 4); return [`${c - d} × ${c + d}`, c * c - d * d, `${c}² − ${d}² = ${rb(c * c)} − ${d * d} = ${rb(c * c - d * d)}.`]; },
  kuadrat: () => { if (Math.random() < .5) { const n = ri(12, 49); return [`√${n * n}`, n, `Digit akhir ${n * n % 10} dan letaknya di antara ${Math.floor(n / 10) * 10}² dan ${Math.ceil((n + 1) / 10) * 10}² mengarah ke ${n}.`]; } const a = ri(1, 9), n = a * 10 + 5; return [`${n}²`, n * n, `Angka berakhiran 5: ${a} × ${a + 1} = ${a * (a + 1)}, lalu tempelkan 25.`]; },
  deret: () => { const t = ri(0, 2), a = ri(2, 9); if (t === 0) { const d = ri(2, 6), s = [a]; for (let i = 1; i < 6; i++) s.push(s[i - 1] + d * i); return [s.slice(0, 5).join(', ') + ', …', s[5], `Selisihnya kelipatan ${d}: berikutnya + ${d * 5} = ${s[5]}.`]; } if (t === 1) { const s = [a]; for (let i = 1; i < 6; i++) s.push(s[i - 1] * 2 - 1); return [s.slice(0, 5).join(', ') + ', …', s[5], `Kali 2 lalu kurangi 1: ${s[4]} × 2 − 1 = ${s[5]}.`]; } const b = ri(10, 20), p = ri(2, 4), q = ri(2, 5), s = []; for (let i = 0; i < 4; i++) s.push(a + p * i, b + q * i); return [s.slice(0, 7).join(', ') + ', …', s[7], `Dua deret berselang. Deret genap naik ${q}: ${s[5]} + ${q} = ${s[7]}.`]; },
};
let D = null, dTik = null;
const dSoal = () => { const j = $('d-jenis').value; D.s = GEN[j === 'semua' ? satu(Object.keys(GEN)) : j](); $('d-soal').textContent = D.s[0]; $('d-jawab').value = ''; };
const dRekor = () => { const r = S.rekor[$('d-jenis').value]; $('d-rekor').textContent = r ? `Rekor untuk jenis ini: ${r} benar dalam 60 detik.` : 'Belum ada rekor untuk jenis ini.'; };
const dStop = () => { clearInterval(dTik); if (!D) return; const j = D.jenis; if (D.b > (S.rekor[j] || 0)) S.rekor[j] = D.b; simpan(); $('d-pesan').textContent = `Waktu habis. ${D.b} benar dari ${D.n} jawaban.`; D = null; $('d-jawab').disabled = $('d-kirim').disabled = true; $('d-jenis').disabled = false; $('d-mulai').textContent = 'Mulai lagi'; dRekor(); };
$('d-mulai').onclick = () => { clearInterval(dTik); D = { b: 0, n: 0, jenis: $('d-jenis').value, akhir: Date.now() + 6e4 }; $('d-jenis').disabled = true; $('d-jawab').disabled = $('d-kirim').disabled = false; $('d-skor').textContent = 'Benar 0'; $('d-waktu').textContent = '60 detik'; $('d-pesan').textContent = 'Waktu berjalan.'; $('d-mulai').textContent = 'Ulang dari awal'; dSoal(); $('d-jawab').focus(); dTik = setInterval(() => { const s = Math.ceil((D.akhir - Date.now()) / 1000); $('d-waktu').textContent = Math.max(0, s) + ' detik'; if (s <= 0) dStop(); }, 250); };
$('d-form').onsubmit = e => { e.preventDefault(); if (!D) return; const v = $('d-jawab').value.replace(/[.\s]/g, ''); if (!v) return; D.n++; const ok = Number(v) === D.s[1]; if (ok) D.b++; $('d-skor').textContent = `Benar ${D.b}`; $('d-pesan').textContent = `Soal tadi, ${D.s[0]}: ${ok ? 'benar.' : `belum tepat, jawabannya ${rb(D.s[1])}.`} ${D.s[2]}`; dSoal(); };
$('d-jenis').onchange = dRekor;

/* ---------- progres ---------- */
const progres = () => {
  const kerja = Object.keys(S.st).filter(i => Q[i]);
  if (!kerja.length) { $('prog').innerHTML = '<p>Belum ada soal yang dikerjakan. Selesaikan satu set latihan, lalu materi terlemah Anda akan muncul di sini.</p><p class="aksi"><a class="tbl biru" href="#latihan">Mulai latihan</a></p>'; return; }
  const l = SUB.map(k => { const i = kerja.filter(i => Q[i].tes + '|' + Q[i].sub === k); return [k, i.reduce((a, x) => a + S.st[x].b, 0), i.reduce((a, x) => a + S.st[x].n, 0)]; }).filter(x => x[2]).sort((a, b) => a[1] / a[2] - b[1] / b[2]);
  const [k, b, n] = l[0], sempurna = b === n;
  $('prog').innerHTML = `<p>${kerja.filter(i => !i.startsWith('v.')).length} dari ${BANK.length} soal tetap dan ${kerja.filter(i => i.startsWith('v.')).length} dari ${VARIASI.length} jenis soal variasi sudah dikerjakan. ${sempurna ? 'Semua jawaban sejauh ini tepat.' : `Materi yang paling perlu dilatih: <b>${k.split('|')[1]}</b>.`}</p>${sempurna ? '' : `<p class="aksi"><button type="button" class="tbl biru" data-sub="${k}">Latih ${k.split('|')[1]}</button></p>`}<h2 style="margin-top:28px">Ketepatan per materi, dari yang terlemah</h2>${l.map(([k, b, n]) => bar(k.split('|')[1], k.split('|')[0], b, n, 0, `${Math.round(b / n * 100)}%, ${b} dari ${n} jawaban`)).join('')}${S.riwayat.length ? '<h2 style="margin-top:36px">Riwayat simulasi</h2>' + riwayat() : ''}`;
};
let yakin = false;
$('hapus').onclick = () => { if (!yakin) { yakin = true; $('hapus').textContent = 'Klik sekali lagi untuk menghapus semua'; return; } yakin = false; $('hapus').textContent = 'Hapus progres'; S = structuredClone(AWAL); hasil = null; mulaiSet(); simpan(); semua(); };

/* ---------- navigasi ---------- */
const VIEW = ['beranda', 'latihan', 'simulasi', 'trik', 'hitung', 'progres'];
const rute = () => {
  const h = VIEW.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'beranda';
  VIEW.forEach(v => $('v-' + v).hidden = v !== h);
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  yakin = false; $('hapus').textContent = 'Hapus progres';
  if (h === 'progres') progres(); if (h === 'latihan') tMulai = Date.now(); if (h === 'beranda') materi();
  scrollTo(0, 0); requestAnimationFrame(() => scrollTo(0, 0));
};
const semua = () => { hero(); materi(); latihan(); simulasi(); trik(); dRekor(); progres(); };
try { history.scrollRestoration = 'manual'; } catch {}
const boot = d => { muat(d); if (!S.set) mulaiSet(); semua(); rute(); addEventListener('hashchange', rute); };
const hot = window.claude?.hot;
hot?.snapshot?.(() => S);
if (hot?.ready) hot.ready(boot); else boot(hot?.data);
}
