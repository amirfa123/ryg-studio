// ===== Why do some people sneeze when they look at the sun? (body/everyday) =====
const TT=18.2;
const CU={c1:3.02,c2:7.58,c3:11.25,c4:13.85,c5:14.85,c6:16.6};
guy.outfit({snapforward:1,capColor:0x3FA8FF});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',BLU='#3FA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- sunny park ----------
BUILD.park=()=>{const S=new THREE.Scene();const h=new THREE.HemisphereLight(0xffffff,0x88aa66,1.6),d=new THREE.DirectionalLight(0xFFF2D0,2.4);d.position.set(4,7,3);S.add(h,d);const o={S};
  part(S,new THREE.PlaneGeometry(300,200),toon(0x6BC85A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(200,2.2),toon(0xE8D7A8),[0,0.01,0.3],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<60;i++){const x=(hash(i*2.1)-0.5)*70,z=-4-hash(i*3.3)*30;const tr=new THREE.Group();tr.position.set(x,0,z);tr.scale.setScalar(0.9+hash(i)*0.8);S.add(tr);part(tr,cap(0.18,1.6),toon(0x7A5232),[0,0.8,0]);
    part(tr,SPH,toon(i%2?0x2E9E5B:0x3DBA6A),[0,2.3,0],[1.2,1.1,1.2],[0,0,0],0.015);part(tr,SPH,toon(0x4FCB70),[0.4,2.7,0.3],[0.7,0.6,0.7],[0,0,0],0.01)}
  for(let i=0;i<70;i++)part(S,SPH,basic([0xFF6AA8,0xFFE14D,0xFFFFFF,0xB59CFF][i%4]),[(hash(i*5.1)-0.5)*30,0.06,-1.6-hash(i*7.7)*3],[0.09,0.06,0.09],[0,0,0],0);
  const b=new THREE.Group();b.position.set(-2.6,0,-1.3);S.add(b);o.bench=b;part(b,new THREE.BoxGeometry(2.0,0.1,0.55),toon(0xB0703A),[0,0.55,0],[1,1,1],[0,0,0],0.01);part(b,new THREE.BoxGeometry(2.0,0.45,0.08),toon(0xB0703A),[0,0.95,-0.25],[1,1,1],[0.1,0,0],0.01);for(const x of [-0.85,0.85])part(b,new THREE.BoxGeometry(0.08,0.55,0.5),toon(0x333344),[x,0.27,0]);
  const dr=new THREE.Group();dr.position.set(2.4,0,-2.6);S.add(dr);o.door=dr;part(dr,new THREE.BoxGeometry(2.4,3.2,0.4),toon(0xF4EBD9),[0,1.6,0],[1,1,1],[0,0,0],0.02);part(dr,new THREE.PlaneGeometry(1.1,2.1),toon(0x4A2A1A),[0,1.05,0.21],[1,1,1],[0,0,0],0);
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,200);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#3FA8FF 0%,#8FD3FF 55%,#E8F7FF 100%)');r.render(o.S,o.cam)};return o};
const PK=scene('park');const ST=scene('stage');
// ---------- 2D ----------
function sun(x,y,R,t,a=1){g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(t*0.4);g.fillStyle='rgba(255,230,120,0.35)';g.beginPath();g.arc(0,0,R*2.2,0,7);g.fill();g.strokeStyle='#FFB020';g.lineWidth=R*0.16;g.lineCap='round';for(let i=0;i<12;i++){const q=i/12*PI*2;g.beginPath();g.moveTo(Math.cos(q)*R*1.25,Math.sin(q)*R*1.25);g.lineTo(Math.cos(q)*R*(1.6+0.15*Math.sin(t*6+i)),Math.sin(q)*R*(1.6+0.15*Math.sin(t*6+i)));g.stroke()}
  g.fillStyle='#FFE14D';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();g.restore()}
function glare(a){if(a<=0)return;const gr=g.createRadialGradient(W*0.82,200,0,W*0.82,200,H*0.9);gr.addColorStop(0,`rgba(255,250,210,${0.9*a})`);gr.addColorStop(1,'rgba(255,250,210,0)');g.fillStyle=gr;g.fillRect(0,0,W,H)}
function peopleGrid(x,y,s,t,t0){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(s*k,s*k);panel(0,0,860,600,'rgba(255,248,232,0.97)','#111',40);
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){const hi=c===((r+1)%3);const px=-260+c*260,py=-170+r*190;const on=hi&&t>t0+0.6+r*0.25;silhouette(px,py+40,0.6,on?'#FFB020':'#9AA3B5');
    if(on){const q=pop(t,t0+0.6+r*0.25,0.25);g.save();g.translate(px+75,py-55);g.scale(q,q);txt('ACHOO',0,0,34,{fill:RED,sw:8});g.restore()}}
  g.restore()}
function nerveDia(x,y,s,t,t0,ph){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(s*k,s*k);panel(0,0,860,640,'rgba(10,16,40,0.93)',CYAN,40);
  // side head
  g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(-250,220);g.bezierCurveTo(-300,-60,-120,-260,90,-230);g.bezierCurveTo(300,-200,330,40,250,100);g.lineTo(300,160);g.lineTo(240,190);g.bezierCurveTo(200,260,40,270,-250,220);g.closePath();g.fill();g.stroke();
  g.fillStyle='#FF9FC0';g.beginPath();g.ellipse(-20,-90,150,95,0,0,7);g.fill();g.stroke();txt('BRAIN',-20,-90,40,{fill:'#111',stroke:0});
  g.fillStyle='#fff';g.beginPath();g.arc(200,-20,34,0,7);g.fill();g.stroke();g.fillStyle='#2E86DE';g.beginPath();g.arc(214,-20,15,0,7);g.fill();
  // optic nerve (yellow) eye->brain ; trigeminal (cyan) nose->brain, run close
  const L1=[[180,-20],[80,-30],[30,-10],[-10,-20]],L2=[[275,120],[160,60],[70,0],[10,-5]];
  const draw=(L,c)=>{g.strokeStyle='#111';g.lineWidth=24;g.beginPath();L.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.strokeStyle=c;g.lineWidth=14;g.stroke()};draw(L1,YEL);draw(L2,CYAN);
  const dot=(L,f,c)=>{const n=L.length-1,i=Math.min(n-1,Math.floor(f*n)),u=f*n-i;const p=[lerp(L[i][0],L[i+1][0],u),lerp(L[i][1],L[i+1][1],u)];g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.arc(p[0],p[1],16,0,7);g.fill();g.stroke()};
  for(let i=0;i<3;i++){const f=((t*0.9+i/3)%1);dot(L1,f,'#fff')}if(ph>0)for(let i=0;i<3;i++){const f=((t*0.9+i/3+0.15)%1);dot(L2,f,PINK)}
  // light beam into the eye
  g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,235,120,0.55)';g.beginPath();g.moveTo(430,-200);g.lineTo(230,-40);g.lineTo(230,0);g.lineTo(430,-120);g.closePath();g.fill();g.restore();
  txt('LIGHT',330,-250,40,{fill:YEL,sw:8});txtA('NOSE',330,250,40,ph,{fill:CYAN,sw:8});g.restore()}
function brainMix(x,y,s,t,t0){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(s*k,s*k);panel(0,0,760,520,'rgba(255,248,232,0.97)','#111',40);
  g.fillStyle='#FF9FC0';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.ellipse(150,0,170,140,0,0,7);g.fill();g.stroke();for(let i=0;i<4;i++){g.beginPath();g.arc(100+i*40,-20+(i%2)*40,40,0.3,2.6);g.stroke()}
  const w=(c,ph)=>{g.strokeStyle='#111';g.lineWidth=26;g.beginPath();g.moveTo(-340,ph);for(let x2=-340;x2<=20;x2+=20)g.lineTo(x2,ph*Math.cos((x2+340)/360*PI)+30*Math.sin(x2/30+t*4));g.stroke();g.strokeStyle=c;g.lineWidth=16;g.stroke()};w(YEL,-110);w(CYAN,110);
  txt('?!',150,0,130,{fill:'#fff',sw:20});txt('LIGHT',-260,-170,40,{fill:'#B07800',stroke:0});txt('NOSE',-260,190,40,{fill:'#1A8AA8',stroke:0});g.restore()}
function famTree(x,y,s,t,t0){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(s*k,s*k);panel(0,0,820,600,'rgba(255,248,232,0.97)','#111',40);
  g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-150,-130);g.lineTo(150,-130);g.moveTo(0,-130);g.lineTo(0,-20);g.moveTo(-250,-20);g.lineTo(250,-20);for(const xx of [-250,0,250]){g.moveTo(xx,-20);g.lineTo(xx,40)}g.stroke();
  const P2=[[-150,-180],[150,-180],[-250,110],[0,110],[250,110]];P2.forEach(([px,py],i)=>{const on=t>t0+0.3+i*0.15;silhouette(px,py,0.5,on?'#FFB020':'#9AA3B5');if(on){const q=pop(t,t0+0.3+i*0.15,0.2);g.save();g.translate(px+70,py-70);g.scale(q,q);txt('ACHOO',0,0,30,{fill:RED,sw:7});g.restore()}});
  txt('GENETIC!',0,250,70,{fill:GRN,sw:14});g.restore()}
function sprayFx(x,y,t,t0){const d=t-t0;if(d<0||d>1.0)return;g.save();for(let i=0;i<26;i++){const a=(hash(i*3.1)-0.5)*1.3,sp=300+hash(i*7.3)*500;const px=x+Math.cos(a)*sp*d*1.4,py=y+Math.sin(a)*sp*d*0.8+200*d*d;g.globalAlpha=Math.max(0,1-d);g.fillStyle=i%3?'rgba(200,235,255,0.9)':'#fff';g.strokeStyle='#5A8AB0';g.lineWidth=3;g.beginPath();g.arc(px,py,6+hash(i)*10,0,7);g.fill();g.stroke()}g.restore()}
// ---------- staging ----------
const O_CAM=[-1.4,1.6,9.2],O_LOOK=[0.2,1.95,0];
function sunAt(){return [W*0.84,170]}
function openShot(tt){putGuy(PK.S,0.2,0,0.4,-0.35);const nz=0.5+0.5*Math.sin(tt*9);
  P(tt,{expr:'sleepy',mouth:'o',mouthSize:0.5+0.25*nz,headPitch:-0.35-0.05*nz,headYaw:0.25,armL:[0.3,0.1],armR:[1.1,1.6],bendR:1.7,curlR:0.1,twistR:0.4,jump:0.005*Math.sin(tt*12)});
  PK.shot(mix(O_CAM,[-1.2,1.55,8.4],ease(seg(tt,0,CU.c1))),O_LOOK);const s=sunAt();sun(s[0],s[1],70,tt);glare(0.35)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();holder.rotation.set(0,0,0);guy.root.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHY DOES THE SUN',W/2,330,84,{sw:18});txt('MAKE YOU',W/2,440,96,{fill:'#fff',sw:20});txt('SNEEZE?!',W/2,580,150,{fill:YEL,sw:30});g.restore();
    comic('AH... AH...',W*0.3,1120,84,t,1.0,{life:1.6,rot:-0.08,fill:'#fff'})}
  else if(t<CU.c2){const v=t-CU.c1;putGuy(PK.S,-1.2,0,0.4,0.4);P(t,{expr:v<2.2?'thinking':'smug',mouth:'smile',armL:[0.3,0.1],armR:[0.7,1.4],bendR:1.8,curlR:0.4,headYaw:0.2,headPitch:0.05});
    PK.shot([1.2,1.9,9.5],[-0.6,1.6,-0.5]);flash(t,CU.c1,0.15);const s=sunAt();sun(s[0],s[1],55,t);
    pill('PHOTIC SNEEZE REFLEX',W/2,300,60,YEL,'#111',t,CU.c1+0.5,CU.c2);
    if(v>2.3){peopleGrid(W*0.6,800,0.72,t,CU.c1+2.35);txtA('UP TO 1 IN 3 PEOPLE',W/2,1240,62,seg(v,2.6,2.9),{fill:'#fff',sw:14})}
    else comic('PHOTIC?!',W*0.62,760,100,t,CU.c1+1.0,{life:1.0,rot:0.08,fill:ORG})}
  else if(t<CU.c3){const v=t-CU.c2;setBG('radial-gradient(circle at 50% 40%,#2C6FB8,#0A1A3A 78%)');putGuy(ST.S,0.55,0,0.6,-0.45);
    P(t,{expr:'thinking',mouth:'smile',reachL:[0.55,1.75,0.55],poleL:[1,-0.3,0],curlL:0.1,armR:[0.4,0.3],bendR:1.2,curlR:0.6,headYaw:-0.3,headPitch:-0.1});
    ST.shot([0,1.3,11],[0,2.65,0]);flash(t,CU.c2,0.15);
    nerveDia(W*0.5,620,0.95,t,CU.c2+0.1,seg(v,2.4,2.8));pill('NERVE SIGNALS',W/2,180,58,CYAN,'#111',t,CU.c2+0.1,CU.c3)}
  else if(t<CU.c4){const v=t-CU.c3;setBG('radial-gradient(circle at 50% 40%,#FF9FC0,#5A1A3A 78%)');putGuy(ST.S,0,0,0,0);
    P(t,{expr:'confused',mouth:'o',mouthSize:0.6,headRoll:0.15*Math.sin(t*3),headYaw:0.2*Math.sin(t*2),armL:[0.9,0.8],armR:[0.9,0.8],bendL:1.5,bendR:1.5,curlL:0.2,curlR:0.2});
    ST.shot([0,1.7,7.8],[0,2.35,0]);flash(t,CU.c3,0.15);brainMix(W*0.5,520,0.9,t,CU.c3+0.05);
    comic('WIRES CROSSED',W*0.5,1130,80,t,CU.c3+1.0,{life:1.4,rot:-0.05,fill:YEL})}
  else if(t<CU.c5){const v=t-CU.c4;const jerk=v<0.12?-0.5*v/0.12:(v<0.32?lerp(-0.5,0.4,(v-0.12)/0.2):lerp(0.4,0.1,seg(v,0.32,0.9)));putGuy(PK.S,0.2,0,0.4,-0.1);
    P(t,{expr:v<0.12?'sleepy':'shocked',mouth:'o',mouthSize:1.4,wide:v>0.12,headPitch:jerk,armL:[0.7,0.9],armR:[0.7,0.9],bendL:1.2,bendR:1.2,curlL:0.6,curlR:0.6,jump:v>0.12&&v<0.45?0.06:0});
    const sh=v<0.6?0.05*Math.sin(v*90)*(1-v/0.6):0;PK.shot([0.6+sh,1.8+sh,7.6],[0.2,1.95,0]);flash(t,CU.c4+0.12,0.2);
    {const n=proj(new THREE.Vector3(0.2,1.92,0.95),PK.cam);sprayFx(n[0],n[1],t,CU.c4+0.15)};const k=pop(t,CU.c4+0.12,0.2);g.save();g.translate(W/2,420);g.scale(k,k);g.rotate(-0.08);txt('ACHOO!',0,0,200,{fill:YEL,sw:36});g.restore()}
  else if(t<CU.c6){const v=t-CU.c5;const R=scene('room');tvDraw(R,(c,w,h)=>{c.fillStyle='#3FA8FF';c.fillRect(0,0,w,h);c.fillStyle='#FFE14D';c.beginPath();c.arc(w*0.75,h*0.35,50,0,7);c.fill()});putGuy(R.S,0,0,2.7,0);
    P(t,{expr:v<0.8?'happy':'smug',mouth:'grin',armL:[0.35,0.3],armR:[1.0,1.2],bendR:1.6,curlR:0,twistR:0.6,headYaw:-0.15});
    R.shot([0.3,1.9,10.2],[0,2.3,0]);flash(t,CU.c5,0.15);famTree(W*0.5,620,0.85,t,CU.c5+0.05);pill('RUNS IN FAMILIES',W/2,240,62,GRN,'#111',t,CU.c5+0.1,CU.c6)}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
