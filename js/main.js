(function(){
const S=window.SPACE,T=window.TEX;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=(n,d=0)=>n.toLocaleString('ar-SA-u-nu-latn',{maximumFractionDigits:d,minimumFractionDigits:d});

/* ========== السماء ========== */
(function sky(){const c=$('#sky'),x=c.getContext('2d');let W,H,dpr,stars=[],shoot=[],mx=0,my=0,sy=0,run=true;
 function init(){dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';x.setTransform(dpr,0,0,dpr,0,0);
  stars=[];const n=Math.round(W*H/2600);for(let i=0;i<n;i++){const l=Math.random();stars.push({x:Math.random()*W,y:Math.random()*H*1.6,r:l<.75?Math.random()*.9+.3:Math.random()*1.6+.8,l:l<.6?.15:l<.9?.35:.7,tw:Math.random()*6.28,ts:.5+Math.random()*2,h:[210,40,0,260][Math.random()*4|0]})}}
 init();addEventListener('resize',()=>{clearTimeout(init.t);init.t=setTimeout(init,200)});
 addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5},{passive:true});
 addEventListener('scroll',()=>sy=scrollY,{passive:true});
 document.addEventListener('visibilitychange',()=>{run=!document.hidden;if(run)requestAnimationFrame(f)});
 let t0=performance.now();
 function f(now){if(!run)return;const t=(now-t0)/1000;x.clearRect(0,0,W,H);
  for(const s of stars){let yy=(s.y-sy*s.l*.3)%(H*1.6);if(yy<0)yy+=H*1.6;if(yy>H+4)continue;const xx=s.x+mx*s.l*-40;const a=.55+.45*Math.sin(t*s.ts+s.tw);
   x.globalAlpha=a;x.fillStyle=s.h===0?'#fff':`hsl(${s.h},80%,88%)`;x.beginPath();x.arc(xx,yy+my*s.l*-30,s.r,0,6.3);x.fill();
   if(s.r>1.6){x.globalAlpha=a*.35;x.fillRect(xx-s.r*3,yy+my*s.l*-30-.3,s.r*6,.6);x.fillRect(xx-.3,yy+my*s.l*-30-s.r*3,.6,s.r*6)}}
  x.globalAlpha=1;
  if(Math.random()<.006&&shoot.length<2)shoot.push({x:Math.random()*W,y:Math.random()*H*.5,vx:-(6+Math.random()*6),vy:3+Math.random()*3,l:1});
  shoot=shoot.filter(s=>s.l>0);for(const s of shoot){s.x+=s.vx;s.y+=s.vy;s.l-=.012;const g=x.createLinearGradient(s.x,s.y,s.x-s.vx*14,s.y-s.vy*14);g.addColorStop(0,`rgba(255,255,255,${s.l})`);g.addColorStop(1,'rgba(255,255,255,0)');x.strokeStyle=g;x.lineWidth=1.6;x.beginPath();x.moveTo(s.x,s.y);x.lineTo(s.x-s.vx*14,s.y-s.vy*14);x.stroke()}
  requestAnimationFrame(f)}
 if(RM){run=false;f(t0);return}requestAnimationFrame(f)})();

/* ========== عام ========== */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.dispatchEvent(new Event('reveal'));io.unobserve(e.target)}}),{threshold:.15});
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));

/* ========== الهيرو ========== */
$('#htitle').innerHTML='<span style="transition-delay:.15s">مدار</span>';
requestAnimationFrame(()=>setTimeout(()=>$('#hero').classList.add('go'),100));
(function flare(){const c=$('#flare'),x=c.getContext('2d');let S2,P=[];function rs(){S2=c.offsetWidth;c.width=S2;c.height=S2}rs();addEventListener('resize',rs);
 for(let i=0;i<90;i++)P.push({a:Math.random()*6.28,r:.32+Math.random()*.02,v:.002+Math.random()*.004,life:Math.random(),sp:.002+Math.random()*.004});
 (function f(){x.clearRect(0,0,S2,S2);x.globalCompositeOperation='lighter';
  for(const p of P){p.life+=p.sp;if(p.life>1){p.life=0;p.a=Math.random()*6.28}const rr=(p.r+p.life*.1)*S2,cx=S2/2+Math.cos(p.a)*rr,cy=S2/2+Math.sin(p.a)*rr;
   const g=x.createRadialGradient(cx,cy,0,cx,cy,10+18*(1-p.life));g.addColorStop(0,`rgba(255,180,80,${.35*(1-p.life)})`);g.addColorStop(1,'rgba(255,120,30,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,28,0,7);x.fill()}
  x.globalCompositeOperation='source-over';if(!RM)requestAnimationFrame(f)})()})();

/* ========== المدار الحي ========== */
const P=S.planets;
const ORB={mercury:[87.969,252.25,4,'#b9b2a8'],venus:[224.701,181.98,7,'#ffcf7a'],earth:[365.256,100.46,7.5,'#5fb8ff'],mars:[686.98,355.45,5.5,'#ff7a4d'],jupiter:[4332.59,34.40,17,'#e8b57f'],saturn:[10759.22,49.94,14,'#f3d18b'],uranus:[30688.5,313.23,10,'#8ff0ff'],neptune:[60182,304.88,10,'#5b7cff']};
const imgs={};P.forEach(p=>{const im=new Image();im.src=T(p.tex);imgs[p.id]=im});
(function orrery(){const c=$('#orrCv'),x=c.getContext('2d');let W,H,dpr;const tip=$('#otip');
 function rs(){dpr=Math.min(devicePixelRatio||1,2);W=c.offsetWidth;H=c.offsetHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}rs();addEventListener('resize',rs);
 const J2000=Date.UTC(2000,0,1,12);let day=(Date.now()-J2000)/864e5;let tilt=.42,yaw=0,play=true,labels=true,drag=null,hover=null,vis=false;
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c);
 const spd=$('#spd');
 $('#playBtn').onclick=e=>{play=!play;e.target.textContent=play?'⏸ إيقاف':'▶ تشغيل';e.target.classList.toggle('on',play)};
 $('#lblBtn').onclick=e=>{labels=!labels;e.target.textContent=labels?'إخفاء الأسماء':'إظهار الأسماء'};
 c.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,t:tilt,w:yaw,moved:false};c.setPointerCapture(e.pointerId)});
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();const mx=e.clientX-r.left,my=e.clientY-r.top;
  if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true;yaw=drag.w+dx*.006;tilt=Math.max(.12,Math.min(1.2,drag.t+dy*.004))}
  hover=null;for(const p of pos)if(Math.hypot(p.x-mx,p.y-my)<p.r+8)hover=p;
  if(hover){tip.style.opacity=1;tip.style.left=(mx+16)+'px';tip.style.top=(my-10)+'px';tip.innerHTML=`<b>${hover.p.name}</b> · ${hover.p.stats.dist} من الشمس`;c.style.cursor='pointer'}else{tip.style.opacity=0;c.style.cursor=''}});
 c.addEventListener('pointerup',e=>{if(drag&&!drag.moved&&hover)document.getElementById('p-'+hover.p.id).scrollIntoView({behavior:'smooth'});drag=null});
 let pos=[];let last=performance.now();
 function draw(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(play)day+=dt*(+spd.value)*2;
  if(!vis){requestAnimationFrame(draw);return}
  x.clearRect(0,0,W,H);const cx=W/2,cy=H/2-20,maxR=Math.min(W*.47,H*.47/ Math.max(.35,Math.sin(tilt))*.95);
  const R=au=>maxR*Math.sqrt(au/30.1)*.96+28;
  const st=Math.sin(tilt);
  // orbits
  P.forEach(p=>{const r=R(p.au);x.strokeStyle=hover&&hover.p===p?'rgba(255,210,122,.6)':'rgba(160,180,255,.16)';x.lineWidth=hover&&hover.p===p?1.6:1;x.beginPath();x.ellipse(cx,cy,r,r*st,0,0,6.3);x.stroke()});
  // asteroid belt
  x.fillStyle='rgba(200,190,170,.35)';for(let i=0;i<220;i++){const a=i*2.399+day*.0009,rr=R(2.2+((i*37)%100)/100*1.1);x.fillRect(cx+Math.cos(a+yaw)*rr,cy+Math.sin(a+yaw)*rr*st,1.2,1.2)}
  // sun
  const sg=x.createRadialGradient(cx,cy,0,cx,cy,70);sg.addColorStop(0,'#fff6d0');sg.addColorStop(.18,'#ffc35a');sg.addColorStop(.35,'rgba(255,120,30,.55)');sg.addColorStop(1,'rgba(255,80,20,0)');x.fillStyle=sg;x.beginPath();x.arc(cx,cy,70,0,6.3);x.fill();
  pos=P.map(p=>{const [per,L0,sz]=ORB[p.id];const a=(L0+360*day/per)*Math.PI/180;const r=R(p.au);const ang=-a+yaw;return {p,x:cx+Math.cos(ang)*r,y:cy+Math.sin(ang)*r*st,r:sz,z:Math.sin(ang)}}).sort((a,b)=>a.z-b.z);
  for(const q of pos){const {p}=q;
   // trail
   const [per,L0]=ORB[p.id];x.strokeStyle=ORB[p.id][3];x.globalAlpha=.5;x.lineWidth=2;x.beginPath();for(let k=0;k<26;k++){const a=(L0+360*(day-k*per/180)/per)*Math.PI/180,ang=-a+yaw,r=R(p.au);x.globalAlpha=.5*(1-k/26);const px=cx+Math.cos(ang)*r,py=cy+Math.sin(ang)*r*st;k?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();x.globalAlpha=1;
   const rad=q.r*(hover&&hover.p===p?1.35:1);
   const glow=x.createRadialGradient(q.x,q.y,rad*.5,q.x,q.y,rad*2.6);glow.addColorStop(0,ORB[p.id][3]+'55');glow.addColorStop(1,ORB[p.id][3]+'00');x.fillStyle=glow;x.beginPath();x.arc(q.x,q.y,rad*2.6,0,6.3);x.fill();
   if(p.ring){x.strokeStyle='rgba(230,205,150,.7)';x.lineWidth=2.4;x.beginPath();x.ellipse(q.x,q.y,rad*2.1,rad*2.1*Math.max(.25,st)*.6,-.35,0,6.3);x.stroke()}
   x.save();x.beginPath();x.arc(q.x,q.y,rad,0,6.3);x.clip();const im=imgs[p.id];if(im.complete){const off=((day*2/Math.abs(p.rot||1))%1)*rad*4;x.drawImage(im,q.x-rad-off,q.y-rad,rad*4,rad*2);x.drawImage(im,q.x-rad-off+rad*4,q.y-rad,rad*4,rad*2)}
   const dx=cx-q.x,dy=cy-q.y,dl=Math.hypot(dx,dy)||1;const sh=x.createRadialGradient(q.x+dx/dl*rad*.5,q.y+dy/dl*rad*.5,rad*.2,q.x,q.y,rad*1.25);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(.6,'rgba(0,0,0,.35)');sh.addColorStop(1,'rgba(0,0,0,.92)');x.fillStyle=sh;x.fillRect(q.x-rad,q.y-rad,rad*2,rad*2);x.restore();
   if(labels){x.font='600 13px Tajawal';x.textAlign='center';x.fillStyle=hover&&hover.p===p?'#ffd27a':'rgba(230,235,255,.85)';x.fillText(p.name,q.x,q.y-rad-8)}}
  const d=new Date(J2000+day*864e5);$('#odate').textContent='التاريخ في المحاكاة: '+d.toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',{year:'numeric',month:'long',day:'numeric'});
  requestAnimationFrame(draw)}
 requestAnimationFrame(draw)})();

/* ========== الشمس ========== */
$('#suntext').textContent=S.sun.text;
$('#sungrid').innerHTML=S.sun.facts.map(f=>`<div><b>${f[0]}</b><span>${f[1]}</span>${f[2]?`<small>${f[2]}</small>`:''}</div>`).join('');

/* ========== الكواكب ========== */
const TILT={mercury:0,venus:177,earth:23.4,mars:25.2,jupiter:3.1,saturn:26.7,uranus:97.8,neptune:28.3};
const SPD={mercury:60,venus:90,earth:22,mars:24,jupiter:12,saturn:14,uranus:18,neptune:17};
const LBL={d:'القطر',dist:'البعد عن الشمس',day:'طول اليوم',year:'طول السنة',moons:'الأقمار',temp:'الحرارة',g:'الجاذبية'};
$('#plist').innerHTML=P.map((p,i)=>{const tilt=TILT[p.id];const vis=tilt>90?180-tilt:tilt;const sign=p.id==='uranus'?1:-1;
 const eR=Math.max(4,Math.round(12742/139820*60)),pR=Math.max(4,Math.round(p.size/139820*60));
 return `<section class="planet-sec" id="p-${p.id}" style="--c:${p.glow}"><div class="wrap">
 <div class="pstage"><div class="halo"></div><div class="gw">
  ${p.ring||p.ringThin?`<div class="rb back" style="--rt:${sign*vis}deg"><div class="rg${p.ringThin?' thin':''}"></div></div>`:''}
  <div class="globe"><div class="tex${p.rot<0?' rev':''}" style="background-image:url(${T(p.tex)});--spd:${SPD[p.id]}s;--tilt:${sign*vis}deg"></div>${p.id==='earth'?`<div class="clouds" style="background-image:url(${T('earthClouds')});--cspd:15s;--tilt:${-vis}deg"></div>`:''}</div>
  ${p.ring||p.ringThin?`<div class="rb front" style="--rt:${sign*vis}deg"><div class="rg${p.ringThin?' thin':''}"></div></div>`:''}
 </div></div>
 <div class="pinfo"><span class="type">${p.type} · الكوكب ${['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن'][i]}</span><h3>${p.name}<small>${p.en}</small></h3><p class="desc">${p.desc}</p>
 <div class="stats">${Object.entries(p.stats).map(([k,v])=>`<div class="st"><b>${LBL[k]}</b><span>${v}</span></div>`).join('')}<div class="st"><b>ضوء الشمس يوصله في</b><span>${p.light}</span></div><div class="st"><b>الميل المحوري</b><span>${tilt}°</span></div></div>
 <ul class="facts">${p.facts.map(f=>`<li>${f}</li>`).join('')}</ul>
 <div class="atm"><b>الغلاف الجوي:</b> ${p.atm}</div>
 <div class="vsearth"><div class="dots"><i style="width:${pR*2}px;height:${pR*2}px;background:${p.glow};box-shadow:0 0 12px ${p.glow}"></i><i style="width:${eR*2}px;height:${eR*2}px;background:#5fb8ff"></i></div><span>${p.id==='earth'?'الأرض':`${p.name} مقارنةً بالأرض (الأزرق)`}: ${p.size>12742?'أكبر بنحو '+fmt(p.size/12742,1)+' مرة في القطر':p.id==='earth'?'':'نحو '+fmt(p.size/12742*100)+'% من قطرها'}</span></div>
 </div></div></section>`}).join('');
function setTW(){$$('.gw .tex,.gw .clouds').forEach(el=>el.style.setProperty('--tw',(el.offsetHeight*2)+'px'))}
setTW();addEventListener('resize',setTW);
$('#pnav').innerHTML=P.map(p=>`<a href="#p-${p.id}" style="--c:${p.glow}"><span>${p.name}</span></a>`).join('');
const secObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');$$('#pnav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}}),{threshold:.35});
$$('.planet-sec').forEach(s=>secObs.observe(s));

/* ========== الأحجام ========== */
$('#szbox').insertAdjacentHTML('beforeend','<div class="szrow">'+P.slice().map(p=>{const px=Math.max(5,p.size/139820*200);return `<div class="szp" style="--c:${p.glow}" onclick="document.getElementById('p-${p.id}').scrollIntoView({behavior:'smooth'})"><div class="b" style="width:${px}px;height:${px}px;background-image:url(${T(p.tex)})"></div><span>${p.name}</span><small>${p.stats.d}</small></div>`}).join('')+'</div>');

/* ========== شعاع الضوء ========== */
const LT=[3.2,6.0,8.3,12.7,43.3,79.3,159.6,250.1];
const lp=au=>Math.log(1+au*3)/Math.log(1+30.1*3);
const track=$('#track');
P.forEach((p,i)=>track.insertAdjacentHTML('beforeend',`<div class="pp" style="right:${4+lp(p.au)*92}%;--c:${p.glow}"><i></i><span>${p.name}</span><em>${LT[i]<60?fmt(LT[i],1)+' د':fmt(LT[i]/60,1)+' س'}</em></div>`));
let beamRun=false;
$('#beamGo').onclick=()=>{if(beamRun)return;beamRun=true;const ph=$('#photon'),pps=$$('.track .pp');pps.forEach(e=>e.classList.remove('hit'));ph.style.opacity=1;const t0=performance.now(),ACC=600;
 (function f(){const now=performance.now();const realMin=Math.max(0,(now-t0)/1000*ACC/60);
  let k=LT.findIndex(v=>v>realMin);let frac;if(k===-1){frac=1}else{const a=k?LT[k-1]:0,b=LT[k];const pa=k?lp(P[k-1].au):0,pb=lp(P[k].au);frac=pa+(pb-pa)*(realMin-a)/(b-a)}
  ph.style.right=(4+frac*92)+'%';LT.forEach((v,i)=>{if(realMin>=v)pps[i].classList.add('hit')});
  $('#beamT').textContent=realMin<60?fmt(realMin,1)+' دقيقة':fmt(Math.floor(realMin/60))+' س '+fmt(Math.floor(realMin%60))+' د';
  if(realMin<LT[7])requestAnimationFrame(f);else{beamRun=false;$('#beamT').textContent='4 ساعات و10 دقائق، وصلنا نبتون!'}})()};

/* ========== الحاسبات ========== */
const extra=[{name:'القمر',tex:'moon',grav:.166},{name:'بلوتو',tex:'pluto',grav:.063}];
function calcW(){const w=+$('#wIn').value||0;$('#wRes').innerHTML=[...P,...extra].filter(p=>p.id!=='earth').map(p=>`<div class="cr"><i style="background-image:url(${T(p.tex)})"></i><div><b>${p.name}</b><span>${fmt(w*p.grav,1)}</span> <small style="color:var(--mut)">كجم</small></div></div>`).join('')}
function calcA(){const a=+$('#aIn').value||0;$('#aRes').innerHTML=P.filter(p=>p.id!=='earth').map(p=>{const v=a/p.period;return `<div class="cr"><i style="background-image:url(${T(p.tex)})"></i><div><b>${p.name}</b><span>${v>=10?fmt(v):fmt(v,v<1?2:1)}</span> <small style="color:var(--mut)">سنة</small></div></div>`}).join('')}
$('#wIn').oninput=calcW;$('#aIn').oninput=calcA;calcW();calcA();

/* ========== الأقمار والقزمة ========== */
$('#moonsG').innerHTML=S.moons.map(m=>`<div class="moon glass rv"><div class="b" style="background-image:url(${T(m.tex)})"></div><h4>${m.n}</h4><small>قمر ${m.p}</small><p>${m.t}</p></div>`).join('');
$('#dwG').innerHTML=S.dwarfs.map(d=>`<div class="dwc glass rv"><div class="b${d.tex==='haumea'?' egg':''}" style="background-image:url(${T(d.tex)})"></div><h4>${d.n}</h4><small>${d.d}</small><p>${d.t}</p></div>`).join('');
$('#smG').innerHTML=S.small.map(s=>`<div class="sm glass rv"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');

/* ========== التايملاين ========== */
const tl=$('#tl');
S.timeline.forEach(e=>tl.insertAdjacentHTML('beforeend',`<div class="ev${e.hl?' hl':''}"><div class="dot"></div><div class="c glass"><div class="y">${e.y}</div><h4>${e.t}</h4><p>${e.d}</p></div></div>`));
$$('.ev').forEach(e=>io.observe(e));
function tlUpd(){const r=tl.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height));$('#tlfill').style.height=p*100+'%';$('#rocket').style.top=p*100+'%'}

/* ========== النجوم العربية ========== */
$('#snames').innerHTML=S.stars.map((s,i)=>`<div class="sn" data-i="${i}"><b>${s[1]}</b><span>${s[0]}</span><p>${s[2]}</p></div>`).join('');
(function orion(){const c=$('#orion'),x=c.getContext('2d');let W;function rs(){W=c.offsetWidth;c.width=W*2;c.height=W*2;x.setTransform(2,0,0,2,0,0)}rs();addEventListener('resize',rs);
 const st=[{n:'يد الجوزاء',e:'Betelgeuse',x:.30,y:.22,r:7,c:'#ffb07a',li:1},{n:'المرزم',e:'Bellatrix',x:.68,y:.27,r:4.5,c:'#cfe0ff'},{n:'الميسان',e:'Meissa',x:.50,y:.12,r:3,c:'#dfe8ff'},{n:'النطاق',e:'Alnitak',x:.42,y:.53,r:4.5,c:'#cfe0ff',li:8},{n:'النظام',e:'Alnilam',x:.50,y:.505,r:4.8,c:'#d6e4ff',li:8},{n:'المنطقة',e:'Mintaka',x:.58,y:.48,r:4.2,c:'#d6e4ff',li:8},{n:'السيف',e:'Saiph',x:.36,y:.82,r:4.2,c:'#cfe0ff'},{n:'رِجل الجبار',e:'Rigel',x:.72,y:.79,r:7,c:'#a9c8ff',li:2}];
 const L=[[0,2],[2,1],[0,3],[1,5],[3,4],[4,5],[3,6],[5,7]];let hov=-1,mx=-1,my=-1;
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();mx=(e.clientX-r.left)/W;my=(e.clientY-r.top)/W;hov=st.findIndex(s=>Math.hypot(s.x-mx,s.y-my)<.05);
  $$('.sn').forEach(n=>n.classList.toggle('on',hov>=0&&st[hov].li!=null&&+n.dataset.i===st[hov].li))});
 c.addEventListener('pointerleave',()=>{hov=-1;$$('.sn').forEach(n=>n.classList.remove('on'))});
 const bg=[];for(let i=0;i<160;i++)bg.push([Math.random(),Math.random(),Math.random()*1.1+.2,Math.random()*6]);
 (function f(t){t=t/1000||0;x.clearRect(0,0,W,W);const g=x.createRadialGradient(W*.5,W*.6,0,W*.5,W*.6,W*.12);g.addColorStop(0,'rgba(255,120,180,.22)');g.addColorStop(1,'rgba(123,92,255,0)');x.fillStyle=g;x.fillRect(0,0,W,W);
  for(const b of bg){x.globalAlpha=.4+.4*Math.sin(t*1.3+b[3]);x.fillStyle='#fff';x.beginPath();x.arc(b[0]*W,b[1]*W,b[2],0,6.3);x.fill()}x.globalAlpha=1;
  x.strokeStyle='rgba(160,190,255,.35)';x.lineWidth=1.2;x.setLineDash([4,6]);L.forEach(([a,b])=>{x.beginPath();x.moveTo(st[a].x*W,st[a].y*W);x.lineTo(st[b].x*W,st[b].y*W);x.stroke()});x.setLineDash([]);
  st.forEach((s,i)=>{const tw=1+.12*Math.sin(t*2+i);const R=s.r*tw*(i===hov?1.5:1);const gg=x.createRadialGradient(s.x*W,s.y*W,0,s.x*W,s.y*W,R*5);gg.addColorStop(0,s.c);gg.addColorStop(.25,s.c+'88');gg.addColorStop(1,s.c+'00');x.fillStyle=gg;x.beginPath();x.arc(s.x*W,s.y*W,R*5,0,6.3);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(s.x*W,s.y*W,R*.6,0,6.3);x.fill();
   x.font=`${i===hov?800:600} ${i===hov?17:14}px Tajawal`;x.textAlign='center';x.fillStyle=i===hov?'#ffd27a':'rgba(235,240,255,.8)';x.fillText(s.n,s.x*W,s.y*W-R*3.4-4);if(i===hov){x.font='12px Tajawal';x.fillStyle='rgba(200,210,240,.8)';x.fillText(s.e,s.x*W,s.y*W+R*3.4+14)}});
  if(!RM)requestAnimationFrame(f)})(0)})();

/* ========== الكون ========== */
$('#cosmoSteps').innerHTML=S.universe.map((u,i)=>`<div class="cosmo-step${i?'':' on'}"><div class="cosmo-card"><h3>${u[0]}</h3><div class="v">${u[1]}</div><p>${u[2]}</p></div></div>`).join('');
function cosmoUpd(){const sec=$('#cosmos'),r=sec.getBoundingClientRect(),tot=sec.offsetHeight-innerHeight;const p=Math.min(1,Math.max(0,-r.top/tot));if(r.bottom<0||r.top>innerHeight)return;
 const i=Math.min(S.universe.length-1,Math.floor(p*S.universe.length));$$('.cosmo-step').forEach((s,k)=>s.classList.toggle('on',k===i));$('#galaxy').style.transform=`scale(${.4+p*1.4})`;$('#galaxy').style.opacity=.5+p*.5}

/* ========== الاختبار ========== */
(function quiz(){let i=0,sc=0;const box=$('#qbox'),Q=S.quiz;
 function r(){if(i>=Q.length){box.innerHTML=`<div class="big">${sc}/${Q.length}</div><div class="qq">${sc>=7?'رائد فضاء حقيقي! 🚀':sc>=5?'ممتاز، أنت قريب من المدار':'رحلة حلوة، جرّب مرة ثانية'}</div><button class="btn p" id="qa">أعد الاختبار ↺</button>`;$('#qa').onclick=()=>{i=0;sc=0;r()};return}
  const q=Q[i];box.innerHTML=`<div class="qbar"><i style="width:${i/Q.length*100}%"></i></div><div class="qn">QUESTION ${i+1} / ${Q.length}</div><div class="qq">${q.q}</div><div class="qo">${q.o.map((o,k)=>`<button data-k="${k}">${o}</button>`).join('')}</div><div class="qe"></div>`;
  box.querySelectorAll('.qo button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k,bs=box.querySelectorAll('.qo button');bs.forEach(z=>z.disabled=true);if(k===q.a){b.classList.add('ok');sc++}else{b.classList.add('no');bs[q.a].classList.add('ok')}box.querySelector('.qe').textContent=q.e;setTimeout(()=>{i++;r()},1900)})}
 r()})();

$('#srcs').innerHTML=S.sources.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('');

/* ========== التمرير ========== */
const links=$$('#menu a');
function onScroll(){const h=document.documentElement;$('#bar').style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';
 const pl=$('#plist').getBoundingClientRect();$('#pnav').classList.toggle('show',pl.top<innerHeight*.5&&pl.bottom>innerHeight*.5);
 let cur=null;for(const a of links){const s=document.querySelector(a.getAttribute('href'));if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=a}links.forEach(a=>a.classList.toggle('on',a===cur));
 tlUpd();cosmoUpd()}
addEventListener('scroll',onScroll,{passive:true});onScroll();
$$('.rv').forEach(e=>io.observe(e));
})();
