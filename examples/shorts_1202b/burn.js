// ===== What should you do if you burn your hand while cooking? (useful scenario) =====
const TT=20.4;
const CU={c1:2.89,c2:5.96,c3:9.47,c4:12.34,c5:16.25,c6:18.74};
guy.outfit({headphones:0,chefhat:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const KI=scene('kitchen');
// ---------- kitchen island: stove (left) + sink (right) ----------
const ISL=new THREE.Group();ISL.position.set(0,0,-0.4);KI.S.add(ISL);
{part(ISL,new THREE.BoxGeometry(3.2,0.95,1.1),toon(0x2E6E9A),[0,0.475,0],[1,1,1],[0,0,0],0.02);part(ISL,new THREE.BoxGeometry(3.3,0.07,1.2),toon(0xF4F4F8),[0,0.985,0],[1,1,1],[0,0,0],0.01);
  for(let i=0;i<3;i++)part(ISL,new THREE.BoxGeometry(0.95,0.7,0.02),toon(0x3A82B3),[-1.05+i*1.05,0.46,0.555],[1,1,1],[0,0,0],0.006);
  // cooktop
  part(ISL,new THREE.BoxGeometry(1.0,0.02,0.8),toon(0x15151C),[-0.75,1.03,-0.1],[1,1,1],[0,0,0],0.004);
  part(ISL,new THREE.TorusGeometry(0.2,0.025,8,32),basic(0xFF4A2A),[-0.75,1.045,-0.12],[1,1,1],[PI/2,0,0],0);
  // sink basin + faucet
  part(ISL,new THREE.BoxGeometry(0.8,0.02,0.6),toon(0xBFC6D2),[0.95,1.03,-0.12],[1,1,1],[0,0,0],0.004);part(ISL,new THREE.BoxGeometry(0.66,0.02,0.46),toon(0x6E7686),[0.95,1.045,-0.12],[1,1,1],[0,0,0],0);
  part(ISL,cap(0.035,0.45),toon(0xC9CDD6),[0.95,1.28,0.27]);part(ISL,new THREE.TorusGeometry(0.16,0.035,10,20,PI),toon(0xC9CDD6),[0.95,1.53,0.11],[1,1,1],[0,PI/2,0],0.004);
}
const STREAM=part(ISL,new THREE.CylinderGeometry(0.035,0.05,0.5,12),new THREE.MeshToonMaterial({color:0x7FD3FF,transparent:true,opacity:0.75,gradientMap:GM}),[0.95,1.2,-0.05]);
// pan (scene object, sits on cooktop)
const PAN=new THREE.Group();ISL.add(PAN);PAN.position.set(-0.75,1.06,-0.12);
{part(PAN,new THREE.CylinderGeometry(0.3,0.25,0.09,28),toon(0x2A2A35),[0,0.045,0],[1,1,1],[0,0,0],0.01);part(PAN,new THREE.CylinderGeometry(0.26,0.26,0.01,28),toon(0x3A3A48),[0,0.092,0]);
  part(PAN,SPH,toon(0xFFF6D8),[0.05,0.1,0.02],[0.13,0.02,0.11],[0,0,0],0);part(PAN,SPH,toon(0xFFB01F),[0.06,0.115,0.02],[0.05,0.02,0.05],[0,0,0],0);
  part(PAN,cap(0.03,0.32),toon(0x8C5E36),[0,0.08,-0.48],[1,1,1],[PI/2-0.15,0,0])}
// first-aid kit on island (for step 3)
const KIT=new THREE.Group();ISL.add(KIT);KIT.position.set(0.15,1.02,0.15);KIT.visible=false;
{part(KIT,new THREE.BoxGeometry(0.55,0.28,0.36),toon(0xFFFFFF),[0,0.14,0],[1,1,1],[0,0,0],0.03);part(KIT,new THREE.BoxGeometry(0.2,0.06,0.02),basic(0xE23B3B),[0,0.16,0.185],[1,1,1],[0,0,0],0);part(KIT,new THREE.BoxGeometry(0.06,0.2,0.02),basic(0xE23B3B),[0,0.16,0.185],[1,1,1],[0,0,0],0)}
// ---------- props held by the guy (up-local coords) ----------
mkProp('butter',p=>{part(p,new THREE.BoxGeometry(0.26,0.1,0.12),toon(0xFFE27A),[0,0,0],[1,1,1],[0,0,0],0.01);part(p,new THREE.BoxGeometry(0.12,0.105,0.125),toon(0xF4F4F8),[0.09,0,0],[1,1,1],[0,0,0],0)});
mkProp('ice',p=>{part(p,new THREE.BoxGeometry(0.15,0.15,0.15),new THREE.MeshToonMaterial({color:0xCFF4FF,transparent:true,opacity:0.85,gradientMap:GM}),[0,0,0],[1,1,1],[0.3,0.4,0],0.02)});
mkProp('paste',p=>{part(p,cap(0.05,0.24),toon(0xF4F4F8),[0,0,0],[1,1,1],[0,0,PI/2],0.01);part(p,new THREE.BoxGeometry(0.03,0.1,0.11),toon(0x2F6BFF),[-0.18,0,0],[1,1,1],[0,0,0],0);part(p,new THREE.CylinderGeometry(0.03,0.03,0.06,10),toon(0x2F6BFF),[0.19,0,0],[1,1,1],[0,0,PI/2],0)});
mkProp('wrap',p=>{part(p,cap(0.1,0.14),toon(0xF8F8FA),[0,0,0],[1,1,1],[0,0,0],0.008);for(let i=0;i<3;i++)part(p,new THREE.TorusGeometry(0.105,0.012,6,20),toon(0xDADDE5),[0,-0.08+i*0.08,0],[1,1,1],[PI/2,0,0],0)});
mkProp('ph',p=>{part(p,new THREE.BoxGeometry(0.16,0.3,0.03),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.006);part(p,new THREE.PlaneGeometry(0.13,0.25),basic(0x7FD3FF),[0,0,0.017],[1,1,1],[0,0,0],0)});
function hold(name,pos,rot=[0,0,0]){const p=props[name];p.visible=true;p.position.set(...pos);p.rotation.set(...rot)}
function kShot(p,l,fov=30){KI.cam.fov=fov;KI.cam.updateProjectionMatrix();KI.shot(p,l)}
// ---------- 2D ----------
function badge(n,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,80,0,7);g.fill();g.stroke();txt(String(n),0,6,110,{fill:'#111',stroke:0});g.restore()}
function stepCard(n,title,col,t,t0){const s=pop(t,t0);g.save();g.translate(W/2,330);g.scale(s,s);panel(60,0,860,200,'rgba(10,12,30,0.92)',col,44);badge(n,-340,0,1.0,col);txt(title,90,0,62,{fill:'#fff',sw:12});g.restore()}
function wrongIcon(kind,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(10,12,30,0.9)';g.strokeStyle='#FF4A4A';g.lineWidth=10;g.beginPath();g.arc(0,0,105,0,7);g.fill();g.stroke();g.strokeStyle='#111';g.lineWidth=7;
  if(kind==='butter'){g.fillStyle='#FFE27A';rr(-60,-25,120,50,8);g.fill();g.stroke();g.fillStyle='#F4F4F8';rr(15,-27,47,54,6);g.fill();g.stroke()}
  if(kind==='ice'){g.fillStyle='#CFF4FF';g.beginPath();g.moveTo(-40,-20);g.lineTo(0,-45);g.lineTo(45,-20);g.lineTo(45,30);g.lineTo(5,55);g.lineTo(-40,30);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(-40,-20);g.lineTo(5,5);g.lineTo(45,-20);g.moveTo(5,5);g.lineTo(5,55);g.stroke()}
  if(kind==='paste'){g.fillStyle='#F4F4F8';g.beginPath();g.moveTo(-65,-22);g.lineTo(45,-14);g.lineTo(45,14);g.lineTo(-65,22);g.closePath();g.fill();g.stroke();g.fillStyle='#2F6BFF';rr(45,-12,25,24,4);g.fill();g.stroke();g.fillStyle='#2F6BFF';g.fillRect(-55,-6,60,12)}
  g.restore()}
function stopwatch(x,y,R,frac,label){g.save();g.translate(x,y);g.fillStyle='#FFF8E8';g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();g.fillStyle='#7FD3FF';g.beginPath();g.moveTo(0,0);g.arc(0,0,R*0.86,-PI/2,-PI/2+PI*2*clamp(frac));g.closePath();g.fill();
  g.fillStyle='#111';g.fillRect(-18,-R-34,36,30);g.strokeStyle='#E23B3B';g.lineWidth=10;g.lineCap='round';const a=-PI/2+PI*2*frac*10;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R*0.75,Math.sin(a)*R*0.75);g.stroke();g.restore();txt(label,x,y+R+60,72,{fill:'#7FD3FF',sw:14})}
function handPanel(x,y,u,t){g.save();g.translate(x,y);panel(0,0,560,560,'rgba(10,12,30,0.92)','#FFD23F',44);
  g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=8;rr(-120,-20,240,200,60);g.fill();g.stroke();for(let i=0;i<4;i++){rr(-110+i*58,-200,48,200,24);g.fill();g.stroke()}
  g.fillStyle='rgba(255,90,60,0.55)';g.beginPath();g.ellipse(10,70,80,55,0,0,7);g.fill();
  const ry=lerp(-110,-250,ease(seg(u,0.3,1.4)));g.strokeStyle='#111';g.lineWidth=26;g.beginPath();g.ellipse(-28,ry,38,14,0,0,7);g.stroke();g.strokeStyle='#FFD23F';g.lineWidth=14;g.stroke();
  const sw=0.5+0.5*Math.sin(t*6);g.globalAlpha=seg(u,0.8,1.4);for(const s of [-1,1])arrow(s*160,90,s*(200+20*sw),90,'#FF4A4A',16);g.restore()}
function palmPanel(x,y,k,t){g.save();g.translate(x,y);panel(0,0,700,420,'rgba(10,12,30,0.92)','#FF4A4A',44);
  g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=8;rr(-260,-90,160,170,50);g.fill();g.stroke();txt('PALM',-180,130,44,{sw:10});
  const R=50+110*k;g.fillStyle='rgba(255,74,74,0.85)';g.beginPath();g.ellipse(130,0,R,R*0.75,0,0,7);g.fill();g.stroke();txt('BURN',130,0,44,{sw:10});
  if(k>0.6)txt('>',-30,0,110,{fill:'#FF4A4A',sw:16});g.restore()}
function crossIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#E23B3B';g.strokeStyle='#111';g.lineWidth=10;rr(-110,-110,220,220,40);g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(-25,-80,50,160);g.fillRect(-80,-25,160,50);g.restore()}
function steamFx(x,y,t,s=1){g.save();for(let i=0;i<4;i++){const p=(((t*0.8+i/4)%1)+1)%1;g.globalAlpha=Math.sin(PI*p)*0.75;g.fillStyle='#fff';g.beginPath();g.arc(x+Math.sin(t*3+i*2)*20*s+(i-1.5)*24*s,y-p*140*s,(16+p*26)*s,0,7);g.fill()}g.restore()}
// ---------- poses ----------
const GZ=-1.78,GX1=-0.55,GX2=0.95;
const P0=[1.6,2.7,4.6],L0=[-0.4,1.35,-1.0];
function cookPose(tt,ouch){putGuy(KI.S,GX1,0,GZ,0);
  if(!ouch)P(tt,{expr:'happy',reachR:[-0.2,1.08,0.66],curlR:1,armL:[0.45,0.35],bendL:1.1,headPitch:0.25,mouth:'grin',jump:0.01*Math.sin(tt*2*PI/(TT/8))});
  else{const sh=Math.sin(tt*40)*0.12;P(tt,{expr:'panic',armR:[2.0+sh,-0.5],bendR:1.4,curlR:0,armL:[1.1,0.5],bendL:1.5,headPitch:-0.1,headYaw:-0.25,mouth:'o',mouthSize:1.0,wide:true,jump:0.04*Math.abs(Math.sin(tt*14))})}}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();STREAM.visible=false;KIT.visible=false;KI.snacks.visible=true;
  if(t<CU.c1){const ouch=t>1.15;cookPose(t,ouch);kShot(mix(P0,[1.3,2.4,3.9],ease(seg(t,0.1,CU.c1))),L0);
    const sp=proj(new THREE.Vector3(-0.75,1.2,-0.52),KI.cam);steamFx(sp[0],sp[1],t,1.2);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('BURNED YOUR HAND',W/2,200,92,{sw:18});txt('COOKING?',W/2,330,130,{fill:'#FF7A1A',sw:24});g.restore();
    comic('OUCH!!',W*0.72,700,130,t,1.2,{life:1.4,rot:0.15,fill:'#FF4A4A'})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(KI.S,2.2,0,1.0,-0.45);const items=['butter','ice','paste'],ts=[0,1.26,2.22];let k=0;for(let i=0;i<3;i++)if(u>=ts[i])k=i;
    const shake=u-ts[k]>0.55;hold(items[k],[0.12,1.2,0.55],[0,0,0.3]);
    P(t,{expr:shake?'angry':'confused',reachL:[0.12,1.15,0.5],curlL:1,reachR:[-0.22,1.25,0.55],curlR:0.15,headYaw:shake?0.35*Math.sin(t*14):0.1,headPitch:0.2,mouth:shake?'teeth':'o',teethGap:0.3,mouthSize:0.5});
    kShot([0.8,2.2,7.6],[2.0,1.45,0.8],30);flash(t,CU.c1,0.15);
    for(let i=0;i<3;i++){const t0=CU.c1+ts[i];if(t<t0)continue;const s=pop(t,t0);g.save();g.translate(W/2-310+i*310,330);g.scale(s*1.3,s*1.3);wrongIcon(items[i],0,0,1);if(t>t0+0.45){const s2=pop(t,t0+0.45);g.save();g.translate(70,70);g.scale(s2,s2);cross(0,0,1.3);g.restore()}g.restore()}
    comic('NOPE!',W*0.74,1150,110,t,CU.c1+ts[k]+0.5,{life:0.7,rot:0.12,fill:'#FF4A4A'});pill('MYTHS THAT MAKE IT WORSE',W/2,1640,56,'#FF4A4A','#fff',t,CU.c1+0.1,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;STREAM.visible=true;STREAM.scale.y=1+0.05*Math.sin(t*30);putGuy(KI.S,GX2,0,GZ+0.18,0);
    P(t,{expr:u<1.2?'scared':'relieved',reachR:[-0.25,1.18,0.7],curlR:0.1,armL:[0.5,0.4],bendL:1.2,headPitch:0.3,mouth:u<1.2?'o':'smile',mouthSize:0.4});
    kShot([2.6,2.5,3.6],[0.95,1.35,-1.1],30);flash(t,CU.c2,0.15);
    stepCard(1,'COOL WATER','#7FD3FF',t,CU.c2+0.05);const s=pop(t,CU.c2+0.6);g.save();g.translate(W*0.8,900);g.scale(s*0.75,s*0.75);stopwatch(0,0,140,seg(u,0.6,3.4),Math.floor(10*seg(u,0.6,3.4))+':00 MIN');g.restore();
    pill('AT LEAST 10 MINUTES',W/2,1640,60,'#7FD3FF','#111',t,CU.c2+0.2,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(KI.S,0.15,0,GZ,0);
    const pull=0.06*ease(seg(u,0.4,1.6));P(t,{expr:'determined',reachR:[-0.08,1.22,0.55],curlR:0.1,reachL:[0.02-pull,1.25,0.58],curlL:0.9,headPitch:0.35,lookY:-0.4,mouth:'smile'});
    kShot([-0.5,2.3,3.4],[0.35,1.45,-1.2],30);flash(t,CU.c3,0.15);
    stepCard(2,'RINGS OFF','#FFD23F',t,CU.c3+0.05);const s=pop(t,CU.c3+0.3);g.save();g.translate(W*0.74,800);g.scale(s*0.62,s*0.62);handPanel(0,0,u,t);g.restore();
    comic('SWELLING!',W*0.72,1130,84,t,CU.c3+1.4,{life:1.0,rot:-0.06,fill:'#FF4A4A'});pill('BEFORE IT SWELLS',W/2,1640,60,'#FFD23F','#111',t,CU.c3+0.2,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;KIT.visible=true;putGuy(KI.S,-0.25,0,GZ,0.1);hold('wrap',[-0.12,1.13,0.56],[0.3,0,1.3]);
    const a=t*7;P(t,{expr:u<2.0?'thinking':'happy',reachR:[-0.15,1.15,0.5],curlR:0.4,reachL:[-0.12+0.12*Math.cos(a),1.15+0.08*Math.sin(a),0.62],curlL:0.6,headPitch:0.3,lookY:-0.3,mouth:'smile'});
    kShot([-1.4,2.4,3.4],[-0.2,1.4,-1.1],30);flash(t,CU.c4,0.15);
    stepCard(3,'COVER LOOSELY','#5BE37A',t,CU.c4+0.05);
    if(u>1.3){const k=pop(t,CU.c4+1.3);g.save();g.translate(W*0.78,700);g.scale(k,k);check(0,0,2.4);g.restore()}
    pill('CLEAN & LOOSE, NOT TIGHT',W/2,1640,58,'#5BE37A','#111',t,CU.c4+0.2,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(KI.S,1.6,0,1.4,-0.35);hold('ph',[-0.3,1.72,0.06],[0,-PI/2,0]);
    P(t,{expr:u<0.9?'shocked':'relieved',reachR:[-0.3,1.68,0.12],curlR:0.7,armL:[0.5,0.3],bendL:1.2,headRoll:-0.12,headYaw:0.15,mouth:u<0.9?'o':'grin',mouthSize:0.6});
    kShot([0.4,1.2,7.6],[1.4,1.9,0.8],30);flash(t,CU.c5,0.15);
    const s=pop(t,CU.c5+0.05);g.save();g.translate(W/2,360);g.scale(s,s);palmPanel(0,0,ease(seg(u,0.1,0.9)),t);g.restore();
    if(u>1.0){const k=pop(t,CU.c5+1.0);g.save();g.translate(W*0.22,820);g.scale(k*0.7,k*0.7);crossIcon(0,0,1);g.restore()}
    comic('GET HELP',W*0.5,1180,110,t,CU.c5+1.1,{life:1.3,rot:-0.06,fill:'#FF4A4A'})}
  else{const tt=t-TT;cookPose(tt,false);kShot(P0,L0);const sp=proj(new THREE.Vector3(-0.75,1.2,-0.52),KI.cam);steamFx(sp[0],sp[1],tt,1.2);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
