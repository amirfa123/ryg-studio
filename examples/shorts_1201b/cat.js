// ===== Could a cat really guard your car, like in GTA 6? (pop culture + GTA 6 / animals) =====
const TT=19.8;
const CU={c1:3.7,c2:8.75,c3:11.3,c4:13.25,c5:16.25,c6:18.0};
guy.outfit({snapforward:1,chain:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const CT=scene('city');CT.car.c.visible=false;CT.S.children.forEach(o=>{if(o.isGroup&&o.position.z>1.5)o.visible=false});
// ---------- original cat ----------
const OR=toon(0xF29A38),ST=toon(0xC96A1E),WH=toon(0xFFF4E0),PK=toon(0xFF9AB0),BK=basic(0x111111);
function makeCat(){const root=new THREE.Group(),F=new THREE.Group(),B=new THREE.Group();root.add(F);root.add(B);
  part(F,SPH,OR,[0.17,0,0],[0.24,0.17,0.17],[0,0,0],0.008);part(F,SPH,WH,[0.26,-0.04,0],[0.13,0.12,0.13],[0,0,0],0);
  const hd=new THREE.Group();hd.position.set(0.42,0.12,0);F.add(hd);part(hd,SPH,OR,[0,0,0],[0.15,0.13,0.15],[0,0,0],0.008);part(hd,SPH,WH,[0.1,-0.04,0],[0.07,0.05,0.09],[0,0,0],0);part(hd,SPH,PK,[0.145,-0.01,0],[0.02,0.015,0.025],[0,0,0],0);
  const eyeM=[];for(const s of [-1,1]){part(hd,new THREE.ConeGeometry(0.05,0.1,4),OR,[0.01,0.13,s*0.08],[1,1,1],[s*0.25,0,0],0.006);part(hd,new THREE.ConeGeometry(0.03,0.06,4),PK,[0.03,0.125,s*0.08],[1,1,1],[s*0.25,0,0],0);
    eyeM.push(part(hd,SPH,basic(0x9BE36B),[0.115,0.035,s*0.055],[0.03,0.035,0.03],[0,0,0],0.004));part(hd,SPH,BK,[0.135,0.035,s*0.058],[0.012,0.028,0.012],[0,0,0],0);
    for(let k=0;k<2;k++)part(hd,cap(0.003,0.12),basic(0xffffff),[0.13,-0.02+k*0.02,s*0.1],[1,1,1],[PI/2-s*(0.1-k*0.15),0,0],0)}
  const mouthO=part(hd,SPH,toon(0x5A1A22),[0.15,-0.05,0],[0.02,0.03,0.035],[0,0,0],0);mouthO.visible=false;
  part(hd,SPH,ST,[-0.02,0.1,0],[0.08,0.03,0.04],[0,0,0],0);
  const legs=[];const mkLeg=(par,x,z)=>{const l=new THREE.Group();l.position.set(x,-0.08,z);par.add(l);part(l,cap(0.045,0.16),OR,[0,-0.1,0]);part(l,SPH,WH,[0.02,-0.2,0],[0.055,0.035,0.05],[0,0,0],0.004);legs.push(l);return l};
  const fl=[mkLeg(F,0.24,0.08),mkLeg(F,0.24,-0.08)];
  part(B,SPH,OR,[-0.17,0,0],[0.24,0.17,0.17],[0,0,0],0.008);for(let k=0;k<3;k++)part(B,SPH,ST,[-0.08-k*0.12,0.13,0],[0.035,0.06,0.13],[0,0,0],0);part(F,SPH,ST,[0.12,0.13,0],[0.035,0.06,0.13],[0,0,0],0);
  // bristle fur spikes along the back (visible when puffed)
  const spikes=new THREE.Group();root.add(spikes);for(let k=0;k<9;k++){const x=-0.36+k*0.09;part(spikes,new THREE.ConeGeometry(0.035,0.1,5),OR,[x,0.17,0],[1,1,1],[0,0,0],0.004)}spikes.visible=false;
  const bl=[mkLeg(B,-0.26,0.08),mkLeg(B,-0.26,-0.08)];
  const tail=new THREE.Group();tail.position.set(-0.38,0.05,0);B.add(tail);const tsegs=[];let par=tail;for(let k=0;k<5;k++){const s=new THREE.Group();s.position.set(k?-0.09:0,0,0);par.add(s);part(s,cap(0.035,0.08),k===4?ST:OR,[-0.045,0,0],[1,1,1],[0,0,PI/2]);tsegs.push(s);par=s}
  return {root,F,B,hd,fl,bl,tsegs,spikes,mouthO,eyeM,
    pose(o={}){F.rotation.set(0,0,o.bend||0);B.rotation.set(0,0,-(o.bend||0));const ft=o.tuckF||0,bt=o.tuckB||0;fl.forEach(l=>l.rotation.z=o.fLeg!==undefined?o.fLeg:ft*1.2);bl.forEach(l=>l.rotation.z=o.bLeg!==undefined?o.bLeg:-bt*1.0);
      const sw=o.tail||0;tsegs.forEach((s,i)=>{s.rotation.z=(o.tailUp!==undefined?o.tailUp:0.35);s.rotation.y=sw*(0.2+i*0.05)});hd.rotation.set(0,o.headYaw||0,o.headTilt||0);
      spikes.visible=!!o.spikes;spikes.position.y=-0.03;mouthO.visible=!!o.hiss;eyeM.forEach(e=>e.scale.y=o.sleep?0.004:(o.hiss?0.02:0.035))}}}
const CAT=makeCat();CT.S.add(CAT.root);
// ---------- car (original, parked angled toward camera) ----------
const CAR=makeCar(0x7B4BFF);CT.S.add(CAR.c);const CX=10,CZ=1.6,CRY=-0.55;CAR.c.position.set(CX,0,CZ);CAR.c.rotation.y=CRY;CAR.c.updateMatrixWorld(true);
const HOOD=CAR.c.localToWorld(new THREE.Vector3(1.25,1.0,0));const GRILL=CAR.c.localToWorld(new THREE.Vector3(2.1,0.55,0));
// territory ring + paw prints
const RING=part(CT.S,new THREE.RingGeometry(4.6,4.9,64),basic(0xFFD23F,{transparent:true,opacity:0.9,side:THREE.DoubleSide}),[CX,0.05,CZ],[1,1,1],[-PI/2,0,0],0);RING.visible=false;
// snow layer on car (winter scene)
const SNOW=new THREE.Group();CAR.c.add(SNOW);part(SNOW,new THREE.BoxGeometry(1.3,0.06,1.6),toon(0xF4F8FF),[1.35,1.02,0],[1,1,1],[0,0,0.12],0.02);part(SNOW,new THREE.BoxGeometry(1.0,0.06,1.6),toon(0xF4F8FF),[-1.45,1.05,0],[1,1,1],[0,0,-0.06],0.02);SNOW.visible=false;
const SNOWG=part(CT.S,new THREE.PlaneGeometry(60,14),toon(0xE6EEF8),[CX,0.03,1.0],[1,1,1],[-PI/2,0,0],0);SNOWG.visible=false;
function catAt(p,ry,s=1.25,o={}){CAT.root.position.set(p.x,p.y+0.31*s*(o.lift??1),p.z);CAT.root.rotation.set(o.rx||0,ry,o.rz||0);CAT.root.scale.setScalar(s);CAT.pose(o)}
function upLocal(v){holder.updateMatrixWorld(true);return guy.up.worldToLocal(v.clone()).toArray()}
function faceY(from,to){return Math.atan2(to.x-from.x,to.z-from.z)}
function ctShot(p,l,bgk='night'){CT.cam.position.set(...p);CT.cam.lookAt(...l);CT.mood(bgk==='night'?'night':'sunset');setBG(bgk);r.setClearColor(0,0);r.render(CT.S,CT.cam)}
// ---------- 2D ----------
function snowfall(t,a=1){g.save();g.globalAlpha=a;g.fillStyle='#fff';for(let i=0;i<90;i++){const x=(hash(i*3.1)*W+Math.sin(t*1.3+i)*30)%W,y=((hash(i*7.7)*H+t*(120+hash(i)*120))%H);g.beginPath();g.arc(x,y,3+hash(i*2)*6,0,7);g.fill()}g.restore()}
function heatWaves(x,y,t,a){g.save();g.globalAlpha=a;g.lineWidth=10;g.lineCap='round';for(let k=-2;k<=2;k++){g.strokeStyle=k%2?'#FF8A3D':'#FFD23F';g.beginPath();for(let i=0;i<=20;i++){const yy=y-i*14-((t*120)%40);const xx=x+k*60+Math.sin(i*0.6+t*6+k)*14;i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}g.restore()}
function engineCut(x,y,s,t,catIn){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,700,420,'rgba(10,12,30,0.92)','#3FF0FF',40);
  g.strokeStyle='#3FF0FF';g.lineWidth=8;g.lineJoin='round';g.beginPath();g.moveTo(-300,90);g.lineTo(-300,10);g.lineTo(-170,-10);g.lineTo(-90,-90);g.lineTo(110,-90);g.lineTo(180,-20);g.lineTo(300,-5);g.lineTo(300,90);g.closePath();g.stroke();
  for(const wx of [-190,190]){g.beginPath();g.arc(wx,95,52,0,7);g.fillStyle='#1B1B26';g.fill();g.stroke()}
  g.fillStyle='rgba(255,138,61,0.35)';rr(170,-10,120,90,14);g.fill();g.strokeStyle='#FF8A3D';g.lineWidth=6;g.stroke();txt('ENGINE',230,-50,30,{fill:'#FF8A3D',sw:8});
  if(catIn){g.save();g.translate(225,40);g.scale(0.42,0.42);cat2D(0,0,1,0);g.restore();txt('z',275+Math.sin(t*3)*8,-10-((t*40)%40),40,{fill:'#fff',sw:8})}
  txt('WARM = CAT BED',0,-150,54,{fill:'#FFD23F',sw:12});g.restore()}
function cat2D(x,y,s,angry=0){g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.strokeStyle='#111';g.lineWidth=6;g.fillStyle='#F29A38';
  g.beginPath();g.ellipse(-20,20,70,44,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-86,10);g.quadraticCurveTo(-140,-30+angry*-30,-110,-70-angry*20);g.lineWidth=16;g.strokeStyle='#111';g.stroke();g.lineWidth=8;g.strokeStyle='#F29A38';g.stroke();g.lineWidth=6;g.strokeStyle='#111';
  g.beginPath();g.arc(50,-20,46,0,7);g.fill();g.stroke();for(const s2 of [-1,1]){g.beginPath();g.moveTo(50+s2*14,-58);g.lineTo(50+s2*40,-80);g.lineTo(50+s2*42,-40);g.fill();g.stroke()}
  for(const s2 of [-1,1]){g.fillStyle='#9BE36B';g.beginPath();g.ellipse(50+s2*18,-24,9,angry?5:11,0,0,7);g.fill();g.stroke();g.fillStyle='#111';g.fillRect(50+s2*18-2,-32,4,16)}
  if(angry){g.fillStyle='#fff';g.beginPath();g.moveTo(40,0);g.lineTo(44,14);g.lineTo(48,0);g.moveTo(52,0);g.lineTo(56,14);g.lineTo(60,0);g.fill()}g.fillStyle='#FF9AB0';g.beginPath();g.arc(50,-6,5,0,7);g.fill();g.restore()}
function puffPanel(x,y,s,k){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,760,360,'rgba(10,12,30,0.9)','#FF8A3D',40);
  g.save();g.translate(-200,40);g.scale(1.1,1.1);cat2D(0,0,1,0);g.restore();txt('NORMAL',-200,-130,44,{sw:10});
  txt('→',0,30,90,{fill:'#FFD23F',sw:14});
  const sc=lerp(1.1,1.8,easeOut(k));g.save();g.translate(220,40);g.scale(sc,sc);g.strokeStyle='#F29A38';g.lineWidth=5;for(let i=0;i<26;i++){const a=i/26*PI*2;g.beginPath();g.moveTo(-10+Math.cos(a)*70,20+Math.sin(a)*45);g.lineTo(-10+Math.cos(a)*88,20+Math.sin(a)*58);g.stroke()}cat2D(0,0,1,1);g.restore();txt('PUFFED',220,-130,44,{fill:'#FF8A3D',sw:10});g.restore()}
function territoryMap(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,640,520,'rgba(10,12,30,0.9)','#FFD23F',40);
  g.setLineDash([18,14]);g.strokeStyle='#FFD23F';g.lineWidth=8;g.beginPath();g.arc(0,20,190,0,7);g.stroke();g.setLineDash([]);
  for(let i=0;i<10;i++){const a=i/10*PI*2+t*0.6;const px=Math.cos(a)*150,py=20+Math.sin(a)*150;g.fillStyle='#FFB36B';g.beginPath();g.ellipse(px,py,12,10,0,0,7);g.fill();for(let k=0;k<3;k++){g.beginPath();g.arc(px-10+k*10,py-14,5,0,7);g.fill()}}
  g.fillStyle='#7B4BFF';g.strokeStyle='#111';g.lineWidth=6;rr(-60,-10,120,70,16);g.fill();g.stroke();txt('MY SPOT',0,-215,56,{fill:'#FFD23F',sw:12});g.restore()}
// ---------- poses ----------
const GPOS=new THREE.Vector3(12.75,0,2.95);
const P0=[11.9,2.7,13.8],L0=[11.95,1.3,2.6];
function openPose(tt){const sw=Math.sin(tt*2*PI/(TT/6));
  catAt(HOOD,-1.0,1.25,{tail:0.8*Math.sin(tt*2*PI/(TT/8)),headYaw:0.25*sw,tailUp:0.5});
  putGuy(CT.S,GPOS.x,0,GPOS.z,faceY(GPOS,HOOD)+0.35);
  P(tt,{expr:'thinking',armL:[0.35,0.1],bendL:0.6,armR:[0.5,-0.4],bendR:1.4,curlR:0.9,headYaw:-0.15+0.12*sw,headPitch:-0.05,jump:0.012*Math.sin(tt*2*PI/(TT/10))})}
window.render=function(t){g.clearRect(0,0,W,H);CAT.root.visible=true;RING.visible=false;SNOW.visible=false;SNOWG.visible=false;
  if(t<CU.c1){openPose(t);ctShot(mix(P0,[11.9,2.5,12.6],ease(seg(t,0.2,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('COULD A CAT',W/2,200,96,{sw:20});txt('GUARD',W/2,340,170,{fill:'#FF8A3D',sw:30});txt('YOUR CAR?',W/2,490,120,{fill:'#FFD23F',sw:24});g.restore();
    pill('LIKE IN GTA 6',W/2,1640,66,'#FF3DA6','#fff',t,1.9,CU.c1-0.05);comic('?!',W*0.2,860,110,t,1.2,{life:1.0,rot:-0.12,fill:'#3FF0FF'})}
  else if(t<CU.c2){const u=t-CU.c1;const k=easeOut(seg(u,1.6,2.4));const hissing=u>3.3;
    catAt(HOOD,lerp(-1.0,-1.25,ease(seg(u,0,1.2))),lerp(1.25,1.75,k),{bend:-0.38*k,fLeg:-0.15*k,bLeg:0.15*k,tailUp:lerp(0.35,1.2,k),tail:0.15*Math.sin(u*20)*k,spikes:k>0.3,hiss:hissing||(u>1.6&&u<2.4),headYaw:0.5*k,lift:1+0.08*k});
    const back=easeOut(seg(u,3.4,3.9));const gp=GPOS.clone().add(new THREE.Vector3(0.9,0,1.0).multiplyScalar(back));
    putGuy(CT.S,gp.x,0,gp.z,faceY(gp,HOOD));
    P(t,u<3.4?{expr:u<1.6?'neutral':'shocked',armL:[0.4,0.2],armR:[0.4,-0.2],bendL:0.7,bendR:0.7,headPitch:-0.05}:{expr:'scared',armL:[2.2,0.5],armR:[2.2,-0.5],bendL:1.2,bendR:1.2,curlL:0,curlR:0,jump:0.25*Math.sin(PI*seg(u,3.4,3.9)),tilt:-0.08});
    const cp=[lerp(9.0,9.5,ease(seg(u,0,2))),2.3,lerp(9.4,8.6,ease(seg(u,0,2)))];ctShot(cp,[HOOD.x+0.25,1.45,HOOD.z]);flash(t,CU.c1,0.15);
    if(u>0.1&&u<1.55){const s=pop(t,CU.c1+0.1);g.save();g.translate(W/2,330);g.scale(s,s);panel(0,0,760,170,'rgba(10,12,30,0.9)','#FFD23F',44);txt('CATS = TERRITORIAL',0,6,70,{fill:'#FFD23F',sw:14});g.restore()}
    if(u>1.6&&u<4.95){const s=pop(t,CU.c1+1.6);g.save();g.translate(W/2,400);g.scale(s,s);puffPanel(0,0,1,seg(u,1.7,2.6));g.restore()}
    comic('HSSSS!',W*0.27,880,110,t,CU.c1+3.45,{life:1.2,rot:-0.14,fill:'#FF4A4A'});comic('2× BIGGER',W*0.74,1080,70,t,CU.c1+4.1,{life:0.9,rot:0.1,fill:'#FFD23F'});
    pill('PUFF • ARCH • HISS',W/2,1640,64,'#FF8A3D','#111',t,CU.c1+1.6,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;RING.visible=true;RING.material.opacity=0.6+0.4*Math.sin(t*8);
    catAt(HOOD,-0.6,1.35,{tail:0.6*Math.sin(t*3),tailUp:0.6,headYaw:0.3*Math.sin(t*2)});
    const gp=new THREE.Vector3(CX+3.6,0,CZ+4.2);putGuy(CT.S,gp.x,0,gp.z,faceY(gp,HOOD));P(t,{expr:'confused',armL:[0.5,0.3],armR:[1.3,-0.6],bendR:1.5,curlR:0,headRoll:0.15});
    const k=ease(seg(u,0,2.4));ctShot([lerp(CX+5,CX+3,k),lerp(14,16,k),lerp(14,10,k)],[CX,0.5,CZ+1]);flash(t,CU.c2,0.15);
    if(u>0.15){const s=pop(t,CU.c2+0.15);g.save();g.translate(W/2,420);g.scale(s,s);territoryMap(0,0,0.95,t);g.restore()}
    if(u>1.55){const s=pop(t,CU.c2+1.55);g.save();g.translate(W*0.5,830);g.scale(s,s);panel(0,0,620,130,'rgba(10,12,30,0.9)','#FF4A4A',40);txt('YOUR CAR?',-60,4,62,{sw:12});cross(200,4,0.9);g.restore()}
    pill('GUARDING ITS SPOT',W/2,1640,64,'#FFD23F','#111',t,CU.c2+0.1,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;
    catAt(HOOD,-1.1,1.35,{tuckF:1,tuckB:1,lift:0.45,tail:0.3*Math.sin(t*1.5),tailUp:0.1,sleep:u>0.8,headTilt:-0.15});
    const gp=new THREE.Vector3(12.5,0,3.0);putGuy(CT.S,gp.x,0,gp.z,faceY(gp,HOOD)+0.3);P(t,{expr:'happy',armL:[0.6,0.3],armR:[0.6,-0.3],bendL:1.5,bendR:1.5,reachL:[0.18,1.15,0.5],reachR:[-0.18,1.15,0.5],headRoll:0.12*Math.sin(t*2)});
    ctShot([HOOD.x+0.2,2.4,HOOD.z+5.6],[HOOD.x+0.6,1.25,HOOD.z],'night');flash(t,CU.c3,0.15);
    const hp=proj(HOOD.clone().add(new THREE.Vector3(0,0.3,0)),CT.cam);heatWaves(hp[0],hp[1]-40,t,0.8);
    if(u>0.2){const s=pop(t,CU.c3+0.2);g.save();g.translate(W/2,380);g.scale(s,s);panel(0,0,700,190,'rgba(10,12,30,0.9)','#FF8A3D',44);txt('WARM HOOD',0,-25,84,{fill:'#FF8A3D',sw:16});txt('= FREE HEATER',0,55,50,{sw:12});g.restore()}
    comic('PURRR',W*0.24,980,90,t,CU.c3+0.9,{life:1.0,rot:-0.12,fill:'#FFB36B'});pill('THEY JUST LOVE THE HEAT',W/2,1640,58,'#FF8A3D','#111',t,CU.c3+0.1,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;SNOW.visible=true;SNOWG.visible=true;CAT.root.visible=false;
    const gp=CAR.c.localToWorld(new THREE.Vector3(1.3,0,1.42));putGuy(CT.S,gp.x,0,gp.z,faceY(gp,HOOD));
    const knock=(u>0.9&&u<2.6)?Math.abs(Math.sin((u-0.9)*PI*3.2)):0;const tgt=CAR.c.localToWorld(new THREE.Vector3(1.3,1.04+0.22*knock,0.72));
    P(t,{expr:u<0.9?'thinking':'determined',armL:[0.4,0.2],bendL:0.6,reachR:u>0.6?upLocal(tgt):undefined,curlR:1,headPitch:0.25});
    ctShot([15.2,2.6,9.9],[11.0,1.15,2.9],'linear-gradient(#1B2A55,#4A6FA8 60%,#9FB8DA)');snowfall(t,0.9);flash(t,CU.c4,0.15);
    if(u>0.1){const s=pop(t,CU.c4+0.1);g.save();g.translate(W/2,300);g.scale(s,s);panel(0,0,760,170,'rgba(10,12,30,0.9)','#3FF0FF',44);txt('❄ WINTER RULE ❄',0,6,66,{fill:'#3FF0FF',sw:12});g.restore()}
    comic('KNOCK',W*0.3,800,100,t,CU.c4+0.95,{life:0.5,rot:-0.12,fill:'#FFD23F'});comic('KNOCK!',W*0.7,700,100,t,CU.c4+1.55,{life:0.6,rot:0.12,fill:'#FFD23F'});
    pill('KNOCK BEFORE YOU START',W/2,1640,60,'#3FF0FF','#111',t,CU.c4+0.4,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;SNOW.visible=true;SNOWG.visible=true;CAT.root.visible=true;
    const gp=CAR.c.localToWorld(new THREE.Vector3(1.3,0,1.42));putGuy(CT.S,gp.x,0,gp.z,faceY(gp,HOOD)+0.4);
    const j=seg(u,0.55,1.25);const dir=new THREE.Vector3(Math.cos(CRY),0,-Math.sin(CRY));const cp=GRILL.clone().add(dir.clone().multiplyScalar(lerp(0,1.9,j)));cp.y=Math.max(0,0.25+2.2*j-2.6*j*j);
    if(u<0.55)CAT.root.visible=false;else catAt(cp,CRY,1.2,{fLeg:-0.9,bLeg:0.9,tailUp:1.0,hiss:true,lift:0.6});
    P(t,u<0.55?{expr:'neutral',armL:[0.4,0.2],armR:[0.4,-0.2]}:u<1.3?{expr:'shocked',armL:[2.0,0.4],armR:[2.0,-0.4],bendL:1.0,bendR:1.0,curlL:0,curlR:0,jump:0.2*Math.sin(PI*seg(u,0.55,1.0))}:{expr:'relieved',armL:[0.5,0.2],armR:[0.5,-0.2],bendL:0.9,bendR:0.9});
    ctShot([15.6,2.4,10.2],[11.6,1.0,3.1],'linear-gradient(#1B2A55,#4A6FA8 60%,#9FB8DA)');snowfall(t,0.9);flash(t,CU.c5,0.15);
    if(u<0.6||u>1.2){const s=pop(t,CU.c5+(u<0.6?0:1.2));g.save();g.translate(W/2,380);g.scale(s,s);engineCut(0,0,1,t,true);g.restore()}
    comic('MEOW!',W*0.68,860,110,t,CU.c5+0.6,{life:0.8,rot:0.12,fill:'#FF8A3D'});pill('ONE MIGHT BE NAPPING INSIDE',W/2,1640,54,'#FF8A3D','#111',t,CU.c5+0.05,CU.c6)}
  else{const tt=t-TT;openPose(tt);ctShot(P0,L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
