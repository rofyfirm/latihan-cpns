// Kunci dihitung ulang dari teks soal atau dengan mencoba semua susunan.
const { BANK, Q, baca, T, perm, salah } = require('./muat');

/* ---------- jawaban angka soal awal ---------- */
const K = Object.fromEntries(BANK.map(q => [q.id, q.o[0]]));
const eq = (id, v) => { const g = T(K[id]); if (g !== String(v)) salah(id, 'kunci', g, 'hitung', v); };
const f = n => Math.round(n).toLocaleString('id-ID');
eq('bh1',.125*648);eq('bh2',Math.round((.9/3+.7)*1e6)/1e6);eq('bh3',f(88**2-144));eq('bh4',f(125*72));eq('bh5',f(48*52));eq('bh6',Math.sqrt(1764)+Math.round(Math.cbrt(512)));eq('bh7',72/8*3-6+2);
{let y=19-14,x=7-y;eq('bh8',x+2*y)}if(Math.abs(1/2+1/6+1/12+1/20-.8)>1e-9||K.bh9!=='4/5')salah('bh9');
eq('dr1',33*2-1);eq('dr2',16);eq('dr3',25);eq('dr4',47);eq('dr5',26);eq('dr6',42);eq('dr7',String.fromCharCode(64+21));eq('dr8','24 dan 8');eq('dr9',32);
eq('pk1','x = y');if(!(17/19<19/21))salah('pk3');if(!(100*1.2*.8<100))salah('pk4');if(!(2n**30n<3n**20n))salah('pk6');if(!(36>32))salah('pk7');
eq('sc1',740-648);eq('sc2',240/15-12);eq('sc3',180/20-6);eq('sc4',240/5+' km/jam');eq('sc5',210/140===1.5?'09.30':0);eq('sc6','Rp'+f(5e5*.8*.9));eq('sc7',60/240*100+'%');eq('sc8',18/9+' jam');
if(Math.abs(3/8*2/7-3/28)>1e-9)salah('sc9');eq('sc10',25+20-35);eq('sc11',48/8*2+' tahun');eq('sk26',Math.round(385/550*40+400/500*60));
eq('bh10',Math.round(.45/.015));eq('bh11',Math.round(2.5*1.6/.8));eq('bh12',32*64/64);eq('bh13',25-6);eq('bh14',f(999*37));
eq('dr10',216);eq('dr11',17);eq('dr12',25);eq('dr13',String.fromCharCode(64+26-2-3-4-5-6));eq('dr14',81);
eq('pk8',(12+15+18+19)/4===16?'x = y':0);eq('pk11',2+3+5+7+11>27?'x > y':0);eq('pk12',2/3*.6*100<.45*90?'x < y':0);
eq('sc12',6*2500000/1e5+' km');eq('sc13','Rp'+f(180000/.75));eq('sc14',8+40/20+'.00');eq('sc15',60);eq('sc16',45);eq('sc17',Math.round((1.2+1.2)*10)+'%');

/* ---------- berhitung: hitung ulang dari teks ---------- */
const ev=s=>{const sp='⁰¹²³⁴⁵⁶⁷⁸⁹';s=s.replace(/ = …$/,'').replace(/(\d)\.(\d{3})/g,'$1$2').replace(/(\d),(\d)/g,'$1.$2').replace(/√(\d+(?:\.\d+)?)/g,'Math.sqrt($1)').replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,m=>'**'+[...m].map(c=>sp.indexOf(c)).join('')).replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');return eval(s)};
const nn=s=>{s=T(s).replace(/\./g,'').replace(',','.').replace('−','-');return s.includes('/')?eval(s):Number(s)};let h=0;
for(const q of BANK)if(q.sub==='Berhitung'&&/^[\d(√][^a-zA-Z…⊙▲½⅗⅘⅓∛%+]*[^a-zA-Z…]* = …$/.test(q.q)&&!/[½⅗⅘⅓∛%…⊙](?! *$).* =/.test(q.q.replace(' = …',' =')))try{const v=ev(q.q);h++;if(Math.abs(v-nn(q.o[0]))>1e-6)salah('hitung',q.id,q.q,v,q.o[0])}catch(e){console.log('  lewati',q.id,q.q)}
console.log('berhitung dihitung ulang',h);

/* ---------- pembahasan harus memuat kuncinya ---------- */
for (const q of BANK) if (/Berhitung|Deret|Soal cerita/.test(q.sub) && typeof q.o[0] === 'string') {
  const k = T(q.o[0]).replace(/^Rp/, '').split(' ')[0].replace(/[%°]/g, '');
  if (+q.id.slice(2) > 14 && !q.x.includes(k) && !q.x.includes(T(q.o[0]))) salah('kunci tidak ada di pembahasan', q.id, T(q.o[0]));
}

/* ---------- analitis: hanya boleh ada satu jawaban ---------- */
const A=(i,items,f,ans)=>{const s=perm(items).filter(p=>f(x=>p.indexOf(x)));const r=new Set(s.map(p=>ans(p,x=>p.indexOf(x))));const k=T(Q[i].o[0]);if(r.size!==1||![...r][0].toString().startsWith(k.slice(0,99))&&k!==[...r][0])salah('analitis',i,[...r],k)};
const D=['Senin','Selasa','Rabu','Kamis','Jumat'];
A('at11',['Merah','Putih','Hitam','Biru','Perak'],i=>i('Merah')==0&&i('Putih')==i('Hitam')+1&&i('Biru')==4&&i('Perak')==1,p=>p[2]);
A('at13',['Ega','Faris','Gita','Hadi','Irma'],i=>i('Ega')<i('Faris')&&i('Gita')>i('Faris')&&i('Hadi')<i('Ega')&&i('Irma')>i('Gita'),p=>p[2]);
A('at14',['Apel','Jeruk','Mangga'],i=>i('Apel')!=0&&i('Jeruk')==1,p=>p[2]);
A('at16',['K','L','M','N'],i=>i('K')!=0&&i('M')==i('L')+1&&i('N')==3,(p,i)=>D[i('K')]);
A('at20',['Guru','Perawat','Petani','Polisi'],i=>i('Guru')!=0&&i('Polisi')!=0&&i('Perawat')==1&&i('Polisi')!=2,p=>p[3]);
A('at22',['Kuning','Putih','Cokelat','Hijau','Biru'],i=>i('Kuning')>i('Putih')&&i('Cokelat')==0&&i('Hijau')==i('Kuning')+1&&i('Biru')==4,p=>p[2]);
A('at24',['Umi','Vera','Wati','Xena'],i=>i('Umi')>i('Vera')&&(i('Wati')-i('Umi'))*(i('Wati')-i('Vera'))<0&&i('Xena')==0,p=>p.join(', '));
A('at25',['Ade','Beni','Cici','Dodi','Eli'],i=>i('Ade')<i('Beni')&&i('Ade')>i('Cici')&&i('Dodi')<i('Cici')&&i('Eli')==4,(p,i)=>['pertama','kedua','ketiga','keempat','kelima'][i('Ade')]);
A('at27',['X','Y','Z'],i=>i('X')!=0&&i('Y')==1,p=>p[0]);
A('at30',['Raka','Sigit','Tegar','Ujang','Vino'],i=>i('Raka')<i('Sigit')&&i('Tegar')>i('Sigit')&&i('Ujang')<i('Raka')&&i('Vino')==i('Raka')+1,p=>p[3]);
{const m=['A, B, E, F','A, C, D, E','A, B, C, D','A, B, C, F','A, C, E, F'].filter(s=>{const h=x=>s.includes(x);return h('A')===h('B')&&!(h('C')&&h('D'))&&h('E')});if(m.join()!==T(Q.at21.o[0]))salah('at21',m)}
{const g=(w,k)=>[...w].map(c=>String.fromCharCode(c.charCodeAt(0)+k)).join('');if(g('SVNBI',-1)!=='RUMAH'||g('KOTA',1)!=='LPUB')salah('at18');if([11,5,3,9,12].map(n=>String.fromCharCode(64+n)).join('')!=='KECIL')salah('at19');if(100%7!==2)salah('at23')}

/* ---------- pembangkit soal menu Hitung cepat ---------- */
const app = baca('js/app.js'), GEN = new Function(app.slice(app.indexOf('const ri ='), app.indexOf('let D = null')) + ';return GEN')();
for(const k in GEN)for(let i=0;i<4000;i++){const [s,a,t]=GEN[k]();if(!Number.isInteger(a))salah(k,s,a);
 if(k==='kali'||k==='sekitar'){const [x,y]=s.split(' × ').map(Number);if(x*y!==a)salah(k,s,a)}
 if(k==='kuadrat'){const n=parseInt(s.replace('√',''));if(s[0]==='√'?a*a!==n:n*n!==a)salah(k,s,a)}
 if(k==='persen'){const P={'12,5%':1/8,'37,5%':3/8,'62,5%':5/8,'87,5%':7/8,'16⅔%':1/6,'33⅓%':1/3,'66⅔%':2/3,'75%':3/4};const [p,n]=s.split(' × ');if(Math.abs(P[p]*Number(n.replace('.',''))-a)>1e-6)salah(k,s,a)}}
