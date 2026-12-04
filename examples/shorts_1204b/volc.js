// ===== What would happen if every volcano on Earth erupted at once? (crazy what-if) =====
const TT=19.85;
const CU={c1:4.03,c2:7.25,c3:9.33,c4:11.33,c5:13.55,c6:18.3};
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const cam=new THREE.PerspectiveCamera(30,W/H,0.1,500);
function shot(sc,p,l,fov=30){cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);r.render(sc,cam)}
function mkScene(){const s=new THREE.Scene();lights(s);return s}
// ---------- VOLCANO ----------
const V=mkScene();V.fog=new THREE.Fog(0x7A2E2A,60,260);
const vGround=part(V,new THREE.PlaneGeometry(400,400),toon(0x4A3A34),[0,0,0],[1,1,1],[-PI/2,0,0],0);
for(let i=0;i<30;i++)part(V,SPH,toon(i%2?0x5A4A40:0x3A2E2A),[(hash(i*3)-0.5)*24,0.1,2-hash(i*7)*12],[0.4+hash(i)*0.7,0.3,0.4+hash(i*5)*0.6],[0,hash(i)*3,0],0.012);
const VZ=-75,VS=1.7;const VOL=new THREE.Group();VOL.position.set(-4,0,VZ);VOL.scale.setScalar(VS);V.add(VOL);part(VOL,new THREE.CylinderGeometry(2.4,13,11,28),toon(0x5E4A42),[0,5.5,0],[1,1,1],[0,0,0],0.03);
part(VOL,new THREE.CircleGeometry(2.3,28),basic(0xFF6A1A),[0,11.02,0],[1,1,1],[-PI/2,0,0],0);
for(let i=0;i<5;i++){const a=-0.9+i*0.45;const lg=new THREE.Group();lg.rotation.y=a;VOL.add(lg);part(lg,new THREE.BoxGeometry(0.5,0.12,8+hash(i)*3),basic(i%2?0xFF8A1A:0xFF5A1A),[0,7.3,5.5],[1,1,1],[0.86,0,0],0)}
const SMK=[];for(let i=0;i<18;i++){const m=part(V,SPH,new THREE.MeshToonMaterial({color:0x3A3238,transparent:true,opacity:0.9,gradientMap:GM}),[0,0,0],[1,1,1],[0,0,0],0);SMK.push(m)}
const BOMB=[];for(let i=0;i<10;i++){const m=part(V,SPH,basic(0xFF7A1A),[0,0,0],[0.45,0.45,0.45],[0,0,0],0);BOMB.push(m)}
function erupt(t,k=1){SMK.forEach((m,i)=>{const ph=(t*0.22*k+hash(i*3))%1;m.position.set(-4+((hash(i)-0.5)*4+ph*6*(hash(i*9)-0.3))*VS,(12+ph*26)*VS,VZ+(hash(i*5)-0.5)*4*VS);m.scale.setScalar((2+ph*6)*VS);m.material.opacity=0.92*(1-ph*0.6)});
  BOMB.forEach((m,i)=>{const ph=(t*0.5+hash(i*7))%1;const vx=(hash(i)-0.5)*16,vy=14+hash(i*3)*6;m.position.set(-4+vx*ph*VS,(11+vy*ph-14*ph*ph*1.4)*VS,VZ+(hash(i*4)-0.5)*6*ph*VS);m.scale.setScalar(VS);m.visible=m.position.y>0})}
// ---------- GLOBE stage ----------
const Gb=mkScene();
const gt=canvasTex(1024,512);{const c=gt.ctx;c.fillStyle='#2E8BD6';c.fillRect(0,0,1024,512);c.fillStyle='#5DCB72';const blobs=[[180,170,120,90],[260,330,70,110],[520,160,90,60],[560,300,80,110],[740,180,160,90],[840,360,60,40],[400,110,40,30],[700,330,40,30]];
  for(const [x,y,w,h] of blobs){c.beginPath();for(let a=0;a<6.3;a+=0.3){const rr0=1+0.25*Math.sin(a*3+x)+0.15*Math.sin(a*5+y);c.lineTo(x+Math.cos(a)*w*rr0,y+Math.sin(a)*h*rr0)}c.closePath();c.fill()}
  c.fillStyle='#F2F7FF';c.fillRect(0,0,1024,28);c.fillRect(0,484,1024,28);gt.tx.needsUpdate=true}
const GL=new THREE.Group();GL.position.set(0.6,2.6,0);Gb.add(GL);part(GL,new THREE.SphereGeometry(1.6,48,32),new THREE.MeshToonMaterial({map:gt.tx,gradientMap:GM}),[0,0,0],[1,1,1],[0,0,0],0.02);
part(Gb,new THREE.CylinderGeometry(0.12,0.12,1.0,12),toon(0x8C6A3A),[0.6,0.5,0]);part(Gb,new THREE.CylinderGeometry(0.8,0.9,0.12,24),toon(0x8C6A3A),[0.6,0.06,0],[1,1,1],[0,0,0],0.01);
part(Gb,new THREE.CircleGeometry(6,40),toon(0x3A1E2A),[0,0.005,0],[1,1,1],[-PI/2,0,0],0);
const PINS=[];{let n=0;const ring=[[0.2,0.5],[0.5,2.4],[-0.3,2.8],[0.9,0.3],[-0.6,1.2],[0.1,4.0],[-0.1,5.1],[0.6,3.6]];for(let i=0;i<80;i++){const base=ring[i%ring.length];const lat=base[0]+(hash(i*3)-0.5)*0.5,lon=base[1]+(hash(i*7)-0.5)*0.9;
  const p=new THREE.Group();p.position.set(Math.cos(lat)*Math.sin(lon)*1.6,Math.sin(lat)*1.6,Math.cos(lat)*Math.cos(lon)*1.6);p.lookAt(p.position.clone().multiplyScalar(2));GL.add(p);part(p,new THREE.ConeGeometry(0.07,0.22,8),basic(0xFF4A1A),[0,0,0.1],[1,1,1],[PI/2,0,0],0.004);part(p,SPH,basic(0xFFD23F),[0,0,0.22],[0.05,0.05,0.05],[0,0,0],0);p.userData.t=hash(i*11);PINS.push(p)}}
// ---------- TOWN ----------
const Tn=mkScene();const tGM=toon(0x5FAE4E);part(Tn,new THREE.PlaneGeometry(400,400),tGM,[0,0,0],[1,1,1],[-PI/2,0,0],0);part(Tn,new THREE.PlaneGeometry(400,6),toon(0x3C3F4E),[0,0.01,1.5],[1,1,1],[-PI/2,0,0],0);
const roofMs=[];const HCOL=[0xF6C6A8,0x9FD8CF,0xF7E29A,0xC9B8F0];for(let k=-5;k<=5;k++){const G=new THREE.Group();G.position.set(k*9,0,-6);Tn.add(G);part(G,new THREE.BoxGeometry(6.5,4,5),toon(HCOL[(k+8)%4]),[0,2,0],[1,1,1],[0,0,0],0.02);const rm=toon(0xB4553E);roofMs.push(rm);part(G,new THREE.ConeGeometry(4.8,2,4),rm,[0,5,0],[1,1,0.8],[0,PI/4,0],0.02);part(G,new THREE.BoxGeometry(1.1,2,0.1),toon(0x6B4426),[-1.4,1,2.52],[1,1,1],[0,0,0],0.01)}
const tcar=makeCar(0x3FA9F5);Tn.add(tcar.c);tcar.c.position.set(3.4,0,0.6);const ashCap=part(tcar.c,new THREE.BoxGeometry(4.0,0.12,1.7),toon(0x9A9A9E),[0,1.08,0],[1,1,1],[0,0,0],0.01);
const ashLayer=part(Tn,new THREE.PlaneGeometry(400,400),new THREE.MeshToonMaterial({color:0x9A9A9E,transparent:true,opacity:0,gradientMap:GM}),[0,0.02,0],[1,1,1],[-PI/2,0,0],0);
const gray=new THREE.Color(0x9A9A9E),grass=new THREE.Color(0x5FAE4E),roofC=new THREE.Color(0xB4553E);
function ashTown(a){ashLayer.material.opacity=a*0.92;roofMs.forEach(m=>m.color.lerpColors(roofC,gray,a));ashCap.scale.set(1,1+a*2,1);ashCap.visible=a>0.05}
// ---------- AIRPORT ----------
const Ap=mkScene();part(Ap,new THREE.PlaneGeometry(400,400),toon(0x7A8A6A),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(Ap,new THREE.PlaneGeometry(400,14),toon(0x3A3A44),[0,0.01,-6],[1,1,1],[-PI/2,0,0],0);
for(let i=-30;i<30;i++)part(Ap,new THREE.PlaneGeometry(3,0.3),basic(0xF2F2F2),[i*6,0.02,-6],[1,1,1],[-PI/2,0,0],0);
function plane(x,z,ry,col){const G=new THREE.Group();G.position.set(x,0,z);G.rotation.y=ry;Ap.add(G);const Wt=toon(0xF4F6FA),C=toon(col);
  part(G,new THREE.CylinderGeometry(0.85,0.85,10,24),Wt,[0,1.8,0],[1,1,1],[0,0,PI/2],0.02);part(G,SPH,Wt,[5,1.8,0],[1.1,0.85,0.85],[0,0,0],0.02);part(G,new THREE.ConeGeometry(0.85,2.2,24),Wt,[-6.1,2.0,0],[1,1,1],[0,0,PI/2],0.02);
  part(G,new THREE.BoxGeometry(2.4,0.18,11),Wt,[0.2,1.4,0],[1,1,1],[0,0,0],0.015);part(G,new THREE.BoxGeometry(1.6,2.4,0.16),C,[-6.2,3.3,0],[1,1,1],[0,0,-0.35],0.015);part(G,new THREE.BoxGeometry(1.2,0.12,3.6),Wt,[-6.4,2.2,0],[1,1,1],[0,0,0],0.01);
  for(const z2 of [-2.6,2.6])part(G,new THREE.CylinderGeometry(0.42,0.42,1.4,16),toon(0xBFC3CC),[0.6,1.0,z2],[1,1,1],[0,0,PI/2],0.012);
  part(G,new THREE.BoxGeometry(9,0.22,1.72),C,[-0.2,1.55,0],[1,1,1],[0,0,0],0);for(let i=0;i<14;i++)for(const s of [-1,1])part(G,SPH,basic(0x2A3A5A),[3.5-i*0.6,2.15,s*0.84],[0.12,0.14,0.04],[0,0,0],0);return G}
plane(-3,-6,0.1,0x3FA9F5);plane(9,-16,-0.2,0xFF3D7F);plane(-14,-14,0.3,0x5BE37A);
const ASHP=[];
// ---------- FARM 1816 ----------
const Fm=mkScene();part(Fm,new THREE.PlaneGeometry(400,400),toon(0xE8F0F2),[0,0,0],[1,1,1],[-PI/2,0,0],0);
for(let rI=0;rI<8;rI++)for(let i=0;i<26;i++){const x=-13+i*1.0+(rI%2)*0.5,z=-2-rI*1.6;part(Fm,cap(0.05,1.2+hash(i+rI)*0.3),toon(0x6E9A3C),[x,0.65,z],[1,1,1],[0.1*Math.sin(i),0,0.1*Math.cos(i*2)],0);part(Fm,SPH,toon(0xFFFFFF),[x,1.35,z],[0.12,0.08,0.12],[0,0,0],0)}
const BARN=new THREE.Group();BARN.position.set(6,0,-17);Fm.add(BARN);part(BARN,new THREE.BoxGeometry(6,4,5),toon(0xB8352E),[0,2,0],[1,1,1],[0,0,0],0.02);part(BARN,new THREE.ConeGeometry(4.4,2.2,4),toon(0xF4F6FA),[0,5.1,0],[1,1,0.85],[0,PI/4,0],0.02);part(BARN,new THREE.BoxGeometry(2,2.6,0.1),toon(0xF4F6FA),[0,1.3,2.52],[1,1,1],[0,0,0],0.01);
for(const [x,z] of [[-10,-20],[-4,-24],[12,-26]]){part(Fm,cap(0.2,2),toon(0x5A4632),[x,1,z]);part(Fm,new THREE.ConeGeometry(1.6,3.4,10),toon(0xF4F6FA),[x,3.4,z],[1,1,1],[0,0,0],0.015)}
// ---------- 2D ----------
function counter(x,y,v,t){g.save();g.translate(x,y);panel(0,0,620,250,'rgba(10,12,30,0.92)','#FF6A1A',40);txt(Math.round(v).toLocaleString('en-US'),0,-14,140,{fill:'#FF8A1A',sw:20});txt('ACTIVE VOLCANOES',0,90,40,{sw:10});g.restore()}
function ash2d(t,a,n=110){if(a<=0)return;g.save();for(let i=0;i<n;i++){const ph=(t*0.18*(0.7+hash(i)*0.6)+hash(i*3))%1;const x=(hash(i*7)*W+Math.sin(t*1.5+i)*40+W)%W,y=ph*H*1.1-40;g.globalAlpha=a*(0.55+0.4*hash(i*5));g.fillStyle=i%3?'#B8B8BE':'#8A8A90';g.beginPath();g.arc(x,y,4+hash(i*9)*7,0,7);g.fill()}g.restore()}
function snow2d(t,a,n=120){if(a<=0)return;g.save();for(let i=0;i<n;i++){const ph=(t*0.14*(0.7+hash(i)*0.6)+hash(i*3))%1;const x=(hash(i*7)*W+Math.sin(t*1.2+i)*50+W)%W,y=ph*H*1.1-40;g.globalAlpha=a*0.9;g.fillStyle='#fff';g.beginPath();g.arc(x,y,4+hash(i*9)*8,0,7);g.fill()}g.restore()}
function board(x,y,s,u,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,760,470,'rgba(16,18,26,0.96)','#FFD23F',26);txt('DEPARTURES',0,-180,52,{fill:'#FFD23F',sw:10});
  const rows=['NYC','LONDON','TOKYO','PARIS','DUBAI'];rows.forEach((c,i)=>{const yy=-90+i*72;txt(c,-330,yy,44,{fill:'#fff',sw:8,align:'left'});const on=u*rows.length>i;txt(on?'CANCELLED':'ON TIME',330,yy,40,{fill:on?((t*4+i)%1<0.7?'#FF4A4A':'#AA2222'):'#5BE37A',sw:8,align:'right'})});g.restore()}
function sunDiagram(x,y,s,u,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,700,560,'rgba(18,24,40,0.94)','#FFD23F',36);
  g.fillStyle='#FFD23F';g.beginPath();g.arc(-240,-190,62,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke();
  g.fillStyle=`rgba(230,210,120,${0.25+0.5*u})`;g.fillRect(-330,-40,660,70);txt('SULFUR HAZE',150,-6,38,{fill:'#FFE680',sw:8});
  g.fillStyle='#5DCB72';g.fillRect(-330,200,660,60);txt('EARTH',0,232,36,{fill:'#111',stroke:0});
  for(let i=0;i<4;i++){const x0=-200+i*70;const ph=(t*1.2+i*0.25)%1;g.strokeStyle='#FFD23F';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(x0,-130);g.lineTo(x0+40,-45);g.stroke();
    if(i<Math.round(1+u*3)){g.beginPath();g.moveTo(x0+40,-45);g.lineTo(x0+90,-130+20*Math.sin(ph*6));g.stroke()}else{g.beginPath();g.moveTo(x0+40,-45);g.lineTo(x0+110,190);g.stroke()}}
  g.restore()}
function thermo(x,y,s,u){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-30,-180,60,300,30);g.fill();g.stroke();g.beginPath();g.arc(0,150,52,0,7);g.fill();g.stroke();
  const h=lerp(240,80,u);g.fillStyle='#3FA9F5';g.fillRect(-16,120-h,32,h+10);g.beginPath();g.arc(0,150,40,0,7);g.fill();txt('COLDER',0,-230,40,{fill:'#3FF0FF',sw:9});g.restore()}
function calendar(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;rr(-170,-190,340,380,24);g.fill();g.stroke();g.fillStyle='#E23B3B';rr(-170,-190,340,110,24);g.fill();g.stroke();
  txt('JULY',0,-135,64,{fill:'#fff',sw:10});txt('1816',0,0,110,{fill:'#111',stroke:0});txt('❄ SNOW ❄',0,110,40,{fill:'#3FA9F5',stroke:0});g.restore()}
// ---------- scenes ----------
const P0=[1.8,1.6,11.0],L0=[-0.2,3.4,-20],P1=[1.5,1.5,9.8];
function openPose(tt){erupt(tt);putGuy(V,0.5,0,2.0,0.1);guy.outfit({hardhat:1});
  P(tt,{expr:'shocked',armR:[1.6,-1.0],bendR:0.3,curlR:0,armL:[0.6,0.2],bendL:1.4,curlL:0.6,headYaw:0.3,headPitch:-0.25,lookY:0.6,jump:0.015*Math.abs(Math.sin(tt*6))})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);
  if(t<CU.c1){openPose(t);setBG('linear-gradient(#2A0E1E 0%,#7A1E2A 45%,#E0552A 85%,#FF9A4A 100%)');shot(V,mix(P0,P1,ease(seg(t,0,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('EVERY',W/2,190,100,{sw:20});txt('VOLCANO',W/2,320,140,{fill:'#FF8A1A',sw:26});txt('AT ONCE?',W/2,450,110,{sw:22});g.restore();
    comic('KABOOM!',W*0.68,1160,100,t,1.2,{life:1.2,rot:0.1,fill:'#FF4A4A'})}
  else if(t<CU.c2){const u=t-CU.c1;guy.outfit({hardhat:1});setBG('radial-gradient(circle at 50% 40%,#5A1A2E,#14060E 75%)');GL.rotation.set(0.25,u*0.6,0);
    const f=seg(u,0.3,2.6);PINS.forEach(p=>{const k=clamp((f-p.userData.t*0.95)*8);p.scale.setScalar(backOut(k)*(1+0.15*Math.sin(t*9+p.userData.t*20)));p.visible=k>0});
    putGuy(Gb,-1.55,0,0.6,0.5);P(t,{expr:u<1.4?'excited':'shocked',armL:[1.3,-0.5],bendL:0.5,curlL:0,armR:[0.5,0.2],bendR:1.2,curlR:0.5,headYaw:0.5,jump:0.02*Math.abs(Math.sin(u*6))});
    shot(Gb,mix([0.2,2.6,14.5],[0.1,2.6,13.0],ease(seg(u,0,3.2))),[-0.4,2.1,0]);flash(t,CU.c1,0.15);
    const s=pop(t,CU.c1+0.25);g.save();g.translate(W/2,330);g.scale(s*0.9,s*0.9);counter(0,0,1350*easeOut(f),t);g.restore();
    comic('THAT\'S A LOT!',W*0.5,1180,76,t,CU.c1+2.5,{life:0.8,rot:-0.05,fill:'#FFD23F'})}
  else if(t<CU.c3){const u=t-CU.c2;guy.outfit({hardhat:1});const a=ease(seg(u,0,1.6));ashTown(a);setBG(`linear-gradient(${a>0.5?'#5A5A62,#8A8A90':'#6FB8E8,#BFE3F5'})`);
    putGuy(Tn,0.0,0,1.6,0.2);P(t,{expr:u<0.9?'confused':'sad',armL:[2.0,-0.6],armR:[2.0,-0.6],bendL:0.6,bendR:0.6,curlL:0,curlR:0,headPitch:-0.35,lookY:0.8,jump:0});
    shot(Tn,mix([2.2,2.8,14.5],[2.0,2.6,13.0],ease(seg(u,0,2.1))),[0.8,1.9,0]);ash2d(t,0.3+0.7*a);flash(t,CU.c2,0.15);
    pill('ASH ≠ SNOW: IT\'S TINY ROCK',W/2,300,52,'#8A8A90','#fff',t,CU.c2+0.5,CU.c3);comic('BLEH!',W*0.72,1170,96,t,CU.c2+1.1,{life:0.8,rot:0.1,fill:'#fff'})}
  else if(t<CU.c4){const u=t-CU.c3;guy.outfit({hardhat:1});setBG('linear-gradient(#5A5A62,#8A8A90)');props.cup.visible=false;
    putGuy(Ap,1.6,0,4.0,-0.3);P(t,{expr:u<0.8?'confused':'sad',armR:[0.35,0.1],bendR:0.4,curlR:1,armL:[0.4,0.2],bendL:0.7,curlL:0.6,headPitch:0.15,headYaw:-0.4,jump:0});
    shot(Ap,mix([5.0,3.0,15.5],[4.4,2.8,14.0],ease(seg(u,0,2))),[0.6,2.0,-3]);ash2d(t,0.7);flash(t,CU.c3,0.15);
    const s=pop(t,CU.c3+0.15)*0.85;g.save();g.translate(W/2,400);g.scale(s,s);board(0,0,1,seg(u,0.3,1.4),t);g.restore();
    pill('2010: ONE VOLCANO = ~100,000 FLIGHTS CANCELLED',W/2,1660,34,'#FFD23F','#111',t,CU.c3+0.6,CU.c4);comic('GROUNDED',W*0.3,1170,80,t,CU.c3+1.2,{life:0.7,rot:-0.08,fill:'#FF4A4A'})}
  else if(t<CU.c5){const u=t-CU.c4;guy.outfit({hardhat:1});ashTown(1);const d=ease(seg(u,0,1.8));setBG(`linear-gradient(${d>0.5?'#3A3528,#6A6040':'#5A5A62,#8A8A90'})`);
    putGuy(Tn,-1.2,0,1.6,0.4);const sh=0.04*Math.sin(t*40);P(t,{expr:u<0.8?'thinking':'sad',armL:[0.5,-0.9],armR:[0.5,-0.9],bendL:1.8,bendR:1.8,curlL:1,curlR:1,tilt:sh,headPitch:-0.1});
    shot(Tn,[0.4,2.0,9.6],[-0.6,1.8,0]);g.save();g.globalAlpha=0.35*d;g.fillStyle='#2A2410';g.fillRect(0,0,W,H);g.restore();flash(t,CU.c4,0.15);
    const s=pop(t,CU.c4+0.15)*0.85;g.save();g.translate(W/2,420);g.scale(s,s);sunDiagram(0,0,1,seg(u,0.3,1.8),t);g.restore();
    if(u>1.0){const s2=pop(t,CU.c4+1.0)*0.6;g.save();g.translate(W*0.82,1040);g.scale(s2,s2);thermo(0,0,1,seg(u,1.0,2.0));g.restore()}
    comic('BRRR...',W*0.28,1170,90,t,CU.c4+1.2,{life:1.0,rot:-0.08,fill:'#3FF0FF'})}
  else if(t<CU.c6){const u=t-CU.c5;guy.outfit({beanie:1});setBG('linear-gradient(#8FA4B8,#D8E2EA)');
    const walk=seg(u,0.4,3.6);putGuy(Fm,lerp(-1.3,0.7,walk),0,0.6,0.95);
    if(u<0.4||u>3.6)P(t,{expr:u<0.4?'shocked':'sad',armL:[0.5,-0.9],armR:[0.5,-0.9],bendL:1.8,bendR:1.8,curlL:1,curlR:1,tilt:0.04*Math.sin(t*40)});
    else P(t,{...walk2(t),expr:'sad'});
    shot(Fm,mix([1.6,2.7,13.5],[1.4,2.5,11.8],ease(seg(u,0,4.7))),[0,1.9,-2]);snow2d(t,0.9);flash(t,CU.c5,0.15);
    const s=pop(t,CU.c5+0.2)*0.8;g.save();g.translate(W*0.5,360);g.scale(s,s);calendar(0,0,1);g.restore();
    pill('TAMBORA ERUPTED IN 1815',W/2,640,50,'#FF8A1A','#111',t,CU.c5+1.3,CU.c6);pill('THE YEAR WITHOUT A SUMMER',W/2,1660,50,'#3FF0FF','#111',t,CU.c5+2.8,CU.c6);
    comic('SNOW IN JULY?!',W*0.5,1180,74,t,CU.c5+0.6,{life:1.1,rot:-0.06,fill:'#fff'})}
  else{const tt=t-TT;openPose(tt);setBG('linear-gradient(#2A0E1E 0%,#7A1E2A 45%,#E0552A 85%,#FF9A4A 100%)');shot(V,mix(P0,P1,ease(seg(tt,0,CU.c1))),L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
function walk2(t){const s=Math.sin(t*6);return {legL:[0.45*s,0.45*Math.max(0,-s),0],legR:[-0.45*s,0.45*Math.max(0,s),0],armL:[0.5,-0.9],armR:[0.5,-0.9],bendL:1.8,bendR:1.8,curlL:1,curlR:1,jump:0.04*Math.abs(Math.cos(t*6))}}
