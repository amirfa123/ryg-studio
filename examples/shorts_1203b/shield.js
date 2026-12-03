// ===== Could a real shield stop a bullet, like Captain America's? (pop culture, Avengers: Doomsday) =====
const TT=16.8;
const CU={c1:3.85,c2:7.5,c3:9.75,c4:13.35,c5:15.15};
guy.outfit({bandana:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---- test lab scene ----
const S=new THREE.Scene();lights(S);const cam=new THREE.PerspectiveCamera(30,W/H,0.1,200);
part(S,new THREE.PlaneGeometry(60,40),toon(0x5D6577),[0,0,0],[1,1,1],[-PI/2,0,0],0);
for(let i=-10;i<=10;i++)part(S,new THREE.PlaneGeometry(0.05,40),toon(0x4D5466),[i*2,0.005,0],[1,1,1],[-PI/2,0,0],0);
part(S,new THREE.PlaneGeometry(60,14),toon(0x2C3A55),[0,7,-4.5],[1,1,1],[0,0,0],0);
const hz=canvasTex(512,64);{const c=hz.ctx;c.fillStyle='#FFD23F';c.fillRect(0,0,512,64);c.fillStyle='#1d1d24';for(let x=-64;x<560;x+=64){c.beginPath();c.moveTo(x,64);c.lineTo(x+32,64);c.lineTo(x+64,0);c.lineTo(x+32,0);c.closePath();c.fill()}hz.tx.wrapS=THREE.RepeatWrapping;hz.tx.repeat.set(24,1);hz.tx.needsUpdate=true}
part(S,new THREE.PlaneGeometry(60,0.6),new THREE.MeshBasicMaterial({map:hz.tx}),[0,0.3,-4.48],[1,1,1],[0,0,0],0);
const sg=canvasTex(512,160);{const c=sg.ctx;c.fillStyle='#10131F';c.fillRect(0,0,512,160);c.strokeStyle='#3FF0FF';c.lineWidth=10;c.strokeRect(8,8,496,144);c.fillStyle='#3FF0FF';c.font='900 92px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText('TEST LAB',256,84);sg.tx.needsUpdate=true}
part(S,new THREE.PlaneGeometry(3.2,1.0),new THREE.MeshBasicMaterial({map:sg.tx}),[-6.5,2.6,-4.45],[1,1,1],[0,0,0],0);
const tg=canvasTex(256,256);{const c=tg.ctx;c.fillStyle='#F4F0E6';c.fillRect(0,0,256,256);for(let k=5;k>0;k--){c.fillStyle=k%2?'#1d1d24':'#F4F0E6';c.beginPath();c.arc(128,128,k*22,0,7);c.fill()}tg.tx.needsUpdate=true}
for(const x of [9.5,12.5])part(S,new THREE.PlaneGeometry(1.4,1.4),new THREE.MeshBasicMaterial({map:tg.tx}),[x,3.2,-4.45],[1,1,1],[0,0,0],0);
for(let i=-4;i<5;i++)part(S,new THREE.BoxGeometry(1.6,0.08,0.4),basic(0xEAF6FF),[i*4,9.5,-2],[1,1,1],[0,0,0],0);
// sandbag wall behind test area
for(let i=0;i<7;i++)for(let j=0;j<3;j++)part(S,SPH,toon(0xB59A6A),[-7.6+i*0.72+(j%2)*0.36,0.22+j*0.36,-3.4],[0.38,0.2,0.3],[0,0,0],0.01);
// round shield prop (plain, no design)
mkProp('rshield',p=>{part(p,new THREE.CylinderGeometry(0.46,0.46,0.07,40),toon(0xC9CED8),[0,0,0],[1,1,1],[PI/2,0,0],0.012);part(p,new THREE.TorusGeometry(0.46,0.035,10,40),toon(0xFFD23F),[0,0,0],[1,1,1],[0,0,0],0);part(p,new THREE.CylinderGeometry(0.2,0.2,0.08,30),toon(0xAEB4C0),[0,0,0.01],[1,1,1],[PI/2,0,0],0)});
// police ballistic shield prop (held)
function buildPS(p){const K=toon(0x1d1d24);part(p,new THREE.BoxGeometry(0.95,1.45,0.08),K,[0,0,0],[1,1,1],[0,0,0],0.02);part(p,new THREE.BoxGeometry(0.5,0.16,0.09),new THREE.MeshToonMaterial({color:0x8FE3FF,transparent:true,opacity:0.75,gradientMap:GM}),[0,0.5,0.005],[1,1,1],[0,0,0],0);part(p,new THREE.BoxGeometry(0.97,0.06,0.1),toon(0xFFD23F),[0,-0.2,0],[1,1,1],[0,0,0],0)}
mkProp('pshield',buildPS);
// police shield on stand
const PS=new THREE.Group();PS.position.set(-4.2,0,0);S.add(PS);{const s=new THREE.Group();s.position.set(0,1.0,0);PS.add(s);buildPS(s);s.scale.setScalar(1.25);part(PS,new THREE.BoxGeometry(1.2,0.1,0.6),toon(0x3A3F4E),[0,0.05,0.2],[1,1,1],[0,0,0],0.01);part(PS,new THREE.BoxGeometry(0.1,0.5,0.1),toon(0x3A3F4E),[0,0.3,-0.12],[1,1,1],[0.5,0,0],0)}
// balance scale
const BAL=new THREE.Group();BAL.position.set(4.6,0,0);S.add(BAL);part(BAL,new THREE.ConeGeometry(0.4,1.2,4),toon(0x3FA9FF),[0,0.6,0],[1,1,1],[0,PI/4,0],0.01);
const BEAM=new THREE.Group();BEAM.position.set(0,1.25,0);BAL.add(BEAM);part(BEAM,new THREE.BoxGeometry(3.6,0.12,0.4),toon(0xF2F2F2),[0,0,0],[1,1,1],[0,0,0],0.01);
const panL=new THREE.Group(),panR=new THREE.Group();panL.position.set(-1.6,0,0);panR.position.set(1.6,0,0);BEAM.add(panL);BEAM.add(panR);
for(const pn of [panL,panR])part(pn,new THREE.CylinderGeometry(0.55,0.5,0.08,24),toon(0xD7DCE5),[0,0.1,0],[1,1,1],[0,0,0],0.008);
const ps2=new THREE.Group();ps2.position.set(0,0.88,0);ps2.rotation.set(0,0.3,0);panL.add(ps2);buildPS(ps2);ps2.scale.setScalar(1.0);
part(panR,SPH,toon(0x2B2F8A),[0,0.42,0],[0.32,0.32,0.32],[0,0,0],0.012);for(const [x,y] of [[-0.08,0.62],[0.06,0.64],[0,0.54]])part(panR,SPH,basic(0x111111),[x,y,0.2],[0.04,0.04,0.04],[0,0,0],0);
// baseball
const BB=new THREE.Group();S.add(BB);part(BB,SPH,toon(0xF8F6EE),[0,0,0],[0.12,0.12,0.12],[0,0,0],0.006);part(BB,new THREE.TorusGeometry(0.1,0.012,6,20),toon(0xE23B3B),[0,0,0],[1,1,1],[0.3,0.6,0],0);
function shot(p,l,fov=30,bgk='blue'){cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);setBG(bgk);r.render(S,cam)}
function holdR(t,o={}){props.rshield.visible=true;props.rshield.position.set(0.42,1.2,0.72);props.rshield.rotation.set(0,0.35,0);return {reachL:[0.62,1.2,0.6],reachR:[-0.1,1.05,0.72],curlL:1,curlR:1,...o}}
function holdP(t,o={}){props.pshield.visible=true;props.pshield.position.set(0,1.05,0.82);props.pshield.rotation.set(0,0,0);return {reachL:[0.44,1.05,0.74],reachR:[-0.44,1.05,0.74],curlL:1,curlR:1,...o}}
// 2D
function bulletIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#D98A2B';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(-40,-18);g.lineTo(10,-18);g.quadraticCurveTo(48,-18,52,0);g.quadraticCurveTo(48,18,10,18);g.lineTo(-40,18);g.closePath();g.fill();g.stroke();g.fillStyle='#B8B8B8';g.fillRect(-40,-18,22,36);g.strokeRect(-40,-18,22,36);g.restore()}
function ballIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#F8F6EE';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.arc(0,0,48,0,7);g.fill();g.stroke();g.strokeStyle='#E23B3B';g.lineWidth=5;g.beginPath();g.arc(-62,0,40,-0.8,0.8);g.stroke();g.beginPath();g.arc(62,0,40,PI-0.8,PI+0.8);g.stroke();g.restore()}
function layers(x,y,u,t){g.save();g.translate(x,y);panel(0,0,860,400,'rgba(10,12,30,0.92)','#3FF0FF',40);txt('LAYERS OF KEVLAR',0,-150,52,{fill:'#3FF0FF',sw:10});
  for(let i=0;i<9;i++){g.fillStyle=i%2?'#E8C547':'#C9A93A';g.fillRect(40+i*26,-100,24,220)}g.strokeStyle='#111';g.lineWidth=6;g.strokeRect(40,-100,234,220);
  const stop=40+Math.min(4,Math.floor(u*6))*26;const bx=lerp(-360,stop-40,easeOut(seg(u,0,0.35)));bulletIcon(bx,10,1.3);
  if(u>0.35){for(let k=0;k<6;k++){const a=k/6*PI*2+t*2;g.strokeStyle='#FFD23F';g.lineWidth=6;g.beginPath();g.moveTo(stop+Math.cos(a)*30,10+Math.sin(a)*30);g.lineTo(stop+Math.cos(a)*(46+10*Math.sin(t*20)),10+Math.sin(a)*(46+10*Math.sin(t*20)));g.stroke()}}
  if(u>0.55)check(330,10,1.0);g.restore()}
function eqPanel(x,y,a){g.save();g.translate(x,y);g.globalAlpha=Math.min(1,a);panel(0,0,900,330,'rgba(10,12,30,0.92)','#FFD23F',40);bulletIcon(-250,-10,1.6);txt('BULLET HIT',-250,100,40,{fill:'#fff',sw:9});txt('≈',0,-10,130,{fill:'#FFD23F',sw:18});ballIcon(250,-10,1.0);txt('TOSSED BASEBALL',250,100,40,{fill:'#fff',sw:9});txt('SAME PUSH',0,-130,46,{fill:'#FFD23F',sw:10});g.restore()}
const P0=[3.4,2.0,8.6],L0=[0,1.55,0];
function openPose(tt){hideProps();putGuy(S,0,0,0,0.25);const b=Math.sin(tt*2*PI*3/TT);P(tt,{...holdR(tt),expr:'determined',jump:0.015*b,legL:[0.15,0.1,0.05],legR:[-0.15,0.1,-0.05],headYaw:0.1});BB.visible=false;BEAM.rotation.z=0}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();
  if(t<CU.c1){openPose(t);shot(mix(P0,[2.6,1.9,7.4],ease(seg(t,0,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('COULD A REAL SHIELD',W/2,200,78,{sw:16});txt('STOP A BULLET?',W/2,320,108,{fill:'#FFD23F',sw:22});txt("LIKE CAPTAIN AMERICA'S",W/2,435,58,{fill:'#3FF0FF',sw:13});g.restore();
    comic('HERO MODE',W*0.28,1150,76,t,1.7,{life:1.3,rot:-0.08,fill:'#3FF0FF'})}
  else if(t<CU.c2){const u=t-CU.c1;BB.visible=false;putGuy(S,-2.7,0,0.4,-0.5);P(t,{expr:u<1.6?'thinking':'excited',reachR:[-0.55,1.45,0.45],curlR:0.2,armL:[0.4,0.1],bendL:0.8,headYaw:-0.4});
    shot(mix([-2.0,2.3,12.5],[-2.3,2.2,11.2],ease(seg(u,0,3.6))),[-3.4,1.9,0]);flash(t,CU.c1,0.15);
    const s=pop(t,CU.c1+0.1);g.save();g.translate(W/2,400);g.scale(s*0.95,s*0.95);layers(0,0,seg(u,0.8,2.6),t);g.restore();
    comic('THUNK!',W*0.7,1150,96,t,CU.c1+1.4,{life:1.0,rot:0.1,fill:'#FFD23F'});pill('STOPS HANDGUN BULLETS',W/2,1640,58,'#5BE37A','#111',t,CU.c1+2.0,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;BB.visible=false;const tilt=lerp(0,0.22,backOut(seg(u,0.5,1.3)));BEAM.rotation.z=tilt;panL.rotation.z=-tilt;panR.rotation.z=-tilt;
    putGuy(S,4.6,0,-1.3,0);P(t,{expr:u<0.9?'confused':'shocked',mouth:u>0.9?'o':undefined,mouthSize:1.1,reachR:[-0.55,1.55,0.35],curlR:0.2,armL:[0.5,0.2],bendL:1.2,curlL:0.4,headYaw:-0.35});
    shot([4.6,2.8,15.5],[4.6,2.0,0]);flash(t,CU.c2,0.15);
    {const a=proj(new THREE.Vector3(4.6-1.6,2.6,0),cam),b=proj(new THREE.Vector3(4.6+1.6,2.0,0),cam);txt('SHIELD',a[0]+40,a[1]-40,56,{fill:'#fff',sw:12});txt('BOWLING BALL',b[0]-40,b[1]-40,48,{fill:'#fff',sw:12})}
    comic('CLUNK!',W*0.3,1150,96,t,CU.c2+0.9,{life:0.9,rot:-0.1,fill:'#FF7A1A'});pill('HEAVIER THAN A BOWLING BALL',W/2,1640,54,'#FFD23F','#111',t,CU.c2+0.6,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;BEAM.rotation.z=0;const tb=1.0;const k=seg(u,tb,tb+0.55);
    putGuy(S,0,0,0,0.45);const hitk=u>tb+0.55?Math.exp(-(u-tb-0.55)*8)*Math.sin((u-tb-0.55)*30):0;
    P(t,{...holdP(t),expr:u<tb+0.6?'scared':u<tb+1.4?'confused':'smug',tilt:0.04*hitk,legL:[0.2,0.15,0],legR:[-0.25,0.2,0]});
    BB.visible=true;const hp=new THREE.Vector3(0.1,1.2,0.95).applyAxisAngle(new THREE.Vector3(0,1,0),0.45);
    if(u<tb+0.55){BB.position.set(lerp(6,hp.x,k),lerp(1.4,hp.y,k)+1.2*Math.sin(k*PI),lerp(3,hp.z,k));BB.rotation.set(u*9,u*7,0)}else{const v=u-tb-0.55;BB.position.set(hp.x+1.6*v,Math.max(0.12,hp.y+2*v-5*v*v),hp.z+1.2*v);BB.rotation.set(u*9,u*7,0)}
    shot(mix([3.6,2.1,8.4],[3.0,2.0,7.6],ease(seg(u,0,3.6))),[0.3,1.45,0.3]);flash(t,CU.c3,0.15);
    const a=easeOut(seg(u,1.7,2.0));if(a>0){const s=0.8+0.2*backOut(seg(u,1.7,2.0));g.save();g.translate(W/2,400);g.scale(s,s);eqPanel(0,0,a);g.restore()}
    comic('BONK!',W*0.62,1050,100,t,CU.c3+tb+0.55,{life:0.9,rot:0.12,fill:'#fff'})}
  else if(t<CU.c5){const u=t-CU.c4;BB.visible=false;const movie=u<0.95;
    if(movie){const v=easeOut(seg(u,0.05,0.75));putGuy(S,lerp(0,-3.2,v),Math.sin(v*PI)*1.2,lerp(0,-1.2,v),0.45);holder.rotation.set(-0.9*v,0.45,0.25*v);
      P(t,{...holdP(t),expr:'panic',mouth:'o',mouthSize:1.4,legL:[0.9,0.3,0],legR:[0.6,0.5,0]});shot([3.0,2.2,9.5],[-1.2,1.5,0],30,'pink');
      g.save();g.globalAlpha=0.9;txt('MOVIES:',W/2,330,96,{fill:'#FF4A4A',sw:20});g.restore();comic('WHOOOSH!',W*0.35,1100,90,t,CU.c4+0.1,{life:0.8,rot:-0.1,fill:'#fff'})}
    else{putGuy(S,0,0,0,0.45);P(t,{...holdP(t),expr:'smug',mouth:'grin',headYaw:0.15});shot([3.0,2.0,7.6],[0.3,1.45,0.3]);
      txt('REALITY:',W/2,330,96,{fill:'#5BE37A',sw:20});txt('NOBODY GOES FLYING',W/2,450,64,{fill:'#fff',sw:14});check(W*0.82,330,1.0)}
    flash(t,CU.c4,0.12);flash(t,CU.c4+0.95,0.12)}
  else{const tt=t-TT;openPose(tt);shot(P0,L0);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
