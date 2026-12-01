// ===== What happens if you try to cheat on a test? (useful scenario / comedy) =====
const TT=20.95;
const CU={c1:2.2,c2:4.4,c3:6.85,c4:8.85,c5:10.6,c6:13.4,c7:16.5,c8:19.4};
guy.outfit({snapback:1,capColor:0x2F6BFF});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
function boardTex(lines,w=1024,h=512,bgc='#1F5C45',fg='#F4F4E8'){const t=canvasTex(w,h);const c=t.ctx;c.fillStyle=bgc;c.fillRect(0,0,w,h);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';lines.forEach(([s,y,sz])=>{c.font=`800 ${sz}px Inter`;c.fillText(s,w/2,y)});t.tx.needsUpdate=true;return new THREE.MeshBasicMaterial({map:t.tx})}
// ---------- classroom ----------
const C={S:new THREE.Scene()};lights(C.S);C.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);
{const S=C.S;
  part(S,new THREE.PlaneGeometry(40,40),toon(0xC99A62),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=-10;i<=10;i++)part(S,new THREE.PlaneGeometry(0.03,40),toon(0xA97E4C),[i*0.8,0.004,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(40,12),toon(0x8FC9C0),[0,6,-6],[1,1,1],[0,0,0],0);
  part(S,new THREE.PlaneGeometry(40,12),toon(0x7AB8AE),[-7,6,0],[1,1,1],[0,PI/2,0],0);
  part(S,new THREE.PlaneGeometry(7.2,2.8),boardTex([['POP QUIZ TODAY!',150,110],['a² + b² = c²',300,80],['NO PHONES',420,64]]),[0,2.9,-5.95],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(7.5,3.1,0.08),toon(0x8C5E36),[0,2.9,-5.99],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(7.4,0.08,0.25),toon(0x8C5E36),[0,1.48,-5.85],[1,1,1],[0,0,0],0);
  const ck=new THREE.Group();ck.position.set(4.9,4.6,-5.95);S.add(ck);part(ck,new THREE.CircleGeometry(0.5,32),toon(0xFFFFFF),[0,0,0.02],[1,1,1],[0,0,0],0);part(ck,new THREE.TorusGeometry(0.5,0.05,8,32),toon(0x222222),[0,0,0.03],[1,1,1],[0,0,0],0);part(ck,new THREE.BoxGeometry(0.04,0.32,0.02),toon(0x222222),[0,0.13,0.05],[1,1,1],[0,0,0],0);part(ck,new THREE.BoxGeometry(0.3,0.04,0.02),toon(0x222222),[0.12,0,0.05],[1,1,1],[0,0,0],0);
  for(const z of [-3.5,0.5])part(S,new THREE.PlaneGeometry(2.4,2.0),toon(0xBFE8FF),[-6.98,3.0,z],[1,1,1],[0,PI/2,0],0);
  // teacher desk
  const td=new THREE.Group();td.position.set(-2.6,0,-4.3);S.add(td);part(td,new THREE.BoxGeometry(2.4,0.12,1.1),toon(0x7A4E2A),[0,1.0,0],[1,1,1],[0,0,0],0.01);part(td,new THREE.BoxGeometry(2.3,0.95,1.0),toon(0x6B4426),[0,0.5,0],[1,1,1],[0,0,0],0.01);part(td,SPH,toon(0xE23B3B),[0.7,1.15,0],[0.12,0.12,0.12],[0,0,0],0);part(td,cap(0.015,0.06),toon(0x5B3A1A),[0.7,1.28,0]);
  // student desks (guy's desk at origin, chair at z=-0.05)
  C.desks=[];for(const [x,z] of [[0,0],[-2.6,0],[2.6,0],[-2.6,-2.6],[2.6,-2.6],[0,-2.6],[-2.6,2.6],[2.6,2.6]]){const d=new THREE.Group();d.position.set(x,0,z);S.add(d);
    part(d,new THREE.BoxGeometry(1.3,0.08,0.8),toon(0xE8C48A),[0,0.92,0.75],[1,1,1],[0,0,0],0.01);for(const sx of [-0.55,0.55])for(const sz of [0.45,1.05])part(d,cap(0.03,0.85),toon(0x5A6270),[sx,0.45,sz]);
    part(d,new THREE.BoxGeometry(0.75,0.07,0.65),toon(0x3F7BD6),[0,0.48,-0.05],[1,1,1],[0,0,0],0.01);part(d,new THREE.BoxGeometry(0.75,0.7,0.06),toon(0x3F7BD6),[0,0.9,-0.4],[1,1,1],[0,0,0],0.01);for(const sx of [-0.32,0.32])for(const sz of [-0.32,0.22])part(d,cap(0.025,0.42),toon(0x5A6270),[sx,0.22,sz]);
    part(d,new THREE.BoxGeometry(0.5,0.01,0.62),toon(0xFFFFFF),[0.05,0.965,0.75],[1,1,1],[0,0.12,0],0);C.desks.push(d)}
}
// teacher (original character: tall, purple cardigan, grey bun, big glasses)
const TCH=new THREE.Group();C.S.add(TCH);
{const sk=toon(0xF2C9A5),cd=toon(0x7B4BB0),pn=toon(0x3A3A48),hr=toon(0xB8B8C4);
  for(const s of [-1,1])part(TCH,cap(0.11,0.85),pn,[s*0.16,0.5,0]);for(const s of [-1,1])part(TCH,SPH,toon(0x222228),[s*0.16,0.06,0.08],[0.13,0.07,0.2],[0,0,0],0);
  part(TCH,cap(0.34,0.75),cd,[0,1.45,0]);part(TCH,cap(0.035,0.7),toon(0xF4E6C8),[0,1.45,0.33],[1,1,1],[0,0,0],0);
  for(const s of [-1,1]){part(TCH,cap(0.085,0.62),cd,[s*0.42,1.42,0],[1,1,1],[0,0,s*0.12]);part(TCH,SPH,sk,[s*0.47,1.02,0],[0.09,0.09,0.09])}
  TCH.head=new THREE.Group();TCH.head.position.set(0,2.2,0);TCH.add(TCH.head);part(TCH.head,SPH,sk,[0,0,0],[0.3,0.33,0.3],[0,0,0],0.01);part(TCH.head,SPH,hr,[0,0.1,-0.04],[0.32,0.28,0.3],[0,0,0],0.01);part(TCH.head,SPH,hr,[0,0.36,-0.1],[0.15,0.13,0.15],[0,0,0],0.01);
  TCH.eyes=[];for(const s of [-1,1]){part(TCH.head,new THREE.TorusGeometry(0.085,0.018,8,24),toon(0x8E2B2B),[s*0.11,0.0,0.28]);const e=basic(0x111111);TCH.eyes.push(e);part(TCH.head,SPH,e,[s*0.11,0.0,0.285],[0.035,0.035,0.02],[0,0,0],0)}
  part(TCH.head,new THREE.BoxGeometry(0.06,0.015,0.02),toon(0x8E2B2B),[0,0.0,0.3]);part(TCH.head,new THREE.TorusGeometry(0.05,0.012,6,12,PI),basic(0x6B2A22),[0,-0.15,0.27],[1,0.7,1],[0,0,PI]);
}
function teacher(x,z,ry,glow=0){TCH.position.set(x,0,z);TCH.rotation.y=ry;TCH.eyes.forEach(e=>e.color.set(glow?0xFF2A2A:0x111111))}
// giant cheat sheet (world prop)
const SHEET=new THREE.Group();C.S.add(SHEET);
{const t=canvasTex(512,768);const c=t.ctx;c.fillStyle='#FFFDF2';c.fillRect(0,0,512,768);c.strokeStyle='#9CC3FF';c.lineWidth=3;for(let y=60;y<768;y+=40){c.beginPath();c.moveTo(0,y);c.lineTo(512,y);c.stroke()}
  c.fillStyle='#E23B3B';c.font='900 64px Inter';c.textAlign='center';c.fillText('ANSWERS',256,70);c.fillStyle='#1B2A6B';c.font='800 40px Inter';c.textAlign='left';
  ['1. B','2. C','3. 42','4. A','5. TRUE','6. H₂O','7. 1492','8. D','9. c²','10. ???'].forEach((s,i)=>c.fillText(s,40+(i%2)*240,160+Math.floor(i/2)*110));t.tx.needsUpdate=true;
  part(SHEET,new THREE.BoxGeometry(1.05,1.5,0.01),new THREE.MeshBasicMaterial({map:t.tx}),[0,0,0],[1,1,1],[0,0,0],0)}
// ---------- bedroom ----------
const B={S:new THREE.Scene()};lights(B.S);B.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);
{const S=B.S;
  part(S,new THREE.PlaneGeometry(40,40),toon(0x9C7BD1),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.CircleGeometry(1.8,40),toon(0xFFB36B),[0.5,0.01,0.8],[1.5,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(40,12),toon(0xFFD9A0),[0,6,-4],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(40,12),toon(0xF5C98A),[-5,6,0],[1,1,1],[0,PI/2,0],0);
  for(const [x,y,c] of [[-1.6,3.2,0x3FF0FF],[1.2,3.6,0xFF8FB1],[3.4,3.0,0x9DFF6B]])part(S,new THREE.BoxGeometry(0.9,1.2,0.05),toon(c),[x,y,-3.95],[1,1,1],[0,0,0],0.01);
  // study desk at x=-2.4
  const d=new THREE.Group();d.position.set(-2.4,0,-2.6);S.add(d);B.desk=d;part(d,new THREE.BoxGeometry(2.2,0.1,1.0),toon(0xEDE2CC),[0,0.95,0],[1,1,1],[0,0,0],0.01);for(const x of [-1,1])part(d,new THREE.BoxGeometry(0.08,0.95,0.9),toon(0xD7CBB3),[x,0.47,0],[1,1,1],[0,0,0],0.008);
  for(let i=0;i<4;i++)part(d,new THREE.BoxGeometry(0.5,0.1,0.36),toon([0xE23B3B,0x2F6BFF,0x2E9E5B,0xFFC531][i]),[-0.7,1.05+i*0.1,-0.2],[1,1,1],[0,i*0.2,0],0.005);
  part(d,cap(0.025,0.5),toon(0x2A2A35),[0.7,1.25,-0.25],[1,1,1],[0,0,0.3]);part(d,new THREE.ConeGeometry(0.18,0.22,16,1,true),basic(0xFFE7A0,{side:THREE.DoubleSide}),[0.62,1.52,-0.2],[1,1,1],[0.3,0,-0.6],0);
  // chair (seat top ~0.5)
  const ch=new THREE.Group();ch.position.set(-2.4,0,-1.55);S.add(ch);part(ch,new THREE.BoxGeometry(0.8,0.08,0.7),toon(0xE0574F),[0,0.48,0],[1,1,1],[0,0,0],0.01);part(ch,new THREE.BoxGeometry(0.8,0.75,0.07),toon(0xE0574F),[0,0.9,-0.36],[1,1,1],[0,0,0],0.01);part(ch,cap(0.04,0.45),toon(0x333344),[0,0.24,0]);
  // bed at x=2.6
  const bd=new THREE.Group();bd.position.set(2.6,0,-1.6);S.add(bd);B.bed=bd;part(bd,new THREE.BoxGeometry(2.0,0.45,3.0),toon(0x8C5E36),[0,0.22,0],[1,1,1],[0,0,0],0.01);part(bd,new THREE.BoxGeometry(1.9,0.3,2.9),toon(0xFFFFFF),[0,0.6,0],[1,1,1],[0,0,0],0.03);
  B.blanket=part(bd,new THREE.BoxGeometry(1.94,0.1,1.7),toon(0x2F6BFF),[0,0.8,0.6],[1,1,1],[0,0,0],0.02);part(bd,new THREE.BoxGeometry(1.1,0.2,0.5),toon(0xF4F0E8),[0,0.84,-1.1],[1,1,1],[0,0,0],0.05);part(bd,new THREE.BoxGeometry(2.0,1.4,0.2),toon(0x6B4426),[0,0.9,-1.55],[1,1,1],[0,0,0],0.02);
  // whiteboard easel at x=0.2,z=-2.6 + audience: plant, teddy-ish pillow pals
  const wb=new THREE.Group();wb.position.set(0.0,0,-3.0);S.add(wb);B.wbt=canvasTex(512,384);
  part(wb,new THREE.BoxGeometry(1.7,1.25,0.06),toon(0x9AA0AA),[0,1.75,0],[1,1,1],[0,0,0],0.01);B.wbm=part(wb,new THREE.PlaneGeometry(1.6,1.15),new THREE.MeshBasicMaterial({map:B.wbt.tx}),[0,1.75,0.035],[1,1,1],[0,0,0],0);
  for(const x of [-0.6,0.6])part(wb,cap(0.03,1.2),toon(0x555566),[x,0.6,0.15],[1,1,1],[0.15,0,0]);
  const pl=new THREE.Group();pl.position.set(-1.2,0,-0.2);S.add(pl);part(pl,new THREE.CylinderGeometry(0.25,0.2,0.4,16),toon(0xE0574F),[0,0.2,0],[1,1,1],[0,0,0],0.01);for(let k=0;k<6;k++)part(pl,SPH,toon(k%2?0x2E9E5B:0x3DBA6A),[Math.cos(k)*0.15,0.6+0.12*(k%3),Math.sin(k)*0.15],[0.18,0.32,0.1],[0.3*Math.cos(k),k,0.3*Math.sin(k)],0.006);
  part(pl,SPH,basic(0x111111),[-0.07,0.65,0.2],[0.03,0.03,0.02],[0,0,0],0);part(pl,SPH,basic(0x111111),[0.07,0.65,0.2],[0.03,0.03,0.02],[0,0,0],0);
  const bl=new THREE.Group();bl.position.set(1.0,0,-0.4);S.add(bl);part(bl,SPH,toon(0xFFB36B),[0,0.32,0],[0.3,0.32,0.28],[0,0,0],0.01);part(bl,SPH,toon(0xFFB36B),[0,0.78,0],[0.22,0.2,0.2],[0,0,0],0.01);for(const s of [-1,1])part(bl,SPH,toon(0xFFB36B),[s*0.17,0.95,0],[0.08,0.08,0.06],[0,0,0],0);for(const s of [-1,1])part(bl,SPH,basic(0x111111),[s*0.07,0.8,0.19],[0.025,0.025,0.02],[0,0,0],0);
}
function wbDraw(k){const c=B.wbt.ctx;c.fillStyle='#FAFAF6';c.fillRect(0,0,512,384);c.strokeStyle='#2F6BFF';c.lineWidth=10;c.lineCap='round';c.beginPath();c.arc(150,200,80*Math.min(1,k*2),0,PI*2*Math.min(1,k*2));c.stroke();if(k>0.4){c.fillStyle='#E23B3B';c.font='900 64px Inter';c.textAlign='center';c.fillText('→',290,215)}if(k>0.6){c.fillStyle='#2E9E5B';c.font='900 70px Inter';c.fillText('✓',410,220)}B.wbt.tx.needsUpdate=true}
// ---------- shots ----------
function cShot(p,l,bgk){C.cam.position.set(...p);C.cam.lookAt(...l);setBG(bgk||'linear-gradient(#BFE8FF,#E9F7FF)');r.setClearColor(0,0);r.render(C.S,C.cam)}
function bShot(p,l,bgk){B.cam.position.set(...p);B.cam.lookAt(...l);setBG(bgk||'linear-gradient(#FFE3B8,#FFD9A0)');r.setClearColor(0,0);r.render(B.S,B.cam)}
function seated(t,o={}){putGuy(C.S,0,0,-0.05,0);P(t,{...SIT,sitY:-0.55,...o})}
function stamp(t,t0,s='BUSTED!'){if(t<t0)return;const k=seg(t,t0,t0+0.18);const sc=lerp(2.4,1,easeOut(k));g.save();g.translate(W/2,800);g.rotate(-0.18);g.scale(sc,sc);g.globalAlpha=Math.min(1,k*2);g.strokeStyle='#E23B3B';g.lineWidth=18;rr(-330,-95,660,190,28);g.stroke();txt(s,0,8,128,{fill:'#E23B3B',stroke:'#fff',sw:12});g.restore()}
function stepBadge(n,label,t,t0,t1,col){if(t<t0||t>t1)return;const s=pop(t,t0);g.save();g.translate(W/2,250);g.scale(s,s);panel(0,0,900,170,'rgba(10,12,30,0.88)',col,44);g.fillStyle=col;g.beginPath();g.arc(-350,0,62,0,7);g.fill();txt(String(n),-350,4,88,{fill:'#111',stroke:0});txt(label,60,4,66,{fill:'#fff',sw:12});g.restore()}
const P0=[0.7,2.05,4.3],L0=[0.05,1.3,0.2];
function openPose(tt){const sw=Math.sin(tt*2*PI/(TT/4));teacher(-2.6,-4.9,0.3);SHEET.visible=false;
  seated(tt,{expr:'scared',reachL:[0.32,1.0,0.78],reachR:[-0.32,1.0,0.78],headYaw:0.25*sw,headPitch:0.12,look:0.6*sw,blink:false})}
window.render=function(t){g.clearRect(0,0,W,H);
  if(t<CU.c1){openPose(t);cShot(mix(P0,[0.7,2.25,4.9],ease(seg(t,0.1,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT HAPPENS IF',W/2,200,86,{sw:18});txt('YOU TRY TO',W/2,310,86,{sw:18});txt('CHEAT',W/2,450,170,{fill:'#FF4A4A',sw:30});txt('ON A TEST?',W/2,590,110,{fill:'#FFD23F',sw:24});g.restore();
    comic('GULP',W*0.78,900,90,t,1.2,{life:0.9,rot:0.12,fill:'#9DFF6B'})}
  else if(t<CU.c2){const u=t-CU.c1;SHEET.visible=true;const up=easeOut(seg(u,0.1,0.6));const busted=t>3.71;
    SHEET.position.set(0.85,lerp(0.9,1.35,up),1.05);SHEET.rotation.set(-0.05,-0.35,0);
    teacher(busted?-0.95:-2.6,busted?-1.0:-4.9,busted?0.5:0.3);
    seated(t,{expr:busted?'shocked':'smug',reachL:[0.45,lerp(0.9,1.25,up),0.95],reachR:[-0.25,1.0,0.75],curlL:0.9,curlR:0.5,headYaw:busted?0.5:0.35,headPitch:0.05});
    cShot(busted?[0.7,2.1,5.2]:mix([1.4,2.3,6.2],[0.9,2.1,5.4],ease(clamp(u/1.5))),busted?[-0.35,1.55,0]:[0,1.4,0.6]);flash(t,CU.c1,0.12);
    comic('LOL',W*0.8,560,90,t,CU.c1+0.6,{life:0.8,rot:0.12,fill:'#9DFF6B'});pill('THE GIANT CHEAT SHEET',W/2,1640,58,'#FFD23F','#111',t,CU.c1+0.1,3.7);stamp(t,3.72)}
  else if(t<CU.c3){const u=t-CU.c2;SHEET.visible=false;const busted=t>6.07;teacher(0.2,1.9,-PI*0.62,busted);
    putGuy(C.S,-1.3,0,0.2,0.25);P(t,{expr:busted?'panic':'smug',reachR:[-0.3,1.0,0.75],curlR:0.8,reachL:busted?[0.5,1.7,0.5]:[0.45,1.3,0.55],curlL:busted?0:0.9,headPitch:busted?0:0.3,blink:busted?false:undefined});
    const bp=busted?[-3.2,2.4,5.2]:mix([-0.9,0.8,3.6],[-0.95,0.75,3.1],ease(clamp(u/1.6)));cShot(bp,busted?[-0.6,1.4,0.6]:[-1.25,0.62,0.2]);flash(t,CU.c2,0.12);
    if(!busted){const p=proj(new THREE.Vector3(-1.3+0.12,0.92,0.75),C.cam);const w=clamp((u-0.3)/1.1);g.save();g.beginPath();g.rect(0,0,p[0]-260+560*w,H);g.clip();g.translate(p[0],p[1]);g.rotate(-0.06);txt('a²+b²=c²',0,-90,80,{fill:'#1B2A6B',stroke:'rgba(255,255,255,0.5)',sw:6});txt('H₂O = WATER',0,0,70,{fill:'#1B2A6B',stroke:'rgba(255,255,255,0.5)',sw:6});txt('1492',0,90,80,{fill:'#E23B3B',stroke:'rgba(255,255,255,0.5)',sw:6});g.restore()}
    else{TCH.updateMatrixWorld(true);const ex=[-0.11,0.11].map(dx=>proj(new THREE.Vector3(dx,2.2,0.3).applyMatrix4(TCH.matrixWorld),C.cam));const bp2=proj(new THREE.Vector3(-1.3,1.0,0.7),C.cam);
      g.save();g.globalAlpha=0.75+0.25*Math.sin(t*40);for(const e of ex){g.strokeStyle='#FF2A2A';g.lineWidth=22;g.lineCap='round';g.beginPath();g.moveTo(e[0],e[1]);g.lineTo(bp2[0],bp2[1]);g.stroke();g.strokeStyle='#FFE0E0';g.lineWidth=7;g.stroke()}g.restore();pill('X-RAY TEACHER VISION',W/2,1640,58,'#FF4A4A','#fff',t,6.1,CU.c3)}
    pill('BELLY NOTES',W/2,1640,66,'#9DFF6B','#111',t,CU.c2+0.1,6.05);stamp(t,6.08)}
  else if(t<CU.c4){const u=t-CU.c3;SHEET.visible=false;teacher(-1.2,-4.5,0.35);
    seated(t,{expr:'sad',armL:[0.15,0],armR:[0.15,0],bendL:0.5,bendR:0.5,headPitch:0.35,tilt:0});
    cShot(mix([-2.2,2.3,5.4],[-1.7,2.1,4.6],ease(clamp(u/2))),[0,1.0,0]);flash(t,CU.c3,0.12);
    const s=pop(t,CU.c3+0.15);g.save();g.translate(W/2,400);g.scale(s,s);panel(0,0,880,560,'rgba(255,253,242,0.96)','#7B4BB0',36);txt("TEACHER'S TRICK LIST",0,-205,58,{fill:'#7B4BB0',stroke:0});
    ['Giant cheat sheet','Belly notes','Sleeve notes','Water-bottle label','Answers in your hat'].forEach((s2,i)=>{const y=-110+i*82;txt(s2,-330,y,50,{fill:'#1B2A6B',stroke:0,align:'left',w:800});if(t>CU.c3+0.35+i*0.22)check(330,y,0.9)});g.restore();
    comic('SEEN IT ALL',W/2,1000,80,t,CU.c3+1.3,{life:0.7,rot:-0.06,fill:'#FF8FB1'})}
  else if(t<CU.c5){const u=t-CU.c4;B.blanket.visible=true;const k=ease(clamp(u/1.3));putGuy(B.S,lerp(1.8,-0.5,k),0,lerp(0.8,-0.6,k),lerp(-PI/2,-PI*0.25,ease(seg(u,1.0,1.6))));
    P(t,u<1.3?walk(t,7,{expr:'determined',bendL:0.9,bendR:0.9}):{expr:'determined',reachL:[0.35,1.35,0.55],reachR:[-0.35,1.35,0.55],curlL:1,curlR:1,jump:0.02*Math.sin(t*6)});
    bShot(mix([2.6,2.6,6.2],[1.2,2.3,5.2],ease(clamp(u/1.7))),[-0.6,1.3,-1.0]);flash(t,CU.c4,0.12);
    pill('WHAT ACTUALLY WORKS',W/2,1640,62,'#9DFF6B','#111',t,CU.c4+0.1,CU.c5);comic("LET'S GO",W*0.75,640,90,t,CU.c4+0.9,{life:0.8,rot:0.1,fill:'#FFD23F'})}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(B.S,-2.4,0,-1.5,0);
    P(t,{...SIT,sitY:-0.55,expr:u<1.4?'thinking':'excited',reachL:[0.3,1.25,0.6],reachR:[-0.3,1.25,0.6],curlL:0.6,curlR:0.6,headPitch:0.15});
    bShot(mix([-1.6,1.9,2.9],[-1.9,1.8,2.4],ease(clamp(u/2.6))),[-2.4,1.15,-1.4]);flash(t,CU.c5,0.12);
    stepBadge(1,'QUIZ YOURSELF',t,CU.c5+0.05,CU.c6,'#3FF0FF');
    const fl=clamp((u-0.9)/0.35);const sx=Math.abs(Math.cos(fl*PI));const front=fl<0.5;g.save();g.translate(W/2,560);g.rotate(-0.05);g.scale(Math.max(0.02,sx)*pop(t,CU.c5+0.3),pop(t,CU.c5+0.3));panel(0,0,640,330,front?'#FFFDF2':'#E8FFF0',front?'#2F6BFF':'#2E9E5B',30);
    if(front){txt('Q:',-240,-90,54,{fill:'#2F6BFF',stroke:0});txt('WHAT IS H₂O?',0,10,66,{fill:'#1B2A6B',stroke:0})}else{txt('A:',-240,-90,54,{fill:'#2E9E5B',stroke:0});txt('WATER!',0,10,90,{fill:'#2E9E5B',stroke:0});check(220,90,0.8)}g.restore();
    if(u>1.6){const s=pop(t,CU.c5+1.6);g.save();g.translate(W/2,1250);g.scale(s,s);panel(0,0,760,150,'rgba(10,12,30,0.85)','#fff',30);txt('REREAD',-200,4,58,{fill:'#bbb',sw:8});cross(-200,4,1.1);txt('QUIZ',200,4,64,{fill:'#9DFF6B',sw:10});check(330,4,0.8);g.restore()}}
  else if(t<CU.c7){const u=t-CU.c6;putGuy(B.S,1.15,0,-2.4,0.25);const pt=Math.sin(t*5);wbDraw(clamp(u/2));
    P(t,{expr:u<1.6?'excited':'happy',reachR:[-0.7,lerp(1.7,1.85,0.5+0.5*pt),0.15],curlR:0,reachL:[0.45,1.25,0.4],curlL:0.4,headYaw:0.15*pt,jump:0.02*Math.abs(pt)});
    bShot(mix([2.4,2.2,3.4],[1.6,2.1,3.0],ease(clamp(u/3))),[0.6,1.4,-2.6]);flash(t,CU.c6,0.12);
    stepBadge(2,'EXPLAIN IT OUT LOUD',t,CU.c6+0.05,CU.c7,'#FFD23F');
    const s=pop(t,CU.c6+0.6);g.save();g.translate(W*0.36,1180);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-300,-90,600,180,50);g.fill();g.stroke();g.beginPath();g.moveTo(40,88);g.lineTo(90,160);g.lineTo(110,88);g.fill();txt('SO, BASICALLY...',0,2,60,{fill:'#111',stroke:0});g.restore();
    comic('TEACH IT!',W*0.3,1150,84,t,CU.c6+1.8,{life:0.9,rot:-0.1,fill:'#9DFF6B'})}
  else if(t<CU.c8){const u=t-CU.c7;putGuy(B.S,2.6,1.15,-0.95,0);holder.rotation.set(-PI/2,0,0);B.blanket.visible=false;
    P(t,{expr:u<0.5?'happy':'sleepy',armL:[0.2,0],armR:[0.2,0],tilt:0.02*Math.sin(t*2),blink:u>0.5});
    bShot(mix([8.0,3.6,-0.8],[7.2,3.2,-1.3],ease(clamp(u/2.9))),[2.6,1.1,-2.3],'linear-gradient(#141A3C,#3A2F6B)');flash(t,CU.c7,0.12);
    g.fillStyle='rgba(10,10,40,0.35)';g.fillRect(0,0,W,H);
    stepBadge(3,'SLEEP!',t,CU.c7+0.05,CU.c8,'#B59CFF');
    const s=pop(t,CU.c7+0.5);g.save();g.translate(W/2,1150);g.scale(s,s);panel(0,0,760,300,'rgba(10,12,30,0.9)','#B59CFF',36);
    g.fillStyle='#FF8FB1';g.strokeStyle='#111';g.lineWidth=8;for(const [x,y,R] of [[-250,-30,60],[-190,-60,55],[-200,10,55],[-140,-20,60]]){g.beginPath();g.arc(x,y,R,0,7);g.fill();g.stroke()}
    const f=clamp((u-0.7)/1.6);txt(f<1?'SAVING MEMORIES...':'MEMORY SAVED!',90,-60,46,{fill:'#fff',sw:8});bar(-60,0,400,60,f,'#9DFF6B',Math.round(f*100)+'%');g.restore();
    const hp=proj(new THREE.Vector3(2.6,1.5,-2.6),B.cam);for(let k=0;k<3;k++){const p=((t*0.7+k/3)%1);g.save();g.globalAlpha=1-p;txt('Z',hp[0]+p*80+k*10,hp[1]-p*160,40+k*16+p*20,{fill:'#B59CFF',sw:10});g.restore()}}
  else{const tt=t-TT;openPose(tt);cShot(mix([1.6,2.6,6.4],P0,ease(seg(t,CU.c8,TT-0.15))),L0);flash(t,CU.c8,0.12)}
  vignette();captions(t)};
