// ===== What should you do if someone faints right in front of you? (useful scenario) =====
const TT=16.1;
const CU={c1:3.0,c2:5.1,c3:7.8,c4:11.65,c5:14.4};
guy.outfit({snapforward:1,capColor:0xFF8A3D});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF',BLU='#3FA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- school hallway set ----------
const HL=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(60,40),toon(0xD9D4C7),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=-12;i<12;i++)part(S,new THREE.PlaneGeometry(0.04,40),toon(0xB9B3A5),[i*1.0,0.003,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=-12;i<12;i++)part(S,new THREE.PlaneGeometry(60,0.04),toon(0xB9B3A5),[0,0.003,i*1.0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(60,10),toon(0xF2E6C8),[0,5,-4.2],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(60,0.25,0.1),toon(0x2C5DA8),[0,0.12,-4.12],[1,1,1],[0,0,0],0);
  const lk=[0x2FB5A8,0x2FB5A8,0x3FA8FF];for(let i=-14;i<14;i++){const c=lk[(i+14)%3];const L=new THREE.Group();L.position.set(i*0.72,0,-3.95);S.add(L);
    part(L,new THREE.BoxGeometry(0.68,2.3,0.4),toon(c),[0,1.35,0],[1,1,1],[0,0,0],0.012);for(let k=0;k<3;k++)part(L,new THREE.BoxGeometry(0.4,0.04,0.02),toon(0x1D6E66),[0,2.2+k*0.08,0.21],[1,1,1],[0,0,0],0);part(L,new THREE.BoxGeometry(0.06,0.18,0.03),toon(0xDDDDDD),[0.22,1.4,0.21],[1,1,1],[0,0,0],0)}
  // notice board + clock
  part(S,new THREE.BoxGeometry(2.2,1.0,0.06),toon(0xC9A27A),[-6,3.4,-4.15],[1,1,1],[0,0,0],0.01);
  part(S,new THREE.CylinderGeometry(0.32,0.32,0.06,24),toon(0xffffff),[2.5,3.6,-4.12],[1,1,1],[PI/2,0,0],0.01);
  // backpack on the floor (used for the legs)
  const bp=new THREE.Group();o.bp=bp;S.add(bp);part(bp,new THREE.BoxGeometry(0.62,0.34,0.42),toon(0xE84A5F),[0,0.17,0],[1,1,1],[0,0,0],0.012);part(bp,new THREE.BoxGeometry(0.4,0.18,0.06),toon(0xB8283C),[0,0.16,0.23],[1,1,1],[0,0,0],0.006);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,120);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('#F2E6C8');r.render(o.S,o.cam)};return o})();
// ---------- the friend (original simple classmate) ----------
const FO=new THREE.Group();HL.S.add(FO);FO.position.set(0.35,0,0.2);
const FR=new THREE.Group();FO.add(FR);
const SKIN=toon(0xC98E62),HOOD=toon(0x7B5BFF),JEAN=toon(0x2C4A8A);
const LEGS=new THREE.Group();LEGS.position.set(0,0.85,-0.05);FR.add(LEGS);
for(const s of [-1,1]){part(LEGS,cap(0.12,0.55),JEAN,[s*0.14,-0.4,0]);part(LEGS,new THREE.BoxGeometry(0.2,0.14,0.32),toon(0xFFFFFF),[s*0.14,-0.79,0.06],[1,1,1],[0,0,0],0.008)}
part(FR,cap(0.3,0.5),HOOD,[0,1.2,0],[1,1,0.72]);
part(FR,new THREE.BoxGeometry(0.5,0.05,0.3),toon(0x5A3FC9),[0,0.95,0],[1,1,1],[0,0,0],0);
const BELT=part(FR,new THREE.BoxGeometry(0.1,0.08,0.05),basic(0xFFD23F),[0,0.95,0.2],[1,1,1],[0,0,0],0);
const FARM=[];for(const s of [-1,1]){const a=new THREE.Group();a.position.set(s*0.36,1.48,0);FR.add(a);part(a,cap(0.09,0.5),HOOD,[0,-0.32,0]);part(a,SPH,SKIN,[0,-0.66,0],[0.1,0.1,0.1],[0,0,0],0.006);a.rotation.z=s*0.12;FARM.push(a)}
const HEAD=new THREE.Group();HEAD.position.set(0,1.86,0);FR.add(HEAD);
part(HEAD,SPH,SKIN,[0,0,0],[0.27,0.29,0.27],[0,0,0],0.012);part(HEAD,SPH,toon(0x1E1410),[0,0.13,-0.03],[0.28,0.19,0.27],[0,0,0],0.01);
const FEYE=[];for(const s of [-1,1])FEYE.push(part(HEAD,SPH,basic(0x111111),[s*0.09,0.02,0.25],[0.035,0.05,0.02],[0,0,0],0));
const FMO=part(HEAD,new THREE.TorusGeometry(0.06,0.015,8,16,PI),toon(0x6A2020),[0,-0.1,0.25],[1,1,1],[0,0,PI],0);
function friend(fall,o={}){// fall 0 standing -> 1 lying on back (head toward -z)
  FR.rotation.set(-PI/2*fall+(o.lift||0),0,(o.sway||0));FR.position.set(0,0.27*Math.min(1,fall*1.0),0);
  LEGS.rotation.x=-(o.legs||0);const closed=fall>0.35||o.closed;FEYE.forEach(e=>e.scale.y=closed?0.006:0.05);FMO.visible=!closed;
  FARM.forEach((a,i)=>{a.rotation.z=(i?1:-1)*(0.12+(o.arms||0))})}
// ---------- 2D helpers ----------
function step(n,a,b,t,t0,t1,col){if(t<t0||t>t1)return;const k=easeOut(seg(t,t0,t0+0.25))*(1-seg(t,t1-0.15,t1)),s=0.85+0.15*backOut(seg(t,t0,t0+0.3));g.save();g.globalAlpha=k;g.translate(W/2,320);g.scale(s,s);
  panel(0,0,960,230,'rgba(10,12,25,0.92)',col,40);g.fillStyle=col;g.beginPath();g.arc(-380,0,72,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.stroke();txt(String(n),-380,4,96,{fill:'#111',stroke:0});
  txt(a,90,-48,50,{fill:'#fff',stroke:0});txt(b,90,38,Math.min(70,1100/b.length),{fill:col,stroke:0});g.restore()}
function bigX(x,y,s,t,t0){if(t<t0)return;const k=pop(t,t0,0.25);g.save();g.translate(x,y);g.scale(k*s,k*s);g.rotate(-0.08);cross(0,0,4.2);g.restore()}
function stopwatch(x,y,R,f,t){g.save();g.translate(x,y);g.fillStyle='#22222C';rr(-30,-R-50,60,40,10);g.fill();g.fillStyle='#FFF8E8';g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();
  g.fillStyle='rgba(255,74,74,0.85)';g.beginPath();g.moveTo(0,0);g.arc(0,0,R-14,-PI/2,-PI/2+PI*2*f);g.closePath();g.fill();
  g.strokeStyle='#111';g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(-PI/2+PI*2*f)*(R-30),Math.sin(-PI/2+PI*2*f)*(R-30));g.stroke();
  txt(Math.round(60*f)+' s',0,R+60,64,{fill:YEL,sw:14});g.restore()}
function collarIcon(x,y,s,k){g.save();g.translate(x,y);g.scale(s,s);
  g.fillStyle='#7B5BFF';g.strokeStyle='#111';g.lineWidth=10;rr(-150,-40,300,240,40);g.fill();g.stroke();
  // belt that loosens
  g.fillStyle='#3A2A20';rr(-160,110,320,50,12);g.fill();g.stroke();const bx=lerp(0,40,k);g.fillStyle='#FFD23F';rr(-40+bx,100,80,70,10);g.fill();g.stroke();
  for(const sd of [-1,1]){g.save();g.translate(sd*(180+40*k),135);g.scale(sd,1);arrowMini();g.restore()}
  // collar
  g.fillStyle='#fff';for(const sd of [-1,1]){g.beginPath();g.moveTo(0,-40);g.lineTo(sd*(90+20*k),-40);g.lineTo(sd*30,40);g.closePath();g.fill();g.stroke()}
  g.restore()}
function arrowMini(){g.fillStyle=GRN;g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.moveTo(0,-26);g.lineTo(40,0);g.lineTo(0,26);g.closePath();g.fill();g.stroke()}
// phone in right hand (911 scene)
const PH=new THREE.Group();guy.arms.R.userData.hd.add(PH);PH.position.set(0,-0.15,0.04);PH.rotation.set(-PI/2,0,0);
part(PH,new THREE.BoxGeometry(0.16,0.3,0.03),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.006);part(PH,new THREE.PlaneGeometry(0.13,0.25),basic(0x3FF0FF),[0,0,0.017],[1,1,1],[0,0,0],0);
function toUp(obj,l){obj.updateWorldMatrix(true,true);const v=obj.localToWorld(new THREE.Vector3(...l));guy.up.updateWorldMatrix(true,false);return guy.up.worldToLocal(v).toArray()}
// ---------- staging ----------
function openShot(tt){HL.bp.visible=false;putGuy(HL.S,-1.05,0,-0.5,0.55);
  const f=easeOut(seg(tt,0.55,1.15));friend(f,{sway:0.06*Math.sin(tt*5)*(1-f)*(tt>0?1:0.4),arms:0.5*f});
  const sh=seg(tt,0.9,1.2);P(tt,{expr:sh>0?'shocked':'happy',mouth:sh>0?'o':'smile',mouthSize:1.2,wide:sh>0,armL:[lerp(0.35,1.3,sh),lerp(0,0.6,sh)],armR:[lerp(0.35,1.3,sh),lerp(0,0.6,sh)],bendL:lerp(0.4,1.4,sh),bendR:lerp(0.4,1.4,sh),curlL:0.2,curlR:0.2,headYaw:lerp(0.2,0.55,sh),headPitch:0.15*sh,jump:0.01*Math.sin(tt*2.4)});
  HL.shot(mix([3.0,3.3,7.9],[3.3,3.5,7.3],ease(seg(tt,0,CU.c1))),[-0.35,1.05,-0.7])}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);PH.visible=false;HL.bp.visible=false;BELT.visible=true;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('SOMEONE',W/2,200,96,{sw:18});txt('FAINTS',W/2,330,170,{fill:YEL,sw:30});txt('IN FRONT OF YOU?!',W/2,460,76,{fill:'#fff',sw:16});g.restore();
    comic('THUD!',W*0.72,900,110,t,1.15,{life:1.2,rot:0.12,fill:RED})}
  else if(t<CU.c2){const v=t-CU.c1;putGuy(HL.S,-0.55,0,-1.15,PI/2);
    const yank=ease(seg(v,1.1,1.45))*(1-ease(seg(v,1.62,1.82)));const shake=v<1.1?Math.sin(v*30):0;
    friend(1-0.28*yank,{sway:0.04*shake,arms:0.5});
    const base={expr:'panic',legL:[0,1.57,0],legR:[0,1.57,0],sitY:-0.32,headPitch:0.4};P(t,base);
    const tL=toUp(FR,[-0.2,1.38,0.22]),tR=toUp(FR,[-0.14,1.02,0.22]);
    P(t,{...base,reachL:tL,reachR:tR,poleL:[1,-0.4,0],poleR:[-1,-0.4,0],curlL:0.6,curlR:0.6});
    HL.shot([3.9,2.5,2.6],[-0.15,0.55,-1.0]);flash(t,CU.c1,0.15);
    pill(v<1.1?'SHAKE THEM?':'YANK THEM UP?',W/2,330,64,v<1.1?ORG:YEL,'#111',t,CU.c1,CU.c2);
    comic('SHAKE SHAKE',W*0.5,620,70,t,CU.c1+0.15,{life:0.9,rot:-0.06,fill:'#fff'});comic('BONK',W*0.68,820,90,t,CU.c1+1.8,{life:0.6,rot:0.1,fill:YEL});
    bigX(W/2,860,1.0,t,CU.c1+1.75);txtA('NOPE!',W/2,1150,110,seg(t,CU.c1+1.8,CU.c1+1.95),{fill:RED,sw:20})}
  else if(t<CU.c3){const v=t-CU.c2;putGuy(HL.S,-0.75,0,-1.05,PI/2);friend(1,{arms:0.25*ease(seg(v,0,0.8))+0.25});
    P(t,{expr:'determined',legL:[0,1.57,0],legR:[0,1.57,0],sitY:-0.32,armR:[1.0,0.9],bendR:0.3,curlR:0.0,twistR:0.4,armL:[0.4,0.2],bendL:1.2,curlL:0.8,headPitch:0.45,headYaw:-0.1});
    HL.shot(mix([2.8,7.6,3.6],[2.5,7.2,3.2],ease(seg(v,0,2.6))),[-0.35,0,-0.85]);flash(t,CU.c2,0.15);
    step(1,'LAY THEM FLAT','ON THEIR BACK',t,CU.c2,CU.c3,GRN);if(v>1.2)check(W*0.82,700,1.3*pop(t,CU.c2+1.2),GRN);comic('GENTLY',W*0.25,760,70,t,CU.c2+0.6,{life:1.2,rot:-0.1,fill:CYAN})}
  else if(t<CU.c4){const v=t-CU.c3;HL.bp.visible=true;HL.bp.position.set(0.35,0,0.05);putGuy(HL.S,-0.55,0,-0.25,PI/2);
    const lg=ease(seg(v,0.3,1.1));friend(1,{legs:0.42*lg,arms:0.5});BELT.visible=v<2.4;
    const base={expr:v<2.2?'thinking':'relieved',legL:[0,1.57,0],legR:[0,1.57,0],sitY:-0.32,headPitch:0.35};P(t,base);
    const ho=v<2.2?{reachL:toUp(LEGS,[-0.14,-0.55,0.1]),reachR:toUp(LEGS,[-0.14,-0.3,0.1]),poleL:[1,-0.4,0],poleR:[-1,-0.4,0],curlL:0.6,curlR:0.6}:{armL:[0.5,0.3],armR:[1.2,0.7],bendR:0.4,curlR:0.0,twistR:0.4,bendL:1.3};
    P(t,{...base,...ho});
    HL.shot([6.4,2.6,4.4],[-0.3,0.75,-0.6]);flash(t,CU.c3,0.15);
    step(2,v<2.1?'RAISE THEIR LEGS':'LOOSEN',v<2.1?'ABOUT 1 FOOT (30 cm)':'TIGHT CLOTHES',t,CU.c3,CU.c4,BLU);
    if(v>0.9&&v<2.2){const k=pop(t,CU.c3+0.9);g.save();g.translate(W*0.86,780);g.scale(k,k);g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=6;rr(-30,-150,60,300,10);g.fill();g.stroke();for(let i=0;i<7;i++){g.fillStyle='#111';g.fillRect(-30,-140+i*42,24,6)}txt('1 FT',0,200,52,{fill:YEL,sw:10});g.restore()}
    if(v>1.2&&v<2.2){arrow(W*0.3,1060,W*0.75,1060,PINK,22);txtA('BLOOD BACK TO THE BRAIN',W*0.5,1160,44,seg(v,1.3,1.5),{fill:'#fff',sw:10})}
    if(v>2.2)collarIcon(W*0.74,820,0.75*pop(t,CU.c3+2.2),ease(seg(v,2.6,3.2)))}
  else if(t<CU.c5){const v=t-CU.c4;const S=scene('stage');setBG('red');putGuy(S.S,0,0,0,0.15);PH.visible=true;
    P(t,{expr:v<1.2?'scared':'determined',reachR:[-0.42,1.86,0.12],poleR:[-1,-0.3,-0.3],curlR:0.85,armL:[0.9,0.4],bendL:1.5,curlL:v<1.2?1:0.1,headYaw:0.15,headRoll:-0.12,jump:0.01*Math.sin(t*3)});
    S.shot(mix([0,1.9,7.0],[0,1.9,6.2],ease(seg(v,0,2.7))),[0,1.55,0]);flash(t,CU.c4,0.15);
    if(v<1.3){stopwatch(W*0.76,640,120,easeOut(seg(v,0,1.2)),t);txtA('NOT AWAKE IN 1 MIN?',W/2,300,64,seg(v,0,0.2),{fill:'#fff',sw:14})}
    else{const k=pop(t,CU.c4+1.3);g.save();g.translate(W/2,420);g.scale(k,k);panel(0,0,760,260,'#FF4A4A','#111',60);txt('CALL 911',0,6,150,{fill:'#fff',sw:24});g.restore();
      for(let i=0;i<3;i++){const p=((v*1.5+i/3)%1);g.strokeStyle=`rgba(255,255,255,${1-p})`;g.lineWidth=10;g.beginPath();g.arc(W*0.36,900,60+p*160,-0.9,0.9);g.stroke()}}
    comic('RING RING',W*0.72,800,64,t,CU.c4+1.6,{life:1.0,rot:0.1,fill:YEL})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
