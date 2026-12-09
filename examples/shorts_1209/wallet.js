// ===== What should you do if you find a stranger's wallet? (useful scenario) =====
const TT=18.15;
const CU={c1:2.75,c2:4.0,c3:5.7,c4:8.85,c5:11.6,c6:16.45};
guy.outfit({snapback:1,capColor:0x3FA8FF});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF',BLU='#3FA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const CT=scene('city');
// 3D wallet on the sidewalk
const WAL=new THREE.Group();CT.S.add(WAL);WAL.position.set(0.75,0.2,-3.45);WAL.rotation.y=0.5;
part(WAL,new THREE.BoxGeometry(0.42,0.06,0.3),toon(0x7A4A26),[0,0.03,0],[1,1,1],[0,0,0],0.01);part(WAL,new THREE.BoxGeometry(0.43,0.015,0.04),toon(0xC99A5B),[0,0.062,0.08],[1,1,1],[0,0,0],0);
const WB=[];for(let i=0;i<3;i++)WB.push(part(WAL,new THREE.BoxGeometry(0.3,0.012,0.14),toon(0x5BC26A),[0.06,0.07+i*0.012,-0.04],[1,1,1],[0,0.25*i,0],0));
// wallet in the right hand
const HW=new THREE.Group();guy.arms.R.userData.hd.add(HW);HW.position.set(0,-0.16,0.05);HW.rotation.set(-PI/2,0,0);
part(HW,new THREE.BoxGeometry(0.34,0.24,0.05),toon(0x7A4A26),[0,0,0],[1,1,1],[0,0,0],0.008);part(HW,new THREE.BoxGeometry(0.35,0.03,0.052),toon(0xC99A5B),[0,0.06,0],[1,1,1],[0,0,0],0);
// counter desk on stage (lost & found)
const DESK=stageProp('wdesk',gr=>{part(gr,new THREE.BoxGeometry(2.6,1.15,0.9),toon(0x3B4A66),[0,0.575,0],[1,1,1],[0,0,0],0.015);part(gr,new THREE.BoxGeometry(2.8,0.1,1.05),toon(0xEDE2CC),[0,1.2,0],[1,1,1],[0,0,0],0.01);part(gr,new THREE.BoxGeometry(2.62,0.18,0.02),basic(0xFFD23F),[0,0.9,0.46],[1,1,1],[0,0,0],0);
  // bell + tray
  part(gr,new THREE.SphereGeometry(0.12,16,8,0,PI*2,0,PI/2),toon(0xD9DDE4),[0.9,1.25,0.1],[1,1,1],[0,0,0],0.006);part(gr,new THREE.BoxGeometry(0.6,0.06,0.42),toon(0x2A2A35),[-0.55,1.28,0.05],[1,1,1],[0,0,0],0.006)});
// helper "staff" figure: simple original clerk (not the hero) made of shapes
const CLERK=stageProp('clerk',gr=>{part(gr,cap(0.42,0.7),toon(0x2C5DA8),[0,1.3,0]);part(gr,SPH,toon(0xF2C9A0),[0,2.25,0],[0.33,0.36,0.33],[0,0,0],0.012);part(gr,SPH,toon(0x3A2A20),[0,2.42,-0.04],[0.34,0.22,0.32],[0,0,0],0.01);
  for(const s of [-1,1])part(gr,SPH,basic(0x111111),[s*0.11,2.28,0.29],[0.035,0.05,0.03],[0,0,0],0);part(gr,new THREE.TorusGeometry(0.08,0.02,8,16,PI),toon(0x7A2E2E),[0,2.15,0.3],[1,1,1],[0,0,PI],0);
  // cap with a plain star badge (generic)
  part(gr,new THREE.CylinderGeometry(0.36,0.36,0.14,20),toon(0x1D2E5A),[0,2.6,0],[1,1,1],[0,0,0],0.01);part(gr,new THREE.BoxGeometry(0.5,0.04,0.25),toon(0x1D2E5A),[0,2.54,0.3],[1,1,1],[0,0,0],0.006);part(gr,SPH,basic(0xFFD23F),[0,2.62,0.36],[0.07,0.07,0.02],[0,0,0],0)});
const DW=new THREE.Group();DESK.add(DW);DW.position.set(-0.35,1.29,0.15);DW.rotation.y=0.3;part(DW,new THREE.BoxGeometry(0.34,0.05,0.24),toon(0x7A4A26),[0,0,0],[1,1,1],[0,0,0],0.008);
function wallet2D(x,y,s,open,f){g.save();g.translate(x,y);g.scale(s,s);
  // ID card sliding out
  const cy=-lerp(0,230,easeOut(f));g.save();g.translate(30,cy);g.rotate(-0.06);g.fillStyle='rgba(0,0,0,0.3)';rr(-210,-125,430,260,24);g.fill();g.fillStyle='#F4F8FF';g.strokeStyle='#111';g.lineWidth=8;rr(-220,-135,430,260,24);g.fill();g.stroke();
  g.fillStyle=BLU;rr(-220,-135,430,58,24);g.fill();txt('ID CARD',-5,-106,36,{fill:'#fff',stroke:0});
  g.fillStyle='#C9D2E0';rr(-195,-60,120,150,14);g.fill();g.fillStyle='#8792A6';g.beginPath();g.arc(-135,-10,34,0,7);g.fill();rr(-180,35,90,50,20);g.fill();
  for(let i=0;i<4;i++){g.fillStyle=i?'#9AA0AA':'#111';rr(-50,-50+i*40,i?200-i*25:220,16,8);g.fill()}g.restore();
  // wallet body
  g.fillStyle='rgba(0,0,0,0.35)';rr(-250,-150+12,520,330,40);g.fill();g.fillStyle='#7A4A26';g.strokeStyle='#111';g.lineWidth=10;rr(-260,-150,520,320,40);g.fill();g.stroke();
  g.fillStyle='#8E5A30';rr(-260,-150,520,120,40);g.fill();g.stroke();g.strokeStyle='#C99A5B';g.setLineDash([18,14]);g.lineWidth=6;rr(-236,-126,472,272,28);g.stroke();g.setLineDash([]);g.restore()}
function badge(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();for(let i=0;i<10;i++){const a=i/10*PI*2-PI/2,R=i%2?55:110;g.lineTo(Math.cos(a)*R,Math.sin(a)*R)}g.closePath();g.fill();g.stroke();g.fillStyle='#2C5DA8';g.beginPath();g.arc(0,0,40,0,7);g.fill();g.stroke();g.restore()}
function step(n,a,b,t,t0,t1,col){if(t<t0||t>t1)return;const k=easeOut(seg(t,t0,t0+0.25))*(1-seg(t,t1-0.15,t1)),s=0.85+0.15*backOut(seg(t,t0,t0+0.3));g.save();g.globalAlpha=k;g.translate(W/2,330);g.scale(s,s);
  panel(0,0,960,230,'rgba(10,12,25,0.92)',col,40);g.fillStyle=col;g.beginPath();g.arc(-380,0,72,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.stroke();txt(String(n),-380,4,96,{fill:'#111',stroke:0});
  txt(a,90,-48,50,{fill:'#fff',sw:0,stroke:0});txt(b,90,38,Math.min(70,1100/b.length),{fill:col,sw:0,stroke:0});g.restore()}
function bigX(x,y,s,t,t0){if(t<t0)return;const k=pop(t,t0,0.25);g.save();g.translate(x,y);g.scale(k*s,k*s);g.rotate(-0.08);cross(0,0,4.2);g.restore()}
function study(t,u){const f=clamp(u/1.2);panel(W/2,680,900,800,'rgba(255,248,232,0.97)','#111',40);
  txt(Math.round(17000*easeOut(clamp(u/0.9))).toLocaleString('en-US')+' WALLETS',W/2,400,62,{fill:'#111',stroke:0});txt('DROPPED IN 40 COUNTRIES',W/2,470,38,{fill:'#555',stroke:0});
  g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(W/2-330,560);g.lineTo(W/2-330,960);g.lineTo(W/2+340,960);g.stroke();
  const bars=[['NO CASH',40,'#9AA0AA'],['WITH CASH',51,GRN]];bars.forEach(([lab,v,c],i)=>{const k=easeOut(clamp((u-1.0)*1.4-i*0.6));const hh=6.4*v*k;g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=6;rr(W/2-230+i*320,960-hh,200,hh,14);g.fill();g.stroke();
    txt(lab,W/2-130+i*320,1010,36,{fill:'#111',stroke:0});if(k>0.05)txt(Math.round(v*k)+'%',W/2-130+i*320,940-hh,58,{fill:i?GRN:'#555',sw:10})});
  txt('RETURNED',W/2,1060,30,{fill:'#777',stroke:0})}
// ---------- staging ----------
function openShot(tt){CT.mood('day');putGuy(CT.S,-0.2,0.18,-3.9,0.35);WAL.visible=true;HW.visible=false;WB.forEach(b=>b.visible=true);
  const k=ease(seg(tt,0.3,1.0));P(tt,{expr:tt<1.2?'shocked':'excited',armR:[lerp(0.3,1.2,k),lerp(0,0.5,k)],bendR:lerp(0.4,0.2,k),curlR:lerp(0.3,0.1,k),armL:[0.5,0.3],bendL:1.6,curlL:0.6,headPitch:0.35,headYaw:0.25,jump:0.008*Math.sin(tt*3)});
  CT.shot(mix([3.4,2.7,4.6],[3.0,2.5,3.9],ease(seg(tt,0,CU.c1))),[0.4,1.0,-3.7])}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);HW.visible=false;DESK.visible=false;CLERK.visible=false;WAL.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('YOU FOUND A',W/2,200,80,{sw:16});txt("STRANGER'S",W/2,310,96,{fill:'#fff',sw:18});txt('WALLET?!',W/2,440,150,{fill:YEL,sw:28});g.restore();
    comic('!!',W*0.78,820,130,t,0.9,{life:1.4,rot:0.12,fill:RED})}
  else if(t<CU.c2){const u=t-CU.c2+ (CU.c2-CU.c1) - (CU.c2-CU.c1);const v=t-CU.c1;const S=scene('stage');setBG('gold');putGuy(S.S,0,0,0,0);props.cash.visible=true;props.cash.position.set(0.05,1.12,0.6);
    const rub=Math.sin(v*14);P(t,{expr:v<0.6?'smug':'happy',mouth:'grin',reachL:[-0.22,1.12+0.03*rub,0.62],reachR:[0.3,1.14-0.03*rub,0.62],poleL:[-1,-0.5,0],poleR:[1,-0.5,0],curlL:0.8,curlR:0.8,headPitch:0.15,headYaw:-0.1});
    S.shot(mix([0,1.8,6.0],[0,1.7,5.2],ease(seg(v,0,1.25))),[0,1.45,0]);flash(t,CU.c1,0.15);pill('KEEP THE CASH?',W/2,330,64,YEL,'#111',t,CU.c1,CU.c2);
    for(let i=0;i<6;i++){const k=(v*0.9+i/6)%1;g.save();g.translate(W*(0.15+0.7*hash(i*3)),lerp(500,1250,k));g.rotate(k*6+i);g.fillStyle='#5BC26A';g.strokeStyle='#111';g.lineWidth=5;rr(-50,-26,100,52,8);g.fill();g.stroke();txt('$',0,2,36,{fill:'#1E6B2E',stroke:0});g.restore()}
    bigX(W/2,820,1.0,t,CU.c1+0.7);txtA('NOPE!',W/2,1130,110,seg(t,CU.c1+0.75,CU.c1+0.9),{fill:RED,sw:20})}
  else if(t<CU.c3){const v=t-CU.c2;CT.mood('day');WAL.visible=true;const x=lerp(-1.3,2.2,v/1.7);putGuy(CT.S,x,0.18,-4.5,PI/2);
    P(t,{...walk(t,8),expr:'smug',mouth:'o',mouthSize:0.5,headYaw:-0.5,headPitch:-0.1});
    CT.shot([0.5,2.8,6.6],[0.5,0.95,-3.8]);flash(t,CU.c2,0.15);pill('JUST WALK AWAY?',W/2,330,64,ORG,'#111',t,CU.c2,CU.c3);comic('♪',W*0.7,700,90,t,CU.c2+0.2,{life:1.2,fill:'#fff'});
    bigX(W/2,860,0.9,t,CU.c2+0.85);txtA('ALSO NO!',W/2,1150,100,seg(t,CU.c2+0.9,CU.c2+1.05),{fill:RED,sw:18})}
  else if(t<CU.c4){const v=t-CU.c3;const S=scene('stage');setBG('blue');putGuy(S.S,1.0,0,0,-0.35);HW.visible=true;
    P(t,{expr:v<1.3?'thinking':'excited',reachR:[-0.15,1.35,0.62],poleR:[-1,-0.4,0],curlR:0.7,armL:[0.5,0.3],bendL:1.6,curlL:1,headYaw:0.2,headPitch:0.1});
    S.shot([0,1.9,7.2],[0.6,1.6,0]);flash(t,CU.c3,0.15);step(1,'LOOK FOR AN ID','TO CONTACT THE OWNER',t,CU.c3,CU.c4,GRN);
    if(v>0.3)wallet2D(W*0.34,980,0.85*pop(t,CU.c3+0.3),1,seg(v,0.8,1.6));
    if(v>1.9){phoneIcon(W*0.18,640,1.0*pop(t,CU.c3+1.9));txtA('CALL THEM!',W*0.2,1240,58,seg(v,2.0,2.2),{fill:GRN,sw:12})}
    comic('FOUND IT!',W*0.62,580,80,t,CU.c3+1.6,{life:0.8,rot:-0.08,fill:YEL})}
  else if(t<CU.c5){const v=t-CU.c4;const S=scene('stage');setBG('teal');DESK.visible=true;DESK.position.set(0.75,0,0);DESK.rotation.y=0;CLERK.visible=true;CLERK.position.set(1.1,0,-0.85);CLERK.rotation.y=-0.25;DW.visible=v>=1.3;
    putGuy(S.S,-1.25,0,0.25,PI/2);HW.visible=v<1.5;const k=ease(seg(v,0.2,1.2));
    P(t,{expr:v<1.5?'determined':'happy',reachR:[lerp(-0.15,0.0,k),lerp(1.2,1.32,k),lerp(0.45,0.72,k)],poleR:[-1,-0.4,0],curlR:0.6,armL:[0.4,0.2],bendL:0.8,headPitch:0.05});
    S.shot([-0.7,2.3,10.5],[-0.2,1.4,0]);flash(t,CU.c4,0.15);step(2,'HAND IT TO','STAFF OR THE POLICE',t,CU.c4,CU.c5,BLU);
    badge(W*0.86,1000,0.7*pop(t,CU.c4+0.5));txtA('LOST & FOUND',W*0.5,1240,64,seg(v,1.6,1.8),{fill:YEL,sw:14});if(v>1.6)check(W*0.2,640,1.1*pop(t,CU.c4+1.7),GRN)}
  else if(t<CU.c6){const v=t-CU.c5;const S=scene('stage');setBG('pink');putGuy(S.S,0,0,0,0);
    P(t,{expr:v<2.6?'shocked':'happy',mouth:v<2.6?'o':'grin',armL:[v<2.6?1.0:2.5,0.6],armR:[v<2.6?1.0:2.5,0.6],bendL:v<2.6?1.6:0.5,bendR:v<2.6?1.6:0.5,curlL:v<2.6?0.6:0.1,curlR:v<2.6?0.6:0.1,jump:v>2.6?0.06*Math.abs(Math.sin(v*6)):0});
    S.shot([0,2.4,9.5],[0,2.5,0]);flash(t,CU.c5,0.15);
    g.save();g.translate(0,0);study(t,v);g.restore();
    for(let i=0;i<5;i++){const k=clamp((v-0.2-i*0.12)/0.8);if(k>0&&k<1){g.save();g.translate(W*(0.12+0.19*i),lerp(-100,1700,k));g.rotate(k*8+i);g.fillStyle='#7A4A26';g.strokeStyle='#111';g.lineWidth=5;rr(-45,-28,90,56,10);g.fill();g.stroke();g.restore()}}
    txtA('MORE CASH = MORE RETURNED!',W/2,1125,52,seg(v,2.7,2.9),{fill:YEL,sw:12});comic('PEOPLE ARE NICE?!',W/2,200,60,t,CU.c5+3.1,{life:1.4,rot:-0.05,fill:'#fff'})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
