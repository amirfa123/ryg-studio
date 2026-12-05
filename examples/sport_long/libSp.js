// ===== Sports long-form library (16:9): "Could a normal person survive one play in every pro sport?" =====
const SPSTARTS=[0.0,24.315,55.897,87.018,115.482,149.642,177.168,203.817],SPEND=239.421;
const GRASS='linear-gradient(#3C8BE8 0%,#8FD0FF 46%,#DFF4FF 60%)';
const NIGHTSKY='linear-gradient(#0A0F2E 0%,#1F2A6E 45%,#4A5BA8 62%)';
const SUNSETSKY='linear-gradient(#3A1A6E 0%,#B23D8E 38%,#FF8A5E 58%,#FFD58A 66%)';
// ---------- original "pro" athlete (faceless, generic jersey, no logos) ----------
function makePro(col=0xE23B3B,num='',o={}){const R=new THREE.Group();const M=toon(col),SK=toon(o.skin??0x8A5A3A),K=toon(o.pants??0xF2F2F2),SH=toon(0x22222C);
  const hip=new THREE.Group();hip.position.y=0.95;R.add(hip);
  const torso=new THREE.Group();hip.add(torso);part(torso,cap(0.27,0.55),M,[0,0.45,0],[1,1,0.85]);part(torso,SPH,SK,[0,1.12,0],[0.2,0.23,0.21],[0,0,0],0.008);
  if(o.helmet){part(torso,SPH,toon(o.helmet),[0,1.15,0],[0.25,0.26,0.27],[0,0,0],0.01);part(torso,new THREE.BoxGeometry(0.34,0.05,0.05),toon(0xDDDDDD),[0,1.06,0.25],[1,1,1],[0,0,0],0.004)}
  else if(o.cap){part(torso,new THREE.SphereGeometry(1,16,8,0,PI*2,0,PI/2),toon(o.cap),[0,1.2,0],[0.215,0.17,0.225],[0,0,0],0.006);part(torso,new THREE.BoxGeometry(0.24,0.03,0.18),toon(o.cap),[0,1.2,0.22],[1,1,1],[0,0,0],0.004)}
  else part(torso,new THREE.SphereGeometry(1,16,8,0,PI*2,0,PI/2.4),toon(0x1A1210),[0,1.17,0],[0.21,0.15,0.22],[0,0,0],0);
  if(o.pads)for(const s of [-1,1])part(torso,SPH,M,[s*0.3,0.78,0],[0.24,0.12,0.24],[0,0,s*0.3],0.008);
  const mkArm=(s)=>{const a=new THREE.Group();a.position.set(s*0.34,0.78,0);torso.add(a);part(a,cap(0.085,0.32),M,[0,-0.2,0]);const fo=new THREE.Group();fo.position.y=-0.42;a.add(fo);part(fo,cap(0.075,0.3),SK,[0,-0.18,0]);part(fo,SPH,SK,[0,-0.4,0],[0.09,0.09,0.09],[0,0,0],0.004);a.userData.fo=fo;return a};
  const mkLeg=(s)=>{const l=new THREE.Group();l.position.set(s*0.14,0,0);hip.add(l);part(l,cap(0.11,0.36),K,[0,-0.24,0]);const sh=new THREE.Group();sh.position.y=-0.48;l.add(sh);part(sh,cap(0.09,0.32),SK,[0,-0.2,0]);part(sh,new THREE.BoxGeometry(0.18,0.1,0.32),SH,[0,-0.43,0.06],[1,1,1],[0,0,0],0.006);l.userData.sh=sh;return l};
  const p={root:R,hip,torso,aL:mkArm(1),aR:mkArm(-1),lL:mkLeg(1),lR:mkLeg(-1)};
  if(o.racket){const rk=new THREE.Group();p.aR.userData.fo.add(rk);rk.position.y=-0.45;part(rk,cap(0.02,0.25),toon(0x22222C),[0,-0.12,0]);part(rk,new THREE.TorusGeometry(0.14,0.018,8,24),toon(0x3FF0FF),[0,-0.42,0],[0.8,1.1,1],[0,PI/2,0],0.004)}
  if(o.glove){part(p.aL.userData.fo,SPH,toon(0x8A4A22),[0,-0.42,0.02],[0.15,0.17,0.08],[0,0,0],0.008)}
  p.pose=(q={})=>{const z=(v,d=0)=>v??d;p.aL.rotation.set(z(q.aLx,0.1),0,z(q.aLz,0.15));p.aR.rotation.set(z(q.aRx,0.1),0,z(q.aRz,-0.15));p.aL.userData.fo.rotation.x=z(q.eL,-0.4);p.aR.userData.fo.rotation.x=z(q.eR,-0.4);
    p.lL.rotation.x=z(q.lL,0);p.lR.rotation.x=z(q.lR,0);p.lL.userData.sh.rotation.x=z(q.kL,0);p.lR.userData.sh.rotation.x=z(q.kR,0);torso.rotation.set(z(q.lean,0),z(q.twist,0),0);hip.position.y=0.95+z(q.dy,0)};
  p.run=(t,sp=13,o2={})=>{const s=Math.sin(t*sp);p.pose({aLx:-0.9*s,aRx:0.9*s,eL:-1.3,eR:-1.3,lL:0.9*s,lR:-0.9*s,kL:0.9*Math.max(0,s)+0.2,kR:0.9*Math.max(0,-s)+0.2,lean:0.25,dy:0.06*Math.abs(Math.cos(t*sp)),...o2})};
  p.pose();return p}
// pro moves (k 0..1)
function proThrow(p,k){const a=clamp(k);const th=a<0.45?lerp(0.2,2.7,ease(a/0.45)):lerp(2.7,5.4,easeOut((a-0.45)/0.55));p.pose({aRx:th,eR:a<0.45?-1.6:-0.3,aLx:lerp(-1.4,0.6,a),eL:-1.2,lL:a<0.45?lerp(0,-1.3,ease(a/0.45)):lerp(-1.3,-0.4,a),kL:a<0.45?1.4:0.3,lR:lerp(0,0.5,a),lean:a<0.45?-0.15:lerp(-0.15,0.5,easeOut((a-0.45)/0.55)),twist:a<0.45?0.6*ease(a/0.45):lerp(0.6,-0.5,(a-0.45)/0.55)})}
function proServe(p,k){const a=clamp(k);const th=a<0.5?lerp(0.3,3.0,ease(a/0.5)):lerp(3.0,5.6,easeOut((a-0.5)/0.5));p.pose({aRx:th,eR:a<0.5?-1.8:-0.2,aLx:a<0.5?lerp(0,-3.0,ease(a/0.5)):lerp(-3.0,-0.4,(a-0.5)/0.5),eL:-0.1,lean:a<0.5?-0.25:lerp(-0.25,0.45,(a-0.5)/0.5),dy:a>0.45&&a<0.65?0.15:0,kL:0.3,kR:0.3})}
function proKick(p,k){const a=clamp(k);p.pose({lR:a<0.5?lerp(0,1.0,ease(a/0.5)):lerp(1.0,-1.5,easeOut((a-0.5)/0.5)),kR:a<0.5?1.4*ease(a/0.5):lerp(1.4,0.1,(a-0.5)/0.5),aLx:-0.6,aLz:1.0,aRx:0.6,aRz:-1.0,lean:a<0.5?0.1:-0.25})}
function proDunk(p,k){const a=clamp(k);p.pose({aRx:lerp(-1.5,-3.0,ease(a)),eR:-0.2,aLx:lerp(-1.0,-2.6,ease(a)),eL:-0.3,lL:-0.6*Math.sin(PI*a),kL:1.4*Math.sin(PI*a),lR:0.2,kR:0.6})}
// ---------- balls ----------
function makeBalls(S){const B={};const add=(k,build)=>{const gr=new THREE.Group();gr.visible=false;S.add(gr);build(gr);B[k]=gr};
  add('baseball',gr=>{part(gr,SPH,toon(0xF6F3EA),[0,0,0],[0.11,0.11,0.11],[0,0,0],0.006);part(gr,new THREE.TorusGeometry(0.105,0.008,6,24),toon(0xD0302A),[0,0,0],[1,1,1],[0.5,0,0],0)});
  add('tennis',gr=>{part(gr,SPH,toon(0xD8F23A),[0,0,0],[0.1,0.1,0.1],[0,0,0],0.006);part(gr,new THREE.TorusGeometry(0.098,0.007,6,24),toon(0xFFFFFF),[0,0,0],[1,1,1],[0.4,0.6,0],0)});
  add('soccer',gr=>{part(gr,SPH,toon(0xFFFFFF),[0,0,0],[0.2,0.2,0.2],[0,0,0],0.008);for(let i=0;i<7;i++){const a=i/7*PI*2,b=(i%2?0.5:-0.3);part(gr,SPH,toon(0x1A1A22),[0.19*Math.cos(a)*Math.cos(b),0.19*Math.sin(b),0.19*Math.sin(a)*Math.cos(b)],[0.06,0.06,0.06],[0,0,0],0)}});
  add('football',gr=>{part(gr,SPH,toon(0x8A4A22),[0,0,0],[0.26,0.15,0.15],[0,0,0],0.008);part(gr,new THREE.BoxGeometry(0.16,0.012,0.02),toon(0xFFFFFF),[0,0.15,0],[1,1,1],[0,0,0],0)});
  add('basket',gr=>{part(gr,SPH,toon(0xF08A2A),[0,0,0],[0.18,0.18,0.18],[0,0,0],0.008);part(gr,new THREE.TorusGeometry(0.178,0.007,6,28),toon(0x2A1408),[0,0,0],[1,1,1],[0,PI/2,0],0);part(gr,new THREE.TorusGeometry(0.178,0.007,6,28),toon(0x2A1408),[0,0,0],[1,1,1],[PI/2,0,0],0)});
  add('bowling',gr=>{part(gr,SPH,toon(0x3A2AB8),[0,0,0],[0.17,0.17,0.17],[0,0,0],0.008);for(const [x,y] of [[-0.04,0.1],[0.04,0.1],[0,0.03]])part(gr,SPH,toon(0x111111),[x,y,0.15],[0.025,0.025,0.025],[0,0,0],0)});
  return B}
// ---------- the stadium (one scene, switchable fields) ----------
BUILD.sport=()=>{const S=new THREE.Scene();{const h=new THREE.HemisphereLight(0xffffff,0x8899aa,1.5),d=new THREE.DirectionalLight(0xffffff,2.2);d.position.set(-3,6,5);S.add(h,d)}
  const o={S};part(S,new THREE.PlaneGeometry(400,400),toon(0x3E9A44),[0,-0.01,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=-10;i<10;i++)part(S,new THREE.PlaneGeometry(4,140),toon(i%2?0x4AAA50:0x3E9A44),[i*4+2,0,-20],[1,1,1],[-PI/2,0,0],0);
  // stands ring + crowd
  const st=new THREE.Group();S.add(st);const NT=48,RAD=48;for(let k=0;k<NT;k++){const a=k/NT*PI*2;for(let r=0;r<5;r++){const m=part(st,new THREE.BoxGeometry(6.6,1.1,1.6),toon(r%2?0x2A3A6E:0x34488A),[Math.cos(a)*(RAD+r*1.6),0.55+r*1.1,Math.sin(a)*(RAD+r*1.6)],[1,1+r*0.0,1],[0,-a+PI/2,0],0);m.scale.y=1+r*2;m.position.y=(1+r*2)*0.55}}
  part(st,new THREE.CylinderGeometry(RAD+9,RAD+9,0.8,48,1,true),toon(0xF2F2F6),[0,11,0],[1,1,1],[0,0,0],0);
  const NC=2400,cg=new THREE.SphereGeometry(0.32,6,4),cm=new THREE.MeshToonMaterial({gradientMap:GM});const crowd=new THREE.InstancedMesh(cg,cm,NC);S.add(crowd);const cs=[];const COL=[0xFF3D7F,0xFFD23F,0x3FF0FF,0xFFFFFF,0x5BE37A,0xFF8A3D,0xB07CFF,0xE23B3B];const mtx=new THREE.Matrix4(),cc=new THREE.Color();
  for(let i=0;i<NC;i++){const a=hash(i*1.7)*PI*2,r=Math.floor(hash(i*3.1)*5);cs.push([a,RAD+r*1.6+0.2,(1+r*2)*1.1+0.35,hash(i*7.3)*6]);cc.setHex(COL[i%COL.length]);crowd.setColorAt(i,cc)}
  o.crowd=(t,hype=0.3)=>{for(let i=0;i<NC;i++){const [a,r,y,ph]=cs[i];const j=Math.max(0,Math.sin(t*(6+hype*6)+ph))*hype*0.6;mtx.makeTranslation(Math.cos(a)*r,y+j,Math.sin(a)*r);crowd.setMatrixAt(i,mtx)}crowd.instanceMatrix.needsUpdate=true};o.crowd(0,0);
  // light towers
  for(let k=0;k<4;k++){const a=PI/4+k*PI/2;const x=Math.cos(a)*(RAD+10),z=Math.sin(a)*(RAD+10);part(S,cap(0.4,26),toon(0x9AA0AA),[x,13,z]);part(S,new THREE.BoxGeometry(5,3,0.6),basic(0xFFFBE0),[x,27,z],[1,1,1],[0,-a-PI/2,0],0.02)}
  // big screen behind (scoreboard frame)
  const scr=canvasTex(1024,512);o.scr=scr;part(S,new THREE.BoxGeometry(24,12.4,0.8),toon(0x22222C),[0,16,-RAD-6],[1,1,1],[0,0,0],0.02);const sm=new THREE.Mesh(new THREE.PlaneGeometry(23,11.5),new THREE.MeshBasicMaterial({map:scr.tx}));sm.position.set(0,16,-RAD-5.55);S.add(sm);
  o.screen=(fn)=>{const c=scr.ctx;c.fillStyle='#0A0F2E';c.fillRect(0,0,1024,512);fn(c);scr.tx.needsUpdate=true};o.screen(c=>{c.textAlign='center';c.font='900 120px Inter';c.fillStyle='#FFD23F';c.fillText('YOU vs',512,200);c.fillStyle='#FF4A4A';c.fillText('THE PROS',512,360);c.strokeStyle='#3FF0FF';c.lineWidth=14;c.strokeRect(20,20,984,472)});
  const W2=(w,d,x,z,ry=0,col=0xFFFFFF,gp)=>part(gp,new THREE.PlaneGeometry(w,d),basic(col),[x,0.012,z],[1,1,1],[-PI/2,0,ry],0);
  const F={};const grp=k=>{const gr=new THREE.Group();S.add(gr);F[k]=gr;return gr};
  // DIAMOND: home plate at origin, pitcher mound at z=-18.4
  {const gp=grp('diamond');part(gp,new THREE.CircleGeometry(4.5,40),toon(0xC48A55),[0,0.006,0],[1,1,1],[-PI/2,0,0],0);part(gp,new THREE.CylinderGeometry(2.7,2.9,0.25,32),toon(0xC48A55),[0,0.12,-18.4],[1,1,1],[0,0,0],0);
    part(gp,new THREE.BoxGeometry(0.6,0.05,0.15),toon(0xFFFFFF),[0,0.27,-18.4]);
    const hp=new THREE.Shape();hp.moveTo(-0.22,0);hp.lineTo(0.22,0);hp.lineTo(0.22,-0.22);hp.lineTo(0,-0.44);hp.lineTo(-0.22,-0.22);hp.closePath();part(gp,new THREE.ShapeGeometry(hp),basic(0xFFFFFF),[0,0.014,0.2],[1,1,1],[-PI/2,0,0],0);
    for(const s of [-1,1]){W2(0.1,40,s*14.1,-14.1,s*PI/4,0xFFFFFF,gp);W2(1.2,2,s*0.95,0,0,0xFFFFFF,gp);W2(1.1,1.9,s*0.95,0,0,0xC48A55,gp)}
    const cath=makePro(0x2E6FD0,'',{helmet:0x2E6FD0});cath.root.position.set(0,0,1.5);cath.root.rotation.y=PI;cath.pose({lL:-1.4,lR:-1.4,kL:2.2,kR:2.2,dy:-0.55,aLx:-1.2,aRx:-0.4,lean:0.3});gp.add(cath.root);o.catcher=cath;
    const glove=new THREE.Group();cath.aL.userData.fo.add(glove);part(glove,SPH,toon(0x8A4A22),[0,-0.42,0.02],[0.16,0.18,0.08],[0,0,0],0.008)}
  // TENNIS: court centred at z=-11.9 (you at baseline z=0)
  {const gp=grp('tennis');part(gp,new THREE.PlaneGeometry(18,36),toon(0x3E7FC8),[0,0.004,-11.9],[1,1,1],[-PI/2,0,0],0);part(gp,new THREE.PlaneGeometry(10.97,23.77),toon(0x2E5FAE),[0,0.007,-11.9],[1,1,1],[-PI/2,0,0],0);
    for(const x of [-5.485,-4.115,4.115,5.485])W2(0.06,23.77,x,-11.9,0,0xFFFFFF,gp);for(const z of [0,-23.77])W2(10.97,0.08,0,z,0,0xFFFFFF,gp);for(const z of [-5.5,-18.3])W2(8.23,0.06,0,z,0,0xFFFFFF,gp);W2(0.06,12.8,0,-11.9,0,0xFFFFFF,gp);
    const net=new THREE.Mesh(new THREE.PlaneGeometry(12.8,0.9,40,4),new THREE.MeshBasicMaterial({color:0x111111,wireframe:true}));net.position.set(0,0.47,-11.9);gp.add(net);part(gp,new THREE.BoxGeometry(12.8,0.06,0.04),basic(0xFFFFFF),[0,0.93,-11.9]);for(const s of [-1,1])part(gp,cap(0.05,1.0),toon(0x22222C),[s*6.4,0.5,-11.9])}
  // SOCCER: goal line at z=0, goal 7.32 x 2.44, keeper faces -z, penalty spot z=-11
  {const gp=grp('soccer');const WH=toon(0xFFFFFF);for(const s of [-1,1])part(gp,cap(0.06,2.44),WH,[s*3.66,1.22,0]);part(gp,cap(0.06,7.32),WH,[0,2.44,0],[1,1,1],[0,0,PI/2]);
    const netm=new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:0.6});const nb=new THREE.Mesh(new THREE.PlaneGeometry(7.32,2.44,30,10),netm);nb.position.set(0,1.22,1.6);gp.add(nb);o.goalNet=nb;
    const nt=new THREE.Mesh(new THREE.PlaneGeometry(7.32,1.6,30,6),netm);nt.rotation.x=PI/2;nt.position.set(0,2.44,0.8);gp.add(nt);for(const s of [-1,1]){const ns=new THREE.Mesh(new THREE.PlaneGeometry(1.6,2.44,6,10),netm);ns.rotation.y=PI/2;ns.position.set(s*3.66,1.22,0.8);gp.add(ns)}
    W2(40,0.12,0,0,0,0xFFFFFF,gp);W2(16.5,0.12,0,-5.5,0,0xFFFFFF,gp);W2(40.3,0.12,0,-16.5,0,0xFFFFFF,gp);for(const s of [-1,1]){W2(0.12,5.5,s*9.16,-2.75,0,0xFFFFFF,gp);W2(0.12,16.5,s*20.15,-8.25,0,0xFFFFFF,gp)}
    part(gp,new THREE.CircleGeometry(0.15,16),basic(0xFFFFFF),[0,0.015,-11],[1,1,1],[-PI/2,0,0],0)}
  // GRIDIRON: yard lines across x, you at z=0 facing -z
  {const gp=grp('gridiron');for(let i=-8;i<=8;i++)W2(48,i%2?0.08:0.16,0,i*4.57-10,0,0xFFFFFF,gp);for(let i=-8;i<=8;i++)for(const s of [-1,1])W2(0.08,0.6,s*6,i*4.57-10+2.28,0,0xFFFFFF,gp);
    const ez=part(gp,new THREE.PlaneGeometry(48,9),toon(0xC2233A),[0,0.005,-51],[1,1,1],[-PI/2,0,0],0)}
  // COURT: hardwood, hoop rim at (0,3.05,0); you stand at z~1.2 facing -z
  {const gp=grp('court');const wood=canvasTex(512,512);{const c=wood.ctx;for(let i=0;i<32;i++){c.fillStyle=i%2?'#D9A15A':'#CF9650';c.fillRect(i*16,0,16,512)}}wood.tx.wrapS=wood.tx.wrapT=THREE.RepeatWrapping;wood.tx.repeat.set(4,4);
    part(gp,new THREE.PlaneGeometry(30,40),new THREE.MeshToonMaterial({map:wood.tx,gradientMap:GM}),[0,0.006,4],[1,1,1],[-PI/2,0,0],0);part(gp,new THREE.PlaneGeometry(4.9,5.8),toon(0xC2233A),[0,0.009,2.5],[1,1,1],[-PI/2,0,0],0);
    const ft=new THREE.Mesh(new THREE.RingGeometry(1.7,1.8,40,1,0,PI),basic(0xFFFFFF));ft.rotation.x=-PI/2;ft.position.set(0,0.011,5.4);gp.add(ft);
    const arc=new THREE.Mesh(new THREE.RingGeometry(6.7,6.8,60,1,0,PI),basic(0xFFFFFF));arc.rotation.x=-PI/2;arc.position.set(0,0.011,0);gp.add(arc);
    part(gp,new THREE.BoxGeometry(1.83,1.07,0.06),new THREE.MeshToonMaterial({color:0xFFFFFF,transparent:true,opacity:0.85,gradientMap:GM}),[0,3.35,-0.38],[1,1,1],[0,0,0],0.01);part(gp,new THREE.BoxGeometry(0.59,0.45,0.07),basic(0xE23B3B),[0,3.25,-0.37]);part(gp,new THREE.BoxGeometry(0.5,0.36,0.08),basic(0xFFFFFF),[0,3.25,-0.36]);
    part(gp,new THREE.TorusGeometry(0.23,0.02,8,32),toon(0xFF5A1F),[0,3.05,-0.12],[1,1,1],[PI/2,0,0],0);o.rim=new THREE.Vector3(0,3.05,-0.12);
    const netc=new THREE.Mesh(new THREE.CylinderGeometry(0.23,0.15,0.45,16,3,true),new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true}));netc.position.set(0,2.8,-0.12);gp.add(netc);o.hoopNet=netc;
    part(gp,new THREE.BoxGeometry(0.2,3.4,0.2),toon(0x22222C),[0,1.7,-1.4]);part(gp,new THREE.BoxGeometry(0.15,0.15,1.0),toon(0x22222C),[0,3.3,-0.9]);
    const lad=new THREE.Group();lad.visible=false;gp.add(lad);o.ladder=lad;for(const s of [-1,1])part(lad,new THREE.BoxGeometry(0.08,2.6,0.08),toon(0xC9CDD6),[s*0.28,1.3,0],[1,1,1],[0,0,0],0.006);for(let k=0;k<6;k++)part(lad,new THREE.BoxGeometry(0.56,0.05,0.07),toon(0xC9CDD6),[0,0.3+k*0.42,0],[1,1,1],[0,0,0],0.004)}
  // TRACK: 8 red lanes along -z, start at z=0, finish at z=-100
  {const gp=grp('track');part(gp,new THREE.PlaneGeometry(10.5,140),toon(0xC2452E),[0,0.006,-50],[1,1,1],[-PI/2,0,0],0);for(let k=0;k<=8;k++)W2(0.05,140,-4.88+k*1.22,-50,0,0xFFFFFF,gp);W2(9.76,0.1,0,0,0,0xFFFFFF,gp);W2(9.76,0.4,0,-100,0,0xFFFFFF,gp);
    for(let k=0;k<10;k++)W2(9.76,0.05,0,-k*10-10,0,0xF2D0C0,gp);
    const fin=new THREE.Group();gp.add(fin);for(const s of [-1,1])part(fin,cap(0.08,3),toon(0xFFFFFF),[s*5.2,1.5,-100]);const ban=canvasTex(512,64);{const c=ban.ctx;for(let i=0;i<32;i++){c.fillStyle=i%2?'#111':'#fff';c.fillRect(i*16,0,16,32);c.fillStyle=i%2?'#fff':'#111';c.fillRect(i*16,32,16,32)}}part(fin,new THREE.PlaneGeometry(10.4,0.6),new THREE.MeshBasicMaterial({map:ban.tx,side:THREE.DoubleSide}),[0,3,-100],[1,1,1],[0,0,0],0)}
  o.F=F;o.mode=(m)=>{for(const k in F)F[k].visible=(k===m)};o.mode('diamond');
  o.B=makeBalls(S);o.ball=(k,p,s=1,rot=0)=>{for(const n in o.B)o.B[n].visible=false;if(!k)return;const b=o.B[k];b.visible=true;b.position.set(...p);b.scale.setScalar(s);b.rotation.set(rot,rot*0.7,0)};
  o.pros=[];o.pro=(i,col,opt)=>{if(!o.pros[i]){const p=makePro(col,'',opt);S.add(p.root);o.pros[i]=p}const p=o.pros[i];p.root.visible=true;p.root.scale.setScalar(1.45);return p};o.hidePros=()=>o.pros.forEach(p=>p&&(p.root.visible=false));
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,500);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);r.setClearColor(0,0);r.render(o.S,o.cam)};return o};
// set up the stadium for a shot: mode, sky, crowd, hide balls/pros
function G(s,x,z,ry,pose,y=0){holder.visible=true;putGuy(s.S,x,y,z,ry);guy.pose(pose)}
function SP(mode,sky,t,hype=0.3){const s=scene('sport');holder.visible=false;s.mode(mode);s.ball(null);s.hidePros();if(s.catcher)s.catcher.root.visible=mode==='diamond';s.F.court&&(s.ladder.visible=false);s.crowd(t,hype);setBG(sky||GRASS);return s}
// ---------- held props (guy.up local) ----------
mkProp('bat',p=>{const gr=new THREE.Group();p.add(gr);part(gr,new THREE.CylinderGeometry(0.035,0.018,0.85,14),toon(0xD9A15A),[0,0.42,0],[1,1,1],[0,0,0],0.006);part(gr,SPH,toon(0xD9A15A),[0,0.85,0],[0.036,0.03,0.036],[0,0,0],0);part(gr,new THREE.CylinderGeometry(0.03,0.03,0.03,12),toon(0x2A2A35),[0,0,0],[1,1,1],[0,0,0],0);p.userData.gr=gr});
mkProp('racket',p=>{const gr=new THREE.Group();p.add(gr);part(gr,cap(0.02,0.28),toon(0x22222C),[0,0.14,0]);part(gr,new THREE.TorusGeometry(0.15,0.018,8,28),toon(0xFF3D7F),[0,0.48,0],[0.8,1.1,1],[0,0,0],0.004);
  const st=new THREE.Mesh(new THREE.CircleGeometry(0.15,20),new THREE.MeshBasicMaterial({color:0xFFFFFF,wireframe:true,side:THREE.DoubleSide}));st.scale.set(0.8,1.1,1);st.position.y=0.48;gr.add(st);p.userData.gr=gr});
mkProp('gloves',p=>{for(const s of [-1,1]){const gl=new THREE.Group();p.add(gl);gl.userData.s=s;part(gl,SPH,toon(0x5BE37A),[0,0,0],[0.1,0.12,0.06],[0,0,0],0.006);part(gl,new THREE.BoxGeometry(0.16,0.05,0.07),toon(0x111111),[0,-0.1,0],[1,1,1],[0,0,0],0)}p.userData.gl=p.children});
mkProp('basketH',p=>{part(p,SPH,toon(0xF08A2A),[0,0,0],[0.18,0.18,0.18],[0,0,0],0.008);part(p,new THREE.TorusGeometry(0.178,0.007,6,28),toon(0x2A1408),[0,0,0],[1,1,1],[0,PI/2,0],0)});
// put a held prop at pos (up-local) pointing along dir (prop's local +y)
const _UP=new THREE.Vector3(0,1,0);
function holdAt(name,pos,dir=[0,1,0]){const p=props[name];p.visible=true;const gr=p.userData.gr||p;gr.position.set(...pos);gr.quaternion.setFromUnitVectors(_UP,new THREE.Vector3(...dir).normalize())}
// bat swing: a=0 cocked by right shoulder .. 1 follow-through over left shoulder
function batPose(a){a=clamp(a);const th=lerp(-1.45,1.7,ease(a)),h=a<0.02?1.62:lerp(1.55,1.22,Math.sin(PI*Math.min(1,a*1.15)))+(a>0.8?(a-0.8)*1.2:0),rad=a<0.02?0.62:0.72;
  const gp=[Math.sin(th)*rad,h,Math.max(0.12,Math.cos(th)*rad)];const s=ease(seg(a,0.02,0.35)),e=seg(a,0.75,1);
  const d=[lerp(-0.15,Math.sin(th),s)*(1-e)+(-0.6)*e,lerp(1,0.05,s)*(1-e)+0.8*e,lerp(-0.45,Math.cos(th),s)*(1-e)+(-0.4)*e];holdAt('bat',gp,d);
  return {reachR:[gp[0],gp[1]-0.03,gp[2]],reachL:[gp[0]+0.05,gp[1]-0.12,gp[2]+0.02],curlL:1,curlR:1,poleR:[-1,-0.3,-0.3],poleL:[1,-0.3,-0.3]}}
// racket in right hand: a=0 ready (in front) .. 1 swung across
function racketPose(a,o={}){a=clamp(a);const th=lerp(-1.2,1.0,ease(a));const gp=[Math.sin(th)*0.78,lerp(1.25,1.15,a),Math.max(0.3,Math.cos(th)*0.78)];holdAt('racket',gp,[Math.sin(th)*0.9,0.6,Math.cos(th)*0.6]);
  return {reachR:gp,curlR:1,poleR:[-1,-0.3,-0.2],...o}}
// keeper gloves at both reach points
function glovesAt(L,R){const p=props.gloves;p.visible=true;const [gl,gr]=p.children;gl.position.set(...L);gr.position.set(...R);return {reachL:L,reachR:R,curlL:0.2,curlR:0.2}}
// ---------- HUD: running scoreboard (YOU vs PROS) with sport pips ----------
const SPORTS=['BASEBALL','TENNIS','SOCCER','FOOTBALL','BASKETBALL','SPRINT'];
const LOSSAT=[24.315+27.0,55.897+26.4,87.018+24.6,115.482+29.5,149.642+24.1,177.168+20.4];
function sportIcon(k,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.lineWidth=6;g.strokeStyle='#111';
  if(k===0){g.fillStyle='#F6F3EA';g.beginPath();g.arc(0,0,40,0,7);g.fill();g.stroke();g.strokeStyle='#D0302A';g.lineWidth=5;g.beginPath();g.arc(-52,0,34,-0.8,0.8);g.stroke();g.beginPath();g.arc(52,0,34,PI-0.8,PI+0.8);g.stroke()}
  else if(k===1){g.fillStyle='#D8F23A';g.beginPath();g.arc(0,0,40,0,7);g.fill();g.stroke();g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(-50,0,36,-0.9,0.9);g.stroke();g.beginPath();g.arc(50,0,36,PI-0.9,PI+0.9);g.stroke()}
  else if(k===2){g.fillStyle='#fff';g.beginPath();g.arc(0,0,40,0,7);g.fill();g.stroke();g.fillStyle='#1A1A22';g.beginPath();for(let i=0;i<5;i++){const a=-PI/2+i/5*PI*2;g.lineTo(Math.cos(a)*14,Math.sin(a)*14)}g.fill();for(let i=0;i<5;i++){const a=-PI/2+i/5*PI*2;g.beginPath();g.arc(Math.cos(a)*36,Math.sin(a)*36,9,0,7);g.fill()}}
  else if(k===3){g.fillStyle='#8A4A22';g.beginPath();g.ellipse(0,0,46,28,-0.5,0,7);g.fill();g.stroke();g.save();g.rotate(-0.5);g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(-16,0);g.lineTo(16,0);for(let i=-2;i<=2;i++){g.moveTo(i*7,-6);g.lineTo(i*7,6)}g.stroke();g.restore()}
  else if(k===4){g.fillStyle='#F08A2A';g.beginPath();g.arc(0,0,40,0,7);g.fill();g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(-40,0);g.lineTo(40,0);g.moveTo(0,-40);g.lineTo(0,40);g.stroke();g.beginPath();g.arc(-56,0,40,-0.75,0.75);g.stroke();g.beginPath();g.arc(56,0,40,PI-0.75,PI+0.75);g.stroke()}
  else if(k===5){g.fillStyle='#FF3D7F';g.beginPath();g.moveTo(-44,10);g.lineTo(-30,-26);g.lineTo(0,-20);g.quadraticCurveTo(20,-6,44,4);g.lineTo(44,22);g.lineTo(-44,22);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(-44,14,88,8);g.strokeRect(-44,14,88,8)}
  else if(k===6){g.fillStyle='#3A2AB8';g.beginPath();g.arc(0,0,40,0,7);g.fill();g.stroke();g.fillStyle='#111';for(const [px,py] of [[-10,-14],[10,-14],[0,4]]){g.beginPath();g.arc(px,py,7,0,7);g.fill()}}
  g.restore()}
function hudSp(tg,show=1){if(!show||tg<SPSTARTS[1]-0.2||tg>SPSTARTS[7])return;const x=W-260,y=66;let pro=0;for(const l of LOSSAT)if(tg>=l)pro++;
  g.save();g.fillStyle='rgba(8,12,34,0.84)';rr(x-210,y-44,420,88,22);g.fill();g.strokeStyle=YEL;g.lineWidth=5;g.stroke();g.restore();
  txt('YOU',x-150,y-16,24,{fill:'#BFE6FF',stroke:0});txt('0',x-150,y+20,46,{fill:YEL,stroke:0});txt('PROS',x+150,y-16,24,{fill:'#FFB0B0',stroke:0});const sc=pro?1+0.35*Math.max(0,1-(tg-LOSSAT[pro-1])/0.35):1;g.save();g.translate(x+150,y+20);g.scale(sc,sc);txt(String(pro),0,0,46,{fill:'#FF4A4A',stroke:0});g.restore();
  for(let i=0;i<6;i++){const px=x-95+i*38,py=y+4;const done=tg>=LOSSAT[i],cur=!done&&tg>=SPSTARTS[i+1];g.save();g.globalAlpha=done||cur?1:0.35;sportIcon(i,px,py,0.36*(cur?1+0.08*Math.sin(tg*6):1));g.restore();if(done)cross(px,py,0.42)}}
// chapter intro: big sport slam + card
function spIntro(t,n,title,col,ic){chSlam(t,0,0.95,title,n===7?'FINAL SCORE':'ROUND '+n,col);if(t>0.05&&t<0.95){const k=easeOut(seg(t,0.05,0.3));g.save();g.globalAlpha=1-seg(t,0.8,0.95);sportIcon(ic,W*0.14,H*0.52,lerp(0.2,1.7,k));sportIcon(ic,W*0.86,H*0.52,lerp(0.2,1.7,k));g.restore()}chCard(t,0.9,2.0,n===7?'THE VERDICT':'ROUND '+n+' OF 6',title,col)}
// ---------- 2D diagrams ----------
// radar gun readout
function radar(x,y,v,unit,label,t,col='#3FF0FF'){g.save();g.translate(x,y);g.rotate(-0.04);g.fillStyle='#22222C';g.strokeStyle='#111';g.lineWidth=10;rr(-230,-110,460,220,30);g.fill();g.stroke();g.fillStyle='#071018';rr(-200,-80,400,130,16);g.fill();
  txt(String(Math.round(v)),-30,-12,110,{fill:col,stroke:0,font:'900'});txt(unit,140,0,40,{fill:col,stroke:0});txt(label,0,82,30,{fill:'#BFC6D8',stroke:0});g.fillStyle=(t*3%1)<0.5?'#FF2A2A':'#661111';g.beginPath();g.arc(190,-92,12,0,7);g.fill();g.restore()}
// timeline: total window vs decision window
function timeBar(x,y,w,k,total,dec,lab1,lab2,t){g.save();panel(x,y,w+120,250);const x0=x-w/2,yy=y-10;g.fillStyle='rgba(255,255,255,0.15)';rr(x0,yy-30,w,60,30);g.fill();
  const kk=clamp(k);g.fillStyle='#3FF0FF';rr(x0,yy-30,Math.max(60,w*kk),60,30);g.fill();const dw=w*dec/total;if(kk>0.3){g.fillStyle='rgba(255,74,74,0.85)';rr(x0,yy-30,dw*clamp((kk-0.3)/0.4),60,30);g.fill()}
  g.strokeStyle='#111';g.lineWidth=6;rr(x0,yy-30,w,60,30);g.stroke();txt(lab1,x0+w*0.82,yy+80,34,{fill:'#3FF0FF',sw:8});if(kk>0.55)txt(lab2,x0+dw/2,yy-70,34,{fill:'#FF6A6A',sw:8});
  txt((total*kk).toFixed(2)+' s',x0+Math.max(60,w*kk)-10,yy+4,34,{fill:'#111',stroke:0,align:'right'});g.restore()}
// generic big comparison: label + value bars
function vsBars(x,y,rows,k,max,t){g.save();panel(x,y,1100,120+rows.length*120,'rgba(10,12,30,0.9)','#fff',30);rows.forEach((rw,i)=>{const [lab,v,col,ic]=rw;const yy=y-(rows.length-1)*60+i*120;txt(lab,x-500,yy,40,{align:'left',sw:8});
  const bw=640*clamp(k*1.3-i*0.25)*v/max;g.fillStyle=col;rr(x-180,yy-30,Math.max(10,bw),60,30);g.fill();g.strokeStyle='#111';g.lineWidth=5;g.stroke();if(ic)ic(x-180+Math.max(10,bw)+40,yy);
  if(bw>40)txt(rw[4]||String(v),x-180+bw-14,yy+2,34,{fill:'#111',stroke:0,align:'right'})});g.restore()}
// top-down goal vs keeper reach
function goal2D(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,40,1000,560,'rgba(10,40,20,0.92)','#fff',30);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-366,-150,732,26,8);g.fill();g.stroke();for(const sx of [-366,366]){rr(sx-14,-150,28,244,8);g.fill();g.stroke()}
  g.strokeStyle='rgba(255,255,255,0.4)';g.lineWidth=2;for(let i=-360;i<=360;i+=30){g.beginPath();g.moveTo(i,-124);g.lineTo(i,94);g.stroke()}for(let j=-120;j<=90;j+=30){g.beginPath();g.moveTo(-352,j);g.lineTo(352,j);g.stroke()}
  const reach=lerp(0,190,clamp(k*1.5));g.fillStyle='rgba(91,227,122,0.55)';rr(-reach,-120,reach*2,214,20);g.fill();if(k>0.5){g.fillStyle='rgba(255,74,74,0.55)';const a=clamp((k-0.5)*2);rr(-352,-120,(352-reach)*a,214,10);g.fill();rr(352-(352-reach)*a,-120,(352-reach)*a,214,10);g.fill()}
  person2D(0,40,1.3,YEL);txt('7.32 m',0,-200,56,{fill:YEL,sw:12});if(k>0.6)txt('UNCOVERED',-260,240,40,{fill:'#FF6A6A',sw:8}),txt('UNCOVERED',260,240,40,{fill:'#FF6A6A',sw:8});g.restore()}
// helmet with sensors + g readout
function helmet2D(x,y,s,t,pulse=0){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#C2233A';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(-150,40);g.bezierCurveTo(-160,-150,150,-170,160,-10);g.lineTo(160,60);g.lineTo(60,60);g.lineTo(40,10);g.lineTo(-40,40);g.lineTo(-150,40);g.closePath();g.fill();g.stroke();
  g.strokeStyle='#ddd';g.lineWidth=12;g.beginPath();g.moveTo(120,0);g.lineTo(220,0);g.moveTo(130,50);g.lineTo(220,50);g.moveTo(220,-10);g.lineTo(220,70);g.stroke();g.fillStyle='#fff';g.fillRect(-20,-160,40,200);
  for(const [sx,sy] of [[-90,-60],[-20,-110],[60,-80],[-110,10]]){const pp=0.5+0.5*Math.sin(t*8+sx);g.fillStyle=`rgba(63,240,255,${0.5+0.5*pp})`;g.beginPath();g.arc(sx,sy,16+pulse*10,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=4;g.stroke()}g.restore()}
// vertical ruler panel: rim 3.05 / reach 2.3 / jump needed
function dunkRuler(x,y,s,k,jump,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,-230,600,720,'rgba(10,12,30,0.92)','#FF8A3D',30);const px=m=>60-m*170;
  g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(-230,px(0));g.lineTo(230,px(0));g.stroke();for(let m=0;m<=3;m++){txt(m+' m',-245,px(m),34,{fill:'#BFC6D8',stroke:0,align:'right'});g.beginPath();g.moveTo(-230,px(m));g.lineTo(-210,px(m));g.stroke()}
  g.strokeStyle='#FF5A1F';g.lineWidth=14;g.beginPath();g.moveTo(40,px(3.05));g.lineTo(220,px(3.05));g.stroke();txt('RIM 3.05 m',130,px(3.05)-40,36,{fill:'#FF8A3D',sw:8});
  const rk=2.3*clamp(k*2);g.fillStyle=YEL;rr(-170,px(rk),90,px(0)-px(rk),20);g.fill();g.strokeStyle='#111';g.lineWidth=5;g.stroke();if(k>0.3)txt('REACH 2.3 m',-125,px(rk)+40,30,{sw:7});
  if(k>0.5){const j=jump*clamp((k-0.5)*2.4);g.fillStyle=j>=0.85?'#5BE37A':'#3FF0FF';rr(-70,px(2.3+j),80,px(2.3)-px(2.3+j),14);g.fill();g.strokeStyle='#111';g.stroke();txt('+'+Math.round(j*100)+' cm',30,px(2.3+j/2),44,{fill:j>=0.85?'#5BE37A':'#3FF0FF',sw:9,align:'left'})}
  g.setLineDash([16,12]);g.strokeStyle='#5BE37A';g.lineWidth=5;g.beginPath();g.moveTo(-230,px(3.15));g.lineTo(230,px(3.15));g.stroke();g.setLineDash([]);g.restore()}
// race strip top-down: two runners, champ reaches 100, you ~60
function race2D(x,y,w,k,t){g.save();panel(x,y,w+160,330,'rgba(194,69,46,0.95)','#fff',26);const x0=x-w/2;g.strokeStyle='rgba(255,255,255,0.85)';g.lineWidth=4;for(let i=0;i<3;i++){g.beginPath();g.moveTo(x0,y-100+i*100);g.lineTo(x0+w,y-100+i*100);g.stroke()}
  for(let m=0;m<=100;m+=10){const xx=x0+w*m/100;g.strokeStyle='rgba(255,255,255,0.5)';g.beginPath();g.moveTo(xx,y-100);g.lineTo(xx,y+100);g.stroke();txt(String(m),xx,y+136,24,{fill:'#fff',sw:5})}
  g.fillStyle='#fff';g.fillRect(x0+w-8,y-100,16,200);const kc=clamp(k),pc=Math.min(100,kc*100),py=Math.min(60,kc*60);
  person2D(x0+w*pc/100,y-50,0.7,'#FF4A4A');txt('PRO',x0+w*pc/100,y-110,26,{fill:'#fff',sw:6});person2D(x0+w*py/100,y+50,0.7,YEL);txt('YOU',x0+w*py/100,y+10,26,{fill:YEL,sw:6});
  if(kc>=1){g.strokeStyle=YEL;g.lineWidth=8;g.setLineDash([14,10]);g.beginPath();g.moveTo(x0+w*0.6,y+80);g.lineTo(x0+w,y+80);g.stroke();g.setLineDash([]);txt('−40 m',x0+w*0.8,y+70,40,{fill:YEL,sw:8})}g.restore()}
// verdict board rows
function scoreBoard(x,y,t,t0s,labels){g.save();panel(x,y,820,760,'rgba(8,12,34,0.92)',YEL,30);txt('YOU vs THE PROS',x,y-320,48,{fill:YEL,sw:10});
  labels.forEach((lb,i)=>{const yy=y-220+i*90;const on=t>=t0s[i];g.save();g.globalAlpha=on?1:0.3;sportIcon(i,x-320,yy,0.5);txt(SPORTS[i],x-260,yy,38,{align:'left',sw:8});if(on)txt(lb,x+300,yy,34,{align:'right',fill:'#FF8A8A',sw:7});g.restore();if(on)cross(x+340,yy,0.5*pop(t,t0s[i]))});g.restore()}
// brain predicting: arrows ahead of a ball path
function predict2D(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,900,520,'rgba(10,12,30,0.9)','#B07CFF',30);g.setLineDash([18,14]);g.strokeStyle='#B07CFF';g.lineWidth=8;g.beginPath();g.moveTo(-360,120);g.quadraticCurveTo(0,-260,360,40);g.stroke();g.setLineDash([]);
  const bk=clamp(k);const bx=lerp(-360,360,bk),by=(1-bk)*(1-bk)*120+2*(1-bk)*bk*-260+bk*bk*40;sportIcon(0,bx,by,0.7);if(k>0.15){g.save();g.globalAlpha=0.5+0.5*Math.sin(t*8);g.strokeStyle='#5BE37A';g.lineWidth=10;g.beginPath();g.arc(360,40,60,0,7);g.stroke();g.restore();txt('PREDICTED',360,140,36,{fill:'#5BE37A',sw:8})}g.restore()}
// hours counter tiles
function practice2D(x,y,v,t){g.save();panel(x,y,700,260,'rgba(10,12,30,0.9)','#5BE37A',30);txt('PRACTICE',x,y-80,40,{fill:'#BFE6FF',sw:8});txt(counterNum(v)+' h',x,y+30,120,{fill:'#5BE37A',sw:18});g.restore()}
// bowling lane 2D
function bowl2D(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#E8C58A';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-120,260);g.lineTo(120,260);g.lineTo(60,-200);g.lineTo(-60,-200);g.closePath();g.fill();g.stroke();
  for(let i=0;i<10;i++){const row=i<1?0:i<3?1:i<6?2:3,col=i-(row*(row+1))/2;const px=(col-row/2)*26,py=-150-row*16;const hit=k>0.85;g.save();g.translate(px,py);if(hit)g.rotate((hash(i)-0.5)*2.4*seg(k,0.85,1));g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,9,20,0,0,7);g.fill();g.stroke();g.fillStyle='#E23B3B';g.fillRect(-9,-8,18,4);g.restore()}
  const bk=clamp(k/0.88);sportIcon(6,0,lerp(220,-140,bk),lerp(1.0,0.45,bk));g.restore()}
// classic "slow-mo" film tint + REPLAY tag
function replayTag(t){g.save();g.fillStyle=(t*2%1)<0.5?'#FF2A2A':'#AA1111';g.beginPath();g.arc(80,80,16,0,7);g.fill();txt('REPLAY',190,82,40,{fill:'#fff',sw:8});g.restore()}
// motion blur streak for a fast ball (2D)
function streak(x0,y0,x1,y1,col='#fff',w=30){g.save();const gr=g.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,col);g.strokeStyle=gr;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.restore()}
// project a 3D point of scene s to screen
function scr(s,v){return proj(new THREE.Vector3(...v),s.cam)}
