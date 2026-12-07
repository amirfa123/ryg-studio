// ===== Could a real giant climb over a wall, like in Attack on Titan? (pop culture / what-if) =====
const TT=19.7;
const CU={c1:4.45,c2:6.62,c3:9.3,c4:12.6,c5:15.25,c6:17.95};
guy.outfit({hardhat:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- world: fields + big wall (at origin) + small castle wall (at x=120) ----------
const WD=(()=>{const S=new THREE.Scene();lights(S);S.fog=new THREE.Fog(0xCFE8FF,60,260);const o={S};
  part(S,new THREE.PlaneGeometry(800,800),toon(0x7CC46A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<14;i++)part(S,SPH,toon(i%2?0x6BB35A:0x8BD077),[-300+i*50,0,-180-hash(i)*60],[40+hash(i*3)*30,14+hash(i*5)*14,30],[0,0,0],0);
  const st=canvasTex(512,512);{const c=st.ctx;c.fillStyle='#A9A39A';c.fillRect(0,0,512,512);for(let y=0;y<16;y++)for(let x=0;x<8;x++){const off=(y%2)*32;c.fillStyle=['#B5AFA5','#9E988F','#ABA59B'][(x*3+y)%3];c.fillRect(x*64+off-62,y*32+2,60,28)}st.tx.wrapS=st.tx.wrapT=THREE.RepeatWrapping;st.tx.needsUpdate=true}
  function wall(x0,len,h,th,col){const w=new THREE.Group();w.position.set(x0,0,0);S.add(w);const t2=st.tx.clone();t2.needsUpdate=true;t2.repeat.set(len/8,h/8);t2.wrapS=t2.wrapT=THREE.RepeatWrapping;
    part(w,new THREE.BoxGeometry(len,h,th),tmat(col,t2),[0,h/2,0],[1,1,1],[0,0,0],0.02);
    for(let i=0;i<len/2;i++)if(i%2==0)for(const z of [th/2-0.3,-th/2+0.3])part(w,new THREE.BoxGeometry(1.0,0.9,0.6),tmat(col,st.tx),[-len/2+0.5+i*2,h+0.45,z],[1,1,1],[0,0,0],0.01);
    return w}
  o.big=wall(0,140,12,3,0xffffff);o.small=wall(120,60,6,2.2,0xF2E3C8);
  // platform scale (at x=60)
  const sc=new THREE.Group();sc.position.set(60,0,0);S.add(sc);o.scale=sc;part(sc,new THREE.BoxGeometry(9,0.8,7),toon(0x8C93A3),[0,0.4,0],[1,1,1],[0,0,0],0.03);part(sc,new THREE.BoxGeometry(9.2,0.15,7.2),toon(0x5A6170),[0,0.82,0],[1,1,1],[0,0,0],0);
  part(sc,new THREE.BoxGeometry(0.4,4.2,0.4),toon(0x5A6170),[5.4,2.1,2.5]);part(sc,new THREE.BoxGeometry(3.4,1.6,0.3),toon(0x22242C),[5.4,4.6,2.5],[1,1,1],[0,0,0],0.02);
  const dt=canvasTex(512,240);o.dt=dt;part(sc,new THREE.PlaneGeometry(3.1,1.35),new THREE.MeshBasicMaterial({map:dt.tx}),[5.4,4.6,2.66],[1,1,1],[0,0,0],0);
  o.disp=(v)=>{const c=dt.ctx;c.fillStyle='#0E1A12';c.fillRect(0,0,512,240);c.font='900 120px Inter';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#5BFF7A';c.fillText(v,256,110);c.font='900 40px Inter';c.fillText('TONNES',256,205);dt.tx.needsUpdate=true};
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,900);
  o.shot=(p,l,fov=34)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#5FB8FF 0%,#9FD6FF 55%,#E6F6FF 100%)');r.setClearColor(0,0);r.render(S,o.cam)};
  return o})();
// ---------- original giant (simple, friendly; design height 2.0) ----------
const GI=(()=>{const R=new THREE.Group();const o={R};const SK=toon(0xE8B48A),SH=toon(0x4C5FD0),HR=toon(0x3A2A1E),BL=basic(0x1B1B1B);
  o.hips=[];for(const s of [-1,1]){const h=new THREE.Group();h.position.set(s*0.18,0.88,0);R.add(h);part(h,cap(0.13,0.62),SK,[0,-0.42,0]);part(h,SPH,toon(0x6B4426),[0,-0.86,0.06],[0.15,0.08,0.22],[0,0,0],0.008);o.hips.push(h)}
  const T=new THREE.Group();R.add(T);o.T=T;
  part(T,new THREE.CylinderGeometry(0.37,0.35,0.28,24),SH,[0,0.95,0],[1,1,1],[0,0,0],0.01);part(T,cap(0.36,0.42),SK,[0,1.32,0],[1,1,0.85],[0,0,0],0.012);
  const H=new THREE.Group();H.position.y=1.82;T.add(H);o.H=H;part(H,SPH,SK,[0,0.05,0],[0.27,0.29,0.27],[0,0,0],0.012);part(H,new THREE.SphereGeometry(1,24,12,0,PI*2,0,PI/2.2),HR,[0,0.1,-0.02],[0.28,0.24,0.28],[-0.2,0,0],0.008);
  for(const s of [-1,1]){part(H,SPH,SK,[s*0.27,0.04,0],[0.05,0.08,0.05],[0,0,0],0.006);part(H,SPH,BL,[s*0.09,0.08,0.25],[0.035,0.045,0.02],[0,0,0],0)}
  o.brows=[-1,1].map(s=>part(H,cap(0.014,0.07),BL,[s*0.09,0.17,0.26],[1,1,1],[0,0,PI/2],0));
  o.mS=part(H,new THREE.TorusGeometry(0.07,0.014,8,20,PI),BL,[0,-0.04,0.26],[1,0.7,1],[0,0,PI],0);o.mO=part(H,SPH,basic(0x6A1E1E),[0,-0.06,0.255],[0.05,0.06,0.02],[0,0,0],0);
  o.sh=[];for(const s of [-1,1]){const a=new THREE.Group();a.position.set(s*0.42,1.56,0);T.add(a);part(a,cap(0.1,0.58),SK,[0,-0.36,0]);part(a,SPH,SK,[0,-0.74,0],[0.12,0.13,0.12],[0,0,0],0.008);o.sh.push(a)}
  o.pose=(q={})=>{const a=q.armL||[0,0],b=q.armR||[0,0];o.sh[0].rotation.set(-a[0],0,-(a[1]||0.12));o.sh[1].rotation.set(-b[0],0,(b[1]||0.12));
    const l=q.legL||0,rr2=q.legR||0;o.hips[0].rotation.set(-l,0,0);o.hips[1].rotation.set(-rr2,0,0);R.position.y=(q.y||0);T.rotation.x=q.lean||0;H.rotation.set(q.hp||0,q.hy||0,0);
    o.mO.visible=q.mouth==='o';o.mS.visible=q.mouth!=='o';o.mS.rotation.z=q.mouth==='sad'?0:PI;o.mS.position.y=q.mouth==='sad'?-0.09:-0.04;o.brows.forEach((br,i)=>br.rotation.z=PI/2+(i?-1:1)*(q.worry||0))};
  o.put=(x,y,z,ry,k)=>{WD.S.add(R);R.position.set(x,y,z);R.rotation.set(0,ry,0);R.scale.setScalar(k)};return o})();
// ---------- 2D ----------
function bars(x,y,s,f1,f2){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,800,700,'rgba(10,12,25,0.9)',YEL,40);
  const base=260;const h1=480*clamp(f1),h2=480*73/630*clamp(f2)*1.0;
  g.fillStyle=RED;g.strokeStyle='#111';g.lineWidth=8;rr(-260,base-h1,190,h1,14);g.fill();g.stroke();txt('×'+Math.round(630*clamp(f1)),-165,base-h1-40,64,{fill:RED,sw:12});txt('WEIGHT',-165,base+50,44,{fill:'#fff',stroke:0});
  g.fillStyle=GRN;rr(70,base-Math.max(h2,6),190,Math.max(h2,6),14);g.fill();g.stroke();if(f2>0)txt('×'+Math.round(73*clamp(f2)),165,base-h2-40,64,{fill:GRN,sw:12});txt('BONE STRENGTH',165,base+50,40,{fill:'#fff',stroke:0});
  g.restore()}
function boneX(x,y,s,crack,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,360,520,'rgba(20,40,70,0.95)',CYAN,30);txt('X-RAY',0,-220,40,{fill:CYAN,stroke:0});
  g.fillStyle='#EAF6FF';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.ellipse(0,-150,52,34,0,0,7);g.fill();g.stroke();g.beginPath();g.ellipse(0,150,52,34,0,0,7);g.fill();g.stroke();g.fillRect(-26,-150,52,300);g.strokeRect(-26,-150,52,300);
  if(crack>0){g.strokeStyle=RED;g.lineWidth=10;g.lineJoin='round';g.beginPath();g.moveTo(-34,-10);g.lineTo(-6,-25);g.lineTo(6,5);g.lineTo(36,-8);g.stroke();g.globalAlpha=crack;txt('SNAP!',0,240,52,{fill:RED,sw:10})}
  g.restore()}
function heightTag(x,y,v,col=YEL){txt(v,x,y,80,{fill:col,sw:18})}
// ---------- staging ----------
const O0=[5.5,14.8,17],OL=[0.2,13.2,-2];
function plainAll(){WD.S.add(holder);GI.R.visible=true}
function openShot(tt){plainAll();WD.S.fog.near=60;
  GI.put(0.6,0,-7.5,0,7.6);const climb=Math.sin(tt*2.2);GI.pose({armL:[1.9+0.05*climb,0.3],armR:[1.9-0.05*climb,0.3],hp:0.15,mouth:'o',worry:0.3,y:0.2+0.12*climb});
  putGuy(WD.S,0.2,12,0.6,0.35);const sh=0.02*Math.sin(tt*30);P(tt,{expr:tt<1.8?'shocked':'scared',armL:[0.9,0.4],armR:[0.9,0.4],bendL:1.5,bendR:1.5,curlL:0.2,curlR:0.2,headYaw:-0.5+sh,jump:Math.abs(sh)});
  WD.shot(mix(O0,[5.0,14.6,15.6],ease(seg(tt,0,CU.c1))),OL)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('COULD A REAL GIANT',W/2,190,80,{sw:16});txt('CLIMB OVER',W/2,305,112,{fill:YEL,sw:24});txt('A WALL?',W/2,440,140,{fill:ORG,sw:28});g.restore();
    comic('UH OH',W*0.25,1180,100,t,1.2,{life:1.2,rot:-0.1,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;plainAll();const k=lerp(0.85,7.3,ease(seg(u,0.3,1.9)));GI.put(203,0,-1,-0.25,k);GI.pose({armL:[0,0.15],armR:[0,0.15],mouth:'s',hp:0.1+0.15*seg(u,0.5,1.9)});
    putGuy(WD.S,199.5,0,1.5,0.3);P(t,{expr:u<0.8?'happy':'shocked',armR:[1.8,0.6],bendR:0.4,curlR:0,armL:[0.4,0.1],bendL:1.0,headPitch:-0.35*seg(u,0.5,1.9)});
    const camK=ease(seg(u,0,2.0));WD.shot(mix([200.8,2.2,14],[201.2,7.5,37],camK),mix([200.8,1.4,0],[201.4,6.8,0],camK));flash(t,CU.c1,0.15);
    heightTag(W*0.25,640,'1.75 m',CYAN);txtA('→',W*0.48,640,90,seg(u,0.4,0.7));heightTag(W*0.72,640,((m)=>m<3?m.toFixed(2):Math.round(m))(1.75*k/0.85)+' m',YEL);pill('×8.6 TALLER',W/2,780,56,YEL,'#111',t,CU.c1+0.9,CU.c2);comic('WHOA',W*0.3,1200,90,t,CU.c1+1.4,{life:0.6,rot:-0.1,fill:'#fff'})}
  else if(t<CU.c3){const u=t-CU.c2;plainAll();WD.disp((47*ease(seg(u,0.2,1.8))).toFixed(0));GI.put(60,0.95,0,0.1,7.2);const sq=u>0.2?0.04*Math.sin(u*30)*(1-seg(u,0.2,1.0)):0;GI.pose({armL:[0,0.2],armR:[0,0.2],mouth:u>1.2?'o':'s',y:-sq,hp:0.25});
    putGuy(WD.S,66.6,0.95,4.6,-0.3);P(t,{expr:u<1.0?'thinking':'shocked',armL:[2.2,0.3],bendL:0.5,curlL:0,armR:[0.4,0],bendR:1.1,headPitch:-0.4,headYaw:-0.2});
    WD.shot(mix([82,9,36],[79,8.5,32],ease(seg(u,0,2.7))),[62,8,0]);flash(t,CU.c2,0.15);
    pill('WEIGHT',W/2,330,60,RED,'#fff',t,CU.c2,CU.c3);txtA('×'+Math.round(1+629*ease(seg(u,0.2,1.8)))+' HEAVIER',W/2,470,100,seg(u,0.05,0.3),{fill:RED,sw:22});txtA('≈ 47 TONNES',W/2,590,64,seg(u,1.2,1.5),{fill:'#fff',sw:14})}
  else if(t<CU.c4){const u=t-CU.c3;GI.R.visible=false;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#2B3F7A,#0D1430 80%)');putGuy(S.S,-0.25,0,0,0.45);
    P(t,{expr:u<1.2?'thinking':(u<2.3?'shocked':'scared'),armL:[1.6,0.5],bendL:0.5,curlL:0,armR:[0.5,0.2],bendR:1.4,curlR:0.8,headYaw:0.45});
    S.shot(mix([0.8,2.4,9.5],[0.8,2.3,8.8],ease(seg(u,0,3))),[0.1,2.3,0]);flash(t,CU.c3,0.15);
    bars(W/2,690,0.92*pop(t,CU.c3+0.05),ease(seg(u,0.1,0.9)),ease(seg(u,1.2,2.1)));if(u>2.2)comic('UH-OH',W*0.72,1180,90,t,CU.c3+2.2,{life:0.8,rot:0.1,fill:YEL})}
  else if(t<CU.c5){const u=t-CU.c4;plainAll();const st=ease(seg(u,0,0.5)),fall=ease(seg(u,0.65,1.2));
    GI.put(203,0,-4+2.5*st,-0.25,7.5);GI.pose({legL:0.45*st*(1-fall)+1.5*fall,legR:-0.3*st*(1-fall)+1.5*fall,y:-0.6*fall,lean:-0.25*fall,armL:[0.6*fall,0.6],armR:[0.6*fall,0.6],mouth:'o',worry:0.4,hp:-0.1});
    putGuy(WD.S,206.5,0,12,0.3);const rn=u>0.75;P(t,rn?{...run(t),expr:'panic'}:{expr:'shocked',armL:[0.9,0.4],armR:[0.9,0.4],bendL:1.4,bendR:1.4});
    const shk=u>0.6&&u<1.4?0.3*Math.sin(u*60)*(1-seg(u,0.6,1.4)):0;WD.shot([214+shk,8,40],[202,5.5+shk,0]);flash(t,CU.c4,0.15);
    boneX(W*0.78,820,0.9*pop(t,CU.c4+0.4),seg(u,0.55,0.8),t);comic('CRACK!',W*0.3,700,130,t,CU.c4+0.6,{life:1.0,rot:-0.12,fill:RED});comic('THUD',W*0.4,1200,100,t,CU.c4+1.2,{life:0.7,rot:0.1,fill:'#fff'})}
  else if(t<CU.c6){const u=t-CU.c5;plainAll();GI.put(128,0,-7.0,-PI/2+0.5,7.0);GI.pose({legL:1.5,legR:1.5,y:-0.58,lean:-0.15,armL:[0.4,0.6],armR:[0.4,0.6],mouth:'sad',worry:0.5,hp:-0.15});
    putGuy(WD.S,118.8,6,0.1,0.25);P(t,{expr:u<1.0?'happy':'smug',reachL:[0.35,1.25,0.45],reachR:[-0.35,1.32,0.4],poleL:[1,-0.4,0],poleR:[-1,-0.4,0],curlL:0.6,curlR:0.6,headYaw:-0.2});
    WD.shot(mix([108,14,23],[109.5,13.5,21],ease(seg(u,0,2.7))),[123,8.5,-5]);flash(t,CU.c5,0.15);
    pill('6 m CASTLE WALL',W/2,330,60,GRN,'#111',t,CU.c5,CU.c6);check(W*0.15,470,1.2*pop(t,CU.c5+0.5));txtA('= ENOUGH!',W/2,470,90,seg(u,0.6,0.9),{fill:GRN,sw:20});comic('NOPE',W*0.25,1150,90,t,CU.c5+1.4,{life:0.7,rot:-0.1,fill:YEL})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
