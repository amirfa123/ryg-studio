// ===== Is a sugar rush actually real? (body/everyday) =====
const TT=20.35;
const CU={c1:2.35,c2:4.1,c3:8.5,c4:11.5,c5:16.6,c6:18.7};
guy.outfit({});
// party hat (original accessory, on the head)
const HAT=new THREE.Group();guy.head.add(HAT);{part(HAT,new THREE.ConeGeometry(0.17,0.42,24),toon(0xFF3DA6),[0.04,0.48,-0.02],[1,1,1],[-0.08,0,-0.12],0.008);for(let k=0;k<3;k++)part(HAT,new THREE.TorusGeometry(0.15-k*0.045,0.018,8,24),toon(0xFFE14D),[0.04+k*0.012,0.34+k*0.12,-0.03],[1,1,1],[PI/2-0.08,0.12,0],0);part(HAT,SPH,toon(0x3FF0FF),[0.1,0.7,-0.04],[0.07,0.07,0.07],[0,0,0],0.006)}
const SKIN=[0xF2C9A0,0xC68B59,0x8D5A3B,0xE8B48A],SHIRT=[0x3FB8FF,0xFF8FB1,0x7CF26B,0xFFB36B];
function bean(parent,x,z,i,ry=0,s=0.65){const n=new THREE.Group();n.position.set(x,0,z);n.rotation.y=ry;n.scale.setScalar(s);parent.add(n);
  part(n,cap(0.34,0.7),toon(SHIRT[i%4]),[0,0.75,0],[1,1,1],[0,0,0],0.012);const hd=new THREE.Group();hd.position.set(0,1.55,0);n.add(hd);
  part(hd,SPH,toon(SKIN[i%4]),[0,0,0],[0.3,0.32,0.3],[0,0,0],0.01);part(hd,new THREE.SphereGeometry(1,20,10,0,PI*2,0,PI/2.2),toon([0x2A1A10,0x111111,0x6B4426,0xE0B050][i%4]),[0,0.04,-0.02],[0.32,0.3,0.32],[-0.25,0,0],0.008);
  for(const s2 of [-1,1])part(hd,SPH,basic(0x111111),[s2*0.1,0.05,0.27],[0.035,0.05,0.03],[0,0,0],0);part(hd,SPH,basic(0x3A0E14),[0,-0.12,0.28],[0.07,0.025,0.03],[0,0,0],0);n.userData.hd=hd;return n}
const CANDY=[0xFF3D3D,0x3DFF7A,0xFFD23F,0x3FB8FF,0xFF8FE0,0xB59CFF,0xFF7A1A];
// ---------- party ----------
const PT={S:new THREE.Scene()};lights(PT.S);PT.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);
{const S=PT.S;part(S,new THREE.PlaneGeometry(40,40),toon(0x6B4AA8),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(40,12),toon(0x8A5FD0),[0,6,-3.5],[1,1,1],[0,0,0],0);
  for(let k=0;k<12;k++){const x=-6+k*1.1;part(S,new THREE.ConeGeometry(0.28,0.5,3),toon(CANDY[k%7]),[x,4.0-0.25*Math.sin(k*0.9+0.5)**2,-3.4],[1,1,0.2],[PI,0,0],0)}part(S,cap(0.015,14),toon(0xffffff),[0,4.25,-3.42],[1,1,1],[0,0,PI/2],0);
  for(const [x,c] of [[-3.2,0xFF3DA6],[3.4,0x3FF0FF],[-4.2,0xFFE14D],[4.4,0x7CF26B]]){part(S,SPH,toon(c),[x,3.0+hash(x)*0.8,-3.0],[0.45,0.55,0.45],[0,0,0],0.012);part(S,cap(0.008,1.6),toon(0xffffff),[x,1.9,-3.0])}
  const tb=new THREE.Group();tb.position.set(0,0,0.6);S.add(tb);part(tb,new THREE.BoxGeometry(3.4,0.12,1.4),toon(0xFFFFFF),[0,0.95,0],[1,1,1],[0,0,0],0.012);part(tb,new THREE.BoxGeometry(3.42,0.3,1.42),toon(0xFF8FB1),[0,0.82,0],[1,1,1],[0,0,0],0.008);for(const [x,z] of [[-1.5,-0.55],[1.5,-0.55],[-1.5,0.55],[1.5,0.55]])part(tb,cap(0.05,0.8),toon(0xEDE6DA),[x,0.45,z]);
  for(let i=0;i<40;i++){const a=hash(i*3)*PI*2,r2=hash(i*7)*0.55,h=Math.max(0,0.5-r2)*0.7*hash(i*11);part(tb,SPH,toon(CANDY[i%7]),[-0.5+Math.cos(a)*r2,1.06+h,Math.sin(a)*r2*0.6],[0.09,0.07,0.09],[i,i*2,0],0.004)}
  const cc=new THREE.Group();cc.position.set(0.9,1.01,0.1);tb.add(cc);part(cc,new THREE.CylinderGeometry(0.22,0.17,0.25,18),toon(0x3FB8FF),[0,0.12,0],[1,1,1],[0,0,0],0.008);part(cc,SPH,toon(0xFFF2F8),[0,0.3,0],[0.26,0.18,0.26],[0,0,0],0.008);part(cc,SPH,toon(0xFF3D3D),[0,0.5,0],[0.07,0.07,0.07],[0,0,0],0.004);
  for(const [x,c] of [[1.3,0xFFD23F],[-1.3,0x3DFF7A]]){part(tb,cap(0.015,0.5),toon(0xffffff),[x,1.3,-0.3]);part(tb,new THREE.CylinderGeometry(0.16,0.16,0.04,20),toon(c),[x,1.62,-0.3],[1,1,1],[PI/2,0,0],0.006)}}
function ptShot(p,l){PT.cam.position.set(...p);PT.cam.lookAt(...l);setBG('neon');r.setClearColor(0,0);r.render(PT.S,PT.cam)}
// ---------- lab ----------
const LB={S:new THREE.Scene()};lights(LB.S);LB.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);LB.kids=[];
{const S=LB.S;part(S,new THREE.PlaneGeometry(40,40),toon(0xDDE3EA),[0,0,0],[1,1,1],[-PI/2,0,0],0);for(let i=-10;i<10;i++)part(S,new THREE.PlaneGeometry(0.04,40),toon(0xC4CCD6),[i*1.2,0.005,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(40,12),toon(0x2F7F8A),[0,6,-3.5],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(40,0.15,0.1),basic(0x7CF26B),[0,3.4,-3.45],[1,1,1],[0,0,0],0);
  const bd=canvasTex(512,256);{const c=bd.ctx;c.fillStyle='#1E3B2E';c.fillRect(0,0,512,256);c.strokeStyle='#fff';c.lineWidth=5;c.font='900 54px Inter';c.fillStyle='#fff';c.textAlign='center';c.fillText('TEST: A vs B',256,80);c.font='900 40px Inter';c.fillText('SUGAR?  HYPER?',256,170)}
  part(S,new THREE.PlaneGeometry(3.6,1.8),new THREE.MeshBasicMaterial({map:bd.tx}),[-0.2,2.6,-3.45],[1,1,1],[0,0,0],0);
  const tb=new THREE.Group();tb.position.set(0,0,0);S.add(tb);part(tb,new THREE.BoxGeometry(3.2,0.12,1.2),toon(0xF4F4F8),[0,0.95,0],[1,1,1],[0,0,0],0.012);for(const [x,z] of [[-1.4,-0.45],[1.4,-0.45],[-1.4,0.45],[1.4,0.45]])part(tb,cap(0.05,0.85),toon(0x9AA3B5),[x,0.48,z]);
  const GL=new THREE.MeshToonMaterial({color:0xBFEFFF,transparent:true,opacity:0.45,gradientMap:GM});LB.jars=[];
  for(const [x,c] of [[-0.8,0xFFFFFF],[0.8,0xFFFFFF]]){const j=new THREE.Group();j.position.set(x,1.01,0.1);tb.add(j);part(j,new THREE.CylinderGeometry(0.32,0.32,0.75,24),GL,[0,0.38,0],[1,1,1],[0,0,0],0.008);part(j,new THREE.CylinderGeometry(0.34,0.34,0.1,24),toon(x<0?0xFF3DA6:0x3FB8FF),[0,0.8,0],[1,1,1],[0,0,0],0.006);
    for(let k=0;k<14;k++)part(j,new THREE.BoxGeometry(0.11,0.11,0.11),toon(0xFFFFFF),[(hash(k*3+x)-0.5)*0.4,0.08+Math.floor(k/5)*0.12,(hash(k*7+x)-0.5)*0.4],[1,1,1],[0,k,0],0.003);LB.jars.push(j)}
  for(let i=0;i<4;i++){const b=bean(S,[-1.45,1.45,-2.4,2.4][i],-0.95,i,0,0.8);LB.kids.push(b)}}
function lbShot(p,l){LB.cam.position.set(...p);LB.cam.lookAt(...l);setBG('teal');r.setClearColor(0,0);r.render(LB.S,LB.cam)}
// ---------- room kid (lib room) ----------
let KID=null;function roomKid(R){if(!KID){const S=scene('stage').S;const L=new THREE.Group();S.add(L);L.visible=false;KID=L;
  part(L,new THREE.CircleGeometry(6,48),toon(0x3A8F86),[0,0,0],[1,1,1],[-PI/2,0,0],0);const CM=toon(0xE0574F),CM2=toon(0xC4463F);const c=new THREE.Group();c.position.set(-0.6,0,-0.6);L.add(c);
  part(c,new THREE.BoxGeometry(2.6,0.45,1.1),CM2,[0,0.22,0],[1,1,1],[0,0,0],0.015);part(c,new THREE.BoxGeometry(2.4,0.2,1.0),CM,[0,0.52,0.02],[1,1,1],[0,0,0],0.015);part(c,new THREE.BoxGeometry(2.6,1.0,0.3),CM,[0,0.85,-0.45],[1,1,1],[0,0,0],0.015);for(const s2 of [-1,1])part(c,new THREE.BoxGeometry(0.3,0.75,1.1),CM2,[s2*1.3,0.55,0],[1,1,1],[0,0,0],0.015);
  const k=bean(c,0,0,1,0,0.62);k.position.y=0.46;L.userData.kid=k;
  const lp=new THREE.Group();lp.position.set(-2.6,0,-0.8);L.add(lp);part(lp,cap(0.04,1.6),toon(0x2A2A35),[0,0.9,0]);part(lp,new THREE.CylinderGeometry(0.25,0.4,0.45,20,1,true),basic(0xFFE7A0,{side:THREE.DoubleSide}),[0,1.9,0],[1,1,1],[0,0,0],0)}return KID}
// clipboard prop
mkProp('clip',p=>{part(p,new THREE.BoxGeometry(0.34,0.46,0.03),toon(0x9A6A3B),[0,0,0],[1,1,1],[0,0,0],0.006);part(p,new THREE.BoxGeometry(0.28,0.36,0.01),toon(0xFFFFFF),[0,-0.02,0.02],[1,1,1],[0,0,0],0);part(p,new THREE.BoxGeometry(0.12,0.05,0.04),toon(0xBFC3CC),[0,0.22,0.02],[1,1,1],[0,0,0],0.004)});
function meter(x,y,v,lab){panel(x,y,820,260,'rgba(12,10,30,0.9)','#FF3DA6',34);txt(lab,x,y-80,46,{fill:'#FF3DA6',sw:10});const w=680,x0=x-w/2;const gr=g.createLinearGradient(x0,0,x0+w,0);gr.addColorStop(0,'#5BE37A');gr.addColorStop(0.5,'#FFD23F');gr.addColorStop(1,'#FF4A4A');g.fillStyle=gr;rr(x0,y-10,w,60,30);g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke();
  const px=x0+w*clamp(v);g.fillStyle='#fff';g.beginPath();g.moveTo(px,y-14);g.lineTo(px-22,y-52);g.lineTo(px+22,y-52);g.closePath();g.fill();g.stroke();txt('CALM',x0+60,y+90,34,{fill:'#5BE37A',sw:8});txt('HYPER!',x0+w-70,y+90,34,{fill:'#FF4A4A',sw:8})}
function graph(x,y,k){panel(x,y,760,460,'rgba(12,10,30,0.9)','#FFD23F',34);txt('HYPER LEVEL',x,y-180,46,{fill:'#FFD23F',sw:10});const base=y+150;g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(x-300,base);g.lineTo(x+300,base);g.stroke();
  for(const [dx,c,l] of [[-140,'#FF3DA6','SUGAR'],[140,'#3FB8FF','FAKE']]){const h=170*k;g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=7;rr(x+dx-80,base-h,160,h,14);g.fill();g.stroke();txt(l,x+dx,base+40,38,{fill:c,sw:8})}}
const P0=[0.7,2.6,6.6],L0=[0,1.45,0.1];
function openScene(t){putGuy(PT.S,0,0,-0.65,0);const b=Math.sin(t*2*PI/(TT/12));guy.pose({armL:[0.55+0.06*b,0.5],armR:[0.55-0.06*b,0.5],bendL:0.5,bendR:0.5,mouth:'grin',blink:BLINK(t),jump:0.03*Math.abs(b),headRoll:0.06*Math.sin(t*2*PI/(TT/6)),look:0.2,lookY:-0.4})}
window.render=function(t){g.clearRect(0,0,W,H);holder.visible=true;hideProps();if(KID)KID.visible=false;
  if(t<CU.c1){openScene(t);ptShot(mix(P0,[0.6,2.5,6.0],ease(seg(t,0.3,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('IS A',W/2,170,90,{sw:20});txt('SUGAR RUSH',W/2,300,150,{fill:'#FF8FE0',sw:30});txt('ACTUALLY REAL?',W/2,430,96,{fill:'#FFD23F',sw:22});g.restore()}
  else if(t<CU.c2){putGuy(LB.S,2.0,0,0.9,-0.5);LB.kids.forEach(k=>k.visible=false);props.clip.visible=true;props.clip.position.set(0.32,1.25,0.45);props.clip.rotation.set(-0.5,0,0);
    guy.pose({reachR:[0.32,1.25,0.4],poleR:[-1,-0.5,0.2],armL:[0.3,0],mouth:'smile',blink:BLINK(t),look:-0.5,lookY:-0.5,headPitch:0.15});
    lbShot(mix([3.0,2.9,9.4],[2.7,2.8,8.6],seg(t,CU.c1,CU.c2)),[0.7,1.5,0]);flash(t,CU.c1,0.15);pill('SCIENCE TIME',W/2,360,62,'#7CF26B','#111',t,2.5,CU.c2);comic('HMM...',W*0.75,760,86,t,3.0,{life:0.9,rot:0.1,fill:'#fff'})}
  else if(t<CU.c3){HAT.visible=true;LB.kids.forEach((k,i)=>{k.visible=i<2;k.position.y=0.02*Math.abs(Math.sin(t*5+i));k.userData.hd.rotation.y=0.3*Math.sin(t*2+i)});putGuy(LB.S,3.0,0,-0.6,-0.6);guy.pose(idle(t,{look:-0.5}));if(t<CU.c3)holder.visible=false;
    lbShot(mix([0,4.4,10.4],[0,4.2,9.6],seg(t,CU.c2,CU.c3)),[0,1.3,-0.6]);flash(t,CU.c2,0.15);
    const hid=t>7.1;const pa=proj(new THREE.Vector3(-0.8,2.15,0.1),LB.cam),pb=proj(new THREE.Vector3(0.8,2.15,0.1),LB.cam);
    if(!hid){pill('SUGAR',pa[0],pa[1],50,'#FF3DA6','#fff',t,4.4,7.1);pill('SUGAR-FREE',pb[0],pb[1],50,'#3FB8FF','#111',t,5.6,7.1)}else{pill('?',pa[0],pa[1],60,'#FFD23F','#111',t,7.1,CU.c3);pill('?',pb[0],pb[1],60,'#FFD23F','#111',t,7.15,CU.c3);comic('WHO KNOWS?',W/2,700,90,t,7.3,{life:1.1,rot:-0.06,fill:'#FFD23F'})}
    pill('NOBODY KNEW WHICH',W/2,1640,60,'#FFD23F','#111',t,6.95,CU.c3)}
  else if(t<CU.c4){const S=scene('stage');setBG('pink');putGuy(S.S,0,0,0,0);const sh=t>9.7;guy.pose({armL:[sh?1.3:0.4,0.3],armR:[sh?1.3:0.4,0.3],bendL:0.3,bendR:0.3,mouth:sh?'o':'smile',mouthSize:1,wide:sh,blink:!sh&&BLINK(t)});
    S.shot(mix([0,1.6,8.6],[0,1.5,7.6],seg(t,CU.c3,CU.c4)),[0,2.3,0]);flash(t,CU.c3,0.15);
    graph(W/2,330,easeOut(seg(t,8.9,9.7)));if(t>9.7){const a=pop(t,9.75);g.save();g.translate(W/2,660);g.rotate(-0.06);g.scale(a,a);panel(0,0,700,130,'#5BE37A','#111',22);txt('NO DIFFERENCE',0,4,76,{fill:'#111',stroke:0});g.restore()}
    comic('WHAT?!',W*0.78,1150,96,t,10.4,{life:0.8,rot:0.12,fill:'#FFD23F'})}
  else if(t<CU.c5){const R=scene('stage');setBG('room');
    const K=roomKid(R);K.visible=true;K.userData.kid.userData.hd.rotation.y=0.15*Math.sin(t*1.3);HAT.visible=true;
    putGuy(R.S,1.15,0,0.5,-0.5);props.clip.visible=true;props.clip.position.set(0.32,1.25,0.45);props.clip.rotation.set(-0.5,0,0);guy.pose({reachR:[0.32,1.25,0.4],poleR:[-1,-0.5,0.2],armL:[0.3,0],mouth:'smile',blink:BLINK(t),look:-0.6,headYaw:-0.35});
    R.shot(mix([0.6,2.6,9.8],[0.5,2.5,8.8],seg(t,CU.c4,CU.c5)),[0.35,1.2,0]);flash(t,CU.c4,0.15);
    const free=t>14.8;pill(free?'(ACTUALLY SUGAR-FREE)':'"HE HAD SUGAR!"',W/2,380,free?52:62,free?'#3FB8FF':'#FF3DA6',free?'#111':'#fff',t,free?14.8:12.8,free?CU.c5:14.8);
    if(free){const a=pop(t,15.4);g.save();g.translate(W*0.3,620);g.rotate(-0.15);g.scale(a,a);panel(0,0,420,110,'rgba(0,0,0,0)','#E23B3B',18);txt('NO SUGAR',0,4,70,{fill:'#E23B3B',sw:10});g.restore()}
    comic('PSST...',W*0.78,700,80,t,12.1,{life:0.8,rot:0.1,fill:'#fff'})}
  else if(t<CU.c6){const R=scene('stage');setBG('room');const K=roomKid(R);K.visible=true;K.userData.kid.userData.hd.rotation.y=0;
    putGuy(R.S,1.15,0,0.5,-0.5);props.clip.visible=true;props.clip.position.set(0.32,1.25,0.45);props.clip.rotation.set(-0.5,0,0);const sc=Math.sin(t*14);guy.pose({reachR:[0.32,1.25,0.4],poleR:[-1,-0.5,0.2],reachL:[0.25+0.04*sc,1.3,0.48],poleL:[1,-0.5,0.2],mouth:'teeth',blink:false,wide:true,look:-0.6,headYaw:-0.35});
    R.shot([-0.2,2.0,10.2],[0.3,1.4,0]);flash(t,CU.c5,0.15);meter(W/2,400,lerp(0.12,0.97,easeOut(seg(t,16.8,17.8))),"PARENT'S RATING");
    pill('KID: TOTALLY CALM',W/2,1640,58,'#5BE37A','#111',t,17.2,CU.c6);comic('SCRIBBLE',W*0.42,720,80,t,17.0,{life:0.9,rot:0.1,fill:'#FFD23F'})}
  else{const tt=t-TT;openScene(tt);HAT.visible=true;const k=ease(seg(t,CU.c6,TT-0.08));ptShot(mix([2.6,3.0,7.4],P0,k),L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
