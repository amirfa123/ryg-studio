// ===== What should you do if your car stalls on train tracks, like in GTA 6? (useful scenario + GTA 6) =====
const TT=18.7;
const CU={c1:4.66,c2:7.64,c3:9.4,c4:14.42,c5:16.88};
guy.outfit({snapback:1,chain:1,shades:1,capColor:0x111111});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const S=new THREE.Scene();lights(S);S.fog=new THREE.Fog(0xFFB38A,40,160);
const cam=new THREE.PerspectiveCamera(30,W/H,0.1,400);
part(S,new THREE.PlaneGeometry(500,500),toon(0xE9C98F),[0,0,0],[1,1,1],[-PI/2,0,0],0);
// road along z
part(S,new THREE.PlaneGeometry(6,500),toon(0x3A3550),[0,0.012,0],[1,1,1],[-PI/2,0,0],0);
for(let i=-40;i<40;i++)if(Math.abs(i*3)>3)part(S,new THREE.PlaneGeometry(0.14,1.6),basic(0xFFD23F),[0,0.02,i*3],[1,1,1],[-PI/2,0,0],0);
// track along x
part(S,new THREE.BoxGeometry(500,0.16,3.4),toon(0x8C8494),[0,0.08,0],[1,1,1],[0,0,0],0);
for(let i=-120;i<120;i++)part(S,new THREE.BoxGeometry(0.28,0.1,2.5),toon(0x6B4A33),[i*0.9,0.2,0],[1,1,1],[0,0,0],0);
for(const z of [-0.72,0.72])part(S,new THREE.BoxGeometry(500,0.14,0.1),toon(0xC9CED8),[0,0.31,z],[1,1,1],[0,0,0],0);
for(let k=-14;k<14;k++){palm(S,k*9+3,-9-hash(k)*6,1.4,0.15,k);palm(S,k*11+6,11+hash(k*3)*8,1.3,0.2,k*2)}
// crossing signals
const LR=[],LR2=[];
function signal(x,z,ry){const G=new THREE.Group();G.position.set(x,0,z);G.rotation.y=ry;S.add(G);const K=toon(0x2A2A35),Wt=toon(0xFFFFFF);
  part(G,cap(0.07,3.6),toon(0xD9DCE3),[0,1.8,0]);for(const a of [0.6,-0.6])part(G,new THREE.BoxGeometry(1.3,0.2,0.04),Wt,[0,3.35,0.08],[1,1,1],[0,0,a],0.008);
  part(G,new THREE.BoxGeometry(1.1,0.12,0.12),K,[0,2.45,0.06],[1,1,1],[0,0,0],0.006);const a=basic(0x551010),b=basic(0x551010);
  for(const [s,m] of [[-1,a],[1,b]]){part(G,new THREE.CylinderGeometry(0.2,0.2,0.1,20),K,[s*0.45,2.45,0.12],[1,1,1],[PI/2,0,0],0.006);part(G,new THREE.CircleGeometry(0.15,20),m,[s*0.45,2.45,0.18],[1,1,1],[0,0,0],0)}LR.push(a);LR2.push(b);return G}
const SIG1=signal(3.9,2.6,0),SIG2=signal(-3.9,-2.6,PI);
// blue emergency sign on SIG1
const ens=canvasTex(512,300);{const c=ens.ctx;c.fillStyle='#1F4FA8';c.fillRect(0,0,512,300);c.strokeStyle='#fff';c.lineWidth=10;c.strokeRect(10,10,492,280);c.fillStyle='#fff';c.textAlign='center';c.font='900 40px Inter';c.fillText('REPORT EMERGENCY',256,70);c.fillText('OR PROBLEM TO',256,118);c.font='900 52px Inter';c.fillText('1-800-555-0199',256,190);c.font='900 34px Inter';c.fillText('CROSSING 123 456A',256,255);ens.tx.needsUpdate=true}
part(SIG1,new THREE.PlaneGeometry(0.9,0.53),new THREE.MeshBasicMaterial({map:ens.tx}),[0,1.55,0.08],[1,1,1],[0,0,0],0);
// car (stalled) across the tracks, facing +z
const car=makeCar(0xFF3D7F);S.add(car.c);
// train
const TR=new THREE.Group();S.add(TR);
{const N=toon(0x1F3B73),O=toon(0xFF7A1A),K=toon(0x1d1d24),Wt=toon(0xF2F2F2);
  part(TR,new THREE.BoxGeometry(14,2.6,2.9),N,[7,2.1,0],[1,1,1],[0,0,0],0.03);part(TR,new THREE.BoxGeometry(3.2,1.4,2.95),N,[1.6,4.0,0],[1,1,1],[0,0,0],0.03);
  part(TR,new THREE.BoxGeometry(14.05,0.35,2.95),O,[7,1.6,0],[1,1,1],[0,0,0],0);part(TR,new THREE.BoxGeometry(0.6,1.0,2.6),N,[-0.2,1.5,0],[1,1,1],[0,0,0],0.02);
  part(TR,new THREE.BoxGeometry(0.06,0.8,2.4),new THREE.MeshToonMaterial({color:0x7FD3FF,gradientMap:GM}),[-0.01,4.1,0],[1,1,1],[0,0,0],0);
  for(const z of [-0.9,0.9])part(TR,new THREE.BoxGeometry(0.08,0.3,0.3),basic(0xFFF6B0),[-0.52,2.4,z],[1,1,1],[0,0,0],0);part(TR,new THREE.BoxGeometry(0.08,0.4,0.4),basic(0xFFF6B0),[-0.02,4.75,0],[1,1,1],[0,0,0],0);
  part(TR,new THREE.BoxGeometry(0.4,0.3,3.0),toon(0xFFD23F),[-0.55,0.75,0],[1,1,1],[0,0,0],0.01);
  for(let i=0;i<5;i++)for(const z of [-1.2,1.2])part(TR,new THREE.CylinderGeometry(0.45,0.45,0.2,18),K,[1.5+i*2.6,0.75,z],[1,1,1],[PI/2,0,0],0.01);
  const cols=[0xB83A3A,0x2E8C7A,0xD98A2B,0x6A4FA8];for(let j=0;j<4;j++){const x0=14.6+j*14.6;part(TR,new THREE.BoxGeometry(14,3.0,2.9),toon(cols[j]),[x0+7,2.3,0],[1,1,1],[0,0,0],0.03);part(TR,new THREE.BoxGeometry(2.6,2.4,0.06),toon(0x2A2A35),[x0+7,2.2,1.47],[1,1,1],[0,0,0],0);
    for(const xx of [1.5,12.5])for(const z of [-1.2,1.2])part(TR,new THREE.CylinderGeometry(0.42,0.42,0.2,18),K,[x0+xx,0.72,z],[1,1,1],[PI/2,0,0],0.01)}}
// debris
const DEB=[];for(let i=0;i<14;i++){const m=part(S,new THREE.BoxGeometry(0.3+hash(i)*0.4,0.15+hash(i*2)*0.3,0.3+hash(i*3)*0.4),toon(i%3?0xFF3D7F:0x9AA3B5),[0,0,0],[1,1,1],[0,0,0],0.008);m.visible=false;DEB.push({m,v:[-8-hash(i*5)*10,3+hash(i*7)*6,(hash(i*9)-0.5)*5],w:[hash(i)*8,hash(i*4)*8,0]})}
const HIT=12.9;
function trainX(t){if(t<CU.c1)return 140-6*t;if(t<CU.c2)return lerp(78,34,(t-CU.c1)/(CU.c2-CU.c1));if(t<CU.c3)return lerp(34,26,(t-CU.c2)/(CU.c3-CU.c2));if(t<HIT)return lerp(26,0.9,(t-CU.c3)/(HIT-CU.c3));return 0.9-7*(t-HIT)}
mkProp('ph',p=>{part(p,new THREE.BoxGeometry(0.16,0.3,0.03),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.006);part(p,new THREE.PlaneGeometry(0.13,0.25),basic(0x7FD3FF),[0,0,0.017],[1,1,1],[0,0,0],0)});
function setWorld(t,tt){TR.position.set(trainX(t),0,0);const ph=Math.sin(tt*2*PI*Math.round(TT*1.5)/TT)>0;LR.forEach(m=>m.color.set(ph?0xFF2A2A:0x551010));LR2.forEach(m=>m.color.set(ph?0x551010:0xFF2A2A));
  DEB.forEach(d=>d.m.visible=false);car.c.position.set(0,0,0);car.c.rotation.set(0,-PI/2,0);car.spin(0);
  if(t>HIT&&t<CU.c4){const u=t-HIT;const cx=Math.min(0,trainX(t)-0.95);car.c.position.set(cx-u*2,Math.max(0,3*u-6*u*u)+0.0,u*1.2);car.c.rotation.set(0.3*u,-PI/2+2.2*u,0.5*u);
    DEB.forEach(d=>{d.m.visible=true;d.m.position.set(d.v[0]*u,Math.max(0.15,1.0+d.v[1]*u-6*u*u),d.v[2]*u);d.m.rotation.set(d.w[0]*u,d.w[1]*u,0)})}
  if(t>=CU.c4&&t<CU.c5){car.c.position.set(-18,0,3.5);car.c.rotation.set(0,-PI/2+2.0,0.15)}}
function seat(t,o={}){const c=car.c;const p=new THREE.Vector3(-0.35,0.55,0).applyEuler(c.rotation).add(c.position);putGuy(S,p.x,p.y,p.z,PI/2+c.rotation.y);P(t,{...SIT,armL:[0.9,0.25],armR:[0.9,-0.25],bendL:0.9,bendR:0.9,...o})}
function shot(p,l,fov=30){cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);setBG('sunset');r.render(S,cam)}
// 2D
function badge(n,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,80,0,7);g.fill();g.stroke();txt(String(n),0,6,110,{fill:'#111',stroke:0});g.restore()}
function stepCard(n,title,sub,col,t,t0,y=320){const s=pop(t,t0);g.save();g.translate(W/2,y);g.scale(s,s);panel(60,0,860,sub?230:190,'rgba(10,12,30,0.92)',col,44);badge(n,-330,0,1.0,col);txt(title,90,sub?-30:0,sub?58:62,{fill:'#fff',sw:12});if(sub)txt(sub,90,52,40,{fill:col,sw:10});g.restore()}
function stopBar(x,y,u){g.save();g.translate(x,y);panel(0,0,880,300,'rgba(10,12,30,0.92)','#FF7A1A',40);txt('TRAIN STOPPING DISTANCE',0,-95,48,{fill:'#fff',sw:10});
  g.fillStyle='#2A2E4A';rr(-380,-30,760,70,35);g.fill();g.fillStyle='#FF7A1A';rr(-380,-30,Math.max(70,760*u),70,35);g.fill();txt((u>0.97?5280:Math.round(5280*u)).toLocaleString('en-US')+' FT',0,6,50,{fill:'#fff',sw:10});
  if(u>0.98)txt('= 1 MILE!',0,95,64,{fill:'#FFD23F',sw:14});g.restore()}
function topMap(x,y,u,t){g.save();g.translate(x,y);panel(0,0,700,560,'rgba(245,240,225,0.97)','#111',36);
  g.fillStyle='#8C8494';g.fillRect(-330,-40,660,80);g.strokeStyle='#C9CED8';g.lineWidth=8;for(const yy of [-22,22]){g.beginPath();g.moveTo(-330,yy);g.lineTo(330,yy);g.stroke()}
  g.fillStyle='#3A3550';g.fillRect(-45,-260,90,520);g.fillStyle='#FF3D7F';g.strokeStyle='#111';g.lineWidth=6;rr(-30,-45,60,90,12);g.fill();g.stroke();
  g.fillStyle='#1F3B73';rr(200,-35,130,70,10);g.fill();g.stroke();arrow(190,-110,60,-110,'#FF7A1A',18);txt('TRAIN',260,-90,34,{fill:'#111',stroke:0});
  const a=clamp(u*2);g.setLineDash([20,14]);g.lineWidth=12;g.strokeStyle='#FF4A4A';g.beginPath();g.moveTo(-10,40);g.lineTo(-10-200*a,40+90*a);g.stroke();
  const b=clamp(u*2-0.8);g.strokeStyle='#2E9E5B';g.beginPath();g.moveTo(20,50);g.lineTo(20+170*b,50+170*b);g.stroke();g.setLineDash([]);
  if(a>0.95)cross(-230,150,0.8);if(b>0.95){check(220,240,0.8);txt('45°',90,170,44,{fill:'#2E9E5B',sw:8})}
  if(u>0.8){for(let i=0;i<5;i++){const ph=(t*1.4+i/5)%1;g.fillStyle='#9AA3B5';g.save();g.translate(-40-ph*260,(i-2)*30);g.rotate(ph*6);g.fillRect(-12,-12,24,24);g.restore()}txt('DEBRIS FLIES THIS WAY',-160,-160,32,{fill:'#FF4A4A',stroke:0})}
  g.restore()}
function sparks(px,py,t){g.save();for(let i=0;i<14;i++){const ph=(t*3+hash(i))%1;g.globalAlpha=1-ph;g.fillStyle=i%2?'#FFD23F':'#FF7A1A';g.beginPath();g.arc(px-ph*120*hash(i*3),py-ph*80*hash(i*5)+ph*ph*60,6,0,7);g.fill()}g.restore()}
const P0=[6.5,3.4,12.5],L0=[0.6,1.2,0];
function openPose(tt){setWorld(Math.max(0,tt),tt);TR.position.x=140-6*tt;car.c.position.y=0.02*Math.abs(Math.sin(tt*2*PI*6/TT));
  seat(tt,{expr:'panic',reachR:[-0.15,1.15,0.5],curlR:1,armL:[1.2+0.25*Math.sin(tt*2*PI*8/TT),0.3],bendL:1.0,curlL:0,headYaw:0.45,look:0.6})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();
  if(t<CU.c1){openPose(t);shot(mix(P0,[5.0,2.8,10.2],ease(seg(t,0,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('CAR STALLS ON',W/2,200,92,{sw:18});txt('TRAIN TRACKS?',W/2,330,118,{fill:'#FF7A1A',sw:24});txt('LIKE IN GTA 6',W/2,445,62,{fill:'#3FF0FF',sw:14});g.restore();
    comic('VRR... VRR...',W*0.3,1150,76,t,1.6,{life:1.1,rot:-0.08,fill:'#FFD23F'});comic('WON\'T START!',W*0.68,1050,80,t,2.9,{life:1.4,rot:0.08,fill:'#FF4A4A'})}
  else if(t<CU.c2){const u=t-CU.c1;setWorld(t,t);seat(t,{expr:'scared',mouth:'o',mouthSize:1.0,wide:true,armL:[1.6,0.3],armR:[1.6,-0.3],bendL:0.6,bendR:0.6,curlL:0,curlR:0,headYaw:0.9});
    shot(mix([12,2.4,14],[13,2.2,12.5],ease(seg(u,0,3))),[46,2.2,0],34);flash(t,CU.c1,0.15);
    const fp=proj(new THREE.Vector3(trainX(t)-0.4,0.8,1.3),cam);if(u>0.4)sparks(fp[0],fp[1],t);
    const s=pop(t,CU.c1+0.1);g.save();g.translate(W/2,330);g.scale(s,s);stopBar(0,0,ease(seg(u,0.4,2.4)));g.restore();
    comic('SCREEECH!',W*0.66,1120,78,t,CU.c1+0.5,{life:1.5,rot:0.1,fill:'#FF7A1A'});pill('≈ 18 FOOTBALL FIELDS',W/2,1640,60,'#FFD23F','#111',t,CU.c1+2.2,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;setWorld(t,t);const c=car.c;const p0=new THREE.Vector3(-0.35,0.55,0).applyEuler(c.rotation);const k=ease(seg(u,0.15,0.85));
    const x=lerp(p0.x,1.9,k),z=lerp(p0.z,0.9,k),y=lerp(0.55,0,k)+1.2*Math.sin(k*PI);putGuy(S,x,y,z,lerp(0,0.9,k));
    if(k<1)P(t,{...SIT,legL:[lerp(1.45,0.4,k),lerp(1.45,0.6,k),0],legR:[lerp(1.45,-0.2,k),lerp(1.45,0.3,k),0],sitY:lerp(-0.27,0,k),expr:'determined',armL:[2.4,0.2],armR:[2.4,-0.2],bendL:0.3,bendR:0.3,curlL:0,curlR:0});
    else P(t,{...run(t),expr:'determined'});
    shot([5.4,2.6,8.6],[0.9,1.3,0],34);flash(t,CU.c2,0.15);stepCard(1,'GET OUT NOW!','DON\'T TRY TO RESTART IT','#5BE37A',t,CU.c2+0.05);
    comic('GO GO GO!',W*0.7,1150,80,t,CU.c2+0.6,{life:1.1,rot:0.1,fill:'#5BE37A'})}
  else if(t<CU.c4){const u=t-CU.c3;setWorld(t,t);const k=clamp(u/3.0);const x=lerp(1.9,8.5,ease(k)),z=lerp(0.9,9.0,ease(k));
    if(k<1){putGuy(S,x,0,z,0.68);P(t,{...run(t),expr:'scared'})}else{putGuy(S,x,0,z,0.68+lerp(0,2.6,ease(seg(u,3.0,3.5))));P(t,{expr:u>3.6?'shocked':'scared',wide:true,mouth:'o',mouthSize:1.1,armL:[0.6,0.2],armR:[0.6,0.2],bendL:1.5,bendR:1.5,curlL:0,curlR:0})}
    shot(mix([22,11,24],[19,9,21],ease(seg(u,0,5))),[3,0.8,2],34);flash(t,CU.c3,0.15);
    if(u<2.5)stepCard(2,'RUN TOWARD THE TRAIN','AT AN ANGLE, AWAY FROM TRACKS','#3FF0FF',t,CU.c3+0.05);
    else{const s=pop(t,CU.c3+2.5);g.save();g.translate(W/2,330);g.scale(s*0.75,s*0.75);topMap(0,0,seg(u,2.6,4.2),t);g.restore()}
    const gp=proj(new THREE.Vector3(x,2.9,z),cam);txt('YOU',gp[0],gp[1],46,{fill:'#FFD23F',sw:10});
    comic('CRUNCH!',W*0.35,1150,110,t,HIT,{life:1.2,rot:-0.1,fill:'#FF4A4A'})}
  else if(t<CU.c5){const u=t-CU.c4;setWorld(t,t);putGuy(S,4.75,0,3.55,0.35);props.ph.visible=true;props.ph.position.set(-0.3,1.72,0.06);props.ph.rotation.set(0,-PI/2,0);
    P(t,{expr:u<1.2?'thinking':'relieved',reachR:[-0.3,1.68,0.12],curlR:0.7,armL:[0.45,0.2],bendL:0.9,curlL:0.3,headYaw:0,mouth:u>1.2?'grin':undefined});
    shot([9.0,2.3,11.5],[4.4,1.7,2.8],30);flash(t,CU.c4,0.15);stepCard(3,'CALL THE BLUE SIGN #','OR 911','#5EA8FF',t,CU.c4+0.05);
    const s=pop(t,CU.c4+0.6);g.save();g.translate(W*0.72,640);g.scale(s*0.62,s*0.62);g.drawImage(ens.c,-256,-150);g.strokeStyle='#111';g.lineWidth=10;g.strokeRect(-256,-150,512,300);g.restore();
    comic('RING RING',W*0.25,1150,70,t,CU.c4+1.4,{life:0.9,rot:-0.1,fill:'#5EA8FF'})}
  else{const tt=t-TT;openPose(tt);shot(P0,L0);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
