// ===== Why does time feel slower in a clutch moment? (body/everyday, #football) =====
const TT=19.15;
const CU={c1:3.1,c2:6.85,c3:10.95,c4:12.8,c5:15.35,c6:17.55};
guy.outfit({snapback:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- night football field ----------
const FB=(()=>{const S=new THREE.Scene();lights(S);S.children.filter(c=>c.isLight).forEach(l=>l.intensity*=0.8);const o={S};
  part(S,new THREE.PlaneGeometry(200,200),toon(0x2F8F3A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=-10;i<=10;i++)part(S,new THREE.PlaneGeometry(0.15,40),basic(0xF4F4F4),[i*4.5,0.01,-5],[1,1,1],[-PI/2,0,PI/2],0);
  for(let i=-10;i<=10;i+=2)part(S,new THREE.PlaneGeometry(200,3.0),toon(0x2A8235),[0,0.005,-5+i*4.5*0+i*0],[1,1,1],[-PI/2,0,0],0);
  // goal posts (plain yellow, generic) far down the field
  const gp=new THREE.Group();gp.position.set(0,0,-26);S.add(gp);const Y=toon(0xFFD23F);part(gp,cap(0.12,3.0),Y,[0,1.6,0]);part(gp,cap(0.1,5.6),Y,[0,3.1,0],[1,1,1],[0,0,PI/2]);for(const s of [-1,1])part(gp,cap(0.1,7),Y,[s*2.8,6.6,0]);o.gp=gp;
  // stands with crowd dots
  const ct=canvasTex(512,256);{const c=ct.ctx;c.fillStyle='#1B1E3A';c.fillRect(0,0,512,256);c.globalAlpha=0.55;for(let i=0;i<700;i++){c.fillStyle=['#FF4A4A','#FFD23F','#3FF0FF','#FFFFFF','#FF8FB1','#7C4DFF'][i%6];c.fillRect(hash(i*1.3)*512,hash(i*7.1)*256,4,5)}ct.tx.wrapS=THREE.RepeatWrapping;ct.tx.repeat.set(4,1);ct.tx.needsUpdate=true}
  part(S,new THREE.BoxGeometry(120,12,1),tmat(0xffffff,ct.tx),[0,6,-40],[1,1,1],[-0.5,0,0],0);for(const s of [-1,1])part(S,new THREE.BoxGeometry(1,12,80),tmat(0xffffff,ct.tx),[s*30,6,-10],[1,1,1],[0,0,s*0.5],0);
  // light towers
  o.lamps=[];for(const [x,z] of [[-22,-34],[22,-34],[-26,6],[26,6]]){part(S,cap(0.4,30),toon(0x3A3F4E),[x,15,z]);const pnl=part(S,new THREE.BoxGeometry(5,3,0.4),basic(0xFFF7D0),[x,31,z],[1,1,1],[0,Math.atan2(-x,-z-10),0],0);o.lamps.push(pnl)}
  // ball on a tee
  o.tee=part(S,new THREE.CylinderGeometry(0.06,0.12,0.12,12),toon(0xFF8A3D),[0.55,0.06,0.9],[1,1,1],[0,0,0],0.004);
  o.ball=new THREE.Group();S.add(o.ball);part(o.ball,SPH,toon(0x8B4A22),[0,0,0],[0.17,0.27,0.17],[0,0,0],0.008);for(let i=0;i<4;i++)part(o.ball,new THREE.BoxGeometry(0.1,0.015,0.02),basic(0xffffff),[0,-0.06+i*0.04,0.168],[1,1,1],[0,0,0],0);part(o.ball,new THREE.BoxGeometry(0.015,0.16,0.02),basic(0xffffff),[0,0,0.168],[1,1,1],[0,0,0],0);
  // scoreboard (canvas)
  const sb=canvasTex(512,256);o.sb=sb;part(S,new THREE.BoxGeometry(9.4,4.8,0.4),toon(0x15151C),[11,8,-30],[1,1,1],[0,0,0],0.02);part(S,new THREE.PlaneGeometry(9,4.4),new THREE.MeshBasicMaterial({map:sb.tx}),[11,8,-29.78],[1,1,1],[0,0,0],0);part(S,cap(0.3,6),toon(0x3A3F4E),[11,3,-30]);
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,300);o.shot=(p,l,fov=36)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
function board(sec,home,away){const c=FB.sb.ctx;c.fillStyle='#0A0A12';c.fillRect(0,0,512,256);c.font='900 42px Inter';c.textAlign='center';c.fillStyle='#FFD23F';c.fillText('HOME',110,52);c.fillText('AWAY',402,52);c.font='900 96px Inter';c.fillStyle='#FF4A4A';c.fillText(String(home),110,150);c.fillText(String(away),402,150);
  c.fillStyle='#3FF0FF';c.font='900 80px Inter';c.fillText('0:0'+Math.max(0,Math.ceil(sec)),256,228);c.fillStyle='#fff';c.font='700 30px Inter';c.fillText('TIME',256,150);FB.sb.tx.needsUpdate=true}
// ---------- drop tower (day) ----------
const DT=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(300,300),toon(0x7BC96F),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.CircleGeometry(9,40),toon(0xE9D7B0),[0,0.01,0],[1,1,1],[-PI/2,0,0],0);
  const M=toon(0xE23B3B),M2=toon(0xF4F4F8);for(const [x,z] of [[-1.6,-1.6],[1.6,-1.6],[-1.6,-4.8],[1.6,-4.8]])part(S,new THREE.BoxGeometry(0.3,33,0.3),M,[x,16.5,z],[1,1,1],[0,0,0],0.01);
  for(let y=2;y<33;y+=2.4){part(S,new THREE.BoxGeometry(3.5,0.12,0.12),M2,[0,y,-1.6],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(3.5,0.12,0.12),M2,[0,y,-4.8],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(0.12,0.12,3.3),M2,[-1.6,y,-3.2],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(0.12,0.12,3.3),M2,[1.6,y,-3.2],[1,1,1],[0,0,0],0)}
  part(S,new THREE.BoxGeometry(4,0.3,4.2),toon(0x3A3F4E),[0,32.4,-2.6],[1,1,1],[0,0,0],0.02);part(S,new THREE.BoxGeometry(3.2,0.15,1.6),toon(0x3A3F4E),[0,32.0,0.4],[1,1,1],[0,0,0],0.01);
  // net
  const nt=canvasTex(256,256);{const c=nt.ctx;c.clearRect(0,0,256,256);c.strokeStyle='#111';c.lineWidth=4;for(let i=0;i<=256;i+=21){c.beginPath();c.moveTo(i,0);c.lineTo(i,256);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(256,i);c.stroke()}nt.tx.needsUpdate=true}
  o.net=part(S,new THREE.PlaneGeometry(6,5),new THREE.MeshBasicMaterial({map:nt.tx,transparent:true,side:THREE.DoubleSide}),[0,1.3,1.0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(6,5),new THREE.MeshBasicMaterial({color:0x2E9E5B,transparent:true,opacity:0.35,side:THREE.DoubleSide}),[0,1.28,1.0],[1,1,1],[-PI/2,0,0],0);
  for(const [x,z] of [[-3,-1.5],[3,-1.5],[-3,3.5],[3,3.5]])part(S,cap(0.08,1.3),toon(0x2A2A35),[x,0.65,z]);
  for(const [x,z] of [[-8,-10],[9,-14],[-14,-20],[14,-6],[-10,5]]){part(S,cap(0.25,3),toon(0x6B4426),[x,1.5,z]);part(S,SPH,toon(0x3DBA6A),[x,3.6,z],[1.8,1.6,1.8],[0,0,0],0.02)}
  o.cam=new THREE.PerspectiveCamera(40,W/H,0.1,400);o.shot=(p,l,fov=40)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function stopwatch(x,y,s,sec,lab,col,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,150,0,7);g.fill();g.stroke();g.fillStyle='#111';rr(-28,-200,56,46,10);g.fill();
  g.strokeStyle=col;g.lineWidth=22;g.beginPath();g.arc(0,0,118,-PI/2,-PI/2+PI*2*(sec/4));g.stroke();txt(sec.toFixed(1)+'s',0,6,78,{fill:'#111',stroke:0});txt(lab,0,215,46,{fill:col,sw:12});g.restore()}
function wrist(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.rotate(-0.1);g.fillStyle='#22222C';g.strokeStyle='#111';g.lineWidth=10;rr(-230,-60,460,120,40);g.fill();g.stroke();rr(-140,-110,280,220,30);g.fill();g.stroke();
  g.fillStyle='#0B2A1A';rr(-110,-80,220,160,18);g.fill();const n=Math.floor(t*40)%10;g.globalAlpha=0.5+0.5*((t*40)%1);txt(String(n)+String((n*7)%10),0,6,110,{fill:'#5BE37A',stroke:0});g.restore()}
function brainBig(x,y,s,glow){g.save();g.translate(x,y);g.scale(s,s);if(glow){g.shadowColor=RED;g.shadowBlur=60*glow}g.fillStyle='#FF9AC6';g.strokeStyle='#111';g.lineWidth=18;for(const sx of [-55,55]){g.beginPath();g.ellipse(sx,0,110,95,0,0,7);g.stroke()}g.shadowBlur=0;for(const sx of [-55,55]){g.beginPath();g.ellipse(sx,0,110,95,0,0,7);g.fill()}
  g.strokeStyle='#C2477E';g.lineWidth=8;g.lineCap='round';for(const [a,b,c,d] of [[-130,-30,-70,10],[-100,40,-35,20],[20,-55,75,-25],[40,30,110,10]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c)/2,b-30,c,d);g.stroke()}
  g.fillStyle=RED;g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.ellipse(-10,40,26,20,0,0,7);g.fill();g.stroke();g.restore()}
function memCard(x,y,s,rot,i){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=6;rr(-70,-80,140,160,10);g.fill();g.stroke();g.fillStyle=['#5BB8FF','#FFB36B','#7BC96F','#FF8FB1'][i%4];g.fillRect(-56,-66,112,100);g.fillStyle='#FFD23F';g.beginPath();g.arc(-10+(i%3)*10,-20,22,0,7);g.fill();g.restore()}
function filmStrip(x,y,w,n,col,lab,t){g.save();g.translate(x,y);g.fillStyle='#15151C';g.strokeStyle='#111';g.lineWidth=6;rr(-w/2,-80,w,160,14);g.fill();g.stroke();const fw=(w-20)/n;for(let i=0;i<n;i++){g.fillStyle=col;rr(-w/2+10+i*fw+3,-50,fw-6,100,6);g.fill()}
  g.fillStyle='#fff';for(let i=0;i<Math.floor(w/40);i++){g.fillRect(-w/2+12+i*40,-72,18,12);g.fillRect(-w/2+12+i*40,60,18,12)}txt(lab,0,-120,44,{fill:col,sw:10});g.restore()}
// ---------- staging ----------
const O0=[2.2,1.5,7.4],OL=[-0.5,1.75,0];
function fieldStand(t){putGuy(FB.S,-0.35,0,0.2,0.5);FB.ball.visible=true;FB.tee.visible=true;FB.ball.position.set(0.55,0.36,0.9);FB.ball.rotation.set(0.3,0,0);setBG('night')}
function openShot(tt){fieldStand(tt);board(2,20,21);const sl=Math.sin(tt*1.4);FB.ball.rotation.set(0.3+0.02*sl,0,0);
  P(tt,{expr:tt<1.6?'determined':'scared',armL:[0.55,0.2],armR:[0.55,-0.1],bendL:0.9,bendR:0.9,curlL:1,curlR:1,headPitch:0.25,headYaw:-0.15,legL:[0,0,0],legR:[-0.15,0.2,0],jump:0.008*sl});
  FB.shot(mix(O0,[2.0,1.5,6.8],ease(seg(tt,0,CU.c1))),OL)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHY DOES TIME FEEL',W/2,190,74,{sw:14});txt('SLOWER IN A',W/2,300,96,{fill:'#fff',sw:18});txt('CLUTCH MOMENT?',W/2,430,104,{fill:YEL,sw:24});g.restore();
    pill('0:02 LEFT  •  DOWN BY 1',W/2,620,50,RED,'#fff',t,0.9,CU.c1)}
  else if(t<CU.c2){const u=t-CU.c1;setBG('day');const top=32.9,net=1.55+0.45;const f=seg(u,1.0,3.45);const y=lerp(top,net,f*f);const bounce=u>3.45?0.6*Math.abs(Math.sin((u-3.45)*7))*Math.exp(-(u-3.45)*3):0;
    putGuy(DT.S,0,y+bounce,0.6+0.9,0);holder.rotation.set(-PI/2,0,0);const fl=Math.sin(t*14);
    P(t,{expr:u<1.0?'scared':u<3.45?'panic':'relieved',armL:u<3.45&&u>1?[2.0+0.5*fl,0.3]:[0.5,0],armR:u<3.45&&u>1?[2.0-0.5*fl,0.3]:[0.5,0],bendL:0.6,bendR:0.6,curlL:0.2,curlR:0.2,legL:[0.3+0.3*fl,0.6,0],legR:[0.3-0.3*fl,0.6,0]});
    const cy=lerp(30,4,ease(seg(u,0.6,3.6)));DT.shot([9,cy+1.5,15],[0,cy,0],lerp(60,40,ease(seg(u,0.6,3.6))));flash(t,CU.c1,0.15);
    pill('DROP TEST: 31 METERS',W/2,330,60,CYAN,'#111',t,CU.c1+0.1,CU.c2);if(u<1.4)txtA('NO ROPES!',W*0.5,480,70,seg(u,0.3,0.5)*(1-seg(u,1.2,1.4)),{fill:RED,sw:14});
    comic('AAAH!',W*0.3,900,110,t,CU.c1+1.1,{life:1.2,rot:-0.1,fill:YEL});comic('BOING!',W*0.6,1250,100,t,CU.c1+3.5,{life:0.7,rot:0.1,fill:GRN})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#2C5FB8,#0B1A3D 82%)');putGuy(S.S,0,0,0,0);
    P(t,{expr:u<1.5?'thinking':'shocked',armL:[0.4,0.2],bendL:1.6,curlL:1,armR:u<1.5?[0.6,0.4]:[1.3,0.6],bendR:u<1.5?1.9:0.5,curlR:u<1.5?0.5:0.1,headPitch:u<1.5?-0.1:0});
    S.shot([0,1.4,9],[0,2.6,0]);flash(t,CU.c2,0.15);
    stopwatch(W*0.27,640,0.95*pop(t,CU.c2+0.1),2.5*seg(u,0.2,1.4),'REAL FALL',GRN,t);stopwatch(W*0.73,640,0.95*pop(t,CU.c2+0.9),3.4*seg(u,1.0,2.6),'THEY GUESSED',PINK,t);
    if(u>2.6)pill('≈ ⅓ LONGER!',W/2,330,72,YEL,'#111',t,CU.c2+2.6,CU.c3);comic('WAIT…',W*0.78,1250,84,t,CU.c2+2.9,{life:0.8,rot:0.1,fill:'#fff'})}
  else if(t<CU.c4){const u=t-CU.c3;setBG('day');putGuy(DT.S,0,22-u*6,1.5,0);holder.rotation.set(-PI/2,0,0);
    P(t,{expr:'confused',reachL:[0.0,1.55,0.75],poleL:[1,-0.5,0],curlL:0.6,twistL:-0.3,armR:[0.9,0.3],bendR:1.2,legL:[0.4,0.6,0],legR:[0.2,0.5,0],headPitch:0.5});
    DT.shot([0.6,22-u*6+5.5,4.5],[0,22-u*6,1.0],46);flash(t,CU.c3,0.15);
    wrist(W/2,760,1.1*pop(t,CU.c3+0.15),t);pill('NO SLOW-MO VISION',W/2,330,64,RED,'#fff',t,CU.c3+0.1,CU.c4);txtA("TOO FAST TO READ — EVEN WHILE FALLING",W/2,960,40,seg(u,0.6,0.9),{fill:'#fff',sw:12})}
  else if(t<CU.c5){const u=t-CU.c4;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#7A1F3D,#1E0A14 82%)');putGuy(S.S,0,0,0,0.2);const sh=0.03*Math.sin(t*30);
    P(t,{expr:u<1.3?'scared':'excited',armL:[1.0,0.5],armR:[1.0,0.5],bendL:1.7,bendR:1.7,curlL:1,curlR:1,headPitch:0.05,headRoll:sh});
    S.shot([0,1.2,8.8],[0,2.7,0]);flash(t,CU.c4,0.15);
    brainBig(W/2,560,1.25*pop(t,CU.c4+0.1),0.5+0.5*Math.sin(t*8));txt('FEAR ALARM',W*0.5,760,46,{fill:RED,sw:12});
    const n=Math.floor(seg(u,0.4,2.3)*14);for(let i=0;i<n;i++){const a=i*0.9,rad=260+(i%3)*60;memCard(W/2+Math.cos(a)*rad,560+Math.sin(a)*rad*0.8,0.8*pop(t,CU.c4+0.4+i*0.13),(hash(i)-0.5)*0.6,i)}
    pill('EXTRA MEMORIES SAVED: '+n*3,W/2,330,54,YEL,'#111',t,CU.c4+0.4,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;fieldStand(t);board(0,u>0.9?23:20,21);FB.tee.visible=true;const k=seg(u,0.35,0.6);const fl=seg(u,0.55,1.9);
    if(u>0.55){FB.ball.position.set(0.55+0.4*fl,0.36+7*Math.sin(fl*PI*0.62)+fl*1.5,0.9-27*fl);FB.ball.rotation.set(0.3+u*14,0,0)}
    const kick=Math.sin(k*PI);P(t,{expr:u<0.6?'determined':u<1.6?'shocked':'excited',armL:u>1.6?[2.6,0.2]:[0.9,-0.3],armR:u>1.6?[2.6,0.2]:[0.9,0.4],bendL:u>1.6?0.4:0.8,bendR:u>1.6?0.4:0.8,curlL:1,curlR:1,legR:[-0.6+1.9*kick,0.2+0.4*(1-kick),0],legL:[0,0.05,0],jump:u>1.6?0.25*Math.abs(Math.sin((u-1.6)*7)):0,headPitch:u<0.6?0.25:-0.2});
    FB.shot(mix([1.9,1.9,9.2],[1.5,2.2,8.4],ease(seg(u,0,2.1))),[-0.3,2.5,-3],38);flash(t,CU.c5,0.15);
    filmStrip(W/2,360,880,14,CYAN,'HOW YOU REMEMBER IT: 14 FRAMES',t);filmStrip(W/2,640,880,4,'#9AA0AA','A NORMAL MOMENT: 4 FRAMES',t);if(u>1.0)comic('GOOD!!',W*0.5,1150,140,t,CU.c5+1.0,{life:1.0,rot:-0.08,fill:GRN})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
