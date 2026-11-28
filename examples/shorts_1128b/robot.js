// ===== Is it possible to get a real robot arm like in Cyberpunk? (pop culture, #cyberpunk) =====
const TT=20.5;
const CU={c1:3.55,c2:7.0,c3:10.7,c4:12.8,c5:15.4,c6:18.95};
guy.outfit({shades:1,bandana:1});
const CHR=toon(0xC9D2DC),CHR2=toon(0x8D97A6),NEON=basic(0x3FF0FF),NEON2=basic(0xFF3DA6);
// cyber gauntlet on his right forearm (accessory over the sleeve, no deformation)
const GAUNT=new THREE.Group();guy.arms.R.userData.el.add(GAUNT);
part(GAUNT,new THREE.CylinderGeometry(0.118,0.108,0.2,20),CHR,[0,-0.13,0],[1,1,1],[0,0,0],0.008);
for(const y of [-0.06,-0.2])part(GAUNT,new THREE.TorusGeometry(0.115,0.012,8,24),NEON,[0,y,0],[1,1,1],[PI/2,0,0],0);
part(GAUNT,new THREE.BoxGeometry(0.06,0.12,0.03),NEON2,[0,-0.13,0.115],[1,1,1],[0,0,0],0);
// standalone bionic arm prop (forearm + hand with curling fingers)
function makeArm(){const a=new THREE.Group();part(a,new THREE.CylinderGeometry(0.16,0.13,0.9,24),CHR,[0,0.45,0],[1,1,1],[0,0,0],0.01);
  for(const y of [0.2,0.5,0.75])part(a,new THREE.TorusGeometry(0.15,0.015,8,24),NEON,[0,y,0],[1,1,1],[PI/2,0,0],0);
  part(a,new THREE.BoxGeometry(0.06,0.4,0.02),NEON2,[0,0.45,0.15],[1,1,1],[0,0,0],0);
  const palm=new THREE.Group();palm.position.set(0,0.95,0);a.add(palm);part(palm,new THREE.BoxGeometry(0.3,0.3,0.12),CHR,[0,0.12,0],[1,1,1],[0,0,0],0.01);part(palm,SPH,NEON,[0,0.12,0.065],[0.05,0.05,0.01],[0,0,0],0);
  const fingers=[];for(let i=0;i<4;i++){const f1=new THREE.Group();f1.position.set(-0.105+i*0.07,0.27,0);palm.add(f1);part(f1,cap(0.028,0.1),CHR2,[0,0.07,0],[1,1,1],[0,0,0],0.006);
    const f2=new THREE.Group();f2.position.set(0,0.15,0);f1.add(f2);part(f2,cap(0.026,0.07),CHR,[0,0.05,0],[1,1,1],[0,0,0],0.006);part(f2,SPH,NEON,[0,0.11,0.02],[0.018,0.018,0.012],[0,0,0],0);fingers.push([f1,f2])}
  const th=new THREE.Group();th.position.set(0.17,0.1,0.02);th.rotation.z=-0.7;palm.add(th);part(th,cap(0.03,0.1),CHR2,[0,0.08,0],[1,1,1],[0,0,0],0.006);
  a.userData={fingers,th,palm};return a}
function curl(arm,k){for(const [f1,f2] of arm.userData.fingers){f1.rotation.x=k*1.3;f2.rotation.x=k*1.4}arm.userData.th.rotation.x=k*0.9}
// lab set on the stage scene
function labProp(){return stageProp('lab',p=>{part(p,new THREE.PlaneGeometry(40,40),toon(0x203048),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=-10;i<=10;i++){part(p,new THREE.PlaneGeometry(0.03,40),basic(0x2C6E8A),[i*1.2,0.005,0],[1,1,1],[-PI/2,0,0],0);part(p,new THREE.PlaneGeometry(40,0.03),basic(0x2C6E8A),[0,0.005,i*1.2],[1,1,1],[-PI/2,0,0],0)}
  part(p,new THREE.PlaneGeometry(40,12),toon(0x16243A),[0,6,-4],[1,1,1],[0,0,0],0);for(let i=0;i<6;i++)part(p,new THREE.BoxGeometry(1.6,0.9,0.05),basic(i%2?0x1D5F7A:0x3A2A6A),[-5+i*2,3.4+0.6*(i%2),-3.95],[1,1,1],[0,0,0],0);
  const tb=new THREE.Group();tb.position.set(0.95,0,0.2);p.add(tb);part(tb,new THREE.BoxGeometry(1.6,0.1,0.9),toon(0xEDEFF5),[0,0.95,0],[1,1,1],[0,0,0],0.012);for(const [x,z] of [[-0.7,-0.35],[0.7,-0.35],[-0.7,0.35],[0.7,0.35]])part(tb,cap(0.04,0.9),toon(0x8D97A6),[x,0.47,z]);
  part(tb,new THREE.CylinderGeometry(0.22,0.26,0.08,24),toon(0x2A2A35),[0,1.04,0],[1,1,1],[0,0,0],0.008);
  const arm=makeArm();arm.position.set(0,1.08,0);tb.add(arm);p.userData.arm=arm;
  const ball=part(tb,SPH,toon(0xFF7A1A),[0,0,0],[0.11,0.11,0.11],[0,0,0],0.008);p.userData.ball=ball;
  const egg=part(tb,SPH,toon(0xFFF6E6),[0,0,0],[0.085,0.11,0.085],[0,0,0],0.006);p.userData.egg=egg;egg.visible=false})}
function bell2(){const G=scene('gym');if(!G.db){const d=new THREE.Group();G.S.add(d);part(d,cap(0.04,1.5),toon(0xBFC3CC),[0,0,0],[1,1,1],[0,0,PI/2],0);for(const s of [-1,1])for(let k=0;k<3;k++)part(d,new THREE.CylinderGeometry(0.42-k*0.06,0.42-k*0.06,0.1,24),toon(0x2A2A35),[s*(0.5+k*0.11),0,0],[1,1,1],[0,0,PI/2],0.01);G.db=d;
  const lab=canvasTex(256,128);lab.ctx.fillStyle='#FF3DA6';lab.ctx.fillRect(0,0,256,128);lab.ctx.fillStyle='#fff';lab.ctx.font='900 72px Inter';lab.ctx.textAlign='center';lab.ctx.textBaseline='middle';lab.ctx.fillText('500 KG',128,66);lab.tx.needsUpdate=true;
  for(const s of [-1,1])part(d,new THREE.PlaneGeometry(0.55,0.27),new THREE.MeshBasicMaterial({map:lab.tx}),[s*0.5,0,0.3],[1,1,1],[0,0,0],0)}return G.db}
// 2D helpers
function wave(x,y,w,h,t,amp,col){g.save();g.strokeStyle=col;g.lineWidth=7;g.lineJoin='round';g.beginPath();for(let i=0;i<=w;i+=5){const tt=t*6-i/40;const v=amp*(Math.sin(tt*3.1)*0.5+Math.sin(tt*7.3)*0.3+Math.sin(tt*13.7)*0.2)*(hash(Math.floor(tt*4))>0.3?1:0.3);i?g.lineTo(x+i,y-v*h):g.moveTo(x+i,y-v*h)}g.stroke();g.restore()}
function gear(x,y,R,a,col){g.save();g.translate(x,y);g.rotate(a);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=7;g.beginPath();for(let i=0;i<20;i++){const r=i%2?R:R*0.78,an=i/20*PI*2;g.lineTo(Math.cos(an)*r,Math.sin(an)*r)}g.closePath();g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(0,0,R*0.25,0,7);g.fill();g.restore()}
function armDiag(t,x,y,s,kSig,kMot){g.save();g.translate(x,y);g.scale(s,s);
  // upper arm (skin) + muscle
  g.fillStyle='#FFD84A';g.strokeStyle='#111';g.lineWidth=9;rr(-380,-70,330,140,60);g.fill();g.stroke();g.fillStyle='#FF8FA8';g.beginPath();g.ellipse(-215,0,120,48,0,0,7);g.fill();g.stroke();txt('MUSCLE',-215,4,34,{fill:'#111',stroke:0});
  // sensors
  for(const sx of [-280,-150]){g.fillStyle='#3FF0FF';rr(sx-22,-92,44,26,8);g.fill();g.stroke()}
  // bionic forearm
  g.fillStyle='#C9D2DC';rr(-60,-60,300,120,30);g.fill();g.stroke();g.fillStyle='#3FF0FF';g.fillRect(0,-8,180,16);
  gear(110,0,40,t*6*kMot,'#FFD23F');
  // hand
  g.fillStyle='#C9D2DC';rr(240,-55,90,110,20);g.fill();g.stroke();for(let i=0;i<4;i++){g.save();g.translate(330,-42+i*28);g.rotate(kMot*1.2);rr(0,-10,70,20,10);g.fill();g.stroke();g.restore()}
  // signal dot along sensors -> chip
  if(kSig>0&&kSig<1){const px=lerp(-215,90,kSig);g.fillStyle='#FFE14D';g.beginPath();g.arc(px,-110,18,0,7);g.fill();g.stroke()}
  g.restore()}
function openScene(t){const C=scene('city');C.mood('night');C.car.c.visible=false;C.cop.c.visible=false;putGuy(C.S,6,0.18,-3.6,-0.35);
  guy.pose(idle(t,{armR:[0.45,-1.1-0.08*Math.sin(t*2*PI/(TT/6))],bendR:0.9,twistR:0,armL:[0.35,0],mouth:'grin',blink:BLINK(t),headYaw:-0.15,jump:0.012*Math.sin(t*2*PI/(TT/10))}));return C}
const P0=[8.4,1.9,4.2],L0=[6,1.35,-3.6];
window.render=function(t){g.clearRect(0,0,W,H);hideProps();const L=labProp();L.visible=false;GAUNT.visible=true;const G=scene('gym');if(G.db)G.db.visible=false;
  if(t<CU.c1){const C=openScene(t);const k=ease(seg(t,0.3,CU.c1));C.shot(mix(P0,[7.9,1.8,3.0],k),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('IS IT POSSIBLE TO GET',W/2,200,70,{sw:16});txt('A REAL ROBOT ARM',W/2,305,92,{fill:'#3FF0FF',sw:20});txt('LIKE IN CYBERPUNK?',W/2,420,84,{fill:'#FF3DA6',sw:18});g.restore()}
  else if(t<CU.c2){const S=scene('stage');setBG('teal');L.visible=true;GAUNT.visible=false;const A=L.userData.arm;curl(A,0.15+0.1*Math.sin(t*3));L.userData.ball.visible=false;L.userData.egg.visible=false;
    putGuy(S.S,-0.45,0,-0.1,0.5);const pt=t>4.5;guy.pose({armL:[0.35,0],armR:pt?[1.45,0.0]:[0.35,0],bendR:pt?0.15:0,mouth:'o',mouthSize:1.1,wide:true,blink:false,headYaw:0.35,look:0.8});
    S.shot(mix([0.5,2.9,9.6],[0.4,2.8,8.8],seg(t,CU.c1,CU.c2)),[0.25,1.6,0.2]);flash(t,CU.c1,0.15);
    comic('KIND OF!',W*0.3,330,110,t,3.65,{life:1.0,rot:-0.1,fill:'#3FF0FF'});pill('REAL BIONIC ARMS',W/2,1640,66,'#3FF0FF','#111',t,4.9,CU.c2);if(t>6.3)check(W*0.12,1640,0.8*pop(t,6.3));comic('WHOA',W*0.3,600,100,t,5.4,{life:0.9,rot:0.12,fill:'#FFD23F'})}
  else if(t<CU.c3){const S=scene('stage');setBG('blue');L.visible=true;L.userData.arm.visible=false;L.userData.ball.visible=false;L.userData.egg.visible=false;
    putGuy(S.S,0.0,0,0.6,0.2);const flex=seg(t,8.2,8.7)*(1-seg(t,10.0,10.4));guy.pose({armL:[0.3,0],armR:[1.3,0.6*flex],bendR:0.6+1.3*flex,mouth:flex>0.5?'teeth':'smile',teethGap:0.3,blink:BLINK(t),headYaw:0.3,look:0.9,lookY:0.3});
    S.shot(mix([0.9,1.6,5.2],[0.7,1.55,4.6],seg(t,CU.c2,CU.c3)),[0.15,1.95,0.5]);flash(t,CU.c2,0.15);
    panel(W/2,460,960,560,'rgba(8,14,30,0.9)','#3FF0FF');txt('SKIN SENSORS',W/2,230,50,{fill:'#3FF0FF',sw:10});
    armDiag(t,W/2,450,1.0,seg(t,9.3,10.5),0);
    g.save();g.beginPath();rr(W/2-430,560,860,150,20);g.fillStyle='rgba(0,0,0,0.5)';g.fill();g.restore();wave(W/2-410,640,820,55,t,0.25+0.75*seg(t,8.2,8.8)*(1-seg(t,10.0,10.4)),'#FFE14D');
    pill('TINY ELECTRIC SIGNALS',W/2,1640,58,'#FFE14D','#111',t,8.6,CU.c3);comic('BZZT',W*0.78,880,90,t,9.0,{life:0.8,rot:0.12,fill:'#FFE14D'})}
  else if(t<CU.c4){const S=scene('stage');setBG('teal');L.visible=true;const A=L.userData.arm;A.visible=true;const k=easeOut(seg(t,11.3,12.0));curl(A,0.1+0.75*k);L.userData.egg.visible=false;
    const B=L.userData.ball;B.visible=true;B.position.set(0.02,1.08+0.95+0.33,0.13);
    holder.parent&&holder.parent.remove(holder);
    S.shot(mix([3.0,2.5,3.4],[2.7,2.45,3.0],seg(t,CU.c3,CU.c4)),[0.95,2.0,0.2]);flash(t,CU.c3,0.15);
    gear(W*0.2,420,90,t*5,'#FFD23F');gear(W*0.2+120,330,60,-t*7.5,'#FF3DA6');pill('LITTLE MOTORS',W*0.62,400,56,'#FFD23F','#111',t,10.85,CU.c4);comic('GRAB!',W*0.72,1130,110,t,11.9,{life:0.8,rot:-0.1,fill:'#3FF0FF'})}
  else if(t<CU.c5){const S=scene('stage');setBG('pink');L.visible=true;const A=L.userData.arm;A.visible=false;L.userData.ball.visible=false;const E=L.userData.egg;E.visible=true;E.position.set(0.25,1.11,0.42);
    putGuy(S.S,0.95,0,1.22,PI);const r=easeOut(seg(t,12.95,13.7));
    guy.pose({armL:[0.3,0],reachR:[lerp(-0.45,-0.25,r),lerp(1.0,1.2,r),lerp(0.35,0.56,r)],poleR:[-1,-0.5,0.2],mouth:t>14.2?'grin':'o',mouthSize:0.7,blink:false,headPitch:0.25,lookY:-0.6});
    S.shot(mix([-2.5,3.0,-2.9],[-2.2,2.9,-2.5],seg(t,CU.c4,CU.c5)),[0.95,1.6,0.9]);flash(t,CU.c4,0.15);
    if(t>14.0){const hp=proj(new THREE.Vector3(0.95,2.45,1.25),S.cam),ep=proj(new THREE.Vector3(1.2,1.12,0.62),S.cam);const k=(t*1.5)%1;for(let i=0;i<3;i++){const kk=(k+i/3)%1;g.fillStyle='#FF3DA6';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.arc(lerp(ep[0],hp[0],kk),lerp(ep[1],hp[1],kk)-Math.sin(kk*PI)*120,16,0,7);g.fill();g.stroke()}
      heart(hp[0]+130,hp[1]-160,0.8*pop(t,14.6),'#FF3DA6')}
    pill('TOUCH → NERVES → BRAIN',W/2,1640,54,'#FF3DA6','#fff',t,13.9,CU.c5);comic('I FEEL IT!',W*0.5,330,100,t,14.6,{life:0.8,rot:-0.06,fill:'#FFD23F'})}
  else if(t<CU.c6){const G2=scene('gym');const D=bell2();D.visible=true;putGuy(G2.S,0,0,0.4,0);const lift=easeOut(seg(t,16.2,16.9)),fail=t>17.2;
    const hy=fail?lerp(1.35,0.95,easeOut(seg(t,17.2,17.5))):lerp(0.95,1.35,lift);D.position.set(0,hy,1.0);
    guy.pose({reachR:[-0.4,hy,0.6],reachL:[0.4,hy,0.6],poleR:[-1,-0.5,0.3],poleL:[1,-0.5,0.3],mouth:fail?'o':'teeth',mouthSize:1.2,teethGap:0.8,wide:fail,blink:false,headPitch:fail?-0.15:0.05,tilt:fail?0.04*Math.sin(t*40):0});
    const sh=fail&&t<17.7?0.05*Math.sin(t*70):0;G2.shot(mix([1.6+sh,1.9,6.4],[1.3+sh,1.8,5.6],seg(t,CU.c5,CU.c6)),[0,1.45,0.4]);flash(t,CU.c5,0.15);
    comic('SUPER STRENGTH?',W/2,300,84,t,15.5,{life:1.4,rot:-0.05,fill:'#3FF0FF'});
    if(t>17.0){const sp=proj(new THREE.Vector3(-0.45,1.55,0.3),G2.cam),bp=proj(new THREE.Vector3(0,1.05,-0.2),G2.cam),a=pop(t,17.0);g.save();g.globalAlpha=0.85;for(const p of [sp,bp]){const rg=g.createRadialGradient(p[0],p[1],0,p[0],p[1],120*a);rg.addColorStop(0,'rgba(255,40,40,0.95)');rg.addColorStop(1,'rgba(255,40,40,0)');g.fillStyle=rg;g.beginPath();g.arc(p[0],p[1],120*a,0,7);g.fill()}g.restore()}
    pill('ARM: OK',W/2,1600,54,'#5BE37A','#111',t,17.0,CU.c6);pill('SHOULDER + BACK: NOPE',W/2,1730,54,'#FF4A4A','#fff',t,17.4,CU.c6);comic('CRACK!',W*0.72,1130,110,t,17.3,{life:0.8,rot:0.12,fill:'#FF4A4A'})}
  else{const tt=t-TT;const C=openScene(tt);const k=ease(seg(t,CU.c6,TT-0.1));C.shot(mix([9.6,2.2,5.6],P0,k),L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
