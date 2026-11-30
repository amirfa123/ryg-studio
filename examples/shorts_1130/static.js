// ===== Why do you get more static shocks in winter? (body/everyday) =====
const TT=20.7;
const CU={c1:2.65,c2:6.55,c3:9.6,c4:14.8,c5:16.65,c6:19.05};
guy.outfit({beanie:1});
const OUT_W={beanie:1},OUT_S={shades:1,snapforward:1,capColor:0xFF8A3D};
// ---------- cozy winter hallway: shag carpet, door with brass knob, snowy window ----------
const HW={S:new THREE.Scene()};lights(HW.S);HW.cam=new THREE.PerspectiveCamera(36,W/H,0.1,200);
{const S=HW.S;part(S,new THREE.PlaneGeometry(40,40),toon(0x8C5E36),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(40,12),toon(0x3D6B8C),[0,6,-3.5],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(40,1.0),toon(0xF2E6C9),[0,0.5,-3.48],[1,1,1],[0,0,0],0);
  // shag carpet: base + tufts
  part(S,new THREE.PlaneGeometry(5.2,4.4),toon(0xC2337A),[0,0.01,0.6],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<220;i++)part(S,new THREE.ConeGeometry(0.06,0.14,5),toon(i%2?0xD94A8E:0xAE2A6B),[(hash(i*3.1)-0.5)*5,0.06,0.6+(hash(i*7.3)-0.5)*4.2],[1,1,1],[0,0,0],0);
  // door
  part(S,new THREE.BoxGeometry(1.9,3.8,0.15),toon(0xF4EBD9),[2.1,1.9,-3.4],[1,1,1],[0,0,0],0.02);
  part(S,new THREE.BoxGeometry(1.6,3.5,0.12),toon(0x9C5A32),[2.1,1.8,-3.33],[1,1,1],[0,0,0],0.015);
  for(const y of [1.0,2.6])part(S,new THREE.BoxGeometry(1.2,1.1,0.06),toon(0x87492A),[2.1,y,-3.26],[1,1,1],[0,0,0],0.01);
  HW.knob=new THREE.Group();HW.knob.position.set(1.55,1.45,-3.22);S.add(HW.knob);part(HW.knob,SPH,toon(0xFFC531),[0,0,0.08],[0.11,0.11,0.11],[0,0,0],0.01);part(HW.knob,new THREE.CylinderGeometry(0.035,0.035,0.1,10),toon(0xD9A21E),[0,0,0.02],[1,1,1],[PI/2,0,0],0);
  // window w/ falling snow (canvas)
  HW.win=canvasTex(320,400);part(S,new THREE.BoxGeometry(1.9,2.3,0.12),toon(0xF4EBD9),[-2.2,2.7,-3.42],[1,1,1],[0,0,0],0.015);part(S,new THREE.PlaneGeometry(1.7,2.1),new THREE.MeshBasicMaterial({map:HW.win.tx}),[-2.2,2.7,-3.35],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(0.06,2.1,0.05),toon(0xF4EBD9),[-2.2,2.7,-3.32],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(1.7,0.06,0.05),toon(0xF4EBD9),[-2.2,2.7,-3.32],[1,1,1],[0,0,0],0);
  // radiator + plant
  part(S,new THREE.BoxGeometry(1.4,0.8,0.25),toon(0xE9EBF0),[-2.2,0.6,-3.3],[1,1,1],[0,0,0],0.012);for(let k=0;k<7;k++)part(S,new THREE.BoxGeometry(0.08,0.78,0.28),toon(0xC9CDD6),[-2.8+k*0.2,0.6,-3.28],[1,1,1],[0,0,0],0);
  const pl=new THREE.Group();pl.position.set(-3.6,0,-2.6);S.add(pl);part(pl,new THREE.CylinderGeometry(0.3,0.24,0.55,16),toon(0xE0574F),[0,0.27,0],[1,1,1],[0,0,0],0.01);for(let k=0;k<6;k++)part(pl,SPH,toon(0x2E9E5B),[Math.cos(k)*0.2,0.8+0.12*(k%3),Math.sin(k)*0.2],[0.22,0.38,0.12],[0.3*Math.cos(k),k,0.3*Math.sin(k)],0.008)}
function winDraw(t){const c=HW.win.ctx;const gr=c.createLinearGradient(0,0,0,400);gr.addColorStop(0,'#1B2A55');gr.addColorStop(1,'#5E7DB8');c.fillStyle=gr;c.fillRect(0,0,320,400);c.fillStyle='#EEF5FF';c.fillRect(0,330,320,70);
  for(let i=0;i<40;i++){const x=(hash(i*3)*320+Math.sin(t*1.5+i)*10)%320,y=((hash(i*7)*400+t*60*(0.6+hash(i)))%400);c.beginPath();c.arc(x,y,3+hash(i*5)*3,0,7);c.fill()}HW.win.tx.needsUpdate=true}
function hwShot(p,l,t){winDraw(t);HW.cam.position.set(...p);HW.cam.lookAt(...l);setBG('room');r.setClearColor(0,0);r.render(HW.S,HW.cam)}
// ---------- summer patio (humid) ----------
const SU={S:new THREE.Scene()};lights(SU.S);SU.cam=new THREE.PerspectiveCamera(36,W/H,0.1,300);
{const S=SU.S;part(S,new THREE.PlaneGeometry(200,200),toon(0x62C462),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(6,5),toon(0xE8D7B0),[0,0.01,0.3],[1,1,1],[-PI/2,0,0],0);for(let i=-3;i<=3;i++)part(S,new THREE.PlaneGeometry(0.04,5),toon(0xCDB98F),[i*0.85,0.015,0.3],[1,1,1],[-PI/2,0,0],0);
  // pool
  part(S,new THREE.BoxGeometry(5,0.1,3),toon(0xF4F4F4),[3.8,0.05,-3],[1,1,1],[0,0,0],0.01);part(S,new THREE.PlaneGeometry(4.6,2.6),basic(0x3FC6F0),[3.8,0.11,-3],[1,1,1],[-PI/2,0,0],0);
  // umbrella + palms
  const um=new THREE.Group();um.position.set(-2.2,0,-1.6);S.add(um);part(um,cap(0.05,2.6),toon(0xEEEEEE),[0,1.3,0]);part(um,new THREE.ConeGeometry(1.6,0.6,12),toon(0xFF6B6B),[0,2.75,0],[1,1,1],[0,0,0],0.015);
  palm(S,-4.5,-5,1.5,0.2,1);palm(S,5.5,-7,1.7,0.15,2);palm(S,-1,-9,1.8,0.1,3);
  SU.drops=new THREE.Group();S.add(SU.drops);for(let i=0;i<26;i++)part(SU.drops,SPH,new THREE.MeshToonMaterial({color:0x6FD3FF,transparent:true,opacity:0.8,gradientMap:GM}),[0,0,0],[0.1,0.13,0.1],[0,0,0],0.004)}
function suShot(p,l,t){SU.drops.children.forEach((d,i)=>{const a=i*2.4+t*0.4,R=1.2+hash(i*3)*1.6;d.position.set(Math.cos(a)*R,0.4+((hash(i*5)*3+t*0.35)%3),0.3+Math.sin(a)*R*0.6)});
  SU.cam.position.set(...p);SU.cam.lookAt(...l);setBG('linear-gradient(#FFB347,#FFE29A 45%,#BFF0FF)');r.setClearColor(0,0);r.render(SU.S,SU.cam)}
// ---------- snowy street at dusk ----------
const SN={S:new THREE.Scene()};lights(SN.S);SN.cam=new THREE.PerspectiveCamera(36,W/H,0.1,300);
{const S=SN.S;part(S,new THREE.PlaneGeometry(200,200),toon(0xF4F8FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(200,3),toon(0x7E8AA0),[0,0.01,-3],[1,1,1],[-PI/2,0,0],0);
  const hc=[0xE0574F,0x4FA3E2,0xFFC531,0x9B6BFF];for(let i=-4;i<=4;i++){const h=new THREE.Group();h.position.set(i*4.6,0,-8);S.add(h);part(h,new THREE.BoxGeometry(3.6,2.8,3),toon(hc[(i+8)%4]),[0,1.4,0],[1,1,1],[0,0,0],0.02);part(h,new THREE.ConeGeometry(2.8,1.6,4),toon(0xFFFFFF),[0,3.6,0],[1,1,1],[0,PI/4,0],0.02);for(const x of [-0.9,0.9])part(h,new THREE.PlaneGeometry(0.7,0.7),basic(0xFFE7A0),[x,1.6,1.51],[1,1,1],[0,0,0],0)}
  for(const [x,z,s] of [[-3.2,-1.2,1.2],[3.4,-1.8,1.4],[-6,-4.5,1.6],[6.4,-4.8,1.7]]){const tr=new THREE.Group();tr.position.set(x,0,z);tr.scale.setScalar(s);S.add(tr);part(tr,cap(0.12,0.8),toon(0x6B4426),[0,0.4,0]);for(let k=0;k<3;k++)part(tr,new THREE.ConeGeometry(1.0-k*0.25,1.3,10),toon(0x2E7D4F),[0,1.0+k*0.75,0],[1,1,1],[0,0,0],0.012);part(tr,new THREE.ConeGeometry(0.42,0.5,10),toon(0xFFFFFF),[0,3.05,0],[1,1,1],[0,0,0],0)}
  SN.flakes=new THREE.Group();S.add(SN.flakes);for(let i=0;i<120;i++)part(SN.flakes,SPH,basic(0xFFFFFF),[0,0,0],[0.035,0.035,0.035],[0,0,0],0);
  // electric aura ring around him
  SN.aura=new THREE.Group();S.add(SN.aura);for(let k=0;k<3;k++)part(SN.aura,new THREE.TorusGeometry(0.95+k*0.12,0.025,6,48),basic(0x7FE8FF),[0,0.6+k*0.5,0],[1,1,1],[PI/2,0,0],0)}
function snShot(p,l,t){SN.flakes.children.forEach((f,i)=>f.position.set((hash(i*3)-0.5)*12+Math.sin(t+i)*0.2,((hash(i*7)*8-t*(0.8+hash(i)*0.6))%8+8)%8,(hash(i*5)-0.5)*8+1));
  SN.cam.position.set(...p);SN.cam.lookAt(...l);setBG('linear-gradient(#2B2F6B,#6E6AB8 50%,#F2B6C6)');r.setClearColor(0,0);r.render(SN.S,SN.cam)}
// ---------- 2D helpers ----------
function plus(x,y,s,c='#FFD23F'){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.arc(0,0,26,0,7);g.fill();g.stroke();g.fillStyle='#111';g.fillRect(-14,-4,28,8);g.fillRect(-4,-14,8,28);g.restore()}
function bolt(x0,y0,x1,y1,t,col='#BFF6FF'){const n=9;g.save();g.lineCap='round';g.lineJoin='round';for(const [w,c] of [[30,'rgba(80,200,255,0.35)'],[14,col],[5,'#FFFFFF']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);for(let i=1;i<n;i++){const k=i/n,j=(hash(i*7+Math.floor(t*30))-0.5)*70;g.lineTo(lerp(x0,x1,k)+j*(y1-y0)/Math.hypot(x1-x0,y1-y0),lerp(y0,y1,k)-j*(x1-x0)/Math.hypot(x1-x0,y1-y0))}g.lineTo(x1,y1);g.stroke()}g.restore()}
function voltMeter(x,y,v,lab,col){panel(x,y,560,190,'rgba(10,12,30,0.88)',col,30);txt(lab,x,y-50,36,{fill:'#fff',sw:8});txt(Math.round(v).toLocaleString('en-US')+' V',x,y+25,84,{fill:col,sw:16})}
function gauge(x,y,R,f,lab,col){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,30,0.88)';g.strokeStyle=col;g.lineWidth=9;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();g.strokeStyle=col;g.lineWidth=22;g.beginPath();g.arc(0,0,R*0.72,PI*0.75,PI*0.75+PI*1.5*clamp(f));g.stroke();g.restore();txt(Math.round(f*100)+'%',x,y+8,R*0.42,{fill:'#fff',sw:10});txt(lab,x,y+R+38,36,{fill:col,sw:9})}
// ---------- poses ----------
const P0=[0.4,2.0,6.6],L0=[0.3,1.7,0];
function openScene(t){guy.outfit(OUT_W);putGuy(HW.S,0,0,0.6,0.1);const sw=Math.sin(t*2*PI/(TT/6));
  guy.pose({armL:[0.35+0.05*sw,0],armR:[1.0+0.08*sw,0.5],bendR:0.5,mouth:'o',mouthSize:0.55,blink:BLINK(t),headYaw:0.15*sw,look:0.3,tilt:0.02*sw})}
function sparks(x,y,t,n=6,R=60){g.save();g.strokeStyle='#BFF6FF';g.lineWidth=5;g.lineCap='round';for(let i=0;i<n;i++){if(hash(i*13+Math.floor(t*12))<0.45)continue;const a=hash(i*3+Math.floor(t*12))*7,r1=R*0.3,r2=R*(0.8+hash(i*5)*0.6);g.beginPath();g.moveTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);g.lineTo(x+Math.cos(a+0.3)*r2*0.6,y+Math.sin(a+0.3)*r2*0.6);g.lineTo(x+Math.cos(a)*r2,y+Math.sin(a)*r2);g.stroke()}g.restore()}
window.render=function(t){g.clearRect(0,0,W,H);
  if(t<CU.c1){openScene(t);const k=ease(seg(t,0.2,CU.c1));hwShot(mix(P0,[0.5,1.9,6.0],k),L0,t);
    const hp=proj(guy.up.localToWorld(new THREE.Vector3(0.55,0.95,0.35)),HW.cam);sparks(hp[0],hp[1],t,7,70);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('WHY DO YOU GET',W/2,200,80,{sw:18});txt('MORE STATIC',W/2,320,120,{fill:'#7FE8FF',sw:24});txt('SHOCKS',W/2,450,140,{fill:'#FFD23F',sw:28});txt('IN WINTER?',W/2,575,90,{sw:20});g.restore();
    comic('BZZT',W*0.8,880,90,t,1.2,{life:1.0,rot:0.12,fill:'#7FE8FF'})}
  else if(t<CU.c2){const u=t-CU.c1;guy.outfit(OUT_W);const x=lerp(-1.6,1.4,u/(CU.c2-CU.c1));putGuy(HW.S,x,0,0.9,PI/2);guy.pose(walk(t,9,{mouth:'grin',armL:[0.25,-0.5*Math.sin(t*9)],legL:[0.5*Math.sin(t*9),0.25*Math.max(0,-Math.sin(t*9)),0],legR:[-0.5*Math.sin(t*9),0.25*Math.max(0,Math.sin(t*9)),0]}));
    hwShot([x*0.5+0.3,1.9,7.8],[x*0.8,1.2,0.9],t);flash(t,CU.c1,0.15);
    const n=Math.floor(clamp(u/3.2)*14);for(let i=0;i<n;i++){const a=i*2.39,rr2=0.55+0.25*(i%3);const p=proj(new THREE.Vector3(x+Math.cos(a)*rr2*0.7,0.5+((i*0.37)%1.7),0.9+Math.sin(a)*0.4),HW.cam);plus(p[0],p[1],0.9+0.1*Math.sin(t*8+i))}
    voltMeter(W/2,420,lerp(0,12000,clamp(u/3.6)),'YOUR BODY',`#FFD23F`);
    comic('SHUFF',W*0.25,1180,80,t,CU.c1+0.5,{life:0.8,rot:-0.1,fill:'#FF8FB1'});comic('SHUFF',W*0.72,1120,80,t,CU.c1+1.3,{life:0.8,rot:0.1,fill:'#FF8FB1'});
    pill('+ ELECTRIC CHARGE',W/2,1640,64,'#FFD23F','#111',t,5.4,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;guy.outfit(OUT_S);putGuy(SU.S,0,0,0.4,-0.15);guy.pose(idle(t,{armL:[0.5,0.2],armR:[2.6,0.2],bendR:0.4,mouth:'smile',headPitch:-0.1}));
    suShot(mix([0.6,1.9,7.0],[0.2,1.8,6.2],u/3),[0,1.5,0],t);flash(t,CU.c2,0.15);
    // charges hop onto droplets and float away
    for(let i=0;i<8;i++){const d=clamp((u-0.4-i*0.25)/1.6);if(d<=0)continue;const sx=W/2+(i%2?1:-1)*(140+i*30),sy=lerp(1050,300,d);g.save();g.globalAlpha=1-d*0.7;g.fillStyle='rgba(111,211,255,0.85)';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.arc(sx,sy,46,0,7);g.fill();g.stroke();g.restore();plus(sx,sy,0.75)}
    gauge(W*0.22,470,120,lerp(0.3,0.75,clamp(u*1.5)),'HUMIDITY','#6FD3FF');voltMeter(W*0.66,470,lerp(12000,1500,clamp((u-0.5)/2)),'YOUR BODY','#5BE37A');
    pill('MOISTURE LEAKS IT AWAY',W/2,1640,58,'#6FD3FF','#111',t,8.2,CU.c3);comic('DRIP',W*0.8,1150,80,t,8.5,{life:0.8,rot:0.1,fill:'#6FD3FF'})}
  else if(t<CU.c4){const u=t-CU.c3;guy.outfit(OUT_W);putGuy(SN.S,0,0,0.5,0.05);const zz=u>2.6;
    guy.pose({armL:[0.9+0.1*Math.sin(t*20)*(zz?1:0),0.3],armR:[0.9+0.1*Math.sin(t*20+1)*(zz?1:0),0.3],bendL:0.3,bendR:0.3,mouth:zz?'teeth':'o',teethGap:0.6,mouthSize:0.7,blink:false,wide:zz,jump:zz?0.02*Math.abs(Math.sin(t*25)):0});
    SN.aura.position.set(0,0,0.5);SN.aura.visible=u>2.3;SN.aura.children.forEach((a,i)=>{a.scale.setScalar(1+0.06*Math.sin(t*14+i*2));a.rotation.z=t*(1+i)});
    snShot(mix([0.3,2.6,8.2],[0.2,1.9,5.6],ease(seg(t,CU.c3,CU.c4))),[0,1.3,0.5],t);flash(t,CU.c3,0.15);
    gauge(W*0.22,470,120,lerp(0.6,0.15,clamp(u*1.2)),'HUMIDITY','#6FD3FF');
    if(u>2.3){const hp=proj(new THREE.Vector3(0,1.6,0.5),SN.cam);for(let k=0;k<3;k++){const a=t*3+k*2.1;bolt(hp[0]+Math.cos(a)*170,hp[1]+Math.sin(a)*300,hp[0]+Math.cos(a+0.9)*190,hp[1]+Math.sin(a+0.9)*320,t+k)}}
    const v=u<2.9?lerp(1500,12000,clamp(u/2.9)):lerp(12000,35000,easeOut(seg(t,CU.c3+3.1,CU.c3+4.4)));voltMeter(W*0.66,470,v,'YOUR BODY',u>3.5?'#FF4A4A':'#FFD23F');
    pill('BONE DRY AIR',W/2,1640,66,'#FFFFFF','#111',t,10.6,12.0);pill('35,000 VOLTS',W/2,1640,74,'#FF4A4A','#fff',t,13.8,CU.c4);comic('WHOA',W*0.25,1150,100,t,13.9,{life:0.8,rot:-0.12,fill:'#FFD23F'})}
  else if(t<CU.c5){const u=t-CU.c4,zap=t>15.96;guy.outfit(OUT_W);putGuy(HW.S,1.0,0,-2.68,PI*0.75);
    const kp=HW.knob.position;const back=zap?easeOut(seg(t,15.96,16.3)):0;holder.position.x=1.0-0.3*back;holder.position.z=-2.68+0.3*back;
    guy.pose(zap?{armL:[2.5,-0.3],armR:[2.5,-0.3],bendL:1.2,bendR:1.2,mouth:'teeth',teethGap:1,blink:false,wide:true,jump:0.15*Math.sin(PI*clamp((t-15.96)/0.35))}:{armL:[0.3,0],reachR:holder.worldToLocal(new THREE.Vector3(lerp(1.28,1.45,ease(clamp(u/1.1))),lerp(1.05,1.45,ease(clamp(u/1.1))),lerp(-2.92,-3.02,ease(clamp(u/1.1))))).toArray(),mouth:'o',mouthSize:0.5,blink:false,look:-0.6});
    hwShot(zap?mix([3.8,1.7,-0.3],[4.8,1.9,0.7],easeOut(seg(t,15.96,16.6))):mix([4.6,1.9,0.6],[3.8,1.7,-0.3],ease(clamp(u/1.1))),[1.2,1.3,-3.0],t);flash(t,CU.c4,0.12);
    if(zap&&t<16.4){const kpp=proj(new THREE.Vector3(kp.x,kp.y,kp.z+0.12),HW.cam),hp=proj(guy.up.localToWorld(new THREE.Vector3(-0.55,0.95,0.4)),HW.cam);bolt(hp[0],hp[1],kpp[0],kpp[1],t);flash(t,15.96,0.18)}
    comic('ZAP!',W*0.62,640,170,t,15.98,{life:0.7,rot:-0.1,fill:'#7FE8FF'});pill('DOORKNOB = METAL',W/2,1640,60,'#FFC531','#111',t,15.1,15.95)}
  else if(t<CU.c6){const u=t-CU.c5;guy.outfit(OUT_W);const s=scene('stage');putGuy(s.S,1.45,0,0,-0.35,0.9);
    guy.pose(idle(t,{armR:[0.4,0],armL:[1.6,0.6],bendL:1.4,mouth:'grin',blink:BLINK(t),headYaw:0.2}));
    setBG('pink');s.shot([0,1.5,9.5],[0.5,0.9,0]);flash(t,CU.c5,0.15);
    panel(W*0.36,820,560,760,'rgba(10,12,30,0.88)','#FFD23F',36);
    txt('VOLTAGE',W*0.36-120,520,40,{fill:'#FFD23F',sw:9});txt('CURRENT',W*0.36+120,520,40,{fill:'#7FE8FF',sw:9});
    const k=easeOut(seg(t,CU.c5+0.2,CU.c5+0.8));g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=6;rr(W*0.36-190,1120-520*k,140,520*k,16);g.fill();g.stroke();
    const k2=easeOut(seg(t,CU.c5+0.7,CU.c5+1.0));g.fillStyle='#7FE8FF';rr(W*0.36+50,1120-14*k2,140,14*k2,6);g.fill();g.stroke();
    txt('HUGE',W*0.36-120,1170,40,{sw:9});txt('TINY',W*0.36+120,1170,40,{sw:9});
    if(t>17.6){const s2=pop(t,17.6);g.save();g.translate(W*0.36,640);g.scale(s2,s2);check(0,0,2.2);g.restore()}
    pill('HARMLESS',W/2,1640,72,'#5BE37A','#111',t,16.9,CU.c6);comic('PHEW',W*0.78,520,90,t,18.5,{life:0.8,rot:0.12,fill:'#5BE37A'})}
  else{const tt=t-TT;openScene(tt);const k=ease(seg(t,CU.c6,TT-0.1));hwShot(mix([0.6,2.1,7.2],P0,k),L0,tt);flash(t,CU.c6,0.15);
    const hp=proj(guy.up.localToWorld(new THREE.Vector3(0.55,0.95,0.35)),HW.cam);sparks(hp[0],hp[1],tt,7,70)}
  vignette();captions(t)};
