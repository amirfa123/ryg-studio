// ===== What should you do if you get stuck in an elevator? (useful scenario, #elevator) =====
const TT=18.45;
const CU={c1:2.82,c1b:4.04,c2:6.02,c3:8.76,c3b:10.36,c4:12.88,c4b:14.55,c5:16.91};
guy.outfit({headphones:1});
// ---------- elevator car (cutaway: no front wall) inside a dark shaft ----------
const EL=(()=>{const S=new THREE.Scene();const hl=new THREE.HemisphereLight(0xFFF4E0,0x50505A,1.5),dl=new THREE.DirectionalLight(0xFFFFFF,1.6);dl.position.set(1,5,6);S.add(hl,dl);const o={S};
  const car=new THREE.Group();S.add(car);o.car=car;const Wl=toon(0xB9C0CA),Dk=toon(0x8D95A2),Fl=toon(0x5A4A3E);
  part(car,new THREE.BoxGeometry(2.3,0.1,2.3),Fl,[0,-0.05,-0.1],[1,1,1],[0,0,0],0.01);
  for(let i=0;i<5;i++)part(car,new THREE.PlaneGeometry(2.2,0.02),toon(0x473A30),[0,0.004,-1.1+i*0.5],[1,1,1],[-PI/2,0,0],0);
  part(car,new THREE.BoxGeometry(2.3,0.1,2.3),toon(0xE8E8EE),[0,2.75,-0.1],[1,1,1],[0,0,0],0.01);
  o.lamp=part(car,new THREE.PlaneGeometry(1.2,0.6),basic(0xFFF8DD),[0,2.69,-0.2],[1,1,1],[PI/2,0,0],0);
  part(car,new THREE.PlaneGeometry(0.7,0.7),basic(0x9AA2AE),[0.5,2.695,0.45],[1,1,1],[PI/2,0,0],0);o.hatch=part(car,new THREE.PlaneGeometry(0.62,0.62),basic(0xC7CDD6),[0.5,2.69,0.45],[1,1,1],[PI/2,0,0],0);
  o.sw={};for(const s of [-1,1]){o.sw[s]=part(car,new THREE.BoxGeometry(0.08,2.8,2.3),Wl,[s*1.15,1.4,-0.1],[1,1,1],[0,0,0],0.01);o.sw['r'+s]=part(car,cap(0.03,1.6),toon(0xD8C27A),[s*1.07,0.95,-0.1],[1,1,1],[PI/2,0,0],0.004)}
  part(car,new THREE.BoxGeometry(2.3,2.8,0.08),Dk,[0,1.4,-1.25],[1,1,1],[0,0,0],0.01);
  o.dL=part(car,new THREE.BoxGeometry(0.62,2.2,0.05),toon(0xCFD5DE),[-0.31,1.1,-1.19],[1,1,1],[0,0,0],0.006);o.dR=part(car,new THREE.BoxGeometry(0.62,2.2,0.05),toon(0xCFD5DE),[0.31,1.1,-1.19],[1,1,1],[0,0,0],0.006);
  o.glowD=part(car,new THREE.PlaneGeometry(1.24,2.2),basic(0xFFF6C8),[0,1.1,-1.2],[1,1,1],[0,0,0],0);
  const ind=canvasTex(256,96);o.ind=ind;part(car,new THREE.PlaneGeometry(0.6,0.22),new THREE.MeshBasicMaterial({map:ind.tx}),[0,2.42,-1.2],[1,1,1],[0,0,0],0);
  // button panel on right wall
  const pn=new THREE.Group();pn.position.set(1.1,1.5,-0.2);pn.rotation.y=-PI/2;car.add(pn);part(pn,new THREE.BoxGeometry(0.3,0.75,0.03),toon(0x2A2D36),[0,0,0],[1,1,1],[0,0,0],0.006);
  for(let i=0;i<4;i++)for(let j=0;j<2;j++)part(pn,new THREE.CylinderGeometry(0.03,0.03,0.02,16),basic(0xE8EDF5),[-0.06+j*0.12,0.24-i*0.11,0.02],[1,1,1],[PI/2,0,0],0);
  o.alarm=part(pn,new THREE.CylinderGeometry(0.045,0.045,0.02,18),basic(0xFF3B30),[-0.06,-0.24,0.02],[1,1,1],[PI/2,0,0],0);o.call=part(pn,new THREE.CylinderGeometry(0.04,0.04,0.02,18),basic(0x3FA0FF),[0.06,-0.24,0.02],[1,1,1],[PI/2,0,0],0);
  // shaft: rails, cables, brakes (only seen in the wide shot)
  const sh=new THREE.Group();S.add(sh);o.sh=sh;
  part(sh,new THREE.BoxGeometry(0.1,30,0.1),toon(0x6A6F7A),[-1.4,5,-0.1]);part(sh,new THREE.BoxGeometry(0.1,30,0.1),toon(0x6A6F7A),[1.4,5,-0.1]);
  part(sh,new THREE.PlaneGeometry(4.2,30),toon(0x2B2E3A),[0,5,-1.6],[1,1,1],[0,0,0],0);
  for(let i=0;i<4;i++)part(sh,cap(0.02,12),toon(0x24262E),[-0.18+i*0.12,8.8,-0.1]);part(sh,new THREE.BoxGeometry(0.6,0.12,0.4),toon(0x3B3F4C),[0,2.86,-0.1]);
  o.brk=[];for(const s of [-1,1])o.brk.push(part(sh,new THREE.BoxGeometry(0.2,0.3,0.25),toon(0xFF8A3D),[s*1.3,0.15,-0.1],[1,1,1],[0,0,0],0.008));
  for(const y of [-3,7])part(sh,new THREE.BoxGeometry(3,0.15,0.2),toon(0x40434F),[0,y,-1.45]);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);o.shot=(p,l,bgk,fov)=>{o.cam.fov=fov||34;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);setBG(bgk||'linear-gradient(#14161E,#2A2D3A)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
function indDraw(txt1,col){const c=EL.ind.ctx;c.fillStyle='#111';c.fillRect(0,0,256,96);c.fillStyle=col||'#FF5A3C';c.font='900 72px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText(txt1,128,52);EL.ind.tx.needsUpdate=true}
function flicker(t){return (Math.sin(t*23)+Math.sin(t*37.7)>1.3)?0.25:1}
function bell2D(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.rotate(0.35*Math.sin(t*30));g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-60,40);g.quadraticCurveTo(-60,-70,0,-70);g.quadraticCurveTo(60,-70,60,40);g.lineTo(75,55);g.lineTo(-75,55);g.closePath();g.fill();g.stroke();g.beginPath();g.arc(0,70,16,0,7);g.fill();g.stroke();g.restore();
  g.save();g.strokeStyle=YEL;g.lineWidth=8;for(let i=0;i<2;i++){const k=(t*2+i*0.5)%1;g.globalAlpha=1-k;g.beginPath();g.arc(x,y,s*(110+k*90),-PI*0.8,-PI*0.2);g.stroke()}g.restore()}
function tag(s,x,y,x2,y2,col){g.save();g.strokeStyle=col;g.lineWidth=7;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();g.fillStyle=col;g.beginPath();g.arc(x2,y2,10,0,7);g.fill();g.restore();txt(s,x,y-34,46,{fill:col,sw:11})}
function airArrows(x,y,t){g.save();g.strokeStyle='#BFF4FF';g.lineWidth=9;g.lineCap='round';for(let i=0;i<3;i++){const k=(t*0.9+i/3)%1;g.globalAlpha=Math.sin(k*PI);const yy=y+k*140;g.beginPath();for(let j=0;j<=10;j++){const xx=x-120+j*24;g.lineTo(xx+(i-1)*30,yy+Math.sin(j*0.9+t*5)*10)}g.stroke()}g.restore()}
// ---------- staging ----------
const OC0=[0.25,1.5,7.2],OC1=[0.15,1.45,6.4],OL=[0,1.35,-0.3];
function resetCar(){EL.sw[-1].visible=true;EL.sw['r-1'].visible=true;EL.car.position.set(0,0,0);EL.dL.position.x=-0.31;EL.dR.position.x=0.31;EL.glowD.visible=false;EL.sh.visible=false;EL.alarm.scale.setScalar(1)}
function openShot(tt){resetCar();const f=flicker(tt+5);EL.lamp.material.color.setScalar(f);indDraw(((tt+5)*3)%1<0.5?'7':'--');
  putGuy(EL.car,0,0,-0.15,0);P(tt,{expr:'scared',wide:true,mouth:'o',mouthSize:0.8,armL:[0.55,-0.25],armR:[0.55,-0.25],bendL:1.5,bendR:1.5,curlL:0.8,curlR:0.8,headPitch:-0.3,lookY:0.8,look:0.4*Math.sin(tt*2.5),jump:0.008*Math.sin(tt*4)});
  const[sx,sy]=[0.015*Math.sin(tt*31),0.012*Math.sin(tt*27)];EL.shot(mix(OC0,OC1,ease(seg(tt,0,CU.c1))).map((v,i)=>v+(i==0?sx:i==1?sy:0)),OL);
  if(f<1){g.fillStyle='rgba(0,0,10,0.35)';g.fillRect(0,0,W,H)}}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);EL.lamp.material.color.setScalar(1);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0.15,0.45))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('STUCK IN AN',W/2,210,96,{sw:18});txt('ELEVATOR?!',W/2,350,150,{fill:YEL,sw:28});g.restore();
    comic('CLUNK!',W*0.74,1180,90,t,0.6,{life:1.0,rot:0.1,fill:ORG})}
  else if(t<CU.c2){const u=t-CU.c1;resetCar();indDraw('7');
    if(t<CU.c1b){const pr=0.03*Math.sin(t*16);putGuy(EL.car,0.25,0,-0.6,PI);P(t,{expr:'angry',wide:true,reachL:L(-0.03,1.25+pr,-1.12),reachR:L(0.03,1.4-pr,-1.12),poleL:[1,-0.3,0.2],poleR:[-1,-0.3,0.2],curlL:1,curlR:1,headPitch:0.05,legL:[-0.3,0.1,0.1],legR:[0.2,0.1,0]});
      EL.sw[-1].visible=false;EL.sw['r-1'].visible=false;EL.shot(mix([-4.2,1.7,0.3],[-3.7,1.65,0.1],ease(seg(u,0,1.2))),[0.15,1.3,-0.75]);flash(t,CU.c1,0.15);
      comic('HNNGH!',W*0.3,860,76,t,CU.c1+0.2,{life:0.9,rot:-0.1,fill:ORG});pill("DON'T PRY THE DOORS",W/2,230,62,RED,'#fff',t,CU.c1+0.1,CU.c1b);bigX(W*0.3,700,0.6,t,CU.c1+0.7)}
    else{const v=t-CU.c1b;const hop=Math.max(0,Math.sin(Math.min(v,1.4)/1.4*PI*2))*(v<1.4?1:0);putGuy(EL.car,0.35,0.22*hop,0.2,-0.3);P(t,{expr:v<0.5?'determined':'panic',wide:true,armL:[2.6,0.1],armR:[2.6,-0.1],bendL:0.3,bendR:0.3,curlL:0,curlR:0,headPitch:-0.45,lookY:1,jump:0});
      EL.shot(mix([-1.6,0.9,4.6],[-1.4,0.8,4.2],ease(seg(v,0,2))),[0.3,1.9,-0.2]);flash(t,CU.c1b,0.12);
      const hp=proj(V(0.5,2.69,0.45),EL.cam);g.save();g.strokeStyle=YEL;g.lineWidth=8;g.setLineDash([18,12]);g.beginPath();g.arc(hp[0],hp[1],110+8*Math.sin(t*8),0,7);g.stroke();g.restore();
      pill("DON'T CLIMB OUT THE HATCH",W/2,230,58,RED,'#fff',t,CU.c1b,CU.c2);bigX(hp[0],hp[1],0.45,t,CU.c1b+0.9);comic('NOPE!',W*0.72,1050,90,t,CU.c1b+1.0,{life:0.9,rot:0.1,fill:YEL})}}
  else if(t<CU.c3){const u=t-CU.c2;resetCar();indDraw('7');const press=seg(u,0.9,1.25)*(1-seg(u,1.6,1.9));
    putGuy(EL.car,0.62,0,-0.68,PI/2-0.1);const pw=EL.alarm.getWorldPosition(V(0,0,0));const rp=L(pw.x-0.07-0.06*(1-press),pw.y,pw.z);
    P(t,{expr:press>0.5?'determined':'thinking',reachR:u>0.4?rp:undefined,armR:u>0.4?undefined:[0.4,0],poleR:[-0.2,-1,0.6],curlR:0.85,armL:[0.35,0.1],bendL:1.2,headYaw:0.1,lookY:-0.2});
    EL.alarm.scale.setScalar(1+0.25*press);EL.shot(mix([-0.5,1.6,4.2],[-0.4,1.55,3.5],ease(seg(u,0,2.7))),[0.8,1.3,-0.45]);flash(t,CU.c2,0.15);
    step(1,'HIT THE ALARM','or the call button',t,CU.c2+0.05,CU.c3,RED);if(u>1.1){bell2D(W*0.78,820,0.9,t);comic('RING RING!',W*0.72,1060,70,t,CU.c2+1.2,{life:1.4,rot:0.08,fill:YEL})}}
  else if(t<CU.c4){const u=t-CU.c3;resetCar();indDraw('7');const wide=t>CU.c3b;EL.sh.visible=wide;
    const br=0.5+0.5*Math.sin(u*2.4-1.2);putGuy(EL.car,0,0,-0.2,0);P(t,{expr:u<0.5?'scared':'relieved',armL:[0.35+0.5*br,0.2],armR:[0.35+0.5*br,0.2],bendL:1.2,bendR:1.2,curlL:0.4,curlR:0.4,headPitch:-0.15*br,mouth:br>0.6?'o':'smile',mouthSize:0.6,blink:br>0.7});
    if(!wide)EL.shot(mix([0.1,1.55,5.6],[0.1,1.6,4.8],ease(seg(u,0,1.6))),[0,1.45,-0.3]);
    else{const v=t-CU.c3b;EL.shot(mix([0.2,2.0,8.5],[0.3,3.2,11.5],ease(seg(v,0,1.8))),[0,1.9,-0.2],'linear-gradient(#0B0C12,#1D1F29)');
      const c1=proj(V(1.3,0.15,0.05),EL.cam),cb=proj(V(0,3.8,-0.1),EL.cam),cv=proj(V(-0.7,2.75,0.3),EL.cam);
      if(v>0.2)tag('SAFETY BRAKES',W*0.66,1220,c1[0],c1[1],ORG);if(v>0.9)tag('STEEL CABLES',W*0.3,560,cb[0]-10,cb[1],'#fff');if(v>0.5){airArrows(cv[0],cv[1]+20,t);txt('AIR VENTS',cv[0]-30,cv[1]-60,46,{fill:CYAN,sw:11})}}
    flash(t,CU.c3,0.15);if(wide)flash(t,CU.c3b,0.12);
    step(2,'BREATHE','you have air + brakes',t,CU.c3+0.05,CU.c4,GRN);if(!wide)comic('INHALE...',W*0.3,1050,70,t,CU.c3+0.5,{life:1.3,rot:-0.08,fill:CYAN})}
  else if(t<CU.c5){const u=t-CU.c4;resetCar();const op=ease(seg(t,15.6,16.3));EL.dL.position.x=-0.31-0.6*op;EL.dR.position.x=0.31+0.6*op;EL.glowD.visible=op>0;indDraw(op>0?'▲':'7',op>0?'#5BE37A':null);
    if(op<=0){putGuy(EL.car,-0.1,0,-0.45,0.15);const ph=t>CU.c4b;P(t,{expr:ph?'thinking':'relieved',armR:[0.5,0.5],bendR:ph?1.9:1.2,curlR:0.6,armL:[0.4,0.1],bendL:1.6,look:ph?0.5:0,lookY:ph?0.3:0,headRoll:ph?0.08:0,legL:[0,0,0],legR:[0.15,0.1,0]})}
    else{const v=t-15.6;putGuy(EL.car,-0.1,0.12*Math.max(0,Math.sin(Math.max(0,v-0.5)*7))*(v<1.4?1:0),-0.45,0.15+0.4*op);P(t,{expr:'excited',wide:true,mouth:'grin',armL:[2.5,0.1],armR:[2.5,-0.1],bendL:0.4,bendR:0.4,curlL:0,curlR:0})}
    EL.shot(mix([0.9,1.5,6.2],[0.7,1.5,5.4],ease(seg(u,0,4))),[0,1.35,-0.5]);flash(t,CU.c4,0.15);
    if(t<15.6){step(3,'WAIT FOR HELP','stay inside the car',t,CU.c4+0.05,CU.c4b,BLU);if(t>CU.c4b){phoneIcon(W*0.24,760,1.1);pill('911 = EMERGENCIES',W/2,540,64,RED,'#fff',t,CU.c4b,15.6)}}
    else{comic('HELP IS HERE!',W/2,330,100,t,15.7,{life:1.3,fill:GRN});check(W*0.78,820,1.2)}}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
