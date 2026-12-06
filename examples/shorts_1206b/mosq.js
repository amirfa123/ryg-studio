// ===== How many mosquito bites would it take to drain you, in GTA 6's Florida swamps? (body/everyday + GTA 6) =====
const TT=18.25;
const CU={c1:5.2,c2:7.62,c3:11.98,c4:14.25,c5:16.55};
guy.outfit({snapforward:1,capColor:0x3E7B3E,chain:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#E8323C';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);const pr=(cam,x,y,z)=>proj(V(x,y,z),cam);
const SW=scene('swamp');SW.S.fog=new THREE.Fog(0x55705A,12,40);
SW.gators.forEach((a,i)=>{a.visible=i<2;a.position.y=-0.14});
// ---------- mosquitoes (3D) ----------
const WM=new THREE.MeshBasicMaterial({color:0xE8F4FF,transparent:true,opacity:0.55,side:THREE.DoubleSide});
function mkMosq(){const m=new THREE.Group();const K=toon(0x2A2622),K2=toon(0x4A4038);
  part(m,cap(0.035,0.2),K2,[-0.1,-0.02,0],[1,1,1],[0,0,PI/2+0.35],0.006);for(let i=0;i<4;i++)part(m,new THREE.TorusGeometry(0.037,0.006,4,12),basic(0xD8D0C0),[-0.05-i*0.05,-0.005-i*0.018,0],[1,1,1],[0,PI/2,0.35],0);
  part(m,SPH,K,[0.03,0.02,0],[0.05,0.045,0.045],[0,0,0],0.006);part(m,SPH,K,[0.1,0.03,0],[0.032,0.032,0.032],[0,0,0],0.005);
  for(const s of [-1,1])part(m,SPH,basic(0xC02030),[0.115,0.045,s*0.02],[0.014,0.014,0.014],[0,0,0],0);
  part(m,cap(0.005,0.13),K,[0.18,-0.03,0],[1,1,1],[0,0,PI/2+0.5],0);
  for(let i=0;i<3;i++)for(const s of [-1,1]){const l=new THREE.Group();l.position.set(0.04-i*0.03,0,s*0.03);m.add(l);l.rotation.set(s*0.9,0,(i-1)*0.5);part(l,cap(0.004,0.16),K,[0,-0.09,0],[1,1,1],[0,0,0],0)}
  const wings=[];for(const s of [-1,1]){const w=new THREE.Group();w.position.set(0.0,0.06,s*0.02);m.add(w);const pl=new THREE.Mesh(new THREE.CircleGeometry(0.1,16),WM);pl.scale.set(1.0,0.32,1);pl.position.set(-0.07,0,s*0.0);pl.rotation.x=PI/2;w.add(pl);wings.push({w,s})}
  return {m,wings,flap(t){for(const {w,s} of wings)w.rotation.x=s*(0.4+0.5*Math.sin(t*90+s))}}}
const hero=mkMosq();
const swarm=[];for(let i=0;i<46;i++){const q=mkMosq();q.m.scale.setScalar(0.55+hash(i*3.3)*0.3);SW.S.add(q.m);swarm.push(q)}
function swarmAt(t,cx,cy,cz,n,R=1.2){swarm.forEach((q,i)=>{q.m.visible=i<n;if(i>=n)return;const a=t*(1.6+hash(i)*1.4)*(i%2?1:-1)+hash(i*7)*6.3,rr=R*(0.55+hash(i*5)*0.6),yy=cy+(hash(i*9)-0.5)*1.6+0.12*Math.sin(t*3+i);
  q.m.position.set(cx+Math.cos(a)*rr,yy,cz+Math.sin(a)*rr*0.8);q.m.rotation.y=-a+(i%2?0:PI);q.flap(t+i)})}
// ---------- 2D ----------
function mosq2D(x,y,s,t,fillK){g.save();g.translate(x,y);g.scale(s,s);g.lineCap='round';g.lineJoin='round';
  for(let i=0;i<3;i++){g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(-10+i*30,10);g.lineTo(-60+i*55,90);g.lineTo(-80+i*70,150);g.stroke()}
  const fl=Math.sin(t*60);g.fillStyle='rgba(220,240,255,0.7)';g.strokeStyle='#111';g.lineWidth=5;g.save();g.rotate(-0.4+0.25*fl);g.beginPath();g.ellipse(-90,-60,120,34,0.1,0,7);g.fill();g.stroke();g.restore();
  g.fillStyle='#3A322C';g.beginPath();g.ellipse(-130,30,120,40,-0.35,0,7);g.fill();g.stroke();
  g.save();g.beginPath();g.ellipse(-130,30,112,33,-0.35,0,7);g.clip();g.fillStyle='#E8323C';g.fillRect(-260,40-fillK*110,260,200);g.restore();
  g.strokeStyle='#D8D0C0';g.lineWidth=5;for(let i=0;i<5;i++){g.beginPath();g.arc(-60-i*40,10+i*16,36,1.1,2.3);g.stroke()}
  g.fillStyle='#2A2622';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.ellipse(10,-6,52,44,0,0,7);g.fill();g.stroke();g.beginPath();g.arc(70,-14,30,0,7);g.fill();g.stroke();
  g.fillStyle='#C02030';g.beginPath();g.arc(82,-24,11,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(92,-4);g.lineTo(150,140);g.stroke();
  g.restore()}
function drop(x,y,s,c=RED){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.moveTo(0,-40);g.quadraticCurveTo(30,0,26,14);g.arc(0,14,26,0,PI);g.quadraticCurveTo(-30,0,0,-40);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,0.6)';g.beginPath();g.ellipse(-8,8,6,10,0.3,0,7);g.fill();g.restore()}
function jug(x,y,s,k){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(255,255,255,0.25)';g.strokeStyle='#111';g.lineWidth=9;rr(-110,-150,220,300,40);g.fill();
  g.save();rr(-104,-144,208,288,36);g.clip();const lv=lerp(-120,150,k);g.fillStyle='#C8202E';g.fillRect(-120,lv,240,320);g.fillStyle='#FF4A5A';g.fillRect(-120,lv,240,14);g.restore();
  rr(-110,-150,220,300,40);g.stroke();g.fillStyle='#ddd';rr(-50,-190,100,44,10);g.fill();g.stroke();txt('5 L',0,-60,64,{fill:'#fff',sw:12});txt('BLOOD',0,0,40,{fill:'#fff',sw:9});g.restore()}
function germ(x,y,s,t,c){g.save();g.translate(x,y);g.scale(s,s);g.rotate(Math.sin(t*2+x)*0.2);g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=7;g.beginPath();for(let i=0;i<=40;i++){const a=i/40*PI*2,rr2=70+10*Math.sin(a*8+t*4);g.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2)}g.fill();g.stroke();
  for(let i=0;i<8;i++){const a=i/8*PI*2;g.beginPath();g.moveTo(Math.cos(a)*78,Math.sin(a)*78);g.lineTo(Math.cos(a)*100,Math.sin(a)*100);g.stroke();g.fillStyle='#111';g.beginPath();g.arc(Math.cos(a)*102,Math.sin(a)*102,8,0,7);g.fill();g.fillStyle=c}
  g.fillStyle='#fff';for(const s2 of [-1,1]){g.beginPath();g.arc(s2*24,-10,16,0,7);g.fill();g.stroke()}g.fillStyle='#111';for(const s2 of [-1,1]){g.beginPath();g.arc(s2*22,-6,7,0,7);g.fill()}
  g.lineWidth=7;g.beginPath();g.moveTo(-26,30);g.quadraticCurveTo(0,14,26,30);g.stroke();g.restore()}
function sprayCloud(x,y,t,a){if(a<=0)return;g.save();for(let i=0;i<22;i++){const p=((t*1.8+i/22)%1);g.globalAlpha=a*(1-p)*0.75;g.fillStyle='#E9FBFF';g.beginPath();g.arc(x+p*260+(hash(i)-0.5)*60*p,y-p*80+(hash(i*3)-0.5)*160*p,14+p*46,0,7);g.fill()}g.restore()}
function buzzLines(x,y,t,a=1){g.save();g.globalAlpha=a;g.strokeStyle='#111';g.lineWidth=6;g.lineCap='round';for(let i=0;i<3;i++){g.beginPath();for(let j=0;j<12;j++)g.lineTo(x-40+j*8,y+i*18+6*Math.sin(j*1.5+t*30));g.stroke()}g.restore()}
function counter(v,x,y,col){g.save();g.translate(x,y);panel(0,0,760,170,'rgba(10,12,25,0.9)',col,40);txt(Math.round(v).toLocaleString('en-US'),0,-6,104,{fill:col,sw:18});g.restore();txt('BITES',x,y+122,52,{fill:'#fff',sw:11})}
// ---------- opening: dusk swamp dock, mosquitoes circle ----------
const O0=[2.6,2.4,11.4],OL=[0,1.75,1.2];
function openShot(tt){putGuy(SW.S,0,0.51,1.2,0.12);const sw=Math.sin(tt*5.5);
  P(tt,{expr:tt<2.6?'confused':'angry',mouth:tt<2.6?'o':'teeth',mouthSize:0.6,teethGap:0.4,armL:[1.2+0.5*sw,0.6],armR:[1.2-0.5*sw,-0.6],bendL:1.1+0.3*sw,bendR:1.1-0.3*sw,curlL:0.2,curlR:0.2,headYaw:0.35*Math.sin(tt*2.3),jump:0.02*Math.abs(Math.sin(tt*4))});
  swarmAt(tt,0,1.9,1.2,14,0.95);hero.m.visible=false;
  SW.shot(mix(O0,[2.2,2.3,10.4],ease(seg(tt,0,CU.c1))),OL);
  const hd=pr(SW.cam,0,2.6,1.2);buzzLines(hd[0]+190,hd[1]-60,tt,0.9)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();hero.m.visible=true;guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);hero.m.visible=false;swarm.forEach(q=>q.m.visible=false);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('HOW MANY',W/2,190,70,{sw:14});txt('MOSQUITO BITES',W/2,300,112,{fill:'#FF5A5A',sw:24});txt('TO DRAIN YOU?',W/2,410,80,{fill:YEL,sw:16});txt('(GTA 6 SWAMPS)',W/2,500,50,{fill:GRN,sw:11});g.restore();
    comic('BZZZZ',W*0.24,1080,104,t,1.3,{life:1.0,rot:-0.12,fill:YEL});comic('SLAP!',W*0.74,1000,110,t,3.1,{life:0.7,rot:0.12,fill:'#FF5A5A'})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(SW.S,0,0.51,1.2,-0.35);
    P(t,{expr:u<1.0?'shocked':'confused',wide:u<1.0,reachL:[0.5,1.5,0.62],poleL:[1,-0.6,0],curlL:0.4,armR:[0.5,-0.3],bendR:1.4,curlR:0.6,headPitch:0.35,headYaw:0.35});
    props.mq.visible=true;hero.m.visible=true;hero.flap(t);
    SW.shot(mix([-3.6,3.0,9.4],[-3.2,2.9,8.6],ease(seg(u,0,2.4))),[0.2,1.25,1.2],0);flash(t,CU.c1,0.15);
    const s=pop(t,CU.c1+0.1);g.save();g.translate(W*0.5,1170);g.scale(s*0.62,s*0.62);panel(0,0,860,520,'rgba(10,20,15,0.92)',GRN,40);g.save();g.beginPath();rr(-420,-250,840,500,36);g.clip();
    g.fillStyle='#FFCC2E';g.fillRect(-430,140,860,140);g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-430,140);g.lineTo(430,140);g.stroke();mosq2D(-30,-30,1.05,t,seg(u,0.4,2.0));g.restore();g.restore();
    const k=seg(u,0.4,2.0);if(k>0&&k<1){drop(W*0.5+93*s,1170+80-k*74,0.34*s)}
    txt('1 BITE =',W/2,180,76,{sw:15});txt('1 TINY DROP',W/2,280,100,{fill:'#FF5A5A',sw:20});comic('SLURP',W*0.78,800,90,t,CU.c1+0.7,{life:0.9,rot:0.12,fill:PINK})}
  else if(t<CU.c3){const u=t-CU.c2;putGuy(SW.S,0,0.51,1.2,0);const sh=Math.sin(t*16);
    P(t,{expr:u<2.5?'scared':'panic',wide:true,armL:[2.4+0.3*sh,0.5],armR:[2.4-0.3*sh,-0.5],bendL:0.7,bendR:0.7,curlL:0,curlR:0,jump:0.04*Math.abs(sh),headYaw:0.2*Math.sin(t*9)});
    swarmAt(t,0,1.7,1.2,Math.round(lerp(10,46,ease(seg(u,0,3.0)))),lerp(0.8,1.35,seg(u,0,3)));
    SW.shot(mix([0,4.4,15.5],[0,3.0,11.6],ease(seg(u,0,4.3))),[0,1.75,1.0],0);flash(t,CU.c2,0.15);
    const k=ease(seg(u,0.3,3.4));jug(W*0.2,720,0.8*pop(t,CU.c2+0.1),k);
    counter(lerp(0,1200000,k),W*0.5,300,'#FF5A5A');
    if(u>3.4){const s=pop(t,CU.c2+3.4);g.save();g.translate(W*0.78,700);g.scale(s,s);txt('1.2',0,-50,130,{fill:YEL,sw:24});txt('MILLION',0,60,70,{fill:YEL,sw:15});g.restore()}
    comic('BZZZZZZZZ',W*0.62,1180,84,t,CU.c2+1.2,{life:1.2,rot:-0.08,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(SW.S,0.6,0.51,0.6,-0.4);
    P(t,{...SIT,expr:u<1.1?'sad':'scared',mouth:u<1.1?'o':'teeth',mouthSize:0.5,teethGap:0.6,reachL:[0.32,0.95,0.42],reachR:[-0.32,0.95,0.42],curlL:0.8,curlR:0.8,headPitch:0.15,headRoll:0.06*Math.sin(t*3)});
    swarmAt(t,0.6,1.9,0.6,8,0.9);
    SW.shot(mix([5.4,2.0,8.6],[4.8,1.9,7.8],ease(seg(u,0,2.3))),[0.6,1.55,0.6],0);flash(t,CU.c3,0.15);
    txt('THE REAL DANGER:',W/2,300,72,{fill:'#fff',sw:15});txt('GERMS',W/2,410,140,{fill:GRN,sw:26});
    const gs=[[0.22,680,'#7CE08A'],[0.78,620,'#C08CFF'],[0.8,980,'#FF9A5A']];gs.forEach(([x,y,c],i)=>{const s=pop(t,CU.c3+0.2+i*0.25)*0.8;if(s>0)germ(W*x,y+10*Math.sin(t*3+i),s,t,c)});
    comic('ACHOO!',W*0.25,1020,96,t,CU.c3+1.3,{life:0.8,rot:-0.1,fill:YEL})}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(SW.S,0,0.51,1.2,0.3);props.can.visible=true;
    const sprayOn=u>0.25;P(t,{expr:u<1.1?'determined':'smug',mouth:u<1.1?'smile':'grin',reachR:[-0.55,1.12,0.5],poleR:[-1,-0.5,0],curlR:0.9,armL:[0.45,0.3],bendL:1.3,curlL:0.5,headYaw:-0.2});
    swarmAt(t,0,1.8,1.2,12,lerp(1.0,2.4,ease(seg(u,0.3,1.6))));
    SW.shot(mix([-2.6,2.5,10.0],[-2.2,2.4,9.0],ease(seg(u,0,2.3))),[0,1.7,1.1],0);flash(t,CU.c4,0.15);
    const cp=pr(SW.cam,0.62,1.3+0.51,1.75);sprayCloud(cp[0],cp[1],t,sprayOn?1:0);
    pill('✓  REPELLENT',W/2,300,62,GRN,'#111',t,CU.c4+0.05,CU.c5);pill('✓  LONG SLEEVES',W/2,410,62,CYAN,'#111',t,CU.c4+1.0,CU.c5);
    comic('BONK!',W*0.22,880,96,t,CU.c4+0.8,{life:0.6,rot:-0.15,fill:YEL});comic('NOPE!',W*0.8,960,96,t,CU.c4+1.4,{life:0.7,rot:0.12,fill:'#FF5A5A'})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
mkProp('can',p=>{p.position.set(-0.55,1.05,0.5);p.rotation.z=-0.5;part(p,new THREE.CylinderGeometry(0.06,0.06,0.26,16),toon(0xFF8A3D),[0,0.04,0],[1,1,1],[0,0,0],0.008);part(p,new THREE.CylinderGeometry(0.062,0.062,0.07,16),toon(0x3FA9F5),[0,0.06,0],[1,1,1],[0,0,0],0);part(p,new THREE.CylinderGeometry(0.035,0.05,0.06,12),toon(0xEEEEEE),[0,0.2,0],[1,1,1],[0,0,0],0.006);part(p,new THREE.BoxGeometry(0.03,0.03,0.03),toon(0x222222),[0.03,0.23,0])});
mkProp('mq',p=>{p.position.set(0.48,1.38,0.62);p.add(hero.m);hero.m.scale.setScalar(1.1);hero.m.rotation.set(0,-1.2,0.3)});
