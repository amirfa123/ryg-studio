// ===== Could you really hang onto a flying helicopter, like in GTA 6? (pop culture + GTA 6) =====
const TT=16.6;
const CU={c1:4.55,c2:7.95,c3:12.62,c4:15.0};
guy.outfit({snapback:1,chain:1,capColor:0x3FA9FF});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---- original helicopter ----
function makeHeli(col=0x2B3A55){const h=new THREE.Group();const B=toon(col),K=toon(0x1d1d24),Y=toon(0xFFD23F),Gl=new THREE.MeshToonMaterial({color:0x8FE3FF,transparent:true,opacity:0.7,gradientMap:GM});
  part(h,SPH,B,[0,0,0],[1.6,0.95,0.95],[0,0,0],0.02);part(h,SPH,Gl,[0.95,0.12,0],[0.8,0.66,0.78],[0,0,0],0.012);
  part(h,new THREE.BoxGeometry(3.2,0.12,0.97),Y,[0,-0.2,0],[1,1,1],[0,0,0],0);
  part(h,cap(0.2,3.0),B,[-2.6,0.25,0],[1,1,1],[0,0,PI/2+0.08],0.015);part(h,new THREE.BoxGeometry(0.7,0.9,0.1),B,[-4.1,0.7,0],[1,1,1],[0,0,0.3],0.012);
  const tr=new THREE.Group();tr.position.set(-4.15,0.75,0.12);h.add(tr);for(const a of [0,PI/2])part(tr,new THREE.BoxGeometry(0.08,0.9,0.03),K,[0,0,0],[1,1,1],[0,0,a],0);
  part(h,cap(0.08,0.4),K,[0,1.05,0]);const rot=new THREE.Group();rot.position.set(0,1.3,0);h.add(rot);for(const a of [0,PI/2,PI,PI*1.5]){const bl=new THREE.Group();bl.rotation.y=a;rot.add(bl);part(bl,new THREE.BoxGeometry(3.4,0.04,0.28),K,[1.75,0,0],[1,1,1],[0,0,0],0)}
  part(rot,new THREE.CylinderGeometry(0.18,0.18,0.12,16),K,[0,0,0],[1,1,1],[0,0,0],0.01);
  for(const z of [-0.7,0.7]){part(h,cap(0.06,2.8),toon(0xC9CED8),[0,-1.05,z],[1,1,1],[0,0,PI/2],0.008);for(const x of [-0.6,0.6])part(h,cap(0.04,0.55),toon(0xC9CED8),[x,-0.78,z*0.85],[1,1,1],[z>0?-0.25:0.25,0,0],0)}
  part(h,new THREE.BoxGeometry(0.1,0.1,0.1),basic(0xFF2A2A),[-4.4,1.15,0],[1,1,1],[0,0,0],0);
  return {h,rot,tr,spin(t){rot.rotation.y=t*2*PI*Math.round(TT*3)/TT;tr.rotation.z=t*2*PI*Math.round(TT*5)/TT}}}
// hang pivot (hands on skid)
const HG=new THREE.Group();
function hang(sc,x,y,z,swing,ry=0){sc.add(HG);HG.position.set(x,y,z);HG.rotation.set(0,ry,swing);HG.add(holder);holder.position.set(0,-2.02,0);holder.rotation.set(0,0,0);holder.scale.setScalar(1)}
const HANDS={reachL:[0.3,2.02,0.02],reachR:[-0.3,2.02,0.02],curlL:1,curlR:1,poleL:[1,0,0.4],poleR:[-1,0,0.4]};
const kick=(tt,a=0.5,n=7)=>{const s=Math.sin(tt*2*PI*n/TT);return {legL:[a*s,0.4+0.3*Math.max(0,-s),0],legR:[-a*s,0.4+0.3*Math.max(0,s),0]}};
// scenes
const CITY=scene('city');CITY.car.c.visible=false;const H1=makeHeli();CITY.S.add(H1.h);
const GYM=scene('gym');{const K=toon(0x2A2A35),S=toon(0xBFC3CC);for(const x of [-1.3,1.3])part(GYM.S,new THREE.BoxGeometry(0.14,2.9,0.14),K,[x,1.45,0.3],[1,1,1],[0,0,0],0.008);part(GYM.S,cap(0.045,2.6),S,[0,2.8,0.3],[1,1,1],[0,0,PI/2],0.006)}
const KEYS=scene('keys');KEYS.car.c.visible=false;const H2=makeHeli(0x2B3A55);KEYS.S.add(H2.h);
// splash drops
const DROPS=[];for(let i=0;i<22;i++){const m=part(KEYS.S,SPH,toon(0xE9FBFF),[0,0,0],[0.32,0.32,0.32],[0,0,0],0.008);m.visible=false;DROPS.push({m,a:hash(i*3)*PI*2,v:2+hash(i*7)*3,u:4+hash(i*5)*4})}
function shotC(sc,p,l,fov=30,bgk){sc.cam.fov=fov;sc.cam.updateProjectionMatrix();sc.cam.position.set(...p);sc.cam.lookAt(...l);if(bgk)setBG(bgk);r.render(sc.S,sc.cam)}
// 2D helpers
function stopwatch(x,y,sec,s=1){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFF8E8';g.strokeStyle='#111';g.lineWidth=12;g.fillRect(-22,-150,44,34);g.strokeRect(-22,-150,44,34);g.beginPath();g.arc(0,0,120,0,7);g.fill();g.stroke();
  g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*PI*2;g.lineWidth=7;g.beginPath();g.moveTo(Math.sin(a)*92,-Math.cos(a)*92);g.lineTo(Math.sin(a)*106,-Math.cos(a)*106);g.stroke()}
  const a=sec/60*PI*2;g.strokeStyle='#E23B3B';g.lineWidth=10;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(a)*90,-Math.cos(a)*90);g.stroke();g.fillStyle='#111';g.beginPath();g.arc(0,0,10,0,7);g.fill();
  txt('0:'+String(Math.floor(sec)).padStart(2,'0'),0,190,64,{fill:'#fff',sw:14});g.restore()}
function gripBar(x,y,f,lab='GRIP'){bar(x-260,y,520,64,f,f>0.5?'#5BE37A':f>0.25?'#FFD23F':'#FF4A4A');txt(lab,x,y-34,40,{fill:'#fff',sw:10})}
function speedoP(x,y,v){g.save();g.translate(x,y);panel(0,0,560,150,'rgba(10,12,25,0.88)','#3FF0FF',40);txt(String(Math.round(v)),-20,4,92,{stroke:0,align:'right'});txt('MPH',10,14,52,{stroke:0,fill:'#3FF0FF',align:'left'});g.restore()}
function windLines(t,a=0.8){g.save();g.lineCap='round';for(let i=0;i<34;i++){const y=hash(i*3.3)*H,len=120+hash(i*5.1)*240,x=W+200-((t*(2200+hash(i)*1600)+hash(i*9)*W*2)%(W+600));g.strokeStyle=`rgba(255,255,255,${a*(0.25+0.5*hash(i*2.2))})`;g.lineWidth=4+hash(i*8)*6;g.beginPath();g.moveTo(x,y);g.lineTo(x+len,y);g.stroke()}g.restore()}
// opening/loop state
const HY=7.2,HP=[0.6,HY,1.4];
function openPose(tt){const sc=CITY;sc.mood('sunset');sc.neons.forEach((m,i)=>m.color.setHSL(((i*0.21)%1),1,0.55+0.12*Math.sin(tt*2*PI*4/TT+i)));
  const bob=0.12*Math.sin(tt*2*PI*2/TT);H1.h.position.set(HP[0],HP[1]+bob,HP[2]);H1.h.rotation.set(0,0,0.04*Math.sin(tt*2*PI*1/TT));H1.spin(tt);
  hang(sc.S,HP[0]+0.1,HP[1]+bob-1.05,HP[2]+0.7,0.08*Math.sin(tt*2*PI*2/TT));P(tt,{...HANDS,...kick(tt),expr:'panic',mouth:'o',mouthSize:1.1,headPitch:-0.15})}
const P0=[8.0,2.6,22.5],L0=[0.6,6.3,1.4];
window.render=function(t){g.clearRect(0,0,W,H);hideProps();
  if(t<CU.c1){openPose(t);shotC(CITY,mix(P0,[6.4,2.8,19.5],ease(seg(t,0,CU.c1))),L0,30,'sunset');
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('COULD YOU HANG ONTO',W/2,200,74,{sw:16});txt('A HELICOPTER?',W/2,320,118,{fill:'#3FF0FF',sw:24});txt('LIKE IN GTA 6',W/2,435,62,{fill:'#FFD23F',sw:14});g.restore();
    comic('WHUP WHUP WHUP',W*0.5,1150,70,t,1.5,{life:1.3,rot:-0.05,fill:'#fff'});comic('HELP!!',W*0.72,1020,96,t,3.0,{life:1.2,rot:0.1,fill:'#FF4A4A'})}
  else if(t<CU.c2){const u=t-CU.c1;GYM.foodTable.visible=false;const sw=0.05*Math.sin(u*2.1);hang(GYM.S,0,2.8,0.3,sw);
    const f=1-seg(u,0.4,3.3);P(t,{...HANDS,legL:[0.1,0.2,0],legR:[-0.05,0.25,0],expr:u<1.4?'determined':u<2.6?'angry':'panic',mouth:u>1.4?'teeth':undefined,teethGap:0.4,headPitch:-0.1});
    shotC(GYM,mix([0.6,2.4,12.8],[0.3,2.4,11.9],ease(seg(u,0,3.4))),[0,2.1,0.3],30,'room');flash(t,CU.c1,0.15);
    const sec=Math.min(58,58*ease(seg(u,0.3,3.0)));stopwatch(W*0.24,430,sec,0.95);gripBar(W*0.68,380,f);
    pill('MOST PEOPLE: UNDER 1 MIN',W/2,1640,54,'#FFD23F','#111',t,CU.c1+1.4,CU.c2);comic('SHAKE SHAKE',W*0.72,1180,64,t,CU.c1+2.2,{life:1.0,rot:0.1,fill:'#fff'})}
  else if(t<CU.c3){const u=t-CU.c2;const k=ease(seg(u,0,1.2));const x=-30+26*u;const sw=lerp(-0.15,-1.05,k)+0.06*Math.sin(u*9);
    H2.h.position.set(x,7.5,5);H2.h.rotation.set(0,0,-0.18*k);H2.spin(t);hang(KEYS.S,x+0.1,7.5-1.05,5.7,sw);
    P(t,{...HANDS,legL:[0.15+0.2*Math.sin(u*14),0.15,0],legR:[-0.1+0.2*Math.cos(u*13),0.2,0],expr:u<2.4?'scared':'shocked',wide:true,mouth:'o',mouthSize:1.2,headPitch:-0.2});
    shotC(KEYS,[x-0.5,4.6,27],[x-0.8,6.0,5],32,'day');flash(t,CU.c2,0.15);windLines(t,0.7);
    speedoP(W/2,300,lerp(0,150,ease(seg(u,0,1.6)))+3*Math.sin(t*20));
    if(u>1.7){const a=pop(t,CU.c2+1.7);const gp=proj(new THREE.Vector3(x-1.2,5.0,5.7),KEYS.cam);g.save();g.globalAlpha=Math.min(1,a);arrow(gp[0]+330,gp[1],gp[0]+60,gp[1],'#FF4A4A',30);txt('WIND',gp[0]+260,gp[1]-70,50,{fill:'#FF4A4A',sw:12});g.restore()}
    pill('≈ 2× YOUR BODY WEIGHT',W/2,1640,58,'#FF4A4A','#fff',t,CU.c2+2.8,CU.c3);comic('WHOOOSH!',W*0.3,1180,90,t,CU.c2+0.5,{life:1.2,rot:-0.1,fill:'#3FF0FF'})}
  else if(t<CU.c4){const u=t-CU.c3;const x=-30+26*(u+CU.c3-CU.c2);H2.h.position.set(x,7.5,5);H2.h.rotation.set(0,0,-0.18);H2.spin(t);
    const slip=seg(u,0,0.7);const fx=-30+26*(CU.c3-CU.c2+0.7)+0.1;
    if(u<0.7){const sw=-1.05+0.06*Math.sin(u*9);hang(KEYS.S,x+0.1,6.45,5.7,sw);P(t,{...HANDS,curlL:1-slip,curlR:1-slip*1.3,expr:'panic',mouth:'o',mouthSize:1.3,legL:[0.3,0.2,0],legR:[-0.2,0.3,0]});
      shotC(KEYS,[x-0.5,4.6,27],[x-0.8,6.0,5],32,'day');windLines(t,0.7)}
    else{const v=u-0.7;const y=Math.max(-2.0,6.45-2.0-6.5*v*v);KEYS.S.add(holder);holder.position.set(fx+4*v,y,5.7);holder.rotation.set(0,0,-1.0+1.6*Math.min(v,0.9));
      P(t,{armL:[2.7+0.3*Math.sin(t*14),0.3],armR:[2.7+0.3*Math.cos(t*13),0.3],bendL:0.5,bendR:0.5,curlL:0,curlR:0,expr:'scared',mouth:'o',mouthSize:1.4,wide:true,legL:[0.5*Math.sin(t*12),0.4,0],legR:[-0.5*Math.sin(t*12),0.4,0]});
      const hit=0.7+Math.sqrt(4.45/6.5);const d=u-hit;DROPS.forEach(dr=>{dr.m.visible=d>0&&d<1.0;if(d>0){dr.m.position.set(fx+4*(hit-0.7)+Math.cos(dr.a)*dr.u*d,Math.max(0,dr.v*2.2*d-7*d*d),5.7+Math.sin(dr.a)*dr.u*d)}});
      shotC(KEYS,[fx+3.6,3.6,25],[fx+3.6,3.4,5.7],32,'day')}
    flash(t,CU.c3,0.15);gripBar(W/2,320,(1-slip)*0.25,'GRIP');pill('GONE IN SECONDS',W/2,1640,60,'#FFD23F','#111',t,CU.c3+0.6,CU.c4);
    comic('SLIP...',W*0.7,1100,80,t,CU.c3+0.15,{life:0.7,rot:0.1,fill:'#fff'});comic('SPLASH!',W*0.45,1150,120,t,CU.c3+0.7+Math.sqrt(4.45/6.5),{life:1.1,rot:-0.08,fill:'#3FF0FF'});DROPS.forEach(d=>{});}
  else{DROPS.forEach(d=>d.m.visible=false);const tt=t-TT;openPose(tt);shotC(CITY,P0,L0,30,'sunset');flash(t,CU.c4,0.15)}
  if(t>=CU.c4||t<CU.c3)DROPS.forEach(d=>d.m.visible=false);
  vignette();captions(t)};
