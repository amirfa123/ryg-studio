// ===== Why does your voice sound so weird on recordings? (body/everyday) =====
const TT=18.85;
const CU={c1:3.25,c2:7.3,c3:10.85,c4:13.45,c5:15.5,c6:17.3};
guy.outfit({headphones:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF',BLU='#3FA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const talk=t=>({mouth:'o',mouthSize:0.35+0.4*Math.abs(Math.sin(t*13))});
mkProp('ph',p=>{part(p,new THREE.BoxGeometry(0.16,0.3,0.03),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.006);const sc=new THREE.MeshBasicMaterial({color:0x7FD3FF});part(p,new THREE.PlaneGeometry(0.13,0.26),sc,[0,0,0.016],[1,1,1],[0,0,0],0);p.userData.scr=sc.color});
const ST=scene('stage');
const DESK=stageProp('desk',p=>{part(p,new THREE.BoxGeometry(1.8,0.08,0.8),toon(0x2A2440),[0,0.95,0],[1,1,1],[0,0,0],0.01);for(const x of [-0.82,0.82])part(p,new THREE.BoxGeometry(0.08,0.95,0.7),toon(0x1C1830),[x,0.47,0],[1,1,1],[0,0,0],0.006);
  part(p,new THREE.CylinderGeometry(0.12,0.14,0.04,20),toon(0x111118),[0.45,1.01,0.05],[1,1,1],[0,0,0],0.004);part(p,cap(0.015,0.42),toon(0x111118),[0.45,1.24,0.05]);part(p,cap(0.07,0.12),toon(0x3A3A48),[0.45,1.52,0.1],[1,1,1],[0.3,0,0],0.006);
  for(let i=0;i<5;i++)part(p,new THREE.BoxGeometry(0.6,0.6,0.06),toon(i%2?0x3A2F66:0x4A3D80),[-1.6+i*0.8,1.9+0.3*(i%2),-1.2],[1,1,1],[0,0,0],0.006)});
const CT=scene('city');
// ---------- 2D ----------
function waves(x,y,dir,n,col,t,spd=1,R=60,spread=0.6){g.save();g.strokeStyle=col;g.lineCap='round';for(let i=0;i<n;i++){const k=(((t*spd+i/n)%1)+1)%1;g.globalAlpha=1-k;g.lineWidth=12;g.beginPath();g.arc(x,y,R+k*220,dir-spread,dir+spread);g.stroke()}g.restore()}
function head2D(x,y,s,t,mode){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,700,700,'rgba(255,248,232,0.97)','#111',48);
  // side head
  g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(-30,-30,210,0,7);g.fill();g.stroke();g.beginPath();g.ellipse(175,40,40,30,0,0,7);g.fill();g.stroke();
  // skull outline inside
  if(mode>=1){g.strokeStyle='rgba(120,110,100,0.8)';g.lineWidth=16;g.setLineDash([]);g.beginPath();g.arc(-30,-40,170,PI*0.85,PI*2.25);g.stroke()}
  // ear on the left side
  g.fillStyle='#FFC12A';g.beginPath();g.ellipse(-120,0,34,52,0,0,7);g.fill();g.stroke();g.fillStyle='#FF6A8A';g.beginPath();g.arc(-60,10,30,0,7);g.fill();g.stroke();txt('EAR',-60,80,34,{fill:'#111',stroke:0});
  // mouth
  g.fillStyle='#111';g.beginPath();g.ellipse(170,110,24,16,0,0,7);g.fill();
  if(mode===0||mode===2){// air path around outside
    g.strokeStyle=CYAN;g.lineWidth=14;g.setLineDash([26,18]);g.lineDashOffset=-t*120;g.beginPath();g.moveTo(200,120);g.bezierCurveTo(330,260,-150,330,-150,60);g.stroke();g.setLineDash([]);txt('AIR',150,290,54,{fill:'#1A9FB0',sw:0,stroke:0})}
  if(mode>=1){// bone vibration rings
    for(let i=0;i<4;i++){const k=((t*1.6+i/4)%1);g.strokeStyle=`rgba(255,138,61,${1-k})`;g.lineWidth=12;g.beginPath();g.arc(120,60,30+k*190,PI*0.6,PI*1.45);g.stroke()}txt('BONE',-20,-150,58,{fill:ORG,sw:10})}
  if(mode===2){cross(-20,-150,1.6)}
  g.restore()}
function eq(x,y,s,lowBoost,hiBoost,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,560,300,'rgba(10,12,25,0.9)',ORG,30);
  for(let i=0;i<8;i++){const lo=1-i/7;const h=60+40*Math.abs(Math.sin(t*6+i))+160*(lowBoost*lo+hiBoost*(1-lo));g.fillStyle=i<4?ORG:CYAN;rr(-235+i*60,110-h,44,h,8);g.fill()}
  txt('LOW',-150,-112,36,{fill:ORG,stroke:0});txt('HIGH',150,-112,36,{fill:CYAN,stroke:0});g.restore()}
function squeak(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,560,240,'rgba(255,248,232,0.97)','#111',30);g.strokeStyle=PINK;g.lineWidth=8;g.beginPath();for(let xx=-240;xx<=240;xx+=4)g.lineTo(xx,Math.sin(xx*0.18+t*30)*60*Math.sin((xx+240)/480*PI));g.stroke();g.restore()}
function friend(x,y,s,col,t,ph,say){g.save();g.translate(x,y+Math.abs(Math.sin(t*5+ph))*-14);g.scale(s,s);silhouette(0,0,1,col);g.fillStyle='#111';g.beginPath();g.arc(-16,-64,6,0,7);g.arc(16,-64,6,0,7);g.fill();g.restore();
  if(say){g.save();g.translate(x,y-190*s);panel(0,0,190,80,'rgba(255,255,255,0.97)','#111',30);txt(say,0,4,40,{fill:'#111',stroke:0});g.restore()}}
// ---------- staging ----------
function phoneAt(hp,col){props.ph.visible=true;props.ph.position.set(hp[0],hp[1]+0.08,hp[2]+0.02);props.ph.rotation.set(-0.2,0,0);props.ph.userData.scr.set(col)}
function openShot(tt){setBG('radial-gradient(circle at 50% 40%,#7A3FD1,#1A0B3A 80%)');DESK.visible=true;DESK.position.set(0,0,-0.9);putGuy(ST.S,-0.1,0,0.25,0);
  const hp=[-0.08,1.5,0.62];phoneAt(hp,0x7FD3FF);props.ph.rotation.set(0.25,0,0);
  P(tt,{expr:tt<1.0?'confused':(tt<2.2?'shocked':'confused'),mouth:'o',wide:tt>1.0,reachR:hp,poleR:[-1,-0.5,0],curlR:0.7,reachL:[0.27,1.8,0.38],poleL:[1,-0.6,0],curlL:0.4,headPitch:0.15,headYaw:-0.12,headRoll:0.06*Math.sin(tt*2)});
  ST.shot(mix([0.4,1.95,7.6],[0.25,1.9,6.6],ease(seg(tt,0,CU.c1))),[0,1.5,0]);
  holder.updateMatrixWorld(true);const pp=proj(props.ph.localToWorld(new THREE.Vector3(0,0.1,0)),ST.cam);waves(pp[0],pp[1],-PI/2,3,PINK,tt,1.4,30,0.5)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();DESK.visible=false;guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHY DOES YOUR VOICE',W/2,200,70,{sw:16});txt('SOUND SO',W/2,300,100,{fill:'#fff',sw:20});txt('WEIRD?!',W/2,440,150,{fill:PINK,sw:28});g.restore();
    comic('IS THAT ME?!',W*0.5,1150,88,t,1.1,{life:1.4,rot:-0.06,fill:YEL})}
  else if(t<CU.c2){const v=t-CU.c1;setBG('radial-gradient(circle at 50% 40%,#2FD6C8,#0A3A44 80%)');putGuy(ST.S,-0.55,0,0.3,0.45);
    P(t,{expr:v<1.5?'happy':'thinking',...talk(t),armL:[0.7,0.4],bendL:1.3,curlL:0,armR:[0.5,-0.2],bendR:1.0,curlR:0.4,headYaw:0.15,jump:0.008*Math.sin(t*3)});
    ST.shot([0,1.8,9.6],[0.4,1.5,0]);flash(t,CU.c2,0.15);flash(t,CU.c1,0.15);
    head2D(W*0.62,820,0.9*pop(t,CU.c1+0.2),t,v<2.6?-1:0);pill('YOU HEAR YOURSELF 2 WAYS',W/2,300,52,CYAN,'#111',t,CU.c1,CU.c2);
    if(v>2.6)comic('1. AIR',W*0.62,1220,80,t,CU.c1+2.7,{life:1.4,rot:0.05,fill:CYAN})}
  else if(t<CU.c3){const v=t-CU.c2;setBG('radial-gradient(circle at 50% 40%,#FFA24A,#5A1E05 80%)');putGuy(ST.S,0.55,0,0.3,-0.4);
    const tap=Math.max(0,Math.sin(t*9));P(t,{expr:v<1.6?'excited':'smug',...talk(t),reachR:[-0.05,2.15+0.05*tap,0.15],poleR:[-1,0.3,0],curlR:0.3,armL:[0.4,0.3],bendL:1.0,curlL:0.5,headRoll:0.04*tap,jump:0.006*tap});
    ST.shot([0,1.8,9.6],[-0.4,1.5,0]);flash(t,CU.c2,0.15);
    head2D(W*0.38,760,0.85*pop(t,CU.c2+0.1),t,1);pill('2. THROUGH YOUR SKULL',W/2,300,56,ORG,'#fff',t,CU.c2,CU.c3);
    if(v>1.6)eq(W*0.38,1170,0.85*pop(t,CU.c2+1.7),ease(seg(v,1.8,2.6)),0,t);if(v>2.1)comic('DEEP!',W*0.78,700,90,t,CU.c2+2.2,{life:1.1,rot:0.1,fill:ORG})}
  else if(t<CU.c4){const v=t-CU.c3;setBG('radial-gradient(circle at 50% 40%,#FF5FA8,#3A0B2E 80%)');DESK.visible=true;DESK.position.set(0.2,0,-1.0);putGuy(ST.S,-0.45,0,0.35,0.35);
    const hp=[0.05,1.55,0.72];phoneAt(hp,0xFF3D3D);
    P(t,{expr:'determined',...talk(t),reachR:hp,poleR:[-1,-0.6,0],curlR:0.7,armL:[0.4,0.2],bendL:0.9,curlL:0.5,headPitch:0.05,headYaw:0.25});
    ST.shot([0.6,1.8,8.6],[0.1,1.5,0]);flash(t,CU.c3,0.15);
    const rp=pop(t,CU.c3+0.15);if(rp>0){g.save();g.translate(W*0.76,620);g.scale(rp,rp);g.fillStyle=RED;g.beginPath();g.arc(-70,0,22,0,7);g.fill();txt('REC',30,4,60,{fill:'#fff',sw:12});g.restore()}
    head2D(W*0.5,1050,0.55*pop(t,CU.c3+1.0),t,2);pill('MIC CATCHES AIR ONLY',W/2,300,58,PINK,'#fff',t,CU.c3,CU.c4)}
  else if(t<CU.c5){const v=t-CU.c4;CT.mood('night');putGuy(CT.S,2.0,0.18,-3.7,0);const hp=[-0.2,1.7,0.5];phoneAt(hp,0x7FD3FF);
    const cringe=v>0.7;P(t,{expr:cringe?'panic':'confused',mouth:cringe?'teeth':'o',reachR:hp,poleR:[-1,-0.5,0],curlR:0.7,...(cringe?{reachL:[0.25,1.98,0.42],poleL:[1,-0.3,0],curlL:0.1}:{armL:[0.4,0.3],bendL:1.0}),headPitch:0.12,headYaw:cringe?0.3:0,headRoll:cringe?0.08*Math.sin(t*20):0});
    CT.shot([2.7,2.1,5.6],[2.0,1.6,-3.7]);flash(t,CU.c4,0.15);
    squeak(W/2,1130,0.9*pop(t,CU.c4+0.2),t);pill('THIN + SQUEAKY',W/2,300,70,PINK,'#fff',t,CU.c4,CU.c5);comic('EWWW!',W*0.76,900,96,t,CU.c4+0.8,{life:1.1,rot:0.12,fill:YEL})}
  else if(t<CU.c6){const v=t-CU.c5;setBG('radial-gradient(circle at 50% 40%,#5A8CFF,#0D1B4A 80%)');putGuy(ST.S,0,0,0.3,0);
    P(t,{expr:v<0.6?'shocked':'sad',mouth:'o',wide:v<0.6,armL:[0.9,0.6],armR:[0.9,0.6],bendL:1.4,bendR:1.4,curlL:0,curlR:0,jump:v<0.5?0.08*Math.sin(v/0.5*PI):0,headPitch:-0.05});
    ST.shot([0,1.9,8.6],[0,1.55,0]);flash(t,CU.c5,0.15);
    pill('THAT\'S THE REAL YOU!',W/2,300,66,BLU,'#fff',t,CU.c5,CU.c6);
    friend(W*0.15,1220,0.9,'#FF8A3D',t,0,v>0.4?'YEP':0);friend(W*0.85,1220,0.9,'#9B6BFF',t,1.5,v>0.7?'SAME':0);friend(W*0.15,640,0.7,'#5BE37A',t,3,v>1.0?'LOL':0);friend(W*0.85,640,0.7,'#FF3DA6',t,4.5,0)}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
