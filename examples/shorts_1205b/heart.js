// ===== Why does your heart pound during a GTA 6 police chase? (body/everyday + GTA 6) =====
const TT=19.9;
const CU={c1:3.70,c2:6.55,c3:9.40,c4:12.10,c5:15.70,c6:18.30};
guy.outfit({headphones:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const R=scene('room');const C=scene('city');C.car.c.visible=false;
const BEAT=(t,bpm)=>{const p=(((t*bpm/60)%1)+1)%1;return 1+0.18*Math.exp(-p*14)+0.1*Math.exp(-Math.max(0,p-0.18)*14)*(p>0.18)};
// ---------- TV: original chase game (night road, police lights) ----------
function chaseTV(t){tvDraw(R,(c,w,h)=>{c.fillStyle='#0B0D2E';c.fillRect(0,0,w,h);c.fillStyle='#2A2350';for(let i=0;i<9;i++){const bh=80+hash(i)*140,x=((i*90-t*160)%(w+120)+w+120)%(w+120)-90;c.fillRect(x,h*0.62-bh,70,bh)}
  c.fillStyle='#33304A';c.fillRect(0,h*0.62,w,h*0.38);c.fillStyle='#FFD23F';for(let i=0;i<8;i++){const x=((i*110-t*500)%(w+110)+w+110)%(w+110)-60;c.fillRect(x,h*0.8,60,8)}
  c.fillStyle='#FF3D7F';c.fillRect(w*0.55,h*0.66,130,40);c.fillRect(w*0.58,h*0.6,80,26);c.fillStyle='#fff';c.fillRect(w*0.12,h*0.66,130,40);c.fillRect(w*0.15,h*0.6,80,26);
  const on=((Math.floor(t*6)%2)+2)%2;c.fillStyle=on?'#FF2A2A':'#2A6BFF';c.fillRect(w*0.17,h*0.56,30,12);c.fillStyle=on?'#2A6BFF':'#FF2A2A';c.fillRect(w*0.22,h*0.56,30,12);
  c.fillStyle=on?'rgba(255,40,40,0.18)':'rgba(40,100,255,0.18)';c.fillRect(0,0,w,h)})}
function sirenWash(t,a=0.18){const on=((Math.floor(t*6)%2)+2)%2;g.save();g.globalAlpha=a;const gr=g.createRadialGradient(on?W*0.1:W*0.9,H*0.3,50,on?W*0.1:W*0.9,H*0.3,H*0.7);gr.addColorStop(0,on?'#FF2A2A':'#2A6BFF');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
function onCouch(tt,o={}){putGuy(R.S,0,0.12,1.75,PI);props.pad.visible=true;props.pad.position.set(0,1.0,0.62);
  P(tt,{...SIT,expr:'excited',reachL:[0.15,1.0,0.6],reachR:[-0.15,1.0,0.6],headYaw:0.05*Math.sin(tt*3),jump:0.02*Math.abs(Math.sin(tt*9)),...o})}
function rshot(p,l,fov=30){R.cam.fov=fov;R.cam.updateProjectionMatrix();R.shot(p,l)}
// ---------- 2D ----------
function ecg(x,y,w,h,t,bpm,col='#FF4A4A'){g.save();g.strokeStyle=col;g.lineWidth=8;g.lineJoin='round';g.shadowColor=col;g.shadowBlur=14;g.beginPath();const per=w*60/bpm/3;
  for(let i=0;i<=w;i+=4){const ph=((i+t*w/3)%per)/per;let v=0;if(ph>0.4&&ph<0.45)v=-0.3;else if(ph>0.45&&ph<0.5)v=1;else if(ph>0.5&&ph<0.55)v=-0.45;else if(ph>0.7&&ph<0.8)v=0.18*Math.sin((ph-0.7)*PI*10);i?g.lineTo(x+i,y-v*h):g.moveTo(x+i,y-v*h)}g.stroke();g.restore()}
function bpmCard(x,y,s,bpm,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,860,330,'rgba(12,8,20,0.92)','#FF4A4A',36);const b=BEAT(t,bpm);heart(-310,-20,1.25*b);ecg(-200,-20,560,70,t,bpm);txt(Math.round(bpm)+' BPM',150,100,84,{fill:'#fff',sw:14});g.restore()}
function bodyDia(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,560,700,'rgba(12,8,20,0.92)','#FFD23F',36);
  g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=9;g.beginPath();g.arc(0,-230,70,0,7);g.fill();g.stroke();rr(-130,-150,260,400,90);g.fill();g.stroke();
  // kidneys + adrenal caps
  for(const sx of [-1,1]){g.fillStyle='#B0413E';g.beginPath();g.ellipse(sx*60,110,30,48,0,0,7);g.fill();g.stroke();const glow=0.5+0.5*Math.sin(t*10);g.fillStyle=`rgb(255,${200+40*glow},40)`;g.shadowColor='#FFD23F';g.shadowBlur=30*k;g.beginPath();g.moveTo(sx*60-28,72);g.quadraticCurveTo(sx*60,30,sx*60+28,72);g.closePath();g.fill();g.shadowBlur=0;g.stroke()}
  // heart
  const b=BEAT(t,lerp(70,140,k));g.save();g.translate(-20,-60);g.scale(0.9*b,0.9*b);heart(0,0,1);g.restore();
  // adrenaline drops flowing up
  if(k>0){for(let i=0;i<14;i++){const p=((t*1.2+i/14)%1);const sx=i%2?60:-60;const px=lerp(sx,-20,p)+Math.sin(p*9+i)*14,py=lerp(60,-60,p);g.globalAlpha=k*(1-p*0.6);g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.arc(px,py,12,0,7);g.fill();g.stroke()}g.globalAlpha=1}
  txt('ADRENAL GLANDS',0,300,40,{fill:'#FFD23F',sw:8});g.restore()}
function eyeDia(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,420,300,'rgba(12,8,20,0.92)','#3FF0FF',30);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=9;g.beginPath();g.ellipse(0,-10,150,90,0,0,7);g.fill();g.stroke();
  g.fillStyle='#2E9E8A';g.beginPath();g.arc(0,-10,72,0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(0,-10,lerp(22,56,k),0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(20,-32,10,0,7);g.fill();txt('PUPILS',0,115,44,{fill:'#3FF0FF',sw:9});g.restore()}
function palmDia(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,420,300,'rgba(12,8,20,0.92)','#7FD3FF',30);g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=9;rr(-80,-40,160,110,40);g.fill();g.stroke();
  for(let i=0;i<4;i++){rr(-78+i*42,-120,34,90,17);g.fill();g.stroke()}rr(70,-10,80,34,17);g.fill();g.stroke();
  for(let i=0;i<7;i++){const p=((t*0.8+i/7)%1);const kk=clamp(k*2-i*0.15);if(kk<=0)continue;const px=-70+hash(i*3)*140,py=-60+hash(i*7)*100+p*40;g.globalAlpha=kk*(1-p*0.5);g.fillStyle='#7FD3FF';g.beginPath();g.moveTo(px,py-18);g.quadraticCurveTo(px+14,py+4,px,py+10);g.quadraticCurveTo(px-14,py+4,px,py-18);g.fill();g.stroke()}g.globalAlpha=1;txt('SWEAT',0,115,44,{fill:'#7FD3FF',sw:9});g.restore()}
function brainBubble(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=9;for(const [cx,cy,rr2] of [[-120,0,110],[0,-40,130],[120,0,110],[0,50,110]]){g.beginPath();g.arc(cx,cy,rr2,0,7);g.fill()}
  for(const [cx,cy,rr2] of [[-120,0,110],[0,-40,130],[120,0,110],[0,50,110]]){g.beginPath();g.arc(cx,cy,rr2,0,7);g.stroke()}for(const [cx,cy,rr2] of [[-120,0,108],[0,-40,128],[120,0,108],[0,50,108]]){g.beginPath();g.arc(cx,cy,rr2,0,7);g.fill()}
  g.beginPath();g.arc(-60,200,26,0,7);g.fill();g.stroke();g.beginPath();g.arc(-30,250,14,0,7);g.fill();g.stroke();
  g.fillStyle='#FF9DBB';g.beginPath();g.ellipse(-175,-10,60,46,0,0,7);g.fill();g.stroke();g.strokeStyle='#C9567A';g.lineWidth=6;for(let i=0;i<3;i++){g.beginPath();g.arc(-175+(i-1)*24,-10,20,0.5,2.6);g.stroke()}
  txt('IT\'S JUST',55,-30,58,{fill:'#111',stroke:0});txt('A GAME',55,40,66,{fill:'#2E86DE',stroke:0});g.restore()}
function alarmBell(x,y,s,t){const on=Math.floor(t*8)%2;g.save();g.translate(x,y);g.scale(s,s);g.rotate(0.15*Math.sin(t*40));g.fillStyle=on?'#FF2A2A':'#C81E1E';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,0,110,PI,0);g.lineTo(110,60);g.lineTo(-110,60);g.closePath();g.fill();g.stroke();g.fillStyle='#FFF2B0';rr(-130,60,260,40,14);g.fill();g.stroke();
  if(on){g.strokeStyle='#FFD23F';g.lineWidth=12;g.lineCap='round';for(const a of [-2.4,-1.9,-1.2,-0.7]){g.beginPath();g.moveTo(Math.cos(a)*150,Math.sin(a)*150);g.lineTo(Math.cos(a)*200,Math.sin(a)*200);g.stroke()}}g.restore()}
// ---------- shots ----------
const P0=[2.5,2.25,-2.75],L0=[0.1,1.45,1.6];
function openShot(tt){chaseTV(tt);clockDraw(R,23,40);onCouch(tt,{expr:'excited',headPitch:0.05});rshot(mix(P0,[2.3,2.15,-2.25],ease(seg(tt,0,CU.c1))),L0,40);sirenWash(tt,0.14);
  const b=BEAT(tt,120);heart(W*0.82,1080,1.5*b)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);C.cop.c.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.2,CU.c1));g.save();g.globalAlpha=a;txt('WHY DOES YOUR',W/2,220,84,{sw:18});txt('HEART POUND?',W/2,350,128,{fill:'#FF4A4A',sw:26});txt('IN A GTA 6 POLICE CHASE',W/2,470,56,{fill:'#3FF0FF',sw:12});g.restore();
    comic('BA-DUM!',W*0.25,1130,90,t,1.3,{life:0.9,rot:-0.08,fill:'#FF4A4A'})}
  else if(t<CU.c2){const u=t-CU.c1;C.mood('night');const gx=lerp(-6,3,u/(CU.c2-CU.c1));putGuy(C.S,gx,0,1.2,PI/2);P(t,{...run(t),expr:'panic'});
    C.cop.c.visible=true;C.cop.c.position.set(gx-4.2+0.4*Math.sin(u*2),0,1.0);C.cop.c.rotation.y=0;const on=((Math.floor(t*6)%2)+2)%2;C.copR.color.setHex(on?0xFF2A2A:0x330808);C.copB.color.setHex(on?0x08103A:0x2A6BFF);
    C.shot([gx+6.5,2.0,2.4],[gx-3,1.6,1.0]);sirenWash(t,0.22);flash(t,CU.c1,0.15);
    pill('FIGHT OR FLIGHT!',W/2,300,70,'#FF4A4A','#fff',t,CU.c1+0.9,CU.c2);comic('WEE-OO WEE-OO',W*0.5,1150,80,t,CU.c1+0.1,{life:1.2,rot:-0.05,fill:'#3FF0FF'});comic('RUN!!',W*0.72,980,110,t,CU.c1+1.6,{life:0.9,rot:0.1,fill:'#FFD23F'})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');putGuy(S.S,0.35,0,0,-0.2);const k=seg(u,0.2,2.6);const b=Math.sin(t*14);
    P(t,{expr:u<0.8?'shocked':'panic',reachL:[0.12,1.22,0.62],armR:[0.5+0.1*b,-0.2],bendR:0.9,curlR:1,curlL:0.2,jump:0.02*Math.abs(b),wide:true});
    S.shot([0,1.9,8.2],[0,2.05,0]);setBG('radial-gradient(circle at 50% 45%,#8E1B2E,#22060C 75%)');flash(t,CU.c2,0.15);
    const s=pop(t,CU.c2+0.05);g.save();g.translate(W*0.29,500);g.scale(s,s);bodyDia(0,0,0.86,k,t);g.restore();
    txt('ADRENALINE',W/2,150,108,{fill:'#FFD23F',sw:22});
    if(u>1.6){const s2=pop(t,CU.c2+1.6);g.save();g.translate(W*0.745,600);g.scale(s2,s2);bpmCard(0,0,0.56,lerp(72,140,seg(u,1.6,2.8)),t);g.restore()}
    comic('WHOOSH!',W*0.75,330,80,t,CU.c2+0.2,{life:0.9,rot:0.1,fill:'#FFD23F'})}
  else if(t<CU.c4){const u=t-CU.c3;const S=scene('stage');putGuy(S.S,0,0,0,0);const sh=0.012*Math.sin(t*60);
    P(t,{expr:u<1.3?'shocked':'scared',wide:true,armL:[0.4,0.3],armR:[0.4,-0.3],bendL:1.2,bendR:1.2,curlL:0.2,curlR:0.2,headYaw:sh});
    S.shot(mix([0,2.5,5.6],[0,2.45,4.8],ease(seg(u,0,2.7))),[0,2.0,0]);setBG('radial-gradient(circle at 50% 50%,#0F6E78,#062A35 75%)');flash(t,CU.c3,0.15);
    const k1=ease(seg(u,0.1,0.9)),k2=seg(u,1.0,2.4);eyeDia(W*0.27,330,1.15*pop(t,CU.c3+0.05),k1,t);if(u>0.95)palmDia(W*0.73,330,1.15*pop(t,CU.c3+0.95),k2,t);
    if(u<1.2)comic('WIDE OPEN',W*0.27,560,64,t,CU.c3+0.4,{life:0.8,rot:-0.06,fill:'#3FF0FF'});else comic('DRIP DRIP',W*0.73,560,64,t,CU.c3+1.4,{life:0.9,rot:0.06,fill:'#7FD3FF'})}
  else if(t<CU.c5){const u=t-CU.c4;chaseTV(t);clockDraw(R,23,45);
    onCouch(t,{expr:u<2.9?'thinking':'panic',headYaw:u<2.9?0.25:0.05*Math.sin(t*20),jump:u<2.9?0.01:0.04*Math.abs(Math.sin(t*14))});
    rshot(mix([1.0,2.2,-2.6],[0.6,2.1,-2.0],ease(seg(u,0,3.6))),[0,1.6,1.6],36);sirenWash(t,0.1);flash(t,CU.c4,0.15);
    const s=pop(t,CU.c4+0.1);g.save();g.translate(W*0.5,330);g.scale(s,s);brainBubble(0,0,1.3,t);g.restore();
    if(u>2.9){alarmBell(W*0.5,860,1.1*pop(t,CU.c4+2.9),t);g.save();g.globalAlpha=0.12*(Math.floor(t*8)%2);g.fillStyle='#FF0000';g.fillRect(0,0,W,H);g.restore();comic('BODY: DANGER!!',W*0.5,1150,80,t,CU.c4+3.0,{life:0.7,rot:-0.05,fill:'#FF4A4A'})}}
  else if(t<CU.c6){const u=t-CU.c5;chaseTV(t);clockDraw(R,23,46);putGuy(R.S,0,0,0.3,PI);props.pad.visible=true;props.pad.position.set(0,1.0,0.62);const j=Math.max(0,Math.sin(PI*seg(u,0.1,0.75)));
    P(t,{expr:u<1.3?'panic':'confused',jump:0.45*j,reachL:[0.15,1.0,0.6],reachR:[-0.15,1.0,0.6],headYaw:u>1.3?0.3*Math.sin(u*3):0});
    rshot(mix([2.6,2.6,-3.0],[3.4,3.0,-4.2],ease(seg(u,0,2.6))),[0,1.4,0.6],40);sirenWash(t,0.16);flash(t,CU.c5,0.15);
    const s1=pop(t,CU.c5+0.2),s2=pop(t,CU.c5+1.3);g.save();g.translate(W*0.5,260);g.scale(s1,s1);txt('REAL ALARM',0,0,112,{fill:'#FF4A4A',sw:22});g.restore();check(W*0.92,260,1.2*s1);
    if(u>1.3){g.save();g.translate(W*0.5,410);g.scale(s2,s2);txt('FAKE CHASE',0,0,112,{fill:'#3FF0FF',sw:22});g.restore();cross(W*0.92,410,1.2*s2)}
    comic('LOL',W*0.25,1120,100,t,CU.c5+1.6,{life:0.9,rot:-0.1,fill:'#FFD23F'})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
