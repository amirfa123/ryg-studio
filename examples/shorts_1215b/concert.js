// ===== What should you do if you lose your friends at a huge concert? (useful scenario, #concert) =====
const TT=17.35;
const CU={c1:3.4,c2:6.45,c3:9.4,c4:11.8,c5:14.5,c6:17.05};
guy.outfit({snapback:1,capColor:0x7B2FF7,chain:1});
const FLAG=[5.2,0,4.2];
// ---------- original outdoor concert venue ----------
const VN=(()=>{const S=new THREE.Scene();const hl=new THREE.HemisphereLight(0xFFFFFF,0x6A5A9A,1.5),dl=new THREE.DirectionalLight(0xFFFFFF,1.9);dl.position.set(-3,6,6);S.add(hl,dl);const o={S,hl,dl};
  o.ground=part(S,new THREE.PlaneGeometry(300,300),toon(0x3A5A3A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  // stage
  const st=new THREE.Group();st.position.set(0,0,-16);S.add(st);part(st,new THREE.BoxGeometry(16,1.4,5),toon(0x22222C),[0,0.7,0],[1,1,1],[0,0,0],0.02);
  for(const x of [-7.5,7.5])part(st,new THREE.BoxGeometry(0.4,9,0.4),toon(0x8A8FA0),[x,4.5,1.8],[1,1,1],[0,0,0],0.01);part(st,new THREE.BoxGeometry(15.4,0.4,0.4),toon(0x8A8FA0),[0,9,1.8],[1,1,1],[0,0,0],0.01);
  o.scr=canvasTex(512,256);part(st,new THREE.PlaneGeometry(10,5),new THREE.MeshBasicMaterial({map:o.scr.tx}),[0,5,-1.5],[1,1,1],[0,0,0],0);
  for(const x of [-6.2,6.2]){part(st,new THREE.BoxGeometry(1.6,3.2,1.2),toon(0x15151C),[x,3,0.6],[1,1,1],[0,0,0],0.01);for(const y of [2.2,3.6])part(st,new THREE.CylinderGeometry(0.45,0.45,0.05,20),toon(0x3A3A48),[x,y,1.22],[1,1,1],[PI/2,0,0],0)}
  o.beams=[];const BC=[0xFF3DA6,0x3FF0FF,0xFFE14D,0x9D6BFF,0x5BE37A,0xFF8A3D];
  for(let i=0;i<6;i++){const b=new THREE.Group();b.position.set(-6.5+i*2.6,8.8,-14.2);S.add(b);const m=new THREE.Mesh(new THREE.ConeGeometry(1.6,16,20,1,true),new THREE.MeshBasicMaterial({color:BC[i],transparent:true,opacity:0.16,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));m.position.y=-8;b.add(m);o.beams.push(b)}
  // meet-up flag + food stand
  const fl=new THREE.Group();fl.position.set(...FLAG);S.add(fl);o.flag=fl;part(fl,cap(0.07,5.2),toon(0xDDDDE6),[0,2.6,0]);o.flagCloth=part(fl,new THREE.BoxGeometry(1.5,0.95,0.04),toon(0xFFD23F),[0.78,4.6,0],[1,1,1],[0,0,0],0.01);part(fl,SPH,toon(0xFF3DA6),[0,5.25,0],[0.14,0.14,0.14],[0,0,0],0.006);
  const fs=new THREE.Group();fs.position.set(FLAG[0]+2.4,0,FLAG[2]-1.2);fs.rotation.y=-0.5;S.add(fs);part(fs,new THREE.BoxGeometry(2.4,1.1,1.2),toon(0xE0574F),[0,0.55,0],[1,1,1],[0,0,0],0.015);part(fs,new THREE.BoxGeometry(2.6,0.12,1.5),toon(0xFFFFFF),[0,2.3,0.15],[1,1,1],[0,0,0],0.01);
  for(const x of [-1.15,1.15])part(fs,cap(0.05,1.2),toon(0xCCCCCC),[x,1.7,0.55]);for(let i=0;i<5;i++)part(fs,new THREE.BoxGeometry(0.5,0.12,1.52),toon(i%2?0xFFFFFF:0xE0574F),[-1.0+i*0.5,2.42,0.15],[1,1,1],[0,0,0],0);
  // crowd (lane along x at z≈0 and clear ring around the flag)
  const pts=[];for(let a=-34;a<=34;a++)for(let b=-26;b<=4;b++){const x=a*0.78+(hash(a*7+b)-0.5)*0.3,z=b*0.78+(hash(a+b*13)-0.5)*0.3;if(Math.abs(z)<0.75&&x>-9&&x<9)continue;if(Math.hypot(x-FLAG[0],z-FLAG[2])<2.6)continue;if(Math.hypot(x-FLAG[0]-2.4,z-FLAG[2]+1.2)<2.2)continue;if(z<-12.5)continue;pts.push([x,z,hash(a*3.1+b*1.7)])}
  o.base=pts;o.P=makePeople(S,pts.length);
  o.crowd=(t,on=true)=>{o.P.vis(on);if(!on)return;pts.forEach(([x,z,p],k)=>o.P.set(k,x,0.09*Math.abs(Math.sin(t*5.5+p*20)),z,(hash(k)-0.5)*0.5));o.P.done()};
  o.fr=makePeople(S,2,1.3);
  o.mood=(night,t)=>{o.hl.intensity=night?0.9:1.5;o.dl.intensity=night?1.3:1.9;o.ground.material.color.set(night?0x2C4A34:0x5FA04A);o.beams.forEach((b,i)=>{b.visible=night;b.rotation.z=0.45*Math.sin(t*1.3+i*1.1);b.rotation.x=0.35+0.15*Math.sin(t*0.9+i)});
    const c=o.scr.ctx;const gr=c.createLinearGradient(0,0,512,256);gr.addColorStop(0,night?'#FF3DA6':'#334');gr.addColorStop(1,night?'#3FF0FF':'#556');c.fillStyle=gr;c.fillRect(0,0,512,256);if(night){c.fillStyle='rgba(255,255,255,0.85)';for(let i=0;i<12;i++){const h=40+100*Math.abs(Math.sin(t*6+i));c.fillRect(30+i*38,220-h,24,h)}}o.scr.tx.needsUpdate=true;
    o.flagCloth.rotation.y=0.15*Math.sin(t*3);o.bgk=night?'linear-gradient(#05051A 0%,#1A0E44 55%,#3A1A6A 100%)':'linear-gradient(#5DB8FF 0%,#A8DEFF 55%,#E6F6FF 100%)'};
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,400);o.shot=(p,l)=>{o.cam.position.set(...sideP(p,l));o.cam.lookAt(...l);setBG(o.bgk);r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// phone in hand (world-placed)
const PH=new THREE.Group();VN.S.add(PH);part(PH,new THREE.BoxGeometry(0.11,0.2,0.02),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.004);part(PH,new THREE.PlaneGeometry(0.09,0.17),basic(0x3FF0FF),[0,0,0.012],[1,1,1],[0,0,0],0);PH.visible=false;
function phoneInHand(){const h=handW('R');PH.visible=true;PH.position.set(h.x,h.y+0.08,h.z+0.04);PH.rotation.set(-0.3,holder.rotation.y,0)}
// ---------- 2D ----------
function titleC(a){if(a<=0)return;g.save();g.globalAlpha=a;txt('WHAT SHOULD YOU DO IF YOU',W/2,190,58,{sw:14});txt('LOSE YOUR',W/2,300,104,{fill:'#fff',sw:22});txt('FRIENDS?!',W/2,425,132,{fill:PINK,sw:26});g.restore()}
function phoneUI(x,y,s,u,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#1B1B24';g.strokeStyle='#111';g.lineWidth=10;rr(-200,-330,400,660,50);g.fill();g.stroke();g.fillStyle='#F2F4F8';rr(-176,-300,352,600,30);g.fill();
  // call attempt
  const c1=u<1.3;if(c1){txt('CALLING MIA...',0,-200,34,{fill:'#111',stroke:0});g.fillStyle='#E84B3C';g.beginPath();g.arc(0,40,70,0,7);g.fill();txt('☎',0,46,70,{fill:'#fff',stroke:0});if(u>0.6){txt('CALL FAILED',0,200,42,{fill:RED,stroke:0})}}
  else{txt('MIA',0,-250,34,{fill:'#111',stroke:0});chatBubble(170,-130,0.95*pop(t,t-u+1.35),'lost u! at the flag',true);if(u>1.9)chatBubble(-170,-20,0.95*pop(t,t-u+1.95),'omw!!',false);if(u>1.5)txt('DELIVERED ✓',90,-70,24,{fill:'#5A6',stroke:0})}
  g.restore()}
function lanes(x,y,s,u,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,940,560,'rgba(10,12,25,0.93)',CYAN,40);
  // tower
  g.strokeStyle='#C9CDD6';g.lineWidth=10;g.beginPath();g.moveTo(-380,190);g.lineTo(-340,-160);g.lineTo(-300,190);g.moveTo(-370,100);g.lineTo(-310,100);g.moveTo(-360,0);g.lineTo(-320,0);g.stroke();g.fillStyle=RED;g.beginPath();g.arc(-340,-170,14,0,7);g.fill();
  for(let i=0;i<3;i++){g.strokeStyle=`rgba(63,240,255,${0.8-i*0.25})`;g.lineWidth=6;g.beginPath();g.arc(-340,-170,40+i*30+((t*60)%30),-0.9,0.9);g.stroke()}
  // voice lane jammed
  g.fillStyle='#2A2A38';rr(-260,-120,620,110,20);g.fill();txt('CALLS',-180,-150,30,{fill:'#fff',stroke:0,align:'left'});
  for(let i=0;i<7;i++){const cx=-220+i*84+3*Math.sin(t*20+i);g.fillStyle=['#FF6A5A','#FFD23F','#B59CFF','#5BE37A'][i%4];rr(cx,-100,66,70,12);g.fill();g.strokeStyle='#111';g.lineWidth=4;g.stroke();txt('☎',cx+33,-62,34,{fill:'#111',stroke:0})}
  txt('JAMMED',260,-65,40,{fill:RED,sw:8});
  // text lane
  g.fillStyle='#2A2A38';rr(-260,40,620,90,20);g.fill();txt('TEXTS',-180,20,30,{fill:'#fff',stroke:0,align:'left'});
  for(let i=0;i<3;i++){const ph=((u*0.6+i/3)%1);const cx=-240+ph*600;g.fillStyle='#2F8BFF';rr(cx,58,90,54,20);g.fill();g.strokeStyle='#111';g.lineWidth=4;g.stroke();txt('...',cx+45,80,34,{fill:'#fff',stroke:0})}
  txt('SLIP THROUGH + KEEP RETRYING',60,200,34,{fill:GRN,stroke:0});g.restore()}
// ---------- staging ----------
function friends(list){list.forEach((q,k)=>VN.fr.set(k,q[0],q[1],q[2],q[3]||0));VN.fr.done();VN.fr.vis(true)}
const OC0=[0.9,3.9,7.4],OC1=[0.7,3.6,6.6],OL=[0,1.5,-1.2];
function openShot(tt){VN.mood(true,tt);VN.crowd(tt);VN.fr.vis(false);putGuy(VN.S,0,0,0,0.15*Math.sin(tt*1.4));
  P(tt,{expr:'panic',wide:true,mouth:'o',mouthSize:0.9,reachL:L(0.32,2.0,0.28),poleL:[1,0,0],curlL:0.2,armR:[0.5,-0.6],bendR:1.4,curlR:0.8,headYaw:0.55*Math.sin(tt*2.4),look:0.7*Math.sin(tt*2.4),jump:0.02*Math.abs(Math.sin(tt*6))});
  VN.shot(mix(OC0,OC1,ease(seg(tt<0?0:tt,0,CU.c1))),OL);
  const p=proj(V(0,2.6,0),VN.cam);for(let i=0;i<3;i++){const ph=((tt*0.9+i/3)%1+1)%1;g.save();g.globalAlpha=Math.sin(ph*PI);txt('?',p[0]+(i-1)*150,p[1]-60-ph*120,90+i*10,{fill:[YEL,PINK,CYAN][i],sw:16});g.restore()}}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);PH.visible=false;
  if(t<CU.c1){openShot(t);titleC(1-seg(t,CU.c1-0.25,CU.c1))}
  else if(t<CU.c2){const u=t-CU.c1;VN.mood(true,t);VN.crowd(t);VN.fr.vis(false);const x=lerp(-1.5,3.5,u/3.05);putGuy(VN.S,x,0,0,PI/2-0.25);
    P(t,{...run(t),expr:'panic',mouth:'o',mouthSize:1.4,reachL:L(x+0.12,2.05,0.42),poleL:[1,0,0.3],curlL:0.2,headYaw:-0.4*Math.sin(t*3),jump:0.08*Math.abs(Math.cos(t*12))});
    VN.shot([x+2.0,4.0,5.6],[x+0.2,1.3,-0.4]);flash(t,CU.c1,0.15);
    comic('MIAAA?!',W*0.28,640,96,t,CU.c1+0.2,{life:0.9,rot:-0.1,fill:YEL});comic('JAAAKE?!',W*0.72,560,96,t,CU.c1+1.1,{life:0.9,rot:0.1,fill:PINK});comic('HELLOOO?!',W*0.35,760,80,t,CU.c1+1.9,{life:0.9,rot:-0.06,fill:CYAN});
    if(u>0.5){pill("DON'T WANDER & SCREAM",W/2,250,64,RED,'#fff',t,CU.c1+0.5,CU.c2);bigX(W/2,1050,0.9,t,CU.c1+0.7)}}
  else if(t<CU.c3){const u=t-CU.c2;VN.mood(false,t);VN.crowd(t,false);putGuy(VN.S,FLAG[0]-1.3,0,FLAG[2]+0.6,0.55);
    friends([[FLAG[0]-2.4,0,FLAG[2]+0.3,0.9],[FLAG[0]-0.4,0,FLAG[2]+1.5,-0.5]]);
    P(t,{expr:u<1.3?'excited':'smug',armR:[2.5,-0.35],bendR:0.25,curlR:0,twistR:0.2,armL:[0.4,0.3],bendL:1.2,curlL:0.6,headYaw:-0.35,headPitch:-0.15,lookY:0.4});
    VN.shot(mix([FLAG[0]-1.0,2.6,FLAG[2]+12.5],[FLAG[0]-0.6,2.8,FLAG[2]+11.5],ease(seg(u,0,2.9))),[FLAG[0]-0.5,3.3,FLAG[2]]);flash(t,CU.c2,0.15);
    step(1,'PICK A MEET-UP SPOT','BEFORE THE SHOW',t,CU.c2+0.1,CU.c3,YEL);const fp=proj(V(FLAG[0]+0.8,4.6,FLAG[2]),VN.cam);if(u>0.8)comic('MEET HERE!',fp[0]-60,fp[1]-110,70,t,CU.c2+0.8,{life:2.2,rot:-0.06,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;VN.mood(true,t);VN.crowd(t);VN.fr.vis(false);putGuy(VN.S,0.5,0,0,-0.2);
    P(t,{expr:u<1.3?'confused':'determined',reachR:L(0.55,1.72,0.62),poleR:[-1,-0.6,0],curlR:0.5,armL:[0.4,0.3],bendL:1.3,curlL:0.6,headPitch:0.35,lookY:-0.7});phoneInHand();
    VN.shot(mix([2.6,2.6,3.6],[2.3,2.5,3.2],ease(seg(u,0,2.4))),[-0.1,1.5,0]);flash(t,CU.c3,0.15);
    step(2,"TEXT, DON'T CALL",'TEXTS GET THROUGH',t,CU.c3+0.1,CU.c4,CYAN);phoneUI(W*0.3,960,0.85*pop(t,CU.c3+0.15),u,t);if(u<1.3&&u>0.6)bigX(W*0.3,990,0.6,t,CU.c3+0.6)}
  else if(t<CU.c5){const u=t-CU.c4;VN.mood(true,t);VN.crowd(t);VN.fr.vis(false);putGuy(VN.S,0.5,0,0,0.3);
    P(t,{expr:u<1.2?'thinking':'happy',reachR:L(0.62,1.75,0.55),poleR:[-1,-0.6,0],curlR:0.5,armL:[0.4,0.3],bendL:1.3,curlL:0.6,headYaw:-0.3,headPitch:-0.2,lookY:0.5});phoneInHand();
    VN.shot([-1.0,4.0,8.0],[0.4,2.9,-0.5]);flash(t,CU.c4,0.15);lanes(W/2,470,0.9*pop(t,CU.c4+0.05),u,t);comic('ZOOM!',W*0.78,960,80,t,CU.c4+1.0,{life:0.7,rot:0.1,fill:GRN})}
  else if(t<CU.c6){const u=t-CU.c5;VN.mood(true,t);VN.crowd(t);putGuy(VN.S,FLAG[0]-0.6,0,FLAG[2]+0.5,0.25);
    const k1=easeOut(seg(u,0.6,1.7)),k2=easeOut(seg(u,1.0,2.1));
    friends([[lerp(FLAG[0]-5,FLAG[0]-1.6,k1),0.12*Math.abs(Math.sin(t*12))*(1-k1),lerp(FLAG[2]-3.5,FLAG[2]+0.4,k1),lerp(0.8,1.4,k1)],[lerp(FLAG[0]+3,FLAG[0]+0.5,k2),0.12*Math.abs(Math.sin(t*12+1))*(1-k2),lerp(FLAG[2]-4,FLAG[2]+0.7,k2),lerp(-0.6,-1.4,k2)]]);
    const meet=u>2.0;P(t,{expr:meet?'excited':'determined',armL:meet?[2.6,0.5]:[0.4,0.3],armR:meet?[2.6,-0.5]:[0.4,-0.3],bendL:meet?0.3:1.3,bendR:meet?0.3:1.3,curlL:meet?0:0.7,curlR:meet?0:0.7,jump:meet?0.12*Math.abs(Math.sin(t*7)):0.01*Math.sin(t*2),headYaw:meet?0:0.2*Math.sin(t*1.5)});
    VN.shot(mix([FLAG[0]-0.4,3.4,FLAG[2]+10.4],[FLAG[0]-0.5,3.2,FLAG[2]+9.4],ease(seg(u,0,2.5))),[FLAG[0]-0.4,1.6,FLAG[2]]);flash(t,CU.c5,0.15);
    step(3,'GO TO THE SPOT','AND STAY PUT',t,CU.c5+0.1,CU.c6,GRN);comic('FOUND YOU!',W*0.5,780,100,t,CU.c5+2.0,{life:0.9,rot:-0.06,fill:YEL})}
  else{openShot(t-TT);flash(t,CU.c6,0.15);titleC(seg(t,TT-0.3,TT-0.1))}
  vignette();captions(t)};
