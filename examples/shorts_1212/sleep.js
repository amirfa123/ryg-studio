// ===== What should you do if you can't sleep the night before a big test? (useful scenario) =====
const TT=17.45;
const CU={c1:3.5,c2:5.45,c3:7.35,c4:10.33,c5:12.1,c6:14.35,c7:15.85};
guy.outfit({beanie:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#B59CFF',BLU='#5AA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function L(x,y,z){guy.root.updateMatrixWorld(true);const v=guy.up.worldToLocal(V(x,y,z));return [v.x,v.y,v.z]}
// ---------- night bedroom (mauve) ----------
const BR=(()=>{const S=new THREE.Scene();const hl=new THREE.HemisphereLight(0xC9B8FF,0x3A2240,1.2),dl=new THREE.DirectionalLight(0xFFE2C8,1.5);dl.position.set(3,7,5);S.add(hl,dl);const o={S,hl,dl};
  part(S,new THREE.PlaneGeometry(40,40),toon(0x7A5A8A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.CircleGeometry(1.8,40),toon(0xE58FB8),[1.4,0.01,0.6],[1.5,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(40,10),toon(0x4B2A63),[0,5,-3.2],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(14,10),toon(0x3E2254),[-4.2,5,3],[1,1,1],[0,PI/2,0],0);
  // stars wallpaper dots
  for(let i=0;i<40;i++)part(S,new THREE.CircleGeometry(0.03,6),basic(0x8E6BB0),[-4+hash(i*3)*10,1.2+hash(i*7)*3.6,-3.19],[1,1,1],[0,0,0],0);
  // window
  const wt=canvasTex(512,360);{const c=wt.ctx;const gr=c.createLinearGradient(0,0,0,360);gr.addColorStop(0,'#050720');gr.addColorStop(1,'#3A1E5C');c.fillStyle=gr;c.fillRect(0,0,512,360);c.fillStyle='#FFF4C2';c.beginPath();c.arc(120,90,40,0,7);c.fill();for(let i=0;i<50;i++){c.fillStyle='rgba(255,255,255,'+(0.4+0.6*hash(i))+')';c.fillRect(hash(i*3)*512,hash(i*7)*260,3,3)}wt.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(2.0,1.5),new THREE.MeshBasicMaterial({map:wt.tx}),[1.6,3.1,-3.18],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(2.2,0.12,0.16),toon(0xF2E2F0),[1.6,2.3,-3.1],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.08,1.55,0.1),toon(0xF2E2F0),[1.6,3.1,-3.14],[1,1,1],[0,0,0],0);
  // wall clock
  const ck=canvasTex(256,256);o.clock=ck;part(S,new THREE.CircleGeometry(0.42,40),new THREE.MeshBasicMaterial({map:ck.tx}),[3.3,3.3,-3.18],[1,1,1],[0,0,0],0);part(S,new THREE.TorusGeometry(0.43,0.04,10,40),toon(0x1B1B26),[3.3,3.3,-3.16],[1,1,1],[0,0,0],0);
  // thermostat
  const th=canvasTex(200,200);o.th=th;part(S,new THREE.BoxGeometry(0.5,0.5,0.08),toon(0xF4F4F8),[-0.1,2.0,-3.15],[1,1,1],[0,0,0],0.01);part(S,new THREE.PlaneGeometry(0.42,0.42),new THREE.MeshBasicMaterial({map:th.tx}),[-0.1,2.0,-3.105],[1,1,1],[0,0,0],0);
  // test calendar
  const ct=canvasTex(300,340);{const c=ct.ctx;c.fillStyle='#fff';c.fillRect(0,0,300,340);c.fillStyle='#E23B3B';c.fillRect(0,0,300,70);c.fillStyle='#fff';c.font='900 44px Inter';c.textAlign='center';c.fillText('DEC',150,52);c.fillStyle='#222';c.font='700 30px Inter';for(let i=0;i<20;i++)c.fillText(String(i+1),40+(i%5)*55,115+Math.floor(i/5)*60);c.strokeStyle='#E23B3B';c.lineWidth=8;c.beginPath();c.arc(150,235,30,0,7);c.stroke();c.fillStyle='#E23B3B';c.font='900 34px Inter';c.fillText('TEST!',150,322);ct.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(0.8,0.9),new THREE.MeshBasicMaterial({map:ct.tx}),[5.6,3.0,-3.18],[1,1,1],[0,0,0],0);
  // bed (pillow at wall) x=4.2
  const bd=new THREE.Group();bd.position.set(4.2,0,-1.5);S.add(bd);part(bd,new THREE.BoxGeometry(1.5,0.35,2.8),toon(0x5A3A2A),[0,0.2,0],[1,1,1],[0,0,0],0.012);part(bd,new THREE.BoxGeometry(1.4,0.25,2.7),toon(0xF4F0FA),[0,0.5,0],[1,1,1],[0,0,0],0.02);
  part(bd,new THREE.BoxGeometry(1.6,1.2,0.12),toon(0x5A3A2A),[0,0.6,-1.45],[1,1,1],[0,0,0],0.012);part(bd,new THREE.BoxGeometry(0.9,0.18,0.45),toon(0xFFFFFF),[0,0.72,-1.05],[1,1,1],[0,0,0],0.04);
  o.blanket=part(bd,new THREE.BoxGeometry(1.5,0.08,1.5),toon(0xE85D9A),[0,0.66,0.6],[1,1,1],[0,0,0],0.02);
  // nightstand
  part(S,new THREE.BoxGeometry(0.7,0.7,0.6),toon(0x5A3A2A),[2.95,0.35,-2.5],[1,1,1],[0,0,0],0.01);
  // armchair + floor lamp (left)
  const ch=new THREE.Group();ch.position.set(-1.2,0,-0.4);S.add(ch);const CM=toon(0x3FA89B),CM2=toon(0x2E8A80);part(ch,new THREE.BoxGeometry(1.5,0.5,1.2),CM2,[0,0.25,0],[1,1,1],[0,0,0],0.015);part(ch,new THREE.BoxGeometry(1.3,0.14,1.0),CM,[0,0.56,0.05],[1,1,1],[0,0,0],0.015);part(ch,new THREE.BoxGeometry(1.5,1.2,0.3),CM,[0,0.95,-0.5],[1,1,1],[0,0,0],0.015);for(const s of [-1,1])part(ch,new THREE.BoxGeometry(0.25,0.8,1.2),CM2,[s*0.75,0.6,0],[1,1,1],[0,0,0],0.015);
  const lp=new THREE.Group();lp.position.set(-2.5,0,-1.0);S.add(lp);part(lp,cap(0.04,1.8),toon(0x2A2A35),[0,1.0,0]);o.shade=basic(0xFFC98A,{side:THREE.DoubleSide});part(lp,new THREE.CylinderGeometry(0.25,0.4,0.45,20,1,true),o.shade,[0,2.1,0],[1,1,1],[0,0,0],0);
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,100);o.shot=(p,l,fov=36)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};
  o.dim=k=>{hl.intensity=1.2*k;dl.intensity=1.5*k};return o})();
function clockBR(h,m){const c=BR.clock.ctx;c.fillStyle='#FFF8E8';c.fillRect(0,0,256,256);c.strokeStyle='#222';c.lineCap='round';for(let i=0;i<12;i++){const a=i/12*PI*2;c.lineWidth=8;c.beginPath();c.moveTo(128+Math.sin(a)*100,128-Math.cos(a)*100);c.lineTo(128+Math.sin(a)*115,128-Math.cos(a)*115);c.stroke()}
  const ha=((h%12)+m/60)/12*PI*2,ma=m/60*PI*2;c.lineWidth=14;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.sin(ha)*60,128-Math.cos(ha)*60);c.stroke();c.lineWidth=9;c.strokeStyle='#E23B3B';c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.sin(ma)*95,128-Math.cos(ma)*95);c.stroke();BR.clock.tx.needsUpdate=true}
function thermo(v){const c=BR.th.ctx;c.fillStyle='#1B2233';c.fillRect(0,0,200,200);c.fillStyle=v<=66?'#5AD1FF':'#FF8A3D';c.font='900 84px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText(Math.round(v)+'°',100,100);BR.th.tx.needsUpdate=true}
// phone in right hand
const PH=new THREE.Group();guy.arms.R.userData.hd.add(PH);PH.position.set(0,-0.18,0.05);
part(PH,new THREE.BoxGeometry(0.2,0.36,0.03),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.006);const PHS=basic(0x7FD3FF);part(PH,new THREE.PlaneGeometry(0.17,0.32),PHS,[0,0,0.017],[1,1,1],[0,0,0],0);
// boring book in left hand
const BK=new THREE.Group();guy.arms.L.userData.hd.add(BK);BK.position.set(0,-0.2,0.08);
const BKT=canvasTex(256,320);{const c=BKT.ctx;c.fillStyle='#8A8F99';c.fillRect(0,0,256,320);c.fillStyle='#fff';c.font='900 40px Inter';c.textAlign='center';c.fillText('TAX',128,110);c.fillText('RULES',128,160);c.font='700 30px Inter';c.fillText('VOL. 9',128,230);BKT.tx.needsUpdate=true}
part(BK,new THREE.BoxGeometry(0.42,0.52,0.08),toon(0x8A8F99),[0,0,0],[1,1,1],[0,0,0],0.006);part(BK,new THREE.PlaneGeometry(0.38,0.48),new THREE.MeshBasicMaterial({map:BKT.tx}),[0,0,0.042],[1,1,1],[0,0,0],0);
// ---------- 2D ----------
function step(n,a,b,t,t0,t1,col){if(t<t0||t>t1)return;const k=easeOut(seg(t,t0,t0+0.25))*(1-seg(t,t1-0.15,t1)),s=0.85+0.15*backOut(seg(t,t0,t0+0.3));g.save();g.globalAlpha=k;g.translate(W/2,300);g.scale(s,s);
  panel(0,0,960,230,'rgba(10,12,25,0.92)',col,40);g.fillStyle=col;g.beginPath();g.arc(-380,0,72,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.stroke();txt(String(n),-380,4,96,{fill:'#111',stroke:0});
  txt(a,90,-48,52,{fill:'#fff',sw:0,stroke:0});txt(b,90,38,Math.min(74,1150/b.length),{fill:col,sw:0,stroke:0});g.restore()}
function bigX(x,y,s,t,t0){if(t<t0)return;const k=pop(t,t0,0.25);g.save();g.translate(x,y);g.scale(k*s,k*s);g.rotate(-0.08);cross(0,0,4.2);g.restore()}
function zzz(t,x,y,a=1){for(let i=0;i<3;i++){const k=(t*0.5+i/3)%1;txtA('Z',x+k*90+i*10,y-k*260,60+k*50,a*Math.sin(k*PI),{fill:'#fff',sw:12})}}
function brainAlarm(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);const sh=6*Math.sin(t*40);g.translate(sh,0);g.fillStyle='#FF9AC6';g.strokeStyle='#111';g.lineWidth=18;for(const sx of [-55,55]){g.beginPath();g.ellipse(sx,0,110,95,0,0,7);g.stroke()}for(const sx of [-55,55]){g.beginPath();g.ellipse(sx,0,110,95,0,0,7);g.fill()}
  g.strokeStyle='#C2477E';g.lineWidth=8;g.lineCap='round';for(const [a,b,c,d] of [[-130,-30,-70,10],[-100,40,-35,20],[20,-55,75,-25],[40,30,110,10]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c)/2,b-30,c,d);g.stroke()}
  for(const sx of [-50,50]){g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(sx,-10,30,0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(sx+4*Math.sin(t*20),-10,12,0,7);g.fill()}
  const on=(t*6%1)<0.5;g.fillStyle=on?'#FF2A2A':'#7A1010';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,-130,34,PI,0);g.lineTo(34,-110);g.lineTo(-34,-110);g.closePath();g.fill();g.stroke();
  if(on){g.strokeStyle='#FF2A2A';g.lineWidth=8;for(const a of [-2.4,-1.57,-0.7]){g.beginPath();g.moveTo(Math.cos(a)*55,-125+Math.sin(a)*55);g.lineTo(Math.cos(a)*85,-125+Math.sin(a)*85);g.stroke()}}g.restore()}
function thermoPanel(x,y,s,v){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,300,640,'rgba(255,250,240,0.96)','#111',40);const f=clamp((v-55)/30);
  g.fillStyle='#ddd';rr(-30,-250,60,400,30);g.fill();g.fillStyle=v<=66?'#3FA8FF':'#FF6A3D';rr(-30,150-400*f,60,400*f,30);g.fill();g.beginPath();g.arc(0,200,62,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,200,62,0,7);g.stroke();rr(-30,-250,60,400,30);g.stroke();
  g.restore();txt(Math.round(v)+'°F',x,y-215*s-40,90*s,{fill:v<=66?CYAN:ORG,sw:16})}
function timerRing(x,y,R,f,lab){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,30,0.88)';g.beginPath();g.arc(0,0,R+30,0,7);g.fill();g.strokeStyle='#333A55';g.lineWidth=30;g.beginPath();g.arc(0,0,R,0,7);g.stroke();g.strokeStyle=f>=1?RED:YEL;g.lineCap='round';g.beginPath();g.arc(0,0,R,-PI/2,-PI/2+2*PI*f);g.stroke();g.restore();txt(lab,x,y+6,R*0.55,{fill:'#fff',sw:12})}
function phoneGlow(x,y,a){if(a<=0)return;g.save();const gr=g.createRadialGradient(x,y,10,x,y,520);gr.addColorStop(0,`rgba(120,210,255,${0.55*a})`);gr.addColorStop(1,'rgba(120,210,255,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
// ---------- staging ----------
const O0=[7.4,4.5,1.9],OL=[4.2,0.95,-1.4];
function inBed(t,o={}){putGuy(BR.S,4.2,1.08,-0.35,0);holder.rotation.set(-PI/2,0,0);P(t,o)}
function openShot(tt){clockBR(2,47+(tt*0.6));thermo(74);BR.dim(0.75);setBG('#1A0F2A');const fid=Math.sin(tt*2*PI/1.5);
  inBed(tt,{expr:'scared',wide:true,mouth:'o',mouthSize:0.45,armL:[0.25,0.05],armR:[0.25,0.05],bendL:0.6,bendR:0.6,headYaw:0.12*fid,lookY:0.4});
  BR.shot(mix(O0,[7.0,4.2,1.5],ease(seg(tt,0,CU.c1))),OL,38)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);PH.visible=false;BK.visible=false;BR.blanket.visible=true;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt("CAN'T SLEEP",W/2,230,120,{fill:'#fff',sw:24});txt('THE NIGHT BEFORE',W/2,350,70,{sw:16});txt('A BIG TEST?!',W/2,480,130,{fill:YEL,sw:26});g.restore();
    comic('2:47 AM',W*0.72,1180,90,t,1.2,{life:2.0,rot:0.08,fill:PUR})}
  else if(t<CU.c2){const u=t-CU.c1;clockBR(3,10+u*20);BR.dim(0.45);setBG('#120A20');PH.visible=true;const sw=Math.sin(u*14);
    inBed(t,{expr:u<1.0?'smug':'shocked',wide:u>1.0,mouth:u<1.0?'grin':'o',mouthSize:0.6,reachR:[-0.12,2.05+0.03*sw,0.62],poleR:[-1,0,0],curlR:0.8,twistR:1.6,armL:[0.25,0.05],bendL:0.6});
    BR.shot(mix([6.3,3.5,-0.3],[6.0,3.3,-0.6],ease(seg(u,0,1.9))),[4.2,1.5,-2.3],40);flash(t,CU.c1,0.15);const pp=proj(PH.getWorldPosition(V(0,0,0)),BR.cam);phoneGlow(pp[0],pp[1],1);
    pill('SCROLLING YOUR PHONE?',W/2,300,62,BLU,'#fff',t,CU.c1,CU.c2);for(let i=0;i<4;i++)comic(['SCROLL','SCROLL','LOL','1 MORE'][i],W*(0.2+0.2*i),560+((i%2)*110),56,t,CU.c1+0.25+i*0.35,{life:0.5,rot:(i%2?0.1:-0.1),fill:i%2?CYAN:'#fff'});
    bigX(W*0.5,1500,0.55,t,CU.c1+1.45)}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#C2337A,#2A0820 80%)');putGuy(S.S,0,0,0,0);
    const sh=Math.sin(u*18);P(t,{expr:u<0.9?'confused':'panic',wide:u>0.9,mouth:'o',mouthSize:u<0.9?0.5:1.2,reachL:[0.55,2.35,0.3],reachR:[-0.55,2.35,0.3],poleL:[1,0.2,0],poleR:[-1,0.2,0],curlL:0.4,curlR:0.4,headRoll:0.04*sh,jump:u>0.9?0.012*sh:0});
    S.shot([0,1.7,8.6],[0,2.2,0]);flash(t,CU.c2,0.15);
    if(u<1.0){const k=pop(t,CU.c2+0.05);g.save();g.translate(W/2,640);g.scale(k,k);clockFace(0,0,230,3,(u*900)%60,0.6);g.restore();pill('STARING AT THE CLOCK?',W/2,300,62,PINK,'#fff',t,CU.c2,CU.c2+1.0)}
    else{brainAlarm(W/2,640,1.3*pop(t,CU.c2+1.0),t);pill('BRAIN: WIDE AWAKE!',W/2,300,64,RED,'#fff',t,CU.c2+1.0,CU.c3)}
    comic('TICK TOCK',W*0.24,1120,64,t,CU.c2+0.3,{life:0.6,rot:-0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;clockBR(3,30);BR.dim(0.9);setBG('#1A0F2A');putGuy(BR.S,0.62,0,-2.45,0.15);
    const tv=lerp(74,65,ease(seg(u,0.5,1.9)));thermo(tv);const tw=Math.sin(u*6)*0.06;
    P(t,{expr:u<1.9?'determined':'happy',mouth:u<1.9?'smile':'grin',reachR:L(0.02,2.0+tw,-2.98),poleR:[-1,-0.4,0],curlR:0.7,armL:[0.4,0.2],bendL:1.2,curlL:0.5,headYaw:-0.4,headPitch:-0.05});
    BR.shot(mix([1.2,2.3,2.6],[0.9,2.2,1.9],ease(seg(u,0,3))),[0.2,1.8,-2.6],40);flash(t,CU.c3,0.15);
    step(1,'KEEP YOUR ROOM','COOL — ABOUT 65°F',t,CU.c3,CU.c4,CYAN);thermoPanel(W*0.16,1040,0.7*pop(t,CU.c3+0.25),tv);
    if(u>1.9)for(let i=0;i<8;i++){const k=((u-1.9)*0.5+hash(i))%1;{g.save();g.fillStyle='rgba(223,244,255,0.9)';g.beginPath();g.arc(W*(0.08+0.6*hash(i*5)),600+k*900,10+8*hash(i),0,7);g.fill();g.restore()}}
    comic('AHH, COOL',W*0.3,1350,72,t,CU.c3+2.0,{life:0.8,rot:-0.06,fill:CYAN})}
  else if(t<CU.c5){const u=t-CU.c4;clockBR(3,30+u*8);thermo(65);BR.dim(0.55);setBG('#140B22');
    inBed(t,{expr:u<0.9?'sleepy':'confused',mouth:'o',mouthSize:0.4,armL:[0.25,0.05],armR:[0.9,0.4],bendR:1.6,curlR:0.4,headYaw:-0.3,headRoll:0.1});
    BR.shot([5.6,4.9,0.4],[4.2,1.0,-1.6],40);flash(t,CU.c4,0.15);
    const f=ease(seg(u,0.1,1.5));timerRing(W*0.3,620,170,f,Math.round(f*20)+' MIN');if(u>1.5)comic('STILL AWAKE?!',W/2,960,84,t,CU.c4+1.5,{life:0.5,rot:-0.05,fill:RED})}
  else if(t<CU.c6){const u=t-CU.c5;thermo(65);const dk=lerp(0.9,0.38,ease(seg(u,0.6,1.8)));BR.dim(dk);setBG('#140B22');BK.visible=true;
    putGuy(BR.S,-1.2,0.12,-0.35,0.25);const yawn=seg(u,1.4,1.8)*(1-seg(u,2.0,2.2));
    P(t,{...SIT,expr:u<1.4?'neutral':'sleepy',mouth:'o',mouthSize:0.4+yawn*1.0,reachL:[0.2,1.5,0.62],poleL:[1,-0.4,0],curlL:0.8,twistL:-1.6,armR:[0.4,0.2],bendR:1.5,curlR:0.5,headPitch:0.2+0.05*Math.sin(u*2)});
    BR.shot(mix([1.8,2.6,4.6],[1.2,2.3,3.6],ease(seg(u,0,2.3))),[-1.2,1.4,-0.4],40);flash(t,CU.c5,0.15);
    step(2,'GET UP — DO SOMETHING','BORING IN DIM LIGHT',t,CU.c5,CU.c6,PUR);g.save();g.fillStyle=`rgba(0,0,20,${0.35*(1-dk)})`;g.fillRect(0,0,W,H);g.restore();comic('YAWN...',W*0.7,1200,80,t,CU.c5+1.4,{life:0.8,rot:0.08,fill:'#fff'})}
  else if(t<CU.c7){const u=t-CU.c6;thermo(65);clockBR(4,0);BR.dim(0.4);setBG('#0E0818');const br=Math.sin(t*1.6);
    inBed(t,{expr:'sleepy',blink:true,mouth:'smile',armL:[0.25,0.05],armR:[0.25,0.05],bendL:0.5,bendR:0.5,jump:0.005*br});
    BR.shot(mix([2.0,3.6,1.0],[2.3,3.3,0.5],ease(seg(u,0,1.5))),[4.2,1.0,-1.6],38);flash(t,CU.c6,0.15);
    step(3,'THEN GO BACK','AND TRY AGAIN',t,CU.c6,CU.c7,GRN);zzz(t,W*0.55,1050);comic('ZZZ...',W*0.3,1350,80,t,CU.c6+0.6,{life:0.8,rot:-0.06,fill:PUR})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c7,0.15)}
  vignette();captions(t)};
