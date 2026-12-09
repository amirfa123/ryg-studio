// ===== What would happen if everyone on Earth pointed a flashlight at the Moon? (crazy what-if, everyone family) =====
const TT=17.4;
const CU={c1:4.15,c2:5.5,c3:9.4,c4:11.3,c5:15.7};
guy.outfit({hardhat:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF',BLU='#3FA8FF',LGRN='#7CFF6B';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- night hill set ----------
const NH=(()=>{const S=new THREE.Scene();lights(S);const o={S};S.children.forEach(l=>{if(l.isLight)l.intensity*=0.75});
  part(S,new THREE.SphereGeometry(40,48,16,0,PI*2,0,0.5),toon(0x2E4A3A),[0,-36.3,-2],[1,1,1],[0,0,0],0);
  for(let i=0;i<40;i++){const a=hash(i*3.7)*PI*2,R=6+hash(i*1.3)*14;const x=Math.cos(a)*R,z=-6-Math.abs(Math.sin(a))*R;const h=0.8+hash(i)*1.6;
    part(S,new THREE.BoxGeometry(1.0,h,1.0),toon(0x1E2240),[x,h/2-0.6,z],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.22,0.22,0.02),basic(hash(i*5)<0.5?0xFFE680:0x7FF6FF),[x,h*0.6-0.6,z+0.51],[1,1,1],[0,0,0],0)}
  for(let i=0;i<10;i++){const tr=new THREE.Group();tr.position.set((hash(i*7.1)-0.5)*14,0,-2.5-hash(i*2.2)*4);S.add(tr);part(tr,cap(0.08,0.5),toon(0x3A2A20),[0,0.3,0]);part(tr,new THREE.ConeGeometry(0.5,1.4,8),toon(0x1F5A3A),[0,1.2,0],[1,1,1],[0,0,0],0.01)}
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,120);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#050A24 0%,#141E52 55%,#2A2E6E 100%)');r.render(o.S,o.cam)};return o})();
// observatory dome
const OB=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(80,80),toon(0x4A5A6A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  const d=new THREE.Group();d.position.set(1.6,0,-2.4);S.add(d);o.d=d;part(d,new THREE.CylinderGeometry(1.7,1.7,1.8,40),toon(0xEDEDF2),[0,0.9,0],[1,1,1],[0,0,0],0.02);
  part(d,new THREE.SphereGeometry(1.75,40,16,0,PI*2,0,PI/2),toon(0xD9DDE6),[0,1.8,0],[1,1,1],[0,0,0],0.02);part(d,new THREE.BoxGeometry(0.5,1.9,0.2),toon(0x14142A),[0,2.6,1.15],[1,1,1],[-0.6,0,0],0);
  part(d,new THREE.BoxGeometry(0.8,1.3,0.1),toon(0x3B4A66),[-0.6,0.65,1.68],[1,1,1],[0,-0.35,0],0.01);
  for(let i=0;i<5;i++)part(S,SPH,toon(0x3A4A3A),[-3+i*1.8,0.2,-5-hash(i)*2],[0.8,0.45,0.6],[0,0,0],0.01);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,120);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#060B22 0%,#18205A 70%,#2D2F6A 100%)');r.render(o.S,o.cam)};return o})();
// flashlight in the LEFT hand (screen-right when facing camera)
const FL=new THREE.Group();guy.arms.L.userData.hd.add(FL);FL.position.set(0,-0.14,0.03);
part(FL,new THREE.CylinderGeometry(0.06,0.05,0.34,16),toon(0xFF3D3D),[0,-0.08,0],[1,1,1],[0,0,0],0.006);part(FL,new THREE.CylinderGeometry(0.085,0.065,0.1,16),toon(0x2A2A35),[0,-0.28,0],[1,1,1],[0,0,0],0.006);
part(FL,new THREE.CircleGeometry(0.075,16),basic(0xFFF6B0),[0,-0.335,0],[1,1,1],[PI/2,0,0],0);
// ---------- 2D helpers ----------
function stars(t){for(let i=0;i<70;i++){const x=hash(i*3.1)*W,y=hash(i*7.3)*H*0.6,a=0.4+0.6*Math.abs(Math.sin(t*1.5+i));g.fillStyle=`rgba(255,255,255,${a})`;g.fillRect(x,y,3+hash(i)*3,3+hash(i)*3)}}
function moon(x,y,R,glow=0.25){g.save();const gr=g.createRadialGradient(x,y,R*0.8,x,y,R*1.8);gr.addColorStop(0,`rgba(255,250,220,${glow})`);gr.addColorStop(1,'rgba(255,250,220,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,R*1.8,0,7);g.fill();
  g.fillStyle='#F2EDDA';g.strokeStyle='#111';g.lineWidth=Math.max(4,R*0.05);g.beginPath();g.arc(x,y,R,0,7);g.fill();g.stroke();
  g.fillStyle='#D2CCB4';for(const [cx,cy,cr] of [[-0.35,-0.25,0.22],[0.3,0.1,0.28],[-0.1,0.45,0.15],[0.4,-0.45,0.12],[-0.5,0.25,0.1]]){g.beginPath();g.arc(x+cx*R,y+cy*R,cr*R,0,7);g.fill()}g.restore()}
function earth(x,y,R){g.save();g.fillStyle='#2F7BD8';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(x,y,R,0,7);g.fill();g.save();g.clip();g.fillStyle='#4CC26A';
  for(const [cx,cy,rx,ry] of [[-0.4,-0.2,0.35,0.25],[0.3,0.3,0.4,0.22],[0.2,-0.55,0.25,0.15]]){g.beginPath();g.ellipse(x+cx*R,y+cy*R,rx*R,ry*R,0.4,0,7);g.fill()}g.restore();g.beginPath();g.arc(x,y,R,0,7);g.stroke();g.restore()}
function beam2D(x0,y0,x1,y1,w0,w1,a,col='255,246,176'){const ang=Math.atan2(y1-y0,x1-x0)+PI/2,cx=Math.cos(ang),cy=Math.sin(ang);g.save();const gr=g.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,`rgba(${col},${0.6*a})`);gr.addColorStop(1,`rgba(${col},${0.08*a})`);g.fillStyle=gr;g.beginPath();g.moveTo(x0+cx*w0,y0+cy*w0);g.lineTo(x1+cx*w1,y1+cy*w1);g.lineTo(x1-cx*w1,y1-cy*w1);g.lineTo(x0-cx*w0,y0-cy*w0);g.closePath();g.fill();g.restore()}
function crowdBeams(t,mx,my,a){for(let i=0;i<14;i++){const x=W*(0.82+0.17*hash(i*2.7)),y=880+hash(i*4.1)*160;beam2D(x,y,mx+(hash(i)-0.5)*60,my,4,30,a*(0.5+0.5*hash(i*9)));g.fillStyle='#FFD23F';g.beginPath();g.arc(x,y+14,9,0,7);g.fill()}}
function tipScreen(cam){FL.updateWorldMatrix(true,true);const v=FL.localToWorld(new THREE.Vector3(0,-0.34,0));return proj(v,cam)}
// ---------- staging ----------
const MOON0=[W*0.78,640,105];
function openShot(tt){putGuy(NH.S,0,0,0,-0.35);const k=ease(seg(tt,0.25,1.0));
  P(tt,{expr:tt<1.0?'happy':'excited',mouth:'grin',armL:[lerp(0.35,2.35,k),lerp(0,0.35,k)],bendL:lerp(0.4,0.15,k),curlL:0.9,twistL:-1.2,armR:[0.45,0.2],bendR:1.4,curlR:0.9,headPitch:-0.25*k,headYaw:-0.25*k,jump:0.01*Math.sin(tt*2.4)});
  stars(tt);moon(...MOON0);NH.shot(mix([1.0,1.6,7.4],[0.8,1.5,6.6],ease(seg(tt,0,CU.c1))),[0.2,1.6,0]);
  const [sx,sy]=tipScreen(NH.cam);if(k>0.6)beam2D(sx,sy,MOON0[0],MOON0[1],10,90,seg(k,0.6,1));
  crowdBeams(tt,MOON0[0],MOON0[1],seg(tt,1.2,2.2))}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);FL.visible=true;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('8 BILLION',W/2,190,100,{fill:YEL,sw:20});txt('FLASHLIGHTS',W/2,310,110,{sw:20});txt('AT THE MOON?!',W/2,430,90,{fill:'#fff',sw:18});g.restore();
    comic('CLICK!',W*0.6,980,80,t,1.0,{life:0.8,rot:-0.1,fill:YEL});comic('x8,000,000,000',W/2,1190,70,t,1.9,{life:1.8,rot:0.04,fill:CYAN})}
  else if(t<CU.c2){const v=t-CU.c1;const S=scene('stage');setBG('linear-gradient(#050A24,#141E52)');putGuy(S.S,0,0,0,0);
    P(t,{expr:'confused',armL:[1.0,0.9],armR:[1.0,0.9],bendL:1.2,bendR:1.2,curlL:0,curlR:0,twistL:-0.2,twistR:0.2,headRoll:0.15*Math.sin(v*3),headPitch:-0.15});
    stars(t);moon(W/2,520,250+20*easeOut(seg(v,0,0.6)),0.2);S.shot([0,1.6,9.0],[0,2.2,0]);flash(t,CU.c1,0.15);
    panel(W/2,880,800,130,'rgba(10,12,25,0.9)',CYAN,30);txt('MOON BRIGHTNESS: +0%',W/2,884,56,{fill:'#fff',stroke:0});comic('NOTHING?!',W/2,240,110,t,CU.c1+0.35,{life:1.0,rot:-0.06,fill:RED})}
  else if(t<CU.c3){const v=t-CU.c2;const S=scene('stage');setBG('linear-gradient(#081030,#1E2A6E)');putGuy(S.S,0,0,0,0.5);FL.visible=true;
    P(t,{expr:v<2.6?'thinking':'shocked',mouth:v<2.6?'smile':'o',wide:v>2.6,armL:[2.3,0.3],bendL:0.2,curlL:0.9,armR:[0.5,0.3],bendR:1.4,curlR:0.9,headPitch:-0.3});
    S.shot([-1.2,2.6,12],[-1.2,2.8,0]);flash(t,CU.c2,0.15);stars(t);
    const ex=W*0.22,ey=1200;earth(ex,ey,70);const f=easeOut(seg(v,0.1,2.2));const ty=lerp(ey-70,260,f);
    beam2D(ex,ey-70,W*0.6,ty,8,lerp(8,560,f),1);moon(W*0.6,260,28,0.3);
    g.save();g.setLineDash([16,14]);g.strokeStyle='rgba(255,255,255,0.7)';g.lineWidth=5;g.beginPath();g.moveTo(W*0.1,ey-70);g.lineTo(W*0.1,270);g.stroke();g.setLineDash([]);g.restore();
    txtA('384,400 km',W*0.1+10,720,44,seg(v,0.4,0.6),{align:'left',fill:'#fff',sw:10});
    if(v>2.4){const k=pop(t,CU.c2+2.4);g.save();g.translate(W*0.6,260);g.scale(k,k);g.strokeStyle=YEL;g.lineWidth=8;g.setLineDash([20,12]);g.beginPath();g.arc(0,0,330,0,7);g.stroke();g.setLineDash([]);g.restore();
      txtA('BEAM: ~67,000 km WIDE',W/2,640,58,seg(v,2.5,2.7),{fill:YEL,sw:12});txtA('EARTH: 12,742 km',W*0.42,1100,46,seg(v,2.9,3.1),{fill:'#9FE3FF',sw:10})}
    comic('WHOA',W*0.78,1000,90,t,CU.c2+2.95,{life:0.9,rot:0.1,fill:PINK})}
  else if(t<CU.c4){const v=t-CU.c3;putGuy(NH.S,0.2,0,0,0.4);
    P(t,{expr:'sad',armL:[lerp(1.6,0.55,ease(seg(v,0,0.8))),0.3],bendL:0.6,curlL:0.9,armR:[0.3,0.1],bendR:0.5,headPitch:0.25,headYaw:0.3});
    NH.shot([-4.4,1.6,9.8],[0.2,2.1,0]);flash(t,CU.c3,0.15);
    const k=pop(t,CU.c3);g.save();g.translate(W/2,430);g.scale(k*0.85,k*0.85);g.fillStyle='rgba(8,12,40,0.92)';g.strokeStyle=YEL;g.lineWidth=8;g.beginPath();g.arc(0,0,300,0,7);g.fill();g.stroke();g.save();g.clip();
      const gr=g.createRadialGradient(0,0,10,0,0,300);gr.addColorStop(0,'rgba(255,246,176,0.35)');gr.addColorStop(1,'rgba(255,246,176,0.12)');g.fillStyle=gr;g.fillRect(-300,-300,600,600);
      for(let i=0;i<40;i++){const a=hash(i*3)*PI*2,R=60+hash(i*5)*240,p=((v*1.6+hash(i*7))%1);g.fillStyle='#FFF6B0';g.beginPath();g.arc(Math.cos(a)*R,Math.sin(a)*R+lerp(-40,40,p),5,0,7);g.fill()}
      moon(0,0,16,0.2);g.restore();g.restore();
    txtA('99.7% MISSES!',W/2,740,96,seg(v,0.3,0.5),{fill:RED,sw:18});comic('WOMP WOMP',W*0.75,880,64,t,CU.c3+0.9,{life:1.0,rot:0.08,fill:'#fff'})}
  else if(t<CU.c5){const v=t-CU.c4;putGuy(OB.S,-0.55,0,0.4,0.35);FL.visible=false;
    const sh=v>2.0;P(t,{expr:sh?(v>3.2?'excited':'shocked'):'happy',mouth:sh?'o':'grin',wide:sh,armR:[sh?1.3:0.9,0.6],bendR:sh?1.5:0.3,curlR:sh?0.5:0,twistR:0.4,armL:[sh?1.3:0.4,0.6],bendL:sh?1.5:1.0,curlL:0.6,headPitch:-0.2,headYaw:0.3,jump:v>3.2?0.05*Math.abs(Math.sin(v*7)):0});
    OB.shot(mix([-1.4,1.8,8.6],[-1.1,2.0,7.6],ease(seg(v,0,4.4))),[0.0,2.6,-1]);flash(t,CU.c4,0.15);stars(t);moon(W*0.7,150,60,0.3);
    const lx=W*0.69,ly=840;g.save();g.strokeStyle='rgba(124,255,107,0.9)';g.lineWidth=10;g.shadowColor='#7CFF6B';g.shadowBlur=30;g.beginPath();g.moveTo(lx,ly);g.lineTo(W*0.7,190);g.stroke();g.restore();
    pill('LASER @ MOON: ~4 MILES WIDE',W/2,330,52,LGRN,'#111',t,CU.c4+0.2,CU.c4+2.0);
    if(v>1.9){const p=((v-1.9)/1.4)%1;const py=lerp(190,ly,p);g.save();g.fillStyle='#fff';g.shadowColor='#fff';g.shadowBlur=30;g.beginPath();g.arc(lerp(W*0.7,lx,p),py,16,0,7);g.fill();g.restore();
      const k=pop(t,CU.c4+2.0);g.save();g.translate(W/2,400);g.scale(k,k);panel(0,0,860,220,'rgba(10,12,25,0.92)',LGRN,40);txt('1 PHOTON BACK',0,-36,72,{fill:'#fff',stroke:0});txt('EVERY FEW SECONDS',0,48,54,{fill:LGRN,stroke:0});g.restore()}
    comic('PEW!',W*0.62,900,90,t,CU.c4+0.25,{life:0.7,rot:-0.1,fill:LGRN})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
