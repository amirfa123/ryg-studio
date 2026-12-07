// ===== Could you ever block a Wembanyama shot? (pop culture / NBA) =====
const TT=16.1;
const CU={c1:2.5,c2:4.1,c3:5.85,c4:8.92,c5:12.72,c6:14.5};
guy.outfit({snapback:1,capColor:0x3FA8FF});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const DOWNV=new THREE.Vector3(0,-1,0);
const U=2.14/1.75; // scene units per meter (guy = average 5'9")
const RIM=3.048*U;
// ---------- arena ----------
const AR=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  const ft=canvasTex(512,512);{const c=ft.ctx;for(let i=0;i<16;i++){c.fillStyle=i%2?'#D9A066':'#E6B07A';c.fillRect(i*32,0,32,512)}for(let i=0;i<60;i++){c.fillStyle='rgba(120,70,30,0.12)';c.fillRect(hash(i)*512,hash(i*3)*512,2,30)}ft.tx.wrapS=ft.tx.wrapT=THREE.RepeatWrapping;ft.tx.repeat.set(6,6);ft.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(40,40),tmat(0xffffff,ft.tx),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  // paint + lines
  part(S,new THREE.PlaneGeometry(4.9*U*0.82,5.8*U*0.82),toon(0x2F6FDB),[0,0.006,-1.5+2.4],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.RingGeometry(1.8*U*0.82-0.06,1.8*U*0.82,48,1,0,PI),basic(0xffffff),[0,0.009,-1.5+4.75],[1,1,1],[-PI/2,0,0],0);
  // back wall + crowd texture
  const cw=canvasTex(1024,256);{const c=cw.ctx;c.fillStyle='#1A1530';c.fillRect(0,0,1024,256);for(let i=0;i<500;i++){c.fillStyle=['#FF5E8A','#3FA8FF','#FFD23F','#5BE37A','#F2F2F2','#B59CFF'][i%6];c.globalAlpha=0.55;c.beginPath();c.arc(hash(i*1.3)*1024,30+hash(i*2.7)*220,5,0,7);c.fill()}c.globalAlpha=1;cw.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(40,9),new THREE.MeshBasicMaterial({map:cw.tx}),[0,4.5,-7],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(40,0.4,0.2),basic(0x3FF0FF),[0,0.9,-6.8],[1,1,1],[0,0,0],0);
  // hoop
  const HP=new THREE.Group();HP.position.set(0,0,-1.5);S.add(HP);o.HP=HP;
  part(HP,new THREE.BoxGeometry(0.3,RIM+0.6,0.3),toon(0x2A2A35),[0,(RIM+0.6)/2,-1.3],[1,1,1],[0,0,0],0.01);part(HP,new THREE.BoxGeometry(0.2,0.2,1.1),toon(0x2A2A35),[0,RIM+0.5,-0.8],[1,1,1],[0,0,0],0.01);
  part(HP,new THREE.BoxGeometry(1.83*U*0.82,1.07*U*0.82,0.06),new THREE.MeshToonMaterial({color:0xEAF6FF,transparent:true,opacity:0.85,gradientMap:GM}),[0,RIM+0.45,-0.25],[1,1,1],[0,0,0],0.01);
  part(HP,new THREE.BoxGeometry(0.62,0.48,0.02),basic(0xE8323C),[0,RIM+0.27,-0.21],[1,1,1],[0,0,0],0);part(HP,new THREE.BoxGeometry(0.52,0.38,0.03),basic(0xEAF6FF),[0,RIM+0.27,-0.205],[1,1,1],[0,0,0],0);
  part(HP,new THREE.TorusGeometry(0.28,0.025,10,32),toon(0xFF6A1A),[0,RIM,0.08],[1,1,1],[PI/2,0,0],0.008);
  for(let i=0;i<12;i++){const a=i/12*PI*2;part(HP,cap(0.008,0.42),basic(0xffffff),[Math.cos(a)*0.24,RIM-0.24,0.08+Math.sin(a)*0.24],[1,1,1],[Math.sin(a)*0.25,0,-Math.cos(a)*0.25],0)}
  o.rimW=V(0,RIM,-1.42);
  // ball
  const bt=canvasTex(256,128);{const c=bt.ctx;c.fillStyle='#E8742A';c.fillRect(0,0,256,128);c.strokeStyle='#2A1408';c.lineWidth=5;for(const x of [64,128,192]){c.beginPath();c.moveTo(x,0);c.lineTo(x,128);c.stroke()}c.beginPath();c.moveTo(0,64);c.lineTo(256,64);c.stroke();bt.tx.needsUpdate=true}
  o.ball=part(S,new THREE.SphereGeometry(0.15,24,16),tmat(0xffffff,bt.tx),[0,0,0],[1,1,1],[0,0,0],0.008);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,100);o.shot=(p,l,fov=32)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
// ---------- tall player (original stand-in, faceless-ish mannequin in a plain jersey) ----------
const TP=(()=>{const R=new THREE.Group();AR.S.add(R);const o={R};const SK=toon(0x3D4A7A),JR=toon(0x2EAE7A),TR=toon(0x2EAE7A),SH=toon(0x222230);
  const hipY=1.32;o.legs=[];for(const s of [-1,1]){const hp=new THREE.Group();hp.position.set(s*0.14,hipY,0);R.add(hp);part(hp,cap(0.13,0.4),TR,[0,-0.26,0],[1,1,1],[0,0,0],0.01);const kn=new THREE.Group();kn.position.y=-0.62;hp.add(kn);part(kn,cap(0.1,0.5),SK,[0,-0.3,0]);part(kn,SPH,SH,[0,-0.66,0.07],[0.11,0.07,0.2],[0,0,0],0.008);o.legs.push({hp,kn})}
  const T=new THREE.Group();T.position.y=hipY;R.add(T);o.T=T;part(T,cap(0.21,0.62),JR,[0,0.5,0],[1.05,1,0.8],[0,0,0],0.012);part(T,new THREE.BoxGeometry(0.46,0.07,0.36),toon(0xffffff),[0,0.12,0],[1,1,1],[0,0,0],0);
  part(T,cap(0.07,0.12),SK,[0,1.02,0]);const Hd=new THREE.Group();Hd.position.y=1.22;T.add(Hd);o.Hd=Hd;part(Hd,SPH,SK,[0,0,0],[0.17,0.2,0.18],[0,0,0],0.01);part(Hd,new THREE.TorusGeometry(0.17,0.025,8,24),toon(0xffffff),[0,0.06,0],[1,1,1],[PI/2-0.1,0,0],0);
  for(const s of [-1,1]){part(Hd,SPH,basic(0xffffff),[s*0.06,0.02,0.155],[0.035,0.04,0.02],[0,0,0],0);part(Hd,SPH,basic(0x111111),[s*0.06,0.02,0.168],[0.016,0.02,0.008],[0,0,0],0)}
  o.arms=[];for(const s of [-1,1]){const sh=new THREE.Group();sh.position.set(s*0.26,0.86,0);T.add(sh);part(sh,cap(0.085,0.45),SK,[0,-0.3,0]);part(sh,SPH,JR,[0,-0.04,0],[0.11,0.1,0.1],[0,0,0],0.008);const el=new THREE.Group();el.position.y=-0.6;sh.add(el);part(el,cap(0.075,0.42),SK,[0,-0.28,0]);part(el,SPH,SK,[0,-0.58,0],[0.07,0.09,0.05],[0,0,0],0.006);o.arms.push({sh,el,s})}
  const L1=0.6,L2=0.63;o.shoulder=(s)=>V(s*0.26,hipY+0.86,0);
  o.ik=(a,T3,pole)=>{const S=a.sh.position.clone();const d=T3.clone().sub(S);const D=Math.min(d.length(),L1+L2-0.002);const dir=d.clone().normalize();const x=(L1*L1+D*D-L2*L2)/(2*D),h=Math.sqrt(Math.max(0,L1*L1-x*x));
    const p=pole.clone();p.sub(dir.clone().multiplyScalar(p.dot(dir))).normalize();const E=S.clone().add(dir.clone().multiplyScalar(x)).add(p.multiplyScalar(h));
    a.sh.quaternion.setFromUnitVectors(DOWNV,E.clone().sub(S).normalize());const fd=S.clone().add(dir.multiplyScalar(D)).sub(E).normalize().applyQuaternion(a.sh.quaternion.clone().invert());a.el.quaternion.setFromUnitVectors(DOWNV,fd)};
  // arm targets in torso space; modes
  o.pose=(q={})=>{const m=q.arms||'relax';T.rotation.set(0,0,0);Hd.rotation.set(q.hp||0,q.hy||0,0);
    for(const a of o.arms){const s=a.s;if(m==='T')o.ik(a,V(s*1.5,0.88,0),V(0,-1,0.2));
      else if(m==='up'&&s<0||m==='both')o.ik(a,V(s*0.32,2.1,0.15),V(s,0,-0.3));
      else o.ik(a,V(s*0.4,-0.3,0.12),V(s,0,-0.5))}
    const c=q.crouch||0;for(const L of o.legs){L.hp.rotation.x=-0.6*c;L.kn.rotation.x=1.1*c}T.position.y=hipY-0.25*c;for(const L of o.legs)L.hp.position.y=hipY-0.25*c;
    R.position.y=q.jump||0};
  o.handTop=()=>{const a=o.arms[0];const v=V(0,-0.66,0);a.el.localToWorld(v);return v};return o})();
// ---------- 2D ----------
const pp=(v)=>proj(v,AR.cam);
function bracket(x,y0,y1,lab,col,side=1){g.save();g.strokeStyle='#111';g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(x-side*30,y0);g.lineTo(x,y0);g.lineTo(x,y1);g.lineTo(x-side*30,y1);g.stroke();g.strokeStyle=col;g.lineWidth=8;g.stroke();g.restore();
  g.save();g.translate(x+side*20,(y0+y1)/2);g.rotate(-PI/2);txt(lab,0,side*34,52,{fill:col,sw:11});g.restore()}
function dashLine(y,col,lab,a=1){if(a<=0)return;g.save();g.globalAlpha=a;g.setLineDash([26,18]);g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.moveTo(40,y);g.lineTo(W-40,y);g.stroke();g.strokeStyle=col;g.lineWidth=6;g.stroke();g.setLineDash([]);if(lab)pill(lab,W*0.72,y-48,40,col,'#111',1,0,9);g.restore()}
// ---------- staging ----------
const GXp=-0.75,GZp=0.6,TXp=0.85,TZp=-0.4;
function setup(){TP.R.position.set(TXp,0,TZp);TP.R.rotation.set(0,-0.35,0);putGuy(AR.S,GXp,0,GZp,0.4);setBG('#1A1530');AR.ball.visible=false}
const O0=[0.3,2.4,8.6],OL=[0.1,2.0,-0.4];
function openShot(tt){setup();TP.pose({arms:'relax',hp:0.12+0.03*Math.sin(tt*1.5),hy:0.4});
  P(tt,{expr:tt<1.4?'confused':'thinking',headPitch:-0.3,headYaw:0.35,reachR:[-0.25,1.55,0.42],poleR:[-1,-0.6,0],curlR:0.8,armL:[0.35,0.1],bendL:0.8,jump:0.012*Math.sin(tt*2.4)});
  AR.ball.visible=true;const bp=guy.arms.L.userData.hd;AR.ball.position.set(GXp+0.55,0.95,GZp+0.15);
  AR.shot(mix(O0,[0.3,2.5,9.6],ease(seg(tt,0,CU.c1))),OL)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('COULD YOU EVER',W/2,190,80,{sw:16});txt('BLOCK A',W/2,295,90,{fill:'#fff',sw:18});txt('WEMBANYAMA SHOT?',W/2,410,86,{fill:ORG,sw:18});g.restore();
    comic('GULP',W*0.25,720,88,t,1.4,{life:0.9,rot:-0.1,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;setup();TP.pose({arms:'relax',hp:0.15,hy:0.3});
    P(t,{expr:'shocked',headPitch:-0.4,headYaw:0.3,armL:[0.4,0.2],armR:[0.4,-0.2],bendL:1.0,bendR:1.0,curlL:0.3,curlR:0.3});
    AR.shot(mix([0,1.9,9.4],[0,1.9,9.0],ease(seg(u,0,1.6))),[0.05,1.75,0]);flash(t,CU.c1,0.15);
    const top=pp(V(TXp,2.78,TZp)),bot=pp(V(TXp,0,TZp)),gt=pp(V(GXp,2.14,GZp)),gb=pp(V(GXp,0,GZp));const k=easeOut(seg(u,0.1,0.6));
    bracket(top[0]+150,lerp(bot[1],top[1],k),bot[1],"7'4\"",ORG,1);bracket(gt[0]-150,lerp(gb[1],gt[1],k),gb[1],"5'9\"",CYAN,-1);
    txt('HE\'S ABOUT',W/2,280,72,{fill:'#fff',sw:14});txt("7 FT 4 IN",W/2,380,110,{fill:ORG,sw:22})}
  else if(t<CU.c3){const u=t-CU.c2;setup();const k=ease(seg(u,0.1,0.7));TP.pose({arms:'T',hy:0.2,hp:0.05});TP.arms.forEach(a=>{a.sh.quaternion.slerp(new THREE.Quaternion(),1-k)});
    P(t,{expr:'shocked',wide:true,headYaw:0.45,headPitch:-0.2,armL:[0.5,0.3],armR:[0.5,-0.3],bendL:1.3,bendR:1.3,curlL:0,curlR:0,jump:0.03*Math.sin(t*8)});
    AR.shot(mix([1.6,2.4,6.8],[1.5,2.4,6.2],ease(seg(u,0,1.7))),[0.85,2.1,-0.4]);flash(t,CU.c2,0.15);
    if(u>0.7){const l=pp(V(TXp-1.75*Math.cos(0.35),2.2,TZp-1.75*Math.sin(0.35))),rr2=pp(V(TXp+1.75*Math.cos(0.35),2.2,TZp+1.75*Math.sin(0.35)));const s=easeOut(seg(u,0.7,1.1));arrow(lerp((l[0]+rr2[0])/2,l[0],s),l[1]-90,lerp((l[0]+rr2[0])/2,rr2[0],s),rr2[1]-90,YEL,14);arrow(lerp((l[0]+rr2[0])/2,rr2[0],s),rr2[1]-90,lerp((l[0]+rr2[0])/2,l[0],s),l[1]-90,YEL,14)}
    txt('WINGSPAN',W/2,280,90,{fill:YEL,sw:18});txtA('NEARLY 8 FEET',W/2,390,96,seg(u,0.7,1.0),{fill:'#fff',sw:18});comic('WHOA',W*0.25,1150,100,t,CU.c2+1.0,{life:0.8,rot:-0.1,fill:PINK})}
  else if(t<CU.c4){const u=t-CU.c3;setup();TP.R.position.set(0,0,-1.25);TP.R.rotation.set(0,0,0);const k=ease(seg(u,0.2,1.0));
    TP.pose({arms:k>0.05?'up':'relax',hp:-0.5*k});if(k<1)TP.arms.forEach(a=>{if(a.s<0)a.sh.quaternion.slerp(new THREE.Quaternion(),1-k)});
    putGuy(AR.S,-0.75,0,0.35,0.5);P(t,{expr:u<1.5?'shocked':'confused',headPitch:-0.5,headYaw:0.4,armL:[0.3,0.1],armR:[0.3,-0.1],bendL:1.6,bendR:1.6,curlL:0.6,curlR:0.6});
    AR.shot(mix([2.6,2.2,8.2],[2.2,2.5,7.4],ease(seg(u,0,3.0))),[-0.2,2.3,-1.2],34);flash(t,CU.c3,0.15);
    const ht=TP.handTop(),rimP=pp(AR.rimW),hp2=pp(ht);dashLine(rimP[1],ORG,'10-FT RIM',seg(u,1.0,1.3));
    txt('ALMOST TOUCHES THE RIM',W/2,280,66,{fill:'#fff',sw:14});txtA('WITHOUT JUMPING',W/2,370,84,seg(u,0.9,1.2),{fill:CYAN,sw:16});
    comic('NO JUMP?!',W*0.3,1160,92,t,CU.c3+2.0,{life:0.9,rot:-0.1,fill:YEL})}
  else if(t<CU.c5){const u=t-CU.c4;setup();TP.R.position.set(0.75,0,-0.6);TP.R.rotation.set(0,-0.2,0);TP.pose({arms:'up',hp:-0.3,hy:0.3});putGuy(AR.S,-0.75,0,-0.4,0.3);
    const jt=seg(u,1.0,2.4),air=Math.sin(PI*jt),cr=u<1.0?ease(seg(u,0.4,1.0))*0.6:u<1.15?0.6*(1-seg(u,1.0,1.15)):jt>=1?0.5*(1-seg(u,2.4,2.9)):0;
    const vh=1.25;P(t,{expr:air>0.1?'determined':(u>2.5?'sad':'determined'),legL:[0.6*cr,1.1*cr,0],legR:[0.6*cr,1.1*cr,0],sitY:-0.18*cr,armR:[2.9,-0.1],bendR:0.15,curlR:0,armL:[0.5+0.3*air,0.2],bendL:1.1,curlL:0.6,jump:vh*air,headPitch:-0.3});
    AR.shot(mix([0.2,2.3,9.8],[0.2,2.4,9.2],ease(seg(u,0,3.7))),[0,2.15,-0.4]);flash(t,CU.c4,0.15);
    const hp2=pp(TP.handTop());dashLine(hp2[1],ORG,'HIS HAND, STANDING',seg(u,0.2,0.5));
    const vk=Math.round(24*air);panel(W*0.5,1290,300,170,'rgba(10,12,25,0.9)',GRN,30);txt(vk+'"',W*0.5,1272,84,{fill:GRN,stroke:0});txt('VERTICAL',W*0.5,1340,34,{fill:'#fff',stroke:0});
    txt('YOU NEED A',W/2,280,72,{fill:'#fff',sw:14});txt('2-FOOT VERTICAL',W/2,380,100,{fill:GRN,sw:20});comic('HNNGH!',W*0.7,1160,90,t,CU.c4+1.3,{life:0.8,rot:0.1,fill:YEL})}
  else if(t<CU.c6){const u=t-CU.c5;setup();TP.R.position.set(0.75,0,-0.6);TP.R.rotation.set(0,-0.2,0);putGuy(AR.S,-0.75,0,-0.4,0.3);
    const jt=seg(u,0.05,1.2),air=Math.sin(PI*jt);TP.pose({arms:'up',hp:-0.3,hy:0.3,jump:0.85*U*air*0.8});
    const fall=ease(seg(u,0.45,0.8));
    P(t,{expr:u<0.45?'shocked':'sad',armL:[2.4,0.6],armR:[2.4,-0.6],bendL:0.6,bendR:0.6,curlL:0,curlR:0,legL:[1.5*fall,0.1*fall,0.1*fall],legR:[1.5*fall,0.1*fall,-0.1*fall],sitY:-0.7*fall,mouth:'o',wide:true});
    AR.ball.visible=true;const ht=TP.handTop();const bk=seg(u,0.3,1.7);AR.ball.position.set(lerp(ht.x,-4,bk),u<0.3?lerp(2.2,ht.y,seg(u,0,0.3)):ht.y+3*bk-4*bk*bk,lerp(ht.z,2.5,bk));
    const sh=u<0.5&&u>0.3?0.05*Math.sin(u*80):0;AR.shot([0.2+sh,2.6,8.4],[0,2.6,-0.4]);flash(t,CU.c5,0.15);
    txt('...AND THEN',W/2,280,72,{fill:'#fff',sw:14});txt('HE JUMPS',W/2,380,120,{fill:ORG,sw:24});comic('REJECTED!',W*0.5,1150,110,t,CU.c5+0.35,{life:1.2,rot:-0.08,fill:RED})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
