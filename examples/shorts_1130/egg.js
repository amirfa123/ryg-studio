// ===== Could a falling egg really smash a windshield, like the GTA 6 easter egg? (pop culture + GTA 6) =====
const TT=20.2;
const CU={c1:4.95,c2:6.75,c3:9.35,c4:13.45,c5:17.15,c6:18.6};
guy.outfit({snapback:1,chain:1,shades:1,capColor:0x18B26B});
const GL=c=>new THREE.MeshToonMaterial({color:c,transparent:true,opacity:0.5,gradientMap:GM});
function makeEgg(s=1){const e=new THREE.Group();part(e,SPH,toon(0xFFF3DC),[0,0,0],[0.1*s,0.13*s,0.1*s],[0,0,0],0.006);return e}
function lattice(parent,x,z,h,w0,w1,col=0xE23B3B,col2=0xF4F4F4){const T=new THREE.Group();T.position.set(x,0,z);parent.add(T);const n=Math.round(h/1.5);
  for(let i=0;i<n;i++){const y0=i*h/n,y1=(i+1)*h/n,wa=lerp(w0,w1,i/n),wb=lerp(w0,w1,(i+1)/n),m=toon(i%4<2?col:col2);
    for(const [sx,sz] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const a=new THREE.Vector3(sx*wa/2,y0,sz*wa/2),b=new THREE.Vector3(sx*wb/2,y1,sz*wb/2);const L=a.distanceTo(b);const m2=part(T,new THREE.CylinderGeometry(0.06,0.06,L,6),m,[(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2],[1,1,1],[0,0,0],0.004);m2.lookAt(T.localToWorld(b.clone()));m2.rotateX(PI/2)}
    for(const [ax,az,bx,bz] of [[1,1,-1,1],[1,-1,-1,-1],[1,1,1,-1],[-1,1,-1,-1]]){part(T,new THREE.CylinderGeometry(0.035,0.035,wb,5),m,[(ax+bx)*wb/4,y1,(az+bz)*wb/4],[1,1,1],ax===bx?[PI/2,0,0]:[0,0,PI/2],0)}}
  return T}
// ---------- neon street (lib city) with original car + distant tower ----------
const CT=scene('city');CT.S.children.forEach(o=>{if(o.isGroup&&o.position.z>1.5&&o.position.x>-8&&o.position.x<14)o.visible=false});const CAR=makeCar(0x1E7BFF);CAR.c.position.set(0.6,0,0.6);CAR.c.rotation.y=0.35;CT.S.add(CAR.c);
const WS=part(CAR.c,new THREE.PlaneGeometry(0.75,1.5),GL(0x9FE3FF),[0.82,1.08,0],[1,1,1],[0,PI/2,0],0);WS.rotation.set(0,PI/2,0);WS.rotateX(-0.95);
const YOLK=new THREE.Group();CAR.c.add(YOLK);YOLK.position.set(0.86,1.1,0.1);YOLK.rotation.set(0,PI/2,0);YOLK.rotateX(-0.95);
part(YOLK,new THREE.CircleGeometry(0.34,24),toon(0xFFFDF5),[0,0,0.012],[1.2,0.9,1],[0,0,0],0);part(YOLK,new THREE.CircleGeometry(0.13,24),toon(0xFFB21E),[0.03,0.02,0.02],[1,1,1],[0,0,0],0);
for(let k=0;k<7;k++)part(YOLK,new THREE.CircleGeometry(0.06,12),toon(0xFFFDF5),[Math.cos(k*0.9)*0.42,Math.sin(k*0.9)*0.3,0.012],[1,0.6,1],[0,0,k],0);
const SHELLS=new THREE.Group();CAR.c.add(SHELLS);for(let i=0;i<10;i++)part(SHELLS,new THREE.ConeGeometry(0.05,0.03,3),toon(0xFFF3DC),[0,0,0],[1,1,1],[i,i*2,0],0.003);
const CEGG=makeEgg(1.2);CAR.c.add(CEGG);
const TWR=lattice(CT.S,-5.5,-13,22,3.2,0.8);part(TWR,SPH,basic(0xFF2A2A),[0,22.4,0],[0.25,0.25,0.25],[0,0,0],0);
function ctShot(p,l){CT.cam.position.set(...p);CT.cam.lookAt(...l);setBG('sunset');r.setClearColor(0,0);r.render(CT.S,CT.cam)}
// ---------- tower top (high above the city) ----------
const TP={S:new THREE.Scene()};lights(TP.S);TP.cam=new THREE.PerspectiveCamera(36,W/H,0.1,900);
{const S=TP.S;lattice(S,0,0,30,2.4,1.6).position.y=-30;part(S,new THREE.BoxGeometry(2.8,0.15,2.8),toon(0x5E6A7A),[0,0,0],[1,1,1],[0,0,0],0.01);
  for(const [x,z,ry] of [[0,1.4,0],[0,-1.4,0],[1.4,0,PI/2],[-1.4,0,PI/2]]){part(S,new THREE.BoxGeometry(2.8,0.06,0.06),toon(0xFFD23F),[x,0.9,z],[1,1,1],[0,ry,0],0.004);for(let k=-2;k<=2;k++)part(S,new THREE.BoxGeometry(0.05,0.9,0.05),toon(0xFFD23F),[x+(ry?0:k*0.65),0.45,z+(ry?k*0.65:0)],[1,1,1],[0,0,0],0)}
  const ant=lattice(S,0,0,8,1.0,0.2,0xE23B3B,0xF4F4F4);ant.position.set(-0.6,0,-0.6);part(S,SPH,basic(0xFF2A2A),[-0.6,8.3,-0.6],[0.2,0.2,0.2],[0,0,0],0);
  TP.city=new THREE.Group();S.add(TP.city);part(TP.city,new THREE.PlaneGeometry(600,600),toon(0x3A2C5A),[0,-60,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<300;i++){const h=2+hash(i*3)*14;part(TP.city,new THREE.BoxGeometry(3,h,3),toon([0xFF8FB1,0x7FE0D6,0xB59CFF,0xFFD27F][i%4]),[(hash(i*7)-0.5)*260,-60+h/2,(hash(i*11)-0.5)*260],[1,1,1],[0,0,0],0)}
  for(let i=0;i<200;i++)part(TP.city,SPH,basic([0xFF3DA6,0x3FF0FF,0xFFE14D][i%3]),[(hash(i*13)-0.5)*260,-58+hash(i*5)*6,(hash(i*17)-0.5)*260],[0.5,0.5,0.5],[0,0,0],0)}
const TEGG=makeEgg(1.0);TP.S.add(TEGG);
function tpShot(p,l){TP.cam.position.set(...p);TP.cam.lookAt(...l);setBG('sunset');r.setClearColor(0,0);r.render(TP.S,TP.cam)}
// ---------- freefall: egg along the tower ----------
const FF={S:new THREE.Scene()};lights(FF.S);FF.cam=new THREE.PerspectiveCamera(40,W/H,0.1,400);
{const T=lattice(FF.S,-2.2,-1.5,300,2.0,2.0);T.position.y=-150;FF.tw=T}
const FEGG=makeEgg(3.4);FF.S.add(FEGG);FF.lines=new THREE.Group();FF.S.add(FF.lines);for(let i=0;i<40;i++)part(FF.lines,new THREE.BoxGeometry(0.03,2.5,0.03),basic(0xFFFFFF),[(hash(i*3)-0.5)*8,0,(hash(i*5)-0.5)*6-1],[1,1,1],[0,0,0],0);
function ffShot(t,sp){FF.tw.position.y=-150+((t*sp)%60);FF.lines.children.forEach((l,i)=>{l.position.y=((hash(i*7)*20+t*sp*1.6)%20)-10});FEGG.rotation.set(t*3,t*2,t*1.3);
  FF.cam.position.set(1.0,0.6,6.5);FF.cam.lookAt(0,0,0);setBG('linear-gradient(#FF7A59,#FFC27A 55%,#FFE6A8)');r.setClearColor(0,0);r.render(FF.S,FF.cam)}
// ---------- laminated glass cutaway (stage) ----------
const LG=new THREE.Group();scene('stage').S.add(LG);LG.visible=false;
const LGa=part(LG,new THREE.BoxGeometry(3.2,0.32,2.0),GL(0x9FE3FF),[0,0,0],[1,1,1],[0,0,0],0.02),LGp=part(LG,new THREE.BoxGeometry(3.2,0.12,2.0),toon(0xFFC531),[0,0,0],[1,1,1],[0,0,0],0.02),LGb=part(LG,new THREE.BoxGeometry(3.2,0.32,2.0),GL(0x9FE3FF),[0,0,0],[1,1,1],[0,0,0],0.02);
const LGEGG=new THREE.Group();LG.add(LGEGG);part(LGEGG,new THREE.CircleGeometry(0.5,24),toon(0xFFFDF5),[0,0,0],[1.2,1,1],[-PI/2,0,0],0);part(LGEGG,new THREE.CircleGeometry(0.2,24),toon(0xFFB21E),[0,0.01,0],[1,1,1],[-PI/2,0,0],0);
// ---------- 2D ----------
function speedo(x,y,R,v,max,col){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,25,0.85)';g.strokeStyle=col;g.lineWidth=10;g.beginPath();g.arc(0,0,R,PI,0);g.closePath();g.fill();g.stroke();
  for(let i=0;i<=8;i++){const a=PI+i/8*PI;g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(Math.cos(a)*R*0.82,Math.sin(a)*R*0.82);g.lineTo(Math.cos(a)*R*0.95,Math.sin(a)*R*0.95);g.stroke()}
  const a=PI+clamp(v/max)*PI;g.strokeStyle=col;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R*0.8,Math.sin(a)*R*0.8);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,0,14,0,7);g.fill();g.restore();
  txt(Math.round(v)+' km/h',x,y+60,58,{fill:col,sw:12})}
function cracks(x,y,s,k){g.save();g.translate(x,y);g.strokeStyle='#FFFFFF';g.lineWidth=5;g.lineCap='round';for(let i=0;i<9;i++){const a=i/9*PI*2+0.3;let px=0,py=0;g.beginPath();g.moveTo(0,0);for(let j=1;j<=3;j++){px+=Math.cos(a+(hash(i*3+j)-0.5)*0.8)*40*s*k;py+=Math.sin(a+(hash(i*3+j)-0.5)*0.8)*22*s*k;g.lineTo(px,py)}g.stroke()}g.restore()}
function eggIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFF3DC';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.ellipse(0,0,46,60,0,0,7);g.fill();g.stroke();g.restore()}
// ---------- scenes ----------
const P0=[4.4,2.4,13.5],L0=[0.7,1.6,0.8];
function openScene(t){YOLK.visible=false;SHELLS.visible=false;CEGG.visible=false;putGuy(CT.S,1.9,0,2.1,-0.3);const sw=Math.sin(t*2*PI/(TT/6));
  guy.pose({armL:[0.4,0],armR:[0.4+0.05*sw,0],headPitch:-0.35,headYaw:0.35+0.08*sw,mouth:'o',mouthSize:0.6,blink:BLINK(t),look:0.2,lookY:0.6,tilt:0.02*sw})}
window.render=function(t){g.clearRect(0,0,W,H);LG.visible=false;
  if(t<CU.c1){openScene(t);const k=ease(seg(t,0.2,CU.c1));ctShot(mix(P0,[4.8,2.2,12.2],k),mix(L0,[0.6,2.6,-2],k*0.5));
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('COULD A FALLING EGG',W/2,200,76,{sw:18});txt('REALLY SMASH A',W/2,310,80,{fill:'#3FF0FF',sw:18});txt('WINDSHIELD?',W/2,435,124,{fill:'#FFD23F',sw:26});g.restore();
    if(t>2.8){const s=pop(t,2.8);g.save();g.translate(W*0.78,820);g.scale(s,s);panel(0,0,240,240,'rgba(255,255,255,0.92)','#111',40);eggIcon(0,0,1.4);g.restore()}
    pill('GTA 6 EASTER EGG',W/2,1640,64,'#FF3DA6','#fff',t,3.0,CU.c1-0.1);comic('HMM',W*0.22,860,90,t,1.4,{life:1.0,rot:-0.1,fill:'#3FF0FF'})}
  else if(t<CU.c2){const u=t-CU.c1,drop=u>1.15;putGuy(TP.S,0.2,0.075,0.2,0.6);
    const hand=[0.25,1.35,0.55];guy.pose(drop?{armL:[0.4,0],armR:[1.5,0.2],mouth:'grin',blink:BLINK(t),headPitch:0.45,look:0.3,lookY:-0.8}:{armL:[0.4,0],reachR:hand,mouth:'smile',blink:BLINK(t),headPitch:0.2,lookY:-0.4});
    TP.S.updateMatrixWorld(true);const hw=holder.localToWorld(new THREE.Vector3(hand[0]+0.05,hand[1]+0.12,hand[2]+0.12));const d=Math.max(0,u-1.15);TEGG.position.set(hw.x+d*0.6,hw.y-4.9*d*d,hw.z+d*0.5);TEGG.rotation.set(d*4,0,d*3);
    tpShot(mix([3.6,2.4,4.4],[3.2,1.6,3.6],ease(clamp(u/1.8))),[0.2,0.9,0.3]);flash(t,CU.c1,0.15);
    pill('TALL TOWER',W/2,1640,66,'#E23B3B','#fff',t,5.2,CU.c2);comic('OOPS',W*0.7,700,100,t,CU.c1+1.2,{life:0.8,rot:0.12,fill:'#FFD23F'})}
  else if(t<CU.c3){const u=t-CU.c2;const v=lerp(0,120,1-Math.exp(-u*1.1));ffShot(t,8+u*14);flash(t,CU.c2,0.15);
    speedo(W/2,560,190,v,140,'#FFD23F');comic('WHOOSH',W*0.28,1180,96,t,6.9,{life:0.9,rot:-0.1,fill:'#3FF0FF'});
    if(u>1.0){const s=pop(t,CU.c2+1.0);g.save();g.translate(W/2,860);g.scale(s,s);txt('100+ KM/H',0,0,110,{fill:'#FF4A4A',sw:22});g.restore()}
    pill('TERMINAL SPEED',W/2,1640,66,'#FFD23F','#111',t,7.6,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3,ti=0.7,hit=u>ti;openScene(t);holder.position.set(3.0,0,-1.7);holder.rotation.y=-1.0;guy.pose({armL:[2.2,0.2],armR:[2.2,0.2],bendL:1.3,bendR:1.3,mouth:hit?'teeth':'o',teethGap:0.6,blink:false,wide:hit,headYaw:-0.4});
    CEGG.visible=!hit;CEGG.position.set(0.88+(1-u/ti)*0.1,1.12+lerp(3,0,u/ti),0.1);CEGG.rotation.set(u*2,0,u);
    YOLK.visible=hit;YOLK.scale.setScalar(hit?lerp(0.2,1,easeOut(seg(u,ti,ti+0.25))):0.01);
    SHELLS.visible=hit&&u<ti+1.8;SHELLS.children.forEach((p,i)=>{const d=(u-ti)*0.6,a=i/10*PI*2;p.position.set(0.9+Math.cos(a)*d*1.6,1.15+d*2.2*(0.5+hash(i))-d*d*5,0.1+Math.sin(a)*d*1.8)});
    const slow=hit?ease(seg(u,ti,ti+2.5)):0;ctShot(mix([5.6,3.4,1.9],[4.8,3.0,1.5],slow),[1.3,1.1,0.3]);flash(t,CU.c3,0.15);flash(t,CU.c3+ti,0.12);
    if(hit){comic('SPLAT!',W*0.32,640,150,t,CU.c3+ti,{life:1.0,rot:-0.1,fill:'#FFD23F'});
      panel(W/2,380,860,260,'rgba(10,12,30,0.88)','#FFD23F');txt('WHERE THE ENERGY GOES',W/2,300,44,{fill:'#FFD23F',sw:10});bar(W/2-380,350,760,70,easeOut(seg(u,ti+0.6,ti+1.6))*0.95,'#FFD23F','BREAKING THE EGG');txt('WINDSHIELD: BARELY ANY',W/2,470,36,{fill:'#fff',sw:8})}
    pill('SLOW-MO',W*0.8,1640,54,'#fff','#111',t,CU.c3+0.1,CU.c3+ti+0.3);pill('SOFT SHELL',W/2,1640,66,'#FFF3DC','#111',t,CU.c3+ti+1.2,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;const s=scene('stage');LG.visible=true;LG.position.set(-0.5,1.4,0);LG.rotation.set(0.45,-0.5+0.08*Math.sin(t),0);
    const sp=easeOut(seg(t,CU.c4+0.4,CU.c4+1.3))*(1-easeOut(seg(t,16.0,16.6)));LGa.position.y=0.24+sp*0.75;LGp.position.y=0;LGb.position.y=-0.24-sp*0.75;LGEGG.position.y=LGa.position.y+0.17;
    putGuy(s.S,2.0,0,0.4,-0.6,0.95);guy.pose(idle(t,{armR:[1.5,0.5],bendR:0.2,mouth:'smile',headYaw:0.3}));
    setBG('teal');s.shot([0.4,2.6,10.5],[0.4,1.5,0]);flash(t,CU.c4,0.15);
    const pa=proj(LG.localToWorld(new THREE.Vector3(0,LGa.position.y,0)),s.cam),pp=proj(LG.localToWorld(new THREE.Vector3(0,0,0)),s.cam),pb=proj(LG.localToWorld(new THREE.Vector3(0,LGb.position.y,0)),s.cam);
    if(sp>0.3){g.save();g.globalAlpha=clamp((sp-0.3)*3);txt('GLASS',W*0.2,pa[1]-20,48,{fill:'#9FE3FF',sw:10});txt('PLASTIC',W*0.2,pp[1]-20,54,{fill:'#FFC531',sw:11});txt('GLASS',W*0.2,pb[1]-20,48,{fill:'#9FE3FF',sw:10});g.restore()}
    if(t>16.3){const c=proj(LG.localToWorld(new THREE.Vector3(0,LGa.position.y+0.17,0)),s.cam);cracks(c[0],c[1],1.6,easeOut(seg(t,16.3,16.6)));comic('HOLDS!',W*0.62,640,110,t,16.4,{life:0.8,rot:0.1,fill:'#5BE37A'})}
    pill('LAMINATED GLASS',W/2,1640,66,'#FFC531','#111',t,14.0,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;openScene(t);holder.position.set(2.4,0,2.3);YOLK.visible=true;YOLK.scale.setScalar(1);
    guy.pose({armL:[1.3,-0.4],armR:[1.3,-0.4],bendL:1.2,bendR:1.2,mouth:'grin',blink:BLINK(t),headYaw:0.25,jump:0.04*Math.abs(Math.sin(t*6))});
    ctShot([5.6,2.8,10.5],[1.3,1.3,0.6]);flash(t,CU.c5,0.15);
    panel(W/2,400,760,220,'rgba(10,12,30,0.88)','#5BE37A');txt('WINDSHIELD  1',W/2,360,62,{fill:'#5BE37A',sw:12});txt('EGG  0',W/2,450,62,{fill:'#FFD23F',sw:12});
    comic('WINS!',W*0.7,700,120,t,17.6,{life:0.9,rot:0.1,fill:'#5BE37A'})}
  else{const tt=t-TT;openScene(tt);const k=ease(seg(t,CU.c6,TT-0.1));ctShot(mix([5.8,2.6,15],P0,k),L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
