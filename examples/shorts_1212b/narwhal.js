// ===== What would happen if you had a tooth like a narwhal? (wildcard / animals) =====
const TT=17.9;
const CU={c1:2.85,c2:5.6,c3:6.9,c4:8.6,c5:12.2,c6:16.2};
guy.outfit({shades:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#B59CFF',BLU='#5AA8FF',ICEB='#BFE8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function L(x,y,z){holder.updateMatrixWorld(true);const v=guy.up.worldToLocal(V(x,y,z));return [v.x,v.y,v.z]}
// spiral tusk texture
const SPT=canvasTex(128,512);{const c=SPT.ctx;c.fillStyle='#F4EBD2';c.fillRect(0,0,128,512);c.strokeStyle='#C9B98F';c.lineWidth=14;for(let i=-8;i<20;i++){c.beginPath();c.moveTo(0,i*40);c.lineTo(128,i*40+70);c.stroke()}SPT.tx.wrapS=SPT.tx.wrapT=THREE.RepeatWrapping;SPT.tx.needsUpdate=true}
const TUSKM=tmat(0xFFFFFF,SPT.tx);
function mkTusk(len){const g2=new THREE.Group();part(g2,new THREE.ConeGeometry(0.06,len,16,1,false),TUSKM,[0,len/2,0],[1,1,1],[0,0,0],0.006);return g2}
// tusk on the guy (from the upper lip, left side)
const TK=new THREE.Group();TK.position.set(0.05,-0.13,0.26);TK.rotation.set(PI/2-0.15,0,0);guy.head.add(TK);TK.add(mkTusk(2.6));TK.visible=false;
const SCOOP=part(TK,SPH,toon(0xFF9AC6),[0,2.45,0],[0.17,0.17,0.17],[0,0,0],0.01);SCOOP.visible=false;
function tipW(){holder.updateMatrixWorld(true);return TK.localToWorld(V(0,2.55,0))}
function baseW(){holder.updateMatrixWorld(true);return TK.localToWorld(V(0,0.05,0))}
// ---------- arctic ----------
const AR=(()=>{const S=new THREE.Scene();const hl=new THREE.HemisphereLight(0xE8F4FF,0x3A6A9A,1.4),dl=new THREE.DirectionalLight(0xFFE2C8,1.7);dl.position.set(-5,7,6);S.add(hl,dl);const o={S};
  const WM=new THREE.MeshToonMaterial({color:0x1F6FA8,gradientMap:GM,transparent:true,opacity:0.86});part(S,new THREE.PlaneGeometry(200,200),WM,[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(200,200),toon(0x0B2E4E),[0,-1.6,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<30;i++)part(S,new THREE.PlaneGeometry(0.8+hash(i)*1.5,0.05),basic(0x8FD3FF),[(hash(i*3)-0.5)*30,0.01,(hash(i*7)-0.2)*14],[1,1,1],[-PI/2,0,0],0);
  const FM=toon(0xF7FBFF),FS=toon(0xBFE3F5);
  const floe=(x,z,r,ry=0)=>{const f=new THREE.Group();f.position.set(x,0,z);f.rotation.y=ry;S.add(f);part(f,new THREE.CylinderGeometry(r,r*1.05,0.5,7),FS,[0,0.0,0],[1,1,1],[0,0,0],0.015);part(f,new THREE.CylinderGeometry(r*0.98,r*0.98,0.06,7),FM,[0,0.26,0],[1,1,1],[0,0,0],0);return f};
  o.main=floe(0,0,3.0,0.3);floe(-7,-3,2,1);floe(6,-5,2.4,2);floe(-4,7,1.3,0.5);floe(8,4,1.6,1.4);
  for(let i=0;i<5;i++){const x=-24+i*12+hash(i)*4,z=-26-hash(i*3)*8;part(S,new THREE.ConeGeometry(3+hash(i)*3,5+hash(i*5)*6,6),toon(i%2?0xF2FAFF:0xCFE9F7),[x,2,z],[1,1,1],[0,hash(i)*3,0],0.02)}
  // little snow mounds on main floe
  for(let i=0;i<5;i++)part(o.main,SPH,FM,[Math.cos(i*1.7)*2.2,0.28,Math.sin(i*1.7)*2.2],[0.4,0.15,0.35],[0,0,0],0.008);
  // tall reference tusk (scene 3)
  o.ref=new THREE.Group();o.ref.position.set(1.0,0.28,0.2);S.add(o.ref);o.ref.add(mkTusk(3.4));part(o.ref,SPH,FM,[0,0,0],[0.3,0.12,0.3],[0,0,0],0.008);o.ref.visible=false;
  // narwhal (original)
  const nw=new THREE.Group();S.add(nw);o.nw=nw;const sk=canvasTex(256,256);{const c=sk.ctx;c.fillStyle='#8E9AA8';c.fillRect(0,0,256,256);for(let i=0;i<120;i++){c.fillStyle=`rgba(40,50,64,${0.3+0.4*hash(i)})`;c.beginPath();c.ellipse(hash(i*3)*256,hash(i*7)*256,4+hash(i)*9,3+hash(i*5)*6,hash(i)*3,0,7);c.fill()}sk.tx.needsUpdate=true}
  const NM=tmat(0xFFFFFF,sk.tx);part(nw,SPH,NM,[0,0,0],[0.75,0.62,1.9],[0,0,0],0.02);part(nw,SPH,toon(0xD8DEE6),[0,-0.25,0.2],[0.6,0.4,1.5],[0,0,0],0);
  part(nw,SPH,NM,[0,0,-1.85],[0.28,0.22,0.6],[0,0,0],0.012);const fl=new THREE.Group();fl.position.set(0,0,-2.35);nw.add(fl);o.fluke=fl;for(const s of [-1,1])part(fl,SPH,NM,[s*0.38,0,-0.12],[0.42,0.06,0.2],[0,s*0.4,0],0.01);
  for(const s of [-1,1]){part(nw,SPH,NM,[s*0.62,-0.25,0.8],[0.25,0.05,0.14],[0,s*0.5,s*0.3],0.008);part(nw,SPH,toon(0x1B1B26),[s*0.5,0.12,1.45],[0.06,0.06,0.04],[0,0,0],0)}
  const nt=mkTusk(2.4);nt.position.set(0.12,0.0,1.75);nt.rotation.set(PI/2-0.05,0,0);nw.add(nt);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,300);o.shot=(p,l,fov=34)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#7FC4F2 0%,#BFE3F7 45%,#FFE6CF 80%,#FFC9A8 100%)');r.render(S,o.cam)};return o})();
// ---------- ice cream stand ----------
const IC=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  const ft=canvasTex(256,256);{const c=ft.ctx;for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.fillStyle=(x+y)%2?'#FFF1F7':'#7FE0D6';c.fillRect(x*32,y*32,32,32)}ft.tx.wrapS=ft.tx.wrapT=THREE.RepeatWrapping;ft.tx.repeat.set(10,10)}
  part(S,new THREE.PlaneGeometry(40,40),new THREE.MeshToonMaterial({map:ft.tx,gradientMap:GM}),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(40,10),toon(0xFFB8D6),[0,5,-3],[1,1,1],[0,0,0],0);
  for(let i=0;i<9;i++)part(S,new THREE.CircleGeometry(0.35,20),basic([0xFFFFFF,0xFFE14D,0x7FE0D6][i%3]),[-8+i*2,3.6+(i%2)*0.6,-2.98],[1,1,1],[0,0,0],0);
  // cart
  const ct=new THREE.Group();ct.position.set(0.6,0,-0.2);S.add(ct);part(ct,new THREE.BoxGeometry(2.0,1.1,1.1),toon(0xFFFFFF),[0,0.65,0],[1,1,1],[0,0,0],0.015);part(ct,new THREE.BoxGeometry(2.02,0.25,1.12),toon(0xFF6FA8),[0,0.95,0],[1,1,1],[0,0,0],0.01);
  for(const x of [-0.7,0.7])part(ct,new THREE.CylinderGeometry(0.22,0.22,0.1,20),toon(0x2A2A35),[x,0.12,0.56],[1,1,1],[PI/2,0,0],0.008);
  for(const x of [-0.85,0.85])part(ct,cap(0.03,1.7),toon(0xBFC3CC),[x,2.0,-0.45]);
  const cn=canvasTex(256,64);{const c=cn.ctx;for(let i=0;i<8;i++){c.fillStyle=i%2?'#FFFFFF':'#FF3D7F';c.fillRect(i*32,0,32,64)}cn.tx.needsUpdate=true}part(ct,new THREE.BoxGeometry(2.4,0.12,1.5),tmat(0xFFFFFF,cn.tx),[0,2.9,-0.1],[1,1,1],[0.12,0,0],0.01);
  // cone on a holder at tusk height
  const hd=new THREE.Group();hd.position.set(-1.15,-0.3,0.15);ct.add(hd);o.hold=hd;part(hd,cap(0.03,0.3),toon(0xBFC3CC),[0,1.25,0]);part(hd,new THREE.ConeGeometry(0.12,0.32,16),toon(0xE8A33D),[0,1.45,0],[1,1,1],[PI,0,0],0.006);o.scoop=part(hd,SPH,toon(0xFF9AC6),[0,1.66,0],[0.17,0.17,0.17],[0,0,0],0.01);
  for(let i=0;i<3;i++)part(ct,SPH,toon([0xFF9AC6,0x7FE0D6,0xFFE14D][i]),[-0.4+i*0.4,1.15,0],[0.16,0.12,0.16],[0,0,0],0.008);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('#FFB8D6');r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function skull(x,y,s,t,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,860,520,'rgba(10,20,40,0.94)',CYAN,40);
  g.fillStyle='#8E9AA8';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.ellipse(-150,40,250,150,0,0,7);g.fill();g.stroke();g.fillStyle='#1B1B26';g.beginPath();g.arc(-40,10,16,0,7);g.fill();
  g.strokeStyle='#E8578F';g.lineWidth=12;g.beginPath();g.moveTo(80,70);g.quadraticCurveTo(100,90,70,110);g.stroke();
  const L2=lerp(30,330,ease(f));g.save();g.translate(90,40);g.rotate(-0.12);const gr=g.createLinearGradient(0,0,L2,0);gr.addColorStop(0,'#F4EBD2');gr.addColorStop(1,'#E6D7A8');g.fillStyle=gr;g.beginPath();g.moveTo(0,-20);g.lineTo(L2,-3);g.lineTo(L2,3);g.lineTo(0,20);g.closePath();g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke();
  g.strokeStyle='#C9B98F';g.lineWidth=5;for(let k=20;k<L2-10;k+=28){g.beginPath();g.moveTo(k,-18+k*0.05);g.lineTo(k+16,16-k*0.05);g.stroke()}g.restore();
  txt('THROUGH THE LIP!',80,-170,56,{fill:YEL,sw:12});arrow(80,-125,100,15,YEL,14);g.restore()}
function tubules(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,700,560,'rgba(255,248,232,0.97)','#111',40);
  g.fillStyle='#F4EBD2';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,30,210,0,7);g.fill();g.stroke();g.fillStyle='#FFB8C8';g.beginPath();g.arc(0,30,60,0,7);g.fill();g.stroke();
  for(let i=0;i<48;i++){const a=i/48*PI*2;const p=((t*1.5+hash(i))%1);g.strokeStyle=p<0.3?'#FF3D7F':'#C9B98F';g.lineWidth=p<0.3?6:4;g.beginPath();g.moveTo(Math.cos(a)*65,30+Math.sin(a)*65);g.lineTo(Math.cos(a)*205,30+Math.sin(a)*205);g.stroke()}
  txt('MILLIONS OF TINY CHANNELS',0,-225,42,{fill:'#111',stroke:0});g.restore()}
function sense(x,y,lab,col,t,t0){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=8;rr(-150,-50,300,100,50);g.fill();g.stroke();g.restore();txtA(lab,x,y+4,52*k,1,{fill:'#111',stroke:0})}
function frost(t,a){if(a<=0)return;g.save();g.globalAlpha=a;const gr=g.createRadialGradient(W/2,H/2,H*0.25,W/2,H/2,H*0.7);gr.addColorStop(0,'rgba(190,232,255,0)');gr.addColorStop(1,'rgba(190,232,255,0.85)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.strokeStyle='#fff';g.lineWidth=6;for(let i=0;i<14;i++){const x=hash(i*3)*W,y=hash(i*7)*H;if(Math.abs(y-H/2)<H*0.28&&Math.abs(x-W/2)<W*0.3)continue;for(let k=0;k<3;k++){const a2=k*PI/3;g.beginPath();g.moveTo(x-Math.cos(a2)*30,y-Math.sin(a2)*30);g.lineTo(x+Math.cos(a2)*30,y+Math.sin(a2)*30);g.stroke()}}g.restore()}
function zap(a,b,t){g.save();g.strokeStyle=CYAN;g.lineWidth=12;g.shadowColor=CYAN;g.shadowBlur=20;g.beginPath();for(let i=0;i<=10;i++){const k=i/10,x=lerp(a[0],b[0],k)+(i%2?1:-1)*18*Math.sin(t*40+i),y=lerp(a[1],b[1],k)+(i%2?-1:1)*18;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.restore()}
// ---------- staging ----------
const O0=[3.6,2.5,7.4],O1=[3.2,2.35,6.6],OL=[-0.5,1.7,0.6];
function openShot(tt){AR.nw.visible=false;putGuy(AR.S,0,0.28,0,-0.45);TK.visible=true;const sw=Math.sin(tt*2*PI/1.425);
  P(tt,{expr:'shocked',wide:true,mouth:'o',mouthSize:0.6,armL:[0.6,0.4],armR:[0.6,-0.4],bendL:1.5,bendR:1.5,curlL:0.1,curlR:0.1,headYaw:0.12*sw,headPitch:0.06,look:[0.1*sw,-0.3]});
  AR.shot(mix(O0,O1,ease(seg(tt,0,CU.c1))),OL)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);TK.visible=false;SCOOP.visible=false;AR.ref.visible=false;AR.nw.visible=false;IC.scoop.visible=true;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT IF YOU HAD',W/2,200,80,{sw:16});txt('A TOOTH LIKE',W/2,310,100,{fill:'#fff',sw:20});txt('A NARWHAL?!',W/2,450,140,{fill:CYAN,sw:28});g.restore();
    comic('WHOA',W*0.25,1150,84,t,1.0,{life:1.2,rot:-0.1,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(AR.S,-0.6,0.28,-0.6,0.5);AR.nw.visible=true;const sx=lerp(-3.6,2.4,u/2.75),sz=lerp(3.2,6.0,u/2.75);AR.nw.position.set(sx,-0.05+0.06*Math.sin(u*3),sz);AR.nw.rotation.set(0,Math.atan2(6,2.8),0.05*Math.sin(u*3));AR.fluke.rotation.x=0.35*Math.sin(u*5);
    const pt=u>1.0;P(t,{expr:u<1.0?'shocked':'excited',wide:u<1.0,mouth:u<1.0?'o':'grin',...(pt?{reachR:L(sx,1.4,sz),poleR:[-1,0,0],curlR:0.2}:{armR:[0.5,-0.3],bendR:1.4}),armL:[0.5,0.3],bendL:1.4,curlL:0.6,headYaw:0.4});
    AR.shot([2.2,3.6,12.5],[-0.2,0.6,3.6]);flash(t,CU.c1,0.15);
    pill('"UNICORN HORN"?',W/2,300,68,PUR,'#fff',t,CU.c1,CU.c1+1.3);if(u>1.3){pill("IT'S A TOOTH!",W/2,300,80,YEL,'#111',t,CU.c1+1.3,CU.c2)}if(u>0.6&&u<1.3)cross(W*0.5,440,1.2*pop(t,CU.c1+0.6));
    if(u>1.5)comic('TOOTH!',W*0.72,620,90,t,CU.c1+1.5,{life:0.8,rot:0.08,fill:'#fff'})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#1F4FA8,#081633 78%)');putGuy(S.S,0,0,0,0);
    P(t,{expr:'shocked',wide:true,mouth:'o',mouthSize:1.0,reachL:[0.12,1.72,0.42],reachR:[-0.12,1.72,0.42],poleL:[1,-0.5,0],poleR:[-1,-0.5,0],curlL:0.3,curlR:0.3});
    S.shot([0,1.4,7.6],[0,1.95,0]);flash(t,CU.c2,0.15);skull(W/2,560,1.1*pop(t,CU.c2+0.05),t,seg(u,0.1,1.0))}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(AR.S,-0.5,0.28,0.4,0.2);AR.ref.visible=true;
    P(t,{expr:u<0.8?'shocked':'scared',wide:true,mouth:'o',mouthSize:0.8,headPitch:-0.35,headYaw:-0.35,armL:[0.9,0.4],bendL:1.6,curlL:0.2,armR:[0.4,-0.3],bendR:1.2,jump:u<0.3?0.08*Math.sin(u/0.3*PI):0});
    AR.shot(mix([0.8,2.7,11.2],[0.7,2.7,10.4],ease(seg(u,0,1.7))),[0.35,2.25,0.3]);flash(t,CU.c3,0.15);
    const a=proj(V(1.45,0.3,0.2),AR.cam),b=proj(V(1.45,3.7,0.2),AR.cam);const k=ease(seg(u,0.15,0.9));g.save();g.strokeStyle='#fff';g.lineWidth=10;g.beginPath();g.moveTo(a[0]+40,a[1]);g.lineTo(a[0]+40,lerp(a[1],b[1],k));g.stroke();g.restore();
    if(k>0.95){txt('9 FT!',a[0]-200,lerp(a[1],b[1],0.5),110*pop(t,CU.c3+0.95),{fill:YEL,sw:22})}pill('UP TO 9 FEET LONG',W/2,300,66,CYAN,'#111',t,CU.c3,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(AR.S,0,0.28,1.9,0);TK.visible=true;const dip=ease(seg(u,0.2,1.0));
    P(t,{expr:u<1.2?'determined':u<2.4?'excited':'happy',mouth:u<1.2?'smile':'grin',headPitch:0.55*dip,armL:[0.5,0.4],armR:[0.5,-0.4],bendL:1.3,bendR:1.3,curlL:0.5,curlR:0.5,jump:0.01*Math.sin(t*2.4)});
    AR.shot(mix([8.4,3.4,4.6],[8.0,3.2,4.3],ease(seg(u,0,3.6))),[0.2,1.3,3.0]);flash(t,CU.c4,0.15);
    const tp=proj(tipW(),AR.cam);if(u>1.0)for(let i=0;i<3;i++){const k=((u*0.9+i/3)%1);g.save();g.globalAlpha=1-k;g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.ellipse(tp[0],tp[1],30+k*120,10+k*40,0,0,7);g.stroke();g.restore()}
    tubules(W*0.36,450,0.72*pop(t,CU.c4+0.85),t);sense(W*0.24,1130,'SALTY?',GRN,t,CU.c4+2.1);sense(W*0.76,1130,'COLD!',CYAN,t,CU.c4+2.6)}
  else if(t<CU.c6){const u=t-CU.c5;TK.visible=true;const x=lerp(-3.9,-3.3,ease(seg(u,0.4,1.5)));putGuy(IC.S,x,0,0.0,PI/2);
    const hit=u>1.5;if(hit){IC.scoop.visible=false;SCOOP.visible=true}const sh=hit?Math.sin(u*40)*seg(u,1.5,1.7)*(1-seg(u,3.3,3.8)):0;
    P(t,{expr:u<1.5?'happy':'panic',wide:hit,mouth:u<1.5?'grin':'o',mouthSize:1.1,headRoll:0.06*sh,armL:hit?[1.4,0.6]:[0.4,0.3],armR:hit?[1.4,-0.6]:[0.4,-0.3],bendL:hit?0.5:1.0,bendR:hit?0.5:1.0,curlL:hit?0:0.5,curlR:hit?0:0.5,...(u<1.5?walk(u,6,{}):{}),expr:u<1.5?'happy':'panic',jump:hit?0.06*Math.abs(Math.sin(u*14)):0.03});
    IC.shot([-1.7,2.4,10.2],[-2.05,1.45,0]);flash(t,CU.c5,0.15);
    if(hit){const a=proj(tipW(),IC.cam),b=proj(baseW(),IC.cam);if(u<3.2)zap(a,b,t);frost(t,0.9*seg(u,1.5,1.9));comic('BRAIN FREEZE!',W/2,560,110,t,CU.c5+1.7,{life:2.2,rot:-0.06,fill:CYAN});comic('AAAH!',W*0.75,1160,90,t,CU.c5+2.0,{life:1.2,rot:0.1,fill:'#fff'})}
    else pill('ON YOU...',W/2,300,70,PINK,'#fff',t,CU.c5,CU.c5+1.5)}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
