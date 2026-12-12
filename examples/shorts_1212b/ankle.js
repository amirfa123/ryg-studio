// ===== What should you do if you twist your ankle? (useful scenario) =====
const TT=16.3;
const CU={c1:2.45,c2:4.9,c3:6.2,c4:9.4,c5:11.65,c6:14.4};
guy.outfit({snapback:1,capColor:0xE23B3B});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#B59CFF',BLU='#5AA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function L(x,y,z){holder.updateMatrixWorld(true);const v=guy.up.worldToLocal(V(x,y,z));return [v.x,v.y,v.z]}
function footW(k='R'){holder.updateMatrixWorld(true);return guy.legs[k].ft.localToWorld(V(0,-0.04,0.06))}
function ankleW(k='R'){holder.updateMatrixWorld(true);return guy.legs[k].kn.localToWorld(V(0,-0.27,0))}
// ---------- outdoor court ----------
function mkBall(){const b=new THREE.Group();part(b,SPH,toon(0xFF7A1F),[0,0,0],[0.16,0.16,0.16],[0,0,0],0.008);for(const r of [[0,0,0],[PI/2,0,0],[0,PI/2,0]])part(b,new THREE.TorusGeometry(0.161,0.006,6,30),toon(0x222222),[0,0,0],[1,1,1],r,0);return b}
const CO=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(60,60),toon(0x6FB06A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(14,16),toon(0x3E7FC9),[0,0.005,-2],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(5,6),toon(0xE85D4A),[0,0.008,-6.5],[1,1,1],[-PI/2,0,0],0);
  const LM=basic(0xFFFFFF);for(const [w,h,x,z] of [[14,0.08,0,6],[14,0.08,0,-10],[0.08,16,-7,-2],[0.08,16,7,-2],[5,0.08,0,-3.5],[0.08,6,-2.5,-6.5],[0.08,6,2.5,-6.5]])part(S,new THREE.PlaneGeometry(w,h),LM,[x,0.012,z],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.RingGeometry(1.5,1.58,40),LM,[0,0.012,-3.5],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.RingGeometry(1.8,1.88,40),LM,[0,0.012,2.0],[1,1,1],[-PI/2,0,0],0);
  // hoop
  const hp=new THREE.Group();hp.position.set(0,0,-9.2);S.add(hp);part(hp,cap(0.1,3.4),toon(0x2A2A35),[0,1.7,0]);part(hp,new THREE.BoxGeometry(0.15,0.15,1.0),toon(0x2A2A35),[0,3.3,0.45]);
  part(hp,new THREE.BoxGeometry(1.9,1.2,0.06),toon(0xF4F4F8),[0,3.7,0.95],[1,1,1],[0,0,0],0.01);part(hp,new THREE.PlaneGeometry(0.62,0.48),new THREE.MeshBasicMaterial({color:0xE23B3B,wireframe:false}),[0,3.55,0.99],[1,1,1],[0,0,0],0);part(hp,new THREE.PlaneGeometry(0.5,0.36),toon(0xF4F4F8),[0,3.55,0.995],[1,1,1],[0,0,0],0);
  part(hp,new THREE.TorusGeometry(0.24,0.02,8,30),toon(0xFF6A1F),[0,3.12,1.24],[1,1,1],[PI/2,0,0],0);for(let i=0;i<10;i++){const a=i/10*PI*2;part(hp,cap(0.006,0.36),toon(0xFFFFFF),[Math.cos(a)*0.2,2.92,1.24+Math.sin(a)*0.2],[1,1,1],[Math.sin(a)*0.2,0,-Math.cos(a)*0.2],0)}
  // fence
  const fm=canvasTex(256,256);{const c=fm.ctx;c.clearRect(0,0,256,256);c.strokeStyle='#C8D0DA';c.lineWidth=4;for(let i=-256;i<512;i+=32){c.beginPath();c.moveTo(i,0);c.lineTo(i+256,256);c.stroke();c.beginPath();c.moveTo(i+256,0);c.lineTo(i,256);c.stroke()}fm.tx.wrapS=fm.tx.wrapT=THREE.RepeatWrapping;fm.tx.repeat.set(20,2)}
  part(S,new THREE.PlaneGeometry(40,3.2),new THREE.MeshBasicMaterial({map:fm.tx,transparent:true}),[0,1.6,-11],[1,1,1],[0,0,0],0);for(let i=-10;i<=10;i++)part(S,cap(0.04,3.2),toon(0x8A93A0),[i*2,1.6,-11]);
  // trees + buildings behind
  for(let i=0;i<9;i++){const x=-16+i*4+hash(i)*1.5;part(S,cap(0.15,1.6),toon(0x7A4E2A),[x,0.8,-13]);part(S,SPH,toon(i%2?0x3DBA6A:0x2E9E5B),[x,2.6,-13],[1.3,1.4,1.3],[0,0,0],0.015)}
  for(let i=0;i<6;i++){const h=5+hash(i*3)*6;part(S,new THREE.BoxGeometry(5,h,3),tmat([0xFFB38A,0xB59CFF,0x7FE0D6][i%3],winTex(i+40)),[-15+i*6,h/2,-20],[1,1,1],[0,0,0],0.02)}
  // bench (sideline, left) facing +x
  const bn=new THREE.Group();bn.position.set(-4.2,0,1.0);S.add(bn);o.bench=bn;part(bn,new THREE.BoxGeometry(0.6,0.1,2.6),toon(0xC98B4A),[0,0.5,0],[1,1,1],[0,0,0],0.01);part(bn,new THREE.BoxGeometry(0.1,0.6,2.6),toon(0xC98B4A),[-0.32,0.95,0],[1,1,1],[0,0,0],0.01);for(const z of [-1.1,1.1])part(bn,new THREE.BoxGeometry(0.5,0.5,0.08),toon(0x2A2A35),[0,0.25,z]);
  // cooler (foot rest)
  const cl=new THREE.Group();cl.position.set(-2.9,0,1.0);S.add(cl);o.cooler=cl;part(cl,new THREE.BoxGeometry(0.6,0.42,0.5),toon(0x3FA8FF),[0,0.21,0],[1,1,1],[0,0,0],0.01);part(cl,new THREE.BoxGeometry(0.64,0.08,0.54),toon(0xF4F4F8),[0,0.45,0],[1,1,1],[0,0,0],0.008);
  part(S,new THREE.CylinderGeometry(0.07,0.07,0.28,14),toon(0x5BE37A),[-4.2,0.69,2.0],[1,1,1],[0,0,0],0.006);
  // mat + pillows (right sideline)
  const mt=new THREE.Group();mt.position.set(4.6,0,0.5);S.add(mt);o.mat=mt;part(mt,new THREE.BoxGeometry(1.4,0.1,3.0),toon(0x5B4FD9),[0,0.05,0],[1,1,1],[0,0,0],0.01);part(mt,new THREE.BoxGeometry(0.9,0.14,0.45),toon(0xFFFFFF),[0,0.17,-1.15],[1,1,1],[0,0,0],0.04);
  o.ball=mkBall();S.add(o.ball);o.ball.position.set(0.9,0.16,0.6);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);o.shot=(p,l,fov=34)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#3FA8FF 0%,#8FD3FF 55%,#E2F6FF)');r.render(S,o.cam)};return o})();
// pillow stack (world), ice pack, bandage rings
const PIL=new THREE.Group();CO.S.add(PIL);PIL.visible=false;[[0xFF8FB1,0],[0xFFD27F,0.2],[0x7FE0D6,0.4]].forEach(([c,y],i)=>part(PIL,new THREE.BoxGeometry(0.6,0.2,0.5),toon(c),[0.02*i,y+0.1,0],[1,1,1],[0,0.1*i,0],0.05));
const ICE=new THREE.Group();CO.S.add(ICE);ICE.visible=false;part(ICE,new THREE.BoxGeometry(0.36,0.1,0.34),toon(0xFFFFFF),[0,0,0],[1,1,1],[0,0,0],0.03);part(ICE,new THREE.BoxGeometry(0.3,0.06,0.26),toon(0x7FD3FF),[0,0.06,0],[1,1,1],[0,0,0],0.02);
const BAND=[];for(let i=0;i<6;i++){const b=part(guy.legs.R.kn,new THREE.CylinderGeometry(0.165,0.165,0.05,20),toon(0xE8C8A0),[0,-0.14-i*0.045,0],[1,1,1],[0,0,0],0.006);b.visible=false;BAND.push(b)}
for(let i=0;i<2;i++){const b=part(guy.legs.R.ft,SPH,toon(0xE8C8A0),[0,-0.02,0.05+i*0.06],[0.17,0.1,0.14],[0,0,0],0.006);b.visible=false;BAND.push(b)}
function band(n){BAND.forEach((b,i)=>b.visible=i<n)}
// ---------- clinic ----------
const CL=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(30,30),toon(0xD9E6F2),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(30,10),toon(0x9FD4E8),[0,5,-2.6],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(30,0.5),toon(0x5AA8C8),[0,0.25,-2.58],[1,1,1],[0,0,0],0);
  const xr=canvasTex(320,400);{const c=xr.ctx;c.fillStyle='#0A1420';c.fillRect(0,0,320,400);c.fillStyle='rgba(220,240,255,0.92)';c.strokeStyle='rgba(220,240,255,0.92)';c.lineCap='round';
    c.lineWidth=46;c.beginPath();c.moveTo(130,0);c.lineTo(140,220);c.stroke();c.lineWidth=22;c.beginPath();c.moveTo(195,0);c.lineTo(190,215);c.stroke();
    c.beginPath();c.ellipse(160,260,70,40,0,0,7);c.fill();c.beginPath();c.ellipse(110,320,60,35,0.2,0,7);c.fill();for(let i=0;i<5;i++){c.lineWidth=14;c.beginPath();c.moveTo(170,300+i*6);c.lineTo(300,330+i*14);c.stroke()}xr.tx.needsUpdate=true}
  part(S,new THREE.BoxGeometry(1.2,1.45,0.06),toon(0xF4F4F8),[1.5,2.6,-2.55],[1,1,1],[0,0,0],0.01);part(S,new THREE.PlaneGeometry(1.0,1.25),new THREE.MeshBasicMaterial({map:xr.tx}),[1.5,2.6,-2.51],[1,1,1],[0,0,0],0);
  const cr=canvasTex(256,256);{const c=cr.ctx;c.fillStyle='#fff';c.fillRect(0,0,256,256);c.fillStyle='#E23B3B';c.fillRect(98,30,60,196);c.fillRect(30,98,196,60);cr.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(0.8,0.8),new THREE.MeshBasicMaterial({map:cr.tx}),[-1.6,3.0,-2.57],[1,1,1],[0,0,0],0);
  // exam table
  const tb=new THREE.Group();tb.position.set(0,0,-1.3);S.add(tb);part(tb,new THREE.BoxGeometry(2.2,0.7,0.8),toon(0x3B4A66),[0,0.35,0],[1,1,1],[0,0,0],0.012);part(tb,new THREE.BoxGeometry(2.2,0.12,0.8),toon(0x5AA8C8),[0,0.76,0],[1,1,1],[0,0,0],0.02);part(tb,new THREE.BoxGeometry(1.4,0.02,0.6),toon(0xFFFFFF),[0,0.83,0],[1,1,1],[0,0,0],0);
  // cabinet + jar
  part(S,new THREE.BoxGeometry(1.0,1.0,0.6),toon(0xF4F4F8),[-2.4,0.5,-2.2],[1,1,1],[0,0,0],0.01);part(S,new THREE.CylinderGeometry(0.12,0.12,0.25,16),toon(0xFFD23F),[-2.5,1.13,-2.2],[1,1,1],[0,0,0],0.006);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('#9FD4E8');r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function stars(x,y,t,n=5,R=90){for(let i=0;i<n;i++){const a=t*3+i/n*PI*2;const px=x+Math.cos(a)*R,py=y+Math.sin(a)*R*0.45;g.save();g.translate(px,py);g.rotate(t*4+i);g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=5;g.beginPath();for(let k=0;k<10;k++){const rr2=k%2?10:24;g.lineTo(Math.cos(k*PI/5)*rr2,Math.sin(k*PI/5)*rr2)}g.closePath();g.fill();g.stroke();g.restore()}}
function step(n,a,b,t,t0,t1,col){if(t<t0||t>t1)return;const k=easeOut(seg(t,t0,t0+0.25))*(1-seg(t,t1-0.15,t1)),s=0.85+0.15*backOut(seg(t,t0,t0+0.3));g.save();g.globalAlpha=k;g.translate(W/2,300);g.scale(s,s);
  panel(0,0,960,230,'rgba(10,12,25,0.92)',col,40);g.fillStyle=col;g.beginPath();g.arc(-380,0,72,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.stroke();txt(String(n),-380,4,96,{fill:'#111',stroke:0});
  txt(a,90,-48,52,{fill:'#fff',sw:0,stroke:0});txt(b,90,38,Math.min(74,1150/b.length),{fill:col,sw:0,stroke:0});g.restore()}
function bigX(x,y,s,t,t0){if(t<t0)return;const k=pop(t,t0,0.25);g.save();g.translate(x,y);g.scale(k*s,k*s);g.rotate(-0.08);cross(0,0,4.2);g.restore()}
function timerRing(x,y,R,f,lab){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,30,0.88)';g.beginPath();g.arc(0,0,R+30,0,7);g.fill();g.strokeStyle='#333A55';g.lineWidth=30;g.beginPath();g.arc(0,0,R,0,7);g.stroke();g.strokeStyle=CYAN;g.lineCap='round';g.beginPath();g.arc(0,0,R,-PI/2,-PI/2+2*PI*f);g.stroke();g.restore();txt(lab,x,y-10,R*0.5,{fill:'#fff',sw:12});txt('MIN',x,y+R*0.45,R*0.28,{fill:CYAN,sw:8})}
function riceCard(t,t0){const L4=[['R','REST',GRN],['I','ICE',CYAN],['C','COMPRESS',PINK],['E','ELEVATE',YEL]];L4.forEach(([l,w,c],i)=>{const k=pop(t,t0+0.12+i*0.22,0.3);if(k<=0)return;const x=W*(0.17+i*0.22),y=520;g.save();g.translate(x,y);g.scale(k,k);g.rotate((i%2?0.06:-0.06));
  g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=12;rr(-105,-120,210,240,30);g.fill();g.stroke();txt(l,0,10,190,{fill:'#111',stroke:0});g.restore();txtA(w,x,y+180,w.length>5?38:50,k,{fill:'#fff',sw:12})})}
function footIcon(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,420,360,'rgba(255,248,232,0.97)','#111',36);g.fillStyle='#FF8A3D';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.ellipse(-20,40,130,60,0,0,7);g.fill();g.stroke();
  g.fillStyle='#2A2A35';rr(-60,-140,80,120,16);g.fill();txt('50 kg',-20,-170,44,{fill:'#111',stroke:0});arrow(-20,-120,-20,-30,RED,14);g.restore()}
// ---------- staging ----------
const O0=[0.3,2.1,8.6],O1=[0.2,2.0,7.6],OL=[0,1.75,0];
function hopPose(tt,o={}){const hp=Math.abs(Math.sin(tt*2*PI/0.6));return {expr:'panic',wide:true,mouth:'o',mouthSize:0.9,legR:[0.95,1.3,0.2],legL:[0.05,0.1,0],armL:[1.3+0.25*Math.sin(tt*2*PI/0.6),0.5],armR:[1.3-0.25*Math.sin(tt*2*PI/0.6),-0.5],bendL:0.6,bendR:0.6,curlL:0.1,curlR:0.1,jump:0.1*hp,headRoll:0.06*Math.sin(tt*2*PI/1.2),...o}}
function openShot(tt){putGuy(CO.S,0,0,0,0);CO.ball.position.set(0.9,0.16,0.6);P(tt,hopPose(tt));CO.shot(mix(O0,O1,ease(seg(tt,0,CU.c1))),OL);
  const a=ankleW();const p=proj(a,CO.cam);stars(p[0],p[1],tt,5,80)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);band(0);PIL.visible=false;ICE.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT DO YOU DO IF',W/2,200,74,{sw:16});txt('YOU TWIST',W/2,310,110,{fill:'#fff',sw:22});txt('YOUR ANKLE?!',W/2,450,140,{fill:YEL,sw:28});g.restore();
    comic('OUCH!',W*0.75,1130,90,t,0.9,{life:1.2,rot:0.1,fill:RED})}
  else if(t<CU.c2){const u=t-CU.c1;const x=lerp(2.2,-1.6,u/2.45);const wk=walk(u,6);const wob=u>1.6?Math.sin(u*22)*0.08:0;
    putGuy(CO.S,x,0,0.3,-PI/2+0.35);CO.ball.position.set(x-0.2,0.16+Math.abs(Math.sin(u*9))*0.5,1.1);
    P(t,{...wk,expr:u<1.2?'determined':'panic',mouth:u<1.2?'smile':'o',wide:u>1.2,legR:[wk.legR[0]*0.5,wk.legR[1],0],jump:wk.jump*1.6,tilt:0.08*Math.sin(u*6)+wob,armR:[0.5,0.6*Math.sin(u*6)],bendR:1.2,curlR:0.6});
    CO.shot([x+0.4,1.6,6.2],[x-0.3,1.1,0.3]);flash(t,CU.c1,0.15);
    pill('"JUST WALK IT OFF"?',W/2,300,64,ORG,'#fff',t,CU.c1,CU.c1+1.2);pill('"KEEP PLAYING"?',W/2,300,64,PINK,'#fff',t,CU.c1+1.2,CU.c2);
    comic('OW!',W*0.25,620,80,t,CU.c1+0.5,{life:0.5,rot:-0.12,fill:RED});comic('OW!!',W*0.72,700,90,t,CU.c1+1.1,{life:0.5,rot:0.12,fill:RED});
    bigX(W/2,1060,0.5,t,CU.c1+1.75);if(u>1.75)txt('MAKES IT WORSE',W/2,1260,64,{fill:RED,sw:14})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#1F9E8C,#06302C 78%)');putGuy(S.S,0,0,0,0);
    P(t,{expr:'excited',mouth:'grin',reachR:[-0.35,2.75,0.25],poleR:[-1,0,0],curlR:0.2,armL:[0.4,0.3],bendL:1.4,curlL:1,jump:0.03*Math.abs(Math.sin(u*8))});
    S.shot([0,1.9,9.6],[0,1.85,0]);flash(t,CU.c2,0.15);pill('USE RICE!',W/2,240,80,YEL,'#111',t,CU.c2,CU.c3);riceCard(t,CU.c2)}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(CO.S,-4.15,0.04,1.0,PI/2);
    const rs=[1.45,0.15,-0.2];P(t,{...SIT,legR:rs,legL:[1.45,1.45,0],expr:u<0.75?'relieved':u<1.9?'happy':'smug',mouth:u<0.75?'smile':'grin',armL:[0.35,0.15],bendL:0.9,armR:[0.35,-0.15],bendR:0.9,headPitch:0.12,jump:0.006*Math.sin(t*2.4)});
    const f=footW();CO.cooler.position.set(f.x,f.y-0.56,f.z);ICE.visible=u>0.75;if(ICE.visible){const k=backOut(seg(u,0.75,1.05));ICE.position.set(f.x,f.y+0.2+0.6*(1-k),f.z);}
    CO.shot(mix([-2.0,2.5,6.8],[-2.3,2.3,6.0],ease(seg(u,0,3.2))),[-3.95,1.2,1.1]);flash(t,CU.c3,0.15);
    step(1,'REST IT','GET OFF THE ANKLE',t,CU.c3,CU.c3+0.75,GRN);step(2,'ICE IT 15–20 MIN','WITH A TOWEL — NOT BARE',t,CU.c3+0.75,CU.c4,CYAN);
    if(u>0.85){const ff=ease(seg(u,0.95,2.6));timerRing(W*0.78,700,120*pop(t,CU.c3+0.85),ff,String(Math.round(ff*20)))}
    if(u>0.75)comic('AHHH...',W*0.26,780,70,t,CU.c3+1.0,{life:0.9,rot:-0.08,fill:CYAN})}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(CO.S,4.6,0.56,1.2,0);holder.rotation.set(-PI/2,0,0);
    const raise=ease(seg(u,1.0,1.6));const lp={...guy.life(t),legL:[0.1,0.2,0],legR:[0.9,0.2,0],armL:[0.15,0.1],armR:[0.15,-0.1],expr:'happy',mouth:'smile'};guy.pose(lp);const fe=footW();PIL.position.set(fe.x,0.08,fe.z-0.1);
    P(t,{legL:[0.1,0.2,0],legR:[0.9*raise,0.2*raise,0],expr:u<1.0?'determined':'relieved',mouth:u<1.0?'smile':'grin',armL:[0.15,0.1],armR:[0.15,-0.1],bendL:0.5,bendR:0.5,headPitch:-0.25});
    band(Math.floor(seg(u,0.05,0.9)*8.99));PIL.visible=u>0.95;
    CO.shot(mix([6.4,4.6,5.0],[6.1,4.2,4.5],ease(seg(u,0,2.25))),[4.6,0.7,0.1]);flash(t,CU.c4,0.15);
    step(3,'WRAP IT SNUG','NOT TOO TIGHT',t,CU.c4,CU.c4+1.0,PINK);step(4,'RAISE IT UP','ABOVE YOUR HEART',t,CU.c4+1.0,CU.c5,YEL);
    if(u<1.0)comic('WRAP WRAP',W*0.3,1150,66,t,CU.c4+0.2,{life:0.7,rot:-0.08,fill:PINK});
    if(u>1.2){const pa=proj(ankleW(),CO.cam);arrow(pa[0]-40,pa[1]+260,pa[0]-10,pa[1]+70,YEL,22);heart(W*0.5,1250,0.9*pop(t,CU.c4+1.3))}}
  else if(t<CU.c6){const u=t-CU.c5;band(8);
    if(u<1.45){putGuy(CL.S,-0.3,0,-0.15,0.15);const wb=Math.sin(u*16);P(t,{expr:'panic',wide:true,mouth:'o',mouthSize:1.0,legR:[0.25,0.7,0.2],reachR:L(-0.95,0.88,-1.0),poleR:[-1,0,0],curlR:0.7,armL:[1.2+0.2*wb,0.4],bendL:0.8,curlL:0.1,tilt:0.04*wb});
      CL.shot([0.4,2.1,6.4],[-0.2,1.6,-0.6]);flash(t,CU.c5,0.15);pill("CAN'T PUT WEIGHT ON IT?",W/2,280,62,RED,'#fff',t,CU.c5,CU.c5+1.45);footIcon(W*0.78,760,0.7*pop(t,CU.c5+0.25),t);if(u>0.6)cross(W*0.78,810,2.0*pop(t,CU.c5+0.6))}
    else{putGuy(CL.S,0.1,0.32,-1.05,0);P(t,{...SIT,legR:[1.3,1.0,0],expr:u<2.0?'thinking':'relieved',mouth:'smile',armL:[0.4,0.3],bendL:1.2,reachR:[-0.25,2.0,0.35],poleR:[-1,-0.5,0],curlR:0.6,headYaw:0.25});
      CL.shot(mix([1.3,2.2,5.4],[1.0,2.1,4.7],ease(seg(u,1.45,2.75))),[0.6,1.8,-1.2]);flash(t,CU.c5+1.45,0.15);pill('SEE A DOCTOR',W/2,280,80,GRN,'#111',t,CU.c5+1.45,CU.c6);comic('X-RAY',W*0.75,650,70,t,CU.c5+1.7,{life:1.0,rot:0.08,fill:CYAN})}}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
