// ===== What should you do if you cut your finger badly? (useful scenario) =====
const TT=18.9;
const CU={c1:2.79,c2:5.36,c3:8.72,c4:11.93,c5:14.26,c6:17.2};
guy.outfit({chefhat:1});
// ---------- kitchen ----------
const KT=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  const fl=canvasTex(256,256);{const c=fl.ctx;for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.fillStyle=(x+y)%2?'#F2E6D0':'#D9C7A6';c.fillRect(x*32,y*32,32,32)}fl.tx.wrapS=fl.tx.wrapT=THREE.RepeatWrapping;fl.tx.repeat.set(6,6)}
  part(S,new THREE.PlaneGeometry(30,30),new THREE.MeshToonMaterial({map:fl.tx,gradientMap:GM}),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  const wt=canvasTex(256,256);{const c=wt.ctx;c.fillStyle='#BFE8E2';c.fillRect(0,0,256,256);c.strokeStyle='#8FCFC6';c.lineWidth=4;for(let i=0;i<=256;i+=64){c.beginPath();c.moveTo(i,0);c.lineTo(i,256);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(256,i);c.stroke()}wt.tx.wrapS=wt.tx.wrapT=THREE.RepeatWrapping;wt.tx.repeat.set(10,3)}
  part(S,new THREE.PlaneGeometry(30,9),new THREE.MeshToonMaterial({map:wt.tx,gradientMap:GM}),[0,4.5,-2.2],[1,1,1],[0,0,0],0);
  // window
  part(S,new THREE.BoxGeometry(2.0,1.4,0.08),toon(0xFFFFFF),[1.3,3.0,-2.15],[1,1,1],[0,0,0],0.01);part(S,new THREE.PlaneGeometry(1.8,1.2),basic(0x9FDCFF),[1.3,3.0,-2.1],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(0.06,1.2,0.04),toon(0xFFFFFF),[1.3,3.0,-2.08]);
  // upper cabinets
  for(const x of [-2.4,-1.3,-0.2])part(S,new THREE.BoxGeometry(1.0,1.0,0.5),toon(0xFF8FB1),[x,3.4,-1.95],[1,1,1],[0,0,0],0.02);
  // back counter + stove
  part(S,new THREE.BoxGeometry(6,0.9,0.7),toon(0xFF8FB1),[0,0.45,-1.85],[1,1,1],[0,0,0],0.02);part(S,new THREE.BoxGeometry(6,0.06,0.74),toon(0xF4F4F8),[0,0.93,-1.85],[1,1,1],[0,0,0],0.01);
  part(S,new THREE.CylinderGeometry(0.25,0.25,0.3,20),toon(0x3B4A66),[-0.4,1.1,-1.85],[1,1,1],[0,0,0],0.01);
  // fridge
  part(S,new THREE.BoxGeometry(1.1,2.6,0.9),toon(0xF4F4F8),[-3.4,1.3,-1.6],[1,1,1],[0,0,0],0.02);part(S,cap(0.04,0.6),toon(0x888899),[-2.95,1.8,-1.12]);
  // island counter (front)
  part(S,new THREE.BoxGeometry(4.4,0.88,0.7),toon(0x5AA8C8),[-0.2,0.44,1.05],[1,1,1],[0,0,0],0.02);part(S,new THREE.BoxGeometry(4.5,0.07,0.76),toon(0xF4F4F8),[-0.2,0.915,1.05],[1,1,1],[0,0,0],0.01);
  for(let i=0;i<4;i++){part(S,new THREE.BoxGeometry(0.95,0.6,0.03),toon(0x4E96B4),[-1.85+i*1.1,0.5,1.41],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.3,0.05,0.05),toon(0xF4F4F8),[-1.85+i*1.1,0.7,1.44],[1,1,1],[0,0,0],0.01)}
  // board + carrot + knife
  part(S,new THREE.BoxGeometry(0.7,0.04,0.42),toon(0xC98B4A),[0.35,0.97,1.0],[1,1,1],[0,0.1,0],0.008);
  part(S,cap(0.045,0.3),toon(0xFF7A1F),[0.45,1.03,1.05],[1,1,1],[0,0.3,PI/2],0.006);for(let i=0;i<3;i++)part(S,SPH,toon(0xFF7A1F),[0.12+i*0.06,1.02,0.98],[0.04,0.02,0.04],[0,0,0],0.004);
  const kn=new THREE.Group();kn.position.set(0.25,0.995,0.84);kn.rotation.y=0.25;S.add(kn);part(kn,new THREE.BoxGeometry(0.26,0.008,0.06),toon(0xD8DCE6),[0.1,0,0],[1,1,1],[0,0,0],0.003);part(kn,new THREE.BoxGeometry(0.14,0.03,0.04),toon(0x2A2A35),[-0.09,0,0],[1,1,1],[0,0,0],0.006);
  // sink + faucet
  part(S,new THREE.BoxGeometry(0.8,0.02,0.5),toon(0x8A93A0),[-1.45,0.955,1.02],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(0.7,0.02,0.4),toon(0x5A6270),[-1.45,0.962,1.02],[1,1,1],[0,0,0],0);
  part(S,cap(0.035,0.5),toon(0xBFC3CC),[-1.45,1.2,0.74]);part(S,cap(0.03,0.3),toon(0xBFC3CC),[-1.45,1.47,0.86],[1,1,1],[PI/2,0,0]);part(S,cap(0.03,0.1),toon(0xBFC3CC),[-1.45,1.42,0.99]);
  o.stream=part(S,new THREE.CylinderGeometry(0.03,0.04,0.48,12),new THREE.MeshBasicMaterial({color:0x8FE3FF,transparent:true,opacity:0.75}),[-1.45,1.15,1.0],[1,1,1],[0,0,0],0);o.stream.visible=false;
  // plant + jars on back counter
  part(S,new THREE.CylinderGeometry(0.15,0.12,0.25,14),toon(0xE85D4A),[1.6,1.08,-1.85]);part(S,SPH,toon(0x3DBA6A),[1.6,1.35,-1.85],[0.25,0.25,0.25],[0,0,0],0.01);
  for(let i=0;i<3;i++)part(S,new THREE.CylinderGeometry(0.1,0.1,0.28,14),toon([0xFFD23F,0x7FE0D6,0xB59CFF][i]),[2.2+i*0.3,1.1,-1.85],[1,1,1],[0,0,0],0.008);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);o.shot=(p,l,fov=34)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#BFE8E2,#E9FBF8)');r.render(S,o.cam)};return o})();
// props in world (placed each frame)
const CLOTH=new THREE.Group();part(CLOTH,new THREE.BoxGeometry(0.2,0.1,0.16),toon(0xFFFFFF),[0,0,0],[1,1,1],[0.2,0.3,0.1],0.03);part(CLOTH,new THREE.BoxGeometry(0.14,0.04,0.14),toon(0xEAF4FF),[0.04,-0.06,0.02],[1,1,1],[0.5,0,0.3],0.02);
const BANDG=new THREE.Group();part(BANDG,cap(0.045,0.08),toon(0xE8C8A0),[0,0,0],[1,1,1],[0,0,PI/2],0.004);part(BANDG,new THREE.BoxGeometry(0.06,0.096,0.096),toon(0xF4DCC0),[0,0,0],[1,1,1],[0,0,0],0.003);
const PHONE=new THREE.Group();part(PHONE,new THREE.BoxGeometry(0.08,0.16,0.02),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.006);
function placeAt(o,sc,p,show=true){if(o.parent!==sc)sc.add(o);o.position.copy(p);o.visible=show}
function hideAll(){CLOTH.visible=false;BANDG.visible=false;PHONE.visible=false;KT.stream.visible=false}
// ---------- 2D ----------
function drop(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#E23B3B';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.moveTo(0,-34);g.bezierCurveTo(18,-8,26,6,26,16);g.arc(0,16,26,0,PI);g.bezierCurveTo(-26,6,-18,-8,0,-34);g.fill();g.stroke();g.restore()}
function bottle(x,y,s,lab){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#6B3A22';g.strokeStyle='#111';g.lineWidth=8;rr(-60,-70,120,170,24);g.fill();g.stroke();rr(-28,-110,56,44,8);g.fillStyle='#F4F4F8';g.fill();g.stroke();g.fillStyle='#FFF8E8';rr(-48,-30,96,70,10);g.fill();txt(lab,0,5,lab.length>6?16:22,{fill:'#111',stroke:0});g.restore()}
function tube(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.rotate(-0.3);g.fillStyle='#F4F4F8';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-90,-40);g.lineTo(70,-28);g.lineTo(70,28);g.lineTo(-90,40);g.closePath();g.fill();g.stroke();g.fillStyle=BLU;rr(70,-18,40,36,6);g.fill();g.stroke();g.fillStyle=GRN;rr(-60,-18,90,36,8);g.fill();g.restore()}
function bandIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.rotate(0.35);g.fillStyle='#F4C99A';g.strokeStyle='#111';g.lineWidth=8;rr(-120,-40,240,80,40);g.fill();g.stroke();g.fillStyle='#FBE3C8';rr(-40,-30,80,60,10);g.fill();g.fillStyle='#C99A6A';for(let i=0;i<6;i++){g.beginPath();g.arc(-95+i*10+(i>2?150:0),(i%2?-12:12),4,0,7);g.fill()}g.restore()}
function sirenTint(t,a){g.fillStyle=`rgba(255,40,40,${a*(0.5+0.5*Math.sin(t*14))})`;g.fillRect(0,0,W,H)}
// ---------- staging ----------
const O0=[0.4,2.3,6.4],O1=[0.3,2.15,5.6],OL=[0.1,1.55,0.6];
function openShot(tt){putGuy(KT.S,0.2,0,0,0.12);
  P(tt,{expr:tt<1.0?'shocked':'panic',wide:true,mouth:'o',mouthSize:1.1,reachR:[-0.8,2.0,0.35],poleR:[-1,-0.5,0],curlR:0.55,armL:[1.0+0.15*Math.sin(tt*8),0.3],bendL:1.2,curlL:0.1,headRoll:0.05*Math.sin(tt*9),jump:0.02*Math.abs(Math.sin(tt*7))});
  KT.shot(mix(O0,O1,ease(seg(tt,0,CU.c1))),OL);const h=proj(handW('R'),KT.cam);stars(h[0],h[1]-30,tt,5,95);drop(h[0]+70,h[1]+40+40*((tt*1.3)%1),0.7)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();hideAll();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT DO YOU DO IF',W/2,200,74,{sw:16});txt('YOU CUT',W/2,310,120,{fill:'#fff',sw:24});txt('YOUR FINGER?!',W/2,450,128,{fill:RED,sw:26});g.restore();
    comic('OUCH!',W*0.24,1120,100,t,1.0,{life:1.4,rot:-0.1,fill:RED})}
  else if(t<CU.c2){const u=t-CU.c1;
    if(u<1.3){const x=0.2+0.85*Math.sin(u*4.6),vx=Math.cos(u*4.6);putGuy(KT.S,x,0,-0.1,vx>0?PI/2-0.5:-PI/2+0.5);const rn=run(u);
      P(t,{...rn,expr:'panic',mouth:'o',mouthSize:1.2,wide:true,armL:[2.5+0.35*Math.sin(u*14),0.2],armR:[2.5-0.35*Math.sin(u*14),-0.2],bendL:0.7,bendR:0.7,curlL:0,curlR:0});
      const[sx,sy]=shake(t,CU.c1,0.4,0.1);KT.shot([0.2+sx,2.7+sy,8.6],[0.2,1.5,0]);flash(t,CU.c1,0.15);
      pill('PANIC?',W/2,300,84,ORG,'#fff',t,CU.c1,CU.c1+1.3);comic('AAAH!',W*0.25,640,90,t,CU.c1+0.2,{life:0.6,rot:-0.12,fill:RED});comic('AAAH!!',W*0.74,720,96,t,CU.c1+0.75,{life:0.55,rot:0.12,fill:RED});bigX(W/2,1050,0.5,t,CU.c1+0.95)}
    else{const v=u-1.3;putGuy(KT.S,0.2,0,0,0.15);const pk=Math.max(0,Math.sin(v*7.5));
      P(t,{expr:v<0.7?'thinking':'confused',mouth:'o',mouthSize:0.6,reachR:[-0.2,1.6,0.62],poleR:[-1,-1,0],curlR:0.6,reachL:[-0.08,1.72+0.16*pk,0.66],poleL:[1,-1,0],curlL:0.4,headPitch:0.35,lookY:-0.8});
      const hr=handW('R');placeAt(CLOTH,KT.S,V(hr.x-0.02,hr.y+0.08+0.16*pk,hr.z+0.04));
      KT.shot([1.0,2.35,4.9],[0.25,1.55,0.4]);flash(t,CU.c1+1.3,0.12);pill('PEEKING EVERY 2 SECONDS?',W/2,300,58,PINK,'#fff',t,CU.c1+1.3,CU.c2);
      comic('PEEK',W*0.72,700,70,t,CU.c1+1.45,{life:0.4,rot:0.1,fill:CYAN});comic('PEEK',W*0.28,760,70,t,CU.c1+1.9,{life:0.4,rot:-0.1,fill:CYAN});bigX(W/2,1080,0.45,t,CU.c1+2.05);if(u>2.05)txt('KEEPS IT BLEEDING',W/2,1270,60,{fill:RED,sw:14})}}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#1F9E8C,#06302C 78%)');putGuy(S.S,0,0,0,0.2);
    const lift=ease(seg(u,0.9,1.5));const rh=[lerp(-0.25,-0.7,lift),lerp(1.72,2.5,lift),lerp(0.62,0.32,lift)];
    P(t,{expr:u<0.9?'determined':'relieved',mouth:u<0.9?'smile':'grin',reachR:rh,poleR:[-1,-0.3,0],curlR:0.6,armL:[0.3,0],headYaw:0.15,headPitch:-0.12*lift});
    const hr=handW('R');P(t,{expr:u<0.9?'determined':'relieved',mouth:u<0.9?'smile':'grin',reachR:rh,poleR:[-1,-0.3,0],curlR:0.6,...(u<0.85?{reachL:L(hr.x+0.1,hr.y-0.06,hr.z+0.12),poleL:[1,-0.6,0],curlL:0.5}:{armL:[0.35,0.1],bendL:0.6}),curlR:0.9,headYaw:0.15,headPitch:-0.12*lift,jump:0.01*Math.sin(t*3)});
    placeAt(CLOTH,S.S,V(hr.x-0.04,hr.y+0.06,hr.z+0.06));
    S.shot(mix([0.2,1.95,7.6],[0.1,2.0,6.8],ease(seg(u,0,3.3))),[0.1,1.75,0]);flash(t,CU.c2,0.15);
    step(1,'PRESS A CLEAN CLOTH','AND RAISE IT ABOVE YOUR HEART',t,CU.c2,CU.c3,GRN);
    if(u>1.0){const c=proj(V(0.1,1.55,0.5),S.cam),hp=proj(hr,S.cam);heart(c[0],c[1],0.9*pop(t,CU.c2+1.0));if(u>1.3)arrow(c[0]+40,c[1]-60,hp[0]-20,hp[1]+90,YEL,20)}
    comic('PRESS!',W*0.76,1150,80,t,CU.c2+0.25,{life:0.8,rot:0.1,fill:GRN})}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(KT.S,-1.12,0,0.05,-0.1);KT.stream.visible=true;KT.stream.scale.set(1+0.08*Math.sin(t*30),1,1+0.08*Math.sin(t*30));
    const wig=0.03*Math.sin(u*6);P(t,{expr:u<1.2?'happy':'relieved',mouth:'grin',reachR:L(-1.45+wig,1.12,0.98),poleR:[-1,-1,0],curlR:0.35,reachL:L(-0.55,0.99,0.85),poleL:[1,-1,0],curlL:0.6,headPitch:0.3,lookY:-0.6});
    KT.shot(mix([-0.4,2.3,4.6],[-0.6,2.2,4.1],ease(seg(u,0,3.2))),[-1.4,1.45,0.5]);flash(t,CU.c3,0.15);
    step(2,'RINSE UNDER RUNNING WATER','NO HYDROGEN PEROXIDE OR IODINE',t,CU.c3,CU.c4,CYAN);
    bottle(W*0.8,1020,1.3*pop(t,CU.c3+1.3),'PEROXIDE');bigX(W*0.8,1020,0.38,t,CU.c3+1.75);comic('IT IRRITATES',W*0.7,1230,46,t,CU.c3+1.9,{life:1.2,fill:RED});
    comic('SPLISH',W*0.25,820,72,t,CU.c3+0.3,{life:0.8,rot:-0.1,fill:CYAN})}
  else if(t<CU.c5){const u=t-CU.c4;const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#5B3FB0,#170B3A 78%)');putGuy(S.S,0,0,0,-0.15);
    const sh=backOut(seg(u,0.9,1.3));P(t,{expr:u<0.9?'happy':'excited',mouth:'grin',reachR:[-0.78,lerp(1.6,2.2,sh),0.45],poleR:[-1,-0.4,0],curlR:0.8,armL:[0.9,0.1],bendL:1.6,curlL:1,jump:0.03*Math.abs(Math.sin(u*6))});
    const hr=handW('R');placeAt(BANDG,S.S,V(hr.x,hr.y+0.08,hr.z+0.05),u>0.9);
    S.shot(mix([0.4,2.0,6.9],[0.2,2.0,6.2],ease(seg(u,0,2.3))),[0,1.75,0]);flash(t,CU.c4,0.15);
    step(3,'THIN LAYER OF OINTMENT','THEN COVER WITH A BANDAGE',t,CU.c4,CU.c5,PINK);
    tube(W*0.22,760,1.0*pop(t,CU.c4+0.15));bandIcon(W*0.78,780,0.9*pop(t,CU.c4+0.75));if(u>1.2)check(W*0.78,1000,2.2*pop(t,CU.c4+1.2));
    comic('ALL GOOD!',W*0.3,1110,80,t,CU.c4+1.3,{life:0.9,rot:-0.08,fill:YEL})}
  else if(t<CU.c6){const u=t-CU.c5;const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#B0283E,#2A0610 78%)');putGuy(S.S,0,0,0,0.25);
    const ph=ease(seg(u,1.7,2.1));P(t,{expr:u<1.7?'scared':'determined',mouth:u<1.7?'o':'smile',wide:u<1.7,reachR:[lerp(-0.6,-0.4,ph),lerp(1.75,2.08,ph),lerp(0.5,0.2,ph)],poleR:[-1,-0.6,0],curlR:0.75,armL:[0.45,0.2],bendL:1.1,headYaw:0.1,headRoll:-0.08*ph});
    const hr=handW('R');placeAt(PHONE,S.S,V(hr.x,hr.y+0.06,hr.z+0.04),u>1.7);if(u<1.7)placeAt(BANDG,S.S,V(hr.x,hr.y+0.08,hr.z+0.05));
    const[sx,sy]=shake(t,CU.c5,0.3,0.06);S.shot([0.3+sx,2.0+sy,6.6],[0,1.75,0]);flash(t,CU.c5,0.15);sirenTint(t,0.12);
    pill('SPURTING?',W/2,280,86,RED,'#fff',t,CU.c5,CU.c5+0.8);pill("WON'T STOP?",W/2,280,86,ORG,'#fff',t,CU.c5+0.8,CU.c5+1.75);pill('GET HELP — CALL 911',W/2,280,70,GRN,'#111',t,CU.c5+1.75,CU.c6);
    if(u<1.7)drop(W*0.72,760+60*((u*1.5)%1),1.1);if(u>1.8)phoneIcon(W*0.78,780,2.0*pop(t,CU.c5+1.8));comic('DON\'T WAIT',W*0.27,1100,70,t,CU.c5+2.0,{life:0.9,rot:-0.08,fill:YEL})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
