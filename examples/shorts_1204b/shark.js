// ===== Could you outswim a shark, like in GTA 6? (pop culture + GTA 6 / animals) =====
const TT=19.25;
const CU={c1:3.12,c2:7.18,c3:9.75,c4:11.98,c5:15.38,c6:17.62};
guy.outfit({snapback:1,capColor:0xFF3D7F,chain:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const per=(t,k)=>Math.sin(t*2*PI*k/TT);
// ---------- shark builder (original design) ----------
function makeShark(s=1){const G=new THREE.Group();const B=toon(0x5F7486),Wb=toon(0xF2F4F6),K=basic(0x111111);const body=new THREE.Group();G.add(body);
  part(body,SPH,B,[0,0,0],[2.0,0.55,0.6],[0,0,0],0.02);part(body,SPH,Wb,[0.15,-0.16,0],[1.8,0.38,0.5],[0,0,0],0.015);
  part(body,SPH,B,[1.75,0.02,0],[0.55,0.34,0.4],[0,0,-0.1],0.015);
  part(body,new THREE.ConeGeometry(0.5,1.0,3),B,[-0.1,0.78,0],[1,1,0.22],[0,0,-0.35],0.015);
  for(const z of [-1,1])part(body,SPH,B,[0.6,-0.32,z*0.62],[0.55,0.06,0.28],[z*0.5,z*0.5,0],0.012);
  for(const z of [-1,1]){part(body,SPH,K,[1.75,0.13,z*0.33],[0.07,0.08,0.05],[0,0,0],0);for(let k=0;k<3;k++)part(body,new THREE.BoxGeometry(0.03,0.3,0.02),basic(0x3A4652),[1.05-k*0.13,0.0,z*0.55],[1,1,1],[0,0,0.15],0)}
  part(body,new THREE.BoxGeometry(0.6,0.05,0.5),basic(0x2A1E24),[1.85,-0.2,0],[1,1,1],[0,0,0.12],0);
  for(let k=0;k<7;k++)part(body,new THREE.ConeGeometry(0.035,0.08,4),Wb,[1.62+k*0.07,-0.15,0.22-0.02*k],[1,1,1],[PI,0,0],0);
  const tail=new THREE.Group();tail.position.set(-1.8,0,0);body.add(tail);part(tail,SPH,B,[-0.35,0,0],[0.6,0.24,0.22],[0,0,0],0.012);
  part(tail,new THREE.ConeGeometry(0.22,1.1,3),B,[-0.95,0.42,0],[1,1,0.3],[0,0,0.75],0.012);part(tail,new THREE.ConeGeometry(0.2,0.8,3),B,[-0.85,-0.3,0],[1,1,0.3],[0,0,PI-0.8],0.012);
  G.scale.setScalar(s);return {G,body,tail,swim(t,f=8,a=0.35){tail.rotation.y=a*Math.sin(t*f);body.rotation.y=-a*0.25*Math.sin(t*f+0.6)}}}
// ---------- SURFACE scene (sunset coast) ----------
const S=new THREE.Scene();lights(S);S.fog=new THREE.Fog(0xFF9E8A,40,160);
const waterM=new THREE.MeshToonMaterial({color:0x1D8FB0,gradientMap:GM});
part(S,new THREE.PlaneGeometry(1400,600),waterM,[0,0,0],[1,1,1],[-PI/2,0,0],0);
part(S,new THREE.BoxGeometry(600,0.4,40),toon(0xF2CF94),[0,0,-62],[1,1,1],[0,0,0],0);
for(let k=-14;k<14;k++)palm(S,k*7+hash(k)*3,-48-hash(k*3)*6,1.6,0.18,k);
for(let i=0;i<9;i++){const w=5+hash(i)*4,h=10+hash(i*3)*22;part(S,new THREE.BoxGeometry(w,h,4),toon([0xFF8FB1,0x7FE0D6,0xFFD27F,0xB59CFF][i%4]),[-40+i*10,h/2,-72],[1,1,1],[0,0,0],0.02);part(S,new THREE.BoxGeometry(w+0.1,0.3,0.2),basic([0xFF3DA6,0x3FF0FF][i%2]),[-40+i*10,h-1,-69.9],[1,1,1],[0,0,0],0)}
const RINGS=[];for(let i=0;i<4;i++){const m=part(S,new THREE.TorusGeometry(1,0.04,6,40),new THREE.MeshBasicMaterial({color:0xDFF6FF,transparent:true}),[0,0.03,0],[1,1,1],[PI/2,0,0],0);RINGS.push(m)}
const sh1=makeShark(1);S.add(sh1.G);
// lane ropes (race scene, far away at x=300)
const RX=300;const LANE=[];for(const z of [-2,0,2])for(let i=0;i<70;i++)part(S,SPH,toon(i%4<2?0xE23B3B:0xFFFFFF),[RX-20+i*0.7,0.04,z],[0.16,0.1,0.16],[0,0,0],0);
const sh3=makeShark(0.85);S.add(sh3.G);
function shotS(p,l,fov=30,bgk){cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);setBG(bgk||'linear-gradient(#3A1E6E 0%,#B0408A 40%,#FF7E7A 70%,#FFC48A 100%)');r.render(S,cam)}
// ---------- UNDERWATER scene ----------
const U=new THREE.Scene();U.add(new THREE.HemisphereLight(0xCFF6FF,0x0A3A55,1.7));{const d=new THREE.DirectionalLight(0xffffff,1.6);d.position.set(1,6,3);U.add(d)}U.fog=new THREE.Fog(0x0E6F94,8,44);
part(U,new THREE.PlaneGeometry(400,400),new THREE.MeshBasicMaterial({color:0x9FE8F5,transparent:true,opacity:0.55,side:THREE.DoubleSide}),[0,0,0],[1,1,1],[-PI/2,0,0],0);
part(U,new THREE.PlaneGeometry(400,400),toon(0xE3C98E),[0,-9,0],[1,1,1],[-PI/2,0,0],0);
for(let i=0;i<40;i++){const x=(hash(i*2.3)-0.5)*70,z=-6-hash(i*5.7)*20;const c=new THREE.Group();c.position.set(x,-9,z);U.add(c);for(let k=0;k<5;k++)part(c,cap(0.06,1.0),toon(i%3?0x3FA36B:0x2F8F5B),[Math.sin(k)*0.1,0.5+k*0.9,0],[1,1,1],[0.15*Math.sin(k+i),0,0.15*Math.cos(k*2+i)],0)}
for(let i=0;i<14;i++)part(U,SPH,toon([0xFF8FB1,0xFFB38A,0xB59CFF][i%3]),[(hash(i*9)-0.5)*50,-8.8,-4-hash(i*4)*14],[0.8+hash(i)*0.6,0.5,0.8],[0,0,0],0.015);
const RAYS=[];for(let i=0;i<8;i++){const m=part(U,new THREE.PlaneGeometry(1.2,18),new THREE.MeshBasicMaterial({color:0xE8FFFF,transparent:true,opacity:0.12,side:THREE.DoubleSide,depthWrite:false}),[-14+i*4,-8,-6-hash(i)*6],[1,1,1],[0,0,0.25],0);RAYS.push(m)}
const BUB=[];for(let i=0;i<24;i++){const m=part(U,SPH,new THREE.MeshBasicMaterial({color:0xE8FFFF,transparent:true,opacity:0.7}),[0,0,0],[0.06,0.06,0.06],[0,0,0],0);BUB.push(m)}
const sh2=makeShark(1.05);U.add(sh2.G);
const cam=new THREE.PerspectiveCamera(30,W/H,0.1,400);
function shotU(p,l,fov=34){cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);setBG('linear-gradient(#5CC9E0 0%,#1C8BB0 35%,#0B4F7A 100%)');r.render(U,cam)}
function bubbles(t,x,y,z){BUB.forEach((b,i)=>{const ph=(t*0.8+hash(i*3))%1;b.position.set(x+(hash(i)-0.5)*1.2+0.2*Math.sin(t*3+i),y+ph*3,z+(hash(i*7)-0.5)*0.8);b.visible=y+ph*3<-0.05})}
// ---------- poses ----------
const tread=(t,o={})=>({armL:[1.2,0.5*Math.sin(t*5)],armR:[1.2,0.5*Math.sin(t*5+PI)],bendL:0.7,bendR:0.7,curlL:0.2,curlR:0.2,legL:[0.5*Math.sin(t*5),0.6+0.4*Math.sin(t*5),0],legR:[-0.5*Math.sin(t*5),0.6-0.4*Math.sin(t*5),0],...o});
function upright(sc,x,z,ry,bob=0){putGuy(sc,x,-0.92+bob,z,ry);guy.root.rotation.set(0,0,0)}
// ---------- 2D ----------
function badge(n,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,80,0,7);g.fill();g.stroke();txt(String(n),0,6,110,{fill:'#111',stroke:0});g.restore()}
function stepCard(n,title,sub,col,t,t0,y=300){const s=pop(t,t0);g.save();g.translate(W/2,y);g.scale(s,s);panel(60,0,880,sub?230:190,'rgba(10,12,30,0.92)',col,44);badge(n,-330,0,1.0,col);txt(title,90,sub?-30:0,sub?60:64,{fill:'#fff',sw:12});if(sub)txt(sub,90,52,40,{fill:col,sw:10});g.restore()}
function speedo(x,y,s,v,vmax=30){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(10,12,30,0.9)';g.strokeStyle='#111';g.lineWidth=14;g.beginPath();g.arc(0,0,230,PI*0.85,PI*2.15);g.lineTo(0,0);g.closePath();g.fill();g.stroke();
  const a0=PI*0.9,a1=PI*2.1;g.lineCap='round';g.lineWidth=34;g.strokeStyle='#2A2E4A';g.beginPath();g.arc(0,0,180,a0,a1);g.stroke();const f=clamp(v/vmax);const gr=g.createLinearGradient(-180,0,180,0);gr.addColorStop(0,'#5BE37A');gr.addColorStop(0.6,'#FFD23F');gr.addColorStop(1,'#FF4A4A');g.strokeStyle=gr;g.beginPath();g.arc(0,0,180,a0,a0+(a1-a0)*f);g.stroke();
  const a=a0+(a1-a0)*f;g.strokeStyle='#fff';g.lineWidth=12;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*150,Math.sin(a)*150);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,0,18,0,7);g.fill();
  txt(Math.round(v)+'',0,-40,110,{fill:'#FFD23F',sw:18});txt('MPH',0,40,46,{sw:10});g.restore()}
function raceBars(x,y,u){g.save();g.translate(x,y);panel(0,0,920,470,'rgba(10,12,30,0.92)','#3FF0FF',40);
  [['GREAT WHITE','~25 MPH',1.0,'#FF4A4A'],['OLYMPIC CHAMP','~6 MPH',0.24,'#FFD23F'],['YOU','~2 MPH',0.08,'#5BE37A']].forEach(([n,v,f,c],i)=>{const yy=-130+i*130;txt(n,-410,yy-38,40,{fill:c,sw:10,align:'left'});txt(v,410,yy-38,40,{fill:'#fff',sw:10,align:'right'});g.fillStyle='#2A2E4A';rr(-410,yy-6,820,50,25);g.fill();g.fillStyle=c;rr(-410,yy-6,Math.max(50,820*f*clamp(u*1.2-i*0.1)),50,25);g.fill()});g.restore()}
function splash2d(x,y,t,n=10,sz=1){g.save();g.fillStyle='rgba(255,255,255,0.92)';for(let i=0;i<n;i++){const ph=(t*3+hash(i))%1;g.globalAlpha=1-ph;g.beginPath();g.arc(x+(hash(i*3)-0.5)*240*ph*sz,y-ph*160*sz+ph*ph*180*sz,(12*(1-ph)+5)*sz,0,7);g.fill()}g.restore()}
function tag(s,x,y,col){g.save();g.lineWidth=8;g.strokeStyle='#111';g.fillStyle=col;g.beginPath();g.arc(x,y,16,0,7);g.fill();g.stroke();g.restore();txt(s,x,y-56,46,{fill:col,sw:11})}
// ---------- scenes ----------
const P0=[3.6,1.9,10.8],L0=[0,0.5,-0.6],P1=[3.0,1.7,9.2];
function sharkCircle(tt,R=4.2){const a=tt*0.85+0.6;sh1.G.position.set(Math.cos(a)*R*0.55,-0.68,-1.9+Math.sin(a)*R*0.36);sh1.G.rotation.set(0,-a-PI/2+PI,0);sh1.G.rotation.y=-a;sh1.swim(tt,6,0.3);sh1.G.visible=true;
  RINGS.forEach((m,i)=>{const ph=(tt*0.6+i/4)%1;m.position.set(0,0.03,0);m.scale.setScalar(0.8+ph*2.4);m.material.opacity=0.8*(1-ph)})}
function openPose(tt){sharkCircle(tt);upright(S,0,0,0.2,0.05*Math.sin(tt*2*PI*5/TT));
  P(tt,{...tread(tt*2*PI*5/TT/5*5),expr:'scared',headYaw:0.5*Math.sin(tt*0.85+0.6-PI/2)*0.6})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);sh1.G.visible=false;RINGS.forEach(m=>m.material.opacity=0);sh3.G.position.set(-500,0,0);
  if(t<CU.c1){openPose(t);shotS(mix(P0,P1,ease(seg(t,0,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('COULD YOU',W/2,200,90,{sw:18});txt('OUTSWIM A',W/2,310,110,{sw:22});txt('SHARK?',W/2,440,150,{fill:'#3FF0FF',sw:28});txt('LIKE IN GTA 6',W/2,560,60,{fill:'#FFD23F',sw:14});g.restore();
    comic('DUN DUN...',W*0.7,1150,80,t,1.6,{life:1.2,rot:0.08,fill:'#FF4A4A'})}
  else if(t<CU.c2){const u=t-CU.c1;// underwater: shark bursts past the paddling guy
    upright(U,0,-1.0,0.25,0.04*Math.sin(u*6));P(t,{...tread(u*1.4),expr:u<1.2?'scared':'panic',look:-0.6,lookY:-0.5,headPitch:0.25});
    const k=seg(u,0.8,3.3),ke=u<2.5?lerp(-8,0.5,ease(seg(u,0.8,2.5))):lerp(0.5,16,seg(u,2.5,3.1)**1.5);sh2.G.position.set(ke,-3.0,-3.0);sh2.G.rotation.set(0,0,0);sh2.swim(u,14,0.45);
    RAYS.forEach((m,i)=>m.material.opacity=0.08+0.06*Math.sin(t*1.5+i));bubbles(t,0.1,-1.6,-1.0);
    shotU(mix([0.5,-2.4,12.5],[0.3,-2.3,11.4],ease(seg(u,0,4))),[0,-1.9,-1.5]);flash(t,CU.c1,0.15);
    comic('NOPE!',W/2,560,170,t,CU.c1+0.02,{life:0.85,rot:-0.08,fill:'#FF4A4A'});
    if(u>0.9){const s=pop(t,CU.c1+0.9)*0.9;g.save();g.translate(W*0.5,1060);g.scale(s*0.85,s*0.85);speedo(0,0,1,25*easeOut(seg(u,1.0,3.2)));g.restore()}
    if(u>2.45&&u<3.1){g.save();g.globalAlpha=0.6;g.strokeStyle='#fff';g.lineWidth=8;g.lineCap='round';const sp=proj(sh2.G.position,cam);for(let i=0;i<5;i++){g.beginPath();g.moveTo(sp[0]-220-i*30,sp[1]-80+i*40);g.lineTo(sp[0]-500-i*30,sp[1]-80+i*40);g.stroke()}g.restore()}
    comic('ZOOM!',W*0.68,700,110,t,CU.c1+2.5,{life:1.0,rot:0.1,fill:'#3FF0FF'})}
  else if(t<CU.c3){const u=t-CU.c2;// top-down lane race
    const gx=RX+lerp(0,1.4,u/(CU.c3-CU.c2));putGuy(S,gx,-0.5+0.04*Math.sin(u*10),1.0,PI/2);guy.root.rotation.set(1.15,0,0);
    P(t,{expr:'determined',armL:[0.4,2.8*Math.sin(u*8)],armR:[0.4,2.8*Math.sin(u*8+PI)],bendL:0.3,bendR:0.3,curlL:0.2,curlR:0.2,legL:[0.3*Math.sin(u*16),0.1,0],legR:[-0.3*Math.sin(u*16),0.1,0],headPitch:-0.5});
    const k=seg(u,0.3,2.3);sh3.G.position.set(RX-14+k*34,-0.3,-1.0);sh3.G.rotation.set(0,0,0);sh3.swim(u,14,0.4);
    shotS([RX+2.5,16,5.5],[RX+2.5,0,-0.2],34,'linear-gradient(#3A1E6E,#B0408A)');flash(t,CU.c2,0.15);
    const gp=proj(new THREE.Vector3(gx,0.3,1.0),cam);tag('YOU',gp[0],gp[1]-30,'#5BE37A');const sp=proj(sh3.G.position,cam);if(k>0&&k<1)splash2d(sp[0]-120,sp[1],t,8,0.8);
    const s=pop(t,CU.c2+0.35)*0.9;g.save();g.translate(W/2,400);g.scale(s,s);raceBars(0,0,seg(u,0.4,1.8));g.restore();
    comic('NO CONTEST',W/2,1190,84,t,CU.c2+1.4,{life:1.1,rot:-0.06,fill:'#FFD23F'})}
  else if(t<CU.c4){const u=t-CU.c3;// WRONG: splashing & fleeing
    sharkCircle(t*1.3,5.0);upright(S,lerp(0,1.0,u/2.2),lerp(0,1.5,u/2.2),0.9,0.1*Math.abs(Math.sin(u*9)));
    P(t,{expr:'panic',armL:[2.2+0.6*Math.sin(u*14),0.6*Math.sin(u*14)],armR:[2.2+0.6*Math.sin(u*14+PI),0.6*Math.sin(u*14+2)],bendL:0.5,bendR:0.5,curlL:0,curlR:0,tilt:0.1*Math.sin(u*9)});
    shotS([5.0,2.6,10.5],[0.4,0.6,0.6],32);flash(t,CU.c3,0.15);const gp=proj(new THREE.Vector3(holder.position.x,0.2,holder.position.z),cam);splash2d(gp[0],gp[1],t,14,1.3);
    txt("DON'T SPLASH",W/2,250,98,{fill:'#FF4A4A',sw:20});txt('OR FLEE!',W/2,360,98,{fill:'#FF4A4A',sw:20});if(u>0.3){const s=pop(t,CU.c3+0.3);g.save();g.translate(W/2,580);g.scale(s,s);cross(0,0,2.0);g.restore()}
    comic('YOU LOOK LIKE LUNCH',W/2,1180,64,t,CU.c3+0.9,{life:1.2,rot:-0.05,fill:'#FFD23F'})}
  else if(t<CU.c5){const u=t-CU.c4;// RIGHT: calm, face it, back away
    const a=PI*0.15;sh1.G.visible=true;sh1.G.position.set(lerp(-1.0,-1.6,ease(seg(u,0,3))),-0.45,-4.0);sh1.G.rotation.set(0,lerp(0.3,-0.2,seg(u,0,3)),0);sh1.swim(t,5,0.25);
    const back=ease(seg(u,0.9,3.3));upright(S,0.3,lerp(0,2.0,back),PI+0.15+0.05*Math.sin(u*2),0.04*Math.sin(u*2.5));
    P(t,{expr:u<0.9?'relieved':'determined',armL:[0.9,0.3*Math.sin(u*3)],armR:[0.9,0.3*Math.sin(u*3+PI)],bendL:0.6,bendR:0.6,curlL:0.3,curlR:0.3,legL:[0.3*Math.sin(u*3),0.4,0],legR:[-0.3*Math.sin(u*3),0.4,0],look:0.2});
    shotS(mix([4.2,2.0,6.8],[3.8,1.9,8.4],ease(seg(u,0,3.4))),[-0.3,0.4,-1.4],34);flash(t,CU.c4,0.15);
    stepCard(1,'STAY CALM',null,'#5BE37A',t,CU.c4+0.05,250);if(u>1.2)stepCard(2,'FACE IT','BACK AWAY SLOWLY','#3FF0FF',t,CU.c4+1.2,480);
    const sp=proj(new THREE.Vector3(sh1.G.position.x,0.6,-4.0),cam);g.save();g.globalAlpha=0.9;g.setLineDash([18,14]);g.lineWidth=8;g.strokeStyle='#fff';const gp=proj(new THREE.Vector3(holder.position.x,1.3,holder.position.z),cam);g.beginPath();g.moveTo(gp[0],gp[1]);g.lineTo(sp[0],sp[1]);g.stroke();g.restore();
    eyeIcon(gp[0]+120,gp[1]-80,0.7);comic('EYE CONTACT',W*0.3,1180,72,t,CU.c4+0.9,{life:1.2,rot:-0.06,fill:'#3FF0FF'})}
  else if(t<CU.c6){const u=t-CU.c5;// underwater close-up: bonk the nose
    const lunge=ease(seg(u,0,0.6))-0.6*ease(seg(u,1.0,1.4));sh2.G.position.set(lerp(-6,-3.0,lunge),-0.2,-1.0);sh2.G.rotation.set(0,0,0);sh2.swim(u,6,0.25);
    upright(U,0.0,-0.6,-PI/2+0.2,0.03*Math.sin(u*5));const hit=seg(u,0.6,0.8)*(1-seg(u,1.0,1.3));
    P(t,{...tread(u*1.2),expr:u<0.6?'scared':u<1.3?'angry':'smug',armL:[lerp(1.2,0.25,hit),(-1)*1.45*hit],bendL:lerp(1.3,0.1,hit),curlL:1,armR:[0.8,0.3],bendR:1.0,curlR:0.5});
    RAYS.forEach((m,i)=>m.material.opacity=0.08+0.06*Math.sin(t*1.5+i));bubbles(t,0.4,-1.2,-0.6);
    shotU([0.2,-0.45,10.4],[-1.0,-0.2,-0.6],32);flash(t,CU.c5,0.15);
    stepCard(3,'IF IT BITES:','HIT ITS NOSE OR GILLS','#FFD23F',t,CU.c5+0.05,1660);
    if(u>0.9){const n=proj(new THREE.Vector3(sh2.G.position.x+1.95*1.05,-0.2,-1.0),cam),gi=proj(new THREE.Vector3(sh2.G.position.x+1.05,-0.2,-1.0+0.6),cam);tag('NOSE',n[0],n[1],'#FF4A4A');tag('GILLS',gi[0],gi[1],'#FF4A4A')}
    comic('BONK!',W*0.7,1180,120,t,CU.c5+0.72,{life:0.8,rot:0.12,fill:'#FFD23F'})}
  else{const tt=t-TT;openPose(tt);shotS(mix(P0,P1,ease(seg(tt,0,CU.c1))),L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
