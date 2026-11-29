// ===== Why do Christmas lights always tangle in the box? (wildcard / Christmas) =====
const TT=20.3;
const CU={c1:3.1,c2:5.85,c3:8.0,c4:12.2,c5:15.95,c6:18.6};
guy.outfit({beanie:1});
// green knit scarf (original accessory)
{const sc=new THREE.Group();guy.up.add(sc);part(sc,new THREE.TorusGeometry(0.27,0.07,10,28),toon(0x2E9E5B),[0,1.6,0.02],[1,1,0.9],[PI/2,0,0],0.01);part(sc,new THREE.BoxGeometry(0.13,0.42,0.06),toon(0x2E9E5B),[0.14,1.38,0.33],[1,1,1],[0.15,0,0.1],0.008);for(let k=0;k<3;k++)part(sc,new THREE.BoxGeometry(0.135,0.04,0.065),toon(0xE23B3B),[0.14,1.5-k*0.12,0.33+0.02],[1,1,1],[0.15,0,0.1],0)}
const BULB=[0xFF3D3D,0x3DFF7A,0xFFD23F,0x3FB8FF,0xFF8FE0];
// ---------- light strand builder (tube + bulbs), rebuildable ----------
function strand(parent,nb=18,rad=0.025){const o={g:new THREE.Group(),mesh:null,bulbs:[]};parent.add(o.g);const wm=toon(0x1E5A2E);
  o.mesh=new THREE.Mesh(new THREE.BufferGeometry(),wm);o.g.add(o.mesh);for(let i=0;i<nb;i++){const b=part(o.g,SPH,basic(BULB[i%5]),[0,0,0],[0.06,0.085,0.06],[0,0,0],0);o.bulbs.push(b)}
  o.set=(pts,t=0)=>{const cv=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));o.mesh.geometry.dispose();o.mesh.geometry=new THREE.TubeGeometry(cv,Math.max(60,pts.length*6),rad,6,false);
    o.bulbs.forEach((b,i)=>{const u=(i+0.5)/o.bulbs.length;b.position.copy(cv.getPointAt(u));const on=((i+Math.floor(t*4))%3)!==0;b.material.color.set(on?BULB[i%5]:0x333333)})};return o}
// tangled ball points
function ballPts(n,R,seed){const p=[];for(let i=0;i<n;i++){const a=hash(i*3.1+seed)*PI*2,b=Math.acos(2*hash(i*5.7+seed)-1),r=R*(0.6+0.4*hash(i*7.3+seed));p.push([r*Math.sin(b)*Math.cos(a),r*Math.cos(b),r*Math.sin(b)*Math.sin(a)])}return p}
// coil (neat loops) points in a box, along x
function coilPts(n,R,len){const p=[];for(let i=0;i<n;i++){const u=i/(n-1),a=u*PI*2*4;p.push([-len/2+u*len,R*Math.cos(a),R*Math.sin(a)])}return p}
function mixPts(A,B,k){return A.map((a,i)=>a.map((v,j)=>lerp(v,B[i][j],k)))}
// ---------- living room ----------
const LR={S:new THREE.Scene()};lights(LR.S);LR.cam=new THREE.PerspectiveCamera(36,W/H,0.1,200);
{const S=LR.S;S.children.filter(c=>c.isLight).forEach(l=>l.intensity*=0.85);part(S,new THREE.PlaneGeometry(40,40),toon(0x8C5E36),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.CircleGeometry(2.6,40),toon(0xB8323A),[0,0.01,0.6],[1.3,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(40,12),toon(0x2C5F55),[0,6,-3.5],[1,1,1],[0,0,0],0);for(let i=-12;i<12;i++)part(S,new THREE.PlaneGeometry(0.12,12),toon(0x27544B),[i*0.8,6,-3.49],[1,1,1],[0,0,0],0);
  // window (night, snow)
  const wt=canvasTex(320,400);{const c=wt.ctx;const gr=c.createLinearGradient(0,0,0,400);gr.addColorStop(0,'#0B1238');gr.addColorStop(1,'#3A3A7A');c.fillStyle=gr;c.fillRect(0,0,320,400);c.fillStyle='#fff';for(let i=0;i<70;i++){c.beginPath();c.arc(hash(i)*320,hash(i*3)*400,2+hash(i*5)*3,0,7);c.fill()}c.fillStyle='#F4F8FF';c.fillRect(0,350,320,50);c.fillStyle='#FFF2A8';c.beginPath();c.arc(250,70,30,0,7);c.fill()}
  part(S,new THREE.PlaneGeometry(1.8,2.3),new THREE.MeshBasicMaterial({map:wt.tx}),[-2.6,3.0,-3.47],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(2.0,0.12,0.15),toon(0xFFFFFF),[-2.6,1.82,-3.4],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.08,2.3,0.1),toon(0xFFFFFF),[-2.6,3.0,-3.43],[1,1,1],[0,0,0],0);
  // tree
  const tr=new THREE.Group();tr.position.set(2.5,0,-2.0);S.add(tr);LR.tree=tr;part(tr,cap(0.15,0.6),toon(0x6B4426),[0,0.3,0]);for(let k=0;k<4;k++)part(tr,new THREE.ConeGeometry(1.35-k*0.28,1.3,14),toon(0x2E7D4F),[0,0.9+k*0.75,0],[1,1,1],[0,k*0.4,0],0.015);
  part(tr,new THREE.OctahedronGeometry(0.22,0),basic(0xFFD23F),[0,4.05,0],[1,1.3,0.5],[0,0,0],0);LR.orn=[];for(let i=0;i<22;i++){const y=0.8+hash(i*3)*2.6,rr2=(1.35-((y-0.9)/0.75)*0.28)*0.8*(1-((y-0.6)%0.75)/1.3)+0.1,a=i*2.4;LR.orn.push(part(tr,SPH,basic(BULB[i%5]),[Math.cos(a)*rr2,y,Math.sin(a)*rr2],[0.07,0.07,0.07],[0,0,0],0))}
  for(const [x,z,c] of [[2.0,-0.9,0xE23B3B],[3.0,-1.0,0x3FB8FF],[2.6,-0.5,0xFFD23F]]){const gb=new THREE.Group();gb.position.set(x,0,z);S.add(gb);part(gb,new THREE.BoxGeometry(0.5,0.4,0.5),toon(c),[0,0.2,0],[1,1,1],[0,0.3,0],0.01);part(gb,new THREE.BoxGeometry(0.52,0.42,0.08),toon(0xFFFFFF),[0,0.2,0],[1,1,1],[0,0.3,0],0)}
  // cardboard box (open)
  const bx=new THREE.Group();bx.position.set(-0.9,0,0.7);S.add(bx);LR.box=bx;const CB=new THREE.MeshToonMaterial({color:0xC99A5B,gradientMap:GM,side:THREE.DoubleSide});
  part(bx,new THREE.PlaneGeometry(1.2,0.9),CB,[0,0.02,0],[1,1,1],[-PI/2,0,0],0);for(const [p,r2,w] of [[[0,0.35,0.45],[0,0,0],1.2],[[0,0.35,-0.45],[0,0,0],1.2],[[0.6,0.35,0],[0,PI/2,0],0.9],[[-0.6,0.35,0],[0,PI/2,0],0.9]])part(bx,new THREE.PlaneGeometry(w,0.7),CB,p,[1,1,1],r2,0);
  part(bx,new THREE.PlaneGeometry(1.2,0.45),CB,[0,0.72,0.62],[1,1,1],[-1.0,0,0],0);part(bx,new THREE.PlaneGeometry(1.2,0.45),CB,[0,0.72,-0.62],[1,1,1],[1.0,0,0],0);
  LR.ball=strand(bx,22,0.022);LR.ball.g.position.set(0,0.75,0);LR.ballP=ballPts(40,0.42,3)}
function lrShot(p,l){LR.cam.position.set(...p);LR.cam.lookAt(...l);setBG('room');r.setClearColor(0,0);r.render(LR.S,LR.cam)}
// ---------- lab: spinning box ----------
const LB={S:new THREE.Scene()};lights(LB.S);LB.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);
{const S=LB.S;part(S,new THREE.PlaneGeometry(40,40),toon(0xDDE3EA),[0,0,0],[1,1,1],[-PI/2,0,0],0);for(let i=-10;i<10;i++){part(S,new THREE.PlaneGeometry(0.04,40),toon(0xC4CCD6),[i*1.2,0.005,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(40,0.04),toon(0xC4CCD6),[0,0.005,i*1.2],[1,1,1],[-PI/2,0,0],0)}
  part(S,new THREE.PlaneGeometry(40,12),toon(0x3E5C8A),[0,6,-3.5],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(40,0.2,0.1),basic(0x3FF0FF),[0,3.6,-3.45],[1,1,1],[0,0,0],0);
  const mc=new THREE.Group();mc.position.set(0.6,0,-0.4);S.add(mc);part(mc,new THREE.BoxGeometry(2.2,1.0,1.4),toon(0x2A2A35),[0,0.5,0],[1,1,1],[0,0,0],0.02);part(mc,new THREE.BoxGeometry(0.15,1.6,0.15),toon(0x9AA3B5),[-1.0,1.6,0],[1,1,1],[0,0,0],0.01);part(mc,new THREE.BoxGeometry(0.15,1.6,0.15),toon(0x9AA3B5),[1.0,1.6,0],[1,1,1],[0,0,0],0.01);
  for(let k=0;k<3;k++)part(mc,SPH,basic([0xFF3D3D,0x3DFF7A,0xFFD23F][k]),[-0.6+k*0.3,0.75,0.71],[0.07,0.07,0.03],[0,0,0],0);
  const sp=new THREE.Group();sp.position.set(0,1.85,0);mc.add(sp);LB.spin=sp;part(sp,cap(0.05,0.5),toon(0x9AA3B5),[0,0,0],[1,1,1],[0,0,PI/2]);
  const cube=new THREE.Group();sp.add(cube);LB.cube=cube;part(cube,new THREE.BoxGeometry(1.3,1.3,1.3),new THREE.MeshBasicMaterial({color:0xBFEFFF,transparent:true,opacity:0.22,depthWrite:false}),[0,0,0],[1,1,1],[0,0,0],0);
  const E=new THREE.EdgesGeometry(new THREE.BoxGeometry(1.3,1.3,1.3));cube.add(new THREE.LineSegments(E,new THREE.LineBasicMaterial({color:0x1B1B26})));
  LB.str=strand(cube,10,0.03);LB.coil=coilPts(36,0.32,1.0);LB.knot=ballPts(36,0.45,11)}
function lbShot(p,l){LB.cam.position.set(...p);LB.cam.lookAt(...l);setBG('blue');r.setClearColor(0,0);r.render(LB.S,LB.cam)}
// ---------- table with 3 strings ----------
const TB={S:new THREE.Scene()};lights(TB.S);TB.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);
{const S=TB.S;part(S,new THREE.PlaneGeometry(40,40),toon(0x6A4A8C),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.BoxGeometry(4.2,0.14,1.6),toon(0xF4EBD9),[0,1.0,0.9],[1,1,1],[0,0,0],0.012);for(const [x,z] of [[-1.9,0.3],[1.9,0.3],[-1.9,1.5],[1.9,1.5]])part(S,cap(0.06,0.9),toon(0x888899),[x,0.5,z]);
  TB.s=[strand(S,3,0.03),strand(S,7,0.03),strand(S,14,0.03)];
  TB.s[0].g.position.set(-1.15,1.12,1.0);TB.s[1].g.position.set(0,1.12,1.0);TB.s[2].g.position.set(1.15,1.3,1.0)}
function tbShot(p,l){TB.cam.position.set(...p);TB.cam.lookAt(...l);setBG('neon');r.setClearColor(0,0);r.render(TB.S,TB.cam)}
// ---------- pro tip: cardboard winder ----------
const PT={S:new THREE.Scene()};lights(PT.S);PT.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);
{const S=PT.S;part(S,new THREE.PlaneGeometry(40,40),toon(0x2C5F55),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.BoxGeometry(3.0,0.14,1.6),toon(0x8C5E36),[0,1.0,0.9],[1,1,1],[0,0,0],0.012);for(const [x,z] of [[-1.3,0.3],[1.3,0.3],[-1.3,1.5],[1.3,1.5]])part(S,cap(0.06,0.9),toon(0x5A3B24),[x,0.5,z]);
  const cd=new THREE.Group();cd.position.set(0.5,1.55,1.0);S.add(cd);PT.card=cd;part(cd,new THREE.BoxGeometry(0.9,0.6,0.03),toon(0xC99A5B),[0,0,0],[1,1,1],[0,0,0],0.008);
  PT.wrap=strand(cd,16,0.022);PT.tail=strand(S,6,0.022)}
function ptShot(p,l){PT.cam.position.set(...p);PT.cam.lookAt(...l);setBG('linear-gradient(#1B3A33,#2C5F55)');r.setClearColor(0,0);r.render(PT.S,PT.cam)}
function wrapPts(k){const p=[];const n=Math.max(3,Math.round(3+k*140));for(let i=0;i<n;i++){const u=i/140,a=u*PI*2*7;p.push([-0.4+u*0.8,0.315*Math.max(-1,Math.min(1,1.5*Math.cos(a))),0.03*Math.sin(a)])}return p}
// ---------- 2D ----------
function knotGraph(x,y,k){panel(x,y,880,520,'rgba(10,12,30,0.9)','#FFD23F');txt('CHANCE OF A KNOT',x,y-210,46,{fill:'#FFD23F',sw:10});
  const x0=x-360,y0=y+170,w=720,h=320;g.save();g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(x0,y0-h);g.lineTo(x0,y0);g.lineTo(x0+w,y0);g.stroke();
  g.setLineDash([14,12]);g.strokeStyle='rgba(255,255,255,0.5)';g.lineWidth=4;g.beginPath();g.moveTo(x0,y0-h*0.5/0.6);g.lineTo(x0+w,y0-h*0.5/0.6);g.stroke();g.setLineDash([]);
  g.strokeStyle='#FF3D7F';g.lineWidth=12;g.lineCap='round';g.beginPath();const n=Math.floor(60*k);for(let i=0;i<=n;i++){const u=i/60,v=0.5*(1-Math.exp(-u*4.2))*(u<0.12?u/0.12*0.4:1);const px=x0+u*w,py=y0-h*v/0.6;i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke();g.restore();
  txt('50%',x0-50,y0-h*0.5/0.6,34,{fill:'#fff',sw:8});txt('STRING LENGTH →',x+40,y0+40,34,{fill:'#fff',sw:8})}
function weaveDiagram(x,y,t,k){panel(x,y,900,560,'rgba(10,12,30,0.9)','#3FF0FF');txt('HOW IT TIES ITSELF',x,y-220,46,{fill:'#3FF0FF',sw:10});
  g.save();g.lineCap='round';const cx=[x-230,x-80,x+70,x+220];
  for(const c of cx){g.strokeStyle='#111';g.lineWidth=26;g.beginPath();g.ellipse(c,y+20,90,130,0,0,7);g.stroke();g.strokeStyle='#2E9E5B';g.lineWidth=14;g.stroke()}
  // the loose end weaving over/under
  const pts=[];const N=80;for(let i=0;i<=N;i++){const u=i/N;const px=x+330-u*640,py=y+20+Math.sin(u*PI*4)*85;pts.push([px,py])}
  const m=Math.floor(N*k);g.strokeStyle='#111';g.lineWidth=26;g.beginPath();pts.slice(0,m+1).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.strokeStyle='#FFD23F';g.lineWidth=14;g.stroke();
  // redraw coil segments on top for "under" crossings
  for(let i=0;i<4;i++){if(m<(i*0.25+0.12)*N)continue;if(i%2===0){g.strokeStyle='#111';g.lineWidth=26;g.beginPath();g.ellipse(cx[3-i],y+20,90,130,0,-0.5,0.5);g.stroke();g.strokeStyle='#2E9E5B';g.lineWidth=14;g.stroke()}}
  if(m>0){const p=pts[m];g.fillStyle=BULB_C[Math.floor(t*4)%3];g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.ellipse(p[0],p[1],22,30,0,0,7);g.fill();g.stroke()}g.restore();
  txt('OVER',x-230,y+200,34,{fill:'#fff',sw:8});txt('UNDER',x-80,y+200,34,{fill:'#fff',sw:8});txt('OVER',x+70,y+200,34,{fill:'#fff',sw:8});txt('UNDER',x+220,y+200,34,{fill:'#fff',sw:8})}
const BULB_C=['#FF3D3D','#3DFF7A','#FFD23F'];
function stopwatch(x,y,R,sec,col='#FFD23F'){g.save();g.translate(x,y);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=12;g.fillRect(-18,-R-40,36,30);g.strokeRect(-18,-R-40,36,30);g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();
  g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.arc(0,0,R*0.85,-PI/2,-PI/2+2*PI*(Math.min(sec,10)/10));g.closePath();g.fill();g.restore();txt(sec.toFixed(1)+' s',x,y+R+56,R*0.62,{fill:col,sw:12})}
// ---------- scenes ----------
const P0=[-0.3,3.1,10.0],L0=[0.0,1.5,0.0];
function openScene(t){putGuy(LR.S,0.6,0,0.6,-0.35);const sw=Math.sin(t*2*PI/(TT/7));
  guy.pose({armL:[2.5,-0.5],armR:[2.5,-0.5],bendL:1.7,bendR:1.7,mouth:'o',mouthSize:0.8,blink:BLINK(t),headYaw:-0.35+0.08*sw,headPitch:0.25,tilt:0.03*sw,look:-0.4,lookY:-0.5});
  LR.ball.g.rotation.y=2*PI*(t/TT);LR.ball.set(LR.ballP,t);LR.orn.forEach((o,i)=>o.material.color.set(((i+Math.floor(((t%TT)+TT)%TT*3))%4)?BULB[i%5]:0x333333))}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();
  if(t<CU.c1){openScene(t);lrShot(mix(P0,[-0.2,3.0,9.3],ease(seg(t,0.2,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('WHY DO',W/2,200,90,{sw:18});txt('CHRISTMAS LIGHTS',W/2,320,96,{fill:'#FF5A5A',sw:20});txt('ALWAYS',W/2,430,90,{sw:18});txt('TANGLE?',W/2,560,150,{fill:'#7CF26B',sw:28});g.restore();
    comic('UGH!',W*0.75,900,100,t,1.6,{life:1.0,rot:0.1,fill:'#FFD23F'})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(LB.S,-1.6,0,0.6,0.5);guy.pose({armL:[0.4,0],armR:[2.2,-0.9],bendR:0.6,mouth:'smile',blink:BLINK(t),look:0.5,headYaw:0.3});
    LB.spin.rotation.x=u*5;LB.str.set(mixPts(LB.coil,LB.knot,0.15*seg(t,4.0,5.85)),t);
    lbShot(mix([-1.4,2.8,10.5],[-1.2,2.7,9.7],seg(t,CU.c1,CU.c2)),[-0.4,1.6,0]);flash(t,CU.c1,0.15);
    pill('SPINNING BOX TEST',W/2,1640,62,'#3FF0FF','#111',t,4.0,CU.c2);comic('WHIRR',W*0.72,700,90,t,4.9,{life:0.9,rot:0.1,fill:'#3FF0FF'})}
  else if(t<CU.c3){const u=t-CU.c2;LB.spin.rotation.x=(t-CU.c1)*5;const k=easeOut(seg(t,5.95,7.4));LB.str.set(mixPts(LB.coil,LB.knot,0.15+0.85*k),t);putGuy(LB.S,-1.6,0,0.6,0.5);guy.pose({armL:[0.3,0],armR:[0.3,0],mouth:'o',mouthSize:0.8,wide:true,blink:false});
    lbShot(mix([0.9,2.5,3.6],[0.8,2.3,3.0],seg(t,CU.c2,CU.c3)),[0.6,1.85,-0.4]);flash(t,CU.c2,0.15);
    stopwatch(W*0.8,440,100,lerp(0,10,seg(t,5.9,7.6)));if(t>6.5){const s=pop(t,6.5);g.save();g.translate(W*0.26,440);g.rotate(-0.1);g.scale(s,s);panel(0,0,340,120,'#FF3D7F','#111',24);txt('KNOT!',0,4,76,{fill:'#fff',stroke:0});g.restore()}
    pill('IN SECONDS',W/2,1640,70,'#FFD23F','#111',t,7.0,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;TB.s[0].set([[-0.35,0,0],[0,0.02,0.05],[0.35,0,0]],t);TB.s[1].set([[-0.6,0,0.1],[-0.3,0,-0.15],[0,0,0.12],[0.3,0,-0.1],[0.6,0,0.08]],t);TB.s[2].set(ballPts(30,0.32,21),t);TB.s[2].g.rotation.y=u*0.8;
    putGuy(TB.S,0,0,-0.4,0);guy.pose({armL:[1.0,-0.9],armR:[1.0,-0.9],bendL:0.5,bendR:0.5,mouth:t>10.3?'teeth':'smile',teethGap:0.4,blink:BLINK(t),look:Math.sin(t*1.5)*0.6,lookY:-0.4});
    tbShot(mix([0,3.4,10.0],[0,3.3,9.2],seg(t,CU.c3,CU.c4)),[0,2.1,0.6]);flash(t,CU.c3,0.15);
    knotGraph(W/2,400,seg(t,8.3,10.6));pill('SHORT',W*0.22,1640,54,'#5BE37A','#111',t,8.3,CU.c4);pill('LONG = KNOTS',W*0.68,1640,54,'#FF3D7F','#fff',t,9.0,CU.c4);
    comic('HALF!',W*0.78,860,110,t,10.4,{life:1.0,rot:0.1,fill:'#FFD23F'})}
  else if(t<CU.c5){const u=t-CU.c4;openScene(t);putGuy(LR.S,0.6,0,0.6,-0.1);guy.pose({armL:[0.3,0],armR:[0.3,0],mouth:'o',mouthSize:1.0,wide:true,blink:false,look:0,lookY:0.6,headPitch:-0.1});
    lrShot(mix([0.4,2.6,8.4],[0.5,2.5,7.6],seg(t,CU.c4,CU.c5)),[0.4,1.9,0.6]);flash(t,CU.c4,0.15);
    weaveDiagram(W/2,520,t,seg(t,12.6,15.2));comic('SNEAKY',W*0.72,1130,96,t,14.9,{life:0.9,rot:0.1,fill:'#3FF0FF'})}
  else if(t<CU.c6){const u=t-CU.c5;const k=seg(t,16.5,18.4);PT.card.rotation.x=k*PI*6;PT.wrap.set(wrapPts(k),t);PT.wrap.g.visible=k>0.02;
    PT.tail.set([[0.08,1.55,1.0],[-0.4,1.3,1.2],[-0.9,1.12,1.0],[-1.2,1.12,0.8]],t);
    putGuy(PT.S,-0.6,0,-0.3,0.3);const up=t>16.9;guy.pose(up?{armR:[2.6,-0.2],bendR:1.2,armL:[0.4,0],mouth:'grin',blink:BLINK(t),curlR:1}:{armL:[0.9,-0.8],armR:[0.9,-0.8],bendL:0.6,bendR:0.6,mouth:'smile',blink:BLINK(t)});
    ptShot(mix([0.2,2.9,8.2],[0.1,2.7,7.4],seg(t,CU.c5,CU.c6)),[-0.1,1.6,0.4]);flash(t,CU.c5,0.15);
    pill('PRO TIP',W/2,330,80,'#FFD23F','#111',t,16.1,CU.c6);pill('WRAP ON CARDBOARD',W/2,1640,60,'#5BE37A','#111',t,17.0,CU.c6);
    if(t>17.7){const s=pop(t,17.7);g.save();g.translate(W*0.8,520);g.scale(s,s);check(0,0,1.6);g.restore()}comic('NO MORE KNOTS',W*0.5,1120,80,t,17.8,{life:0.8,rot:-0.06,fill:'#7CF26B'})}
  else{const tt=t-TT;openScene(tt);lrShot(mix([0.4,3.4,11.8],P0,ease(seg(t,CU.c6,TT-0.1))),L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
