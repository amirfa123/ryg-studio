// ===== Could you survive getting struck by lightning, like in GTA 6's storms? (body/useful + GTA 6) =====
const TT=20.95;
const CU={c1:4.53,c2:7.21,c3:10.08,c4:12.87,c5:16.18,c6:19.32};
guy.outfit({snapback:1,chain:1,shades:1,capColor:0x2E6FD6});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const C=scene('city');C.car.c.visible=false;
// ---------- original chunky SUV (fits him inside) ----------
function makeSUV(col){const v=new THREE.Group();const B=toon(col),K=toon(0x1d1d24),Gm=new THREE.MeshToonMaterial({color:0x9FE3FF,transparent:true,opacity:0.28,gradientMap:GM,depthWrite:false});
  const shell=[];shell.push(part(v,new THREE.BoxGeometry(5.0,0.9,2.3),B,[0,0.95,0],[1,1,1],[0,0,0],0.04));
  shell.push(part(v,new THREE.BoxGeometry(3.2,0.14,2.3),B,[-0.3,2.95,0],[1,1,1],[0,0,0],0.03));
  for(const [x,z] of [[1.25,1.1],[1.25,-1.1],[-1.85,1.1],[-1.85,-1.1],[-0.3,1.1],[-0.3,-1.1]])shell.push(part(v,new THREE.BoxGeometry(0.14,1.6,0.12),B,[x,2.15,z],[1,1,1],[0,0,x>1?0.28:0],0.01));
  part(v,new THREE.BoxGeometry(3.1,1.55,0.04),Gm,[-0.3,2.15,1.12],[1,1,1],[0,0,0],0);part(v,new THREE.BoxGeometry(3.1,1.55,0.04),Gm,[-0.3,2.15,-1.12],[1,1,1],[0,0,0],0);part(v,new THREE.BoxGeometry(0.04,1.5,2.2),Gm,[1.45,2.12,0],[1,1,1],[0,0,0.28],0);
  part(v,new THREE.BoxGeometry(5.02,0.1,2.32),toon(0xffffff),[0,1.05,0],[1,1,1],[0,0,0],0);
  for(const z of [-0.75,0.75]){part(v,new THREE.BoxGeometry(0.1,0.22,0.4),basic(0xFFF6B0),[2.5,1.05,z],[1,1,1],[0,0,0],0);part(v,new THREE.BoxGeometry(0.08,0.2,0.4),basic(0xFF3030),[-2.5,1.1,z],[1,1,1],[0,0,0],0)}
  const tires=[];for(const [x,z] of [[1.6,1.15],[-1.6,1.15],[1.6,-1.15],[-1.6,-1.15]]){const w=new THREE.Group();w.position.set(x,0.55,z);v.add(w);part(w,new THREE.CylinderGeometry(0.55,0.55,0.4,24),K,[0,0,0],[1,1,1],[PI/2,0,0],0.02);part(w,new THREE.CylinderGeometry(0.25,0.25,0.42,16),toon(0xCFCFD8),[0,0,0],[1,1,1],[PI/2,0,0],0);tires.push(w)}
  const seat=new THREE.Group();seat.position.set(-0.55,1.0,0);v.add(seat);part(v,new THREE.BoxGeometry(0.4,1.3,1.4),toon(0x3A3550),[-1.3,1.9,0],[1,1,1],[0,0,0],0.02);
  return {v,B,shell,tires,seat}}
const SUV1=makeSUV(0xFF8A1A);C.S.add(SUV1.v);SUV1.v.position.set(2.2,0,-1.3);
// ---------- lightning bolt mesh ----------
function makeBolt(h){const G=new THREE.Group();const pts=[[0,h]];let x=0;for(let i=1;i<=7;i++){x+=(i%2?1:-1)*(0.6+0.5*hash(i*3.3));pts.push([x,h-h*i/7])}pts[pts.length-1][0]=0;
  for(const [w,c,o] of [[0.55,0xFFFFFF,1],[1.4,0xFFF27A,0.45],[2.6,0x9FD8FF,0.18]]){const m=new THREE.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:false});for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1];const L=Math.hypot(x1-x0,y1-y0);const b=part(G,new THREE.BoxGeometry(w*0.18,L+w*0.1,w*0.18),m,[(x0+x1)/2,(y0+y1)/2,0],[1,1,1],[0,0,Math.atan2(x0-x1,y1-y0)],0)}}
  G.visible=false;return G}
// ---------- studio scene T ----------
const T=new THREE.Scene();lights(T);part(T,new THREE.CircleGeometry(9,48),toon(0x2B2540),[0,0,0],[1,1,1],[-PI/2,0,0],0);
const ring=part(T,new THREE.TorusGeometry(9,0.12,8,64),basic(0x3FF0FF),[0,0.02,0],[1,1,1],[PI/2,0,0],0);
const BT=makeBolt(16);T.add(BT);BT.position.set(1.8,0,-1.6);
const scorch=part(T,new THREE.CircleGeometry(1.0,24),basic(0x111111),[1.8,0.02,-1.6],[1,1,1],[-PI/2,0,0],0);
const SUV2=makeSUV(0xFF8A1A);T.add(SUV2.v);const BT2=makeBolt(14);SUV2.v.add(BT2);BT2.position.set(-0.3,3.0,0);
const camT=new THREE.PerspectiveCamera(30,W/H,0.1,200);
function shotT(p,l,bgc){camT.position.set(...p);camT.lookAt(...l);setBG(bgc);r.render(T,camT)}
const STORM='linear-gradient(#05060F 0%,#141833 45%,#2A2550 80%,#3A2A5A 100%)';
// ---------- 2D ----------
function rain(t,a=1,ang=0.25){g.save();g.globalAlpha=0.55*a;g.strokeStyle='#BFE3FF';g.lineWidth=4;for(let i=0;i<90;i++){const x=(hash(i*3.7)*W*1.3+t*700*ang*0+((t*1800+hash(i)*H)%(H+200))*ang)%(W*1.3)-100,y=((t*1800+hash(i*9.1)*H*2)%(H+200))-100;g.beginPath();g.moveTo(x,y);g.lineTo(x-34*ang*2,y-60);g.stroke()}g.restore()}
function bolt2D(x0,y0,x1,y1,seed,wd=1){const n=9;const pts=[[x0,y0]];for(let i=1;i<n;i++){const f=i/n;pts.push([lerp(x0,x1,f)+(hash(seed+i*7.7)-0.5)*160,lerp(y0,y1,f)])}pts.push([x1,y1]);
  for(const [w,c] of [[40*wd,'rgba(140,200,255,0.35)'],[18*wd,'#FFF27A'],[7*wd,'#ffffff']]){g.save();g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.restore()}}
function thermo(x,y,s,f,label){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#F4F4F8';g.strokeStyle='#111';g.lineWidth=10;rr(-45,-330,90,600,45);g.fill();g.stroke();g.beginPath();g.arc(0,300,80,0,7);g.fill();g.stroke();
  g.fillStyle='#FF3A1A';g.beginPath();g.arc(0,300,58,0,7);g.fill();const hh=560*clamp(f);rr(-25,270-hh,50,hh+30,25);g.fill();for(let i=0;i<8;i++){g.fillStyle='#111';g.fillRect(48,250-i*70,30,8)}g.restore();if(label)txt(label,x,y-340*s-70,86,{fill:'#FFD23F',sw:18})}
function sunVsBolt(x,y,s,t,u){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,900,560,'rgba(10,12,30,0.92)','#FFD23F',40);
  const sp=pop(t,CU.c2+0.15);g.save();g.translate(-220,-40);g.scale(sp,sp);const gr=g.createRadialGradient(0,0,20,0,0,150);gr.addColorStop(0,'#FFF6B0');gr.addColorStop(1,'#FF8A1A');g.fillStyle=gr;g.beginPath();g.arc(0,0,140,0,7);g.fill();g.restore();
  txt('SUN SURFACE',-220,170,40,{fill:'#fff',sw:8});txt('~10,000°F',-220,225,50,{fill:'#FF8A1A',sw:10});
  if(u>0.5){bolt2D(220,-200,220,100,77,0.9);txt('BOLT',220,170,40,{fill:'#fff',sw:8});txt('~50,000°F',220,225,50,{fill:'#FFF27A',sw:10})}
  if(u>1.3){const k=pop(t,CU.c2+1.3);g.save();g.translate(0,-60);g.scale(k,k);txt('×5',0,0,150,{fill:'#FF3DA6',sw:24});g.restore()}g.restore()}
function people(x,y,s,f,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,900,330,'rgba(10,12,30,0.9)','#5BE37A',40);for(let i=0;i<10;i++){const xx=-380+i*84;const on=i/10<f;const col=i===9?'#FF4A4A':(on?'#5BE37A':'#555');const j=on&&i<9?Math.abs(Math.sin(t*6+i))*12:0;
  silhouette(xx,-10-j,0.38,col)}txt(Math.round(90*clamp(f*1.1))+'% SURVIVE',0,110,64,{fill:'#5BE37A',sw:12});g.restore()}
function treeNo(x,y,s){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,330,330,'rgba(10,12,30,0.9)','#FF4A4A',36);g.fillStyle='#6B4426';g.fillRect(-18,0,36,110);g.fillStyle='#2E9E5B';g.beginPath();g.arc(0,-30,90,0,7);g.fill();g.restore();cross(x+90*s,y-90*s,1.4*s)}
function okCard(x,y,s,label,draw){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,330,330,'rgba(10,12,30,0.9)','#5BE37A',36);draw();txt(label,0,120,40,{fill:'#fff',sw:8});g.restore();check(x+110*s,y-110*s,1.2*s)}
function bldIcon(){g.fillStyle='#C9B8F0';g.strokeStyle='#111';g.lineWidth=7;g.fillRect(-90,-110,180,190);g.strokeRect(-90,-110,180,190);g.fillStyle='#FFE680';for(let i=0;i<3;i++)for(let j=0;j<2;j++)g.fillRect(-65+i*50,-90+j*60,30,35)}
function carIcon(){g.fillStyle='#FF8A1A';g.strokeStyle='#111';g.lineWidth=7;rr(-120,-20,240,70,18);g.fill();g.stroke();rr(-70,-90,140,75,16);g.fill();g.stroke();g.fillStyle='#9FE3FF';g.fillRect(-55,-78,110,50);g.fillStyle='#1d1d24';for(const x of [-70,70]){g.beginPath();g.arc(x,55,28,0,7);g.fill()}}
function shellArrows(t,pts,a=1){g.save();g.globalAlpha=a;g.strokeStyle='#FFF27A';g.lineWidth=14;g.lineCap='round';g.setLineDash([40,30]);g.lineDashOffset=-t*300;g.shadowColor='#FFF27A';g.shadowBlur=20;
  for(const side of pts){g.beginPath();side.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}g.restore()}
// ---------- shots ----------
function cityStorm(){C.mood('night');setBG(STORM)}
const O0=[0.8,2.5,12.8],OL=[0,2.25,0];
function openShot(tt){hideProps();cityStorm();putGuy(C.S,0,0,2.4,0.1);const look=Math.sin(tt*1.3)*0.15;
  P(tt,{expr:'scared',headPitch:-0.35,headYaw:look,armL:[2.2,0.5],armR:[2.2,-0.5],bendL:1.5,bendR:1.5,curlL:0.6,curlR:0.6,jump:0.01*Math.abs(Math.sin(tt*14))});
  C.shot(mix(O0,[0.7,2.4,11.8],ease(seg(tt,0,CU.c1))),OL);rain(tt,1);
  const fl=((tt+1.2)%2.4);if(fl<0.12){bolt2D(W*0.78,-20,W*0.86,800,Math.floor((tt+1.2)/2.4)*13+5);g.fillStyle=`rgba(220,235,255,${0.35*(1-fl/0.12)})`;g.fillRect(0,0,W,H)}}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);BT.visible=false;BT2.visible=false;scorch.visible=false;SUV2.v.visible=false;
  T.add(holder);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.2,CU.c1));g.save();g.globalAlpha=a;txt('STRUCK BY',W/2,230,110,{sw:22});txt('LIGHTNING?',W/2,360,130,{fill:'#FFF27A',sw:26});txt('COULD YOU SURVIVE',W/2,470,56,{fill:'#3FF0FF',sw:12});g.restore();
    comic('KRAKOOM!',W*0.3,1150,90,t,1.25,{life:0.9,rot:-0.08,fill:'#FFF27A'})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(T,-0.2,0,0.6,0.35);const hit=u>0.25&&u<0.6;BT.visible=hit||(u>0.75&&u<0.85);scorch.visible=u>0.3;
    const rec=ease(seg(u,0.25,0.6));P(t,{expr:u<0.25?'neutral':'shocked',jump:0.35*Math.sin(PI*seg(u,0.25,0.75)),armL:[2.6,0.4],armR:[2.6,-0.4],bendL:0.4,bendR:0.4,curlL:0,curlR:0,headYaw:0.5*rec});
    shotT([-0.4,2.6,12.5],[0.5,2.7,0],'radial-gradient(circle at 50% 40%,#2A2A6A,#07081A 75%)');if(hit){g.fillStyle='rgba(230,240,255,0.12)';g.fillRect(0,0,W,H)}flash(t,CU.c1+0.25,0.12);
    const th=ease(seg(u,0.6,2.4));thermo(W*0.2,680,0.75,th,'');txt(Math.round(50000*th).toLocaleString('en-US')+'°F',W*0.58,330,110,{fill:'#FFF27A',sw:22});
    pill('ONE LIGHTNING BOLT',W*0.58,470,46,'#3FF0FF','#111',t,CU.c1+0.5,CU.c2);comic('ZAP!',W*0.72,1130,120,t,CU.c1+0.3,{life:0.8,rot:0.1,fill:'#FFF27A'})}
  else if(t<CU.c3){const u=t-CU.c2;putGuy(T,0,0,0.6,-0.1);const k=Math.sin(u*10);
    P(t,{expr:u<1.4?'shocked':'panic',armR:[1.4+0.4*k,-0.3],bendR:1.5,curlR:0,twistR:0.4,armL:[0.4,0.2],bendL:0.8,jump:0.02*Math.abs(k)});
    shotT([0,2.6,10.5],[0,2.8,0.6],'radial-gradient(circle at 50% 40%,#C2337A,#3A0B2E 75%)');flash(t,CU.c2,0.15);
    sunVsBolt(W/2,440,0.95,t,u);comic('HOT HOT HOT',W*0.5,1170,80,t,CU.c2+1.8,{life:0.9,rot:-0.06,fill:'#FF8A1A'})}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(T,0,0,0.6,0);const k=Math.abs(Math.sin(u*5));
    P(t,{expr:u<0.8?'relieved':'happy',armL:[2.4,0.3],bendL:0.9,curlL:1,armR:[0.4,-0.2],bendR:0.6,jump:0.05*k});
    shotT(mix([2.2,2.4,9.6],[1.4,2.2,8.6],ease(seg(u,0,2.8))),[0,2.4,0.6],'radial-gradient(circle at 50% 40%,#1F7A55,#062A1A 75%)');flash(t,CU.c3,0.15);
    const s=pop(t,CU.c3+0.1);g.save();g.translate(W/2,380);g.scale(s,s);people(0,0,1,seg(u,0.3,1.6),t);g.restore();
    pill('IT CAN STILL CAUSE SERIOUS INJURY',W/2,620,40,'#FF4A4A','#fff',t,CU.c3+1.5,CU.c4);comic('PHEW!',W*0.3,1160,100,t,CU.c3+1.2,{life:0.9,rot:-0.08,fill:'#5BE37A'})}
  else if(t<CU.c5){const u=t-CU.c4;cityStorm();const k=ease(seg(u,0.6,2.5));putGuy(C.S,lerp(-4.5,-0.4,k),0,0.9,PI/2);
    P(t,u<0.6?{expr:'thinking',headYaw:-0.8}:{...run(t),expr:'determined'});
    C.shot([lerp(-4.0,-0.9,k),2.4,9.8],[lerp(-3.8,-0.5,k),1.75,0]);rain(t,1);flash(t,CU.c4,0.15);
    if(u<2.07){treeNo(W*0.25,420,0.85*pop(t,CU.c4+0.1));okCard(W*0.75,420,0.85*pop(t,CU.c4+0.4),'BUILDING',bldIcon)}
    else{okCard(W*0.5,420,1.0*pop(t,CU.c4+2.07),'HARD-TOP CAR',carIcon)}
    txt('BEST MOVE:',W/2,170,80,{fill:'#5BE37A',sw:16});comic('NOT UNDER A TREE!',W*0.5,1170,66,t,CU.c4+0.6,{life:1.1,rot:-0.04,fill:'#FF4A4A'});comic('GO GO GO',W*0.5,1170,84,t,CU.c4+2.2,{life:0.9,rot:0.05,fill:'#FFD23F'})}
  else if(t<CU.c6){const u=t-CU.c5;SUV2.v.visible=true;SUV2.v.position.set(0,0,0);SUV2.v.rotation.y=0.15;SUV2.seat.add(holder);holder.position.set(0,0,0);holder.rotation.set(0,PI/2,0);holder.scale.setScalar(1);
    const hit=(u>0.2&&u<0.55)||(u>1.6&&u<1.8);BT2.visible=hit;const glow=hit?1:0.25*clamp(1-(u-0.55));SUV2.B.emissive=SUV2.B.emissive||new THREE.Color();SUV2.B.emissive.setRGB(0.6*glow,0.5*glow,0.1*glow);
    P(t,{...SIT,expr:u<0.6?'scared':u<1.6?'relieved':'smug',armL:[0.9,0.1],armR:[0.9,-0.1],bendL:1.2,bendR:1.2,curlL:1,curlR:1,headYaw:-0.6});
    shotT(mix([-2.0,3.6,13.0],[-1.0,3.2,11.5],ease(seg(u,0,3.1))),[0,2.2,0],STORM);rain(t,0.7);if(hit){g.fillStyle='rgba(230,240,255,0.3)';g.fillRect(0,0,W,H)}flash(t,CU.c5+0.2,0.2);
    const pr=(x,y,z)=>{const v=new THREE.Vector3(x,y,z).applyMatrix4(SUV2.v.matrixWorld);return proj(v,camT)};
    if(u>0.35){const a=clamp((u-0.35)*3);shellArrows(t,[[pr(-0.3,3.05,1.1),pr(-1.7,3.0,1.15),pr(-1.85,2.0,1.2),pr(-2.45,1.3,1.2),pr(-2.45,0.5,1.2),pr(-2.5,0.0,1.5)],[pr(-0.3,3.05,1.1),pr(1.2,3.0,1.15),pr(1.45,1.5,1.2),pr(2.45,1.3,1.2),pr(2.45,0.5,1.2),pr(2.6,0.0,1.5)]],a)}
    txt('THE METAL SHELL',W/2,200,86,{fill:'#FFF27A',sw:18});txt('CARRIES IT AROUND YOU',W/2,300,56,{sw:12});
    if(u>1.2){for(const [x,z] of [[1.6,1.4],[-1.6,1.4]]){const q=pr(x,0.55,z);const s=pop(t,CU.c5+1.2)*1.1;g.save();g.translate(q[0],q[1]);g.scale(s,s);cross(0,0,1);g.restore()}pill('NOT THE TIRES!',W/2,450,56,'#FF4A4A','#fff',t,CU.c5+1.25,CU.c6)}
    comic('SAFE!',W*0.75,1160,100,t,CU.c5+2.0,{life:1.0,rot:0.08,fill:'#5BE37A'})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
