// ===== What happens if you sleep 20 hours straight after a GTA 6 marathon? (body + GTA 6) =====
const TT=18.65;
const CU={c1:4.37,c2:6.0,c3:8.0,c4:11.19,c5:13.67,c6:17.04};
guy.outfit({headphones:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const B=scene('bed');const K=scene('kitchen');
function gameMon(tt){B.mon((c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2A0E5A');gr.addColorStop(0.55,'#FF5E8A');gr.addColorStop(1,'#FFB36B');c.fillStyle=gr;c.fillRect(0,0,w,h);
  c.fillStyle='#1C1450';for(let i=0;i<9;i++){const bw=30+hash(i)*20,bh=40+hash(i*3)*70;c.fillRect(i*46-10,h*0.55-bh,bw,bh)}
  c.fillStyle='#2E2B40';c.beginPath();c.moveTo(w*0.42,h*0.55);c.lineTo(w*0.58,h*0.55);c.lineTo(w,h);c.lineTo(0,h);c.fill();c.strokeStyle='#FFD23F';c.lineWidth=6;for(let i=0;i<5;i++){const p=((i/5+tt*1.6)%1);const y=h*0.55+p*p*h*0.45;c.beginPath();c.moveTo(w/2,y);c.lineTo(w/2,y+8+p*20);c.stroke()}
  c.fillStyle='#3FF0FF';c.fillRect(w/2-28,h-58,56,30);c.fillStyle='#FF3DA6';c.fillRect(w/2-22,h-70,44,14)})}
function deskPose(tt){const tap=Math.sin(tt*2*PI/(TT/14));putGuy(B.S,4.0,0,-1.75,PI);
  P(tt,{...SIT,expr:'excited',reachL:[0.22,1.12+0.02*tap,0.6],reachR:[-0.22,1.12-0.02*tap,0.6],curlL:0.7,curlR:0.7,headPitch:0.05,headYaw:0.06*Math.sin(tt*2*PI/(TT/4)),jump:0})}
function openShot(tt){bedReset(B);B.mood('night');B.sky(0);B.clock('4:59');gameMon(tt);deskPose(tt);shotF(B,[6.3,2.5,-3.3],[3.9,1.45,-1.4],58,'#0A0C22')}
function shotF(sc,p,l,fov,bgk){sc.cam.fov=fov;sc.cam.updateProjectionMatrix();sc.shot(p,l,bgk)}
// 2D bits
function counterBox(x,y,lab,val,col){panel(x,y,560,190,'rgba(10,12,30,0.9)',col,40);txt(lab,x,y-45,40,{fill:col,sw:9});txt(val,x,y+30,84,{sw:14})}
function piggy(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FF9EC0';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.ellipse(0,0,170,120,0,0,7);g.fill();g.stroke();
  for(const lx of [-90,70])rr(lx,90,40,60,10),g.fill(),g.stroke();g.beginPath();g.ellipse(170,10,40,46,0,0,7);g.fill();g.stroke();g.fillStyle='#111';for(const dy of [-10,25]){g.beginPath();g.arc(175,dy,8,0,7);g.fill()}
  g.beginPath();g.arc(90,-50,12,0,7);g.fill();g.fillStyle='#111';rr(-60,-122,120,16,8);g.fill();txt('SLEEP',0,20,62,{fill:'#fff',sw:12});g.restore()}
function coin(x,y,s,lab){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,0,60,0,7);g.fill();g.stroke();txt(lab,0,4,40,{fill:'#111',stroke:0});g.restore()}
function hypno(x,y,k,t){g.save();g.translate(x,y);panel(0,0,940,440,'rgba(10,12,30,0.92)','#B59CFF',40);txt('YOUR SLEEP CYCLES',0,-170,48,{fill:'#B59CFF',sw:10});
  const L=-400,R=400,top=-110,bot=120;txt('LIGHT',L-10,top+10,26,{align:'left',fill:'#BFE6FF',sw:6});txt('DEEP',L-10,bot+30,26,{align:'left',fill:'#FF8FB1',sw:6});
  const f=u=>{const c=(u*3.5)%1;return 0.5-0.5*Math.cos(c*2*PI)};g.strokeStyle='#3FF0FF';g.lineWidth=10;g.lineJoin='round';g.beginPath();const n=Math.floor(120*clamp(k*1.6));for(let i=0;i<=n;i++){const u=i/120;const px=lerp(L+60,R,u),py=lerp(top+40,bot,f(u));i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke();
  const um=0.43,mx=lerp(L+60,R,um),my=lerp(top+40,bot,f(um));if(k>0.55){const s=pop(t,0,0.01);g.fillStyle='#FF4A4A';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(mx,my,22+4*Math.sin(t*12),0,7);g.fill();g.stroke();arrow(mx+150,my-150,mx+30,my-30,'#FF4A4A',18);txt('ALARM!',mx+200,my-170,40,{fill:'#FF4A4A',sw:9})}
  g.restore()}
function zigBolt(x,y,s,a){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.moveTo(0,-40);g.lineTo(18,-6);g.lineTo(4,-4);g.lineTo(16,40);g.lineTo(-16,0);g.lineTo(-2,-2);g.lineTo(-14,-40);g.closePath();g.fill();g.stroke();g.restore()}
function glass(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(190,230,255,0.5)';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-50,-70);g.lineTo(50,-70);g.lineTo(38,70);g.lineTo(-38,70);g.closePath();g.fill();g.stroke();g.restore()}
function mug(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-55,-60,110,130,14);g.fill();g.stroke();g.beginPath();g.arc(62,5,30,-PI/2,PI/2);g.stroke();g.fillStyle='#6B3E1E';rr(-45,-50,90,18,6);g.fill();g.restore()}
function spinClock(x,y,R,t){g.save();g.translate(x,y);g.fillStyle='#FFF8E8';g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*2*PI;g.lineWidth=8;g.beginPath();g.moveTo(Math.sin(a)*R*0.78,-Math.cos(a)*R*0.78);g.lineTo(Math.sin(a)*R*0.9,-Math.cos(a)*R*0.9);g.stroke()}
  const ha=t*7,ma=-t*19;g.lineWidth=16;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(ha)*R*0.5,-Math.cos(ha)*R*0.5);g.stroke();g.strokeStyle='#E23B3B';g.lineWidth=10;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(ma)*R*0.8,-Math.cos(ma)*R*0.8);g.stroke();g.restore()}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();B.cover.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT IF YOU SLEEP',W/2,190,86,{sw:18});txt('20 HOURS',W/2,320,150,{fill:'#B59CFF',sw:26});txt('AFTER GTA 6?',W/2,460,104,{fill:'#FFD23F',sw:22});g.restore();
    if(t>1.9){const s=pop(t,1.9);g.save();g.translate(W/2,1180);g.scale(s,s);counterBox(0,0,'HOURS PLAYING',Math.floor(lerp(48,55,ease(seg(t,1.9,4.2))))+' HRS','#FF3DA6');g.restore()}
    comic('NO SLEEP!',W*0.26,700,84,t,2.6,{life:1.0,rot:-0.12,fill:'#FF3DA6'})}
  else if(t<CU.c2){const u=t-CU.c1;bedReset(B);B.mood('night');B.sky(Math.floor(u*5)%2);B.clock(String(Math.min(20,Math.floor(u*13)+1)).padStart(2,'0')+':00');B.cover.visible=true;
    lieGuy(B.S,-2.6,0.8,-0.75,0);P(t,{expr:'sleepy',blink:true,mouth:'o',mouthSize:0.35+0.1*Math.sin(t*3),armL:[0.2,0],armR:[0.2,0],jump:0});
    shotF(B,[-0.4,4.4,2.6],[-2.6,0.9,-1.5],42,'#0A0C22');flash(t,CU.c1,0.15);
    zzz(W*0.38,820,t,CU.c1,1.6);
    const s=pop(t,CU.c1+0.1);g.save();g.translate(W/2,330);g.scale(s,s);counterBox(0,0,'ASLEEP FOR',Math.min(20,Math.floor(u*13)+1)+' HRS','#B59CFF');g.restore();
    pill('ONE STREAMER SAYS HE DID',W/2,1640,58,'#B59CFF','#111',t,CU.c1+0.1,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;bedReset(B);B.mood('day');B.sky(1);putGuy(B.S,0.7,0,-0.2,-0.25);
    P(t,{expr:u<0.9?'confused':'thinking',armL:[0.9,0.6],armR:[0.9,-0.6],bendL:1.8,bendR:1.8,curlL:0.1,curlR:0.1,headRoll:0.12*Math.sin(t*2),jump:0});
    shotF(B,[1.5,1.7,7.6],[0.6,2.1,-0.5],30,'linear-gradient(#4FB8FF,#E9F7FF)');flash(t,CU.c2,0.15);
    const s=pop(t,CU.c2+0.05);g.save();g.translate(W/2,520);g.scale(s,s);panel(0,0,900,560,'rgba(10,12,30,0.9)','#FF9EC0',40);piggy(-60,60,1.1,t);
      for(let i=0;i<3;i++){const p=clamp((u-0.2-i*0.35)/0.7);if(p<=0)continue;const bx=-60+lerp(-260,260,p)*(i%2?-1:1)*0.4,by=-260+Math.sin(p*PI)*-60+p*p*140;coin(bx,by,0.9,'+Zz')}
      txt('SLEEP BANK?',0,-220,64,{fill:'#FF9EC0',sw:12});if(u>1.0)cross(330,40,2.2);g.restore();
    comic('NOPE!',W*0.72,1060,100,t,CU.c2+1.0,{life:0.85,rot:0.12,fill:'#FF4A4A'});pill("YOU CAN'T STORE UP SLEEP",W/2,1640,58,'#FF9EC0','#111',t,CU.c2+0.1,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;bedReset(B);B.mood('dim');B.sky(1);B.clock('12:00');putGuy(B.S,-2.6,0,-0.9,0);
    P(t,{...BEDSIT,expr:u<0.8?'shocked':'sleepy',armL:[0.3,0.2],bendL:0.8,reachR:u<0.8?undefined:[-0.12,1.72,0.32],curlR:0.5,headRoll:0.16*Math.sin(t*1.7),headPitch:0.15+0.08*Math.sin(t*1.1),jump:0});
    shotF(B,[-1.4,1.8,5.6],[-2.6,1.75,-1.0],34,'#0A0C22');flash(t,CU.c3,0.15);
    eyelids(0.18+0.12*Math.sin(t*2.2));
    const s=pop(t,CU.c3+0.05);g.save();g.translate(W/2,450);g.scale(s,s);hypno(0,0,seg(u,0,1.4),t);g.restore();
    if(u>1.9){const s2=pop(t,CU.c3+1.9);g.save();g.translate(W/2,1180);g.scale(s2,s2);panel(0,0,820,170,'rgba(10,12,30,0.92)','#FFD23F',40);txt('GROGGY:',-230,0,58,{fill:'#FFD23F',sw:10});bar(-60,-35,420,70,seg(u,1.9,3.0),'#FFD23F','UP TO 1 HR');g.restore()}
    comic('HUH?!',W*0.78,780,90,t,CU.c3+0.15,{life:0.8,rot:0.1,fill:'#FFD23F'});pill('WOKE UP MID-CYCLE',W/2,1640,60,'#3FF0FF','#111',t,CU.c3+0.1,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(K.S,0.2,0,-1.3,0.1);const thr=0.5+0.5*Math.sin(t*14);
    P(t,{expr:u<1.25?'confused':'angry',reachL:u<1.25?undefined:[0.3,1.95,0.12],reachR:u<1.25?undefined:[-0.3,1.95,0.12],curlL:0.6,curlR:0.6,armL:[0.4,0.2],armR:[0.4,-0.2],bendL:1.0,bendR:1.0,headRoll:0.05*Math.sin(t*9),jump:0});
    shotF(K,[0.9,1.8,6.2],[0.25,2.0,-1.4],32);flash(t,CU.c4,0.15);
    g.save();g.translate(W/2,440);panel(0,0,860,330,'rgba(10,12,30,0.9)','#5EC8FF',40);
      const s1=pop(t,CU.c4+0.1);g.save();g.translate(-200,10);g.scale(s1,s1);glass(0,0,1.1);if(u>0.5)cross(0,0,1.6);txt('WATER',0,125,40,{fill:'#5EC8FF',sw:9});g.restore();
      const s2=pop(t,CU.c4+0.7);g.save();g.translate(200,10);g.scale(s2,s2);mug(0,0,1.0);if(u>1.0)cross(0,0,1.6);txt('COFFEE',0,125,40,{fill:'#E8A33D',sw:9});g.restore();g.restore();
    if(u>1.25){const hp=proj(new THREE.Vector3(0.2,2.05,-1.3),K.cam);for(let i=0;i<5;i++){const a=-PI/2+(i-2)*0.55;zigBolt(hp[0]+Math.cos(a)*(230+30*thr),hp[1]+Math.sin(a)*(230+30*thr),1.1+0.3*thr,a+PI/2)}
      angerMark(hp[0]+180,hp[1]-60,1.2,t)}
    comic('HEADACHE!',W/2,1150,110,t,CU.c4+1.25,{life:1.1,rot:-0.06,fill:'#FF4A4A'});pill('NO WATER + NO CAFFEINE = OUCH',W/2,1640,52,'#FF4A4A','#fff',t,CU.c4+0.1,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;bedReset(B);B.mood('night');B.sky(0);B.clock('3:00');B.cover.visible=false;lieGuy(B.S,-2.6,0.8,-0.75,0);
    P(t,{expr:u<1.5?'shocked':'panic',wide:true,look:0.6*Math.sin(t*3),armL:[0.2,0],armR:[0.2,0],jump:0});
    shotF(B,[-0.3,3.0,-0.9],[-2.6,0.95,-2.3],44,'#0A0C22');flash(t,CU.c5,0.15);
    const s=pop(t,CU.c5+0.05);g.save();g.translate(W/2,430);g.scale(s,s);panel(0,0,760,560,'rgba(10,12,30,0.92)','#FF8A3D',40);txt('BODY CLOCK',0,-220,62,{fill:'#FF8A3D',sw:12});spinClock(0,40,170,t);g.restore();
    if(u>0.9){g.save();const k=(u*1.5)%2<1;if(k)sun2D(W*0.84,780,60,t);else moon2D(W*0.84,780,60);g.restore()}
    comic('SCRAMBLED!',W*0.3,1120,90,t,CU.c5+1.0,{life:1.0,rot:-0.1,fill:'#FF8A3D'});pill("WIDE AWAKE AT 3 AM",W/2,1640,60,'#FF8A3D','#111',t,CU.c5+0.1,CU.c6)}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
