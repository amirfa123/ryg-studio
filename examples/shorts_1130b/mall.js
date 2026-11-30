// ===== What would you do if you got locked in a mall overnight? (dramatic scenario) =====
const TT=18.95;
const CU={c1:3.15,c2:5.1,c3:7.5,c4:9.6,c5:11.6,c6:13.75,c7:17.35};
guy.outfit({headphones:1});
// ---------- the mall (one big set along x) ----------
const M={S:new THREE.Scene()};lights(M.S);M.cam=new THREE.PerspectiveCamera(36,W/H,0.1,300);
const ML=M.S.children.filter(c=>c.isLight);const MLI=ML.map(l=>l.intensity);
function signTex(s,bgc,fg,w=512,h=160){const t=canvasTex(w,h);const c=t.ctx;c.fillStyle=bgc;c.fillRect(0,0,w,h);c.fillStyle=fg;c.font=`900 ${h*0.55}px Inter`;c.textAlign='center';c.textBaseline='middle';c.fillText(s,w/2,h/2+4);t.tx.needsUpdate=true;return new THREE.MeshBasicMaterial({map:t.tx})}
{const S=M.S;
  const ft=canvasTex(256,256);{const c=ft.ctx;for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=(x+y)%2?'#E9E4DA':'#CFC6B6';c.fillRect(x*64,y*64,64,64)}ft.tx.wrapS=ft.tx.wrapT=THREE.RepeatWrapping;ft.tx.repeat.set(60,20);ft.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(240,80),tmat(0xffffff,ft.tx),[20,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(240,16),toon(0x5B5F8C),[20,8,-6],[1,1,1],[0,0,0],0);
  // storefronts with shutters + signs
  const names=[['SHOES','#FF3DA6'],['TOYS','#3FF0FF'],['GAMES','#9DFF6B'],['CANDY','#FFE14D'],['TECH','#B59CFF'],['SPORT','#FF8A3D']];
  for(let i=0;i<6;i++){const x=-10+i*4.2;const sf=new THREE.Group();sf.position.set(x,0,-5.9);S.add(sf);
    part(sf,new THREE.BoxGeometry(3.9,3.6,0.3),toon(0x3E4270),[0,1.8,0],[1,1,1],[0,0,0],0.01);
    for(let k=0;k<10;k++)part(sf,new THREE.BoxGeometry(3.3,0.26,0.1),toon(k%2?0xA9AFC2:0x8C93A8),[0,0.2+k*0.3,0.2],[1,1,1],[0,0,0],0);
    part(sf,new THREE.PlaneGeometry(2.8,0.8),signTex(names[i][0],'#141428',names[i][1]),[0,3.4,0.2],[1,1,1],[0,0,0],0)}
  // big atrium plants + bench
  for(const x of [-5.2,5.4]){const p=new THREE.Group();p.position.set(x,0,-3.2);S.add(p);part(p,new THREE.CylinderGeometry(0.55,0.45,0.8,18),toon(0xE0574F),[0,0.4,0],[1,1,1],[0,0,0],0.01);for(let k=0;k<7;k++)part(p,SPH,toon(k%2?0x2E9E5B:0x3DBA6A),[Math.cos(k)*0.35,1.2+0.25*(k%3),Math.sin(k)*0.35],[0.4,0.6,0.25],[0.3*Math.cos(k),k,0.3*Math.sin(k)],0.008)}
  const bench=new THREE.Group();bench.position.set(-2.4,0,-2.6);S.add(bench);part(bench,new THREE.BoxGeometry(2.4,0.12,0.7),toon(0xB07A4A),[0,0.5,0],[1,1,1],[0,0,0],0.01);for(const x of [-1,1])part(bench,new THREE.BoxGeometry(0.12,0.5,0.6),toon(0x3A3A48),[x,0.25,0],[1,1,1],[0,0,0],0);
  // escalator x 9..15, upper floor beyond
  const esc=new THREE.Group();esc.position.set(9,0,-1.5);S.add(esc);M.esc=esc;const ang=Math.atan2(3.6,6);
  for(let k=0;k<20;k++)part(esc,new THREE.BoxGeometry(0.34,0.18,1.4),toon(k%2?0x9AA0AA:0x80868F),[k*0.3+0.15,k*0.18+0.09,0],[1,1,1],[0,0,0],0);
  for(const z of [-0.8]){part(esc,new THREE.BoxGeometry(6.9,0.7,0.12),toon(0xC9D2E0),[3.0,1.9,z],[1,1,1],[0,0,ang],0.01);part(esc,new THREE.BoxGeometry(7.0,0.1,0.16),toon(0x22222C),[3.0,2.35,z],[1,1,1],[0,0,ang],0.01)}
  part(S,new THREE.BoxGeometry(10,0.4,6),toon(0xD8D0C2),[20,3.4,-1.5],[1,1,1],[0,0,0],0.01);
  // food court x 22..32 (ground floor, in front of upper deck)
  M.food=new THREE.Group();M.food.position.set(27,0,2.5);S.add(M.food);
  for(const [x,z] of [[-2.5,0],[0,1.2],[2.5,0],[0,-1.4]]){part(M.food,new THREE.CylinderGeometry(0.6,0.6,0.08,20),toon(0xFFFFFF),[x,0.78,z],[1,1,1],[0,0,0],0.01);part(M.food,cap(0.06,0.7),toon(0x3A3A48),[x,0.4,z]);
    for(const a of [0,PI]){part(M.food,new THREE.CylinderGeometry(0.22,0.22,0.08,14),toon(0xFF6B6B),[x+Math.cos(a)*0.9,0.48,z],[1,1,1],[0,0,0],0.006);part(M.food,cap(0.04,0.4),toon(0x3A3A48),[x+Math.cos(a)*0.9,0.22,z])}
    part(M.food,new THREE.CylinderGeometry(0.3,0.3,0.03,3),toon(0xFFC531),[x,0.84,z],[1,1,1],[0,hash(x+z)*3,0],0.004)}
  const ctr=new THREE.Group();ctr.position.set(27,0,-3.4);S.add(ctr);part(ctr,new THREE.BoxGeometry(6,1.1,1),toon(0xFF8A3D),[0,0.55,0],[1,1,1],[0,0,0],0.01);part(ctr,new THREE.PlaneGeometry(4,1.0),signTex('PIZZA  •  TACOS','#141428','#FFE14D',640,160),[0,2.6,-0.2],[1,1,1],[0,0,0],0);
  for(let k=0;k<5;k++)part(ctr,new THREE.CylinderGeometry(0.28,0.28,0.04,3),toon(0xFFC531),[-2+k,1.13,0.1],[1,1,1],[0,k,0],0.004);
  // mattress store x 40..48
  M.bed=new THREE.Group();M.bed.position.set(44,0,0);S.add(M.bed);
  part(M.bed,new THREE.PlaneGeometry(9,1.0),signTex('DREAMY BEDS','#141428','#B59CFF',640,140),[0,3.6,-5.6],[1,1,1],[0,0,0],0);
  for(const [x,z,c] of [[-2.8,-2.4,0x7FA8FF],[0,0.2,0xFF8FB1],[2.8,-2.4,0x9DFF6B]]){const b=new THREE.Group();b.position.set(x,0,z);M.bed.add(b);part(b,new THREE.BoxGeometry(2.0,0.45,2.8),toon(0x8C5E36),[0,0.22,0],[1,1,1],[0,0,0],0.01);part(b,new THREE.BoxGeometry(1.9,0.35,2.7),toon(0xFFFFFF),[0,0.6,0],[1,1,1],[0,0,0],0.03);part(b,new THREE.BoxGeometry(1.92,0.12,1.8),toon(c),[0,0.8,0.45],[1,1,1],[0,0,0],0.02);part(b,new THREE.BoxGeometry(1.2,0.22,0.5),toon(0xF4F0E8),[0,0.88,-1.0],[1,1,1],[0,0,0],0.05);part(b,new THREE.BoxGeometry(2.0,1.3,0.2),toon(0x6B4426),[0,0.9,-1.45],[1,1,1],[0,0,0],0.02)}
  // alarm beacons + motion sensor + ceiling cams
  M.beacons=[];for(const x of [-6,2,10,20,30,44]){const m=basic(0x661111);M.beacons.push(m);part(S,SPH,m,[x,4.2,-5.7],[0.28,0.22,0.2],[0,0,0],0)}
  M.sensor=new THREE.Group();M.sensor.position.set(27,3.0,-3.85);S.add(M.sensor);part(M.sensor,new THREE.BoxGeometry(0.4,0.3,0.2),toon(0xF4F4F4),[0,0,0],[1,1,1],[0,0,0],0.01);M.sled=basic(0x550000);part(M.sensor,SPH,M.sled,[0,-0.05,0.12],[0.07,0.07,0.04],[0,0,0],0)}
function mood(k,red=0){ML.forEach((l,i)=>{l.intensity=MLI[i]*k;if(l.color)l.color.setRGB(1,1-red*0.6,1-red*0.6)})}
function mShot(p,l,bgk){M.cam.position.set(...p);M.cam.lookAt(...l);setBG(bgk||'linear-gradient(#0C0E2A,#23285C 60%,#3A2E6E)');r.setClearColor(0,0);r.render(M.S,M.cam)}
function beacons(on,t){M.beacons.forEach((b,i)=>b.color.set(on&&((t*3+i*0.3)%1)<0.5?0xFF2A2A:0x661111))}
// ---------- 2D helpers ----------
function darkness(x,y,R,a=0.82){g.save();g.fillStyle=`rgba(4,6,20,${a})`;g.beginPath();g.rect(0,0,W,H);g.arc(x,y,R,0,PI*2,true);g.fill('evenodd');const rg=g.createRadialGradient(x,y,R*0.6,x,y,R);rg.addColorStop(0,'rgba(255,245,190,0.18)');rg.addColorStop(1,'rgba(4,6,20,0.4)');g.fillStyle=rg;g.beginPath();g.arc(x,y,R,0,7);g.fill();g.restore()}
function zzz(x,y,t){for(let k=0;k<3;k++){const p=((t*0.7+k/3)%1);g.save();g.globalAlpha=1-p;txt('Z',x+p*80+k*10,y-p*160,40+k*16+p*20,{fill:'#B59CFF',sw:10});g.restore()}}
function guardSil(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#0A0C1E';g.strokeStyle='#5A7CFF';g.lineWidth=10;g.beginPath();g.arc(0,-150,55,0,7);g.stroke();g.fill();g.fillRect(-70,-205,140,26);g.fillRect(-45,-230,90,40);g.beginPath();g.moveTo(-110,140);g.quadraticCurveTo(-105,-80,0,-85);g.quadraticCurveTo(105,-80,110,140);g.closePath();g.stroke();g.fill();g.fillStyle='#FFD23F';g.beginPath();g.arc(-40,-20,14,0,7);g.fill();g.restore()}
// ---------- poses ----------
const P0=[0.8,2.6,10.2],L0=[0.2,1.75,0];
function openScene(tt){mood(0.55);beacons(false,0);putGuy(M.S,0,0,0.3,0.15);const sw=Math.sin(tt*2*PI/(TT/6));
  guy.pose({armL:[0.35+0.04*sw,0.1],armR:[0.35-0.04*sw,-0.1],mouth:'o',mouthSize:0.5,blink:BLINK(tt),headYaw:0.45*sw,look:0.5*sw,tilt:0.02*sw})}
window.render=function(t){g.clearRect(0,0,W,H);
  if(t<CU.c1){openScene(t);mShot(mix(P0,[0.6,2.5,9.2],ease(seg(t,0.2,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('WHAT WOULD YOU DO',W/2,200,80,{sw:18});txt('IF YOU GOT LOCKED',W/2,315,88,{fill:'#3FF0FF',sw:20});txt('IN A MALL',W/2,450,140,{fill:'#FFD23F',sw:28});txt('OVERNIGHT?',W/2,580,100,{fill:'#FF8FB1',sw:22});g.restore();
    if(t>1.6){const s=pop(t,1.6);g.save();g.translate(W*0.8,840);g.scale(s,s);lockIcon(0,0,1.1);g.restore()}comic('UH OH',W*0.22,860,84,t,1.9,{life:1.0,rot:-0.12,fill:'#FF8FB1'})}
  else if(t<CU.c2){const u=t-CU.c1;const off=u>0.35;mood(off?0.3:0.8);beacons(false,t);
    const k=clamp((u-0.7)/1.3);const ex=9.2+k*5.4,ey=k*3.25;putGuy(M.S,ex,ey,-1.5,PI/2);guy.pose(u<0.7?idle(t,{mouth:'o',wide:true,headYaw:-0.5}):walk(t,7,{mouth:'o',mouthSize:0.5}));
    mShot([ex-1.0,ey+2.4,8.6],[ex+0.4,ey+1.5,-1.5]);flash(t,CU.c1,0.12);
    if(off){g.fillStyle='rgba(0,0,30,0.28)';g.fillRect(0,0,W,H)}comic('CLICK',W*0.75,520,90,t,CU.c1+0.35,{life:0.7,rot:0.12,fill:'#FFE14D'});
    pill('LIGHTS OUT',W/2,1640,66,'#FFE14D','#111',t,CU.c1+0.2,CU.c1+0.9);pill('ESCALATORS FROZEN',W/2,1640,62,'#3FF0FF','#111',t,CU.c1+0.9,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;mood(0.75);beacons(false,t);putGuy(M.S,27,0,5.0,0.1);
    const d=Math.sin(t*9);guy.pose({armL:[2.7+0.2*d,0.4],armR:[2.7-0.2*d,-0.4],bendL:0.3,bendR:0.3,mouth:'grin',blink:BLINK(t),jump:0.15*Math.abs(Math.sin(t*6)),headYaw:0.2*d,tilt:0.08*d});
    mShot(mix([24.5,3.6,12.5],[29.5,3.4,12.3],ease(clamp(u/2.4))),[27,1.0,3.8],'linear-gradient(#141640,#3A2E6E 60%,#6B3F8C)');flash(t,CU.c2,0.12);
    comic('YOLO!',W*0.25,560,110,t,CU.c2+0.6,{life:1.0,rot:-0.12,fill:'#9DFF6B'});comic('PIZZA!',W*0.76,740,90,t,CU.c2+1.3,{life:0.9,rot:0.12,fill:'#FFC531'});
    pill('THE FOOD COURT IS YOURS',W/2,1640,58,'#9DFF6B','#111',t,CU.c2+0.15,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;mood(0.5);beacons(false,t);putGuy(M.S,26.2,0,-1.2,PI*0.15);const det=u>1.0;
    M.sled.color.set(det&&((t*6)%1)<0.5?0xFF2A2A:0x550000);
    guy.pose(det?{armL:[1.2,0.8],armR:[1.2,-0.8],legL:[0.5,0.3,0],legR:[-0.2,0.2,0],mouth:'o',mouthSize:0.8,wide:true,blink:false,headYaw:0.5,look:0.6,lookY:0.6}:walk(t*0.5,6,{mouth:'grin',armL:[0.8,-0.4],armR:[0.8,0.4],bendL:1.2,bendR:1.2}));
    mShot(mix([22.0,2.4,6.4],[22.8,2.3,5.4],ease(clamp(u/2))),[26.4,1.8,-2.2]);flash(t,CU.c3,0.12);
    const sp=proj(new THREE.Vector3(27,2.95,-3.7),M.cam);g.save();g.globalAlpha=det?0.45+0.15*Math.sin(t*20):0.18;const rg=g.createRadialGradient(sp[0],sp[1],10,sp[0],sp[1],900);rg.addColorStop(0,'#FF3030');rg.addColorStop(1,'rgba(255,48,48,0)');g.fillStyle=rg;g.beginPath();g.moveTo(sp[0],sp[1]);g.arc(sp[0],sp[1],900,PI*0.45+0.4*Math.sin(t*1.5),PI*0.95+0.4*Math.sin(t*1.5));g.closePath();g.fill();g.restore();
    comic('BEEP!',W*0.72,520,110,t,CU.c3+1.05,{life:0.9,rot:0.12,fill:'#FF4A4A'});pill('MOTION SENSOR',W/2,1640,66,'#FF4A4A','#fff',t,CU.c3+0.15,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;mood(0.6,0.7);beacons(true,t);const x=lerp(4,-3,clamp(u/2));putGuy(M.S,x,0,0.6,-PI/2);guy.pose(run(t,{mouth:'teeth',teethGap:0.8}));
    mShot([x-0.5,2.4,8.2],[x,1.2,0]);flash(t,CU.c4,0.12);if(((t*3)%1)<0.5){g.fillStyle='rgba(255,0,0,0.18)';g.fillRect(0,0,W,H)}
    camIcon(W*0.2,520,1.4,t*3);camIcon(W*0.8,520,1.4,t*3+1);
    comic('WEE-OOO',W/2,760,110,t,CU.c4+0.1,{life:1.6,rot:-0.06,fill:'#FF4A4A'});pill('ALARMS + CAMERAS',W/2,1640,64,'#FF4A4A','#fff',t,CU.c4+0.1,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;mood(0.35);beacons(false,t);putGuy(M.S,-5.2,0,-2.0,0.4);holder.position.y=0;
    guy.pose({...SIT,sitY:-0.55,armL:[1.3,0.6],armR:[1.3,-0.6],bendL:1.5,bendR:1.5,mouth:'o',mouthSize:0.55,blink:false,wide:true,look:0.7,headYaw:0.6});
    mShot([-3.0,2.0,4.6],[-5.0,1.0,-2.4]);flash(t,CU.c5,0.12);
    const hp=proj(new THREE.Vector3(-5.2,0.9,-2.0),M.cam);const fx=lerp(W*1.1,hp[0],easeOut(clamp(u/1.6))),fy=lerp(H*0.3,hp[1],easeOut(clamp(u/1.6)));
    darkness(fx,fy,260);guardSil(W*0.86,1300,1.5);
    if(u>1.6)comic('FOUND YOU',W/2,560,96,t,CU.c5+1.6,{life:0.8,rot:-0.08,fill:'#FFE14D'});pill('FLASHLIGHT!',W/2,1640,66,'#FFE14D','#111',t,CU.c5+0.4,CU.c6)}
  else if(t<CU.c7){const u=t-CU.c6;mood(0.45);beacons(false,t);putGuy(M.S,44,0.92,0.3,0);holder.rotation.set(-PI/2,0,0);
    guy.pose({armL:[0.2,0.3],armR:[0.2,-0.3],mouth:'o',mouthSize:0.35,blink:true,tilt:0.03*Math.sin(t*2)});
    mShot(mix([46.5,4.2,5.8],[45.2,3.4,4.4],ease(clamp(u/3))),[44,0.9,-0.1]);flash(t,CU.c6,0.12);
    const hp=proj(new THREE.Vector3(44,1.1,-0.3),M.cam);zzz(hp[0]+80,hp[1]-60,t);
    if(u<1.6)darkness(hp[0],hp[1],330,0.75);
    if(u>1.9){const s=pop(t,CU.c6+1.9);g.save();g.translate(W/2,520);g.scale(s,s);panel(0,0,760,250,'rgba(10,12,30,0.9)','#B59CFF',40);txt('BEST SLEEPOVER',0,-40,74,{fill:'#B59CFF',sw:15});txt('EVER?',0,50,80,{sw:16});g.restore()}
    comic('SNORE',W*0.24,900,80,t,CU.c6+0.9,{life:0.9,rot:-0.12,fill:'#B59CFF'});pill('MATTRESS STORE',W/2,1640,64,'#B59CFF','#111',t,CU.c6+0.3,CU.c7)}
  else{const tt=t-TT;openScene(tt);mShot(mix([1.2,2.9,11.2],P0,ease(seg(t,CU.c7,TT-0.1))),L0);flash(t,CU.c7,0.12)}
  vignette();captions(t)};
