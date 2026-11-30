// ===== How long would it take to build a real house like in Fortnite? (pop culture / gaming) =====
const TT=18.65;
const CU={c1:3.4,c2:6.68,c3:9.65,c4:11.62,c5:14.05,c6:17.0};
guy.outfit({hardhat:1});
// ---------- building plot ----------
const B={S:new THREE.Scene()};lights(B.S);B.cam=new THREE.PerspectiveCamera(36,W/H,0.1,400);
const PL=t=>{const c=canvasTex(256,256);const x=c.ctx;x.fillStyle=t;x.fillRect(0,0,256,256);for(let i=0;i<8;i++){x.fillStyle=i%2?'rgba(0,0,0,0.08)':'rgba(255,255,255,0.06)';x.fillRect(0,i*32,256,32);x.strokeStyle='rgba(60,30,10,0.5)';x.lineWidth=3;x.beginPath();x.moveTo(0,i*32);x.lineTo(256,i*32);x.stroke()}c.tx.needsUpdate=true;return c.tx};
const WOOD=tmat(0xffffff,PL('#C98A4B'));
{const S=B.S;part(S,new THREE.PlaneGeometry(300,300),toon(0x6CCB5F),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.BoxGeometry(6.4,0.25,6.4),toon(0xBDBDC6),[0,0.12,0],[1,1,1],[0,0,0],0.01);
  for(let i=0;i<14;i++){const tr=new THREE.Group();const a=i/14*PI*2;tr.position.set(Math.cos(a)*(22+hash(i)*10),0,Math.sin(a)*(22+hash(i)*10)-6);tr.scale.setScalar(1.6+hash(i*3));S.add(tr);part(tr,cap(0.15,1.2),toon(0x7A4E2A),[0,0.6,0]);part(tr,SPH,toon(i%2?0x2E9E5B:0x3DBA6A),[0,2.0,0],[1.1,1.3,1.1],[0,0,0],0.012)}
  for(let i=0;i<5;i++){const hl=part(S,SPH,toon(0x58B44F),[-60+i*30,-6,-70],[22,12,10],[0,0,0],0)}}
// game walls (pop in)
const GW=new THREE.Group();B.S.add(GW);const GWS=[];
for(const [x,z,ry] of [[0,-3.05,0],[-3.05,0,PI/2],[3.05,0,PI/2],[0,3.05,0]]){const w=new THREE.Group();w.position.set(x,0.25,z);w.rotation.y=ry;GW.add(w);part(w,new THREE.BoxGeometry(6.2,3.0,0.22),WOOD,[0,1.5,0],[1,1,1],[0,0,0],0.02);for(const xx of [-2.9,2.9])part(w,new THREE.BoxGeometry(0.3,3.05,0.3),toon(0x8C5A2B),[xx,1.5,0],[1,1,1],[0,0,0],0.01);GWS.push(w)}
const GHOST=part(B.S,new THREE.BoxGeometry(6.2,3.0,0.22),new THREE.MeshBasicMaterial({color:0x3FA9FF,transparent:true,opacity:0.35}),[0,1.75,3.05],[1,1,1],[0,0,0],0);
// real frame (studs + sheathing + roof)
const RF=new THREE.Group();B.S.add(RF);const STUDS=[],SHEATH=[];
for(const [x,z,ry] of [[0,-3.05,0],[-3.05,0,PI/2],[3.05,0,PI/2],[0,3.05,0]]){const w=new THREE.Group();w.position.set(x,0.25,z);w.rotation.y=ry;RF.add(w);
  for(let k=0;k<11;k++)STUDS.push(part(w,new THREE.BoxGeometry(0.1,2.8,0.18),toon(0xE2B77A),[-3+k*0.6,1.4,0],[1,1,1],[0,0,0],0.004));
  STUDS.push(part(w,new THREE.BoxGeometry(6.2,0.1,0.18),toon(0xE2B77A),[0,2.85,0],[1,1,1],[0,0,0],0));
  for(let k=0;k<3;k++)SHEATH.push(part(w,new THREE.BoxGeometry(2.05,2.85,0.06),toon(0xD9B27C),[-2.05+k*2.05,1.43,0.13],[1,1,1],[0,0,0],0.005))}
const ROOF=new THREE.Group();ROOF.position.set(0,3.1,0);RF.add(ROOF);for(const s of [-1,1])part(ROOF,new THREE.BoxGeometry(6.8,0.15,4.6),toon(0xC0392B),[0,1.0,s*1.6],[1,1,1],[s*0.6,0,0],0.01);
// crew of tiny volunteers
const CREW=new THREE.Group();B.S.add(CREW);for(let i=0;i<46;i++){const c=new THREE.Group();const a=i*2.39,R=3.9+(i%4)*0.9;c.position.set(Math.cos(a)*R,0,Math.sin(a)*R);CREW.add(c);
  part(c,cap(0.16,0.35),toon([0x3D7BFF,0xFF6B6B,0x2E9E5B,0x9B6BFF][i%4]),[0,0.4,0]);part(c,SPH,toon(0xF2C94C),[0,0.85,0],[0.17,0.17,0.17],[0,0,0],0.004);part(c,SPH,toon(0xFF8A1A),[0,0.95,0],[0.19,0.1,0.19],[0,0,0],0.004)}
// 3D printer gantry + printed walls
const PR=new THREE.Group();B.S.add(PR);const PW=new THREE.Group();PR.add(PW);
for(const [x,z] of [[-3.6,-3.6],[3.6,-3.6],[-3.6,3.6],[3.6,3.6]])part(PR,new THREE.BoxGeometry(0.25,4.2,0.25),toon(0x2A2A35),[x,2.1,z],[1,1,1],[0,0,0],0.006);
for(const z of [-3.6,3.6])part(PR,new THREE.BoxGeometry(7.5,0.25,0.25),toon(0x2A2A35),[0,4.2,z],[1,1,1],[0,0,0],0.006);
const BEAM=new THREE.Group();PR.add(BEAM);part(BEAM,new THREE.BoxGeometry(0.35,0.35,7.4),toon(0xFFB21E),[0,4.2,0],[1,1,1],[0,0,0],0.01);const NOZ=new THREE.Group();BEAM.add(NOZ);part(NOZ,new THREE.BoxGeometry(0.4,0.5,0.4),toon(0x3A3A48),[0,3.8,0],[1,1,1],[0,0,0],0.01);const ARM=part(NOZ,new THREE.BoxGeometry(0.12,1,0.12),toon(0x999999),[0,3.0,0],[1,1,1],[0,0,0],0);
const LAYERS=[];for(let k=0;k<24;k++){const L=new THREE.Group();L.position.y=0.25+k*0.12;PW.add(L);for(const [x,z,w,d] of [[0,-2.9,6,0.3],[0,2.9,6,0.3],[-2.9,0,0.3,6],[2.9,0,0.3,6]])part(L,new THREE.BoxGeometry(w,0.11,d),toon(k%2?0xA9A9B3:0xB8B8C2),[x,0.06,z],[1,1,1],[0,0,0],0.04);LAYERS.push(L)}
// heavy wall panel on sawhorses + a crate seat
const PNL=new THREE.Group();B.S.add(PNL);const PNLW=new THREE.Group();PNL.add(PNLW);
for(let k=0;k<7;k++)part(PNLW,new THREE.BoxGeometry(0.1,0.18,2.4),toon(0xE2B77A),[-1.5+k*0.5,0,0],[1,1,1],[0,0,0],0.004);for(const z of [-1.2,1.2])part(PNLW,new THREE.BoxGeometry(3.1,0.18,0.1),toon(0xE2B77A),[0,0,z],[1,1,1],[0,0,0],0);part(PNLW,new THREE.BoxGeometry(3.1,0.05,2.45),toon(0xD9B27C),[0,0.11,0],[1,1,1],[0,0,0],0.004);
for(const x of [-1.1,1.1]){const sh=new THREE.Group();sh.position.set(x,0,0);PNL.add(sh);part(sh,new THREE.BoxGeometry(0.12,0.1,1.6),toon(0x8C5E36),[0,0.78,0],[1,1,1],[0,0,0],0);for(const z of [-0.6,0.6])for(const s of [-1,1])part(sh,new THREE.BoxGeometry(0.08,0.85,0.08),toon(0x8C5E36),[s*0.2,0.38,z],[1,1,1],[0,0,s*0.25],0)}
const CRATE=part(B.S,new THREE.BoxGeometry(0.8,0.5,0.8),toon(0xB07A4A),[0,0.25,0],[1,1,1],[0,0,0],0.01);
function show(k){GW.visible=k==='game';GHOST.visible=k==='game';RF.visible=k==='real';CREW.visible=k==='real';PR.visible=k==='print';PNL.visible=k==='panel';CRATE.visible=k==='print'}
function bShot(p,l,bgk){B.cam.position.set(...p);B.cam.lookAt(...l);setBG(bgk||'day');r.setClearColor(0,0);r.render(B.S,B.cam)}
// ---------- 2D ----------
function timerBox(x,y,s,col,lab){panel(x,y,520,200,'rgba(10,12,30,0.9)',col,36);txt(lab,x,y-50,34,{fill:col,sw:8});txt(s,x,y+25,88,{fill:'#fff',sw:16})}
// ---------- poses ----------
const P0=[2.2,2.9,10.5],L0=[0.6,1.8,0];
function openScene(tt){show('none');putGuy(B.S,0.6,0.25,0.8,-0.15);const sw=Math.sin(tt*2*PI/(TT/6));
  guy.pose({armL:[0.3,0],armR:[2.4+0.1*sw,0.4],bendR:1.6,mouth:'o',mouthSize:0.5,blink:BLINK(tt),headYaw:-0.2+0.1*sw,tilt:0.05+0.03*sw,look:0.3})}
window.render=function(t){g.clearRect(0,0,W,H);
  if(t<CU.c1){openScene(t);bShot(mix(P0,[2.0,2.7,9.6],ease(seg(t,0.2,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('HOW LONG WOULD IT',W/2,200,80,{sw:18});txt('TAKE TO BUILD A',W/2,310,84,{fill:'#3FF0FF',sw:18});txt('REAL HOUSE?',W/2,445,130,{fill:'#FFD23F',sw:26});g.restore();
    pill('LIKE IN FORTNITE',W/2,1640,64,'#9B6BFF','#fff',t,2.3,CU.c1-0.05);comic('HMM',W*0.22,840,90,t,1.2,{life:1.0,rot:-0.1,fill:'#3FF0FF'})}
  else if(t<CU.c2){const u=t-CU.c1;show('game');const tw=[0.6,1.1,1.6,2.1];GWS.forEach((w,i)=>{const k=backOut(seg(u,tw[i],tw[i]+0.22));w.visible=u>tw[i];w.scale.set(1,Math.max(0.01,k),1)});GHOST.visible=u<tw[3];GHOST.material.opacity=0.25+0.15*Math.sin(t*12);
    putGuy(B.S,0.4,0.25,0.6,0.35);guy.pose({armL:[1.4,0.3],armR:[1.4,-0.3],bendL:1.0,bendR:1.0,mouth:'grin',blink:BLINK(t),jump:0.03*Math.abs(Math.sin(t*10)),headYaw:0.3*Math.sin(t*3)});
    bShot(mix([6.5,14,9.5],[6,13,8.5],ease(clamp(u/3))),[0,0.6,0],'linear-gradient(#4B2A9C,#8C5BFF 55%,#FF9AD5)');flash(t,CU.c1,0.12);
    for(let i=0;i<4;i++)comic('POP!',W*(0.2+0.2*i),720+(i%2)*120,80,t,CU.c1+tw[i],{life:0.5,rot:(i%2?0.12:-0.12),fill:'#FFE14D'});
    timerBox(W/2,520,'0.1 s','#9B6BFF','PER WALL (IN GAME)');pill('A WALL POPS UP INSTANTLY',W/2,1640,56,'#9B6BFF','#fff',t,CU.c1+0.2,CU.c2)}
  else if(t<CU.c4){const u=t-CU.c2;show('real');const pr=clamp(u/4.4);
    STUDS.forEach((s,i)=>s.visible=i/STUDS.length<pr*2.2);SHEATH.forEach((s,i)=>s.visible=i/SHEATH.length<(pr-0.45)*2.6);ROOF.visible=pr>0.82;
    CREW.children.forEach((c,i)=>{c.position.y=0.12*Math.abs(Math.sin(t*9+i));c.rotation.y=t*2+i});
    putGuy(B.S,4.6,0,4.4,-0.6);guy.pose(idle(t,{armL:[0.5,-0.9],armR:[0.5,0.9],bendL:1.9,bendR:1.9,mouth:'smile',headPitch:0.1*Math.sin(t*5)}));
    const wide=t>CU.c3;bShot(wide?mix([9,9,14],[11,14,17],ease(seg(t,CU.c3,CU.c4))):mix([10.5,3.6,13.5],[11.5,4.4,14.5],ease(clamp(u/3))),wide?[0,0.8,0]:[2.8,1.6,1.5]);flash(t,CU.c2,0.12);if(wide)flash(t,CU.c3,0.1);
    const hrs=Math.min(3+26/60+34/3600,pr*3.45);const h=Math.floor(hrs),m=Math.floor((hrs-h)*60);
    timerBox(W/2,520,`${h} h ${String(m).padStart(2,'0')} min`,'#FFD23F','REAL-LIFE RECORD');
    if(!wide){g.save();clockFace(W*0.82,860,90,pr*42,(pr*42*60)%60);g.restore();comic('BANG',W*0.2,860,80,t,CU.c2+0.8,{life:0.5,rot:-0.12});comic('BANG',W*0.24,980,80,t,CU.c2+1.8,{life:0.5,rot:0.12})}
    else comic('WOW',W*0.78,860,100,t,CU.c3+0.4,{life:0.9,rot:0.12,fill:'#5BE37A'});
    pill('~3.5 HOURS',W/2,1640,70,'#FFD23F','#111',t,CU.c2+1.6,CU.c3);pill('HUGE VOLUNTEER CREW',W/2,1640,60,'#5BE37A','#111',t,CU.c3+0.05,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;show('print');const pr=clamp(u/2.3);LAYERS.forEach((L,i)=>L.visible=i<pr*LAYERS.length);
    const lay=pr*LAYERS.length;const lp=(lay%1);const ph=Math.floor(lay)%4;const per=[[lerp(-2.9,2.9,lp),-2.9],[2.9,lerp(-2.9,2.9,lp)],[lerp(2.9,-2.9,lp),2.9],[-2.9,lerp(2.9,-2.9,lp)]][ph];
    BEAM.position.x=per[0];NOZ.position.z=per[1];NOZ.position.y=(0.25+Math.min(lay,24)*0.12)+0.1-2.5;
    CRATE.position.set(5.2,0.25,-0.3);putGuy(B.S,5.2,0.5,-0.3,-1.2);guy.pose({...SIT,armL:[0.5,0.3],armR:[0.5,-0.3],mouth:u>1.2?'o':'smile',mouthSize:0.4,blink:u>1.2?true:BLINK(t),headPitch:u>1.2?0.35:0,tilt:u>1.2?0.12:0});
    bShot(mix([12.5,5.2,8.5],[11.5,6.0,7.5],ease(clamp(u/2.4))),[3.6,1.8,-0.3],'linear-gradient(#FF9A5A,#FFC98A 55%,#FFF0C8)');flash(t,CU.c4,0.12);
    const hrs=pr*24;timerBox(W/2,520,`${Math.floor(hrs)} HOURS`,'#FF8A3D','3D PRINTER');if(u>1.2){const hp=proj(new THREE.Vector3(5.2,2.4,-0.3),B.cam);txt('Z',hp[0]+50,hp[1]-40+10*Math.sin(t*3),56,{fill:'#B59CFF',sw:10});txt('z',hp[0]+90,hp[1]-100+10*Math.sin(t*3+1),44,{fill:'#B59CFF',sw:9})}
    comic('WHIRR',W*0.22,860,80,t,CU.c4+0.3,{life:0.9,rot:-0.12,fill:'#FF8A3D'});pill('A WHOLE DAY',W/2,1640,68,'#FF8A3D','#111',t,CU.c4+0.4,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;show('panel');PNL.position.set(0,0,0.6);const lift=u>0.6&&u<2.0?0.07*Math.abs(Math.sin((u-0.6)*7)):0;PNLW.position.set(0,0.9+lift,0);PNLW.rotation.z=-lift*0.6;
    putGuy(B.S,1.95,0,0.6,-PI/2);holder.updateMatrixWorld(true);const strain=u>0.5;
    guy.pose({reachL:holder.worldToLocal(new THREE.Vector3(1.58,0.95+lift,1.15)).toArray(),reachR:holder.worldToLocal(new THREE.Vector3(1.58,0.95+lift,0.05)).toArray(),legL:[0.35,0.5,0],legR:[0.35,0.5,0],mouth:strain?'teeth':'o',teethGap:0.2,mouthSize:0.5,blink:strain,wide:!strain,jump:strain?0.012*Math.sin(t*40):0,headPitch:-0.1});
    bShot(mix([6.2,2.9,8.4],[5.4,2.7,7.4],ease(clamp(u/3))),[1.2,1.2,0.6]);flash(t,CU.c5,0.12);
    if(u>0.9){const s=pop(t,CU.c5+0.9);g.save();g.translate(W/2,520);g.scale(s,s);panel(0,0,760,250,'rgba(10,12,30,0.9)','#FF4A4A',40);txt('ONE REAL WALL',0,-50,56,{fill:'#FF4A4A',sw:12});txt('HUNDREDS OF LB',0,40,76,{sw:16});g.restore()}
    if(u>2.2){const s=pop(t,CU.c5+2.2);g.save();g.translate(W*0.78,860);g.scale(s,s);panel(0,0,280,170,'rgba(155,107,255,0.92)','#111',30);txt('GAME: 0 LB',0,0,40,{sw:9});g.restore()}
    comic('HNNNG',W*0.24,860,90,t,CU.c5+0.6,{life:1.2,rot:-0.1,fill:'#FF8FB1'});pill('SO HEAVY',W/2,1640,68,'#FF4A4A','#fff',t,CU.c5+1.0,CU.c6)}
  else{const tt=t-TT;openScene(tt);bShot(mix([2.6,3.3,11.6],P0,ease(seg(t,CU.c6,TT-0.1))),L0);flash(t,CU.c6,0.12)}
  vignette();captions(t)};
