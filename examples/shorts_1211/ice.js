// ===== What should you do if you start slipping on ice? (useful scenario, winter) =====
const TT=19.65;
const CU={c1:2.79,c2:6.11,c3:8.9,c4:12.3,c5:15.35,c6:17.89};
guy.outfit({beanie:1,capColor:0xFF3DA6});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- snowy town street (sidewalk along x at z=0) ----------
BUILD.street=()=>{const S=new THREE.Scene();const h=new THREE.HemisphereLight(0xCFE4FF,0x445566,1.4),d=new THREE.DirectionalLight(0xFFE6C8,2.0);d.position.set(-3,6,5);S.add(h,d);S.fog=new THREE.Fog(0x2A3260,18,60);const o={S};
  part(S,new THREE.PlaneGeometry(300,200),toon(0xE9F1FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.BoxGeometry(200,0.06,2.4),toon(0x9AA6BC),[0,0.03,0],[1,1,1],[0,0,0],0);
  for(let i=-40;i<40;i++)part(S,new THREE.PlaneGeometry(0.04,2.4),basic(0x7C879C),[i*1.2,0.065,0],[1,1,1],[-PI/2,0,0],0);
  // shiny ice patches
  o.ice=[];for(const [x,w] of [[-3,3.2],[2.2,2.6],[7,3.0],[-9,2.5],[12,2.8]]){const m=basic(0xBFEFFF,{transparent:true,opacity:0.85});o.ice.push(m);part(S,new THREE.CircleGeometry(1,32),m,[x,0.07,0.1],[w/2,0.9,1],[-PI/2,0,0],0);
    for(let k=0;k<3;k++)part(S,new THREE.PlaneGeometry(0.7,0.05),basic(0xFFFFFF),[x-0.6+k*0.5,0.075,-0.3+k*0.25],[1,1,1],[-PI/2,0,0.5],0)}
  // snowbanks
  for(let i=-30;i<30;i++){part(S,SPH,toon(0xF6FAFF),[i*1.6+hash(i)*0.6,0,-1.75-hash(i*3)*0.3],[1.1,0.45+hash(i*5)*0.25,0.6],[0,0,0],0);part(S,SPH,toon(0xF6FAFF),[i*1.7+hash(i*2)*0.6,0,2.0+hash(i*7)*0.3],[1.0,0.35+hash(i*9)*0.2,0.55],[0,0,0],0)}
  // houses with lit windows + snowy roofs
  const pal=[0xC0504D,0x4F81BD,0x9BBB59,0x8064A2,0xF79646,0x2EA5A0];
  for(let i=-8;i<9;i++){const hs=new THREE.Group();hs.position.set(i*5.4,0,-6.5-hash(i*3)*1.2);S.add(hs);const w=4.2,hh=3+hash(i)*1.2;part(hs,new THREE.BoxGeometry(w,hh,3),toon(pal[(i+8)%6]),[0,hh/2,0],[1,1,1],[0,0,0],0.02);
    for(const s of [-1,1])part(hs,new THREE.BoxGeometry(w+0.5,0.25,2.0),toon(0xF8FBFF),[0,hh+0.6,s*0.75],[1,1,1],[s*0.65,0,0],0.01);
    for(const x of [-1.2,1.2])part(hs,new THREE.PlaneGeometry(0.8,0.75),basic(0xFFD27A),[x,hh*0.55,1.51],[1,1,1],[0,0,0],0);part(hs,new THREE.PlaneGeometry(0.8,1.5),toon(0x3A2418),[0,0.75,1.51],[1,1,1],[0,0,0],0)}
  // lampposts
  for(let k=-10;k<10;k++){const lp=new THREE.Group();lp.position.set(k*6+2.5,0,-1.5);S.add(lp);part(lp,cap(0.05,3.4),toon(0x222233),[0,1.75,0]);part(lp,SPH,basic(0xFFE7A0),[0,3.55,0],[0.22,0.22,0.22],[0,0,0],0)}
  for(let i=0;i<40;i++)snowTree(S,(hash(i*2.3)-0.5)*80,-11-hash(i*3.7)*12,1.0+hash(i*5)*0.8);
  o.snow=makeSnow(S,700,18);o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,200);
  o.shot=(p,l,t)=>{o.snow.set(t,0.6,0.2,p[0],p[2]);o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#0E1440 0%,#2B2A6B 45%,#6A4A8C 80%,#B07AA0 100%)');r.render(o.S,o.cam)};return o};
const ST=scene('street');
// ---------- fall helper: order YXZ so x = backward/forward fall, z = side fall in the guy's own frame ----------
function place(x,z,ry,fx=0,fz=0,lift=0){putGuy(ST.S,x,lift,z,ry);holder.rotation.order='YXZ';holder.rotation.set(fx,ry,fz)}
const wob=t=>Math.sin(t*7)*0.5+Math.sin(t*11.3)*0.3;
// ---------- 2D ----------
function step(n,l1,c,t,t0,t1){if(t<t0||t>t1)return;const k=pop(t,t0)*(1-seg(t,t1-0.15,t1));g.save();g.translate(W/2,300);g.scale(k,k);txt(n,-0,-70,70,{fill:c,sw:16});txt(l1,0,20,84,{fill:'#fff',sw:18});g.restore()}
function penguin(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.rotate(0.12*Math.sin(t*8));g.strokeStyle='#111';g.lineWidth=8;g.fillStyle='#22283A';g.beginPath();g.ellipse(0,0,80,115,0,0,7);g.fill();g.stroke();g.fillStyle='#F4F7FF';g.beginPath();g.ellipse(0,20,55,88,0,0,7);g.fill();
  g.fillStyle='#fff';for(const s2 of [-1,1]){g.beginPath();g.arc(s2*22,-62,13,0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(s2*22,-60,6,0,7);g.fill();g.fillStyle='#fff'}
  g.fillStyle=ORG;g.beginPath();g.moveTo(-14,-42);g.lineTo(14,-42);g.lineTo(0,-24);g.closePath();g.fill();g.stroke();
  for(const s2 of [-1,1]){g.save();g.translate(s2*78,0);g.rotate(s2*(0.7+0.15*Math.sin(t*8)));g.fillStyle='#22283A';g.beginPath();g.ellipse(0,20,20,60,0,0,7);g.fill();g.stroke();g.restore();
    g.fillStyle=ORG;g.beginPath();g.ellipse(s2*38,118,32,14,s2*0.5,0,7);g.fill();g.stroke()}g.restore()}
function feetDia(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,560,460,'rgba(10,16,40,0.9)',CYAN,36);txt('TOP VIEW',0,-185,40,{fill:CYAN,stroke:0});
  const k=(t*1.6)%1;for(let i=0;i<4;i++){const yy=140-i*95-k*95;if(yy<-150)continue;const sd=i%2?1:-1;g.save();g.translate(sd*55,yy);g.rotate(sd*0.45);g.fillStyle='#FF8A3D';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.ellipse(0,0,26,46,0,0,7);g.fill();g.stroke();g.restore()}
  arrow(200,150,200,-120,GRN,18);txt('SMALL',200,175,34,{fill:GRN,sw:8});g.restore()}
function wristPanel(x,y,s,t,t0){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(s*k,s*k);panel(0,0,520,420,'rgba(255,248,232,0.97)','#111',36);
  g.strokeStyle='#111';g.lineWidth=10;g.fillStyle='#FFCC2E';g.save();g.rotate(-0.5);rr(-210,-40,300,80,40);g.fill();g.stroke();g.beginPath();g.arc(110,0,60,0,7);g.fill();g.stroke();
  for(let i=0;i<4;i++){g.beginPath();rr(150,-50+i*28,70,22,11);g.fill();g.stroke()}g.restore();
  g.strokeStyle=RED;g.lineWidth=8;g.beginPath();g.moveTo(40,-80);g.lineTo(60,-40);g.lineTo(30,-20);g.lineTo(55,15);g.stroke();
  txt('OUCH',-120,140,70,{fill:RED,sw:14});cross(150,120,2.2);g.restore()}
// ---------- staging ----------
const O_CAM=[-0.6,2.0,8.8],O_LOOK=[0,1.25,0];
function openShot(tt){const w=wob(tt);place(0,0.1,0.15,0,0.06*w);ST.ice[0].opacity=0.85;
  P(tt,{expr:'scared',mouth:'o',wide:true,armL:[1.25+0.25*w,0.1],armR:[1.25-0.25*w,-0.1],bendL:0.5,bendR:0.5,curlL:0.1,curlR:0.1,legL:[0.25*w,0.15,0,-0.15-0.1*w],legR:[-0.25*w,0.15,0,0.15-0.1*w],headRoll:-0.08*w,headYaw:0.1*w});
  ST.shot(mix(O_CAM,[-0.4,1.9,8.0],ease(seg(tt,0,CU.c1))),O_LOOK,tt)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();holder.rotation.set(0,0,0);guy.root.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT DO YOU DO IF',W/2,210,72,{sw:16});txt('YOU START',W/2,310,100,{fill:'#fff',sw:20});txt('SLIPPING?!',W/2,440,140,{fill:CYAN,sw:28});g.restore();
    comic('WOAH WOAH',W*0.72,1120,80,t,1.0,{life:1.3,rot:0.1,fill:YEL})}
  else if(t<CU.c2){const v=t-CU.c1;const fallT=1.75;const walkPh=Math.min(v,fallT);const x=-5.6+walkPh*2.2;
    if(v<fallT){const s=Math.sin(v*8);place(x,0.1,PI/2);P(t,{expr:v<1.0?'smug':'happy',mouth:'grin',legL:[0.75*s,0.6*Math.max(0,-s),0],legR:[-0.75*s,0.6*Math.max(0,s),0],armL:[0.15,-0.1],armR:[0.15,-0.1],bendL:0.3,bendR:0.3,curlL:1,curlR:1,jump:0.07*Math.abs(Math.cos(v*8)),headPitch:-0.1})}
    else{const f=ease(seg(v,fallT,fallT+0.5));place(x+0.6*f,0.1,PI/2,-1.45*f,0,0.55*f+0.12*Math.sin(PI*clamp(f)));
      P(t,{expr:f<0.6?'shocked':'panic',mouth:'o',mouthSize:1.2,wide:true,legL:[1.3*f,0.2,0],legR:[0.9*f,0.4,0],armL:[1.6,0.6],armR:[1.6,0.6],bendL:0.6,bendR:0.6,curlL:0,curlR:0})}
    {const cx=x-0.35*ease(seg(v,fallT,fallT+0.6));ST.shot([cx+0.3,2.0,9.6],[cx,1.0,0],t)};flash(t,CU.c1,0.15);
    pill('WRONG WAY: BIG STEPS',W/2,300,56,RED,'#fff',t,CU.c1+0.05,CU.c1+fallT+0.2);
    if(v<fallT)comic('HANDS IN POCKETS',W*0.5,560,56,t,CU.c1+0.5,{life:1.1,rot:-0.05,fill:ORG});
    comic('WHOOPS!',W*0.5,520,130,t,CU.c1+fallT+0.15,{life:1.2,rot:-0.1,fill:YEL});if(v>fallT+0.6){const s=pop(t,CU.c1+fallT+0.6);g.save();g.translate(W*0.78,820);g.scale(s,s);cross(0,0,2.6);g.restore()}}
  else if(t<CU.c3){const v=t-CU.c2;const s=Math.sin(v*14);const x=-1.2+v*0.55;place(x,0.1,0.75);
    P(t,{expr:v<1.0?'determined':'happy',mouth:'smile',legL:[0.18*s,0.25,0,-0.18],legR:[-0.18*s,0.25,0,0.18],armL:[1.0,0.15],armR:[1.0,0.15],bendL:0.45,bendR:0.45,curlL:0.1,curlR:0.1,tilt:0.08*s,jump:0.015*Math.abs(s),headRoll:-0.05*s});
    ST.shot(mix([4.4,2.1,8.6],[4.8,2.0,7.8],ease(seg(v,0,2.8))),[x-0.2,1.15,0],t);flash(t,CU.c2,0.15);
    penguin(W*0.84,1190,0.6*pop(t,CU.c2+0.2),t);pill('PENGUIN MODE',W/2,260,70,CYAN,'#111',t,CU.c2+0.1,CU.c2+1.5);
    step('1.','SHORT, FLAT STEPS',YEL,t,CU.c2+1.5,CU.c3)}
  else if(t<CU.c4){const v=t-CU.c3;const s=Math.sin(v*14);const x=0.4+v*0.5;place(x,0.1,PI/2);
    P(t,{expr:'determined',mouth:'smile',legL:[0.18*s,0.25,0,-0.2],legR:[-0.18*s,0.25,0,0.2],armL:[1.05,0.1],armR:[1.05,0.1],bendL:0.4,bendR:0.4,curlL:v>2.0?0.05:0.2,curlR:v>2.0?0.05:0.2,tilt:0.07*s,jump:0.015*Math.abs(s)});
    ST.shot([x+5.2,1.5,9.6],[x-0.1,0.9,0],t);flash(t,CU.c3,0.15);
    if(v<1.25){feetDia(W*0.76,1020,0.6*pop(t,CU.c3+0.1),t);step('2.','FEET POINTED OUT',YEL,t,CU.c3+0.05,CU.c3+1.25)}
    else if(v<2.0)step('3.','ARMS OUT',CYAN,t,CU.c3+1.25,CU.c3+2.0);else step('4.','HANDS OUT OF POCKETS',GRN,t,CU.c3+2.0,CU.c4);
    if(v>2.0)comic('BALANCE!',W*0.5,1120,90,t,CU.c3+2.3,{life:1.0,rot:0.06,fill:YEL})}
  else if(t<CU.c5){const v=t-CU.c4;const f=ease(seg(v,0.3,3.0));place(3,0.1,0,0,-1.25*f,0.55*f);
    P(t,{expr:v<0.6?'shocked':'determined',mouth:v<0.6?'o':'teeth',wide:v<0.6,headPitch:v>1.1?0.45:0,legL:[0.3+0.5*seg(v,2.0,2.6),0.4+1.0*seg(v,2.0,2.6),0],legR:[0.6+0.5*seg(v,2.0,2.6),0.5+1.0*seg(v,2.0,2.6),0],armL:[0.8,0.6],armR:[0.6,0.8],bendL:1.4,bendR:1.4,curlL:0.6,curlR:0.6});
    ST.shot([3.5+0.9*f,1.8,8.8],[3.3+0.9*f,0.9,0],t);flash(t,CU.c4,0.15);
    pill('SLOW-MO',W*0.22,230,52,'#fff','#111',t,CU.c4+0.1,CU.c5);
    if(v<1.1)comic('SLIP!',W*0.62,700,120,t,CU.c4+0.15,{life:0.9,rot:0.1,fill:YEL});
    step('1.','TUCK YOUR CHIN',YEL,t,CU.c4+1.1,CU.c4+2.05);step('2.','BEND YOUR KNEES',CYAN,t,CU.c4+2.05,CU.c5)}
  else if(t<CU.c6){const v=t-CU.c5;place(3,0.1,0,0,-PI/2,0.55);
    P(t,{expr:v<1.2?'relieved':'happy',mouth:'smile',headPitch:0.35,headRoll:0.25,legL:[0.9,1.3,0],legR:[1.1,1.4,0],armL:[0.9,0.7],armR:[0.4,0.6],bendL:1.6,bendR:1.5,curlL:0.6,curlR:0.6});
    ST.shot([4.6,2.9,8.8],[4.3,0.6,0],t);flash(t,CU.c5,0.15);
    step('3.','LAND ON YOUR SIDE',GRN,t,CU.c5+0.05,CU.c6);
    if(v>1.0)wristPanel(W*0.5,600,0.7,t,CU.c5+1.1);if(v>1.1)txtA('NOT YOUR WRISTS',W/2,790,58,seg(v,1.2,1.4),{fill:RED,sw:12});
    comic('PLOP',W*0.25,760,90,t,CU.c5+0.1,{life:0.8,rot:-0.1,fill:'#fff'})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
