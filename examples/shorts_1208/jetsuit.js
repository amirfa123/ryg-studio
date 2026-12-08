// ===== Could a real person fly with an Iron Man jet suit? (pop culture, Avengers: Doomsday Dec 18) =====
const TT=17.9;
const CU={c1:3.0,c2:4.8,c3:8.7,c4:10.85,c5:13.95,c6:16.35};
guy.outfit({shades:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
// ---------- original jet suit (2 pods per forearm + 1 back engine) ----------
const MET=toon(0x3A3F4E),MET2=toon(0xC9CED8),FL1=basic(0xFF7A1A),FL2=basic(0xFFE680);
const PODS=[],FLAMES=[];
for(const k of ['L','R']){const a=guy.arms[k],s=a.userData.s,el=a.userData.el;
  part(el,new THREE.TorusGeometry(0.115,0.025,8,20),MET,[0,-0.12,0],[1,1,1],[PI/2,0,0],0.004);
  for(const dz of [-0.07,0.07]){const p=new THREE.Group();p.position.set(s*0.17,-0.2,dz);el.add(p);part(p,new THREE.CylinderGeometry(0.055,0.06,0.3,16),MET2,[0,0,0],[1,1,1],[0,0,0],0.006);part(p,new THREE.CylinderGeometry(0.045,0.055,0.06,16),MET,[0,-0.17,0],[1,1,1],[0,0,0],0.004);
    const f=new THREE.Group();f.position.set(0,-0.2,0);p.add(f);part(f,new THREE.ConeGeometry(0.05,0.4,12),FL1,[0,-0.2,0],[1,1,1],[PI,0,0],0);part(f,new THREE.ConeGeometry(0.028,0.26,10),FL2,[0,-0.13,0],[1,1,1],[PI,0,0],0);PODS.push(p);FLAMES.push(f)}}
const PACK=new THREE.Group();PACK.position.set(0,1.28,-0.47);guy.up.add(PACK);part(PACK,new THREE.BoxGeometry(0.42,0.5,0.08),MET,[0,0,0.04],[1,1,1],[0,0,0],0.01);part(PACK,new THREE.CylinderGeometry(0.1,0.11,0.55,18),MET2,[0,-0.05,-0.08],[1,1,1],[0,0,0],0.008);
for(const s of [-1,1])part(PACK,cap(0.025,0.5),MET,[s*0.18,0.25,0.25],[1,1,1],[0.5,0,0],0);
{const f=new THREE.Group();f.position.set(0,-0.36,-0.08);PACK.add(f);part(f,new THREE.ConeGeometry(0.08,0.55,12),FL1,[0,-0.27,0],[1,1,1],[PI,0,0],0);part(f,new THREE.ConeGeometry(0.045,0.36,10),FL2,[0,-0.18,0],[1,1,1],[PI,0,0],0);PODS.push(PACK);FLAMES.push(f)}
function thrust(t,k){FLAMES.forEach((f,i)=>{const fl=k*(0.85+0.25*Math.sin(t*47+i*2.1)+0.1*Math.sin(t*83+i));f.visible=k>0.02;f.scale.set(Math.max(0.3,k),Math.max(0.01,fl),Math.max(0.3,k))})}
// ---------- beach / ocean set ----------
const BE=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  o.water=part(S,new THREE.PlaneGeometry(400,200),toon(0x2E9FD8),[0,0,-97],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(400,30),toon(0xF2D59A),[0,0.02,18],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(400,0.6),basic(0xFFFFFF),[0,0.03,3.1],[1,1,1],[-PI/2,0,0],0);
  o.foam=[];for(let i=0;i<70;i++){const m=part(S,new THREE.PlaneGeometry(1.2+hash(i)*2.5,0.08),basic(0xCFF2FF),[(hash(i*3)-0.5)*80,0.03,2.5-hash(i*7)*40],[1,1,1],[-PI/2,0,0],0);m.userData.x0=m.position.x;o.foam.push(m)}
  for(let k=-6;k<6;k++)if(Math.abs(k*5.5+1.5)>4.5)palm(S,k*5.5+1.5,6.5+hash(k)*2,1.2,0.15+0.1*hash(k*3),hash(k*5)*6);
  // landing pad
  o.pad=new THREE.Group();o.pad.position.set(0,0.02,4.6);S.add(o.pad);part(o.pad,new THREE.CylinderGeometry(1.2,1.2,0.06,40),toon(0x2A2A35),[0,0.03,0]);part(o.pad,new THREE.TorusGeometry(0.95,0.05,8,40),basic(0xFFD23F),[0,0.07,0],[1,1,1],[PI/2,0,0],0);
  // distant island + boat
  part(S,SPH,toon(0x4FB860),[-30,-0.6,-60],[14,4,6],[0,0,0],0.02);part(S,SPH,toon(0x3E9A50),[25,-0.5,-75],[18,5,7],[0,0,0],0.02);
  o.spray=[];for(let i=0;i<40;i++){const m=part(S,SPH,basic(0xFFFFFF),[0,0,0],[0.12,0.12,0.12],[0,0,0],0);m.visible=false;o.spray.push(m)}
  o.ring=part(S,new THREE.TorusGeometry(1,0.06,8,40),basic(0xFFFFFF),[0,0.05,0],[1,1,1],[PI/2,0,0],0);o.ring.visible=false;
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,400);o.shot=(p,l,fov=34)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
function foamScroll(dx){BE.foam.forEach(m=>{m.position.x=((m.userData.x0-dx)%80+120)%80-40})}
function sprayAt(x,z,t,on,rad=1.2){BE.spray.forEach((m,i)=>{m.visible=on;if(!on)return;const k=(t*1.6+hash(i))%1,a=hash(i*3)*PI*2;m.position.set(x+Math.cos(a)*rad*(0.4+k),0.05+Math.sin(k*PI)*0.7,z+Math.sin(a)*rad*(0.4+k));m.scale.setScalar(0.12*(1-k)+0.03)});
  BE.ring.visible=on;BE.ring.position.set(x,0.05,z);BE.ring.scale.setScalar(rad*(1+0.3*Math.sin(t*12)))}
// ---------- 2D ----------
function badge(n,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,0,48,0,7);g.fill();g.stroke();txt(String(n),0,3,64,{fill:'#111',stroke:0});g.restore()}
function leader(x0,y0,x1,y1,a){g.save();g.globalAlpha=a;g.strokeStyle='#fff';g.lineWidth=6;g.setLineDash([14,10]);g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.restore()}
function hpBars(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,860,380,'rgba(10,12,25,0.9)',ORG,36);
  const rows=[['NORMAL CAR',150,'#9AA0AA'],['JET SUIT',1050,ORG]];rows.forEach(([lab,v,c],i)=>{const k=easeOut(clamp(f*2-i*0.6));txt(lab,-370,-70+i*140,40,{fill:'#fff',stroke:0,align:'left'});g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=6;rr(-370,-40+i*140,700*v/1050*k,56,16);g.fill();g.stroke();
    txt(Math.round(v*k).toLocaleString('en-US')+(i?'+':'')+' HP',300,-70+i*140,40,{fill:c,stroke:0,align:'right'})});g.restore()}
function fuel(x,y,s,f,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,560,200,'rgba(10,12,25,0.9)',f<0.2?RED:GRN,40);txt('FUEL',-170,-2,52,{fill:'#fff',stroke:0});
  g.fillStyle='rgba(255,255,255,0.15)';rr(-70,-36,300,72,20);g.fill();const c=f<0.2?((t*6)%1<0.5?RED:'#7A1A1A'):f<0.5?YEL:GRN;g.fillStyle=c;if(f>0.01){rr(-66,-32,292*f,64,16);g.fill()}g.restore()}
function streaksH(t,a){g.save();g.globalAlpha=a;g.strokeStyle='rgba(255,255,255,0.7)';g.lineCap='round';for(let i=0;i<26;i++){const y=500+hash(i*3.3)*1100,len=120+hash(i)*260,x=W-((t*2600+hash(i*7)*W*2)%(W*2+400))+200;g.lineWidth=4+hash(i*9)*6;g.beginPath();g.moveTo(x,y);g.lineTo(x+len,y);g.stroke()}g.restore()}
function speedo(v,t){const s=Math.round(v);g.save();g.translate(W/2,250);g.fillStyle='rgba(10,12,25,0.85)';rr(-330,-85,660,170,40);g.fill();g.strokeStyle='#FFD23F';g.lineWidth=6;g.stroke();txt(String(s),40,-6,104,{stroke:0,align:'right'});txt('MPH',70,8,56,{stroke:0,fill:'#FFD23F',align:'left'});g.restore()}
// ---------- staging ----------
const O0=[0.9,2.1,12.6],OL=[0,1.75,4.6];
function standPad(t,o={}){putGuy(BE.S,0,0.08,4.6,0);foamScroll(t*0.6);sprayAt(0,0,0,false);setBG('sunset')}
function openShot(tt){standPad(tt);thrust(tt,0.08+0.05*Math.sin(tt*3));const sh=Math.sin(tt*2.2);
  P(tt,{expr:tt<1.6?'excited':'scared',armL:[0.45,0.1],armR:[0.45,0.1],bendL:0.5,bendR:0.5,curlL:1,curlR:1,headPitch:-0.25,headYaw:0.1*sh,jump:0.01*sh});
  BE.shot(mix(O0,[0.7,2.0,11.6],ease(seg(tt,0,CU.c1))),OL)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('COULD YOU REALLY FLY',W/2,190,72,{sw:14});txt('WITH AN IRON MAN',W/2,300,92,{fill:'#fff',sw:18});txt('JET SUIT?',W/2,440,150,{fill:YEL,sw:30});g.restore()}
  else if(t<CU.c2){const u=t-CU.c1;standPad(t);const lift=ease(seg(u,0.15,1.6));holder.position.y=0.08+2.6*lift;thrust(t,0.4+0.8*seg(u,0,0.3));sprayAt(0,4.6,t,u>0.1&&lift<0.7,1.4);
    P(t,{expr:'excited',armL:[0.35,0.05],armR:[0.35,0.05],bendL:0.15,bendR:0.15,curlL:1,curlR:1,legL:[0.15,0.35,0],legR:[-0.05,0.15,0],headPitch:-0.1});
    BE.shot(mix([2.4,1.0,12.8],[2.0,1.4,12.0],ease(seg(u,0,1.8))),[0,1.6+2.4*lift,4.6],36);flash(t,CU.c1,0.15);
    comic('YES!',W*0.5,560,170,t,CU.c1+0.35,{life:1.2,rot:-0.08,fill:GRN});comic('WHOOSH',W*0.25,1250,80,t,CU.c1+0.2,{life:0.8,rot:-0.12,fill:'#fff'})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 42%,#3A4A9E,#0E1238 82%)');putGuy(S.S,0,0.15+0.05*Math.sin(t*3),0,-2.1);thrust(t,0.75);
    P(t,{expr:u<1.8?'smug':'happy',armL:[0.55,0.05],armR:[0.55,0.05],bendL:0.2,bendR:0.2,curlL:1,curlR:1,headYaw:-0.6,legL:[0.1,0.25,0],legR:[-0.05,0.1,0]});
    S.shot([1.6,1.8,6.2],[0,1.2,0]);flash(t,CU.c2,0.15);
    const pts=PODS.map(p=>{p.updateWorldMatrix(true,false);return proj(new THREE.Vector3().setFromMatrixPosition(p.matrixWorld),S.cam)});
    const BX=[[W*0.13,760],[W*0.13,1000],[W*0.87,760],[W*0.87,1000],[W*0.5,560]];const cols=[CYAN,CYAN,PINK,PINK,ORG];
    pts.forEach((p,i)=>{const t0=CU.c2+0.5+i*0.42;if(t<t0)return;const k=pop(t,t0,0.3);leader(BX[i][0],BX[i][1],p[0],p[1],seg(t,t0,t0+0.2));badge(i+1,BX[i][0],BX[i][1],1.1*k,cols[i])});
    pill('5 MINI JET ENGINES',W/2,330,64,ORG,'#111',t,CU.c2+0.2,CU.c3);if(u>2.6){txtA('2 PER ARM + 1 ON THE BACK',W/2,1540,50,seg(u,2.6,2.9),{fill:'#fff',sw:12})}}
  else if(t<CU.c4){const u=t-CU.c3;setBG('sunset');putGuy(BE.S,0,1.6+0.08*Math.sin(t*3),-4,0.3);foamScroll(t*0.6);thrust(t,1.25);sprayAt(0,-4,t,true,1.1);
    P(t,{expr:'excited',armL:[0.3,0.05],armR:[0.3,0.05],bendL:0.1,bendR:0.1,curlL:1,curlR:1,legL:[0.1,0.3,0],legR:[0,0.1,0],headPitch:-0.05});
    BE.shot(mix([-3.0,1.4,4.5],[-2.5,1.5,3.6],ease(seg(u,0,2))),[0,2.1,-4],38);flash(t,CU.c3,0.15);
    hpBars(W/2,330,0.85*pop(t,CU.c3+0.1),seg(u,0.2,1.6));comic('VROOM!',W*0.75,1300,90,t,CU.c3+0.9,{life:0.7,rot:0.1,fill:ORG})}
  else if(t<CU.c5){const u=t-CU.c4;setBG('sunset');putGuy(BE.S,0,2.2+0.15*Math.sin(t*4),-6,0);holder.rotation.set(0,-0.35,-1.05);foamScroll(t*26);thrust(t,1.4);sprayAt(0,0,0,false);
    P(t,{expr:u<1.2?'excited':'happy',armL:[0.15,0.1],armR:[0.15,0.1],bendL:0.1,bendR:0.1,curlL:1,curlR:1,legL:[0.05,0.15,0],legR:[0,0.05,0],headPitch:-0.3,headRoll:0});
    BE.shot([0.3,2.6,2.2],[0.6,2.9,-6],44);flash(t,CU.c4,0.15);streaksH(t,0.8);
    const v=85*ease(seg(u,0.2,2.2));speedo(v,t);if(u>2.2)pill('WORLD RECORD ≈ 85 MPH',W/2,450,56,YEL,'#111',t,CU.c4+2.2,CU.c5);comic('ZOOM!',W*0.25,1250,100,t,CU.c4+0.6,{life:0.8,rot:-0.1,fill:YEL})}
  else if(t<CU.c6){const u=t-CU.c5;setBG('sunset');const fu=1-seg(u,0,1.1);const drop=seg(u,1.35,1.8);const sink=seg(u,1.8,2.2);
    putGuy(BE.S,0,lerp(2.4,-0.6,drop*drop)-0.35*sink+(u>1.8?0.05*Math.sin(t*3):0),-4,0.2);foamScroll(t*0.6);
    const sput=u<1.1?1:u<1.35?((t*12)%1<0.5?0.6:0.05):0;thrust(t,sput);sprayAt(0,-4,t,u>1.75&&u<2.3,1.6);
    P(t,{expr:u<1.1?'determined':u<1.8?'panic':'sad',armL:u<1.35?[0.3,0.05]:[2.4,0.3],armR:u<1.35?[0.3,0.05]:[2.4,0.3],bendL:u<1.35?0.1:0.6,bendR:u<1.35?0.1:0.6,curlL:u<1.35?1:0,curlR:u<1.35?1:0,legL:[0.3,0.6,0],legR:[-0.1,0.3,0],headPitch:u>1.8?0.1:-0.15});
    BE.shot([2.4,2.6,5.0],[0,3.1,-4],38);flash(t,CU.c5,0.15);
    fuel(W/2,300,0.9,fu,t);if(u>0.6)pill('ONLY A FEW MINUTES!',W/2,480,60,RED,'#fff',t,CU.c5+0.6,CU.c6);comic('SPLASH!',W*0.5,1180,130,t,CU.c5+1.8,{life:0.8,rot:-0.08,fill:CYAN});comic('uh oh',W*0.75,820,70,t,CU.c5+1.2,{life:0.6,rot:0.12,fill:'#fff'})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
