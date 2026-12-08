// ===== What should you do if you forgot to study and the test is tomorrow? (useful scenario) =====
const TT=19.9;
const CU={c1:3.5,c2:4.9,c3:7.05,c4:10.15,c5:13.9,c6:18.2};
guy.outfit({});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- study bedroom set ----------
const SR=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(40,40),toon(0x9C6B45),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=-10;i<10;i++)part(S,new THREE.PlaneGeometry(40,0.03),toon(0x7E5434),[0,0.004,i*0.45],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(40,10),toon(0x2B3F7A),[0,5,-3.2],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(14,10),toon(0x22336A),[-4.2,5,3],[1,1,1],[0,PI/2,0],0);
  // window with night sky + moon
  const wt=canvasTex(512,360);{const c=wt.ctx;const gr=c.createLinearGradient(0,0,0,360);gr.addColorStop(0,'#05071E');gr.addColorStop(1,'#2A1E5C');c.fillStyle=gr;c.fillRect(0,0,512,360);c.fillStyle='#FFF4C2';c.beginPath();c.arc(380,90,44,0,7);c.fill();c.fillStyle='#05071E';c.beginPath();c.arc(398,78,40,0,7);c.fill();for(let i=0;i<40;i++){c.fillStyle='rgba(255,255,255,'+(0.4+0.6*hash(i))+')';c.fillRect(hash(i*3)*512,hash(i*7)*250,3,3)}for(let i=0;i<9;i++){const w=50+hash(i)*30,h=60+hash(i*5)*120;c.fillStyle='#141032';c.fillRect(i*60-10,360-h,w,h);for(let y=360-h+10;y<350;y+=20)for(let x=i*60-4;x<i*60+w-20;x+=14)if(hash(x*1.3+y)<0.35){c.fillStyle='#FFE58A';c.fillRect(x,y,6,8)}}wt.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(2.4,1.7),new THREE.MeshBasicMaterial({map:wt.tx}),[-1.6,3.0,-3.18],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(2.6,0.12,0.16),toon(0xEDE2CC),[-1.6,2.1,-3.1],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.08,1.75,0.1),toon(0xEDE2CC),[-1.6,3.0,-3.14],[1,1,1],[0,0,0],0);
  // calendar
  const ct=canvasTex(300,340);o.cal=ct;{const c=ct.ctx;c.fillStyle='#fff';c.fillRect(0,0,300,340);c.fillStyle='#E23B3B';c.fillRect(0,0,300,70);c.fillStyle='#fff';c.font='900 44px Inter';c.textAlign='center';c.fillText('DEC',150,52);c.fillStyle='#222';c.font='700 30px Inter';for(let i=0;i<20;i++)c.fillText(String(i+1),40+(i%5)*55,115+Math.floor(i/5)*60);c.strokeStyle='#E23B3B';c.lineWidth=8;c.beginPath();c.arc(150,215,30,0,7);c.stroke();c.fillStyle='#E23B3B';c.font='900 30px Inter';c.fillText('TEST!',150,320);ct.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(0.9,1.0),new THREE.MeshBasicMaterial({map:ct.tx}),[1.1,3.0,-3.18],[1,1,1],[0,0,0],0);
  // wall clock
  const ck=canvasTex(256,256);o.clock=ck;part(S,new THREE.CircleGeometry(0.42,40),new THREE.MeshBasicMaterial({map:ck.tx}),[2.4,3.4,-3.18],[1,1,1],[0,0,0],0);part(S,new THREE.TorusGeometry(0.43,0.04,10,40),toon(0x1B1B26),[2.4,3.4,-3.16],[1,1,1],[0,0,0],0);
  // desk
  const dk=new THREE.Group();dk.position.set(0,0,0.25);S.add(dk);o.desk=dk;part(dk,new THREE.BoxGeometry(2.6,0.1,1.0),toon(0xF2E6CF),[0,1.0,0],[1,1,1],[0,0,0],0.012);for(const x of [-1.2,1.2])part(dk,new THREE.BoxGeometry(0.1,1.0,0.9),toon(0xD9C9AA),[x,0.5,0],[1,1,1],[0,0,0],0.008);
  // lamp
  const lp=new THREE.Group();lp.position.set(-1.0,1.05,0.3);dk.add(lp);part(lp,new THREE.CylinderGeometry(0.14,0.16,0.05,20),toon(0x2A2A35),[0,0,0]);part(lp,cap(0.025,0.5),toon(0x2A2A35),[0,0.3,0],[1,1,1],[0,0,0.3]);part(lp,new THREE.ConeGeometry(0.17,0.22,20,1,true),toon(0xFF8A3D),[0.12,0.58,0.05],[1,1,1],[0.4,0,-0.6],0.006);part(lp,SPH,basic(0xFFF2B0),[0.16,0.5,0.08],[0.06,0.06,0.06],[0,0,0],0);
  // books + open notebook
  const bc=[0xE23B3B,0x3FA8FF,0x5BC26A,0xFFB000,0x9B6BFF];for(let i=0;i<5;i++)part(dk,new THREE.BoxGeometry(0.45,0.09,0.32),toon(bc[i]),[-0.75,1.1+i*0.095,-0.25],[1,1,1],[0,0.15*(i%2?1:-1),0],0.006);
  part(dk,new THREE.BoxGeometry(0.6,0.02,0.42),toon(0xffffff),[0.05,1.065,0.1],[1,1,1],[0,0.1,0],0.004);
  // energy cans (appear over time)
  o.cans=[];for(let i=0;i<6;i++)o.cans.push(part(dk,new THREE.CylinderGeometry(0.06,0.06,0.22,16),toon([0x3FF0FF,0x5BE37A,0xFF3DA6][i%3]),[-0.55+i*0.12-(i>2?0.3:0),1.16,0.25-(i>2?0.18:0)],[1,1,1],[0,0,0],0.006));
  // chair
  const ch=new THREE.Group();ch.position.set(0,0,1.45);S.add(ch);part(ch,new THREE.BoxGeometry(0.85,0.12,0.8),toon(0xE05A5A),[0,0.56,0],[1,1,1],[0,0,0],0.012);part(ch,new THREE.BoxGeometry(0.85,0.9,0.1),toon(0xC4463F),[0,1.05,0.42],[1,1,1],[0,0,0],0.012);part(ch,cap(0.05,0.45),toon(0x2A2A35),[0,0.28,0]);
  // bed (along z, pillow at the wall) at x=4
  const bd=new THREE.Group();bd.position.set(4.2,0,-1.5);S.add(bd);o.bed=bd;part(bd,new THREE.BoxGeometry(1.5,0.35,2.8),toon(0x6B4426),[0,0.2,0],[1,1,1],[0,0,0],0.012);part(bd,new THREE.BoxGeometry(1.4,0.25,2.7),toon(0xF4F4F8),[0,0.5,0],[1,1,1],[0,0,0],0.02);
  part(bd,new THREE.BoxGeometry(1.6,1.2,0.12),toon(0x6B4426),[0,0.6,-1.45],[1,1,1],[0,0,0],0.012);part(bd,new THREE.BoxGeometry(0.9,0.18,0.45),toon(0xFFFFFF),[0,0.72,-1.05],[1,1,1],[0,0,0],0.04);
  o.blanket=part(bd,new THREE.BoxGeometry(1.5,0.08,1.6),toon(0x3FB3A8),[0,0.66,0.5],[1,1,1],[0,0,0],0.02);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);o.shot=(p,l,fov=34)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
function clockSR(h,m){const c=SR.clock.ctx;c.fillStyle='#FFF8E8';c.fillRect(0,0,256,256);c.strokeStyle='#222';c.lineCap='round';for(let i=0;i<12;i++){const a=i/12*PI*2;c.lineWidth=8;c.beginPath();c.moveTo(128+Math.sin(a)*100,128-Math.cos(a)*100);c.lineTo(128+Math.sin(a)*115,128-Math.cos(a)*115);c.stroke()}
  const ha=((h%12)+m/60)/12*PI*2,ma=m/60*PI*2;c.lineWidth=14;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.sin(ha)*60,128-Math.cos(ha)*60);c.stroke();c.lineWidth=9;c.strokeStyle='#E23B3B';c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.sin(ma)*95,128-Math.cos(ma)*95);c.stroke();SR.clock.tx.needsUpdate=true}
// flashcard in right hand
const FC=new THREE.Group();guy.arms.R.userData.hd.add(FC);FC.position.set(0,-0.2,0.06);FC.rotation.set(-PI/2,0,0);
const FCT=canvasTex(256,160);part(FC,new THREE.BoxGeometry(0.42,0.27,0.01),toon(0xffffff),[0,0,0],[1,1,1],[0,0,0],0.004);part(FC,new THREE.PlaneGeometry(0.4,0.25),new THREE.MeshBasicMaterial({map:FCT.tx}),[0,0,0.007],[1,1,1],[0,0,0],0);
function fcDraw(s,col){const c=FCT.ctx;c.fillStyle='#fff';c.fillRect(0,0,256,160);c.fillStyle=col;c.fillRect(0,0,256,26);c.fillStyle='#111';c.font='900 56px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText(s,128,96);FCT.tx.needsUpdate=true}
// giant highlighter in right hand
const HL=new THREE.Group();guy.arms.R.userData.hd.add(HL);HL.position.set(0,-0.2,0.06);part(HL,new THREE.CylinderGeometry(0.06,0.06,0.5,16),toon(0xFFF24A),[0,0,0],[1,1,1],[0,0,0],0.006);part(HL,new THREE.ConeGeometry(0.06,0.1,16),toon(0x222230),[0,-0.3,0],[1,1,1],[PI,0,0],0.004);HL.rotation.set(-0.9,0,0);
// ---------- 2D ----------
function step(n,a,b,t,t0,t1,col){if(t<t0||t>t1)return;const k=easeOut(seg(t,t0,t0+0.25))*(1-seg(t,t1-0.15,t1)),s=0.85+0.15*backOut(seg(t,t0,t0+0.3));g.save();g.globalAlpha=k;g.translate(W/2,330);g.scale(s,s);
  panel(0,0,960,230,'rgba(10,12,25,0.92)',col,40);g.fillStyle=col;g.beginPath();g.arc(-380,0,72,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.stroke();txt(String(n),-380,4,96,{fill:'#111',stroke:0});
  txt(a,90,-48,52,{fill:'#fff',sw:0,stroke:0});txt(b,90,38,Math.min(74,1150/b.length),{fill:col,sw:0,stroke:0});g.restore()}
function bigX(x,y,s,lab,t,t0){if(t<t0)return;const k=pop(t,t0,0.25);g.save();g.translate(x,y);g.scale(k*s,k*s);g.rotate(-0.08);cross(0,0,4.2);g.restore();txtA(lab,x,y+230,70,seg(t,t0+0.1,t0+0.3),{fill:RED,sw:15})}
function bookPage(x,y,s,f,t){g.save();g.translate(x,y);g.scale(s,s);g.rotate(-0.04);panel(0,0,700,860,'rgba(255,252,240,0.98)','#111',24);
  for(let i=0;i<16;i++){const yy=-360+i*48,w=560-((i*37)%140);g.fillStyle='#9AA0AA';rr(-300,yy-7,w,14,7);g.fill();const k=clamp(f*16-i);if(k>0){g.fillStyle='rgba(255,236,60,0.75)';rr(-310,yy-20,(w+20)*k,40,8);g.fill()}}g.restore()}
function topicCard(x,y,s,lab,col,picked,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='rgba(0,0,0,0.3)';rr(-150,-95,310,200,22);g.fill();g.fillStyle=picked?col:'#E9E4D8';g.strokeStyle='#111';g.lineWidth=7;rr(-160,-105,310,200,22);g.fill();g.stroke();txt(lab,-5,-5,lab.length>8?38:46,{fill:'#111',stroke:0});if(picked){g.fillStyle='#111';g.beginPath();g.arc(120,-80,34,0,7);g.fill();check(120,-80,0.7,GRN)}g.restore()}
function memChart(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,780,560,'rgba(255,248,232,0.97)','#111',36);txt('REMEMBERED A WEEK LATER',0,-225,36,{fill:'#111',stroke:0});
  g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-300,-170);g.lineTo(-300,170);g.lineTo(320,170);g.stroke();
  const bars=[['REREAD',0.42,'#9AA0AA'],['QUIZ YOURSELF',0.8,GRN]];bars.forEach(([lab,v,c],i)=>{const k=clamp(f*2-i);const hh=310*v*easeOut(k);g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=6;rr(-190+i*300,170-hh,180,hh,12);g.fill();g.stroke();txt(lab,-100+i*300,215,30,{fill:'#111',stroke:0})});
  if(f>0.85)txt('WIN!',230,-110,70*backOut(seg(f,0.85,1)),{fill:GRN,sw:14});g.restore()}
function zzz(t,x,y){for(let i=0;i<3;i++){const k=(t*0.5+i/3)%1;txtA('Z',x+k*90+i*10,y-k*260,60+k*50,Math.sin(k*PI),{fill:'#fff',sw:12})}}
function brainSave(x,y,s,t,f){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FF9AC6';g.strokeStyle='#111';g.lineWidth=18;for(const sx of [-55,55]){g.beginPath();g.ellipse(sx,0,110,95,0,0,7);g.stroke()}for(const sx of [-55,55]){g.beginPath();g.ellipse(sx,0,110,95,0,0,7);g.fill()}
  g.strokeStyle='#C2477E';g.lineWidth=8;g.lineCap='round';for(const [a,b,c,d] of [[-130,-30,-70,10],[-100,40,-35,20],[20,-55,75,-25],[40,30,110,10]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c)/2,b-30,c,d);g.stroke()}
  g.restore();bar(x-260*s,y+150*s,520*s,56,f,GRN);txt('SAVING MEMORIES… '+Math.round(f*100)+'%',x,y+260*s,40,{fill:GRN,sw:10})}
// ---------- staging ----------
const SIT2={...SIT};
function sitDesk(t,o={}){putGuy(SR.S,0,0.12,1.55,PI);FC.visible=false;HL.visible=false;SR.cans.forEach((c,i)=>c.visible=false);P(t,{...SIT,...o})}
const O0=[2.9,3.3,-2.3],OL=[0,1.45,1.3];
function openShot(tt){clockSR(9,(tt*40)%60);sitDesk(tt);const sh=Math.sin(tt*9);
  P(tt,{...SIT,expr:tt<1.5?'shocked':'panic',armL:[1.2,0.9],armR:[1.2,0.9],bendL:2.0,bendR:2.0,curlL:0.6,curlR:0.6,headYaw:-0.35+0.08*sh,headPitch:-0.08,jump:0.01*sh});
  SR.shot(mix(O0,[2.6,3.1,-1.9],ease(seg(tt,0,CU.c1))),OL,40)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);FC.visible=false;HL.visible=false;setBG('#22336A');
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('FORGOT TO STUDY',W/2,190,84,{sw:16});txt('AND THE TEST IS',W/2,300,76,{fill:'#fff',sw:16});txt('TOMORROW?!',W/2,430,140,{fill:YEL,sw:28});g.restore();
    comic('!!',W*0.18,760,130,t,0.9,{life:1.4,rot:-0.12,fill:RED})}
  else if(t<CU.c2){const u=t-CU.c1;const hr=lerp(21,28,ease(seg(u,0,1.3)));clockSR(Math.floor(hr),(hr%1)*60);sitDesk(t);SR.cans.forEach((c,i)=>c.visible=i<Math.min(6,1+Math.floor(u*5)));
    const nod=u>0.7?0.35*Math.max(0,Math.sin(u*5)):0;P(t,{...SIT,expr:'sleepy',reachR:[-0.25,1.15,0.6],poleR:[-1,-0.5,0],curlR:0.8,armL:[0.4,0.3],bendL:1.2,headPitch:0.15+nod,headRoll:0.1*nod});
    SR.shot(mix([-1.6,3.3,5.6],[-1.2,3.1,5.0],ease(seg(u,0,1.4))),[0.2,2.0,-1.0],44);flash(t,CU.c1,0.15);
    pill('ALL-NIGHTER + 6 ENERGY DRINKS?',W/2,330,52,PINK,'#fff',t,CU.c1,CU.c2);const hh=Math.floor(hr)%12||12;txt(hh+':00 '+(hr>=24?'AM':'PM'),W*0.5,800,100,{fill:YEL,sw:16});
    bigX(W*0.72,1050,0.8,'BAD IDEA',t,CU.c1+0.85);comic('YAWN',W*0.25,900,84,t,CU.c1+0.5,{life:0.7,rot:-0.1,fill:'#fff'})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#FFB36B,#B8452E 85%)');putGuy(S.S,0.6,0,0,-0.45);HL.visible=true;
    const sw=Math.sin(u*10);P(t,{expr:u<1.2?'smug':'confused',reachR:[-0.55,1.45+0.12*sw,0.55],poleR:[-1,-0.3,0],curlR:1,armL:[0.4,0.2],bendL:1.0,headYaw:-0.4,headPitch:0.05});
    S.shot([0,1.9,7.0],[0.3,1.7,0]);flash(t,CU.c2,0.15);
    bookPage(W*0.3,880,0.55,ease(seg(u,0.1,1.4)),t);pill('HIGHLIGHT + REREAD EVERYTHING?',W/2,330,48,ORG,'#111',t,CU.c2,CU.c3);
    bigX(W*0.3,850,0.8,'',t,CU.c2+1.45);txtA('FAKE LEARNING!',W*0.32,1200,72,seg(t,CU.c2+1.55,CU.c2+1.75),{fill:RED,sw:15});comic('NOPE',W*0.78,600,96,t,CU.c2+1.6,{life:0.6,rot:0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#4FB8FF,#1D3F8C 85%)');putGuy(S.S,0,0,0,0);
    const pt=u>0.9&&u<2.6;P(t,{expr:u<1.0?'thinking':'determined',armR:pt?[1.5,0.6]:[0.4,0.2],bendR:pt?0.4:0.8,curlR:pt?0.2:0.5,armL:[0.5,0.3],bendL:1.6,curlL:1,headYaw:pt?0.25:0,headPitch:-0.05});
    S.shot([0,1.6,7.0],[0,1.5,0]);flash(t,CU.c3,0.15);step(1,'PICK THE','3 BIGGEST TOPICS',t,CU.c3,CU.c4,GRN);
    const T6=[['CELLS',0],['ATOMS',1],['WW2',0],['ALGEBRA',1],['POEMS',0],['GRAPHS',1]];const k=seg(u,0.8,2.6);
    T6.forEach(([lab,big],i)=>{const sx=(i%2?0.75:0.25)*W,sy=640+Math.floor(i/2)*260;const pk=big&&k>(i/6);const off=!big?easeOut(seg(u,2.2,2.8))*-W*0.7*(i%2?-1:1):0;
      topicCard(sx+off+(big&&u>2.6?lerp(0,W*0.24-sx,ease(seg(u,2.6,3.0))):0),sy,0.85*pop(t,CU.c3+0.1+i*0.08),lab,YEL,pk,(hash(i)-0.5)*0.2)});
    comic('FOCUS!',W*0.75,1150,96,t,CU.c3+2.5,{life:0.6,rot:-0.06,fill:GRN})}
  else if(t<CU.c5){const u=t-CU.c4;clockSR(9,30);sitDesk(t);FC.visible=true;const flip=Math.floor(u/0.9);fcDraw(['H₂O = ?','3x = 12','1945?','CELL?'][flip%4],[CYAN,PINK,YEL,GRN][flip%4]);
    const lift=easeOut(seg(u%0.9,0,0.25));P(t,{...SIT,expr:u%0.9<0.45?'thinking':'excited',reachR:[-0.3,1.4+0.12*lift,0.62],poleR:[-1,-0.5,0],curlR:0.7,twistR:0.4,armL:[0.4,0.3],bendL:1.4,curlL:0.6,headPitch:0.05});
    SR.shot(mix([1.6,2.9,-1.9],[1.2,2.7,-1.4],ease(seg(u,0,3.6))),[0,1.45,1.4],40);flash(t,CU.c4,0.15);step(2,'QUIZ YOURSELF','FLASHCARDS, NO PEEKING',t,CU.c4,CU.c4+2.0,CYAN);
    if(u>1.9)memChart(W/2,600,0.95*pop(t,CU.c4+1.9),seg(u,2.0,3.4));if(u%0.9>0.5)check(W*0.82,1180,1.1*pop(t,CU.c4+flip*0.9+0.5),GRN)}
  else if(t<CU.c6){const u=t-CU.c5;clockSR(10,(u*3)%60);setBG('#0E1430');putGuy(SR.S,4.2,0.66+0.42,-0.4,0);holder.rotation.set(-PI/2,0,0);SR.cans.forEach(c=>c.visible=false);
    const br=Math.sin(t*1.6);P(t,{expr:'sleepy',mouth:'smile',armL:[0.25,0.05],armR:[0.25,0.05],bendL:0.5,bendR:0.5,jump:0.005*br});
    SR.shot(mix([7.6,4.6,2.6],[7.0,4.2,2.0],ease(seg(u,0,4.3))),[4.2,0.9,-1.3],40);flash(t,CU.c5,0.15);step(3,'GET A REAL','NIGHT OF SLEEP',t,CU.c5,CU.c5+2.2,PUR);
    zzz(t,W*0.55,1000);if(u>2.0)brainSave(W/2,520,0.9*pop(t,CU.c5+2.0),t,ease(seg(u,2.1,4.0)));comic('SAVED!',W*0.5,1530,90,t,CU.c5+3.6,{life:0.6,rot:-0.06,fill:GRN})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
