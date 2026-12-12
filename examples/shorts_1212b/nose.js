// ===== Why does your nose run when it's cold? (body/everyday, winter) =====
const TT=18.65;
const CU={c1:2.45,c2:4.85,c3:8.05,c4:11.35,c5:14.45,c6:17.0};
guy.outfit({headphones:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#B59CFF',BLU='#5AA8FF',ICEB='#BFE8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function L(x,y,z){holder.updateMatrixWorld(true);const v=guy.up.worldToLocal(V(x,y,z));return [v.x,v.y,v.z]}
function noseW(dy=-0.06,dz=0.34){holder.updateMatrixWorld(true);return guy.head.localToWorld(V(0,dy,dz))}
// ---------- runny-nose drip (in front of the mustache) ----------
const DRG=new THREE.Group();DRG.position.set(0.01,-0.085,0.318);guy.head.add(DRG);const DM=new THREE.MeshToonMaterial({color:0xBFE8FF,gradientMap:GM,transparent:true,opacity:0.85});
const DRS=part(DRG,cap(0.014,0.05),DM,[0,-0.035,0],[1,1,1],[0,0,0],0),DRB=part(DRG,SPH,DM,[0,-0.07,0],[0.022,0.026,0.022],[0,0,0],0);
function drip(k,sw=0){DRG.visible=k>0.02;DRG.rotation.x=0.15+sw;DRS.scale.set(1,Math.max(0.1,k),1);DRS.position.y=-0.035*k;DRB.position.y=-0.07*k-0.005;DRB.scale.setScalar(0.022+0.008*k)}
// tissue in right hand
const TIS=new THREE.Group();guy.arms.R.userData.hd.add(TIS);TIS.position.set(0,-0.16,0.07);part(TIS,SPH,toon(0xFFFFFF),[0,0,0],[0.11,0.09,0.06],[0,0,0],0.012);part(TIS,new THREE.ConeGeometry(0.05,0.09,5),toon(0xFFFFFF),[0,0.08,0],[1,1,1],[0,0,0.3],0);
// ---------- snowy town (dusk) ----------
const SN=(()=>{const S=new THREE.Scene();const hl=new THREE.HemisphereLight(0xDDEBFF,0x6A7FA8,1.35),dl=new THREE.DirectionalLight(0xFFE7C8,1.6);dl.position.set(4,8,6);S.add(hl,dl);const o={S};
  part(S,new THREE.PlaneGeometry(80,80),toon(0xF2F7FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(40,2.4),toon(0xB9C7DC),[0,0.006,2.6],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<40;i++)part(S,SPH,toon(0xFFFFFF),[(hash(i*3)-0.5)*36,0,-3-hash(i*7)*6],[0.6+hash(i)*0.8,0.25,0.5],[0,0,0],0.01);
  const pine=(x,z,s)=>{const p=new THREE.Group();p.position.set(x,0,z);p.scale.setScalar(s);S.add(p);part(p,cap(0.1,0.5),toon(0x6B4426),[0,0.3,0]);for(let k=0;k<3;k++){part(p,new THREE.ConeGeometry(0.9-k*0.22,1.0,9),toon(0x2E7D5B),[0,0.9+k*0.6,0],[1,1,1],[0,0,0],0.012);part(p,new THREE.ConeGeometry(0.55-k*0.14,0.36,9),toon(0xFFFFFF),[0,1.28+k*0.6,0],[1,1,1],[0,0,0],0)}};
  [[-3.2,-3.2,1.4],[3.4,-4,1.7],[-5.5,-6,2],[5.6,-7.5,2.2],[0.6,-8,2.4],[-10.5,-4.5,1.6],[-5.0,-2.6,1.2],[12.5,-4.5,1.8],[4.6,-2.5,1.1]].forEach(a=>pine(...a));
  // lamp post
  const lp=new THREE.Group();lp.position.set(1.7,0,-1.5);S.add(lp);part(lp,cap(0.06,3.4),toon(0x2A2A35),[0,1.7,0]);part(lp,new THREE.BoxGeometry(0.34,0.4,0.34),basic(0xFFE7A0),[0,3.55,0],[1,1,1],[0,0,0],0.01);part(lp,new THREE.ConeGeometry(0.32,0.25,4),toon(0x2A2A35),[0,3.86,0],[1,1,1],[0,PI/4,0],0.01);part(lp,new THREE.ConeGeometry(0.3,0.12,4),toon(0xFFFFFF),[0,3.96,0],[1,1,1],[0,PI/4,0],0);
  // bus shelter (x=-8)
  const bs=new THREE.Group();bs.position.set(-8,0,-1.3);S.add(bs);const GL=new THREE.MeshToonMaterial({color:0x9FD4FF,transparent:true,opacity:0.35,gradientMap:GM});
  part(bs,new THREE.BoxGeometry(3.2,2.4,0.05),GL,[0,1.4,-0.65],[1,1,1],[0,0,0],0);for(const x of [-1.6,1.6])part(bs,new THREE.BoxGeometry(0.08,2.7,0.08),toon(0x3B4A66),[x,1.35,-0.65]);part(bs,new THREE.BoxGeometry(3.5,0.12,1.6),toon(0x3B4A66),[0,2.75,0],[1,1,1],[0,0,0],0.01);part(bs,new THREE.BoxGeometry(3.4,0.12,1.5),toon(0xFFFFFF),[0,2.85,0],[1,1,1],[0,0,0],0.03);
  part(bs,new THREE.BoxGeometry(2.6,0.1,0.55),toon(0xFF8A3D),[0,0.5,-0.25],[1,1,1],[0,0,0],0.01);for(const x of [-1.1,1.1])part(bs,new THREE.BoxGeometry(0.08,0.5,0.4),toon(0x2A2A35),[x,0.25,-0.25]);
  const sg=canvasTex(256,256);{const c=sg.ctx;c.fillStyle='#2F6BFF';c.beginPath();c.arc(128,128,120,0,7);c.fill();c.fillStyle='#fff';c.font='900 120px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText('BUS',128,134);sg.tx.needsUpdate=true}
  part(bs,cap(0.04,2.4),toon(0x8A93A0),[2.2,1.2,0.4]);part(bs,new THREE.CircleGeometry(0.35,30),new THREE.MeshBasicMaterial({map:sg.tx}),[2.2,2.5,0.43],[1,1,1],[0,0,0],0);
  // house with window (x=8)
  const hs=new THREE.Group();hs.position.set(8,0,-4);S.add(hs);part(hs,new THREE.BoxGeometry(5,3.4,4),toon(0xC95A4A),[0,1.7,0],[1,1,1],[0,0,0],0.02);part(hs,new THREE.ConeGeometry(3.9,1.8,4),toon(0x5A3B54),[0,4.3,0],[1,1.0,0.78],[0,PI/4,0],0.02);part(hs,new THREE.ConeGeometry(3.6,0.5,4),toon(0xFFFFFF),[0,4.95,0],[1,1,0.78],[0,PI/4,0],0);
  const wf=canvasTex(320,260);o.win=wf;part(hs,new THREE.BoxGeometry(1.7,1.4,0.1),toon(0xFFFFFF),[0,1.8,2.0],[1,1,1],[0,0,0],0.01);part(hs,new THREE.PlaneGeometry(1.5,1.2),new THREE.MeshBasicMaterial({map:wf.tx}),[0,1.8,2.06],[1,1,1],[0,0,0],0);part(hs,new THREE.BoxGeometry(1.8,0.1,0.3),toon(0xFFFFFF),[0,1.12,2.12],[1,1,1],[0,0,0],0.01);
  part(hs,new THREE.BoxGeometry(0.9,2.0,0.1),toon(0x5A3B24),[-1.7,1.0,2.02],[1,1,1],[0,0,0],0.01);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);o.shot=(p,l,fov=34)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#24306B 0%,#5A6FB8 45%,#C9B8E8 80%,#FFD9C2 100%)');r.render(S,o.cam)};return o})();
function winDraw(fog,smile){const c=SN.win.ctx;const gr=c.createLinearGradient(0,0,0,260);gr.addColorStop(0,'#FFE29A');gr.addColorStop(1,'#FF9E5A');c.fillStyle=gr;c.fillRect(0,0,320,260);c.fillStyle='rgba(120,60,40,0.5)';c.fillRect(30,150,90,110);c.fillStyle='#2E7D5B';c.beginPath();c.moveTo(240,60);c.lineTo(290,200);c.lineTo(190,200);c.fill();
  c.fillStyle='#fff';c.fillRect(156,0,8,260);c.fillRect(0,126,320,8);
  if(fog>0){c.save();c.globalAlpha=Math.min(1,fog);const rg=c.createRadialGradient(160,130,10,160,130,40+170*fog);rg.addColorStop(0,'rgba(235,242,250,0.95)');rg.addColorStop(0.75,'rgba(235,242,250,0.85)');rg.addColorStop(1,'rgba(235,242,250,0)');c.fillStyle=rg;c.fillRect(0,0,320,260);c.restore()}
  if(smile>0){c.save();c.strokeStyle='#FFB060';c.lineWidth=12;c.lineCap='round';c.beginPath();c.arc(235,130,55,0,PI*2*Math.min(1,smile*1.6));c.stroke();if(smile>0.6){c.fillStyle='#FFB060';c.beginPath();c.arc(215,112,8,0,7);c.arc(255,112,8,0,7);c.fill()}if(smile>0.8){c.beginPath();c.arc(235,135,30,0.2,PI-0.2);c.stroke()}c.restore()}
  SN.win.tx.needsUpdate=true}
// ---------- 2D ----------
function snow(t,n=70,a=1){g.save();g.fillStyle=`rgba(255,255,255,${0.85*a})`;for(let i=0;i<n;i++){const sp=60+hash(i)*90,x=(hash(i*3)*W+Math.sin(t*1.2+i)*30)%W,y=((hash(i*7)*H+t*sp)%H);g.beginPath();g.arc(x,y,3+hash(i*5)*6,0,7);g.fill()}g.restore()}
function puff(x,y,t,t0,dir=1,col='rgba(255,255,255,0.85)'){const k=seg(t,t0,t0+1.0);if(k<=0||k>=1)return;g.save();g.globalAlpha=(1-k)*0.9;g.fillStyle=col;for(let i=0;i<4;i++){g.beginPath();g.arc(x+dir*(30+k*160)+i*18*dir,y+10-k*30+(i%2)*14,18+k*40+i*6,0,7);g.fill()}g.restore()}
function noseCut(x,y,s,t,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,720,620,'rgba(255,248,232,0.97)','#111',40);
  g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(-140,40,220,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(60,-60);g.lineTo(190,70);g.quadraticCurveTo(200,100,160,100);g.lineTo(70,100);g.closePath();g.fill();g.stroke();g.fillStyle='#FFD23F';g.fillRect(40,-50,40,140);
  g.fillStyle='#111';g.beginPath();g.arc(-60,-30,20,0,7);g.fill();
  g.fillStyle='#FF9AB8';g.beginPath();g.moveTo(170,90);g.quadraticCurveTo(80,20,-40,20);g.quadraticCurveTo(-70,55,-40,80);g.quadraticCurveTo(60,95,150,96);g.closePath();g.fill();g.strokeStyle='#C2477E';g.lineWidth=7;for(let i=0;i<3;i++){g.beginPath();g.moveTo(100-i*55,45);g.quadraticCurveTo(80-i*55,22,55-i*55,45);g.stroke()}
  // air path
  const n=10;for(let i=0;i<n;i++){const k=((t*0.9+i/n)%1);const px=lerp(340,-40,k),py=lerp(95,52,k)+Math.sin(k*12+t*3)*8;const c=k<0.45?'#5AB8FF':`rgb(255,${Math.round(lerp(200,90,(k-0.45)/0.55))},60)`;g.fillStyle=c;g.beginPath();g.arc(px,py,12,0,7);g.fill()}
  // heater + mist icons
  const hx=-230,hy=-180;g.fillStyle=ORG;g.strokeStyle='#111';g.lineWidth=6;for(let i=0;i<4;i++){rr(hx-60+i*32,hy-40,24,80,10);g.fill();g.stroke()}txt('HEATER',hx,hy+80,46,{fill:ORG,sw:10});
  const mx=210,my=-200;for(let i=0;i<3;i++){const k=(t*0.7+i/3)%1;g.globalAlpha=1-k;g.fillStyle='#9FD4FF';g.beginPath();g.arc(mx+Math.sin(k*6+i)*20,my-k*60,20+k*20,0,7);g.fill()}g.globalAlpha=1;txt('HUMIDIFIER',mx,my+80,40,{fill:BLU,sw:10});
  g.restore()}
function thermo(x,y,s,v){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,240,620,'rgba(255,250,240,0.96)','#111',36);const f=clamp((v-10)/90);
  g.fillStyle='#ddd';rr(-26,-250,52,400,26);g.fill();const c=v<50?'#3FA8FF':v<80?'#FFB33D':'#FF4A3D';g.fillStyle=c;rr(-26,150-400*f,52,400*f,26);g.fill();g.beginPath();g.arc(0,200,56,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,200,56,0,7);g.stroke();rr(-26,-250,52,400,26);g.stroke();g.restore();
  txt(Math.round(v)+'°F',x,y-205*s-50,96*s,{fill:v<50?CYAN:v<80?YEL:ORG,sw:16})}
function glands(x,y,s,t,k){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,860,420,'rgba(255,240,246,0.97)','#111',40);g.fillStyle='#FF9AB8';rr(-400,-180,800,140,40);g.fill();
  for(let i=0;i<5;i++){const gx=-320+i*160,pmp=1+0.18*Math.max(0,Math.sin(t*10+i));g.fillStyle='#E8578F';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.ellipse(gx,-110,50*pmp,40*pmp,0,0,7);g.fill();g.stroke();
    for(let j=0;j<2;j++){const d=((t*1.3*(0.6+k)+i*0.37+j*0.5)%1);g.fillStyle='#BFE8FF';g.strokeStyle='#5A8FB8';g.lineWidth=4;const dy=-60+d*220;g.beginPath();g.moveTo(gx,dy-24);g.quadraticCurveTo(gx+18,dy+6,gx,dy+14);g.quadraticCurveTo(gx-18,dy+6,gx,dy-24);g.fill();g.stroke()}}
  txt('MUCUS GLANDS',0,-215,50,{fill:PINK,sw:10});g.fillStyle='rgba(10,12,25,0.85)';rr(-230,110,460,80,40);g.fill();txt('EXTRA MODE: ON',0,152,46,{fill:CYAN,stroke:0});g.restore()}
function tipDiag(x,y,s,t,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,760,560,'rgba(10,14,30,0.94)',CYAN,40);
  g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(-380,-200);g.quadraticCurveTo(-60,-210,60,-40);g.quadraticCurveTo(120,60,40,120);g.lineTo(-380,120);g.closePath();g.fill();g.stroke();
  const tg=g.createRadialGradient(50,60,10,50,60,150);tg.addColorStop(0,'rgba(90,184,255,0.95)');tg.addColorStop(1,'rgba(90,184,255,0)');g.fillStyle=tg;g.beginPath();g.arc(50,60,150,0,7);g.fill();txt('COLD TIP',150,-120,46,{fill:CYAN,sw:10});
  g.fillStyle='rgba(20,16,40,0.9)';g.beginPath();g.ellipse(-40,108,60,18,0,0,7);g.fill();
  for(let i=0;i<4;i++){const k=(t*0.8+i/4)%1;g.strokeStyle=`rgba(255,138,61,${1-k})`;g.lineWidth=12;g.lineCap='round';g.beginPath();for(let j=0;j<=10;j++){const px=-160+j*14+k*40,py=170+k*70+Math.sin(j*0.9+t*6+i)*10;j?g.lineTo(px,py):g.moveTo(px,py)}g.stroke()}
  txt('WARM WET BREATH',-60,250,40,{fill:ORG,sw:10});
  const nd=Math.floor(f*7);for(let i=0;i<nd;i++){const dx=-10+i*16,dy=122+(i%2)*10;g.fillStyle='#BFE8FF';g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.arc(dx,dy,9+i,0,7);g.fill();g.stroke()}
  if(f>0.7){const k=pop(f*3,2.1);txt('DRIP!',200,160,64*k,{fill:'#fff',sw:12})}g.restore()}
// ---------- staging ----------
const O0=[0.3,2.25,7.4],O1=[0.2,2.05,6.4],OL=[0,1.8,0];
function shiver(tt){const sv=Math.sin(tt*2*PI*10/1.0);return {headRoll:0.025*sv,armL:[0.25,0.45],armR:[0.25,-0.45],bendL:1.9,bendR:1.9,curlL:1,curlR:1,legL:[0,0,0,0.03*sv],legR:[0,0,0,-0.03*sv]}}
function openShot(tt){putGuy(SN.S,0,0,0,0);const sn=Math.max(0,Math.sin(tt*2*PI/1.5));drip(0.75+0.25*Math.sin(tt*2*PI/1.5),0.06*Math.sin(tt*2*PI/0.75));
  P(tt,{...shiver(tt),expr:'confused',mouth:'o',mouthSize:0.5,headPitch:-0.05*sn});SN.shot(mix(O0,O1,ease(seg(tt,0,CU.c1))),OL);snow(tt)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);drip(0);TIS.visible=false;winDraw(0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHY DOES YOUR',W/2,200,80,{sw:16});txt('NOSE RUN',W/2,320,140,{fill:'#fff',sw:26});txt("WHEN IT'S COLD?",W/2,450,100,{fill:CYAN,sw:22});g.restore();
    comic('SNIFF!',W*0.75,1180,84,t,1.1,{life:1.0,rot:0.1,fill:ICEB})}
  else if(t<CU.c2){const u=t-CU.c1;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#2E5FB8,#0B1A40 80%)');putGuy(S.S,-0.7,0,0,0.3);drip(0.6);
    P(t,{expr:u<1.2?'thinking':'excited',mouth:u<1.2?'smile':'grin',reachL:[0.6,2.6,0.35],poleL:[1,-0.3,0],curlL:0.2,armR:[0.4,0.3],bendR:1.4,curlR:0.6,jump:0.02*Math.abs(Math.sin(u*6))});
    S.shot([0,1.9,8.0],[0,2.35,0]);flash(t,CU.c1,0.15);noseCut(W/2,560,1.3*pop(t,CU.c1+0.1),t,1);
    comic('BUILT-IN!',W*0.72,1210,70,t,CU.c1+1.5,{life:0.8,rot:0.08,fill:YEL})}
  else if(t<CU.c3){const u=t-CU.c2;putGuy(SN.S,0,0,0,-0.5);const br=Math.sin(u*2*PI/1.6);drip(0.3);
    P(t,{expr:u<1.6?'neutral':'happy',mouth:br>0?'smile':'o',mouthSize:0.4,headPitch:-0.08,armL:[0.3,0.2],armR:[0.3,-0.2],bendL:1.0,bendR:1.0,jump:0.01*br});
    SN.shot(mix([-2.6,2.3,3.2],[-2.3,2.2,2.8],ease(seg(u,0,3.2))),[0,1.65,0.1]);flash(t,CU.c2,0.15);snow(t,40,0.6);
    const pn=proj(noseW(),SN.cam);for(let i=0;i<8;i++){const k=((u*0.9+i/8)%1);const sx=pn[0]+(1-k)*-420,sy=pn[1]+(1-k)*180+Math.sin(k*9+i)*14;g.fillStyle=k<0.8?'rgba(90,184,255,0.9)':'rgba(255,138,61,0.9)';g.beginPath();g.arc(sx,sy,10+4*k,0,7);g.fill()}
    txt('COLD AIR IN',W*0.26,pn[1]+260,52,{fill:CYAN,sw:12});const v=lerp(20,96,ease(seg(u,0.6,2.6)));thermo(W*0.84,1000,0.85*pop(t,CU.c2+0.3),v);
    pill('WARMS EVERY BREATH',W/2,300,62,ORG,'#fff',t,CU.c2,CU.c3);if(u>2.6)comic('96°F!',W*0.4,560,110,t,CU.c2+2.6,{life:0.9,rot:-0.06,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(SN.S,-8,0.0,-1.25,0);drip(0.4+0.6*ease(seg(u,0.2,1.8)));TIS.visible=u>2.0;
    const wipe=u>2.0?Math.sin((u-2.0)*16):0;
    P(t,{...SIT,expr:u<2.0?'shocked':'sad',wide:u<2.0,mouth:'o',mouthSize:u<2.0?0.9:0.4,armL:[0.3,0.2],bendL:1.0,...(u>2.0?{reachR:[-0.05+0.06*wipe,1.72,0.5],poleR:[-1,-0.6,0],curlR:0.8}:{armR:[0.3,-0.2],bendR:1.0}),headPitch:-0.04});
    SN.shot(mix([-6.9,2.6,5.4],[-7.2,2.4,4.7],ease(seg(u,0,3.3))),[-8,1.7,-1.1]);flash(t,CU.c3,0.15);snow(t,60,0.8);
    glands(W/2,420,0.95*pop(t,CU.c3+0.1),t,ease(seg(u,0.3,1.5)));comic('PUMP PUMP',W*0.25,1150,66,t,CU.c3+0.9,{life:0.8,rot:-0.08,fill:PINK});if(u>2.0)comic('WIPE!',W*0.75,1200,80,t,CU.c3+2.1,{life:0.8,rot:0.1,fill:'#fff'})}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(SN.S,0,0,0,0);const br=seg(u,0.3,1.2);drip(ease(seg(u,1.6,2.9)));
    P(t,{...shiver(t),expr:u<1.6?'neutral':'shocked',wide:u>1.6,mouth:u<1.6?'smile':'o',mouthSize:0.5,headPitch:0.05});
    SN.shot([0.2,2.15,4.4],[0,1.95,0],36);flash(t,CU.c4,0.15);snow(t,40,0.6);const pn=proj(noseW(-0.1,0.34),SN.cam);
    for(let k=0;k<3;k++)puff(pn[0],pn[1]+20,t,CU.c4+0.3+k*0.9,k%2?1:-1);tipDiag(W/2,330,0.8*pop(t,CU.c4+0.1),t,seg(u,0.9,2.9))}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(SN.S,8.85,0,-1.15,PI+0.6);const fog=ease(seg(u,0.1,1.0)),sm=seg(u,1.2,2.3);winDraw(fog,sm);drip(0.5);
    const blow=u<1.1;P(t,{expr:blow?'neutral':'happy',mouth:blow?'o':'grin',mouthSize:0.5,...(u>1.2?{reachR:L(8.375+0.15*Math.cos(u*6),1.8+0.15*Math.sin(u*6),-1.9),poleR:[-1,0,0],curlR:0.5}:{armR:[0.3,-0.2],bendR:0.9}),armL:[0.3,0.2],bendL:0.9,headPitch:0.05});
    SN.shot(mix([5.2,2.3,2.6],[5.5,2.2,2.1],ease(seg(u,0,2.5))),[8.35,1.55,-1.4]);flash(t,CU.c5,0.15);snow(t,40,0.6);
    const pn=proj(noseW(-0.1,0.34),SN.cam);puff(pn[0],pn[1],t,CU.c5+0.05,-1);puff(pn[0],pn[1],t,CU.c5+0.5,-1);
    pill('LIKE A FOGGY WINDOW',W/2,300,62,BLU,'#fff',t,CU.c5,CU.c6);if(u>1.3)comic(':)',W*0.3,680,110,t,CU.c5+1.9,{life:0.6,rot:-0.1,fill:YEL})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
