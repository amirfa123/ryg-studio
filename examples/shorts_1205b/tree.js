// ===== What would happen if every tree on Earth vanished? (crazy what-if, Earth) =====
const TT=19.6;
const CU={c1:3.40,c2:6.72,c3:10.30,c4:14.53,c5:15.85,c6:18.00};
guy.outfit({snapforward:1,capColor:0x3A8E50});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const YEL='#FFD23F',GRN='#5BE37A';
// ---------- forest world ----------
const F=new THREE.Scene();lights(F);const cam=new THREE.PerspectiveCamera(30,W/H,0.1,300);
const groundM=toon(0x5DBB4F),hillM=toon(0x4FA544),pathM=toon(0xC9A47A);
part(F,new THREE.PlaneGeometry(400,400),groundM,[0,0,0],[1,1,1],[-PI/2,0,0],0);
part(F,new THREE.PlaneGeometry(2.2,60),pathM,[0,0.01,-20],[1,1,1],[-PI/2,0,0],0);
for(let i=0;i<9;i++)part(F,SPH,hillM,[-60+i*15,0,-70-hash(i)*20],[14+hash(i*3)*8,6+hash(i*5)*8,10],[0,0,0],0.03);
const cracks=new THREE.Group();F.add(cracks);for(let i=0;i<60;i++){const x=(hash(i*1.7)-0.5)*24,z=-hash(i*2.9)*30+6;part(cracks,new THREE.PlaneGeometry(0.9+hash(i)*1.4,0.05),basic(0x7A5230),[x,0.015,z],[1,1,1],[-PI/2,0,hash(i*4.4)*3],0)}
const TREES=[];const greens=[0x2E9E5B,0x3DBA6A,0x2F8A4E,0x4CC46E];
function mkTree(x,z,s,k){const tr=new THREE.Group();tr.position.set(x,0,z);F.add(tr);const inner=new THREE.Group();tr.add(inner);part(inner,cap(0.18,1.4),toon(0x7A4A28),[0,0.8,0]);
  if(k%4===0){for(let j=0;j<3;j++)part(inner,new THREE.ConeGeometry(1.1-j*0.25,1.4,9),toon(0x2F7A55),[0,1.9+j*0.75,0],[1,1,1],[0,0,0],0.012)}
  else{const m=toon(greens[k%4]);part(inner,SPH,m,[0,2.3,0],[1.05,0.95,1.05],[0,0,0],0.015);part(inner,SPH,m,[0.55,1.95,0.2],[0.7,0.6,0.7],[0,0,0],0.012);part(inner,SPH,m,[-0.5,2.0,-0.1],[0.7,0.62,0.7],[0,0,0],0.012)}
  inner.scale.setScalar(s);TREES.push({tr,inner,s,x,z,d:Math.hypot(x,z-1.5)})}
let k=0;for(let i=0;i<260;i++){const x=(hash(i*3.1)-0.5)*44,z=6-hash(i*7.3)*46;if(Math.abs(x)<2.2&&z>-6)continue;if(Math.abs(x)<1.3)continue;mkTree(x,z,0.9+hash(i*5.5)*0.7,k++)}
TREES.sort((a,b)=>a.d-b.d);TREES.forEach((T,i)=>T.t0=CU.c1+0.35+2.3*Math.min(1,i/TREES.length*1.4)+0.15*hash(i));
// birds
const BIRDS=[];for(let i=0;i<4;i++){const b=new THREE.Group();F.add(b);const col=[0x3FA9F5,0xFF6A3D,0xFFD23F,0xB07CFF][i];part(b,SPH,toon(col),[0,0,0],[0.28,0.24,0.24],[0,0,0],0.008);part(b,SPH,toon(col),[0.22,0.12,0],[0.16,0.15,0.15],[0,0,0],0.006);part(b,new THREE.ConeGeometry(0.05,0.14,8),toon(0xFF9A1A),[0.4,0.1,0],[1,1,1],[0,0,-PI/2],0.004);part(b,SPH,toon(0x111111),[0.3,0.17,0.1],[0.03,0.03,0.03],[0,0,0],0);part(b,SPH,toon(0x111111),[0.3,0.17,-0.1],[0.03,0.03,0.03],[0,0,0],0);
  const wl=new THREE.Group(),wr=new THREE.Group();b.add(wl,wr);part(wl,new THREE.BoxGeometry(0.22,0.03,0.36),toon(col),[0,0,0.2],[1,1,1],[0,0,0],0.004);part(wr,new THREE.BoxGeometry(0.22,0.03,0.36),toon(col),[0,0,-0.2],[1,1,1],[0,0,0],0.004);b.visible=false;BIRDS.push({b,wl,wr})}
// CO2 puffs
const PUFFS=[];const pm=new THREE.MeshToonMaterial({color:0x8A8F99,gradientMap:GM,transparent:true,opacity:0.92});for(let i=0;i<18;i++){const p=new THREE.Group();F.add(p);for(let j=0;j<3;j++)part(p,SPH,pm,[j*0.6-0.6,0.15*hash(i+j),0],[0.6,0.5,0.5],[0,0,0],0.01);p.position.set((hash(i*2.2)-0.5)*7,4.4+hash(i*3.3)*3.2,-2-hash(i*4.4)*5);p.visible=false;PUFFS.push(p)}
const DRYC=new THREE.Color(0xC9A066),GRNC=new THREE.Color(0x5DBB4F),HDRY=new THREE.Color(0xB08A55),HGRN=new THREE.Color(0x4FA544);
function world(t){const dry=(t>=CU.c1&&t<CU.c6)?ease(seg(t,CU.c1+1.6,CU.c2-0.2)):0;groundM.color.copy(GRNC).lerp(DRYC,dry);hillM.color.copy(HGRN).lerp(HDRY,dry);cracks.visible=dry>0.6;
  for(const T of TREES){let s=1;if(t>=CU.c1&&t<CU.c6)s=1-ease(seg(t,T.t0,T.t0+0.22));T.tr.visible=s>0.001;T.tr.scale.setScalar(Math.max(0.001,s))}
  BIRDS.forEach(B=>B.b.visible=false);PUFFS.forEach(p=>p.visible=false);return dry}
function fshot(p,l,bgk){cam.position.set(...p);cam.lookAt(...l);setBG(bgk);r.render(F,cam)}
const pr=(x,y,z)=>proj(new THREE.Vector3(x,y,z),cam);
// ---------- 2D ----------
function puff2D(x,y,s,k){if(k<=0||k>=1)return;g.save();g.globalAlpha=1-k;g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=4;for(let i=0;i<6;i++){const a=i/6*PI*2;const rr2=(20+40*k)*s;g.beginPath();g.arc(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2,(16+10*(1-k))*s,0,7);g.fill();g.stroke()}g.restore()}
function counter(x,y,v){panel(x,y,960,190,'rgba(10,20,12,0.9)',GRN,30);txt(Math.round(v).toLocaleString('en-US'),x,y-18,78,{fill:'#fff',sw:12});txt('TREES ON EARTH',x,y+58,38,{fill:GRN,sw:8})}
function animal(x,y,s,col,kind,t){g.save();g.translate(x,y+Math.sin(t*5+x)*6);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=8;
  if(kind===0){g.beginPath();g.arc(-40,-55,22,0,7);g.arc(40,-55,22,0,7);g.fill();g.stroke()}if(kind===1){for(const sx of [-1,1]){g.beginPath();g.moveTo(sx*30,-50);g.lineTo(sx*55,-95);g.lineTo(sx*60,-40);g.closePath();g.fill();g.stroke()}}
  if(kind===2){g.beginPath();g.ellipse(70,10,30,60,0.5,0,7);g.fill();g.stroke()}
  g.beginPath();g.arc(0,0,60,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(-20,-8,14,0,7);g.arc(20,-8,14,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(-20,-6,7,0,7);g.arc(20,-6,7,0,7);g.fill();
  g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(0,30,14,PI+0.4,-0.4);g.stroke();g.restore()}
function houseX(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#8A5232';g.strokeStyle='#111';g.lineWidth=8;g.fillRect(-70,-20,140,110);g.strokeRect(-70,-20,140,110);g.fillStyle='#2E9E5B';g.beginPath();g.moveTo(-95,-15);g.lineTo(0,-100);g.lineTo(95,-15);g.closePath();g.fill();g.stroke();g.restore();cross(x+70*s,y-50*s,1.3*s)}
function cloud(x,y,s,col='#F4F4F8'){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=8;for(const [cx,cy,rr2] of [[-70,10,55],[0,-20,75],[75,10,55]]){g.beginPath();g.arc(cx,cy,rr2,0,7);g.fill();g.stroke()}for(const [cx,cy,rr2] of [[-70,10,52],[0,-20,72],[75,10,52]]){g.beginPath();g.arc(cx,cy,rr2,0,7);g.fill()}g.restore()}
function rainCycle(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,960,520,'rgba(8,20,40,0.92)','#7FD3FF',34);
  // left: forest makes rain
  txt('WITH TREES',-240,-210,40,{fill:GRN,sw:8});for(let i=0;i<4;i++){g.fillStyle='#7A4A28';g.fillRect(-350+i*70,150,14,50);g.fillStyle=greens[i%4]?'#2E9E5B':'#3DBA6A';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(-343+i*70,135,34,0,7);g.fill();g.stroke()}
  for(let i=0;i<3;i++){const p=((t*0.9+i/3)%1);g.strokeStyle=`rgba(159,227,255,${1-p})`;g.lineWidth=8;g.beginPath();g.moveTo(-300+i*50,90-p*120);g.quadraticCurveTo(-280+i*50,60-p*120,-300+i*50,30-p*120);g.stroke()}
  cloud(-240,-110,0.9);g.strokeStyle='#4FB8FF';g.lineWidth=6;for(let i=0;i<8;i++){const p=((t*2+i/8)%1);const xx=-320+hash(i)*160;g.beginPath();g.moveTo(xx,-50+p*130);g.lineTo(xx-6,-30+p*130);g.stroke()}
  // right: no trees
  txt('NO TREES',240,-210,40,{fill:'#FF8A1A',sw:8});g.fillStyle='#C9A066';g.fillRect(110,180,280,20);const cs=lerp(0.9,0.35,k);cloud(240,-110,cs,'#E2E2E8');
  g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(370,-170,30,0,7);g.fill();g.stroke();
  g.strokeStyle='#fff';g.lineWidth=10;g.beginPath();g.moveTo(0,-170);g.lineTo(0,200);g.stroke();
  if(k>0.5){txt('LESS RAIN',240,60,52,{fill:'#FF4A4A',sw:10})}g.restore()}
function soilCut(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,960,560,'rgba(30,18,8,0.92)','#C98A4A',34);
  txt('ROOTS HOLD SOIL',-240,-220,36,{fill:GRN,sw:8});txt('NO ROOTS',240,-220,36,{fill:'#FF8A1A',sw:8});
  g.fillStyle='#8A5A32';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.moveTo(-440,-120);g.lineTo(-40,40);g.lineTo(-40,240);g.lineTo(-440,240);g.closePath();g.fill();g.stroke();
  g.strokeStyle='#E8D0A0';g.lineWidth=6;for(let i=0;i<5;i++){const rx=-400+i*80,ry=-104+i*32;g.beginPath();g.moveTo(rx,ry);g.lineTo(rx+10,ry+80);g.lineTo(rx-20,ry+140);g.moveTo(rx+10,ry+80);g.lineTo(rx+40,ry+130);g.stroke()}
  for(let i=0;i<5;i++){const rx=-400+i*80,ry=-104+i*32;g.fillStyle='#2E9E5B';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.arc(rx,ry-40,26,0,7);g.fill();g.stroke();g.fillStyle='#7A4A28';g.fillRect(rx-5,ry-18,10,18)}
  const sl=ease(k);g.save();g.beginPath();g.rect(40,-200,420,440);g.clip();g.fillStyle='#8A5A32';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.moveTo(40,-120);g.lineTo(440,40);g.lineTo(440,240);g.lineTo(40,240);g.closePath();g.fill();g.stroke();
  g.fillStyle='#A86E3E';for(let i=0;i<9;i++){const bx=60+i*40+sl*200,by=-110+i*16+sl*120;g.beginPath();g.ellipse(bx,by,26,14,0.38,0,7);g.fill();g.stroke()}
  g.strokeStyle='#4FB8FF';g.lineWidth=10;g.setLineDash([30,20]);g.lineDashOffset=-t*200;g.beginPath();g.moveTo(60,-140);g.lineTo(440,10);g.stroke();g.setLineDash([]);g.restore();g.restore()}
function thermo(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#F4F4F8';g.strokeStyle='#111';g.lineWidth=10;rr(-40,-300,80,520,40);g.fill();g.stroke();g.beginPath();g.arc(0,250,70,0,7);g.fill();g.stroke();g.fillStyle='#FF3A1A';g.beginPath();g.arc(0,250,50,0,7);g.fill();const hh=480*clamp(f);rr(-22,230-hh,44,hh+20,22);g.fill();g.restore()}
// ---------- shots ----------
const O0=[1.4,2.3,10.5],OL=[0,1.9,0];
function hike(tt){putGuy(F,0,0,1.5,0);P(tt,{...walk(tt,5),expr:'happy',headYaw:0.25*Math.sin(tt*0.9)})}
function openShot(tt){world(TT+tt<TT?0:0);hike(tt);fshot(mix(O0,[1.1,2.2,9.6],ease(seg(tt,0,CU.c1))),OL,'day')}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);
  if(t<CU.c1){world(t);hike(t);fshot(mix(O0,[1.1,2.2,9.6],ease(seg(t,0,CU.c1))),OL,'day');
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.2,CU.c1));g.save();g.globalAlpha=a;txt('WHAT IF EVERY',W/2,210,96,{sw:20});txt('TREE VANISHED?',W/2,340,108,{fill:GRN,sw:26});txt('ALL OF THEM. EVERYWHERE.',W/2,455,52,{fill:YEL,sw:11});g.restore();
    comic('NICE DAY!',W*0.72,1130,80,t,1.2,{life:1.0,rot:0.08,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;world(t);putGuy(F,0,0,1.5,0);const look=u<0.4?0:Math.sin(u*3.2)*0.9;
    P(t,{expr:u<0.5?'happy':u<2.0?'shocked':'panic',headYaw:look,armL:[0.6,0.4],armR:[0.6,-0.4],bendL:1.4,bendR:1.4,curlL:0,curlR:0,wide:u>0.5});
    fshot(mix([1.5,3.6,13.5],[2.0,5.5,17.5],ease(seg(u,0,3.3))),[0,1.8,-2],'day');flash(t,CU.c1,0.15);
    for(const T of TREES){const k2=seg(t,T.t0,T.t0+0.45);if(k2>0&&k2<1){const q=pr(T.x,2.0*T.s,T.z);if(q[0]>-50&&q[0]<W+50&&q[1]>-50&&q[1]<H)puff2D(q[0],q[1],Math.min(1.2,8/Math.max(4,T.d)),k2)}}
    const tot=3040000000000*(1-ease(seg(u,0.4,3.0)));counter(W/2,300,tot);if(u>2.7)comic('GONE.',W/2,560,130,t,CU.c1+2.7,{life:0.9,rot:-0.05,fill:'#FF4A4A'});comic('POOF POOF POOF',W*0.5,1130,76,t,CU.c1+0.6,{life:1.4,rot:-0.04,fill:'#fff'})}
  else if(t<CU.c3){const u=t-CU.c2;world(t);putGuy(F,0.4,0,1.5,-0.3);P(t,{expr:'sad',headPitch:-0.35,headYaw:0.3*Math.sin(u*1.5),armL:[0.3,0],armR:[0.3,0],bendL:0.5,bendR:0.5,jump:0});
    BIRDS.forEach((B,i)=>{B.b.visible=true;const a=u*1.6+i*PI/2;B.b.position.set(0.4+Math.cos(a)*(0.9+0.15*i),2.95+0.2*Math.sin(u*3+i),1.5+Math.sin(a)*0.8);B.b.scale.setScalar(0.75);B.b.rotation.y=-a-PI/2;const f=0.7*Math.sin(t*22+i);B.wl.rotation.x=f;B.wr.rotation.x=-f});
    fshot(mix([-1.2,2.0,11.0],[-0.9,2.0,10.2],ease(seg(u,0,3.6))),[0.4,1.75,1.5],'day');flash(t,CU.c2,0.15);
    const s=pop(t,CU.c2+0.1);g.save();g.translate(W/2,330);g.scale(s,s);panel(0,0,980,330,'rgba(10,20,12,0.9)',GRN,34);
    const kinds=[[0,'#C98A4A'],[1,'#FF8A1A'],[2,'#B07CFF'],[0,'#8A8F99'],[1,'#3FA9F5']];kinds.forEach((kk,i)=>animal(-360+i*130,-40,0.62,kk[1],kk[0],t));houseX(330,-30,0.85*pop(t,CU.c2+1.6));
    txt('~80% OF LAND SPECIES LIVE IN FORESTS',0,110,40,{fill:'#fff',sw:8});g.restore();comic('HOMELESS!',W*0.5,610,90,t,CU.c2+2.4,{life:1.0,rot:-0.06,fill:'#FF4A4A'});comic('TWEET?!',W*0.75,1130,80,t,CU.c2+0.6,{life:0.9,rot:0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;world(t);putGuy(F,0,0,1.5,0.2);P(t,{expr:u<1.2?'thinking':'sad',headPitch:0.35,armR:[1.3,-0.3],bendR:0.6,curlR:0,twistR:-0.8,armL:[0.3,0.1],bendL:0.6});
    fshot(mix([0.6,1.8,10.6],[0.9,1.8,9.8],ease(seg(u,0,4.2))),[0,1.65,0],'linear-gradient(#FFB36B 0%,#FFD58A 60%,#FFF2C9 100%)');flash(t,CU.c3,0.15);
    const s=pop(t,CU.c3+0.1);g.save();g.translate(W/2,400);g.scale(s,s);rainCycle(0,0,1.0,seg(u,1.2,2.6),t);g.restore();
    pill('AMAZON TREES MAKE UP TO HALF ITS RAIN',W/2,740,40,'#7FD3FF','#111',t,CU.c3+2.0,CU.c4);comic('NO RAIN?!',W*0.27,1130,84,t,CU.c3+1.4,{life:0.9,rot:-0.08,fill:'#FF8A1A'})}
  else if(t<CU.c5){const u=t-CU.c4;const S=scene('stage');putGuy(S.S,0,0,0,0.3);P(t,{expr:'shocked',wide:true,armL:[0.9,0.5],armR:[0.9,-0.5],bendL:1.3,bendR:1.3,curlL:0,curlR:0,jump:0.03*Math.abs(Math.sin(t*12))});
    S.shot([0,1.9,8.4],[0,2.1,0]);setBG('radial-gradient(circle at 50% 45%,#8A5A32,#2A1606 75%)');flash(t,CU.c4,0.15);
    const s=pop(t,CU.c4+0.05);g.save();g.translate(W/2,430);g.scale(s,s);soilCut(0,0,1.0,seg(u,0.2,1.3),t);g.restore();comic('SPLOOSH!',W*0.75,820,84,t,CU.c4+0.4,{life:0.9,rot:0.08,fill:'#C98A4A'})}
  else if(t<CU.c6){const u=t-CU.c5;world(t);const n=Math.floor(lerp(2,PUFFS.length,ease(seg(u,0,1.8))));PUFFS.forEach((p,i)=>{p.visible=i<n;p.position.y+=0;p.rotation.y=t*0.2+i});
    putGuy(F,0,0,1.5,-0.15);const f=Math.sin(t*14);P(t,{expr:'sad',mouth:'o',mouthSize:0.6,armR:[1.9+0.25*f,-0.5],bendR:1.4,curlR:0,twistR:0.3,armL:[0.3,0.1],bendL:0.6,headPitch:0.1});
    fshot(mix([-0.8,2.3,10.0],[-0.6,2.5,11.0],ease(seg(u,0,2.2))),[0,2.25,0],'linear-gradient(#E8945A 0%,#F7C27A 60%,#FFE3A8 100%)');flash(t,CU.c5,0.15);
    PUFFS.forEach((p,i)=>{if(i<n&&i%3===0){const q=pr(p.position.x,p.position.y,p.position.z);txt('CO₂',q[0],q[1],46,{fill:'#fff',sw:10})}});
    thermo(W*0.86,800,0.6*pop(t,CU.c5+0.4),lerp(0.3,0.85,ease(seg(u,0.4,2.0))));pill('TREES SOAK UP CO₂',W/2,250,58,GRN,'#111',t,CU.c5+0.1,CU.c6);
    comic('HOTTER!',W*0.3,1130,90,t,CU.c5+1.2,{life:0.9,rot:-0.08,fill:'#FF4A4A'})}
  else{const tt=t-TT;world(0);hike(tt);fshot(mix(O0,[1.1,2.2,9.6],ease(seg(tt,0,CU.c1))),OL,'day');flash(t,CU.c6,0.15)}
  vignette();captions(t)};
