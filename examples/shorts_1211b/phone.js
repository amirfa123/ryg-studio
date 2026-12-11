// ===== What should you do if your phone falls in water? (useful scenario) =====
const TT=17.15;
const CU={c1:2.7,c2:5.7,c3:7.9,c4:11.65,c5:13.4,c6:15.45};
guy.outfit({bandana:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',BLU='#3FA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
// ---------- bathroom ----------
BUILD.bath=()=>{const S=new THREE.Scene();lights(S);const o={S};
  const ft=canvasTex(256,256);{const c=ft.ctx;c.fillStyle='#E9EEF2';c.fillRect(0,0,256,256);c.strokeStyle='#C4CED8';c.lineWidth=6;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*64,0);c.lineTo(i*64,256);c.moveTo(0,i*64);c.lineTo(256,i*64);c.stroke()}ft.tx.wrapS=ft.tx.wrapT=THREE.RepeatWrapping;ft.tx.repeat.set(10,10)}
  part(S,new THREE.PlaneGeometry(30,30),new THREE.MeshLambertMaterial({map:ft.tx}),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  const wt=canvasTex(256,256);{const c=wt.ctx;c.fillStyle='#7FD6CF';c.fillRect(0,0,256,256);c.strokeStyle='#5BB8B0';c.lineWidth=5;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32,256);c.moveTo(0,i*32);c.lineTo(256,i*32);c.stroke()}wt.tx.wrapS=wt.tx.wrapT=THREE.RepeatWrapping;wt.tx.repeat.set(6,3)}
  part(S,new THREE.PlaneGeometry(20,8),new THREE.MeshLambertMaterial({map:wt.tx}),[0,4,-2],[1,1,1],[0,0,0],0);
  part(S,new THREE.PlaneGeometry(10,8),new THREE.MeshLambertMaterial({map:wt.tx}),[-3.6,4,3],[1,1,1],[0,PI/2,0],0);
  part(S,new THREE.BoxGeometry(20,0.12,0.06),toon(0xFFFFFF),[0,1.4,-1.96],[1,1,1],[0,0,0],0);
  // vanity
  part(S,new THREE.BoxGeometry(2.6,0.9,0.75),toon(0x3B5A8C),[0.3,0.45,-1.6],[1,1,1],[0,0,0],0.015);
  for(const x of [-0.35,0.95])part(S,new THREE.BoxGeometry(1.1,0.7,0.02),toon(0x4A6CA3),[x,0.45,-1.22],[1,1,1],[0,0,0],0);
  for(const x of [-0.35,0.95])part(S,cap(0.025,0.18),toon(0xD8D8E0),[x,0.62,-1.19],[1,1,1],[0,0,PI/2],0);
  part(S,new THREE.BoxGeometry(2.7,0.08,0.82),toon(0xF4F1EA),[0.3,0.94,-1.6],[1,1,1],[0,0,0],0.01);
  // vessel sink + water
  const sk=new THREE.Group();sk.position.set(0.7,0.98,-1.62);S.add(sk);o.sink=sk;
  part(sk,new THREE.SphereGeometry(1,28,14,0,PI*2,PI/2,PI/2),toon(0xFFFFFF,{side:THREE.DoubleSide}),[0,0.2,0],[0.38,0.2,0.3],[0,0,0],0.012);
  part(sk,new THREE.CircleGeometry(1,32),basic(0x3FA8FF),[0,0.17,0],[0.34,0.26,1],[-PI/2,0,0],0);
  part(S,cap(0.035,0.35),toon(0xC8CCD6),[0.7,1.15,-1.9],[1,1,1],[0,0,0],0.006);part(S,cap(0.03,0.2),toon(0xC8CCD6),[0.7,1.32,-1.8],[1,1,1],[PI/2,0,0],0.006);
  // soap + cup
  part(S,new THREE.BoxGeometry(0.14,0.06,0.09),toon(0xFF8FB1),[-0.7,1.01,-1.75],[1,1,1],[0,0.3,0],0.005);
  part(S,new THREE.CylinderGeometry(0.06,0.05,0.16,14),toon(0xFFD23F),[-0.45,1.06,-1.78],[1,1,1],[0,0,0],0.005);
  // mirror
  part(S,new THREE.BoxGeometry(1.9,1.25,0.05),toon(0xEDE2CC),[0.3,2.25,-1.97],[1,1,1],[0,0,0],0.01);part(S,new THREE.PlaneGeometry(1.75,1.1),basic(0xBFE6F2),[0.3,2.25,-1.94],[1,1,1],[0,0,0],0);
  part(S,new THREE.PlaneGeometry(0.25,1.0),basic(0xE8F8FF),[-0.1,2.3,-1.935],[1,1,1],[0,0,0.5],0);
  // towel
  part(S,cap(0.02,1.0),toon(0xC8CCD6),[-3.55,1.8,-0.4],[1,1,1],[PI/2,0,0],0);part(S,new THREE.BoxGeometry(0.06,1.0,0.8),toon(0xFF8A3D),[-3.52,1.32,-0.4],[1,1,1],[0,0,0],0.01);
  // tub on right
  part(S,new THREE.BoxGeometry(1.6,0.6,3.0),toon(0xFFFFFF),[3.4,0.3,-0.4],[1,1,1],[0,0,0],0.02);
  // world phone (falling) + splash ring
  const ph=new THREE.Group();S.add(ph);o.ph=ph;part(ph,new THREE.BoxGeometry(0.09,0.17,0.014),toon(0x1B1B26),[0,0,0],[1,1,1],[0,0,0],0.006);part(ph,new THREE.PlaneGeometry(0.075,0.15),basic(0x3FF0FF),[0,0,0.008],[1,1,1],[0,0,0],0);ph.visible=false;
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#7FD6CF,#BFEDE8)');r.render(o.S,o.cam)};return o};
const BA=scene('bath'),RM=scene('room'),ST=scene('stage');
// ---------- props in hand ----------
mkProp('phone',p=>{part(p,new THREE.BoxGeometry(0.09,0.17,0.014),toon(0x1B1B26),[0,0,0],[1,1,1],[0,0,0],0.006);part(p,new THREE.PlaneGeometry(0.075,0.15),basic(0x3FF0FF),[0,0,0.008],[1,1,1],[0,0,0],0)});
mkProp('rice',p=>{part(p,new THREE.SphereGeometry(1,24,12,0,PI*2,PI/2,PI/2),toon(0xFF6A2B),[0,0,0],[0.3,0.2,0.3],[0,0,0],0.012);
  const gm=new THREE.SphereGeometry(1,6,4);for(let i=0;i<110;i++){const a=hash(i*1.7)*PI*2,rad=Math.sqrt(hash(i*2.3))*0.26;part(p,gm,toon(0xFFFDF2),[Math.cos(a)*rad,0.015+0.06*(1-rad/0.27)+hash(i)*0.02,Math.sin(a)*rad],[0.022,0.011,0.011],[0,a,0],0)}
  const ph=new THREE.Group();ph.position.set(0,0.09,0.02);ph.rotation.set(-0.3,0,0.15);p.add(ph);part(ph,new THREE.BoxGeometry(0.09,0.17,0.014),toon(0x1B1B26),[0,0,0],[1,1,1],[0,0,0],0.006)});
mkProp('dryer',p=>{const K=toon(0xFF3DA6);part(p,new THREE.CylinderGeometry(0.07,0.08,0.3,18),K,[0,0,0],[1,1,1],[PI/2,0,0],0.008);part(p,new THREE.CylinderGeometry(0.045,0.06,0.1,16),toon(0x2A2A35),[0,0,0.19],[1,1,1],[PI/2,0,0],0.006);part(p,cap(0.035,0.16),K,[0,-0.13,-0.06],[1,1,1],[0.25,0,0],0.006)});
// ---------- 2D ----------
function drops(x,y,t,t0,n=10,sp=1){const d=t-t0;if(d<0||d>0.9)return;g.save();for(let i=0;i<n;i++){const a=-PI/2+(hash(i*3.1)-0.5)*2.2,v=(250+hash(i*7.3)*350)*sp;const px=x+Math.cos(a)*v*d,py=y+Math.sin(a)*v*d+900*d*d;g.globalAlpha=Math.max(0,1-d/0.9);g.fillStyle='#BFE9FF';g.strokeStyle='#1F6FB0';g.lineWidth=4;g.beginPath();g.ellipse(px,py,9+hash(i)*7,13+hash(i)*9,0,0,7);g.fill();g.stroke()}g.restore()}
function drip(x,y,t,k){g.save();for(let i=0;i<4;i++){const f=((t*1.6+i/4)%1);g.globalAlpha=(1-f)*k;g.fillStyle='#BFE9FF';g.strokeStyle='#1F6FB0';g.lineWidth=4;g.beginPath();g.ellipse(x+(i%2?10:-8),y+f*220,10,15,0,0,7);g.fill();g.stroke()}g.restore()}
function stamp(s,x,y,size,col,t,t0){if(t<t0)return;const k=seg(t,t0,t0+0.18);const sc=lerp(2.2,1,easeOut(k));g.save();g.translate(x,y);g.rotate(-0.16);g.scale(sc,sc);g.globalAlpha=k;g.font=`900 ${size}px Inter`;const w=g.measureText(s).width+60;g.strokeStyle=col;g.lineWidth=14;rr(-w/2,-size*0.75,w,size*1.5,18);g.stroke();txt(s,0,4,size,{fill:col,stroke:'#fff',sw:10});g.restore()}
function heatWaves(x,y,t,a){if(a<=0)return;g.save();g.globalAlpha=a;g.strokeStyle='#FF8A3D';g.lineWidth=10;g.lineCap='round';for(let i=0;i<3;i++){g.beginPath();for(let k=0;k<=20;k++){const yy=y-k*9,xx=x+i*40-40+12*Math.sin(k*0.7+t*12+i);k?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}g.restore()}
function portPanel(x,y,s,t,t0){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(s*k,s*k);panel(0,0,440,520,'rgba(255,248,232,0.97)','#111',36);
  g.fillStyle='#2A2A35';g.strokeStyle='#111';g.lineWidth=8;rr(-150,-200,300,280,30);g.fill();g.stroke();g.fillStyle='#0E0E14';rr(-90,-40,180,60,26);g.fill();
  for(let i=0;i<9;i++){const d=seg(t,t0+0.2+i*0.08,t0+0.5+i*0.08);if(d<=0)continue;const px=lerp(-130+i*33,-70+i*17,d),py=lerp(-180,-12+(i%2)*14,d);g.fillStyle='#FFFDF2';g.strokeStyle='#8A7A50';g.lineWidth=3;g.beginPath();g.ellipse(px,py,15,7,0.4*i,0,7);g.fill();g.stroke()}
  txt('RICE BITS',0,150,54,{fill:RED,sw:10});txt('IN THE PORT',0,210,40,{fill:'#111',stroke:0});g.restore()}
function heatPanel(x,y,s,t,t0){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(s*k,s*k);panel(0,0,440,520,'rgba(255,248,232,0.97)','#111',36);
  g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-28,-210,56,280,28);g.fill();g.stroke();g.beginPath();g.arc(0,90,52,0,7);g.fill();g.stroke();const f=easeOut(seg(t,t0+0.2,t0+1.0));g.fillStyle=RED;g.beginPath();g.arc(0,90,40,0,7);g.fill();g.fillRect(-14,70-f*250,28,f*250);
  heatWaves(110,-40,t,1);txt('TOO HOT!',0,200,54,{fill:ORG,sw:10});g.restore()}
const STEPS=['UNPLUG IT','TAP IT, PORT DOWN','AIR DRY','WAIT 30+ MIN TO CHARGE'];const ST_T=[8.4,9.4,11.75,12.85];
function stepList(x,y,s,t,t0){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(s*k,s*k);panel(0,0,900,420,'rgba(10,16,40,0.92)',GRN,36);
  STEPS.forEach((st,i)=>{const on=t>=ST_T[i];const yy=-140+i*92;const a=on?1:0.35;g.save();g.globalAlpha=a;g.fillStyle=on?GRN:'#555';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(-380,yy,34,0,7);g.fill();g.stroke();txt(''+(i+1),-380,yy+2,40,{fill:'#111',stroke:0});
    txt(st,-320,yy+2,46,{fill:'#fff',sw:8,align:'left'});g.restore();if(on){const q=pop(t,ST_T[i],0.25);check(370,yy,0.9*q)}});g.restore()}
function clock30(x,y,s,t,t0,k2){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(s*k,s*k);g.fillStyle='#FFF8E8';g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,150,0,7);g.fill();g.stroke();
  const f=clamp(k2);g.fillStyle='rgba(91,227,122,0.75)';g.beginPath();g.moveTo(0,0);g.arc(0,0,138,-PI/2,-PI/2+f*PI);g.closePath();g.fill();
  for(let i=0;i<12;i++){const a=i/12*PI*2;g.lineWidth=8;g.beginPath();g.moveTo(Math.sin(a)*118,-Math.cos(a)*118);g.lineTo(Math.sin(a)*136,-Math.cos(a)*136);g.stroke()}
  const ma=-PI/2+f*PI;g.lineWidth=12;g.strokeStyle='#E23B3B';g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(ma)*110,Math.sin(ma)*110);g.stroke();g.fillStyle='#111';g.beginPath();g.arc(0,0,14,0,7);g.fill();
  txt(Math.round(f*30)+' MIN',0,215,64,{fill:YEL,sw:14});g.restore()}
function plug(x,y,s,ok){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=22;g.lineCap='round';g.beginPath();g.moveTo(-160,40);g.bezierCurveTo(-90,40,-80,0,-40,0);g.stroke();g.strokeStyle='#EDEDF2';g.lineWidth=12;g.stroke();
  g.fillStyle='#EDEDF2';g.strokeStyle='#111';g.lineWidth=7;rr(-45,-30,70,60,12);g.fill();g.stroke();g.fillStyle='#C8CCD6';g.fillRect(25,-10,30,20);g.strokeRect(25,-10,30,20);
  g.fillStyle='#22222C';rr(70,-80,90,160,18);g.fill();g.stroke();if(ok)check(115,0,0.9);else cross(115,0,0.9);g.restore()}
function breeze(x,y,t,a){if(a<=0)return;g.save();g.globalAlpha=a;g.strokeStyle='rgba(255,255,255,0.9)';g.lineWidth=9;g.lineCap='round';for(let i=0;i<4;i++){const f=((t*0.9+i/4)%1);const xx=x-260+f*520,yy=y-90+i*55;g.globalAlpha=a*Math.sin(f*PI);g.beginPath();g.moveTo(xx-70,yy);g.quadraticCurveTo(xx,yy-25,xx+70,yy);g.stroke()}g.restore()}
// ---------- staging ----------
const GP=[-0.35,0,-0.4],GRY=0.55;
const O_CAM=[1.3,2.1,7.9],O_LOOK=[0.2,1.75,-0.9];
const PH_CHEST=[-0.12,1.32,0.5];
function holdPhone(){const pp=props.phone;pp.visible=true;pp.position.set(PH_CHEST[0],PH_CHEST[1]+0.05,PH_CHEST[2]);pp.rotation.set(-0.6,0,0)}
function openShot(tt){putGuy(BA.S,...GP,GRY);const drop=tt>1.25;BA.ph.visible=false;
  if(!drop){holdPhone();P(tt,{expr:'happy',mouth:'grin',reachR:PH_CHEST,poleR:[-1,-0.4,0],curlR:0.7,reachL:[0.05,1.36,0.52],poleL:[1,-0.4,0],curlL:0.2,headPitch:0.3,jump:0.008*Math.sin(tt*3)})}
  else{const u=tt-1.25;P(tt,{expr:u<0.25?'shocked':'panic',wide:true,mouth:'o',mouthSize:1.2,armR:[1.3,0.9],bendR:0.5,curlR:0,armL:[1.2,0.4],bendL:0.6,curlL:0,headYaw:0.45,headPitch:0.15,jump:u<0.3?0.05*Math.sin(u/0.3*PI):0});
    holder.updateMatrixWorld(true);const A=holder.localToWorld(V(-0.12,1.37,0.5)),B=V(0.7,1.17,-1.62);const f=clamp(u/0.55);const p=A.clone().lerp(B,f);p.y+=Math.sin(f*PI)*0.35;BA.ph.visible=f<1;BA.ph.position.copy(p);BA.ph.rotation.set(f*6,f*3,0)}
  BA.shot(mix(O_CAM,[1.1,2.05,7.3],ease(seg(tt,0,CU.c1))),O_LOOK);
  if(drop){const s=proj(V(0.7,1.17,-1.62),BA.cam);drops(s[0],s[1],tt,1.8,14,1.2);comic('PLOP!',s[0]+40,s[1]-200,96,tt,1.8,{life:0.9,rot:0.1,fill:CYAN})}}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();if(scene('stage').dtable)scene('stage').dtable.visible=false;holder.rotation.set(0,0,0);guy.root.rotation.set(0,0,0);BA.ph.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('YOUR PHONE',W/2,330,96,{sw:20});txt('FELL IN',W/2,450,96,{fill:'#fff',sw:20});txt('WATER?!',W/2,590,150,{fill:CYAN,sw:30});g.restore()}
  else if(t<CU.c2){const v=t-CU.c1;const dry=t>4.25;putGuy(BA.S,-0.1,0,-0.2,0.15);props.rice.visible=true;props.rice.position.set(0.05,1.2,0.62);
    if(!dry)P(t,{expr:'excited',mouth:'grin',reachL:[0.3,1.22,0.6],poleL:[1,-0.4,0],curlL:0.5,reachR:[-0.04,1.36+0.03*Math.sin(t*14),0.66],poleR:[-1,-0.4,0],curlR:0.8,headPitch:0.32});
    else{props.dryer.visible=true;props.dryer.position.set(-0.32,1.5,0.5);props.dryer.rotation.set(0.55,0.35,0);P(t,{expr:'smug',mouth:'grin',reachL:[0.3,1.22,0.6],poleL:[1,-0.4,0],curlL:0.5,reachR:[-0.33,1.38,0.46],poleR:[-1,-0.5,0],curlR:1,headPitch:0.28})}
    BA.shot([0.5+0.1*v,2.0,5.4],[-0.05,1.75,-0.2]);flash(t,CU.c1,0.15);
    const rp=proj(V(-0.05,1.25,0.4),BA.cam);
    if(dry)heatWaves(rp[0]+40,rp[1]-60,t,seg(t,4.4,4.6));
    stamp('NO RICE!',W*0.27,1130,64,RED,t,3.5);if(dry)stamp('NO HEAT!',W*0.73,1230,64,RED,t,4.55);
    comic('NOPE!',W*0.5,330,120,t,5.0,{life:0.7,rot:-0.06,fill:YEL})}
  else if(t<CU.c3){const v=t-CU.c2;setBG('radial-gradient(circle at 50% 40%,#C2337A,#3A0B2E 78%)');putGuy(ST.S,0,0,0,0);
    P(t,{expr:v<0.9?'shocked':'scared',wide:true,mouth:'o',mouthSize:1.1,reachL:[0.22,1.95,0.42],poleL:[1,-0.3,0],reachR:[-0.22,1.95,0.42],poleR:[-1,-0.3,0],curlL:0.1,curlR:0.1,jump:v<0.3?0.04*Math.sin(v/0.3*PI):0});
    ST.shot([0,1.4,10.5],[0,2.55,0]);flash(t,CU.c2,0.15);
    pill('APPLE SAYS: DON’T!',W/2,190,62,YEL,'#111',t,CU.c2+0.05,CU.c3);
    portPanel(W*0.27,600,0.95,t,CU.c2+0.25);heatPanel(W*0.73,600,0.95,t,CU.c2+0.75)}
  else if(t<CU.c4){const v=t-CU.c3;setBG('radial-gradient(circle at 50% 40%,#0F6E78,#062A35 78%)');putGuy(ST.S,0.15,0,0,-0.2);
    const tap=t>9.35?Math.max(0,Math.sin((t-9.35)*12)):0;const pp=props.phone;pp.visible=true;pp.position.set(-0.04,1.36+0.05*tap,0.6);pp.rotation.set(0,0,0);
    P(t,{expr:v<1.3?'determined':'thinking',mouth:'smile',reachR:[-0.05,1.38+0.05*tap,0.6],poleR:[-1,-0.4,0],curlR:0.75,reachL:[0.06,1.2,0.6],poleL:[1,-0.6,0],curlL:0,headPitch:0.3});
    ST.shot([0.6,1.6,6.2],[0,1.55,0]);flash(t,CU.c3,0.15);
    const bp=proj(V(0.1,1.27,0.6),ST.cam);if(t>9.4)drip(bp[0],bp[1],t,seg(t,9.4,9.6));
    if(t<9.3){plug(W*0.76,1200,0.95,0);comic('UNPLUG!',W*0.27,1060,90,t,8.4,{life:0.9,rot:-0.08,fill:YEL})}else comic('TAP TAP',W*0.75,1100,80,t,9.6,{life:1.2,rot:0.1,fill:CYAN});
    stepList(W/2,420,0.95,t,CU.c3+0.05)}
  else if(t<CU.c6){const v=t-CU.c4;setBG('linear-gradient(#5FB8FF,#BFE6FF 60%,#F2FAFF)');putGuy(ST.S,-0.6,0,0.1,0.45);
    const TB=stageProp('dtable',gr=>{part(gr,new THREE.BoxGeometry(1.4,0.1,0.9),toon(0xB07A4A),[0,0.85,0],[1,1,1],[0,0,0],0.012);for(const [x,z] of [[-0.6,-0.35],[0.6,-0.35],[-0.6,0.35],[0.6,0.35]])part(gr,cap(0.05,0.8),toon(0x6B4426),[x,0.42,z]);
      part(gr,new THREE.BoxGeometry(0.75,0.03,0.5),toon(0xFF8A3D),[0,0.915,0],[1,1,1],[0,0,0],0);const p=new THREE.Group();p.position.set(0,0.94,0);p.rotation.set(-PI/2,0,0.35);gr.add(p);part(p,new THREE.BoxGeometry(0.18,0.34,0.028),toon(0x1B1B26),[0,0,0],[1,1,1],[0,0,0],0.008);part(p,new THREE.PlaneGeometry(0.15,0.3),basic(0x223040),[0,0,0.015],[1,1,1],[0,0,0],0);
      const f=new THREE.Group();f.position.set(0.55,0.9,-0.25);gr.add(f);gr.userData.fan=f;part(f,cap(0.03,0.35),toon(0xEDEDF2),[0,0.18,0]);const hd=new THREE.Group();hd.position.set(0,0.42,0);hd.rotation.y=-0.9;f.add(hd);part(hd,new THREE.TorusGeometry(0.17,0.015,8,24),toon(0xEDEDF2),[0,0,0]);const bl=new THREE.Group();hd.add(bl);gr.userData.bl=bl;for(let i=0;i<3;i++)part(bl,SPH,toon(0x3FA8FF),[Math.cos(i*2.1)*0.08,Math.sin(i*2.1)*0.08,0],[0.08,0.035,0.01],[0,0,i*2.1],0)});
    TB.visible=true;TB.position.set(0.6,0,0.1);TB.userData.fan.visible=false;TB.userData.bl.rotation.z=t*25;
    if(t<CU.c5){P(t,{expr:'relieved',mouth:'smile',armL:[0.4,0.2],bendL:1.6,curlL:0.6,armR:[1.0,-0.6],bendR:0.5,curlR:0,twistR:0.4,headPitch:0.2,headYaw:0.3,jump:0.01*Math.sin(t*2.4)});
      ST.shot([-0.05,2.6,9.0],[-0.15,1.4,0]);flash(t,CU.c4,0.15);const tp=proj(V(0.6,0.95,0.1),ST.cam);breeze(tp[0],tp[1]-110,t,seg(t,CU.c4+0.2,CU.c4+0.5));
      pill('AIR DRY',W/2,250,70,CYAN,'#111',t,CU.c4+0.1,CU.c5)}
    else{const w=t-CU.c5;P(t,{expr:w<1.1?'sleepy':'happy',mouth:w<1.1?'o':'grin',armL:[0.5,0.3],bendL:1.3,curlL:0.6,armR:w<1.1?[0.5,-0.3]:[1.6,-0.6],bendR:w<1.1?1.3:1.2,curlR:w<1.1?0.6:0,headPitch:0.1,headYaw:0.3,headRoll:w<1.1?0.12*Math.sin(t*2):0});
      ST.shot([0.4,2.3,5.0],[-0.2,1.85,0.1]);flash(t,CU.c5,0.15);clock30(W*0.27,420,1.0,t,CU.c5+0.05,seg(t,CU.c5+0.2,CU.c5+1.4));plug(W*0.72,1180,0.9,w>1.45)}}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
