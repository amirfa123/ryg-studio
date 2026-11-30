// ===== What should you do if your brakes fail, like in GTA 6? (helpful scenario + GTA 6) =====
const TT=17.05;
const CU={c1:3.62,c2:6.12,c3:8.95,c4:10.7,c5:12.45,c6:15.3};
guy.outfit({snapback:1,shades:1,capColor:0xFF7A1A});
// ---------- neon street, no front palms ----------
const CT=scene('city');CT.S.children.forEach(o=>{if(o.isGroup&&o.position.z>1.5)o.visible=false});CT.car.c.visible=false;
const CAR=makeCar(0x18C2A0);CT.S.add(CAR.c);
const HZ=[];for(const [x,z] of [[2.02,0.62],[2.02,-0.62],[-2.02,0.62],[-2.02,-0.62]])HZ.push(part(CAR.c,new THREE.BoxGeometry(0.08,0.12,0.22),basic(0xFF9A1A),[x,0.75,z],[1,1,1],[0,0,0],0));
// escape ramp (gravel) at the end of the street
const RAMP=new THREE.Group();RAMP.position.set(64,0,1.8);CT.S.add(RAMP);
const RG=new THREE.Group();RG.rotation.z=0.12;RAMP.add(RG);part(RG,new THREE.BoxGeometry(16,0.4,3.4),toon(0xC9B38A),[8,-0.05,0],[1,1,1],[0,0,0],0.02);
for(let i=0;i<70;i++)part(RG,SPH,toon(i%2?0xB59E74:0xDCC8A0),[0.5+hash(i*3)*15,0.17,(hash(i*7)-0.5)*3.1],[0.12,0.06,0.12],[0,0,0],0);
for(const z of [-1.9,1.9])for(let k=0;k<6;k++)part(RG,new THREE.BoxGeometry(0.25,0.6,0.25),toon(k%2?0xFFFFFF:0xE23B3B),[k*3,0.3,z],[1,1,1],[0,0,0],0.005);
{const sg=canvasTex(512,256);const c=sg.ctx;c.fillStyle='#2E9E5B';c.fillRect(0,0,512,256);c.strokeStyle='#fff';c.lineWidth=12;c.strokeRect(12,12,488,232);c.fillStyle='#fff';c.font='900 70px Inter';c.textAlign='center';c.fillText('ESCAPE',256,110);c.fillText('RAMP',256,195);sg.tx.needsUpdate=true;
  part(RAMP,cap(0.06,3),toon(0x666677),[-2,1.5,-2.4]);part(RAMP,new THREE.PlaneGeometry(2.0,1.0),new THREE.MeshBasicMaterial({map:sg.tx}),[-2,3.2,-2.35],[1,1,1],[0,0,0],0)}
function carAt(x,z=1.8,ry=0,spin=0){CAR.c.visible=true;CAR.c.position.set(x,0,z);CAR.c.rotation.set(0,ry,0);CAR.spin(spin)}
function seatGuy(t,o={}){const c=CAR.c;const p=new THREE.Vector3(-0.35,0.55,0).applyEuler(c.rotation).add(c.position);putGuy(CT.S,p.x,p.y,p.z,PI/2+c.rotation.y);
  guy.pose({...SIT,armL:[0.9,0.25],armR:[0.9,-0.25],bendL:0.9,bendR:0.9,blink:BLINK(t),mouth:'grin',...o})}
function hazards(t,on){const b=on&&((t*2.2)%1)<0.55;HZ.forEach(h=>h.material.color.set(b?0xFFC23F:0x7A4A10))}
function ctShot(p,l,bgk='sunset'){CT.cam.position.set(...p);CT.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(CT.S,CT.cam)}
// ---------- 2D helpers ----------
function speedo(x,y,R,v,max,col){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,25,0.88)';g.strokeStyle=col;g.lineWidth=10;g.beginPath();g.arc(0,0,R,PI,0);g.closePath();g.fill();g.stroke();
  for(let i=0;i<=8;i++){const a=PI+i/8*PI;g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(Math.cos(a)*R*0.82,Math.sin(a)*R*0.82);g.lineTo(Math.cos(a)*R*0.95,Math.sin(a)*R*0.95);g.stroke()}
  const a=PI+clamp(v/max)*PI;g.strokeStyle=col;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R*0.8,Math.sin(a)*R*0.8);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,0,14,0,7);g.fill();g.restore();
  txt(Math.round(v)+' mph',x,y+58,56,{fill:col,sw:12})}
function pedal(x,y,s,press,lab,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#3A3A48';g.fillRect(-12,-160,24,120);g.rotate(press*0.5);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=8;rr(-70,-50,140,110,20);g.fill();g.stroke();
  g.strokeStyle='rgba(0,0,0,0.35)';g.lineWidth=8;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(-45,i*28+5);g.lineTo(45,i*28+5);g.stroke()}g.restore();if(lab)txt(lab,x,y+120*s,42,{fill:col,sw:10})}
function hazardBtn(x,y,s,on){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=on?'#FF3B30':'#7A1E1A';g.strokeStyle='#111';g.lineWidth=10;rr(-90,-90,180,180,30);g.fill();g.stroke();
  if(on){g.shadowColor='#FF9A1A';g.shadowBlur=60}g.strokeStyle='#fff';g.lineWidth=14;g.lineJoin='round';for(const k of [1,0.5]){g.beginPath();g.moveTo(0,-55*k);g.lineTo(52*k,35*k);g.lineTo(-52*k,35*k);g.closePath();g.stroke()}g.restore()}
function gearbox(x,y,s,f){const gears=['D','3','2','1'];g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(10,12,25,0.9)';g.strokeStyle='#3FF0FF';g.lineWidth=8;rr(-130,-250,260,500,40);g.fill();g.stroke();
  g.fillStyle='#111';rr(-14,-190,28,380,14);g.fill();gears.forEach((n,i)=>{const yy=-190+i*126;txt(n,-80,yy,64,{fill:i<=f*3+0.01?'#3FF0FF':'#666',sw:10})});
  const yy=-190+f*3*126;g.fillStyle='#222';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,yy,46,0,7);g.fill();g.stroke();g.fillStyle='#FF7A1A';g.beginPath();g.arc(0,yy,30,0,7);g.fill();g.restore()}
function handbrake(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(10,12,25,0.9)';g.strokeStyle='#FFD23F';g.lineWidth=8;rr(-200,-170,400,320,40);g.fill();g.stroke();
  g.fillStyle='#333';rr(-150,70,300,40,14);g.fill();g.translate(-110,90);g.rotate(-0.95*f);g.fillStyle='#2A2A35';g.strokeStyle='#111';g.lineWidth=8;rr(0,-22,260,44,22);g.fill();g.stroke();g.fillStyle='#FF7A1A';rr(170,-26,100,52,26);g.fill();g.stroke();g.restore()}
// ---------- poses ----------
const V0=9;const X0=-6;const P0=[1.2,3.2,17.5];
function openPose(tt){carAt(X0+V0*tt,1.8,0,tt*V0/0.36);hazards(tt,false);seatGuy(tt,{mouth:'o',mouthSize:0.6,wide:true,look:-0.2,lookY:-0.6,headPitch:0.25,headYaw:0.5,legR:[1.45,1.2+0.25*Math.abs(Math.sin(tt*2*PI/(TT/8))),0],armL:[1.0,0.2],armR:[1.0,-0.2],bendL:0.8,bendR:0.8})}
function openCam(tt){const x=X0+V0*tt;ctShot([x+P0[0],P0[1],P0[2]],[x+0.6,1.3,0.6])}
window.render=function(t){g.clearRect(0,0,W,H);
  if(t<CU.c1){openPose(t);openCam(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('WHAT SHOULD YOU DO',W/2,200,78,{sw:18});txt('IF YOUR BRAKES',W/2,315,96,{fill:'#3FF0FF',sw:20});txt('FAIL?',W/2,460,170,{fill:'#FFD23F',sw:32});g.restore();
    if(t>1.3){const s=pop(t,1.3);g.save();g.translate(W*0.79,800);g.scale(s,s);panel(0,0,250,270,'rgba(10,12,25,0.88)','#FF4A4A',36);pedal(0,-10,0.9,0.55+0.45*Math.abs(Math.sin(t*9)),'BRAKE','#FF4A4A');g.restore()}
    pill('LIKE IN GTA 6',W/2,1640,66,'#FF3DA6','#fff',t,2.3,CU.c1-0.05);comic('NOTHING?!',W*0.27,820,84,t,1.6,{life:1.1,rot:-0.12,fill:'#FF8FB1'})}
  else if(t<CU.c2){const u=t-CU.c1;const cx=20+6*u;carAt(cx,1.8,0,u*6/0.36);hazards(t,false);
    const out=u>0.55;if(!out)seatGuy(t,{mouth:'grin',armL:[1.6,0.6],armR:[0.9,-0.25],look:0.4});
    else{const d=u-0.55;const fx=20+6*0.55-0.35+lerp(0,3.2,clamp(d/0.9)),fz=1.8+lerp(0,4.2,easeOut(clamp(d/0.9))),fy=d<0.9?0.55+2.4*d-3.6*d*d:0;
      putGuy(CT.S,fx,Math.max(0,fy)+(d<1.25?0.5:0),fz,PI/2);if(d<1.25)holder.rotateZ(-d*5.0);
      guy.pose(d<1.25?{armL:[2.6,0.4],armR:[2.6,-0.4],legL:[0.8,1.0,0],legR:[0.6,1.0,0],mouth:'o',mouthSize:0.8,wide:true,blink:false}:{...SIT,sitY:-0.6,armL:[0.3,0.6],armR:[0.3,-0.6],mouth:'o',mouthSize:0.45,blink:BLINK(t),headYaw:0.4*Math.sin(t*6),tilt:0.15*Math.sin(t*5)})}
    ctShot([25.5,3.4,21],[25.5,0.9,2.5]);flash(t,CU.c1,0.15);
    if(u>1.9){const s=pop(t,CU.c1+1.9);g.save();g.translate(W/2,520);g.scale(s,s);panel(0,0,560,260,'rgba(10,12,25,0.9)','#FF4A4A',40);cross(-170,0,2.2);txt("DON'T!",70,0,110,{fill:'#FF4A4A',sw:20});g.restore()}
    if(u>1.9){const hp=proj(holder.localToWorld(new THREE.Vector3(0,2.1,0)),CT.cam);for(let k=0;k<4;k++){const a=t*5+k*1.57;txt('★',hp[0]+Math.cos(a)*90,hp[1]+Math.sin(a)*24,50,{fill:'#FFD23F',sw:8})}}
    comic('NOPE',W*0.75,900,90,t,CU.c1+0.6,{life:0.8,rot:0.12,fill:'#FF8FB1'});pill('THE GTA MOVE',W/2,1640,64,'#FF3DA6','#fff',t,CU.c1+0.2,CU.c1+1.8);pill('REAL LIFE = OUCH',W/2,1640,64,'#FF4A4A','#fff',t,CU.c1+1.9,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;const cx=-40+7.5*u;carAt(cx,1.8,0,u*7.5/0.36);hazards(t,true);const pp=u>1.25;
    seatGuy(t,{mouth:'teeth',teethGap:0.4,armL:[0.9,0.25],armR:[0.9,-0.25],look:0.1,legR:pp?[1.45,1.2+0.3*Math.abs(Math.sin(t*10)),0]:[1.45,1.45,0]});
    ctShot([cx-11,4.6,6.5],[cx+4,0.6,1.4]);flash(t,CU.c2,0.15);
    const on=((t*2.2)%1)<0.55;if(!pp){const s=pop(t,CU.c2+0.1);g.save();g.translate(W/2,560);g.scale(s,s);hazardBtn(0,0,1.9,on);g.restore();comic('BLINK',W*0.78,380,70,t,CU.c2+0.3,{life:0.8,rot:0.12,fill:'#FFC23F'})}
    else{const s=pop(t,CU.c2+1.25);g.save();g.translate(W/2,560);g.scale(s,s);panel(0,0,420,420,'rgba(10,12,25,0.88)','#FF4A4A',40);pedal(0,-20,1.5,Math.abs(Math.sin((t-CU.c2-1.25)*10)));g.restore();
      comic('PUMP!',W*0.2,380,90,t,CU.c2+1.35,{life:0.6,rot:-0.12,fill:'#FF8FB1'});comic('PUMP!',W*0.8,380,90,t,CU.c2+1.95,{life:0.6,rot:0.12,fill:'#FF8FB1'})}
    pill('1. HAZARDS ON',W/2,1640,64,'#FFC23F','#111',t,CU.c2+0.1,CU.c2+1.2);pill('2. PUMP THE PEDAL',W/2,1640,64,'#FF4A4A','#fff',t,CU.c2+1.25,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;const v=lerp(55,35,ease(clamp(u/1.6)));const cx=10+6.5*u;carAt(cx,1.8,0,u*6.5/0.36);hazards(t,true);
    seatGuy(t,{mouth:'grin',armL:[0.9,0.25],armR:[1.2,-0.6],bendR:1.3,look:0.5,headYaw:-0.3});
    ctShot([cx+6.5,1.5,6.5],[cx-0.5,1.4,1.8],'night');flash(t,CU.c3,0.15);
    gearbox(W*0.27,620,0.95,ease(clamp((u-0.2)/1.2)));speedo(W*0.7,640,150,v,120,'#3FF0FF');
    comic('CLUNK',W*0.27,1060,80,t,CU.c3+0.7,{life:0.7,rot:-0.12,fill:'#3FF0FF'});pill('3. SHIFT DOWN',W/2,1640,66,'#3FF0FF','#111',t,CU.c3+0.05,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;const v=lerp(35,15,ease(clamp(u/1.7)));const cx=30+5*u;carAt(cx,1.8,0,u*5/0.36);hazards(t,true);
    seatGuy(t,{mouth:'teeth',teethGap:0.3,armL:[0.9,0.25],armR:[0.6+0.4*ease(clamp(u/1.4)),0.3],bendR:1.0,look:0.6,headYaw:-0.2});
    ctShot([cx+3.5,4.6,9.5],[cx,0.6,1.8]);flash(t,CU.c4,0.15);
    handbrake(W*0.3,620,0.85,ease(clamp((u-0.15)/1.4)));speedo(W*0.74,640,140,v,120,'#FFD23F');
    txt('SLOWLY!',W*0.3,860,64,{fill:'#FFD23F',sw:14});pill('4. EASE ON THE PARKING BRAKE',W/2,1640,54,'#FFD23F','#111',t,CU.c4+0.05,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;const k=easeOut(clamp(u/2.2));const cx=lerp(52,70,k);const onR=Math.max(0,cx-64);
    CAR.c.visible=true;CAR.c.position.set(cx,onR*0.1205+0.15*clamp(onR*3),1.8);CAR.c.rotation.set(0,0,onR>0?0.12:0);CAR.spin(cx/0.36);hazards(t,true);
    {const c=CAR.c;const p=new THREE.Vector3(-0.35,0.55,0).applyEuler(c.rotation).add(c.position);putGuy(CT.S,p.x,p.y,p.z,PI/2);holder.rotation.z=c.rotation.z;
      guy.pose({...SIT,armL:u>2.3?[2.6,0.3]:[0.9,0.25],armR:u>2.3?[2.6,-0.3]:[0.9,-0.25],bendL:u>2.3?0.3:0.9,bendR:u>2.3?0.3:0.9,mouth:'grin',blink:BLINK(t),jump:u>2.3?0.03*Math.abs(Math.sin(t*9)):0})}
    ctShot([cx-5,4.8,15],[cx+2,1.6,1.8]);flash(t,CU.c5,0.15);
    if(u>1.3){const s=pop(t,CU.c5+1.3);g.save();g.translate(W/2,560);g.scale(s,s);panel(0,0,700,250,'rgba(10,12,25,0.9)','#5BE37A',40);txt('ENGINE ON',0,-45,80,{fill:'#5BE37A',sw:16});txt('= POWER STEERING',0,50,52,{sw:12});g.restore()}
    comic('PHEW',W*0.78,900,90,t,CU.c5+2.3,{life:0.6,rot:0.12,fill:'#5BE37A'});
    pill('5. STEER SOMEWHERE SAFE',W/2,1640,58,'#5BE37A','#111',t,CU.c5+0.05,CU.c5+1.3);pill('6. KEEP THE ENGINE RUNNING',W/2,1640,52,'#5BE37A','#111',t,CU.c5+1.3,CU.c6)}
  else{const tt=t-TT;openPose(tt);openCam(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
