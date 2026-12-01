// ===== What would happen if all the oceans suddenly drained? (crazy what-if) =====
const TT=20.4;
const CU={c1:3.28,c2:6.28,c3:10.0,c4:12.58,c5:15.25,c6:18.75};
guy.outfit({shades:1,bandana:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- beach set: sand at z>-2, seafloor slopes down toward -z ----------
const BE={S:new THREE.Scene()};lights(BE.S);BE.cam=new THREE.PerspectiveCamera(36,W/H,0.1,600);
{const S=BE.S;
  part(S,new THREE.PlaneGeometry(200,40),toon(0xF2D59A),[0,0,18],[1,1,1],[-PI/2,0,0],0);
  const sf=new THREE.Group();sf.position.set(0,0,-2);sf.rotation.x=-0.32;S.add(sf);part(sf,new THREE.PlaneGeometry(200,140),toon(0xC9A66B),[0,0,-70],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<40;i++){const x=(hash(i*3.1)-0.5)*40,z=-4-hash(i*5.3)*50;const c=[0xFF6B8A,0xFF9A3D,0xB59CFF,0x3DBA6A][i%4];part(sf,SPH,toon(c),[x,0.2,z],[0.4+hash(i)*0.8,0.5+hash(i*2)*1.2,0.4+hash(i*4)*0.8],[0,i,0],0.01)}
  for(let i=0;i<16;i++){const x=(hash(i*9.1)-0.5)*44,z=-8-hash(i*2.7)*60;part(sf,new THREE.DodecahedronGeometry(1),toon(0x8C7A66),[x,0.4,z],[1.2+hash(i)*2,0.8+hash(i*3)*1.5,1.2+hash(i*7)*2],[i,i*2,0],0.01)}
  // shipwreck
  const sw=new THREE.Group();sw.position.set(-7,0.8,-26);sw.rotation.set(0,0.6,0.35);sf.add(sw);part(sw,new THREE.BoxGeometry(8,2.2,2.6),toon(0x6B4426),[0,0,0],[1,1,1],[0,0,0],0.02);part(sw,cap(0.15,5),toon(0x5A3B24),[0,3,0]);part(sw,new THREE.PlaneGeometry(2.4,2.6),toon(0xEDE2CC),[0.9,3.2,0],[1,1,1],[0,0.2,0],0);
  // palms + umbrella + towel on sand
  palm(S,-4.2,2.6,1.3,0.2,0.5);palm(S,5.0,4.5,1.2,0.15,2);palm(S,8,1.5,1.1,0.2,1);
  const um=new THREE.Group();um.position.set(4.6,0,3.6);S.add(um);part(um,cap(0.04,2.4),toon(0xEEEEEE),[0,1.2,0]);for(let k=0;k<8;k++)part(um,new THREE.ConeGeometry(1.4,0.6,2,1,true,k*PI/4,PI/4),toon(k%2?0xFF3DA6:0xFFFFFF),[0,2.5,0],[1,1,1],[0,0,0],0);
  part(S,new THREE.PlaneGeometry(1.2,2.2),toon(0x3FF0FF),[2.6,0.01,3.4],[1,1,1],[-PI/2,0,0.3],0);
}
const WATER=new THREE.Mesh(new THREE.PlaneGeometry(300,200),new THREE.MeshToonMaterial({color:0x2E9BE0,transparent:true,opacity:0.88,gradientMap:GM}));WATER.rotation.x=-PI/2;BE.S.add(WATER);
const FOAM=new THREE.Mesh(new THREE.PlaneGeometry(300,0.5),basic(0xFFFFFF));FOAM.rotation.x=-PI/2;BE.S.add(FOAM);
function water(lv,t){const y=lv;WATER.position.set(0,y+0.03*Math.sin(t*2),-102+ (y<0?0:0));WATER.visible=lv>-60;const zEdge=-2+(y<0?y/Math.tan(0.32):0);FOAM.position.set(0,y+0.05,zEdge-0.2+0.15*Math.sin(t*2));FOAM.visible=WATER.visible;WATER.position.z=zEdge-100}
// fish flopping on dry seafloor
const FISH=new THREE.Group();BE.S.add(FISH);part(FISH,SPH,toon(0xFF9A3D),[0,0,0],[0.35,0.22,0.12],[0,0,0],0.01);part(FISH,new THREE.ConeGeometry(0.2,0.3,3),toon(0xFF9A3D),[-0.42,0,0],[1,1,1],[0,0,PI/2],0);part(FISH,SPH,basic(0x111111),[0.22,0.06,0.1],[0.04,0.04,0.02],[0,0,0],0);
function beShot(p,l,bgk){BE.cam.position.set(...p);BE.cam.lookAt(...l);setBG(bgk||'linear-gradient(#4FB8FF,#9BDCFF 55%,#E9F7FF)');r.setClearColor(0,0);r.render(BE.S,BE.cam)}
// ---------- mountains set ----------
const MT={S:new THREE.Scene()};lights(MT.S);MT.cam=new THREE.PerspectiveCamera(36,W/H,0.1,400);
{const S=MT.S;part(S,new THREE.PlaneGeometry(300,300),toon(0xC9A66B),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  // sea-level line ring (old water level) at y=4.0
  MT.ev=new THREE.Group();MT.ev.position.set(-5.5,0,-30);S.add(MT.ev);part(MT.ev,new THREE.ConeGeometry(4.2,8.85*1.6,7),toon(0x8F8A86),[0,8.85*0.8,0],[1,1,1],[0,0.3,0],0.02);part(MT.ev,new THREE.ConeGeometry(1.7,8.85*1.6*0.4,7),toon(0xFFFFFF),[0,8.85*1.6-8.85*0.32+0.05,0],[1,1,1],[0,0.3,0],0.01);
  MT.mk=new THREE.Group();MT.mk.position.set(6,0,-30);S.add(MT.mk);part(MT.mk,new THREE.ConeGeometry(7,10.2*1.6,9),toon(0x4A3B4A),[0,10.2*0.8,0],[1,1,1],[0,0,0],0.02);part(MT.mk,new THREE.ConeGeometry(1.9,10.2*1.6*0.27,9),toon(0xFFFFFF),[0,10.2*1.6-10.2*1.6*0.135+0.05,0],[1,1,1],[0,0,0],0.01);
  MT.line=null}
// ---------- dry land set ----------
const DR={S:new THREE.Scene()};lights(DR.S);DR.cam=new THREE.PerspectiveCamera(34,W/H,0.1,300);
{const S=DR.S;const ct=canvasTex(512,512);const c=ct.ctx;c.fillStyle='#D9A866';c.fillRect(0,0,512,512);c.strokeStyle='#8C5E36';c.lineWidth=4;for(let i=0;i<70;i++){let x=hash(i*3)*512,y=hash(i*5)*512;c.beginPath();c.moveTo(x,y);for(let k=0;k<4;k++){x+=(hash(i*7+k)-0.5)*90;y+=(hash(i*11+k)-0.5)*90;c.lineTo(x,y)}c.stroke()}ct.tx.wrapS=ct.tx.wrapT=THREE.RepeatWrapping;ct.tx.repeat.set(12,12);ct.tx.needsUpdate=true;
  part(S,new THREE.PlaneGeometry(200,200),tmat(0xffffff,ct.tx),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(const [x,z] of [[-3,-4],[3.5,-6],[-6,-9]]){const tr=new THREE.Group();tr.position.set(x,0,z);S.add(tr);part(tr,cap(0.12,1.8),toon(0x6B4426),[0,0.9,0]);for(let k=0;k<4;k++)part(tr,cap(0.05,0.8),toon(0x6B4426),[Math.cos(k*1.6)*0.25,1.9,Math.sin(k*1.6)*0.25],[1,1,1],[Math.sin(k)*0.7,0,Math.cos(k*1.6)*0.8])}
  DR.cloud=new THREE.Group();S.add(DR.cloud);for(const [x,y,s] of [[0,0,1],[0.9,-0.1,0.8],[-0.9,-0.1,0.8],[0.4,0.35,0.7],[-0.4,0.3,0.75]])part(DR.cloud,SPH,toon(0x9AA0AA),[x,y,0],[s,s*0.8,s*0.8],[0,0,0],0.01)}
function drShot(p,l){DR.cam.position.set(...p);DR.cam.lookAt(...l);setBG('linear-gradient(#FFB36B,#FFE3A0 60%,#FFF1C8)');r.setClearColor(0,0);r.render(DR.S,DR.cam)}
// ---------- 2D cutaway: trench ----------
function trench(t,k,you){const x0=60,x1=W-60,top=520,yS=top+150;g.save();g.fillStyle='rgba(10,20,45,0.9)';rr(x0,top-90,x1-x0,1060,40);g.fill();g.strokeStyle='#3FF0FF';g.lineWidth=6;g.stroke();
  const fl=xx=>{const u=(xx-x0)/(x1-x0);let d=0.32+0.08*Math.sin(u*9);d+=0.55*Math.exp(-Math.pow((u-0.62)/0.06,2));return yS+d*820};
  const wl=lerp(yS,yS+900,k);g.save();g.beginPath();g.moveTo(x0,Math.max(wl,yS));for(let xx=x0;xx<=x1;xx+=10)g.lineTo(xx,Math.max(wl,yS));for(let xx=x1;xx>=x0;xx-=10)g.lineTo(xx,fl(xx));g.closePath();g.fillStyle='#2E9BE0';if(k<1)g.fill();g.restore();
  g.beginPath();g.moveTo(x0,H);for(let xx=x0;xx<=x1;xx+=8)g.lineTo(xx,fl(xx));g.lineTo(x1,top+970);g.lineTo(x0,top+970);g.closePath();g.fillStyle='#8C6A44';g.fill();g.strokeStyle='#111';g.lineWidth=6;g.beginPath();for(let xx=x0;xx<=x1;xx+=8)xx===x0?g.moveTo(xx,fl(xx)):g.lineTo(xx,fl(xx));g.stroke();
  g.setLineDash([16,12]);g.strokeStyle='#3FF0FF';g.lineWidth=4;g.beginPath();g.moveTo(x0+20,yS);g.lineTo(x1-20,yS);g.stroke();g.setLineDash([]);txt('OLD SEA LEVEL',x0+180,yS-30,30,{fill:'#3FF0FF',sw:6});
  const ux=lerp(x0+120,x0+(x1-x0)*0.62,you),uy=fl(ux)-30;g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(ux,uy,26,0,7);g.fill();g.stroke();g.fillStyle='#14939A';g.beginPath();g.arc(ux,uy+4,26,0.15,PI-0.15);g.fill();txt('YOU',ux+70,uy-10,38,{sw:8});
  const dep=Math.max(0,(uy+30-yS)/((fl(x0+(x1-x0)*0.62))-yS))*10.9;g.restore();return dep}
// ---------- 2D: plankton microscope + oxygen ----------
function plankton(cx,cy,R,alive,t){g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.fillStyle='#BFF3E8';g.fill();g.clip();for(let i=0;i<26;i++){const a=hash(i*3.3)*PI*2,d=hash(i*5.7)*R*0.85,x=cx+Math.cos(a+t*0.3*(i%2?1:-1))*d,y=cy+Math.sin(a+t*0.3)*d;const s=(1-seg(1-alive,hash(i*9.1)*0.7,hash(i*9.1)*0.7+0.3));if(s<=0)continue;
    g.fillStyle=i%3?'#2E9E5B':'#7FD36A';g.strokeStyle='#145A32';g.lineWidth=4;g.save();g.translate(x,y);g.rotate(i+t*0.5);g.scale(s,s);if(i%2){g.beginPath();g.ellipse(0,0,30,14,0,0,7);g.fill();g.stroke()}else{for(let k=0;k<5;k++){g.beginPath();g.arc(Math.cos(k*1.26)*14,Math.sin(k*1.26)*14,10,0,7);g.fill();g.stroke()}}g.restore()}
  g.restore();g.strokeStyle='#111';g.lineWidth=14;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();g.strokeStyle='#9AA0AA';g.lineWidth=8;g.stroke()}
// ---------- shots ----------
const P0=[1.6,2.1,8.2],L0=[0.2,1.35,0];
function openScene(tt,lv=0){putGuy(BE.S,0,0,0.6,0.1);FISH.visible=false;water(lv,tt);const sw=Math.sin(tt*2*PI/(TT/5));
  P(tt,{expr:'happy',reachL:[0.55,1.6,0.25],curlL:0,reachR:[-0.4,1.1,0.55],curlR:0.6,headYaw:0.18*sw,tilt:0.02*sw,jump:0.01*Math.abs(sw)})}
window.render=function(t){g.clearRect(0,0,W,H);
  if(t<CU.c1){openScene(t);beShot(mix(P0,[1.4,2.0,7.4],ease(seg(t,0,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT WOULD HAPPEN',W/2,190,84,{sw:18});txt('IF ALL THE OCEANS',W/2,300,84,{fill:'#3FF0FF',sw:18});txt('SUDDENLY',W/2,420,110,{sw:22});txt('DRAINED?',W/2,560,150,{fill:'#FFD23F',sw:28});g.restore();
    comic('SPLASH',W*0.25,900,84,t,1.6,{life:0.9,rot:-0.12,fill:'#3FF0FF'})}
  else if(t<CU.c2){const u=t-CU.c1;const lv=-55*Math.pow(clamp((u-0.2)/2.6),1.6);putGuy(BE.S,0,0,0.6,PI*0.92);water(lv,t);FISH.visible=u>1.4;FISH.position.set(1.8,-0.55+0.25*Math.abs(Math.sin(t*9)),-3.6);FISH.rotation.set(0,0,Math.sin(t*9)*0.6);
    P(t,{expr:u<1.0?'confused':'shocked',reachL:[0.5,1.55,0.45],reachR:[-0.5,1.55,0.45],curlL:0,curlR:0,headPitch:0.2,blink:false});
    beShot(mix([1.2,2.8,5.4],[1.6,6.5,9.5],ease(clamp(u/2.8))),[0,-3.0,-12]);flash(t,CU.c1,0.12);
    const s=pop(t,CU.c1+0.3);g.save();g.translate(W/2,300);g.scale(s,s);panel(0,0,820,190,'rgba(10,20,45,0.88)','#3FF0FF',40);txt('97%',-250,0,110,{fill:'#3FF0FF',stroke:0});txt("OF EARTH'S",120,-36,52,{fill:'#fff',stroke:0});txt('WATER',120,36,64,{fill:'#fff',stroke:0});g.restore();
    comic('GONE.',W/2,640,130,t,5.45,{life:0.8,rot:-0.06,fill:'#FF4A4A'});comic('GLUG GLUG',W*0.3,900,80,t,CU.c1+0.6,{life:1.0,rot:-0.1,fill:'#3FF0FF'})}
  else if(t<CU.c3){const u=t-CU.c2;clear3d();setBG('linear-gradient(#1A2350,#05070F)');const you=ease(clamp((u-0.2)/2.9));const dep=trench(t,1,you);
    txt('MARIANA TRENCH',W/2,330,74,{fill:'#FFD23F',sw:16});const s=pop(t,8.4);g.save();g.translate(W/2,1600);g.scale(s,s);panel(0,0,620,160,'rgba(10,12,30,0.9)','#FF3DA6',40);txt(dep.toFixed(1)+' KM DEEP',0,4,80,{fill:'#fff',stroke:0});g.restore();flash(t,CU.c2,0.12);
    comic('WALK!',W*0.25,760,84,t,6.7,{life:0.8,rot:-0.12,fill:'#9DFF6B'})}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(MT.S,2.0,0,26,-0.3);P(t,{expr:u<1.1?'excited':'shocked',reachR:[-0.7,1.9,0.3],curlR:0,reachL:[0.4,1.2,0.5],curlL:0.7,headYaw:-0.4,headPitch:-0.2});
    MT.cam.position.set(...mix([2.2,2.6,40],[1.4,2.8,38.5],ease(clamp(u/2.5))));MT.cam.lookAt(0,7.5,-30);setBG('linear-gradient(#4FB8FF,#9BDCFF 55%,#E9F7FF)');r.setClearColor(0,0);r.render(MT.S,MT.cam);flash(t,CU.c3,0.12);
    const ep=proj(new THREE.Vector3(-5.5,8.85*1.6+0.6,-30),MT.cam),mp=proj(new THREE.Vector3(6,10.2*1.6+0.6,-30),MT.cam);
    const s1=pop(t,CU.c3+0.3),s2=pop(t,CU.c3+0.9);g.save();g.translate(ep[0],ep[1]-60);g.scale(s1,s1);txt('EVEREST',0,-40,50,{sw:10});txt('8.8 KM',0,14,46,{fill:'#FFD23F',sw:10});g.restore();
    g.save();g.translate(mp[0],mp[1]-60);g.scale(s2,s2);txt('MAUNA KEA',0,-40,50,{sw:10,fill:'#FF8FB1'});txt('10.2 KM',0,14,52,{fill:'#9DFF6B',sw:10});g.restore();
    comic('TALLER!',W*0.7,1150,90,t,11.6,{life:0.9,rot:0.1,fill:'#9DFF6B'});pill('MEASURED FROM ITS BASE',W/2,1640,58,'#FF8FB1','#111',t,CU.c3+1.0,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(DR.S,0,0,0,0.1);const cs=1-ease(clamp((u-0.6)/1.8));DR.cloud.position.set(0,3.3,-0.8);DR.cloud.scale.setScalar(Math.max(0.01,cs));
    P(t,{expr:u<1.2?'sad':'confused',reachL:[0.5,1.95,0.3],curlL:0,reachR:[-0.35,1.1,0.55],curlR:0.6,headPitch:-0.45});
    drShot(mix([1.2,2.0,8.4],[0.9,1.9,7.6],ease(clamp(u/2.6))),[0,1.9,0]);flash(t,CU.c4,0.12);
    if(cs>0.05){const cp=proj(new THREE.Vector3(0,3.2,-0.6),DR.cam);for(let i=0;i<10;i++){const ph=(t*1.6+hash(i))%1;if(hash(i*3)>cs)continue;g.fillStyle='#4FB8FF';g.beginPath();g.ellipse(cp[0]+(hash(i*5)-0.5)*220*cs,cp[1]+ph*260,7,14,0,0,7);g.fill()}}
    const s=pop(t,CU.c4+0.2);g.save();g.translate(W/2,300);g.scale(s,s);panel(0,0,700,170,'rgba(10,12,30,0.88)','#FFB36B',40);txt('RAIN',-120,4,90,{fill:'#4FB8FF',stroke:0});arrow(130,-50,130,60,'#FF4A4A',22);txt('?',260,4,90,{fill:'#fff',stroke:0});g.restore();
    comic('DRIP...',W*0.72,700,80,t,13.9,{life:0.8,rot:0.1,fill:'#4FB8FF'});pill('NO OCEANS, NO RAIN',W/2,1640,62,'#FFB36B','#111',t,13.7,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(DR.S,0,0,0,-0.2);DR.cloud.scale.setScalar(0.01);const gasp=u>1.8;
    P(t,gasp?{expr:'panic',reachL:[0.12,1.62,0.32],reachR:[-0.12,1.62,0.32],curlL:0.4,curlR:0.4,headPitch:-0.15,jump:0.02*Math.sin(t*20),blink:false}:{expr:'thinking',reachR:[-0.25,1.75,0.4],curlR:0.6,reachL:[0.4,1.1,0.5],curlL:0.7});
    drShot([0.7,1.4,7.4],[0,1.85,0]);flash(t,CU.c5,0.12);
    const alive=1-clamp((u-0.8)/1.8);const s=pop(t,CU.c5+0.1);g.save();g.translate(W*0.5,500);g.scale(s,s);plankton(0,0,210,alive,t);g.restore();txt('PLANKTON',W*0.5,240,64,{fill:'#9DFF6B',sw:14});
    const o2=0.5+0.5*alive;g.save();g.translate(W/2,1600);panel(0,0,800,150,'rgba(10,12,30,0.88)','#3FF0FF',40);txt('O₂',-300,4,70,{fill:'#3FF0FF',stroke:0});bar(-220,-28,540,56,o2,o2>0.75?'#9DFF6B':'#FF8A3D',Math.round(o2*100)+'%');g.restore();
    comic('GASP!',W*0.75,960,100,t,CU.c5+1.9,{life:0.9,rot:0.12,fill:'#FF4A4A'})}
  else{const u=t-CU.c6;const tt=t-TT;openScene(tt,-40*Math.pow(1-ease(clamp(u/1.4)),1));beShot(mix([2.4,3.0,9.4],P0,ease(seg(t,CU.c6,TT-0.15))),L0);flash(t,CU.c6,0.15);
    comic('SPLOOSH',W*0.3,860,90,t,CU.c6+0.3,{life:0.9,rot:-0.1,fill:'#3FF0FF'})}
  vignette();captions(t)};
