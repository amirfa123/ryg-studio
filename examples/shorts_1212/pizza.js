// ===== How many pizzas would it take to feed everyone on Earth? (crazy what-if, everyone family) =====
const TT=17.3;
const CU={c1:3.2,c2:4.7,c3:6.1,c4:8.55,c5:11.42,c6:13.45,c7:15.65};
guy.outfit({chefhat:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#B59CFF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function mkPizza(par,R,pos){const p=new THREE.Group();p.position.set(...pos);par.add(p);part(p,new THREE.CylinderGeometry(R,R,0.06,32),toon(0xD9913E),[0,0,0],[1,1,1],[0,0,0],0.01);part(p,new THREE.CylinderGeometry(R*0.88,R*0.88,0.03,32),toon(0xFFD45A),[0,0.035,0],[1,1,1],[0,0,0],0);
  for(let i=0;i<9;i++){const a=i*2.4,rr2=R*0.6*Math.sqrt((i+0.5)/9);part(p,new THREE.CylinderGeometry(R*0.12,R*0.12,0.02,16),toon(0xC0392B),[Math.cos(a)*rr2,0.055,Math.sin(a)*rr2],[1,1,1],[0,0,0],0)}return p}
function boxTex(){const t=canvasTex(256,256);const c=t.ctx;c.fillStyle='#F4ECDD';c.fillRect(0,0,256,256);c.strokeStyle='#C9B89A';c.lineWidth=10;c.strokeRect(8,8,240,240);c.fillStyle='#E23B3B';c.beginPath();c.arc(128,118,60,0,7);c.fill();c.fillStyle='#fff';c.font='900 34px Inter';c.textAlign='center';c.fillText('HOT',128,112);c.fillText('PIZZA',128,146);t.tx.needsUpdate=true;return t.tx}
const BTX=boxTex();
const boxMats=[toon(0xE9DCC4),toon(0xE9DCC4),new THREE.MeshToonMaterial({color:0xffffff,map:BTX,gradientMap:GM}),toon(0xE9DCC4),toon(0xE9DCC4),toon(0xE9DCC4)];
const BOXG=new THREE.BoxGeometry(0.8,0.1,0.8);
// ---------- pizzeria ----------
const PZ=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  const ft=canvasTex(256,256);{const c=ft.ctx;for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.fillStyle=(x+y)%2?'#F4F0E6':'#D8433A';c.fillRect(x*32,y*32,32,32)}ft.tx.wrapS=ft.tx.wrapT=THREE.RepeatWrapping;ft.tx.repeat.set(6,6);ft.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(30,30),new THREE.MeshToonMaterial({color:0xffffff,map:ft.tx,gradientMap:GM}),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(30,10),toon(0xF6E7C8),[0,5,-3.4],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(30,0.5),toon(0x2E8A4E),[0,1.3,-3.38],[1,1,1],[0,0,0],0);
  // oven dome
  const ov=new THREE.Group();ov.position.set(-2.2,0,-2.6);S.add(ov);part(ov,new THREE.BoxGeometry(2.6,1.1,1.4),toon(0x8A5A3A),[0,0.55,0],[1,1,1],[0,0,0],0.02);part(ov,new THREE.SphereGeometry(1.15,32,16,0,PI*2,0,PI/2),toon(0xC4623A),[0,1.1,0],[1,0.9,0.6],[0,0,0],0.02);
  part(ov,new THREE.CircleGeometry(0.5,24,0,PI),basic(0x2A1208),[0,1.12,0.66],[1,1,1],[0,0,0],0);o.fire=basic(0xFF8A2A);part(ov,new THREE.CircleGeometry(0.32,20,0,PI),o.fire,[0,1.12,0.67],[1,1,1],[0,0,0],0);part(ov,cap(0.18,1.6),toon(0x8A5A3A),[0.3,2.6,-0.2]);
  // menu board
  const mt=canvasTex(512,300);{const c=mt.ctx;c.fillStyle='#1E2A22';c.fillRect(0,0,512,300);c.fillStyle='#FFE58A';c.font='900 56px Inter';c.textAlign='center';c.fillText('PIZZA',256,80);c.fillStyle='#fff';c.font='700 30px Inter';['CHEESE ......... 1','PEPPERONI ...... 1','8 BILLION ...... ?'].forEach((l,i)=>c.fillText(l,256,150+i*48));mt.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(2.4,1.4),new THREE.MeshBasicMaterial({map:mt.tx}),[2.3,2.3,-3.38],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(2.55,1.55,0.06),toon(0x6B4426),[2.3,2.3,-3.42],[1,1,1],[0,0,0],0);
  // counter
  const ct=new THREE.Group();ct.position.set(0,0,0.9);S.add(ct);part(ct,new THREE.BoxGeometry(4.6,1.05,1.0),toon(0xC9462F),[0,0.52,0],[1,1,1],[0,0,0],0.02);part(ct,new THREE.BoxGeometry(4.8,0.1,1.15),toon(0xF4F0E6),[0,1.1,0],[1,1,1],[0,0,0],0.015);
  o.pizza=mkPizza(ct,0.5,[0,1.18,0.1]);
  // falling boxes
  o.N=40;o.bx=[];for(let i=0;i<o.N;i++){const b=new THREE.Mesh(BOXG,boxMats);S.add(b);b.visible=false;o.bx.push(b)}
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
// ---------- crowd meadow ----------
const CR=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(500,500),toon(0x9BD86A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  const N=7000;const bG=new THREE.CapsuleGeometry(0.2,0.45,4,8);bG.translate(0,0.45,0);const hG=new THREE.SphereGeometry(0.2,10,8);hG.translate(0,1.02,0);
  o.cb=new THREE.InstancedMesh(bG,toon(0xFF6A3D),N);o.ch=new THREE.InstancedMesh(hG,toon(0xFFD23F),N);S.add(o.cb,o.ch);const m=new THREE.Matrix4();const c=new THREE.Color();
  for(let k=0;k<N;k++){const x=(hash(k*1.37)-0.5)*90,z=-2-hash(k*2.71)*120;m.makeTranslation(x+(Math.floor(-z)%2)*0.3,0,z);o.cb.setMatrixAt(k,m);o.ch.setMatrixAt(k,m);c.setHex([0xFF6A3D,0x3FA8FF,0xB59CFF,0x5BC26A,0xFF3DA6][k%5]);o.cb.setColorAt(k,c)}
  for(let i=0;i<8;i++)part(S,SPH,toon(0x7DC25A),[-120+i*35,-6,-160],[30,14,10],[0,0,0],0);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,600);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('day');r.render(S,o.cam)};return o})();
// ---------- tower in the sky ----------
const TW=(()=>{const S=new THREE.Scene();lights(S);const o={S};const N=260;o.im=new THREE.InstancedMesh(BOXG,boxMats,N);o.im.frustumCulled=false;S.add(o.im);o.N=N;
  o.clouds=[];for(let i=0;i<14;i++){const c=new THREE.Group();S.add(c);for(let k=0;k<4;k++)part(c,SPH,toon(0xffffff),[k*0.9-1.3,0.2*hash(k+i),0.3*hash(i*k)],[0.9+0.3*hash(i+k),0.6,0.7],[0,0,0],0.01);c.userData.y=3+i*2;c.userData.x=(i%2?1:-1)*(2.2+hash(i)*3);c.userData.z=-2-hash(i*3)*4;o.clouds.push(c)}
  o.ground=part(S,new THREE.PlaneGeometry(300,300),toon(0x7FC85A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,400);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
// slice in right hand
const SL=new THREE.Group();guy.arms.R.userData.hd.add(SL);SL.position.set(0,-0.14,0.06);
part(SL,new THREE.CylinderGeometry(0.42,0.42,0.04,1,1,false,-PI/10,PI/5),toon(0xFFD45A),[0,0,0],[1,1,1],[0,0,0],0.006);part(SL,new THREE.CylinderGeometry(0.44,0.44,0.07,6,1,true,-PI/10,PI/5),toon(0xD9913E),[0,0,0],[1,1,1],[0,0,0],0);
for(const [a,d] of [[0,0.2],[0.08,0.32],[-0.08,0.3]])part(SL,new THREE.CylinderGeometry(0.045,0.045,0.02,12),toon(0xC0392B),[Math.sin(a)*d,0.03,Math.cos(a)*d],[1,1,1],[0,0,0],0);
SL.rotation.set(PI/2,0,PI);
// box stack carried (holder child)
const CARRY=new THREE.Group();holder.add(CARRY);CARRY.position.set(0,1.25,0.85);for(let i=0;i<6;i++){const b=new THREE.Mesh(BOXG,boxMats);b.position.y=i*0.105;b.rotation.y=(hash(i)-0.5)*0.15;CARRY.add(b)}
// ---------- 2D ----------
function bigNum(s,x,y,size,col,t,t0){const k=pop(t,t0,0.3);if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);txt(s,0,0,size,{fill:col,sw:size*0.18});g.restore()}
function sliceIcon(x,y,s,c='#FFD45A'){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(0,90);g.lineTo(-70,-70);g.quadraticCurveTo(0,-100,70,-70);g.closePath();g.fill();g.stroke();g.fillStyle='#D9913E';g.beginPath();g.moveTo(-74,-70);g.quadraticCurveTo(0,-106,74,-70);g.lineTo(70,-56);g.quadraticCurveTo(0,-86,-70,-56);g.closePath();g.fill();g.stroke();
  g.fillStyle='#C0392B';for(const [px,py] of [[-20,-30],[22,-10],[-2,30]]){g.beginPath();g.arc(px,py,14,0,7);g.fill()}g.restore()}
function mathCard(x,y,s,t,t0){const k=pop(t,t0,0.3);if(k<=0)return;g.save();g.translate(x,y);g.scale(s*k,s*k);panel(0,0,900,520,'rgba(255,250,238,0.97)','#111',40);
  const a=seg(t,t0+0.1,t0+0.4),b=seg(t,t0+0.6,t0+0.9),c=seg(t,t0+1.1,t0+1.4);
  txtA('8.2 BILLION PEOPLE',0,-170,58,a,{fill:'#111',stroke:0});txtA('× 3 SLICES ÷ 8 PER PIZZA',0,-80,50,b,{fill:'#C0392B',stroke:0});
  g.fillStyle='#111';if(c>0)g.fillRect(-380,-30,760*c,8);if(c>0){g.save();g.translate(0,80);g.scale(0.8+0.2*backOut(c),0.8+0.2*backOut(c));txtA('≈ 3.1 BILLION',0,0,104,c,{fill:ORG,sw:16});g.restore();txtA('PIZZAS',0,180,64,c,{fill:'#111',stroke:0})}g.restore()}
function calendar(x,y,s,u){g.save();g.translate(x,y);g.scale(s,s);const M=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];const i=Math.min(11,Math.floor(u*6));
  g.fillStyle='rgba(0,0,0,0.3)';rr(-150,-160,310,330,26);g.fill();g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-160,-170,310,330,26);g.fill();g.stroke();g.fillStyle='#E23B3B';rr(-160,-170,310,90,26);g.fill();g.stroke();
  txt(M[i],-5,-122,60,{fill:'#fff',sw:0,stroke:0});txt(String(1+Math.floor((u*6%1)*28)),-5,40,120,{fill:'#111',stroke:0});g.restore()}
function earthMoon(x,y,s,f,t){g.save();g.translate(x,y);g.scale(s,s);const E=[-360,330],M=[360,-330];
  g.setLineDash([18,16]);g.strokeStyle='rgba(255,255,255,0.6)';g.lineWidth=6;g.beginPath();g.moveTo(...E);g.lineTo(...M);g.stroke();g.setLineDash([]);
  const tx=lerp(E[0],M[0],0.4*f),ty=lerp(E[1],M[1],0.4*f);g.strokeStyle='#111';g.lineWidth=34;g.lineCap='butt';g.beginPath();g.moveTo(...E);g.lineTo(tx,ty);g.stroke();g.strokeStyle='#F4ECDD';g.lineWidth=22;g.stroke();
  for(let k=0;k<20*f;k++){const q=k/50;g.fillStyle='#E23B3B';g.beginPath();g.arc(lerp(E[0],M[0],q),lerp(E[1],M[1],q),5,0,7);g.fill()}
  g.fillStyle='#2E86DE';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(E[0],E[1],120,0,7);g.fill();g.stroke();g.fillStyle='#5BC26A';g.beginPath();g.ellipse(E[0]-30,E[1]-20,50,35,0.4,0,7);g.fill();g.beginPath();g.ellipse(E[0]+45,E[1]+40,30,40,0.2,0,7);g.fill();
  g.fillStyle='#D9D9E0';g.beginPath();g.arc(M[0],M[1],70,0,7);g.fill();g.stroke();g.fillStyle='#B0B0BC';for(const [a,b,rr2] of [[-20,-15,14],[20,20,10],[10,-30,8]]){g.beginPath();g.arc(M[0]+a,M[1]+b,rr2,0,7);g.fill()}
  txt('EARTH',E[0],E[1]+170,44,{fill:'#fff',sw:10});txt('MOON',M[0],M[1]-110,44,{fill:'#fff',sw:10});
  if(f>0.05){g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(tx,ty,26,0,7);g.fill();g.stroke();txt('YOU',tx+70,ty+10,36,{fill:YEL,sw:9})}g.restore()}
// ---------- staging ----------
function behindCounter(t,o={}){putGuy(PZ.S,0,0,0,0);PZ.pizza.visible=true;P(t,o)}
const O0=[0,2.6,8.6],OL=[0,1.9,0];
function openShot(tt){setBG('#F6E7C8');PZ.fire.color.setHSL(0.07,1,0.55+0.05*Math.sin(tt*2*PI/1.2));PZ.bx.forEach(b=>b.visible=false);const sw=Math.sin(tt*2*PI/(TT/8));
  behindCounter(tt,{expr:'excited',mouth:'grin',reachL:[0.62,1.25,0.72+0.03*sw],reachR:[-0.62,1.25,0.72-0.03*sw],poleL:[1,-0.4,0],poleR:[-1,-0.4,0],curlL:0.5,curlR:0.5,headYaw:0.08*sw,headPitch:0.12});
  PZ.shot(mix(O0,[0,2.5,7.6],ease(seg(tt,0,CU.c1))),OL)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);SL.visible=false;CARRY.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('HOW MANY PIZZAS',W/2,220,92,{fill:'#fff',sw:20});txt('TO FEED',W/2,330,70,{sw:16});txt('EVERYONE ON EARTH?',W/2,450,80,{fill:YEL,sw:20});g.restore()}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(CR.S,0,0,0,0);const wv=Math.sin(u*9);
    P(t,{expr:'excited',mouth:'grin',armR:[2.6,-0.2+0.25*wv],bendR:0.4,curlR:0,armL:[0.4,0.2],bendL:1.0,headYaw:0.1});
    CR.shot(mix([0.5,3.2,7.5],[0,26,18],ease(seg(u,0.2,1.5))),mix([0,1.8,0],[0,0,-30],ease(seg(u,0.2,1.5))));flash(t,CU.c1,0.15);
    const n=Math.round(8.2e9*ease(seg(u,0,1.1)));panel(W/2,330,900,200,'rgba(10,12,30,0.88)',ORG,40);txt(n.toLocaleString('en-US'),W/2,310,92,{fill:YEL,sw:14});txt('PEOPLE',W/2,390,44,{fill:'#fff',sw:8});
    comic('HUNGRY!',W*0.72,1180,84,t,CU.c1+0.8,{life:0.6,rot:0.08,fill:ORG})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#FFB36B,#C2462E 85%)');putGuy(S.S,0,0,0,-0.2);SL.visible=true;
    const bite=Math.max(0,Math.sin(u*2*PI/0.62));P(t,{expr:bite>0.5?'happy':'excited',mouth:bite>0.5?'o':'grin',mouthSize:0.7,reachR:[-0.34,1.78-0.04*bite,0.5+0.05*bite],poleR:[-1,-0.6,0],curlR:0.8,twistR:1.4,armL:[0.4,0.3],bendL:1.5,curlL:0.6,headYaw:-0.1});
    S.shot([0,1.9,7.4],[0,1.9,0]);flash(t,CU.c2,0.15);
    for(let i=0;i<3;i++){const k=pop(t,CU.c2+0.15+i*0.4);if(k>0){sliceIcon(W*(0.25+0.25*i),500,0.9*k);txt(String(i+1),W*(0.25+0.25*i),640,70,{fill:'#fff',sw:12})}}
    pill('3 SLICES EACH',W/2,300,66,YEL,'#111',t,CU.c2,CU.c3);comic('NOM',W*0.75,1150,84,t,CU.c2+0.6,{life:0.5,rot:0.1,fill:'#fff'})}
  else if(t<CU.c4){const u=t-CU.c3;setBG('#F6E7C8');PZ.fire.color.setHSL(0.07,1,0.6);
    PZ.bx.forEach((b,i)=>{const st=0.3+i*0.04,fall=u-st;if(fall<0){b.visible=false;return}b.visible=true;const x=(hash(i*3.1)-0.5)*5,z=-0.6+hash(i*5.7)*1.0,y0=8;const land=1.16+0.1*(i%5);
      const y=Math.max(land,y0-9.8*0.5*fall*fall*1.6);b.position.set(x+(Math.abs(x)<0.6&&z>0.2?1.2:0),y,z<0.4&&Math.abs(x)<1.0?-1.4:z);b.rotation.set(0,hash(i)*3,0)});
    const sh=Math.sin(u*25);behindCounter(t,{expr:u<0.6?'shocked':'panic',wide:true,mouth:'o',mouthSize:1.2,reachL:[0.5,2.4,0.3],reachR:[-0.5,2.4,0.3],poleL:[1,0.2,0],poleR:[-1,0.2,0],curlL:0.3,curlR:0.3,jump:0.01*sh});
    PZ.shot([0,2.8,9.6],[0,2.0,0]);flash(t,CU.c3,0.15);mathCard(W/2,560,0.95,t,CU.c3+0.1);comic('WHOA!',W*0.22,1170,90,t,CU.c3+1.6,{life:0.7,rot:-0.1,fill:RED})}
  else if(t<CU.c5){const u=t-CU.c4;const C=scene('city');C.mood('sunset');C.car.c.visible=false;CARRY.visible=true;const x=-3+u*1.3;putGuy(C.S,x,0.18,-3.0,PI/2*0.35);
    P(t,{...walk(u,8),expr:'determined',mouth:'smile',reachL:[0.42,1.3,0.78],reachR:[-0.42,1.3,0.78],poleL:[1,-0.3,0],poleR:[-1,-0.3,0],curlL:0.6,curlR:0.6,headYaw:0.2});
    C.shot([x+1.8,2.6,4.6],[x,1.6,-3.0]);flash(t,CU.c4,0.15);calendar(W*0.76,620,0.9*pop(t,CU.c4+0.1),seg(u,0.1,2.1));
    pill('USA: ~3 BILLION PIZZAS A YEAR',W/2,300,54,RED,'#fff',t,CU.c4,CU.c5);comic('SAME AMOUNT!',W*0.3,1170,80,t,CU.c4+1.4,{life:1.0,rot:-0.06,fill:YEL})}
  else if(t<CU.c6){const u=t-CU.c5;const f=ease(seg(u,0,2.0));const n=Math.floor(lerp(8,TW.N,f));const m=new THREE.Matrix4();
    for(let i=0;i<TW.N;i++){m.makeRotationY((hash(i)-0.5)*0.2);m.setPosition(0,0.05+i*0.105,0);TW.im.setMatrixAt(i,m)}TW.im.count=n;TW.im.instanceMatrix.needsUpdate=true;
    const top=0.05+n*0.105;putGuy(TW.S,0,top,0,0.3);const sw=Math.sin(u*7);
    P(t,{expr:'excited',wide:true,mouth:'o',mouthSize:0.9,armL:[2.4,0.3+0.15*sw],armR:[2.4,-0.3-0.15*sw],bendL:0.4,bendR:0.4,curlL:0,curlR:0,jump:0.02*Math.abs(sw)});
    TW.ground.visible=f<0.3;TW.clouds.forEach(c=>c.position.set(c.userData.x,c.userData.y,c.userData.z));
    const c1=new THREE.Color(0x4FB8FF).lerp(new THREE.Color(0x0A0F2E),f),c2=new THREE.Color(0x9BDCFF).lerp(new THREE.Color(0x2A2A6E),f);setBG(`linear-gradient(#${c1.getHexString()},#${c2.getHexString()})`);
    TW.shot([4.6,top+0.6,9.5],[0,top+0.4,0]);flash(t,CU.c5,0.15);
    panel(W/2,330,820,190,'rgba(10,12,30,0.88)',YEL,40);txt(Math.round(154000*Math.pow(f,3)).toLocaleString('en-US')+' KM',W/2,315,90,{fill:YEL,sw:14});txt('OF PIZZA BOXES (5 CM EACH)',W/2,392,36,{fill:'#fff',sw:8});
    comic('HIGHER!',W*0.25,1170,84,t,CU.c5+0.9,{life:0.7,rot:-0.08,fill:CYAN})}
  else if(t<CU.c7){const u=t-CU.c6;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#1C1450,#05061A 80%)');
    g.save();for(let i=0;i<70;i++){g.fillStyle=`rgba(255,255,255,${0.4+0.6*hash(i)})`;g.fillRect(hash(i*3)*W,hash(i*7)*H,4,4)}g.restore();
    putGuy(S.S,-1.1,0,0,0.35);P(t,{expr:u<1.0?'shocked':'excited',wide:true,mouth:'o',mouthSize:0.9,armL:[2.3,0.4],bendL:0.3,curlL:0,armR:[0.4,-0.2],bendR:1.2,headPitch:-0.2,headYaw:0.3});
    S.shot([0,2.6,14],[0,4.6,0]);flash(t,CU.c6,0.15);earthMoon(W*0.48,700,0.95,ease(seg(u,0.05,1.0)),t);
    bigNum('40%',W*0.68,980,150,YEL,t,CU.c6+0.9);txtA('OF THE WAY TO THE MOON',W/2,300,54,seg(u,0.1,0.4),{fill:'#fff',sw:12})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c7,0.15)}
  vignette();captions(t)};
