// ===== Is it possible to rewind time, like in Fortnite's finale? (pop culture / gaming, physics) =====
const TT=21.7;
const CU={c1:3.77,c2:8.7,c3:11.6,c4:14.38,c5:17.9,c6:20.15};
guy.outfit({headphones:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const ST=scene('stage');
// ---------- props ----------
mkProp('remote',p=>{part(p,new THREE.BoxGeometry(0.09,0.05,0.3),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.006);part(p,new THREE.CylinderGeometry(0.02,0.02,0.02,12),basic(0xFF3DA6),[0,0.03,0.08],[1,1,1],[0,0,0],0);for(let i=0;i<3;i++)part(p,new THREE.BoxGeometry(0.05,0.01,0.025),basic(0x3FF0FF),[0,0.028,-0.02-i*0.04],[1,1,1],[0,0,0],0)});
mkProp('phone',p=>{part(p,new THREE.BoxGeometry(0.1,0.19,0.015),toon(0x1B1B26),[0,0,0],[1,1,1],[0,0,0],0.004)});
const CLK=stageProp('clock',p=>{const tx=canvasTex(512,512);p.userData.tx=tx;part(p,new THREE.CircleGeometry(1.6,48),new THREE.MeshBasicMaterial({map:tx.tx}),[0,0,0.09],[1,1,1],[0,0,0],0);part(p,new THREE.TorusGeometry(1.62,0.12,12,48),toon(0xFFD23F),[0,0,0.06],[1,1,1],[0,0,0],0.01);part(p,new THREE.CylinderGeometry(1.65,1.65,0.12,48),toon(0x3A2A6A),[0,0,0],[1,1,1],[PI/2,0,0],0)});
function clockTex(a){const c=CLK.userData.tx.ctx;c.fillStyle='#FFF8E8';c.fillRect(0,0,512,512);c.strokeStyle='#222';c.lineCap='round';for(let i=0;i<12;i++){const q=i/12*PI*2;c.lineWidth=14;c.beginPath();c.moveTo(256+Math.sin(q)*200,256-Math.cos(q)*200);c.lineTo(256+Math.sin(q)*235,256-Math.cos(q)*235);c.stroke()}
  c.lineWidth=22;c.beginPath();c.moveTo(256,256);c.lineTo(256+Math.sin(a/12)*120,256-Math.cos(a/12)*120);c.stroke();c.strokeStyle='#E23B3B';c.lineWidth=12;c.beginPath();c.moveTo(256,256);c.lineTo(256+Math.sin(a)*190,256-Math.cos(a)*190);c.stroke();CLK.userData.tx.tx.needsUpdate=true}
const TBL=stageProp('pool',p=>{part(p,new THREE.BoxGeometry(3.4,0.2,1.8),toon(0x1F8A4C),[0,0.95,0],[1,1,1],[0,0,0],0.01);for(const z of [-0.95,0.95])part(p,new THREE.BoxGeometry(3.6,0.22,0.15),toon(0x6B3A22),[0,1.02,z],[1,1,1],[0,0,0],0.008);for(const x of [-1.75,1.75])part(p,new THREE.BoxGeometry(0.15,0.22,2.05),toon(0x6B3A22),[x,1.02,0],[1,1,1],[0,0,0],0.008);
  for(const [x,z] of [[-1.5,-0.75],[1.5,-0.75],[-1.5,0.75],[1.5,0.75]])part(p,cap(0.1,0.85),toon(0x5A3020),[x,0.45,z]);
  p.userData.b1=part(p,new THREE.SphereGeometry(0.11,20,14),toon(0xFF3D3D),[0,1.16,0],[1,1,1],[0,0,0],0.006);p.userData.b2=part(p,new THREE.SphereGeometry(0.11,20,14),toon(0xFFD23F),[0,1.16,0],[1,1,1],[0,0,0],0.006)});
const KIT=stageProp('kitchen',p=>{part(p,new THREE.BoxGeometry(3.2,1.0,1.0),toon(0xE8ECF2),[0,0.5,0],[1,1,1],[0,0,0],0.012);part(p,new THREE.BoxGeometry(3.3,0.1,1.1),toon(0x2E2E3A),[0,1.05,0],[1,1,1],[0,0,0],0.008);for(let i=0;i<3;i++)part(p,new THREE.BoxGeometry(0.9,0.75,0.02),toon(0xD7DCE4),[-1.05+i*1.05,0.5,0.51],[1,1,1],[0,0,0],0.006);
  p.userData.egg=part(p,SPH,toon(0xFFF4E0),[0,0,0],[0.09,0.12,0.09],[0,0,0],0.004);const sp=new THREE.Group();p.add(sp);p.userData.splat=sp;part(sp,new THREE.CircleGeometry(0.3,20),basic(0xFFFFFF),[0,0,0],[1,0.8,1],[-PI/2,0,0],0);part(sp,new THREE.CircleGeometry(0.11,20),basic(0xFFB020),[0.03,0.004,0.02],[1,1,1],[-PI/2,0,0],0);
  for(let k=0;k<4;k++)part(sp,new THREE.BoxGeometry(0.08,0.02,0.05),toon(0xFFF4E0),[Math.cos(k*1.7)*0.3,0.01,Math.sin(k*1.7)*0.24],[1,1,1],[0,k,0.3],0)});
const SPACE=stageProp('space',p=>{p.userData.earth=new THREE.Group();p.add(p.userData.earth);const e=p.userData.earth;part(e,new THREE.SphereGeometry(1.6,40,28),toon(0x2E86DE),[0,0,0],[1,1,1],[0,0,0],0.012);for(let i=0;i<9;i++)part(e,SPH,toon(0x5BC26A),[Math.cos(i*2.1)*1.4*Math.cos(i),Math.sin(i*1.3)*1.2,Math.sin(i*2.1)*1.4*Math.cos(i)],[0.45,0.35,0.3].map(v=>v*(0.7+hash(i)*0.6)),[i,i*2,0],0);
  part(p,new THREE.TorusGeometry(3.0,0.015,6,90),basic(0x3FF0FF),[0,0,0],[1,1,1],[PI/2-0.25,0,0],0);
  p.userData.sats=[];for(let k=0;k<3;k++){const s=new THREE.Group();p.add(s);part(s,new THREE.BoxGeometry(0.3,0.3,0.3),toon(0xE8ECF2),[0,0,0],[1,1,1],[0,0,0],0.008);for(const sd of [-1,1])part(s,new THREE.BoxGeometry(0.6,0.02,0.24),toon(0x2A4A9A),[sd*0.48,0,0],[1,1,1],[0,0,0],0.004);p.userData.sats.push(s)}
  const sg=new THREE.BufferGeometry();const pos=new Float32Array(900);for(let i=0;i<300;i++){const a=hash(i)*PI*2,b=(hash(i*3)-0.5)*PI,R=30;pos[i*3]=R*Math.cos(b)*Math.cos(a);pos[i*3+1]=R*Math.sin(b);pos[i*3+2]=R*Math.cos(b)*Math.sin(a)}sg.setAttribute('position',new THREE.BufferAttribute(pos,3));p.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:0.12})))});
function stageHide(){for(const o of [CLK,TBL,KIT,SPACE])o.visible=false}
function satPos(k,t){const a=t*0.5+k*2.1;const v=new THREE.Vector3(Math.cos(a)*3,0,Math.sin(a)*3);v.applyAxisAngle(new THREE.Vector3(1,0,0),-0.25);return v}
// ---------- 2D ----------
function vhs(t,a=1){if(a<=0)return;g.save();g.globalAlpha=0.18*a;for(let y=0;y<H;y+=8){g.fillStyle=(y/8)%2?'#000':'#fff';g.fillRect(0,y,W,3)}g.globalAlpha=0.6*a;g.fillStyle=PINK;const y0=(t*900)%H;g.fillRect(0,y0,W,10);g.fillStyle=CYAN;g.fillRect(0,(y0+300)%H,W,6);g.restore()}
function rwIcon(x,y,s,a=1){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;g.lineJoin='round';for(const dx of [0,-80]){g.beginPath();g.moveTo(dx+40,-55);g.lineTo(dx-40,0);g.lineTo(dx+40,55);g.closePath();g.stroke();g.fill()}g.restore()}
function playIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=GRN;g.strokeStyle='#111';g.lineWidth=10;g.lineJoin='round';g.beginPath();g.moveTo(-40,-55);g.lineTo(50,0);g.lineTo(-40,55);g.closePath();g.stroke();g.fill();g.restore()}
function twoClocks(x,y,s,t,t0){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(s*k,s*k);panel(0,0,860,520,'rgba(10,12,35,0.92)',CYAN,40);
  const u=Math.max(0,t-t0);clockFace(-210,-10,150,10,u*60%60);clockFace(210,-10,150,10,(u*60+u*9)%60,0.6+0.4*Math.sin(t*8));
  txt('ON EARTH',-210,195,44,{fill:'#fff',sw:10});txt('UP THERE',210,195,44,{fill:PINK,sw:10});txt('+38 µs / DAY',0,-215,64,{fill:YEL,sw:14});g.restore()}
function mapPhone(x,y,s,t,drift,fix){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#1B1B26';g.strokeStyle='#111';g.lineWidth=12;rr(-200,-360,400,720,50);g.fill();g.stroke();g.save();rr(-175,-320,350,640,24);g.clip();
  g.fillStyle='#E8F0E0';g.fillRect(-180,-330,360,660);g.strokeStyle='#fff';g.lineWidth=26;for(const yy of [-200,0,200]){g.beginPath();g.moveTo(-200,yy);g.lineTo(200,yy+40);g.stroke()}for(const xx of [-90,90]){g.beginPath();g.moveTo(xx,-340);g.lineTo(xx-30,340);g.stroke()}
  g.fillStyle='#9FD3FF';g.beginPath();g.ellipse(110,-240,70,50,0,0,7);g.fill();g.fillStyle='#7FCB7F';g.beginPath();g.ellipse(-110,230,60,70,0,0,7);g.fill();
  const px=fix?0:drift*150,py=fix?0:-drift*210;g.fillStyle='rgba(63,168,255,0.25)';g.beginPath();g.arc(0,20,60,0,7);g.fill();g.fillStyle='#3FA8FF';g.strokeStyle='#fff';g.lineWidth=8;g.beginPath();g.arc(0,20,22,0,7);g.fill();g.stroke();
  g.save();g.translate(px,py);g.fillStyle=RED;g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-40,-50,-40,-95,0,-95);g.bezierCurveTo(40,-95,40,-50,0,0);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,-62,13,0,7);g.fill();g.restore();g.restore();g.restore()}
// ---------- staging ----------
const O_CAM=[0.6,1.7,9.0],O_LOOK=[0.2,1.55,0];
function openShot(tt){stageHide();setBG('radial-gradient(circle at 50% 40%,#7B3FE0,#1A0838 75%)');CLK.visible=true;CLK.position.set(0.3,2.7,-2.2);CLK.rotation.set(0,0,0);clockTex(-tt*5);
  putGuy(ST.S,0,0,0,0.15);props.remote.visible=true;props.remote.position.set(-0.05,1.32,0.7);props.remote.rotation.set(-0.3,0,0);
  P(tt,{expr:'excited',mouth:'grin',reachR:[-0.08,1.3,0.68],poleR:[-1,-0.4,0],curlR:0.9,armL:[0.5,0.2],bendL:1.1,curlL:0.6,headPitch:-0.05,jump:0.02*Math.sin(tt*5)});
  ST.shot(mix(O_CAM,[0.5,1.65,8.2],ease(seg(tt,0,CU.c1))),O_LOOK);
  const sw=0.5+0.5*Math.sin(tt*3);vhs(tt,0.7);rwIcon(W*0.82,1120,0.7,0.6+0.4*sw)}
window.render=function(t){g.clearRect(0,0,W,H);holder.visible=true;hideProps();stageHide();holder.rotation.set(0,0,0);guy.root.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('IS IT POSSIBLE TO',W/2,200,70,{sw:16});txt('REWIND',W/2,320,150,{fill:CYAN,sw:28});txt('TIME?!',W/2,460,150,{fill:PINK,sw:28});g.restore();
    comic('BZZRT',W*0.25,1110,80,t,1.4,{life:1.0,rot:-0.1,fill:YEL})}
  else if(t<CU.c2){const v=t-CU.c1;setBG('radial-gradient(circle at 50% 40%,#2FA86A,#08301A 78%)');TBL.visible=true;TBL.position.set(0,0,0.5);TBL.scale.setScalar(0.62);
    const back=v>1.6&&v<3.2;const ph=v<1.6?v/1.6:(v<3.2?1-(v-1.6)/1.6:1);const b1x=lerp(-1.3,-0.12,clamp(ph*2)),b2x=ph<0.5?0.1:lerp(0.1,1.3,(ph-0.5)*2),b1x2=ph<0.5?b1x:-0.12;
    TBL.userData.b1.position.set(b1x2,1.16,0);TBL.userData.b2.position.set(b2x,1.16,0);
    putGuy(ST.S,0,0,-0.9,0);const ent=v>3.6;
    P(t,{expr:ent?'shocked':(back?'excited':'thinking'),mouth:ent?'o':'smile',wide:ent,armL:ent?[1.3,0.4]:[0.4,0.2],armR:ent?[1.3,0.4]:[0.6,1.3],bendL:ent?0.9:0.8,bendR:ent?0.9:1.7,curlL:ent?0:0.5,curlR:ent?0:0.9,headYaw:0,headPitch:ent?-0.05:0.25});
    ST.shot([0,3.3,9.6],[0,0.95,-0.3],t);flash(t,CU.c1,0.15);
    if(v<1.6)playIcon(W*0.82,520,0.8);else if(v<3.2){rwIcon(W*0.82,520,0.8);vhs(t,0.6);txtA('STILL LOOKS NORMAL!',W/2,1230,52,seg(v,1.8,2.1),{fill:GRN,sw:12})}
    pill('PHYSICS WORKS BACKWARDS',W/2,280,52,'#fff','#111',t,CU.c1+0.1,CU.c1+3.5);
    if(ent){const k=pop(t,CU.c1+3.65);g.save();g.translate(W/2,330);g.scale(k,k);g.rotate(-0.05);txt('EXCEPT ONE:',0,-90,70,{fill:'#fff',sw:16});txt('ENTROPY',0,30,150,{fill:YEL,sw:28});g.restore()}}
  else if(t<CU.c3){const v=t-CU.c2;setBG('radial-gradient(circle at 50% 40%,#FFB36B,#6A2A10 78%)');KIT.visible=true;KIT.position.set(0,0,0.45);KIT.scale.setScalar(0.62);
    const fall=seg(v,0.25,0.65),splat=v>0.65;const egg=KIT.userData.egg,sp=KIT.userData.splat;egg.visible=!splat;egg.position.set(0.3,lerp(2.6,1.22,fall*fall),0.1);sp.visible=splat;sp.position.set(0.3,1.106,0.1);sp.scale.setScalar(splat?backOut(seg(v,0.65,0.85)):0.01);
    putGuy(ST.S,-0.1,0,-0.75,0);const rw=v>1.4;props.remote.visible=rw;props.remote.position.set(-0.05,1.32,0.7);props.remote.rotation.set(-0.3,0,0);
    if(!rw)P(t,{expr:splat?'sad':'happy',mouth:splat?'o':'grin',armL:[0.45,0.2],bendL:0.9,armR:[0.9,1.0],bendR:0.6,curlR:0.2,headPitch:0.3,headYaw:-0.2});
    else P(t,{expr:v<2.2?'determined':'angry',mouth:v<2.2?'smile':'teeth',reachR:[-0.08,1.3,0.68],poleR:[-1,-0.4,0],curlR:0.9,armL:[0.5,0.2],bendL:1.1,curlL:0.8,headYaw:0,headPitch:0.1,jump:v>2.2?0.02*Math.abs(Math.sin(t*14)):0});
    ST.shot([0.2,2.7,8.6],[0,1.1,-0.2],t);flash(t,CU.c2,0.15);
    if(splat)comic('SPLAT!',W*0.62,760,120,t,CU.c2+0.68,{life:0.9,rot:0.1,fill:YEL});
    if(rw){rwIcon(W*0.8,520,0.7,0.5+0.5*Math.sin(t*12));vhs(t,0.5)}if(v>2.2)comic('NOPE.',W*0.5,560,140,t,CU.c2+2.2,{life:0.8,rot:-0.06,fill:RED});
    pill('EGGS NEVER UNSCRAMBLE',W/2,280,52,ORG,'#111',t,CU.c2+0.9,CU.c3)}
  else if(t<CU.c4){const v=t-CU.c3;setBG('radial-gradient(circle at 50% 45%,#1A2350,#05070F 75%)');SPACE.visible=true;SPACE.position.set(0,0,-3);SPACE.userData.earth.rotation.y=t*0.3;SPACE.userData.sats.forEach((s,k)=>{s.position.copy(satPos(k,t));s.lookAt(0,0,0)});
    putGuy(ST.S,0.2,-0.6+0.08*Math.sin(t*2),2.2,0.2,0.55);holder.rotation.z=0.15*Math.sin(t*1.3);
    P(t,{expr:v<0.6?'shocked':'excited',mouth:'o',wide:true,armL:[1.9,0.3],armR:[1.9,0.3],bendL:0.7,bendR:0.7,curlL:0,curlR:0,legL:[0.4,0.6,0],legR:[-0.2,0.4,0]});
    ST.shot([0.6,1.4,10.5],[0,0.2,-1.2],t);flash(t,CU.c3,0.15);
    comic('WAIT, WHAT?!',W*0.5,560,110,t,CU.c3+0.1,{life:1.0,rot:-0.06,fill:YEL});pill('TIME TRAVEL TO THE FUTURE',W/2,300,50,CYAN,'#111',t,CU.c3+1.0,CU.c4);
    txtA('= REAL',W/2,400,90,seg(v,2.3,2.5),{fill:GRN,sw:18})}
  else if(t<CU.c5){const v=t-CU.c4;setBG('radial-gradient(circle at 50% 45%,#1A2350,#05070F 75%)');SPACE.visible=true;SPACE.position.set(0,0,0);SPACE.userData.earth.rotation.y=t*0.3;SPACE.userData.sats.forEach((s,k)=>{s.position.copy(satPos(k,t));s.lookAt(0,0,0)});
    holder.visible=false;const s0=satPos(0,t);ST.shot([s0.x*1.9+0.5,s0.y+1.0,s0.z*1.9+1.0],[s0.x*0.9,s0.y-0.55,s0.z*0.9]);flash(t,CU.c4,0.15);
    pill('GPS SATELLITE CLOCKS',W/2,300,58,YEL,'#111',t,CU.c4+0.05,CU.c5);twoClocks(W/2,1110,0.82,t,CU.c4+0.6);
    comic('ZOOM',W*0.25,620,80,t,CU.c4+0.2,{life:0.8,rot:-0.1,fill:CYAN})}
  else if(t<CU.c6){const v=t-CU.c5;const C=scene('city');C.mood('night');C.car.c.visible=false;C.cop.c.visible=false;putGuy(C.S,2,0.18,-3.0,0.25);props.phone.visible=true;props.phone.position.set(0,1.38,0.6);props.phone.rotation.set(-0.5,0,0);
    const fix=v>1.3;P(t,{expr:fix?'happy':'confused',mouth:fix?'grin':'o',reachR:[-0.06,1.36,0.6],reachL:[0.06,1.36,0.6],poleR:[-1,-0.5,0],poleL:[1,-0.5,0],curlR:0.5,curlL:0.5,headPitch:0.35,headYaw:fix?0:0.15*Math.sin(t*4)});
    C.shot([3.2,2.1,3.4],[2.35,1.2,-3.0]);flash(t,CU.c5,0.15);
    mapPhone(W*0.68,880,0.62*pop(t,CU.c5+0.1),t,ease(seg(v,0.1,1.2)),fix);
    if(!fix)pill('NO FIX: ~10 KM OFF A DAY',W/2,300,50,RED,'#fff',t,CU.c5+0.2,CU.c5+1.3);else{pill('CORRECTED!',W/2,300,70,GRN,'#111',t,CU.c5+1.3,CU.c6);check(W*0.8,560,2.4*pop(t,CU.c5+1.35))}}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
