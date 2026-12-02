// ===== Could a sandworm as big as Dune's really exist? (pop culture / what-if) =====
const TT=19.8;
const CU={c1:3.33,c2:6.67,c3:9.07,c4:13.3,c5:15.1,c6:18.0};
guy.outfit({snapback:0,chain:0,shades:1,bandana:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- desert scene ----------
const D={S:new THREE.Scene()};lights(D.S);D.S.fog=new THREE.Fog(0xF2B27A,40,260);D.cam=new THREE.PerspectiveCamera(30,W/H,0.1,600);
const DSKY='linear-gradient(#3A1C5E 0%,#C2457A 35%,#FF8A5B 62%,#FFC27A 85%,#FFE0A8 100%)';
D.shot=(p,l,fov=30)=>{D.cam.fov=fov;D.cam.updateProjectionMatrix();D.cam.position.set(...p);D.cam.lookAt(...l);setBG(DSKY);r.setClearColor(0,0);r.render(D.S,D.cam)};
const SAND=toon(0xE9B56A),SAND2=toon(0xD9A055);
part(D.S,new THREE.PlaneGeometry(1200,1200),SAND,[0,0,0],[1,1,1],[-PI/2,0,0],0);
for(let i=0;i<40;i++){const x=(hash(i*3.1)-0.5)*400,z=-30-hash(i*7.3)*300;part(D.S,SPH,i%2?SAND:SAND2,[x,-2,z],[20+hash(i)*30,6+hash(i*2)*10,14+hash(i*5)*20],[0,hash(i)*3,0],0.03)}
for(let i=0;i<60;i++)part(D.S,new THREE.PlaneGeometry(2.4+hash(i)*3,0.08),basic(0xF7D49A),[(hash(i*2.3)-0.5)*40,0.02,(hash(i*4.1)-0.5)*30],[1,1,1],[-PI/2,0,hash(i)*0.3],0);
for(let i=0;i<8;i++)part(D.S,SPH,toon(0x9A6A4A),[(hash(i*9.1)-0.5)*30,0.2,-4-hash(i*3.3)*20],[0.6+hash(i),0.4+hash(i*2)*0.5,0.6],[0,i,0],0.02);
// sun disk (far)
part(D.S,new THREE.CircleGeometry(30,40),basic(0xFFE7A0),[60,70,-450],[1,1,1],[0,0,0],0);
// sand mound (travelling ripple)
const MOUND=part(D.S,SPH,SAND2,[0,0,0],[1.6,0.5,2.2],[0,0,0],0.02);
// ---------- worm ----------
const WG=new THREE.Group();D.S.add(WG);const NS=46;const WSEG=[];
const WM=toon(0xC98A4B),WB=toon(0x9C6436);
for(let i=0;i<NS;i++){const m=part(WG,SPH,i%3==0?WB:WM,[0,0,0],[1,1,1],[0,0,0],0.012);WSEG.push(m)}
const HEAD=new THREE.Group();WG.add(HEAD);
part(HEAD,new THREE.CylinderGeometry(1.0,1.08,0.4,32),WB,[0,0,0],[1,1,1],[PI/2,0,0],0.012);
part(HEAD,new THREE.CircleGeometry(0.78,32),basic(0x2A0E14),[0,0,0.21],[1,1,1],[0,0,0],0);
for(let k=0;k<16;k++){const a=k/16*PI*2;part(HEAD,new THREE.ConeGeometry(0.07,0.26,6),toon(0xFFF4DC),[Math.cos(a)*0.66,Math.sin(a)*0.66,0.24],[1,1,1],[0,0,a-PI/2],0.004)}
// worm along a path fn(s) s in [0,1] -> [x,y,z], radius R; head at s=1 facing path tangent
function wormPath(fn,R,taper=0.35){const v=new THREE.Vector3(),v2=new THREE.Vector3();for(let i=0;i<NS;i++){const s=i/(NS-1);const p=fn(s);const rr=R*(taper+(1-taper)*Math.min(1,Math.sin(PI*Math.min(s,0.98)*0.5+0.0)*1.2));WSEG[i].position.set(...p);WSEG[i].scale.setScalar(rr*(1+0.04*Math.sin(i*1.7)))}
  const a=fn(1),b=fn(0.985);HEAD.position.set(...a);v.set(...a);v2.set(a[0]*2-b[0],a[1]*2-b[1],a[2]*2-b[2]);HEAD.lookAt(v2);HEAD.scale.setScalar(R*1.05);WG.visible=true}
// ---------- grass scene (real earthworm) ----------
const G2={S:new THREE.Scene()};lights(G2.S);G2.cam=new THREE.PerspectiveCamera(30,W/H,0.1,300);
G2.shot=(p,l)=>{G2.cam.position.set(...p);G2.cam.lookAt(...l);setBG('linear-gradient(#4FB8FF,#9BDCFF 55%,#E9F7FF)');r.setClearColor(0,0);r.render(G2.S,G2.cam)};
part(G2.S,new THREE.PlaneGeometry(300,300),toon(0x6DBE4B),[0,0,0],[1,1,1],[-PI/2,0,0],0);
for(let i=0;i<160;i++){const x=(hash(i*2.1)-0.5)*30,z=-2-hash(i*4.3)*30;part(G2.S,new THREE.ConeGeometry(0.06,0.4,4),toon(i%2?0x58A83A:0x7FD05A),[x,0.2,z],[1,1,1],[0,0,0],0)}
for(let i=0;i<6;i++){const tr=new THREE.Group();tr.position.set(-14+i*6+hash(i)*2,0,-16-hash(i*3)*8);G2.S.add(tr);part(tr,cap(0.3,3.5),toon(0xD8D0C0),[0,2,0]);for(let k=0;k<4;k++)part(tr,SPH,toon(k%2?0x5E8F4A:0x77A85A),[Math.cos(k*1.7)*1.3,4.4+0.4*hash(k+i),Math.sin(k*1.7)*0.9],[1.6,1.0,1.4],[0,0,0],0.015)}
const EW=new THREE.Group();G2.S.add(EW);const EWS=[];for(let i=0;i<60;i++){const m=part(EW,SPH,toon(i%5==0?0xB86A62:0xD58A7A),[0,0,0],[1,1,1],[0,0,0],0.006);EWS.push(m)}
part(EW,SPH,toon(0xE8A090),[0,0,0],[0.07,0.07,0.07],[0,0,0],0.004);
const TAPE=new THREE.Group();G2.S.add(TAPE);{part(TAPE,new THREE.BoxGeometry(3.0,0.012,0.12),toon(0xFFD23F),[1.5,0.006,0],[1,1,1],[0,0,0],0);for(let k=0;k<=30;k++)part(TAPE,new THREE.BoxGeometry(0.012,0.014,k%10==0?0.12:0.06),basic(0x111111),[k*0.1,0.008,k%10==0?0:-0.03],[1,1,1],[0,0,0],0)}
TAPE.position.set(-2.0,0.01,0.75);
function earthworm(t){for(let i=0;i<60;i++){const s=i/59;const x=-2.0+s*3.0,z=0.45+0.08*Math.sin(s*9+t*3);EWS[i].position.set(x,0.045,z);EWS[i].scale.setScalar(0.045*(0.7+0.3*Math.sin(PI*s)))}}
// ---------- 2D ----------
function whaleIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#3E7BD6';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.moveTo(-50,0);g.quadraticCurveTo(-40,-26,10,-22);g.quadraticCurveTo(48,-18,52,4);g.quadraticCurveTo(30,18,-10,16);g.quadraticCurveTo(-40,14,-50,0);g.closePath();g.fill();g.stroke();
  g.beginPath();g.moveTo(-48,0);g.lineTo(-70,-16);g.lineTo(-66,0);g.lineTo(-70,14);g.closePath();g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(32,-6,3.5,0,7);g.fill();g.restore()}
function wormBar(x,y,w,k){g.save();g.translate(x,y);const L=w*k;g.fillStyle='#C98A4B';g.strokeStyle='#111';g.lineWidth=8;rr(-w/2,-34,Math.max(70,L),68,34);g.fill();g.stroke();g.fillStyle='#9C6436';for(let i=1;i<14;i++){const xx=-w/2+i*w/14;if(xx<-w/2+L-30)g.fillRect(xx,-30,10,60)}
  g.fillStyle='#2A0E14';g.beginPath();g.arc(-w/2+Math.max(70,L)-34,0,22,0,7);g.fill();g.restore()}
function cubeIso(x,y,s,col){g.save();g.translate(x,y);g.lineWidth=5;g.strokeStyle='#111';const a=s,b=s*0.5;
  g.fillStyle=col;g.beginPath();g.moveTo(0,-b);g.lineTo(a*0.87,-b-b);g.lineTo(0,-3*b);g.lineTo(-a*0.87,-b-b);g.closePath();g.fill();g.stroke();
  g.fillStyle=shade(col,-30);g.beginPath();g.moveTo(-a*0.87,-2*b);g.lineTo(0,-b);g.lineTo(0,b);g.lineTo(-a*0.87,0);g.closePath();g.fill();g.stroke();
  g.fillStyle=shade(col,-55);g.beginPath();g.moveTo(a*0.87,-2*b);g.lineTo(0,-b);g.lineTo(0,b);g.lineTo(a*0.87,0);g.closePath();g.fill();g.stroke();g.restore()}
function shade(hex,d){const n=parseInt(hex.slice(1),16);const c=[n>>16,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,v+d)));return '#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')}
function cubePanel(x,y,u,t){g.save();g.translate(x,y);panel(0,0,900,520,'rgba(10,12,30,0.92)','#FFD23F',44);
  cubeIso(-250,60,60,'#FFD23F');txt('1×',-250,190,60,{sw:12});txt('→',-60,0,100,{fill:'#fff',sw:14});
  const n=Math.floor(8*clamp(u));const S=60;const order=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];
  const pos=([i,j,k])=>[250+(i-j)*S*0.87,60+(i+j)*S*0.5-k*S-S*0.5];
  const draw=order.slice(0,n).map(o=>[o,pos(o)]).sort((A,B)=>(A[0][2]-B[0][2])||((A[0][0]+A[0][1])-(B[0][0]+B[0][1])));for(const [,p] of draw)cubeIso(p[0],p[1],S,'#FF8A5B');
  if(n>0)txt(n+'×',250,190,60,{fill:'#FF8A5B',sw:12});txt('SIZE ×2',-250,-190,52,{sw:10});txt('WEIGHT ×8',250,-190,52,{fill:'#FF8A5B',sw:10});g.restore()}
function musclePanel(x,y,u){g.save();g.translate(x,y);panel(0,0,900,460,'rgba(10,12,30,0.92)','#FF4A4A',44);
  txt('MUSCLE',-220,-170,50,{fill:'#5BE37A',sw:10});txt('WEIGHT',220,-170,50,{fill:'#FF8A5B',sw:10});
  const n=Math.floor(4*clamp(u*1.6));for(let i=0;i<4;i++){if(i>=n)continue;const xx=-260+(i%2)*80,yy=-40+Math.floor(i/2)*80;g.fillStyle='#5BE37A';g.strokeStyle='#111';g.lineWidth=6;rr(xx-36,yy-36,72,72,12);g.fill();g.stroke()}
  txt('×4',-220,170,70,{fill:'#5BE37A',sw:12});
  const m=Math.floor(8*clamp(u*1.6));for(let i=0;i<8;i++){if(i>=m)continue;const xx=140+(i%4)*55,yy=-50+Math.floor(i/4)*70;g.fillStyle='#FF8A5B';g.strokeStyle='#111';g.lineWidth=6;rr(xx-24,yy-30,48,60,10);g.fill();g.stroke()}
  txt('×8',220,170,70,{fill:'#FF8A5B',sw:12});if(u>0.7)txt('<',0,10,120,{fill:'#FF4A4A',sw:16});g.restore()}
function counter(x,y,v,suf,col){txt(Math.round(v).toLocaleString('en-US')+suf,x,y,120,{fill:col,sw:22})}
// ---------- poses ----------
const P0=[3.6,2.4,9.2],L0=[0,1.6,0];
function moundAt(tt){const a=tt*2*PI/(TT/2);MOUND.visible=true;MOUND.position.set(-3+2.2*Math.cos(a),0,-6+2.0*Math.sin(a));MOUND.rotation.y=-a}
function openPose(tt){WG.visible=false;moundAt(tt);putGuy(D.S,0,0,0,0.35);
  const sh=Math.sin(tt*2*PI/(TT/16));P(tt,{expr:'scared',armL:[0.9,0.5],armR:[0.9,-0.5],bendL:1.6,bendR:1.6,curlL:1,curlR:1,headYaw:-0.5+0.1*Math.sin(tt*2*PI/(TT/4)),jump:0.01*Math.abs(sh),mouth:'o',mouthSize:0.5})}
window.render=function(t){g.clearRect(0,0,W,H);WG.visible=false;MOUND.visible=false;
  if(t<CU.c1){openPose(t);D.shot(mix(P0,[3.0,2.2,7.8],ease(seg(t,0.1,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt("COULD DUNE'S",W/2,200,96,{sw:18});txt('SANDWORM EXIST?',W/2,330,96,{fill:'#FFD23F',sw:24});g.restore();
    comic('RUMBLE...',W*0.3,1130,90,t,1.3,{life:1.4,rot:-0.1,fill:'#FF8A5B'})}
  else if(t<CU.c2){const u=t-CU.c1;const rise=ease(seg(u,0,2.2));
    wormPath(s=>{const x=-22+s*30;const h=(Math.sin(PI*0.85*s)*40-8)*rise+(rise-1)*20;return [x,h,-70]},5);
    const gx=lerp(0,0.6,u/3);putGuy(D.S,gx,0,-2+u*1.4,0.15);P(t,{...run(t),expr:'panic',headYaw:0.1});
    D.shot([0.8,2.2,12+u*1.4],[-1,7+4*rise,-40],34);flash(t,CU.c1,0.15);
    counter(W/2,460,400*easeOut(seg(u,0.4,2.6)),' M','#FFD23F');comic('RUN!!',W*0.72,1150,110,t,CU.c1+0.5,{life:1.1,rot:0.1,fill:'#FF4A4A'})}
  else if(t<CU.c3){const u=t-CU.c2;
    wormPath(s=>{const x=-22+s*30;return [x,Math.sin(PI*0.85*s)*40-8,-70]},5);
    putGuy(D.S,0,0,4,0.6);P(t,{expr:'shocked',armL:[1.2,0.7],armR:[1.2,-0.7],bendL:1.6,bendR:1.6,curlL:0.2,curlR:0.2,headPitch:-0.35,mouth:'o',mouthSize:0.9,wide:true});
    D.shot([4,3,22],[-5,12,-50],40);flash(t,CU.c2,0.15);
    const s=pop(t,CU.c2+0.05);g.save();g.translate(W/2,430);g.scale(s,s);panel(0,0,960,420,'rgba(10,12,30,0.92)','#3E7BD6',44);wormBar(0,-110,820,ease(seg(u,0.1,0.6)));
    const n=Math.floor(13*clamp((u-0.25)/1.2));for(let i=0;i<n;i++){const row=i<7?0:1,col=row?i-7:i;whaleIcon(-345+col*115+row*57,10+row*80,0.95)}if(n>=13)txt('13 BLUE WHALES',0,160,60,{fill:'#7FD3FF',sw:12});g.restore();
    pill('ONE WHALE ≈ 30 M',W/2,1640,60,'#3E7BD6','#fff',t,CU.c2+0.3,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;
    wormPath(s=>[-2.5+s*1.6,0.35+Math.sin(PI*s)*0.9,-1.8],0.35);// small worm arch
    putGuy(D.S,0.45,0,0.2,-0.5);P(t,{expr:u<1.6?'thinking':'excited',armR:[1.5,-0.1],bendR:0.15,curlR:0,armL:[0.4,0.3],bendL:1.0,headYaw:0.35,mouth:'grin'});
    D.shot([0.2,2.7,10.6],[-0.4,1.4,-0.8],30);flash(t,CU.c3,0.15);
    const s=pop(t,CU.c3+0.1);g.save();g.translate(W/2,420);g.scale(s*0.95,s*0.95);cubePanel(0,0,seg(u,1.4,3.2),t);g.restore();
    comic('×8 HEAVIER!',W/2,1180,96,t,CU.c3+3.1,{life:1.1,rot:-0.06,fill:'#FF8A5B'})}
  else if(t<CU.c5){const u=t-CU.c4;const sag=ease(seg(u,0.6,1.3));
    wormPath(s=>{const x=-22+s*30+6*sag*s;const h=Math.sin(PI*0.85*s)*40*(1-sag)+(Math.sin(PI*s)*9+4)*sag-8*(1-sag);return [x,h,-70]},5);
    putGuy(D.S,0,0,4,0.6);P(t,{expr:sag<0.5?'confused':'shocked',armL:[1.2,0.7],armR:[1.2,-0.7],bendL:1.6,bendR:1.6,headPitch:-0.2,mouth:'o',mouthSize:0.8,wide:true,jump:sag>0.9?0.03*Math.abs(Math.sin(t*16)):0});
    const sk=u>1.25&&u<1.6?0.4*Math.sin(t*60):0;D.shot([4+sk,3,22],[-5,lerp(10,5,sag),-50],40);if(u>1.25){const dp=proj(new THREE.Vector3(-6,4,-70),D.cam);g.save();for(let i=0;i<14;i++){const d=u-1.25,a=hash(i*3.3)*PI*2;g.globalAlpha=Math.max(0,0.7-d*0.4);g.fillStyle='#F2D2A0';g.beginPath();g.arc(dp[0]+Math.cos(a)*(120+d*260)*hash(i+1),dp[1]-Math.abs(Math.sin(a))*(60+d*160),60+d*70,0,7);g.fill()}g.restore()}flash(t,CU.c4,0.15);
    const s=pop(t,CU.c4+0.05);g.save();g.translate(W/2,420);g.scale(s*0.95,s*0.95);musclePanel(0,0,seg(u,0,0.9));g.restore();
    comic('CRUNCH!',W/2,1150,130,t,CU.c4+1.25,{life:0.6,rot:0.08,fill:'#FF4A4A'})}
  else if(t<CU.c6){const u=t-CU.c5;earthworm(t);putGuy(G2.S,1.45,0,-0.5,-0.6);
    P(t,{expr:u<1.0?'confused':'happy',armR:[1.3,-0.2],bendR:0.3,curlR:0,armL:[0.4,0.3],bendL:1.0,headPitch:0.35,lookY:-0.4,headYaw:0.3,mouth:u<1.0?'o':'grin',mouthSize:0.4});
    G2.shot([0.2,3.8,12.5],[0.0,0.9,0.2]);flash(t,CU.c5,0.15);
    pill('GIANT GIPPSLAND EARTHWORM',W/2,330,54,'#5BE37A','#111',t,CU.c5+0.2,CU.c6);
    const tp=proj(new THREE.Vector3(-0.5,0.1,0.75),G2.cam);txtA('3 M',tp[0],tp[1]-120,110,seg(u,0.9,1.3),{fill:'#FFD23F',sw:20});
    comic('TINY!',W*0.75,700,110,t,CU.c5+1.9,{life:1.0,rot:0.1,fill:'#FFD23F'})}
  else{const tt=t-TT;openPose(tt);D.shot(P0,L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
