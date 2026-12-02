// ===== What should you do if you're lost in a new city and your phone dies? (useful scenario) =====
const TT=19.15;
const CU={c1:3.52,c2:5.74,c3:10.67,c4:14.37,c5:17.56};
guy.outfit({snapforward:1,capColor:0x2F6BFF});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const C=scene('city');C.car.c.visible=false;
const SY=0.18,SZ=-4.2;
mkProp('ph',p=>{part(p,new THREE.BoxGeometry(0.16,0.3,0.03),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.006);const m=basic(0x7FD3FF);p.userData.scr=m;part(p,new THREE.PlaneGeometry(0.13,0.25),m,[0,0,0.017],[1,1,1],[0,0,0],0)});
// storefront (cafe) at x=24
const SHOP=new THREE.Group();SHOP.position.set(24,SY,-6.0);C.S.add(SHOP);
C.S.children.forEach(c=>{if(c.isGroup&&c!==SHOP&&c.position.z>-4&&c.position.z<-2.9&&((c.position.x>17&&c.position.x<31)||(c.position.x>-36&&c.position.x<-25)))c.visible=false});
{part(SHOP,new THREE.BoxGeometry(7,4.6,1.0),toon(0xF4EBD9),[0,2.3,-0.5],[1,1,1],[0,0,0],0.02);part(SHOP,new THREE.BoxGeometry(1.4,2.4,0.1),toon(0x8C5E36),[0,1.2,0.02],[1,1,1],[0,0,0],0.01);part(SHOP,SPH,toon(0xFFD23F),[0.5,1.2,0.1],[0.06,0.06,0.06],[0,0,0],0);
  for(const x of [-2.3,2.3])part(SHOP,new THREE.BoxGeometry(2.0,1.6,0.08),basic(0xFFE7A0),[x,1.5,0.02],[1,1,1],[0,0,0],0);
  for(let i=0;i<8;i++)part(SHOP,new THREE.BoxGeometry(0.875,0.12,1.3),toon(i%2?0xFFFFFF:0xE23B3B),[-3.06+i*0.875,2.9,0.55],[1,1,1],[0.35,0,0],0.006);
  const st=canvasTex(512,128);{const c=st.ctx;c.fillStyle='#2E6E4F';c.fillRect(0,0,512,128);c.fillStyle='#FFF2C2';c.font='900 84px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText('CAFÉ',256,68)}part(SHOP,new THREE.PlaneGeometry(3.2,0.8),new THREE.MeshBasicMaterial({map:st.tx}),[0,3.75,0.03],[1,1,1],[0,0,0],0);
  // little tables
  for(const x of [-2.6,2.6]){part(SHOP,new THREE.CylinderGeometry(0.4,0.4,0.05,18),toon(0xFFFFFF),[x,0.75,1.3],[1,1,1],[0,0,0],0.006);part(SHOP,cap(0.04,0.7),toon(0x2A2A35),[x,0.38,1.3])}}
// transit map board + landmark tower at x=-30
const TB=new THREE.Group();TB.position.set(-31.2,SY,-4.4);C.S.add(TB);
{for(const x of [-1.1,1.1])part(TB,cap(0.06,2.6),toon(0x2A2A35),[x,1.3,0]);part(TB,new THREE.BoxGeometry(2.6,1.7,0.12),toon(0x22222C),[0,2.0,0],[1,1,1],[0,0,0],0.01);
  const mt=canvasTex(512,330);{const c=mt.ctx;c.fillStyle='#F7F7F2';c.fillRect(0,0,512,330);c.lineCap='round';c.lineJoin='round';
    for(const [col,pts] of [['#E23B3B',[[30,60],[180,90],[300,170],[480,190]]],['#2F6BFF',[[60,300],[160,200],[300,170],[420,40]]],['#2E9E5B',[[20,200],[200,210],[300,170],[380,300]]],['#FFB01F',[[100,30],[180,90],[200,210],[260,310]]]]){c.strokeStyle=col;c.lineWidth=16;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();c.fillStyle='#fff';c.strokeStyle='#111';c.lineWidth=5;for(const p of pts){c.beginPath();c.arc(p[0],p[1],10,0,7);c.fill();c.stroke()}}
    c.fillStyle='#E23B3B';c.beginPath();c.arc(300,170,20,0,7);c.fill();c.fillStyle='#111';c.font='900 30px Inter';c.fillText('YOU ARE HERE',190,150);c.fillStyle='#2F6BFF';c.fillRect(0,0,512,40);c.fillStyle='#fff';c.font='900 30px Inter';c.fillText('CITY METRO',170,30);mt.tx.needsUpdate=true}
  part(TB,new THREE.PlaneGeometry(2.4,1.5),new THREE.MeshBasicMaterial({map:mt.tx}),[0,2.0,0.065],[1,1,1],[0,0,0],0)}
const TOWER=new THREE.Group();TOWER.position.set(-28,0,-17);C.S.add(TOWER);
{const TM=toon(0xE8C9A0),TD=toon(0xB8860B);part(TOWER,new THREE.BoxGeometry(4,14,4),TM,[0,7,0],[1,1,1],[0,0,0],0.03);part(TOWER,new THREE.BoxGeometry(4.6,0.6,4.6),TD,[0,14.3,0],[1,1,1],[0,0,0],0.02);part(TOWER,new THREE.BoxGeometry(3.2,4,3.2),TM,[0,16.6,0],[1,1,1],[0,0,0],0.03);
  const ck=canvasTex(256,256);{const c=ck.ctx;c.fillStyle='#FFF8E8';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.strokeStyle='#111';c.lineWidth=12;c.stroke();c.lineCap='round';c.lineWidth=14;c.beginPath();c.moveTo(128,128);c.lineTo(128,50);c.stroke();c.beginPath();c.moveTo(128,128);c.lineTo(185,150);c.stroke();ck.tx.needsUpdate=true}
  part(TOWER,new THREE.CircleGeometry(1.25,40),new THREE.MeshBasicMaterial({map:ck.tx}),[0,16.6,1.62],[1,1,1],[0,0,0],0);part(TOWER,new THREE.ConeGeometry(2.4,5,4),toon(0x2E6E9A),[0,21.1,0],[1,1,1],[0,PI/4,0],0.02);part(TOWER,cap(0.08,2),TD,[0,24.3,0]);
  for(let i=0;i<5;i++)for(const x of [-1,1])part(TOWER,new THREE.BoxGeometry(0.6,1.2,0.05),basic(0xFFE7A0),[x,2.5+i*2.4,2.03],[1,1,1],[0,0,0],0)}
function cityShot(p,l,fov=30){C.cam.fov=fov;C.cam.updateProjectionMatrix();C.mood('day');C.neons.forEach(m=>m.color.set(0xffffff));C.shot(p,l)}
// 2D
function battery(x,y,s,f,dead){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(10,12,30,0.92)';g.strokeStyle='#111';g.lineWidth=12;rr(-170,-80,320,160,24);g.fill();g.stroke();g.fillStyle='#111';rr(150,-34,30,68,10);g.fill();
  const c=f>0.25?'#FFD23F':'#FF4A4A';if(f>0.005){g.fillStyle=c;rr(-150,-60,280*f,120,14);g.fill()}txt(dead?'DEAD':Math.ceil(f*100)+'%',-10,4,dead?80:70,{fill:dead?'#FF4A4A':'#fff',sw:12});g.restore()}
function badge(n,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,80,0,7);g.fill();g.stroke();txt(String(n),0,6,110,{fill:'#111',stroke:0});g.restore()}
function stepCard(n,title,col,t,t0){const s=pop(t,t0);g.save();g.translate(W/2,330);g.scale(s,s);panel(60,0,820,200,'rgba(10,12,30,0.92)',col,44);badge(n,-330,0,1.0,col);txt(title,90,0,64,{fill:'#fff',sw:12});g.restore()}
function icon(kind,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(10,12,30,0.9)';g.strokeStyle=col;g.lineWidth=10;g.beginPath();g.arc(0,0,95,0,7);g.fill();g.stroke();g.strokeStyle='#111';g.lineWidth=7;
  if(kind==='bed'){g.fillStyle='#fff';rr(-60,-5,120,40,8);g.fill();g.stroke();g.fillStyle='#5EC8FF';rr(-60,-25,50,28,10);g.fill();g.stroke();g.fillStyle='#8C5E36';g.fillRect(-64,35,10,30);g.fillRect(54,35,10,30)}
  if(kind==='cup'){g.fillStyle='#fff';rr(-40,-30,70,80,12);g.fill();g.stroke();g.beginPath();g.arc(36,10,20,-PI/2,PI/2);g.stroke();g.strokeStyle='rgba(255,255,255,0.8)';g.lineWidth=6;for(const dx of [-20,0,20]){g.beginPath();g.moveTo(dx-5,-45);g.quadraticCurveTo(dx+8,-60,dx-5,-75);g.stroke()}}
  if(kind==='bag'){g.fillStyle='#FF8FB1';rr(-45,-25,90,85,10);g.fill();g.stroke();g.beginPath();g.arc(0,-25,26,PI,0);g.stroke()}g.restore()}
function bubble(s,x,y,size,t,t0){const k=pop(t,t0);if(t<t0)return;g.save();g.translate(x,y);g.scale(k,k);g.font=`900 ${size}px Inter`;const w=g.measureText(s).width+80;g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-w/2,-size,w,size*2,size*0.6);g.fill();g.stroke();g.beginPath();g.moveTo(-30,size-4);g.lineTo(-60,size+50);g.lineTo(10,size-4);g.fill();g.stroke();txt(s,0,4,size,{fill:'#111',stroke:0});g.restore()}
function keypad(x,y,u,t){g.save();g.translate(x,y);panel(0,0,560,640,'rgba(10,12,30,0.92)','#5BE37A',44);const num='555 0123',n=Math.min(num.length,Math.floor(u*9));g.fillStyle='#0E1440';rr(-230,-280,460,110,20);g.fill();txt(num.slice(0,n),0,-224,64,{fill:'#5BE37A',sw:8});
  const keys='123456789*0#';for(let i=0;i<12;i++){const cx=-150+(i%3)*150,cy=-90+Math.floor(i/3)*110;const hit=(Math.floor(u*9)%12)===i&&n<num.length;g.fillStyle=hit?'#5BE37A':'#2A2E4A';g.beginPath();g.arc(cx,cy,44,0,7);g.fill();txt(keys[i],cx,cy+3,46,{fill:hit?'#111':'#fff',stroke:0})}g.restore()}
function loopMap(x,y,u){g.save();g.translate(x,y);panel(0,0,640,520,'rgba(245,240,225,0.97)','#FF4A4A',36);g.strokeStyle='#C9C2B0';g.lineWidth=26;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*120,-240);g.lineTo(i*120,240);g.stroke();g.beginPath();g.moveTo(-300,i*100);g.lineTo(300,i*100);g.stroke()}
  g.setLineDash([18,16]);g.strokeStyle='#FF4A4A';g.lineWidth=10;g.beginPath();const n=Math.floor(90*clamp(u));for(let i=0;i<=n;i++){const a=i/90*PI*2*2.2;const rr2=110+30*Math.sin(a*1.7);const px=Math.cos(a)*rr2,py=Math.sin(a)*rr2*0.8;i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke();g.setLineDash([]);
  for(let i=0;i<3;i++)txt('?',-200+i*200,-150+(i%2)*300,80,{fill:'#FF4A4A',sw:12});g.restore()}
// poses
const P0=[2.6,2.0,2.9],L0=[0,1.9,SZ];
function openPose(tt){const sw=Math.sin(tt*2*PI/(TT/6));putGuy(C.S,0,SY,SZ,0.25);props.ph.visible=true;props.ph.position.set(-0.08,1.28,0.6);props.ph.rotation.set(-0.6,0,0);props.ph.userData.scr.color.set(0x111118);
  P(tt,{expr:'shocked',reachR:[-0.08,1.2,0.55],curlR:0.6,armL:[0.7,0.4],bendL:1.6,curlL:0.2,headPitch:0.22,headYaw:0.05*sw,jump:0})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();
  if(t<CU.c1){openPose(t);cityShot(mix(P0,[2.3,1.95,3.6],ease(seg(t,0.1,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('LOST IN A NEW CITY',W/2,200,88,{sw:18});txt('+ PHONE DIES?',W/2,330,120,{fill:'#FF4A4A',sw:24});g.restore();
    if(t>0.6){const s=pop(t,0.6);g.save();g.translate(W/2,560);g.scale(s,s);battery(0,0,1.0,clamp(0.05-0.05*seg(t,0.8,2.1)),t>2.1);g.restore()}
    comic('NOOO!',W*0.76,1120,96,t,2.25,{life:1.0,rot:0.12,fill:'#FF4A4A'})}
  else if(t<CU.c1+0.0001||t<CU.c2){const u=t-CU.c1;const a=u*2.4;const R=0.8;putGuy(C.S,Math.cos(a)*R,SY,SZ+Math.sin(a)*R*0.6,-a+PI);
    P(t,{...walk(t,8),expr:'confused',look:0.5*Math.sin(t*4),headYaw:0.3*Math.sin(t*2.5)});
    cityShot([0.3,6.0,5.8],[0,1.1,SZ],34);flash(t,CU.c1,0.15);
    const s=pop(t,CU.c1+0.05);g.save();g.translate(W/2,320);g.scale(s*0.72,s*0.72);loopMap(0,0,seg(u,0,2.0));if(u>1.0)cross(250,-200,1.6);g.restore();
    comic('GOING IN CIRCLES',W/2,1180,74,t,CU.c1+0.9,{life:1.2,rot:-0.06,fill:'#FF4A4A'});pill("DON'T JUST WANDER",W/2,1640,62,'#FF4A4A','#fff',t,CU.c1+0.1,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;const wk=clamp(u/2.1);const x=lerp(19.5,23.2,ease(wk));putGuy(C.S,x,SY,SZ,u<2.1?PI/2-0.1:-0.25);
    if(u<2.1)P(t,{...walk(t,7),expr:'determined'});else P(t,{expr:'happy',armR:[2.6,-0.2],bendR:0.4,curlR:0,armL:[0.4,0.2],headYaw:-0.1,mouth:'grin'});
    cityShot([x+1.3,2.0,3.6],[x+0.5,2.3,-5.2]);flash(t,CU.c2,0.15);
    stepCard(1,'ASK THE STAFF','#5BE37A',t,CU.c2+0.05);
    const ks=['bed','cup','bag'],lb=['HOTEL','CAFÉ','STORE'];for(let i=0;i<3;i++){const t0=CU.c2+1.7+i*0.55;if(t<t0)continue;const s=pop(t,t0);g.save();g.translate(W/2-280+i*280,620);g.scale(s,s);icon(ks[i],0,0,1,'#5BE37A');txt(lb[i],0,135,44,{sw:10});g.restore()}
    bubble('EXCUSE ME, WHERE AM I?',W*0.56,1000,48,t,CU.c2+2.4);pill('STEP 1: GO INSIDE & ASK',W/2,1640,60,'#5BE37A','#111',t,CU.c2+0.1,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(C.S,22.6,SY,SZ+0.3,0.45);props.ph.visible=true;props.ph.position.set(-0.3,1.72,0.06);props.ph.rotation.set(0,-PI/2,0);props.ph.userData.scr.color.set(0x7FD3FF);
    P(t,{expr:u<2.0?'thinking':'relieved',reachR:[-0.3,1.68,0.12],curlR:0.7,armL:[0.5,0.3],bendL:1.2,headRoll:-0.12,headYaw:0.15,mouth:u>2.0?'grin':undefined});
    cityShot([24.8,2.1,3.0],[22.7,2.3,SZ]);flash(t,CU.c3,0.15);
    stepCard(2,'BORROW A PHONE','#3FF0FF',t,CU.c3+0.05);
    const s=pop(t,CU.c3+0.3);g.save();g.translate(W*0.76,800);g.scale(s*0.6,s*0.6);keypad(0,0,seg(u,0.3,1.9),t);g.restore();
    comic('RING RING',W*0.76,1170,70,t,CU.c3+1.95,{life:0.9,rot:0.1,fill:'#3FF0FF'});pill('KNOW ONE NUMBER BY HEART',W/2,1640,58,'#3FF0FF','#111',t,CU.c3+0.1,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(C.S,-29.4,SY,SZ+0.1,-0.9);
    P(t,{expr:u<0.7?'thinking':'excited',armR:[1.5,-0.1],bendR:0.1,curlR:0,armL:[0.4,0.2],bendL:0.8,headYaw:-0.4,mouth:u>0.7?'grin':undefined,jump:u>0.7?0.04*Math.abs(Math.sin(t*6)):0});
    const k=ease(seg(u,0,2.2));cityShot(mix([-25.6,1.8,5.6],[-25.0,1.2,6.6],k),mix([-30,2.5,-5],[-29.2,7.0,-8],k),mix([30],[44],k)[0]);flash(t,CU.c4,0.15);
    stepCard(3,'LANDMARK OR MAP','#FFD23F',t,CU.c4+0.05);
    if(u>0.7){const tp=proj(new THREE.Vector3(-28,17,-15),C.cam);g.save();g.globalAlpha=clamp((u-0.7)*3);g.strokeStyle='#FFD23F';g.lineWidth=12;g.setLineDash([24,18]);g.beginPath();g.arc(tp[0],tp[1],150+10*Math.sin(t*6),0,7);g.stroke();g.restore()}
    comic('AHA!',W*0.24,760,110,t,CU.c4+0.75,{life:1.0,rot:-0.12,fill:'#FFD23F'});pill('STEP 3: FIND A LANDMARK',W/2,1640,58,'#FFD23F','#111',t,CU.c4+0.1,CU.c5)}
  else{const tt=t-TT;openPose(tt);cityShot(P0,L0);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
