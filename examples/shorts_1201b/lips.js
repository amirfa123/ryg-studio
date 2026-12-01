// ===== Why do your lips get chapped in winter? (body/everyday) =====
const TT=18.85;
const CU={c1:2.42,c2:5.65,c3:7.75,c4:9.2,c5:11.68,c6:15.45,c7:17.1};
guy.outfit({beanie:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const TONGUE=part(guy.head,SPH,toon(0xFF6F8E),[0,-0.215,0.25],[0.055,0.03,0.06],[0.3,0,0],0.004);TONGUE.visible=false;
const BALM=new THREE.Group();guy.up.add(BALM);part(BALM,new THREE.CylinderGeometry(0.035,0.035,0.2,16),toon(0x5BE37A),[0,0,0],[1,1,1],[0,0,0],0.004);part(BALM,new THREE.CylinderGeometry(0.03,0.03,0.05,16),toon(0xFFB0C4),[0,0.12,0],[1,1,1],[0,0,0],0.003);BALM.visible=false;
function mouthW(){holder.updateMatrixWorld(true);return guy.head.localToWorld(new THREE.Vector3(0,-0.2,0.27))}
// ---------- snowy yard ----------
const Y={S:new THREE.Scene()};lights(Y.S);Y.cam=new THREE.PerspectiveCamera(32,W/H,0.1,300);
{const S=Y.S;part(S,new THREE.PlaneGeometry(200,200),toon(0xEAF2FA),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<40;i++)part(S,SPH,toon(0xF7FBFF),[(hash(i)-0.5)*40,0,-2-hash(i*3)*20],[1+hash(i*5)*2,0.35,1+hash(i*7)],[0,0,0],0.01);
  const pine=(x,z,s)=>{const p=new THREE.Group();p.position.set(x,0,z);p.scale.setScalar(s);S.add(p);part(p,cap(0.12,0.8),toon(0x7A4E2A),[0,0.4,0]);for(let k=0;k<3;k++){part(p,new THREE.ConeGeometry(0.9-k*0.22,1.0,10),toon(0x2E7D4F),[0,1.0+k*0.6,0],[1,1,1],[0,0,0],0.01);part(p,new THREE.ConeGeometry(0.5-k*0.12,0.4,10),toon(0xFFFFFF),[0,1.35+k*0.6,0],[1,1,1],[0,0,0],0)}};
  for(let i=-6;i<=6;i++)pine(i*3.2+hash(i)*1.2,-6-hash(i*9)*5,1.2+hash(i*2)*0.8);
  // house
  const h=new THREE.Group();h.position.set(-3.5,0,-11);S.add(h);part(h,new THREE.BoxGeometry(6,3.6,4),toon(0xD9574A),[0,1.8,0],[1,1,1],[0,0,0],0.02);part(h,new THREE.ConeGeometry(4.6,2.2,4),toon(0xFFFFFF),[0,4.7,0],[1,1,1],[0,PI/4,0],0.01);for(const x of [-1.6,1.6])part(h,new THREE.BoxGeometry(1.0,1.0,0.1),basic(0xFFE08A),[x,2.0,2.02],[1,1,1],[0,0,0],0);part(h,new THREE.BoxGeometry(1.0,1.8,0.1),toon(0x5A3B24),[0,0.9,2.02],[1,1,1],[0,0,0],0);
  // snowman (original)
  const sm=new THREE.Group();sm.position.set(2.4,0,-2.2);S.add(sm);const SW=toon(0xFFFFFF);part(sm,SPH,SW,[0,0.55,0],[0.6,0.55,0.6],[0,0,0],0.01);part(sm,SPH,SW,[0,1.35,0],[0.42,0.4,0.42],[0,0,0],0.01);part(sm,SPH,SW,[0,1.98,0],[0.3,0.29,0.3],[0,0,0],0.01);
  part(sm,new THREE.ConeGeometry(0.06,0.32,10),toon(0xFF7A1A),[0,1.98,0.42],[1,1,1],[PI/2,0,0],0);for(const s of [-1,1])part(sm,SPH,basic(0x111111),[s*0.1,2.05,0.26],[0.04,0.04,0.03],[0,0,0],0);part(sm,new THREE.TorusGeometry(0.33,0.07,8,20),toon(0x2F6BFF),[0,1.72,0],[1,1,1],[PI/2,0,0],0.004);
  for(const s of [-1,1])part(sm,cap(0.03,0.7),toon(0x7A4E2A),[s*0.6,1.5,0],[1,1,1],[0,0,s*1.0]);
  // fence
  for(let i=-30;i<30;i++)part(S,new THREE.BoxGeometry(0.14,0.9,0.08),toon(0x9C6B3E),[i*0.6,0.45,-4.2],[1,1,1],[0,0,0],0.004);part(S,new THREE.BoxGeometry(36,0.08,0.05),toon(0xF4F8FF),[0,0.92,-4.2],[1,1,1],[0,0,0],0);}
function yShot(p,l,bgk='linear-gradient(#8CBDEB,#DDEEFF 70%,#F4F9FF)'){Y.cam.position.set(...p);Y.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(Y.S,Y.cam)}
// ---------- cozy room with heater ----------
const R={S:new THREE.Scene()};lights(R.S);R.cam=new THREE.PerspectiveCamera(32,W/H,0.1,100);
const HEAT=[];
{const S=R.S;part(S,new THREE.PlaneGeometry(30,30),toon(0x9C6B3E),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(30,10),toon(0xE89A6B),[0,5,-2.2],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(30,10),toon(0xD9895C),[-4.5,5,0],[1,1,1],[0,PI/2,0],0);
  part(S,new THREE.CircleGeometry(2.0,40),toon(0x7FD3C8),[0,0.01,0.6],[1.5,1,1],[-PI/2,0,0],0);
  // window w/ snow
  const wt=canvasTex(512,384);{const c=wt.ctx;const gr=c.createLinearGradient(0,0,0,384);gr.addColorStop(0,'#5A86C8');gr.addColorStop(1,'#CFE3F7');c.fillStyle=gr;c.fillRect(0,0,512,384);c.fillStyle='#fff';c.fillRect(0,300,512,84);for(let i=0;i<60;i++){c.beginPath();c.arc(hash(i)*512,hash(i*3)*300,3+hash(i*5)*4,0,7);c.fill()}c.fillStyle='#2E7D4F';for(let k=0;k<4;k++){c.beginPath();c.moveTo(60+k*120,300);c.lineTo(100+k*120,150);c.lineTo(140+k*120,300);c.fill()}wt.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(2.4,1.8),new THREE.MeshBasicMaterial({map:wt.tx}),[-1.6,2.6,-2.18],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(2.6,0.12,0.15),toon(0xF4EBD9),[-1.6,1.65,-2.1],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.08,1.8,0.1),toon(0xF4EBD9),[-1.6,2.6,-2.15],[1,1,1],[0,0,0],0);
  // couch (seat top ~0.52)
  const CM=toon(0x3F7BD6),CM2=toon(0x2F5FB0);const c=new THREE.Group();c.position.set(-0.4,0,-0.6);S.add(c);part(c,new THREE.BoxGeometry(2.6,0.4,1.0),CM2,[0,0.2,0],[1,1,1],[0,0,0],0.015);part(c,new THREE.BoxGeometry(2.4,0.14,0.9),CM,[0,0.46,0.02],[1,1,1],[0,0,0],0.015);part(c,new THREE.BoxGeometry(2.6,0.9,0.3),CM,[0,0.85,-0.42],[1,1,1],[0,0,0],0.015);for(const s of [-1,1])part(c,new THREE.BoxGeometry(0.3,0.7,1.0),CM2,[s*1.3,0.5,0],[1,1,1],[0,0,0],0.015);
  part(c,new THREE.BoxGeometry(0.6,0.5,0.18),toon(0xFFC531),[-0.8,0.75,-0.2],[1,1,1],[0.15,0.2,0],0.03);
  // space heater (original)
  const ht=new THREE.Group();ht.position.set(1.0,0,0.5);ht.rotation.y=-0.35;S.add(ht);part(ht,new THREE.BoxGeometry(0.8,1.0,0.35),toon(0xEDEDF2),[0,0.55,0],[1,1,1],[0,0,0],0.03);part(ht,new THREE.BoxGeometry(0.9,0.06,0.45),toon(0x555566),[0,0.04,0],[1,1,1],[0,0,0],0.01);
  for(let k=0;k<5;k++){const m=basic(0xFF6A1F);HEAT.push(m);part(ht,new THREE.BoxGeometry(0.6,0.06,0.02),m,[0,0.3+k*0.12,0.18],[1,1,1],[0,0,0],0)}
  part(ht,SPH,basic(0xFF2A2A),[0.3,0.95,0.18],[0.03,0.03,0.01],[0,0,0],0);
  // lamp + plant
  const lp=new THREE.Group();lp.position.set(-2.4,0,-1.2);S.add(lp);part(lp,cap(0.04,1.7),toon(0x2A2A35),[0,0.9,0]);part(lp,new THREE.CylinderGeometry(0.25,0.4,0.45,20,1,true),basic(0xFFE7A0,{side:THREE.DoubleSide}),[0,1.95,0],[1,1,1],[0,0,0],0);
  const pl=new THREE.Group();pl.position.set(2.6,0,-1.4);S.add(pl);part(pl,new THREE.CylinderGeometry(0.3,0.24,0.5,16),toon(0x2E9E5B),[0,0.25,0],[1,1,1],[0,0,0],0.01);for(let k=0;k<7;k++)part(pl,SPH,toon(k%2?0x2E7D4F:0x3DBA6A),[Math.cos(k)*0.2,0.8+0.15*(k%3),Math.sin(k)*0.2],[0.2,0.4,0.1],[0.3*Math.cos(k),k,0.3*Math.sin(k)],0.006)}
function rShot(p,l,bgk='room'){R.cam.position.set(...p);R.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(R.S,R.cam)}
// ---------- 2D ----------
function snowfall(t,a=1,wind=0){g.save();g.globalAlpha=a;g.fillStyle='#fff';for(let i=0;i<90;i++){const x=((hash(i*3.1)*W+Math.sin(t*1.3+i)*30+t*wind)%W+W)%W,y=(((hash(i*7.7)*H+t*(120+hash(i)*120))%H)+H)%H;g.beginPath();g.arc(x,y,3+hash(i*2)*6,0,7);g.fill()}g.restore()}
function windStreaks(t,a){g.save();g.globalAlpha=a;g.strokeStyle='rgba(255,255,255,0.85)';g.lineWidth=8;g.lineCap='round';for(let i=0;i<14;i++){const y=200+hash(i*4)*1100,x=((t*1400+hash(i)*W*2)%(W*1.6))-300;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+120,y-20,x+200,y+20,x+320,y);g.stroke()}g.restore()}
function drop(x,y,s,a=1,col='#5EC8FF'){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.moveTo(0,-22);g.bezierCurveTo(14,-4,16,6,0,14);g.bezierCurveTo(-16,6,-14,-4,0,-22);g.fill();g.stroke();g.restore()}
function lips2D(x,y,s,crack,shine=0){g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.strokeStyle='#111';g.lineWidth=7;g.fillStyle=crack>0.5?'#D9727A':'#F08A9A';
  g.beginPath();g.moveTo(-150,0);g.bezierCurveTo(-90,-70,-30,-60,0,-35);g.bezierCurveTo(30,-60,90,-70,150,0);g.bezierCurveTo(60,8,-60,8,-150,0);g.fill();g.stroke();
  g.beginPath();g.moveTo(-150,0);g.bezierCurveTo(-60,10,60,10,150,0);g.bezierCurveTo(100,80,-100,80,-150,0);g.fill();g.stroke();
  if(crack>0){g.strokeStyle=`rgba(120,30,40,${crack})`;g.lineWidth=5;for(const [cx,cy,d] of [[-90,-28,1],[-40,-30,-1],[30,-32,1],[85,-26,-1],[-70,30,1],[-10,38,-1],[50,34,1],[100,22,-1]]){g.beginPath();g.moveTo(cx,cy-14);g.lineTo(cx+6*d,cy-4);g.lineTo(cx-4*d,cy+6);g.lineTo(cx+5*d,cy+16);g.stroke()}
    g.fillStyle=`rgba(255,255,255,${0.8*crack})`;for(let i=0;i<10;i++){g.beginPath();g.ellipse(-120+i*26,(i%2?24:-22),9,5,i,0,7);g.fill()}}
  if(shine>0){g.globalAlpha=shine;g.fillStyle='#fff';g.beginPath();g.ellipse(-50,-30,40,10,-0.2,0,7);g.fill();g.beginPath();g.ellipse(50,40,50,10,0.1,0,7);g.fill()}g.restore()}
function magnifier(x,y,R,fn){g.save();g.beginPath();g.arc(x,y,R,0,7);g.fillStyle='#FFE3D6';g.fill();g.clip();fn();g.restore();g.save();g.strokeStyle='#111';g.lineWidth=26;g.beginPath();g.arc(x,y,R,0,7);g.stroke();g.strokeStyle='#C9C9D6';g.lineWidth=14;g.stroke();g.lineCap='round';g.strokeStyle='#5A3B24';g.lineWidth=36;g.beginPath();g.moveTo(x+R*0.72,y+R*0.72);g.lineTo(x+R*1.15,y+R*1.15);g.stroke();g.restore()}
function skinPanel(x,y,t,k){g.save();g.translate(x,y);panel(0,0,960,520,'rgba(10,12,30,0.92)','#FFD23F',40);
  for(const [cx,lab,thick,oil] of [[-235,'SKIN',1,true],[235,'LIPS',0.32,false]]){g.save();g.translate(cx,30);
    const top=-110;const lay=thick*190;const n=thick===1?8:3;for(let i=0;i<n;i++){g.fillStyle=i%2?'#F7C6A8':'#EFB492';g.fillRect(-190,top+i*lay/n,380,lay/n+1)}
    g.fillStyle='#E88A8A';g.fillRect(-190,top+lay,380,200-lay+60);g.strokeStyle='#111';g.lineWidth=5;g.strokeRect(-190,top,380,260);
    if(oil){for(let i=0;i<3;i++){const ox=-120+i*120,oy=top+lay+60;g.fillStyle='#FFD23F';g.beginPath();g.arc(ox,oy,28*easeOut(k),0,7);g.fill();g.stroke();g.strokeStyle='#FFD23F';g.lineWidth=6;g.beginPath();g.moveTo(ox,oy-28);g.lineTo(ox,top);g.stroke();g.strokeStyle='#111';g.lineWidth=5}
      txt('OIL GLANDS',0,top+300,40,{fill:'#FFD23F',sw:10})}
    else{txt('NO OIL',0,top+300,40,{fill:'#FF4A4A',sw:10});if(k>0.6)cross(0,top+170,1.1)}
    txt(lab,0,top-50,62,{fill:oil?'#fff':'#FF8FB1',sw:12});g.restore()}g.restore()}
function layersPanel(x,y,k){g.save();g.translate(x,y);panel(0,0,900,420,'rgba(10,12,30,0.92)','#FF8FB1',40);
  txt('SKIN LAYERS',0,-160,52,{sw:12});
  const n1=Math.round(16*easeOut(seg(k,0,0.6))),n2=Math.round(4*easeOut(seg(k,0.4,0.9)));
  txt('FACE',-300,-60,50,{align:'left',sw:10});for(let i=0;i<n1;i++){g.fillStyle=i%2?'#F7C6A8':'#EFB492';rr(-120+i*30,-90,26,60,6);g.fill()}txt('UP TO 16',300,-10,40,{fill:'#FFD23F',sw:8,align:'right'});
  txt('LIPS',-300,80,50,{align:'left',sw:10,fill:'#FF8FB1'});for(let i=0;i<n2;i++){g.fillStyle='#FF8FB1';rr(-120+i*30,50,26,60,6);g.fill()}txt('3 TO 5',300,130,40,{fill:'#FF8FB1',sw:8,align:'right'});g.restore()}
function humidity(x,y,f){g.save();g.translate(x,y);panel(0,0,300,460,'rgba(10,12,30,0.9)','#5EC8FF',36);txt('AIR',0,-185,44,{fill:'#5EC8FF',sw:10});txt('MOISTURE',0,-140,34,{sw:8});
  g.fillStyle='#222';rr(-50,-110,100,300,24);g.fill();g.fillStyle=f<0.35?'#FF8A3D':'#5EC8FF';rr(-50,190-300*f,100,300*f,24);g.fill();g.strokeStyle='#fff';g.lineWidth=6;rr(-50,-110,100,300,24);g.stroke();g.restore()}
// ---------- poses ----------
const P0=[1.0,1.95,5.4],L0=[0.1,1.45,0];
function openPose(tt){const sw=Math.sin(tt*2*PI/(TT/6));TONGUE.visible=false;BALM.visible=false;
  putGuy(Y.S,0,0,0,0.15);P(tt,{expr:'sad',reachR:[-0.06,1.62,0.36],curlR:0.6,armL:[0.35,0.2],bendL:0.8,headYaw:0.1*sw,headPitch:-0.05,tilt:0.01*Math.sin(tt*2*PI/(TT/16))})}
window.render=function(t){g.clearRect(0,0,W,H);TONGUE.visible=false;BALM.visible=false;
  if(t<CU.c1){openPose(t);yShot(mix(P0,[0.9,1.9,4.8],ease(seg(t,0.15,CU.c1))),L0);snowfall(t,0.9);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHY DO YOUR LIPS',W/2,200,84,{sw:18});txt('GET CHAPPED',W/2,330,124,{fill:'#FF8FB1',sw:24});txt('IN WINTER?',W/2,470,110,{fill:'#5EC8FF',sw:22});g.restore();
    if(t>0.7){const s=pop(t,0.7);g.save();g.translate(W*0.76,880);g.scale(s,s);magnifier(0,0,150,()=>lips2D(0,0,0.85,1));g.restore()}
    comic('OUCH',W*0.2,820,90,t,1.2,{life:0.9,rot:-0.14,fill:'#FF8FB1'})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(Y.S,0,0,0,0.25);P(t,{expr:'thinking',armR:[2.3,-0.4],bendR:0.9,curlR:0.2,armL:[0.4,0.2],headPitch:-0.15,headYaw:0.2});
    yShot([1.4,2.0,5.6],[0.2,2.3,0]);snowfall(t,0.6);flash(t,CU.c1,0.15);
    const s=pop(t,CU.c1+0.05);g.save();g.translate(W/2,480);g.scale(s,s);skinPanel(0,0,t,seg(u,0.4,1.6));g.restore();
    comic('NO OIL?!',W*0.72,1160,80,t,CU.c1+2.6,{life:0.8,rot:0.1,fill:'#FF4A4A'});pill('LIPS HAVE NO OIL GLANDS',W/2,1640,58,'#FFD23F','#111',t,CU.c1+0.2,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;putGuy(Y.S,-0.2,0,0.6,-0.3);P(t,{expr:'shocked',reachL:[0.14,1.4,0.42],reachR:[-0.14,1.4,0.42],curlL:0.4,curlR:0.4,headPitch:0.05});
    yShot([-2.4,0.9,6.0],[0.2,2.0,0]);snowfall(t,0.7);flash(t,CU.c2,0.15);
    const s=pop(t,CU.c2+0.05);g.save();g.translate(W/2,430);g.scale(s,s);layersPanel(0,0,seg(u,0.2,1.6));g.restore();
    comic('SUPER THIN!',W/2,780,90,t,CU.c2+1.3,{life:0.8,rot:-0.08,fill:'#FF8FB1'});pill('THIN SKIN = DRIES FAST',W/2,1640,60,'#FF8FB1','#111',t,CU.c2+0.2,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;const sh=0.03*Math.sin(t*40);putGuy(Y.S,0.4+sh,0,-0.2,-0.6);P(t,{expr:'scared',reachL:[0.3,1.25,0.35],reachR:[-0.3,1.25,0.35],curlL:1,curlR:1,headYaw:-0.3,jump:0});
    yShot([3.4,1.7,4.2],[0.2,1.5,-0.2]);snowfall(t,1,-900);windStreaks(t,0.9);flash(t,CU.c3,0.15);
    const m=proj(mouthW(),Y.cam);for(let i=0;i<7;i++){const d=((u*1.3+i/7)%1);drop(m[0]-d*700-30,m[1]-40*Math.sin(d*PI*2+i)-d*120,0.9+i%2*0.3,1-d)}
    comic('BRRR!',W*0.72,620,100,t,CU.c3+0.15,{life:1.0,rot:0.12,fill:'#5EC8FF'});
    if(u>0.1){const s=pop(t,CU.c3+0.1);g.save();g.translate(W/2,330);g.scale(s,s);panel(0,0,760,170,'rgba(10,12,30,0.9)','#5EC8FF',44);txt('COLD AIR = DRY AIR',0,6,66,{fill:'#5EC8FF',sw:12});g.restore()}
    pill('MOISTURE FLIES OFF',W/2,1640,62,'#5EC8FF','#111',t,CU.c3+0.3,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(R.S,-0.25,0,-0.45,0.35);P(t,{...SIT,sitY:-0.55,expr:u<1.2?'relieved':'confused',armL:[0.5,0.3],bendL:1.2,armR:[1.2,-0.4],bendR:0.6,curlR:0,headYaw:0.5});
    const hb=0.75+0.25*Math.sin(t*6);HEAT.forEach((m,i)=>m.color.setRGB(1,0.3+0.25*hb*((i%2)?1:0.7),0.08));
    rShot([0.4,1.8,6.8],[0.35,1.0,-0.1]);flash(t,CU.c4,0.15);
    const m=proj(mouthW(),R.cam);const hp=proj(new THREE.Vector3(1.0,0.7,0.6),R.cam);for(let i=0;i<6;i++){const d=((u*0.9+i/6)%1);drop(lerp(m[0],hp[0],d),lerp(m[1],hp[1],d)-Math.sin(d*PI)*120,0.8,1-d*d)}
    humidity(W*0.84,620,lerp(0.75,0.22,ease(seg(u,0.3,2.2))));
    if(u>0.2){const s=pop(t,CU.c4+0.2);g.save();g.translate(W*0.38,300);g.scale(s,s);panel(0,0,620,170,'rgba(10,12,30,0.9)','#FF8A3D',44);txt('HEATER ON',0,-25,66,{fill:'#FF8A3D',sw:12});txt('AIR DRIES OUT',0,50,44,{sw:10});g.restore()}
    comic('DRYYY',W*0.5,560,80,t,CU.c4+1.0,{life:0.8,rot:0.12,fill:'#FF8A3D'});pill('HEATERS DRY THE AIR',W/2,1640,62,'#FF8A3D','#111',t,CU.c4+0.2,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(R.S,-0.25,0,-0.45,0.35);const lick=u<1.9;TONGUE.visible=lick;if(lick)TONGUE.position.x=0.05*Math.sin(t*10);
    P(t,lick?{...SIT,sitY:-0.55,expr:'happy',mouth:'o',mouthSize:0.9,armL:[0.4,0.3],armR:[0.4,-0.3],headYaw:0.25}:{...SIT,sitY:-0.55,expr:u<2.8?'shocked':'sad',armL:[0.4,0.3],reachR:[-0.06,1.62,0.36],curlR:0.6,headYaw:0.25});
    rShot([0.25,1.3,2.3],[-0.25,1.05,-0.4]);flash(t,CU.c5,0.15);
    const m=proj(mouthW(),R.cam);
    if(u>0.5&&u<2.9){for(let i=0;i<5;i++){const d=((u*0.8+i/5)%1);drop(m[0]-160+i*80,m[1]-80-d*260,0.7,1-d,'#BFE8FF')}txt('EVAPORATING...',W/2,m[1]-420,54,{fill:'#BFE8FF',sw:12})}
    if(u>0.15&&u<1.9){comic('LICK',W*0.75,700,90,t,CU.c5+0.15,{life:0.6,rot:0.12,fill:'#FF6F8E'});comic('LICK',W*0.25,760,90,t,CU.c5+0.85,{life:0.6,rot:-0.12,fill:'#FF6F8E'})}
    if(u>2.0){const s=pop(t,CU.c5+2.0);g.save();g.translate(W/2,400);g.scale(s,s);panel(0,0,760,300,'rgba(10,12,30,0.92)','#FF4A4A',40);cross(-250,0,1.8);txt("DON'T",60,-50,80,{fill:'#FF4A4A',sw:14});txt('LICK THEM',60,50,70,{sw:12});g.restore();
      g.save();g.translate(W*0.82,900);g.scale(0.8,0.8);magnifier(0,0,140,()=>lips2D(0,0,0.8,1));g.restore()}
    pill('SPIT DRIES THEM EVEN MORE',W/2,1640,56,'#FF4A4A','#fff',t,CU.c5+1.9,CU.c6)}
  else if(t<CU.c7){const u=t-CU.c6;putGuy(R.S,-0.25,0,-0.45,0.35);BALM.visible=true;const sw=0.05*Math.sin(t*9);BALM.position.set(-0.05+sw,1.62,0.42);BALM.rotation.set(0,0,PI/2);
    P(t,{...SIT,sitY:-0.55,expr:u<0.9?'happy':'relieved',reachR:[-0.15+sw,1.62,0.42],curlR:1,armL:[0.6,0.3],bendL:1.4,mouth:'grin',headYaw:0.25});
    rShot([0.6,1.35,2.6],[-0.25,1.05,-0.4]);flash(t,CU.c6,0.15);
    const s=pop(t,CU.c6+0.1);g.save();g.translate(W/2,430);g.scale(s,s);panel(0,0,860,380,'rgba(10,12,30,0.92)','#5BE37A',40);check(-330,-90,1.0);txt('LIP BALM',40,-90,80,{fill:'#5BE37A',sw:14});
      g.save();g.translate(0,70);g.scale(0.55,0.55);lips2D(0,0,1,0,0.6+0.4*Math.sin(t*6));g.restore();g.restore();
    for(let i=0;i<6;i++){const a=t*3+i;txt('✦',W/2+Math.cos(a)*300,1060+Math.sin(a*1.3)*80,50,{fill:'#FFF6A0',sw:8})}
    pill('BALM ON • NO LICKING',W/2,1640,62,'#5BE37A','#111',t,CU.c6+0.1,CU.c7)}
  else{const tt=t-TT;openPose(tt);yShot(P0,L0);snowfall(tt,0.9);flash(t,CU.c7,0.15)}
  vignette();captions(t)};
