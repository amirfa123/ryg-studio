// ===== How long would it take to ride a horse across America, like in JoJo's Steel Ball Run? (pop culture / anime) =====
const TT=18.7;
const CU={c1:5.13,c2:7.81,c3:10.34,c4:12.68,c5:15.09,c6:16.98};
guy.outfit({bandana:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- original horse ----------
function makeHorse(col,mane){const h=new THREE.Group();const B=toon(col),M=toon(mane),K=toon(0x222228);const body=new THREE.Group();h.add(body);
  part(body,SPH,B,[0,1.55,0],[1.25,0.55,0.5],[0,0,0],0.02);
  const neck=new THREE.Group();neck.position.set(1.0,1.75,0);body.add(neck);part(neck,cap(0.34,0.75),B,[0.3,0.35,0],[1,1,1],[0,0,-0.75],0.015);
  const head=new THREE.Group();head.position.set(0.68,0.72,0);neck.add(head);part(head,SPH,B,[0.3,-0.02,0],[0.56,0.27,0.26],[0,0,-0.45],0.015);part(head,SPH,toon(0x2A2A30),[0.68,-0.16,0],[0.16,0.13,0.17],[0,0,0],0.01);
  for(const s of [-1,1]){part(head,SPH,toon(0xffffff),[0.25,0.1,s*0.2],[0.07,0.07,0.04],[0,0,0],0.004);part(head,SPH,K,[0.27,0.1,s*0.225],[0.04,0.045,0.02],[0,0,0],0);part(head,new THREE.ConeGeometry(0.07,0.22,8),B,[0.0,0.27,s*0.1],[1,1,1],[0,0,-0.2],0.004)}
  for(let i=0;i<6;i++)part(neck,new THREE.BoxGeometry(0.1,0.22,0.1),M,[0.05+i*0.14,0.12+i*0.13,0],[1,1,1],[0,0,-0.7],0.004);
  const tail=new THREE.Group();tail.position.set(-1.2,1.75,0);body.add(tail);part(tail,cap(0.1,0.8),M,[-0.25,-0.35,0],[1,1,1],[0,0,-0.5],0.01);
  part(body,SPH,toon(0x7A3E1E),[-0.05,2.02,0],[0.55,0.12,0.5],[0,0,0],0.015);part(body,SPH,toon(0xC9A040),[-0.05,1.62,0.47],[0.08,0.1,0.04],[0,0,0],0);part(body,SPH,toon(0xC9A040),[-0.05,1.62,-0.47],[0.08,0.1,0.04],[0,0,0],0);
  const legs=[];for(const [x,z] of [[0.8,0.28],[0.8,-0.28],[-0.8,0.28],[-0.8,-0.28]]){const L=new THREE.Group();L.position.set(x,1.35,z);body.add(L);part(L,cap(0.14,0.55),B,[0,-0.35,0]);const lo=new THREE.Group();lo.position.set(0,-0.7,0);L.add(lo);part(lo,cap(0.09,0.45),B,[0,-0.28,0]);part(lo,new THREE.CylinderGeometry(0.12,0.13,0.12,12),K,[0,-0.6,0],[1,1,1],[0,0,0],0.004);legs.push({L,lo,f:x>0})}
  h.scale.setScalar(0.95);
  return {h,body,neck,head,tail,legs,
    gallop(t,sp=1){const w=t*11*sp;legs.forEach((l,i)=>{const ph=w+(l.f?0:PI*0.9)+(i%2)*0.5;l.L.rotation.z=0.6*Math.sin(ph);l.lo.rotation.z=-0.7*Math.max(0,Math.sin(ph+1.2))});body.position.y=0.12*Math.abs(Math.sin(w));body.rotation.z=0.06*Math.sin(w);neck.rotation.z=0.12*Math.sin(w+0.5);tail.rotation.z=0.3+0.2*Math.sin(w*0.5)},
    stand(t,graze=0){legs.forEach(l=>{l.L.rotation.z=0;l.lo.rotation.z=0});body.position.y=0.01*Math.sin(t*2);body.rotation.z=0;neck.rotation.z=-1.1*graze+0.04*Math.sin(t*1.5);tail.rotation.z=0.2*Math.sin(t*2.3)}}}
const H1=makeHorse(0x8A5530,0x2A1A10),H2=makeHorse(0xF4F0E8,0x9A9AA8);
// ---------- desert ----------
const D=new THREE.Scene();lights(D);D.add(H1.h);D.add(H2.h);
part(D,new THREE.PlaneGeometry(600,300),toon(0xE8B36B),[100,0,0],[1,1,1],[-PI/2,0,0],0);
part(D,new THREE.PlaneGeometry(600,3.4),toon(0xC98A4A),[100,0.01,0],[1,1,1],[-PI/2,0,0],0);
function cactus(x,z,s){const c=new THREE.Group();c.position.set(x,0,z);c.scale.setScalar(s);D.add(c);const m=toon(0x3E9A4E);part(c,cap(0.28,2.4),m,[0,1.4,0]);part(c,cap(0.17,0.8),m,[0.45,1.6,0],[1,1,1],[0,0,0],0);part(c,cap(0.17,0.5),m,[0.25,1.2,0],[1,1,1],[0,0,PI/2],0);part(c,cap(0.15,0.6),m,[-0.42,2.0,0]);part(c,cap(0.15,0.4),m,[-0.22,1.7,0],[1,1,1],[0,0,PI/2],0)}
for(let i=0;i<70;i++){const x=-40+i*5+hash(i)*3,z=(hash(i*3.3)<0.5?-1:1)*(10+hash(i*7.1)*16);cactus(x,z,0.7+hash(i*2)*0.6)}
for(let i=0;i<40;i++){const x=-60+i*9+hash(i*5)*4,z=(hash(i*9.3)<0.5?-1:1)*(2.4+hash(i*4.4)*10);part(D,SPH,toon(0xB98A55),[x,0.1,z],[0.5+hash(i)*0.6,0.35,0.5],[0,i,0],0.01)}
const mesaC=[0xC0603A,0xD27A48,0xA9553A];for(let i=0;i<24;i++){const x=-80+i*16,h=6+hash(i*1.7)*9;part(D,new THREE.CylinderGeometry(4+hash(i)*3,6+hash(i)*3,h,7),toon(mesaC[i%3]),[x,h/2,-55-hash(i*4)*20],[1,1,1],[0,i,0],0.03)}
// relay station + camp props
const ST=new THREE.Group();ST.position.set(150,0,-4.2);D.add(ST);part(ST,new THREE.BoxGeometry(4.5,2.8,3),toon(0x9C6B3E),[0,1.4,0],[1,1,1],[0,0,0],0.02);part(ST,new THREE.BoxGeometry(5,0.3,3.6),toon(0x6B4426),[0,2.95,0],[1,1,1],[0,0,0.08],0.02);
for(let i=0;i<5;i++)part(ST,new THREE.BoxGeometry(4.52,0.05,3.02),toon(0x7A4E2A),[0,0.5+i*0.5,0],[1,1,1],[0,0,0],0);part(ST,new THREE.BoxGeometry(1,1.9,0.06),toon(0x5A3B24),[0.8,0.95,1.52],[1,1,1],[0,0,0],0);
const sg=canvasTex(512,128);{const c=sg.ctx;c.fillStyle='#F4E2B8';c.fillRect(0,0,512,128);c.fillStyle='#5A3B24';c.font='900 64px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText('RELAY STATION',256,68)}part(ST,new THREE.PlaneGeometry(3,0.75),new THREE.MeshBasicMaterial({map:sg.tx}),[0,3.5,1.6],[1,1,1],[0,0,0],0);part(ST,cap(0.06,0.6),toon(0x5A3B24),[-1.2,3.1,1.6]);part(ST,cap(0.06,0.6),toon(0x5A3B24),[1.2,3.1,1.6]);
for(let i=0;i<6;i++){part(D,cap(0.07,1.1),toon(0x6B4426),[146+i*1.6,0.55,2.4]);if(i<5)part(D,new THREE.BoxGeometry(1.6,0.08,0.08),toon(0x7A4E2A),[146.8+i*1.6,0.9,2.4],[1,1,1],[0,0,0],0)}
const CAMP=new THREE.Group();CAMP.position.set(80,0,-3.0);D.add(CAMP);part(CAMP,cap(0.25,1.4),toon(0x6B4426),[0,0.3,0.4],[1,1,1],[0,0,PI/2],0.01);
const FIRE=new THREE.Group();FIRE.position.set(0,0,2.0);CAMP.add(FIRE);for(let i=0;i<5;i++)part(FIRE,cap(0.07,0.7),toon(0x5A3B24),[0,0.1,0],[1,1,1],[PI/2,i*1.25,0.2],0);
const flames=[];for(let i=0;i<5;i++)flames.push(part(FIRE,new THREE.ConeGeometry([0.2,0.14,0.14,0.1,0.08][i],[0.75,0.55,0.5,0.4,0.3][i],8),basic([0xFF6A1A,0xFF9A1A,0xFF8A1A,0xFFD23F,0xFFF2B0][i]),[[0,0.37,0],[0.12,0.3,0.06],[-0.11,0.28,-0.05],[0.03,0.25,0.08],[0,0.2,0]][i],[1,1,1],[0,0,0],0));
const fireLight=new THREE.PointLight(0xFF9A40,0,12);fireLight.position.set(0,1.2,0);FIRE.add(fireLight);
const camD=new THREE.PerspectiveCamera(30,W/H,0.1,400);
function shotD(p,l,bgc){camD.position.set(...p);camD.lookAt(...l);setBG(bgc);r.render(D,camD)}
const SUNSET='linear-gradient(#3A1C6E 0%,#B0448A 38%,#FF7A5A 64%,#FFC07A 82%,#FFE0A0 100%)',DUSK='linear-gradient(#1C1450 0%,#5A2A7A 45%,#D0507A 75%,#FF9A6A 100%)',NIGHT='linear-gradient(#05061A 0%,#141A40 60%,#2A2550 100%)';
function dlight(k){D.children.filter(c=>c.isLight&&c!==fireLight).forEach(l=>{l.intensity=(l.isHemisphereLight?1.5:2.2)*k})}
// rider on a horse
function ride(H,x,t,o={},sp=1){H.h.position.set(x,0,0);H.h.rotation.y=0;H.gallop(t,sp);H.body.add(holder);holder.position.set(-0.08,1.67,0);holder.rotation.set(0,PI/2,0);holder.scale.setScalar(1/0.95);
  const b=Math.sin(t*11*sp);P(t,{legL:[1.1,1.1,0,0.45],legR:[1.1,1.1,0,-0.45],sitY:-0.27,armL:[0.9,0.25],armR:[0.9,-0.25],bendL:1.2,bendR:1.2,curlL:1,curlR:1,jump:0,headPitch:0.05*b,...o})}
// ---------- 2D ----------
const MAPP=new Path2D('M-380,-120 C-370,-170 -300,-185 -230,-180 L-40,-170 C40,-176 90,-160 140,-170 C190,-190 240,-200 280,-185 C320,-190 360,-210 385,-180 C395,-150 360,-120 330,-90 C310,-50 300,-10 270,20 C240,60 230,110 190,160 C175,185 160,195 150,170 C140,140 100,100 40,110 C-20,120 -60,150 -100,130 C-150,100 -220,90 -270,60 C-330,30 -370,-20 -385,-60 Z');
function usMap(x,y,s,f,t,cityDot=true){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,900,520,'rgba(10,12,30,0.92)','#FFD23F',40);g.save();g.translate(0,10);g.fillStyle='#E8B36B';g.strokeStyle='#111';g.lineWidth=7;g.fill(MAPP);g.stroke(MAPP);
  const A=[-350,0],B=[330,-110];const pt=u=>[lerp(A[0],B[0],u),lerp(A[1],B[1],u)-60*Math.sin(u*PI)];g.strokeStyle='#FF3DA6';g.lineWidth=12;g.setLineDash([26,18]);g.beginPath();for(let i=0;i<=40*f;i++){const p=pt(i/40);i?g.lineTo(...p):g.moveTo(...p)}g.stroke();g.setLineDash([]);
  for(const [p,l,al] of [[A,'SAN DIEGO','left'],[B,'NEW YORK','right']]){g.fillStyle='#111';g.beginPath();g.arc(p[0],p[1],14,0,7);g.fill();txt(l,p[0]+(al==='left'?-10:10),p[1]+48,30,{fill:'#fff',sw:8,align:al})}
  const q=pt(clamp(f));g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(q[0],q[1],24,0,7);g.fill();g.stroke();txt('YOU',q[0],q[1]-48,30,{fill:'#FFD23F',sw:8});g.restore();
  if(f>=0.999)check(330,-200,1.0);g.restore()}
function odo(x,y,s,v){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,700,230,'rgba(10,12,30,0.92)','#3FF0FF',36);txt(Math.round(v)+' KM',0,-18,110,{fill:'#3FF0FF',sw:18});txt('PER DAY',0,72,44,{fill:'#fff',sw:10});g.restore()}
function calendar(x,y,s,day,label,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(0,0,0,0.3)';rr(-196,-176,400,380,36);g.fill();g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;rr(-200,-180,400,380,36);g.fill();g.stroke();
  g.fillStyle=col;rr(-200,-180,400,110,36);g.fill();g.fillRect(-200,-110,400,40);g.strokeRect(-200,-180,400,380);for(const xx of [-100,100]){g.fillStyle='#111';rr(xx-14,-210,28,70,12);g.fill()}
  txt('DAY',0,-122,48,{fill:'#fff',sw:10});txt(String(Math.round(day)),0,60,150,{fill:'#111',stroke:0});g.restore();if(label)txt(label,x,y+270*s,74,{fill:col,sw:16})}
function speedLines(t,a=1){g.save();g.globalAlpha=0.5*a;g.strokeStyle='#fff';g.lineWidth=6;for(let i=0;i<26;i++){const y=200+hash(i*3.3)*1300,x=W-((t*2600+hash(i*7.7)*W*2)%(W*1.6));g.beginPath();g.moveTo(x,y);g.lineTo(x+180+120*hash(i),y);g.stroke()}g.restore()}
function stars2(a){g.save();g.globalAlpha=a;g.fillStyle='#fff';for(let i=0;i<70;i++){g.beginPath();g.arc(hash(i*2.3)*W,hash(i*5.7)*H*0.45,2+2*hash(i),0,7);g.fill()}g.restore()}
// ---------- shots ----------
const SP=9;
function openShot(tt){hideProps();dlight(1);fireLight.intensity=0;H2.h.visible=false;const x=SP*tt;ride(H1,x,tt,{expr:'determined',headYaw:-0.2});
  shotD(mix([x+6.5,2.5,13.0],[x+5.6,2.4,12.0],ease(seg(tt,0,CU.c1))),[x+0.6,2.15,0],SUNSET)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);H1.h.visible=true;H2.h.visible=false;dlight(1);fireLight.intensity=0;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.2,CU.c1));g.save();g.globalAlpha=a;txt('ACROSS',W/2,220,120,{sw:24});txt('AMERICA',W/2,350,140,{fill:'#FFD23F',sw:28});txt('ON A HORSE?',W/2,470,80,{fill:'#3FF0FF',sw:16});g.restore();
    comic('YEEHAW!',W*0.72,1150,90,t,2.4,{life:1.0,rot:0.08,fill:'#FFD23F'})}
  else if(t<CU.c1+0.001){}
  else if(t<CU.c2){const u=t-CU.c1;const x=SP*t;ride(H1,x,t,{expr:'thinking',headYaw:0.3});shotD([x-6,6.5,14],[x+1,1.6,0],SUNSET);flash(t,CU.c1,0.15);
    const s=pop(t,CU.c1+0.05);g.save();g.translate(W/2,470);g.scale(s*1.05,s*1.05);usMap(0,0,1,ease(seg(u,0.3,2.4)),t);g.restore();
    txt('~6,000 KM',W/2,150,120,{fill:'#FF3DA6',sw:24});comic('THAT FAR?!',W*0.3,1170,80,t,CU.c1+1.4,{life:1.0,rot:-0.08,fill:'#FFD23F'})}
  else if(t<CU.c3){const u=t-CU.c2;const x=SP*t;dlight(0.75);ride(H1,x,t,{expr:'happy',headYaw:0.4});
    shotD([x+5.5,1.7,-10.5],[x,1.95,0],DUSK);flash(t,CU.c2,0.15);
    const s=pop(t,CU.c2+0.1);g.save();g.translate(W/2,330);g.scale(s,s);odo(0,0,1,lerp(0,50,ease(seg(u,0.2,2.0))));g.restore();
    pill('A GOOD DAY FOR A HORSE',W/2,520,50,'#FFD23F','#111',t,CU.c2+1.0,CU.c3);comic('CLIP CLOP',W*0.3,1150,84,t,CU.c2+0.6,{life:1.0,rot:-0.06,fill:'#fff'})}
  else if(t<CU.c4){const u=t-CU.c3;dlight(0.35);H1.h.position.set(78,0,-4.6);H1.h.rotation.y=0.3;H1.stand(t,0.6);putGuy(D,80,0.25,-2.65,0.15);fireLight.intensity=3;
    flames.forEach((f,i)=>{const k=0.85+0.25*Math.sin(t*17+i*2);f.scale.set(k,k*(0.9+0.2*Math.sin(t*23+i)),k)});
    P(t,{...SIT,expr:u<1.2?'sleepy':'sad',armL:[0.6,0.2],armR:[0.6,-0.2],bendL:1.6,bendR:1.6,curlL:0.5,curlR:0.5,headPitch:0.15,blink:u>0.8&&u<1.3});
    shotD(mix([84.0,2.5,7.6],[83.2,2.3,6.8],ease(seg(u,0,2.3))),[79.8,1.25,-2.3],NIGHT);stars2(1);{const fp=proj(new THREE.Vector3(80,0.5,-1),camD);const gr=g.createRadialGradient(fp[0],fp[1],10,fp[0],fp[1],260);gr.addColorStop(0,'rgba(255,170,60,0.45)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(0,0,W,H)}flash(t,CU.c3,0.15);
    const day=u<0.3?1:lerp(1,120,ease(seg(u,0.3,1.4)));const s=pop(t,CU.c3+0.05);g.save();g.translate(W/2,400);g.scale(s,s);calendar(0,0,0.9,day,u>1.4?'4 MONTHS!':'','#FF4A4A');g.restore();
    comic('ZZZ',W*0.7,1000,90,t,CU.c3+1.5,{life:0.8,rot:0.1,fill:'#B59CFF'})}
  else if(t<CU.c5){const u=t-CU.c4;H2.h.visible=true;H2.h.position.set(151,0,0);H2.stand(t,0);
    if(u<0.6){ride(H1,lerp(140,147,ease(seg(u,0,0.6))),t,{expr:'determined'},0.6)}
    else{H1.h.position.set(147,0,0);H1.stand(t,0.3);const k=seg(u,0.6,1.3);
      if(k<1){putGuy(D,lerp(147,151,ease(k)),1.55+0.9*Math.sin(PI*k),0,PI/2);P(t,{expr:'excited',legL:[0.6,0.8,0.4],legR:[0.6,0.8,-0.4],armL:[2.6,0.4],armR:[2.6,-0.4],bendL:0.3,bendR:0.3,curlL:0,curlR:0})}
      else{const x=151+SP*1.4*(u-1.3)*(u-1.3)/1.3+0;ride(H2,151+SP*Math.max(0,u-1.3)*Math.min(1,(u-1.3)/0.6)*0.9,t,{expr:'excited',headYaw:-0.2},1.2)}}
    const cx=lerp(146,151,ease(seg(u,0,1.6)))+SP*0.9*Math.max(0,u-1.6);shotD([cx+1.5,2.9,15.5],[cx+0.5,2.3,0],SUNSET);flash(t,CU.c4,0.15);
    txt('PONY EXPRESS',W/2,190,100,{fill:'#FFD23F',sw:20});pill('SWAP TO A FRESH HORSE',W/2,320,52,'#3FF0FF','#111',t,CU.c4+0.2,CU.c5);
    comic('HOP!',W*0.5,800,110,t,CU.c4+0.75,{life:0.7,rot:-0.1,fill:'#FFD23F'})}
  else if(t<CU.c6){const u=t-CU.c5;H1.h.visible=false;H2.h.visible=true;const x=180+SP*1.6*u;ride(H2,x,t,{expr:'happy',headYaw:-0.3},1.5);
    shotD([x+4.8,2.0,9.5],[x+0.4,2.5,0],SUNSET);speedLines(t,1);flash(t,CU.c5,0.15);
    const day=lerp(120,30,ease(seg(u,0.1,1.0)));const s=pop(t,CU.c5+0.05);g.save();g.translate(W*0.5,380);g.scale(s,s);calendar(0,0,0.85,day,u>1.0?'≈ 1 MONTH!':'','#5BE37A');g.restore();
    comic('ZOOM!',W*0.28,1150,96,t,CU.c5+0.3,{life:0.9,rot:-0.08,fill:'#FFD23F'})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
