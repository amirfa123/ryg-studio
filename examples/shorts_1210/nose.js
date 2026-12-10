// ===== What should you do if your nose starts bleeding? (useful scenario) =====
const TT=20.25;
const CU={c1:2.45,c2:5.5,c3:8.3,c4:12.25,c5:15.45,c6:18.6};
guy.outfit({snapback:1,capColor:0x2F6BFF});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF',BLU='#3FA8FF',BLOOD='#D41F2E';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- nosebleed drips on the face (in front of the mustache) ----------
const DRIP=[];for(const s of [-1,1]){const d=part(guy.head,cap(0.011,0.05),toon(0xC8102E),[s*0.028,-0.1,0.31],[1,1,1],[0.25,0,0],0);DRIP.push(d)}
function drips(on){DRIP.forEach(d=>{d.visible=on>0.02;d.scale.set(1,Math.max(0.05,on),1)})}
function noseW(dy=-0.14,dz=0.31){holder.updateMatrixWorld(true);return guy.head.localToWorld(new THREE.Vector3(0,dy,dz))}
function dropRain(t,cam,n=5,rate=1.6){const p=proj(noseW(),cam);for(let i=0;i<n;i++){const k=((t*rate+i/n)%1);const x=p[0]+(i%2?8:-8),y=p[1]+k*k*420;g.globalAlpha=1-k*0.6;g.fillStyle=BLOOD;g.beginPath();g.moveTo(x,y-16);g.quadraticCurveTo(x+10,y+4,x,y+10);g.quadraticCurveTo(x-10,y+4,x,y-16);g.fill()}g.globalAlpha=1}
// ---------- kitchen set ----------
const KI=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  const ft=canvasTex(256,256);{const c=ft.ctx;for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.fillStyle=(x+y)%2?'#F4F1EA':'#3B4A6B';c.fillRect(x*32,y*32,32,32)}ft.tx.wrapS=ft.tx.wrapT=THREE.RepeatWrapping;ft.tx.repeat.set(8,8)}
  part(S,new THREE.PlaneGeometry(30,30),new THREE.MeshToonMaterial({map:ft.tx,gradientMap:GM}),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(30,10),toon(0x9FE0C8),[0,5,-2.6],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(14,10),toon(0x86CDB4),[-5,5,3],[1,1,1],[0,PI/2,0],0);
  // counter + cabinets + sink
  part(S,new THREE.BoxGeometry(5.0,0.95,0.8),toon(0xFFFFFF),[0.6,0.475,-2.15],[1,1,1],[0,0,0],0.014);part(S,new THREE.BoxGeometry(5.1,0.08,0.86),toon(0x2E2E3A),[0.6,0.99,-2.15],[1,1,1],[0,0,0],0.01);
  for(let i=0;i<5;i++)part(S,new THREE.BoxGeometry(0.06,0.06,0.04),toon(0x888899),[-1.5+i*1.05,0.8,-1.74],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(0.9,0.06,0.5),toon(0xB8C4D0),[1.4,1.03,-2.15],[1,1,1],[0,0,0],0.006);part(S,cap(0.03,0.35),toon(0xB8C4D0),[1.4,1.25,-2.4],[1,1,1],[0.5,0,0]);
  for(let i=0;i<3;i++)part(S,new THREE.BoxGeometry(1.4,0.8,0.4),toon(0xFFB04A),[-1.2+i*1.6,2.6,-2.38],[1,1,1],[0,0,0],0.012);
  // fridge
  part(S,new THREE.BoxGeometry(1.1,2.4,0.9),toon(0xE8F0F8),[-2.6,1.2,-2.05],[1,1,1],[0,0,0],0.016);part(S,new THREE.BoxGeometry(0.06,0.5,0.06),toon(0x777788),[-2.15,1.6,-1.58],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(1.1,0.03,0.02),toon(0x777788),[-2.6,1.55,-1.6],[1,1,1],[0,0,0],0);
  for(let i=0;i<3;i++)part(S,new THREE.BoxGeometry(0.16,0.12,0.02),basic([0xFF3DA6,0x3FA8FF,0xFFD23F][i]),[-2.85+i*0.22,1.9-i*0.1,-1.59],[1,1,1],[0,0,0.2*i-0.2],0);
  // chair
  const ch=new THREE.Group();ch.position.set(0,0,0.05);S.add(ch);o.ch=ch;const CW=toon(0xD9534F);part(ch,new THREE.BoxGeometry(0.75,0.08,0.7),CW,[0,0.5,0],[1,1,1],[0,0,0],0.01);for(const [x,z] of [[-0.32,-0.3],[0.32,-0.3],[-0.32,0.3],[0.32,0.3]])part(ch,cap(0.03,0.42),toon(0x333344),[x,0.25,z]);
  part(ch,new THREE.BoxGeometry(0.75,0.7,0.07),CW,[0,0.9,-0.36],[1,1,1],[0,0,0],0.01);
  // tissue box on a little table
  const tb=new THREE.Group();tb.position.set(1.05,0,0.2);S.add(tb);part(tb,new THREE.CylinderGeometry(0.3,0.3,0.05,24),toon(0x8C5E36),[0,0.7,0],[1,1,1],[0,0,0],0.008);part(tb,cap(0.03,0.62),toon(0x6B4426),[0,0.35,0]);part(tb,new THREE.BoxGeometry(0.3,0.16,0.18),toon(0x7FD3FF),[0,0.81,0],[1,1,1],[0,0,0],0.006);part(tb,new THREE.ConeGeometry(0.06,0.12,4),toon(0xFFFFFF),[0,0.94,0],[1,1,1],[0,0,0],0);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('#9FE0C8');r.render(o.S,o.cam)};return o})();
// ---------- 2D ----------
function headSide(x,y,s,t,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,560,560,'rgba(255,248,232,0.97)','#111',40);
  g.save();g.rotate(-0.45);g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,-40,170,0,7);g.fill();g.stroke();g.beginPath();g.ellipse(170,-10,40,30,0,0,7);g.fill();g.stroke();
  // throat tube
  g.strokeStyle='#F2A0A8';g.lineWidth=48;g.lineCap='round';g.beginPath();g.moveTo(150,10);g.quadraticCurveTo(60,40,40,120);g.lineTo(30,320);g.stroke();
  g.strokeStyle=BLOOD;g.lineWidth=20;g.beginPath();const L=f;g.moveTo(150,10);g.quadraticCurveTo(60,40,40,120);g.lineTo(lerp(40,30,L),lerp(120,320,L));g.stroke();g.restore();
  txt('GULP!',170,130,60,{fill:RED,sw:12});txt('→ STOMACH',40,250,44,{fill:'#111',stroke:0});g.restore()}
function noseDiag(x,y,s,t,pinch){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,480,560,'rgba(10,12,25,0.9)',CYAN,40);
  g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(-40,-220);g.quadraticCurveTo(-40,0,-120,120);g.quadraticCurveTo(-130,170,-60,170);g.lineTo(60,170);g.quadraticCurveTo(130,170,120,120);g.quadraticCurveTo(40,0,40,-220);g.closePath();g.fill();g.stroke();
  g.fillStyle='rgba(180,180,200,0.6)';g.beginPath();g.moveTo(-38,-215);g.lineTo(38,-215);g.lineTo(34,-40);g.lineTo(-34,-40);g.closePath();g.fill();txt('BONE',0,-130,40,{fill:'#555',stroke:0});
  g.fillStyle='rgba(255,61,166,0.35)';g.beginPath();g.ellipse(0,90,120,70,0,0,7);g.fill();txt('SOFT PART',0,250,50,{fill:PINK,sw:10});
  // two fingers squeezing
  const sq=pinch*30;for(const sd of [-1,1]){g.fillStyle='#FFE08A';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();rr(sd*(170-sq)-40,40,80,120,40);g.fill();g.stroke()}
  if(pinch>0.5){arrow(-250,100,-150,100,YEL,16);arrow(250,100,150,100,YEL,16)}g.restore()}
function timerDial(x,y,R,f,t){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,25,0.92)';g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();
  g.strokeStyle='#333';g.lineWidth=R*0.18;g.beginPath();g.arc(0,0,R*0.78,0,7);g.stroke();g.strokeStyle=GRN;g.beginPath();g.arc(0,0,R*0.78,-PI/2,-PI/2+PI*2*(1-f));g.stroke();
  const s=Math.ceil(600*(1-f)),m=Math.floor(s/60),ss=s%60;txt(m+':'+String(ss).padStart(2,'0'),0,10,R*0.42,{fill:'#fff',sw:10});txt('MIN',0,R*0.36,R*0.17,{fill:GRN,stroke:0});g.restore()}
function tryBox(x,y,lab,on,t0,t){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);panel(0,0,330,140,'rgba(255,248,232,0.97)','#111',30);txt(lab,-40,10,52,{fill:'#111',stroke:0});cross(100,0,0.9);g.restore()}
function clinic(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#F4F8FF';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(-200,-80);g.lineTo(0,-200);g.lineTo(200,-80);g.lineTo(200,180);g.lineTo(-200,180);g.closePath();g.fill();g.stroke();
  g.fillStyle=RED;rr(-55,-110,110,110,16);g.fill();g.fillStyle='#fff';rr(-14,-100,28,90,6);g.fill();rr(-45,-69,90,28,6);g.fill();g.fillStyle='#7FC8FF';rr(-60,60,120,120,10);g.fill();g.stroke();g.restore()}
function bigX(x,y,s,t,t0){if(t<t0)return;const k=pop(t,t0,0.25);g.save();g.translate(x,y);g.scale(k*s,k*s);g.rotate(-0.08);cross(0,0,4.2);g.restore()}
// lean the upper body forward around the hips (rotation only — no stretching)
function lean(a){const u=guy.up;u.rotation.set(a,0,0);u.position.set(0,0.72-0.72*Math.cos(a),-0.72*Math.sin(a))}
// ---------- staging ----------
function openShot(tt){KI.ch.visible=true;putGuy(KI.S,0.15,0,1.05,-0.2);drips(1);const hop=Math.abs(Math.sin(tt*7))*seg(tt,0.5,1.8)*(1-seg(tt,1.8,2.3));
  P(tt,{expr:tt<0.7?'confused':'shocked',mouth:'o',wide:true,armL:[0.9,0.5],armR:[0.9,0.5],bendL:1.6,bendR:1.6,curlL:0.1,curlR:0.1,jump:0.06*hop+0.01*Math.sin(tt*2.4),headPitch:0.05});
  KI.shot(mix([1.4,2.2,6.4],[1.1,2.05,5.6],ease(seg(tt,0,CU.c1))),[0.1,1.55,1.0]);dropRain(tt,KI.cam,4,1.3)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);lean(0);drips(0);KI.ch.visible=true;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT DO YOU DO IF',W/2,200,74,{sw:16});txt('YOUR NOSE',W/2,300,100,{fill:'#fff',sw:20});txt('BLEEDS?!',W/2,440,150,{fill:RED,sw:28});g.restore();
    comic('DRIP!',W*0.78,880,96,t,0.9,{life:1.2,rot:0.12,fill:RED})}
  else if(t<CU.c2){const v=t-CU.c1;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#FF7A6B,#5A0E1A 80%)');putGuy(S.S,-0.35,0,0.3,0.3);drips(1);
    const back=ease(seg(v,0,0.6));P(t,{expr:v<1.6?'smug':'shocked',mouth:v<1.6?'smile':'o',headPitch:-0.65*back,armR:[0.5,0.2],bendR:1.5,curlR:0.6,armL:[1.0,-0.3],bendL:1.2,curlL:0,jump:0.01*Math.sin(t*3)});
    S.shot([0,1.9,8.4],[0.3,1.9,0]);flash(t,CU.c1,0.15);
    pill("DON'T TILT YOUR HEAD BACK",W/2,300,52,RED,'#fff',t,CU.c1,CU.c2);headSide(W*0.64,720,1.1*pop(t,CU.c1+1.0),t,ease(seg(v,1.4,2.4)));
    bigX(W*0.64,720,0.9,t,CU.c1+2.5)}
  else if(t<CU.c3){const v=t-CU.c2;putGuy(KI.S,0,0.1,0.05,0);drips(1);const a=0.3*ease(seg(v,0.2,0.9));lean(a);
    P(t,{...SIT,expr:v<1.0?'thinking':'determined',reachL:[0.32,0.62,0.55],reachR:[-0.32,0.62,0.55],poleL:[1,-0.2,0],poleR:[-1,-0.2,0],curlL:0.6,curlR:0.6,headPitch:0.15});
    KI.shot(mix([3.6,1.9,4.8],[3.3,1.8,4.4],ease(seg(v,0,2.8))),[0,1.2,0.2]);flash(t,CU.c2,0.15);
    const k=pop(t,CU.c2+0.1);g.save();g.translate(W*0.5,300);g.scale(k,k);txt('1. SIT UP &',0,-50,80,{fill:'#fff',sw:16});txt('LEAN FORWARD',0,60,96,{fill:GRN,sw:20});g.restore();
    if(v>1.0)arrow(W*0.22,820,W*0.38,940,GRN);check(W*0.82,640,1.3*pop(t,CU.c2+2.0),GRN)}
  else if(t<CU.c4){const v=t-CU.c3;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#7FE3FF,#123A66 80%)');putGuy(S.S,-0.3,0,0.6,0.25);drips(1-seg(v,1.5,2.5));
    const n=noseW(-0.06,0.33),pin=ease(seg(v,0.25,0.75));const rest=[-0.35,1.25,0.45];
    P(t,{expr:v<0.8?'determined':'relieved',reachR:mix(rest,[0.0,1.76,0.42],pin),poleR:[-1,-0.6,0],curlR:0.75,armL:[0.4,0.2],bendL:0.9,curlL:0.5,headPitch:0.2,mouth:'o',mouthSize:0.6});
    S.shot([0,1.95,6.4],[0.15,1.7,0]);flash(t,CU.c3,0.15);
    pill('2. PINCH THE SOFT PART',W/2,300,58,PINK,'#fff',t,CU.c3,CU.c4);noseDiag(W*0.72,800,0.85*pop(t,CU.c3+0.4),t,ease(seg(v,0.8,1.4)));
    if(v>2.9){const m=noseW(-0.2,0.32);const p=proj(m,S.cam);for(let i=0;i<3;i++){const k=((t*1.2+i/3)%1);txtA('~',p[0]-40-k*160,p[1]+10-k*40,70,Math.sin(k*PI),{fill:'#fff',sw:8})}txtA('BREATHE THROUGH YOUR MOUTH',W/2,1290,46,seg(v,3.0,3.2),{fill:'#fff',sw:10})}}
  else if(t<CU.c5){const v=t-CU.c4;const R=scene('room');putGuy(R.S,0,0.12,1.75,PI);KI.ch.visible=false;
    const n=noseW(-0.06,0.33);const peek=v>2.6&&v<3.05?1:0;
    P(t,{...SIT,expr:peek?'shocked':(v<1.3?'thinking':'sleepy'),reachR:[0.0,1.82,0.42],poleR:[-1,-0.6,0],curlR:0.75,armL:[0.35,0.3],bendL:0.9,curlL:0.5,headPitch:0.18,headYaw:peek?0.3:0,mouth:'o',mouthSize:0.5});
    R.shot([1.6,2.4,-2.6],[-0.05,1.95,1.75]);flash(t,CU.c4,0.15);clockDraw(R,10,Math.floor(v*8)%60);
    timerDial(W*0.5,520,150*pop(t,CU.c4+0.1),easeOut(seg(v,0.3,3.1)),t);txtA('3. HOLD 10 MINUTES',W/2,260,74,seg(v,0,0.25),{fill:YEL,sw:16});
    comic('NO PEEKING!',W*0.5,760,90,t,CU.c4+2.6,{life:0.9,rot:-0.06,fill:RED})}
  else if(t<CU.c6){const v=t-CU.c5;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#5A8CFF,#0D1B4A 80%)');const wk=v>1.9;putGuy(S.S,wk?lerp(-0.4,0.0,ease(seg(v,1.9,3.1))):-0.4,0,0.2,wk?0.9:0.3);drips(0.6);
    P(t,wk?{...walk(t,8),expr:'determined',mouth:'smile',headYaw:-0.4}:{expr:'sad',reachR:[-0.05,1.85,0.42],poleR:[-1,-0.6,0],curlR:0.75,armL:[0.4,0.2],bendL:0.9,headPitch:0.15,mouth:'o',mouthSize:0.5});
    S.shot([0,1.9,8.2],[0.25,1.8,0]);flash(t,CU.c5,0.15);
    tryBox(W*0.3,330,'TRY 1',0,CU.c5+0.5,t);tryBox(W*0.7,330,'TRY 2',0,CU.c5+0.8,t);
    if(v>1.7){clinic(W*0.72,700,0.9*pop(t,CU.c5+1.8));pill('GET MEDICAL HELP',W/2,1180,64,BLU,'#fff',t,CU.c5+1.8,CU.c6)}
    comic('HOSPITAL!',W*0.72,980,70,t,CU.c5+2.2,{life:0.8,rot:0.06,fill:YEL})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
