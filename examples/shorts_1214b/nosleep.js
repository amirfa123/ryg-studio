// ===== What would happen if you never had to sleep again? (crazy what-if, #sleep) =====
const TT=17.0;
const CU={c1:2.96,c2:6.32,c2b:8.64,c3:10.32,c3b:12.44,c4:15.28};
guy.outfit({snapback:1,capColor:0x2F8BFF});
const R=scene('room');const RS=R.S;
// ---------- 2D helpers ----------
function zzzX(x,y,t){g.save();txt('Zzz',x,y,120,{fill:PUR,sw:20});g.restore();cross(x,y,2.2)}
function gameTV(t){tvDraw(R,(c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1B1050');gr.addColorStop(1,'#5A2A9A');c.fillStyle=gr;c.fillRect(0,0,w,h);for(let i=0;i<6;i++){const x=((i*140-t*260)%(w+200)+w+200)%(w+200)-100;c.fillStyle=['#FF3DA6','#3FF0FF','#FFD23F'][i%3];c.fillRect(x,h*0.62-(i%3)*40,60,h);}c.fillStyle='#5BE37A';c.beginPath();c.arc(150,h*0.55+30*Math.sin(t*8),26,0,7);c.fill();c.fillStyle='#fff';c.font='900 40px Inter';c.fillText('LVL '+(12+Math.floor(t*3)),20,50)})}
function brain2D(x,y,s,t,glow){g.save();g.translate(x,y);g.scale(s,s);if(glow){g.shadowColor=glow;g.shadowBlur=60}g.fillStyle='#FF9EC4';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();
  for(let i=0;i<=24;i++){const a=i/24*PI*2;const rr2=200+18*Math.sin(a*7+0.5);g.lineTo(Math.cos(a)*rr2*1.25,Math.sin(a)*rr2*0.95)}g.closePath();g.fill();g.stroke();g.shadowBlur=0;
  g.strokeStyle='#D8578E';g.lineWidth=9;g.lineCap='round';for(let i=0;i<7;i++){g.beginPath();const yy=-140+i*44;for(let j=0;j<=10;j++){g.lineTo(-200+j*40,yy+Math.sin(j*1.3+i)*16)}g.stroke()}
  g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(0,-190);g.quadraticCurveTo(-25,0,0,180);g.stroke();g.restore()}
function fileIcon(x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=6;rr(-40,-50,80,100,12);g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(-26,-22,52,10);g.fillRect(-26,0,40,10);g.fillRect(-26,22,48,10);g.restore()}
function trashBag(x,y,s,rot){g.save();g.translate(x,y);g.scale(s,s);g.rotate(rot);g.fillStyle='#3A3A48';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.ellipse(0,10,45,50,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-14,-38);g.lineTo(0,-55);g.lineTo(14,-38);g.fill();g.stroke();g.restore()}
function bin(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#5BE37A';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-80,-70);g.lineTo(80,-70);g.lineTo(62,90);g.lineTo(-62,90);g.closePath();g.fill();g.stroke();rr(-95,-95,190,30,10);g.fill();g.stroke();g.restore()}
function calendar(x,y,s,day){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;rr(-170,-180,340,360,30);g.fill();g.stroke();g.fillStyle=RED;rr(-170,-180,340,100,30);g.fill();g.fillRect(-170,-110,340,30);g.strokeRect(-170,-180,340,360);
  txt('DAY',0,-128,56,{fill:'#fff',stroke:0});txt(String(day),0,60,190,{fill:'#111',stroke:0});g.restore()}
function blob(x,y,s,t,col,seed){g.save();g.translate(x,y);g.scale(s,s);g.rotate(0.3*Math.sin(t*2+seed));g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=8;g.beginPath();for(let i=0;i<=20;i++){const a=i/20*PI*2;const rr2=80+20*Math.sin(a*3+t*4+seed);g.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2)}g.closePath();g.fill();g.stroke();
  for(const ex of [-25,25]){g.fillStyle='#fff';g.beginPath();g.arc(ex,-10,18,0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(ex+5*Math.sin(t*3),-8,8,0,7);g.fill()}g.restore()}
function meltClock(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFF8E8';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-90,-60);g.quadraticCurveTo(0,-120,90,-60);g.quadraticCurveTo(110,40,60,60+20*Math.sin(t*2));g.quadraticCurveTo(40,150+20*Math.sin(t*2),10,90);g.quadraticCurveTo(-60,80,-90,-60);g.fill();g.stroke();
  g.lineWidth=10;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(t*6)*50,-Math.cos(t*6)*50);g.stroke();g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(t*1.5)*35,-Math.cos(t*1.5)*35);g.stroke();g.restore()}
// ---------- staging ----------
const OC0=[1.3,1.9,10.4],OC1=[1.1,1.85,9.6],OL=[0,1.6,2.6];
function openShot(tt){gameTV(tt+5);clockDraw(R,3,Math.floor(((tt+5)*12)%60));putGuy(RS,0,0,2.9,0.1);
  P(tt,{expr:'excited',wide:true,mouth:'grin',armL:[2.3+0.15*Math.sin(tt*8),0.2],armR:[2.3+0.15*Math.sin(tt*8+1),-0.2],bendL:0.6,bendR:0.6,curlL:1,curlR:1,jump:0.06*Math.abs(Math.sin(tt*5))});
  R.cam.fov=30;R.cam.updateProjectionMatrix();R.shot(mix(OC0,OC1,ease(seg(tt,0,CU.c1))),OL);g.fillStyle='rgba(10,8,40,0.25)';g.fillRect(0,0,W,H)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0.15,0.45))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT IF YOU',W/2,200,92,{sw:18});txt('NEVER SLEPT',W/2,330,128,{fill:'#fff',sw:24});txt('AGAIN?!',W/2,470,150,{fill:CYAN,sw:28});g.restore();
    if(t>1.2){const k=pop(t,1.2,0.3);g.save();g.translate(W*0.78,820);g.scale(k,k);zzzX(0,0,t);g.restore()}comic('3 AM!',W*0.24,1140,90,t,0.8,{life:1.6,rot:-0.1,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;gameTV(t);clockDraw(R,Math.floor(u*6)%12,Math.floor((u*360)%60));putGuy(RS,0,0.12,1.75,PI);props.pad.visible=true;props.pad.position.set(0,1.0,0.62);
    const mash=0.03*Math.sin(t*30);P(t,{...SIT,expr:u<1.6?'determined':'happy',mouth:u<1.6?'smile':'grin',reachL:[0.15,1.0+mash,0.6],reachR:[-0.15,1.0-mash,0.6],curlL:0.6,curlR:0.6,jump:0.02*Math.abs(Math.sin(t*9)),headYaw:0.05*Math.sin(t*3)});
    R.cam.fov=30;R.cam.updateProjectionMatrix();R.shot(mix([2.9,2.6,-3.4],[2.6,2.5,-2.9],ease(seg(u,0,3.3))),[0.1,1.35,1.6]);flash(t,CU.c1,0.15);
    const hrs=Math.round(lerp(0,2920,ease(seg(u,0.4,2.6))));g.save();panel(W/2,330,920,300,'rgba(10,12,25,0.92)',CYAN,40);txt('+'+hrs.toLocaleString('en-US')+' HOURS',W/2,300,110,{fill:CYAN,sw:20});txt('EVERY SINGLE YEAR',W/2,420,44,{fill:'#fff',stroke:0});g.restore();
    clockFace(W*0.8,720,90,(u*40)%12,(u*480)%60);comic('GG!',W*0.25,1100,96,t,CU.c1+1.8,{life:1.0,rot:-0.1,fill:GRN})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');const tr=t>CU.c2b;setBG(tr?'radial-gradient(circle at 50% 40%,#1F6E5A,#06201A 75%)':'radial-gradient(circle at 50% 40%,#5A2A9A,#140830 75%)');
    putGuy(S.S,-0.7,0,0,0.35);P(t,{expr:tr?'happy':'thinking',mouth:tr?'grin':'smile',armR:[2.5,-0.3],bendR:0.3,curlR:0,armL:[0.4,0.2],bendL:1.4,headPitch:-0.25,lookY:0.8,look:0.4});S.shot(mix([0.4,1.8,12.0],[0.3,1.8,11.2],ease(seg(u,0,4))),[0.1,3.4,0]);flash(t,CU.c2,0.15);
    brain2D(W/2,560,1.05+0.03*Math.sin(t*6),t,tr?GRN:CYAN);
    if(!tr){for(let i=0;i<5;i++){const k=clamp((u-0.2-i*0.35)/0.6);if(k>0&&k<1)fileIcon(lerp(i%2?W*0.1:W*0.9,W/2,ease(k)),lerp(1000,560,ease(k)),0.9*(1-0.5*k),[YEL,CYAN,PINK,GRN,ORG][i])}
      g.save();panel(W/2,240,860,150,'rgba(10,12,25,0.92)',CYAN,30);txt('SAVING MEMORIES...',W/2,205,54,{fill:'#fff',stroke:0});bar(W/2-380,250,760,36,seg(u,0.2,2.2),CYAN);g.restore()}
    else{const v=t-CU.c2b;bin(W*0.8,1120,0.9);for(let i=0;i<4;i++){const k=clamp((v-i*0.28)/0.7);if(k>0&&k<1){const x=lerp(W/2+60,W*0.8,k),y=lerp(560,1060,k)-Math.sin(k*PI)*260;trashBag(x,y,0.9,k*6)}}
      pill('TAKING OUT THE TRASH',W/2,240,62,GRN,'#111',t,CU.c2b,CU.c3);comic('YEET!',W*0.3,1000,80,t,CU.c2b+0.4,{life:0.9,rot:-0.1,fill:YEL})}}
  else if(t<CU.c3b){const u=t-CU.c3;clockDraw(R,4,Math.floor((u*900)%60));gameTV(0);const sway=0.09*Math.sin(t*2.2);putGuy(RS,0,0,2.9,0.1);holder.rotation.z=sway;
    P(t,{expr:'sleepy',blink:Math.sin(t*5)>0.6,armL:[0.25,0.1],armR:[0.25,-0.1],bendL:0.5,bendR:0.5,curlL:0.2,curlR:0.2,headRoll:-sway*1.5,headPitch:0.2,jump:0});
    R.cam.fov=30;R.cam.updateProjectionMatrix();R.shot(mix([-1.2,1.9,12.2],[-1.0,1.85,11.4],ease(seg(u,0,2.1))),[0,1.75,2.9]);g.fillStyle='rgba(10,8,40,0.35)';g.fillRect(0,0,W,H);flash(t,CU.c3,0.15);
    const day=Math.min(11,1+Math.floor(seg(u,0.1,1.4)*10.99));const fl=(u*7.7)%1;calendar(W/2,330,0.8*(1-0.05*fl),day);pill('WORLD RECORD: 264 HOURS',W/2,620,54,RED,'#fff',t,CU.c3+0.6,CU.c3b);sweat(W*0.4,1020,t)}
  else if(t<CU.c4){const u=t-CU.c3b;const S=scene('stage');setBG('radial-gradient(circle at '+(50+10*Math.sin(t*2))+'% 45%,#C2337A,#2A0B5E 60%,#0B3A5E 100%)');
    putGuy(S.S,0,0,0,0.1*Math.sin(t*3));P(t,{expr:u<1.3?'scared':'confused',wide:u<1.3,mouth:u<1.3?'o':'smile',armL:[1.2,0.5],armR:[1.2,0.5],bendL:1.5,bendR:1.5,curlL:0.2,curlR:0.2,look:Math.sin(t*4),lookY:0.3,headYaw:0.3*Math.sin(t*2.5),headRoll:0.08*Math.sin(t*3)});
    S.shot(mix([0.3,1.5,9.0],[0.2,1.55,8.2],ease(seg(u,0,2.8))),[0,2.4,0]);flash(t,CU.c3b,0.15);
    blob(W*0.2+30*Math.sin(t*1.3),520,0.9,t,PUR,1);blob(W*0.82,380+40*Math.sin(t*1.7),0.7,t,GRN,4);meltClock(W*0.78,820,0.9,t);blob(W*0.2,920+30*Math.sin(t*2),0.6,t,ORG,7);
    if(u>1.4){const k=pop(t,CU.c3b+1.4,0.3);g.save();g.translate(W/2,250);g.scale(k,k);g.rotate(-0.04);g.fillStyle='#FFF07A';g.strokeStyle='#111';g.lineWidth=8;rr(-380,-90,760,180,10);g.fill();g.stroke();txt('WAIT... WHAT WAS',0,-28,54,{fill:'#111',stroke:0});txt('I DOING?!',0,40,60,{fill:RED,stroke:0});g.restore();
      for(let i=0;i<3;i++)comic('?',W*(0.35+i*0.15),700-i*40,110,t,CU.c3b+1.5+i*0.15,{life:1.3,rot:0.2*(i-1),fill:YEL})}
    else pill('HALLUCINATIONS!',W/2,250,72,PINK,'#fff',t,CU.c3b+0.05,CU.c3b+1.4)}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c4,0.15)}
  vignette();captions(t)};
