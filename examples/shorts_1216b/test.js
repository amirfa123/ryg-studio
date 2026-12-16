// ===== What should you do if you bomb a big test? (useful scenario, finals, #finals) =====
const TT=17.1;
const CU={c1:2.55,c2:4.62,c3:6.42,c4:9.22,c5:11.9,c6:14.72,c7:16.72};
guy.outfit({headphones:1});
function mkScene(floor,bgcss,fov=36,light){const S=new THREE.Scene();if(light)light(S);else lights(S);const o={S};part(S,new THREE.PlaneGeometry(60,60),toon(floor),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  o.cam=new THREE.PerspectiveCamera(fov,W/H,0.1,120);o.shot=(p,l)=>{p=sideP(p,l);o.cam.position.set(...p);o.cam.lookAt(...l);setBG(bgcss);r.setClearColor(0,0);r.render(S,o.cam)};return o}
function desk(par,x,z,col=0xC98A4E,h=0.8,w=1.1,d=0.65){const dk=new THREE.Group();dk.position.set(x,0,z);par.add(dk);part(dk,new THREE.BoxGeometry(w,0.06,d),toon(col),[0,h,0],[1,1,1],[0,0,0],0.008);for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])part(dk,cap(0.03,h-0.1),toon(0x5A5F6A),[a*(w/2-0.06),h/2,b*(d/2-0.06)]);return dk}
// ---------- test paper ----------
const PAPER=(()=>{const tx=canvasTex(256,340);const c=tx.ctx;c.fillStyle='#FFFFFF';c.fillRect(0,0,256,340);c.strokeStyle='#9CC3FF';c.lineWidth=2;for(let y=70;y<340;y+=22){c.beginPath();c.moveTo(14,y);c.lineTo(242,y);c.stroke()}
  c.fillStyle='#333';c.font='800 22px Inter';c.fillText('FINAL EXAM',20,40);c.strokeStyle='#E23B3B';c.lineWidth=9;c.beginPath();c.arc(170,150,62,0,7);c.stroke();c.fillStyle='#E23B3B';c.font='900 120px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText('F',170,156);
  c.lineWidth=6;for(const [x,y] of [[40,120],[40,200],[60,260],[150,280]]){c.beginPath();c.moveTo(x,y);c.lineTo(x+28,y+28);c.moveTo(x+28,y);c.lineTo(x,y+28);c.stroke()}
  const p=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.66),new THREE.MeshBasicMaterial({map:tx.tx,side:THREE.DoubleSide}));p.visible=false;return p})();
// ---------- classroom ----------
const CL=(()=>{const o=mkScene(0xD8D2C4,'#6FA87A');const S=o.S;part(S,new THREE.PlaneGeometry(30,8),toon(0xF2E6C9),[0,4,-3.2],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(30,8),toon(0xE6D7B2),[-3.6,4,0],[1,1,1],[0,PI/2,0],0);
  const bt=canvasTex(512,256);{const c=bt.ctx;c.fillStyle='#2F5A3E';c.fillRect(0,0,512,256);c.fillStyle='rgba(255,255,255,0.85)';c.font='800 40px Inter';c.fillText('FINALS WEEK',30,60);c.font='600 30px Inter';c.fillText('x² + 3x = 10',40,120);c.fillText('a² + b² = c²',260,170);c.fillText('E = mc²',60,210)}
  part(S,new THREE.PlaneGeometry(4.2,2.1),new THREE.MeshBasicMaterial({map:bt.tx}),[0.4,2.2,-3.17],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(4.4,0.12,0.12),toon(0x8C5E36),[0.4,1.12,-3.1],[1,1,1],[0,0,0],0.006);
  const ck=new THREE.Group();ck.position.set(-2.4,3.0,-3.15);S.add(ck);part(ck,new THREE.CircleGeometry(0.32,30),toon(0xFFFFFF),[0,0,0],[1,1,1],[0,0,0],0);part(ck,new THREE.TorusGeometry(0.33,0.04,8,30),toon(0x222222),[0,0,0.01],[1,1,1],[0,0,0],0);part(ck,new THREE.BoxGeometry(0.03,0.22,0.01),basic(0x222222),[0,0.08,0.02],[1,1,1],[0,0,0],0);
  for(const x of [-2.4,-0.9,0.6,2.1])for(const z of [1.0]){if(x===-0.9&&z===1.0)continue;const d=desk(S,x,z,0xE0B07A,0.75,0.9,0.6);part(d,new THREE.BoxGeometry(0.5,0.45,0.06),toon(0x2F7DE0),[0,0.5,0.45],[1,1,1],[0,0,0],0.006);part(d,new THREE.BoxGeometry(0.5,0.06,0.45),toon(0x2F7DE0),[0,0.45,0.25],[1,1,1],[0,0,0],0.006)}
  const td=desk(S,1.0,-2.1,0x8C5E36,0.85,1.7,0.8);o.td=td;part(td,SPH,toon(0xE23B3B),[0.55,0.95,0.1],[0.09,0.09,0.09],[0,0,0],0.006);part(td,cap(0.008,0.05),toon(0x5A3B1E),[0.55,1.05,0.1]);part(td,new THREE.CylinderGeometry(0.06,0.05,0.13,14),toon(0x5BE37A),[-0.55,0.94,0.05],[1,1,1],[0,0,0],0.006);
  for(let i=0;i<5;i++)part(td,new THREE.BoxGeometry(0.4,0.01,0.5),toon(0xFFFFFF),[0,0.89+i*0.012,-0.05],[1,1,1],[0,0.05*i,0],0.002);
  for(let i=0;i<2;i++){part(S,new THREE.PlaneGeometry(1.3,1.6),basic(0xBFE6FF),[-3.57,2.2,-1.6+i*2.2],[1,1,1],[0,PI/2,0],0)}return o})();
// ---------- bedroom ----------
const BR=(()=>{const o=mkScene(0x8FB6E0,'#3B2F6B');const S=o.S;part(S,new THREE.PlaneGeometry(30,8),toon(0xFFB3C7),[0,4,-2.6],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(30,8),toon(0xF59AB4),[-3.0,4,0],[1,1,1],[0,PI/2,0],0);
  part(S,new THREE.BoxGeometry(1.3,0.35,2.2),toon(0x8C5E36),[-1.4,0.2,-0.9],[1,1,1],[0,0,0],0.012);part(S,new THREE.BoxGeometry(1.2,0.22,2.1),toon(0xF4F4F8),[-1.4,0.49,-0.9],[1,1,1],[0,0,0],0.012);part(S,new THREE.BoxGeometry(1.22,0.06,1.4),toon(0xFF8A3D),[-1.4,0.62,-0.6],[1,1,1],[0,0,0],0.008);
  part(S,SPH,toon(0xFFFFFF),[-1.4,0.66,-1.75],[0.42,0.08,0.2],[0,0,0],0.008);part(S,new THREE.BoxGeometry(1.4,1.2,0.1),toon(0x8C5E36),[-1.4,0.6,-2.05],[1,1,1],[0,0,0],0.012);
  const ps=new THREE.Mesh(new THREE.PlaneGeometry(0.42,0.3),new THREE.MeshBasicMaterial({map:PAPER.material.map,side:THREE.DoubleSide}));ps.position.set(-0.76,0.38,-0.55);ps.rotation.set(-PI/2,0,0.2);S.add(ps);o.ps=ps;
  part(S,new THREE.BoxGeometry(0.9,1.6,0.5),toon(0xE0B07A),[1.6,0.8,-2.2],[1,1,1],[0,0,0],0.012);return o})();
// ---------- calm sky stage ----------
const SK=mkScene(0xBFE6FF,'linear-gradient(#7EC8FF,#E9F6FF)',34);part(SK.S,new THREE.CylinderGeometry(1.3,1.4,0.16,40),toon(0xFFFFFF),[0,0.08,0],[1,1,1],[0,0,0],0.012);
for(let i=0;i<6;i++)part(SK.S,SPH,toon(0xFFFFFF),[-4+i*1.6,1.0+0.5*(i%2),-6-i%3],[1.0,0.5,0.6],[0,0,0],0.01);
// ---------- home desk at night ----------
const HD=(()=>{const o=mkScene(0x5A4A7A,'#120E2A');const S=o.S;part(S,new THREE.PlaneGeometry(30,8),toon(0x3A2F6B),[0,4,-2.0],[1,1,1],[0,0,0],0);
  const d=desk(S,1.15,-0.7,0xC98A4E,0.8,1.3,0.7);part(d,cap(0.03,0.6),toon(0x222222),[0.45,1.1,-0.2]);part(d,new THREE.ConeGeometry(0.16,0.2,16,1,true),basic(0xFFE7A0,{side:THREE.DoubleSide}),[0.45,1.45,-0.2],[1,1,1],[0.4,0,0],0);
  for(let i=0;i<6;i++)part(d,new THREE.BoxGeometry(0.3,0.01,0.2),toon([0xFFE14D,0x9FD8FF,0xFF9DB0][i%3]),[-0.3,0.84+i*0.012,0.05],[1,1,1],[0,0.1*i,0],0.002);part(d,new THREE.BoxGeometry(0.35,0.08,0.25),toon(0x2F7DE0),[0.05,0.87,-0.1],[1,1,1],[0,0.3,0],0.006);
  const lt=new THREE.PointLight(0xFFE7A0,3,6);lt.position.set(1.6,1.6,-0.6);S.add(lt);
  const ct=canvasTex(256,170);o.ct=ct;const card=new THREE.Mesh(new THREE.PlaneGeometry(0.66,0.44),new THREE.MeshBasicMaterial({map:ct.tx,side:THREE.DoubleSide}));S.add(card);o.card=card;return o})();
function cardDraw(a){const c=HD.ct.ctx;c.fillStyle=a?'#DFFFE6':'#FFF6B0';c.fillRect(0,0,256,170);c.strokeStyle='#111';c.lineWidth=8;c.strokeRect(4,4,248,162);c.fillStyle='#111';c.textAlign='center';c.textBaseline='middle';c.font='900 34px Inter';c.fillText(a?'A: 1945':'Q: WHEN DID',128,a?85:62);if(!a)c.fillText('WW2 END?',128,108);HD.ct.tx.needsUpdate=true}
// ---------- 2D ----------
function bars(x,y,t,t0){g.save();panel(x,y,920,520,'rgba(10,12,25,0.9)',GRN,36);const L=['HW','QUIZ','HW','LAB','TEST','HW','QUIZ','PROJ'];const V=[0.85,0.78,0.9,0.82,0.3,0.88,0.8,0.86];
  L.forEach((s,i)=>{const k=easeOut(seg(t,t0+i*0.08,t0+i*0.08+0.35));const bx=x-380+i*108,bh=V[i]*300*k,low=V[i]<0.5;g.fillStyle=low?RED:GRN;g.strokeStyle='#111';g.lineWidth=5;rr(bx-34,y+170-bh,68,bh,10);g.fill();g.stroke();txt(s,bx,y+210,26,{fill:'#fff',sw:6})});
  const ak=seg(t,t0+1.0,t0+1.5);if(ak>0){const ay=y+170-0.78*300;g.setLineDash([20,12]);g.strokeStyle=YEL;g.lineWidth=8;g.beginPath();g.moveTo(x-430,ay);g.lineTo(x-430+860*ak,ay);g.stroke();g.setLineDash([]);if(ak>=1)txt('YOUR OVERALL GRADE',x,ay-40,40,{fill:YEL,sw:9})}
  if(t>t0+0.6){const p=pop(t,t0+0.6);g.save();g.translate(x-380+4*108,y+170-0.3*300-70);g.scale(p,p);txt('1 BAD TEST',0,0,36,{fill:RED,sw:8});g.restore()}g.restore()}
function brain(x,y,t,t0){g.save();g.translate(x,y);g.fillStyle='#FF9DB0';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();for(let i=0;i<=40;i++){const a=i/40*PI*2,R=230+18*Math.sin(a*7);g.lineTo(Math.cos(a)*R*1.15,Math.sin(a)*R*0.85)}g.closePath();g.fill();g.stroke();
  g.lineWidth=7;g.strokeStyle='#D9607A';for(let i=0;i<5;i++){g.beginPath();g.arc(-160+i*80,-20+(i%2)*40,55,0.3,2.6);g.stroke()}
  const N=[['Q→A',-150,-90,-0.15],['FACTS',90,-110,0.12],['DATES',-60,70,0.08],['FORMULAS',140,60,-0.1]];N.forEach(([s,nx,ny,rot],i)=>{const t1=t0+0.2+i*0.3;if(t<t1)return;const k=backOut(seg(t,t1,t1+0.25));g.save();g.translate(nx,ny);g.rotate(rot);g.scale(k,k);g.fillStyle=['#FFE14D','#9FD8FF','#B6F5A8','#FFB38A'][i];g.strokeStyle='#111';g.lineWidth=5;g.fillRect(-95,-45,190,90);g.strokeRect(-95,-45,190,90);txt(s,0,4,34,{fill:'#111',stroke:0});g.restore()});g.restore()}
function vs(x,y,t,t0){if(t<t0)return;const k=easeOut(seg(t,t0,t0+0.6));g.save();panel(x,y,900,250,'rgba(10,12,25,0.9)',CYAN,30);txt('REREADING',x-230,y-55,50,{fill:'#fff',sw:8});txt('QUIZ YOURSELF',x-230,y+55,50,{fill:YEL,sw:8});
  g.fillStyle='#8A93A8';g.fillRect(x+10,y-85,150*k,60);g.fillStyle=YEL;g.fillRect(x+10,y+25,380*k,60);g.restore()}
function titleB(a){if(a<=0)return;g.save();g.globalAlpha=a;txt('BOMBED A BIG TEST?',W/2,190,80,{fill:RED,sw:18});txt('NOW WHAT?!',W/2,300,104,{sw:22});g.restore()}
function holdPaper(sc,gx,gz,tt,o={}){const c=V(gx+0.05,1.42+0.02*Math.sin(tt*3),gz+0.82);if(PAPER.parent!==sc)sc.add(PAPER);PAPER.visible=true;PAPER.position.copy(c);PAPER.rotation.set(-0.15,0,0.04*Math.sin(tt*2));
  P(tt,{reachL:L(c.x+0.27,c.y-0.05,c.z-0.03),reachR:L(c.x-0.27,c.y-0.05,c.z-0.03),curlL:0.7,curlR:0.7,poleL:[1,-0.6,0],poleR:[-1,-0.6,0],...o})}
function openShot(tt){putGuy(CL.S,-0.9,0,0.9,0);holdPaper(CL.S,-0.9,0.9,tt,{expr:'shocked',mouth:'o',mouthSize:1.2,headPitch:0.2,look:-0.1,jump:0.008*Math.sin(tt*5)});
  CL.cam.fov=36;CL.cam.updateProjectionMatrix();CL.shot([-0.55,1.95,lerp(7.0,6.5,ease(clamp(tt/2.55)))],[-0.75,1.55,0.6]);const hp=proj(headW(),CL.cam);sweat(hp[0]+150,hp[1]-60,tt);comic('F?!',W*0.78,760,120,tt,0.45,{life:1.2,rot:0.12,fill:RED})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);PAPER.visible=false;HD.card.visible=false;
  if(t<CU.c1){openShot(t);titleB(1-seg(t,CU.c1-0.25,CU.c1))}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(BR.S,0.15,0,0.2,-0.55);guy.root.rotation.x=0.25;const pt=V(-0.62,0.52,-0.45);const nope=u>1.25;
    P(t,{expr:nope?'shocked':'smug',mouth:nope?'o':'grin',reachR:L(pt.x,pt.y+0.05,pt.z+0.05),curlR:0.2,armL:[0.4,0.3],bendL:1.2,curlL:0.5,look:nope?0.4:-0.3});
    const l=[-0.45,1.2,-0.3];BR.shot(mix([0.6,2.6,5.6],[0.5,2.4,5.0],ease(seg(u,0,2.0))),l);flash(t,CU.c1,0.12);
    comic('SHHH...',W*0.72,620,80,t,CU.c1+0.3,{life:0.8,rot:0.1,fill:PUR});if(nope){bigX(W/2,860,1.6,t,CU.c1+1.25);comic('NOPE!',W/2,560,130,t,CU.c1+1.3,{life:0.75,fill:RED})}
    pill("DON'T HIDE IT!",W/2,250,84,RED,'#fff',t,CU.c1+0.05,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;putGuy(SK.S,0,0.16,0,0.15);const b=0.5+0.5*Math.sin(u*3.2-1.5);
    P(t,{expr:'relieved',blink:true,mouth:'o',mouthSize:0.3+0.4*b,armL:[0.35+0.6*b,0.55],armR:[0.35+0.6*b,0.55],bendL:1.3-0.5*b,bendR:1.3-0.5*b,curlL:0.3,curlR:0.3,headPitch:-0.12*b,jump:0.01*b});
    const l=[0,1.4,0];SK.shot(mix([0.7,1.7,8.6],[0.5,1.6,7.4],ease(seg(u,0,1.8))),l);flash(t,CU.c2,0.12);
    step(1,'BREATHE.','PANIC MAKES IT WORSE',t,CU.c2+0.05,CU.c3,CYAN);const hp=proj(headW(),SK.cam);g.save();g.strokeStyle=CYAN;g.lineWidth=10;for(let i=0;i<3;i++){const ph=(u*0.8+i/3)%1;g.globalAlpha=1-ph;g.beginPath();g.arc(hp[0],hp[1]+120,180+ph*220,0,7);g.stroke()}g.restore()}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(CL.S,1.35,0,0.0,-0.35);P(t,{expr:u<1.3?'thinking':'relieved',mouth:u<1.3?'o':'grin',mouthSize:0.5,armL:[0.4,0.3],bendL:1.6,curlL:0.8,armR:[0.25,0.1],bendR:0.6,headPitch:-0.2,look:0.3});
    CL.cam.fov=36;CL.cam.updateProjectionMatrix();const l=[1.1,2.1,0];CL.shot(mix([2.5,2.0,6.6],[2.3,2.0,6.0],ease(seg(u,0,2.8))),l);flash(t,CU.c3,0.12);
    bars(W/2,520,t,CU.c3+0.15);pill('ONE TEST ≠ YOUR WHOLE GRADE',W/2,150,54,GRN,'#111',t,CU.c3+0.05,CU.c4);comic('PHEW',W*0.8,1180,80,t,CU.c3+1.6,{life:0.8,rot:0.1,fill:GRN})}
  else if(t<CU.c5){const u=t-CU.c4;const zz=lerp(0.9,-0.4,ease(seg(u,0,0.9)));putGuy(CL.S,0.9,0,zz,PI);const wk=u<0.9;
    P(t,wk?{...walk(t,8),expr:'determined'}:{expr:u<1.6?'neutral':'happy',mouth:u<1.6?'o':'grin',mouthSize:0.5,armR:[0.6,0.2],bendR:1.4,curlR:0.1,armL:[0.3,0.1],bendL:0.6,curlL:0.4});
    CL.cam.fov=58;CL.cam.updateProjectionMatrix();const l=[0.9,1.3,-0.3];CL.shot(mix([0.3,2.3,-2.9],[0.4,2.25,-2.8],ease(seg(u,0,2.6))),l);flash(t,CU.c4,0.12);
    step(2,'ASK YOUR TEACHER','WHAT DID YOU MISS?',t,CU.c4+0.05,CU.c5,PUR);if(u>0.9){chatBubble(W*0.92,1060,1.9*pop(t,CU.c4+0.9),'What did I miss?',true)}if(u>1.7){chatBubble(W*0.08,1220,1.9*pop(t,CU.c4+1.7),"Let's go over it!",false,'#FFE14D')}}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(HD.S,-0.1,0,0.1,0.25);const flip=u>1.5;cardDraw(flip);const cp=V(-0.42,1.75+0.03*Math.sin(t*3),0.75);HD.card.visible=true;HD.card.position.copy(cp);HD.card.rotation.set(0,0.25+(flip?0:0)+PI*2*0*(1),0);
    if(u>1.35&&u<1.65)HD.card.rotation.y=0.25+PI*seg(u,1.35,1.65);
    P(t,{expr:flip?'excited':'thinking',mouth:flip?'grin':'o',mouthSize:0.5,reachR:L(cp.x+0.05,cp.y-0.14,cp.z-0.02),curlR:0.8,armL:[0.4,0.2],bendL:1.7,curlL:0.9,headYaw:-0.15,headPitch:-0.1});
    const l=[-0.05,1.5,0];HD.shot(mix([0.4,1.75,5.6],[0.3,1.7,5.0],ease(seg(u,0,2.8))),l);flash(t,CU.c5,0.12);
    step(3,'QUIZ YOURSELF','DON\'T JUST REREAD',t,CU.c5+0.05,CU.c6,YEL);if(flip)comic('GOT IT!',W*0.75,620,90,t,CU.c5+1.6,{life:0.9,rot:0.1,fill:GRN})}
  else if(t<CU.c7){const u=t-CU.c6;putGuy(SK.S,0,0.16,0,-0.1);P(t,{expr:'excited',armL:[2.3+0.15*Math.sin(t*8),0.3],armR:[2.3+0.15*Math.cos(t*8),0.3],bendL:0.5,bendR:0.5,curlL:1,curlR:1,jump:0.06*Math.abs(Math.sin(t*6))});
    const l=[0,1.9,0];SK.shot(mix([-0.6,1.4,9.6],[-0.4,1.5,9.0],ease(seg(u,0,2))),l);flash(t,CU.c6,0.12);brain(W/2,470,t,CU.c6);vs(W/2,1160,t,CU.c6+0.6);comic('STICKS!',W*0.8,250,90,t,CU.c6+1.3,{life:0.7,rot:0.12,fill:YEL})}
  else{openShot(t-TT);flash(t,CU.c7,0.12);titleB(seg(t,TT-0.36,TT-0.12))}
  vignette();captions(t)};
