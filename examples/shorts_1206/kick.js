// ===== Why do NFL kickers miss in wind and rain? (pop culture / sports) =====
const TT=18.75;
const CU={c1:3.2,c2:6.3,c3:9.4,c4:12.8,c5:15.6,c6:17.15};
guy.outfit({beanie:1});
const YEL='#FFD23F',CYAN='#3FF0FF',GRN='#5BE37A',RED='#FF4A4A';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);const pr=(cam,x,y,z)=>proj(V(x,y,z),cam);
const GZ=-42,HW=2.82,CB=3.05;
// ---------- rainy night stadium ----------
const F=(()=>{const S=new THREE.Scene();const h=new THREE.HemisphereLight(0xCFE2FF,0x2A3A2A,1.25),d=new THREE.DirectionalLight(0xFFFFFF,1.8);d.position.set(4,10,6);S.add(h,d);S.fog=new THREE.Fog(0x1A2238,40,140);const o={S};
  part(S,new THREE.PlaneGeometry(60,160),toon(0x3E8E41),[0,0,-30],[1,1,1],[-PI/2,0,0],0);
  for(let i=-6;i<20;i++){part(S,new THREE.PlaneGeometry(48.8,4.57),toon(i%2?0x3A8A3E:0x449A47),[0,0.004,8-i*4.57-2.285],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(48.8,0.12),basic(0xF4F4F4),[0,0.008,8-i*4.57],[1,1,1],[-PI/2,0,0],0)}
  for(const x of [-24.4,24.4])part(S,new THREE.PlaneGeometry(0.2,160),basic(0xF4F4F4),[x,0.008,-30],[1,1,1],[-PI/2,0,0],0);
  for(let i=-6;i<20;i++)for(const x of [-6.2,6.2])part(S,new THREE.PlaneGeometry(0.6,0.1),basic(0xF4F4F4),[x,0.009,8-i*4.57],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(48.8,9.1),toon(0x2F6FB0),[0,0.006,GZ-4.6],[1,1,1],[-PI/2,0,0],0);
  // goalposts (offset single-pole style, generic yellow)
  const GP=toon(0xFFD23F);const gp=new THREE.Group();gp.position.set(0,0,GZ);S.add(gp);o.gp=gp;
  part(gp,new THREE.CylinderGeometry(0.18,0.18,CB,14),GP,[0,CB/2,-1.8],[1,1,1],[0,0,0],0.01);part(gp,new THREE.CylinderGeometry(0.1,0.1,1.9,10),GP,[0,CB,-0.9],[1,1,1],[PI/2,0,0],0.008);
  part(gp,new THREE.CylinderGeometry(0.1,0.1,2*HW,12),GP,[0,CB,0],[1,1,1],[0,0,PI/2],0.008);for(const s of [-1,1]){part(gp,new THREE.CylinderGeometry(0.08,0.08,9.1,12),GP,[s*HW,CB+4.55,0],[1,1,1],[0,0,0],0.008);part(gp,new THREE.BoxGeometry(0.1,0.9,0.04),basic(0xFF5A3D),[s*HW,CB+9.3,0],[1,1,1],[0,0,0],0)}
  part(gp,new THREE.CylinderGeometry(0.25,0.25,2,12),toon(0x2F6FB0),[0,1,-1.8],[1,1,1],[0,0,0],0.01);
  // stands with crowd dots
  const ct=canvasTex(512,256);{const c=ct.ctx;c.fillStyle='#1E2440';c.fillRect(0,0,512,256);for(let i=0;i<1400;i++){c.fillStyle=['#E84A5F','#3FA9F5','#FFD23F','#F4F4F4','#5BE37A','#FF8A3D'][i%6];c.fillRect(hash(i*1.7)*512,hash(i*3.1)*256,4,5)}for(let y=0;y<256;y+=32){c.fillStyle='rgba(0,0,0,0.35)';c.fillRect(0,y,512,5)}ct.tx.wrapS=ct.tx.wrapT=THREE.RepeatWrapping;ct.tx.repeat.set(4,1)}
  const CM=new THREE.MeshToonMaterial({map:ct.tx,gradientMap:GM});
  for(const s of [-1,1])part(S,new THREE.BoxGeometry(1,1,1),CM,[s*36,7,-30],[14,14,170],[0,0,s*0.6],0);part(S,new THREE.BoxGeometry(1,1,1),CM,[0,7,GZ-22],[90,14,14],[0.6,0,0],0);part(S,new THREE.BoxGeometry(1,1,1),CM,[0,7,26],[90,14,14],[-0.6,0,0],0);
  // floodlights
  o.fl=[];for(const [x,z] of [[-30,-60],[30,-60],[-30,10],[30,10]]){part(S,cap(0.5,30),toon(0x555566),[x,15,z]);const L=part(S,new THREE.BoxGeometry(6,3,0.6),basic(0xFFFBE0),[x,31,z],[1,1,1],[0,Math.atan2(-x,-z-20),0],0);o.fl.push([x,31,z])}
  // ball + tee
  o.tee=part(S,new THREE.ConeGeometry(0.12,0.18,12),toon(0xFF8A3D),[0,0.09,0],[1,1,1],[0,0,0],0.004);
  o.ball=new THREE.Group();S.add(o.ball);const FB=toon(0x8B4A2B);part(o.ball,SPH,FB,[0,0,0],[0.12,0.12,0.19],[0,0,0],0.008);for(let k=0;k<4;k++)part(o.ball,new THREE.BoxGeometry(0.06,0.012,0.012),basic(0xFFFFFF),[0,0.118,-0.045+k*0.03],[1,1,1],[0,0,0],0);part(o.ball,new THREE.BoxGeometry(0.012,0.012,0.12),basic(0xFFFFFF),[0,0.12,0],[1,1,1],[0,0,0],0);
  for(const s of [-1,1])part(o.ball,new THREE.TorusGeometry(0.115,0.008,6,20),basic(0xFFFFFF),[0,0,s*0.12],[1,1,1],[0,0,0],0);
  o.puddle=part(S,new THREE.CircleGeometry(1.1,24),basic(0x6E9BC4,{transparent:true,opacity:0.6}),[0,0.012,-0.4],[1,0.6,1],[-PI/2,0,0],0);
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,400);
  o.shot=(p,l,fov=30,up=[0,1,0])=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.up.set(...up);o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#05071A 0%,#121A3A 50%,#26305A 100%)');r.render(S,o.cam);
    for(const f of o.fl){const q=V(...f).project(o.cam);if(q.z<1&&Math.abs(q.x)<1.3&&Math.abs(q.y)<1.3){const x=(q.x+1)/2*W,y=(1-q.y)/2*H;const gr=g.createRadialGradient(x,y,0,x,y,220);gr.addColorStop(0,'rgba(255,250,220,0.55)');gr.addColorStop(1,'rgba(255,250,220,0)');g.fillStyle=gr;g.fillRect(x-220,y-220,440,440)}}};return o})();
// football prop in hands
mkProp('fb',p=>{part(p,SPH,toon(0x8B4A2B),[0,0,0],[0.13,0.13,0.2],[0,0,0],0.008);for(let k=0;k<4;k++)part(p,new THREE.BoxGeometry(0.06,0.012,0.012),basic(0xFFFFFF),[0,0.128,-0.045+k*0.03],[1,1,1],[0,0,0],0);for(const s of [-1,1])part(p,new THREE.TorusGeometry(0.125,0.008,6,20),basic(0xFFFFFF),[0,0,s*0.13],[1,1,1],[0,0,0],0)});
// ---------- 2D ----------
function rain2D(t,amt=1,wind=0.35){g.save();g.strokeStyle='rgba(200,225,255,0.55)';g.lineWidth=3;const n=Math.floor(160*amt);for(let i=0;i<n;i++){const sp=1400+hash(i*3.1)*700;const y=((hash(i*1.7)*H+t*sp)%(H+200))-100;const x=((hash(i*5.3)*W+y*wind+t*sp*wind)%(W+200)+W+200)%(W+200)-100;g.beginPath();g.moveTo(x,y);g.lineTo(x-34*wind,y-34);g.stroke()}g.restore()}
function windArrows(t,a=1,y0=500){if(a<=0)return;g.save();g.globalAlpha=a;for(let i=0;i<5;i++){const p=((t*0.9+i/5)%1);const x=lerp(-200,W+200,p),y=y0+i*130+20*Math.sin(t*3+i);g.globalAlpha=a*Math.sin(PI*p);g.strokeStyle='#fff';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(x-180,y);g.bezierCurveTo(x-120,y-30,x-60,y+30,x,y);g.stroke();g.beginPath();g.moveTo(x,y);g.lineTo(x-30,y-20);g.moveTo(x,y);g.lineTo(x-30,y+20);g.stroke()}g.restore()}
function dimArrow(x0,x1,y,label,t,a=1){if(a<=0)return;g.save();g.globalAlpha=a;g.strokeStyle='#111';g.lineWidth=18;g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke();g.strokeStyle=YEL;g.lineWidth=8;g.stroke();for(const [x,s] of [[x0,1],[x1,-1]]){g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.lineTo(x+s*36,y-22);g.lineTo(x+s*36,y+22);g.closePath();g.fill();g.stroke()}g.restore();txtA(label,(x0+x1)/2,y-70,74,a,{fill:YEL,sw:14})}
function weightIcon(x,y,s,lbl){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#3A3A48';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-80,60);g.lineTo(80,60);g.lineTo(55,-50);g.lineTo(-55,-50);g.closePath();g.fill();g.stroke();g.beginPath();g.arc(0,-68,22,0,7);g.stroke();txt(lbl,0,10,48,{fill:'#fff',sw:8});g.restore()}
function dropsAt(x,y,t,a=1){g.save();g.globalAlpha=a;for(let i=0;i<10;i++){const p=((t*1.4+hash(i*2.9))%1);const dx=x+(hash(i*4.1)-0.5)*170,dy=y+p*220;g.globalAlpha=a*(1-p);g.fillStyle='#9FD3FF';g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.moveTo(dx,dy-16);g.quadraticCurveTo(dx+11,dy+3,dx,dy+9);g.quadraticCurveTo(dx-11,dy+3,dx,dy-16);g.fill();g.stroke()}g.restore()}
function splash2D(x,y,s,t,a=1){g.save();for(let i=0;i<18;i++){const p=((t*2.2+i/18)%1);const ang=-PI/2+(hash(i*2.1)-0.5)*2.6;const sp=(120+hash(i*3.3)*200)*s;g.globalAlpha=a*(1-p);g.fillStyle=i%2?'#BFE6FF':'#fff';g.strokeStyle='#111';g.lineWidth=3;g.beginPath();g.arc(x+Math.cos(ang)*sp*p,y+Math.sin(ang)*sp*p+p*p*240*s,(8+hash(i)*11)*s,0,7);g.fill();g.stroke()}g.restore()}
function stars(cx,cy,t){for(let i=0;i<4;i++){const a=t*5+i/4*PI*2;g.save();g.translate(cx+Math.cos(a)*90,cy+Math.sin(a)*30);g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=4;g.beginPath();for(let j=0;j<10;j++){const aa=j/10*PI*2-PI/2,rad=j%2?10:24;g.lineTo(Math.cos(aa)*rad,Math.sin(aa)*rad)}g.closePath();g.fill();g.stroke();g.restore()}}
// ball flight: p 0..1 -> position (drift = wind)
function flight(p,drift){return [drift*p*p,0.2+3.6*p+11*Math.sin(PI*p)*0.95,lerp(0,GZ,p)]}
// ---------- kicker ----------
function kickPose(tt,t0){const u=tt-t0;// run-up 0..0.6, plant+swing 0.6..0.85, follow 0.85..1.3
  if(u<0)return {expr:'determined',armL:[0.3,0.25],armR:[0.3,-0.25],bendL:0.6,bendR:0.6,curlL:0.6,curlR:0.6,jump:0.01*Math.sin(tt*2.4),headPitch:0.05};
  if(u<0.6)return {...walk(tt,9),expr:'determined'};
  const k=ease(seg(u,0.6,0.85));return {expr:u<0.85?'determined':'excited',mouth:u<0.85?'teeth':'o',legR:[lerp(-0.9,1.5,k),lerp(1.0,0.05,k),0],legL:[0.15,0.1,0],armL:[lerp(0.4,1.3,k),0.9],armR:[lerp(0.4,0.9,k),-0.6],bendL:0.5,bendR:0.5,curlL:0.2,curlR:0.2,tilt:-0.12*k,jump:0.05*k}}
const KS=1.55;// kick time in the opening
function kickerAt(tt){const u=tt-KS;const z=u<0?1.3:u<0.6?lerp(1.3,0.55,u/0.6):0.55;putGuy(F.S,-0.25,0,z,PI);P(tt,kickPose(tt,KS))}
function ballOpen(tt){const p=seg(tt,KS+0.8,KS+0.8+2.4);if(p<=0){F.ball.position.set(0,0.3,0);F.ball.rotation.set(0.25,0,0)}else{F.ball.position.set(...flight(p,1.6));F.ball.rotation.set(-tt*14,0,0)}}
const O0=[-0.6,1.9,9.5],OL=[0,3.0,-30];
function openShot(tt){kickerAt(tt);ballOpen(tt);F.shot(mix(O0,[-0.55,1.9,8.8],ease(seg(tt,0,CU.c1))),OL,30);rain2D(tt,1)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);F.tee.visible=true;F.ball.visible=true;F.puddle.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHY DO NFL KICKERS',W/2,200,74,{sw:16});txt('MISS',W/2,330,170,{fill:RED,sw:32});txt('IN WIND AND RAIN?',W/2,460,64,{fill:CYAN,sw:13});g.restore();
    comic('THUMP!',W*0.3,1100,104,t,KS+0.8,{life:0.8,rot:-0.1,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;F.ball.visible=false;F.tee.visible=false;putGuy(F.S,0.6,0,GZ+8,0.1);
    P(t,u<1.4?{expr:'thinking',armL:[0.3,0.2],armR:[1.0,-0.3],bendR:1.6,curlR:0.4,headPitch:-0.45,headYaw:0.15}:{expr:'shocked',wide:true,mouth:'o',armL:[1.55,1.45],armR:[1.55,-1.45],bendL:0.15,bendR:0.15,curlL:0,curlR:0,headPitch:-0.1});
    F.shot(mix([0.3,3.2,GZ+25],[0.3,3.1,GZ+23],ease(seg(u,0,3.1))),[0,4.6,GZ],32);rain2D(t,1);flash(t,CU.c1,0.15);
    const a=pr(F.cam,-HW,CB+5,GZ),b=pr(F.cam,HW,CB+5,GZ);dimArrow(a[0]+14,b[0]-14,a[1],'18 FT 6 IN',t,seg(u,0.9,1.2));
    pill('ONLY ~5.6 METERS',W/2,300,58,'#fff','#111',t,CU.c1+1.4,CU.c2);comic('THAT\'S IT?!',W*0.5,1150,92,t,CU.c1+1.6,{life:1.1,rot:-0.05,fill:YEL})}
  else if(t<CU.c3){const u=t-CU.c2;const p=seg(u,0.2,2.8);F.tee.visible=true;F.ball.position.set(...flight(p,4.4));F.ball.rotation.set(-t*14,0,0);putGuy(F.S,-0.25,0,0.55,PI);
    P(t,u<1.8?{expr:'excited',armL:[0.6,0.4],armR:[0.6,-0.4],bendL:0.8,bendR:0.8}:{expr:'panic',reachL:[0.25,2.15,0.15],reachR:[-0.25,2.15,0.15],curlL:0.3,curlR:0.3});
    F.shot(mix([0.6,6.5,11],[0.6,7.4,8],ease(seg(u,0,3.1))),[0.8,5.5,GZ*0.75],30);rain2D(t,1,0.9);flash(t,CU.c2,0.15);windArrows(t,seg(u,0.1,0.5),520);
    // ghost straight path + real path
    g.save();g.setLineDash([22,18]);g.strokeStyle='rgba(91,227,122,0.8)';g.lineWidth=10;g.beginPath();for(let i=0;i<=30;i++){const q=pr(F.cam,...flight(i/30,0));i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke();g.setLineDash([]);g.strokeStyle='rgba(255,74,74,0.95)';g.lineWidth=10;g.beginPath();for(let i=0;i<=30;i++){const k=i/30*p;const q=pr(F.cam,...flight(k,4.4));i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke();g.restore();
    pill('CROSSWIND  →',W/2,300,64,CYAN,'#111',t,CU.c2+0.1,CU.c3);if(p>=1){stampTxt('WIDE RIGHT',W/2,760,96,RED,t,CU.c2+2.8)}}
  else if(t<CU.c4){const u=t-CU.c3;F.tee.visible=true;F.ball.visible=false;putGuy(F.S,-0.25,0,0.55,PI);P(t,{expr:'sad',armL:[0.3,0.2],armR:[0.3,-0.2]});
    F.shot([0,95,GZ/2+2],[0,0,GZ/2+2],30,[0,0,-1]);rain2D(t,0.6,0.9);flash(t,CU.c3,0.15);
    const k0=pr(F.cam,0,0,0),k1=pr(F.cam,0,0,GZ),uL=pr(F.cam,-HW,0,GZ),uR=pr(F.cam,HW,0,GZ);const kk=ease(seg(u,0.2,1.4)),kr=ease(seg(u,0.9,2.2));
    g.save();g.lineCap='round';g.strokeStyle='#111';g.lineWidth=26;g.beginPath();g.moveTo(uL[0],uL[1]);g.lineTo(uR[0],uR[1]);g.stroke();g.strokeStyle=YEL;g.lineWidth=14;g.stroke();
    g.setLineDash([24,18]);g.strokeStyle=GRN;g.lineWidth=12;g.beginPath();g.moveTo(k0[0],k0[1]);g.lineTo(lerp(k0[0],k1[0],kk),lerp(k0[1],k1[1],kk));g.stroke();g.setLineDash([]);
    g.strokeStyle=RED;g.lineWidth=12;g.beginPath();for(let i=0;i<=30;i++){const q=i/30*kr;const c=pr(F.cam,4.4*q*q,0,GZ*q);i?g.lineTo(c[0],c[1]):g.moveTo(c[0],c[1])}g.stroke();g.restore();
    if(kr>=1){const e=pr(F.cam,4.4,0,GZ);cross(e[0],e[1],1.2*pop(t,CU.c3+2.2));check(k1[0],k1[1]+40,1.0*pop(t,CU.c3+1.4))}
    dimArrow(k0[0]-180,k0[0]-180,0,'',t,0);g.save();g.translate(k0[0]-150,(k0[1]+k1[1])/2);g.rotate(-PI/2);txt('46 YARDS',0,0,80,{fill:'#fff',sw:16});g.restore();
    g.save();g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(k0[0],k0[1],22,0,7);g.fill();g.stroke();g.restore();txt('YOU',k0[0]+80,k0[1]+10,44,{fill:YEL,sw:9});
    pill('A FEW FEET = MISS',W/2,300,62,RED,'#fff',t,CU.c3+1.9,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;F.tee.visible=false;F.ball.visible=false;putGuy(F.S,0,0,-6,0.25);const slip=u>1.35;const fb=props.fb;fb.visible=true;
    if(!slip){fb.position.set(0,1.28,0.62);fb.rotation.set(0.2,0.3,0);P(t,{expr:'thinking',reachL:[0.18,1.28,0.6],reachR:[-0.18,1.28,0.6],curlL:0.5,curlR:0.5,headPitch:0.25})}
    else{const k=seg(u,1.35,2.0);fb.position.set(0.25*k,1.28+1.3*Math.sin(PI*k*0.9),0.62+0.4*k);fb.rotation.set(t*12,t*7,0);P(t,{expr:'panic',wide:true,mouth:'o',armL:[1.4+0.5*Math.sin(t*16),0.6],armR:[1.4-0.5*Math.sin(t*16),-0.6],bendL:0.8,bendR:0.8,curlL:0,curlR:0,headPitch:-0.3})}
    F.shot(mix([1.3,1.9,-1.6],[1.0,1.85,-2.4],ease(seg(u,0,2.8))),[0,1.4,-6],34);rain2D(t,1.3,0.4);flash(t,CU.c4,0.15);
    const b=pr(F.cam,0,1.35,-5.4);if(!slip)dropsAt(b[0],b[1],t,1);
    pill('SLICK',W*0.3,300,74,CYAN,'#111',t,CU.c4+1.0,CU.c5);if(u>1.65){weightIcon(W*0.74,330,1.0*pop(t,CU.c4+1.65),'+WATER');pill('HEAVY',W*0.74,500,64,'#fff','#111',t,CU.c4+1.7,CU.c5)}
    if(slip)comic('WHOOPS!',W*0.5,1120,104,t,CU.c4+1.4,{life:1.0,rot:-0.06,fill:YEL})}
  else if(t<CU.c6){const u=t-CU.c5;F.ball.position.set(0,0.3,0);F.puddle.visible=true;const k=ease(seg(u,0.55,0.95));const z=lerp(1.6,0.25,ease(seg(u,0,0.6)))-0.35*k;
    putGuy(F.S,-0.25,lerp(0,0.6,k),z,PI);guy.root.rotation.set(-PI/2*k,0,0);
    P(t,u<0.55?{...walk(t,9),expr:'determined'}:{expr:u<1.0?'shocked':'confused',wide:true,mouth:'o',legL:[lerp(0.2,1.4,k),0.05,0],legR:[lerp(-0.3,0.8,k),0.3,0],armL:[lerp(0.5,2.4,k),0.9],armR:[lerp(0.5,2.4,k),-0.9],bendL:0.4,bendR:0.4,curlL:0,curlR:0});
    F.shot([7.4,1.8,1.6],[0,0.7,1.1],32);rain2D(t,1.2,0.4);flash(t,CU.c5,0.15);
    pill('PLANT FOOT SLIPS',W/2,300,62,'#fff','#111',t,CU.c5+0.1,CU.c6);const q=pr(F.cam,-0.25,0.2,0.0);if(u>0.85)splash2D(q[0],q[1],1.1,t,1-seg(u,1.3,1.55));
    comic('SPLAT!',W*0.62,860,110,t,CU.c5+0.9,{life:0.65,rot:0.1,fill:CYAN});if(u>1.0){const hd=pr(F.cam,-0.25,0.65,z-1.4);stars(hd[0],hd[1]-60,t)}}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
function stampTxt(s,x,y,size,col,t,t0){if(t<t0)return;const k=seg(t,t0,t0+0.18);const sc=lerp(2.2,1,easeOut(k));g.save();g.translate(x,y);g.rotate(-0.12);g.scale(sc,sc);g.globalAlpha=k;g.font=`900 ${size}px Inter`;const w=g.measureText(s).width+60;g.fillStyle='rgba(0,0,0,0.5)';rr(-w/2,-size*0.75,w,size*1.5,18);g.fill();g.strokeStyle=col;g.lineWidth=14;g.stroke();txt(s,0,4,size,{fill:col,stroke:'#fff',sw:10});g.restore()}
