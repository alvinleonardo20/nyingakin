// Uji kelayakan awal tanda air pada video. Klip 6 detik, 10 fps, lebar 768.
const C=require('../core.js'),{execFileSync:x}=require('child_process'),fs=require('fs');
const T='/tmp/uv/'+(process.argv[3]||'video')+(process.argv[4]||'')+'/';fs.mkdirSync(T,{recursive:true});const V=process.argv[2],MODE=process.argv[3]||'video',D=+process.argv[4]||80;
const EM=(f,w,h,p)=>MODE==='foto'?C.embed(f,w,h,p):C.embedVideo(f,w,h,p,{delta:D}),VR=(d,w,h,p)=>MODE==='foto'?C.verifyFrames(d,w,h,p):C.verifyVideo(d,w,h,p,{delta:D});
const ff=a=>x('ffmpeg',['-v','error','-y',...a],{maxBuffer:1<<30});
const probe=f=>x('ffprobe',['-v','error','-select_streams','v','-show_entries','stream=width,height','-of','csv=p=0',f]).toString().trim().split(',').map(Number);
const read=(f,w,h,extra='')=>{const b=x('ffmpeg',['-v','error','-i',f,'-vf',`${extra}scale=${w}:${h}:flags=bicubic`,'-f','rawvideo','-pix_fmt','rgba','-'],{maxBuffer:1<<30});const n=w*h*4,o=[];for(let i=0;i+n<=b.length;i+=n)o.push(new Uint8ClampedArray(b.buffer,b.byteOffset+i,n));return o;};
const pick=(a,k)=>{const o=[];for(let i=0;i<k;i++)o.push(a[Math.floor((i+.5)*a.length/k)]);return o;};
(async()=>{const id=V.split('/').pop().replace(/\..*/,'');const src=T+id+'_s.mp4';
 ff(['-ss','2','-i',V,'-t','6','-r','10','-vf','scale=768:-2,crop=768:trunc(ih/8)*8','-an','-c:v','libx264','-crf','12','-pix_fmt','yuv420p',src]);
 const [w,h]=probe(src);if(h<264)return console.log(JSON.stringify({id,skip:h}));
 const fr=read(src,w,h);const fp=await C.fingerprint('Uji|'+id+'|-8.112,115.088','2026-12-24T04:00:00Z'),fp2=await C.fingerprint('Orang-Lain','2026-12-24T05:00:00Z');
 let mse=0;const raw=fs.openSync(T+id+'.raw','w');for(const f of fr){const e=EM(f,w,h,fp);let m=0;for(let i=0;i<e.length;i+=4)for(let c=0;c<3;c++)m+=(e[i+c]-f[i+c])**2;mse+=m/(w*h*3)/fr.length;fs.writeSync(raw,Buffer.from(e));}fs.closeSync(raw);
 const enc=(out,crf,vf)=>ff(['-f','rawvideo','-pix_fmt','rgba','-s',`${w}x${h}`,'-r','10','-i',T+id+'.raw',...(vf?['-vf',vf]:[]),'-c:v','libx264','-preset','veryfast','-crf',String(crf),'-pix_fmt','yuv420p',out]);
 const R={mode:MODE,delta:MODE==='foto'?40:D,id,w,h,n:fr.length,psnr:10*Math.log10(65025/mse)};
 const S={crf23:[23],crf28:[28],crf33:[33],kecil70:[28,`scale=${Math.round(w*.7/2)*2}:${Math.round(h*.7/2)*2}`],kecil50:[28,`scale=${Math.round(w*.5/2)*2}:${Math.round(h*.5/2)*2}`]};
 for(const k in S){const o=T+id+k+'.mp4';enc(o,...S[k]);const d=read(o,w,h);const a=VR(pick(d,1),w,h,fp),b=VR(pick(d,8),w,h,fp),c=VR(d,w,h,fp);R[k]=[a.lolos,b.lolos,c.lolos,+a.ber.toFixed(3),+b.ber.toFixed(3),+c.ber.toFixed(3)];if(k==='crf28')R.lain=VR(d,w,h,fp2).lolos;}
 // berantai: crf28 lalu dikompres ulang crf28; penggalan 2 detik
 const c1=T+id+'crf28.mp4',c2=T+id+'c2.mp4',c3=T+id+'c3.mp4';ff(['-i',c1,'-c:v','libx264','-preset','veryfast','-crf','28',c2]);ff(['-i',c2,'-c:v','libx264','-preset','veryfast','-crf','28',c3]);
 let d=read(c3,w,h);R.berantai3=VR(d,w,h,fp).lolos;
 const pt=T+id+'p.mp4';ff(['-ss','2','-i',c1,'-t','2','-c:v','libx264','-preset','veryfast','-crf','28',pt]);R.penggalan2dtk=VR(read(pt,w,h),w,h,fp).lolos;
 R.tanpa_tanda=VR(fr,w,h,fp).lolos;console.log(JSON.stringify(R));})();
