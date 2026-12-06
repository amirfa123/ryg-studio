// ===== What should you do if a jellyfish stings you on a Florida beach, like the ones in GTA 6? (useful scenario + GTA 6) =====
const TT=17.6;
const CU={c1:5.3,c2:6.5,c3:10.15,c4:12.1,c5:14.0,c6:15.95};
guy.outfit({snapback:1,chain:1,shades:1,capColor:0xFF3DA6});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);const pr=(cam,x,y,z)=>proj(V(x,y,z),cam);
// ---------- sunset beach ----------
const B=(()=>{const S=new THREE.Scene();const h=new THREE.HemisphereLight(0xFFE7D0,0x8A6A7A,1.5),d=new THREE.DirectionalLight(0xFFD6A8,2.2);d.position.set(-3,4,5);S.add(h,d);const o={S};
  part(S,new THREE.PlaneGeometry(200,120),toon(0xF2D59A),[0,0,40],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(200,200),toon(0x2EC4C9),[0,0.02,-100.6],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<60;i++)part(S,new THREE.PlaneGeometry(0.8+hash(i)*1.6,0.05),basic(0xBFF6F6),[(hash(i*3)-0.5)*40,0.03,-2-hash(i*7)*30],[1,1,1],[-PI/2,0,0],0);
  o.foam=part(S,new THREE.PlaneGeometry(200,0.35),basic(0xFFFFFF),[0,0.03,-0.75],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(200,1.2),toon(0xD9BC82),[0,0.005,0.0],[1,1,1],[-PI/2,0,0],0);
  // palms, umbrella, towel, lifeguard tower, shower, cooler + tub
  for(let k=-6;k<7;k++)palm(S,k*4.2+1.3,6.5+hash(k)*3,1.25,0.18+0.1*hash(k*3),hash(k*5)*6);palm(S,-4.6,1.8,1.3,0.25,0.5);palm(S,5.4,2.6,1.2,0.2,2.0);
  const um=new THREE.Group();um.position.set(-2.6,0,2.2);S.add(um);part(um,cap(0.04,2.4),toon(0xEEEEEE),[0,1.2,0]);for(let k=0;k<8;k++)part(um,new THREE.ConeGeometry(1.3,0.5,3,1,true,k/8*PI*2,PI/4),new THREE.MeshToonMaterial({color:k%2?0xFF3DA6:0xFFFFFF,gradientMap:GM,side:THREE.DoubleSide}),[0,2.45,0],[1,1,1],[0,0,0],0.008);
  part(S,new THREE.BoxGeometry(1.0,0.02,2.0),toon(0x3FA9F5),[-1.9,0.012,2.7],[1,1,1],[0,0.3,0],0);for(let k=0;k<4;k++)part(S,new THREE.BoxGeometry(1.0,0.022,0.18),toon(0xFFFFFF),[-1.9+Math.sin(0.3)*(k-1.5)*0.45,0.013,2.7+Math.cos(0.3)*(k-1.5)*0.45],[1,1,1],[0,0.3,0],0);
  const tw=new THREE.Group();tw.position.set(6.5,0,-0.2);S.add(tw);for(const [x,z] of [[-0.7,-0.7],[0.7,-0.7],[-0.7,0.7],[0.7,0.7]])part(tw,new THREE.BoxGeometry(0.12,2.2,0.12),toon(0xFFFFFF),[x,1.1,z]);part(tw,new THREE.BoxGeometry(1.8,0.12,1.8),toon(0xE84A5F),[0,2.25,0]);part(tw,new THREE.BoxGeometry(1.6,1.0,1.6),toon(0xFFFFFF),[0,2.8,0],[1,1,1],[0,0,0],0.01);part(tw,new THREE.BoxGeometry(2.0,0.15,2.0),toon(0xE84A5F),[0,3.4,0]);
  o.shower=new THREE.Group();o.shower.position.set(2.6,0,1.4);S.add(o.shower);part(o.shower,new THREE.CylinderGeometry(0.08,0.1,2.9,14),toon(0xC9D2DC),[0,1.45,0],[1,1,1],[0,0,0],0.008);part(o.shower,new THREE.CylinderGeometry(0.05,0.05,0.8,10),toon(0xC9D2DC),[-0.38,2.85,0],[1,1,1],[0,0,PI/2],0.006);part(o.shower,new THREE.CylinderGeometry(0.2,0.12,0.12,16),toon(0xC9D2DC),[-0.78,2.78,0],[1,1,1],[0,0,0],0.006);part(o.shower,new THREE.BoxGeometry(0.5,0.08,0.5),toon(0x9AA6B4),[0,0.04,0]);
  const cs=canvasTex(128,64);{const c=cs.ctx;c.fillStyle='#2E86DE';c.fillRect(0,0,128,64);c.fillStyle='#fff';c.font='900 30px Inter';c.textAlign='center';c.fillText('FRESH',64,42);cs.tx.needsUpdate=true}part(o.shower,new THREE.PlaneGeometry(0.4,0.2),new THREE.MeshBasicMaterial({map:cs.tx}),[0,1.7,0.11],[1,1,1],[0,0,0],0);
  o.soak=new THREE.Group();o.soak.position.set(-1.9,0,2.6);S.add(o.soak);o.soak.visible=false;part(o.soak,new THREE.BoxGeometry(0.9,0.42,0.6),toon(0xFFFFFF),[0,0.21,-0.05],[1,1,1],[0,0,0],0.015);part(o.soak,new THREE.BoxGeometry(0.92,0.1,0.62),toon(0x3FA9F5),[0,0.4,-0.05],[1,1,1],[0,0,0],0.01);
  part(o.soak,new THREE.CylinderGeometry(0.44,0.38,0.34,24,1,true),new THREE.MeshToonMaterial({color:0xB0BAC6,gradientMap:GM,side:THREE.DoubleSide}),[0,0.17,0.55],[1,1,1],[0,0,0],0.01);part(o.soak,new THREE.CircleGeometry(0.42,24),basic(0x8FDcff),[0,0.28,0.55],[1,1,1],[-PI/2,0,0],0);part(o.soak,new THREE.TorusGeometry(0.44,0.03,8,24),toon(0x8A94A0),[0,0.34,0.55],[1,1,1],[PI/2,0,0],0);
  // jellyfish
  o.jel=new THREE.Group();S.add(o.jel);const JM=new THREE.MeshToonMaterial({color:0xFF8FD8,gradientMap:GM,transparent:true,opacity:0.8});part(o.jel,new THREE.SphereGeometry(0.32,24,12,0,PI*2,0,PI/2),JM,[0,0,0],[1,0.8,1],[0,0,0],0.01);part(o.jel,new THREE.SphereGeometry(0.16,16,8,0,PI*2,0,PI/2),basic(0xFFD6F2),[0,0.02,0],[1,0.9,1],[0,0,0],0);
  for(let k=0;k<6;k++)part(o.jel,new THREE.TorusGeometry(0.3,0.022,6,16,PI*0.18),JM,[Math.cos(k*1.05)*0.24,0.0,Math.sin(k*1.05)*0.24],[1,1,1],[0,k,0],0);
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,300);o.shot=(p,l,t,fov=30)=>{o.foam.position.z=-0.75+0.08*Math.sin(t*1.5);o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);setBG(BGS.sunset);r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function zap(x,y,s,t,a=1){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineJoin='round';for(let i=0;i<5;i++){const an=i/5*PI*2+t*3;g.save();g.rotate(an);g.beginPath();g.moveTo(30,0);g.lineTo(60,-14);g.lineTo(70,10);g.lineTo(110,-6);g.lineWidth=16;g.stroke();g.strokeStyle=YEL;g.lineWidth=8;g.stroke();g.restore()}g.restore()}
function toilet(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-40,-110,80,70,12);g.fill();g.stroke();g.beginPath();g.ellipse(0,-20,70,26,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-60,-14);g.quadraticCurveTo(-50,60,-20,70);g.lineTo(20,70);g.quadraticCurveTo(50,60,60,-14);g.fill();g.stroke();g.restore()}
function nemo(x,y,s,t,k,fire){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,640,520,'rgba(10,8,30,0.94)',PINK,36);txt('STINGER CELLS',0,-210,46,{fill:PINK,sw:9});
  for(let i=0;i<6;i++){const cx=-210+(i%3)*210,cy=-60+Math.floor(i/3)*170;const on=fire&&k>i*0.12;g.fillStyle='#FFD6F2';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.ellipse(cx,cy,48,62,0,0,7);g.fill();g.stroke();
    if(!on){g.strokeStyle='#C9567A';g.lineWidth=5;g.beginPath();for(let j=0;j<28;j++){const a=j*0.7;g.lineTo(cx+Math.cos(a)*(8+j*1.1),cy+Math.sin(a)*(8+j*1.1)*1.2)}g.stroke();g.fillStyle='#111';g.beginPath();g.moveTo(cx-14,cy-58);g.lineTo(cx,cy-74);g.lineTo(cx+14,cy-58);g.fill()}
    else{const L=lerp(0,140,easeOut(clamp((k-i*0.12)*3)));g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(cx,cy-60);g.quadraticCurveTo(cx+20,cy-60-L*0.5,cx+(i%2?14:-14),cy-60-L);g.stroke();g.strokeStyle='#FF4A4A';g.lineWidth=5;g.stroke();zap(cx,cy-60-L,0.35,t,0.9)}}
  if(fire)for(let i=0;i<10;i++){const p=((t*1.6+i/10)%1);g.globalAlpha=1-p;g.fillStyle='#7FD3FF';g.strokeStyle='#111';g.lineWidth=4;const dx=-260+hash(i*3)*520,dy=-230+p*380;g.beginPath();g.moveTo(dx,dy-14);g.quadraticCurveTo(dx+10,dy+3,dx,dy+8);g.quadraticCurveTo(dx-10,dy+3,dx,dy-14);g.fill();g.stroke()}
  g.restore()}
function legPanel(x,y,s,t,k){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,700,560,'rgba(10,30,40,0.94)',CYAN,36);g.beginPath();g.rect(-340,-270,680,540);g.clip();
  g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=9;rr(-360,-90,760,200,100);g.fill();g.stroke();
  g.strokeStyle='rgba(230,60,80,0.75)';g.lineWidth=12;g.lineCap='round';for(let i=0;i<3;i++){g.beginPath();g.moveTo(-250,-20+i*40);g.bezierCurveTo(-120,-60+i*40,0,40+i*30,230,-10+i*35);g.stroke()}
  // tentacle being lifted
  const lift=ease(k);const ex=lerp(60,120,lift),ey=lerp(10,-210,lift);g.strokeStyle='#111';g.lineWidth=14;g.beginPath();g.moveTo(-240,lerp(10,-150,lift));g.bezierCurveTo(-120,lerp(-30,-260,lift),-20,lerp(50,-120,lift),ex,ey);g.stroke();g.strokeStyle='#FF8FD8';g.lineWidth=8;g.stroke();
  // tweezers
  g.save();g.translate(ex,ey);g.rotate(-0.7);g.fillStyle='#C9D2DC';g.strokeStyle='#111';g.lineWidth=7;for(const s2 of [-1,1]){g.beginPath();g.moveTo(0,s2*6);g.lineTo(260,s2*(26+10*(1-lift)));g.lineTo(260,s2*(42+10*(1-lift)));g.lineTo(0,s2*14);g.closePath();g.fill();g.stroke()}g.restore();
  g.restore();txt('NOT BARE HANDS',x,y+320*s,48*s/0.85,{fill:CYAN,sw:10})}
function thermo(x,y,s,k){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=9;rr(-30,-190,60,300,30);g.fill();g.stroke();g.beginPath();g.arc(0,140,52,0,7);g.fill();g.stroke();g.fillStyle='#FF5A3D';g.beginPath();g.arc(0,140,38,0,7);g.fill();rr(-16,lerp(120,-140,k),32,lerp(20,260,k),16);g.fill();g.restore()}
function steam(x,y,s,t,a=1){g.save();g.globalAlpha=a*0.85;g.strokeStyle='#fff';g.lineWidth=12*s;g.lineCap='round';for(let i=0;i<4;i++){const p=((t*0.7+i/4)%1);g.globalAlpha=a*(1-p);g.beginPath();const bx=x+(i-1.5)*40*s;for(let j=0;j<12;j++){const yy=y-p*160*s-j*10*s;g.lineTo(bx+Math.sin(j*0.7+t*4+i)*14*s,yy)}g.stroke()}g.restore()}
function stepTag(n,label,col,t,t0,t1){pill(n+'  '+label,W/2,300,62,col,'#111',t,t0,t1)}
function pour(x0,y0,x1,y1,t,a){if(a<=0)return;g.save();g.globalAlpha=a;g.strokeStyle='rgba(46,196,201,0.95)';g.lineWidth=26;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(x0+20,(y0+y1)/2,x1,y1);g.stroke();g.strokeStyle='#E8FFFF';g.lineWidth=6;g.stroke();for(let i=0;i<10;i++){const p=((t*2.4+i/10)%1);g.fillStyle='#BFF6F6';g.beginPath();g.arc(x1+(hash(i)-0.5)*90*p,y1+p*60,8,0,7);g.fill()}g.restore()}
// ---------- opening: wading at sunset, jellyfish drifts in ----------
const O0=[2.4,1.9,6.6],OL=[0,1.1,-3.0];
function jelAt(tt){const k=ease(seg(tt,0.8,2.5));return [lerp(-2.4,-0.45,k)+0.1*Math.sin(tt*1.3),0.06+0.03*Math.sin(tt*3),lerp(-2.2,-2.85,k)]}
function openShot(tt){const j=jelAt(tt);B.jel.position.set(...j);B.jel.scale.setScalar(1.7*(1+0.06*Math.sin(tt*4)));B.jel.visible=true;const hit=tt>2.55;
  putGuy(B.S,0,-0.45,-3.0,0.15);
  if(!hit)P(tt,{expr:'happy',mouth:'smile',armL:[0.5,0.4],armR:[0.5,-0.4],bendL:0.7,bendR:0.7,headYaw:0.25*Math.sin(tt*0.9),jump:0.015*Math.sin(tt*2)});
  else{const u=tt-2.55;P(tt,{expr:u<1.2?'shocked':'angry',wide:true,mouth:u<1.2?'o':'teeth',mouthSize:1.1,teethGap:0.5,armL:[2.6,0.6],armR:[2.6,-0.6],bendL:0.5,bendR:0.5,curlL:0,curlR:0,jump:0.35*Math.max(0,Math.sin(PI*seg(u,0,0.5)))+0.04*Math.abs(Math.sin(tt*14))*(u>0.5),headYaw:0.05*Math.sin(tt*30)})}
  B.shot(mix(O0,[2.1,1.85,5.8],ease(seg(tt,0,CU.c1))),OL,tt);
  if(hit){const c=pr(B.cam,-0.2,0.15,-2.85);zap(c[0],c[1],1.4,tt,1-seg(tt,4.6,5.2))}}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);B.jel.visible=false;B.soak.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT SHOULD YOU DO IF A',W/2,200,62,{sw:13});txt('JELLYFISH',W/2,310,140,{fill:'#FF8FD8',sw:28});txt('STINGS YOU?  (GTA 6 BEACH)',W/2,425,56,{fill:YEL,sw:12});g.restore();
    comic('ZAP!!',W*0.28,1060,120,t,2.6,{life:0.9,rot:-0.12,fill:YEL});comic('OWWW!',W*0.72,940,104,t,3.4,{life:1.1,rot:0.1,fill:'#FF4A4A'})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(B.S,-0.6,0,0.2,0.4);P(t,{expr:'shocked',wide:true,mouth:'o',mouthSize:0.9,armL:[0.9,0.9],armR:[0.9,-0.9],bendL:1.2,bendR:1.2,curlL:0,curlR:0,headYaw:0.35*Math.sin(t*14)});
    B.shot([-0.1,1.9,7.4],[-0.3,1.2,0],t,32);flash(t,CU.c1,0.15);
    const s=pop(t,CU.c1+0.05);g.save();g.translate(W*0.76,640);g.scale(s*0.72,s*0.72);panel(0,0,560,440,'rgba(20,10,30,0.92)','#FF4A4A',36);toilet(0,10,1.5);cross(0,0,2.2);g.restore();
    
    txt("DON'T PEE ON IT",W/2,290,96,{fill:'#FF4A4A',sw:20});stamp('MYTH',W*0.76,880,92,YEL,t,CU.c1+0.45)}
  else if(t<CU.c3){const u=t-CU.c2;const sx=2.6-0.78;const gx=lerp(-0.8,sx,ease(seg(u,0,1.0)));const at=u>1.0;putGuy(B.S,gx,0,1.4,at?0.5:PI/2);
    P(t,at?{expr:u<1.9?'happy':'shocked',mouth:u<1.9?'grin':'o',wide:u>1.9,reachR:[-0.15,2.0,0.25],poleR:[0,0,1],curlR:0.6,armL:[0.4,0.3],bendL:0.8}:{...walk(t,8),expr:'determined'});
    B.shot(mix([5.6,2.6,9.6],[5.0,2.5,8.8],ease(seg(u,0,3.6))),[1.3,1.4,1.2],t,32);flash(t,CU.c2,0.15);
    const hd=pr(B.cam,1.82,2.72,1.4),hb=pr(B.cam,gx,2.1,1.4);if(u>1.3&&u<2.0)pour(hd[0],hd[1],hb[0],hb[1],t,1);
    if(u>1.9){const s=pop(t,CU.c2+1.9);g.save();g.translate(hb[0],hb[1]+80);g.scale(s,s);cross(0,0,3.2);g.restore()}
    txt('NO FRESH WATER',W/2,290,100,{fill:'#7FD3FF',sw:20});
    if(u>2.25){const s=pop(t,CU.c2+2.25);g.save();g.translate(W*0.5,1000);g.scale(s,s);nemo(0,0,0.8,t,seg(u,2.4,3.4),true);g.restore();comic('PEW PEW PEW',W*0.5,760,74,t,CU.c2+2.5,{life:1.0,rot:-0.05,fill:PINK})}}
  else if(t<CU.c4){const u=t-CU.c3;const out=u<0.85;const gz=lerp(-2.6,0.2,ease(seg(u,0,0.85)));putGuy(B.S,0.4,0,gz,out?0:-0.5);
    props.bowl.visible=false;
    P(t,out?{...run(t),expr:'determined'}:{expr:'relieved',mouth:'smile',reachL:[0.35,1.1,0.55],reachR:[-0.05,1.25,0.6],curlL:0.8,curlR:0.8,tilt:0.12});
    B.shot(mix([-4.4,2.0,6.6],[-3.9,1.9,6.0],ease(seg(u,0,1.95))),[0.3,1.1,-0.6],t,32);flash(t,CU.c3,0.15);
    if(out)stepTag('1','GET OUT',GRN,t,CU.c3+0.05,CU.c3+0.85);else stepTag('2','RINSE: SEAWATER',CYAN,t,CU.c3+0.85,CU.c4);
    if(!out){const sea=pr(B.cam,0.42,1.6,gz+0.55),leg=pr(B.cam,0.3,0.45,gz+0.35);g.save();g.translate(sea[0],sea[1]);g.fillStyle='#FF8A3D';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(-50,-40);g.lineTo(50,-40);g.lineTo(38,40);g.lineTo(-38,40);g.closePath();g.fill();g.stroke();g.restore();pour(sea[0]+40,sea[1]-30,leg[0],leg[1],t,fade(t,CU.c3+1.0,CU.c4,0.15));check(W*0.82,620,1.6*pop(t,CU.c3+1.2))}
    comic('SALTY = SAFE',W*0.5,1150,76,t,CU.c3+1.2,{life:0.75,rot:-0.05,fill:CYAN})}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(B.S,-1.9,0.0,2.4,0.3);P(t,{...SIT,expr:u<0.9?'scared':'determined',reachL:[0.2,0.75,0.6],reachR:[-0.15,0.8,0.62],curlL:0.4,curlR:0.9,headPitch:0.3});
    B.shot([0.2,1.6,8.6],[-1.7,1.85,2.4],t,32);flash(t,CU.c4,0.15);
    stepTag('3','TWEEZERS OFF',PINK,t,CU.c4+0.05,CU.c5);const s=pop(t,CU.c4+0.1);g.save();g.translate(W*0.5,620);g.scale(s,s);legPanel(0,0,0.68,t,seg(u,0.4,1.6));g.restore();comic('YOINK!',W*0.75,1150,96,t,CU.c4+1.4,{life:0.6,rot:0.1,fill:YEL})}
  else if(t<CU.c6){const u=t-CU.c5;B.soak.visible=true;putGuy(B.S,-1.9,0.02,2.6,0);P(t,{...SIT,expr:u<0.8?'relieved':'happy',mouth:'smile',armL:[0.5,0.5],armR:[0.5,-0.5],bendL:1.2,bendR:1.2,curlL:0.5,curlR:0.5,headYaw:0.1*Math.sin(t*1.4)});
    B.shot(mix([0.2,2.0,8.4],[-0.1,1.9,7.7],ease(seg(u,0,1.9))),[-1.9,0.95,2.7],t,32);flash(t,CU.c5,0.15);
    const tb=pr(B.cam,-1.9,0.3,3.15);steam(tb[0],tb[1]-20,1.4,t,1);stepTag('4','SOAK IN HOT WATER',('#FF8A3D'),t,CU.c5+0.05,CU.c6);
    thermo(W*0.15,700,1.0*pop(t,CU.c5+0.1),seg(u,0.1,0.9));txtA('110-113°F',W*0.15,920,54,pop(t,CU.c5+0.3),{fill:'#FF8A3D',sw:12});txtA('NOT SCALDING',W*0.15,990,40,pop(t,CU.c5+0.3),{fill:'#fff',sw:9});
    txtA('20+ MIN',W*0.83,700,76,pop(t,CU.c5+0.6),{fill:YEL,sw:14});comic('AHHH',W*0.72,1080,96,t,CU.c5+0.9,{life:0.9,rot:0.08,fill:'#FF8A3D'})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
function stamp(s,x,y,size,col,t,t0){if(t<t0)return;const k=seg(t,t0,t0+0.18);const sc=lerp(2.2,1,easeOut(k));g.save();g.translate(x,y);g.rotate(-0.16);g.scale(sc,sc);g.globalAlpha=k;g.font=`900 ${size}px Inter`;const w=g.measureText(s).width+60;g.strokeStyle=col;g.lineWidth=14;rr(-w/2,-size*0.75,w,size*1.5,18);g.stroke();txt(s,0,4,size,{fill:col,stroke:'#fff',sw:10});g.restore()}
