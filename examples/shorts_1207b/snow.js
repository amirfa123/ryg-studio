// ===== What should you do if your car gets stuck in a snowstorm? (useful scenario) =====
const TT=17.85;
const CU={c1:3.45,c2:5.6,c3:7.0,c4:11.0,c5:12.9,c6:13.9,c7:15.9};
guy.outfit({beanie:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
// ---------- snowy roadside set ----------
const SN=(()=>{const S=new THREE.Scene();lights(S);S.fog=new THREE.Fog(0x8EA6CF,9,38);const o={S};
  const WH=toon(0xF4F8FF),WH2=toon(0xDCE6F5);
  part(S,new THREE.PlaneGeometry(120,120),WH,[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(120,4.6),toon(0xB9C3D3),[0,0.004,0.2],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<40;i++)part(S,SPH,i%2?WH:WH2,[-30+i*1.6+hash(i)*0.8,0,0.2+(hash(i*5)-0.5)*3.6],[0.6+hash(i*3)*0.8,0.08+hash(i*7)*0.08,0.4],[0,hash(i)*3,0],0);
  // pine trees
  const PN=toon(0x1F5B4A),PN2=toon(0x174638);
  for(let i=0;i<34;i++){const side=i%2?1:-1,x=-34+i*2.1+hash(i*9)*1.2,z=side*(4.2+hash(i*13)*9);if((Math.abs(x)<4&&z>0)||(z>2&&x>-9&&x<14))continue;const tr=new THREE.Group();tr.position.set(x,0,z);const s=0.8+hash(i*17)*0.9;tr.scale.setScalar(s);S.add(tr);
    part(tr,cap(0.12,0.6),toon(0x5A3A22),[0,0.3,0]);for(let k=0;k<3;k++){part(tr,new THREE.ConeGeometry(1.1-k*0.28,1.3,9),k%2?PN2:PN,[0,0.95+k*0.75,0],[1,1,1],[0,0,0],0.012);part(tr,new THREE.ConeGeometry(0.62-k*0.16,0.45,9),WH,[0,1.42+k*0.75,0],[1,1,1],[0,0,0],0)}}
  // car stuck in drift
  const car=makeCar(0xE0453A);car.c.position.set(0,-0.15,0);car.c.rotation.y=0.12;car.c.scale.setScalar(1.35);S.add(car.c);o.car=car;
  part(car.c,new THREE.BoxGeometry(1.0,0.12,1.5),WH,[-0.2,1.1,0],[1,1,1],[0,0,0],0.01);part(car.c,new THREE.BoxGeometry(1.0,0.1,1.5),WH,[1.6,0.78,0],[1,1,1],[0,0,0.12],0.01);
  for(const [x,z] of [[1.3,0.95],[-1.3,0.95],[1.3,-0.95],[-1.3,-0.95],[2.3,0],[0,1.05],[0,-1.05]])part(car.c,SPH,WH,[x,0.15,z],[0.75,0.42,0.42],[0,0,0],0);
  // exhaust pipe + snow plug
  part(car.c,new THREE.CylinderGeometry(0.06,0.06,0.3,14),toon(0x8A8F99),[-2.05,0.32,0.55],[1,1,1],[0,0,PI/2],0.006);
  o.plug=part(car.c,SPH,WH,[-2.25,0.3,0.55],[0.42,0.34,0.4],[0,0,0],0);
  o.fumes=[];for(let i=0;i<7;i++)o.fumes.push(part(car.c,SPH,new THREE.MeshToonMaterial({color:0x9AA0AA,transparent:true,opacity:0.55,gradientMap:GM}),[0,0,0],[0.12,0.12,0.12],[0,0,0],0));
  // antenna + bright flag
  part(car.c,cap(0.012,0.9),toon(0x222230),[-0.75,1.55,-0.55]);
  o.flag=new THREE.Group();o.flag.position.set(-0.75,1.92,-0.55);car.c.add(o.flag);
  o.flagM=part(o.flag,new THREE.PlaneGeometry(0.55,0.32,6,1),new THREE.MeshToonMaterial({color:0xFF6A00,side:THREE.DoubleSide,gradientMap:GM}),[-0.28,0,0],[1,1,1],[0,0,0],0);
  // plow truck (original)
  const pl=new THREE.Group();S.add(pl);o.plow=pl;const PY=toon(0xF2A900);
  part(pl,new THREE.BoxGeometry(3.2,1.3,1.9),PY,[0,1.15,0],[1,1,1],[0,0,0],0.02);part(pl,new THREE.BoxGeometry(1.5,1.2,1.85),PY,[2.2,1.4,0],[1,1,1],[0,0,0],0.02);
  part(pl,new THREE.BoxGeometry(0.05,0.55,1.6),new THREE.MeshToonMaterial({color:0x7FD3FF,transparent:true,opacity:0.6,gradientMap:GM}),[2.96,1.65,0],[1,1,1],[0,0,0],0);
  part(pl,new THREE.BoxGeometry(0.25,0.8,3.0),toon(0x4A4F5C),[3.35,0.5,0],[1,1,1],[0,0,0.25],0.01);
  for(const [x,z] of [[1.9,0.95],[1.9,-0.95],[-1.0,0.95],[-1.0,-0.95]])part(pl,new THREE.CylinderGeometry(0.42,0.42,0.3,20),toon(0x1D1D24),[x,0.42,z],[1,1,1],[PI/2,0,0],0.01);
  o.beacon=part(pl,new THREE.BoxGeometry(0.3,0.15,1.0),basic(0xFF8A00),[2.2,2.08,0],[1,1,1],[0,0,0],0);
  for(const z of [-0.6,0.6])part(pl,new THREE.BoxGeometry(0.06,0.18,0.3),basic(0xFFF6C0),[2.97,1.0,z],[1,1,1],[0,0,0],0);
  pl.visible=false;
  // snowfall
  const N=1400,pos=new Float32Array(N*3),sd=[];for(let i=0;i<N;i++)sd.push([hash(i*3.1)*24-12,hash(i*5.7)*9,hash(i*7.3)*20-12,0.6+hash(i*1.9)*0.8]);
  const gm=new THREE.BufferGeometry();gm.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const ft=canvasTex(64,64);{const c=ft.ctx;const gr=c.createRadialGradient(32,32,0,32,32,30);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.fillRect(0,0,64,64);ft.tx.needsUpdate=true}
  const pts=new THREE.Points(gm,new THREE.PointsMaterial({size:0.09,map:ft.tx,transparent:true,depthWrite:false,color:0xffffff}));S.add(pts);
  o.snow=(t,cx=0,cz=0,wind=0.6)=>{for(let i=0;i<N;i++){const s=sd[i];const y=((s[1]-t*1.3*s[3])%9+9)%9;pos[i*3]=cx+s[0]+((t*wind*s[3]+Math.sin(t*1.5+i))%3);pos[i*3+1]=y;pos[i*3+2]=cz+s[2]}gm.attributes.position.needsUpdate=true};
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,200);
  o.shot=(p,l,fov=32,bgk='linear-gradient(#1B2550 0%,#41528A 45%,#8EA6CF 100%)')=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(S,o.cam)};
  return o})();
const IN=(()=>{const S=new THREE.Scene();lights(S);const o={S};const D=toon(0x2B2F3A),D2=toon(0x3A3F4D),SE=toon(0xC23A33);
  part(S,new THREE.BoxGeometry(6,0.2,6),toon(0x23262F),[0,0,0],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(1.5,0.5,1.3),SE,[0,0.3,0],[1,1,1],[0,0,0],0.04);part(S,new THREE.BoxGeometry(1.5,1.6,0.35),SE,[0,1.2,-0.75],[1,1,1],[-0.12,0,0],0.04);part(S,new THREE.BoxGeometry(0.7,0.35,0.25),SE,[0,2.15,-0.86],[1,1,1],[-0.12,0,0],0.03);
  part(S,new THREE.BoxGeometry(2.6,0.6,0.9),D,[0.5,1.4,1.85],[1,1,1],[0,0,0],0.04);part(S,new THREE.BoxGeometry(2.6,0.15,1.0),D2,[0.5,1.73,1.9],[1,1,1],[0,0,0],0.02);
  o.vents=[];for(const x of [-0.3,1.2]){o.vents.push(part(S,new THREE.BoxGeometry(0.45,0.16,0.04),basic(0xFF7A1A),[x,1.53,1.39],[1,1,1],[0,0,0],0))}
  const sw=new THREE.Group();sw.position.set(0,1.9,1.0);sw.rotation.x=-0.5;S.add(sw);part(sw,new THREE.TorusGeometry(0.36,0.05,10,32),toon(0x15161C),[0,0,0],[1,1,1],[0,0,0],0.008);part(sw,cap(0.04,0.6),toon(0x15161C),[0,0,0.25],[1,1,1],[PI/2,0,0]);
  const wt=canvasTex(512,256);o.wt=wt;o.ws=part(S,new THREE.PlaneGeometry(4.2,1.6),new THREE.MeshBasicMaterial({map:wt.tx}),[0,2.2,2.2],[1,1,1],[0.35,PI,0],0);
  // side window (driver's left = +x when facing +z)
  part(S,new THREE.BoxGeometry(0.12,0.12,2.2),D,[1.25,1.55,0.5],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.12,1.6,2.2),D2,[1.25,0.75,0.5],[1,1,1],[0,0,0],0.01);
  part(S,new THREE.BoxGeometry(0.1,0.1,2.2),D,[1.25,2.75,0.5],[1,1,1],[0,0,0],0.01);
  o.glass=part(S,new THREE.BoxGeometry(0.04,1.15,2.0),new THREE.MeshToonMaterial({color:0xBFE8FF,transparent:true,opacity:0.45,gradientMap:GM}),[1.25,2.17,0.5],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(4.2,0.12,3.2),D2,[0,3.0,0.6],[1,1,1],[0,0,0],0.02);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,50);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#141A33,#2A3458)');r.setClearColor(0,0);r.render(S,o.cam)};
  o.draw=(t)=>{const c=o.wt.ctx;const gr=c.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#1B2550');gr.addColorStop(1,'#8EA6CF');c.fillStyle=gr;c.fillRect(0,0,512,256);c.fillStyle='#F4F8FF';c.fillRect(0,200,512,56);
    c.fillStyle='#1F5B4A';for(let i=0;i<7;i++){const x=i*80+20;c.beginPath();c.moveTo(x,200);c.lineTo(x+30,110);c.lineTo(x+60,200);c.fill()}c.fillStyle='rgba(255,255,255,0.9)';for(let i=0;i<70;i++){const x=(hash(i)*512+t*20)%512,y=(hash(i*3)*256+t*90*(0.6+hash(i*7)))%256;c.beginPath();c.arc(x,y,2+hash(i*5)*2,0,7);c.fill()}
    c.fillStyle='rgba(255,255,255,0.85)';c.beginPath();c.ellipse(256,0,300,50,0,0,7);c.fill();o.wt.tx.needsUpdate=true};
  return o})();
function inGuy(t,o={}){putGuy(IN.S,0,0.82,0.05,0);P(t,{...SIT,armL:[0.9,0.25],armR:[0.9,-0.25],bendL:0.9,bendR:0.9,...o})}
function seatGuy(t,o={}){const c=SN.car.c;const p=new THREE.Vector3(-0.35,0.55,0).applyEuler(c.rotation).add(c.position);putGuy(SN.S,p.x,p.y,p.z,PI/2+c.rotation.y);
  P(t,{...SIT,armL:[0.9,0.25],armR:[0.9,-0.25],bendL:0.9,bendR:0.9,...o})}
function fumes(t,on,away){SN.fumes.forEach((f,i)=>{f.visible=on;if(!on)return;const k=((t*0.8+i/7)%1);
  if(away)f.position.set(-2.3-k*1.6,0.35+k*0.9,0.55+Math.sin(i+t)*0.15);else f.position.set(-2.2+k*1.7,0.4+k*0.55,0.55+k*0.2);f.scale.setScalar(0.1+k*0.25);f.material.opacity=0.6*(1-k)})}
// ---------- 2D ----------
function step(n,a,b,t,t0,t1,col){if(t<t0||t>t1)return;const k=easeOut(seg(t,t0,t0+0.25))*(1-seg(t,t1-0.15,t1)),s=0.85+0.15*backOut(seg(t,t0,t0+0.3));g.save();g.globalAlpha=k;g.translate(W/2,330);g.scale(s,s);
  panel(0,0,960,230,'rgba(10,12,25,0.92)',col,40);g.fillStyle=col;g.beginPath();g.arc(-380,0,72,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.stroke();txt(String(n),-380,4,96,{fill:'#111',stroke:0});
  txt(a,90,-48,50,{fill:'#fff',sw:0,stroke:0});txt(b,90,38,Math.min(72,1150/b.length),{fill:col,sw:0,stroke:0});g.restore()}
function bigX(x,y,s,lab,t,t0){if(t<t0)return;const k=pop(t,t0,0.25);g.save();g.translate(x,y);g.scale(k*s,k*s);g.rotate(-0.08);cross(0,0,4.2);g.restore();txtA(lab,x,y+230,70,seg(t,t0+0.1,t0+0.3),{fill:RED,sw:15})}
function pipeDiagram(x,y,s,t,clear){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,760,430,'rgba(255,248,232,0.96)','#111',40);
  // side-view car
  g.fillStyle='#E0453A';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-250,80);g.lineTo(-250,0);g.lineTo(-150,-10);g.lineTo(-90,-90);g.lineTo(110,-90);g.lineTo(170,-10);g.lineTo(260,0);g.lineTo(260,80);g.closePath();g.fill();g.stroke();
  g.fillStyle='#BFE8FF';g.beginPath();g.moveTo(-130,-15);g.lineTo(-80,-75);g.lineTo(0,-75);g.lineTo(0,-15);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(20,-15);g.lineTo(20,-75);g.lineTo(100,-75);g.lineTo(145,-15);g.closePath();g.fill();g.stroke();
  g.fillStyle='#1D1D24';for(const xx of [-160,170]){g.beginPath();g.arc(xx,85,40,0,7);g.fill()}
  g.fillStyle='#8A8F99';g.fillRect(-300,55,55,16);g.strokeRect(-300,55,55,16);
  const ph=(t*1.2)%1;
  if(!clear){g.fillStyle='#fff';g.beginPath();g.ellipse(-310,62,60,48,0,0,7);g.fill();g.stroke();
    g.fillStyle='rgba(110,110,120,0.75)';for(let i=0;i<4;i++){const k=(ph+i/4)%1;g.beginPath();g.arc(-240+k*230,50-k*90,18+k*14,0,7);g.fill()}
    txt('CO GAS',-40,-140,44,{fill:RED,stroke:0});g.strokeStyle=RED;g.lineWidth=10;g.beginPath();g.moveTo(-230,40);g.quadraticCurveTo(-180,-40,-60,-50);g.stroke();
    txt('BLOCKED = DANGER',0,175,46,{fill:RED,stroke:0})}
  else{g.fillStyle='rgba(110,110,120,0.65)';for(let i=0;i<4;i++){const k=(ph+i/4)%1;g.beginPath();g.arc(-310-k*50,55-k*80,16+k*16,0,7);g.fill()}check(250,-150,1.2);txt('CLEAR = SAFE',0,175,46,{fill:'#1E9E4A',stroke:0})}
  g.restore()}
function timerPie(x,y,R,f,t){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,25,0.9)';g.strokeStyle=ORG;g.lineWidth=10;g.beginPath();g.arc(0,0,R+24,0,7);g.fill();g.stroke();
  g.fillStyle='#2A2F45';g.beginPath();g.arc(0,0,R,0,7);g.fill();g.fillStyle=ORG;g.beginPath();g.moveTo(0,0);g.arc(0,0,R,-PI/2,-PI/2+f*PI*2/6);g.closePath();g.fill();
  g.strokeStyle='#fff';g.lineWidth=6;for(let i=0;i<12;i++){const a=i/12*PI*2;g.beginPath();g.moveTo(Math.cos(a)*R*0.85,Math.sin(a)*R*0.85);g.lineTo(Math.cos(a)*R,Math.sin(a)*R);g.stroke()}
  g.restore();txt('10 MIN',x,y-12,60,{fill:'#fff',sw:12});txt('EVERY HOUR',x,y+46,34,{fill:ORG,sw:8})}
function heatWaves(x,y,t,col=ORG){g.save();g.strokeStyle=col;g.lineWidth=12;g.lineCap='round';for(let i=0;i<3;i++){const k=(t*0.9+i/3)%1;g.globalAlpha=1-k;g.beginPath();for(let j=0;j<=20;j++){const yy=y-k*160-j*7,xx=x+(i-1)*70+Math.sin(j*0.6+t*6)*14;j?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}g.restore()}
function airArrows(x,y,t){g.save();g.strokeStyle=CYAN;g.lineWidth=12;g.lineCap='round';for(let i=0;i<3;i++){const k=(t*1.2+i/3)%1;g.globalAlpha=Math.sin(k*PI);const yy=y+i*55;g.beginPath();g.moveTo(x-200+k*120,yy);g.bezierCurveTo(x-120+k*120,yy-30,x-60+k*120,yy+30,x+k*120,yy);g.stroke()}g.restore()}
function windowGap(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,420,330,'rgba(10,12,25,0.9)',CYAN,36);g.fillStyle='#BFE8FF';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-150,-60);g.lineTo(-90,-120);g.lineTo(150,-120);g.lineTo(150,110);g.lineTo(-150,110);g.closePath();g.stroke();
  const gap=30*seg(t,CU.c5+0.1,CU.c5+0.5);g.beginPath();g.moveTo(-150,-60+gap);g.lineTo(-90,-120+gap);g.lineTo(150,-120+gap);g.lineTo(150,110);g.lineTo(-150,110);g.closePath();g.fill();g.stroke();
  txt('A CRACK',0,140,40,{fill:CYAN,stroke:0});g.restore()}
// ---------- staging ----------
const GO=[2.9,0,2.0];
const O0=[8.4,2.9,12.0],OL=[1.6,1.3,0.6];
function plain(){SN.plow.visible=false;SN.flag.visible=false;SN.plug.visible=true;fumes(0,false);SN.S.fog.far=38}
function shiver(t,o={}){const j=0.02*Math.sin(t*38);const bl=guy.bellyPoint(-0.55,0.35,1,0,0.08),br=guy.bellyPoint(0.55,0.35,1,0,0.08);
  return {reachL:[bl[0],bl[1]+j,bl[2]],reachR:[br[0],br[1]-j,br[2]],poleL:[1,-0.5,0.2],poleR:[-1,-0.5,0.2],curlL:0.7,curlR:0.7,headRoll:j*1.5,jump:Math.abs(j)*0.3,...o}}
function openShot(tt){plain();putGuy(SN.S,...GO,0.45);P(tt,shiver(tt,{expr:tt<1.7?'shocked':'scared'}));SN.snow(tt+20,1,1);SN.shot(mix(O0,[7.6,2.7,10.8],ease(seg(tt,0,CU.c1))),OL)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT SHOULD YOU DO IF',W/2,190,64,{sw:14});txt('YOUR CAR GETS STUCK',W/2,295,88,{fill:YEL,sw:20});txt('IN A SNOWSTORM?',W/2,410,104,{fill:CYAN,sw:24});g.restore();
    comic('BRRR!',W*0.24,760,110,t,0.9,{life:1.3,rot:-0.12,fill:'#fff'})}
  else if(t<CU.c2){const u=t-CU.c1;plain();SN.S.fog.far=lerp(30,17,seg(u,0,2));
    const z=lerp(-0.6,-7.5,seg(u,0,2.15));putGuy(SN.S,3.3,0,z+0.6,PI);P(t,{...walk(t,6),expr:u<0.9?'determined':'scared',headYaw:u>0.9?0.9:0});
    SN.snow(t,1,-4,1.4);SN.shot([4.6,2.3,7.5],[3.0,1.2,-2.5]);flash(t,CU.c1,0.15);
    pill('WALK FOR HELP?',W/2,330,64,ORG,'#111',t,CU.c1,CU.c1+1.1);bigX(W/2,860,1,"DON'T WANDER OFF!",t,CU.c1+1.0);comic('LOST!',W*0.75,1180,96,t,CU.c1+1.5,{life:0.6,rot:0.1,fill:YEL})}
  else if(t<CU.c3){const u=t-CU.c2;plain();putGuy(SN.S,2.2,0,2.0,0.25);
    P(t,{expr:'determined',armL:[1.0,0.9],bendL:0.5,curlL:0.1,armR:[0.35,0.1],bendR:1.1,curlR:1,headYaw:0.35,jump:0.05*Math.max(0,Math.sin(u*9))*(u<0.6?1:0)});
    SN.snow(t,0,1);SN.shot(mix([6.2,2.5,9.6],[5.6,2.3,8.6],ease(seg(u,0,1.4))),[0.6,1.3,0.4]);flash(t,CU.c2,0.15);
    step(1,'SHELTER + EASY TO SPOT','STAY WITH THE CAR',t,CU.c2,CU.c3,GRN);comic('STAY!',W*0.27,1150,100,t,CU.c2+0.6,{life:0.8,rot:-0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;plain();const cl=u>1.6;const k=seg(u,1.0,1.6);SN.plug.scale.set(0.42*(1-k)+0.001,0.34*(1-k)+0.001,0.4*(1-k)+0.001);SN.plug.visible=k<1;fumes(t,cl,true);
    putGuy(SN.S,-4.2,0,1.6,1.0);const sw=u>0.9&&u<1.7?Math.sin(u*22):0;
    P(t,{expr:u<0.9?'shocked':(cl?'relieved':'determined'),armR:[0.9+0.25*sw,-0.6],bendR:0.9,curlR:0.9,armL:[0.4,0.2],bendL:0.9,headPitch:0.3,headYaw:-0.2});
    SN.snow(t,-2,1);SN.shot(mix([1.2,2.3,10.0],[0.8,2.1,9.2],ease(seg(u,0,4))),[-3.7,1.1,0.6]);flash(t,CU.c3,0.15);
    step(2,'SNOW TRAPS DEADLY FUMES','CLEAR THE EXHAUST PIPE',t,CU.c3,CU.c4,ORG);pipeDiagram(W/2,1130,0.8*pop(t,CU.c3+0.3),t,cl);
    if(u>1.0&&u<1.7)comic('SWISH!',W*0.24,1340,84,t,CU.c3+1.0,{life:0.6,rot:-0.1,fill:'#fff'})}
  else if(t<CU.c5){const u=t-CU.c4;plain();SN.plug.visible=false;fumes(t,true,true);IN.draw(t);IN.vents.forEach(v=>v.material.color.set((t*4%1)<0.5?0xFF7A1A:0xFFB02E));IN.glass.position.y=2.17;
    inGuy(t,{expr:'relieved',reachL:[0.3,1.3,1.05],reachR:[-0.3,1.3,1.05],poleL:[1,-0.5,0],poleR:[-1,-0.5,0],curlL:0.9,curlR:0.9,headYaw:0.15*Math.sin(t*1.5)});
    IN.cam.fov=42;IN.cam.updateProjectionMatrix();IN.shot(mix([-4.6,2.7,2.6],[-4.2,2.6,2.3],ease(seg(u,0,1.9))),[0.0,1.75,-0.1]);flash(t,CU.c4,0.15);
    step(3,'SAVE GAS + STAY SAFE','HEATER 10 MIN AN HOUR',t,CU.c4,CU.c5,ORG);timerPie(W*0.78,1180,110,seg(u,0.2,1.4),t);heatWaves(W*0.25,1200,t)}
  else if(t<CU.c6){const u=t-CU.c5;plain();SN.plug.visible=false;fumes(t,true,true);IN.draw(t);IN.glass.position.y=2.17-0.18*ease(seg(u,0.1,0.5));
    inGuy(t,{expr:'happy',reachL:[1.05,1.62,0.55],poleL:[1,-0.6,0],curlL:0.5,reachR:[-0.3,1.3,1.05],poleR:[-1,-0.5,0],curlR:0.9,headYaw:0.7});
    IN.cam.fov=42;IN.cam.updateProjectionMatrix();IN.shot([-4.3,2.5,-1.6],[0.7,1.8,0.7]);flash(t,CU.c5,0.15);
    pill('4. CRACK A WINDOW',W/2,330,66,CYAN,'#111',t,CU.c5,CU.c6);windowGap(W*0.72,1180,1.0*pop(t,CU.c5+0.1),t);airArrows(W*0.3,1150,t)}
  else if(t<CU.c7){const u=t-CU.c6;plain();SN.plug.visible=false;SN.flag.visible=true;const fw=t*9;SN.flagM.rotation.y=0.25*Math.sin(fw);SN.flag.rotation.y=-0.6+0.15*Math.sin(t*3);
    SN.plow.visible=u>0.6;SN.plow.position.set(lerp(-20,-6,ease(seg(u,0.6,2.0))),0,-3.4);SN.beacon.material.color.set((t*3%1)<0.5?0xFF8A00:0x6A3000);
    putGuy(SN.S,2.6,0,2.1,0.2);const wv=Math.sin(t*10);P(t,{expr:u<0.9?'determined':'excited',armL:[2.5+0.2*wv,0.2],armR:[2.5-0.2*wv,-0.2],bendL:0.5,bendR:0.5,curlL:0,curlR:0,jump:u>0.9?0.12*Math.abs(Math.sin(t*6)):0});
    SN.snow(t,-2,0);SN.shot(mix([8.5,4.6,12.5],[7.6,4.0,11.2],ease(seg(u,0,1.9))),[0.2,1.2,0.6]);flash(t,CU.c6,0.15);
    step(5,'SO RESCUERS SEE YOU','TIE SOMETHING BRIGHT',t,CU.c6,CU.c7,ORG);comic('SPOTTED!',W*0.28,1200,96,t,CU.c6+1.1,{life:0.8,rot:-0.1,fill:YEL})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c7,0.15)}
  vignette();captions(t)};
