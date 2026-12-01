// ===== What should you do if a dog charges at you? (useful scenario) =====
const TT=18.55;
const CU={c1:2.62,c2:7.3,c3:11.45,c4:14.2,c5:16.95};
guy.outfit({snapback:1,capColor:0xE23B3B});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- backpack (on his back / held as a shield) ----------
const BPM=toon(0xFFC531),BPD=toon(0xE0574F);
function bagMesh(par){part(par,new THREE.BoxGeometry(0.62,0.72,0.3),BPM,[0,0,0],[1,1,1],[0,0,0],0.03);part(par,new THREE.BoxGeometry(0.5,0.3,0.1),BPD,[0,-0.16,0.17],[1,1,1],[0,0,0],0.02);part(par,new THREE.BoxGeometry(0.64,0.06,0.32),BPD,[0,0.3,0],[1,1,1],[0,0,0],0.01)}
const BAGB=new THREE.Group();guy.up.add(BAGB);BAGB.position.set(0,1.3,-0.62);bagMesh(BAGB);BAGB.rotation.y=PI;
for(const s of [-1,1])part(BAGB,new THREE.TorusGeometry(0.22,0.035,8,20,PI*1.1),BPD,[s*0.2,0.22,-0.3],[1,1.3,1],[0,PI/2,0],0.006);
const BAGF=new THREE.Group();guy.up.add(BAGF);BAGF.position.set(0,1.28,0.88);bagMesh(BAGF);BAGF.visible=false;
// ---------- park ----------
const PK={S:new THREE.Scene()};lights(PK.S);PK.cam=new THREE.PerspectiveCamera(32,W/H,0.1,300);
{const S=PK.S;part(S,new THREE.PlaneGeometry(300,120),toon(0x6CC24A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(300,2.4),toon(0xE9D3A3),[0,0.01,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=-60;i<60;i++){part(S,SPH,toon(0x5AAE3E),[i*2.5+hash(i)*1.5,0.02,2.6+hash(i*3)*3],[0.5,0.08,0.3],[0,hash(i),0],0)}
  // fence
  for(let i=-60;i<60;i++)part(S,new THREE.BoxGeometry(0.18,1.1,0.08),toon(0xFFFFFF),[i*0.5,0.55,-4.2],[1,1,1],[0,0,0],0.004);
  for(const y of [0.35,0.85])part(S,new THREE.BoxGeometry(60,0.1,0.06),toon(0xF2F2F2),[0,y,-4.25],[1,1,1],[0,0,0],0);
  // trees
  for(let i=-12;i<12;i++){const x=i*5+hash(i)*2,z=-7-hash(i*5)*4;part(S,cap(0.22,2.2),toon(0x8C5E36),[x,1.2,z]);for(let k=0;k<3;k++)part(S,SPH,toon(k%2?0x2E9E5B:0x3DBA6A),[x+(k-1)*0.6,3.0+0.4*(k%2),z],[1.2,1.0,1.1],[0,0,0],0.01)}
  // houses
  const hc=[0xFF8FB1,0x8FD0FF,0xFFD27F,0xB59CFF];for(let i=-8;i<8;i++){const x=i*8,z=-14;part(S,new THREE.BoxGeometry(5,3.5,4),toon(hc[(i+8)%4]),[x,1.75,z],[1,1,1],[0,0,0],0.02);part(S,new THREE.ConeGeometry(3.9,2,4),toon(0xC4463F),[x,4.5,z],[1,1,1],[0,PI/4,0],0.01);part(S,new THREE.BoxGeometry(0.9,1.6,0.1),toon(0x6B4426),[x,0.8,z+2.02],[1,1,1],[0,0,0],0)}
  // bench + bush props
  const b=new THREE.Group();b.position.set(4.5,0,-2.6);S.add(b);part(b,new THREE.BoxGeometry(2.2,0.1,0.6),toon(0x8C5E36),[0,0.55,0],[1,1,1],[0,0,0],0.01);part(b,new THREE.BoxGeometry(2.2,0.5,0.08),toon(0x8C5E36),[0,0.9,-0.28],[1,1,1],[0,0,0],0.01);for(const x of [-0.95,0.95])part(b,new THREE.BoxGeometry(0.08,0.55,0.5),toon(0x333344),[x,0.27,0],[1,1,1],[0,0,0],0);
  for(let i=-6;i<6;i++)part(S,SPH,toon(0x2E9E5B),[i*9+3,0.5,-3.4],[0.9,0.6,0.6],[0,0,0],0.01)}
// ---------- original dog (big brown, no breed copy) ----------
function makeDog(){const d=new THREE.Group();const B=toon(0x9C6B3E),D=toon(0x5A3B24),K=basic(0x111111);
  part(d,SPH,B,[0,0.62,0],[0.6,0.32,0.3],[0,0,0],0.014);part(d,SPH,toon(0xE9D3A3),[0.25,0.5,0],[0.32,0.2,0.26],[0,0,0],0);
  const neck=new THREE.Group();neck.position.set(0.5,0.8,0);d.add(neck);const head=new THREE.Group();head.position.set(0.18,0.18,0);neck.add(head);
  part(head,SPH,B,[0,0,0],[0.24,0.23,0.23],[0,0,0],0.012);part(head,SPH,B,[0.22,-0.03,0],[0.17,0.1,0.13],[0,0,0],0.01);part(head,SPH,K,[0.38,0.0,0],[0.045,0.04,0.05],[0,0,0],0);
  const jaw=new THREE.Group();jaw.position.set(0.1,-0.1,0);head.add(jaw);part(jaw,SPH,B,[0.13,-0.02,0],[0.15,0.05,0.11],[0,0,0],0.008);part(jaw,SPH,toon(0xE85A6A),[0.12,0.02,0],[0.1,0.02,0.07],[0,0,0],0);
  for(const s of [-1,1]){part(jaw,new THREE.ConeGeometry(0.015,0.05,6),toon(0xffffff),[0.22,0.04,s*0.06],[1,1,1],[0,0,0],0)}
  const ears=[];for(const s of [-1,1]){const e=new THREE.Group();e.position.set(-0.04,0.14,s*0.15);head.add(e);part(e,SPH,D,[0,0.06,0],[0.07,0.13,0.04],[s*0.2,0,0],0.008);ears.push(e);
    part(head,SPH,basic(0xffffff),[0.16,0.07,s*0.09],[0.045,0.05,0.03],[0,0,0],0);part(head,SPH,K,[0.19,0.07,s*0.095],[0.025,0.03,0.02],[0,0,0],0);
    part(head,new THREE.BoxGeometry(0.08,0.015,0.04),D,[0.16,0.13,s*0.09],[1,1,1],[0,0,-s*0.0],0)}
  const legs=[];for(const [x,z] of [[0.34,0.16],[0.34,-0.16],[-0.34,0.16],[-0.34,-0.16]]){const lg=new THREE.Group();lg.position.set(x,0.5,z);d.add(lg);part(lg,cap(0.075,0.32),B,[0,-0.22,0],[1,1,1],[0,0,0],0.008);part(lg,SPH,D,[0.03,-0.46,0],[0.09,0.05,0.08],[0,0,0],0.006);legs.push(lg)}
  const tail=new THREE.Group();tail.position.set(-0.56,0.72,0);d.add(tail);part(tail,cap(0.05,0.34),B,[-0.08,0.16,0],[1,1,1],[0,0,0.5],0.008);
  part(d,new THREE.TorusGeometry(0.17,0.03,8,20),toon(0x2F6BFF),[0.52,0.86,0],[1,1,1],[0,PI/2,0.5],0.004);
  return {d,neck,head,jaw,ears,legs,tail}}
const DOG=makeDog();PK.S.add(DOG.d);
function dogAt(x,z,ry,t,mode,o={}){const D=DOG;D.d.position.set(x,o.y||0,z);D.d.rotation.set(0,ry,o.rear||0);const L=D.legs;
  let jaw=0,ear=0,tail=0.3*Math.sin(t*10),pitch=0,bob=0;
  if(mode==='run'){const s=t*15;L[0].rotation.z=0.9*Math.sin(s);L[1].rotation.z=0.9*Math.sin(s+0.4);L[2].rotation.z=0.9*Math.sin(s+PI);L[3].rotation.z=0.9*Math.sin(s+PI+0.4);bob=0.08*Math.abs(Math.sin(s));ear=-0.6;jaw=0.25;tail=0.5}
  else if(mode==='bark'){L.forEach(l=>l.rotation.z=0);const b=Math.max(0,Math.sin(t*9));jaw=0.5*b;pitch=-0.15*b;ear=0.2}
  else if(mode==='lunge'){L[0].rotation.z=1.1;L[1].rotation.z=1.0;L[2].rotation.z=-0.3;L[3].rotation.z=-0.3;jaw=o.jaw??0.15;ear=-0.4}
  else if(mode==='sniff'){L.forEach(l=>l.rotation.z=0);pitch=0.35+0.05*Math.sin(t*14);ear=-0.3;tail=0.12*Math.sin(t*4)-0.3}
  else {L.forEach(l=>l.rotation.z=0)}
  D.d.position.y+=bob;D.jaw.rotation.z=-jaw;D.neck.rotation.z=-pitch;D.ears.forEach(e=>e.rotation.z=ear);D.tail.rotation.z=tail;D.head.rotation.y=o.yaw||0}
function pkShot(p,l,bgk='day'){PK.cam.position.set(...p);PK.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(PK.S,PK.cam)}
// ---------- 2D ----------
function tree2D(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=6;g.fillStyle='#8C5E36';rr(-18,0,36,110,8);g.fill();g.stroke();g.fillStyle='#3DBA6A';for(const [cx,cy,R] of [[0,-40,70],[-50,0,50],[50,0,50]]){g.beginPath();g.arc(cx,cy,R,0,7);g.fill();g.stroke()}g.restore()}
function speedBars(x,y,k){g.save();g.translate(x,y);panel(0,0,760,300,'rgba(10,12,30,0.9)','#FF4A4A',40);
  txt('DOG',-300,-60,56,{align:'left',sw:12,fill:'#FFB36B'});g.fillStyle='#FFB36B';rr(-150,-90,450*easeOut(k),60,30);g.fill();
  txt('YOU',-300,60,56,{align:'left',sw:12,fill:'#3FF0FF'});g.fillStyle='#3FF0FF';rr(-150,30,220*easeOut(k),60,30);g.fill();g.restore()}
function checklist(x,y,t,ts){g.save();g.translate(x,y);panel(0,0,700,430,'rgba(10,12,30,0.9)','#5BE37A',40);
  const items=['HANDS IN','EYES AWAY','STAY QUIET'];items.forEach((s,i)=>{if(t<ts[i])return;const a=pop(t,ts[i]);g.save();g.translate(0,-120+i*120);g.scale(a,a);check(-230,0,1.0);txt(s,40,4,72,{sw:14});g.restore()});g.restore()}
function stepBadge(n,label,t,t0,t1,col){if(t<t0||t>t1)return;const s=pop(t,t0);g.save();g.translate(W/2,250);g.scale(s,s);panel(0,0,900,170,'rgba(10,12,30,0.88)',col,44);g.fillStyle=col;g.beginPath();g.arc(-350,0,62,0,7);g.fill();txt(String(n),-350,4,88,{fill:'#111',stroke:0});txt(label,60,4,label.length>16?56:66,{fill:'#fff',sw:12});g.restore()}
// ---------- poses ----------
const P0=[-1.4,2.4,12.5],L0=[-1.4,1.2,0];
function openPose(tt){const sw=Math.sin(tt*2*PI/(TT/7));BAGB.visible=true;BAGF.visible=false;
  putGuy(PK.S,0.25,0,0.2,-0.5);P(tt,{expr:'scared',armL:[0.4,0.2],armR:[0.4,-0.2],bendL:0.9,bendR:0.9,headYaw:-0.6+0.1*sw,look:-0.7,jump:0.015*Math.sin(tt*2*PI/(TT/12))});
  dogAt(-3.0,-0.6,0.15,tt,'bark',{})}
window.render=function(t){g.clearRect(0,0,W,H);holder.rotation.set(0,0,0);
  if(t<CU.c1){openPose(t);pkShot(mix(P0,[-1.4,2.3,11.6],ease(seg(t,0.15,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT SHOULD YOU DO',W/2,200,80,{sw:18});txt('IF A DOG',W/2,320,110,{fill:'#FFB36B',sw:22});txt('CHARGES?',W/2,470,160,{fill:'#FFD23F',sw:30});g.restore();
    comic('WOOF!',W*0.24,980,90,t,0.9,{life:0.9,rot:-0.14,fill:'#FFB36B'})}
  else if(t<CU.c2){const u=t-CU.c1;BAGB.visible=true;const gx=0.25+4.2*u;let dx=-3.0+6.0*u;const caught=dx>gx-1.7;dx=Math.min(dx,gx-1.7);
    putGuy(PK.S,gx,0,0.2,PI/2);guy.pose({...run(t),expr:'panic',headYaw:-0.7,look:-0.8});
    dogAt(dx,0.0,0,t,'run');
    pkShot([gx-0.9,2.3,11.5],[gx-0.9,1.1,0]);flash(t,CU.c1,0.15);
    if(u<1.15){const s=pop(t,CU.c1);g.save();g.translate(W/2,380);g.scale(s,s);panel(0,0,640,240,'rgba(10,12,30,0.9)','#FF4A4A',40);cross(-200,0,1.8);txt("DON'T RUN!",70,0,84,{fill:'#FF4A4A',sw:16});g.restore()}
    else{const s=pop(t,CU.c1+1.15);g.save();g.translate(W/2,400);g.scale(s,s);speedBars(0,0,seg(u,1.2,2.2));g.restore()}
    comic('ZOOM',W*0.25,800,90,t,CU.c1+1.4,{life:0.8,rot:-0.12,fill:'#FFB36B'});if(caught)comic('CHASE = GAME!',W/2,780,80,t,CU.c1+3.55,{life:1.1,rot:0.08,fill:'#FF8FB1'});
    pill('WRONG MOVE',W/2,1640,66,'#FF4A4A','#fff',t,CU.c1+0.1,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;BAGB.visible=true;const k=easeOut(seg(u,0,1.6));
    putGuy(PK.S,0,0,0.2,-0.25);P(t,{expr:u<1.4?'scared':'neutral',reachL:[0.16,1.38,0.45],reachR:[-0.16,1.38,0.45],curlL:0.9,curlR:0.9,headYaw:u>1.3?0.75:0.2,look:u>1.3?1:0,headPitch:0.05,jump:0});
    dogAt(lerp(-6,-1.9,k),lerp(-1.0,0.2,k),lerp(0.2,0.05,k),t,k<1?'run':'sniff');
    const cp=mix([1.6,2.2,7.8],[2.2,2.0,6.8],ease(seg(u,0,4)));pkShot(cp,[-1.0,1.15,0.1]);flash(t,CU.c2,0.15);
    stepBadge(1,'FREEZE LIKE A TREE',t,CU.c2+0.05,CU.c2+1.45,'#5BE37A');if(u>0.15&&u<1.45){const s=pop(t,CU.c2+0.15);g.save();g.translate(W*0.14,560);g.scale(s,s);tree2D(0,0,0.7);g.restore()}
    if(u>1.45){const s=pop(t,CU.c2+1.45);g.save();g.translate(W/2,420);g.scale(s,s);checklist(0,0,t,[CU.c2+1.5,CU.c2+2.3,CU.c2+3.15]);g.restore()}
    comic('SNIFF',W*0.25,1060,80,t,CU.c2+2.4,{life:0.9,rot:-0.12,fill:'#9DFF6B'});pill('BORING = SAFE',W/2,1640,66,'#5BE37A','#111',t,CU.c2+1.6,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;BAGB.visible=false;BAGF.visible=true;const lift=easeOut(seg(u,0,0.5));
    BAGF.position.set(0,lerp(1.0,1.28,lift),lerp(0.6,0.88,lift));
    putGuy(PK.S,0,0,0.2,-PI/2);P(t,{expr:u<1.2?'scared':'determined',reachL:[0.33,BAGF.position.y,BAGF.position.z-0.05],reachR:[-0.33,BAGF.position.y,BAGF.position.z-0.05],curlL:1,curlR:1,headPitch:-0.05,jump:u>1.0&&u<1.4?-0.03:0});
    const ln=easeOut(seg(u,0.6,1.1));const shake=u>1.1?0.05*Math.sin(t*30):0;
    dogAt(lerp(-3.2,-1.95,ln)+shake,0.2,0,t,'lunge',{rear:lerp(0,0.55,ln),y:0.05*ln,jaw:u>1.05?0.05:0.45});
    pkShot([-1.0,1.7,7.6],[-1.0,1.2,0.2]);flash(t,CU.c3,0.15);
    stepBadge(2,'BACKPACK SHIELD',t,CU.c3+0.05,CU.c4,'#FFC531');
    comic('CHOMP!',W*0.3,760,110,t,CU.c3+1.1,{life:0.9,rot:-0.12,fill:'#FFC531'});comic('NOT ME!',W*0.72,980,70,t,CU.c3+1.6,{life:0.9,rot:0.12,fill:'#3FF0FF'});
    pill('BAG, JACKET, BIKE — ANYTHING',W/2,1640,56,'#FFC531','#111',t,CU.c3+0.4,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;BAGB.visible=true;BAGF.visible=false;
    putGuy(PK.S,0.2,0.62,0.2,0);holder.rotation.set(0,0.15,PI/2);
    P(t,{expr:'scared',blink:true,reachL:[0.1,1.6,0.36],reachR:[-0.1,1.66,0.34],curlL:0.8,curlR:0.8,legL:[1.5,1.9,0],legR:[1.4,1.9,0],headPitch:0.5});
    dogAt(-2.9,-1.3,0.5,t,'sniff');
    pkShot([-0.8,3.4,7.6],[-1.25,0.55,0.1]);flash(t,CU.c4,0.15);
    stepBadge(3,'CURL UP, COVER NECK',t,CU.c4+0.05,CU.c5,'#3FF0FF');
    if(u>0.4){const s=pop(t,CU.c4+0.4);g.save();g.translate(W/2,520);g.scale(s,s);panel(0,0,700,150,'rgba(10,12,30,0.9)','#3FF0FF',40);txt('PROTECT NECK + FACE',0,4,58,{fill:'#3FF0FF',sw:12});g.restore()}
    pill('THEN GET HELP / CALL 911',W/2,1640,58,'#FF4A4A','#fff',t,CU.c4+0.9,CU.c5)}
  else{const tt=t-TT;openPose(tt);pkShot(P0,L0);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
