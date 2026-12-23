// Uji ulang varian video v2. Pakai: node uji_video.js klip.mp4 (klip 768 px, 10 fps, maks 6 detik, tanpa sidik)
const C=require('./core.js'),{execFileSync:x}=require('child_process'),fs=require('fs');
const V=process.argv[2],T='/tmp/v4/';fs.mkdirSync(T,{recursive:true});
const ff=a=>x('ffmpeg',['-v','error','-y',...a],{maxBuffer:1<<30}),probe=f=>x('ffprobe',['-v','error','-select_streams','v','-show_entries','stream=width,height','-of','csv=p=0',f]).toString().trim().split(',').map(Number);
const read=(f,w,h)=>{const b=x('ffmpeg',['-v','error','-i',f,...(w?['-vf',`scale=${w}:${h}:flags=bicubic`]:[]),'-f','rawvideo','-pix_fmt','rgba','-'],{maxBuffer:1<<30});if(!w)[w,h]=probe(f);const n=w*h*4,o=[];for(let i=0;i+n<=b.length;i+=n)o.push(new Uint8ClampedArray(b.buffer,b.byteOffset+i,n));o.w=w;o.h=h;return o;};
(async()=>{const id=V.split('/').pop().replace(/(_s)?\..*/,''),[w,h]=probe(V),fr=read(V,w,h),mk=async s=>{const f=await C.fingerprint(s,'2026-12-24T04:00:00Z');return {fp:f,sidik:s,cw:C.codeword(f)}};
 const mine=await mk('Uji|'+id),buku=[mine];for(let i=0;i<999;i++)buku.push(await mk('Lain|'+i));const asing=buku.slice(1);
 let m=0;const rw=T+id+'.raw',raw=fs.openSync(rw,'w');for(const f of fr){const e=C.embedVideo(f,w,h,mine.fp);let s=0;for(let i=0;i<e.length;i+=4)for(let c=0;c<3;c++)s+=(e[i+c]-f[i+c])**2;m+=s/(w*h*3)/fr.length;fs.writeSync(raw,Buffer.from(e));}fs.closeSync(raw);
 const X=['-c:v','libx264','-preset','veryfast','-pix_fmt','yuv420p'],e0=(o,a)=>ff(['-f','rawvideo','-pix_fmt','rgba','-s',`${w}x${h}`,'-r','10','-i',rw,...X,...a,o]),re=(i,o,a)=>ff(['-i',i,...X,...a,o]),P=k=>T+id+'_'+k+'.mp4',sc=p=>['-vf',`scale=${p}:-2`];
 const R={id,w,h,n:fr.length,psnr:+(10*Math.log10(65025/m)).toFixed(2)},t=(k,f,asli)=>{const d=asli?read(f):read(f,w,h),r=C.scanVideo(d,d.w,d.h,buku);R[k]=[r.lolos&&r.sidik===mine.sidik,r.jarak];if(r.lolos&&r.sidik!==mine.sidik)R.salah=(R.salah||0)+1;};
 e0(P('a'),['-crf','23']);t('crf23',P('a'));e0(P('b'),['-crf','28']);t('crf28',P('b'));e0(P('c'),['-crf','33']);t('crf33',P('c'));
 e0(P('d'),['-crf','28',...sc(538)]);t('kecil70',P('d'));e0(P('e'),['-crf','28',...sc(384)]);t('kecil50',P('e'));
 re(P('b'),P('b2'),['-crf','28']);re(P('b2'),P('b3'),['-crf','28']);t('rantai3',P('b3'));re(P('b3'),P('b4'),['-crf','28']);re(P('b4'),P('b5'),['-crf','28']);t('rantai5',P('b5'));
 ff(['-ss','1','-i',P('b'),'-t','2',...X,'-crf','28',P('p')]);t('penggalan',P('p'));
 e0(P('f'),['-crf','28',...sc(640)]);re(P('f'),P('g'),['-crf','30',...sc(480)]);re(P('g'),P('h'),['-crf','28',...sc(640)]);t('lintas',P('h'));
 re(P('f'),P('g'),['-crf','28',...sc(480)]);t('ke480',P('g'));re(P('g'),P('h'),['-crf','28',...sc(640)]);re(P('h'),P('k'),['-crf','30',...sc(480)]);t('empat',P('k'));
 e0(P('k'),['-crf','30',...sc(360)]);t('p360',P('k'));
 re(P('b'),P('k'),['-crf','28','-vf',`crop=${Math.floor(w*.8/2)*2}:${Math.floor(h*.8/2)*2}`]);t('potong20',P('k'),true);
 re(P('b'),P('k'),['-crf','28','-vf',`crop=${Math.floor(w*.56/2)*2}:${h}`]);t('tegak',P('k'),true);
 {const r=C.scanVideo(fr,w,h,buku);R.kosong=[r.lolos,r.jarak];const d=read(P('b'),w,h),q=C.scanVideo(d,w,h,asing);R.asing=[q.lolos,q.jarak];}
 for(const k of ['a','b','c','d','e','b2','b3','b4','b5','p','f','g','h','k'])fs.unlinkSync(P(k));fs.unlinkSync(rw);console.log(JSON.stringify(R));})();
