// ===== How do you escape a house fire? (useful scenario) =====
const TT=17.85;
const CU={c1:1.98,c2:3.36,c3:5.15,c4:7.08,c5:9.25,c6:11.35,c7:14.25,c8:16.0};
guy.outfit({headphones:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const R=scene('room');const RS=R.S;
// door on back wall
const DOOR=new THREE.Group();DOOR.position.set(-4.6,0,-3.32);RS.add(DOOR);
part(DOOR,new THREE.BoxGeometry(1.5,2.6,0.1),toon(0xEDE2CC),[0,1.3,-0.02],[1,1,1],[0,0,0],0.01);
const doorM=new THREE.MeshToonMaterial({color:0xA0683C,gradientMap:GM,emissive:0x000000});
part(DOOR,new THREE.BoxGeometry(1.2,2.35,0.08),doorM,[0,1.18,0.04],[1,1,1],[0,0,0],0.012);for(const y of [0.65,1.65])part(DOOR,new THREE.BoxGeometry(0.85,0.7,0.02),toon(0x8C5A32),[0,y,0.09],[1,1,1],[0,0,0],0);
part(DOOR,SPH,toon(0xFFD23F),[0.45,1.1,0.12],[0.06,0.06,0.06],[0,0,0],0.004);
// smoke alarm
const alarmM=basic(0x551111);part(RS,new THREE.CylinderGeometry(0.22,0.22,0.08,20),toon(0xF4F4F4),[-1.8,4.4,-3.34],[1,1,1],[PI/2,0,0],0.006);part(RS,SPH,alarmM,[-1.8,4.4,-3.28],[0.05,0.05,0.03],[0,0,0],0);
// flames by the PC corner + curtain
const FL=[];function flameAt(x,y,z,s){const G=new THREE.Group();G.position.set(x,y,z);RS.add(G);const c=[0xFF3A1A,0xFF8A1A,0xFFD23F];for(let i=0;i<3;i++){const m=part(G,new THREE.ConeGeometry(0.42-i*0.11,1.4-i*0.32,10),basic(c[i]),[0,(1.4-i*0.32)/2,0.01*i],[1,1,1],[0,0,0],0);}G.userData.s=s;G.scale.setScalar(0.001);FL.push(G);return G}
part(RS,new THREE.PlaneGeometry(30,10),toon(0x4A3275),[0,5,4.4],[1,1,1],[0,PI,0],0);part(RS,new THREE.PlaneGeometry(3.6,2.2),basic(0x1A1440),[0.1,2.8,4.38],[1,1,1],[0,PI,0],0);for(const x of [-1.4,1.6])part(RS,new THREE.BoxGeometry(0.8,2.8,0.1),toon(0xD94F6B),[x,2.6,4.3],[1,1,1],[0,0,0],0.01);
for(const [x,y,z,s] of [[1.25,1.2,4.1,1.7],[-1.15,1.2,4.1,1.6],[3.6,0,-2.9,1.1],[4.8,0,-2.9,1.0],[0.2,0,4.0,1.5],[3.8,2.2,-3.2,0.9],[-5.5,0,1.6,1.2]])flameAt(x,y,z,s);
function fire(t,grow){FL.forEach((G,i)=>{const f=G.userData.s*clamp(grow*1.6-i*0.12)*(0.85+0.15*Math.sin(t*17+i*2));G.scale.set(f,f*(0.9+0.2*Math.sin(t*23+i)),f);G.visible=f>0.01})}
// smoke layers
const smokeM1=new THREE.MeshBasicMaterial({color:0x2A2630,transparent:true,opacity:0.86,side:THREE.DoubleSide,depthWrite:false}),smokeM2=new THREE.MeshBasicMaterial({color:0x3A3540,transparent:true,opacity:0.45,side:THREE.DoubleSide,depthWrite:false});
const SM1=part(RS,new THREE.BoxGeometry(30,6,30),smokeM1,[0,0,0],[1,1,1],[0,0,0],0),SM2=part(RS,new THREE.PlaneGeometry(30,30),smokeM2,[0,0,0],[1,1,1],[-PI/2,0,0],0);
function smoke(h){SM1.position.y=h+3.0;SM2.position.y=h-0.35;SM1.visible=SM2.visible=h<6}
function alarm(t){const on=(t*3)%1<0.5;alarmM.color.setHex(on?0xFF2A2A:0x551111);return on}
mkProp('console',p=>{part(p,new THREE.BoxGeometry(0.34,0.55,0.42),toon(0xF4F4F8),[0,0,0],[1,1,1],[0,0,0],0.01);part(p,new THREE.BoxGeometry(0.12,0.56,0.43),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0)});
mkProp('phone',p=>{part(p,new THREE.BoxGeometry(0.06,0.24,0.12),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.006);part(p,new THREE.PlaneGeometry(0.1,0.2),basic(0x3FF0FF),[0.031,0,0],[1,1,1],[0,PI/2,0],0)});
// ---------- exterior (night street) ----------
const X=new THREE.Scene();lights(X);X.children.filter(c=>c.isLight).forEach(l=>l.intensity*=0.55);
part(X,new THREE.PlaneGeometry(300,300),toon(0x2F5E3A),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(X,new THREE.PlaneGeometry(300,7),toon(0x2C2B38),[0,0.01,9],[1,1,1],[-PI/2,0,0],0);
part(X,new THREE.BoxGeometry(1.4,0.04,6),toon(0x9C9AA8),[-1.6,0.02,3.4],[1,1,1],[0,0,0],0);
const HOUSE=new THREE.Group();X.add(HOUSE);part(HOUSE,new THREE.BoxGeometry(9,4.4,6),toon(0xC9B8F0),[0,2.2,-3],[1,1,1],[0,0,0],0.02);part(HOUSE,new THREE.ConeGeometry(6.6,2.2,4),toon(0x6B3A5A),[0,5.5,-3],[1,1,0.72],[0,PI/4,0],0.02);
part(HOUSE,new THREE.BoxGeometry(1.5,2.6,0.12),toon(0xEDE2CC),[-1.6,1.3,0.02],[1,1,1],[0,0,0],0.01);
const FD=new THREE.Group();FD.position.set(-2.2,0,0.1);HOUSE.add(FD);part(FD,new THREE.BoxGeometry(1.2,2.35,0.08),toon(0x2E6FD6),[0.6,1.18,0],[1,1,1],[0,0,0],0.01);part(FD,SPH,toon(0xFFD23F),[1.05,1.1,0.07],[0.06,0.06,0.06],[0,0,0],0);
const winM=basic(0xFF8A1A);for(const [x,y] of [[1.6,1.6],[3.2,1.6],[1.6,3.4],[3.2,3.4],[-3.4,3.4]])part(HOUSE,new THREE.PlaneGeometry(1.1,1.0),winM,[x,y,0.02],[1,1,1],[0,0,0],0);
const PUFF=[];for(let i=0;i<14;i++){const m=part(X,SPH,new THREE.MeshToonMaterial({color:0x4A4650,transparent:true,opacity:0.85,gradientMap:GM}),[0,0,0],[1,1,1],[0,0,0],0);PUFF.push(m)}
function puffs(t){PUFF.forEach((m,i)=>{const ph=(t*0.35+hash(i*3))%1;const bx=i%2?2.4:3.2;m.position.set(bx+ph*1.8+Math.sin(t+i)*0.3,3.8+ph*5,0.3-ph*1.5);m.scale.setScalar(0.5+ph*1.6);m.material.opacity=0.85*(1-ph)})}
const MB=new THREE.Group();MB.position.set(3.6,0,6.0);X.add(MB);part(MB,cap(0.06,1.1),toon(0x6B4426),[0,0.55,0]);part(MB,new THREE.BoxGeometry(0.6,0.4,0.36),toon(0x3FA9F5),[0,1.2,0],[1,1,1],[0,0,0],0.01);part(MB,new THREE.BoxGeometry(0.05,0.25,0.15),toon(0xE23B3B),[0.33,1.38,0],[1,1,1],[0,0,0],0);
for(const [x,z,s] of [[-7,-1,1.2],[8,-0.5,1.0],[7.5,7,0.9]]){const T=new THREE.Group();T.position.set(x,0,z);X.add(T);part(T,cap(0.18,2.2),toon(0x5A4632),[0,1.2,0]);part(T,SPH,toon(0x2E7D4A),[0,3.0*s,0],[1.4*s,1.5*s,1.4*s],[0,0,0],0.015)}
const camX=new THREE.PerspectiveCamera(30,W/H,0.1,300);
function shotX(p,l){camX.position.set(...p);camX.lookAt(...l);setBG('linear-gradient(#0B0E2A,#24204F 60%,#3A2A5A)');r.render(X,camX)}
// ---------- 2D ----------
function badge(n,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,80,0,7);g.fill();g.stroke();txt(String(n),0,6,110,{fill:'#111',stroke:0});g.restore()}
function stepCard(n,title,sub,col,t,t0,y=300){const s=pop(t,t0);g.save();g.translate(W/2,y);g.scale(s,s);panel(60,0,880,sub?230:190,'rgba(10,12,30,0.92)',col,44);badge(n,-330,0,1.0,col);txt(title,90,sub?-30:0,title.length>16?50:(sub?58:64),{fill:'#fff',sw:12});if(sub)txt(sub,90,52,38,{fill:col,sw:10});g.restore()}
function timer(x,y,s,secs,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,560,250,'rgba(20,6,6,0.92)','#FF4A4A',40);const m=Math.floor(secs/60),ss=Math.floor(secs%60);txt(m+':'+String(ss).padStart(2,'0'),0,10,170,{fill:(t*4)%1<0.5?'#FF4A4A':'#FFD23F',sw:20});g.restore()}
function smokeDiagram(x,y,s){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,380,440,'rgba(245,240,225,0.96)','#111',30);g.fillStyle='#3A3540';g.fillRect(-170,-200,340,190);txt('SMOKE',0,-140,44,{fill:'#fff',sw:8});txt('+ HEAT',0,-80,40,{fill:'#FF8A1A',sw:8});
  g.fillStyle='#BFEFFF';g.fillRect(-170,-10,340,190);txt('CLEANER',0,60,40,{fill:'#111',stroke:0});txt('AIR',0,110,40,{fill:'#111',stroke:0});check(120,140,0.5);g.restore()}
function roomMap(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,560,460,'rgba(245,240,225,0.97)','#111',30);g.fillStyle='#E8D9B8';g.fillRect(-220,-170,440,340);g.strokeStyle='#111';g.lineWidth=10;g.strokeRect(-220,-170,440,340);
  g.fillStyle='#A0683C';g.fillRect(-180,-182,90,24);cross(-135,-110,0.8);g.fillStyle='#8FD6FF';g.fillRect(90,-182,100,24);
  const u=clamp(t);if(u>0){arrow(-40,90,lerp(-40,140,u),lerp(90,-120,u),'#5BE37A',22)}if(u>0.95)check(140,-110,0.8);txt('YOU',-40,130,34,{fill:'#111',stroke:0});g.restore()}
function heatLines(x,y,t,a=1){g.save();g.globalAlpha=a;g.strokeStyle='#FF8A1A';g.lineWidth=10;g.lineCap='round';for(let i=0;i<4;i++){const ph=(t*1.2+i/4)%1;g.globalAlpha=a*Math.sin(ph*PI);const xx=x-90+i*60,yy=y-ph*180;g.beginPath();g.moveTo(xx,yy);g.bezierCurveTo(xx+30,yy-30,xx-30,yy-60,xx,yy-90);g.stroke()}g.restore()}
function topSmoke(a){if(a<=0)return;const gr=g.createLinearGradient(0,0,0,H*0.55);gr.addColorStop(0,`rgba(30,26,34,${0.85*a})`);gr.addColorStop(1,'rgba(30,26,34,0)');g.fillStyle=gr;g.fillRect(0,0,W,H*0.55)}
// ---------- poses ----------
const crawl=(t,o={})=>{const s=Math.sin(t*7);return {legL:[1.25+0.2*s,1.55,0],legR:[1.25-0.2*s,1.55,0],armL:[0.15,-1.25-0.25*s],armR:[0.15,-1.25+0.25*s],bendL:0.25,bendR:0.25,curlL:0.5,curlR:0.5,headPitch:-0.9,...o}};
function onCouch(tt){putGuy(RS,0,0.12,1.75,PI);props.pad.visible=true;props.pad.position.set(0,1.0,0.62);
  P(tt,{...SIT,expr:'shocked',reachL:[0.15,1.0,0.6],reachR:[-0.15,1.0,0.6],headYaw:-0.6,look:-0.8,jump:0.02*Math.abs(Math.sin(tt*9))})}
const P0=[2.5,2.25,-2.75],L0=[0.1,1.45,1.6];
function rshot(p,l,fov=30){R.cam.fov=fov;R.cam.updateProjectionMatrix();R.shot(p,l)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);doorM.emissive.setHex(0x000000);FD.rotation.y=0;R.c1.visible=true;
  if(t<CU.c1){fire(t,0.8);smoke(3.1);alarm(t);onCouch(t);rshot(mix(P0,[2.3,2.15,-2.2],ease(seg(t,0,CU.c1))),L0,40);setBG('room');topSmoke(0.35);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.2,CU.c1));g.save();g.globalAlpha=a;txt('HOUSE',W/2,220,140,{fill:'#FF8A1A',sw:26});txt('FIRE?',W/2,360,140,{sw:26});txt('HOW DO YOU ESCAPE',W/2,480,62,{fill:'#FFD23F',sw:14});g.restore();
    if(t>0.5)comic('BEEP BEEP!',W*0.3,1150,80,t,0.5,{life:1.3,rot:-0.08,fill:'#FF4A4A'})}
  else if(t<CU.c2){const u=t-CU.c1;fire(t,0.55);smoke(3.3);alarm(t);putGuy(RS,-1.45,0,-1.7,0.2);props.console.visible=true;props.console.position.set(0,1.0,0.66);
    R.c1.visible=false;P(t,{expr:u<0.6?'happy':'sad',reachL:[0.22,1.05,0.6],reachR:[-0.22,1.05,0.6],headYaw:0.15*Math.sin(u*5),jump:0.02*Math.abs(Math.sin(u*8))});
    rshot([-0.9,2.3,3.7],[-1.45,1.25,-1.7],40);setBG('room');topSmoke(0.4);flash(t,CU.c1,0.15);
    if(u>0.35){const s=pop(t,CU.c1+0.35);g.save();g.translate(W*0.8,620);g.scale(s,s);cross(0,0,2.2);g.restore()}txt("DON'T GRAB",W/2,260,104,{fill:'#FF4A4A',sw:20});txt('YOUR STUFF!',W/2,380,104,{fill:'#FF4A4A',sw:20});
    comic('NOT THE CONSOLE!',W/2,1180,70,t,CU.c1+0.5,{life:0.9,rot:-0.05,fill:'#FFD23F'})}
  else if(t<CU.c3){const u=t-CU.c2;R.c1.visible=true;fire(t,lerp(0.6,1.0,seg(u,0,1.8)));smoke(lerp(3.2,2.4,seg(u,0,1.8)));alarm(t);putGuy(RS,2.4,0,-1.6,-0.25);
    P(t,{...run(t),expr:'panic'});rshot(mix([1.5,2.3,3.75],[1.6,2.2,3.2],ease(seg(u,0,1.8))),[2.4,1.3,-1.6],40);setBG('room');topSmoke(0.55);flash(t,CU.c2,0.15);
    const secs=lerp(120,104,seg(u,0.1,1.8));const s=pop(t,CU.c2+0.1);g.save();g.translate(W/2,330);g.scale(s,s);timer(0,0,1,secs,t);g.restore();
    pill('AS LITTLE AS 2 MINUTES',W/2,560,54,'#FF4A4A','#fff',t,CU.c2+0.6,CU.c3);comic('TICK TOCK',W*0.7,1170,76,t,CU.c2+0.9,{life:0.9,rot:0.08,fill:'#FFD23F'})}
  else if(t<CU.c4){const u=t-CU.c3;fire(t,1.0);smoke(2.2);alarm(t);const z=lerp(0.9,-1.0,u/(CU.c4-CU.c3));putGuy(RS,-3.6,0.36,z,PI);guy.root.rotation.set(1.25,0,0);
    P(t,{...crawl(u),expr:'determined'});rshot([1.4,1.55,z-1.0],[-3.6,0.5,z-1.15],42);setBG('#15121C');topSmoke(1.0);topSmoke(0.6);flash(t,CU.c3,0.15);
    stepCard(1,'GET LOW','UNDER THE SMOKE','#5BE37A',t,CU.c3+0.05,250);if(u>0.6){const s=pop(t,CU.c3+0.6)*0.8;g.save();g.translate(W*0.76,640);g.scale(s,s);smokeDiagram(0,0,1);g.restore()}
    comic('CRAWL!',W*0.28,1170,90,t,CU.c3+0.5,{life:1.0,rot:-0.08,fill:'#5BE37A'})}
  else if(t<CU.c5){const u=t-CU.c4;fire(t,1.0);smoke(1.9);alarm(t);putGuy(RS,-4.6,0,-2.45,PI);
    const reach=ease(seg(u,0.6,1.2));P(t,{legL:[0,1.65,0],legR:[0,1.65,0],sitY:-0.36,expr:u<1.2?'thinking':'determined',armR:[0.3,-0.6*reach],bendR:0.4,curlR:0.1,twistR:lerp(1.2,-1.6,reach),reachR:reach>0.98?[-0.15,1.0,0.62]:undefined,armL:[0.35,0],bendL:0.6,curlL:0.4,headPitch:0.1});
    rshot([-1.3,1.6,1.3],[-4.5,1.0,-2.7],40);setBG('#15121C');topSmoke(0.5);flash(t,CU.c4,0.15);
    stepCard(2,'TOUCH THE DOOR','WITH THE BACK OF YOUR HAND','#3FF0FF',t,CU.c4+0.05,250);
    const hp=proj(new THREE.Vector3(-4.6,1.0,-3.25),R.cam);if(u>1.2){g.save();g.strokeStyle='#3FF0FF';g.lineWidth=10;g.beginPath();g.arc(hp[0],hp[1],70+10*Math.sin(t*8),0,7);g.stroke();g.restore()}
    comic('BACK OF HAND',W*0.66,1170,70,t,CU.c4+1.3,{life:0.9,rot:0.06,fill:'#3FF0FF'})}
  else if(t<CU.c6){const u=t-CU.c5;fire(t,1.0);smoke(1.9);alarm(t);const hot=seg(u,0,0.5);doorM.emissive.setRGB(0.7*hot,0.15*hot,0);const recoil=ease(seg(u,0.1,0.5));
    putGuy(RS,-4.6+0.5*recoil,0,-2.45+0.6*recoil,PI-0.4*recoil);P(t,{expr:u<1.0?'shocked':'determined',legL:[0,1.65,0],legR:[0,1.65,0],sitY:-0.36,armR:[1.1,0.6],bendR:1.6,curlR:0,armL:[0.4,0],bendL:0.6,headYaw:0.4*recoil});
    rshot([-1.3,1.6,1.3],[-4.5,1.0,-2.7],40);setBG('#15121C');topSmoke(0.5);flash(t,CU.c5,0.15);const dp=proj(new THREE.Vector3(-4.6,1.6,-3.2),R.cam);heatLines(dp[0],dp[1],t,hot);
    comic('HOT!',dp[0],dp[1]-160,140,t,CU.c5+0.15,{life:0.9,rot:-0.1,fill:'#FF4A4A'});
    if(u>0.9){const s=pop(t,CU.c5+0.9)*0.9;g.save();g.translate(W/2,420);g.scale(s,s);roomMap(0,0,1,seg(u,1.1,1.8));g.restore();txt('USE ANOTHER WAY OUT',W/2,160,62,{fill:'#5BE37A',sw:14})}}
  else if(t<CU.c7){const u=t-CU.c6;puffs(t);const close=ease(seg(u,0.9,1.5));FD.rotation.y=lerp(-1.6,0,close);
    const k=seg(u,0,0.9),k2=ease(seg(u,1.5,2.9));const x=-1.6+lerp(0,0.2,k)+lerp(0,4.4,k2),z=lerp(0.5,1.6,k)+lerp(0,3.6,k2);
    putGuy(X,x,0,z,u<1.0?0:u<1.5?lerp(0,PI,seg(u,1.0,1.3)):0.85);
    if(u<1.0)P(t,{...run(t),expr:'determined'});else if(u<1.5)P(t,{expr:'determined',reachR:[-0.35,1.15,0.6],armL:[0.4,0],bendL:0.6});else P(t,{...run(t),expr:'panic'});
    shotX(mix([1.6,2.5,13.5],[3.2,2.3,14.5],ease(seg(u,0,2.9))),[lerp(-1.0,2.2,k2),1.7,lerp(1.0,4.8,k2)]);flash(t,CU.c6,0.15);
    stepCard(3,'CLOSE DOORS BEHIND YOU','GET OUT, STAY OUT!','#FFD23F',t,CU.c6+0.05,250);
    comic('SLAM!',W*0.3,1000,100,t,CU.c6+1.4,{life:0.7,rot:-0.1,fill:'#fff'});comic('NEVER GO BACK IN',W/2,1180,66,t,CU.c6+2.0,{life:0.9,rot:-0.04,fill:'#FF4A4A'})}
  else if(t<CU.c8){const u=t-CU.c7;puffs(t);putGuy(X,3.0,0,6.6,-0.5);props.phone.visible=true;props.phone.position.set(-0.36,1.56,0.1);
    P(t,{expr:u<0.8?'relieved':'happy',reachR:[-0.34,1.5,0.18],armL:[0.5+0.1*Math.sin(u*4),0.3],bendL:1.2,curlL:0,headRoll:-0.12,jump:0.02*Math.abs(Math.sin(u*5))});
    shotX([1.6,2.1,13.6],[2.9,1.35,6.6]);flash(t,CU.c7,0.15);const fb=(t*3)%1<0.5;g.save();g.globalAlpha=0.18;g.fillStyle=fb?'#FF2A2A':'#2A6BFF';g.fillRect(0,0,W,H);g.restore();
    const s=pop(t,CU.c7+0.15);g.save();g.translate(W*0.5,420);g.scale(s*2.6,s*2.6);phoneIcon(0,0,1);g.restore();pill('CALL FROM OUTSIDE',W/2,700,58,'#5BE37A','#111',t,CU.c7+0.5,CU.c8);
    comic('WEE-OOO!',W*0.72,1160,80,t,CU.c7+0.6,{life:1.0,rot:0.08,fill:'#3FF0FF'})}
  else{const tt=t-TT;fire(tt,0.8);smoke(3.1);alarm(tt);onCouch(tt);rshot(mix(P0,[2.3,2.15,-2.2],ease(seg(tt,0,CU.c1))),L0,40);setBG('room');topSmoke(0.35);flash(t,CU.c8,0.15)}
  vignette();captions(t)};
