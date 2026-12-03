// ===== What would happen if every insect on Earth vanished tomorrow? (crazy what-if) =====
const TT=17.5;
const CU={c1:3.95,c2:6.55,c3:10.55,c4:12.5,c5:15.8};
guy.outfit({snapforward:1,capColor:0x5BC26A});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const S=new THREE.Scene();lights(S);S.fog=new THREE.Fog(0xCDEBFF,30,90);const cam=new THREE.PerspectiveCamera(30,W/H,0.1,200);
part(S,new THREE.PlaneGeometry(300,300),toon(0x6CC24A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
for(let i=0;i<60;i++)part(S,SPH,toon(i%2?0x5AB03E:0x7DD05A),[(hash(i*3)-0.5)*80,0,-6-hash(i*7)*30],[1.5+hash(i)*2,0.6+hash(i*2),1.5],[0,0,0],0.01);
// flowers
const FL=[];for(let i=0;i<70;i++){const x=(hash(i*1.7)-0.5)*14,z=(hash(i*2.9)-0.5)*7-1;if(Math.abs(x)<0.9&&Math.abs(z)<0.9)continue;const f=new THREE.Group();f.position.set(x,0,z);S.add(f);part(f,cap(0.02,0.4),toon(0x3E8E2E),[0,0.22,0]);
  const c=[0xFF5E8A,0xFFD23F,0xFFFFFF,0xB59CFF,0xFF8A3D][i%5];for(let k=0;k<5;k++){const a=k/5*PI*2;part(f,SPH,toon(c),[Math.cos(a)*0.07,0.46,Math.sin(a)*0.07],[0.06,0.03,0.06],[0,0,0],0.004)}part(f,SPH,toon(0xFFB000),[0,0.47,0],[0.04,0.03,0.04],[0,0,0],0.004);FL.push(f)}
// insects (bees + butterflies) orbit near guy
function bee(){const b=new THREE.Group();part(b,SPH,toon(0xFFD23F),[0,0,0],[0.1,0.075,0.075],[0,0,0],0.004);for(const x of [-0.03,0.04])part(b,new THREE.CylinderGeometry(0.077,0.077,0.025,14),toon(0x1d1d24),[x,0,0],[1,1,1],[0,0,PI/2],0);
  const wm=new THREE.MeshToonMaterial({color:0xEAF6FF,transparent:true,opacity:0.8,gradientMap:GM});const w1=part(b,SPH,wm,[0,0.07,0.04],[0.06,0.015,0.04],[0,0,0],0),w2=part(b,SPH,wm,[0,0.07,-0.04],[0.06,0.015,0.04],[0,0,0],0);b.userData.w=[w1,w2];S.add(b);return b}
function bfly(c){const b=new THREE.Group();part(b,cap(0.015,0.12),toon(0x1d1d24),[0,0,0],[1,1,1],[0,0,PI/2]);const wl=new THREE.Group(),wr=new THREE.Group();b.add(wl);b.add(wr);part(wl,SPH,toon(c),[0,0,0.1],[0.08,0.01,0.1],[0,0,0],0.003);part(wr,SPH,toon(c),[0,0,-0.1],[0.08,0.01,0.1],[0,0,0],0.003);b.userData.ww=[wl,wr];S.add(b);return b}
const BUGS=[];for(let i=0;i<9;i++){const b=i%3===2?bfly([0xFF7A1A,0x3FA9FF,0xFF5E8A][i%3]):bee();BUGS.push({b,r:1.2+hash(i*3)*1.6,h:0.8+hash(i*5)*1.4,ph:hash(i*7)*PI*2,n:(i%2?1:-1)*(1+(i%3))})}
function bugsAt(cx,cz,tt,show){BUGS.forEach((B,i)=>{B.b.visible=show;const a=B.ph+tt*2*PI*B.n/TT*2;B.b.position.set(cx+Math.cos(a)*B.r,B.h+0.15*Math.sin(tt*2*PI*6/TT+i),cz+Math.sin(a)*B.r*0.6);B.b.rotation.y=-a+(B.n>0?-PI/2:PI/2);
  const fl=Math.sin(tt*2*PI*Math.round(TT*12)/TT+i);if(B.b.userData.w)B.b.userData.w.forEach((w,k)=>w.rotation.x=(k?-1:1)*0.5*fl);if(B.b.userData.ww){B.b.userData.ww[0].rotation.x=0.8*fl;B.b.userData.ww[1].rotation.x=-0.8*fl}})}
// orchard at x=14
const FRUIT=[];for(let k=0;k<6;k++){const x=14+(k%3-1)*3.2,z=-1.5-Math.floor(k/3)*3.5;const tr=new THREE.Group();tr.position.set(x,0,z);S.add(tr);part(tr,cap(0.16,1.6),toon(0x8C5E36),[0,0.9,0]);part(tr,SPH,toon(0x3E9E3A),[0,2.3,0],[1.2,1.0,1.1],[0,0,0],0.015);
  for(let j=0;j<10;j++){const a=hash(k*20+j)*PI*2,yy=1.9+hash(k*13+j)*0.9;const m=part(tr,SPH,toon(0xE23B3B),[Math.cos(a)*1.05,yy,Math.sin(a)*0.95+0.15],[0.13,0.13,0.13],[0,0,0],0.006);FRUIT.push({m,d:hash(k*7+j*3)})}}
// pond at x=-14
const PO=new THREE.Group();PO.position.set(-14,0,0);S.add(PO);part(PO,new THREE.CircleGeometry(2.4,40),toon(0x3FA9C9),[0,0.02,0.6],[1.2,1,1],[-PI/2,0,0],0);
part(PO,new THREE.CircleGeometry(0.55,24),toon(0x4FB860),[0.9,0.04,1.3],[1,1,1],[-PI/2,0,0],0);
const FROG=new THREE.Group();FROG.position.set(0.9,0.05,1.3);PO.add(FROG);part(FROG,SPH,toon(0x5BC26A),[0,0.18,0],[0.3,0.2,0.26],[0,0,0],0.008);for(const s of [-1,1]){part(FROG,SPH,toon(0x5BC26A),[0.12,0.34,s*0.12],[0.09,0.09,0.09],[0,0,0],0.006);part(FROG,SPH,basic(0x111111),[0.18,0.36,s*0.12],[0.04,0.05,0.04],[0,0,0],0)}part(FROG,SPH,toon(0xFF8FB1),[0.26,0.2,0],[0.04,0.02,0.1],[0,0,0],0);FROG.rotation.y=-PI/2+0.4;
const TREEP=new THREE.Group();TREEP.position.set(-16.4,0,-0.6);S.add(TREEP);part(TREEP,cap(0.15,2.6),toon(0x8C5E36),[0,1.4,0]);part(TREEP,cap(0.06,1.4),toon(0x8C5E36),[0.6,2.4,0],[1,1,1],[0,0,PI/2]);part(TREEP,SPH,toon(0x3E9E3A),[0,3.3,0],[1.1,0.9,1.0],[0,0,0],0.015);
const BIRD=new THREE.Group();BIRD.position.set(1.1,2.62,0);TREEP.add(BIRD);part(BIRD,SPH,toon(0x3FA9FF),[0,0.15,0],[0.2,0.18,0.17],[0,0,0],0.006);part(BIRD,SPH,toon(0x3FA9FF),[0.12,0.33,0],[0.12,0.12,0.12],[0,0,0],0.006);part(BIRD,new THREE.ConeGeometry(0.04,0.12,8),toon(0xFFB000),[0.25,0.33,0],[1,1,1],[0,0,-PI/2],0);for(const s of [-1,1])part(BIRD,SPH,basic(0x111111),[0.19,0.37,s*0.06],[0.025,0.03,0.025],[0,0,0],0);part(BIRD,SPH,toon(0xFFF2B0),[0.05,0.1,0],[0.13,0.1,0.14],[0,0,0],0);BIRD.rotation.y=-0.6;
// leaf pile at x=28
const LEAVES=[];for(let i=0;i<340;i++){const a=hash(i*1.3)*PI*2,rad=0.75+hash(i*2.1)*2.4;const lvl=i/340;const y=0.03+lvl*1.1*(1-Math.min(1,(rad-0.75)/2.6))+hash(i*4)*0.08;
  const c=[0xC9732A,0x9A5A2B,0xE0A040,0x6B4A2A,0xB0453A][i%5];const m=part(S,SPH,toon(c),[28+Math.cos(a)*rad,y,Math.sin(a)*rad*0.8],[0.22,0.035,0.14],[hash(i)*0.6,hash(i*3)*6,hash(i*5)*0.6],0.004);m.visible=false;LEAVES.push(m)}
for(let i=0;i<5;i++){const m=part(S,cap(0.14,1.3),toon(0x6B4A2A),[28+(hash(i*9)-0.5)*4,0.15,1.2+(hash(i*4)-0.5)*1.5],[1,1,1],[PI/2,hash(i)*3,0]);m.visible=false;LEAVES.push(m)}
function shot(p,l,fov=30){cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);setBG('day');r.render(S,cam)}
// 2D
function mosq(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=6;for(const k of [-1,0,1]){g.beginPath();g.moveTo(k*14,10);g.lineTo(k*34,50);g.stroke()}g.fillStyle='#6B5A4A';g.beginPath();g.ellipse(0,0,46,16,0,0,7);g.fill();g.stroke();g.beginPath();g.arc(54,-4,14,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(66,0);g.lineTo(104,10);g.stroke();
  g.fillStyle='rgba(220,240,255,0.85)';g.beginPath();g.ellipse(-6,-30,30,14,-0.4,0,7);g.fill();g.stroke();g.restore()}
function cropIcon(k,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=7;
  if(k===0){g.fillStyle='#E23B3B';g.beginPath();g.arc(-16,6,34,0,7);g.arc(16,6,34,0,7);g.fill();g.stroke();g.fillStyle='#4FB860';g.beginPath();g.ellipse(14,-38,16,8,-0.5,0,7);g.fill();g.stroke()}
  if(k===1){g.fillStyle='#FF3D5A';g.beginPath();g.moveTo(-40,-24);g.quadraticCurveTo(0,-44,40,-24);g.quadraticCurveTo(30,30,0,48);g.quadraticCurveTo(-30,30,-40,-24);g.fill();g.stroke();g.fillStyle='#FFE680';for(let i=0;i<7;i++){g.beginPath();g.arc(-20+(i%3)*20,-12+Math.floor(i/3)*18,3.5,0,7);g.fill()}g.fillStyle='#4FB860';g.fillRect(-20,-40,40,10)}
  if(k===2){g.fillStyle='#4FB860';g.beginPath();g.arc(0,-10,52,0,PI);g.fill();g.stroke();g.fillStyle='#FF5E6A';g.beginPath();g.arc(0,-10,40,0,PI);g.fill();g.fillStyle='#111';for(let i=0;i<5;i++){g.beginPath();g.ellipse(-24+i*12,4+(i%2)*10,3,5,0,0,7);g.fill()}}
  if(k===3){g.strokeStyle='#C9A93A';g.lineWidth=7;g.beginPath();g.moveTo(0,50);g.lineTo(0,-40);g.stroke();g.fillStyle='#E8C547';g.strokeStyle='#111';g.lineWidth=5;for(let i=0;i<4;i++)for(const s2 of [-1,1]){g.beginPath();g.ellipse(s2*12,-30+i*18,9,14,s2*0.5,0,7);g.fill();g.stroke()}}
  g.restore()}
function cropPanel(x,y,u){g.save();g.translate(x,y);panel(0,0,900,360,'rgba(10,12,30,0.92)','#FFD23F',40);txt('3 OUT OF 4 FOOD CROPS',0,-130,56,{fill:'#FFD23F',sw:12});
  for(let k=0;k<4;k++){const xx=-315+k*210,a=pop(u,0.15+k*0.18);g.save();g.translate(xx,20);g.scale(a,a);cropIcon(k,0,0,1.15);g.restore()}
  for(let k=0;k<3;k++)if(u>1.2+k*0.2)cross(-315+k*210,20,1.1);if(u>1.9){check(315,20,0.9);txt('WIND',315,130,32,{fill:'#5BE37A',sw:8})}else txt('NEED POLLINATORS',-105,130,34,{fill:'#fff',sw:8});
  if(u>1.9)txt('NEED POLLINATORS',-105,130,34,{fill:'#fff',sw:8});g.restore()}
function thought(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.arc(0,0,78,0,7);g.fill();g.stroke();for(const [dx,dy,rr2] of [[-50,80,16],[-70,112,9]]){g.beginPath();g.arc(dx,dy,rr2,0,7);g.fill();g.stroke()}
  mosq(-10,4,0.9);cross(0,0,1.25);g.restore()}
function puffs(pts,t,t0){const d=t-t0;if(d<0||d>0.6)return;pts.forEach((p,i)=>{g.save();g.globalAlpha=1-d/0.6;g.fillStyle='#fff';for(let k=0;k<5;k++){const a=k/5*PI*2+i;g.beginPath();g.arc(p[0]+Math.cos(a)*d*90,p[1]+Math.sin(a)*d*90,18*(1-d),0,7);g.fill()}g.restore()})}
const P0=[2.6,1.7,8.6],L0=[0,1.45,0];
function openPose(tt){LEAVES.forEach(m=>m.visible=false);putGuy(S,0,0,0,0.2);const sw=Math.sin(tt*2*PI*4/TT);bugsAt(0,0.2,tt,true);
  P(tt,{expr:'confused',reachR:[-0.3+0.15*sw,1.75,0.55],curlR:0,armL:[0.4,0.1],bendL:0.6,headYaw:0.3*sw,look:0.5*sw,lookY:0.4})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();
  if(t<CU.c1){openPose(t);shot(mix(P0,[2.0,1.65,7.4],ease(seg(t,0,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT WOULD HAPPEN IF',W/2,200,70,{sw:15});txt('EVERY INSECT',W/2,315,112,{fill:'#FFD23F',sw:22});txt('VANISHED?',W/2,430,104,{fill:'#5BE37A',sw:22});g.restore();
    comic('BZZZZ',W*0.75,1100,80,t,1.2,{life:1.2,rot:0.1,fill:'#FFD23F'});comic('SHOO!',W*0.28,1180,86,t,2.7,{life:1.0,rot:-0.1,fill:'#fff'})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(S,0,0,0,0.2);const gone=u>0.35;bugsAt(0,0.2,t,!gone);
    const j=u>0.9?Math.abs(Math.sin((u-0.9)*7))*0.35:0;holder.position.y=j;
    P(t,u<0.9?{expr:'shocked',mouth:'o',armL:[0.6,0.2],armR:[0.6,0.2],bendL:1.2,bendR:1.2}:{expr:'excited',mouth:'grin',armL:[2.7,0.35],armR:[2.7,0.35],bendL:0.4,bendR:0.4,curlL:1,curlR:1,legL:[0.3*(j>0.05),0.3,0],legR:[-0.3*(j>0.05),0.3,0]});
    shot([1.2,1.8,9.4],[0,1.95,0]);flash(t,CU.c1,0.15);
    if(u<0.4){BUGS.forEach(B=>{B.b.visible=true})}const pts=BUGS.map(B=>proj(B.b.position,cam));puffs(pts,t,CU.c1+0.35);
    const s=pop(t,CU.c1+0.9);g.save();g.translate(W/2,300);g.scale(s,s);mosq(-20,0,1.3);cross(0,0,1.8);g.restore();
    comic('POOF!',W*0.3,1150,100,t,CU.c1+0.35,{life:0.8,rot:-0.1,fill:'#fff'});pill('NO MORE BITES!',W/2,1640,62,'#5BE37A','#111',t,CU.c1+1.0,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;bugsAt(0,0,t,false);FRUIT.forEach(f=>{const k=seg(u,1.6+f.d*1.6,2.0+f.d*1.6);f.m.visible=k<1;f.m.scale.setScalar(0.13*(1-k))});
    putGuy(S,14,0,0.9,0);P(t,{expr:u<1.6?'thinking':u<2.8?'shocked':'sad',mouth:u>1.6&&u<2.8?'o':undefined,armL:[0.4,0.15],armR:[0.4,0.15],bendL:1.0,bendR:1.0,headPitch:-0.2,lookY:0.5});
    shot(mix([14.5,2.6,11.5],[14.3,2.4,10.2],ease(seg(u,0,4))),[14,1.9,-1]);flash(t,CU.c2,0.15);
    const s=pop(t,CU.c2+0.15);g.save();g.translate(W/2,400);g.scale(s,s);cropPanel(0,0,u);g.restore();comic('WHERE\'D THEY GO?',W*0.5,1180,64,t,CU.c2+2.4,{life:1.4,rot:-0.05,fill:'#fff'})}
  else if(t<CU.c4){const u=t-CU.c3;FRUIT.forEach(f=>f.m.visible=false);putGuy(S,-12.0,0,-1.5,-0.6);P(t,{expr:'sad',mouth:'o',mouthSize:0.6,armL:[0.3,0.1],armR:[0.3,0.1],bendL:0.6,bendR:0.6,headYaw:-0.4});
    FROG.position.y=0.05+0.02*Math.sin(t*4);BIRD.rotation.z=0.05*Math.sin(t*5);
    shot([-13.7,2.6,17],[-13.8,1.5,0.4]);flash(t,CU.c3,0.15);
    const bp=proj(new THREE.Vector3(-15.2,3.4,-0.6),cam),fp=proj(new THREE.Vector3(-13.1,0.8,1.3),cam);thought(bp[0]+40,bp[1]-150,0.9*pop(t,CU.c3+0.2),t);thought(fp[0]-170,fp[1]-170,0.9*pop(t,CU.c3+0.6),t);
    comic('GRUMBLE...',W*0.7,1180,70,t,CU.c3+0.8,{life:1.1,rot:0.08,fill:'#FF7A1A'});pill('BIRDS & FROGS STARVE',W/2,1640,58,'#FF4A4A','#fff',t,CU.c3+0.3,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;const n=Math.floor(LEAVES.length*easeOut(seg(u,0.2,2.6)));LEAVES.forEach((m,i)=>m.visible=i<n);
    putGuy(S,28,0,0,0.25);P(t,{expr:u<1.3?'confused':u<2.4?'shocked':'sad',mouth:u>1.3&&u<2.4?'o':undefined,mouthSize:1.1,armL:[0.9+0.1*Math.sin(t*3),0.3],armR:[0.9+0.1*Math.cos(t*3),0.3],bendL:1.0,bendR:1.0,curlL:0,curlR:0});
    shot(mix([30.2,3.0,10.4],[29.6,3.4,9.0],ease(seg(u,0,3.3))),[28,1.3,0]);flash(t,CU.c4,0.15);
    g.save();g.translate(W/2,400);const s=pop(t,CU.c4+0.4);g.scale(s,s);panel(0,0,760,170,'rgba(10,12,30,0.92)','#FF7A1A',40);txt('DECOMPOSERS: 0',0,4,72,{fill:'#FF7A1A',sw:14});g.restore();
    comic('EWWW!',W*0.72,1150,96,t,CU.c4+1.5,{life:1.0,rot:0.1,fill:'#9DFF6B'});pill('NOTHING BREAKS IT DOWN',W/2,1640,56,'#FFD23F','#111',t,CU.c4+0.9,CU.c5)}
  else{const tt=t-TT;openPose(tt);shot(P0,L0);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
