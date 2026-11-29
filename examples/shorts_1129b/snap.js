// ===== What would happen if half of everyone vanished, like in Avengers? (pop culture / crazy what-if) =====
const TT=20.8;
const CU={c1:3.95,c2:7.6,c3:9.95,c4:13.5,c5:15.45,c6:19.15};
guy.outfit({snapforward:1,capColor:0xE23B3B});
const SKIN=[0xF2C9A0,0xC68B59,0x8D5A3B,0xE8B48A,0x5C3A24],SHIRT=[0x3FB8FF,0xFF8FB1,0x7CF26B,0xB59CFF,0xFFB36B,0xFF5E5E,0x2EC4C9,0xFFE14D];
// simple original bean person
function bean(parent,x,z,i,ry=0){const n=new THREE.Group();n.position.set(x,0,z);n.rotation.y=ry;parent.add(n);
  part(n,cap(0.34,0.7),toon(SHIRT[i%8]),[0,0.75,0],[1,1,1],[0,0,0],0.012);const hd=new THREE.Group();hd.position.set(0,1.55,0);n.add(hd);
  part(hd,SPH,toon(SKIN[i%5]),[0,0,0],[0.3,0.32,0.3],[0,0,0],0.01);part(hd,new THREE.SphereGeometry(1,20,10,0,PI*2,0,PI/2.2),toon([0x2A1A10,0x111111,0x6B4426,0xE0B050][i%4]),[0,0.04,-0.02],[0.32,0.3,0.32],[-0.25,0,0],0.008);
  for(const s of [-1,1])part(hd,SPH,basic(0x111111),[s*0.1,0.05,0.27],[0.035,0.05,0.03],[0,0,0],0);n.userData.ph=hash(i*7.3)*6;return n}
// ---------- plaza ----------
const PZ={S:new THREE.Scene()};lights(PZ.S);PZ.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);PZ.crowd=[];PZ.dust=[];
{const S=PZ.S;part(S,new THREE.PlaneGeometry(80,80),toon(0xD9CBB0),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=-12;i<=12;i++){part(S,new THREE.PlaneGeometry(0.06,80),toon(0xC4B596),[i*1.6,0.005,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(80,0.06),toon(0xC4B596),[0,0.005,i*1.6],[1,1,1],[-PI/2,0,0],0)}
  // fountain
  const f=new THREE.Group();f.position.set(0,0,-6);S.add(f);part(f,new THREE.CylinderGeometry(2.2,2.3,0.6,40),toon(0xEDE6DA),[0,0.3,0],[1,1,1],[0,0,0],0.015);part(f,new THREE.CylinderGeometry(1.95,1.95,0.05,40),toon(0x5FC8F0),[0,0.58,0],[1,1,1],[0,0,0],0);part(f,cap(0.18,1.6),toon(0xEDE6DA),[0,1.2,0]);part(f,new THREE.CylinderGeometry(0.8,0.5,0.25,30),toon(0xEDE6DA),[0,2.1,0],[1,1,1],[0,0,0],0.01);
  // buildings ring
  const pal=[0xFF8FB1,0x7FE0D6,0xFFD27F,0xB59CFF,0xFFB38A,0x8FD0FF];for(let k=0;k<14;k++){const a=-PI*0.95+k/13*PI*0.9,R=17,w=5+hash(k)*2,h=6+hash(k*3)*8;const tx=winTex(k+40,0.5);tx.repeat.set(2,Math.round(h/3));const b=part(S,new THREE.BoxGeometry(w,h,4),tmat(pal[k%6],tx),[Math.cos(a)*R,h/2,Math.sin(a)*R],[1,1,1],[0,-a-PI/2,0],0.02)}
  for(let k=0;k<8;k++){const a=-PI*0.9+k/7*PI*0.8;const tr=new THREE.Group();tr.position.set(Math.cos(a)*11,0,Math.sin(a)*11);S.add(tr);part(tr,cap(0.15,1.6),toon(0x6B4426),[0,0.9,0]);part(tr,SPH,toon(0x3DBA6A),[0,2.3,0],[1.0,1.0,1.0],[0,0,0],0.015)}
  // crowd
  let i=0;for(let gx=-5;gx<=5;gx++)for(let gz=-3;gz<=4;gz++){if((Math.abs(gx)<=1&&gz>=1)||(Math.abs(gx)<=2&&gz>=4))continue;const x=gx*1.25+(hash(i*3.1)-0.5)*0.6,z=gz*1.2+(hash(i*5.7)-0.5)*0.5;const b=bean(S,x,z,i,(hash(i*9.1)-0.5)*1.2);b.userData.gone=hash(i*13.7+2)<0.5;PZ.crowd.push(b);i++}
  // dust particles (one cluster per vanishing bean)
  const DM=[toon(0x8A6A4A),toon(0x5A4A3A),toon(0xB08A60)];for(const b of PZ.crowd)if(b.userData.gone){const cl=[];for(let k=0;k<10;k++){const m=part(S,new THREE.BoxGeometry(0.09,0.09,0.09),DM[k%3],[0,0,0],[1,1,1],[0,0,0],0);m.visible=false;cl.push({m,ox:(hash(k*3+b.position.x)-0.5)*0.6,oy:0.3+hash(k*7+b.position.z)*1.4,oz:(hash(k*11)-0.5)*0.4})}PZ.dust.push({b,cl})}}
function plaza(t,snapT){for(const b of PZ.crowd){const ph=b.userData.ph;b.position.y=Math.abs(Math.sin(t*2*PI/(TT/10)+ph))*0.05;b.rotation.z=0.04*Math.sin(t*2*PI/(TT/8)+ph);b.visible=true;b.scale.setScalar(1)}
  for(const d of PZ.dust){const u=snapT===null?-1:(t-snapT-hash(d.b.position.x*3)*0.5);if(u<0){d.cl.forEach(c=>c.m.visible=false);continue}
    const k=clamp(u/0.6);d.b.scale.setScalar(1-k);d.b.visible=k<1;d.cl.forEach((c,j)=>{c.m.visible=u<2.4;c.m.position.set(d.b.position.x+c.ox+u*0.9,c.oy+u*(0.5+0.3*hash(j)),d.b.position.z+c.oz-u*0.3);c.m.rotation.set(u*3+j,u*2,0);c.m.scale.setScalar(Math.max(0.01,1-u/2.4))})}}
function plShot(p,l){PZ.cam.position.set(...p);PZ.cam.lookAt(...l);setBG('day');r.setClearColor(0,0);r.render(PZ.S,PZ.cam)}
// ---------- goats (original, simple) ----------
function goat(parent,x,z,ry,col){const gt=new THREE.Group();gt.position.set(x,0,z);gt.rotation.y=ry;parent.add(gt);const B=toon(col),D=toon(0x3A2A20);
  part(gt,SPH,B,[0,0.75,0],[0.55,0.3,0.28],[0,0,0],0.012);const hd=new THREE.Group();hd.position.set(0.55,1.05,0);gt.add(hd);part(hd,SPH,B,[0.1,0,0],[0.22,0.16,0.14],[0,0,-0.3],0.01);
  for(const s of [-1,1]){part(hd,new THREE.ConeGeometry(0.05,0.32,8),D,[-0.02,0.2,s*0.07],[1,1,1],[0,0,0.6],0.006);part(hd,SPH,basic(0x111111),[0.18,0.05,s*0.11],[0.03,0.035,0.02],[0,0,0],0);part(hd,SPH,B,[-0.05,0.02,s*0.15],[0.1,0.04,0.06],[0,0,0],0.006)}
  part(hd,cap(0.03,0.1),toon(0xEDE6DA),[0.22,-0.18,0]);const legs=[];for(const [lx,lz] of [[0.35,0.15],[0.35,-0.15],[-0.35,0.15],[-0.35,-0.15]]){const l=new THREE.Group();l.position.set(lx,0.6,lz);gt.add(l);part(l,cap(0.05,0.5),B,[0,-0.3,0]);part(l,SPH,D,[0,-0.58,0],[0.06,0.04,0.06],[0,0,0],0.004);legs.push(l)}
  part(gt,SPH,B,[-0.55,0.9,0],[0.06,0.12,0.05],[0,0,0.5],0.006);gt.userData.legs=legs;return gt}
let GOATS=null;function goats(C){if(!GOATS){GOATS=[[0,0.4,0xF2EDE4],[-1.1,1.6,0xE8D9C0],[1.1,-0.6,0xD9CBB0],[-2.1,0.0,0xF2EDE4],[2.1,1.4,0xC9B79A]].map(([x,z,c],i)=>{const gt=goat(C.S,x,z,PI,c);gt.userData.x0=x;gt.userData.i=i;return gt})}return GOATS}
function goatsVis(v){if(GOATS)GOATS.forEach(g2=>g2.visible=v)}
// ---------- factory ----------
function factory(){return stageProp('fac',p=>{part(p,new THREE.CircleGeometry(9,48),toon(0x7FA86A),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(p,new THREE.BoxGeometry(5,2.2,2.4),toon(0xB0A090),[0,1.1,-3],[1,1,1],[0,0,0],0.02);
  for(let k=0;k<3;k++)part(p,new THREE.BoxGeometry(1.7,0.7,2.4),toon(0x8F8070),[-1.65+k*1.65,2.5,-3],[1,1,1],[0,0,0.35],0.015);p.userData.puffs=[];
  for(const x of [-1.6,0.2,1.8]){part(p,new THREE.CylinderGeometry(0.28,0.35,3.6,20),toon(0xC9573F),[x,2.6,-4],[1,1,1],[0,0,0],0.012);part(p,new THREE.CylinderGeometry(0.3,0.3,0.25,20),toon(0xEDE6DA),[x,3.7,-4],[1,1,1],[0,0,0],0.006);
    for(let k=0;k<5;k++){const m=part(p,SPH,toon(0x6B6B78),[x,4.6+k*0.8,-4],[0.5,0.45,0.5],[0,0,0],0.012);p.userData.puffs.push({m,x,k})}}
  for(let k=0;k<5;k++){const tr=new THREE.Group();tr.position.set(-4+k*2,0,1.5+hash(k)*1.2);p.add(tr);part(tr,cap(0.12,1.0),toon(0x6B4426),[0,0.6,0]);part(tr,SPH,toon(0x3DBA6A),[0,1.5,0],[0.6,0.6,0.6],[0,0,0],0.012)}})}
// ---------- 2D job cards ----------
function jobIcon(kind,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=8;
  if(kind==0){g.fillStyle='#fff';rr(-60,-60,120,120,24);g.fill();g.stroke();g.fillStyle='#E23B3B';g.fillRect(-16,-44,32,88);g.fillRect(-44,-16,88,32)}
  else if(kind==1){g.fillStyle='#FFD23F';for(let k=-2;k<=2;k++){g.save();g.translate(k*22,10);g.rotate(k*0.12);g.beginPath();g.ellipse(0,-40,10,26,0,0,7);g.fill();g.stroke();g.fillStyle='#5BC24A';g.fillRect(-3,-14,6,64);g.fillStyle='#FFD23F';g.restore()}}
  else{g.fillStyle='#E9EBF0';g.beginPath();g.ellipse(0,0,80,18,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-10,-6);g.lineTo(-40,-60);g.lineTo(-18,-60);g.lineTo(20,-6);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(-10,6);g.lineTo(-40,60);g.lineTo(-18,60);g.lineTo(20,6);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(-62,-4);g.lineTo(-80,-34);g.lineTo(-68,-34);g.lineTo(-50,-4);g.closePath();g.fill();g.stroke()}
  g.restore()}
function jobCard(t,t0,kind,label,x,y){const a=pop(t,t0);if(a<=0)return;g.save();g.translate(x,y);g.scale(a,a);panel(0,0,300,380,'rgba(12,10,30,0.9)','#FFD23F',30);jobIcon(kind,0,-90,0.95);
  for(let k=0;k<4;k++){const gone=k%2===1&&t>t0+0.5;const cx=-90+k*60;g.save();g.globalAlpha=gone?0.18:1;silhouette(cx,60,0.32,['#3FB8FF','#FF8FB1','#7CF26B','#FFB36B'][k]);g.restore();if(gone){g.save();g.globalAlpha=0.9;txt('?',cx,52,40,{fill:'#fff',sw:8});g.restore()}}
  txt(label,0,150,40,{fill:'#FFD23F',sw:9});g.restore()}
const P0=[1.6,4.6,11.0],L0=[0,1.3,1.6];
function openScene(t){plaza(t,null);putGuy(PZ.S,0,0,2.0,0.12);guy.pose(idle(t,{armL:[0.3+0.04*Math.sin(t*2*PI/(TT/6)),0],armR:[0.3+0.04*Math.sin(t*2*PI/(TT/6)+1),0],headYaw:0.15*Math.sin(t*2*PI/(TT/4)),jump:0.012*Math.sin(t*2*PI/(TT/16))}))}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();const st=scene('stage');if(st.fac)st.fac.visible=false;goatsVis(false);
  if(t<CU.c1){openScene(t);plShot(mix(P0,[1.4,4.2,10.0],ease(seg(t,0.3,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('WHAT IF HALF',W/2,190,100,{sw:22});txt('OF EVERYONE VANISHED',W/2,300,70,{fill:'#3FF0FF',sw:16});txt('LIKE IN AVENGERS?',W/2,420,88,{fill:'#FFD23F',sw:20});g.restore()}
  else if(t<CU.c2){const sT=6.75;plaza(t,sT);putGuy(PZ.S,0,0,2.0,0.12);const sh=t>sT+0.3;
    guy.pose({armL:[sh?1.3:0.35,sh?0.4:0],armR:[sh?1.3:0.35,sh?0.4:0],bendL:sh?0.4:0,bendR:sh?0.4:0,mouth:sh?'o':'smile',mouthSize:1,wide:sh,blink:!sh&&BLINK(t),look:sh?Math.sin(t*4)*0.8:0,headYaw:sh?0.3*Math.sin(t*3):0});
    plShot(mix([0,13,12],[0,10.5,10],ease(seg(t,CU.c1,CU.c2))),[0,0.6,0.4]);flash(t,CU.c1,0.15);flash(t,sT,0.18);
    const pop0=lerp(8.3,4.15,easeOut(seg(t,sT,sT+0.6)));panel(W/2,330,720,170,'rgba(12,10,30,0.9)',t>sT?'#FF4A4A':'#3FF0FF',34);txt(pop0.toFixed(1)+' BILLION',W/2,334,86,{fill:t>sT?'#FF4A4A':'#fff',sw:16});
    comic('SNAP!',W*0.74,640,120,t,sT,{life:0.8,rot:0.12,fill:'#FFD23F'});pill('4+ BILLION GONE',W/2,1640,62,'#FF4A4A','#fff',t,sT+0.3,CU.c2)}
  else if(t<CU.c3){const C=scene('city');C.mood('day');C.cop.c.visible=false;C.car.c.position.set(-6,0,-1.2);C.car.spin(0);const u=t-CU.c2;
    putGuy(C.S,0,0,1.0,0.25);guy.pose({armL:[1.2,0],armR:[1.2,0],mouth:'o',mouthSize:0.6,blink:BLINK(t),look:0.5*Math.sin(t*1.5),jump:0});
    C.shot(mix([4,1.4,12],[3,1.3,10.5],seg(t,CU.c2,CU.c3)),[0,1.3,0.6]);flash(t,CU.c2,0.15);
    // tumbleweed
    const tx=lerp(8,-4,seg(t,7.8,9.9)),tw=Math.abs(Math.sin(u*6))*0.25;
    if(!C.tw){C.tw=new THREE.Group();C.S.add(C.tw);for(let k=0;k<7;k++)part(C.tw,new THREE.TorusGeometry(0.38,0.03,6,16),toon(0xB08A50),[0,0,0],[1,1,1],[k*0.5,k*0.9,0],0.004)}C.tw.visible=true;C.tw.position.set(tx,0.4+tw,2.2);C.tw.rotation.z=u*5;
    pill('TRAFFIC: -50%',W/2,340,62,'#3FF0FF','#111',t,8.0,CU.c3);comic('...SILENCE',W*0.3,720,80,t,8.5,{life:1.2,rot:-0.08,fill:'#fff'})}
  else if(t<CU.c4){const C=scene('city');C.mood('day');C.cop.c.visible=false;C.car.c.position.set(-6,0,-1.2);if(C.tw)C.tw.visible=false;const G=goats(C);goatsVis(true);const u=t-CU.c3;
    G.forEach(gt=>{const i=gt.userData.i;gt.position.x=gt.userData.x0+1.6-u*0.8;gt.position.z=0.6+[0.4,1.6,-0.6,0,1.4][i];gt.rotation.y=PI;const s=Math.sin(t*9+i);gt.userData.legs.forEach((l,j)=>l.rotation.z=(j%2?1:-1)*0.4*s);gt.position.y=0.03*Math.abs(s)});
    putGuy(C.S,-1.9,0.18,-3.3,0.5);guy.pose({armL:[0.4,0],armR:[2.2,-0.6],bendR:0.3,mouth:'grin',blink:BLINK(t),look:0.6,headYaw:0.3});
    C.shot(mix([-0.6,3.0,15],[-1.0,2.8,13.5],seg(t,CU.c3,CU.c4)),[-0.5,1.3,-0.8]);flash(t,CU.c3,0.15);
    pill('WILD ANIMALS MOVE IN',W/2,340,56,'#7CF26B','#111',t,10.2,CU.c4);pill('2020: GOATS TOOK OVER A TOWN',W/2,1640,50,'#FFD23F','#111',t,11.9,CU.c4);comic('BAA!',W*0.76,780,100,t,11.2,{life:0.7,rot:0.12,fill:'#fff'})}
  else if(t<CU.c5){const S=scene('stage');const F=factory();F.visible=true;const k=seg(t,13.7,15.2);bg.style.background=`linear-gradient(${k<0.5?'#8C8C96':'#4FB8FF'},${k<0.5?'#C9C9CF':'#E9F7FF'})`;
    F.userData.puffs.forEach(({m,x,k:j})=>{const u=((t*0.6+j*0.2)%1);m.position.y=4.2+u*3.2;m.scale.setScalar(lerp(0.5+u*0.5,0.0,clamp(k*1.3)));m.visible=m.scale.x>0.02});
    putGuy(S.S,0.4,0,3.6,0.1);const br=Math.sin(t*3);guy.pose({armL:[1.0+0.4*k,0.3],armR:[1.0+0.4*k,0.3],mouth:k>0.5?'grin':'o',mouthSize:0.7,blink:k>0.5,bellyPuff:0.05*Math.max(0,br)*k,jump:0.01*br});
    S.shot(mix([1.6,3.8,16],[1.3,3.6,14.5],seg(t,CU.c4,CU.c5)),[0,2.6,-0.5]);flash(t,CU.c4,0.15);
    const m=lerp(100,55,easeOut(k));panel(W/2,330,700,160,'rgba(12,10,30,0.9)','#7CF26B',34);txt('SMOG',W/2-230,334,52,{fill:'#fff',sw:10});bar(W/2-130,300,400,64,m/100,m>75?'#9AA0AA':'#7CF26B','');
    comic('FRESH AIR',W*0.5,780,90,t,14.6,{life:0.8,rot:-0.08,fill:'#7CF26B'})}
  else if(t<CU.c6){const S=scene('stage');setBG('pink');putGuy(S.S,0,0,0,0);const u=t-CU.c5;const worry=t>17.9;
    guy.pose({reachL:worry?guy.bellyPoint(0.5,0.6,0.9):undefined,reachR:worry?guy.bellyPoint(-0.5,0.6,0.9):undefined,armL:[0.9,0.3],armR:[0.9,0.3],bendL:0.6,bendR:0.6,mouth:'o',mouthSize:worry?0.5:0.8,wide:!worry,brow:worry?-0.02:0,blink:false,look:Math.sin(t*2)*0.5});
    S.shot(mix([0,1.8,8.4],[0,1.7,7.4],seg(t,CU.c5,CU.c6)),[0,1.75,0]);flash(t,CU.c5,0.15);
    jobCard(t,15.7,0,'DOCTORS',W*0.18,330);jobCard(t,16.7,1,'FARMERS',W*0.5,330);jobCard(t,17.4,2,'PILOTS',W*0.82,330);
    pill('HALF OF EVERY JOB',W/2,1640,60,'#FF4A4A','#fff',t,17.9,CU.c6);comic('UH-OH',W*0.74,1150,96,t,18.5,{life:0.6,rot:0.1,fill:'#FFD23F'})}
  else{const tt=t-TT;openScene(tt);const k=ease(seg(t,CU.c6,TT-0.08));plShot(mix([3.0,4.2,11.5],P0,k),L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
