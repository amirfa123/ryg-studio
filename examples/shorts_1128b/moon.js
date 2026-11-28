// ===== What would happen if you jumped on a trampoline on the Moon? (crazy what-if, #moon) =====
const TT=18.5;
const CU={c1:3.45,c2:6.0,c3:9.1,c4:13.7,c5:16.8};
guy.outfit({});
// bubble space helmet (accessory on the head)
const HELM=new THREE.Group();guy.head.add(HELM);
part(HELM,new THREE.SphereGeometry(0.5,32,20),new THREE.MeshBasicMaterial({color:0xBFEFFF,transparent:true,opacity:0.22,depthWrite:false}),[0,0.08,0.02],[1,1,1],[0,0,0],0);
part(HELM,new THREE.TorusGeometry(0.36,0.05,10,32),toon(0xE9EDF2),[0,-0.3,0.02],[1,1,1],[PI/2,0,0],0.01);
part(HELM,SPH,basic(0xFFFFFF),[-0.2,0.35,0.3],[0.08,0.04,0.02],[0,0,-0.6],0);
function tramp(parent,x,z){const T=new THREE.Group();T.position.set(x,0,z);parent.add(T);part(T,new THREE.CylinderGeometry(1.5,1.5,0.04,40),toon(0x1B1B26),[0,0.9,0],[1,1,1],[0,0,0],0.01);
  part(T,new THREE.TorusGeometry(1.55,0.09,10,48),toon(0x2F7BFF),[0,0.9,0],[1,1,1],[PI/2,0,0],0.01);for(let i=0;i<6;i++){const a=i/6*PI*2;part(T,cap(0.05,0.9),toon(0x9AA3B5),[Math.cos(a)*1.45,0.45,Math.sin(a)*1.45])}
  for(let i=0;i<24;i++){const a=i/24*PI*2;part(T,cap(0.012,0.08),toon(0xBFC3CC),[Math.cos(a)*1.52,0.9,Math.sin(a)*1.52],[1,1,1],[0,-a,PI/2],0)}return T}
// ---------- Moon ----------
const MN={S:new THREE.Scene()};lights(MN.S);MN.cam=new THREE.PerspectiveCamera(30,W/H,0.1,900);
part(MN.S,new THREE.PlaneGeometry(600,600),toon(0xB9BCC4),[0,0,0],[1,1,1],[-PI/2,0,0],0);
for(let i=0;i<40;i++){const x=(hash(i*3)-0.5)*90,z=-4-hash(i*5)*80,r=0.6+hash(i*7)*3;if(Math.abs(x)<4&&z>-8)continue;part(MN.S,new THREE.CircleGeometry(r,28),toon(0x8F939C),[x,0.01,z],[1,1,1],[-PI/2,0,0],0);part(MN.S,new THREE.TorusGeometry(r,r*0.14,8,28),toon(0xD3D6DC),[x,0.02,z],[1,1,1],[PI/2,0,0],0.01)}
for(let i=0;i<50;i++)part(MN.S,new THREE.DodecahedronGeometry(0.2+hash(i*9)*0.5,0),toon(0x9EA2AB),[(hash(i*11)-0.5)*60,0.1,-3-hash(i*13)*50],[1,0.6,1],[i,i*2,0],0.01);
const STARS=new THREE.Group();MN.S.add(STARS);for(let i=0;i<220;i++){const a=hash(i*17)*PI*1.6-PI*0.8,e=0.05+hash(i*19)*1.2,R=400;part(STARS,SPH,basic(0xFFFFFF),[Math.sin(a)*R*Math.cos(e),R*Math.sin(e),-Math.cos(a)*R*Math.cos(e)],[0.8,0.8,0.8].map(v=>v*(0.6+hash(i)*1.4)),[0,0,0],0)}
const EARTH=new THREE.Group();EARTH.position.set(-60,95,-300);MN.S.add(EARTH);part(EARTH,new THREE.SphereGeometry(22,40,24),toon(0x2F7BFF),[0,0,0],[1,1,1],[0,0,0],0.04);for(let i=0;i<7;i++)part(EARTH,SPH,toon(0x4FB860),[Math.cos(i*1.9)*14,Math.sin(i*2.3)*12,15],[6+hash(i)*5,4+hash(i*2)*4,3],[0,0,i],0);for(let i=0;i<5;i++)part(EARTH,SPH,basic(0xFFFFFF),[Math.cos(i*2.7)*16,Math.sin(i*1.3)*14,17],[6,1.5,2],[0,0,i],0);
const MT=tramp(MN.S,0,0);
const BLD=new THREE.Group();BLD.position.set(-6,0,-3);MN.S.add(BLD);{const tx=winTex(7,0.6);tx.repeat.set(2,6);part(BLD,new THREE.BoxGeometry(6,18,5),tmat(0xFF8FB1,tx),[0,9,0],[1,1,1],[0,0,0],0.06);for(let k=1;k<=6;k++)part(BLD,new THREE.BoxGeometry(6.2,0.15,5.2),toon(0xFFFFFF),[0,k*3,0],[1,1,1],[0,0,0],0)}
BLD.visible=false;
function mnShot(p,l){MN.cam.position.set(...p);MN.cam.lookAt(...l);setBG('linear-gradient(#02030A 0%,#0A0D24 70%,#1A1F3A 100%)');r.setClearColor(0,0);r.render(MN.S,MN.cam)}
// ---------- Earth backyard ----------
const YD={S:new THREE.Scene()};lights(YD.S);YD.cam=new THREE.PerspectiveCamera(30,W/H,0.1,300);
part(YD.S,new THREE.PlaneGeometry(200,200),toon(0x5CC45E),[0,0,0],[1,1,1],[-PI/2,0,0],0);for(let i=-20;i<20;i++)part(YD.S,new THREE.PlaneGeometry(2,200),toon(i%2?0x55B857:0x62CC64),[i*4,0.005,0],[1,1,1],[-PI/2,0,0],0);
for(let i=-14;i<14;i++){part(YD.S,new THREE.BoxGeometry(0.15,1.4,0.1),toon(0xF4EBD9),[i*0.7,0.7,-6],[1,1,1],[0,0,0],0.005)}part(YD.S,new THREE.BoxGeometry(20,0.12,0.12),toon(0xF4EBD9),[0,1.0,-5.95],[1,1,1],[0,0,0],0.005);
for(const [x,z,s] of [[-5,-9,1.4],[4.5,-10,1.8],[8,-7,1.2],[-8.5,-7.5,1.6]]){part(YD.S,cap(0.18*s,1.6*s),toon(0x7A4E2A),[x,0.8*s,z]);part(YD.S,SPH,toon(0x2E9E5B),[x,2.1*s,z],[1.1*s,1.1*s,1.1*s],[0,0,0],0.015)}
const house=new THREE.Group();house.position.set(-3,0,-14);YD.S.add(house);part(house,new THREE.BoxGeometry(7,4,5),toon(0xFFD27F),[0,2,0],[1,1,1],[0,0,0],0.03);part(house,new THREE.ConeGeometry(5,2.4,4),toon(0xE0574F),[0,5.2,0],[1,1,1],[0,PI/4,0],0.03);
const YT=tramp(YD.S,0,0);
function ydShot(p,l){YD.cam.position.set(...p);YD.cam.lookAt(...l);setBG('day');r.setClearColor(0,0);r.render(YD.S,YD.cam)}
// ---------- poses ----------
function airPose(o={}){return {armL:[2.6,0.1],armR:[2.6,0.1],bendL:0.2,bendR:0.2,legL:[0.1,0.2,0],legR:[-0.1,0.2,0],mouth:'grin',blink:false,...o}}
function bouncePose(h){return h<0.05?{armL:[0.9,0],armR:[0.9,0],legL:[0.4,0.8,0],legR:[0.4,0.8,0],sitY:-0.15,mouth:'grin'}:airPose({armL:[1.4+h*1.5,0.1],armR:[1.4+h*1.5,0.1]})}
// 2D
function stopwatch(x,y,R,sec,col='#FFD23F'){g.save();g.translate(x,y);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=12;g.fillRect(-18,-R-40,36,30);g.strokeRect(-18,-R-40,36,30);g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();
  g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.arc(0,0,R*0.85,-PI/2,-PI/2+2*PI*((sec%10)/10));g.closePath();g.fill();g.restore();txt(sec.toFixed(1)+' s',x,y+R+60,R*0.6,{fill:col,sw:12})}
function planet(x,y,R,c1,c2){g.save();g.fillStyle=c1;g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(x,y,R,0,7);g.fill();g.stroke();g.fillStyle=c2;for(let i=0;i<4;i++){g.beginPath();g.arc(x+Math.cos(i*2.1)*R*0.45,y+Math.sin(i*1.7)*R*0.4,R*0.22,0,7);g.fill()}g.restore()}
function gArrows(x,y,n,len,col){for(let i=0;i<n;i++)arrow(x+(i-(n-1)/2)*70,y,x+(i-(n-1)/2)*70,y+len,col,18)}
function ruler(x,y0,pxPerM,maxM,hM){g.save();g.strokeStyle='#fff';g.lineWidth=8;g.beginPath();g.moveTo(x,y0);g.lineTo(x,y0-maxM*pxPerM);g.stroke();for(let m=0;m<=maxM;m+=1){g.lineWidth=m%3?3:7;g.beginPath();g.moveTo(x,y0-m*pxPerM);g.lineTo(x+(m%3?18:34),y0-m*pxPerM);g.stroke()}g.restore();
  const yy=y0-hM*pxPerM;if(x>W-340){arrow(x-150,yy,x-20,yy,'#FFD23F',16);txt(hM.toFixed(0)+' m',x-240,yy,56,{fill:'#FFD23F',sw:12})}else{arrow(x+150,yy,x+46,yy,'#FFD23F',16);txt(hM.toFixed(0)+' m',x+230,yy,56,{fill:'#FFD23F',sw:12})}}
// opening (loop): light bounce on the Moon tramp
const P0=[3.6,2.4,8.4],L0=[0,2.3,0];
function openScene(t){const P=TT/12,h=0.35*Math.abs(Math.sin(PI*t/P));putGuy(MN.S,0,0.92+h,0,0.25);HELM.visible=true;guy.pose({armL:[1.2+h*1.2,0.1],armR:[1.2+h*1.2,0.1],bendL:0.2,bendR:0.2,legL:[0.1,0.15,0],legR:[-0.1,0.15,0],mouth:'grin',blink:false,headPitch:-0.05})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();BLD.visible=false;HELM.visible=true;
  if(t<CU.c1){openScene(t);const k=ease(seg(t,0.3,CU.c1));mnShot(mix(P0,[3.1,2.2,7.2],k),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('WHAT WOULD HAPPEN IF',W/2,200,70,{sw:16});txt('YOU BOUNCED ON A',W/2,300,84,{fill:'#fff',sw:18});txt('MOON TRAMPOLINE?',W/2,420,100,{fill:'#FFD23F',sw:22});g.restore()}
  else if(t<CU.c2){putGuy(MN.S,2.4,0,1.6,0.7);guy.pose({armL:[0.3,0],armR:[2.6,-0.5],bendR:0.1,mouth:'o',mouthSize:0.8,blink:BLINK(t),headPitch:-0.35,headYaw:0.25});
    mnShot(mix([7.6,1.6,10.6],[7.0,1.5,9.6],seg(t,CU.c1,CU.c2)),[1.4,2.1,0]);flash(t,CU.c1,0.15);
    panel(W/2,520,940,560,'rgba(8,10,25,0.88)','#9FB4FF');const a=pop(t,3.6),b=pop(t,4.1);
    g.save();g.translate(W*0.29,430);g.scale(a,a);planet(0,0,95,'#2F7BFF','#4FB860');g.restore();g.save();g.translate(W*0.71,430);g.scale(b,b);planet(0,0,70,'#C9CCD3','#9EA2AB');g.restore();
    if(t>4.3)gArrows(W*0.29,560,3,150*easeOut(seg(t,4.3,4.8)),'#FF4A4A');if(t>4.7)gArrows(W*0.71,560,1,40*easeOut(seg(t,4.7,5.1))+1,'#FF4A4A');
    txt('EARTH',W*0.29,300,42,{fill:'#fff',sw:9});txt('MOON',W*0.71,300,42,{fill:'#fff',sw:9});pill('GRAVITY ÷ 6',W/2,1640,72,'#9FB4FF','#111',t,4.65,CU.c2);comic('WEAK!',W*0.76,1120,96,t,5.4,{life:0.6,rot:0.1,fill:'#9FB4FF'})}
  else if(t<CU.c3){HELM.visible=false;const P=1.56,u=t-CU.c2-0.15,ph=((u%P)+P)%P/P,h=u<0?0:3*(1-(2*ph-1)**2);putGuy(YD.S,0,0.92+h,0,0.3);guy.pose({...bouncePose(h<0.15?0:h/3),blink:false});
    ydShot(mix([4.5,3.6,14.5],[4.2,3.6,13.5],seg(t,CU.c2,CU.c3)),[0,3.0,0]);flash(t,CU.c2,0.15);
    pill('EARTH',W*0.18,260,50,'#5BE37A','#111',t,6.1,CU.c3);
    const gp=proj(new THREE.Vector3(-2.2,0.9,0.5),YD.cam),gq=proj(new THREE.Vector3(-2.2,3.9,0.5),YD.cam);ruler(gp[0],gp[1],(gp[1]-gq[1])/3,3,Math.max(0,h));
    comic('×6 ?!',W*0.5,420,140,t,7.8,{life:1.2,rot:-0.08,fill:'#FFD23F'})}
  else if(t<CU.c4){BLD.visible=t>11.3;const u=t-9.25,h=u<0?0:Math.max(0,18*(1-((u-4.75)/4.75)**2));putGuy(MN.S,0,0.92+h,0,0.2);guy.pose(h<0.1?bouncePose(0):airPose({mouth:h>10?'o':'grin',mouthSize:1.0,wide:h>10}));
    const k=seg(t,CU.c3,CU.c4),camY=lerp(3,12,easeOut(k)),dist=lerp(12,44,easeOut(k));mnShot([dist*0.35,camY,dist],[ -1.5*easeOut(k),lerp(2.5,10,easeOut(k)),0]);flash(t,CU.c3,0.15);
    if(t>11.3)flash(t,11.3,0.12);
    const gp=proj(new THREE.Vector3(3.2,0.9,0),MN.cam),gq=proj(new THREE.Vector3(3.2,18.9,0),MN.cam);ruler(gp[0],gp[1],(gp[1]-gq[1])/18,18,h);
    comic('BOING!',W*0.3,1150,110,t,9.3,{life:0.7,rot:-0.1,fill:'#FFD23F'});pill('3 m → 18 m',W/2,1640,72,'#FFD23F','#111',t,10.6,11.3);pill('= 6-STORY BUILDING',W/2,1640,64,'#FF8FB1','#111',t,11.5,CU.c4);if(t>12.4)comic('WHEEE',W*0.7,950,100,t,12.4,{life:0.9,rot:0.1,fill:'#3FF0FF'})}
  else if(t<CU.c5){BLD.visible=true;const u=t-9.25,h=18*(1-((u-4.75)/4.75)**2);putGuy(MN.S,0,0.92+h,0,0.6);
    guy.pose({armL:[2.7,0.2],armR:[2.7,0.2],bendL:2.2,bendR:2.2,legL:[0.9,0.3,0],legR:[0.6,0.1,0],mouth:'smile',blink:t>15.2&&t<15.6,headPitch:-0.15});
    mnShot([5.2,0.92+h+0.6,6.8],[0,0.92+h+1.5,0]);flash(t,CU.c4,0.15);
    stopwatch(W*0.24,520,110,Math.min(9.5,t-9.25));pill('HANG TIME',W*0.66,470,58,'#3FF0FF','#111',t,13.9,CU.c5);pill('EARTH: 1.5 s',W*0.66,580,46,'#5BE37A','#111',t,14.8,CU.c5);
    pill('MOON: ~10 s',W/2,1640,72,'#FFD23F','#111',t,15.3,CU.c5);comic('CHILLIN\'',W*0.72,1130,96,t,14.4,{life:1.0,rot:0.1,fill:'#3FF0FF'})}
  else{const tt=t-TT;openScene(tt);const k=ease(seg(t,CU.c5,TT-0.1));mnShot(mix([4.6,2.8,10.6],P0,k),L0);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
