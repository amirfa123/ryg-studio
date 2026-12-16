// ===== What should you do if you get food poisoning? (useful scenario, #foodpoisoning) =====
const TT=17.1;
const CU={c1:2.42,c2:4.4,c3:7.6,c3b:9.2,c4:11.33,c5:15.58,c6:16.7};
guy.outfit({});
function mouthW(dz=0.27){holder.updateMatrixWorld(true);return guy.head.localToWorld(V(0,-0.2,dz))}
const _q=new THREE.Quaternion();
function orient(o,sc,pos,dir){if(o.parent!==sc)sc.add(o);o.visible=true;o.position.copy(pos);_q.setFromUnitVectors(V(0,1,0),dir.clone().normalize());o.quaternion.copy(_q)}
// ---------- props ----------
const BOT=new THREE.Group();(()=>{const C=new THREE.MeshToonMaterial({color:0x9FE3FF,transparent:true,opacity:0.75,gradientMap:GM});
  part(BOT,new THREE.CylinderGeometry(0.035,0.035,0.06,12),toon(0xE23B3B),[0,0.03,0],[1,1,1],[0,0,0],0.004);part(BOT,new THREE.CylinderGeometry(0.05,0.13,0.16,16),C,[0,0.14,0],[1,1,1],[0,0,0],0.006);
  part(BOT,new THREE.CylinderGeometry(0.13,0.13,0.5,18),C,[0,0.47,0],[1,1,1],[0,0,0],0.006);part(BOT,new THREE.CylinderGeometry(0.135,0.135,0.16,18),toon(0x2F8BFF),[0,0.44,0],[1,1,1],[0,0,0],0);})();
const CUP=new THREE.Group();(()=>{part(CUP,new THREE.CylinderGeometry(0.06,0.05,0.15,16),new THREE.MeshToonMaterial({color:0xDDF4FF,transparent:true,opacity:0.7,gradientMap:GM}),[0,0.075,0],[1,1,1],[0,0,0],0.004);part(CUP,new THREE.CylinderGeometry(0.052,0.046,0.09,16),toon(0x6FC8FF),[0,0.05,0],[1,1,1],[0,0,0],0)})();
const TST=new THREE.Group();(()=>{part(TST,new THREE.BoxGeometry(0.2,0.2,0.04),toon(0xE8B66A),[0,0.1,0],[1,1,1],[0,0,0],0.008);part(TST,new THREE.BoxGeometry(0.17,0.17,0.042),toon(0xF8DFA8),[0,0.095,0],[1,1,1],[0,0,0],0)})();
const THM=new THREE.Group();guy.head.add(THM);THM.position.set(0.03,-0.2,0.28);THM.rotation.set(1.25,0,0.25);part(THM,cap(0.012,0.24),toon(0xF4F4F8),[0,0.14,0],[1,1,1],[0,0,0],0.004);part(THM,SPH,basic(0xFF3B3B),[0,0.28,0],[0.02,0.02,0.02],[0,0,0],0);THM.visible=false;
// ---------- kitchen at night ----------
const KT=(()=>{const S=new THREE.Scene();const o={S};S.add(new THREE.HemisphereLight(0xFFF2DD,0x556070,1.4));const dl=new THREE.DirectionalLight(0xFFE8C8,2.0);dl.position.set(2,5,5);S.add(dl);
  const tt=canvasTex(256,256);{const c=tt.ctx;c.fillStyle='#BFE6DA';c.fillRect(0,0,256,256);c.strokeStyle='#8FC4B6';c.lineWidth=6;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*64,0);c.lineTo(i*64,256);c.stroke();c.beginPath();c.moveTo(0,i*64);c.lineTo(256,i*64);c.stroke()}tt.tx.wrapS=tt.tx.wrapT=THREE.RepeatWrapping;tt.tx.repeat.set(8,3)}
  part(S,new THREE.PlaneGeometry(40,30),toon(0xD9C3A0),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(20,6),new THREE.MeshToonMaterial({map:tt.tx,gradientMap:GM}),[0,3,-3.2],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(14,6),toon(0xA8D8CB),[-5,3,2],[1,1,1],[0,PI/2,0],0);
  part(S,new THREE.BoxGeometry(6,0.95,0.9),toon(0xF4F0E6),[0.5,0.475,-2.7],[1,1,1],[0,0,0],0.015);part(S,new THREE.BoxGeometry(6.1,0.07,1.0),toon(0x5A5F6A),[0.5,0.98,-2.68],[1,1,1],[0,0,0],0.01);
  for(let i=0;i<5;i++)part(S,new THREE.BoxGeometry(0.03,0.6,0.02),toon(0x9A9A9A),[-2.0+i*1.2,0.55,-2.24],[1,1,1],[0,0,0],0);
  const fr=new THREE.Group();fr.position.set(-3.4,0,-2.5);S.add(fr);part(fr,new THREE.BoxGeometry(1.2,2.6,1.0),toon(0xE6EAF0),[0,1.3,0],[1,1,1],[0,0,0],0.02);part(fr,new THREE.BoxGeometry(0.06,0.6,0.06),toon(0x9AA3B5),[0.45,1.9,0.52],[1,1,1],[0,0,0],0);part(fr,new THREE.BoxGeometry(1.22,0.03,1.02),toon(0xB8BEC8),[0,1.55,0],[1,1,1],[0,0,0],0);
  part(S,new THREE.PlaneGeometry(1.6,1.1),basic(0x1A2350),[2.2,2.3,-3.18],[1,1,1],[0,0,0],0);part(S,new THREE.SphereGeometry(0.08,10,8),basic(0xFFF6C8),[2.6,2.6,-3.15],[1,1,1],[0,0,0],0);
  const tk=new THREE.Group();tk.position.set(-0.7,1.02,-2.6);S.add(tk);o.box=tk;part(tk,new THREE.CylinderGeometry(0.2,0.15,0.26,4),toon(0xFFFFFF),[0,0.13,0],[1,1,1],[0,PI/4,0],0.008);part(tk,new THREE.BoxGeometry(0.02,0.2,0.18),toon(0xE23B3B),[0.13,0.14,0.13],[1,1,1],[0,PI/4,0],0);
  part(tk,new THREE.BoxGeometry(0.26,0.02,0.2),toon(0xF4F4F4),[0,0.27,-0.08],[1,1,1],[-0.8,0,0],0.004);
  const pl=new THREE.Group();pl.position.set(0.9,1.02,-2.55);S.add(pl);o.plate=pl;part(pl,new THREE.CylinderGeometry(0.3,0.24,0.04,24),toon(0xFFFFFF),[0,0.02,0],[1,1,1],[0,0,0],0.006);for(let i=0;i<2;i++)part(pl,new THREE.BoxGeometry(0.2,0.04,0.2),toon(0xE8B66A),[-0.08+i*0.14,0.06+i*0.04,0],[1,1,1],[0,0.3*i,0],0.006);
  part(pl,new THREE.SphereGeometry(1,20,10,0,PI*2,PI/2,PI/2),toon(0x7FB2E8),[0.5,0.16,0.05],[0.2,0.14,0.2],[PI,0,0],0.006);part(pl,SPH,toon(0xFFFFFF),[0.5,0.17,0.05],[0.17,0.06,0.17],[0,0,0],0);
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('#1A1F33');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- warning stage + clinic ----------
const WN=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(60,60),toon(0x3A1A2A),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.CylinderGeometry(1.4,1.5,0.18,40),toon(0x6A2A40),[0,0.09,0],[1,1,1],[0,0,0],0.012);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('radial-gradient(circle at 50% 55%,#A8324A,#2A0A14 78%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
const CL=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(80,80),toon(0x8FA0B0),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(80,3),toon(0xC9CFD6),[0,0.01,1.5],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.BoxGeometry(9,4.2,3),toon(0xF4F6FA),[0,2.1,-3],[1,1,1],[0,0,0],0.02);part(S,new THREE.BoxGeometry(9.05,0.35,3.05),toon(0x2F7DE0),[0,3.4,-3],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(1.5,2.3,0.1),new THREE.MeshToonMaterial({color:0x9FD8FF,transparent:true,opacity:0.8,gradientMap:GM}),[0,1.15,-1.48],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.04,2.3,0.12),toon(0x5A6070),[0,1.15,-1.46],[1,1,1],[0,0,0],0);
  for(const x of [-2.8,2.8])part(S,new THREE.BoxGeometry(1.4,1.1,0.08),new THREE.MeshToonMaterial({color:0xBFE6FF,gradientMap:GM}),[x,1.8,-1.47],[1,1,1],[0,0,0],0.01);
  const sg=canvasTex(512,160);{const c=sg.ctx;c.fillStyle='#2F7DE0';c.fillRect(0,0,512,160);c.fillStyle='#fff';c.fillRect(46,50,60,60);c.fillRect(56,30,40,100);c.fillRect(26,60,100,40);c.font='900 84px Inter';c.textBaseline='middle';c.fillText('CLINIC',150,84)}
  part(S,new THREE.PlaneGeometry(2.6,0.8),new THREE.MeshBasicMaterial({map:sg.tx}),[0,2.75,-1.44],[1,1,1],[0,0,0],0);
  for(const x of [-6,6]){part(S,cap(0.12,1.6),toon(0x6B4A2E),[x,0.8,-1]);part(S,SPH,toon(0x4E9444),[x,2.1,-1],[0.9,1.0,0.9],[0,0,0],0.015)}
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#5FB0EE,#CDEBFF)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function stink(x,y,t,col='#7FD35A'){g.save();g.strokeStyle=col;g.lineWidth=9;g.lineCap='round';for(let i=0;i<3;i++){const ph=(t*0.8+i/3)%1;g.globalAlpha=1-ph;g.beginPath();for(let k=0;k<=12;k++){const yy=y-ph*160-k*10;g.lineTo(x+(i-1)*50+Math.sin(k*0.9+t*6+i)*14,yy)}g.stroke()}g.restore()}
function swirl(x,y,t){g.save();g.translate(x,y);g.rotate(t*5);g.strokeStyle='#7FD35A';g.lineWidth=8;g.beginPath();for(let k=0;k<40;k++){const a=k*0.35,rr2=k*1.6;g.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2)}g.stroke();g.restore()}
function warnList(x,y,t,ts){g.save();panel(x,y,960,420,'rgba(10,12,25,0.92)',RED,34);const items=[['HIGH FEVER','OVER 102°F'],['BLOOD IN YOUR POOP',''],['CAN\'T KEEP WATER DOWN','']];
  items.forEach(([a,b],i)=>{if(t<ts[i])return;const k=pop(t,ts[i]);const yy=y-120+i*120;g.save();g.translate(x-400,yy);g.scale(k,k);g.fillStyle=RED;g.beginPath();g.arc(0,0,40,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke();txt('!',0,4,56,{fill:'#fff',stroke:0});g.restore();
    txt(a,x-330,yy-(b?16:0),48,{align:'left',fill:'#fff',stroke:0});if(b)txt(b,x-330,yy+30,34,{align:'left',fill:YEL,stroke:0})});g.restore()}
function titleF(a){if(a<=0)return;g.save();g.globalAlpha=a;txt('FOOD POISONING?',W/2,200,104,{fill:GRN,sw:22});txt('WHAT NOW?!',W/2,310,84,{sw:18});g.restore()}
// ---------- staging ----------
function openShot(tt){KT.box.visible=true;putGuy(KT.S,0.25,0,-1.1,0.25);
  P(tt,{expr:'sad',mouth:'o',mouthSize:0.9,reachL:guy.bellyPoint(0.5,0.1,0.8),reachR:guy.bellyPoint(-0.4,-0.2,0.9),curlL:0.4,curlR:0.4,headPitch:0.08,headRoll:0.06*Math.sin(tt*2),jump:0.008*Math.sin(tt*5)});
  KT.shot(sideP([1.4,1.7,4.6],[-0.15,1.35,-1.5]),[-0.15,1.35,-1.5]);
  const b=proj(V(-0.7,1.35,-2.6),KT.cam);stink(b[0],b[1],tt);const hp=proj(V(0.25,2.25,-1.1),KT.cam);swirl(hp[0]-70,hp[1],tt);swirl(hp[0]+70,hp[1]-10,tt+0.3);sweat(hp[0],hp[1]+60,tt)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);for(const o of [BOT,CUP,TST])o.visible=false;THM.visible=false;
  if(t<CU.c1){openShot(t);titleF(1-seg(t,CU.c1-0.25,CU.c1));comic('GURGLE',W*0.25,1150,70,t,0.9,{life:0.9,rot:-0.1,fill:GRN})}
  else if(t<CU.c2){const u=t-CU.c1;const blegh=u>1.25;const RY=0.55,F=V(Math.sin(RY),0,Math.cos(RY)),SD=V(Math.cos(RY),0,-Math.sin(RY));putGuy(KT.S,0.0,0,-0.9,RY);
    let pz={expr:blegh?'panic':'happy',headPitch:blegh?0.15:-0.45,mouth:blegh?'o':'o',mouthSize:blegh?1.4:0.7};P(t,pz);
    const m=mouthW(0.3);if(!blegh){const d=F.clone().multiplyScalar(0.45).add(V(0,0.9,0));orient(BOT,KT.S,m.clone().add(F.clone().multiplyScalar(0.03)),d);const dn=d.clone().normalize();const g1=m.clone().add(dn.clone().multiplyScalar(0.32)).add(SD.clone().multiplyScalar(-0.12)),g2=m.clone().add(dn.clone().multiplyScalar(0.55)).add(SD.clone().multiplyScalar(0.12));
      P(t,{...pz,reachR:L(g1.x,g1.y,g1.z),reachL:L(g2.x,g2.y,g2.z),poleL:[1,-0.5,0],poleR:[-1,-0.5,0],curlL:0.7,curlR:0.7})}
    else{const p0=V(0,0,-0.9).add(F.clone().multiplyScalar(0.62)).add(SD.clone().multiplyScalar(-0.5)).add(V(0,1.1,0));orient(BOT,KT.S,p0,V(0.1,-1,0.1));const hq=p0.clone().add(V(0,-0.22,0));P(t,{...pz,reachR:L(hq.x,hq.y,hq.z),curlR:0.8,armL:[0.9,0.3],bendL:1.0,curlL:0.2,jump:0.02*Math.sin(t*30)})}
    const l=[0.3,1.6,-0.9];KT.shot(sideP(mix([2.2,1.9,4.4],[2.0,1.8,3.8],ease(seg(u,0,1.98))),l),l);flash(t,CU.c2-1.98+0,0.15);
    if(!blegh){comic('GLUG',W*0.75,620,70,t,CU.c1+0.25,{life:0.4,fill:CYAN});comic('GLUG',W*0.72,560,76,t,CU.c1+0.7,{life:0.4,fill:CYAN})}
    else{const hp=proj(headW(),KT.cam);comic('BLEGH!',W*0.6,700,130,t,CU.c1+1.25,{life:0.7,rot:0.1,fill:GRN});swirl(hp[0]-80,hp[1]-120,t);bigX(W/2,900,1.1,t,CU.c1+1.4)}
    pill("DON'T CHUG IT!",W/2,250,76,RED,'#fff',t,CU.c1+0.05,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;const sc=scene('room');putGuy(sc.S,0,0,1.45,PI);const ph=(u%1.4)/1.4;const up=Math.sin(clamp((ph-0.15)/0.5)*PI);
    const m=mouthW(0.3);const rest=V(-0.3,1.05,0.95);const cp=rest.clone().lerp(m.clone().add(V(0,-0.02,-0.06)),up);P(t,{...SIT,expr:up>0.6?'relieved':'neutral',mouth:up>0.6?'o':'smile',mouthSize:0.5,armL:[0.35,0.2],bendL:0.9,curlL:0.5});
    orient(CUP,sc.S,cp.clone().add(V(0,-0.06,0)),V(0,1,0).lerp(V(0,0.7,-0.7),up));P(t,{...SIT,expr:up>0.6?'relieved':'neutral',mouth:up>0.6?'o':'smile',mouthSize:0.5,armL:[0.35,0.2],bendL:0.9,curlL:0.5,reachR:L(cp.x-0.02,cp.y,cp.z+0.06),curlR:0.8,headPitch:-0.1*up});
    sc.cam.fov=48;sc.cam.updateProjectionMatrix();const l=[0,1.3,1.3];sc.shot(sideP(mix([1.2,1.9,-2.2],[1.0,1.8,-1.8],ease(seg(u,0,3.2))),l),l);flash(t,CU.c2,0.15);
    step(1,'TINY SIPS OF WATER','OFTEN, NOT ALL AT ONCE',t,CU.c2+0.05,CU.c3,CYAN);comic('SIP',W*0.72,880,64,t,CU.c2+0.6,{life:0.45,fill:CYAN});comic('SIP',W*0.72,880,64,t,CU.c2+2.0,{life:0.45,fill:CYAN})}
  else if(t<CU.c3b){const u=t-CU.c3;const sc=scene('room');putGuy(sc.S,0,0,1.45,PI);P(t,{...SIT,expr:'sleepy',blink:true,armL:[0.35,0.4],armR:[0.35,0.4],bendL:1.2,bendR:1.2,curlL:0.5,curlR:0.5,headRoll:0.15,headPitch:0.12,jump:0.006*Math.sin(t*2)});
    sc.cam.fov=48;sc.cam.updateProjectionMatrix();const l=[0,1.25,1.3];sc.shot(sideP(mix([-1.4,2.0,-2.2],[-1.2,1.9,-1.9],ease(seg(u,0,1.6))),l),l);flash(t,CU.c3,0.15);
    step(2,'REST FIRST...','THEN BLAND FOOD',t,CU.c3+0.05,CU.c4,PUR);const p=proj(V(0,2.15,1.45),sc.cam);for(let i=0;i<3;i++){const ph=((t*0.9+i/3)%1);txtA('Z',p[0]+ph*90,p[1]-ph*140,46+i*14,1-ph,{fill:'#fff'})}}
  else if(t<CU.c4){const u=t-CU.c3b;KT.box.visible=false;putGuy(KT.S,0.6,0,-1.35,0.15);const bite=Math.max(0,Math.sin(clamp((u-0.4)/0.6)*PI));
    const m=mouthW(0.3);const tp=V(0.95,1.2,-0.8).lerp(m.clone().add(V(0,-0.02,0.08)),bite);orient(TST,KT.S,tp.clone().add(V(0,-0.1,0)),V(0,1,0));
    P(t,{expr:u>1.1?'happy':'relieved',mouth:bite>0.5?'o':'grin',mouthSize:0.8,reachR:L(tp.x+0.05,tp.y-0.06,tp.z+0.04),curlR:0.7,armL:[0.4,0.2],bendL:0.8,curlL:0.4,jump:0.01*Math.sin(t*3)});
    const l=[0.6,1.4,-1.6];KT.shot(sideP(mix([-0.6,1.9,3.6],[-0.4,1.8,3.1],ease(seg(u,0,2.1))),l),l);flash(t,CU.c3b,0.15);
    step(2,'REST FIRST...','THEN BLAND FOOD',t,CU.c3,CU.c4,PUR);if(u>0.3)pill('TOAST • CRACKERS • RICE',W/2,530,50,'#fff','#111',t,CU.c3b+0.3,CU.c4);comic('CRUNCH',W*0.75,900,70,t,CU.c3b+0.8,{life:0.5,fill:YEL})}
  else if(t<CU.c5){const u=t-CU.c4;THM.visible=true;putGuy(WN.S,0,0.18,0,0.2);
    P(t,{expr:u<1.8?'scared':'panic',mouth:'o',mouthSize:0.5,armL:[0.55+0.1*Math.sin(t*4),0.4],armR:[0.55-0.1*Math.sin(t*4),0.4],bendL:1.5,bendR:1.5,curlL:0.8,curlR:0.8,headYaw:0.15,jump:0.01*Math.sin(t*12)});
    const l=[0,1.85,0];WN.shot(sideP(mix([0.8,2.0,9.6],[0.7,1.9,8.8],ease(seg(u,0,4.2))),l),l);flash(t,CU.c4,0.15);
    warnList(W/2,420,t,[CU.c4+0.75,CU.c4+1.7,CU.c4+2.85]);pill('3. GET HELP IF YOU HAVE:',W/2,130,52,RED,'#fff',t,CU.c4+0.05,CU.c5);
    const hp=proj(headW(),WN.cam);sweat(hp[0],hp[1]-40,t);comic('UH OH',W*0.25,1150,80,t,CU.c4+1.0,{life:0.8,rot:-0.1,fill:YEL})}
  else if(t<CU.c6){const u=t-CU.c5;const z=lerp(2.2,0.4,u/1.12);putGuy(CL.S,0.4,0,z,PI);P(t,{...walk(t,9),expr:'determined',curlL:0.5,curlR:0.5});
    const l=[0.2,1.7,-1.2];CL.shot(sideP([2.6,2.0,7.6],l),l);flash(t,CU.c5,0.15);pill('GET TO A DOCTOR',W/2,250,80,'#2F7DE0','#fff',t,CU.c5+0.03,CU.c6);comic('GO!',W*0.75,800,100,t,CU.c5+0.2,{life:0.7,rot:0.1,fill:YEL})}
  else{openShot(t-TT);flash(t,CU.c6,0.15);titleF(seg(t,TT-0.36,TT-0.16))}
  vignette();captions(t)};
