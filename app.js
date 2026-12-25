/* NYINGAKIN: antarmuka. Tanda air ada di core.js. */
{
const $=i=>document.getElementById(i),C=window.NyingakinCore;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hex=b=>Array.from(b).map(x=>x.toString(16).padStart(2,'0')).join('');
const b64e=b=>btoa(String.fromCharCode(...new Uint8Array(b))),b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const tick=()=>new Promise(r=>setTimeout(r,40)),fmt=(x,d=1)=>x.toFixed(d).replace('.',',');
const LS={get(k,d){try{return JSON.parse(localStorage.getItem('ny_'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('ny_'+k,JSON.stringify(v))}catch(e){}}};
const LOK=[['Singaraja, Buleleng',-8.112,115.088],['Banjar, Buleleng',-8.189,114.975],['Tukad Badung, Denpasar',-8.657,115.212],['Kuta, Badung',-8.723,115.172],['Ubud, Gianyar',-8.507,115.263],['Negara, Jembrana',-8.357,114.617],['Tabanan',-8.541,115.125],['Semarapura, Klungkung',-8.535,115.404],['Amlapura, Karangasem',-8.449,115.613],['Bangli',-8.454,115.355],['Kalimantan Selatan',-3.3,114.6]];
const S={img:null,src:null,out:null,png:null,cert:null,cek:null,certs:LS.get('certs',[]),demo:[],keys:null};
for(const id of ['lok','kLok'])$(id).innerHTML=LOK.map((l,i)=>`<option value="${i}">${l[0]}</option>`).join('');
const today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);$('kTgl').value=today();
const pad=n=>String(n).padStart(2,'0');setInterval(()=>{const d=new Date();$('clock').textContent=pad(d.getHours())+'.'+pad(d.getMinutes())},1000);
function go(v){document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v));document.querySelectorAll('.tab button').forEach(b=>b.classList.toggle('on',b.dataset.go===v));if(v==='buku')list();}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
/* cap unik: 128 bit sidik menjadi 64 garis, dua bit menentukan panjang tiap garis */
function cap(sd,w='#0B2F4A'){let g='';for(let i=0;i<64;i++){const v=(parseInt(sd[i>>1],16)>>(i%2?0:2))&3,a=i*Math.PI/32,x=Math.sin(a),y=-Math.cos(a),r=66+v*9;g+=`<path d="M${(100+60*x).toFixed(1)} ${(100+60*y).toFixed(1)}L${(100+r*x).toFixed(1)} ${(100+r*y).toFixed(1)}" stroke="${v===3?'#D98A0B':w}" stroke-width="4.4"/>`;}
 return `<svg viewBox="0 0 200 200" role="img" aria-label="Cap ${sd.slice(0,8)}"><circle cx="100" cy="100" r="97" fill="none" stroke="${w}" stroke-width="3"/>${g}<path d="M56 100Q76 74 100 74T144 100Q124 126 100 126T56 100z" fill="none" stroke="${w}" stroke-width="5"/><circle cx="100" cy="100" r="14" fill="${w}"/><path d="M100 94l6 6-6 6-6-6z" fill="#F5A524"/></svg>`;}
$('mUji').onclick=()=>location.href='uji.html';
/* gambar */
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const toC=o=>{const c=mk(o.w,o.h);c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(o.d),o.w,o.h),0,0);return c};
const fromC=c=>({w:c.width,h:c.height,d:c.getContext('2d').getImageData(0,0,c.width,c.height).data});
async function load(b,cap=1600){const m=await createImageBitmap(b),k=Math.min(1,cap/Math.max(m.width,m.height)),c=mk(Math.round(m.width*k),Math.round(m.height*k)),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(m,0,0,c.width,c.height);return fromC(c);}
function show(id,o,ov){const c=$(id);c.width=o.w;c.height=o.h;const g=c.getContext('2d');g.putImageData(new ImageData(new Uint8ClampedArray(o.d),o.w,o.h),0,0);if(ov)ov(g);}
const rs=(d,w,h,W,H)=>{const o=mk(W,H),g=o.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(toC({w,h,d}),0,0,W,H);return g.getImageData(0,0,W,H).data};
const blob=(o,t='image/png',q)=>new Promise(r=>toC(o).toBlob(r,t,q));
async function beredar(o){const W=Math.min(720,o.w),H=Math.round(o.h*W/o.w);return load(await blob({w:W,h:H,d:rs(o.d,o.w,o.h,W,H)},'image/jpeg',.61));}
const sha=async b=>new Uint8Array(await crypto.subtle.digest('SHA-256',b));
function save(n,b){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();}
/* segel */
async function keys(){if(S.keys)return S.keys;const j=LS.get('kunci',null),al={name:'ECDSA',namedCurve:'P-256'};if(j)try{return S.keys={priv:await crypto.subtle.importKey('jwk',j.priv,al,false,['sign']),pub:j.pub}}catch(e){}
 const k=await crypto.subtle.generateKey(al,true,['sign','verify']),priv=await crypto.subtle.exportKey('jwk',k.privateKey),p=await crypto.subtle.exportKey('jwk',k.publicKey),pub={kty:p.kty,crv:p.crv,x:p.x,y:p.y};LS.set('kunci',{priv,pub});return S.keys={priv:k.privateKey,pub};}
const canon=p=>new TextEncoder().encode(JSON.stringify(p));
const sidik=p=>C.fingerprint([p.pewarta,p.lat,p.lng,p.sumber].join('|'),p.waktu);
const round=(x,n)=>+x.toFixed(n);
async function setVid(b){S.img=null;S.vraw=null;$('pvw').style.display='block';$('srcL').textContent='Video galeri, maksimal 10 detik';$('doSeal').disabled=true;$('camMsg').textContent='Membaca bingkai video...';
 try{const v=await buka(b),dur=Math.min(10,v.duration),W=768,H=Math.round(v.videoHeight*W/v.videoWidth/2)*2,n=Math.max(8,Math.floor(dur*10)),c=mk(W,H),g=c.getContext('2d',{willReadFrequently:true}),f=[];
 for(let i=0;i<n;i++){await loncat(v,Math.min(i/10+.02,v.duration-.01));g.drawImage(v,0,0,W,H);f.push(g.getImageData(0,0,W,H).data);if(i%10===0){show('cR',{w:W,h:H,d:f[i]});$('camMsg').textContent='Membaca bingkai '+(i+1)+' dari '+n;}}
 S.vraw={w:W,h:H,f};S.src='galeri';show('cR',{w:W,h:H,d:f[0]});$('camMsg').textContent='Siap disegel. Hasil purwarupa tanpa suara, 10 bingkai per detik.';$('doSeal').disabled=false;}catch(e){$('camMsg').textContent='Video tidak dapat dibuka. Coba berkas MP4.';}}
const loncat=(v,t)=>new Promise(r=>{v.onseeked=r;v.currentTime=t});
async function buka(b){const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src=URL.createObjectURL(b);await new Promise((r,j)=>{v.onloadeddata=r;v.onerror=()=>j(new Error('Video tidak dapat dibuka'))});
 if(!isFinite(v.duration)){await new Promise(r=>{v.ondurationchange=()=>isFinite(v.duration)&&r();v.currentTime=1e7;setTimeout(r,4000)});await loncat(v,0);}return v;}
async function segelVideo(fp){const {w,h,f}=S.vraw,o=[];for(let i=0;i<f.length;i++){o.push(C.embedVideo(f[i],w,h,fp));if(i%4===0){$('doSeal').textContent='Menanam sidik '+Math.round(100*i/f.length)+'%';await tick();}}
 const c=mk(w,h),g=c.getContext('2d'),st=c.captureStream(10),mt=['video/mp4;codecs=avc1.42E01E','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t)),R=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:6e6}),q=[];R.ondataavailable=e=>e.data.size&&q.push(e.data);
 g.putImageData(new ImageData(o[0],w,h),0,0);R.start(500);for(let i=0;i<o.length;i++){g.putImageData(new ImageData(o[i],w,h),0,0);if(i%10===0)$('doSeal').textContent='Menyimpan video '+Math.round(100*i/o.length)+'%';await new Promise(r=>setTimeout(r,100));}
 await new Promise(r=>{R.onstop=r;R.stop()});return {blob:new Blob(q,{type:mt.split(';')[0]}),first:{w,h,d:o[0]},ext:mt.includes('mp4')?'mp4':'webm'};}
async function setImg(b,src){S.vraw=null;S.img=await load(b);S.src=src;$('pvw').style.display='block';show('cR',S.img);$('srcL').textContent=src==='kamera'?'Kamera langsung':'Dari galeri, waktu kejadian belum terbukti';$('doSeal').disabled=false;}
let st=null;const stop=()=>{if(st)st.getTracks().forEach(t=>t.stop());st=null;$('live').style.display='none'};
$('cam').onclick=async()=>{$('camMsg').textContent='';try{st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment',width:{ideal:1600}}});$('vid').srcObject=st;$('live').style.display='block'}catch(e){$('camMsg').textContent='Kamera tidak dapat dibuka. Izinkan akses kamera di peramban, atau pilih Galeri dengan label segel titipan.'}};
$('jepret').onclick=async()=>{const v=$('vid'),c=mk(v.videoWidth,v.videoHeight);c.getContext('2d').drawImage(v,0,0);stop();setImg(await new Promise(r=>c.toBlob(r,'image/png')),'kamera')};$('fGal').onchange=e=>{const f=e.target.files[0];if(f)f.type.startsWith('video')?setVid(f):setImg(f,'galeri')};
$('sample').onclick=async()=>setImg(await(await fetch('contoh.jpg')).blob(),'galeri');
let gps=null;$('gps').onclick=()=>navigator.geolocation&&navigator.geolocation.getCurrentPosition(p=>{gps=[p.coords.latitude,p.coords.longitude];$('gps').textContent='GPS aktif'},()=>{$('gps').textContent='Ditolak'});$('lok').onchange=()=>{gps=null;$('gps').textContent='GPS'};
$('doSeal').onclick=async()=>{const b=$('doSeal');b.disabled=true;b.textContent='Menanam sidik...';await tick();const t0=performance.now(),n=+$('buram').value,L=LOK[+$('lok').value],pos=gps||[L[1],L[2]];
 const p={skema:'NYINGAKIN-1',pewarta:$('nama').value.trim()||'Tanpa-Nama',peristiwa:$('jenis').value,waktu:new Date().toISOString().slice(0,19)+'Z',lat:round(pos[0],n),lng:round(pos[1],n),tempat:gps?'Koordinat GPS':L[0],buram:n,sumber:S.src,lebar:(S.vraw||S.img).w,tinggi:(S.vraw||S.img).h,jenis:S.vraw?'video':'foto'};
 const fp=await sidik(p);p.sidik=hex(fp);S.ext='png';if(S.vraw){const z=await segelVideo(fp);S.png=z.blob;S.out=z.first;S.ext=z.ext;S.outV=z.blob;}else{const d=C.embed(S.img.d,S.img.w,S.img.h,fp);S.out={w:S.img.w,h:S.img.h,d};S.png=await blob(S.out);S.outV=null;}$('dlF').textContent=S.vraw?'Unduh video':'Unduh foto';p.sidik_berkas=hex(await sha(await S.png.arrayBuffer()));
 const k=await keys();S.cert={payload:p,kunci_publik:k.pub,tanda_tangan:b64e(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},k.priv,canon(p))),catatan:'Purwarupa memakai kunci dan jam gawai.'};S.certs.push(S.cert);LS.set('certs',S.certs);
 show('cS',S.out);$('capS').innerHTML=cap(p.sidik);$('sInfo').textContent='Selesai dalam '+fmt((performance.now()-t0)/1000)+' detik di gawai ini.';
 $('sKv').innerHTML=`<dt>Label</dt><dd>${lab(p)}</dd><dt>Waktu segel</dt><dd>${wk(p.waktu)}</dd><dt>Tempat</dt><dd>${esc(p.tempat)}<br><span class="mut sm">${p.lat}, ${p.lng}</span></dd><dt>Pewarta</dt><dd>${esc(p.pewarta)}</dd><dt>Sidik</dt><dd>${p.sidik.slice(0,16)}…</dd>`;
 $('R1').style.display='none';$('R2').style.display='block';b.textContent='Segel rekaman';b.disabled=false;};
$('again').onclick=()=>{$('R2').style.display='none';$('R1').style.display='block'};
$('dlF').onclick=()=>save('rekaman_nyingakin.'+S.ext,S.png);$('dlC').onclick=()=>save('segel_nyingakin.json',new Blob([JSON.stringify(S.cert,null,2)],{type:'application/json'}));
const lab=p=>p.sumber==='kamera'?'<span class="chip ok">Segel kamera</span>':'<span class="chip warn">Segel titipan</span>';
const wk=t=>new Date(t).toLocaleString('id-ID',{timeZone:'Asia/Makassar',dateStyle:'long',timeStyle:'short'})+' WITA';
/* sandingkan */
function setCek(o,l){S.cek=o;$('cekw').style.display='block';show('cC',o.frames?{w:o.w,h:o.h,d:o.frames[Math.floor(o.frames.length/2)]}:o);$('cekL').textContent=l;$('doCek').disabled=false;$('out').innerHTML='';}
async function frames(b,n=32){const v=await buka(b),c=mk(v.videoWidth,v.videoHeight),g=c.getContext('2d',{willReadFrequently:true}),f=[];
 for(let i=0;i<n;i++){await loncat(v,(i+.5)*v.duration/n);g.drawImage(v,0,0);f.push(g.getImageData(0,0,c.width,c.height).data);}return {w:c.width,h:c.height,frames:f};}
$('fCek').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{f.type.startsWith('video')?setCek(await frames(f),'Video beredar'):setCek(await load(f,1600),'Foto beredar')}catch(x){$('out').innerHTML='<div class="res bad"><div class="hd"><b>Berkas tidak dapat dibuka</b></div><div class="in sm">Coba format JPG, PNG, atau MP4.</div></div>'}};
$('toCek').onclick=async()=>{if(S.outV){setCek(await frames(S.outV),'Salinan video bersegel');return go('cek')}setCek(await beredar(S.out),'Salinan beredar, 720 piksel');go('cek')};
const demoC=async()=>{if(!S.demo.length)S.demo=await(await fetch('segel_contoh.json')).json();return S.demo};
$('demo').onclick=async()=>{await demoC();go('cek');$('kLok').value=0;$('kTgl').value=today();setCek(await load(await(await fetch('beredar.jpg')).blob(),4000),'Foto beredar');};
$('demoV').onclick=async()=>{await demoC();go('cek');$('kLok').value=0;$('kTgl').value=today();setCek(await frames(await(await fetch('beredar.mp4')).blob()),'Video beredar');};
const jarak=(a,b,c,d)=>{const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(x))};
async function sah(c){try{const k=await crypto.subtle.importKey('jwk',{...c.kunci_publik,ext:true},{name:'ECDSA',namedCurve:'P-256'},false,['verify']);if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,b64d(c.tanda_tangan),canon(c.payload)))return false;return hex(await sidik(c.payload))===c.payload.sidik}catch(e){return false}}
$('doCek').onclick=async()=>{const b=$('doCek');b.disabled=true;b.textContent='Membaca sidik...';await tick();const t0=performance.now(),o=S.cek,cs=[...S.demo,...S.certs].filter(c=>c.payload.jenis===(o.frames?'video':'foto')),hit=[];
 const ok=[];for(const c of cs)if(await sah(c))ok.push(c);
 if(o.frames){const uk=new Map();for(const c of ok){const p=c.payload,rasio=Math.abs(o.w/o.h/(p.lebar/p.tinggi)-1)<.02,k=rasio?p.lebar+'x'+p.tinggi:o.w+'x'+o.h;if(!uk.has(k))uk.set(k,[]);uk.get(k).push({sidik:p.sidik,cw:C.codeword(await sidik(p)),c});}
  let bs=null;for(const [k,seg] of uk){const [W,H]=k.split('x').map(Number),f=(o.w===W&&o.h===H)?o.frames:o.frames.map(d=>rs(d,o.w,o.h,W,H)),z=C.scanVideo(f,W,H,seg);await tick();if(z.lolos&&(!bs||z.jarak<bs.jarak))bs=z;}if(bs)hit.push({c:bs.segel.c,r:{lolos:true,jarak:bs.jarak}});}
 else{const by=new Map(ok.map(c=>[c.payload.sidik,c])),known=new Set(by.keys()),try_=[],add=(W,H)=>{if(W>=256&&H>=256&&!try_.some(t=>t[0]===W&&t[1]===H))try_.push([W,H])};
  const same=[];for(const c of ok){const p=c.payload;if(Math.abs(o.w/o.h/(p.lebar/p.tinggi)-1)<.02){add(p.lebar,p.tinggi);same.push([p.lebar,p.tinggi])}}add(o.w,o.h);
  for(const [W,H] of same.slice(0,2))for(const f of [1.0075,.9925,1.015,.985])add(Math.round(W*f),Math.round(H*f));
  for(const [W,H] of try_){const d=(W===o.w&&H===o.h)?o.d:rs(o.d,o.w,o.h,W,H),al=C.scan(d,W,H,known);await tick();if(al){const c=by.get(al.sidik),m=C.tamperMap(d,W,H,await sidik(c.payload),al);hit.push({c,r:{lolos:true,data:d,W,H,m,pct:m.layak?100*m.map.reduce((a,v)=>a+v,0)/m.map.length:null}});break;}}}
 hit.sort((a,z)=>a.c.payload.waktu<z.c.payload.waktu?-1:1);const h=hit[0],ms=performance.now()-t0,K=LOK[+$('kLok').value],kt=$('kTgl').value;
 if(!h){$('out').innerHTML=`<div class="res net"><div class="hd"><div><b>Belum bersegel</b><small>Belum tentu palsu</small></div></div><div class="in sm">Tidak ada sidik yang cocok di buku segel. Ini bukan bukti hoaks. Lanjutkan dengan menghubungi pengunggah, mencari gambar serupa, dan bertanya ke BPBD.</div></div>`;}
 else{const p=h.c.payload,sg=new Date(new Date(p.waktu).getTime()+8*36e5).toISOString().slice(0,10),hari=Math.round((new Date(kt)-new Date(sg))/864e5),km=jarak(p.lat,p.lng,K[1],K[2]),tol=p.buram===1?20:p.buram===2?8:5,tOk=Math.abs(hari)<=1,lOk=km<=tol;
  if(h.r.m&&h.r.pct>0){const m=h.r.m;show('cC',{w:h.r.W,h:h.r.H,d:h.r.data},g=>{g.fillStyle='rgba(216,52,63,.45)';m.map.forEach((v,k)=>v&&g.fillRect(m.ox+(k%m.nbx)*64,m.oy+Math.floor(k/m.nbx)*64,64,64))})}
  const v=tOk&&lOk?(p.sumber==='kamera'?['ok','Klaim sejalan dengan segel']:['warn','Sejalan, tetapi segelnya titipan']):['bad',!tOk&&!lOk?'Rekaman lama dari tempat lain':!tOk?'Tanggal klaim tidak cocok':'Tempat klaim tidak cocok'];
  S.last={p,v,K,kt,hari,km,tOk,lOk,pct:h.r.pct,ms};
  const td=t=>new Date(t).toLocaleDateString('id-ID',{dateStyle:'medium'}),n0=x=>Math.round(Math.abs(x)).toLocaleString('id-ID'),ruas=(j,ok,beda,a,b)=>`<div class="ruas"><div class="j"><span>${j}</span><b class="${ok?'ok':'bad'}">${ok?'Cocok':beda}</b></div><div class="g2 ${ok?'ok':'bad'}"><i></i><u style="border-top-style:${ok?'solid':'dashed'}"></u><i></i></div><div class="e"><span><small>Segel</small><b>${a}</b></span><span><small>Klaim</small>${b}</span></div></div>`;
  $('out').innerHTML=`<div class="res ${v[0]}"><div class="hd"><div class="cap">${cap(p.sidik)}</div><div><b>${v[1]}</b><small>${p.sumber==='kamera'?'Segel kamera':'Segel titipan'}, cap ${p.sidik.slice(0,8).toUpperCase()}</small></div></div><div class="in">${ruas('Waktu',tOk,'Selisih '+n0(hari)+' hari',td(sg),td(kt))}${ruas('Tempat',lOk,'Terpaut '+n0(km)+' km',esc(p.tempat),esc(K[0]))}<div class="isi"><span class="mut">Isi rekaman</span><b>${h.r.pct===undefined?'sidik terbaca, beda '+h.r.jarak+' dari 256 bit':h.r.pct===null?'belum dapat dinilai, salinan terlalu mampat':h.r.pct>0?fmt(h.r.pct)+'% tampak disunting':'tidak tampak disunting'}</b></div></div></div><button class="n w" id="rp">Buka lembar periksa</button><p class="sm mut">Dibaca dalam ${fmt(ms/1000)} detik. Keputusan tayang tetap di tangan redaktur.</p>`;$('rp').onclick=rep;}
 b.disabled=false;b.textContent='Sandingkan sekarang';b.dataset.ms=Math.round(ms);};
function rep(){const {p,v,K,kt,hari,km,tOk,lOk,ms,pct}=S.last,r=(a,b)=>`<tr><td style="padding:7px;border:1px solid #D9E7EB;background:#F2F9FA;width:36%">${a}</td><td style="padding:7px;border:1px solid #D9E7EB">${b}</td></tr>`;
 $('rep').innerHTML=`<div style="font-size:13px;line-height:1.5"><div style="display:flex;gap:12px;align-items:center;border-bottom:3px solid #F5A524;padding-bottom:10px"><div class="cap" style="width:62px;height:62px">${cap(p.sidik)}</div><div><b style="font-size:18px">Lembar Periksa Redaksi</b><br><span class="mut">Cap ${p.sidik.slice(0,8).toUpperCase()}</span></div></div><p><b>${v[1]}.</b> Berkas membawa sidik yang disegel ${wk(p.waktu)} di ${esc(p.tempat)}.</p><table style="border-collapse:collapse;width:100%">${r('Klaim',esc(K[0])+', '+new Date(kt).toLocaleDateString('id-ID',{dateStyle:'long'}))}${r('Waktu',tOk?'Cocok':'Selisih '+Math.abs(hari).toLocaleString('id-ID')+' hari')}${r('Tempat',lOk?'Cocok':'Terpaut '+Math.round(km).toLocaleString('id-ID')+' km')}${r('Asal gambar',p.sumber==='kamera'?'Kamera aplikasi':'Galeri, waktu kejadian belum terbukti')}${r('Sunting',pct===undefined?'Peta sunting belum tersedia untuk video':pct===null?'Belum dapat dinilai, salinan terlalu mampat':fmt(pct)+'% luas')}${r('Lama baca',fmt(ms/1000)+' detik')}${r('Keputusan redaktur','Tayang / tunda / tolak')}${r('Nama dan paraf','')}</table><p style="font-size:11.5px;color:#5C7383">Segel membuktikan kapan dan di mana berkas disegel, bukan kebenaran seluruh cerita. Berkas tanpa segel tidak otomatis palsu.</p></div>`;$('sheet').classList.add('on');}
$('cls').onclick=()=>$('sheet').classList.remove('on');$('prt').onclick=()=>window.print();
async function list(){await demoC();const a=[...S.demo.map(c=>({c,d:1})),...S.certs.map(c=>({c}))];$('list').innerHTML=a.reverse().map(({c,d})=>{const p=c.payload;return `<div class="it"><div class="cap">${cap(p.sidik)}</div><div style="flex:1;min-width:0"><b class="sm">${esc(p.peristiwa)}, ${esc(p.tempat)}</b><div class="sm mut">${wk(p.waktu)} · ${p.jenis}</div></div><div>${lab(p)}${d?'<br><span class="chip net" style="margin-top:4px">simulasi</span>':''}</div></div>`}).join('');}
$('fImp').onchange=async e=>{for(const f of e.target.files)try{const c=JSON.parse(await f.text());if(c.payload&&await sah(c))S.certs.push(c)}catch(_){}LS.set('certs',S.certs);list();};
window.__ny={go,S,setImg,cap};
}
