// ===== How much would all 8 billion of us weigh on one giant scale? (crazy what-if, everyone family) =====
const TT=21.2;
const CU={c1:4.25,c2:7.0,c3:9.7,c4:12.9,c5:15.1,c6:19.65};
guy.outfit({snapforward:1,capColor:0x2F6BFF});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF',BLU='#3FA8FF',GOLD=0xF2B632;
const P=(t,o)=>guy.pose({...guy.life(t),...o});
function rod(par,a,b,r,m){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),L=A.distanceTo(B);const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,8),m);c.position.copy(A).add(B).multiplyScalar(0.5);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize());par.add(c);return c}
// tiny yellow crowd (instanced)
function crowd(par,n,R,seed,avoid=0.75,az=0){const bodyG=new THREE.SphereGeometry(0.11,10,8),headG=new THREE.SphereGeometry(0.075,10,8);const mb=new THREE.InstancedMesh(bodyG,toon(0x2FB5A8),n),mh=new THREE.InstancedMesh(headG,toon(0xFFD23F),n);const M=new THREE.Matrix4();let k=0,i=0;
  while(k<n&&i<n*20){i++;const a=hash(seed+i*1.7)*PI*2,r=Math.sqrt(hash(seed+i*3.1))*R;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.hypot(x,z-az)<avoid)continue;const y=0.12+0.24*Math.floor(hash(seed+i*5.3)*2.2)*(r<R*0.6?1:0);
    M.makeScale(1,1.25,1);M.setPosition(x,y+0.12,z);mb.setMatrixAt(k,M);M.makeScale(1,1,1);M.setPosition(x,y+0.3,z);mh.setMatrixAt(k,M);k++}
  mb.count=mh.count=k;par.add(mb);par.add(mh);return [mb,mh]}
function cow(par,x,z,ry){const c=new THREE.Group();c.position.set(x,0,z);c.rotation.y=ry;par.add(c);const Wm=toon(0xF7F4EE),Bm=toon(0x222228),Pm=toon(0xFFA3B5);
  part(c,new THREE.BoxGeometry(1.2,0.6,0.62),Wm,[0,0.85,0],[1,1,1],[0,0,0],0.012);for(const [sx,sy,sz] of [[0.2,0.95,0.315],[-0.3,0.8,0.315],[0.1,0.85,-0.315],[-0.35,1.0,-0.315]])part(c,new THREE.BoxGeometry(0.28,0.22,0.02),Bm,[sx,sy,sz],[1,1,1],[0,0,0],0);
  for(const [lx,lz] of [[0.45,0.2],[0.45,-0.2],[-0.45,0.2],[-0.45,-0.2]])part(c,new THREE.BoxGeometry(0.13,0.55,0.13),Wm,[lx,0.28,lz],[1,1,1],[0,0,0],0.008);
  const h=new THREE.Group();h.position.set(0.7,1.05,0);c.add(h);c.userData.h=h;part(h,new THREE.BoxGeometry(0.4,0.38,0.42),Wm,[0.1,0,0],[1,1,1],[0,0,0],0.01);part(h,new THREE.BoxGeometry(0.14,0.2,0.36),Pm,[0.33,-0.08,0],[1,1,1],[0,0,0],0.006);
  for(const s of [-1,1]){part(h,SPH,basic(0x111111),[0.27,0.08,s*0.12],[0.035,0.045,0.035],[0,0,0],0);part(h,new THREE.ConeGeometry(0.04,0.14,8),toon(0xEDE0C0),[0.02,0.25,s*0.13],[1,1,1],[0,0,s*-0.4],0);part(h,SPH,Wm,[0,0.1,s*0.26],[0.06,0.04,0.1],[0,0,0],0.006)}return c}
// ---------- field + giant balance ----------
const FS=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(400,400),toon(0x6CCB5F),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<14;i++)part(S,SPH,toon(i%2?0x5AB84F:0x7FD86E),[(hash(i*2.3)-0.5)*90,-2,-25-hash(i*4.1)*30],[10+hash(i)*10,5+hash(i*3)*5,8],[0,0,0],0);
  for(let i=0;i<16;i++){const x=(hash(i*6.1)-0.5)*40,z=-8-hash(i*7.3)*14;if(Math.abs(x)<7&&z>-12)continue;part(S,cap(0.12,1.2),toon(0x7A5230),[x,0.6,z]);part(S,new THREE.ConeGeometry(0.9,2.2,10),toon(0x2E9E5B),[x,2.1,z],[1,1,1],[0,0,0],0.012)}
  for(let i=-12;i<=12;i++){part(S,new THREE.BoxGeometry(0.1,0.8,0.1),toon(0xF4EBD9),[i*1.5,0.4,-6],[1,1,1],[0,0,0],0.004)}part(S,new THREE.BoxGeometry(36,0.08,0.06),toon(0xF4EBD9),[0,0.65,-6],[1,1,1],[0,0,0],0);
  const GM2=toon(GOLD);part(S,new THREE.CylinderGeometry(1.2,1.6,0.4,24),toon(0x8C6A2E),[0,0.2,0],[1,1,1],[0,0,0],0.015);part(S,new THREE.CylinderGeometry(0.22,0.3,4.6,16),GM2,[0,2.5,0],[1,1,1],[0,0,0],0.012);part(S,SPH,GM2,[0,4.85,0],[0.4,0.4,0.4],[0,0,0],0.012);
  const beam=new THREE.Group();beam.position.set(0,4.85,0);S.add(beam);o.beam=beam;part(beam,new THREE.BoxGeometry(7.0,0.25,0.3),GM2,[0,0,0],[1,1,1],[0,0,0],0.012);for(const s of [-1,1])part(beam,SPH,GM2,[s*3.5,0,0],[0.25,0.25,0.25],[0,0,0],0.01);
  part(beam,new THREE.ConeGeometry(0.15,1.1,8),toon(0xE23B3B),[0,0.7,0.2],[1,1,1],[0,0,0],0.006);
  const pan=()=>{const p=new THREE.Group();S.add(p);part(p,new THREE.CylinderGeometry(1.5,1.35,0.16,32),GM2,[0,0,0],[1,1,1],[0,0,0],0.012);for(let k=0;k<3;k++){const a=k/3*PI*2+PI/6;rod(p,[Math.cos(a)*1.4,0.05,Math.sin(a)*1.4],[0,2.6,0],0.03,toon(0x2A2A35))}return p};
  o.L=pan();o.R=pan();o.crowdL=crowd(o.L,240,1.38,11,0.7,0.75);
  o.cows=[cow(o.R,-0.5,0.55,0.3),cow(o.R,0.5,-0.35,-0.2),cow(o.R,0.25,0.75,2.9)].map(c=>{c.scale.setScalar(0.85);return c});
  o.tilt=a=>{beam.rotation.z=a;o.L.position.set(-3.5*Math.cos(a),4.85-3.5*Math.sin(a)-2.6,0);o.R.position.set(3.5*Math.cos(a),4.85+3.5*Math.sin(a)-2.6,0)};
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,300);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#4FB8FF,#9BDCFF 60%,#E9F7FF)');r.render(o.S,o.cam)};return o})();
// ---------- giant bathroom scale on stage ----------
const ST=scene('stage');
const BS=stageProp('bscale',p=>{part(p,new THREE.BoxGeometry(4.0,0.35,3.2),toon(0xF4F6FA),[0,0.175,0],[1,1,1],[0,0,0],0.016);part(p,new THREE.BoxGeometry(3.6,0.04,1.9),toon(0xD9DEE8),[0,0.37,-0.3],[1,1,1],[0,0,0],0);p.userData.c=crowd(p,260,1.75,77,0.7);p.userData.c.forEach(m=>m.position.y=0.35)});
const CT=scene('city');
// ---------- 2D ----------
function lcd(x,y,s,val,unit){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,900,260,'rgba(12,16,24,0.96)',GRN,30);txt(val,0,-10,120,{fill:'#7CFF8A',stroke:0});txt(unit,0,90,46,{fill:GRN,stroke:0});g.restore()}
function tower(x,y,s,c){g.fillStyle=c;g.fillRect(x-6*s,y-60*s,12*s,60*s);g.fillRect(x-10*s,y-40*s,20*s,40*s);g.fillRect(x-14*s,y-22*s,28*s,22*s);g.fillRect(x-1*s,y-75*s,2*s,15*s)}
function towerGrid(x,y,f,t){g.save();g.translate(x,y);panel(0,0,900,560,'rgba(10,12,30,0.9)',YEL,40);const N=Math.floor(1000*f),M=Math.floor(80*f);for(let i=0;i<80;i++){const cx=-370+(i%10)*82,cy=-150+Math.floor(i/10)*62;tower(cx,cy+40,0.75,i<M?'#FFD23F':'rgba(255,255,255,0.12)')}g.restore();
  txt((N>=1000?'1,000+':N.toLocaleString('en-US'))+' ×',x,y+350,96,{fill:YEL,sw:18})}
function vsBar(x,y,lab,val,f,col){g.save();txt(lab,x,y-60,46,{fill:'#fff',sw:10});bar(x-200,y-20,400,64,f,col,val);g.restore()}
function bigBalance(x,y,s,a,t){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=10;g.fillStyle='#F2B632';rr(-20,-260,40,520,16);g.fill();g.stroke();rr(-160,240,320,50,20);g.fill();g.stroke();
  g.save();g.translate(0,-260);g.rotate(a);rr(-420,-18,840,36,18);g.fill();g.stroke();g.restore();
  const Lx=-420*Math.cos(a),Ly=-260-420*Math.sin(a),Rx=420*Math.cos(a),Ry=-260+420*Math.sin(a);
  for(const [px,py,side] of [[Lx,Ly,0],[Rx,Ry,1]]){g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.moveTo(px,py);g.lineTo(px-150,py+200);g.moveTo(px,py);g.lineTo(px+150,py+200);g.stroke();g.fillStyle='#F2B632';g.lineWidth=10;g.beginPath();g.ellipse(px,py+205,170,30,0,0,7);g.fill();g.stroke();
    if(side===0){for(let i=0;i<7;i++){const bx=px-130+i*40,h=60+((i*37)%5)*28;g.fillStyle=i%2?'#9AA3B5':'#C3CAD8';g.fillRect(bx,py+190-h,34,h);g.strokeRect(bx,py+190-h,34,h);g.fillStyle='#FFE88A';for(let k=0;k<h/24-1;k++)g.fillRect(bx+8,py+190-h+8+k*24,6,10)}
      g.fillStyle='#E23B3B';rr(px-60,py+150,100,36,10);g.fill();g.stroke();txt('STUFF WE BUILT',px,py+300,40,{fill:'#fff',sw:10})}
    else{for(let i=0;i<4;i++){const bx=px-110+i*72;g.fillStyle='#7A5230';g.fillRect(bx-6,py+130,12,60);g.fillStyle=i%2?'#2E9E5B':'#3DBA6A';g.beginPath();g.arc(bx,py+115,40,0,7);g.fill();g.stroke()}
      txt('ALL LIFE',px,py+300,44,{fill:GRN,sw:10})}}
  g.restore()}
// ---------- staging ----------
function standOnPan(pan,dx,dz,ry){putGuy(FS.S,pan.position.x+dx,pan.position.y+0.08,pan.position.z+dz,ry)}
function openShot(tt){FS.tilt(0.32);FS.cows.forEach(c=>c.visible=false);FS.crowdL.forEach(m=>m.visible=true);standOnPan(FS.L,0,0.75,0.2);
  P(tt,{expr:tt<1.4?'happy':'excited',mouth:'grin',armL:[2.4,0.3],armR:[2.4,0.3],bendL:0.5,bendR:0.5,curlL:0,curlR:0,jump:0.06*Math.abs(Math.sin(tt*5)),headPitch:-0.1});
  FS.shot(mix([1.2,3.6,34],[0.6,3.4,30],ease(seg(tt,0,CU.c1))),[0,2.9,0])}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();BS.visible=false;FS.cows.forEach(c=>c.visible=true);guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('HOW MUCH WOULD ALL',W/2,190,70,{sw:16});txt('8 BILLION OF US',W/2,290,96,{fill:'#fff',sw:20});txt('WEIGH?!',W/2,430,150,{fill:YEL,sw:28});g.restore();
    comic('SCOOT OVER!',W*0.3,1180,72,t,1.5,{life:1.4,rot:-0.08,fill:PINK})}
  else if(t<CU.c2){const v=t-CU.c1;setBG('radial-gradient(circle at 50% 40%,#3FD07A,#0B3A20 80%)');BS.visible=true;BS.position.set(0,0,0);putGuy(ST.S,0,0.35,0.35,0);
    P(t,{expr:v<1.2?'excited':'shocked',mouth:'o',wide:v>1.2,armL:[0.9,0.6],armR:[0.9,0.6],bendL:1.4,bendR:1.4,curlL:0.1,curlR:0.1,jump:v<1.2?0.1*Math.abs(Math.sin(t*6)):0,headPitch:0.25});
    ST.shot([0,4.2,9.4],[0,1.2,0]);flash(t,CU.c1,0.15);
    const f=easeOut(seg(v,0.1,2.4));lcd(W/2,420,0.95*pop(t,CU.c1+0.05),Math.round(390*f)+',000,000','TONNES (ALL OF US)');comic('390 MILLION!',W*0.5,1240,84,t,CU.c1+2.4,{life:1.0,rot:0.05,fill:YEL})}
  else if(t<CU.c3){const v=t-CU.c2;CT.mood('day');putGuy(CT.S,1.0,0.18,-3.6,0.3);
    P(t,{expr:v<1.4?'shocked':'excited',mouth:'o',wide:true,armL:[0.6,0.5],armR:[0.6,0.5],bendL:1.2,bendR:1.2,curlL:0.2,curlR:0.2,headPitch:-0.35,jump:0.008*Math.sin(t*3)});
    CT.shot([2.2,1.2,4.5],[1.2,2.6,-3.6]);flash(t,CU.c2,0.15);
    towerGrid(W/2,560,easeOut(seg(v,0.2,2.2)),t);txtA('EMPIRE STATE BUILDINGS',W/2,1000,56,seg(v,1.0,1.3),{fill:'#fff',sw:12})}
  else if(t<CU.c5){const v=t-CU.c3;const n=Math.min(3,Math.floor(seg(v,0.15,2.2)*3+0.001)+(v>2.2?1:0));const drop=i=>easeOut(seg(v,0.15+i*0.7,0.55+i*0.7));
    FS.cows.forEach((c,i)=>{c.visible=v>0.15+i*0.7;c.position.y=0.08+2.5*(1-drop(i));c.userData.h.rotation.z=0.15*Math.sin(t*4+i)});
    const w=drop(0)+drop(1)+drop(2);const a=0.32-0.58*ease(clamp(w/3*1.25))+0.02*Math.sin(t*3)*seg(v,2.5,3);FS.tilt(a);standOnPan(FS.L,0,0.75,0.2);
    const late=t>=CU.c4;
    P(t,late?{expr:'sad',mouth:'o',armL:[0.4,0.2],armR:[0.4,0.2],bendL:1.0,bendR:1.0,curlL:0.6,curlR:0.6,headPitch:0.15,headRoll:0.05*Math.sin(t*2)}:{expr:v<1.4?'confused':'shocked',mouth:'o',wide:v>1.4,armL:[1.0,0.5],armR:[1.0,0.5],bendL:1.3,bendR:1.3,curlL:0.1,curlR:0.1,headYaw:-0.5});
    if(!late)FS.shot([0.8,3.4,31],[0.2,2.8,0]);else FS.shot(mix([-3.3,4.6,10.5],[-3.0,4.4,9.0],ease(seg(t,CU.c4,CU.c5))),[-3.0,4.25,0.6]);flash(t,CU.c3,0.15);flash(t,CU.c4,0.15);
    if(!late){vsBar(W*0.5,330,'ALL HUMANS','390M t',0.62,YEL);vsBar(W*0.5,500,'FARM ANIMALS','630M t',ease(seg(v,0.4,2.4)),PINK);
      [0,1,2].forEach(i=>comic('MOO!',W*(0.62+0.1*i),780+i*60,64,t,CU.c3+0.6+i*0.7,{life:0.7,rot:0.1,fill:'#fff'}))}
    else{pill('THE COWS WIN!',W/2,300,76,PINK,'#fff',t,CU.c4,CU.c5);comic('NOOO',W*0.3,760,80,t,CU.c4+0.9,{life:1.0,rot:-0.1,fill:RED})}}
  else if(t<CU.c6){const v=t-CU.c5;setBG('radial-gradient(circle at 50% 40%,#8A5CFF,#1A0B3A 80%)');putGuy(ST.S,0,0,0.3,0);
    P(t,{expr:v<1.6?'thinking':'shocked',mouth:v<1.6?'smile':'o',wide:v>1.6,...(v<1.6?{reachR:[0.05,1.75,0.45],poleR:[-1,-0.5,0],curlR:0.6,armL:[0.3,0.2],bendL:1.6,curlL:0.6}:{armL:[2.0,0.4],armR:[2.0,0.4],bendL:0.6,bendR:0.6,curlL:0,curlR:0}),jump:v>1.6&&v<2.2?0.12*Math.sin((v-1.6)/0.6*PI):0});
    ST.shot([0,1.4,12],[0,3.4,0]);flash(t,CU.c5,0.15);
    const a=-lerp(0,0.28,ease(seg(v,1.4,2.6)))+0.015*Math.sin(t*3)*seg(v,2.6,3);bigBalance(W/2,700,0.95*pop(t,CU.c5+0.1),a,t);
    pill('HUMAN-MADE MASS > ALL LIFE',W/2,240,50,PUR,'#fff',t,CU.c5,CU.c6);if(v>2.6)txtA('SINCE ABOUT 2020!',W/2,1180,60,seg(v,2.6,2.9),{fill:YEL,sw:12})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
