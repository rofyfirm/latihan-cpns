// Setiap templat variasi diuji ribuan benih. Yang berhitung dicocokkan dengan rumus yang ditulis terpisah dari templatnya.
const { VARIASI, T, salah, variasi } = require('./muat');
const BENIH = 2500;
const cmp = (x, y) => Math.abs(x - y) < 1e-9 ? 'x = y' : x > y ? 'x > y' : 'x < y';
const pers={'12,5%':1/8,'37,5%':3/8,'62,5%':5/8,'87,5%':7/8,'16⅔%':1/6,'83⅓%':5/6,'66⅔%':2/3};
const ang=s=>[...String(s).matchAll(/\d[\d.]*(?:,\d+)?/g)].map(m=>Number(m[0].replace(/\.$/,'').replace(/\./g,'').replace(',','.')));
const jam=s=>{const m=String(s).match(/(\d\d)\.(\d\d)/);return +m[1]*60+ +m[2]};
const n1=s=>{const a=ang(String(s).split('|')[0]);const x=a[0];return /^−/.test(s)?-x:x};
const near=(a,b,e=.006)=>Math.abs(a-b)<e;
const sup='⁰¹²³⁴⁵⁶⁷⁸⁹',unsup=s=>+[...s].map(c=>sup.indexOf(c)).join('');
const F=(a,b)=>b?F(b,a%b):a;

// PV: selisih antara hitungan ulang dan kunci, harus nol
const PV = {
persen:(q,a)=>{const[p,n]=q.split(' × ');return pers[p]*ang(n)[0]-a},
 selisih:(q,a)=>{const m=q.match(/(\d+)² − (\d+)²/);return m[1]**2-m[2]**2-a},
 operasi:(q,a)=>eval(q.replace(' = …','').replace('÷','/').replace('×','*').replace('−','-'))-a,
 cepat:(q,a)=>{const[x,y]=ang(q);return x*y-a},
 rata:(q,a)=>{const[n,r,b]=ang(q);return (n+1)*b-n*r-a},
 pekerja:(q,a)=>{const[x,w,y]=ang(q);return x*w/y-w-a},
 laju:(q,a)=>{const[x,y]=ang(q);return 2*x*y/(x+y)-a},
 diskon:(q,a)=>{const[h,x,y]=ang(q);return h*(1-x/100)*(1-y/100)-a},
 untung:(q,a)=>{const[b,j]=ang(q);return (j-b)/b*100-a},
 bersama:(q,a)=>{const[x,y]=ang(q);return x*y/(x+y)-a},
 himpunan:(q,a)=>{const[n,x,y,t]=ang(q);return x+y+t-n-a},
 banding:(q,a)=>{const[x,y,u]=ang(q);return (/Selisih uang/.test(q)?u/(y-x)*(x+y):u/(x+y)*(y-x))-a},
 integrasi:(q,a)=>{const[s,,b]=ang(q);return s/5.5*.4+b/5*.6-a},
 serapan:(q,a)=>{const[p,x,y]=ang(q.replace('semester II','').replace('semester I',''));return (x+y)/p*100-a},
};
// P: benar jika kunci cocok dengan hitungan ulang
const P = {
kuadratlima:(q,a)=>near(ang(q)[0]**2,n1(a)),
sebaran:(q,a)=>{const[x,y,,z]=ang(q);return near(/\+/.test(q)?x*y+x*z:x*y-x*z,n1(a))},
persenbalik:(q,a)=>{const[p,h]=ang(q);return near(n1(a)*p/100,h)},
pecahandari:(q,a)=>{const[x,b,c,d,n]=ang(q);return near(x/b*c/d*n,n1(a))},
operator:(q,a)=>{const m=q.match(/a ◇ b = (.*), nilai (\d+) ◇ (\d+)/);const e=m[1].replace('a²','(a*a)').replace('ab','(a*b)').replace(/(\d)([ab])/g,'$1*$2');return near(new Function('a','b','return '+e)(+m[2],+m[3]),n1(a))},
jumlahasli:(q,a)=>{const v=ang(q);let s=0;for(let i=v[0];i<=v.at(-1);i+=v[1]-v[0])s+=i;return near(s,n1(a))},
sisa:(q,a)=>{const[n,b]=ang(q);return n%b===n1(a)},
bagidesimal:(q,a)=>{const[n,d]=ang(q);return near(n/d,n1(a))},
linear:(q,a)=>{const x=n1(a),m=q.match(/Jika (\d+)x − (\d+) = (\d*)x ([+−]) (\d+)/);return near(m[1]*x-m[2],(m[3]||1)*x+(m[4]==='+'?1:-1)*m[5])},
fpbkpk:(q,a)=>{const[x,y]=ang(q);return n1(a)===(/KPK/.test(q)?x*y/F(x,y):F(x,y))},
akarjumlah:(q,a)=>{const[x,y]=ang(q);return near(Math.sqrt(x)+(/\+/.test(q)?1:-1)*Math.cbrt(y),n1(a))},
silang:(q,a)=>{const[x,b,c,d]=ang(q);return cmp(x*d/(b*d),c*b/(b*d))===a},
duadiskon:(q,a)=>{const v=ang(q);return cmp(Math.round((100-v[0])*1e6)/1e6,Math.round((100-v[1])*(100-v[2])/100*1e6)/1e6)===a},
jarakbanding:(q,a)=>{const[m,v,n,w]=ang(q);return cmp(v*m,w*n)===a},
ratabanding:(q,a)=>{const v=ang(q);return cmp((v[0]+v[1]+v[2]+v[3])/4,v[4])===a},
pangkatbanding:(q,a)=>{const m=[...q.matchAll(/(\d)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g)].map(z=>BigInt(z[1])**BigInt(unsup(z[2])));return (m[0]===m[1]?'x = y':m[0]>m[1]?'x > y':'x < y')===a},
bidang:(q,a)=>{const[s,p,l]=ang(q);return cmp(s*s,p*l)===a},
umur:(q,a)=>{const[m,t,n]=ang(q),x=n1(a);return m*x+t===n*(x+t)},
bunga:(q,a)=>{const[p,b,t]=ang(q);return near(p*b*t/1200,n1(a))},
debit:(q,a)=>{const[p,l,t,d]=ang(q);return near(p*l*t*1000/d,n1(a),.02)},
rataduagrup:(q,a)=>{const[m,x,n,y]=ang(q);return near((m*x+n*y)/(m+n),n1(a))},
terowongan:(q,a)=>{const[p,l,v]=ang(q);return near((p+l)/(v/3.6),n1(a))},
susul:(q,a)=>{const j=[...q.matchAll(/Pukul (\d\d\.\d\d)/g)].map(z=>jam(z[1])),v=[...q.matchAll(/(\d+) km\/jam/g)].map(z=>+z[1]);const t=jam(a.split('|')[0]);return near(v[0]*(t-j[0]),v[1]*(t-j[1]),.01)},
naikpersen:(q,a)=>{const[x,y]=ang(q);return near(Math.abs(y-x)/x*100,n1(a))},
sisapecahan:(q,a)=>{const[n,x,b,c,d]=ang(q);const s=n-n*x/b;return near(s-s*c/d,n1(a))},
tiang:(q,a)=>{const[L,j]=ang(q);return n1(a)===L/j+(/lurus/.test(q)?1:0)},
panitia:(q,a)=>{const[n,k]=ang(q);let c=0;const go=(i,s)=>{if(s.length===k){c++;return}for(let x=/jabatan khusus/.test(q)?i:0;x<n;x++)if(!s.includes(x))go(x+1,[...s,x])};go(0,[]);return c===n1(a)},
jabat:(q,a)=>{const n=ang(q)[0];let c=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)c++;return c===n1(a)},
skala:(q,a)=>{const[,s,c]=ang(q);return near(s*c/1e5,n1(a))},
stok:(q,a)=>{const[o,d,t]=ang(q);return near(o*d/(o+(/datang/.test(q)?t:-t)),n1(a))},
tangkibocor:(q,a)=>{const[x,b]=ang(q);const h=n1(a);return near(h/x-h/b,1,.01)},
campur:(q,a)=>{const[m,x,n,y]=ang(q);return near((m*x+n*y)/(m+n),n1(a))},
gantinilai:(q,a)=>{const[n,r,x,y]=ang(q);return near((n*r-x+y)/n,n1(a))},
hari:(q,a)=>{const D=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];let i=D.indexOf(q.match(/Hari ini (\w+)/)[1]);const n=ang(q)[0];for(let k=0;k<n;k++)i=(i+(/lagi/.test(q)?1:6))%7;return D[i]===a},
tukaruang:(q,a)=>{const v=ang(q);return near((v[2]-v[3])/v[1],n1(a))},
bangun:(q,a)=>{const[x,y]=ang(q);return near(((1+x/100)*(1+(/berkurang/.test(q)?-y:y)/100)-1)*100,n1(a))},
posisi:(q,a)=>{const v=ang(q);return /Banyak orang/.test(q)?n1(a)===v[0]+v[1]-1:n1(a)===v[0]-v[1]+1},
risiko:(q,a)=>{const l=q.split('<br>').filter(x=>/kemungkinan \d/.test(x)).map(x=>[x.split(':')[0],ang(x)[0]*ang(x)[1]]).sort((x,y)=>y[1]-x[1]);return l[0][0]===a&&l[0][1]>l[1][1]},
capaian:(q,a)=>{const[t,r]=ang(q);return near(r/t*100,n1(a))},
gariswaktu:(q,a,s)=>{const y=[...s.x.matchAll(/\((\d{4})\)/g)].map(z=>+z[1]);return y[0]<y[1]&&y[1]<y[2]},
polakode:(q,a)=>{const p=[...q.matchAll(/(\d+) → (\d+)/g)].map(z=>[+z[1],+z[2]]),d=+q.match(/Angka (\d+) akan/)[1];const lin=(p[1][1]-p[0][1])/(p[1][0]-p[0][0]),c=p[0][1]-lin*p[0][0];const okL=p.every(([x,y])=>near(lin*x+c,y));const k=p[0][1]-p[0][0]**2;const okK=p.every(([x,y])=>x*x+k===y);return okL!==okK&&near(okL?lin*d+c:d*d+k,n1(a))},
};
// D: suku berikutnya menurut aturan yang dicari dari deretnya sendiri
const D = {kalitetap:s=>s.at(-1)*(s[1]/s[0]),kuadratgeser:s=>{const d=s[1]-s[0],e=s[2]-s[1];return s.at(-1)+(s.at(-1)-s.at(-2))+(e-d)},turun:s=>s.at(-1)+(s.at(-1)-s.at(-2))+(s.at(-1)-2*s.at(-2)+s.at(-3)),tigasuku:s=>s.at(-1)+s.at(-2)+s.at(-3),kalitambah:s=>{const m=(s[2]-s[1])/(s[1]-s[0]);return s.at(-1)*m+(s[1]-s[0]*m)},selangkali:s=>s[4]*s[2]/s[0],bagikali:s=>s[4]*s[1]/s[0]};

for (const v of VARIASI) {
  const n = v.id.slice(2);
  for (let k = 0; k < BENIH; k++) {
    const q = variasi(v.id + '.' + k), a = q && q.o[0];
    if (!q) { salah(n, k, 'gagal dibuat'); break; }
    if (q.o.length !== 5 || new Set(q.o.map(T)).size !== 5) { salah(n, k, 'pilihan', q.o.map(T)); break; }
    if (/undefined|NaN|\[object|Infinity|--|−−/.test(JSON.stringify(q))) { salah(n, k, 'teks rusak', JSON.stringify(q).slice(0, 200)); break; }
    if (PV[n] && !(Math.abs(PV[n](q.q, n1(a))) < 1e-6)) { salah(n, q.q, a); break; }
    if (P[n] && !P[n](q.q, a, q)) { salah(n, q.q, a); break; }
    if (D[n] && !near(D[n](ang(q.q.split(', …')[0])), n1(a))) { salah(n, q.q, a); break; }
    if (n === 'tukar') { const [x, y, z, w] = ang(q.q); if (cmp(x * y, z * w) !== T(a)) { salah(n, q.q, a); break; } }
    if (n === 'pecahan') { const [x, y, z, w] = ang(q.q); if (cmp(x / y, z / w) !== T(a)) { salah(n, q.q, a); break; } }
  }
}
const uji = new Set([...Object.keys(PV), ...Object.keys(P), ...Object.keys(D), 'tukar', 'pecahan']);
uji.forEach(n => { if (!VARIASI.some(v => v.id === 'v.' + n)) salah('rumus uji tanpa templat', n); });
console.log(`${VARIASI.length} templat × ${BENIH} benih, ${uji.size} di antaranya dihitung ulang`);
