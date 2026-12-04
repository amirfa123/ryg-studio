// ===== What would happen if the NBA raised the rim to 12 feet? (pop culture / NBA what-if) =====
const TT=20.1;
const CU={c1:3.70,c2:8.0,c3:10.23,c4:14.75,c5:18.49};
guy.outfit({snapforward:1,capColor:0xFF6A2B});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const per=(t,k)=>Math.sin(t*2*PI*k/TT);
const S=new THREE.Scene();lights(S);
const cam=new THREE.PerspectiveCamera(30,W/H,0.1,300);
// court
part(S,new THREE.PlaneGeometry(60,40),toon(0x2A2440),[0,-0.01,0],[1,1,1],[-PI/2,0,0],0);
part(S,new THREE.PlaneGeometry(15,28),toon(0xD9A066),[0,0,0],[1,1,1],[-PI/2,0,0],0);
for(let i=0;i<30;i++)part(S,new THREE.PlaneGeometry(0.02,28),basic(0xC48C55),[-7.5+i*0.5,0.002,0],[1,1,1],[-PI/2,0,0],0);
const LN=basic(0xFFFFFF);
part(S,new THREE.PlaneGeometry(4.9,5.8),toon(0x2E6BD6),[0,0.004,-11.1],[1,1,1],[-PI/2,0,0],0);
part(S,new THREE.RingGeometry(6.7,6.78,64,1,0,PI),LN,[0,0.006,-12.4],[1,1,1],[-PI/2,0,PI],0);
part(S,new THREE.RingGeometry(1.75,1.83,48),LN,[0,0.006,-8.2],[1,1,1],[-PI/2,0,0],0);
part(S,new THREE.PlaneGeometry(15,0.08),LN,[0,0.006,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.RingGeometry(1.75,1.83,48),LN,[0,0.006,0],[1,1,1],[-PI/2,0,0],0);
// stands / crowd (generic)
const CR=[0xFF6A2B,0x3FF0FF,0xFFD23F,0xFF3DA6,0x9DFF6B,0xFFFFFF];
for(const s of [-1,1])for(let row=0;row<4;row++){part(S,new THREE.BoxGeometry(0.8,0.5,30),toon(0x3A3355),[s*(9+row*0.9),0.25+row*0.5,0],[1,1,1],[0,0,0],0);
  for(let i=0;i<30;i++)part(S,SPH,toon(CR[(i+row)%6]),[s*(9+row*0.9),0.75+row*0.5,-14+i*1.0+hash(i+row)*0.3],[0.22,0.3,0.22],[0,0,0],0)}
part(S,new THREE.BoxGeometry(30,8,0.4),toon(0x1E1A33),[0,4,-15.5],[1,1,1],[0,0,0],0);
const banner=canvasTex(1024,256);{const c=banner.ctx;c.fillStyle='#FF6A2B';c.fillRect(0,0,1024,256);c.fillStyle='#111';c.font='900 120px Inter';c.textAlign='center';c.fillText('HOOP CITY',512,170);banner.tx.needsUpdate=true}
part(S,new THREE.PlaneGeometry(5,1.25),new THREE.MeshBasicMaterial({map:banner.tx}),[5,6.4,-15.28],[1,1,1],[0,0,0],0);
// hoop at baseline z=-13.5
const HOOP=new THREE.Group();HOOP.position.set(0,0,-13.6);S.add(HOOP);
part(HOOP,new THREE.BoxGeometry(0.35,1.0,0.35),toon(0x2E6BD6),[0,0.5,-1.2],[1,1,1],[0,0,0],0.01);
const RISE=new THREE.Group();HOOP.add(RISE);
part(RISE,cap(0.12,3.3),toon(0x3B3F55),[0,1.9,-1.2]);part(RISE,new THREE.BoxGeometry(0.15,0.15,1.0),toon(0x3B3F55),[0,3.4,-0.7],[1,1,1],[0,0,0],0);
const BB=new THREE.Group();BB.position.set(0,3.35,-0.15);RISE.add(BB);
part(BB,new THREE.BoxGeometry(1.8,1.05,0.05),new THREE.MeshToonMaterial({color:0xE8F4FF,transparent:true,opacity:0.9,gradientMap:GM}),[0,0,0],[1,1,1],[0,0,0],0.01);
part(BB,new THREE.BoxGeometry(0.6,0.45,0.06),toon(0xFF6A2B),[0,-0.1,0.01],[1,1,1],[0,0,0],0);part(BB,new THREE.BoxGeometry(0.5,0.37,0.065),toon(0xE8F4FF),[0,-0.1,0.012],[1,1,1],[0,0,0],0);
const RIM=new THREE.Group();RIM.position.set(0,-0.3,0.3);BB.add(RIM);part(RIM,new THREE.TorusGeometry(0.23,0.018,8,32),toon(0xFF5A1F),[0,0,0],[1,1,1],[PI/2,0,0],0);
for(let i=0;i<12;i++){const a=i/12*PI*2;part(RIM,cap(0.006,0.4),basic(0xFFFFFF),[Math.cos(a)*0.19,-0.2,Math.sin(a)*0.19],[1,1,1],[Math.sin(a)*0.25,0,-Math.cos(a)*0.25],0)}
// rim world height: base 3.05 (10 ft) -> 3.66 (12 ft)
function setRim(h){RISE.position.y=h-3.05}
const RIMZ=-13.6-0.15+0.3;
// world ball
const BALLM=toon(0xE8701F);
function mkBall(p){const b=new THREE.Group();p.add(b);part(b,SPH,BALLM,[0,0,0],[0.12,0.12,0.12],[0,0,0],0.008);for(const r of [0,PI/2])part(b,new THREE.TorusGeometry(0.121,0.005,4,24),basic(0x222222),[0,0,0],[1,1,1],[0,r,0],0);part(b,new THREE.TorusGeometry(0.121,0.005,4,24),basic(0x222222),[0,0,0],[1,1,1],[PI/2,0,0],0);return b}
const BALL=mkBall(S);
mkProp('ballH',p=>mkBall(p));
// trampoline
const TRAMP=new THREE.Group();S.add(TRAMP);part(TRAMP,new THREE.CylinderGeometry(0.9,0.9,0.06,32),toon(0x1B1B26),[0,0.4,0],[1,1,1],[0,0,0],0);part(TRAMP,new THREE.TorusGeometry(0.92,0.06,8,32),toon(0x3FF0FF),[0,0.42,0],[1,1,1],[PI/2,0,0],0);for(let i=0;i<4;i++){const a=i/4*PI*2+0.4;part(TRAMP,cap(0.03,0.4),toon(0x888899),[Math.cos(a)*0.85,0.2,Math.sin(a)*0.85])}
function shot(p,l,fov=30){cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);r.render(S,cam)}
const BGA='radial-gradient(circle at 50% 30%,#4A2F7A,#140C2A 75%)';
// 2D
function heightChart(x,y,s,u,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,700,820,'rgba(10,12,30,0.92)','#FF6A2B',40);
  const ft=v=>330-v*52;g.strokeStyle='rgba(255,255,255,0.25)';g.lineWidth=3;for(let f=0;f<=12;f+=2){g.beginPath();g.moveTo(-300,ft(f));g.lineTo(300,ft(f));g.stroke();txt(f+' FT',-250,ft(f)-16,26,{fill:'#9AA0C0',stroke:0})}
  g.strokeStyle='#FF5A1F';g.lineWidth=10;g.beginPath();g.moveTo(-120,ft(10));g.lineTo(80,ft(10));g.stroke();txt('OLD RIM',180,ft(10),30,{fill:'#9AA0C0',stroke:0});
  g.lineWidth=12;g.beginPath();g.moveTo(-120,ft(12));g.lineTo(80,ft(12));g.stroke();txt('NEW RIM',185,ft(12),34,{fill:'#FF6A2B',sw:8});
  const reach=8.75;g.fillStyle='#3FF0FF';rr(-60,ft(reach),70,ft(0)-ft(reach),14);g.fill();txt('REACH',-25,ft(reach)+40,26,{fill:'#111',stroke:0});txt("8'9\"",-25,ft(reach)+75,30,{fill:'#111',stroke:0});
  const j=lerp(0,3.75,u);g.fillStyle='#FFD23F';rr(-60,ft(reach+j),70,ft(reach)-ft(reach+j),14);g.fill();g.strokeStyle='#111';g.lineWidth=5;g.stroke();
  if(u>0.05)txt(Math.round(j*12)+'"',120,ft(reach+j/2),64,{fill:'#FFD23F',sw:12});if(u>0.98)txt('JUMP NEEDED',120,ft(reach+j/2)+60,30,{fill:'#fff',sw:7});g.restore()}
function recordCard(x,y,s,u){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,860,400,'rgba(10,12,30,0.92)','#FFD23F',40);
  txt('COMBINE RECORD',0,-120,50,{fill:'#fff',sw:10});const v=Math.round(lerp(0,48,u));txt(v+' IN',-170,30,140,{fill:'#FFD23F',sw:24});
  txt('vs',40,30,50,{fill:'#9AA0C0',stroke:0});txt('45 IN',230,30,96,{fill:'#3FF0FF',sw:18});txt('NEEDED',230,110,36,{fill:'#3FF0FF',sw:8});g.restore()}
function arcs(x,y,s,u,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,860,520,'rgba(10,12,30,0.92)','#3FF0FF',40);
  const pathA=k=>[lerp(-340,300,k),180-4*190*k*(1-k)+lerp(0,-140,k)],pathB=k=>[lerp(-340,300,k),180-4*330*k*(1-k)+lerp(0,-200,k)];
  g.lineWidth=8;g.setLineDash([16,12]);g.strokeStyle='rgba(255,255,255,0.45)';g.beginPath();for(let k=0;k<=1.001;k+=0.05){const p=pathA(k);k?g.lineTo(...p):g.moveTo(...p)}g.stroke();
  g.strokeStyle='#FFD23F';g.beginPath();for(let k=0;k<=Math.min(1,u)+0.001;k+=0.03){const p=pathB(k);k?g.lineTo(...p):g.moveTo(...p)}g.stroke();g.setLineDash([]);
  g.strokeStyle='#FF5A1F';g.lineWidth=10;g.beginPath();g.moveTo(270,40);g.lineTo(330,40);g.stroke();g.beginPath();g.moveTo(270,-20);g.lineTo(330,-20);g.stroke();
  txt('10 FT',300,72,26,{fill:'#9AA0C0',stroke:0});txt('12 FT',300,-52,30,{fill:'#FF6A2B',sw:6});
  const bp=pathB(Math.min(1,u));g.fillStyle='#E8701F';g.beginPath();g.arc(bp[0],bp[1],18,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=4;g.stroke();
  txt('HIGHER ARC + MORE POWER',0,-205,40,{fill:'#fff',sw:9});g.restore()}
function scoreboard(x,y,s,u){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,520,240,'#111','#FF3DA6',24);txt('SCORING',0,-60,40,{fill:'#FF3DA6',stroke:0});
  g.fillStyle='#FF3030';g.font='900 110px monospace';g.textAlign='center';g.textBaseline='middle';g.fillText(String(Math.round(lerp(114,72,u))).padStart(3,'0'),-40,40);arrow(150,-10,150,90,'#FF3030',18);g.restore()}
function paper(x,y,s,u){g.save();g.translate(x,y);g.rotate(-0.06);g.scale(s,s);g.fillStyle='#F2E6C8';g.strokeStyle='#111';g.lineWidth=8;rr(-380,-300,760,600,10);g.fill();g.stroke();
  txt('THE DAILY HOOP',0,-240,52,{fill:'#3A2A10',stroke:0,w:900});g.fillStyle='#3A2A10';g.fillRect(-340,-200,680,6);
  txt('COACH WANTS',0,-130,66,{fill:'#111',stroke:0});txt('12-FOOT BASKETS!',0,-50,70,{fill:'#B02A2A',stroke:0});
  g.fillStyle='rgba(58,42,16,0.35)';for(let i=0;i<6;i++){g.fillRect(-340,20+i*40,i%2?320:680,16)}g.fillStyle='rgba(58,42,16,0.5)';g.fillRect(40,20,300,200);txt('DECADES AGO',190,120,34,{fill:'#F2E6C8',stroke:0});g.restore()}
const P0=[4.6,1.5,-3.6],L0=[-0.2,2.5,-11.8];
function openPose(tt){setRim(lerp(3.05,3.66,ease(seg(tt,0.4,3.0))));putGuy(S,0.5,0,-10.0,0.75);props.ballH.visible=true;props.ballH.position.set(0.55,1.0,0.25);
  P(tt,{expr:tt<1.5?'confused':'shocked',headPitch:-0.35,headYaw:0.5,armR:[0.5,-0.35],bendR:1.5,curlR:0.8,armL:[0.4,0.2],bendL:0.7,curlL:0.4,jump:0.01*per(tt,8)})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();setBG(BGA);BALL.visible=false;TRAMP.position.set(0,-5,0);
  if(t<CU.c1){openPose(t);shot(mix(P0,[4.0,1.5,-4.6],ease(seg(t,0,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('NBA RIM AT',W/2,200,96,{sw:20});txt('12 FEET?',W/2,330,140,{fill:'#FF6A2B',sw:26});g.restore();
    pill('+2 FT',W*0.72,700,64,'#FFD23F','#111',t,1.0,CU.c1);comic('WHIRRR...',W*0.3,1150,76,t,0.6,{life:1.4,rot:-0.08,fill:'#fff'})}
  else if(t<CU.c2){const u=t-CU.c1;setRim(3.66);const jt=seg(u,1.3,2.3);const jh=0.55*Math.sin(jt*PI);putGuy(S,0,jh,-12.3,PI*0.72);
    if(jt>0&&jt<1)P(t,{expr:'determined',armL:[2.9,0.15],armR:[2.9,-0.15],bendL:0.2,bendR:0.2,curlL:0,curlR:0,legL:[0.3,0.6,0],legR:[0.2,0.5,0]});
    else P(t,{expr:u<1.3?'determined':'sad',armL:[0.4,0.2],armR:[0.4,-0.2],bendL:0.8,bendR:0.8,curlL:0.4,curlR:0.4,jump:u<1.3?0:0});
    shot([6.4,2.2,-6.0],[0.6,2.7,-12.8],34);flash(t,CU.c1,0.15);
    const s=pop(t,CU.c1+0.2)*0.62;g.save();g.translate(W*0.26,620);g.scale(s,s);heightChart(0,0,1,ease(seg(u,0.9,3.0)),t);g.restore();
    comic('SO CLOSE!',W*0.3,1120,84,t,CU.c1+2.1,{life:1.2,rot:-0.1,fill:'#FF4A4A'})}
  else if(t<CU.c3){const u=t-CU.c2;setRim(3.66);TRAMP.position.set(0,0,-11.9);const ph=(u*1.4)%1;const big=u>0.9;const jh=0.4+(big?2.0:0.6)*Math.sin(ph*PI);
    putGuy(S,0,jh,-11.9+(big?-0.35*Math.sin(ph*PI):0),PI*0.72);P(t,{expr:big?'excited':'happy',armL:[2.9,0.1],armR:[2.9,-0.1],bendL:0.2,bendR:0.2,curlL:0,curlR:0,legL:[0.25,0.5,0],legR:[-0.1,0.4,0]});
    shot([7.4,2.4,-5.4],[0,2.9,-12.0],34);flash(t,CU.c2,0.15);
    const s=pop(t,CU.c2+0.1)*0.85;g.save();g.translate(W/2,330);g.scale(s,s);recordCard(0,0,1,ease(seg(u,0.1,1.0)));g.restore();
    comic('BOING!',W*0.25,1130,84,t,CU.c2+0.3,{life:0.7,rot:-0.1,fill:'#3FF0FF'});comic('BARELY!',W*0.7,1050,90,t,CU.c2+1.2,{life:1.0,rot:0.1,fill:'#FFD23F'})}
  else if(t<CU.c4){const u=t-CU.c3;setRim(3.66);const sh=0.9;putGuy(S,0.6,0,-6.4,PI+0.08);
    if(u<sh){props.ballH.visible=true;props.ballH.position.set(0,2.05,0.2);P(t,{expr:'determined',armL:[2.7,0.3],armR:[2.7,-0.3],bendL:1.3,bendR:1.3,curlL:0.3,curlR:0.3})}
    else{P(t,{expr:u<3.2?'thinking':'shocked',armL:[2.6,0.2],armR:[2.6,-0.2],bendL:0.2,bendR:0.2,curlL:0,curlR:0});const k=clamp((u-sh)/1.8);BALL.visible=true;
      const z=lerp(-6.6,RIMZ+0.1,k),y=lerp(2.2,3.8,k)+4*3.2*k*(1-k);BALL.position.set(lerp(0.6,0.15,k),k<1?y:Math.max(0.12,3.8-3.5*(u-sh-1.8)),k<1?z:RIMZ+0.1+1.6*(u-sh-1.8));BALL.rotation.x=-u*8;const bp=proj(BALL.position,cam);g.save();g.globalAlpha=0.5;g.fillStyle='#FFB070';g.beginPath();g.arc(bp[0],bp[1],34,0,7);g.fill();g.restore()}
    shot(mix([3.6,2.0,-0.6],[3.2,2.2,-1.4],ease(seg(u,0,4.5))),[0.3,2.6,-9.0],40);flash(t,CU.c3,0.15);
    const s=pop(t,CU.c3+0.1)*0.78;g.save();g.translate(W/2,330);g.scale(s,s);arcs(0,0,1,seg(u,0.3,2.2),t);g.restore();
    if(u>2.6){const s2=pop(t,CU.c3+2.6)*0.75;g.save();g.translate(W*0.72,1660);g.scale(s2,s2);scoreboard(0,0,1,seg(u,2.7,4.0));g.restore()}
    comic('CLANK!',W*0.68,980,96,t,CU.c3+sh+1.8,{life:0.9,rot:0.1,fill:'#FF6A2B'})}
  else if(t<CU.c5){const u=t-CU.c4;setRim(3.66);putGuy(S,-1.4,0,-9.5,0.67);props.ballH.visible=true;props.ballH.position.set(0.55,1.0,0.25);
    P(t,{expr:u<1.2?'smug':'thinking',armR:[0.5,-0.35],bendR:1.5,curlR:0.8,armL:[1.2,0.4],bendL:1.6,curlL:0,headYaw:0.3});
    shot([3.6,1.9,-3.2],[-1.4,2.0,-10.5],32);flash(t,CU.c4,0.2);
    g.save();g.globalAlpha=0.38;g.fillStyle='#A06A2A';g.globalCompositeOperation='multiply';g.fillRect(0,0,W,H);g.restore();
    const s=pop(t,CU.c4+0.25)*0.82;g.save();g.translate(W/2,520);g.scale(s,s);paper(0,0,1,1);g.restore();
    comic('WAIT, REALLY?',W*0.62,1160,74,t,CU.c4+1.4,{life:1.2,rot:0.08,fill:'#FFD23F'})}
  else{const tt=t-TT;openPose(tt);shot(mix(P0,[4.0,1.5,-4.6],ease(seg(tt,0,CU.c1))),L0);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
