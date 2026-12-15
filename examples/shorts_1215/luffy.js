// ===== Could a real person stretch like Luffy from One Piece? (pop culture + body, #onepiece) =====
const TT=15.9;
const CU={c1:3.34,c2:4.08,c3:5.98,c4:7.85,c5:11.46,c6:13.63};
guy.outfit({bandana:1,shades:1});
function sideP(p,l){if(location.hash!='#side')return p;const dx=p[0]-l[0],dz=p[2]-l[2];return [l[0]+dz,p[1],l[2]-dx]}
// ---------- beach ----------
const BC=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(200,60),toon(0xF2D59A),[0,0,4],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(400,200),toon(0x2EB8C9),[0,-0.02,-100],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(200,1.2),toon(0xFFFFFF),[0,0.005,-25.6],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<40;i++)part(S,new THREE.PlaneGeometry(1+hash(i)*2,0.06),basic(0xBFF6F6),[(hash(i*3)-0.5)*60,0.0,-30-hash(i*7)*40],[1,1,1],[-PI/2,0,0],0);
  for(const [x,z,s,l] of [[-5,-6,1.3,0.2],[-8,-3,1.1,0.3],[9,-7,1.4,0.15],[13,-4,1.2,0.25],[-12,-9,1.5,0.1],[4,-12,1.2,0.2]])palm(S,x,z,s,l,x);
  // shells + sand dots
  for(let i=0;i<40;i++)part(S,SPH,toon(i%3?0xE8C27E:0xFFFFFF),[(hash(i*5.1)-0.5)*24,0.01,(hash(i*2.7)-0.5)*8+1],[0.06,0.02,0.05],[0,i,0],0);
  // coconut target on a post
  const tg=new THREE.Group();tg.position.set(1.9,0,-1.4);S.add(tg);o.tg=tg;part(tg,cap(0.08,1.6),toon(0x8A5A2B),[0,0.8,0]);part(tg,new THREE.CylinderGeometry(0.42,0.42,0.06,28),toon(0xFFFFFF),[0,1.75,0.02],[1,1,1],[PI/2,0,0],0.008);
  part(tg,new THREE.CylinderGeometry(0.28,0.28,0.07,28),toon(0xE23B3B),[0,1.75,0.03],[1,1,1],[PI/2,0,0],0);part(tg,new THREE.CylinderGeometry(0.12,0.12,0.08,20),toon(0xFFFFFF),[0,1.75,0.04],[1,1,1],[PI/2,0,0],0);
  part(tg,SPH,toon(0x6B4226),[0,2.12,0],[0.22,0.22,0.22],[0,0,0],0.01);
  // giant ruler sign (S5)
  const rl=new THREE.Group();rl.position.set(1.3,0,-0.6);S.add(rl);o.ruler=rl;part(rl,new THREE.BoxGeometry(0.4,2.6,0.08),toon(0xF6D77A),[0,1.3,0],[1,1,1],[0,0,0],0.01);
  for(let i=0;i<=24;i++)part(rl,new THREE.BoxGeometry(i%4==0?0.2:0.1,0.018,0.02),basic(0x222222),[-0.2+(i%4==0?0.1:0.05),0.1+i*0.1,0.045],[1,1,1],[0,0,0],0);
  const lt=canvasTex(64,512);{const c=lt.ctx;c.clearRect(0,0,64,512);c.fillStyle='#222';c.font='900 34px Inter';c.textAlign='center';for(let i=0;i<=6;i++)c.fillText(String(i),40,512-(i*0.4/2.6*512+0.1/2.6*512)+12);lt.tx.needsUpdate=true}
  part(rl,new THREE.PlaneGeometry(0.4,2.6),new THREE.MeshBasicMaterial({map:lt.tx,transparent:true}),[0,1.3,0.046],[1,1,1],[0,0,0],0);
  o.mark=part(rl,new THREE.BoxGeometry(0.48,0.05,0.12),basic(0xE23B3B),[0,0.1,0.05],[1,1,1],[0,0,0],0);
  o.cam=new THREE.PerspectiveCamera(46,W/H,0.1,400);o.shot=(p,l)=>{o.cam.position.set(...sideP(p,l));o.cam.lookAt(...l);setBG('linear-gradient(#36B6F0 0%,#8FDCFF 55%,#D6F3FF 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- trophy stage ----------
const TR=(()=>{const S=new THREE.Scene();lights(S);const o={S};const Gd=toon(0xFFC83D);part(S,new THREE.PlaneGeometry(40,40),toon(0x2A1B4A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.CylinderGeometry(0.7,0.8,1.0,32),toon(0x3B2A6B),[1.0,0.5,0],[1,1,1],[0,0,0],0.012);const tp=new THREE.Group();tp.position.set(1.0,1.0,0);S.add(tp);o.trophy=tp;
  part(tp,new THREE.BoxGeometry(0.6,0.18,0.6),toon(0x5A3B24),[0,0.09,0],[1,1,1],[0,0,0],0.008);part(tp,cap(0.06,0.35),Gd,[0,0.4,0]);part(tp,new THREE.CylinderGeometry(0.36,0.14,0.5,24),Gd,[0,0.85,0],[1,1,1],[0,0,0],0.012);
  for(const s of [-1,1])part(tp,new THREE.TorusGeometry(0.14,0.035,8,16),Gd,[s*0.38,0.9,0],[1,1,1],[0,0,0],0.006);part(tp,SPH,toon(0xFFE58A),[0,1.12,0],[0.1,0.1,0.1],[0,0,0],0.006);
  part(S,new THREE.CylinderGeometry(0.5,1.8,6,32,1,true),new THREE.MeshBasicMaterial({color:0xFFF3C0,transparent:true,opacity:0.12,side:THREE.DoubleSide,depthWrite:false}),[0.5,3,0],[1,1,1],[0,0,0],0);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...sideP(p,l));o.cam.lookAt(...l);setBG('radial-gradient(circle at 50% 30%,#5A3B9E,#12082E 75%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
const XR=scene('stage');
// ---------- 2D ----------
function titleL(a){if(a<=0)return;g.save();g.globalAlpha=a;txt('COULD A REAL PERSON',W/2,190,64,{sw:15});txt('STRETCH LIKE',W/2,300,108,{fill:'#fff',sw:22});txt('LUFFY?!',W/2,430,140,{fill:YEL,sw:26});g.restore()}
function dashTo(x0,y0,x1,y1,col,t){g.save();g.setLineDash([26,18]);g.lineDashOffset=-t*120;g.lineCap='round';g.strokeStyle='#111';g.lineWidth=16;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle=col;g.lineWidth=8;g.stroke();g.restore()}
function xray(x,y,k,t){g.save();panel(x,y,940,520,'rgba(6,20,40,0.94)',CYAN,34);txt('X-RAY',x-380,y-215,34,{fill:CYAN,stroke:0,align:'left'});
  const pull=8*Math.sin(t*30)*clamp(k*3);g.translate(x-30+pull,y+10);g.fillStyle='#EAF6FF';g.strokeStyle='#111';g.lineWidth=6;
  const bone=(x0,len,w0)=>{const w=w0*1.7;{rr(x0,-w/2,len,w,w/2);g.fill();g.stroke();for(const e of [x0,x0+len]){g.beginPath();g.arc(e,0,w*0.85,0,7);g.fill();g.stroke()}}};
  bone(-330,250,34);g.save();g.translate(-40,0);bone(10,220,22);g.translate(0,44);bone(10,220,18);g.restore();for(let i=0;i<4;i++){g.save();g.translate(250,-40+i*34);bone(0,60+i*4,12);g.restore()}
  g.restore();lockIcon(x-300,y+175,0.7,0);lockIcon(x+20,y+175,0.7,0);txt("BONES DON'T STRETCH",x+60,y-215,46,{fill:'#fff',stroke:0});
  if(k>0.4){arrow(x+330,y+10,x+440,y+10,RED,18);txt('0%',x+300,y+120,90,{fill:RED,sw:16})}}
function skinPanel(x,y,k){g.save();panel(x,y,960,300,'rgba(10,12,25,0.92)',PINK,34);txt('STRETCHIEST SKIN EVER (1999)',x,y-105,40,{fill:PINK,stroke:0});
  const x0=x-420,L=840;g.fillStyle='#F6D77A';rr(x0,y-55,L,60,10);g.fill();g.strokeStyle='#111';g.lineWidth=5;g.stroke();for(let i=0;i<=24;i++){const xx=x0+i*L/24;g.beginPath();g.moveTo(xx,y-55);g.lineTo(xx,y-55+(i%4==0?36:20));g.stroke()}
  for(let i=0;i<=6;i++)txt(String(i),x0+i*L/6,y+24,28,{stroke:0});const f=clamp(k)*6.25/6;g.fillStyle=PINK;rr(x0,y+50,Math.min(L,L*f),46,23);g.fill();
  txt('15.8 CM (6.25 IN)',x,y+73,32,{fill:'#111',stroke:0});g.restore()}
function speedLines(t,cx,cy,a=1){g.save();g.globalAlpha=a;g.strokeStyle='rgba(255,255,255,0.8)';g.lineCap='round';for(let i=0;i<26;i++){const an=hash(i*3.3)*PI*2,r0=300+((t*900+hash(i)*400)%500);g.lineWidth=4+hash(i*2)*8;g.beginPath();g.moveTo(cx+Math.cos(an)*r0,cy+Math.sin(an)*r0);g.lineTo(cx+Math.cos(an)*(r0+160),cy+Math.sin(an)*(r0+160));g.stroke()}g.restore()}
// ---------- staging ----------
const OC=[0.45,1.8,7.8],OL=[0.45,1.45,-0.5];
function LL(x,y,z){holder.updateMatrixWorld(true);const w=holder.localToWorld(V(x,y,z));return L(w.x,w.y,w.z)}
function punchPose(t,o={}){P(t,{expr:'determined',reachR:LL(0.08,1.48,0.82),poleR:[0,-1,-0.4],curlR:1,armL:[0.7,0.4],bendL:1.9,curlL:1,legL:[0.55,0.3,0],legR:[-0.45,0.15,0],jump:-0.04+0.008*Math.sin(t*5),headPitch:-0.05,...o})}
function openShot(tt){BC.ruler.visible=false;putGuy(BC.S,-0.55,0,0.4,PI/2-0.35);punchPose(tt);BC.shot(OC,OL);
  const f=proj(handW('R'),BC.cam),c=proj(V(1.9,1.75,-1.4),BC.cam),sh=proj(holder.localToWorld(V(0.25,1.5,0)),BC.cam);return [f,c,sh]}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);BC.tg.visible=!(t>=CU.c4&&t<CU.c5);
  if(t<CU.c1){const [f,c]=openShot(t);if(t>0.35)dashTo(f[0]+40,f[1],c[0]-30,c[1],YEL,t);titleL(1-seg(t,CU.c1-0.25,CU.c1));comic('STREEETCH?!',W*0.5,1180,90,t,1.0,{life:1.6,rot:-0.06,fill:PINK})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(BC.S,0,0,0,0.6);P(t,{expr:'sad',armL:[0.15,0.1],armR:[0.15,-0.1],bendL:0.3,bendR:0.3,curlL:0.4,curlR:0.4,headPitch:0.25,jump:-0.03*seg(u,0,0.3)});
    BC.shot([0.9,1.8,3.4],[0,1.55,0]);flash(t,CU.c1,0.15);bigX(W/2,560,0.75,t,CU.c1+0.05);pill('NOPE!',W/2,240,96,RED,'#fff',t,CU.c1+0.05,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;putGuy(XR.S,0,0,0,-0.35);P(t,{expr:u<0.9?'confused':'thinking',reachL:L(-0.35,1.45,0.55),reachR:L(-0.05,1.35,0.6),poleL:[1,-0.5,0],poleR:[-1,-0.5,0],curlL:1,curlR:0.9,headYaw:-0.3,headPitch:0.2,look:-0.5,lookY:-0.4});
    XR.shot(mix([0.4,1.6,7.4],[0.3,1.55,6.6],ease(seg(u,0,1.9))),[0,1.75,0]);setBG('radial-gradient(circle at 50% 60%,#14506E,#041422 75%)');r.setClearColor(0,0);r.render(XR.S,XR.cam);flash(t,CU.c2,0.15);
    xray(W/2,470,seg(u,0.2,1.2),t);comic('TUG!',W*0.78,880,80,t,CU.c2+0.6,{life:0.6,rot:0.1,fill:YEL});comic('TUG!',W*0.24,960,80,t,CU.c2+1.1,{life:0.6,rot:-0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(TR.S,-0.5,0,0.5,0.45);P(t,{expr:'excited',wide:true,armL:[2.5,0.4],armR:[2.5,-0.4],bendL:0.5,bendR:0.5,curlL:0,curlR:0,jump:0.12*Math.max(0,Math.sin(u*7)),lookY:0.3});
    TR.trophy.rotation.y=t*1.2;TR.shot(mix([0.6,1.8,7.6],[0.5,1.7,6.8],ease(seg(u,0,1.87))),[0.3,1.25,0]);flash(t,CU.c3,0.15);
    pill('WORLD RECORD',W/2,240,76,YEL,'#111',t,CU.c3+0.05,CU.c4);pill('STRETCHIEST SKIN',W/2,380,56,PINK,'#fff',t,CU.c3+0.4,CU.c4);stars(W*0.66,760,t,5,110)}
  else if(t<CU.c5){const u=t-CU.c4;BC.ruler.visible=true;const k=seg(u,0.3,1.6);BC.mark.position.y=0.1+k*(0.4*6.25/2.6*2.6/2.6)*1;
    BC.mark.position.y=0.1+k*2.5;putGuy(BC.S,0.1,0,0.1,0.35);
    P(t,{expr:u<1.8?'shocked':'confused',wide:u<1.8,mouth:'o',reachL:L(1.0,1.4+0.04*Math.sin(t*3),-0.35),poleL:[1,-0.6,0],curlL:0.1,armR:[0.5,-0.3],bendR:1.4,curlR:0.6,headYaw:0.45,look:0.6,lookY:0.3});
    BC.shot(mix([1.4,1.9,6.4],[1.2,1.8,5.8],ease(seg(u,0,3.6))),[0.8,1.35,-0.3]);flash(t,CU.c4,0.15);
    skinPanel(W/2,330,k);if(u>1.9){g.save();g.globalAlpha=fade(t,CU.c4+1.9,CU.c5);panel(W/2,580,900,120,'rgba(10,12,25,0.92)',CYAN,30);txt('RARE CONDITION: EHLERS-DANLOS SYNDROME',W/2,582,32,{fill:'#fff',stroke:0});g.restore()}
    comic('ONLY 6"?!',W*0.74,1150,80,t,CU.c4+1.4,{life:1.0,rot:0.1,fill:YEL})}
  else if(t<CU.c6){const u=t-CU.c5;const wind=ease(seg(u,0.1,1.2)),hit=easeOut(seg(u,1.5,1.75));putGuy(BC.S,0,0,0,PI/2);
    const rx=lerp(lerp(0.25,0.32,wind),0.08,hit),ry2=lerp(1.4,1.48,hit),rz=lerp(lerp(0.15,-0.35,wind),0.82,hit);
    P(t,{expr:hit>0?'angry':'determined',wide:hit>0,reachR:LL(rx,ry2,rz),poleR:[0,-1,-0.4],curlR:1,armL:[0.7,0.4],bendL:1.9,curlL:1,legL:[0.55*Math.max(wind,hit),0.3,0],legR:[-0.45*Math.max(wind,hit),0.15,0],jump:-0.04*wind,headPitch:-0.05});
    holder.rotation.y=PI/2-0.25*wind*(1-hit);const[sx,sy]=shake(t,CU.c5+1.75,0.3,0.06);
    BC.shot(mix([3.4+sx,0.8+sy,4.6],[2.9+sx,0.9+sy,4.2],ease(seg(u,0,2.1))),[0.5,1.35,0]);flash(t,CU.c5,0.15);
    if(hit>0)speedLines(t,W*0.5,800,1-seg(u,1.9,2.17));pill('MIGHTIEST RUBBER PUNCH',W/2,240,58,ORG,'#111',t,CU.c5+0.05,CU.c6);comic('WHAM!',W*0.68,700,120,t,CU.c5+1.6,{life:0.6,rot:0.1,fill:YEL})}
  else{const tt=t-TT;const [f,c,sh]=openShot(tt);flash(t,CU.c6,0.15);const a=fade(t,CU.c6+0.05,TT-0.4,0.2);
    if(a>0){g.save();g.globalAlpha=a;g.strokeStyle='#111';g.lineWidth=16;g.beginPath();g.moveTo(sh[0],f[1]-90);g.lineTo(f[0]+30,f[1]-90);g.stroke();g.strokeStyle=GRN;g.lineWidth=8;g.stroke();
      txt("ARM'S LENGTH",(sh[0]+f[0])/2,f[1]-150,48,{fill:GRN,sw:12});dashTo(f[0]+40,f[1],c[0]-30,c[1],RED,t);cross((f[0]+c[0])/2,f[1]-60,1.2);g.restore()}
    titleL(seg(t,TT-0.7,TT-0.4))}
  vignette();captions(t)};
