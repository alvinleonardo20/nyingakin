/* NYINGAKIN core, segel waktu dan tempat pada rekaman warga.
   Foto : Haar 3 tingkat, langkah 40, petak 32 x 32, dibaca lewat kode koreksi galat lalu dicocokkan ke buku segel.
   Video: Haar 5 tingkat, langkah 192, petak 16 x 8, suara digabung antarbingkai lalu dicocokkan ke buku segel.
   Pencocokan sah bila beda dengan segel terdaftar paling banyak 64 dari 256 bit. */
(function(root){
'use strict';
const L=3, DELTA=40, TC=32, KEY_BT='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';
function b64(s){ if(typeof atob==='function'){const r=atob(s),a=new Uint8Array(r.length);for(let i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a;} return new Uint8Array(Buffer.from(s,'base64')); }
const BT=b64(KEY_BT); // 2 x 32 x 32 indeks bit 0..255
/* ---------- GF(256) & Reed-Solomon (prim 0x11d, fcr 0, sama dengan reedsolo) ---------- */
const EXP=new Uint8Array(512), LOG=new Uint8Array(256);
(function(){let x=1;for(let i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d;}for(let i=255;i<512;i++)EXP[i]=EXP[i-255];})();
const gmul=(a,b)=>(a&&b)?EXP[LOG[a]+LOG[b]]:0;
const gdiv=(a,b)=>a?EXP[(LOG[a]+255-LOG[b])%255]:0;
const gpow=(a,n)=>EXP[((LOG[a]*n)%255+255)%255];
const ginv=a=>EXP[255-LOG[a]];
function pmul(p,q){const r=new Array(p.length+q.length-1).fill(0);for(let j=0;j<q.length;j++)for(let i=0;i<p.length;i++)r[i+j]^=gmul(p[i],q[j]);return r;}
function peval(p,x){let y=p[0];for(let i=1;i<p.length;i++)y=gmul(y,x)^p[i];return y;}
function padd(p,q){const r=new Array(Math.max(p.length,q.length)).fill(0);for(let i=0;i<p.length;i++)r[i+r.length-p.length]=p[i];for(let i=0;i<q.length;i++)r[i+r.length-q.length]^=q[i];return r;}
function pscale(p,x){return p.map(c=>gmul(c,x));}
const NSYM=16;
let GEN=[1];for(let i=0;i<NSYM;i++)GEN=pmul(GEN,[1,gpow(2,i)]);
function rsEncode(msg){const out=Array.from(msg).concat(new Array(NSYM).fill(0));for(let i=0;i<msg.length;i++){const c=out[i];if(c)for(let j=1;j<GEN.length;j++)out[i+j]^=gmul(GEN[j],c);}for(let i=0;i<msg.length;i++)out[i]=msg[i];return out;}
function syndromes(m){const s=[0];for(let i=0;i<NSYM;i++)s.push(peval(m,gpow(2,i)));return s;}
function rsDecode(cw){
  const m=Array.from(cw); const syn=syndromes(m);
  if(Math.max(...syn)===0) return {msg:m.slice(0,m.length-NSYM),nerr:0};
  // Berlekamp-Massey
  let errLoc=[1],oldLoc=[1];const sOff=syn.length-NSYM;
  for(let i=0;i<NSYM;i++){const K=i+sOff;let delta=syn[K];for(let j=1;j<errLoc.length;j++)delta^=gmul(errLoc[errLoc.length-1-j],syn[K-j]);
    oldLoc=oldLoc.concat([0]);
    if(delta!==0){if(oldLoc.length>errLoc.length){const nl=pscale(oldLoc,delta);oldLoc=pscale(errLoc,ginv(delta));errLoc=nl;}errLoc=padd(errLoc,pscale(oldLoc,delta));}}
  while(errLoc.length&&errLoc[0]===0)errLoc.shift();
  const errs=errLoc.length-1; if(errs*2>NSYM) return null;
  const n=m.length, pos=[];
  const rl=errLoc.slice().reverse();for(let i=0;i<n;i++){ if(peval(rl,gpow(2,i))===0) pos.push(n-1-i); }
  if(pos.length!==errs) return null;
  // Forney
  const coefPos=pos.map(p=>n-1-p);
  let eLoc=[1];for(const i of coefPos)eLoc=pmul(eLoc,padd([1],[gpow(2,i),0]));
  const synR=syn.slice().reverse();
  let eEval=pmul(synR,eLoc); eEval=eEval.slice(eEval.length-eLoc.length);
  const X=coefPos.map(i=>gpow(2,i));
  for(let i=0;i<X.length;i++){
    const Xi=X[i], Xinv=ginv(Xi); let den=1;
    for(let j=0;j<X.length;j++) if(j!==i) den=gmul(den,1^gmul(Xinv,X[j]));
    const y=peval(eEval,Xinv);
    const yy=gmul(Xi,y); // fcr=0 -> multiply by X^(1-fcr)
    if(den===0) return null;
    m[pos[i]]^=gdiv(yy,den);
  }
  const s2=syndromes(m); if(Math.max(...s2)!==0) return null;
  return {msg:m.slice(0,n-NSYM),nerr:errs};
}
/* ---------- warna ---------- */
function toYCC(rgba,w,h){const n=w*h,Y=new Float64Array(n),Cr=new Float64Array(n),Cb=new Float64Array(n);
  for(let i=0;i<n;i++){const r=rgba[4*i],g=rgba[4*i+1],b=rgba[4*i+2];const y=0.299*r+0.587*g+0.114*b;Y[i]=y;Cr[i]=(r-y)*0.713+128;Cb[i]=(b-y)*0.564+128;}return {Y,Cr,Cb};}
const clamp=(v,a,b)=>v<a?a:(v>b?b:v);
/* ---------- Haar 2D (konvensi pywt) ---------- */
function haarFwd(Y,w,h){ // kembalikan bands per tingkat; A akhir
  const lv=[];let A=Y,cw=w,ch=h;
  for(let l=0;l<L;l++){const nw=cw>>1,nh=ch>>1,a=new Float64Array(nw*nh),H=new Float64Array(nw*nh),V=new Float64Array(nw*nh),D=new Float64Array(nw*nh);
    for(let i=0;i<nh;i++)for(let j=0;j<nw;j++){const p=A[(2*i)*cw+2*j],q=A[(2*i)*cw+2*j+1],r=A[(2*i+1)*cw+2*j],s=A[(2*i+1)*cw+2*j+1],k=i*nw+j;
      a[k]=(p+q+r+s)/2;H[k]=(p+q-r-s)/2;V[k]=(p-q+r-s)/2;D[k]=(p-q-r+s)/2;}
    lv.push({H,V,D,w:nw,h:nh});A=a;cw=nw;ch=nh;}
  return {A,lv};}
function haarInv(T){let A=T.A;
  for(let l=L-1;l>=0;l--){const {H,V,D,w,h}=T.lv[l],cw=w*2,o=new Float64Array(cw*h*2);
    for(let i=0;i<h;i++)for(let j=0;j<w;j++){const k=i*w+j,a=A[k],hh=H[k],v=V[k],d=D[k];
      o[(2*i)*cw+2*j]=(a+hh+v+d)/2;o[(2*i)*cw+2*j+1]=(a+hh-v-d)/2;o[(2*i+1)*cw+2*j]=(a-hh+v-d)/2;o[(2*i+1)*cw+2*j+1]=(a-hh-v+d)/2;}
    A=o;}
  return A;}
function bitIdx(s,i,j){return BT[s*TC*TC+(i%TC)*TC+(j%TC)];}
function bitsOf(bytes){const b=new Uint8Array(bytes.length*8);for(let i=0;i<bytes.length;i++)for(let k=0;k<8;k++)b[8*i+k]=(bytes[i]>>(7-k))&1;return b;}
function bytesOf(bits){const o=new Uint8Array(bits.length>>3);for(let i=0;i<o.length;i++){let v=0;for(let k=0;k<8;k++)v=(v<<1)|bits[8*i+k];o[i]=v;}return o;}
function codeword(fp){return bitsOf(rsEncode(Array.from(fp)));}
/* ---------- tanam ---------- */
function embed(rgba,w,h,fp,opt={}){
  const delta=opt.delta||DELTA, iters=opt.iters||6;
  const W=(w>>L)<<L, H=(h>>L)<<L; // area yang diproses
  const ycc=toYCC(rgba,w,h);
  let Y=new Float64Array(W*H);let sat=0;
  for(let i=0;i<H;i++)for(let j=0;j<W;j++){const v=ycc.Y[i*w+j];Y[i*W+j]=v;if(v<6||v>249)sat++;}
  const [lo,hi]=(sat/(W*H)>=0.10)?[6,249]:[0,255];
  for(let k=0;k<Y.length;k++)Y[k]=clamp(Y[k],lo,hi);
  const cw=codeword(fp);
  for(let it=0;it<iters;it++){
    const T=haarFwd(Y,W,H),B=T.lv[L-1];
    for(let s=0;s<2;s++){const S=s?B.V:B.H;
      for(let i=0;i<B.h;i++)for(let j=0;j<B.w;j++){const d=cw[bitIdx(s,i,j)]*delta/2,k=i*B.w+j;S[k]=delta*Math.round((S[k]-d)/delta)+d;}}
    const R=haarInv(T);for(let k=0;k<R.length;k++)Y[k]=clamp(Math.round(R[k]),lo,hi);
  }
  const out=new Uint8ClampedArray(rgba);
  for(let i=0;i<H;i++)for(let j=0;j<W;j++){const p=i*w+j,y=Y[i*W+j],cr=Math.round(ycc.Cr[p])-128,cb=Math.round(ycc.Cb[p])-128;
    out[4*p]=Math.round(y+1.403*cr);out[4*p+1]=Math.round(y-0.714*cr-0.344*cb);out[4*p+2]=Math.round(y+1.773*cb);}
  return out;}
/* ---------- baca ---------- */
function soft(Yfull,w,h,ox,oy,delta){
  const W=((w-ox)>>L)<<L,H=((h-oy)>>L)<<L;const Y=new Float64Array(W*H);
  for(let i=0;i<H;i++)for(let j=0;j<W;j++)Y[i*W+j]=Yfull[(i+oy)*w+j+ox];
  const B=haarFwd(Y,W,H).lv[L-1];const f=2*Math.PI/delta;
  const S=[new Float64Array(B.w*B.h),new Float64Array(B.w*B.h)];
  for(let k=0;k<B.H.length;k++){S[0][k]=Math.cos(f*B.H[k]);S[1][k]=Math.cos(f*B.V[k]);}
  return {S,w:B.w,h:B.h};}
function decodeVotes(v){const bits=new Uint8Array(256);for(let i=0;i<256;i++)bits[i]=v[i]<0?1:0;const r=rsDecode(Array.from(bytesOf(bits)));return {bits,r};}
function verify(rgba,w,h,fp,opt={}){
  const delta=opt.delta||DELTA, search=opt.search!==false;
  const Y=toYCC(rgba,w,h).Y, cw=codeword(fp); let best=null;
  const offs=search?[]:[[0,0]]; if(search)for(let y=0;y<8;y++)for(let x=0;x<8;x++)offs.push([x,y]);
  for(const [ox,oy] of offs){
    const {S,w:bw,h:bh}=soft(Y,w,h,ox,oy,delta);
    const hh=Math.floor(bh/TC)*TC, ww=Math.floor(bw/TC)*TC; if(hh<TC||ww<TC) continue;
    const F=[new Float64Array(TC*TC),new Float64Array(TC*TC)];
    for(let s=0;s<2;s++)for(let i=0;i<hh;i++)for(let j=0;j<ww;j++)F[s][(i%TC)*TC+(j%TC)]+=S[s][i*bw+j];
    const cand=[];
    for(let py=0;py<TC;py++)for(let px=0;px<TC;px++){const v=new Float64Array(256);
      for(let s=0;s<2;s++)for(let i=0;i<TC;i++){const ri=((i+py)%TC)*TC;for(let j=0;j<TC;j++)v[BT[s*TC*TC+i*TC+j]]+=F[s][ri+((j+px)%TC)];}
      let sc=0;for(let k=0;k<256;k++)sc+=Math.abs(v[k]);cand.push({v,py,px,sc});}
    cand.sort((a,b)=>b.sc-a.sc);
    for(const c of cand.slice(0,4)){
      const {bits,r}=decodeVotes(c.v);let e=0;for(let k=0;k<256;k++)if(bits[k]!==cw[k])e++;const ber=e/256;
      const ok=!!r&&r.msg.every((b,i)=>b===fp[i]);
      if(!best||(ok&&!best.lolos)||(ok===best.lolos&&ber<best.ber))best={lolos:ok,ber,byte_galat:r?r.nerr:null,ox,oy,py:c.py,px:c.px};
    }
    if(best&&best.lolos&&best.ber<0.2)break;
  }
  return best;}
/* peta sunting: blok 8x8 koefisien (64 px), ambang adaptif, gugus >= 6 */
function tamperMap(rgba,w,h,fp,al,opt={}){
  const delta=opt.delta||DELTA, cl=opt.cluster||6;
  const Y=toYCC(rgba,w,h).Y,{S,w:bw,h:bh}=soft(Y,w,h,al.ox,al.oy,delta),cw=codeword(fp);
  const nby=Math.floor(bh/8),nbx=Math.floor(bw/8),blk=new Float64Array(nby*nbx);
  for(let s=0;s<2;s++)for(let i=0;i<nby*8;i++)for(let j=0;j<nbx*8;j++){
    const e=cw[BT[s*TC*TC+((i+al.py)%TC)*TC+((j+al.px)%TC)]];const got=S[s][i*bw+j]<0?1:0;
    if(got!==e)blk[Math.floor(i/8)*nbx+Math.floor(j/8)]+=1/128;}
  const sorted=Array.from(blk).sort((a,b)=>a-b),med=sorted.length%2?sorted[(sorted.length-1)/2]:(sorted[sorted.length/2-1]+sorted[sorted.length/2])/2;
  const tau=Math.max(0.30,(med+0.5)/2);const m=new Uint8Array(blk.length);for(let k=0;k<m.length;k++)m[k]=blk[k]>tau?1:0;
  const lab=new Int32Array(m.length).fill(-1),keep=new Uint8Array(m.length);
  for(let k=0;k<m.length;k++){if(!m[k]||lab[k]>=0)continue;const st=[k],comp=[];lab[k]=k;
    while(st.length){const c=st.pop();comp.push(c);const y=Math.floor(c/nbx),x=c%nbx;
      for(const [dy,dx] of [[1,0],[-1,0],[0,1],[0,-1]]){const yy=y+dy,xx=x+dx;if(yy<0||xx<0||yy>=nby||xx>=nbx)continue;const q=yy*nbx+xx;if(m[q]&&lab[q]<0){lab[q]=k;st.push(q);}}}
    if(comp.length>=cl)for(const c of comp)keep[c]=1;}
  return {map:keep,blk,tau,med,layak:med<=.07,nbx,nby,px:64,ox:al.ox,oy:al.oy};}
/* pengubah ukuran bikubik (untuk Node dan cadangan) */
function resize(src,w,h,W,H){const out=new Uint8ClampedArray(W*H*4),sx=w/W,sy=h/H;
  const cub=t=>{t=Math.abs(t);return t<1?1.5*t*t*t-2.5*t*t+1:(t<2?-0.5*t*t*t+2.5*t*t-4*t+2:0);};
  for(let y=0;y<H;y++){const fy=(y+0.5)*sy-0.5,iy=Math.floor(fy);
    for(let x=0;x<W;x++){const fx=(x+0.5)*sx-0.5,ix=Math.floor(fx);const acc=[0,0,0,0];let ws=0;
      for(let m=-1;m<=2;m++){const yy=Math.min(h-1,Math.max(0,iy+m)),wy=cub(fy-(iy+m));
        for(let n=-1;n<=2;n++){const xx=Math.min(w-1,Math.max(0,ix+n)),wt=wy*cub(fx-(ix+n));const p=4*(yy*w+xx);
          for(let c=0;c<4;c++)acc[c]+=wt*src[p+c];ws+=wt;}}
      const o=4*(y*W+x);for(let c=0;c<4;c++)out[o+c]=acc[c]/ws;}}
  return out;}
/* verifikasi otomatis: kembalikan ke ukuran asli yang tercatat di sertifikat bila rasio sama */
function verifyAuto(rgba,w,h,fp,dims,rs){rs=rs||resize;const tries=[];
  if(dims){const ra=w/h,rb=dims.w/dims.h;
    if(Math.abs(ra-rb)/rb<0.02&&(w!==dims.w||h!==dims.h))tries.push({W:dims.w,H:dims.h,tag:'ukuran asli'});
    else if(w<dims.w*0.98){const k=dims.w>=dims.h?null:null;}}
  tries.push({W:w,H:h,tag:'apa adanya'});
  if(dims&&!(Math.abs(w/h-dims.w/dims.h)/(dims.w/dims.h)<0.02)){ // potongan yang diperkecil: coba skala lebar/tinggi tipikal platform
    for(const t of [dims.w/720,dims.h/800,dims.w/1080,dims.w/1200,dims.w/1280]){if(t>1.02&&t<4)tries.push({W:Math.round(w*t),H:Math.round(h*t),tag:'skala x'+t.toFixed(2)});}}
  let best=null;
  for(const t of tries){const d=(t.W===w&&t.H===h)?rgba:rs(rgba,w,h,t.W,t.H);const r=verify(d,t.W,t.H,fp);if(!r)continue;r.skala=t.tag;r.W=t.W;r.H=t.H;r.data=d;
    if(r.lolos)return r;if(!best||r.ber<best.ber)best=r;}
  /* pencarian skala halus: tangkapan layar dan potongan sering bergeser skala kurang dari 2 persen */
  if(dims){const base=(Math.abs(w/h-dims.w/dims.h)/(dims.w/dims.h)<0.02)?{W:dims.w,H:dims.h}:{W:w,H:h};
    for(const f of [1.0075,0.9925,1.015,0.985,1.005,0.995,1.0225,0.9775]){const W=Math.round(base.W*f),H=Math.round(base.H*f);const d=rs(rgba,w,h,W,H);const r=verify(d,W,H,fp);if(!r)continue;r.skala='skala halus x'+f;r.W=W;r.H=H;r.data=d;
      if(r.lolos)return r;if(!best||r.ber<best.ber)best=r;}}
  return best;}

/* video: tanda yang sama ditanam di setiap bingkai, suara lunak dijumlahkan antar bingkai */
function verifyFrames(frames,w,h,fp,opt={}){
  const delta=opt.delta||DELTA,cw=codeword(fp);let best=null;
  const Ys=frames.map(f=>toYCC(f,w,h).Y);
  const offs=[[0,0]];if(opt.search)for(let y=0;y<8;y++)for(let x=0;x<8;x++)if(x||y)offs.push([x,y]);
  for(const [ox,oy] of offs){const F=[new Float64Array(TC*TC),new Float64Array(TC*TC)];let okSize=true;
    for(const Y of Ys){const {S,w:bw,h:bh}=soft(Y,w,h,ox,oy,delta);const hh=Math.floor(bh/TC)*TC,ww=Math.floor(bw/TC)*TC;if(hh<TC||ww<TC){okSize=false;break;}
      for(let s=0;s<2;s++)for(let i=0;i<hh;i++)for(let j=0;j<ww;j++)F[s][(i%TC)*TC+(j%TC)]+=S[s][i*bw+j];}
    if(!okSize)continue;
    const cand=[];for(let py=0;py<TC;py++)for(let px=0;px<TC;px++){const v=new Float64Array(256);
      for(let s=0;s<2;s++)for(let i=0;i<TC;i++){const ri=((i+py)%TC)*TC;for(let j=0;j<TC;j++)v[BT[s*TC*TC+i*TC+j]]+=F[s][ri+((j+px)%TC)];}
      let sc=0;for(let k=0;k<256;k++)sc+=Math.abs(v[k]);cand.push({v,py,px,sc});}
    cand.sort((a,b)=>b.sc-a.sc);
    for(const c of cand.slice(0,4)){const {bits,r}=decodeVotes(c.v);let e=0;for(let k=0;k<256;k++)if(bits[k]!==cw[k])e++;const ber=e/256,ok=!!r&&r.msg.every((b,i)=>b===fp[i]);
      if(!best||(ok&&!best.lolos)||(ok===best.lolos&&ber<best.ber))best={lolos:ok,ber,ox,oy,py:c.py,px:c.px};}
    if(best&&best.lolos)break;}
  return best;}

/* ---------- VARIAN VIDEO v2: Haar 5 tingkat (blok 32 piksel, tetap terbaca pada 480p), petak 16 x 8, sisipan simetris (+D/4 untuk bit 0, -D/4 untuk bit 1).
   Kompresi menarik koefisien ke nol, sehingga pada v1 bit 1 runtuh menjadi bit 0. Pada v2 keduanya melemah
   bersama dan tandanya tetap terbaca. Pencocokan memakai jarak Hamming ke buku segel, bukan hanya koreksi galat. ---------- */
const VL=5,VD=192,VMAKS=64,VX=16,VY=8;
const PV=(()=>{const a=Array.from({length:256},(_,i)=>i);let x=0x4e59494e;for(let i=255;i>0;i--){x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;})(); // tiap petak memuat 256 bit tepat sekali
const vIdx=(s,i,j)=>PV[s*VX*VY+(i%VY)*VX+(j%VX)];
function fwdN(Y,w,h,N){const lv=[];let A=Y,cw=w,ch=h;for(let l=0;l<N;l++){const nw=cw>>1,nh=ch>>1,a=new Float32Array(nw*nh),H=new Float32Array(nw*nh),V=new Float32Array(nw*nh),D=new Float32Array(nw*nh);
  for(let i=0;i<nh;i++)for(let j=0;j<nw;j++){const p=A[2*i*cw+2*j],q=A[2*i*cw+2*j+1],r=A[(2*i+1)*cw+2*j],s=A[(2*i+1)*cw+2*j+1],k=i*nw+j;a[k]=(p+q+r+s)/2;H[k]=(p+q-r-s)/2;V[k]=(p-q+r-s)/2;D[k]=(p-q-r+s)/2;}
  lv.push({H,V,D,w:nw,h:nh});A=a;cw=nw;ch=nh;}return {A,lv};}
function invN(T){let A=T.A;for(let l=T.lv.length-1;l>=0;l--){const {H,V,D,w,h}=T.lv[l],cw=w*2,o=new Float32Array(cw*h*2);
  for(let i=0;i<h;i++)for(let j=0;j<w;j++){const k=i*w+j,a=A[k],hh=H[k],v=V[k],d=D[k];o[2*i*cw+2*j]=(a+hh+v+d)/2;o[2*i*cw+2*j+1]=(a+hh-v-d)/2;o[(2*i+1)*cw+2*j]=(a-hh+v-d)/2;o[(2*i+1)*cw+2*j+1]=(a-hh-v+d)/2;}A=o;}return A;}
function embedVideo(rgba,w,h,fp,opt={}){const delta=opt.delta||VD,m=1<<VL,W=w-w%m,H=h-h%m,cw=codeword(fp),n=W*H;let Y=new Float32Array(n);const Y0=new Float32Array(n);
  for(let i=0;i<H;i++)for(let j=0;j<W;j++){const p=4*(i*w+j);Y0[i*W+j]=Y[i*W+j]=0.299*rgba[p]+0.587*rgba[p+1]+0.114*rgba[p+2];}
  for(let it=0;it<(opt.iters||3);it++){const T=fwdN(Y,W,H,VL),B=T.lv[VL-1];
    for(let s=0;s<2;s++){const S=s?B.V:B.H;for(let i=0;i<B.h;i++)for(let j=0;j<B.w;j++){const d=cw[vIdx(s,i,j)]?-delta/4:delta/4,k=i*B.w+j;S[k]=delta*Math.round((S[k]-d)/delta)+d;}}
    Y=invN(T);for(let k=0;k<n;k++)Y[k]=clamp(Y[k],0,255);}
  const out=new Uint8ClampedArray(rgba);for(let i=0;i<H;i++)for(let j=0;j<W;j++){const p=4*(i*w+j),e=Y[i*W+j]-Y0[i*W+j];out[p]=rgba[p]+e;out[p+1]=rgba[p+1]+e;out[p+2]=rgba[p+2]+e;}return out;}
function lipat(frames,w,h,ox,oy,delta){const m=1<<VL,W=(w-ox)-(w-ox)%m,H=(h-oy)-(h-oy)%m,f=2*Math.PI/delta,F=[new Float64Array(VX*VY),new Float64Array(VX*VY)];
  for(const rgba of frames){const Y=new Float32Array(W*H);for(let i=0;i<H;i++)for(let j=0;j<W;j++){const p=4*((i+oy)*w+j+ox);Y[i*W+j]=0.299*rgba[p]+0.587*rgba[p+1]+0.114*rgba[p+2];}
    const B=fwdN(Y,W,H,VL).lv[VL-1];for(let i=0;i<B.h;i++)for(let j=0;j<B.w;j++){const k=i*B.w+j,q=(i%VY)*VX+(j%VX);F[0][q]+=Math.sin(f*B.H[k]);F[1][q]+=Math.sin(f*B.V[k]);}}return F;}
function suara(F,py,px){const v=new Float64Array(256);for(let s=0;s<2;s++)for(let i=0;i<VY;i++)for(let j=0;j<VX;j++)v[vIdx(s,i+py,j+px)]+=F[s][i*VX+j];return v;}
const kemas=b=>{const o=new Uint32Array(8);for(let i=0;i<256;i++)if(b[i])o[i>>5]|=1<<(i&31);return o;},pc=x=>{x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return Math.imul((x+(x>>>4))&0x0f0f0f0f,0x01010101)>>>24;},jarakK=(a,b)=>{let e=0;for(let i=0;i<8;i++)e+=pc(a[i]^b[i]);return e;};
const keBit=v=>{const b=new Uint8Array(256);for(let i=0;i<256;i++)b[i]=v[i]<0?1:0;return b;},jarak=(a,b)=>{let e=0;for(let k=0;k<256;k++)e+=a[k]^b[k];return e;};
/* segel: [{sidik,cw}]. Mengembalikan segel terdekat bila galat <= VMAKS dari 256 bit. */
function scanVideo(frames,w,h,segel,opt={}){const delta=opt.delta||VD,maks=opt.maks||VMAKS;let best={jarak:257};
  const coba=(F,py,px,ox,oy)=>{const b=keBit(suara(F,py,px));for(const s of segel){const e=jarak(b,s.cw);if(e<best.jarak)best={sidik:s.sidik,segel:s,jarak:e,ox,oy,py,px};}};
  coba(lipat(frames,w,h,0,0,delta),0,0,0,0);
  /* rekaman yang dipotong: cari ulang letak petak, kasar 8 piksel lalu halus 2 piksel di sekitar calon terbaik */
  if(best.jarak>maks&&opt.potong!==false){const m=1<<VL,amb=n=>frames.length>n?frames.filter((_,i)=>i%Math.ceil(frames.length/n)===0):frames,sub=amb(6),K=segel.map(s=>kemas(s.cw)),seen=new Set(),c=[];
    const nilai=(ox,oy,fr)=>{const F=lipat(fr,w,h,ox,oy,delta);let t=0;for(let py=0;py<VY;py++)for(let px=0;px<VX;px++){const b=kemas(keBit(suara(F,py,px)));for(let q=0;q<K.length;q++){const e=jarakK(b,K[q]);if(e<best.jarak)best={sidik:segel[q].sidik,segel:segel[q],jarak:e,ox,oy,py,px};}}for(const a of F)for(const v of a)t+=Math.abs(v);return t;};
    for(let oy=0;oy<m;oy+=8)for(let ox=0;ox<m;ox+=8)c.push([nilai(ox,oy,sub),ox,oy]);
    if(best.jarak>maks){c.sort((a,b)=>b[0]-a[0]);const full=amb(10);for(const [,x,y] of c.slice(0,3)){for(const dy of [-4,-2,0,2,4])for(const dx of [-4,-2,0,2,4]){const ox=(x+dx+m)%m,oy=(y+dy+m)%m,k=ox*64+oy;if(seen.has(k))continue;seen.add(k);nilai(ox,oy,full);if(best.jarak<=maks)break;}if(best.jarak<=maks)break;}}}
  best.lolos=best.jarak<=maks;best.ber=best.jarak/256;return best;}
function verifyVideo(frames,w,h,fp,opt={}){return scanVideo(frames,w,h,[{sidik:null,cw:codeword(fp)}],Object.assign({potong:false},opt));}
/* baca buta: sidik diurai langsung dari piksel lalu dicocokkan ke daftar sidik yang dikenal */
/* buku segel terkemas, dihitung sekali per himpunan sidik */
const bukuK=new WeakMap();function bukuKemas(known){let b=bukuK.get(known);if(!b||b.n!==known.size){b={n:known.size,s:[...known].map(x=>({sidik:x,k:kemas(codeword(Uint8Array.from(x.match(/../g),y=>parseInt(y,16))))}))};bukuK.set(known,b);}return b.s;}
function scan(rgba,w,h,known,opt={}){let dekat=null;const seg=opt.buku===false?[]:bukuKemas(known);const Y=toYCC(rgba,w,h).Y,offs=[[0,0]];for(let y=0;y<8;y++)for(let x=0;x<8;x++)if(x||y)offs.push([x,y]);
  for(const [ox,oy] of offs){const {S,w:bw,h:bh}=soft(Y,w,h,ox,oy,DELTA);const hh=Math.floor(bh/TC)*TC,ww=Math.floor(bw/TC)*TC;if(hh<TC||ww<TC)continue;
    const F=[new Float64Array(TC*TC),new Float64Array(TC*TC)];for(let s=0;s<2;s++)for(let i=0;i<hh;i++)for(let j=0;j<ww;j++)F[s][(i%TC)*TC+(j%TC)]+=S[s][i*bw+j];
    const cand=[];for(let py=0;py<TC;py++)for(let px=0;px<TC;px++){const v=new Float64Array(256);for(let s=0;s<2;s++)for(let i=0;i<TC;i++){const ri=((i+py)%TC)*TC;for(let j=0;j<TC;j++)v[BT[s*TC*TC+i*TC+j]]+=F[s][ri+((j+px)%TC)];}
      let sc=0;for(let k=0;k<256;k++)sc+=Math.abs(v[k]);cand.push({v,py,px,sc});}
    cand.sort((a,b)=>b.sc-a.sc);for(const c of cand.slice(0,4)){const {bits,r}=decodeVotes(c.v);if(seg.length){const b=kemas(bits);for(const q of seg){const e=jarakK(b,q.k);if(e<=VMAKS&&(!dekat||e<dekat.jarak))dekat={sidik:q.sidik,jarak:e,ox,oy,py:c.py,px:c.px};}if(dekat&&dekat.jarak<=40)return dekat;}if(!r)continue;const m=r.msg.map(b=>b.toString(16).padStart(2,'0')).join('');if(known.has(m))return {sidik:m,ox,oy,py:c.py,px:c.px};}}
  return dekat;}
async function sha256(bytes){ if(root.crypto&&root.crypto.subtle){return new Uint8Array(await root.crypto.subtle.digest('SHA-256',bytes));} return new Uint8Array(require('crypto').createHash('sha256').update(Buffer.from(bytes)).digest()); }
async function fingerprint(owner,ts){const h=await sha256(new TextEncoder().encode(owner+'|'+ts));return h.slice(0,16);}
const API={_v:{fwdN,invN,bitIdx,codeword,decodeVotes,TC},scan,embed,verify,verifyFrames,embedVideo,verifyVideo,scanVideo,VMAKS,verifyAuto,resize,tamperMap,fingerprint,rsEncode,rsDecode,codeword,sha256,DELTA};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.NyingakinCore=API;
})(typeof globalThis!=='undefined'?globalThis:this);
