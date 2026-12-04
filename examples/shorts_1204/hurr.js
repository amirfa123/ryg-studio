// ===== What should you do if a hurricane hits, like in GTA 6? (useful scenario + GTA 6) =====
const TT=21.1;
const CU={c1:3.92,c2:6.57,c3:9.13,c4:13.2,c5:16.72,c6:19.55};
guy.outfit({bandana:1,capColor:0x1F6FD6});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const S=new THREE.Scene();lights(S);S.fog=new THREE.Fog(0x5E7482,30,120);
const cam=new THREE.PerspectiveCamera(30,W/H,0.1,400);
const per=(t,k)=>Math.sin(t*2*PI*k/TT);
part(S,new THREE.PlaneGeometry(600,400),toon(0x6F8F5A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
part(S,new THREE.PlaneGeometry(600,6.4),toon(0x3C3F4E),[0,0.01,0.6],[1,1,1],[-PI/2,0,0],0);
for(let i=-80;i<80;i++)part(S,new THREE.PlaneGeometry(1.6,0.14),basic(0xF2F2F2),[i*3.2,0.02,0.6],[1,1,1],[-PI/2,0,0],0);
part(S,new THREE.BoxGeometry(600,0.16,2.6),toon(0xB9B4A8),[0,0.08,-3.4],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(600,0.16,2.6),toon(0xB9B4A8),[0,0.08,5.1],[1,1,1],[0,0,0],0);
// houses
const HC=[0xF6C6A8,0x9FD8CF,0xF7E29A,0xC9B8F0,0xF4A6B8];
function house(x,col){const G=new THREE.Group();G.position.set(x,0,-7.5);S.add(G);part(G,new THREE.BoxGeometry(8,4.4,6),toon(col),[0,2.2,0],[1,1,1],[0,0,0],0.02);
  part(G,new THREE.ConeGeometry(5.9,2.0,4),toon(0xB4553E),[0,5.4,0],[1,1.0,0.75],[0,PI/4,0],0.02);
  part(G,new THREE.BoxGeometry(1.2,2.2,0.2),toon(0x6B4426),[-1.8,1.1,3.0],[1,1,1],[0,0,0],0.01);part(G,SPH,toon(0xFFD23F),[-1.35,1.1,3.12],[0.06,0.06,0.06],[0,0,0],0);
  part(G,new THREE.BoxGeometry(1.9,1.5,0.12),toon(0xF2F2F2),[1.6,2.3,3.02],[1,1,1],[0,0,0],0.01);return G}
const HS=[];for(let k=-6;k<=6;k++)HS.push(house(k*11,HC[(k+12)%5]));
// hero window on house 0
const glassM=new THREE.MeshToonMaterial({color:0x8FD6FF,transparent:true,opacity:0.8,gradientMap:GM});
const glass=part(S,new THREE.PlaneGeometry(1.7,1.3),glassM,[1.6,2.3,-4.41],[1,1,1],[0,0,0],0);
const tape=[];for(const a of [0.65,-0.65]){const m=part(S,new THREE.BoxGeometry(2.0,0.12,0.02),toon(0xD8C9A0),[1.6,2.3,-4.38],[1,1,1],[0,0,a],0);tape.push(m)}
const SH=[];for(let i=0;i<16;i++){const m=part(S,new THREE.ConeGeometry(0.12+hash(i)*0.1,0.02,3),glassM,[0,0,0],[1,1,1],[0,0,0],0);m.visible=false;SH.push({m,x:1.6+(hash(i*3)-0.5)*1.4,y:2.3+(hash(i*5)-0.5)*1.0,v:[(hash(i*7)-0.5)*3,1+hash(i*9)*2,3+hash(i*11)*3]})}
// coconut
const coco=part(S,SPH,toon(0x6B4426),[0,0,0],[0.2,0.2,0.2],[0,0,0],0.01);coco.visible=false;
// palms (sway)
const PALMS=[];for(let k=-14;k<14;k++){PALMS.push(palm(S,k*7+4.2,-3.3,1.2,0.1,hash(k)*6));PALMS.push(palm(S,k*8+1,5.6,1.15,0.12,hash(k*5)*6))}
// evac sign
const ev=canvasTex(512,512);{const c=ev.ctx;c.fillStyle='#1F4FA8';c.fillRect(0,0,512,512);c.strokeStyle='#fff';c.lineWidth=14;c.strokeRect(14,14,484,484);c.fillStyle='#fff';c.textAlign='center';c.font='900 84px Inter';c.fillText('EVACUATION',256,130);c.fillText('ROUTE',256,230);
  c.beginPath();c.moveTo(130,360);c.lineTo(330,360);c.lineTo(330,300);c.lineTo(430,390);c.lineTo(330,480);c.lineTo(330,420);c.lineTo(130,420);c.closePath();c.fill();ev.tx.needsUpdate=true}
const SIGN=new THREE.Group();SIGN.position.set(30,0,-3.0);S.add(SIGN);part(SIGN,cap(0.07,3.4),toon(0xCFCFD8),[0,1.7,0]);part(SIGN,new THREE.PlaneGeometry(1.6,1.6),new THREE.MeshBasicMaterial({map:ev.tx}),[0,3.0,0.09],[1,1,1],[0,0,0],0);
const car=makeCar(0x3FA9F5);S.add(car.c);
// flooded street at x=-60
const FX=-60;
const waterM=new THREE.MeshToonMaterial({color:0x6E8A7A,transparent:true,opacity:0.88,gradientMap:GM});
const water=part(S,new THREE.PlaneGeometry(40,7.0),waterM,[FX,0.3,0.4],[1,1,1],[-PI/2,0,0],0);
const sunk=makeCar(0xE23B3B);S.add(sunk.c);sunk.c.position.set(FX-5,-0.25,-0.8);sunk.c.rotation.set(0.05,0.5,0.06);
const RIP=[];for(let i=0;i<10;i++){const m=part(S,new THREE.TorusGeometry(0.5,0.03,6,24),basic(0xBFE3D8),[FX+(hash(i)-0.5)*16,0.32,(hash(i*3)-0.5)*7],[1,1,1],[PI/2,0,0],0);RIP.push(m)}
const debris=[];for(let i=0;i<5;i++){const m=part(S,new THREE.BoxGeometry(0.8,0.12,0.4),toon(0x9A6A3B),[0,0,0],[1,1,1],[0,0,0],0.006);debris.push(m)}
// inside room at x=200
const RX=200;const ROOM=new THREE.Group();ROOM.position.set(RX,0,0);S.add(ROOM);
part(ROOM,new THREE.BoxGeometry(4,0.1,4),toon(0x8C6A4A),[0,0.05,0],[1,1,1],[0,0,0],0);part(ROOM,new THREE.BoxGeometry(4,3.2,0.12),toon(0xD9CDB0),[0,1.6,-1.5],[1,1,1],[0,0,0],0);
for(const s of [-1,1])part(ROOM,new THREE.BoxGeometry(0.12,3.2,4),toon(0xCBBE9E),[s*1.9,1.6,0],[1,1,1],[0,0,0],0);
const shelf=new THREE.Group();shelf.position.set(-1.25,0,-1.1);ROOM.add(shelf);part(shelf,new THREE.BoxGeometry(0.9,0.06,0.5),toon(0x6B4426),[0,1.2,0]);part(shelf,new THREE.BoxGeometry(0.9,0.06,0.5),toon(0x6B4426),[0,0.6,0]);for(const x of [-0.42,0.42])part(shelf,new THREE.BoxGeometry(0.05,1.3,0.5),toon(0x6B4426),[x,0.65,0]);
for(let i=0;i<4;i++)part(shelf,new THREE.CylinderGeometry(0.07,0.07,0.32,12),toon(0x7FD3FF),[-0.28+i*0.18,1.39,0],[1,1,1],[0,0,0],0.005);
part(shelf,new THREE.BoxGeometry(0.4,0.3,0.3),toon(0xE23B3B),[0,0.78,0],[1,1,1],[0,0,0],0.008);part(shelf,new THREE.BoxGeometry(0.12,0.06,0.32),toon(0xffffff),[0,0.8,0.0],[1,1,1],[0,0,0],0);part(shelf,new THREE.BoxGeometry(0.06,0.2,0.32),toon(0xffffff),[0,0.8,0.0],[1,1,1],[0,0,0],0);
const stool=part(ROOM,new THREE.CylinderGeometry(0.42,0.46,0.5,16),toon(0x2E8C7A),[0.3,0.3,-0.2],[1,1,1],[0,0,0],0.01);
const bulb=basic(0xFFF2B0);part(ROOM,SPH,bulb,[0,2.9,0],[0.12,0.14,0.12],[0,0,0],0);
mkProp('torch',p=>{part(p,new THREE.CylinderGeometry(0.05,0.05,0.28,12),toon(0x22222C),[0,0,0],[1,1,1],[0,0,PI/2],0.006);part(p,new THREE.CylinderGeometry(0.075,0.05,0.08,12),toon(0xFFD23F),[0.17,0,0],[1,1,1],[0,0,PI/2],0.006)});
mkProp('tapeRoll',p=>{part(p,new THREE.TorusGeometry(0.09,0.04,8,16),toon(0xD8C9A0),[0,0,0],[1,1,1],[0,PI/2,0],0.006)});
function shot(p,l,fov=30){cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);r.render(S,cam)}
function wind(t,amp=1,front=1){PALMS.forEach((p,i)=>{p.rotation.z=amp*(-0.18+0.08*per(t,13+(i%3)));p.visible=front||i%2==0})}
function storm(t,on=1){if(on<=0)return;g.save();const n=Math.round(TT*1.6)/TT;for(let i=0;i<140;i++){const ph=((hash(i*3.1)+t*n*(1+(i%3)))%1);const x=((hash(i)+ph*0.35)%1)*W*1.1-40,y=ph*H*1.1-60;g.globalAlpha=0.45*on;g.strokeStyle='#DDEBF5';g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(x-26,y+70);g.stroke()}g.restore();
  g.save();g.globalAlpha=0.25*on;g.fillStyle='#1B2733';g.fillRect(0,0,W,H);g.restore()}
function windLines(t,on=1){g.save();g.globalAlpha=0.7*on;g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=10;for(let i=0;i<5;i++){const ph=(t*Math.round(TT*1.2)/TT+i/5)%1;const x=W*1.2-ph*W*1.5,y=700+i*130;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+120,y-40,x+260,y);g.stroke()}g.restore()}
function badge(n,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,80,0,7);g.fill();g.stroke();txt(String(n),0,6,110,{fill:'#111',stroke:0});g.restore()}
function stepCard(n,title,sub,col,t,t0,y=300){const s=pop(t,t0);g.save();g.translate(W/2,y);g.scale(s,s);panel(60,0,880,sub?230:190,'rgba(10,12,30,0.92)',col,44);badge(n,-330,0,1.0,col);txt(title,90,sub?-30:0,sub?58:62,{fill:'#fff',sw:12});if(sub)txt(sub,90,52,40,{fill:col,sw:10});g.restore()}
function crack(x,y,u){g.save();g.translate(x,y);g.strokeStyle='#fff';g.lineWidth=6;g.lineCap='round';for(let i=0;i<9;i++){const a=i/9*PI*2+0.3;let px=0,py=0;g.beginPath();g.moveTo(0,0);for(let k=1;k<=4;k++){px+=Math.cos(a+(hash(i*k)-0.5)*0.6)*45*u;py+=Math.sin(a+(hash(i*k)-0.5)*0.6)*45*u;g.lineTo(px,py)}g.stroke()}g.restore()}
function houseMap(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,560,440,'rgba(245,240,225,0.97)','#111',30);
  g.fillStyle='#B4553E';g.beginPath();g.moveTo(-230,-70);g.lineTo(0,-190);g.lineTo(230,-70);g.closePath();g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke();
  g.fillStyle='#F6C6A8';g.fillRect(-220,-70,440,250);g.strokeRect(-220,-70,440,250);g.beginPath();g.moveTo(-220,55);g.lineTo(220,55);g.moveTo(-70,-70);g.lineTo(-70,180);g.moveTo(70,-70);g.lineTo(70,180);g.stroke();
  for(const [wx,wy] of [[-145,-10],[145,-10],[-145,115],[145,115]]){g.fillStyle='#8FD6FF';g.fillRect(wx-30,wy-25,60,50);g.strokeRect(wx-30,wy-25,60,50);cross(wx,wy,0.5)}
  const gl=0.5+0.5*Math.sin(t*8);g.fillStyle=`rgba(91,227,122,${0.55+0.35*gl})`;g.fillRect(-66,58,132,119);check(0,118,0.8);txt('SAFE',0,82,30,{fill:'#111',stroke:0});g.restore()}
function ruler(x,y,u){g.save();g.translate(x,y);panel(0,0,330,420,'rgba(10,12,30,0.9)','#3FF0FF',30);g.fillStyle='#F7E29A';g.fillRect(-40,-170,80,340);g.strokeStyle='#111';g.lineWidth=5;g.strokeRect(-40,-170,80,340);
  for(let i=0;i<=12;i++){const yy=170-i*28;g.beginPath();g.moveTo(-40,yy);g.lineTo(i%2?-20:0,yy);g.stroke()}
  const h=lerp(0,6,u)*56;g.fillStyle='rgba(63,169,245,0.75)';g.fillRect(-150,170-h,300,h);txt(Math.round(lerp(0,6,u))+' IN',95,170-h-36,52,{fill:'#3FF0FF',sw:10});g.restore()}
function spiral(x,y,s,t,u){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,620,620,'rgba(18,30,48,0.94)','#fff',40);g.save();g.beginPath();g.rect(-300,-300,600,600);g.clip();g.rotate(-t*1.2);
  for(let k=0;k<4;k++){g.save();g.rotate(k*PI/2);g.strokeStyle='rgba(235,240,250,0.9)';g.lineWidth=46;g.lineCap='round';g.beginPath();for(let a=0;a<4.2;a+=0.1){const rr0=55+a*58;const px=Math.cos(a)*rr0,py=Math.sin(a)*rr0;a?g.lineTo(px,py):g.moveTo(px,py)}g.stroke();g.restore()}
  g.restore();g.fillStyle='#3FA9F5';g.beginPath();g.arc(0,0,48,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke();txt('EYE',0,2,36,{fill:'#fff',sw:8});
  const px=lerp(-240,0,clamp(u*1.6));g.fillStyle='#FFD23F';g.beginPath();g.arc(px,0,18,0,7);g.fill();g.stroke();txt('YOU',px,-70,32,{fill:'#FFD23F',sw:8});
  if(u>0.7){arrow(60,200,230,200,'#FF4A4A',18);txt('2ND HALF!',150,250,40,{fill:'#FF4A4A',sw:9})}g.restore()}
const P0=[4.6,3.0,12.5],L0=[0,1.9,-1.6],P1=[3.6,2.6,10.4];
function openPose(tt){wind(tt);putGuy(S,0.2,0.16,-1.2,0.25);holder.rotation.z=0.05+0.03*per(tt,9);
  P(tt,{expr:'scared',tilt:0.08,armL:[1.5,0.3],bendL:1.6,curlL:0.6,armR:[0.5+0.1*per(tt,11),-0.6],bendR:0.8,curlR:0.4,headYaw:-0.3,jump:0.02*Math.abs(per(tt,11))})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();holder.rotation.z=0;glass.visible=true;tape.forEach(m=>{m.visible=false;m.scale.x=1});SH.forEach(s=>s.m.visible=false);coco.visible=false;car.c.position.set(-500,0,0);debris.forEach(m=>m.position.set(-500,0,0));
  if(t<CU.c1){setBG('linear-gradient(#1E2A38,#3D5566 55%,#6E8792)');openPose(t);shot(mix(P0,P1,ease(seg(t,0,CU.c1))),L0);storm(t);windLines(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('HURRICANE',W/2,210,118,{fill:'#3FF0FF',sw:24});txt('HITS?',W/2,340,118,{sw:24});txt('LIKE IN GTA 6',W/2,455,62,{fill:'#FFD23F',sw:14});g.restore();
    comic('WHOOOSH!',W*0.68,1150,84,t,1.4,{life:1.2,rot:0.1,fill:'#fff'})}
  else if(t<CU.c2){const u=t-CU.c1;setBG('linear-gradient(#1E2A38,#3D5566 55%,#6E8792)');wind(t);
    const tp=ease(seg(u,0.1,0.9));tape.forEach((m,i)=>{m.visible=true;m.scale.x=clamp(tp*2-i)});
    putGuy(S,0.0,0.16,-3.0,0.35);const hit=1.75;
    if(u<hit)P(t,{expr:u<0.9?'happy':'smug',armR:[1.2,-0.9],bendR:0.4,curlR:0,armL:[0.5,0.2],bendL:1.4,curlL:1,headYaw:0.4});
    else P(t,{expr:'shocked',armL:[1.7,0.4],armR:[1.7,-0.4],bendL:1.2,bendR:1.2,curlL:0,curlR:0,headYaw:0.3,jump:0.05*Math.max(0,1-(u-hit)*3)});
    if(u<0.9){props.tapeRoll.visible=true;props.tapeRoll.position.set(-0.55,1.05,0.35)}
    if(u>hit-0.35&&u<hit){coco.visible=true;const k=(u-(hit-0.35))/0.35;coco.position.set(lerp(-3,1.6,k),2.3+0.6*Math.sin(k*PI),lerp(2,-4.3,k))}
    if(u>hit){glass.visible=false;tape.forEach(m=>m.visible=false);const v=u-hit;SH.forEach(s=>{s.m.visible=true;s.m.position.set(s.x+s.v[0]*v,Math.max(0.2,s.y+s.v[1]*v-5*v*v),-4.35+s.v[2]*v);s.m.rotation.set(v*7,v*5,0)})}
    shot([3.6,2.3,5.6],[0.8,1.8,-3.6],34);storm(t);flash(t,CU.c1,0.15);
    if(u>hit-0.05&&u<hit+0.25){const cp=proj(new THREE.Vector3(1.6,2.3,-4.4),cam);crack(cp[0],cp[1],seg(u,hit-0.05,hit+0.1))}
    pill('TAPE ≠ PROTECTION',W/2,330,62,'#FF4A4A','#fff',t,CU.c1+hit+0.1,CU.c2);if(u>hit+0.1){const s=pop(t,CU.c1+hit+0.1);g.save();g.translate(W/2,520);g.scale(s,s);cross(0,0,2.2);g.restore()}
    comic('CRASH!',W*0.68,1080,110,t,CU.c1+hit,{life:1.0,rot:0.1,fill:'#FF4A4A'})}
  else if(t<CU.c3){const u=t-CU.c2;setBG('linear-gradient(#26364A,#4C6577 55%,#8199A3)');wind(t,1,0);const cx=lerp(6,34,u/(CU.c3-CU.c2));car.c.position.set(cx,0,1.9);car.c.rotation.set(0,0,0);car.spin(cx/0.36);car.c.position.y=0.02*Math.abs(Math.sin(u*14));
    const p=new THREE.Vector3(-0.35,0.55,0).add(car.c.position);putGuy(S,p.x,p.y,p.z,PI/2);P(t,{...SIT,expr:'determined',armL:[0.9,0.25],armR:[0.9,-0.25],bendL:0.9,bendR:0.9,curlL:1,curlR:1,headYaw:-0.5});
    shot([cx+3.2,2.8,12],[cx+0.3,1.3,1.9],32);storm(t,0.8);flash(t,CU.c2,0.15);stepCard(1,'TOLD TO EVACUATE?','GO. EARLY.','#5BE37A',t,CU.c2+0.05);
    comic('VROOM!',W*0.3,1130,84,t,CU.c2+0.5,{life:1.0,rot:-0.1,fill:'#5BE37A'})}
  else if(t<CU.c4){const u=t-CU.c3;setBG('#120E1A');putGuy(S,RX+0.3,0.58,-0.15,0.65);const fl=0.6+0.4*Math.max(0,Math.sin(u*9)*Math.sin(u*3.3));bulb.color.setRGB(fl,fl*0.95,fl*0.7);
    props.torch.visible=true;props.torch.position.set(0.5,1.0,0.45);props.torch.rotation.set(0,-0.4,0.2);
    P(t,{...SIT,expr:u<1.6?'thinking':'relieved',armR:[0.85,-0.35],bendR:1.2,curlR:1,armL:[0.4,0.25],bendL:1.0,curlL:0.5,headYaw:0.15*Math.sin(u*1.5)});
    shot(mix([RX+2.6,2.2,8.2],[RX+2.2,2.0,7.3],ease(seg(u,0,4))),[RX+0.1,1.45,-0.3],34);flash(t,CU.c3,0.15);
    stepCard(2,'SMALL INSIDE ROOM','NO WINDOWS','#3FF0FF',t,CU.c3+0.05,260);
    if(u>1.0){const s=pop(t,CU.c3+1.0)*0.55;g.save();g.translate(W*0.76,640);g.scale(s,s);houseMap(0,0,1,t);g.restore()}
    comic('SAFE SPOT',W*0.3,1160,76,t,CU.c3+2.6,{life:1.2,rot:-0.08,fill:'#5BE37A'})}
  else if(t<CU.c5){const u=t-CU.c4;setBG('linear-gradient(#1E2A38,#3D5566 55%,#6E8792)');wind(t,1,0);
    water.position.y=lerp(0.2,0.33,ease(seg(u,0,2)));RIP.forEach((m,i)=>{const ph=(u*0.7+hash(i))%1;m.scale.setScalar(0.3+ph*2.2);m.material.opacity=1-ph;m.material.transparent=true;m.position.y=water.position.y+0.01});
    debris.forEach((m,i)=>{m.position.set(FX+8-((u*1.6+i*3.1)%16),water.position.y+0.03,-2+i*1.1);m.rotation.y=u*0.6+i});
    const back=ease(seg(u,1.4,2.0));putGuy(S,FX+2,0.16,4.6+back*0.5,PI*0.7);
    P(t,{expr:u<1.4?'confused':'scared',armL:[1.5,0.5],armR:[1.5,-0.5],bendL:0.3,bendR:0.3,curlL:0,curlR:0,tilt:-0.08*back,legL:[-0.3*Math.sin(back*PI),0.3*Math.sin(back*PI),0]});
    shot(mix([FX+11,3.0,9.5],[FX+10,2.6,8.5],ease(seg(u,0,3))),[FX+1.0,1.1,3.6],34);storm(t,0.9);flash(t,CU.c4,0.15);
    stepCard(3,'NEVER CROSS FLOODWATER','TURN AROUND, DON\'T DROWN','#FFD23F',t,CU.c4+0.05,270);
    if(u>2.2){const s=pop(t,CU.c4+2.2)*0.8;g.save();g.translate(W*0.78,690);g.scale(s,s);ruler(0,0,seg(u,2.3,3.2));g.restore()}
    comic('NOPE!',W*0.25,1120,100,t,CU.c4+1.4,{life:1.0,rot:-0.1,fill:'#FFD23F'})}
  else if(t<CU.c6){const u=t-CU.c5;const clear=ease(seg(u,0,0.6));setBG(clear>0.5?'linear-gradient(#3F8FD8,#8CC8F0 60%,#DDF0FA)':'linear-gradient(#1E2A38,#3D5566 55%,#6E8792)');wind(t,1-clear*0.9,0);
    const turn=seg(u,1.7,2.1);putGuy(S,-0.6,0.16,lerp(-2.6,-1.4,ease(seg(u,0,1.2)))-turn*0.5,lerp(0.2,PI+0.2,ease(turn)));
    if(u<1.6)P(t,{expr:'happy',armL:[2.5,0.3],armR:[2.5,-0.3],bendL:0.4,bendR:0.4,curlL:0,curlR:0,jump:0.04*Math.abs(Math.sin(u*6))});
    else if(u<2.0)P(t,{expr:'shocked',armL:[0.6,0.3],armR:[0.6,-0.3],bendL:1.5,bendR:1.5,curlL:0,curlR:0});
    else P(t,{...run(t),expr:'panic'});
    shot([3.4,2.2,10.5],[-0.4,2.4,-2.0],34);storm(t,1-clear);flash(t,CU.c5,0.15);
    if(u>0.6){const s=pop(t,CU.c5+0.6)*0.72;g.save();g.translate(W/2,470);g.scale(s*0.85,s*0.85);spiral(0,0,1,t,seg(u,0.6,2.2));g.restore()}
    comic('PHEW...',W*0.3,1150,80,t,CU.c5+0.5,{life:1.0,rot:-0.08,fill:'#fff'});comic('WAIT WHAT?!',W*0.66,1100,80,t,CU.c5+1.7,{life:1.0,rot:0.08,fill:'#FF4A4A'})}
  else{const tt=t-TT;setBG('linear-gradient(#1E2A38,#3D5566 55%,#6E8792)');openPose(tt);shot(mix(P0,P1,ease(seg(tt,0,CU.c1))),L0);storm(t);windLines(t);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
