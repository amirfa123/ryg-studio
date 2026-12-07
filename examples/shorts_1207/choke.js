// ===== What should you do if your friend is choking? (useful scenario) =====
const TT=18.4;
const CU={c1:2.45,c2:3.62,c3:6.6,c4:8.92,c5:12.42,c6:13.95,c7:15.7,c8:16.7};
guy.outfit({beanie:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const DOWNV=new THREE.Vector3(0,-1,0);
// ---------- diner set ----------
const KS=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  const ft=canvasTex(512,512);{const c=ft.ctx;for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle=(i+j)%2?'#F4EBD9':'#E05A5A';c.fillRect(i*64,j*64,64,64)}ft.tx.wrapS=ft.tx.wrapT=THREE.RepeatWrapping;ft.tx.repeat.set(8,8);ft.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(40,40),tmat(0xffffff,ft.tx),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(40,10),toon(0x3FB3A8),[0,5,-3.2],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(40,1.2),toon(0xF4EBD9),[0,0.6,-3.18],[1,1,1],[0,0,0],0);
  part(S,new THREE.PlaneGeometry(14,10),toon(0x2F978E),[-6,5,3],[1,1,1],[0,PI/2,0],0);part(S,new THREE.PlaneGeometry(14,10),toon(0x2F978E),[6,5,3],[1,1,1],[0,-PI/2,0],0);
  // window
  const wt=canvasTex(512,320);{const c=wt.ctx;const gr=c.createLinearGradient(0,0,0,320);gr.addColorStop(0,'#5BB8FF');gr.addColorStop(1,'#CFEFFF');c.fillStyle=gr;c.fillRect(0,0,512,320);c.fillStyle='#fff';for(let i=0;i<4;i++){c.beginPath();c.arc(80+i*120,80+(i%2)*40,34,0,7);c.arc(110+i*120,70+(i%2)*40,40,0,7);c.fill()}wt.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(3.0,1.8),new THREE.MeshBasicMaterial({map:wt.tx}),[-1.6,3.0,-3.16],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(3.2,0.14,0.16),toon(0xF4EBD9),[-1.6,2.05,-3.1],[1,1,1],[0,0,0],0.01);
  // neon sign (original)
  const nt=canvasTex(512,160);{const c=nt.ctx;c.fillStyle='rgba(0,0,0,0)';c.clearRect(0,0,512,160);c.font='900 96px Inter';c.textAlign='center';c.textBaseline='middle';c.shadowColor='#FF3DA6';c.shadowBlur=24;c.fillStyle='#FFB3DA';c.fillText('EAT!',256,84);nt.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(2.2,0.7),new THREE.MeshBasicMaterial({map:nt.tx,transparent:true}),[2.0,3.5,-3.15],[1,1,1],[0,0,0],0);
  // dining table + food (right side, behind)
  const tb=new THREE.Group();tb.position.set(2.3,0,-1.7);S.add(tb);part(tb,new THREE.CylinderGeometry(0.75,0.75,0.08,32),toon(0xF4F4F4),[0,1.0,0],[1,1,1],[0,0,0],0.012);part(tb,cap(0.06,0.9),toon(0x9AA0AA),[0,0.5,0]);part(tb,new THREE.CylinderGeometry(0.4,0.4,0.04,24),toon(0x9AA0AA),[0,0.02,0]);
  part(tb,new THREE.CylinderGeometry(0.26,0.22,0.04,24),toon(0xffffff),[-0.2,1.06,0.1],[1,1,1],[0,0,0],0.006);
  const bg=new THREE.Group();bg.position.set(-0.2,1.08,0.1);tb.add(bg);part(bg,SPH,toon(0xE8A33D),[0,0.13,0],[0.16,0.08,0.16],[0,0,0],0.008);part(bg,new THREE.CylinderGeometry(0.16,0.16,0.05,20),toon(0x6B3A22),[0,0.06,0],[1,1,1],[0,0,0],0.006);part(bg,new THREE.CylinderGeometry(0.17,0.17,0.015,20),toon(0x5BC26A),[0,0.095,0],[1,1,1],[0,0,0],0);part(bg,new THREE.CylinderGeometry(0.15,0.15,0.04,20),toon(0xE8A33D),[0,0.02,0],[1,1,1],[0,0,0],0.006);
  part(tb,new THREE.CylinderGeometry(0.07,0.06,0.24,16),toon(0xFF8FB1),[0.3,1.16,-0.1],[1,1,1],[0,0,0],0.006);
  for(const a of [0.6,2.4]){const ch=new THREE.Group();ch.position.set(Math.cos(a)*1.0,0,Math.sin(a)*1.0);tb.add(ch);part(ch,new THREE.CylinderGeometry(0.28,0.28,0.1,20),toon(0xE05A5A),[0,0.72,0],[1,1,1],[0,0,0],0.01);part(ch,cap(0.04,0.6),toon(0x9AA0AA),[0,0.36,0])}
  // pendant lamps
  for(const x of [-1.0,2.3]){part(S,cap(0.015,1.6),toon(0x222230),[x,4.6,-1.4]);part(S,new THREE.ConeGeometry(0.3,0.3,20,1,true),toon(0xFFB000),[x,3.7,-1.4],[1,1,1],[0,0,0],0.006);part(S,SPH,basic(0xFFF2B0),[x,3.58,-1.4],[0.1,0.1,0.1],[0,0,0],0)}
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,100);o.shot=(p,l,fov=32)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
// ---------- the friend (original simple character) ----------
const PAL=(()=>{const R=new THREE.Group();const o={R};const HD=toon(0x7C4DFF),HD2=toon(0x6A3BE8),JN=toon(0x2B3A67),SK=toon(0xB97A4E),HR=toon(0x241712),SH=toon(0xffffff),SO=toon(0xFF4A6A);
  for(const s of [-1,1]){part(R,cap(0.11,0.5),JN,[s*0.13,0.43,0]);part(R,SPH,SH,[s*0.13,0.07,0.06],[0.12,0.07,0.18],[0,0,0],0.008);part(R,SPH,SO,[s*0.13,0.11,0.05],[0.11,0.05,0.16],[0,0,0],0.006)}
  const T=new THREE.Group();T.position.y=0.8;R.add(T);o.T=T;o.skin=SK;
  part(T,cap(0.25,0.42),HD,[0,0.36,0],[1,1,0.9],[0,0,0],0.012);part(T,new THREE.TorusGeometry(0.17,0.05,10,24),HD2,[0,0.78,0],[1,1,1],[PI/2,0,0],0.008);part(T,new THREE.BoxGeometry(0.3,0.12,0.04),HD2,[0,0.3,0.23],[1,1,1],[0,0,0],0.006);
  const H=new THREE.Group();H.position.y=0.86;T.add(H);o.H=H;part(H,SPH,SK,[0,0.17,0],[0.22,0.24,0.22],[0,0,0],0.01);
  part(H,new THREE.SphereGeometry(1,24,12,0,PI*2,0,PI/2),HR,[0,0.22,-0.02],[0.235,0.2,0.235],[-0.25,0,0],0.008);
  o.eyes=[];for(const s of [-1,1]){const e=new THREE.Group();e.position.set(s*0.08,0.2,0.19);H.add(e);part(e,SPH,basic(0xffffff),[0,0,0],[0.045,0.05,0.02],[0,0,0],0);const pu=part(e,SPH,basic(0x111111),[0,0,0.014],[0.022,0.022,0.008],[0,0,0],0);o.eyes.push({e,pu})}
  o.brows=[-1,1].map(s=>part(H,cap(0.015,0.06),basic(0x241712),[s*0.08,0.29,0.2],[1,1,1],[0,0,PI/2],0));
  o.mO=part(H,SPH,basic(0x6A1E1E),[0,0.06,0.205],[0.05,0.06,0.02],[0,0,0],0);o.mS=part(H,new THREE.TorusGeometry(0.05,0.012,8,20,PI),basic(0x241712),[0,0.09,0.205],[1,0.6,1],[0,0,PI],0);
  o.arms=[];for(const s of [-1,1]){const sh=new THREE.Group();sh.position.set(s*0.3,0.68,0);T.add(sh);part(sh,cap(0.08,0.2),HD,[0,-0.17,0]);const el=new THREE.Group();el.position.y=-0.34;sh.add(el);part(el,cap(0.075,0.18),HD,[0,-0.14,0]);part(el,SPH,SK,[0,-0.33,0],[0.075,0.08,0.07],[0,0,0],0.006);o.arms.push({sh,el,s})}
  o.ik=(a,T3,pole)=>{const S=a.sh.position.clone(),L1=0.34,L2=0.33;const d=T3.clone().sub(S);const D=Math.min(d.length(),L1+L2-0.002);const dir=d.clone().normalize();const x=(L1*L1+D*D-L2*L2)/(2*D),h=Math.sqrt(Math.max(0,L1*L1-x*x));
    const p=pole.clone();p.sub(dir.clone().multiplyScalar(p.dot(dir))).normalize();const E=S.clone().add(dir.clone().multiplyScalar(x)).add(p.multiplyScalar(h));
    a.sh.quaternion.setFromUnitVectors(DOWNV,E.clone().sub(S).normalize());const fd=S.clone().add(dir.multiplyScalar(D)).sub(E).normalize().applyQuaternion(a.sh.quaternion.clone().invert());a.el.quaternion.setFromUnitVectors(DOWNV,fd)};
  // pose: mode 'choke' | 'relax' | 'cough' | 'wave'
  o.pose=(q={})=>{T.rotation.set(q.lean||0,0,q.tilt||0);H.rotation.set(q.hp||0,q.hy||0,q.hr||0);
    const wide=q.wide;for(const {e,pu} of o.eyes){e.scale.setScalar(wide?1.25:1);const f=wide?0.75:1;pu.scale.set(0.022*f,0.022*f,0.008);pu.position.y=(q.lookY||0)*0.012}
    o.brows.forEach((b,i)=>{b.position.y=0.29+(wide?0.03:0);b.rotation.z=PI/2+(i?-1:1)*(q.worry?0.35:0)});
    o.mO.visible=q.mouth==='o';o.mS.visible=q.mouth!=='o';o.mO.scale.set(0.05,0.06*(q.ms||1),0.02);
    SK.color.set(q.blue?new THREE.Color(0xB97A4E).lerp(new THREE.Color(0x7E86B8),q.blue):0xB97A4E);
    const m=q.arms||'relax';for(const a of o.arms){const s=a.s;
      if(m==='choke')o.ik(a,V(s*0.07,0.82,0.2),V(s,-0.2,0.3));
      else if(m==='cough')o.ik(a,s<0?V(-0.05,0.95,0.26):V(0.32,0.2,0.12),s<0?V(-1,-0.4,0.2):V(1,0,-0.3));
      else if(m==='happy')o.ik(a,V(s*0.55,1.25,0.1),V(s,-0.3,-0.2));
      else o.ik(a,V(s*0.36,0.12,0.06),V(s,0,-0.4))}};
  o.put=(sc,x,z,ry)=>{sc.add(R);R.position.set(x,0,z);R.rotation.set(0,ry,0)};return o})();
// glass of water on YRG's right hand
const GLS=new THREE.Group();guy.arms.R.userData.hd.add(GLS);GLS.position.set(0,-0.2,0.07);
part(GLS,new THREE.CylinderGeometry(0.075,0.06,0.22,18),new THREE.MeshToonMaterial({color:0xBFEFFF,transparent:true,opacity:0.6,gradientMap:GM}),[0,0,0],[1,1,1],[0,0,0],0.006);part(GLS,new THREE.CylinderGeometry(0.068,0.058,0.15,18),basic(0x3FA8FF),[0,-0.03,0],[1,1,1],[0,0,0],0);GLS.rotation.x=-PI/2;
// candy that pops out
const CANDY=part(KS.S,SPH,toon(0xFF3D5A),[0,0,0],[0.07,0.07,0.07],[0,0,0],0.006);
// ---------- 2D ----------
function step(n,a,b,t,t0,t1,col){if(t<t0||t>t1)return;const k=easeOut(seg(t,t0,t0+0.25))*(1-seg(t,t1-0.15,t1)),s=0.85+0.15*backOut(seg(t,t0,t0+0.3));g.save();g.globalAlpha=k;g.translate(W/2,330);g.scale(s,s);
  panel(0,0,960,230,'rgba(10,12,25,0.92)',col,40);g.fillStyle=col;g.beginPath();g.arc(-380,0,72,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.stroke();txt(String(n),-380,4,96,{fill:'#111',stroke:0});
  txt(a,90,-48,52,{fill:'#fff',sw:0,stroke:0});txt(b,90,38,Math.min(74,1150/b.length),{fill:col,sw:0,stroke:0});g.restore()}
function bigX(x,y,s,lab,t,t0){if(t<t0)return;const k=pop(t,t0,0.25);g.save();g.translate(x,y);g.scale(k*s,k*s);g.rotate(-0.08);cross(0,0,4.2);g.restore();txtA(lab,x,y+230,70,seg(t,t0+0.1,t0+0.3),{fill:RED,sw:15})}
function phone911(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.rotate(0.08*Math.sin(t*18));g.fillStyle='#22222C';g.strokeStyle='#111';g.lineWidth=10;rr(-120,-210,240,420,36);g.fill();g.stroke();g.fillStyle=(t*3%1)<0.5?'#FF3D3D':'#B81F1F';rr(-100,-180,200,330,18);g.fill();
  txt('911',0,-40,96,{fill:'#fff',sw:14});txt('CALLING',0,50,36,{fill:'#fff',stroke:0});g.fillStyle='#5BE37A';g.beginPath();g.arc(0,175,24,0,7);g.fill();g.restore();
  g.save();g.strokeStyle='#FFD23F';g.lineWidth=10;g.lineCap='round';for(let k=1;k<=3;k++){const a=(t*2+k*0.3)%1;g.globalAlpha=1-a;g.beginPath();g.arc(x+150*s,y-150*s,(30+k*28)*s,-0.9,0.4);g.stroke()}g.restore()}
function thrustDiagram(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,520,520,'rgba(255,248,232,0.96)','#111',40);
  // side-view simple figure
  g.fillStyle='#7C4DFF';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.ellipse(0,40,95,150,0,0,7);g.fill();g.stroke();g.fillStyle='#B97A4E';g.beginPath();g.arc(10,-160,62,0,7);g.fill();g.stroke();
  g.fillStyle='#111';g.beginPath();g.arc(30,90,7,0,7);g.fill();txt('BELLY BUTTON',150,175,26,{fill:'#111',stroke:0});
  const ph=(t*1.6)%1,d=ph<0.3?Math.sin(ph/0.3*PI)*28:0;g.fillStyle='#FFCC2E';g.beginPath();g.arc(118-d,40-d*0.6,40,0,7);g.fill();g.stroke();txt('FIST',200,40,32,{fill:'#111',stroke:0});
  g.strokeStyle='#E8323C';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(190,110);g.quadraticCurveTo(110,100,80,-40);g.stroke();g.fillStyle='#E8323C';g.beginPath();g.moveTo(60,-80);g.lineTo(52,-22);g.lineTo(104,-40);g.closePath();g.fill();
  txt('IN & UP',-120,-210,46,{fill:'#E8323C',stroke:0});txt('ABOVE THE NAVEL',0,225,34,{fill:'#111',stroke:0});g.restore()}
// ---------- staging ----------
const PX=-0.55,PZ=0,GX=0.8,GZ=0.25;
function stand2(t,tt){PAL.put(KS.S,PX,PZ,0.45);putGuy(KS.S,GX,0,GZ,-0.55);GLS.visible=false;CANDY.visible=false}
const O0=[0.9,1.9,6.8],OL=[0.1,1.35,0];
function openShot(tt){stand2();const sh=0.04*Math.sin(tt*22);PAL.pose({arms:'choke',wide:true,mouth:'o',ms:1.2,worry:1,hp:-0.12+sh,hr:sh,lean:0.08});
  P(tt,{expr:tt<1.6?'shocked':'scared',armL:[0.7,0.6],armR:[0.7,-0.2],bendL:1.4,bendR:1.4,curlL:0.1,curlR:0.1,headYaw:-0.25,jump:0.015*Math.sin(tt*9)});
  KS.shot(mix(O0,[0.7,1.85,6.1],ease(seg(tt,0,CU.c1))),OL)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);setBG('#2F978E');
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT SHOULD YOU DO IF',W/2,190,68,{sw:14});txt('YOUR FRIEND IS',W/2,295,100,{fill:YEL,sw:20});txt('CHOKING?',W/2,420,140,{fill:RED,sw:28});g.restore();
    comic('!!',W*0.22,700,120,t,0.6,{life:1.2,rot:-0.1,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;stand2();GLS.visible=true;const sh=0.04*Math.sin(t*22);PAL.pose({arms:'choke',wide:true,mouth:'o',ms:1.2,worry:1,hp:-0.12+sh,lean:0.08});
    P(t,{expr:'happy',reachR:[-0.15,1.35,0.62],poleR:[-1,-0.4,0],curlR:0.8,armL:[0.3,0.1],bendL:0.6,headYaw:-0.3});
    KS.shot(mix([2.2,1.8,3.9],[2.0,1.75,3.4],ease(seg(u,0,1.2))),[-0.25,1.4,0]);flash(t,CU.c1,0.15);
    pill('GLASS OF WATER?',W/2,330,64,'#3FA8FF','#fff',t,CU.c1,CU.c2);bigX(W*0.55,980,1,'NO WATER!',t,CU.c1+0.55)}
  else if(t<CU.c3){const u=t-CU.c2;stand2();const sh=0.04*Math.sin(t*22);PAL.pose({arms:'choke',wide:true,mouth:'o',ms:1.2,worry:1,hp:-0.1+sh,lean:0.08,hy:0.15});
    const k=ease(seg(u,0.2,1.2));P(t,{expr:u<1.7?'determined':'shocked',reachL:[lerp(0.3,0.08,k),lerp(1.1,1.95,k),lerp(0.3,0.7,k)],poleL:[1,-0.3,-0.2],curlL:0.75,armR:[0.3,0],bendR:0.8,headYaw:-0.35,headPitch:0.05});
    KS.shot(mix([-1.6,1.9,3.4],[-1.3,1.95,2.9],ease(seg(u,0,2.9))),[0.15,1.6,0]);flash(t,CU.c2,0.15);
    pill('FINGER SWEEP?',W/2,330,64,ORG,'#111',t,CU.c2,CU.c2+1.9);bigX(W/2,880,1,'NEVER BLINDLY!',t,CU.c2+1.75);comic('NOPE',W*0.78,1180,90,t,CU.c2+2.2,{life:0.7,rot:0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;stand2();const cg=Math.max(0,Math.sin(t*7));PAL.pose({arms:'cough',mouth:'o',ms:0.8+cg*0.6,worry:1,hp:0.15*cg,lean:0.12+0.22*cg,hy:0.2});
    P(t,{expr:'happy',armL:[0.4,0.3],bendL:1.2,reachR:[-0.35,1.55,0.45],poleR:[-1,-0.5,0],curlR:1,twistR:2.2,headYaw:-0.3,headRoll:0.1*Math.sin(t*2)});
    KS.shot(mix([3.0,2.2,4.2],[2.6,2.0,3.6],ease(seg(u,0,2.3))),[-0.1,1.3,0]);flash(t,CU.c3,0.15);
    step(1,'CAN THEY COUGH?','LET THEM COUGH',t,CU.c3,CU.c4,GRN);
    for(const k of [0.1,0.95,1.8])comic('COUGH!',W*(0.22+0.1*Math.sin(k*5)),760+k*120,84,t,CU.c3+k,{life:0.6,rot:-0.12,fill:'#fff'})}
  else if(t<CU.c5){const u=t-CU.c4;stand2();const sh=0.05*Math.sin(t*24);PAL.pose({arms:'choke',wide:true,mouth:'o',ms:1.3,worry:1,hp:-0.15+sh,hr:sh,lean:0.05,blue:0.55*seg(u,0,1.2)});
    const call=u>1.55;P(t,{expr:call?'determined':'panic',mouth:'o',mouthSize:call?1.0:1.3,reachR:call?[-0.75,1.95,0.35]:[-0.45,1.5,0.4],poleR:[-1,-0.6,0],curlR:call?0.3:0.6,armL:[0.6,0.2],bendL:1.2,headYaw:call?0.55:-0.3,jump:call?0:0.02*Math.sin(t*20)});
    KS.shot(mix([1.8,2.4,5.6],[1.5,2.2,4.8],ease(seg(u,0,3.4))),[0.2,1.4,0]);flash(t,CU.c4,0.15);
    step(2,"CAN'T BREATHE OR TALK?",'GET SOMEONE TO CALL 911',t,CU.c4,CU.c5,RED);
    if(call)phone911(W*0.8,1030,0.85*pop(t,CU.c4+1.55),t);comic('CALL 911!',W*0.3,1130,90,t,CU.c4+1.7,{life:1.0,rot:-0.1,fill:YEL})}
  else if(t<CU.c6){const u=t-CU.c5;PAL.put(KS.S,0,0,0);putGuy(KS.S,-0.88,0,0.1,0);GLS.visible=false;CANDY.visible=false;
    const n=Math.min(5,Math.floor(u/0.29)+1),ph=(u%0.29)/0.29,hit=ph<0.35?1-ph/0.35:0;
    PAL.pose({arms:'relax',lean:1.15+0.05*hit,mouth:'o',ms:1.1,worry:1,wide:true,hp:-0.9,blue:0.55});
    P(t,{expr:'determined',reachL:[0.86,lerp(1.42,1.33,hit),lerp(0.14,0.12,hit)],poleL:[0.3,0.2,-1],curlL:0.15,armR:[0.5,0.3],bendR:1.2,curlR:0.5,headPitch:0.3,headYaw:0.6});
    KS.shot(mix([3.0,2.2,4.6],[2.7,2.1,4.2],ease(seg(u,0,1.5))),[-0.45,1.45,0]);flash(t,CU.c5,0.15);
    step(3,'GIVE',n+' BACK BLOWS',t,CU.c5,CU.c6,YEL);comic('WHAP!',W*0.72,900,90,t,CU.c5+0.29*(n-1),{life:0.25,rot:0.12,fill:'#fff'})}
  else if(t<CU.c7){const u=t-CU.c6;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#2C5FB8,#0B1A3D 80%)');putGuy(S.S,0,0,0,0.25);
    const ph=(u*1.6)%1,d=ph<0.3?Math.sin(ph/0.3*PI):0;const bp=guy.bellyPoint(0,0.12,1,0,0.09);
    P(t,{expr:'determined',reachR:[bp[0]-0.02,bp[1]+0.05*d,bp[2]+0.04-0.05*d],poleR:[-1,-0.4,-0.2],curlR:1,reachL:[bp[0]+0.06,bp[1]+0.08+0.05*d,bp[2]+0.1-0.05*d],poleL:[1,-0.4,-0.2],curlL:0.6,headPitch:0.25});
    S.shot([0.4,1.9,4.6],[0,1.9,0]);flash(t,CU.c6,0.15);
    step(4,'THEN',Math.min(5,Math.floor(u/0.62)+1)+' BELLY THRUSTS',t,CU.c6,CU.c7,ORG);thrustDiagram(W*0.75,700,0.64*pop(t,CU.c6+0.2),t)}
  else if(t<CU.c8){const u=t-CU.c7;stand2();const out=u>0.35;const k=seg(u,0.35,0.95);
    PAL.pose(out?{arms:'happy',mouth:'s',hp:0.1,blue:0.55*(1-k)}:{arms:'choke',wide:true,mouth:'o',ms:1.4,worry:1,lean:0.2,blue:0.55});
    if(out){CANDY.visible=true;CANDY.position.set(PX+0.5*k,2.05+1.2*k-1.8*k*k,PZ+0.6*k);}
    P(t,{expr:out?'relieved':'determined',armL:out?[2.5,0.4]:[0.5,0.2],armR:out?[2.5,-0.4]:[0.5,-0.2],bendL:out?0.4:1.2,bendR:out?0.4:1.2,curlL:0,curlR:0,jump:out?0.2*Math.abs(Math.sin((u-0.35)*7)):0,headYaw:-0.4});
    KS.shot([1.0,2.0,5.4],[0,1.5,0]);flash(t,CU.c7,0.15);
    pill('REPEAT UNTIL IT COMES OUT',W/2,330,56,GRN,'#111',t,CU.c7,CU.c8);comic('POP!',W*0.3,780,120,t,CU.c7+0.4,{life:0.7,rot:-0.1,fill:YEL})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c8,0.15)}
  vignette();captions(t)};
