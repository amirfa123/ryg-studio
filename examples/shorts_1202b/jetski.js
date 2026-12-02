// ===== How fast can a real jet ski go, like in GTA 6? (pop culture + GTA 6) =====
const TT=17.85;
const CU={c1:3.85,c2:6.81,c3:8.41,c4:10.67,c5:13.26,c6:16.19};
guy.outfit({snapback:1,chain:1,shades:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const K=scene('keys');K.car.c.visible=true;
const SKY='linear-gradient(#2A0E5A 0%,#7B2B8F 30%,#FF5E8A 60%,#FFB36B 82%,#FFD58A 100%)';
function kShot(p,l,fov=30){K.cam.fov=fov;K.cam.updateProjectionMatrix();setBG(SKY);r.setClearColor(0,0);K.shot(p,l)}
// ---------- jet ski (faces +x) ----------
const JS=new THREE.Group();K.S.add(JS);const JSS=1.3;JS.scale.setScalar(JSS);
{const H=toon(0xFF3D7F),H2=toon(0x1E1F2A),Wt=toon(0xF4F4F8),Y=toon(0x3FF0FF);
  part(JS,new THREE.BoxGeometry(2.3,0.42,1.0),H,[-0.15,0.22,0],[1,1,1],[0,0,0],0.05);
  part(JS,new THREE.ConeGeometry(0.5,1.0,4),H,[1.45,0.24,0],[1,0.42,1.0],[PI/4,0,-PI/2],0.03);
  part(JS,new THREE.BoxGeometry(2.4,0.1,1.04),Wt,[-0.1,0.06,0],[1,1,1],[0,0,0],0.02);
  part(JS,new THREE.BoxGeometry(2.0,0.06,1.02),Y,[-0.2,0.36,0],[1,1,1],[0,0,0],0);
  part(JS,new THREE.BoxGeometry(1.1,0.22,0.46),H2,[-0.45,0.56,0],[1,1,1],[0,0,0],0.06);// seat
  part(JS,new THREE.BoxGeometry(0.7,0.32,0.8),H,[0.55,0.55,0],[1,1,1],[0,0,-0.35],0.06);// console
  part(JS,new THREE.BoxGeometry(0.22,0.14,0.5),toon(0x7FD3FF),[0.72,0.74,0],[1,1,1],[0,0,-0.6],0.02);
  part(JS,cap(0.04,0.28),H2,[0.42,0.8,0],[1,1,1],[0,0,0.35]);
  part(JS,cap(0.03,0.62),H2,[0.36,0.95,0],[1,1,1],[PI/2,0,0]);
  for(const z of [-0.33,0.33])part(JS,cap(0.045,0.12),toon(0x111111),[0.36,0.95,z],[1,1,1],[PI/2,0,0]);
  for(const z of [-0.42,0.42])part(JS,new THREE.BoxGeometry(0.9,0.05,0.18),H2,[-0.35,0.36,z],[1,1,1],[0,0,0],0.01);// footwells
}
const SEATP=[-0.45,0.36,0];
// wake + spray (3D, simple)
const WAKE=[];for(let i=0;i<10;i++){const m=part(K.S,new THREE.PlaneGeometry(1.4,0.18),basic(0xFFFFFF),[0,0.03,0],[1,1,1],[-PI/2,0,0],0);WAKE.push(m)}
function wake(on,sp){WAKE.forEach((m,i)=>{m.visible=on;const k=i/9;m.position.set(JS.position.x-1.5-i*0.9,0.03,JS.position.z+((i%2)?1:-1)*(0.4+k*1.2));m.rotation.z=((i%2)?1:-1)*0.35;m.scale.set(1+k,1,1)})}
// wave ramp
const WAVE=new THREE.Group();K.S.add(WAVE);WAVE.visible=false;
{const sh=new THREE.Shape();sh.moveTo(-3,0);sh.quadraticCurveTo(-0.8,0.2,0.2,1.3);sh.quadraticCurveTo(0.6,1.6,1.1,1.2);sh.quadraticCurveTo(1.8,0.4,3,0);sh.lineTo(-3,0);
  const geo=new THREE.ExtrudeGeometry(sh,{depth:6,bevelEnabled:false});geo.translate(0,0,-3);const m=new THREE.Mesh(geo,toon(0x2EC4C9));WAVE.add(m);
  part(WAVE,new THREE.BoxGeometry(0.9,0.12,6.05),basic(0xE8FBFF),[0.6,1.42,0],[1,1,1],[0,0,-0.15],0)}
// life vest on the guy
mkProp('vest',p=>{part(p,SPH,toon(0xFF7A1A),[0,1.18,0.02],[0.56,0.43,0.51],[0,0,0],0.016);for(const y of [1.02,1.25])part(p,SPH,toon(0x1E1F2A),[0,y,0.02],[0.565,0.035,0.515],[0,0,0],0);part(p,new THREE.BoxGeometry(0.06,0.5,0.04),toon(0xFFD23F),[0,1.2,0.53],[1,1,1],[0,0,0],0)});
function rideGuy(t,o={}){putGuy(K.S,0,0,0,0);JS.add(holder);holder.position.set(...SEATP);holder.rotation.set(0,PI/2,0);holder.scale.setScalar(1/JSS);
  P(t,{...SIT,legL:[0.95,1.55,0.18],legR:[0.95,1.55,-0.18],reachL:[0.33,1.08,0.66],reachR:[-0.33,1.08,0.66],curlL:1,curlR:1,...o})}
function jsAt(x,z,ry,pitch=0,roll=0,y=0){JS.position.set(x,y,z);JS.rotation.set(roll,ry,pitch)}
// ---------- 2D ----------
function mph(x,y,R,v,lock){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,25,0.88)';g.strokeStyle=lock?'#FF4A4A':'#3FF0FF';g.lineWidth=12;g.beginPath();g.arc(0,0,R,PI,0);g.closePath();g.fill();g.stroke();
  for(let i=0;i<=8;i++){const a=PI+i/8*PI;g.strokeStyle=i>=7?'#FF4A4A':'#fff';g.lineWidth=7;g.beginPath();g.moveTo(Math.cos(a)*R*0.8,Math.sin(a)*R*0.8);g.lineTo(Math.cos(a)*R*0.94,Math.sin(a)*R*0.94);g.stroke()}
  const a=PI+clamp(v/80)*PI+(lock?0.02*Math.sin(performance.now()):0);g.strokeStyle='#FFD23F';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R*0.78,Math.sin(a)*R*0.78);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,0,16,0,7);g.fill();g.restore();
  txt(Math.round(v)+' MPH',x,y+70,78,{fill:lock?'#FF4A4A':'#FFD23F',sw:16})}
function splash(x,y,t,t0,s=1){const d=t-t0;if(d<0||d>0.9)return;g.save();for(let i=0;i<18;i++){const a=-PI*hash(i*2.7),sp=(220+hash(i*5.3)*380)*s;const px=x+Math.cos(a)*sp*d,py=y+Math.sin(a)*sp*d+900*d*d;g.globalAlpha=1-d/0.9;g.fillStyle=i%3?'#E8FBFF':'#8FDFFF';g.strokeStyle='#0E4B70';g.lineWidth=4;g.beginPath();g.arc(px,py,(16+hash(i)*14)*s,0,7);g.fill();g.stroke()}g.restore()}
function carIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FF3D7F';g.strokeStyle='#111';g.lineWidth=8;rr(-90,-20,180,50,16);g.fill();g.stroke();rr(-50,-55,95,40,14);g.fill();g.stroke();g.fillStyle='#22222C';for(const xx of [-50,50]){g.beginPath();g.arc(xx,32,20,0,7);g.fill();g.stroke()}g.restore()}
function skiIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#3FF0FF';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-100,10);g.lineTo(90,10);g.quadraticCurveTo(110,-5,80,-20);g.lineTo(-60,-20);g.closePath();g.fill();g.stroke();g.fillStyle='#22222C';rr(-55,-42,60,22,10);g.fill();g.stroke();g.strokeStyle='#E8FBFF';g.lineWidth=8;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-110-i*25,20+i*6);g.lineTo(-150-i*25,20+i*6);g.stroke()}g.restore()}
function badge(n,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,80,0,7);g.fill();g.stroke();txt(String(n),0,6,110,{fill:'#111',stroke:0});g.restore()}
function checkRow(label,y,col,t,t0){if(t<t0)return;const s=pop(t,t0);g.save();g.translate(W/2,y);g.scale(s,s);panel(0,0,860,150,'rgba(10,12,30,0.92)',col,44);check(-340,0,1.2,col);txt(label,50,2,62,{fill:'#fff',sw:12});g.restore()}
// ---------- poses ----------
const P0=[6.0,2.9,15.0],L0=[0,1.1,5];
function openPose(tt){const bob=Math.sin(tt*2*PI/(TT/6));jsAt(0,5,0.35,0.03*bob,0.02*Math.sin(tt*2*PI/(TT/4)),0.03*bob);wake(false);
  rideGuy(tt,{expr:'excited',headYaw:-0.35,headPitch:-0.05,mouth:'grin'})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();WAVE.visible=false;K.car.c.visible=false;
  if(t<CU.c1){openPose(t);kShot(mix(P0,[4.6,2.5,12.6],ease(seg(t,0.1,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('HOW FAST IS A',W/2,200,96,{sw:18});txt('REAL JET SKI?',W/2,330,128,{fill:'#3FF0FF',sw:24});g.restore();
    pill('LIKE IN GTA 6',W/2,500,58,'#FF3DA6','#fff',t,0.5,CU.c1-0.1);comic('VROOM?',W*0.75,1120,96,t,2.2,{life:1.1,rot:0.12,fill:'#FFD23F'})}
  else if(t<CU.c2){const u=t-CU.c1,x=-8+u*u*3.2+u*4;jsAt(x,6,0,-0.08,0.04*Math.sin(t*9),0.05*Math.abs(Math.sin(t*7)));wake(true);
    rideGuy(t,{expr:u<1.2?'determined':'excited',headPitch:0.05,mouth:u<1.2?undefined:'grin'});
    kShot([x-6.5,2.8,14.0],[x+1.5,1.1,6]);flash(t,CU.c1,0.15);
    const v=67*easeOut(seg(u,0.2,2.5));const s=pop(t,CU.c1+0.1);g.save();g.translate(W/2,430);g.scale(s,s);mph(0,0,230,v,false);g.restore();
    if(u>2.5)comic('67 MPH!',W/2,800,120,t,CU.c1+2.5,{life:0.9,rot:-0.08,fill:'#FFD23F'})}
  else if(t<CU.c3){const u=t-CU.c2,x=u*30;jsAt(x,4.6,0,-0.08,0.03*Math.sin(t*9),0.04*Math.abs(Math.sin(t*7)));wake(true);K.car.c.visible=true;K.car.c.position.set(x+0.3,1.78,1.0);K.car.spin(x/0.36);
    rideGuy(t,{expr:'happy',headYaw:-0.6,mouth:'grin'});
    kShot([x+1.0,2.4,14.5],[x+0.6,1.2,2.5],34);flash(t,CU.c2,0.15);
    const s=pop(t,CU.c2+0.1);g.save();g.translate(W/2,400);g.scale(s,s);panel(0,0,900,300,'rgba(10,12,30,0.9)','#FFD23F',44);skiIcon(-250,0,1.1);txt('=',0,0,130,{fill:'#FFD23F',sw:16});carIcon(250,10,1.1);g.restore();
    pill('HIGHWAY SPEED',W/2,1640,62,'#FFD23F','#111',t,CU.c2+0.2,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;jsAt(0,6,0,-0.06,0.02*Math.sin(t*9),0.04*Math.abs(Math.sin(t*7)));wake(true);
    rideGuy(t,{expr:u<1.0?'determined':'angry',headPitch:0.12,jump:0.01*Math.sin(t*30),mouth:u<1.0?undefined:'teeth',teethGap:0.4});
    kShot([3.2,2.6,10.6],[-0.1,1.95,6],30);flash(t,CU.c3,0.15);
    const s=pop(t,CU.c3+0.05);g.save();g.translate(W/2,430);g.scale(s,s);mph(0,0,230,67,u>0.6);g.restore();
    if(u>0.6){const k=pop(t,CU.c3+0.6);g.save();g.translate(W*0.8,300);g.scale(k*1.1,k*1.1);lockIcon(0,0,1);g.restore()}
    comic('CAPPED!',W*0.5,1180,120,t,CU.c3+0.9,{life:1.2,rot:0.08,fill:'#FF4A4A'});pill('LIMITED ON PURPOSE',W/2,1640,60,'#FF4A4A','#fff',t,CU.c3+0.2,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;WAVE.visible=true;WAVE.position.set(-4.6,0,6);WAVE.scale.set(1.5,1.2,1);
    // path: approach -> ramp -> airborne arc -> land
    let x,y,p;const tA=0.55,tL=1.75;if(u<tA){const k=u/tA;x=lerp(-11,-4.6,k);y=1.6*ease(seg(k,0.45,1));p=-0.05+0.6*seg(k,0.45,1)}else if(u<tL){const k=(u-tA)/(tL-tA);x=lerp(-4.6,4.5,k);y=1.6*(1-k)+3.4*Math.sin(PI*k);p=lerp(0.55,-0.4,k)}else{x=4.5+(u-tL)*6;y=0;p=-0.05+0.25*Math.exp(-(u-tL)*6)*Math.sin((u-tL)*20)}
    jsAt(x,6,0,p,0,y);wake(u<tA||u>tL+0.2);
    rideGuy(t,{expr:u<tA?'determined':u<tL?'excited':'happy',mouth:u<tA?undefined:'o',mouthSize:0.8,headPitch:-0.1,legL:[0.95,1.55,0.18],legR:[0.95,1.55,-0.18]});
    const cy=Math.max(0,y)*0.8;kShot([x-3.5,2.6+cy,19.0],[x+1.0,1.2+cy,6],34);flash(t,CU.c4,0.15);
    if(u>tL){const sp=proj(new THREE.Vector3(4.8,0.3,6),K.cam);splash(sp[0],sp[1],t,CU.c4+tL,1.5)}
    comic('AIRTIME!',W/2,420,140,t,CU.c4+0.7,{life:1.3,rot:-0.08,fill:'#3FF0FF'});pill('YOU BASICALLY FLY',W/2,1640,60,'#3FF0FF','#111',t,CU.c4+0.3,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;jsAt(1.6,5.2,0.9,0,0.03*Math.sin(t*1.7),0.02*Math.sin(t*2));wake(false);
    props.vest.visible=true;putGuy(K.S,-0.3,-1.15+0.05*Math.sin(t*2.2),6.4,0.5);
    P(t,{expr:u<1.4?'relieved':'happy',armL:[1.5,0.9+0.3*Math.sin(t*3)],armR:[1.5,-0.9-0.3*Math.sin(t*3)],bendL:0.6,bendR:0.6,curlL:0.2,curlR:0.2,mouth:'grin',headPitch:-0.1});
    kShot([1.2,2.5,14.0],[0.1,0.75,6],30);flash(t,CU.c5,0.15);
    const sp=proj(new THREE.Vector3(-0.3,0.02,6.4),K.cam);g.save();for(let k=0;k<3;k++){const ph=((t*0.9+k/3)%1+1)%1;g.globalAlpha=0.7*(1-ph);g.strokeStyle='#E8FBFF';g.lineWidth=6;g.beginPath();g.ellipse(sp[0],sp[1],80+ph*240,(80+ph*240)*0.22,0,0,7);g.stroke()}g.restore();
    checkRow('LIFE JACKET',330,'#FF7A1A',t,CU.c5+0.9);checkRow('KILL CORD',520,'#5BE37A',t,CU.c5+2.0);
    if(u>2.0)pill('ENGINE STOPS IF YOU FALL',W/2,1640,56,'#5BE37A','#111',t,CU.c5+2.1,CU.c6)}
  else{const tt=t-TT;openPose(tt);kShot(P0,L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
