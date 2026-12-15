// ===== Why do you get sick more in winter? (body/everyday, #winter) =====
const TT=16.1;
const CU={c1:2.25,c2:4.25,c3:7.55,c4:10.9,c5:12.45,c6:15.75};
guy.outfit({headphones:1});
// ---------- original cartoon germ ----------
function makeGerm(col=0x6BD86B,s=1){const g3=new THREE.Group();const M=toon(col),D=toon(0x3E9E48);part(g3,SPH,M,[0,0,0],[0.22*s,0.22*s,0.22*s],[0,0,0],0.01);
  for(let i=0;i<14;i++){const y=1-2*(i+0.5)/14,r2=Math.sqrt(1-y*y),th=i*2.4;const n=V(r2*Math.cos(th),y,r2*Math.sin(th));const sp=part(g3,new THREE.ConeGeometry(0.04*s,0.12*s,6),D,n.clone().multiplyScalar(0.24*s).toArray(),[1,1,1],[0,0,0],0);sp.quaternion.setFromUnitVectors(V(0,1,0),n);part(g3,SPH,D,n.clone().multiplyScalar(0.31*s).toArray(),[0.035*s,0.035*s,0.035*s],[0,0,0],0)}
  for(const x of [-0.07,0.07]){part(g3,SPH,toon(0xFFFFFF),[x*s,0.05*s,0.19*s],[0.05*s,0.06*s,0.03*s],[0,0,0],0);part(g3,SPH,basic(0x111111),[x*s,0.05*s,0.215*s],[0.022*s,0.028*s,0.01*s],[0,0,0],0)}
  part(g3,new THREE.TorusGeometry(0.05*s,0.012*s,6,12,PI),basic(0x1A3A1A),[0,-0.06*s,0.2*s],[1,1,1],[0,0,0],0);return g3}
// ---------- snowy night street ----------
const SN=(()=>{const S=new THREE.Scene();S.add(new THREE.HemisphereLight(0xFFFFFF,0x8899BB,1.6));const dl=new THREE.DirectionalLight(0xFFFFFF,1.8);dl.position.set(-3,6,5);S.add(dl);const o={S};
  part(S,new THREE.PlaneGeometry(300,300),toon(0xF2F7FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(300,3),toon(0xC9D6E8),[0,0.005,-3.2],[1,1,1],[-PI/2,0,0],0);
  const hc=[0xE0574F,0x3FA8FF,0xFFB38A,0x7FE0D6,0xB59CFF];
  for(let i=0;i<9;i++){const h=new THREE.Group();h.position.set(-16+i*4.2,0,-8-hash(i)*2);S.add(h);part(h,new THREE.BoxGeometry(3.2,2.6,2.6),toon(hc[i%5]),[0,1.3,0],[1,1,1],[0,0,0],0.02);
    part(h,new THREE.CylinderGeometry(0.01,2.4,1.3,4,1),toon(0xFFFFFF),[0,3.25,0],[1,1,0.85],[0,PI/4,0],0.015);for(const x of [-0.8,0.8])part(h,new THREE.PlaneGeometry(0.6,0.6),basic(0xFFE7A0),[x,1.5,1.31],[1,1,1],[0,0,0],0);part(h,new THREE.PlaneGeometry(0.6,1.1),toon(0x6B4426),[0,0.55,1.31],[1,1,1],[0,0,0],0)}
  for(let i=0;i<12;i++){const tr=new THREE.Group();tr.position.set((i%2?1:-1)*(3+hash(i*3)*9),0,-4.8-hash(i*5)*6);S.add(tr);part(tr,cap(0.12,0.6),toon(0x6B4426),[0,0.3,0]);for(let k=0;k<3;k++){part(tr,new THREE.ConeGeometry(0.9-k*0.22,0.9,10),toon(0x2E7D4F),[0,0.9+k*0.55,0],[1,1,1],[0,0,0],0.01);part(tr,new THREE.ConeGeometry(0.75-k*0.2,0.35,10),toon(0xFFFFFF),[0,1.22+k*0.55,0],[1,1,1],[0,0,0],0)}}
  for(let i=0;i<10;i++)part(S,SPH,toon(0xFFFFFF),[(hash(i*2.2)-0.5)*16,0,-1.5-hash(i*4.4)*3],[0.6+hash(i),0.25,0.5+hash(i*3)],[0,0,0],0.006);
  const N=500;o.snow=new THREE.InstancedMesh(new THREE.SphereGeometry(0.03,5,4),basic(0xFFFFFF),N);S.add(o.snow);
  o.fall=t=>{const m=new THREE.Matrix4();for(let k=0;k<N;k++){const x=(hash(k*1.7)-0.5)*14,z=(hash(k*2.9))*-10+4,y=(((hash(k*3.3)*6-t*(0.6+0.4*hash(k)))%6)+6)%6;m.makeTranslation(x+0.2*Math.sin(t+k),y,z);o.snow.setMatrixAt(k,m)}o.snow.instanceMatrix.needsUpdate=true};
  o.germs=[0,1,2,3].map(i=>{const gg=makeGerm(i%2?0x8BE04E:0x6BD86B,0.9);S.add(gg);return gg});
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,300);o.shot=(p,l,bgk)=>{o.cam.position.set(...sideP(p,l));o.cam.lookAt(...l);setBG(bgk||'linear-gradient(#0B1440 0%,#24306E 50%,#5A6AA8 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- packed living room ----------
const RM=scene('room');const RMP=makePeople(RM.S,14,1.25);
{const sp=[[-1.0,0.6],[1.0,0.6],[-1.8,0.15],[1.8,0.15],[-1.4,-1.15],[-0.5,-1.35],[0.5,-1.35],[1.4,-1.15],[-2.6,0.9],[2.6,0.9],[-2.4,-0.6],[2.4,-0.6],[-0.9,-2.1],[0.9,-2.1]];sp.forEach((q,k)=>RMP.set(k,q[0],0,q[1],Math.atan2(-q[0],0.55-q[1])));RMP.done()}
const RG=[0,1,2,3,4,5].map(i=>{const gg=makeGerm(0x6BD86B,0.55);RM.S.add(gg);return gg});
// ---------- humidity stage ----------
const HS=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(60,60),toon(0x3A4A7A),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(60,20),toon(0x2C3A66),[0,10,-3],[1,1,1],[0,0,0],0);
  // frosty window
  const wt=canvasTex(256,320);{const c=wt.ctx;const gr=c.createLinearGradient(0,0,0,320);gr.addColorStop(0,'#0E1A4A');gr.addColorStop(1,'#3A4C8A');c.fillStyle=gr;c.fillRect(0,0,256,320);c.fillStyle='#fff';for(let i=0;i<60;i++){c.beginPath();c.arc(hash(i)*256,hash(i*3)*320,2+hash(i*5)*3,0,7);c.fill()}c.fillStyle='rgba(220,240,255,0.55)';for(const [x,y] of [[0,0],[256,0],[0,320],[256,320]]){c.beginPath();c.arc(x,y,90,0,7);c.fill()}}
  part(S,new THREE.PlaneGeometry(1.6,2.0),new THREE.MeshBasicMaterial({map:wt.tx}),[-1.7,2.3,-2.98],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(1.8,0.1,0.2),toon(0xEDE2CC),[-1.7,1.25,-2.9],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.08,2.0,0.1),toon(0xEDE2CC),[-1.7,2.3,-2.95],[1,1,1],[0,0,0],0);
  // radiator
  const rd=new THREE.Group();rd.position.set(1.6,0,-2.7);S.add(rd);for(let i=0;i<7;i++)part(rd,new THREE.BoxGeometry(0.14,0.9,0.22),toon(0xEDEFF4),[-0.45+i*0.15,0.6,0],[1,1,1],[0,0,0],0.02);
  o.germs=[0,1,2].map(i=>{const gg=makeGerm(0x8BE04E,0.8);S.add(gg);return gg});
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...sideP(p,l));o.cam.lookAt(...l);setBG('room');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function titleW(a){if(a<=0)return;g.save();g.globalAlpha=a;txt('WHY DO YOU GET',W/2,190,70,{sw:16});txt('SICK MORE',W/2,310,130,{fill:'#9BFFB8',sw:26});txt('IN WINTER?',W/2,440,120,{fill:CYAN,sw:24});g.restore()}
function thermo(x,y,s,f,col=RED){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-26,-170,52,220,26);g.fill();g.stroke();g.beginPath();g.arc(0,70,44,0,7);g.fill();g.stroke();
  g.fillStyle=col;g.beginPath();g.arc(0,70,32,0,7);g.fill();rr(-13,50-200*f,26,200*f+10,13);g.fill();g.restore()}
function gauge(x,y,R,v,t){g.save();g.translate(x,y);panel(0,R*0.15,R*2.4,R*1.9,'rgba(10,12,25,0.92)',CYAN,40);g.lineWidth=40;g.lineCap='butt';
  for(const [a0,a1,c] of [[PI,PI*1.4,'#FF8A3D'],[PI*1.4,PI*1.65,'#5BE37A'],[PI*1.65,PI*2,'#3FA8FF']]){g.strokeStyle=c;g.beginPath();g.arc(0,R*0.35,R*0.8,a0,a1);g.stroke()}
  const a=PI+PI*v/100;g.strokeStyle='#fff';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(0,R*0.35);g.lineTo(Math.cos(a)*R*0.7,R*0.35+Math.sin(a)*R*0.7);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,R*0.35,16,0,7);g.fill();
  txt(Math.round(v)+'%',0,R*0.35+80,70,{fill:v<40?'#FF8A3D':'#fff',sw:12});txt('HUMIDITY',0,-R*0.62,40,{fill:CYAN,stroke:0});g.restore()}
function noseDiagram(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,900,640,'rgba(255,248,236,0.97)','#111',40);
  // nose side profile
  g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=9;g.beginPath();g.moveTo(-380,-260);g.lineTo(-150,-250);g.quadraticCurveTo(-40,-80,60,60);g.quadraticCurveTo(80,110,10,120);g.lineTo(-120,120);g.lineTo(-120,260);g.lineTo(-380,260);g.closePath();g.fill();g.stroke();
  g.fillStyle='#FF9EC2';g.beginPath();g.moveTo(-150,-210);g.quadraticCurveTo(-60,-60,20,70);g.lineTo(-90,80);g.quadraticCurveTo(-130,-40,-200,-200);g.closePath();g.fill();g.stroke();
  // defenders (EVs): little blue bubbles; ~42% vanish as k rises
  for(let i=0;i<24;i++){const f=hash(i*3.3),px=lerp(-170,0,f)+(hash(i*5)-0.5)*40,py=lerp(-170,60,f)+(hash(i*7)-0.5)*30;const gone=hash(i*9.1)<0.42*k;if(gone)continue;const wob=Math.sin(t*5+i)*4;
    g.fillStyle='#3FA8FF';g.beginPath();g.arc(px+wob,py,13,0,7);g.fill();g.lineWidth=4;g.stroke()}
  // germs drifting in
  for(let i=0;i<5;i++){const ph=((t*0.35+i/5)%1);const gx=280-ph*300,gy=60+Math.sin(ph*6+i)*30-i*24;g.fillStyle='#6BD86B';g.strokeStyle='#111';g.lineWidth=4;g.beginPath();for(let q=0;q<16;q++){const a=q/16*PI*2,rr2=q%2?18:26;g.lineTo(gx+Math.cos(a+t)*rr2,gy+Math.sin(a+t)*rr2)}g.closePath();g.fill();g.stroke()}
  txt('NOSE DEFENDERS',-120,-290,40,{fill:'#111',stroke:0});bar(140,-200,300,56,1-0.42*k,'#3FA8FF','');txt(Math.round(100-42*k)+'%',290,-172,40,{fill:'#fff',sw:8});
  txt('COLD NOSE',290,180,40,{fill:CYAN,sw:8});txt('9°F COOLER',290,235,40,{fill:'#111',stroke:0});g.restore()}
// ---------- staging ----------
function germOrbit(list,cx,cy,cz,t,R=0.9,s=1){list.forEach((gg,i)=>{const a=t*1.1+i/list.length*PI*2;gg.visible=true;gg.position.set(cx+Math.cos(a)*R,cy+0.25*Math.sin(t*2+i)+(i%2)*0.3,cz+Math.sin(a)*R*0.6);gg.rotation.set(t+i,t*0.7,0);gg.scale.setScalar(s)})}
const OC0=[0.9,2.1,8.6],OC1=[0.7,2.0,7.6],OL=[0,1.3,0];
function openShot(tt){SN.fall(tt);putGuy(SN.S,0,0,0,0.1);const sh=Math.sin(tt*38)*0.025;
  P(tt,{expr:'sad',mouth:'o',mouthSize:0.5,armL:[0.55,0.75],armR:[0.55,-0.75],bendL:1.9,bendR:1.9,curlL:1,curlR:1,twistL:0.4,twistR:0.4,headRoll:sh*2,jump:0.004*Math.sin(tt*40),headPitch:0.1});
  holder.position.x=sh;SN.germs.forEach((gg,i)=>{gg.visible=true;const sd=i%2?1:-1;gg.position.set(sd*(1.15+0.35*Math.floor(i/2))+0.08*Math.sin(tt*2+i),1.35+0.7*Math.floor(i/2)+0.15*Math.sin(tt*2.6+i*1.7),0.3);gg.rotation.set(tt*0.8+i,tt+i,0);gg.scale.setScalar(0.95)});SN.shot(mix(OC0,OC1,ease(seg(tt<0?0:tt,0,CU.c1))),OL);
  const hp=proj(V(0.55,2.35,0.2),SN.cam);thermo(Math.min(W-120,hp[0]+150),hp[1]+40,0.75,0.55+0.25*Math.sin(tt*2),RED);comic('BRRR!',W*0.24,980,90,tt,tt-((tt%1.2)+1.2)%1.2,{life:0.8,rot:-0.1,fill:CYAN})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);for(const q of [...SN.germs,...RG,...HS.germs])q.visible=false;RMP.vis(false);
  if(t<CU.c1){openShot(t);titleW(1-seg(t,CU.c1-0.25,CU.c1))}
  else if(t<CU.c2){const u=t-CU.c1;SN.fall(t);putGuy(SN.S,0,0,0,-0.15);
    P(t,{expr:u<0.8?'confused':'happy',mouth:u<0.8?'frown':'grin',armL:[2.3,0.6],armR:[2.3,-0.6],bendL:0.5,bendR:0.5,curlL:0,curlR:0,headPitch:-0.25,lookY:0.6,jump:0.04*Math.abs(Math.sin(u*5))*seg(u,0.8,1)});
    SN.shot(mix([-1.8,1.4,8.0],[-2.0,1.3,7.2],ease(seg(u,0,2))),[0,1.75,0]);flash(t,CU.c1,0.15);
    pill('COLD AIR ≠ GERMS',W/2,250,70,CYAN,'#111',t,CU.c1+0.1,CU.c2);if(u>0.6){thermo(W*0.2,700,0.8,0.15,BLU);bigX(W*0.2,690,0.75,t,CU.c1+0.75)}
    comic('COLDS COME FROM VIRUSES',W/2,1620,44,t,CU.c1+0.9,{life:1.1,fill:'#9BFFB8'})}
  else if(t<CU.c3){const u=t-CU.c2;RMP.vis(true);putGuy(RM.S,0,0.0,0.55,0);tvDraw(RM,(c,w,h)=>{c.fillStyle='#1A2A6A';c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<40;i++){c.beginPath();c.arc(hash(i)*w,((hash(i*3)*h+t*60*(0.5+hash(i)))%h),3+hash(i*7)*4,0,7);c.fill()}});
    P(t,{expr:u<1.5?'happy':'scared',wide:u>1.5,armL:[0.3,0.15],armR:[0.3,-0.15],bendL:1.4,bendR:1.4,curlL:0.8,curlR:0.8,headYaw:0.45*Math.sin(u*1.6),look:0.6*Math.sin(u*1.6),jump:0.01*Math.sin(t*3)});
    RG.forEach((gg,i)=>{const ph=(u*0.45+i/6)%1;const a=i*1.1;gg.visible=u>0.4;gg.position.set(lerp(-2.8,2.8,ph),2.1+0.3*Math.sin(t*2+i),-1.6+2.0*Math.sin(ph*PI)+0.3*Math.cos(a));gg.rotation.set(t,t*0.6+i,0)});
    RM.shot(mix([0.6,5.2,9.2],[0.4,4.6,8.2],ease(seg(u,0,3.3))),[0,0.9,-0.3]);flash(t,CU.c2,0.15);
    pill('PACKED INSIDE',W/2,240,72,ORG,'#111',t,CU.c2+0.1,CU.c3);if(u>1.3)pill('SAME AIR = SHARED GERMS',W/2,370,48,'#111','#9BFFB8',t,CU.c2+1.3,CU.c3);
    comic('COUGH!',W*0.2,860,80,t,CU.c2+1.6,{life:0.6,rot:-0.1,fill:'#9BFFB8'});comic('ACHOO!',W*0.8,800,80,t,CU.c2+2.3,{life:0.6,rot:0.1,fill:'#9BFFB8'})}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(HS.S,0.4,0,0,-0.3);const hum=lerp(55,25,ease(seg(u,0.2,1.6)));
    P(t,{expr:u<1.6?'thinking':'shocked',reachR:L(-0.5,1.95,0.55),poleR:[-1,-0.4,0],curlR:0,armL:[0.5,0.3],bendL:1.3,curlL:0.6,headYaw:0.3,look:-0.5,lookY:0.5});
    HS.germs.forEach((gg,i)=>{gg.visible=true;gg.position.set(-1.2+i*0.9+0.15*Math.sin(t*1.3+i),2.6+0.25*Math.sin(t*1.7+i*2),-1.0+i*0.3);gg.rotation.set(t*0.5,t+i,0);gg.scale.setScalar(1+0.15*seg(u,1.6,2.5))});
    HS.shot(mix([0.6,2.0,6.0],[0.3,2.1,5.3],ease(seg(u,0,3.3))),[0.0,1.75,-0.5]);flash(t,CU.c3,0.15);
    gauge(W/2,420,200,hum,t);if(u>1.7)pill('FLU SURVIVES LONGER',W/2,830,58,'#9BFFB8','#111',t,CU.c3+1.7,CU.c4);
    comic('DRY!',W*0.8,700,90,t,CU.c3+1.0,{life:0.8,rot:0.12,fill:ORG});if(u>2.0)comic('HEH HEH',W*0.25,760,60,t,CU.c3+2.0,{life:1.0,rot:-0.1,fill:'#9BFFB8'})}
  else if(t<CU.c5){const u=t-CU.c4;SN.fall(t);putGuy(SN.S,0,0,0,0.25);
    P(t,{expr:u<0.7?'confused':'shocked',mouth:'o',mouthSize:0.7,armL:[0.55,0.75],armR:[0.55,-0.75],bendL:1.9,bendR:1.9,curlL:1,curlR:1,twistL:0.4,twistR:0.4,headRoll:0.05*Math.sin(t*30),headPitch:0.05,look:-0.2,lookY:-0.5});
    SN.shot(mix([0.9,2.2,3.6],[0.7,2.15,3.0],ease(seg(u,0,1.55))),[0,1.85,0]);flash(t,CU.c4,0.15);
    const np=proj(headW(-0.03,0.33),SN.cam);g.save();g.globalAlpha=0.55+0.25*Math.sin(t*8);g.strokeStyle=CYAN;g.lineWidth=10;for(let i=0;i<3;i++){g.beginPath();g.arc(np[0],np[1],70+i*40+((t*80)%40),0,7);g.stroke()}g.restore();
    thermo(W*0.82,640,0.9,lerp(0.7,0.25,ease(seg(u,0.1,1.2))),BLU);pill('CHILLY NOSE',W/2,250,72,CYAN,'#111',t,CU.c4+0.05,CU.c5);comic('SNIFF',W*0.22,900,80,t,CU.c4+0.4,{life:0.7,rot:-0.1,fill:'#fff'})}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(HS.S,0,0,0.4,0.1);
    P(t,{expr:u<1.2?'scared':u<2.3?'shocked':'sad',mouth:'o',mouthSize:u<2.3?1.1:0.5,wide:u<2.3,armL:[0.7,0.8],armR:[0.7,-0.8],bendL:1.7,bendR:1.7,curlL:1,curlR:1,headYaw:0.2,headPitch:-0.15,lookY:0.6});
    HS.shot([0.3,1.7,7.4],[0.1,2.55,0]);flash(t,CU.c5,0.15);
    noseDiagram(W/2,560,1.0*pop(t,CU.c5+0.05),ease(seg(u,0.6,2.4)),t);
    if(u>2.2)pill('≈ 40% FEWER DEFENDERS',W/2,1010,56,RED,'#fff',t,CU.c5+2.2,CU.c6);comic('UH OH',W*0.8,1180,80,t,CU.c5+1.3,{life:0.8,rot:0.1,fill:YEL})}
  else{openShot(t-TT);flash(t,CU.c6,0.15);titleW(seg(t,TT-0.3,TT-0.1))}
  vignette();captions(t)};
