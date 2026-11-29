// ===== Why is yawning contagious? (body/everyday) =====
const TT=20.6;
const CU={c1:2.4,c2:5.0,c3:8.1,c4:12.05,c5:14.3,c6:17.1,c7:18.9};
guy.outfit({});
// ---------- original bean-people stand-ins ----------
function npc(parent,x,z,col,skin,hair,ry=0){const n=new THREE.Group();n.position.set(x,0,z);n.rotation.y=ry;parent.add(n);
  part(n,cap(0.42,0.9),toon(col),[0,0.9,0],[1,1,1],[0,0,0],0.015);
  const hd=new THREE.Group();hd.position.set(0,1.85,0);n.add(hd);part(hd,SPH,toon(skin),[0,0,0],[0.36,0.38,0.36],[0,0,0],0.012);
  part(hd,new THREE.SphereGeometry(1,24,12,0,PI*2,0,PI/2.2),toon(hair),[0,0.05,-0.02],[0.38,0.36,0.38],[-0.25,0,0],0.01);
  const eyes=[];for(const s of [-1,1])eyes.push(part(hd,SPH,basic(0x111111),[s*0.12,0.06,0.33],[0.04,0.055,0.03],[0,0,0],0));
  const m=part(hd,SPH,basic(0x3A0E14),[0,-0.14,0.33],[0.08,0.03,0.04],[0,0,0],0);
  const arms=[];for(const s of [-1,1]){const a=new THREE.Group();a.position.set(s*0.4,1.45,0);n.add(a);part(a,cap(0.1,0.5),toon(col),[0,-0.3,0]);part(a,SPH,toon(skin),[0,-0.62,0],[0.11,0.11,0.11],[0,0,0],0.006);arms.push(a)}
  return {n,hd,m,eyes,arms,yawn(k){m.scale.set(0.08+0.03*k,0.03+0.17*k,0.04);hd.rotation.x=-0.35*k;for(const e of eyes)e.scale.y=0.055*(1-0.85*k);arms.forEach((a,i)=>{a.rotation.z=(i?1:-1)*(0.1+2.6*k);a.rotation.x=0})}}}
function yk(t,t0,d=1.6){return Math.sin(PI*clamp((t-t0)/d))**0.7}
// ---------- classroom ----------
const CL={S:new THREE.Scene()};lights(CL.S);CL.cam=new THREE.PerspectiveCamera(36,W/H,0.1,200);
{const S=CL.S;part(S,new THREE.PlaneGeometry(40,40),toon(0xC48A55),[0,0,0],[1,1,1],[-PI/2,0,0],0);for(let i=-10;i<10;i++)part(S,new THREE.PlaneGeometry(0.05,40),toon(0xA9733F),[i*0.9,0.005,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(40,12),toon(0xF2E6C9),[0,6,-4],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(14,12),toon(0xE9DBBB),[8,6,3],[1,1,1],[0,-PI/2,0],0);part(S,new THREE.PlaneGeometry(40,1.0),toon(0x2FB5A8),[0,0.5,-3.98],[1,1,1],[0,0,0],0);
  CL.board=canvasTex(1024,512);part(S,new THREE.BoxGeometry(6.4,3.2,0.12),toon(0x8C5E36),[0,3.0,-3.9],[1,1,1],[0,0,0],0.02);part(S,new THREE.PlaneGeometry(6.0,2.8),new THREE.MeshBasicMaterial({map:CL.board.tx}),[0,3.0,-3.83],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(6.2,0.08,0.25),toon(0x8C5E36),[0,1.38,-3.8],[1,1,1],[0,0,0],0.01);
  for(const x of [-5.8,5.8]){part(S,new THREE.PlaneGeometry(2.2,2.6),basic(0xA9E2FF),[x,3.4,-3.97],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(2.4,0.12,0.15),toon(0xFFFFFF),[x,2.05,-3.9],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(0.1,2.6,0.12),toon(0xFFFFFF),[x,3.4,-3.92],[1,1,1],[0,0,0],0)}
  CL.clock=canvasTex(256,256);part(S,new THREE.CircleGeometry(0.5,40),new THREE.MeshBasicMaterial({map:CL.clock.tx}),[3.9,5.2,-3.96],[1,1,1],[0,0,0],0);
  // desks + students (row facing camera)
  CL.st=[];const cols=[[0xFF6B6B,0xF1C27D,0x3B2A20],[0x4FA3E2,0x8D5524,0x111111],[0x9B6BFF,0xFFDBAC,0xC4462B],[0x5BC26A,0xC68642,0x2A1B12]];
  [-3.6,-1.2,1.2,3.6].forEach((x,i)=>{const c=cols[i];const p=npc(S,x,1.0,c[0],c[1],c[2]);p.n.position.y=-0.35;CL.st.push(p);
    part(S,new THREE.BoxGeometry(1.6,0.1,0.9),toon(0xE8C27A),[x,1.05,1.8],[1,1,1],[0,0,0],0.012);part(S,new THREE.BoxGeometry(1.5,0.9,0.08),toon(0x6B7A8F),[x,0.55,2.2],[1,1,1],[0,0,0],0.008)});}
function boardDraw(word){const c=CL.board.ctx;c.fillStyle='#24543E';c.fillRect(0,0,1024,512);c.fillStyle='rgba(255,255,255,0.08)';for(let i=0;i<30;i++)c.fillRect(hash(i)*1024,hash(i*3)*512,80,6);
  c.fillStyle='#F4F4EC';c.textAlign='center';c.textBaseline='middle';if(word){c.font='900 140px Inter';c.fillText(word,512,270)}else{c.font='900 80px Inter';c.fillText('BIOLOGY 101',512,120);c.font='700 54px Inter';c.fillText('the human body',512,230);c.strokeStyle='#F4F4EC';c.lineWidth=8;c.beginPath();c.arc(330,380,60,0,7);c.stroke();c.beginPath();c.moveTo(420,380);c.lineTo(700,380);c.stroke()}CL.board.tx.needsUpdate=true}
function clDraw(h,m){const c=CL.clock.ctx;c.fillStyle='#FFF8E8';c.fillRect(0,0,256,256);c.strokeStyle='#222';c.lineCap='round';c.lineWidth=14;const ha=((h%12)+m/60)/12*PI*2,ma=m/60*PI*2;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.sin(ha)*60,128-Math.cos(ha)*60);c.stroke();c.lineWidth=9;c.strokeStyle='#E23B3B';c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.sin(ma)*95,128-Math.cos(ma)*95);c.stroke();CL.clock.tx.needsUpdate=true}
function clShot(p,l){CL.cam.position.set(...p);CL.cam.lookAt(...l);setBG('room');r.setClearColor(0,0);r.render(CL.S,CL.cam)}
// ---------- stage (pink / teal) ----------
const ST={S:new THREE.Scene()};lights(ST.S);ST.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);
part(ST.S,new THREE.CircleGeometry(6,48),toon(0xFFFFFF),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(ST.S,new THREE.TorusGeometry(6,0.08,8,64),basic(0xFFD23F),[0,0.01,0],[1,1,1],[PI/2,0,0],0);
const FAM=[npc(ST.S,-1.9,-0.3,0xFF8FB1,0xF1C27D,0x5A3B24,0.4),npc(ST.S,-2.7,-1.0,0x3FB8FF,0xF1C27D,0x5A3B24,0.5)];FAM[1].n.scale.setScalar(0.8);
const STR=npc(ST.S,2.1,-0.6,0x8A8F99,0xC68642,0x111111,-0.4);
function stShot(p,l,b){ST.cam.position.set(...p);ST.cam.lookAt(...l);setBG(b);r.setClearColor(0,0);r.render(ST.S,ST.cam)}
// ---------- park + dog ----------
const PK={S:new THREE.Scene()};lights(PK.S);PK.cam=new THREE.PerspectiveCamera(34,W/H,0.1,300);
{const S=PK.S;part(S,new THREE.PlaneGeometry(200,200),toon(0x62C462),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(2.2,200),toon(0xE8D7B0),[0,0.01,-2.6],[1,1,1],[-PI/2,PI/2,0],0);
  for(const [x,z,s] of [[-5,-7,1.5],[5,-8,1.8],[-9,-12,2],[10,-14,2.2],[1,-16,2.4]]){part(S,cap(0.2*s,1.6*s),toon(0x7A4E2A),[x,0.8*s,z]);part(S,SPH,toon(0x2E9E5B),[x,2.2*s,z],[1.2*s,1.1*s,1.2*s],[0,0,0],0.015)}
  const bench=new THREE.Group();bench.position.set(-2.4,0,-1.2);S.add(bench);part(bench,new THREE.BoxGeometry(2.2,0.12,0.6),toon(0xC4463F),[0,0.6,0],[1,1,1],[0,0,0],0.01);part(bench,new THREE.BoxGeometry(2.2,0.5,0.1),toon(0xC4463F),[0,1.0,-0.3],[1,1,1],[0,0,0],0.01);for(const x of [-0.9,0.9])part(bench,new THREE.BoxGeometry(0.1,0.6,0.5),toon(0x2A2A35),[x,0.3,0])}
const DOG=new THREE.Group();PK.S.add(DOG);const DB=toon(0xD99A4E),DD=toon(0x8A5A2B);
part(DOG,SPH,DB,[0,0.55,0],[0.55,0.32,0.3],[0,0,0],0.012);for(const [x,z] of [[0.35,0.16],[0.35,-0.16],[-0.35,0.16],[-0.35,-0.16]])part(DOG,cap(0.07,0.35),DB,[x,0.22,z]);
const DTAIL=new THREE.Group();DTAIL.position.set(-0.5,0.7,0);DOG.add(DTAIL);part(DTAIL,cap(0.05,0.35),DD,[-0.1,0.15,0],[1,1,1],[0,0,0.7]);
const DHEAD=new THREE.Group();DHEAD.position.set(0.55,0.9,0);DOG.add(DHEAD);part(DHEAD,SPH,DB,[0,0,0],[0.28,0.26,0.26],[0,0,0],0.01);part(DHEAD,SPH,toon(0xF2D1A0),[0.25,-0.06,0],[0.16,0.1,0.14],[0,0,0],0.008);part(DHEAD,SPH,basic(0x111111),[0.4,-0.02,0],[0.05,0.04,0.05],[0,0,0],0);
for(const s of [-1,1]){part(DHEAD,SPH,basic(0x111111),[0.18,0.08,s*0.12],[0.04,0.05,0.04],[0,0,0],0);part(DHEAD,SPH,DD,[-0.05,0.05,s*0.25],[0.08,0.2,0.05],[0.2*s,0,-0.3],0.006)}
const DJAW=new THREE.Group();DJAW.position.set(0.15,-0.12,0);DHEAD.add(DJAW);part(DJAW,SPH,toon(0xF2D1A0),[0.13,-0.03,0],[0.14,0.05,0.12],[0,0,0],0.006);part(DJAW,SPH,toon(0xFF7A8A),[0.12,0.0,0],[0.09,0.02,0.07],[0,0,0],0);
const DMOUTH=part(DHEAD,SPH,basic(0x3A0E14),[0.28,-0.13,0],[0.1,0.01,0.08],[0,0,0],0);
function pkShot(p,l){PK.cam.position.set(...p);PK.cam.lookAt(...l);setBG('day');r.setClearColor(0,0);r.render(PK.S,PK.cam)}
// ---------- guy yawn pose ----------
function yawnPose(k,t,o={}){return {armL:[0.3+2.4*k,0.1*k],armR:[0.3+2.4*k,0.1*k],bendL:0.4*k,bendR:0.4*k,mouth:'o',mouthSize:0.35+1.5*k,headPitch:-0.35*k,blink:k>0.3,jump:0.03*k,brow:0.01*k,...o}}
// ---------- 2D ----------
function earIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#F7C6A0';g.strokeStyle='#111';g.lineWidth=9;g.beginPath();g.moveTo(-20,70);g.bezierCurveTo(-70,40,-70,-80,10,-80);g.bezierCurveTo(80,-80,80,10,30,30);g.bezierCurveTo(10,40,20,70,-20,70);g.fill();g.stroke();g.beginPath();g.moveTo(-15,30);g.bezierCurveTo(-35,0,-20,-45,15,-40);g.stroke();
  g.strokeStyle='#3FF0FF';g.lineWidth=10;for(let i=1;i<=3;i++){g.beginPath();g.arc(-80,-10,30*i,PI*0.7,PI*1.3);g.stroke()}g.restore()}
function bars3(x,y,vals,labs,cols,k){panel(x,y,900,520,'rgba(10,12,30,0.88)','#FF8FB1');txt('CATCH A YAWN?',x,y-205,52,{fill:'#FF8FB1',sw:12});
  vals.forEach((v,i)=>{const bx=x-300+i*300,h=320*v*easeOut(clamp(k*1.6-i*0.3));g.fillStyle=cols[i];g.strokeStyle='#111';g.lineWidth=6;rr(bx-80,y+190-h,160,h,16);g.fill();g.stroke();txt(labs[i],bx,y+225,38,{fill:'#fff',sw:9})})}
function heartBrain(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FF9EC0';g.strokeStyle='#111';g.lineWidth=9;g.beginPath();g.ellipse(0,0,150,105,0,0,7);g.fill();g.stroke();g.strokeStyle='#C2577E';g.lineWidth=7;
  for(const [a,b,c2,d] of [[-110,-30,-50,-80],[-40,-90,20,-50],[40,-80,110,-30],[-100,30,-30,10],[0,20,90,40],[-50,70,40,80]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c2)/2,b-28,c2,d);g.stroke()}g.restore();
  const p=1+0.12*Math.sin(t*10);heart(x,y+10,s*1.1*p)}
// ---------- scenes ----------
const P0=[2.2,4.8,11.5],L0=[2.0,1.9,-1.2];
function guyOpen(t){putGuy(CL.S,2.4,0,-1.9,-0.15);const k=Math.sin(PI*clamp(((t%TT)+TT)%TT/2.0))**0.8;guy.pose(yawnPose(k,t))}
function openScene(t){boardDraw('');clDraw(9,5);CL.st.forEach(s=>{s.yawn(0);s.n.visible=true});CL.st.forEach((s,i)=>{s.hd.rotation.y=0.15*Math.sin(t*2*PI/(TT/(4+i)))});guyOpen(t)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();
  if(t<CU.c1){openScene(t);clShot(mix(P0,[2.2,4.6,10.6],ease(seg(t,0.2,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('WHY IS',W/2,220,100,{sw:20});txt('YAWNING',W/2,350,150,{fill:'#FFD23F',sw:28});txt('CONTAGIOUS?',W/2,490,120,{fill:'#7FE0D6',sw:24});g.restore();
    comic('YAAAWN',W*0.72,880,90,t,0.6,{life:1.3,rot:0.1,fill:'#FFD23F'})}
  else if(t<CU.c2){boardDraw('');clDraw(9,6);CL.st.forEach(s=>s.n.visible=true);const T0=[2.55,3.15,3.75,4.3];CL.st.forEach((s,i)=>s.yawn(yk(t,T0[i],1.3)));putGuy(CL.S,5.9,0,0.5,-1.1);guy.pose(yawnPose(yk(t,4.45,1.2),t,{look:-0.6}));
    clShot(mix([-8.5,3.4,4.9],[-7.8,3.3,4.7],seg(t,CU.c1,CU.c2)),[3.2,1.5,1.0]);flash(t,CU.c1,0.15);
    const a=pop(t,2.6);g.save();g.translate(W*0.22,420);g.scale(a,a);eyeIcon(0,0,1.2);g.restore();if(t>3.9){const b=pop(t,3.9);g.save();g.translate(W*0.78,420);g.scale(b,b);earIcon(0,0,1.1);g.restore()}
    pill('SEE IT',W*0.22,600,46,'#3FF0FF','#111',t,2.7,CU.c2);pill('HEAR IT',W*0.78,600,46,'#FFD23F','#111',t,4.0,CU.c2);comic('CHAIN REACTION',W/2,1150,76,t,3.3,{life:1.4,rot:-0.06,fill:'#FF8FB1'})}
  else if(t<CU.c3){boardDraw('YAWN');clDraw(9,7);CL.st.forEach(s=>{s.yawn(0);s.n.visible=false});putGuy(CL.S,1.0,0,-1.6,-0.35);const k=yk(t,6.9,1.3);guy.pose(yawnPose(k,t,{look:k>0?0:-0.8,lookY:0.4,headYaw:k>0?0:-0.5}));
    clShot(mix([0.9,2.8,7.4],[0.7,2.8,6.6],seg(t,CU.c2,CU.c3)),[0.3,2.4,-3.5]);flash(t,CU.c2,0.15);
    pill('JUST READING IT!',W/2,1640,66,'#FFD23F','#111',t,5.9,CU.c3);comic('BOOM',W*0.78,880,100,t,7.0,{life:0.8,rot:0.1,fill:'#FF7A1A'});
    if(t>7.6){g.save();g.globalAlpha=0.6*(1-seg(t,7.6,8.0));g.fillStyle='#FFD23F';g.fillRect(0,0,W,H);g.restore()}}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(ST.S,0,0,0.6,0);FAM.forEach((f,i)=>f.yawn(yk(t,8.9+i*0.2,1.4)));STR.yawn(yk(t,10.9,1.2));
    const kf=yk(t,9.5,1.4);const turnR=t>10.8;guy.pose(yawnPose(kf,t,{headYaw:turnR?0.5:-0.45,yaw:turnR?0.25:-0.25,...(turnR?{armL:[0.9,0],armR:[0.9,0],bendL:1.2,bendR:1.2,mouth:'smile'}:{})}));
    FAM[0].n.visible=FAM[1].n.visible=STR.n.visible=true;
    stShot(mix([0,4.4,15.5],[0,4.0,14.4],seg(t,CU.c3,CU.c4)),[0,1.6,0],'pink');flash(t,CU.c3,0.15);
    bars3(W/2,520,[1,0.75,0.3],['FAMILY','FRIENDS','STRANGERS'],['#FF3D7F','#FFD23F','#9AA0AA'],seg(t,9.8,11.6));
    if(turnR)comic('MEH',W*0.8,1150,90,t,11.2,{life:0.8,rot:0.1,fill:'#9AA0AA'});else comic('SAME!',W*0.22,1150,90,t,9.7,{life:0.9,rot:-0.1,fill:'#FF3D7F'})}
  else if(t<CU.c5){putGuy(ST.S,0,0,0.6,0);FAM[0].n.visible=FAM[1].n.visible=STR.n.visible=false;const u=t-CU.c4;
    const bp=guy.bellyPoint(0.15,0.75,1),bq=guy.bellyPoint(-0.15,0.75,1);guy.pose({reachL:bp,reachR:bq,poleL:[1,-0.4,0.4],poleR:[-1,-0.4,0.4],mouth:'grin',blink:BLINK(t),jump:0.02*Math.sin(t*6)});
    stShot(mix([0.4,1.9,6.8],[0.2,1.8,6.0],seg(t,CU.c4,CU.c5)),[0,1.3,0],'teal');flash(t,CU.c4,0.15);
    const a=pop(t,12.5);g.save();g.translate(W/2,500);g.scale(a,a);heartBrain(0,0,1.25,t);g.restore();
    if(t>12.9){const k=easeOut(seg(t,12.9,13.5));g.save();g.strokeStyle='rgba(255,210,63,0.9)';g.lineWidth=8;g.setLineDash([18,14]);g.lineDashOffset=-t*80;for(const sx of [-1,1]){g.beginPath();g.moveTo(W/2+sx*200,520);g.lineTo(W/2+sx*lerp(200,470,k),lerp(520,250,k));g.stroke()}g.restore()}
    pill('EMPATHY',W/2,1640,80,'#FF3D7F','#fff',t,13.3,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(PK.S,-0.5,0,0,0.5);guy.pose(yawnPose(yk(t,14.5,1.3),t,{look:0.5}));
    DOG.position.set(1.3,0,0.4);DOG.rotation.y=PI*0.85;const dk=yk(t,15.6,1.4);DJAW.rotation.z=-0.7*dk;DMOUTH.scale.set(0.1,0.01+0.1*dk,0.08);DHEAD.rotation.z=0.35*dk;DTAIL.rotation.x=0.6*Math.sin(t*14);
    pkShot(mix([2.8,1.9,9.2],[2.4,1.7,8.4],seg(t,CU.c5,CU.c6)),[0.2,1.0,0.2]);flash(t,CU.c5,0.15);
    pill('DOGS CATCH IT TOO',W/2,1640,62,'#FFD23F','#111',t,15.0,CU.c6);comic('AWW',W*0.75,820,110,t,16.1,{life:0.9,rot:0.1,fill:'#FF8FB1'})}
  else if(t<CU.c7){const u=t-CU.c6;putGuy(PK.S,-0.2,0,0,0);DOG.position.set(1.6,0,0.6);DOG.rotation.y=PI*0.8;DJAW.rotation.z=0;DMOUTH.scale.set(0.1,0.01,0.08);DHEAD.rotation.z=0;
    guy.pose({armR:[1.45,-1.3],bendR:0.1,armL:[0.3,0],mouth:'grin',blink:false,brow:0.02,headPitch:0.05,jump:0.01*Math.sin(t*5)});
    pkShot(mix([0.3,1.9,5.5],[0.1,1.8,3.6],ease(seg(t,CU.c6,CU.c7))),[0,1.65,0]);flash(t,CU.c6,0.15);
    txtA('ARE YOU',W/2,330,96,easeOut(seg(t,17.25,17.5)),{sw:20});txtA('YAWNING?',W/2,460,130,easeOut(seg(t,17.5,17.8)),{fill:'#FFD23F',sw:26});comic('GOTCHA',W*0.72,1130,90,t,18.1,{life:0.8,rot:0.1,fill:'#3FF0FF'})}
  else{const tt=t-TT;openScene(tt);clShot(mix([1.2,3.6,13.5],P0,ease(seg(t,CU.c7,TT-0.1))),L0);flash(t,CU.c7,0.15)}
  vignette();captions(t)};
