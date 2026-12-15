// ===== What would happen if everyone on Earth sneezed at the same time? (crazy what-if, everyone family, #sneeze) =====
const TT=16.6;
const CU={c1:3.8,c2:5.75,c3:8.15,c4:10.1,c5:13.65,c6:16.1};
guy.outfit({beanie:1});
const MCOL=0xDFFBE6;
// ---------- plaza crowd at sunset ----------
const PZ=(()=>{const S=new THREE.Scene();S.add(new THREE.HemisphereLight(0xFFFFFF,0x8899AA,1.5));const dl=new THREE.DirectionalLight(0xFFF6EC,2.1);dl.position.set(-3,5,6);S.add(dl);const o={S};
  part(S,new THREE.PlaneGeometry(400,400),toon(0xD9C9B0),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=-30;i<30;i++)part(S,new THREE.PlaneGeometry(0.06,200),toon(0xC4B396),[i*2,0.003,-60],[1,1,1],[-PI/2,0,0],0);
  const pal=[0xFF8FB1,0x7FE0D6,0xFFD27F,0xB59CFF,0xFFB38A,0x8FD0FF];
  for(let i=0;i<26;i++){const w=6+hash(i*3.3)*5,h=8+hash(i*7.7)*22,x=-80+i*6.4;const tx=winTex(i,0.6);tx.repeat.set(Math.max(1,Math.round(w/2.4)),Math.max(1,Math.round(h/3.2)));part(S,new THREE.BoxGeometry(w,h,5),tmat(pal[i%6],tx),[x,h/2,-72-hash(i*5.1)*8],[1,1,1],[0,0,0],0.03)}
  // crowd: grid behind the guy
  const NX=90,NZ=70,sx=0.85;o.N=NX*NZ;o.P=makePeople(S,o.N);o.base=[];let k=0;
  for(let a=0;a<NX;a++)for(let b=0;b<NZ;b++){const x=(a-NX/2)*sx+(hash(k*1.3)-0.5)*0.3,z=-1.4-b*sx+(hash(k*2.9)-0.5)*0.3;o.base.push([x,z,hash(k*4.4)]);o.P.set(k,x,0,z,(hash(k)-0.5)*0.8);k++}o.P.done();
  // mist puffs above every 2nd head
  o.NM=Math.floor(o.N/3);o.mist=new THREE.InstancedMesh(new THREE.SphereGeometry(0.35,8,6),new THREE.MeshBasicMaterial({color:MCOL,transparent:true,opacity:0.5,depthWrite:false}),o.NM);S.add(o.mist);
  o.puffs=(t,amt=1)=>{const m=new THREE.Matrix4(),q=new THREE.Quaternion();for(let i=0;i<o.NM;i++){const [x,z,p]=o.base[i*3];const ph=((t*0.55+p)%1+1)%1;const s=amt*easeOut(clamp(ph/0.35))*(1-clamp((ph-0.35)/0.6))*(0.9+p*0.7);
      m.compose(V(x,1.25+ph*0.8,z+0.35+ph*0.5),q,V(s+0.001,s*0.75+0.001,s+0.001));o.mist.setMatrixAt(i,m)}o.mist.instanceMatrix.needsUpdate=true};
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,600);o.shot=(p,l,bgk)=>{o.cam.position.set(...sideP(p,l));o.cam.lookAt(...l);setBG(bgk||'linear-gradient(#3A1C6E 0%,#9A3F86 40%,#FF8A6A 72%,#FFD08A 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
const GM1=makeMist(PZ.S,16,MCOL),GM2=makeMist(PZ.S,16,MCOL);
// ---------- city (w_lib) ----------
const CT=scene('city');const CM=makeMist(CT.S,16,MCOL);
// ---------- ruler park (sneeze distance) ----------
const RP=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(200,200),toon(0x6FBF5A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.BoxGeometry(9.2,0.04,0.7),toon(0xF6D77A),[4.4,0.02,0.9],[1,1,1],[0,0,0],0.006);
  for(let i=0;i<=8;i++)part(S,new THREE.BoxGeometry(0.06,0.05,i%2?0.35:0.7),basic(0x222222),[i,0.045,i%2?0.73:0.9],[1,1,1],[0,0,0],0);
  // path, benches, trees
  part(S,new THREE.PlaneGeometry(200,2.2),toon(0xCFC2A8),[0,0.005,-1.6],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<14;i++){const tr=new THREE.Group();tr.position.set(-6+i*3.2,0,-4.5-hash(i)*3);S.add(tr);part(tr,cap(0.18,1.6),toon(0x7A5232),[0,0.8,0]);part(tr,SPH,toon(i%2?0x2E9E5B:0x3DBA6A),[0,2.3,0],[1.1,1.2,1.1],[0,0,0],0.012)}
  o.cars=[makeCar(0xFF6A5A),makeCar(0x3FA8FF)];o.cars[0].c.position.set(2.0,0,-1.6);o.cars[1].c.position.set(6.2,0,-1.6);o.cars.forEach(c=>S.add(c.c));
  o.cam=new THREE.PerspectiveCamera(42,W/H,0.1,300);o.shot=(p,l)=>{o.cam.position.set(...sideP(p,l));o.cam.lookAt(...l);setBG('linear-gradient(#5DB8FF 0%,#A8DEFF 55%,#E6F6FF 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
const RM=makeMist(RP.S,22,0xD8F6E2);
// ---------- spotlight stage with the bless-you queue ----------
const SG=(()=>{const S=new THREE.Scene();S.add(new THREE.HemisphereLight(0xD8D0FF,0x2A1A40,1.3));const dl=new THREE.DirectionalLight(0xFFFFFF,2.0);dl.position.set(2,6,5);S.add(dl);const o={S};
  part(S,new THREE.PlaneGeometry(600,600),toon(0x2B2350),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.CircleGeometry(1.8,48),toon(0xFFE9A8),[0,0.01,0.3],[1,1,1],[-PI/2,0,0],0);
  // mic stand
  const mic=new THREE.Group();mic.position.set(0,0,1.15);S.add(mic);o.mic=mic;part(mic,new THREE.CylinderGeometry(0.22,0.25,0.04,20),toon(0x22222C),[0,0.02,0],[1,1,1],[0,0,0],0.006);part(mic,cap(0.02,1.62),toon(0x3A3A48),[0,0.83,0]);
  part(mic,cap(0.016,0.3),toon(0x3A3A48),[0,1.68,-0.1],[1,1,1],[-1.0,0,0],0);part(mic,SPH,toon(0x9AA0AA),[0,1.78,-0.24],[0.06,0.075,0.06],[0,0,0],0.004);
  o.Q=makePeople(S,320,0.85);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,600);o.shot=(p,l,bgk)=>{o.cam.position.set(...sideP(p,l));o.cam.lookAt(...l);setBG(bgk||'radial-gradient(circle at 50% 38%,#6A3FB0,#1A0E3A 75%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// queue: walks up from the left, one person per second reaches the mic (x=-0.9) and exits right
function queue(t,rate=1){const Q=SG.Q;const s=t*rate;for(let k=0;k<Q.N;k++){const pos=k-s;let x,z=-0.2,ry=PI/2,y=0;
    if(pos>0){x=-1.0-pos*0.75;z=-0.2-Math.max(0,pos-6)*0.0;y=0.02*Math.abs(Math.sin(t*9+k))*(pos<1?1:0)}else{x=-1.0-pos*3.2;z=-0.2-(-pos)*0.6;y=0.04*Math.abs(Math.sin(t*9+k))}
    if(pos<-3)x=99;Q.set(k,x,y,z,ry)}Q.done()}
// ---------- 2D ----------
function titleS(a){if(a<=0)return;g.save();g.globalAlpha=a;txt('WHAT IF EVERYONE ON EARTH',W/2,190,60,{sw:15});txt('SNEEZED',W/2,315,150,{fill:'#9BFFB8',sw:28});txt('AT ONCE?!',W/2,450,110,{fill:YEL,sw:24});g.restore()}
function achoos(t,t0,n){g.save();for(let i=0;i<n;i++){const d=t-t0-i*0.06;if(d<0||d>1.6)continue;let px=W*(0.08+0.84*hash(i*3.7));const py=430+hash(i*5.1)*650;if(Math.abs(px-W/2)<200&&py>780)continue;const sc=backOut(clamp(d/0.18))*(1-seg(d,1.3,1.6));g.save();g.translate(px,py);g.rotate((hash(i)-0.5)*0.5);g.scale(sc,sc);txt('ACHOO!',0,0,30+hash(i*2)*36,{fill:['#9BFFB8',YEL,'#fff',CYAN][i%4],sw:8});g.restore()}g.restore()}
function bigCount(x,y,v,label,a=1){if(a<=0)return;g.save();g.globalAlpha=a;panel(x,y,940,230,'rgba(10,12,25,0.92)','#9BFFB8',40);txt(Math.round(v).toLocaleString('en-US'),x,y-18,104,{fill:'#9BFFB8',sw:16});txt(label,x,y+70,38,{fill:'#fff',stroke:0});g.restore()}
function calendar(x,y,s,yr,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,300,300,'#FFFFFF','#111',26);g.fillStyle=RED;rr(-150,-150,300,80,26);g.fill();txt('YEAR',0,-110,40,{fill:'#fff',stroke:0});txt(String(yr),0,40,yr>999?92:110,{fill:'#111',stroke:0});
  for(let i=0;i<3;i++){const f=((t*4+i/3)%1);g.save();g.globalAlpha=1-f;g.translate(80+f*160,-60-f*220);g.rotate(f*2);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=5;rr(-50,-50,100,100,10);g.fill();g.stroke();g.restore()}g.restore()}
// ---------- staging ----------
function sneezeState(tt){// burst at tt=0 and tt=2.25; windup 0.45 s before each
  for(const b of [-0.3,2.25]){const d=tt-b;if(d>=-0.45&&d<0)return {ph:'wind',k:seg(d,-0.45,0)};if(d>=0&&d<0.7)return {ph:'burst',k:seg(d,0,0.7)}}return {ph:'idle',k:0}}
function sneezePose(tt,o={}){const s=sneezeState(tt);
  if(s.ph==='wind')return {expr:'thinking',mouth:'o',mouthSize:0.6+0.5*s.k,wide:true,headPitch:-0.35*ease(s.k),armL:[0.5,0.4],armR:[0.5,-0.4],bendL:1.2,bendR:1.2,curlL:0.5,curlR:0.5,blink:s.k>0.7,...o};
  if(s.ph==='burst'){const f=Math.sin(Math.min(1,s.k/0.35)*PI*0.5)*(1-seg(s.k,0.5,1));return {expr:'panic',mouth:'o',mouthSize:1.5,blink:true,headPitch:0.42*f-0.05,armL:[0.7,0.6],armR:[0.7,-0.6],bendL:1.0,bendR:1.0,curlL:1,curlR:1,jump:0.03*f,...o}}
  return {expr:'confused',armL:[0.45,0.3],armR:[0.45,-0.3],bendL:1.3,bendR:1.3,curlL:0.6,curlR:0.6,...o}}
function sneezeMist(gm,tt,b,o,dir){const k=seg(tt-b,-0.02,2.4);mistAt(gm,o,dir,k,1.1,0.45,0.6)}
const OC0=[0.9,2.3,8.6],OC1=[0.6,2.2,7.6],OL=[0,1.45,-2.5];
function openShot(tt){putGuy(PZ.S,0,0,0,0.12);P(tt,sneezePose(tt,{look:0.1}));PZ.P.vis(true);PZ.puffs(tt,1);
  const m=headW(-0.12,0.32);sneezeMist(GM1,tt,-0.3,[m.x,m.y,m.z],[1.6,-0.2,2.2]);sneezeMist(GM2,tt,2.25,[m.x,m.y,m.z],[-1.6,-0.2,2.0]);
  if(tt<-0.3+0){mistAt(GM1,[m.x,m.y,m.z],[1.6,-0.2,2.2],-1);sneezeMist(GM2,tt,-0.3,[m.x,m.y,m.z],[1.6,-0.2,2.2])}
  PZ.shot(mix(OC0,OC1,ease(seg(tt<0?0:tt,0,CU.c1))),OL);
  const s=sneezeState(tt);if(s.ph==='burst'){const p=proj(V(m.x+0.2,m.y+0.2,m.z+0.6),PZ.cam);comic('ACHOO!',Math.min(W-220,p[0]+120),Math.max(620,p[1]-200),120,tt,tt-s.k*0.7,{life:0.7,rot:0.1,fill:'#9BFFB8'})}
  if(s.ph==='wind'){comic('AH... AH...',W*0.3,700,70,tt,tt-s.k*0.45,{life:0.4,rot:-0.08,fill:'#fff'})}}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);for(const m of [GM1,GM2,CM,RM])m.visible=false;PZ.P.vis(false);
  if(t<CU.c1){openShot(t);titleS(1-seg(t,CU.c1-0.25,CU.c1))}
  else if(t<CU.c2){const u=t-CU.c1;CT.mood('sunset');putGuy(CT.S,4.0,0.18,-3.7,0.35);
    // sneeze into the elbow at u=0.95
    const w=seg(u,0.5,0.95),b=seg(u,0.95,1.5);const cover=ease(w)*(1-seg(u,1.6,1.9));
    P(t,{expr:u<0.95?'thinking':u<1.6?'panic':'happy',blink:u>0.85&&u<1.5,mouth:'o',mouthSize:u<0.95?0.5+0.6*w:1.2,headPitch:u<0.95?-0.3*w:0.3*Math.sin(b*PI),
      armL:[0.4,0.3],bendL:1.2,curlL:0.6,armR:[lerp(0.4,1.25,cover),lerp(-0.3,0.55,cover)],bendR:lerp(1.2,2.1,cover),curlR:0.9,headYaw:0.1});
    const m=headW(-0.12,0.32);mistAt(CM,[m.x,m.y,m.z],[-0.9,-0.2,1.2],seg(u,0.95,2.0),0.8,0.35,0.35);
    CT.shot(mix([7.6,2.0,7.8],[7.0,2.3,6.6],ease(seg(u,0,1.95))),[3.9,2.4,-5]);flash(t,CU.c1,0.15);
    achoos(t,CU.c1+0.1,34);bigCount(W/2,300,lerp(0,8200000000,easeOut(seg(u,0.05,1.3))),'SNEEZES AT ONCE');
    comic('8 BILLION!',W*0.5,560,96,t,CU.c1+1.2,{life:0.8,rot:-0.06,fill:YEL})}
  else if(t<CU.c3){const u=t-CU.c2;putGuy(RP.S,-0.4,0,0.72,PI/2);const sn=seg(u,0.15,0.55),k=seg(u,0.55,2.2);
    P(t,{expr:u<0.55?'thinking':k<0.6?'shocked':'confused',mouth:'o',mouthSize:u<0.55?0.6+0.6*sn:1.3,blink:u>0.45&&u<0.9,headPitch:u<0.55?-0.3*sn:0.35*Math.sin(seg(u,0.55,1.0)*PI),
      armL:[0.6,0.5],armR:[0.6,-0.5],bendL:1.1,bendR:1.1,curlL:1,curlR:1,headYaw:k>0.5?0.3:0,look:0.4});
    const m=headW(-0.12,0.32);RM.visible=true;mistAt(RM,[m.x+0.2,m.y,m.z],[8.0,-0.7,0],k*0.999,1.4,0.9,0.7);
    RP.shot(mix([-5.6,3.4,1.7],[-5.2,3.6,1.6],ease(seg(u,0,2.4))),[3.5,0.2,0.6]);flash(t,CU.c2,0.15);
    for(const [mm,lab] of [[2,'2 M'],[4,'4 M'],[8,'8 M']]){const p=proj(V(mm,0.1,1.45),RP.cam);if(k>mm/8.4)txt(lab,p[0],p[1]+40,mm==8?64:44,{fill:mm==8?YEL:'#fff',sw:10})}
    const pc=proj(V(4,0.7,0.9),RP.cam);if(u<0.55)comic('AAH...',W*0.3,760,80,t,CU.c2+0.1,{life:0.5,fill:'#fff'});comic('ACHOO!',W*0.38,700,120,t,CU.c2+0.55,{life:0.8,rot:-0.1,fill:'#9BFFB8'});
    pill('UP TO 8 METERS',W/2,240,72,'#9BFFB8','#111',t,CU.c2+0.8,CU.c3);if(u>1.4)pill('≈ 26 FEET · 2 CARS',W/2,370,46,'#111',YEL,t,CU.c2+1.4,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(PZ.S,0,0,0,0.12);PZ.P.vis(true);PZ.puffs(t,1.6);
    P(t,{expr:u<0.9?'shocked':'confused',mouth:'o',mouthSize:0.7,reachR:L(-0.05,1.86,0.42),poleR:[-1,-0.4,0.3],curlR:0.6,armL:[0.4,0.3],bendL:1.3,curlL:0.6,headYaw:0.25*Math.sin(t*2),look:0.5*Math.sin(t*2)});
    const f=ease(seg(u,0.1,1.9));PZ.shot(mix([1.2,1.9,3.6],[6,34,26],f),mix([0,1.6,0],[0,0,-18],f),'linear-gradient(#2E2C6E 0%,#7A4C9A 40%,#C9A2C8 72%,#E6F2E6 100%)');flash(t,CU.c3,0.15);
    if(u<0.9)comic('EWW!',W*0.72,760,100,t,CU.c3+0.2,{life:0.7,rot:0.1,fill:'#9BFFB8'});
    pill('EVERY CROWD: MISTED',W/2,240,66,'#9BFFB8','#111',t,CU.c3+0.6,CU.c4);if(u>1.0){const p=proj(V(0,1.2,0),PZ.cam);txt('YOU',p[0],p[1]-70,48,{fill:YEL,sw:10})}}
  else if(t<CU.c5){const u=t-CU.c4;queue(t-CU.c4+0.35);putGuy(SG.S,0,0,0.25,-0.35);
    const say=((u+0.35)%1)<0.45;
    P(t,{expr:u<1.6?'happy':u<2.6?'determined':'thinking',mouth:say?'grin':'o',mouthSize:0.5,armL:[0.5,0.3],bendL:1.3,curlL:0.6,armR:[1.1+0.2*Math.sin(t*3),-0.9],bendR:0.5,curlR:0,twistR:0.4,headYaw:-0.25,look:-0.4});
    SG.shot(mix([2.4,2.3,9.0],[2.0,2.2,8.2],ease(seg(u,0,3.5))),[-0.8,1.3,0]);flash(t,CU.c4,0.15);
    const n=Math.floor(u+0.35);for(let i=0;i<=n;i++)comic('BLESS YOU!',W*(0.62+0.1*hash(i)),560+hash(i*3)*140,64,t,CU.c4+i-0.35+0.05,{life:0.6,rot:(hash(i)-0.5)*0.3,fill:YEL});
    g.save();panel(W/2,280,720,190,'rgba(10,12,25,0.92)',YEL,36);txt(String(Math.max(1,n))+' DOWN',W/2-40,262,80,{fill:YEL,sw:14});txt('1 PER SECOND',W/2,330,32,{fill:'#fff',stroke:0});g.restore();
    if(u>2.0)txt('8,200,000,000 TO GO...',W/2,450,46,{fill:'#fff',sw:10})}
  else if(t<CU.c6){const u=t-CU.c5;queue(t-CU.c4+0.35);putGuy(SG.S,0,0,0.25,0.45);const late=u>1.8;
    P(t,{expr:late?'shocked':'sleepy',blink:!late&&Math.sin(t*3)>-0.2,mouth:'o',mouthSize:late?1.3:0.4,wide:late,headPitch:late?-0.05:0.3+0.06*Math.sin(t*2),armL:[0.3,0.2],bendL:1.0,curlL:0.5,armR:[0.3,-0.2],bendR:1.0,curlR:0.5,headYaw:late?0.2:-0.2});
    SG.shot(mix([2.4,1.7,7.6],[2.7,1.9,8.4],ease(seg(u,0,2.4))),[-0.7,1.15,-0.4],'radial-gradient(circle at 40% 40%,#4A2E90,#120A2A 75%)');flash(t,CU.c5,0.15);
    const yr=Math.min(260,Math.floor(lerp(1,262,easeOut(seg(u,0.05,1.9)))));calendar(W*0.25,600,1.15*pop(t,CU.c5+0.05),yr,t);
    if(u>1.8)pill('250+ YEARS!',W/2,260,84,RED,'#fff',t,CU.c5+1.8,CU.c6);else pill('BLESS YOU × 8.2 BILLION',W/2,260,52,YEL,'#111',t,CU.c5+0.05,CU.c5+1.8);
    if(!late)comic('zzz',W*0.7,640,70,t,CU.c5+0.5,{life:1.2,fill:'#fff'});comic('WHAT?!',W*0.72,640,100,t,CU.c5+1.85,{life:0.6,rot:-0.1,fill:YEL})}
  else{openShot(t-TT);flash(t,CU.c6,0.15);titleS(seg(t,TT-0.4,TT-0.15))}
  vignette();captions(t)};
