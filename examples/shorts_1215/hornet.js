// ===== Is there a real bug as scary as the Hunger Games tracker jackers? (animals / pop culture, #hornet) =====
const TT=16.5;
const CU={c1:3.81,c2:5.87,c3:7.31,c4:10.13,c5:13.56,c6:15.16};
guy.outfit({snapback:1,capColor:0x2E7D32});
// ---------- original hornet model (+x = forward) ----------
function makeHornet(){const h=new THREE.Group();const Y=toon(0xF2B01E),K=toon(0x2A1A10),O=toon(0xF08A1A),Bn=toon(0x3B2414);
  part(h,SPH,O,[0.42,0,0],[0.14,0.15,0.16],[0,0,0],0.012);
  for(const s of [-1,1]){part(h,SPH,toon(0x3A1E0A),[0.47,0.05,s*0.1],[0.06,0.09,0.05],[0,0,0],0.004);part(h,new THREE.ConeGeometry(0.03,0.09,6),K,[0.56,-0.07,s*0.04],[1,1,1],[0,0,-PI/2-0.3],0.004);
    const an=part(h,cap(0.008,0.22),K,[0.52,0.2,s*0.06],[1,1,1],[s*0.3,0,-0.6],0);}
  part(h,SPH,Bn,[0.22,0,0],[0.17,0.15,0.15],[0,0,0],0.012);
  const ab=[[0.02,0.19,Y],[-0.12,0.19,K],[-0.24,0.175,Y],[-0.35,0.14,K],[-0.44,0.1,Y],[-0.51,0.06,K]];
  for(const [x,r2,m] of ab)part(h,SPH,m,[x,-0.03,0],[r2*0.95,r2*0.92,r2*0.92],[0,0,0],0.01);
  part(h,new THREE.ConeGeometry(0.018,0.12,6),K,[-0.6,-0.04,0],[1,1,1],[0,0,PI/2],0);
  for(const s of [-1,1])for(let i=0;i<3;i++){const lg=new THREE.Group();lg.position.set(0.3-i*0.08,-0.1,s*0.08);h.add(lg);part(lg,cap(0.012,0.18),Bn,[0,-0.06,s*0.07],[1,1,1],[s*0.9,0,(i-1)*0.4],0);part(lg,cap(0.01,0.16),O,[0,-0.2,s*0.14],[1,1,1],[-s*0.3,0,(i-1)*0.3],0)}
  const WM=new THREE.MeshBasicMaterial({color:0xDDEBFF,transparent:true,opacity:0.5,side:THREE.DoubleSide,depthWrite:false});const wings=[];
  for(const s of [-1,1])for(const [dx,sz] of [[0,1],[-0.08,0.7]]){const p=new THREE.Group();p.position.set(0.22+dx,0.13,s*0.05);h.add(p);part(p,SPH,WM,[-0.12*sz,0.0,s*0.22*sz],[0.13*sz,0.004,0.24*sz],[0,0.35*s,0],0);p.userData.s=s;wings.push(p)}
  return {g:h,flap(t){for(const p of wings)p.rotation.x=p.userData.s*(0.25+0.55*Math.sin(t*95))}}}
const HN=makeHornet();
const SW=[...Array(5)].map(()=>makeHornet());
// ---------- meadow at dusk with a beehive ----------
const MD=(()=>{const S=new THREE.Scene();const o={S};S.add(new THREE.HemisphereLight(0xFFE6C8,0x5A6A3A,1.45));const dl=new THREE.DirectionalLight(0xFFD2A0,2.0);dl.position.set(-4,5,5);S.add(dl);
  part(S,new THREE.PlaneGeometry(120,120),toon(0x6FAE48),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<70;i++){const x=(hash(i*3.1)-0.5)*22,z=(hash(i*7.3)-0.5)*16-2;if(Math.abs(x)<1.2&&Math.abs(z)<1.2)continue;part(S,SPH,toon([0xFF6FA8,0xFFFFFF,0xFFD23F,0xB59CFF][i%4]),[x,0.06,z],[0.07,0.05,0.07],[0,0,0],0.004)}
  for(let i=0;i<16;i++){const a=i/16*PI*2,R=11+hash(i)*5;const x=Math.cos(a)*R,z=Math.sin(a)*R-4;if(z>4)continue;const tr=new THREE.Group();tr.position.set(x,0,z);S.add(tr);part(tr,cap(0.2,2),toon(0x6B4A2E),[0,1,0]);part(tr,SPH,toon(i%2?0x3F7F3C:0x4E9444),[0,2.8,0],[1.4,1.6,1.4],[0,0,0],0.015)}
  const hv=new THREE.Group();hv.position.set(2.6,0,-1.6);S.add(hv);o.hive=hv;part(hv,new THREE.BoxGeometry(1.3,0.25,1.1),toon(0x8A6A48),[0,0.12,0],[1,1,1],[0,0,0],0.012);
  for(let k=0;k<3;k++)part(hv,new THREE.BoxGeometry(1.1,0.48,0.9),toon(k%2?0xF4EBD9:0xFFF6E2),[0,0.5+k*0.5,0],[1,1,1],[0,0,0],0.012);
  part(hv,new THREE.BoxGeometry(1.25,0.1,1.05),toon(0xC94A3A),[0,1.79,0],[1,1,1],[0,0,0],0.012);part(hv,new THREE.BoxGeometry(0.5,0.06,0.04),basic(0x1A1208),[0,0.3,0.46],[1,1,1],[0,0,0],0);
  o.bees=[];for(let i=0;i<26;i++){const b=new THREE.Group();S.add(b);part(b,SPH,toon(0xF2C230),[0,0,0],[0.05,0.04,0.04],[0,0,0],0.004);part(b,SPH,toon(0x2A1A10),[-0.03,0,0],[0.03,0.035,0.035],[0,0,0],0);o.bees.push(b)}
  // clothesline with a beekeeper suit (S4)
  const cl=new THREE.Group();cl.position.set(-2.2,0,-1.0);S.add(cl);o.line=cl;const PO=toon(0x8A6A48),WH=toon(0xF7F7F2);
  for(const x of [-1.2,1.2])part(cl,cap(0.05,2.3),PO,[x,1.15,0]);part(cl,cap(0.012,2.4),toon(0xDDDDDD),[0,2.25,0],[1,1,1],[0,0,PI/2],0);
  part(cl,new THREE.BoxGeometry(0.8,0.95,0.3),WH,[0,1.55,0],[1,1,1],[0,0,0],0.012);for(const s of [-1,1])part(cl,cap(0.11,0.6),WH,[s*0.52,1.6,0],[1,1,1],[0,0,s*0.35],0.01);
  for(const s of [-1,1])part(cl,cap(0.12,0.5),WH,[s*0.2,0.85,0],[1,1,1],[0,0,0],0.01);part(cl,new THREE.CylinderGeometry(0.34,0.34,0.04,24),WH,[0,2.42,0],[1,1,1],[0,0,0],0.008);
  part(cl,new THREE.CylinderGeometry(0.22,0.22,0.36,20,1,true),new THREE.MeshToonMaterial({color:0x333333,transparent:true,opacity:0.55,side:THREE.DoubleSide,gradientMap:GM}),[0,2.2,0],[1,1,1],[0,0,0],0);
  part(cl,new THREE.BoxGeometry(0.05,0.12,0.02),toon(0xBBBBBB),[0,2.3,0],[1,1,1],[0,0,0],0);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#2B1D5C 0%,#8A3F7A 38%,#F08A5A 70%,#FFD08A 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
function showMD(o={}){MD.hive.visible=o.hive!==false;MD.line.visible=!!o.line;for(const b of MD.bees)b.visible=!!o.bees;for(const s of SW)s.g.visible=false}
function placeH(h,sc,p,ry,s,t,rz=0){if(h.g.parent!==sc)sc.add(h.g);h.g.visible=true;h.g.position.set(...p);h.g.rotation.set(0,ry,rz);h.g.scale.setScalar(s);h.flap(t)}
// ---------- specimen stage ----------
const ST=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.CylinderGeometry(1.4,1.5,0.3,40),toon(0x2B2F4A),[0.7,0.15,0],[1,1,1],[0,0,0],0.012);part(S,new THREE.PlaneGeometry(40,40),toon(0x1C1F33),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,100);o.shot=(p,l,bgk)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- macro table with ruler (1 unit = 2 in) ----------
const TB=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(80,80),toon(0xB9824C),[0,0,0],[1,1,1],[-PI/2,0,0],0);for(let i=-10;i<=10;i++)part(S,new THREE.PlaneGeometry(0.02,20),toon(0x9C6A3A),[i*0.35,0.002,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.BoxGeometry(1.2,0.03,0.22),toon(0xF6D77A),[0.05,0.015,0.0],[1,1,1],[0,0,0],0.006);for(let i=0;i<=16;i++)part(S,new THREE.BoxGeometry(0.008,0.005,i%8==0?0.12:i%4==0?0.08:0.05),basic(0x222222),[-0.45+i*0.0625,0.032,-0.11+(i%8==0?0.06:i%4==0?0.04:0.025)],[1,1,1],[0,0,0],0);
  const bee=new THREE.Group();bee.position.set(-0.25,0.06,0.38);S.add(bee);o.bee=bee;part(bee,SPH,toon(0xF2C230),[0.04,0,0],[0.09,0.065,0.065],[0,0,0],0.004);part(bee,SPH,toon(0x2A1A10),[-0.04,0,0],[0.06,0.06,0.06],[0,0,0],0.004);part(bee,SPH,toon(0x3B2414),[0.12,0.01,0],[0.045,0.045,0.045],[0,0,0],0.003);
  for(const s2 of [-1,1])part(bee,SPH,new THREE.MeshBasicMaterial({color:0xDDEBFF,transparent:true,opacity:0.5,depthWrite:false}),[0.02,0.06,s2*0.06],[0.06,0.004,0.035],[0,0,0],0);
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.01,60);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('radial-gradient(circle at 50% 40%,#6B4A2E,#2A1A0E 80%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function rulerPanel(x,y,k){g.save();panel(x,y,940,330,'rgba(10,12,25,0.92)',ORG,34);const x0=x-400,len=760*clamp(k);
  g.fillStyle='#F6D77A';rr(x0,y-120,760,70,10);g.fill();g.strokeStyle='#111';g.lineWidth=5;g.stroke();for(let i=0;i<=16;i++){const xx=x0+i*47.5;g.beginPath();g.moveTo(xx,y-120);g.lineTo(xx,y-120+(i%8==0?50:i%4==0?36:22));g.stroke()}
  txt('0',x0,y-28,30,{stroke:0});txt('1 IN',x0+380,y-28,30,{stroke:0});txt('2 IN',x0+760,y-28,30,{stroke:0});
  g.fillStyle=ORG;rr(x0,y+20,len,46,23);g.fill();txt('GIANT HORNET  ~5 CM',x-380,y+43,30,{stroke:0,fill:'#111',align:'left'});
  g.fillStyle=YEL;rr(x0,y+86,Math.min(len,240),46,23);g.fill();txt('HONEYBEE',x0+16,y+109,26,{stroke:0,fill:'#111',align:'left'});g.restore()}
function stingPanel(x,y,k,t){g.save();g.beginPath();g.arc(x,y,230,0,7);g.fillStyle='#F7F7F2';g.fill();g.save();g.clip();g.strokeStyle='#D9D9CF';g.lineWidth=4;for(let i=-12;i<12;i++){g.beginPath();g.moveTo(x+i*24,y-240);g.lineTo(x+i*24+60,y+240);g.stroke();g.beginPath();g.moveTo(x-240,y+i*24);g.lineTo(x+240,y+i*24-40);g.stroke()}
  g.fillStyle='rgba(0,0,0,0.12)';g.fillRect(x-20,y-240,40,480);const sx=lerp(x-330,x+60,ease(k));g.translate(sx,y);
  g.fillStyle='#2A1A10';g.beginPath();g.moveTo(0,-10);g.lineTo(130,0);g.lineTo(0,10);g.fill();for(let i=0;i<4;i++){g.fillStyle=i%2?'#2A1A10':'#F2B01E';g.beginPath();g.ellipse(-60-i*70,0,60,70-i*6,0,0,7);g.fill()}g.restore();
  g.lineWidth=12;g.strokeStyle='#111';g.beginPath();g.arc(x,y,230,0,7);g.stroke();g.lineWidth=6;g.strokeStyle=ORG;g.beginPath();g.arc(x,y,238,0,7);g.stroke();
  txt('BEEKEEPER SUIT',x,y+290,44,{fill:'#fff',sw:10});g.restore()}
function hiveHUD(x,y,k){g.save();panel(x,y,880,210,'rgba(10,12,25,0.92)',RED,34);const n=Math.round(lerp(30000,0,clamp(k)));txt(n.toLocaleString('en-US')+' BEES',x-110,y-10,74,{fill:n>0?YEL:RED,sw:14});
  clockFace(x+320,y,72,Math.floor(k*3),(k*180)%60);txt('IN HOURS',x-110,y+68,34,{fill:'#fff',stroke:0});g.restore()}
function titleH(a){if(a<=0)return;g.save();g.globalAlpha=a;txt('A REAL BUG AS SCARY AS',W/2,190,66,{sw:15});txt('TRACKER',W/2,300,120,{fill:YEL,sw:24});txt('JACKERS?!',W/2,430,120,{fill:YEL,sw:24});g.restore()}
// ---------- staging ----------
const OC0=[0.7,1.2,7.6],OC1=[0.8,1.25,7.2],OL=[0.2,1.55,0];
function openShot(tt){showMD();putGuy(MD.S,-0.2,0,0,0.25);holder.rotation.x=-0.06;
  P(tt,{expr:'scared',wide:true,reachL:L(0.12,1.62,0.55),reachR:L(-0.52,1.62,0.45),poleL:[1,-0.4,-0.2],poleR:[-1,-0.4,-0.2],curlL:0.2,curlR:0.2,legR:[-0.25,0.15,0],headPitch:-0.18,lookY:0.6,look:0.5,jump:0.01*Math.sin(tt*14)});
  placeH(HN,MD.S,[0.75+0.05*Math.sin(tt*2.3),1.95+0.05*Math.sin(tt*7),2.4],-2.4+0.08*Math.sin(tt*1.7),1.0,tt,0.12);
  P(tt,{expr:'scared',wide:true,reachL:L(0.12,1.62,0.55),reachR:L(-0.52,1.62,0.45),poleL:[1,-0.4,-0.2],poleR:[-1,-0.4,-0.2],curlL:0.2,curlR:0.2,legR:[-0.25,0.15,0],headPitch:-0.18,lookY:0.6,look:0.5,jump:0.01*Math.sin(tt*14)});
  MD.shot(mix(OC0,OC1,ease(seg(tt+TT,0,CU.c1))),OL);
  if(((tt+40)*2.2)%1<0.5)comic('BZZZ',W*0.8,1180,70,tt+40,Math.floor((tt+40)*2.2)/2.2,{life:0.45,rot:0.12,fill:YEL})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);HN.g.visible=true;
  if(t<CU.c1){openShot(t);
    titleH(1-seg(t,CU.c1-0.25,CU.c1));
    comic('NOPE NOPE',W*0.27,1150,70,t,1.2,{life:1.2,rot:-0.1,fill:'#fff'})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(ST.S,-1.0,0,0.5,0.55);P(t,{expr:u<0.8?'shocked':'scared',wide:true,mouth:'o',armL:[0.9,0.4],armR:[0.6,-0.2],bendL:1.6,bendR:1.0,curlL:0.5,headYaw:0.25,look:0.6,lookY:0.2,jump:0.12*Math.max(0,Math.sin(u*8))*(1-seg(u,0,0.5))});
    placeH(HN,ST.S,[0.7,1.5+0.04*Math.sin(t*6),0],0.5+u*0.35,1.25,t,0);
    ST.shot(mix([-0.2,1.9,9.6],[-0.25,1.7,8.8],ease(seg(u,0,2.1))),[-0.2,1.3,0],'radial-gradient(circle at 60% 40%,#3B2A12,#0D0A06 75%)');flash(t,CU.c1,0.15);
    pill('NORTHERN GIANT HORNET',W/2,230,64,ORG,'#111',t,CU.c1+0.05,CU.c2);if(u>0.9)pill('"MURDER HORNET"',W/2,360,46,'#111',RED,t,CU.c1+0.9,CU.c2);
    comic('GULP',W*0.22,1100,70,t,CU.c1+1.1,{life:0.8,fill:'#fff'})}
  else if(t<CU.c3){const u=t-CU.c2;placeH(HN,TB.S,[0.05,0.2+0.01*Math.sin(t*5),-0.02],0.0+0.05*Math.sin(t*2),0.86,t*0.3,0);TB.bee.rotation.y=0.3+0.1*Math.sin(t*3);
    TB.shot(mix([0.35,1.9,3.9],[0.25,1.6,3.4],ease(seg(u,0,1.44))),[0.05,0.1,0.15]);flash(t,CU.c2,0.15);
    pill('2 INCHES LONG',W/2,220,74,ORG,'#111',t,CU.c2+0.05,CU.c3);const ph=proj(V(0.05,0.55,-0.02),TB.cam),pb=proj(V(-0.25,0.2,0.38),TB.cam);
    comic('~5 CM!',ph[0],ph[1]-40,84,t,CU.c2+0.35,{life:1.2,rot:-0.06,fill:ORG});if(u>0.6)pill('HONEYBEE',pb[0],pb[1]+110,40,YEL,'#111',t,CU.c2+0.6,CU.c3);
    const pg=proj(V(0.9,0.6,-0.6),TB.cam);if(u>0.25){g.save();g.translate(Math.min(W-160,pg[0]),Math.max(560,pg[1]));g.scale(pop(t,CU.c2+0.25),pop(t,CU.c2+0.25));panel(0,0,240,90,'rgba(10,12,25,0.9)',RED,30);txt('YIKES',0,2,46,{fill:RED,stroke:0});g.restore()}}
  else if(t<CU.c4){const u=t-CU.c3;showMD({hive:false,line:true});putGuy(MD.S,-0.5,0,0.6,-0.7);
    P(t,{expr:u<1.2?'shocked':'scared',wide:true,mouth:'o',reachL:L(-0.55,1.62,1.05),reachR:L(-0.85,1.62,0.85),poleL:[1,-0.5,0],poleR:[-1,-0.5,0],curlL:0.2,curlR:0.2,headYaw:0.4,look:0.5});
    const k=ease(seg(u,0.3,1.4));placeH(HN,MD.S,[lerp(0.6,-1.85,k),1.85+0.03*Math.sin(t*8),lerp(1.4,-0.52,k)],-2.3,0.6,t,-0.2*k);
    MD.shot(mix([-0.6,1.9,7.0],[-0.8,1.9,6.4],ease(seg(u,0,2.8))),[-1.4,1.5,-0.4]);flash(t,CU.c3,0.15);
    if(u>1.2)stingPanel(W*0.5,500,seg(u,1.25,1.9),t);else pill('ITS STINGER...',W/2,230,64,'#fff','#111',t,CU.c3+0.05,CU.c3+1.2);
    comic('POKE!',W*0.75,770,100,t,CU.c3+1.85,{life:0.8,rot:0.12,fill:RED});if(u>2.0)pill('GOES RIGHT THROUGH',W/2,940,52,RED,'#fff',t,CU.c3+2.0,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;const k=seg(u,0.6,3.0);showMD({bees:true});putGuy(MD.S,0.25,0,1.0,1.1);
    P(t,{expr:u<1.6?'scared':'sad',reachL:L(0.7,1.55,1.35),reachR:L(0.55,1.55,0.75),curlL:0.5,curlR:0.5,headYaw:-0.2,look:-0.3,lookY:-0.1});
    holder.updateMatrixWorld(true);
    SW.forEach((s,i)=>{const a=t*1.6+i/5*PI*2,R=1.1+0.2*Math.sin(t*2+i);placeH(s,MD.S,[2.6+Math.cos(a)*R,1.3+0.4*Math.sin(t*3+i)+0.2*i,-1.6+Math.sin(a)*R],-a,0.42,t+i*0.1,0)});
    MD.bees.forEach((b,i)=>{const alive=hash(i*3.7)>k;b.visible=alive;const a=t*(2+hash(i))+i;b.position.set(2.6+Math.cos(a)*(0.5+hash(i*2)*0.5),0.9+hash(i*5)*1.1+0.08*Math.sin(t*9+i),-1.6+Math.sin(a)*(0.5+hash(i*2)*0.5)+0.6);b.rotation.y=-a});
    MD.shot(mix([0.4,2.4,8.6],[0.7,2.1,7.8],ease(seg(u,0,3.4))),[1.3,1.3,-0.8]);flash(t,CU.c4,0.15);
    hiveHUD(W/2,300,k);if(u<0.9)pill('A SMALL GANG...',W/2,520,56,RED,'#fff',t,CU.c4+0.05,CU.c4+0.9);
    for(let i=0;i<6;i++){const tp=CU.c4+0.8+i*0.4;const p=proj(V(2.6+Math.cos(i*2)*0.6,1.2+0.2*i,-1.0),MD.cam);comic('POOF',p[0],p[1],44,t,tp,{life:0.4,fill:'#fff'})}
    comic('NOOO!',W*0.25,1150,86,t,CU.c4+2.3,{life:0.9,rot:-0.1,fill:RED})}
  else if(t<CU.c6){const u=t-CU.c5;showMD({hive:false});const x=lerp(-2.2,2.6,u/1.6);putGuy(MD.S,x,0,0.6,PI/2);
    const hit=[0.45,1.25];let jp=0;for(const h of hit)jp+=0.35*Math.max(0,Math.sin(clamp((u-h)/0.3)*PI));
    P(t,{...run(t),expr:'panic',wide:true,mouth:'o',mouthSize:1.3,jump:0.1*Math.abs(Math.cos(t*12))+jp,curlL:1,curlR:1,headYaw:-0.35,look:-0.6});
    placeH(HN,MD.S,[x-0.8+0.1*Math.sin(t*9),1.05+0.08*Math.sin(t*11),0.6],0,0.75,t,0.2);
    MD.shot([x-0.1,1.6,7.4],[x-0.4,1.2,0.4]);flash(t,CU.c5,0.15);
    comic('OUCH!',W*0.62,700,110,t,CU.c5+0.45,{life:0.7,rot:0.1,fill:RED});comic('OUCH!!',W*0.4,620,130,t,CU.c5+1.25,{life:0.5,rot:-0.1,fill:YEL});
    pill('STINGS AGAIN AND AGAIN',W/2,230,58,YEL,'#111',t,CU.c5+0.05,CU.c6)}
  else{openShot(t-TT);flash(t,CU.c6,0.15);titleH(seg(t,TT-0.75,TT-0.45))}
  vignette();captions(t)};
