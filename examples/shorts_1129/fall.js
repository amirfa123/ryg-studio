// ===== Could you survive falling out of a plane without a parachute like in GTA? (crazy what-if + GTA 6) =====
const TT=20.9;
const CU={c1:4.25,c2:6.85,c3:9.45,c4:13.65,c5:15.45,c6:17.95,c7:19.25};
guy.outfit({snapback:1,chain:1,shades:1,capColor:0x1E7BFF});
const WMAT=c=>new THREE.MeshToonMaterial({color:c,gradientMap:GM,side:THREE.DoubleSide});
// ---------- clouds helper ----------
function cloud(parent,x,y,z,s){const c=new THREE.Group();c.position.set(x,y,z);c.scale.setScalar(s);parent.add(c);const m=toon(0xFFFFFF);for(let k=0;k<5;k++)part(c,SPH,m,[(k-2)*0.9,0.2*hash(k*3+x),0.3*hash(k+z)],[1.1-Math.abs(k-2)*0.18,0.7,0.8],[0,0,0],0.01);return c}
// ---------- plane interior (original cargo plane, rear ramp open) ----------
const PL={S:new THREE.Scene()};lights(PL.S);PL.cam=new THREE.PerspectiveCamera(50,W/H,0.1,900);
{const S=PL.S,F=WMAT(0x5E6A7A),R=toon(0x46505E),Y=toon(0xFFC531);
  part(S,new THREE.BoxGeometry(3.3,0.2,12),toon(0x3B4350),[0,-0.1,6],[1,1,1],[0,0,0],0.01);
  for(let i=0;i<12;i++)part(S,new THREE.BoxGeometry(3.2,0.02,0.12),Y,[0,0.01,0.3+i*0.9],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(3.3,0.04,0.25),toon(0xE23B3B),[0,0.02,0.15],[1,1,1],[0,0,0],0);
  for(const s of [-1,1])part(S,new THREE.BoxGeometry(0.15,3.6,12),F,[s*1.6,1.8,6],[1,1,1],[0,0,0],0.01);
  part(S,new THREE.BoxGeometry(3.3,0.15,12),F,[0,3.6,6],[1,1,1],[0,0,0],0.01);
  for(let i=0;i<7;i++){const z=0.1+i*1.8;for(const s of [-1,1])part(S,new THREE.BoxGeometry(0.12,3.6,0.18),R,[s*1.5,1.8,z],[1,1,1],[0,0,0],0.008);part(S,new THREE.BoxGeometry(3.2,0.14,0.18),R,[0,3.5,z],[1,1,1],[0,0,0],0.008)}
  // seats along walls
  for(let i=0;i<5;i++)for(const s of [-1,1]){part(S,new THREE.BoxGeometry(0.6,0.1,0.8),toon(0xE0574F),[s*1.2,0.7,2.4+i*1.6],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.1,0.8,0.8),toon(0xC4463F),[s*1.45,1.1,2.4+i*1.6],[1,1,1],[0,0,0],0.01)}
  // jump light
  PL.lamp=basic(0x30FF60);part(S,new THREE.BoxGeometry(0.4,0.25,0.1),toon(0x222230),[1.0,3.0,0.3],[1,1,1],[0,0,0],0.01);part(S,SPH,PL.lamp,[1.0,3.0,0.36],[0.12,0.09,0.05],[0,0,0],0);
  // outside: clouds far below + neon city glow
  PL.out=new THREE.Group();S.add(PL.out);
  for(let i=0;i<26;i++)cloud(PL.out,(hash(i*3)-0.5)*160,-22-hash(i*5)*14,-30-hash(i*7)*160,3+hash(i)*3);
  for(let i=0;i<220;i++)part(PL.out,SPH,basic([0xFF3DA6,0x3FF0FF,0xFFE14D][i%3]),[(hash(i*11)-0.5)*320,-60,-60-hash(i*13)*260],[0.6,0.6,0.6],[0,0,0],0)}
function plShot(p,l){PL.cam.position.set(...p);PL.cam.lookAt(...l);setBG('sunset');r.setClearColor(0,0);r.render(PL.S,PL.cam)}
// ---------- open sky (freefall) ----------
const SK={S:new THREE.Scene()};lights(SK.S);SK.cam=new THREE.PerspectiveCamera(34,W/H,0.1,900);SK.cl=[];
for(let i=0;i<40;i++){const c=cloud(SK.S,(hash(i*3.1)-0.5)*70,0,-8-hash(i*7.7)*60,1.5+hash(i)*2.5);c.userData.y0=hash(i*5.3)*120;SK.cl.push(c)}
function skyClouds(t,sp){for(const c of SK.cl){c.position.y=((c.userData.y0+t*sp)%120)-60}}
function skShot(p,l,bgk='day'){SK.cam.position.set(...p);SK.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(SK.S,SK.cam)}
// fuselage chunk (open tube section)
const CHK=new THREE.Group();SK.S.add(CHK);CHK.visible=false;
{part(CHK,new THREE.CylinderGeometry(2,2,4.2,40,1,true),WMAT(0xF2F2F6),[0,0,0],[1,1,1],[PI/2,0,0],0.03);
 part(CHK,new THREE.CylinderGeometry(1.95,1.95,4.1,40,1,true,PI*0.9,PI*0.2),WMAT(0x2F7BFF),[0,0,0],[1,1,1],[PI/2,0,0],0);
 part(CHK,new THREE.BoxGeometry(3.6,0.12,4.1),toon(0x3B4350),[0,-1.2,0],[1,1,1],[0,0,0],0.01);
 for(let k=0;k<3;k++)for(const s of [-1,1])part(CHK,SPH,basic(0x9FE3FF),[s*2.0,0.5,-1.3+k*1.3],[0.05,0.26,0.2],[0,0,0],0);
 // torn edges (jagged teeth)
 for(let k=0;k<16;k++){const a=k/16*PI*2;part(CHK,new THREE.ConeGeometry(0.22,0.5,4),toon(0xD7DBE3),[Math.cos(a)*1.98,Math.sin(a)*1.98,2.2+0.1*hash(k)],[1,1,0.4],[PI/2,0,0],0)}
 part(CHK,new THREE.BoxGeometry(0.7,0.12,0.7),toon(0xE0574F),[0.9,-0.75,0.4],[1,1,1],[0,0,0],0.01);part(CHK,new THREE.BoxGeometry(0.7,0.8,0.12),toon(0xC4463F),[0.9,-0.4,0.05],[1,1,1],[0,0,0],0.01)}
// ---------- snowy mountain ----------
const SN={S:new THREE.Scene()};lights(SN.S);SN.cam=new THREE.PerspectiveCamera(34,W/H,0.1,900);
const SLOPE=0.42;SN.slope=new THREE.Group();SN.slope.rotation.x=SLOPE;SN.S.add(SN.slope);
{part(SN.slope,new THREE.PlaneGeometry(260,260),toon(0xF4F8FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);
 for(let i=0;i<60;i++){const x=(hash(i*3)-0.5)*80,z=(hash(i*5)-0.5)*160;if(Math.abs(x)<5)continue;const tr=new THREE.Group();tr.position.set(x,0,z);SN.slope.add(tr);tr.rotation.x=-SLOPE;for(let k=0;k<3;k++)part(tr,new THREE.ConeGeometry(1.3-k*0.32,1.6,10),toon(0x2E7D4F),[0,1.0+k*0.9,0],[1,1,1],[0,0,0],0.015);part(tr,new THREE.ConeGeometry(0.5,0.6,10),toon(0xFFFFFF),[0,3.6,0],[1,1,1],[0,0,0],0)}
 for(let i=0;i<14;i++){const m=new THREE.Group();m.position.set((hash(i*9)-0.5)*300,0,-180-hash(i*4)*80);SN.S.add(m);part(m,new THREE.ConeGeometry(30+hash(i)*25,60+hash(i*2)*40,6),toon(0x9AA8C2),[0,30,0],[1,1,1],[0,hash(i),0],0.04);part(m,new THREE.ConeGeometry(12,22,6),toon(0xFFFFFF),[0,62+hash(i*2)*20,0],[1,1,1],[0,hash(i),0],0)}}
const SCHK=CHK.clone();SN.slope.add(SCHK);SCHK.visible=false;
const SPRAY=new THREE.Group();SN.slope.add(SPRAY);for(let i=0;i<40;i++)part(SPRAY,SPH,toon(0xFFFFFF),[0,0,0],[0.3,0.3,0.3],[0,0,0],0.005);
function snShot(p,l){SN.cam.position.set(...p);SN.cam.lookAt(...l);setBG('linear-gradient(#5FA8FF,#BFE2FF 60%,#EEF7FF)');r.setClearColor(0,0);r.render(SN.S,SN.cam)}
// snow drift + trees (flat ground, for the soft landing)
const DR={S:new THREE.Scene()};lights(DR.S);DR.cam=new THREE.PerspectiveCamera(34,W/H,0.1,400);
{part(DR.S,new THREE.PlaneGeometry(200,200),toon(0xF4F8FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);
 part(DR.S,SPH,toon(0xFFFFFF),[0,-0.3,0],[2.6,1.5,2.4],[0,0,0],0.02);
 DR.front=part(DR.S,SPH,toon(0xF8FBFF),[0,-0.2,1.0],[2.2,0.95,1.5],[0,0,0],0.02);
 for(const [x,z,s] of [[-3.4,-1.5,1.3],[3.6,-2.2,1.6],[-6,-5,1.8],[6.5,-6,2],[1,-8,2.2],[-2,-11,2.4]]){const tr=new THREE.Group();tr.position.set(x,0,z);tr.scale.setScalar(s);DR.S.add(tr);part(tr,cap(0.12,0.8),toon(0x6B4426),[0,0.4,0]);for(let k=0;k<3;k++)part(tr,new THREE.ConeGeometry(1.0-k*0.25,1.3,10),toon(0x2E7D4F),[0,1.0+k*0.75,0],[1,1,1],[0,0,0],0.012);part(tr,new THREE.ConeGeometry(0.42,0.5,10),toon(0xFFFFFF),[0,3.05,0],[1,1,1],[0,0,0],0)}
 DR.puff=new THREE.Group();DR.S.add(DR.puff);for(let i=0;i<30;i++)part(DR.puff,SPH,toon(0xFFFFFF),[0,0,0],[0.22,0.22,0.22],[0,0,0],0.004)}
function drShot(p,l){DR.cam.position.set(...p);DR.cam.lookAt(...l);setBG('linear-gradient(#7DB8FF,#D8EEFF 70%)');r.setClearColor(0,0);r.render(DR.S,DR.cam)}
// concrete lot + watermelon
const CO={S:new THREE.Scene()};lights(CO.S);CO.cam=new THREE.PerspectiveCamera(34,W/H,0.1,400);
{part(CO.S,new THREE.PlaneGeometry(200,200),toon(0x8E8E98),[0,0,0],[1,1,1],[-PI/2,0,0],0);for(let i=-10;i<10;i++)part(CO.S,new THREE.PlaneGeometry(0.06,200),toon(0x76767F),[i*2.5,0.005,0],[1,1,1],[-PI/2,0,0],0);for(let i=-10;i<10;i++)part(CO.S,new THREE.PlaneGeometry(200,0.06),toon(0x76767F),[0,0.005,i*2.5],[1,1,1],[-PI/2,0,0],0);
 part(CO.S,new THREE.BoxGeometry(30,6,0.5),toon(0xB9B2A6),[0,3,-6],[1,1,1],[0,0,0],0.02);for(let i=-6;i<6;i++)part(CO.S,new THREE.BoxGeometry(0.1,6,0.55),toon(0xA39C90),[i*2.5,3,-6],[1,1,1],[0,0,0],0);
 CO.mel=new THREE.Group();CO.S.add(CO.mel);part(CO.mel,SPH,toon(0x2F9E44),[0,0,0],[0.55,0.45,0.45],[0,0,0],0.01);for(let k=0;k<6;k++)part(CO.mel,new THREE.TorusGeometry(0.5,0.035,6,30),toon(0x1D6B2C),[0,0,0],[1.1,0.9,0.9],[0,k/6*PI,0],0);
 CO.bits=new THREE.Group();CO.S.add(CO.bits);for(let i=0;i<22;i++)part(CO.bits,SPH,toon(i%3?0xFF4A5E:0x2F9E44),[0,0,0],[0.14,0.1,0.12],[i,i*2,0],0.004);
 CO.splat=part(CO.S,new THREE.CircleGeometry(1,32),toon(0xE8384F),[0,0.02,0],[1,1,1],[-PI/2,0,0],0)}
function coShot(p,l){CO.cam.position.set(...p);CO.cam.lookAt(...l);setBG('linear-gradient(#9FB6CC,#DDE6EE)');r.setClearColor(0,0);r.render(CO.S,CO.cam)}
// ---------- poses ----------
const spread=(t,o={})=>({armL:[1.45+0.08*Math.sin(t*14),0.15],armR:[1.45+0.08*Math.sin(t*14+1),0.15],bendL:0.35,bendR:0.35,legL:[0.25,0.6,0,-0.35],legR:[0.25,0.6,0,0.35],mouth:'o',mouthSize:1.0,wide:true,blink:false,...o});
// ---------- 2D ----------
function speedo(x,y,R,v,max,label,col){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,25,0.85)';g.strokeStyle=col;g.lineWidth=10;g.beginPath();g.arc(0,0,R,PI,0);g.closePath();g.fill();g.stroke();
  for(let i=0;i<=8;i++){const a=PI+i/8*PI;g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(Math.cos(a)*R*0.82,Math.sin(a)*R*0.82);g.lineTo(Math.cos(a)*R*0.95,Math.sin(a)*R*0.95);g.stroke()}
  const a=PI+clamp(v/max)*PI;g.strokeStyle=col;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R*0.8,Math.sin(a)*R*0.8);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,0,14,0,7);g.fill();g.restore();
  txt(Math.round(v)+' km/h',x,y+55,52,{fill:col,sw:11});if(label)txt(label,x,y-R-40,44,{fill:'#fff',sw:10})}

function parachuteNo(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FF7A1A';g.strokeStyle='#111';g.lineWidth=9;g.beginPath();g.arc(0,0,90,PI,0);g.quadraticCurveTo(45,-15,0,0);g.quadraticCurveTo(-45,-15,-90,0);g.closePath();g.fill();g.stroke();
  g.lineWidth=5;for(const x2 of [-85,-30,30,85]){g.beginPath();g.moveTo(x2,-4);g.lineTo(0,110);g.stroke()}g.fillStyle='#3FB8FF';g.beginPath();g.arc(0,112,16,0,7);g.fill();g.stroke();g.restore();cross(x,y+20,s*2.2)}
function stopwatch(x,y,R,sec,col='#FFD23F'){g.save();g.translate(x,y);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=12;g.fillRect(-18,-R-40,36,30);g.strokeRect(-18,-R-40,36,30);g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();
  g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.arc(0,0,R*0.85,-PI/2,-PI/2+2*PI*(Math.min(sec,12)/12));g.closePath();g.fill();g.restore();txt(Math.floor(sec)+' s',x,y+R+56,R*0.62,{fill:col,sw:12})}
function altimeter(x,y,h,km){panel(x,y,250,h+120,'rgba(10,12,30,0.86)','#3FF0FF',30);const top=y-h/2,bot=y+h/2;
  // Everest marker at 8.85 km
  const ey=bot-(8.85/10)*h;g.save();g.fillStyle='#8B9BB4';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.moveTo(x-110,bot);g.lineTo(x-40,ey);g.lineTo(x+30,bot);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.moveTo(x-40,ey);g.lineTo(x-58,ey+40);g.lineTo(x-22,ey+40);g.closePath();g.fill();g.restore();
  g.save();g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(x+70,top);g.lineTo(x+70,bot);g.stroke();for(let k=0;k<=10;k++){g.beginPath();g.moveTo(x+70,bot-k/10*h);g.lineTo(x+(k%5?88:104),bot-k/10*h);g.stroke()}g.restore();
  const yy=bot-km/10*h;g.save();g.fillStyle='#FF3DA6';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.moveTo(x+60,yy);g.lineTo(x+20,yy-22);g.lineTo(x+20,yy+22);g.closePath();g.fill();g.stroke();g.restore();
  txt(km.toFixed(1)+' KM',x,top-30,44,{fill:'#3FF0FF',sw:10});txt('EVEREST',x-40,ey-28,26,{fill:'#fff',sw:7})}
function forceBar(x,y,w,f,col,lab){txt(lab,x,y-50,40,{fill:'#fff',sw:10});bar(x-w/2,y-28,w,56,f,col)}
// ---------- scenes ----------
const P0=[0.5,2.3,7.6],L0=[0,1.6,0.6];
function openScene(t){putGuy(PL.S,0,0,0.9,0.25);PL.out.position.z=((t/TT)*40)%40;PL.out.position.y=0;
  const sw=Math.sin(t*2*PI/(TT/8));guy.pose({armL:[1.1+0.12*sw,0.1],armR:[1.1-0.12*sw,0.1],bendL:0.3,bendR:0.3,tilt:0.04*sw,legL:[0,0,0,-0.12],legR:[0,0,0,0.12],mouth:'o',mouthSize:0.7,blink:BLINK(t),headYaw:-0.25+0.1*sw,look:-0.5});
  PL.lamp.color.set((((t/TT)*20)%1)<0.5?0x30FF60:0x0E5A22)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();CHK.visible=false;
  if(t<CU.c1){openScene(t);const k=ease(seg(t,0.3,CU.c1));plShot(mix(P0,[0.4,2.2,7.0],k),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('COULD YOU SURVIVE',W/2,190,84,{sw:18});txt('FALLING OUT OF A PLANE',W/2,300,72,{fill:'#3FF0FF',sw:16});txt('WITHOUT A',W/2,410,80,{sw:18});txt('PARACHUTE?',W/2,520,130,{fill:'#FFD23F',sw:26});g.restore();
    if(t>2.2&&t<CU.c1-0.2){const s=pop(t,2.2);g.save();g.translate(W*0.8,860);g.scale(s,s);panel(0,40,300,320,'rgba(255,255,255,0.92)','#111',40);parachuteNo(0,0,1.0);g.restore()}
    comic('GULP',W*0.2,820,90,t,1.3,{life:1.0,rot:-0.12,fill:'#3FF0FF'})}
  else if(t<CU.c2){const u=t-CU.c1;skyClouds(t,8+u*6);putGuy(SK.S,0,0,0,0);holder.rotation.set(PI/2,0,0.15*Math.sin(t*1.3));guy.pose(spread(t));
    skShot([9.5,-2.0,1.6+u*0.15],[0,0,1.0],'day');flash(t,CU.c1,0.15);
    const sec=lerp(0,12,seg(t,4.6,6.6)**1.6);stopwatch(W*0.24,520,120,sec);
    speedo(W*0.72,600,150,lerp(0,200,seg(t,4.6,6.6)**0.6),220,'',`#FFD23F`);
    comic('AAAAH!',W*0.5,1150,110,t,4.4,{life:1.2,rot:-0.08,fill:'#FF7A1A'});pill('12 SECONDS',W/2,1640,70,'#FFD23F','#111',t,5.0,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;skyClouds(t,30);putGuy(SK.S,0,0,0,0);holder.rotation.set(PI/2,0,0.1*Math.sin(t*1.7));guy.pose(spread(t,{mouth:'teeth',teethGap:1}));
    skShot([0.6,-7.5,0.9],[0,0,0.9],'day');flash(t,CU.c2,0.15);
    speedo(W/2,560,170,200+3*Math.sin(t*9),220,'TOP SPEED',`#FF4A4A`);
    if(t>7.4){const k1=easeOut(seg(t,7.4,7.9));arrow(W*0.14,1250,W*0.14,lerp(1250,1000,k1),'#3FF0FF',24);arrow(W*0.86,1000,W*0.86,lerp(1000,1250,k1),'#FF7A1A',24);txt('AIR',W*0.14,1300,46,{fill:'#3FF0FF',sw:10});txt('GRAVITY',W*0.86,950,46,{fill:'#FF7A1A',sw:10})}
    pill('TERMINAL VELOCITY',W/2,1640,64,'#FF4A4A','#fff',t,7.3,CU.c3);comic('200!',W*0.3,860,120,t,7.6,{life:1.0,rot:0.1,fill:'#FFD23F'})}
  else if(t<CU.c4){const u=t-CU.c3;skyClouds(t,22);CHK.visible=true;CHK.position.set(0,0,0);CHK.rotation.set(0.25+0.05*Math.sin(t*1.5),0.55+u*0.06,0.2*Math.sin(t*0.9));
    putGuy(CHK,0.2,-1.14,-0.6,0.3);holder.rotation.set(0,0.3,0);
    guy.pose({...SIT,armL:[0.9+0.1*Math.sin(t*9),0.2],armR:[2.4,0.1],bendL:0.6,bendR:0.4,mouth:'o',mouthSize:0.9,wide:true,blink:false,tilt:0.05*Math.sin(t*6)});
    skShot([4.2,2.0,15.5],[0,-0.6,0],'linear-gradient(#3E7DD6,#9ED3FF 70%)');flash(t,CU.c3,0.15);
    altimeter(W*0.84,680,560,lerp(10,0.5,seg(t,10.9,CU.c4)));
    pill('10 KM FALL',W*0.38,330,62,'#3FF0FF','#111',t,11.1,CU.c4);pill('WORLD RECORD',W*0.38,450,52,'#FFD23F','#111',t,11.9,CU.c4);
    comic('WHAT?!',W*0.3,1150,100,t,12.4,{life:0.9,rot:-0.1,fill:'#FF3DA6'})}
  else if(t<CU.c5){const u=t-CU.c4;SCHK.visible=true;const z=-14+u*u*3+u*9;SCHK.position.set(0,1.95,z);SCHK.rotation.set(0,0.4+u*0.25,0);
    SPRAY.children.forEach((p,i)=>{const ph=((u*2.4+hash(i))%1);p.position.set(Math.cos(i*2.4)*(1.6+ph*3),0.3+ph*(2.5+hash(i*3)*2)-ph*ph*3,z+2.2+ph*3*hash(i*5));p.visible=u>0.05});
    SN.S.updateMatrixWorld(true);const wp=SCHK.getWorldPosition(new THREE.Vector3());snShot([wp.x+10,wp.y+8,wp.z+18],[wp.x,wp.y+0.5,wp.z]);flash(t,CU.c4,0.15);comic('FWOOOSH',W*0.62,640,100,t,13.9,{life:1.0,rot:0.08,fill:'#3FF0FF'});pill('SNOWY SLOPE',W/2,1640,66,'#FFFFFF','#111',t,14.2,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5,ti=0.55;const y=u<ti?lerp(9,0.3,(u/ti)**2):lerp(0.3,-0.35,easeOut(seg(u,ti,ti+1.4)));putGuy(DR.S,0,y,0.6,0.15);
    guy.pose(u<ti?{armL:[2.8,0],armR:[2.8,0],mouth:'o',wide:true,blink:false}:{armL:[2.4,0.1],armR:[2.4,0.1],bendL:0.3,bendR:0.3,mouth:u>1.5?'grin':'o',mouthSize:0.7,blink:BLINK(t)});
    DR.puff.children.forEach((p,i)=>{const d=u-ti;if(d<0||d>1.2){p.visible=false;return}p.visible=true;const a=i/30*PI*2;p.position.set(Math.cos(a)*(0.6+d*2.2),0.6+d*2.4*hash(i)-d*d*2.2,0.6+Math.sin(a)*(0.6+d*1.8))});
    drShot([1.2,2.2,9.2],[0,1.2,0]);flash(t,CU.c5,0.15);comic('FLUMP',W*0.7,700,100,t,CU.c5+ti,{life:0.8,rot:0.1,fill:'#FFFFFF'});
    if(t>16.3){panel(W/2,450,860,330,'rgba(10,12,30,0.86)','#5BE37A');txt('SLOW STOP',W/2,345,56,{fill:'#5BE37A',sw:12});forceBar(W/2,470,640,0.25,'#5BE37A','FORCE ON YOU');const k=easeOut(seg(t,16.6,17.4));txt('STOPPING DISTANCE: '+(k*2).toFixed(1)+' m',W/2,575,40,{fill:'#fff',sw:9})}
    pill('LESS FORCE',W/2,1640,66,'#5BE37A','#111',t,16.8,CU.c6)}
  else if(t<CU.c7){const u=t-CU.c6,ti=0.38,hit=u>ti;putGuy(CO.S,-1.1,0,0.6,0.5);
    guy.pose(hit?{armL:[2.6,-0.4],armR:[2.6,-0.4],bendL:1.6,bendR:1.6,mouth:'teeth',teethGap:0.6,blink:false,brow:-0.02,tilt:-0.05}:{armL:[0.4,0],armR:[0.4,0],mouth:'o',mouthSize:0.8,blink:false,look:0.4,lookY:0.6});
    CO.mel.visible=!hit;CO.mel.position.set(0.6,lerp(7,0.45,(u/ti)**2),0.4);CO.mel.rotation.set(u*4,u*3,0);
    CO.splat.visible=hit;CO.splat.position.set(0.6,0.02,0.4);CO.splat.scale.setScalar(hit?0.6+0.7*easeOut(seg(u,ti,ti+0.15)):0);
    CO.bits.children.forEach((p,i)=>{const d=u-ti;p.visible=hit&&d<1.0;const a=i/22*PI*2,sp=1.5+hash(i)*2.5;p.position.set(0.6+Math.cos(a)*sp*d,Math.max(0.05,0.3+(3+hash(i*3)*3)*d-6*d*d),0.4+Math.sin(a)*sp*d*0.8)});
    coShot([0.0,2.2,8.2],[-0.4,1.0,0.3]);flash(t,CU.c6,0.12);
    if(hit){comic('SPLAT!',W*0.62,760,130,t,CU.c6+ti,{life:0.9,rot:-0.1,fill:'#FF4A5E'});panel(W/2,400,860,240,'rgba(10,12,30,0.86)','#FF4A4A');txt('INSTANT STOP',W/2,345,56,{fill:'#FF4A4A',sw:12});forceBar(W/2,465,640,1,'#FF4A4A','')}
    pill('CONCRETE = NOPE',W/2,1640,66,'#FF4A4A','#fff',t,18.5,CU.c7)}
  else{const tt=t-TT;openScene(tt);const k=ease(seg(t,CU.c7,TT-0.1));plShot(mix([0.9,2.5,9.0],P0,k),L0);flash(t,CU.c7,0.15)}
  vignette();captions(t)};
