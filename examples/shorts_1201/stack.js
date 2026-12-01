// ===== How tall would a stack of every GTA 6 copy sold in week one be? (pop culture + GTA 6) =====
const TT=20.33;
const CU={c1:4.75,c2:7.9,c3:10.62,c4:13.62,c5:15.0,c6:17.45,c7:18.75};
guy.outfit({snapback:1,chain:1,shades:1,capColor:0xFF3DA6});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const CT=scene('city');CT.car.c.visible=false;CT.S.children.forEach(o=>{if(o.isGroup&&o.position.z>1.5)o.visible=false});
// game case look (original: no logos)
function caseTex(){const t=canvasTex(256,360);const c=t.ctx;const gr=c.createLinearGradient(0,0,256,360);gr.addColorStop(0,'#FF3DA6');gr.addColorStop(0.55,'#7B2B8F');gr.addColorStop(1,'#1C1450');c.fillStyle=gr;c.fillRect(0,0,256,360);
  c.fillStyle='#FFD58A';c.beginPath();c.arc(128,150,60,0,7);c.fill();c.fillStyle='#1C1450';for(let i=0;i<6;i++)c.fillRect(30+i*36,150+i%2*10,22,120-i%3*20);c.fillStyle='#3FF0FF';c.fillRect(0,0,256,26);t.tx.needsUpdate=true;return t.tx}
const CASEM=[toon(0x2A6BFF),toon(0x2A6BFF),toon(0x3FF0FF),toon(0x3FF0FF),new THREE.MeshToonMaterial({map:caseTex(),gradientMap:GM}),toon(0x1C1450)];
function mkCase(){return new THREE.Mesh(new THREE.BoxGeometry(0.5,0.04,0.64),CASEM)}
// spine texture for the tall tower
const spT=canvasTex(64,256);{const c=spT.ctx;for(let i=0;i<32;i++){c.fillStyle=i%2?'#2A6BFF':'#3FF0FF';c.fillRect(0,i*8,64,6);c.fillStyle='#FF3DA6';c.fillRect(0,i*8+6,64,2)}spT.tx.wrapS=spT.tx.wrapT=THREE.RepeatWrapping;spT.tx.needsUpdate=true}
// small street stack (opening)
const SX=20,SZ=0.4;const SMALL=new THREE.Group();SMALL.position.set(SX,0.02,SZ);CT.S.add(SMALL);for(let i=0;i<14;i++){const m=mkCase();m.position.set(Math.sin(i*1.7)*0.02,0.02+i*0.042,0);m.rotation.y=Math.sin(i*2.3)*0.06;SMALL.add(m)}
// tower in the city (scaled in y)
const TOW=new THREE.Group();TOW.position.set(SX,0,SZ);CT.S.add(TOW);const towM=new THREE.MeshToonMaterial({map:spT.tx,gradientMap:GM});
const TOWB=new THREE.Mesh(new THREE.BoxGeometry(0.5,1,0.64),towM);TOWB.position.y=0.5;TOW.add(TOWB);
function towerH(h){TOW.scale.set(1,h,1);spT.tx.repeat.set(1,h/0.32)}
// plane (original airliner)
function makePlane(){const p=new THREE.Group();const Wm=toon(0xF4F6FA),Bm=toon(0x2A6BFF);part(p,cap(0.5,5),Wm,[0,0,0],[1,1,1],[0,0,PI/2],0.02);part(p,new THREE.BoxGeometry(1.6,0.12,6.5),Wm,[0.2,-0.1,0],[1,1,1],[0,0,0],0.02);part(p,new THREE.BoxGeometry(1.2,1.6,0.12),Bm,[-2.9,0.9,0],[1,1,1],[0,0,-0.3],0.01);part(p,new THREE.BoxGeometry(0.8,0.1,2.4),Wm,[-2.9,0.2,0],[1,1,1],[0,0,0],0.01);for(let k=-6;k<=6;k++)part(p,SPH,basic(0x1B2A6B),[k*0.32,0.18,0.48],[0.09,0.09,0.03],[0,0,0],0);for(const z of [-1.5,1.5])part(p,cap(0.25,0.6),toon(0x9AA0AA),[0.6,-0.45,z],[1,1,1],[0,0,PI/2],0.01);return p}
const PLANE=makePlane();CT.S.add(PLANE);
// ---------- space set ----------
const SP={S:new THREE.Scene()};lights(SP.S);SP.cam=new THREE.PerspectiveCamera(36,W/H,0.1,4000);
const EARTH=new THREE.Group();SP.S.add(EARTH);
{const et=canvasTex(1024,512);const c=et.ctx;c.fillStyle='#2E7BD6';c.fillRect(0,0,1024,512);c.fillStyle='#4FB860';for(let i=0;i<26;i++){c.beginPath();c.ellipse(hash(i*3)*1024,80+hash(i*7)*350,40+hash(i)*110,20+hash(i*5)*70,hash(i*9)*3,0,7);c.fill()}c.fillStyle='rgba(255,255,255,0.7)';for(let i=0;i<40;i++){c.beginPath();c.ellipse(hash(i*13)*1024,hash(i*17)*512,30+hash(i*2)*60,8+hash(i*4)*12,0.3,0,7);c.fill()}et.tx.needsUpdate=true;
  part(EARTH,new THREE.SphereGeometry(1,64,48),new THREE.MeshToonMaterial({map:et.tx,gradientMap:GM}),[0,0,0],[1,1,1],[0,0,0],0);
  part(EARTH,new THREE.SphereGeometry(1.025,48,32),new THREE.MeshBasicMaterial({color:0x7FD3FF,transparent:true,opacity:0.25}),[0,0,0],[1,1,1],[0,0,0],0)}
const STOW=new THREE.Mesh(new THREE.BoxGeometry(0.5,1,0.64),towM);SP.S.add(STOW);
const TOP=new THREE.Group();SP.S.add(TOP);for(let i=0;i<6;i++){const m=mkCase();m.position.y=-0.02-i*0.042;TOP.add(m)}
const STN=new THREE.Group();SP.S.add(STN);{const Wm=toon(0xE9EBF0),Pm=toon(0x2B3A8C);part(STN,cap(0.05,6),toon(0xBFC3CC),[0,0,0],[1,1,1],[0,0,PI/2],0.005);for(const x of [-2.6,-1.6,1.6,2.6])for(const z of [-1,1])part(STN,new THREE.BoxGeometry(0.8,0.03,1.7),Pm,[x,0,z*1.0],[1,1,1],[0,0,0],0.005);
  for(const x of [-0.6,0,0.6])part(STN,cap(0.22,0.6),Wm,[x,0,0],[1,1,1],[PI/2,0,0],0.01);part(STN,cap(0.22,0.8),Wm,[0,0,0],[1,1,1],[0,0,PI/2],0.01)}
{const n=900,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const th=hash(i*3.1)*PI*2,ph=Math.acos(2*hash(i*7.7)-1),R=900;pos[i*3]=R*Math.sin(ph)*Math.cos(th);pos[i*3+1]=R*Math.cos(ph);pos[i*3+2]=R*Math.sin(ph)*Math.sin(th)}const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.BufferAttribute(pos,3));SP.S.add(new THREE.Points(gg,new THREE.PointsMaterial({color:0xffffff,size:3,sizeAttenuation:false})))}
function stars(){}
// altitude in Earth radii: put Earth center below the guy at distance R+alt (scene units: R=60)
const ER=40;function spaceAt(altKm){const a=altKm*0.04;EARTH.scale.setScalar(ER);EARTH.position.set(0,-(ER+a)-0.02,0);EARTH.rotation.set(0.3,altKm*0.0008,0);
  STOW.position.set(0,-(a)/2-0.02,0);STOW.scale.set(1,Math.max(0.01,a),1);TOP.position.set(0,0,0)}
// ---------- overlays ----------
function altMeter(km,t){const x=W-120,y0=1300,y1=330;g.save();g.fillStyle='rgba(10,12,30,0.8)';rr(x-70,y1-60,150,y0-y1+120,30);g.fill();g.strokeStyle='#FFD23F';g.lineWidth=5;g.stroke();
  const Y=k=>y0-(y0-y1)*Math.min(1,k/520);g.strokeStyle='#fff';g.lineWidth=10;g.beginPath();g.moveTo(x,y0);g.lineTo(x,y1);g.stroke();
  for(const [k,l,c] of [[10,'✈ 10 KM','#fff'],[100,'SPACE 100','#3FF0FF'],[400,'STATION 400','#9DFF6B'],[500,'500 KM','#FF3DA6']]){const yy=Y(k);g.fillStyle=c;g.fillRect(x-30,yy-4,60,8);txt(l,x-90,yy,34,{fill:c,sw:8,align:'right'})}
  const yy=Y(km);g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(x,yy,26,0,7);g.fill();g.stroke();g.restore()}
function counterBox(v,label,y,col,s=1){g.save();g.translate(W/2-70,y);g.scale(s,s);panel(0,0,760,200,'rgba(10,12,30,0.88)',col,40);txt(v,0,-22,104,{fill:'#fff',stroke:0});txt(label,0,62,34,{fill:col,stroke:0});g.restore()}
// ---------- shots ----------
function cityShot(p,l){CT.mood('sunset');CT.cam.position.set(...p);CT.cam.lookAt(...l);r.setClearColor(0,0);r.render(CT.S,CT.cam)}
function spShot(p,l,t){setBG('radial-gradient(circle at 50% 30%,#1A2350,#05070F 75%)');r.setClearColor(0,0);SP.cam.position.set(...p);SP.cam.lookAt(...l);r.render(SP.S,SP.cam)}
const P0=[SX+3.0,2.4,9.6],L0=[SX+0.6,1.45,0.6];
function openScene(tt){SMALL.visible=true;TOW.visible=false;PLANE.visible=false;putGuy(CT.S,SX+1.0,0.18,1.0,-0.35);const sw=Math.sin(tt*2*PI/(TT/5));
  P(tt,{expr:'thinking',reachR:[-0.45,1.05,0.55],curlR:0.2,reachL:[0.35,1.35,0.45],curlL:0.7,headYaw:-0.25+0.12*sw,headPitch:0.05,jump:0.012*sw})}
window.render=function(t){g.clearRect(0,0,W,H);
  if(t<CU.c1){openScene(t);cityShot(mix(P0,[SX+3.0,1.8,5.8],ease(seg(t,0,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('HOW TALL WOULD',W/2,190,84,{sw:18});txt('A STACK OF EVERY',W/2,295,84,{sw:18});txt('GTA 6 COPY',W/2,430,150,{fill:'#FF3DA6',sw:28});txt('SOLD IN WEEK ONE BE?',W/2,560,80,{fill:'#FFD23F',sw:18});g.restore();
    comic('HMM...',W*0.25,880,84,t,2.4,{life:1.2,rot:-0.1,fill:'#3FF0FF'})}
  else if(t<CU.c2){const u=t-CU.c1;const k=clamp((u-0.3)/2.2);const n=Math.round(50e6*(1-Math.pow(1-k,3)));
    const st=stageProp('pile',gr=>{for(let i=0;i<160;i++){const m=mkCase();m.userData.h=hash(i*3.3);m.userData.x=(hash(i*5.1)-0.5)*6;m.userData.z=(hash(i*7.9)-0.5)*3-1;gr.add(m)}});stageOnly();st.visible=true;if(scene('stage').one)scene('stage').one.visible=false;
    st.children.forEach((m,i)=>{const t0=m.userData.h*2.4;const f=clamp((u-t0)/0.6);m.position.set(m.userData.x,lerp(9,0.05+(i%7)*0.045,f*f),m.userData.z);m.rotation.set(f<1?u*4+i:0,i,0);m.visible=u>t0});
    putGuy(scene('stage').S,0,0,0.8,0);P(t,{expr:u<1.4?'shocked':'excited',reachL:[0.75,1.95,0.3],reachR:[-0.75,1.95,0.3],curlL:0,curlR:0,jump:0.12*Math.abs(Math.sin(t*7))});
    setBG('neon');scene('stage').shot(mix([0,2.6,10.5],[0,2.3,9.2],ease(clamp(u/3))),[0,1.6,0]);flash(t,CU.c1,0.12);
    counterBox(n.toLocaleString('en-US'),'COPIES IN WEEK ONE (ANALYST ESTIMATE)',330,'#FF3DA6',pop(t,CU.c1+0.1));
    comic('NO WAY',W*0.24,620,90,t,6.6,{life:0.9,rot:-0.12,fill:'#FFD23F'});pill('ABOUT 50 MILLION',W/2,1640,66,'#FFD23F','#111',t,6.5,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;stageOnly();const st=scene('stage');if(st.pile)st.pile.visible=false;
    const one=stageProp('one',gr=>{const tb=new THREE.Group();gr.add(tb);part(tb,new THREE.BoxGeometry(2.4,0.12,1.4),toon(0xB07A4A),[0,0.95,0],[1,1,1],[0,0,0],0.01);for(const x of [-1.05,1.05])for(const z of [-0.55,0.55])part(tb,cap(0.05,0.9),toon(0x6B4426),[x,0.47,z]);
      const c=mkCase();c.scale.setScalar(2);c.position.set(0.2,1.05,0.1);gr.add(c);part(gr,new THREE.BoxGeometry(0.06,0.6,0.18),toon(0xFFE14D),[-0.55,1.31,0.1],[1,1,1],[0,0,0],0.003);for(let k=0;k<6;k++)part(gr,new THREE.BoxGeometry(0.03,0.004,0.19),toon(0x111111),[-0.55,1.05+k*0.1,0.1],[1,1,1],[0,0,0],0)});
    one.visible=true;one.position.set(0,0,0);putGuy(st.S,1.3,0,0.5,-0.5);P(t,{expr:u<1.2?'thinking':'smug',reachR:[-0.4,1.3,0.6],curlR:0,reachL:[0.35,1.55,0.35],curlL:0.8,headYaw:-0.3,headPitch:0.2});
    setBG('teal');st.shot(mix([0.6,2.7,9.0],[0.4,2.4,7.8],ease(clamp(u/2.5))),[0.25,1.3,0]);flash(t,CU.c2,0.12);
    const a=proj(new THREE.Vector3(0.2,1.09,0.74),st.cam);if(u>0.9){const s=pop(t,CU.c2+0.9);g.save();g.translate(a[0]-60,a[1]-260);g.scale(s,s);txt('≈ 1 CM THICK',0,0,90,{fill:'#FFD23F',sw:18});g.restore();arrow(a[0]-60,a[1]-200,a[0],a[1]-15,'#FFD23F',16)}
    pill('ONE GAME CASE',W/2,1640,66,'#3FF0FF','#111',t,CU.c2+0.1,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;SMALL.visible=false;TOW.visible=true;const h=lerp(0.6,180,Math.pow(clamp((u-0.2)/2.6),2.2));towerH(h);
    putGuy(CT.S,SX+1.3,0.18,1.3,-0.5);P(t,{expr:u<1.4?'shocked':'panic',headPitch:-0.6,reachL:[0.6,2.0,0.2],reachR:[-0.6,2.0,0.2],curlL:0,curlR:0,blink:false});
    const look=lerp(2,Math.min(h,60),ease(clamp((u-0.3)/2.4)));PLANE.visible=u>1.6;PLANE.position.set(SX+14-(u-1.6)*20,look*0.8,1.5);PLANE.rotation.set(0,PI,0.04);
    cityShot([SX+5.5,1.0,9.5],[SX+0.5,look,0.4]);flash(t,CU.c3,0.12);
    comic('WHOA',W*0.72,1100,100,t,CU.c3+0.6,{life:0.9,rot:0.1,fill:'#FFD23F'});pill('PAST AIRPLANES ✈',W/2,1640,62,'#fff','#111',t,12.7,CU.c4);altMeter(lerp(0,12,clamp(u/3)),t)}
  else if(t<CU.c6){const u=t-CU.c4;const km=t<CU.c5?lerp(60,110,clamp(u/1.38)):lerp(110,500,easeOut(clamp((t-CU.c5)/2.2)));spaceAt(km);STN.visible=false;
    stars(t);putGuy(SP.S,0,0,0,0.3);P(t,{expr:t<CU.c5?'excited':'happy',reachL:[0.75,1.95,0.25],reachR:[-0.45,1.2,0.6],curlL:0,curlR:0.5,jump:0,headPitch:-0.1});
    g.save();g.globalCompositeOperation='destination-over';g.restore();
    const ang=t*0.25;const kz=easeOut(clamp((t-CU.c5)/2.2));spShot(t<CU.c5?[3.2*Math.sin(ang),2.2,7.4]:[lerp(2.4,5,kz),lerp(2.0,2.0,kz),lerp(7.4,30,kz)],[0,t<CU.c5?0.6:lerp(0.6,-7,kz),0],t);flash(t,CU.c4,0.12);
    if(t<CU.c5)pill('EDGE OF SPACE: 100 KM',W/2,1640,58,'#3FF0FF','#111',t,14.3,CU.c5);else{counterBox(Math.round(km)+' KM','STRAIGHT UP',1150,'#FF3DA6',pop(t,15.9))}
    comic('WHEEE',W*0.25,700,90,t,CU.c4+0.3,{life:0.8,rot:-0.12,fill:'#9DFF6B'});altMeter(km,t)}
  else if(t<CU.c7){const u=t-CU.c6;spaceAt(500);stars(t);STN.visible=true;STN.position.set(lerp(-12,9,u/1.3),-2.4,-2.5);STN.rotation.set(0.25,0.3,0.1);
    putGuy(SP.S,0,0,0,0.5);const wv=Math.sin(t*14);P(t,{expr:'smug',reachL:[0.7,1.85,0.35+0.12*wv],curlL:0,reachR:[-0.45,1.2,0.6],curlR:0.6,headPitch:0.35,headYaw:-0.2});
    spShot([3.2,2.0,8.4],[0,-0.6,0],t);flash(t,CU.c6,0.12);
    const sp=proj(new THREE.Vector3(STN.position.x,-2.4,-2.5),SP.cam);txt('SPACE STATION (~400 KM)',clamp(sp[0],300,W-300),sp[1]+110,40,{fill:'#9DFF6B',sw:9});
    comic('BYE!',W*0.3,640,100,t,CU.c6+0.4,{life:0.8,rot:-0.1,fill:'#FFD23F'});pill('HIGHER THAN THE SPACE STATION',W/2,1640,52,'#9DFF6B','#111',t,CU.c6+0.05,CU.c7);altMeter(500,t)}
  else{const tt=t-TT;openScene(tt);cityShot(mix([SX+4.2,2.4,7.6],P0,ease(seg(t,CU.c7,TT-0.15))),L0);flash(t,CU.c7,0.15)}
  vignette();captions(t)};
