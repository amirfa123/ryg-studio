// ===== Why do your fingers go numb in the cold? (body/everyday + winter) =====
const TT=20.55;
const CU={c1:2.64,c2:5.36,c3:10.0,c4:14.15,c5:16.57,c6:18.9};
guy.outfit({beanie:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const per=(t,k)=>Math.sin(t*2*PI*k/TT);
const S=new THREE.Scene();lights(S);S.fog=new THREE.Fog(0x9FB7D9,22,80);
const cam=new THREE.PerspectiveCamera(30,W/H,0.1,300);
part(S,new THREE.PlaneGeometry(300,300),toon(0xF2F6FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);
for(let i=0;i<60;i++)part(S,SPH,toon(0xE3EBFA),[(hash(i)-0.5)*60,0,-4-hash(i*3)*30],[1+hash(i*5)*2,0.25,1+hash(i*7)*1.5],[0,0,0],0);
// path
part(S,new THREE.PlaneGeometry(2.4,200),toon(0xC9D3E6),[3.2,0.01,0],[1,1,1],[-PI/2,0,0],0);
function pine(x,z,s){const G=new THREE.Group();G.position.set(x,0,z);G.scale.setScalar(s);S.add(G);part(G,cap(0.12,0.8),toon(0x6B4426),[0,0.4,0]);for(let k=0;k<3;k++){part(G,new THREE.ConeGeometry(1.1-k*0.28,1.3,9),toon(k%2?0x2E7A52:0x3A8F60),[0,1.2+k*0.75,0],[1,1,1],[0,0,0],0.015);part(G,new THREE.ConeGeometry(0.9-k*0.26,0.45,9),toon(0xFFFFFF),[0,1.75+k*0.75,0],[1,1,1],[0,0,0],0)}return G}
for(let k=0;k<26;k++)pine((hash(k*2.3)-0.5)*44,-6-hash(k*4.1)*18,0.9+hash(k)*0.8);
for(let k=0;k<8;k++)pine(-9-k*3.2,2+hash(k)*4,1.0);
// cabin with door
const CAB=new THREE.Group();CAB.position.set(-0.6,0,-6.2);S.add(CAB);
part(CAB,new THREE.BoxGeometry(6,3.6,5),toon(0x9A5B3A),[0,1.8,0],[1,1,1],[0,0,0],0.02);for(let k=0;k<7;k++)part(CAB,new THREE.BoxGeometry(6.05,0.06,5.05),toon(0x7A4428),[0,0.4+k*0.5,0],[1,1,1],[0,0,0],0);
part(CAB,new THREE.ConeGeometry(4.6,1.8,4),toon(0xFFFFFF),[0,4.5,0],[1,1,0.8],[0,PI/4,0],0.02);
part(CAB,new THREE.BoxGeometry(1.2,2.2,0.15),toon(0x2E6B8A),[0.6,1.1,2.52],[1,1,1],[0,0,0],0.01);part(CAB,SPH,toon(0xFFD23F),[1.0,1.1,2.62],[0.06,0.06,0.06],[0,0,0],0);
const winM=basic(0xFFD98A);part(CAB,new THREE.PlaneGeometry(1.2,0.9),winM,[-1.6,2.0,2.52],[1,1,1],[0,0,0],0);part(CAB,new THREE.BoxGeometry(1.35,0.1,0.1),toon(0xFFFFFF),[-1.6,1.52,2.56],[1,1,1],[0,0,0],0);
// lamp post + bench
const LP=new THREE.Group();LP.position.set(-4.6,0,-2.2);S.add(LP);part(LP,cap(0.06,3.2),toon(0x2A2A35),[0,1.6,0]);part(LP,SPH,basic(0xFFF2B0),[0,3.3,0],[0.22,0.26,0.22],[0,0,0],0);
const BEN=new THREE.Group();BEN.position.set(-2.6,0,-1.0);S.add(BEN);part(BEN,new THREE.BoxGeometry(2.0,0.1,0.55),toon(0x8C5E36),[0,0.55,0],[1,1,1],[0,0,0],0.01);part(BEN,new THREE.BoxGeometry(2.0,0.5,0.08),toon(0x8C5E36),[0,0.88,-0.25],[1,1,1],[0,0,0],0.01);for(const x of [-0.85,0.85])part(BEN,new THREE.BoxGeometry(0.08,0.55,0.5),toon(0x2A2A35),[x,0.27,0]);part(BEN,new THREE.BoxGeometry(2.0,0.08,0.55),toon(0xFFFFFF),[0,0.62,0],[1,1,1],[0,0,0],0);
// snowman (wow / framing)
const SM=new THREE.Group();SM.position.set(4.6,0,-3.2);S.add(SM);part(SM,SPH,toon(0xFFFFFF),[0,0.55,0],[0.6,0.55,0.6],[0,0,0],0.012);part(SM,SPH,toon(0xFFFFFF),[0,1.35,0],[0.42,0.4,0.42],[0,0,0],0.012);part(SM,SPH,toon(0xFFFFFF),[0,1.95,0],[0.3,0.3,0.3],[0,0,0],0.012);part(SM,new THREE.ConeGeometry(0.06,0.3,8),toon(0xFF7A1A),[0,1.95,0.42],[1,1,1],[PI/2,0,0],0);for(const s of [-1,1])part(SM,SPH,basic(0x111111),[s*0.1,2.03,0.27],[0.04,0.04,0.04],[0,0,0],0);
// keys
const KEYS=new THREE.Group();S.add(KEYS);part(KEYS,new THREE.TorusGeometry(0.06,0.012,6,16),toon(0xBFC3CC),[0,0,0],[1,1,1],[0,0,0],0);part(KEYS,new THREE.BoxGeometry(0.03,0.16,0.01),toon(0xFFD23F),[0.02,-0.1,0],[1,1,1],[0,0,0.3],0);part(KEYS,new THREE.BoxGeometry(0.03,0.14,0.01),toon(0xBFC3CC),[-0.03,-0.09,0],[1,1,1],[0,0,-0.3],0);
mkProp('keysH',p=>{part(p,new THREE.TorusGeometry(0.06,0.012,6,16),toon(0xBFC3CC),[0,0,0],[1,1,1],[0,0,0],0);part(p,new THREE.BoxGeometry(0.03,0.16,0.01),toon(0xFFD23F),[0.02,-0.1,0],[1,1,1],[0,0,0.3],0)});
function shot(p,l,fov=30){cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);r.render(S,cam)}
const BGN='linear-gradient(#1B2550 0%,#3B4C8A 50%,#8FA6D6 100%)';
function snow(t){g.save();const n=Math.round(TT*0.5)/TT;for(let i=0;i<110;i++){const ph=(hash(i*1.7)+t*n*(1+(i%3)*1))%1;const x=hash(i)*W+40*Math.sin(t*2*PI*3/TT+i);const y=ph*(H+80)-40;g.globalAlpha=0.85;g.fillStyle='#fff';g.beginPath();g.arc(x,y,3+(i%4)*2,0,7);g.fill()}g.restore()}
function badge(n,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,80,0,7);g.fill();g.stroke();txt(String(n),0,6,110,{fill:'#111',stroke:0});g.restore()}
function stepCard(n,title,sub,col,t,t0,y=300){const s=pop(t,t0);g.save();g.translate(W/2,y);g.scale(s,s);panel(60,0,880,sub?230:190,'rgba(10,12,30,0.92)',col,44);badge(n,-330,0,1.0,col);txt(title,90,sub?-30:0,sub?58:62,{fill:'#fff',sw:12});if(sub)txt(sub,90,52,40,{fill:col,sw:10});g.restore()}
// 2D body map: core warm, hands cold
function bodyMap(x,y,s,t,u){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,640,700,'rgba(10,14,36,0.92)','#3FF0FF',40);
  const hand=(hx,hy)=>{g.fillStyle=`rgb(${lerp(255,90,u)},${lerp(210,170,u)},${lerp(80,255,u)})`;g.beginPath();g.arc(hx,hy,36,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke()};
  g.fillStyle='#2A3260';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(0,-200,70,0,7);g.fill();g.stroke();
  g.beginPath();g.moveTo(-110,-120);g.lineTo(110,-120);g.lineTo(90,140);g.lineTo(-90,140);g.closePath();g.fill();g.stroke();
  g.lineWidth=40;g.lineCap='round';g.strokeStyle='#2A3260';g.beginPath();g.moveTo(-110,-100);g.lineTo(-210,90);g.moveTo(110,-100);g.lineTo(210,90);g.moveTo(-50,140);g.lineTo(-60,290);g.moveTo(50,140);g.lineTo(60,290);g.stroke();
  hand(-215,115);hand(215,115);const gl=0.6+0.4*Math.sin(t*9);g.save();g.globalAlpha=gl;g.fillStyle='#FF4A4A';g.beginPath();g.arc(0,-200,52,0,7);g.fill();g.restore();heart(0,-40,1.0);
  txt('BRAIN',0,-290,36,{fill:'#FF8F8F',sw:8});txt('HEART',0,40,36,{fill:'#FF8F8F',sw:8});
  if(u>0.3){txt('COLD',-215,185,34,{fill:'#7FC8FF',sw:8});txt('COLD',215,185,34,{fill:'#7FC8FF',sw:8})}
  txt('WARM = PRIORITY',0,322,40,{fill:'#FFD23F',sw:9});g.restore()}
function vessel(x,y,s,t,u){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,860,420,'rgba(10,14,36,0.92)','#FF4A4A',40);
  const half=lerp(90,30,u);g.fillStyle='#5A1020';g.beginPath();g.moveTo(-380,-90);g.lineTo(-120,-90);g.quadraticCurveTo(0,-half,120,-90);g.lineTo(380,-90);g.lineTo(380,90);g.lineTo(120,90);g.quadraticCurveTo(0,half,-120,90);g.lineTo(-380,90);g.closePath();g.fill();g.strokeStyle='#FF8FA0';g.lineWidth=10;g.stroke();
  const n=Math.round(lerp(14,4,u));for(let i=0;i<14;i++){if(i>=n)continue;const ph=((t*0.6+i/14)%1);const xx=-380+ph*760;const lim=Math.abs(xx)<120?lerp(90,half,1-Math.abs(xx)/120)-22:68;const yy=Math.sin(i*2.3)*lim;g.fillStyle='#FF3D4D';g.beginPath();g.ellipse(xx,yy,22,16,0,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=4;g.stroke()}
  if(u>0.2){arrow(0,-200,0,-half-12,'#7FC8FF',16);arrow(0,200,0,half+12,'#7FC8FF',16)}
  txt('TO FINGERS',300,-140,34,{fill:'#fff',sw:8});txt(u>0.5?'LESS WARM BLOOD':'BLOOD VESSEL',-180,160,40,{fill:u>0.5?'#7FC8FF':'#FF8FA0',sw:9});g.restore()}
function nerve(x,y,s,t,u){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,860,300,'rgba(10,14,36,0.92)','#FFD23F',40);
  g.strokeStyle='#FFE07A';g.lineWidth=10;g.setLineDash([18,14]);g.beginPath();g.moveTo(-320,40);g.bezierCurveTo(-120,-60,80,120,300,20);g.stroke();g.setLineDash([]);
  txt('FINGER',-330,110,34,{fill:'#7FC8FF',sw:8});txt('BRAIN',300,-60,34,{fill:'#FF8F8F',sw:8});
  const p=clamp(u);const bx=lerp(-320,300,p),by=40-Math.sin(p*PI)*30;g.fillStyle='#FFD23F';g.beginPath();g.arc(bx,by,22,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=5;g.stroke();
  txt('SIGNAL: SLOOOW...',0,-100,46,{fill:'#FFD23F',sw:10});g.restore()}
function hands2(x,y,s,t,u){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,900,520,'rgba(10,14,36,0.92)','#5BE37A',40);
  // mitten
  g.save();g.translate(-210,10);g.fillStyle='#FF6A2B';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-80,140);g.lineTo(-80,-60);g.quadraticCurveTo(-80,-170,10,-170);g.quadraticCurveTo(90,-170,90,-60);g.lineTo(90,140);g.closePath();g.fill();g.stroke();
  g.beginPath();g.ellipse(-110,10,40,70,-0.4,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(-82,110,174,40);g.strokeRect(-82,110,174,40);
  const gl=0.5+0.5*Math.sin(t*7);g.globalAlpha=0.5+0.4*gl;g.fillStyle='#FFD23F';for(let i=0;i<4;i++){g.beginPath();g.arc(-45+i*35,-80,16,0,7);g.fill()}g.restore();
  txt('MITTENS',-210,-210,52,{fill:'#5BE37A',sw:11});if(u>0.3){check(-210,215,0.9)}txt('FINGERS SHARE HEAT',-210,280,0,{});
  // glove
  g.save();g.translate(210,10);g.fillStyle='#5B6CFF';g.strokeStyle='#111';g.lineWidth=8;for(let i=0;i<4;i++){rr(-75+i*40,-170+Math.abs(i-1.5)*14,34,140,17);g.fill();g.stroke()}rr(-80,-50,170,190,30);g.fill();g.stroke();g.beginPath();g.ellipse(-105,20,34,64,-0.4,0,7);g.fill();g.stroke();
  g.fillStyle='#7FC8FF';for(let i=0;i<4;i++){g.beginPath();g.arc(-58+i*40,-150+Math.abs(i-1.5)*14,10,0,7);g.fill()}g.restore();
  txt('GLOVES',210,-210,52,{fill:'#7FC8FF',sw:11});if(u>0.3)cross(210,215,0.8);
  txt('MITTENS TRAP MORE HEAT',0,300,0,{});g.restore()}
const P0=[3.0,2.6,9.6],L0=[-0.2,1.75,-0.2];
function openPose(tt){putGuy(S,-0.2,0,0.0,0.15);holder.position.x+=0.012*per(tt,140);
  P(tt,{expr:'scared',mouth:'teeth',teethGap:0.6,armL:[0.75,0.2],armR:[0.75,-0.2],bendL:1.6,bendR:1.6,curlL:0.9,curlR:0.9,headYaw:0.1,tilt:0.03*per(tt,9)})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();setBG(BGN);KEYS.position.set(0,-5,0);
  if(t<CU.c1){openPose(t);shot(mix(P0,[2.6,2.4,8.4],ease(seg(t,0,CU.c1))),L0);snow(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHY DO YOUR',W/2,210,80,{sw:16});txt('FINGERS',W/2,320,124,{fill:'#7FC8FF',sw:24});txt('GO NUMB?',W/2,445,110,{fill:'#FFD23F',sw:22});g.restore();
    comic('BRRRR!',W*0.7,1150,96,t,1.1,{life:1.3,rot:0.1,fill:'#7FC8FF'})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(S,-2.6,0.55,-0.9,0.25);P(t,{...SIT,expr:u<1.3?'thinking':'determined',armL:[0.6,0.2],armR:[0.6,-0.2],bendL:1.4,bendR:1.4,curlL:1,curlR:1,headYaw:0.2});
    shot(mix([0.9,3.0,10.0],[0.5,2.9,9.2],ease(seg(u,0,2.7))),[-2.4,2.5,-1.0],32);snow(t);flash(t,CU.c1,0.15);
    const s=pop(t,CU.c1+0.1)*0.78;g.save();g.translate(W/2,470);g.scale(s*0.8,s*0.8);bodyMap(0,0,1,t,seg(u,0.8,2.2));g.restore();
    comic('PRIORITY!',W*0.72,1120,80,t,CU.c1+1.4,{life:1.0,rot:0.1,fill:'#FF4A4A'})}
  else if(t<CU.c3){const u=t-CU.c2;putGuy(S,0.4,0,-0.4,0.5);
    P(t,{expr:u<2.4?'confused':'shocked',armR:[1.4,-0.2],bendR:1.5,curlR:lerp(0.1,0.7,seg(u,0,4)),armL:[0.35,0.2],bendL:0.6,curlL:0.4,headYaw:-0.25,headPitch:0.1,look:-0.4});
    shot(mix([3.6,2.4,8.6],[3.2,2.3,7.6],ease(seg(u,0,4.6))),[0.5,2.0,-0.4],32);snow(t);flash(t,CU.c2,0.15);
    const s=pop(t,CU.c2+0.1)*0.82;g.save();g.translate(W/2,430);g.scale(s,s);vessel(0,0,1,t,ease(seg(u,0.4,1.8)));g.restore();
    comic('SQUEEZE!',W*0.3,1150,84,t,CU.c2+0.6,{life:1.1,rot:-0.1,fill:'#FF8FA0'});pill('FINGERS GET COLD',W/2,1650,56,'#7FC8FF','#111',t,CU.c2+2.8,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;const drop=1.9;putGuy(S,1.7,0,-2.5,0.55);
    if(u<drop){props.keysH.visible=true;props.keysH.position.set(0.58,1.15,0.32);P(t,{expr:'angry',armR:[1.0,-0.05],bendR:0.7,curlR:0.6,armL:[0.4,0.2],bendL:0.6,curlL:0.4,headYaw:0})}
    else{const v=u-drop;KEYS.position.set(1.35,Math.max(0.05,1.05-5*v*v),-2.05);KEYS.rotation.set(v*6,v*4,0);P(t,{expr:v<0.5?'shocked':'sad',armR:[0.8,-0.2],bendR:0.9,curlR:0,armL:[0.6,0.2],bendL:1.2,curlL:0,headPitch:0.35,headYaw:0})}
    shot(mix([4.8,2.4,5.6],[4.4,2.3,4.8],ease(seg(u,0,4))),[1.5,1.75,-2.5],34);snow(t);flash(t,CU.c3,0.15);
    const s=pop(t,CU.c3+0.1)*0.8;g.save();g.translate(W/2,330);g.scale(s,s);nerve(0,0,1,t,seg(u,0.3,4.0)*0.75);g.restore();
    comic('CLINK!',W*0.66,1180,84,t,CU.c3+drop+0.25,{life:0.9,rot:0.1,fill:'#FFD23F'});comic('CLUMSY!',W*0.3,1050,90,t,CU.c3+2.9,{life:1.1,rot:-0.1,fill:'#FF4A4A'})}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(S,-0.2,0,0.0,0.3);const k=ease(seg(u,0,0.5));
    P(t,{expr:u<0.8?'determined':'relieved',reachL:k>0.02?[lerp(0.6,-0.36,k),lerp(0.9,1.42,k),lerp(0.1,0.42,k)]:undefined,reachR:k>0.02?[lerp(-0.6,0.36,k),lerp(0.9,1.38,k),lerp(0.1,0.5,k)]:undefined,curlL:1,curlR:1,jump:0.01*Math.sin(u*8)});
    shot([2.4,2.4,7.6],[-0.2,1.75,0],32);snow(t);flash(t,CU.c4,0.15);stepCard(1,'TUCK IN ARMPITS','WARMEST SPOT YOU HAVE','#FFD23F',t,CU.c4+0.05);
    if(u>0.6){g.save();g.globalAlpha=0.8;g.strokeStyle='#FF9A3D';g.lineWidth=10;g.lineCap='round';const cp=proj(new THREE.Vector3(-0.2,2.0,0.3),cam);for(let i=0;i<3;i++){const ox=cp[0]+(i-1)*70,ph=(u*1.2+i/3)%1;g.globalAlpha=1-ph;g.beginPath();for(let k2=0;k2<6;k2++){const yy=cp[1]-ph*120-k2*22;g.lineTo(ox+12*Math.sin(k2*1.5+u*6),yy)}g.stroke()}g.restore()}
    comic('AHHH...',W*0.7,1150,84,t,CU.c4+0.9,{life:1.2,rot:0.1,fill:'#FF9A3D'})}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(S,3.2,0,-0.4,-0.3);P(t,{expr:'happy',armL:[2.3,0.4],armR:[2.3,-0.4],bendL:0.5,bendR:0.5,curlL:1,curlR:1,jump:0.05*Math.abs(Math.sin(u*5))});
    shot([6.6,2.4,8.2],[3.4,1.9,-0.4],32);snow(t);flash(t,CU.c5,0.15);
    const s=pop(t,CU.c5+0.1)*0.8;g.save();g.translate(W/2,420);g.scale(s,s);hands2(0,0,1,t,seg(u,0.6,1.2));g.restore();
    stepCard(2,'MITTENS > GLOVES','','#5BE37A',t,CU.c5+0.9,1690)}
  else{const tt=t-TT;openPose(tt);shot(mix(P0,[2.6,2.4,8.4],ease(seg(tt,0,CU.c1))),L0);snow(t);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
