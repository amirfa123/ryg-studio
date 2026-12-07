// ===== Is it possible to fit every person on Earth inside one city? (crazy what-if, everyone family) =====
const TT=19.2;
const CU={c1:3.95,c2:6.8,c3:9.25,c4:12.1,c5:14.4,c6:17.6};
guy.outfit({snapforward:1,capColor:0xFF7A2B});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const SKY='linear-gradient(#3E9BFF 0%,#8FD2FF 55%,#E6F7FF 100%)',SPACE='radial-gradient(circle at 50% 45%,#1E2766,#06071C 75%)';
// ---------- world: ground + city + crowd field ----------
const WD=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(700,700),toon(0x6CC24A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  // plaza
  part(S,new THREE.CircleGeometry(4.2,40),toon(0xE9DCC2),[0,0.01,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(4,80),toon(0x4A4A5A),[0,0.008,-44],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(120,4),toon(0x4A4A5A),[0,0.008,-6.5],[1,1,1],[-PI/2,0,0],0);
  const pal=[0xFF8FB1,0x7FE0D6,0xFFD27F,0xB59CFF,0xFFB38A,0x8FD0FF];
  o.city=new THREE.Group();S.add(o.city);let i=0;
  for(let gx=-5;gx<=5;gx++)for(let gz=1;gz<=6;gz++){if(Math.abs(gx)<1)continue;const w=3+hash(i*3.3)*1.6,h=4+hash(i*7.7)*12*(1-Math.abs(gx)/8),d=3+hash(i*5.1)*1.4;const tx=winTex(i);tx.repeat.set(Math.max(1,Math.round(w/2.2)),Math.max(1,Math.round(h/3.2)));
    part(o.city,new THREE.BoxGeometry(w,h,d),tmat(pal[i%6],tx),[gx*6,h/2,-8.5-gz*6.2],[1,1,1],[0,0,0],0.02);i++}
  for(let k=0;k<10;k++){const x=(k%2?1:-1)*(5+k*0.4),z=-1.5-k*0.9;const tr=new THREE.Group();tr.position.set(x,0,z);o.city.add(tr);part(tr,cap(0.12,0.9),toon(0x8A5A32),[0,0.55,0]);part(tr,SPH,toon(0x2E9E5B),[0,1.45,0],[0.7,0.8,0.7],[0,0,0],0.01)}
  // bench + lamp in plaza
  part(o.city,new THREE.BoxGeometry(1.8,0.12,0.5),toon(0x8C5E36),[-2.6,0.5,-1.8],[1,1,1],[0,0.5,0],0.01);
  // crowd carpet (instanced bean people)
  const sx=0.6,NX=110,NZ=100;const N=NX*NZ;o.N=N;
  const bodyG=new THREE.CapsuleGeometry(0.2,0.6,4,8);bodyG.translate(0,0.6,0);const headG=new THREE.SphereGeometry(0.17,10,8);headG.translate(0,1.32,0);
  o.cb=new THREE.InstancedMesh(bodyG,toon(0xffffff),N);o.ch=new THREE.InstancedMesh(headG,toon(0xffffff),N);S.add(o.cb,o.ch);
  const cols=[0xFF5E8A,0x3FA8FF,0x5BE37A,0xFFB13D,0xB59CFF,0xFF7A2B,0x2FD0C0,0xF2F2F2],skins=[0xF1C27D,0xC68C5A,0x8D5524,0xFFDBAC,0xE0AC69];
  const m=new THREE.Matrix4(),c=new THREE.Color();o.base=[];
  for(let a=0;a<NX;a++)for(let b=0;b<NZ;b++){const k=a*NZ+b;const x=(a-NX/2)*sx+(hash(k*1.3)-0.5)*0.12,z=-2.2-b*sx+(hash(k*2.9)-0.5)*0.12;o.base.push([x,z,hash(k*4.4)]);
    m.makeTranslation(x,0,z);o.cb.setMatrixAt(k,m);o.ch.setMatrixAt(k,m);o.cb.setColorAt(k,c.set(cols[Math.floor(hash(k*7.1)*8)]));o.ch.setColorAt(k,c.set(skins[Math.floor(hash(k*3.7)*5)]))}
  o.crowd=(on,t=0,hop=0)=>{o.cb.visible=o.ch.visible=on;if(!on)return;if(hop>0){for(let k=0;k<N;k++){const [x,z,p]=o.base[k];m.makeTranslation(x,hop*Math.max(0,Math.sin(t*9+p*20))*0.25,z);o.cb.setMatrixAt(k,m);o.ch.setMatrixAt(k,m)}o.cb.instanceMatrix.needsUpdate=o.ch.instanceMatrix.needsUpdate=true;o.hopped=1}
    else if(o.hopped){for(let k=0;k<N;k++){const [x,z]=o.base[k];m.makeTranslation(x,0,z);o.cb.setMatrixAt(k,m);o.ch.setMatrixAt(k,m)}o.cb.instanceMatrix.needsUpdate=o.ch.instanceMatrix.needsUpdate=true;o.hopped=0}};
  o.crate=part(S,new THREE.BoxGeometry(1.4,0.6,1.2),toon(0xC9A27A),[0,0.3,0.6],[1,1,1],[0,0,0],0.015);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,900);o.shot=(p,l,fov=32)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
// ---------- 1 m² square scene ----------
const SQ=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(60,60),toon(0x3B3F5C),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=-10;i<=10;i++){part(S,new THREE.PlaneGeometry(0.02,20),basic(0x50557A),[i,0.004,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(20,0.02),basic(0x50557A),[0,0.004,i],[1,1,1],[-PI/2,0,0],0)}
  const gl=basic(0xFFD23F);for(const [x,z,w,d] of [[0,-0.5,1.06,0.06],[0,0.5,1.06,0.06],[-0.5,0,0.06,1.06],[0.5,0,0.06,1.06]])part(S,new THREE.BoxGeometry(w,0.03,d),gl,[x-1.0,0.016,z],[1,1,1],[0,0,0],0);
  const cols=[0xFF5E8A,0x3FA8FF,0x5BE37A,0xB59CFF],skins=[0xF1C27D,0x8D5524,0xFFDBAC,0xC68C5A];o.pp=[];
  [[-0.25,-0.25],[0.25,-0.25],[-0.25,0.25],[0.25,0.25]].forEach(([x,z],i)=>{const p=new THREE.Group();S.add(p);p.userData.home=[x-1.0,z];
    part(p,cap(0.2,0.6),toon(cols[i]),[0,0.6,0],[1,1,1],[0,0,0],0.01);const hd=new THREE.Group();hd.position.y=1.32;p.add(hd);part(hd,SPH,toon(skins[i]),[0,0,0],[0.17,0.17,0.17],[0,0,0],0.008);
    for(const s of [-1,1]){part(hd,SPH,basic(0xffffff),[s*0.06,0.02,0.15],[0.035,0.04,0.02],[0,0,0],0);part(hd,SPH,basic(0x111111),[s*0.06,0.02,0.165],[0.018,0.02,0.01],[0,0,0],0)}
    part(hd,SPH,basic(0x7A2E28),[0,-0.07,0.155],[0.035,0.03,0.02],[0,0,0],0);o.pp.push(p)});
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,200);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
// ---------- planet scene ----------
const ES=(()=>{const S=new THREE.Scene();const h=new THREE.HemisphereLight(0xEAF2FF,0x3A3060,1.4),d=new THREE.DirectionalLight(0xFFF2D8,2.4);d.position.set(4,6,8);S.add(h,d);const o={S};
  const et=canvasTex(1024,512);{const c=et.ctx;c.fillStyle='#2E86DE';c.fillRect(0,0,1024,512);for(let i=0;i<26;i++){c.fillStyle=i%3?'#4FB860':'#6CC24A';c.beginPath();const x=hash(i*3.1)*1024,y=80+hash(i*7.3)*350;for(let k=0;k<12;k++){const a=k/12*PI*2,rr2=40+hash(i*11+k)*70;c.lineTo(x+Math.cos(a)*rr2*1.4,y+Math.sin(a)*rr2)}c.fill()}
    for(let i=0;i<220;i++){c.fillStyle='rgba(255,226,120,0.9)';c.beginPath();c.arc(hash(i*1.9)*1024,90+hash(i*6.1)*330,2+hash(i)*3,0,7);c.fill()}c.fillStyle='#F4F8FF';c.fillRect(0,0,1024,34);c.fillRect(0,478,1024,34);et.tx.needsUpdate=true}
  o.E=new THREE.Group();S.add(o.E);o.E.position.y=-3;part(o.E,new THREE.SphereGeometry(3,64,40),tmat(0xffffff,et.tx),[0,0,0],[1,1,1],[0,0,0],0.03);
  part(o.E,new THREE.SphereGeometry(3.25,48,32),new THREE.MeshBasicMaterial({color:0x8FD8FF,transparent:true,opacity:0.18,depthWrite:false}),[0,0,0],[1,1,1],[0,0,0],0);
  const sg=new THREE.BufferGeometry();const sp=[];for(let i=0;i<500;i++){const u=hash(i*1.7)*2-1,a=hash(i*3.9)*PI*2,R=90;sp.push(Math.sqrt(1-u*u)*Math.cos(a)*R,u*R,Math.sqrt(1-u*u)*Math.sin(a)*R)}sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));S.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:0.35})));
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,300);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
// ---------- bathroom line scene ----------
const BL=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(400,400),toon(0x7ACB52),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(2.2,400),toon(0xD9C49A),[0.2,0.006,-198],[1,1,1],[-PI/2,0,0],0);
  const N=420;const bodyG=new THREE.CapsuleGeometry(0.2,0.6,4,8);bodyG.translate(0,0.6,0);const headG=new THREE.SphereGeometry(0.17,10,8);headG.translate(0,1.32,0);
  o.b=new THREE.InstancedMesh(bodyG,toon(0xffffff),N);o.h=new THREE.InstancedMesh(headG,toon(0xffffff),N);S.add(o.b,o.h);
  const cols=[0xFF5E8A,0x3FA8FF,0x5BE37A,0xFFB13D,0xB59CFF,0xFF7A2B,0x2FD0C0],skins=[0xF1C27D,0xC68C5A,0x8D5524,0xFFDBAC,0xE0AC69];const m=new THREE.Matrix4(),c=new THREE.Color();o.L=[];
  for(let k=0;k<N;k++){const z=-1.4-k*0.62,x=0.2+0.35*Math.sin(k*0.07)+(hash(k)-0.5)*0.1;o.L.push([x,z,hash(k*2.2)]);m.makeTranslation(x,0,z);o.b.setMatrixAt(k,m);o.h.setMatrixAt(k,m);o.b.setColorAt(k,c.set(cols[k%7]));o.h.setColorAt(k,c.set(skins[Math.floor(hash(k*3.1)*5)]))}
  o.wiggle=(t)=>{for(let k=0;k<N;k++){const [x,z,p]=o.L[k];m.makeTranslation(x+0.04*Math.sin(t*5+p*30),0,z);o.b.setMatrixAt(k,m);o.h.setMatrixAt(k,m)}o.b.instanceMatrix.needsUpdate=o.h.instanceMatrix.needsUpdate=true};
  // signpost
  const sg=new THREE.Group();sg.position.set(-1.0,0,-3.2);S.add(sg);part(sg,cap(0.06,2.2),toon(0x8A5A32),[0,1.1,0]);const st=canvasTex(512,160);{const c2=st.ctx;c2.fillStyle='#2F7BFF';c2.fillRect(0,0,512,160);c2.strokeStyle='#fff';c2.lineWidth=10;c2.strokeRect(8,8,496,144);c2.fillStyle='#fff';c2.font='900 64px Inter';c2.textAlign='center';c2.textBaseline='middle';c2.fillText('RESTROOM',230,82);c2.beginPath();c2.moveTo(430,50);c2.lineTo(490,80);c2.lineTo(430,110);c2.fill();st.tx.needsUpdate=true}
  part(sg,new THREE.BoxGeometry(1.6,0.5,0.06),toon(0x2F7BFF),[0,2.0,0],[1,1,1],[0,0,0],0);part(sg,new THREE.PlaneGeometry(1.56,0.48),new THREE.MeshBasicMaterial({map:st.tx}),[0,2.0,0.035],[1,1,1],[0,0,0],0);sg.rotation.y=0.35;
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,500);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function blobShape(x,y,s,col,lab,sub){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=10;g.beginPath();for(let k=0;k<=40;k++){const a=k/40*PI*2,rr2=150*(1+0.12*Math.sin(a*3+1)+0.07*Math.sin(a*5));g.lineTo(Math.cos(a)*rr2*1.05,Math.sin(a)*rr2)}g.closePath();g.fill();g.stroke();
  txt(lab,0,-20,44,{fill:'#fff',sw:10});txt(sub,0,40,52,{fill:YEL,sw:11});g.restore()}
function crowdSquare(x,y,s,lab,sub){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FF7A2B';g.strokeStyle='#111';g.lineWidth=10;g.fillRect(-140,-140,280,280);g.strokeRect(-140,-140,280,280);
  for(let i=0;i<14;i++)for(let j=0;j<14;j++){g.fillStyle=['#FFE0B0','#8D5524','#F1C27D','#C68C5A'][(i*3+j)%4];g.beginPath();g.arc(-130+i*20,-130+j*20,6,0,7);g.fill()}
  txt(lab,0,-20,44,{fill:'#fff',sw:10});txt(sub,0,40,52,{fill:YEL,sw:11});g.restore()}
// ---------- shots ----------
const O0=[2.2,2.3,7.4],OL=[0,1.75,0];
function openShot(tt){WD.crowd(false);WD.crate.visible=false;WD.city.visible=true;setBG(SKY);putGuy(WD.S,0,0,0,0.25);
  P(tt,{expr:tt<1.6?'thinking':'confused',reachR:[-0.12,1.95,0.32],poleR:[-1,-0.5,0],curlR:0.6,armL:[0.35,0.2],bendL:0.9,headPitch:-0.05,headYaw:0.18*Math.sin(tt*1.2),headRoll:0.05*Math.sin(tt*0.9)});
  WD.shot(mix(O0,[2.6,2.5,8.6],ease(seg(tt,0,CU.c1))),OL)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('CAN ALL 8 BILLION',W/2,190,80,{sw:16});txt('PEOPLE FIT IN',W/2,300,96,{fill:YEL,sw:20});txt('ONE CITY?',W/2,420,130,{fill:CYAN,sw:26});g.restore();
    comic('HMM...',W*0.78,640,84,t,1.3,{life:1.1,rot:0.1,fill:'#fff'})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(ES.S,0,0,0,0.3,0.55);ES.E.rotation.y=u*0.25;setBG(SPACE);
    P(t,{expr:u<1.2?'excited':'shocked',armL:[2.5,0.4],armR:[2.5,-0.4],bendL:0.5,bendR:0.5,curlL:0,curlR:0,jump:0.25*Math.abs(Math.sin(u*5))});
    ES.shot(mix([1.2,1.6,5.0],[2.5,2.0,15.5],easeOut(seg(u,0,2.4))),mix([0,1.0,0],[0,-1.4,0],easeOut(seg(u,0,2.4))));flash(t,CU.c1,0.15);
    const n=Math.round(lerp(0,8200000000,easeOut(seg(t,4.3,5.9))));panel(W/2,330,860,180,'rgba(10,12,25,0.9)',YEL,30);txt(n.toLocaleString('en-US'),W/2,312,80,{stroke:0,fill:YEL});txt('PEOPLE ON EARTH',W/2,380,38,{stroke:0,fill:'#fff'});
    comic('WHOA',W*0.78,1180,96,t,5.9,{life:0.8,rot:0.1,fill:PINK})}
  else if(t<CU.c3){const u=t-CU.c2;setBG('radial-gradient(circle at 50% 40%,#3D4475,#151833 80%)');putGuy(SQ.S,0.55,0,0.35,-0.5);
    SQ.pp.forEach((p,i)=>{const [hx,hz]=p.userData.home;const k=easeOut(seg(u,0.15+i*0.22,0.5+i*0.22));p.position.set(hx+(i%2?2.5:-2.5)*(1-k),0.3*Math.sin(PI*k)*(k<1?1:0),hz-3*(1-k));p.children[1].rotation.z=0.1*Math.sin(t*6+i)});
    P(t,{expr:u<1.2?'smug':'happy',reachR:[-0.55,1.55,0.45],poleR:[-1,-0.3,0],curlR:0,armL:[0.3,0.1],bendL:1.1,headYaw:-0.35});
    SQ.shot(mix([2.6,3.6,4.6],[2.1,3.1,3.9],ease(seg(u,0,2.4))),[-0.6,0.8,0]);flash(t,CU.c2,0.15);
    txt('4 PEOPLE',W/2,290,120,{fill:YEL,sw:22});txtA('IN 1 SQUARE METER',W/2,410,72,seg(u,0.5,0.8),{fill:'#fff',sw:15});
    comic('SQUISH!',W*0.3,1160,96,t,CU.c2+1.3,{life:0.8,rot:-0.1,fill:PINK})}
  else if(t<CU.c4){const u=t-CU.c3;setBG(SKY);WD.city.visible=true;WD.crowd(true,t,0.6);WD.crate.visible=true;putGuy(WD.S,0,0.6,0.6,0);
    P(t,{expr:u<1.4?'excited':'shocked',armL:[2.6,0.3+0.3*Math.sin(t*8)],armR:[2.6,-0.3],bendL:0.3,bendR:0.3,curlL:0,curlR:0,jump:0.08*Math.abs(Math.sin(t*6))});
    const k=ease(seg(u,0.1,2.7));WD.shot(mix([1.5,3.0,7.5],[0,55,30],k),mix([0,1.8,0],[0,0,-30],k),lerp(32,40,k));flash(t,CU.c3,0.15);
    const s=pop(t,CU.c3+0.6);g.save();g.translate(W/2,320);g.scale(s,s);panel(0,0,820,190,'rgba(10,12,25,0.9)',ORG,34);txt('≈ 2,000 km²',0,-12,104,{fill:ORG,sw:0,stroke:0});txt('OF PURE PEOPLE',0,62,40,{stroke:0,fill:'#fff'});g.restore();
    comic('EVERYONE!',W*0.5,1150,100,t,CU.c3+1.9,{life:0.9,rot:-0.06,fill:YEL})}
  else if(t<CU.c5){const u=t-CU.c4;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#1F7A8C,#082A33 80%)');putGuy(S.S,0,0,0,0);
    const fit=u>1.0;P(t,{expr:fit?'excited':'thinking',armL:fit?[2.4,0.5]:[0.4,0.2],armR:fit?[2.4,-0.5]:[0.4,-0.2],bendL:fit?0.5:1.2,bendR:fit?0.5:1.2,curlL:fit?0:0.5,curlR:fit?0:0.5,jump:fit?0.35*Math.abs(Math.sin((u-1)*6)):0});
    S.shot([0,2.2,11.5],[0,3.1,0]);flash(t,CU.c4,0.15);
    const a=pop(t,CU.c4+0.05),b=pop(t,CU.c4+0.45);crowdSquare(W*0.27,720,1.3*a,'8.2 BILLION','2,050 km²');blobShape(W*0.765,720,1.15*b,'#2F9E6E','JACKSONVILLE','2,265 km²');
    txt('VS',W*0.5,720,64,{fill:'#fff',sw:16});txt('ONE REAL CITY:',W/2,290,90,{fill:CYAN,sw:18});txtA('JACKSONVILLE, FLORIDA',W/2,390,62,1,{fill:'#fff',sw:13});
    if(fit){const s=pop(t,CU.c4+1.0);g.save();g.translate(W/2,1030);g.scale(s,s);panel(0,0,520,140,'rgba(10,30,15,0.9)',GRN,34);check(-170,0,1.1);txt('IT FITS!',40,4,84,{fill:GRN,sw:16});g.restore()}}
  else if(t<CU.c6){const u=t-CU.c5;setBG(SKY);BL.wiggle(t);putGuy(BL.S,0.2,0,0,PI);
    const d=Math.sin(t*9);P(t,{expr:u<0.9?'shocked':'panic',legL:[0.1,0.2,0.25*(d>0?1:0.4)],legR:[0.1,0.2,-0.25*(d>0?0.4:1)],reachL:guy.bellyPoint(0.4,-0.6,1,0,0.06),reachR:guy.bellyPoint(-0.4,-0.6,1,0,0.06),curlL:0.6,curlR:0.6,jump:0.05*Math.abs(d),headYaw:0.3*Math.sin(t*3)});
    BL.shot(mix([1.5,2.6,5.6],[1.9,3.3,7.2],ease(seg(u,0,3.2))),[-0.9,1.3,-8]);flash(t,CU.c5,0.15);
    txt('THE CATCH:',W/2,290,104,{fill:RED,sw:20});txtA('THE BATHROOM LINE',W/2,400,78,seg(u,1.0,1.3),{fill:'#fff',sw:16});
    if(u>2.0){const s=pop(t,CU.c5+2.0);g.save();g.translate(W/2,560);g.scale(s,s);panel(0,0,700,140,'rgba(25,8,10,0.9)',RED,34);txt('NEVER ENDS',0,4,90,{fill:RED,sw:16});g.restore()}
    comic('NOOO!',W*0.75,640,100,t,CU.c5+1.4,{life:0.8,rot:0.12,fill:YEL})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
