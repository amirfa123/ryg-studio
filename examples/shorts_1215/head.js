// ===== What should you do if you hit your head hard playing sports? (useful scenario, #concussion) =====
const TT=17.2;
const CU={c1:3.26,c2:5.04,c3:8.96,c4:11.56,c5:14.33,c6:16.2};
guy.outfit({});
function sideP(p,l){if(location.hash!='#side')return p;const dx=p[0]-l[0],dz=p[2]-l[2];return [l[0]+dz,p[1],l[2]-dx]}
// ---------- soccer field ----------
function makeBall(){const b=new THREE.Group();part(b,SPH,toon(0xFAFAFA),[0,0,0],[0.17,0.17,0.17],[0,0,0],0.008);for(let i=0;i<12;i++){const ph=Math.acos(1-2*(i+0.5)/12),th=i*2.4;const d=V(Math.sin(ph)*Math.cos(th),Math.cos(ph),Math.sin(ph)*Math.sin(th)).multiplyScalar(0.155);part(b,SPH,toon(0x1E1E26),[d.x,d.y,d.z],[0.05,0.05,0.05],[0,0,0],0)}return b}
const FD=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  for(let i=-8;i<8;i++)part(S,new THREE.PlaneGeometry(3,80),toon(i%2?0x4CAF50:0x5CBF5E),[i*3+1.5,0,-10],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(40,0.1),basic(0xFFFFFF),[0,0.01,-3],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.RingGeometry(2.9,3.0,48),basic(0xFFFFFF),[0,0.01,-6],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(0.1,40),basic(0xFFFFFF),[-6.5,0.01,-8],[1,1,1],[-PI/2,0,0],0);
  // goal
  const gl=new THREE.Group();gl.position.set(5.5,0,-9);S.add(gl);const GW=toon(0xFFFFFF);for(const x of [-2,2])part(gl,cap(0.06,2.1),GW,[x,1.05,0]);part(gl,cap(0.06,4),GW,[0,2.1,0],[1,1,1],[0,0,PI/2]);
  part(gl,new THREE.BoxGeometry(4,2.1,1.4),new THREE.MeshBasicMaterial({color:0xFFFFFF,wireframe:true,transparent:true,opacity:0.35}),[0,1.05,-0.7],[1,1,1],[0,0,0],0);
  // stands
  for(let k=0;k<4;k++)part(S,new THREE.BoxGeometry(60,0.8,1.2),toon([0x2F5DA8,0x3E7FB0,0x2F5DA8,0x3E7FB0][k]),[0,0.4+k*0.8,-20-k*1.2],[1,1,1],[0,0,0],0);
  for(let i=0;i<220;i++){const k=i%4;part(S,SPH,toon([0xFF6A5A,0xFFD23F,0xFFFFFF,0x5BE37A,0xB59CFF][i%5]),[(hash(i*3.3)-0.5)*56,0.95+k*0.8,-19.8-k*1.2],[0.18,0.22,0.18],[0,0,0],0)}
  // sideline bench + cooler
  const bn=new THREE.Group();bn.position.set(-8.4,0,-2);bn.rotation.y=PI/2;S.add(bn);o.bench=bn;part(bn,new THREE.BoxGeometry(3,0.1,0.5),toon(0xE0574F),[0,0.5,0],[1,1,1],[0,0,0],0.01);part(bn,new THREE.BoxGeometry(3,0.6,0.08),toon(0xE0574F),[0,0.85,-0.26],[1,1,1],[0,0,0],0.01);for(const x of [-1.3,1.3])part(bn,new THREE.BoxGeometry(0.08,0.5,0.45),toon(0x333344),[x,0.25,0],[1,1,1],[0,0,0],0.006);
  part(bn,new THREE.BoxGeometry(3.4,0.08,1.4),toon(0xCFD6E6),[0,2.2,0.3],[1,1,1],[-0.12,0,0],0.01);for(const x of [-1.6,1.6])part(bn,cap(0.04,2.2),toon(0x8A8FA0),[x,1.1,-0.35]);
  const cool=new THREE.Group();cool.position.set(1.0,0,0.6);bn.add(cool);part(cool,new THREE.CylinderGeometry(0.28,0.26,0.6,20),toon(0xFF8A3D),[0,0.3,0],[1,1,1],[0,0,0],0.01);part(cool,new THREE.CylinderGeometry(0.3,0.3,0.08,20),toon(0xFFFFFF),[0,0.63,0],[1,1,1],[0,0,0],0.008);
  const clip=new THREE.Group();clip.position.set(-0.9,0.56,0.05);bn.add(clip);part(clip,new THREE.BoxGeometry(0.32,0.02,0.42),toon(0x9C6B3E),[0,0,0],[1,1,1],[0,0,0],0.004);part(clip,new THREE.BoxGeometry(0.28,0.022,0.36),toon(0xFFFFFF),[0,0.002,0.02],[1,1,1],[0,0,0],0);
  o.ball=makeBall();S.add(o.ball);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);o.shot=(p,l)=>{o.cam.position.set(...sideP(p,l));o.cam.lookAt(...l);setBG('linear-gradient(#5DB8FF 0%,#A8DEFF 50%,#E6F6FF 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- clinic ----------
const CN=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(30,30),toon(0xDCE3EA),[0,0,0],[1,1,1],[-PI/2,0,0],0);for(let i=-8;i<8;i++)part(S,new THREE.PlaneGeometry(0.03,30),toon(0xC4CDD8),[i*0.6,0.003,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(30,10),toon(0x9FD3E6),[0,5,-2.2],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(30,1.1),toon(0x6BB5CF),[0,0.55,-2.19],[1,1,1],[0,0,0],0);
  const ec=canvasTex(256,360);{const c=ec.ctx;c.fillStyle='#fff';c.fillRect(0,0,256,360);c.fillStyle='#111';c.textAlign='center';[['E',120],['F P',70],['T O Z',48],['L P E D',34],['P E C F D',24]].forEach(([s2,sz],i)=>{c.font=`900 ${sz}px Inter`;c.fillText(s2,128,60+i*70)});ec.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(0.9,1.26),new THREE.MeshBasicMaterial({map:ec.tx}),[-1.7,2.4,-2.18],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(0.9,0.9,0.06),toon(0xFFFFFF),[1.8,2.6,-2.17],[1,1,1],[0,0,0],0.008);part(S,new THREE.BoxGeometry(0.5,0.14,0.07),basic(0xE84B3C),[1.8,2.6,-2.13],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(0.14,0.5,0.07),basic(0xE84B3C),[1.8,2.6,-2.13],[1,1,1],[0,0,0],0);
  const tb=new THREE.Group();tb.position.set(0,0,-0.6);S.add(tb);o.table=tb;part(tb,new THREE.BoxGeometry(2.2,0.55,0.9),toon(0x5D6B7A),[0,0.35,0],[1,1,1],[0,0,0],0.012);part(tb,new THREE.BoxGeometry(2.2,0.14,0.92),toon(0x3E7FB0),[0,0.69,0],[1,1,1],[0,0,0],0.012);part(tb,new THREE.BoxGeometry(0.9,0.02,0.94),toon(0xFFFFFF),[0,0.77,0],[1,1,1],[0,0,0],0);
  part(tb,new THREE.BoxGeometry(0.7,0.25,0.9),toon(0x3E7FB0),[-0.85,0.85,0],[1,1,1],[0,0,-0.35],0.01);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...sideP(p,l));o.cam.lookAt(...l);setBG('room');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function titleD(a){if(a<=0)return;g.save();g.globalAlpha=a;txt('WHAT SHOULD YOU DO IF YOU',W/2,190,58,{sw:14});txt('HIT YOUR HEAD',W/2,300,118,{fill:YEL,sw:24});txt('PLAYING SPORTS?',W/2,420,92,{fill:'#fff',sw:20});g.restore()}
function brainIcon(x,y,s,t,warn){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FF9EC2';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();for(const [cx,cy,rr2] of [[-50,-20,60],[10,-45,62],[60,-10,55],[30,35,50],[-35,30,52]])g.moveTo(cx+rr2,cy),g.arc(cx,cy,rr2,0,7);g.fill();g.stroke();
  g.strokeStyle='#D65A8A';g.lineWidth=6;for(const [a1,b1,c1,d1] of [[-70,-20,-20,-40],[0,-50,20,-10],[40,20,70,-10],[-40,30,0,10]]){g.beginPath();g.moveTo(a1,b1);g.quadraticCurveTo((a1+c1)/2,b1-30,c1,d1);g.stroke()}
  if(warn){const k=0.85+0.15*Math.sin(t*8);g.translate(80,-80);g.scale(k,k);g.fillStyle=YEL;g.beginPath();g.moveTo(0,-50);g.lineTo(48,36);g.lineTo(-48,36);g.closePath();g.fill();g.stroke();txt('!',0,6,60,{fill:'#111',stroke:0})}g.restore()}
// ---------- staging ----------
const HEADP=[0,2.02,0.05];
function ballAt(tt){if(tt<0){const k=-tt;return [HEADP[0]-3.2*k,HEADP[1]+1.6*k-2.2*k*k,HEADP[2]+0.6*k]}return [HEADP[0]+2.4*tt,HEADP[1]+2.6*tt-4.9*tt*tt,HEADP[2]+0.8*tt]}
const OC=[0.9,1.75,6.6],OL=[0.2,1.62,0];
function openShot(tt){putGuy(FD.S,0,0,0,0.2);const hit=tt>=0;const k=hit?seg(tt,0,0.25):0;
  if(hit){holder.rotation.z=-0.1*Math.sin(Math.min(1,tt/0.3)*PI)*(1-seg(tt,0.3,1));P(tt,{expr:'confused',headRoll:0.22*Math.sin(tt*5),headYaw:0.15*Math.sin(tt*3),armL:[0.6,0.4],armR:[0.6,-0.4],bendL:0.8,bendR:0.8,curlL:0.5,curlR:0.5,legR:[-0.2,0.1,0],look:0.3*Math.sin(tt*6)})}
  else P(tt,{expr:'determined',armL:[0.45,0.2],armR:[0.45,-0.2],bendL:0.9,bendR:0.9,curlL:0.7,curlR:0.7,legL:[0.25,0.25,0],legR:[-0.15,0.2,0],jump:0.03*Math.abs(Math.sin(tt*7)),headYaw:-0.35,look:-0.6});
  FD.ball.visible=true;FD.ball.position.set(...ballAt(tt));FD.ball.rotation.set(tt*9,tt*5,0);FD.shot(OC,OL);
  if(hit&&tt<2.6){const p=proj(V(0,2.35,0.1),FD.cam);stars(p[0],p[1],tt,5,95)}}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);FD.ball.visible=false;
  if(t<CU.c1){openShot(t);titleD(1-seg(t,CU.c1-0.25,CU.c1));comic('BONK!',W*0.66,700,110,t,0.0,{life:0.9,rot:0.12,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;const sh=seg(u,0,0.9),go=seg(u,0.9,1.78);const x=lerp(0,2.2,go);putGuy(FD.S,x,0,0.4,go>0?PI/2-0.3:0.3);
    if(go<=0)P(t,{expr:'determined',headYaw:0.6*Math.sin(u*28)*(1-sh*0.3),armL:[0.5,0.3],armR:[0.5,-0.3],bendL:1.2,bendR:1.2,curlL:1,curlR:1,headRoll:0.15*Math.sin(u*28)});
    else P(t,{...run(t),expr:'happy',curlL:1,curlR:1});
    FD.ball.visible=true;FD.ball.position.set(3.4,0.17,0.6);FD.shot([x-1.4,1.6,6.6],[x+0.2,1.25,0.4]);flash(t,CU.c1,0.15);
    if(go<=0)comic('SHAKE SHAKE',W*0.5,620,80,t,CU.c1+0.1,{life:0.8,fill:'#fff'});
    if(u>0.95){pill("DON'T SHAKE IT OFF",W/2,240,70,RED,'#fff',t,CU.c1+0.95,CU.c2);bigX(W/2,760,0.6,t,CU.c1+1.05)}}
  else if(t<CU.c3){const u=t-CU.c2;FD.bench.visible=true;
    const wb=FD.bench.localToWorld(V(-0.1,0,0.05));putGuy(FD.S,wb.x,0.24,wb.z,PI/2);P(t,{...SIT,expr:u<1.4?'sad':'relieved',armL:[0.5,0.25],armR:[0.5,-0.25],bendL:1.3,bendR:1.3,curlL:0.6,curlR:0.6,headPitch:u<1.4?0.25:0.05,headYaw:0.15*Math.sin(t*1.2)});
    FD.shot(mix([-2.6,1.9,0.8],[-3.0,1.8,0.2],ease(seg(u,0,3.9))),[-8.0,1.15,-2.1]);flash(t,CU.c2,0.15);
    step(1,'STOP PLAYING','WHEN IN DOUBT, SIT IT OUT',t,CU.c2+0.1,CU.c3,GRN);comic('PHEW',W*0.72,980,70,t,CU.c2+2.6,{life:0.9,rot:0.1,fill:'#fff'})}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(FD.S,-7.0,0,-0.2,PI/2-0.45);
    P(t,{expr:u<1.2?'determined':'happy',armR:[2.5,-0.2],bendR:0.35,curlR:0,armL:[0.5,0.3],bendL:1.2,curlL:0.6,mouth:Math.sin(t*14)>0?'o':'smile',mouthSize:0.7,headYaw:-0.25});
    FD.shot(mix([-1.6,2.0,4.6],[-2.0,1.95,4.0],ease(seg(u,0,2.6))),[-7.0,1.45,-0.6]);flash(t,CU.c3,0.15);
    step(2,'TELL YOUR COACH','OR A PARENT',t,CU.c3+0.1,CU.c4,BLU);
    if(u>0.5)chatBubble(W*0.93,500,1.35*pop(t,CU.c3+0.5),'I hit my head!',true);if(u>1.4)chatBubble(W*0.05,620,1.35*pop(t,CU.c3+1.4),"Sit out. Get checked!",false);
    comic('*TWEET*',W*0.72,980,62,t,CU.c3+1.3,{life:0.6,rot:-0.1,fill:'#fff'})}
  else if(t<CU.c5){const u=t-CU.c4;const tp=CN.table.localToWorld(V(0.15,0,0.2));putGuy(CN.S,tp.x,0.5,tp.z,0.15);
    P(t,{...SIT,expr:u<1.4?'thinking':'happy',armL:[0.35,0.4],armR:[0.35,-0.4],bendL:0.6,bendR:0.6,curlL:0.7,curlR:0.7,legL:[1.45+0.2*Math.sin(t*4),1.2,0],legR:[1.45-0.2*Math.sin(t*4),1.2,0],lookY:0.2,look:0.3*Math.sin(t*2)});
    CN.shot(mix([1.2,1.8,6.4],[0.9,1.7,5.6],ease(seg(u,0,2.8))),[0.1,1.4,-0.4]);flash(t,CU.c4,0.15);
    step(3,'SEE A DOCTOR','BEFORE YOU PLAY AGAIN',t,CU.c4+0.1,CU.c5,PUR);
    if(u>1.7){const k=pop(t,CU.c4+1.7);g.save();g.translate(W*0.74,760);g.rotate(-0.15);g.scale(k,k);g.strokeStyle=GRN;g.lineWidth=12;rr(-170,-60,340,120,20);g.stroke();txt('CHECKED',0,4,64,{fill:GRN,sw:10});g.restore()}}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(FD.S,0.6,0,0.5,-0.25);
    P(t,{expr:u<0.9?'smug':'shocked',armL:u<0.9?[2.6,0.4]:[0.8,0.4],armR:u<0.9?[2.6,-0.4]:[0.8,-0.4],bendL:u<0.9?1.8:1.0,bendR:u<0.9?1.8:1.0,curlL:1,curlR:1,wide:u>=0.9,jump:u<0.9?0.02*Math.sin(t*6):0});
    FD.shot(mix([2.2,1.6,6.2],[2.0,1.6,5.4],ease(seg(u,0,1.9))),[0.6,1.35,0.3]);flash(t,CU.c5,0.15);
    pill('FEELING FINE ≠ BEING FINE',W/2,230,58,YEL,'#111',t,CU.c5+0.05,CU.c6);brainIcon(W*0.8,470,pop(t,CU.c5+0.3)*1.1,t,u>0.9);
    if(u>0.9){g.save();g.globalAlpha=fade(t,CU.c5+0.9,CU.c6);panel(W/2,1720,900,150,'rgba(10,12,25,0.92)',RED,30);txt('WORSE HEADACHE? VOMITING? CONFUSED?',W/2,1690,34,{fill:'#fff',stroke:0});txt('CALL 911',W/2,1745,46,{fill:RED,stroke:0});g.restore()}}
  else{openShot(t-TT);flash(t,CU.c6,0.15);titleD(seg(t,TT-0.7,TT-0.4))}
  vignette();captions(t)};
