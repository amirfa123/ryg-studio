// ===== What would happen if everyone on Earth screamed at the same time? (crazy what-if, everyone family) =====
const TT=20.2;
const CU={c1:4.25,c2:6.62,c3:9.83,c4:13.32,c5:15.8,c6:18.55};
guy.outfit({snapback:1,capColor:0xFF3DA6,chain:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',BLU='#3FA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const ST=scene('stage'),CT=scene('city');
// ---------- globe (stage) ----------
const GL=stageProp('sglobe',gr=>{const sp=new THREE.Group();sp.position.set(0,2.6,-3.2);gr.add(sp);gr.userData.sp=sp;part(sp,new THREE.SphereGeometry(2.1,48,32),toon(0x2E86DE),[0,0,0],[1,1,1],[0,0,0],0.015);
  for(let i=0;i<22;i++){const a=hash(i*3)*PI*2,b=(hash(i*7)-0.5)*2.2;const v=new THREE.Vector3(Math.cos(b)*Math.cos(a),Math.sin(b),Math.cos(b)*Math.sin(a)).multiplyScalar(1.98);part(sp,SPH,toon(0x5BC26A),[v.x,v.y,v.z],[0.55+0.45*hash(i),0.45+0.3*hash(i*2),0.55],[a,b,0],0)}
  const N=900,hg=new THREE.SphereGeometry(0.045,6,4);const im=new THREE.InstancedMesh(hg,basic(0xFFD23F),N);const m=new THREE.Matrix4();for(let k=0;k<N;k++){const a=hash(k*1.1)*PI*2,b=Math.asin(hash(k*2.3)*1.6-0.8);m.makeTranslation(Math.cos(b)*Math.cos(a)*2.13,Math.sin(b)*2.13,Math.cos(b)*Math.sin(a)*2.13);im.setMatrixAt(k,m)}sp.add(im)});
// chalkboard
const CB=stageProp('chalk',gr=>{part(gr,new THREE.BoxGeometry(3.4,2.2,0.12),toon(0x8C5E36),[0,2.3,0],[1,1,1],[0,0,0],0.015);const ct=canvasTex(640,400);gr.userData.ct=ct;part(gr,new THREE.PlaneGeometry(3.1,1.95),new THREE.MeshBasicMaterial({map:ct.tx}),[0,2.3,0.07],[1,1,1],[0,0,0],0);
  for(const x of [-1.3,1.3])part(gr,cap(0.05,1.3),toon(0x6B4426),[x,0.65,0.1],[1,1,1],[0.12,0,0])});
function chalk(k1,k2){const c=CB.userData.ct.ctx;c.fillStyle='#24503C';c.fillRect(0,0,640,400);c.font='900 86px Inter';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#F4F4EC';
  c.fillText('1 + 1 = 2',320,105);if(k1>0){c.globalAlpha=k1;c.fillStyle='#FFE14D';c.fillText('AAH + AAH',320,250);c.globalAlpha=1}if(k2>0){c.globalAlpha=k2;c.fillStyle='#FF8FB1';c.font='900 74px Inter';c.fillText('≠ 2× LOUD',320,345);c.globalAlpha=1}CB.userData.ct.tx.needsUpdate=true}
// ---------- countryside ----------
BUILD.farm=()=>{const S=new THREE.Scene();const h=new THREE.HemisphereLight(0x9FB8FF,0x1A2A1A,1.1),d=new THREE.DirectionalLight(0xCFDCFF,1.3);d.position.set(-4,8,3);S.add(h,d);const o={S};
  part(S,new THREE.PlaneGeometry(300,200),toon(0x2F6B3A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<9;i++)part(S,SPH,toon(i%2?0x2A5E34:0x357A42),[-40+i*10+hash(i)*4,-3,-30-hash(i*2)*15],[9+hash(i)*5,6+hash(i*3)*3,7],[0,0,0],0);
  const barn=new THREE.Group();barn.position.set(-9,0,-16);barn.rotation.y=0.4;S.add(barn);part(barn,new THREE.BoxGeometry(4,3,3),toon(0xB8322E),[0,1.5,0],[1,1,1],[0,0,0],0.02);part(barn,new THREE.CylinderGeometry(0.01,2.4,1.6,4,1),toon(0x5A2A1A),[0,3.8,0],[1,1.0,0.9],[0,PI/4,0],0.02);part(barn,new THREE.PlaneGeometry(0.6,0.6),basic(0xFFE7A0),[0.8,2.0,1.51],[1,1,1],[0,0,0],0);
  for(let i=-8;i<8;i++){part(S,new THREE.BoxGeometry(0.1,0.8,0.1),toon(0x8A6A4A),[i*1.2,0.4,-2.6],[1,1,1],[0,0,0],0.004)}part(S,new THREE.BoxGeometry(19,0.08,0.06),toon(0x8A6A4A),[0,0.6,-2.6],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(19,0.08,0.06),toon(0x8A6A4A),[0,0.3,-2.6],[1,1,1],[0,0,0],0);
  for(let i=0;i<6;i++){const tr=new THREE.Group();tr.position.set((i%2?1:-1)*(4+i*2),0,-6-i*3);S.add(tr);part(tr,cap(0.15,1.4),toon(0x4A3020),[0,0.7,0]);part(tr,new THREE.ConeGeometry(0.9,2.2,10),toon(0x1F4F2A),[0,2.3,0],[1,1,1],[0,0,0],0.01)}
  part(S,SPH,basic(0xFFF6D0),[14,16,-60],[2.2,2.2,2.2],[0,0,0],0);
  const N=260,sg=new THREE.SphereGeometry(0.08,4,3);const im=new THREE.InstancedMesh(sg,basic(0xFFFFFF),N);const m=new THREE.Matrix4();for(let k=0;k<N;k++){m.makeTranslation((hash(k*1.7)-0.5)*140,8+hash(k*2.9)*40,-70);im.setMatrixAt(k,m)}S.add(im);
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,300);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#050A24 0%,#14244E 55%,#2B4A6E 100%)');r.render(o.S,o.cam)};return o};
// ---------- crowd field ----------
BUILD.field=()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(400,400),toon(0x6BC85A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  const T=[[0,0,9,900],[-24,-30,6,450],[30,-18,5,350],[14,34,6,400],[-34,22,4,250],[42,30,3,150],[-8,-55,5,300]];let N=0;T.forEach(q=>N+=q[3]);
  const bG=new THREE.CapsuleGeometry(0.2,0.45,4,8);bG.translate(0,0.45,0);const hG=new THREE.SphereGeometry(0.2,10,8);hG.translate(0,1.02,0);
  o.cb=new THREE.InstancedMesh(bG,toon(0x1FA3A0),N);o.ch=new THREE.InstancedMesh(hG,toon(0xFFD23F),N);S.add(o.cb,o.ch);const m=new THREE.Matrix4();let k=0;
  for(const [cx,cz,R,n] of T)for(let i=0;i<n;i++){const a=hash(k*1.3)*PI*2,rr2=Math.sqrt(hash(k*2.7))*R;let x=cx+Math.cos(a)*rr2,z=cz+Math.sin(a)*rr2;if(Math.hypot(x,z)<1.4){x+=(x<0?-1.5:1.5)}m.makeTranslation(x,0,z);o.cb.setMatrixAt(k,m);o.ch.setMatrixAt(k,m);k++}
  for(let i=0;i<40;i++){const tr=new THREE.Group();tr.position.set((hash(i*4.1)-0.5)*120,0,(hash(i*5.3)-0.5)*120);S.add(tr);part(tr,cap(0.25,1.2),toon(0x7A5232),[0,0.6,0]);part(tr,SPH,toon(0x2E9E5B),[0,2.0,0],[1.3,1.2,1.3],[0,0,0],0.01)}
  o.ring=new THREE.Mesh(new THREE.RingGeometry(0.96,1,64),new THREE.MeshBasicMaterial({color:0xFF3DA6,transparent:true,side:THREE.DoubleSide}));o.ring.rotation.x=-PI/2;o.ring.position.y=0.05;S.add(o.ring);
  o.ring2=o.ring.clone();o.ring2.material=o.ring.material.clone();S.add(o.ring2);
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,500);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('day');r.render(o.S,o.cam)};return o};
const FM=scene('farm'),FD=scene('field');
// ---------- 2D ----------
function rings(x,y,t,a,col=PINK,sp=1){if(a<=0)return;g.save();g.lineWidth=14;for(let i=0;i<4;i++){const f=((t*1.3*sp+i/4)%1);g.globalAlpha=a*(1-f);g.strokeStyle=col;g.beginPath();g.arc(x,y,60+f*380,-0.9,0.9);g.stroke();g.beginPath();g.arc(x,y,60+f*380,PI-0.9,PI+0.9);g.stroke()}g.restore()}
function loudPanel(x,y,s,t,t0){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(s*k,s*k);panel(0,0,900,640,'rgba(255,248,232,0.97)','#111',40);
  // one screamer
  silhouette(-260,-140,0.55,'#FFB020');txt('1',-260,-30,56,{fill:'#111',stroke:0});
  // ten screamers
  for(let i=0;i<10;i++){const px=80+(i%5)*70,py=-190+Math.floor(i/5)*95;const on=t>t0+0.3+i*0.05;silhouette(px,py,0.32,on?'#FFB020':'#BBB')}txt('10',220,-30,56,{fill:'#111',stroke:0});
  const f1=easeOut(seg(t,t0+0.3,t0+0.8)),f2=easeOut(seg(t,t0+0.9,t0+1.6));
  g.fillStyle='#DDE3EC';rr(-330,40,140,240,16);g.fill();rr(150,40,140,240,16);g.fill();
  g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=7;rr(-330,280-110*f1,140,110*f1,16);g.fill();g.stroke();g.fillStyle=PINK;rr(150,280-220*f2,140,220*f2,16);g.fill();g.stroke();
  txt('1×',-260,250,46,{fill:'#111',stroke:0});if(f2>0.6)txt('2×',220,150,70,{fill:'#fff',sw:12});txt('LOUDNESS',-30,170,36,{fill:'#555',stroke:0});g.restore()}
function earIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-20,60);g.bezierCurveTo(-60,20,-50,-60,10,-60);g.bezierCurveTo(60,-60,60,0,20,20);g.bezierCurveTo(0,35,20,60,-20,60);g.fill();g.stroke();g.restore()}
function aahs(t,t0,n,big){g.save();for(let i=0;i<n;i++){const d=t-t0-i*0.09;if(d<0)continue;let px=W*(0.08+0.84*hash(i*3.7));if(Math.abs(px-W/2)<230)px+=(px<W/2?-260:260);const py=380+hash(i*5.1)*700;const sc=Math.min(1,backOut(clamp(d/0.2)));g.save();g.translate(px,py);g.rotate((hash(i)-0.5)*0.5);g.scale(sc,sc);txt(big?'AAAH!':'aah',0,0,big?40+hash(i*2)*40:30,{fill:[YEL,PINK,CYAN,'#fff'][i%4],sw:8});g.restore()}g.restore()}
// ---------- staging ----------
function openShot(tt){setBG('radial-gradient(circle at 50% 35%,#1F4FA8,#081633 78%)');GL.visible=true;GL.userData.sp.rotation.y=tt*0.25;putGuy(ST.S,0,0,1.4,0);
  const br=0.5+0.5*Math.sin(tt*2.2);const scream=tt>1.4&&tt<CU.c1-0.1;
  P(tt,{expr:scream?'panic':'excited',wide:scream,mouth:'o',mouthSize:scream?1.6:0.5+0.2*br,armL:scream?[1.0,0.9]:[0.4,0.3],armR:scream?[1.0,-0.9]:[0.4,-0.3],bendL:scream?0.8:1.2,bendR:scream?0.8:1.2,curlL:scream?1:0.5,curlR:scream?1:0.5,headPitch:scream?-0.2:0,jump:scream?0.02*Math.sin(tt*30):0.01*Math.sin(tt*2.4)});
  ST.shot(mix([0,2.1,12.5],[0,2.0,11.2],ease(seg(tt,0,CU.c1))),[0,2.6,-0.5]);
  if(scream){const m=proj(V(0,2.25,1.95),ST.cam);rings(m[0],m[1],tt,seg(tt,1.4,1.6));comic('AAAAAH!',W*0.5,1150,130,tt,1.5,{life:2.4,rot:-0.05,fill:YEL})}}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();holder.rotation.set(0,0,0);guy.root.rotation.set(0,0,0);GL.visible=false;CB.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT IF EVERYONE',W/2,300,82,{sw:18});txt('ON EARTH',W/2,410,96,{fill:'#fff',sw:20});txt('SCREAMED?!',W/2,550,140,{fill:PINK,sw:28});g.restore()}
  else if(t<CU.c2){const v=t-CU.c1;setBG('radial-gradient(circle at 50% 40%,#2C6F5A,#0A2A1E 78%)');CB.visible=true;CB.position.set(0.6,0,-0.6);chalk(seg(v,0.7,1.0),seg(v,1.5,1.8));putGuy(ST.S,-1.55,0,0.6,0.35);
    P(t,{expr:v<1.4?'thinking':'confused',mouth:v<1.4?'smile':'o',mouthSize:0.6,reachR:[-0.5,2.0,0.45],poleR:[-1,-0.3,0],curlR:0.2,armL:[0.5,0.3],bendL:1.6,curlL:0.7,headYaw:0.35,headRoll:v>1.4?0.15:0});
    ST.shot([-0.2,2.4,14.5],[-0.3,2.1,0]);flash(t,CU.c1,0.15);comic('HUH?',W*0.25,560,100,t,CU.c1+1.6,{life:0.8,rot:-0.1,fill:YEL})}
  else if(t<CU.c3){const v=t-CU.c2;setBG('radial-gradient(circle at 50% 40%,#7A2C7A,#1A0A2E 78%)');putGuy(ST.S,0.85,0,0.4,-0.35);
    P(t,{expr:v<2.0?'excited':'shocked',wide:v>2.0,mouth:'o',mouthSize:v<2?0.7:1.1,armL:v<2?[1.6,0.7]:[0.9,0.7],bendL:v<2?0.3:1.4,curlL:v<2?0:0.3,twistL:0.4,armR:[0.4,-0.3],bendR:1.3,curlR:0.6,headYaw:-0.35});
    ST.shot([0,1.3,11.5],[0,2.75,0]);flash(t,CU.c2,0.15);loudPanel(W*0.5,600,0.95,t,CU.c2+0.1);comic('ONLY 2×?!',W*0.32,1150,100,t,CU.c2+2.1,{life:1.1,rot:-0.06,fill:YEL})}
  else if(t<CU.c4){const v=t-CU.c3;putGuy(FD.S,0,0,0,0.2);const f=seg(v,0,3.3);
    P(t,{expr:v<1.6?'panic':'thinking',wide:v<1.6,mouth:'o',mouthSize:v<1.6?1.5:0.5,armL:[1.0,0.9],armR:[1.0,-0.9],bendL:0.8,bendR:0.8,curlL:1,curlR:1,headPitch:-0.3});
    const R=1+((v*1.1)%1)*22;FD.ring.scale.setScalar(R);FD.ring.material.opacity=Math.max(0,1-R/23);const R2=1+((v*1.1+0.5)%1)*22;FD.ring2.scale.setScalar(R2);FD.ring2.material.opacity=Math.max(0,1-R2/23);
    FD.shot(mix([2,6,14],[6,46,30],ease(f)),mix([0,1.2,0],[0,0,-2],ease(f)));flash(t,CU.c3,0.15);
    const y0=proj(V(0,0.5,0),FD.cam);if(v>1.5){g.save();g.strokeStyle='#fff';g.setLineDash([22,16]);g.lineWidth=10;const e=proj(V(9,0,0),FD.cam);const rad=Math.abs(e[0]-y0[0]);g.beginPath();g.arc(y0[0],y0[1],rad,0,7);g.stroke();g.restore();txt('WHO YOU HEAR',y0[0],y0[1]-rad-60,54,{fill:'#fff',sw:12})}
    pill('SOUND FADES FAST',W/2,250,62,PINK,'#fff',t,CU.c3+0.1,CU.c4);if(v<1.6)txt('YOU',y0[0],y0[1]-170,60,{fill:YEL,sw:12})}
  else if(t<CU.c5){const v=t-CU.c4;CT.mood('night');putGuy(CT.S,0,0.18,-3.9,0.1);
    P(t,{expr:v<0.6?'shocked':'panic',wide:true,mouth:'o',mouthSize:1.2,reachL:[0.42,1.95,0.0],poleL:[1,0,0],curlL:0.1,reachR:[-0.42,1.95,0.0],poleR:[-1,0,0],curlR:0.1,jump:0.015*Math.sin(t*20),headRoll:0.06*Math.sin(t*9)});
    CT.shot([0.8+0.15*Math.sin(t*25)*(v<0.4?1:0),2.2,4.6],[0,2.0,-4.6]);flash(t,CU.c4,0.15);aahs(t,CU.c4+0.15,22,true);
    pill('LIKE A LOUD STADIUM',W/2,250,62,YEL,'#111',t,CU.c4+0.9,CU.c5)}
  else if(t<CU.c6){const v=t-CU.c5;putGuy(FM.S,0,0,0,0.25);
    P(t,{expr:v<1.4?'confused':'sleepy',mouth:'o',mouthSize:0.45,reachR:[-0.45,1.88,0.08],poleR:[-1,-0.2,0],curlR:0.2,armL:[0.35,0.3],bendL:1.2,curlL:0.6,headYaw:-0.3,headRoll:-0.1});
    FM.shot(mix([1.4,2.3,9.5],[1.0,2.1,7.6],ease(seg(v,0,2.7))),[0,1.9,-1]);flash(t,CU.c5,0.15);
    txtA('aah...',W*0.2,640,34,seg(v,0.4,0.6)*(1-seg(v,1.2,1.5)),{fill:'#9FB8D8',sw:6});
    for(let i=0;i<3;i++)comic('chirp',W*(0.7+0.08*i),560+i*70,40,t,CU.c5+0.8+i*0.5,{life:0.5,rot:0.1,fill:GRN});
    pill('ALMOST SILENT',W/2,250,62,CYAN,'#111',t,CU.c5+1.5,CU.c6)}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
