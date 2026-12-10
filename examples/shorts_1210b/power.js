// ===== What should you do if the power goes out in a winter storm? (useful scenario) =====
const TT=22.1;
const CU={c1:3.3,c2:7.0,c3:9.3,c4:12.25,c5:16.85,c6:20.4};
guy.outfit({beanie:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF',BLU='#3FA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- props ----------
mkProp('fl',p=>{part(p,new THREE.CylinderGeometry(0.045,0.045,0.26,16),toon(0x2A2A35),[0,0,0],[1,1,1],[PI/2,0,0],0.006);part(p,new THREE.CylinderGeometry(0.07,0.05,0.08,16),toon(0xFFB020),[0,0,0.16],[1,1,1],[PI/2,0,0],0.006);part(p,new THREE.CircleGeometry(0.06,16),basic(0xFFF6C0),[0,0,0.201],[1,1,1],[0,0,0],0)});
const ST=scene('stage');
const OV=stageProp('oven',p=>{part(p,new THREE.BoxGeometry(1.0,1.0,0.8),toon(0xE8ECF2),[0,0.5,0],[1,1,1],[0,0,0],0.014);part(p,new THREE.BoxGeometry(1.02,0.12,0.82),toon(0x2E2E3A),[0,1.05,0],[1,1,1],[0,0,0],0.01);
  for(let i=0;i<4;i++)part(p,new THREE.CylinderGeometry(0.04,0.04,0.04,12),toon(0x222230),[-0.33+i*0.22,0.98,0.42],[1,1,1],[PI/2,0,0],0);
  part(p,new THREE.BoxGeometry(0.8,0.55,0.02),basic(0xFF7A1A),[0,0.42,0.401],[1,1,1],[0,0,0],0);
  const d=new THREE.Group();d.position.set(0,0.12,0.42);p.add(d);p.userData.door=d;part(d,new THREE.BoxGeometry(0.9,0.62,0.05),toon(0xD7DCE4),[0,0.31,0],[1,1,1],[0,0,0],0.01);part(d,new THREE.BoxGeometry(0.6,0.3,0.06),new THREE.MeshToonMaterial({color:0x332211,gradientMap:GM}),[0,0.33,0],[1,1,1],[0,0,0],0);part(d,new THREE.BoxGeometry(0.6,0.04,0.06),toon(0x888899),[0,0.56,0.05],[1,1,1],[0,0,0],0)});
const GN=stageProp('gen',p=>{part(p,new THREE.BoxGeometry(0.8,0.5,0.5),toon(0xE23B3B),[0,0.45,0],[1,1,1],[0,0,0],0.012);part(p,new THREE.BoxGeometry(0.9,0.06,0.6),toon(0x222230),[0,0.18,0],[1,1,1],[0,0,0],0);for(const s of [-1,1])part(p,new THREE.CylinderGeometry(0.15,0.15,0.08,16),toon(0x222230),[s*0.32,0.15,0.3],[1,1,1],[PI/2,0,0],0.006);
  part(p,cap(0.03,0.6),toon(0x222230),[0,0.95,0],[1,1,1],[0,0,PI/2],0);part(p,new THREE.CylinderGeometry(0.05,0.05,0.18,12),toon(0x555566),[0.3,0.78,0],[1,1,1],[0,0,0],0)});
const FR=stageProp('fridge',p=>{part(p,new THREE.BoxGeometry(1.1,2.3,0.85),toon(0xE8F0F8),[0,1.15,0],[1,1,1],[0,0,0],0.016);part(p,new THREE.BoxGeometry(1.1,0.03,0.02),toon(0x777788),[0,1.5,0.43],[1,1,1],[0,0,0],0);
  part(p,new THREE.BoxGeometry(0.06,0.55,0.07),toon(0x777788),[-0.42,1.05,0.47],[1,1,1],[0,0,0],0);part(p,new THREE.BoxGeometry(0.06,0.35,0.07),toon(0x777788),[-0.42,1.75,0.47],[1,1,1],[0,0,0],0);
  for(let i=0;i<3;i++)part(p,new THREE.BoxGeometry(0.14,0.12,0.02),basic([0xFF3DA6,0x3FA8FF,0xFFD23F][i]),[0.1+i*0.18,1.95-i*0.08,0.435],[1,1,1],[0,0,0.2*i-0.2],0)});
const RM=scene('room');
const BL=(()=>{const b=new THREE.Group();RM.S.add(b);b.visible=false;const M=toon(0x5B8CFF);part(b,new THREE.BoxGeometry(1.25,0.1,1.0),M,[0,0.9,1.25],[1,1,1],[0,0,0],0.01);part(b,new THREE.BoxGeometry(1.25,0.75,0.1),M,[0,0.55,0.72],[1,1,1],[0,0,0],0.01);for(let i=0;i<4;i++)part(b,new THREE.BoxGeometry(1.26,0.08,0.11),toon(0xFFFFFF),[0,0.25+i*0.2,0.715],[1,1,1],[0,0,0],0);return b})();
function stageHide(){OV.visible=false;GN.visible=false;FR.visible=false}
// ---------- 2D ----------
function dark(a){if(a<=0)return;g.fillStyle=`rgba(4,6,28,${a})`;g.fillRect(0,0,W,H)}
function winSnow(t){const c=[[2.2,4.4],[5.4,4.4],[5.4,2.4],[2.2,2.4]].map(([x,y])=>proj(new THREE.Vector3(x,y,-3.37),RM.cam));g.save();g.beginPath();c.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();
  const x0=Math.min(...c.map(p=>p[0])),x1=Math.max(...c.map(p=>p[0])),y0=Math.min(...c.map(p=>p[1])),y1=Math.max(...c.map(p=>p[1]));g.fillStyle='rgba(255,255,255,0.9)';
  for(let i=0;i<70;i++){const k=((t*0.9+hash(i))%1),x=x0+((hash(i*3)+k*0.6)%1)*(x1-x0),y=y0+k*(y1-y0);g.beginPath();g.arc(x,y,3+hash(i*7)*4,0,7);g.fill()}g.restore()}
function coCloud(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,620,560,'rgba(20,22,35,0.92)',RED,40);
  g.fillStyle='rgba(190,195,210,0.9)';for(let i=0;i<7;i++){const a=i/7*PI*2+t*0.6;g.beginPath();g.arc(Math.cos(a)*110,-40+Math.sin(a)*60,90,0,7);g.fill()}g.beginPath();g.arc(0,-40,120,0,7);g.fill();
  txt('CO',0,-20,150,{fill:'#5A5E70',stroke:0});txt('NO SMELL',0,170,56,{fill:'#fff',sw:10});txt('NO COLOR',0,235,56,{fill:YEL,sw:10});
  g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(240,-250);g.lineTo(300,-150);g.lineTo(180,-150);g.closePath();g.fill();g.stroke();txt('!',240,-178,60,{fill:'#111',stroke:0});g.restore()}
function candle(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFF3D6';g.strokeStyle='#111';g.lineWidth=8;rr(-35,-40,70,170,10);g.fill();g.stroke();g.fillStyle='#FFB020';g.beginPath();const f=1+0.15*Math.sin(t*20);g.moveTo(0,-130*f);g.quadraticCurveTo(35,-70,0,-48);g.quadraticCurveTo(-35,-70,0,-130*f);g.fill();g.stroke();g.restore()}
function timer4(x,y,R,f){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,25,0.92)';g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();
  g.strokeStyle='#333';g.lineWidth=R*0.18;g.beginPath();g.arc(0,0,R*0.78,0,7);g.stroke();g.strokeStyle=CYAN;g.beginPath();g.arc(0,0,R*0.78,-PI/2,-PI/2+PI*2*(1-f));g.stroke();
  const m=Math.ceil(240*(1-f)),h=Math.floor(m/60),mm=m%60;txt(h+':'+String(mm).padStart(2,'0'),0,10,R*0.42,{fill:'#fff',sw:10});txt('HOURS',0,R*0.36,R*0.16,{fill:CYAN,stroke:0});g.restore()}
function plug(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,420,300,'rgba(255,248,232,0.97)','#111',36);
  g.fillStyle='#F4F4F8';g.strokeStyle='#111';g.lineWidth=8;rr(-190,-90,120,180,18);g.fill();g.stroke();g.fillStyle='#111';rr(-150,-50,12,40,4);g.fill();rr(-122,-50,12,40,4);g.fill();
  const dx=f*140;g.fillStyle='#2A2A35';rr(-60+dx,-55,110,110,16);g.fill();g.stroke();g.fillStyle='#BFC3CC';rr(-80+dx,-35,24,12,3);g.fill();rr(-80+dx,10,24,12,3);g.fill();
  g.strokeStyle='#2A2A35';g.lineWidth=18;g.beginPath();g.moveTo(50+dx,0);g.quadraticCurveTo(150+dx,0,190,90);g.stroke();
  if(f>0.6){g.strokeStyle=YEL;g.lineWidth=8;for(const a of [-0.6,0,0.6]){g.beginPath();g.moveTo(-90+Math.cos(a+PI)*0,0);g.moveTo(-60+Math.cos(a+PI)*40,Math.sin(a+PI)*40);g.lineTo(-60+Math.cos(a+PI)*70,Math.sin(a+PI)*70);g.stroke()}}g.restore()}
function bigX(x,y,s,t,t0){if(t<t0)return;const k=pop(t,t0,0.25);g.save();g.translate(x,y);g.scale(k*s,k*s);g.rotate(-0.08);cross(0,0,4.2);g.restore()}
function step(n,l1,l2,c,t,t0){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(W/2,290);g.scale(k,k);txt(n+' '+l1,0,-50,78,{fill:'#fff',sw:16});txt(l2,0,58,96,{fill:c,sw:20});g.restore()}
// ---------- staging ----------
const shiver=t=>0.025*Math.sin(t*40);
function openShot(tt){RM.tv&&tvDraw(RM,(c,w,h)=>{c.fillStyle=tt<0.9?'#3A7BD5':'#050508';c.fillRect(0,0,w,h);if(tt<0.9){c.fillStyle='#fff';c.font='900 60px Inter';c.textAlign='center';c.fillText('STORM WARNING',w/2,h/2+20)}});
  putGuy(RM.S,2.3,0,0.4,-0.25);const off=tt>=0.9;
  P(tt,{expr:off?(tt<1.6?'shocked':'scared'):'confused',mouth:'o',wide:off,armL:[0.55,0.9],armR:[0.55,0.9],bendL:1.9,bendR:1.9,curlL:0.8,curlR:0.8,headYaw:off?0.25*Math.sin(tt*3):0,headRoll:shiver(tt),jump:0.006*Math.sin(tt*30)});
  RM.shot(mix([3.9,2.2,8.6],[3.4,2.1,7.6],ease(seg(tt,0,CU.c1))),[2.4,1.65,0]);winSnow(tt);
  const a=tt<0.9?0:(tt<1.15?(Math.sin(tt*90)>0?0.55:0.1):0.55);dark(a)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();stageHide();BL.visible=false;guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);if(RM.cam.fov!==30){RM.cam.fov=30;RM.cam.updateProjectionMatrix()}
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT DO YOU DO IF',W/2,200,74,{sw:16});txt('THE POWER',W/2,300,100,{fill:'#fff',sw:20});txt('GOES OUT?!',W/2,440,140,{fill:CYAN,sw:28});g.restore();
    comic('BZZT!',W*0.74,820,100,t,0.9,{life:1.1,rot:0.12,fill:YEL});comic('BRRR!',W*0.26,1060,80,t,1.9,{life:1.0,rot:-0.1,fill:CYAN})}
  else if(t<CU.c2){const v=t-CU.c1;setBG('radial-gradient(circle at 50% 40%,#FF9A5A,#5A1A0A 80%)');OV.visible=v<2.2;OV.position.set(0.75,0,0);OV.rotation.y=-0.5;OV.userData.door.rotation.x=1.35*ease(seg(v,0,0.4));
    putGuy(ST.S,-0.35,0,0.45,0.75);const gen=v>2.2;GN.visible=gen;GN.position.set(0.75,0,0.1);GN.rotation.y=-0.5;GN.scale.setScalar(1.3*Math.max(0.01,pop(t,CU.c1+2.2)));
    const warm=v<1.7;P(t,{expr:warm?'happy':(v<2.4?'confused':'shocked'),mouth:warm?'grin':'o',reachL:[0.18,1.15,0.62+0.03*Math.sin(t*6)],reachR:[-0.18,1.15,0.62+0.03*Math.sin(t*6+1)],poleL:[1,-0.5,0],poleR:[-1,-0.5,0],curlL:0.15,curlR:0.15,headPitch:0.15,headRoll:warm?0.05*Math.sin(t*3):0});
    if(!warm){guy.pose({...guy.life(t),expr:v<2.4?'confused':'shocked',mouth:'o',wide:true,armL:[0.9,0.5],armR:[0.9,0.5],bendL:1.5,bendR:1.5,curlL:0.1,curlR:0.1,headYaw:gen?0.5:0})}
    ST.shot([0.8,1.8,7.4],[0.15,1.05,0]);if(gen){const e=proj(new THREE.Vector3(0.75+0.3*1.3*Math.cos(0.5),1.05*1.3,0.1),ST.cam);for(let i=0;i<5;i++){const k=((t*0.8+i/5)%1);g.fillStyle=`rgba(120,120,135,${0.6*(1-k)})`;g.beginPath();g.arc(e[0]+k*120,e[1]-k*380,30+k*70,0,7);g.fill()}}flash(t,CU.c1,0.15);
    pill('NEVER HEAT WITH THE OVEN',W/2,300,54,RED,'#fff',t,CU.c1,CU.c1+2.2);pill('NO GENERATORS INSIDE',W/2,300,58,RED,'#fff',t,CU.c1+2.2,CU.c2);
    if(!gen)bigX(W*0.66,900,0.8,t,CU.c1+1.6);if(gen)bigX(W*0.66,850,0.8,t,CU.c1+3.0);comic('SO COZY',W*0.3,640,72,t,CU.c1+0.5,{life:1.0,rot:-0.1,fill:ORG})}
  else if(t<CU.c3){const v=t-CU.c2;setBG('radial-gradient(circle at 50% 40%,#4A5070,#0B0D1A 80%)');putGuy(ST.S,-0.7,0,0.3,0.35);
    const back=ease(seg(v,0,0.7));holder.position.x=-0.7-0.25*back;
    P(t,{expr:'scared',mouth:'o',wide:true,armL:[1.2,0.4],armR:[1.2,0.4],bendL:1.2,bendR:1.2,curlL:0,curlR:0,headPitch:-0.1,legL:[0.3*Math.sin(t*10)*(1-back),0,0],jump:0.01*Math.sin(t*20)});
    ST.shot([0,1.8,11],[0.2,1.5,0]);flash(t,CU.c2,0.15);
    coCloud(W*0.66,820,0.85*pop(t,CU.c2+0.15),t);pill('CARBON MONOXIDE',W/2,300,64,'#5A5E70','#fff',t,CU.c2,CU.c3);
    txtA('GENERATORS: OUTSIDE ONLY, 20 FT FROM WINDOWS',W/2,1250,36,seg(v,1.0,1.3),{fill:YEL,sw:9})}
  else if(t<CU.c4){const v=t-CU.c3;tvDraw(RM,(c,w,h)=>{c.fillStyle='#050508';c.fillRect(0,0,w,h)});putGuy(RM.S,2.5,0,0.6,-0.1);
    const sw=0.12*Math.sin(t*1.6);const hp=[-0.12+sw,1.3,0.6];props.fl.visible=true;props.fl.position.set(hp[0],hp[1]+0.05,hp[2]+0.05);props.fl.rotation.set(-0.1,sw*0.8,0);
    P(t,{expr:v<1.2?'determined':'happy',mouth:'smile',reachR:hp,poleR:[-1,-0.5,0],curlR:0.9,armL:[0.35,0.2],bendL:0.8,curlL:0.5,headYaw:0.1+sw,headPitch:0.05});
    RM.shot([5.2,2.2,7.6],[2.1,1.45,0.3]);dark(0.6);
    holder.updateMatrixWorld(true);const a=proj(props.fl.localToWorld(new THREE.Vector3(0,0,0.2)),RM.cam),b=proj(props.fl.localToWorld(new THREE.Vector3(0,-0.4,4)),RM.cam);
    g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(a[0],a[1],b[0],b[1]);gr.addColorStop(0,'rgba(255,240,170,0.55)');gr.addColorStop(1,'rgba(255,240,170,0)');g.fillStyle=gr;const ang=Math.atan2(b[1]-a[1],b[0]-a[0]),L=Math.hypot(b[0]-a[0],b[1]-a[1]);
    g.translate(a[0],a[1]);g.rotate(ang);g.beginPath();g.moveTo(0,-10);g.lineTo(L,-L*0.35);g.lineTo(L,L*0.35);g.lineTo(0,10);g.closePath();g.fill();g.restore();
    flash(t,CU.c3,0.15);step('1.','FLASHLIGHTS,','NOT CANDLES',YEL,t,CU.c3+0.05);candle(W*0.8,800,1.1*pop(t,CU.c3+1.6),t);bigX(W*0.8,780,0.6,t,CU.c3+2.2)}
  else if(t<CU.c5){const v=t-CU.c4;setBG('radial-gradient(circle at 50% 40%,#7FE3FF,#123A66 80%)');FR.visible=true;FR.position.set(0.55,0,-0.2);FR.rotation.y=-0.35;
    putGuy(ST.S,-0.6,0,0.55,0.55);const grab=ease(seg(v,0.1,0.7))*(1-ease(seg(v,1.0,1.4)));
    P(t,{expr:v<1.0?'happy':(v<2.2?'determined':'smug'),mouth:v<1.0?'grin':'smile',reachR:mix([-0.25,1.0,0.45],[-0.05,1.25,0.8],grab),poleR:[-1,-0.5,0],curlR:0.6,armL:[0.3,0.2],bendL:0.9,curlL:0.5,headYaw:v>1.0&&v<2.2?-0.4:0.1,headPitch:0.05});
    ST.shot([0.2,1.8,8.2],[0.05,1.5,0]);flash(t,CU.c4,0.15);step('2.','KEEP THE','FRIDGE SHUT',CYAN,t,CU.c4+0.05);
    if(v>1.0&&v<2.0)comic('NOPE!',W*0.3,800,96,t,CU.c4+1.05,{life:0.9,rot:-0.1,fill:RED});
    if(v>1.9){timer4(W*0.75,780,150*pop(t,CU.c4+1.95),easeOut(seg(v,2.2,4.5)));txtA('FOOD SAFE ~4 HOURS',W/2,470,58,seg(v,2.0,2.3),{fill:'#fff',sw:12});txtA('FULL FREEZER: ~48 H',W/2,540,44,seg(v,3.0,3.3),{fill:CYAN,sw:10})}}
  else if(t<CU.c6){const v=t-CU.c5;tvDraw(RM,(c,w,h)=>{c.fillStyle='#050508';c.fillRect(0,0,w,h)});putGuy(RM.S,0,0.12,1.75,PI);BL.visible=v>1.6;BL.position.y=v>1.6?0.4*(1-ease(seg(v,1.6,2.1))):0;
    const sn=v>1.6;P(t,{...SIT,expr:sn?'relieved':'thinking',mouth:'smile',armL:sn?[0.6,0.2]:[0.35,0.3],armR:sn?[0.6,-0.2]:[0.35,0.3],bendL:sn?1.8:0.9,bendR:sn?1.8:0.9,curlL:0.8,curlR:0.8,headRoll:sn?0.04*Math.sin(t*2):shiver(t),headPitch:0.05});
    RM.cam.fov=44;RM.cam.updateProjectionMatrix();RM.shot([1.5,2.5,-2.85],[0,1.3,1.75]);dark(0.45);flash(t,CU.c5,0.15);
    step('3.','UNPLUG &','BUNDLE UP',PINK,t,CU.c5+0.05);if(v<2.0)plug(W*0.5,480,0.75*pop(t,CU.c5+0.4),ease(seg(v,0.9,1.4)));
    if(v>1.9)comic('AHHH, WARM',W*0.5,560,80,t,CU.c5+2.0,{life:1.2,rot:0.06,fill:ORG})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
