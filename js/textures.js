/* مولّد خامات الكواكب: ضوضاء متكررة أفقياً لتدوير سلس */
(function(){
const W=512,H=256;
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function makeNoise(seed,period){const r=rng(seed),N=256,p=new Float32Array(N*N);for(let i=0;i<N*N;i++)p[i]=r();
 return (x,y,f)=>{const P=period*f;x=x*f;y=y*f;const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
  const g=(a,b)=>p[(((a%P)+P)%P%N)+((b%N+N)%N)*N];
  const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const a=g(xi,yi),b=g(xi+1,yi),c=g(xi,yi+1),d=g(xi+1,yi+1);
  return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}}
function fbm(n,x,y,oct=5){let s=0,a=.5,f=1,t=0;for(let o=0;o<oct;o++){s+=a*n(x,y,f);t+=a;a*=.5;f*=2}return s/t}
const mix=(a,b,t)=>a+(b-a)*t;
const mixc=(c1,c2,t)=>[mix(c1[0],c2[0],t),mix(c1[1],c2[1],t),mix(c1[2],c2[2],t)];
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function ramp(stops,t){t=Math.max(0,Math.min(1,t));for(let i=1;i<stops.length;i++){if(t<=stops[i][0]){const k=(t-stops[i-1][0])/(stops[i][0]-stops[i-1][0]);return mixc(hex(stops[i-1][1]),hex(stops[i][1]),k)}}return hex(stops[stops.length-1][1])}

function paint(fn,w=W,h=H){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');const im=x.createImageData(w,h);const d=im.data;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const col=fn(i/w,j/h);const k=(j*w+i)*4;d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=col[3]==null?255:col[3]}
 x.putImageData(im,0,0);return c}
function craters(c,seed,n,dark,light){const x=c.getContext('2d'),r=rng(seed);for(let i=0;i<n;i++){const cx=r()*c.width,cy=c.height*.08+r()*c.height*.84,rad=2+Math.pow(r(),3)*26;
 for(const off of [0,-c.width,c.width]){x.beginPath();x.arc(cx+off,cy,rad,0,7);x.fillStyle=dark;x.fill();x.beginPath();x.arc(cx+off-rad*.25,cy-rad*.25,rad*.8,0,7);x.fillStyle=light;x.fill()}}return c}

const G={
mercury(){const n=makeNoise(11,4);return craters(paint((u,v)=>{const t=fbm(n,u*4,v*2);return ramp([[0,'#4a4642'],[.5,'#8c867e'],[1,'#c9c2b8']],t)}),5,140,'rgba(40,36,32,.35)','rgba(200,192,180,.12)')},
venus(){const n=makeNoise(21,3);return paint((u,v)=>{const w=fbm(n,u*3+fbm(n,u*3,v*6)*1.5,v*5);return ramp([[0,'#a8621e'],[.45,'#e9b45c'],[.75,'#f6dca0'],[1,'#fff1cc']],w)})},
earth(){const n=makeNoise(31,4),m=makeNoise(37,8);return paint((u,v)=>{const lat=Math.abs(v-.5)*2;let h=fbm(n,u*4,v*2.2,6)+ (fbm(m,u*8,v*4,3)-.5)*.15;
  if(lat>.86)return ramp([[0,'#dfe9f2'],[1,'#ffffff']],h);
  if(h<.52){const dpt=(.52-h)/.52;return ramp([[0,'#2f8fd8'],[.4,'#1561b0'],[1,'#0a2a66']],dpt*2.2)}
  const e=(h-.52)/.48;const dry=lat<.35?.6:.2;return ramp([[0,'#c9b27a'],[.15,'#4f8a3a'],[.5,mix(0,1,dry)>.4?'#a88b52':'#3c6b2c'],[1,'#e8e2d8']],e*1.6)})},
earthClouds(){const n=makeNoise(41,4);return paint((u,v)=>{const c=fbm(n,u*4+fbm(n,u*4,v*2)*1.2,v*3.2,6);const a=Math.max(0,(c-.52)*4.2);return [255,255,255,Math.min(220,a*255)]})},
mars(){const n=makeNoise(51,4);return craters(paint((u,v)=>{const lat=Math.abs(v-.5)*2;const t=fbm(n,u*4,v*2.2,6);if(lat>.9)return ramp([[0,'#f0d8c8'],[1,'#ffffff']],t);return ramp([[0,'#5a2412'],[.38,'#8f3b1c'],[.6,'#c1602e'],[.85,'#de8a52'],[1,'#f0b27e']],t)}),7,40,'rgba(60,20,8,.25)','rgba(230,150,100,.08)')},
jupiter(){const n=makeNoise(61,3);const c=paint((u,v)=>{const turb=fbm(n,u*6,v*14,5)*.18;const b=Math.sin((v+turb)*Math.PI*14)*.5+.5;const b2=Math.sin((v+turb*.6)*Math.PI*5.3)*.5+.5;
  return ramp([[0,'#7a4a2a'],[.3,'#b9805a'],[.55,'#e6c9a4'],[.8,'#f3e6d0'],[1,'#c98d5e']],b*.6+b2*.4)});
  const x=c.getContext('2d');const gg=x.createRadialGradient(0,0,0,0,0,26);gg.addColorStop(0,'rgba(190,70,40,.95)');gg.addColorStop(.6,'rgba(205,110,70,.6)');gg.addColorStop(1,'rgba(205,110,70,0)');x.save();x.translate(150,172);x.scale(1.8,1);x.fillStyle=gg;x.beginPath();x.arc(0,0,26,0,7);x.fill();x.restore();return c},
saturn(){const n=makeNoise(71,3);return paint((u,v)=>{const turb=fbm(n,u*6,v*10,4)*.08;const b=Math.sin((v+turb)*Math.PI*11)*.5+.5;return ramp([[0,'#b08a50'],[.5,'#dcc08a'],[1,'#f6e7c0']],b*.7+.2+fbm(n,u*3,v*3,3)*.15)})},
uranus(){const n=makeNoise(81,3);return paint((u,v)=>{const b=Math.sin(v*Math.PI*6)*.06+fbm(n,u*3,v*6,3)*.08;return ramp([[0,'#5fc7d6'],[.5,'#9fe6ee'],[1,'#d8fbff']],.45+b+(.5-Math.abs(v-.5))*.3)})},
neptune(){const n=makeNoise(91,3);const c=paint((u,v)=>{const turb=fbm(n,u*6,v*8,4)*.2;const b=Math.sin((v+turb)*Math.PI*7)*.5+.5;return ramp([[0,'#1a2f9e'],[.5,'#3157e0'],[1,'#7fa4ff']],b*.55+.25)});const x=c.getContext('2d');x.save();x.translate(320,150);x.scale(1.8,1);x.fillStyle='rgba(10,20,80,.75)';x.beginPath();x.arc(0,0,14,0,7);x.fill();x.restore();x.fillStyle='rgba(230,240,255,.6)';x.fillRect(300,130,40,3);return c},
moon(){const n=makeNoise(101,4);return craters(paint((u,v)=>ramp([[0,'#55534f'],[.5,'#9d9a94'],[1,'#d8d5cf']],fbm(n,u*4,v*2))),9,120,'rgba(40,40,40,.3)','rgba(220,220,215,.1)')},
io(){const n=makeNoise(111,4);const c=paint((u,v)=>ramp([[0,'#c99a2e'],[.4,'#e8d36a'],[.7,'#f2e9a8'],[1,'#fffbe0']],fbm(n,u*4,v*2)));const x=c.getContext('2d'),r=rng(3);for(let i=0;i<40;i++){x.fillStyle=r()>.5?'rgba(120,40,10,.7)':'rgba(30,20,10,.6)';x.beginPath();x.arc(r()*512,20+r()*216,2+r()*7,0,7);x.fill()}return c},
europa(){const n=makeNoise(121,4);const c=paint((u,v)=>ramp([[0,'#c9b8a2'],[.5,'#ece4d8'],[1,'#ffffff']],fbm(n,u*4,v*2)));const x=c.getContext('2d'),r=rng(5);x.strokeStyle='rgba(150,80,50,.55)';for(let i=0;i<46;i++){x.lineWidth=.6+r()*1.6;x.beginPath();let px=r()*512,py=r()*256;x.moveTo(px,py);for(let k=0;k<5;k++){px+=(r()-.5)*120;py+=(r()-.5)*50;x.lineTo(px,py)}x.stroke()}return c},
ganymede(){const n=makeNoise(131,4);return craters(paint((u,v)=>{const t=fbm(n,u*4,v*2);return t>.5?ramp([[0,'#8d8272'],[1,'#c9bfae']],t):ramp([[0,'#4b4239'],[1,'#6e6254']],t)}),13,60,'rgba(40,35,30,.25)','rgba(230,225,215,.18)')},
titan(){const n=makeNoise(141,3);return paint((u,v)=>ramp([[0,'#a86a1e'],[.5,'#d99a3c'],[1,'#f0c070']],fbm(n,u*3,v*4,4)*.5+.3))},
enceladus(){const n=makeNoise(151,4);return paint((u,v)=>{const t=fbm(n,u*4,v*2);return ramp([[0,'#cfe3ee'],[.5,'#f4fbff'],[1,'#ffffff']],t+(v>.8?(v-.8)*-2:0))})},
triton(){const n=makeNoise(161,4);return paint((u,v)=>ramp([[0,'#9e8f8a'],[.5,'#d7c5bd'],[1,'#f2e6e0']],fbm(n,u*4,v*2.5)))},
pluto(){const n=makeNoise(171,4);const c=paint((u,v)=>ramp([[0,'#5a3b2a'],[.45,'#a77a58'],[.7,'#d8b896'],[1,'#f3e3d0']],fbm(n,u*4,v*2)));const x=c.getContext('2d');const g=x.createRadialGradient(260,150,5,260,150,60);g.addColorStop(0,'rgba(255,248,236,.95)');g.addColorStop(1,'rgba(255,248,236,0)');x.fillStyle=g;x.beginPath();x.arc(260,150,60,0,7);x.fill();return c},
ceres(){const n=makeNoise(181,4);const c=craters(paint((u,v)=>ramp([[0,'#3e3c3a'],[1,'#8a8680']],fbm(n,u*4,v*2))),17,90,'rgba(20,20,20,.3)','rgba(200,200,200,.08)');const x=c.getContext('2d');x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(200,120,3,0,7);x.fill();return c},
eris(){const n=makeNoise(191,4);return paint((u,v)=>ramp([[0,'#b9b4b0'],[1,'#f7f5f2']],fbm(n,u*4,v*2)))},
haumea(){const n=makeNoise(201,4);return paint((u,v)=>ramp([[0,'#a9a39c'],[1,'#ece8e2']],fbm(n,u*4,v*2)))}
};
const cache={};
window.TEX=function(name){if(!cache[name]){const c=G[name]();cache[name]=name==='earthClouds'?c.toDataURL('image/png'):c.toDataURL('image/jpeg',.88)}return cache[name]};
})();
