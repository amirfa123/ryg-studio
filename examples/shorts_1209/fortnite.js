// ===== How much electricity did 19 million people use watching Fortnite's finale? (pop culture / gaming) =====
const TT=18.75;
const CU={c1:2.4,c2:5.0,c3:8.85,c4:10.3,c5:12.55,c6:15.35,c7:17.2};
guy.outfit({headphones:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const RM=scene('room');clockDraw(RM,8,15);
// original concert on screen (no real performer / game art)
function concert(c,w,h,t){c.fillStyle='#0A0420';c.fillRect(0,0,w,h);
  for(let i=0;i<6;i++){const a=Math.sin(t*1.7+i)*0.5;c.save();c.translate(60+i*104,0);c.rotate(a);const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,['rgba(255,61,166,0.8)','rgba(63,240,255,0.8)','rgba(255,225,77,0.8)'][i%3]);gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.beginPath();c.moveTo(-8,0);c.lineTo(8,0);c.lineTo(70,h);c.lineTo(-70,h);c.fill();c.restore()}
  c.fillStyle='#2A1650';c.fillRect(120,200,400,40);c.fillStyle='#FF3DA6';c.fillRect(120,236,400,6);
  // giant original planet + rings in the sky
  c.fillStyle='#7B5BFF';c.beginPath();c.arc(500,80,46,0,7);c.fill();c.strokeStyle='#FFE14D';c.lineWidth=5;c.beginPath();c.ellipse(500,80,80,18,-0.3,0,7);c.stroke();
  // crowd of tiny yellow heads bouncing
  for(let i=0;i<90;i++){const x=(i*37)%660-10,y=270+Math.floor(i/18)*18+Math.abs(Math.sin(t*8+i))*6;c.fillStyle=i%5?'#FFD23F':'#3FF0FF';c.beginPath();c.arc(x,y,7,0,7);c.fill()}
  c.fillStyle='#FF2A2A';c.fillRect(16,14,78,30);c.fillStyle='#fff';c.font='900 22px Inter';c.textAlign='left';c.fillText('● LIVE',22,37)}
// stage props: TV + console + plug
const SETUP=stageProp('fsetup',gr=>{part(gr,new THREE.BoxGeometry(2.2,0.6,0.7),toon(0x2B2235),[0,0.3,0],[1,1,1],[0,0,0],0.015);part(gr,new THREE.BoxGeometry(2.4,1.4,0.12),toon(0x15151C),[0,1.35,-0.1],[1,1,1],[0,0,0],0.015);
  part(gr,new THREE.BoxGeometry(0.4,0.12,0.5),toon(0xF4F4F8),[0.7,0.66,0.05],[1,1,1],[0,0,0],0.01);part(gr,new THREE.BoxGeometry(0.42,0.03,0.52),toon(0x22222C),[0.7,0.7,0.05],[1,1,1],[0,0,0],0);
  gr.userData.scr=canvasTex(640,360);part(gr,new THREE.PlaneGeometry(2.24,1.26),new THREE.MeshBasicMaterial({map:gr.userData.scr.tx}),[0,1.35,-0.035],[1,1,1],[0,0,0],0);
  // cable to the floor + plug
  part(gr,cap(0.03,1.2),toon(0x111111),[-1.25,0.45,0.0],[1,1,1],[0,0,0.9],0);part(gr,new THREE.BoxGeometry(0.22,0.3,0.12),toon(0xEDEDED),[-1.75,0.15,0.1],[1,1,1],[0,0,0],0.01)});
// cooling towers scene (original, simple)
const NUC=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(200,200),toon(0x6FBF5A),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(200,3),toon(0x9C9C9C),[0,0.01,2.5],[1,1,1],[-PI/2,0,0],0);
  const pts=[];for(let i=0;i<=20;i++){const y=i/20*7;pts.push(new THREE.Vector2(1.5*Math.sqrt(1+((y-5)/2.6)**2),y))}const LG=new THREE.LatheGeometry(pts,40);
  o.tw=[];for(let k=0;k<4;k++){const tw=new THREE.Group();tw.position.set(-4.6+k*3.1,0,-15-((k%2)*2.5));tw.scale.setScalar(0.62);S.add(tw);part(tw,LG,new THREE.MeshToonMaterial({color:0xDCD8D0,gradientMap:GM,side:THREE.DoubleSide}),[0,0,0],[1,1,1],[0,0,0],0.02);part(tw,new THREE.CylinderGeometry(2.5,2.6,0.3,40,1,true),toon(0xE85B4A),[0,6.4,0],[1,1,1],[0,0,0],0);
    tw.userData.puffs=[];for(let i=0;i<5;i++){tw.userData.puffs.push(part(tw,SPH,toon(0xFFFFFF),[0,7,0],[1,1,1],[0,0,0],0.01))}o.tw.push(tw)}
  for(let i=0;i<6;i++){const p=new THREE.Group();p.position.set(-9+i*3.6,0,-8.5);S.add(p);part(p,cap(0.08,3.4),toon(0x777788),[0,1.8,0]);part(p,new THREE.BoxGeometry(1.4,0.1,0.1),toon(0x777788),[0,3.3,0])}
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,200);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);r.render(o.S,o.cam)};return o})();
function towers(t,u){NUC.tw.forEach((tw,k)=>{const on=u>0.4+k*0.45;tw.visible=true;tw.userData.puffs.forEach((p,i)=>{const ph=((t*0.5+i/5+k*0.13)%1);p.visible=on;p.position.set(Math.sin(i*2+k)*0.6*ph,6.9+ph*4,Math.cos(i*3)*0.5*ph);p.scale.setScalar((0.6+ph*1.3)*(on?Math.min(1,(u-0.4-k*0.45)*3):0))})})}
function wattDial(x,y,s,v,max,lab,col){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,560,420,'rgba(255,248,232,0.97)','#111',40);
  g.lineCap='round';g.lineWidth=34;g.strokeStyle='#DDD';g.beginPath();g.arc(0,70,190,PI*1.1,PI*1.9);g.stroke();g.strokeStyle=col;g.beginPath();g.arc(0,70,190,PI*1.1,PI*1.1+PI*0.8*clamp(v/max));g.stroke();
  const a=PI*1.1+PI*0.8*clamp(v/max);g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.moveTo(0,70);g.lineTo(Math.cos(a)*150,70+Math.sin(a)*150);g.stroke();g.fillStyle='#111';g.beginPath();g.arc(0,70,22,0,7);g.fill();
  txt(lab,0,150,76,{fill:'#111',stroke:0});g.restore()}
function bolt(x,y,s,c=YEL){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=8;g.lineJoin='round';g.beginPath();g.moveTo(10,-90);g.lineTo(-45,10);g.lineTo(0,10);g.lineTo(-15,90);g.lineTo(45,-15);g.lineTo(2,-15);g.closePath();g.fill();g.stroke();g.restore()}
function miniTV(x,y,s,t,i){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#111';rr(-60,-38,120,76,8);g.fill();g.fillStyle=['#FF3DA6','#3FF0FF','#FFE14D','#9B6BFF'][i%4];g.globalAlpha=0.6+0.4*Math.sin(t*6+i);rr(-52,-30,104,60,5);g.fill();g.globalAlpha=1;g.fillStyle='#111';g.fillRect(-8,38,16,12);g.restore()}
// ---------- staging ----------
function couch(t,o={}){putGuy(RM.S,0,0.12,1.55,PI);props.pad.visible=true;props.pad.position.set(0.05,1.05,0.62);tvDraw(RM,(c,w,h)=>concert(c,w,h,t));
  const b=Math.abs(Math.sin(t*5));P(t,{...SIT,reachL:[-0.18,1.07,0.6],reachR:[0.28,1.07,0.6],poleL:[-1,-0.5,0],poleR:[1,-0.5,0],curlL:0.7,curlR:0.7,jump:0.03*b,headPitch:-0.08,...o})}
function openShot(tt){couch(tt,{expr:tt<1.2?'excited':'happy',mouth:'grin'});RM.shot(mix([4.4,3.1,-3.0],[3.9,2.9,-2.5],ease(seg(tt,0,CU.c1))),[0,1.35,1.75])}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);SETUP.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('19 MILLION PLAYERS',W/2,190,80,{sw:16});txt('HOW MUCH',W/2,300,96,{fill:'#fff',sw:18});txt('POWER?!',W/2,430,150,{fill:YEL,sw:28});g.restore();
    bolt(W*0.83,780,1.0*pop(t,0.8));comic('ZAP!',W*0.2,800,90,t,1.0,{life:1.0,rot:-0.12,fill:CYAN})}
  else if(t<CU.c2){const u=t-CU.c1;couch(t,{expr:'excited',mouth:'o',headPitch:-0.15});RM.shot(mix([-1.4,2.2,4.0],[-1.0,2.1,3.0],ease(seg(u,0,2.6))),[0.2,1.9,-2.9]);flash(t,CU.c1,0.15);
    panel(W/2,330,900,230,'rgba(10,12,25,0.92)',CYAN,40);txt('PLAYERS ONLINE',W/2,272,44,{fill:'#fff',stroke:0});txt(Math.round(19000000*easeOut(clamp(u/1.8))).toLocaleString('en-US'),W/2,365,100,{fill:CYAN,sw:0,stroke:0});
    comic('ALL-TIME RECORD!',W/2,1180,80,t,CU.c1+1.7,{life:0.9,rot:-0.06,fill:YEL});pill('DEC 5 · FORTNITE FINALE',W/2,1060,42,PINK,'#fff',t,CU.c1+0.3,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('neon');SETUP.visible=true;SETUP.position.set(1.0,0,-0.6);SETUP.rotation.y=-0.25;tvDraw({tv:SETUP.userData.scr},(c,w,h)=>concert(c,w,h,t));
    putGuy(S.S,-0.75,0,0.6,0.35);const pt=u>0.4;P(t,{expr:u<1.6?'thinking':'shocked',armR:pt?[1.4,0.5]:[0.4,0.2],bendR:pt?0.35:0.6,curlR:pt?0.15:0.4,armL:[0.5,0.3],bendL:1.6,curlL:1,headYaw:0.4,headPitch:0.05});
    S.shot([0,2.1,8.8],[0.05,1.35,0]);flash(t,CU.c2,0.15);pill('CONSOLE OR PC + TV',W/2,330,60,CYAN,'#111',t,CU.c2,CU.c3);
    if(u>1.2){const v=200*easeOut(clamp((u-1.4)/1.4));wattDial(W/2,640,0.95*pop(t,CU.c2+1.2),v,300,'≈ '+Math.round(v)+' W',ORG)}
    comic('~200 WATTS',W*0.5,1210,80,t,CU.c2+2.9,{life:0.9,rot:-0.05,fill:ORG})}
  else if(t<CU.c4){const u=t-CU.c3;const S=scene('stage');setBG('blue');putGuy(S.S,0,0,0,0);
    P(t,{expr:'shocked',mouth:'o',armL:[1.2,0.9],armR:[1.2,0.9],bendL:2.0,bendR:2.0,curlL:0.6,curlR:0.6,headPitch:-0.2});S.shot([0,2.6,9.5],[0,2.9,0]);flash(t,CU.c3,0.15);
    const z=lerp(1.0,0.35,ease(clamp(u/1.3)));const n=Math.round(lerp(3,13,ease(clamp(u/1.3))));for(let i=0;i<n*n*0.7;i++){const cx=i%n,cy=Math.floor(i/n);const sx=W/2+(cx-(n-1)/2)*140*z,sy=640+(cy-(n*0.7-1)/2)*100*z;if(sy<170||sy>1120)continue;miniTV(sx,sy,z,t,i)}
    panel(W/2,180,760,150,'rgba(10,12,25,0.9)',YEL,40);txt('× 19,000,000',W/2,185,96,{fill:YEL,sw:0,stroke:0});comic('WHOA',W*0.8,1160,80,t,CU.c3+0.6,{life:0.8,rot:0.1,fill:'#fff'})}
  else if(t<CU.c5){const u=t-CU.c4;CT_night(t,u);flash(t,CU.c4,0.15);
    const v=3.8*easeOut(clamp(u/1.4));panel(W/2,330,880,250,'rgba(10,12,25,0.92)',YEL,40);txt('ALMOST',W/2,265,46,{fill:'#fff',stroke:0});txt(v.toFixed(1)+' GIGAWATTS',W/2,360,96,{fill:YEL,sw:0,stroke:0});
    bolt(W*0.15,620,1.1*pop(t,CU.c4+0.5));bolt(W*0.85,640,1.0*pop(t,CU.c4+0.8),CYAN);comic('BZZT!',W*0.5,1210,90,t,CU.c4+1.3,{life:0.8,rot:-0.08,fill:CYAN})}
  else if(t<CU.c6){const u=t-CU.c5;setBG('day');towers(t,u);putGuy(NUC.S,0.9,0,3.2,-0.15);
    const k=Math.min(4,Math.floor((u-0.4)/0.45)+1);P(t,{expr:u<1.0?'shocked':'excited',armR:[2.4,0.4],bendR:0.4,curlR:0.1,armL:[0.4,0.2],bendL:1.2,headPitch:-0.25,headYaw:0.2});
    NUC.shot(mix([2.6,2.4,13.5],[2.1,2.3,12.6],ease(seg(u,0,2.8))),[-0.2,2.7,-6]);flash(t,CU.c5,0.15);
    panel(W/2,250,860,200,'rgba(10,12,25,0.92)',GRN,40);txt('= '+(u>0.4?k:0)+' BIG NUCLEAR',W/2,215,70,{fill:GRN,sw:0,stroke:0});txt('REACTORS (~1 GW EACH)',W/2,290,48,{fill:'#fff',sw:0,stroke:0});
    for(let i=0;i<4;i++)if(u>0.4+i*0.45)comic(String(i+1),W*(0.16+i*0.22),600,90,t,CU.c5+0.4+i*0.45,{life:2.4,fill:YEL})}
  else if(t<CU.c7){const u=t-CU.c6;putGuy(RM.S,2.3,0,0.4,-0.3);tvDraw(RM,(c,w,h)=>concert(c,w,h,t*1.6));const d=Math.sin(u*9);
    P(t,{expr:'excited',mouth:'grin',armL:[2.6,0.5+0.4*d],armR:[2.6,0.5-0.4*d],bendL:0.6,bendR:0.6,curlL:0.2,curlR:0.2,jump:0.12*Math.abs(Math.sin(u*9)),headRoll:0.15*d,legL:[0.3*d,0.2,0],legR:[-0.3*d,0.2,0]});
    RM.shot(mix([3.6,2.4,7.2],[3.2,2.2,6.4],ease(seg(u,0,1.9))),[1.4,1.7,-0.4]);flash(t,CU.c6,0.15);pill('JUST FOR ONE CONCERT!',W/2,330,64,PINK,'#fff',t,CU.c6,CU.c7);comic('♪',W*0.2,700,120,t,CU.c6+0.3,{life:1.5,fill:'#fff'});comic('♫',W*0.8,620,120,t,CU.c6+0.7,{life:1.2,fill:CYAN})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c7,0.15)}
  vignette();captions(t)};
function CT_night(t,u){const CT=scene('city');CT.mood('night');CT.neons.forEach((m,i)=>m.color.setHex(Math.sin(t*12+i)>0?[0xFF3DA6,0x3FF0FF,0xFFE14D,0x9DFF6B][i%4]:0x333344));putGuy(CT.S,0,0.18,-3.9,0.2);
  P(t,{expr:'scared',mouth:'o',armL:[0.6,0.3],armR:[0.6,0.3],bendL:1.8,bendR:1.8,curlL:1,curlR:1,headPitch:-0.4,jump:0.01*Math.sin(t*30)});CT.shot(mix([1.2,1.6,7.0],[0.9,1.5,6.2],ease(seg(u,0,2.2))),[0,2.4,-4.2])}
