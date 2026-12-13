// ===== Why do you forget why you walked into a room? (body/everyday, doorway effect) =====
const TT=18.8;
const CU={c1:2.64,c2:4.08,c3:6.98,c4:9.81,c5:11.74,c6:14.11,c7:17.25};
guy.outfit({snapforward:1});
// ---------- two-room cutaway house ----------
const HS=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  const fl=canvasTex(256,256);{const c=fl.ctx;for(let i=0;i<8;i++){c.fillStyle=i%2?'#C8915A':'#B98250';c.fillRect(0,i*32,256,32);c.fillStyle='rgba(0,0,0,0.12)';c.fillRect(0,i*32,256,2)}fl.tx.wrapS=fl.tx.wrapT=THREE.RepeatWrapping;fl.tx.repeat.set(8,8)}
  part(S,new THREE.PlaneGeometry(30,30),new THREE.MeshToonMaterial({map:fl.tx,gradientMap:GM}),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  // back walls: living (left, purple) / kitchen (right, mint)
  part(S,new THREE.PlaneGeometry(10,4),toon(0x6A4BA0),[-5,2,-2.6],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(10,4),toon(0x9FE0CF),[5,2,-2.6],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(10,0.18,0.06),toon(0xEDE2CC),[-5,0.09,-2.57],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(10,0.18,0.06),toon(0xFFFFFF),[5,0.09,-2.57],[1,1,1],[0,0,0],0);
  // divider wall with doorway at x=0 (gap z -0.55..1.35)
  const WM=toon(0xF4EBD9);part(S,new THREE.BoxGeometry(0.22,3.2,2.05),WM,[0,1.6,-1.575],[1,1,1],[0,0,0],0.02);part(S,new THREE.BoxGeometry(0.22,0.75,1.9),WM,[0,2.825,0.4],[1,1,1],[0,0,0],0.02);
  const FR=toon(0xFFFFFF);for(const z of [-0.55,1.35])part(S,new THREE.BoxGeometry(0.3,2.45,0.08),FR,[0,1.225,z],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.3,0.08,1.98),FR,[0,2.47,0.4],[1,1,1],[0,0,0],0.01);
  const dr=new THREE.Group();dr.position.set(0.14,0,-0.55);dr.rotation.y=0.5;S.add(dr);part(dr,new THREE.BoxGeometry(1.25,2.4,0.07),toon(0xE0574F),[0.62,1.2,0],[1,1,1],[0,0,0],0.015);part(dr,SPH,toon(0xFFD23F),[1.1,1.15,0.06],[0.05,0.05,0.05],[0,0,0],0.005);
  o.doorTop=V(0,2.75,0.4);
  // living room: couch, lamp, frame, window
  const cg=new THREE.Group();cg.position.set(-3.1,0,-1.7);S.add(cg);part(cg,new THREE.BoxGeometry(2.6,0.45,1.0),toon(0x2FB5A8),[0,0.25,0],[1,1,1],[0,0,0],0.015);part(cg,new THREE.BoxGeometry(2.6,0.8,0.3),toon(0x27998E),[0,0.75,-0.38],[1,1,1],[0,0,0],0.015);for(const s of [-1,1])part(cg,new THREE.BoxGeometry(0.28,0.65,1.0),toon(0x27998E),[s*1.3,0.4,0],[1,1,1],[0,0,0],0.015);
  const lp=new THREE.Group();lp.position.set(-1.2,0,-2.1);S.add(lp);part(lp,cap(0.04,1.6),toon(0x2A2A35),[0,0.85,0]);part(lp,new THREE.CylinderGeometry(0.22,0.36,0.42,20,1,true),basic(0xFFE7A0,{side:THREE.DoubleSide}),[0,1.85,0],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(1.1,0.8,0.05),toon(0xFFD23F),[-2.7,2.3,-2.56],[1,1,1],[0,0,0],0.01);part(S,new THREE.PlaneGeometry(0.9,0.6),basic(0xFF8FB1),[-2.7,2.3,-2.53],[1,1,1],[0,0,0],0);part(S,SPH,basic(0xFFF2B0),[-2.55,2.38,-2.52],[0.12,0.12,0.01],[0,0,0],0);
  // kitchen: fridge, counter, cookie jar, shelf
  const fr=new THREE.Group();fr.position.set(3.4,0,-1.9);S.add(fr);part(fr,new THREE.BoxGeometry(1.1,2.5,0.9),toon(0xF4F4F8),[0,1.25,0],[1,1,1],[0,0,0],0.02);part(fr,new THREE.BoxGeometry(1.12,0.04,0.92),toon(0xBFC3CC),[0,1.6,0]);part(fr,cap(0.035,0.5),toon(0x888899),[-0.42,2.0,0.47]);part(fr,cap(0.035,0.4),toon(0x888899),[-0.42,1.1,0.47]);
  part(S,new THREE.BoxGeometry(1.9,0.9,0.7),toon(0xFF8FB1),[1.55,0.45,-2.2],[1,1,1],[0,0,0],0.02);part(S,new THREE.BoxGeometry(2.0,0.06,0.76),toon(0xF4F4F8),[1.55,0.93,-2.2],[1,1,1],[0,0,0],0.01);
  const jar=new THREE.Group();jar.position.set(1.2,0.96,-2.2);S.add(jar);part(jar,new THREE.CylinderGeometry(0.17,0.17,0.32,18),new THREE.MeshToonMaterial({color:0xBFE8FF,transparent:true,opacity:0.6,gradientMap:GM}),[0,0.16,0],[1,1,1],[0,0,0],0.008);part(jar,new THREE.CylinderGeometry(0.18,0.18,0.06,18),toon(0xC98B4A),[0,0.34,0]);for(let i=0;i<4;i++)part(jar,new THREE.CylinderGeometry(0.08,0.08,0.025,14),toon(0xC98B4A),[(i%2-0.5)*0.12,0.06+i*0.06,0.03],[1,1,1],[PI/2,0,i],0.004);
  part(S,new THREE.BoxGeometry(1.4,0.06,0.3),toon(0xFFFFFF),[1.8,2.2,-2.45],[1,1,1],[0,0,0],0.008);for(let i=0;i<3;i++)part(S,new THREE.CylinderGeometry(0.1,0.1,0.26,14),toon([0xFFD23F,0x3FA8FF,0xFF5E8A][i]),[1.4+i*0.4,2.36,-2.45],[1,1,1],[0,0,0],0.008);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#2A1848,#4A2F7A)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function cookie(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#D99A4E';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.arc(0,0,46,0,7);g.fill();g.stroke();g.fillStyle='#5A3218';for(const [a,b] of [[-18,-14],[14,-20],[20,12],[-10,18],[0,0]]){g.beginPath();g.arc(a,b,7,0,7);g.fill()}g.restore()}
function bubble(x,y,s,a,label='GET A SNACK'){if(s<=0.01)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.ellipse(0,0,230,120,0,0,7);g.fill();g.stroke();for(const [cx,cy,r2] of [[-120,150,28],[-160,205,16]]){g.beginPath();g.arc(cx,cy,r2,0,7);g.fill();g.stroke()}cookie(-120,0,1.2);txt(label,50,0,label.length>12?36:46,{fill:'#111',stroke:0,sw:0});g.restore()}
function burst(x,y,t,t0){const d=t-t0;if(d<0||d>0.5)return;g.save();g.strokeStyle='#fff';g.lineWidth=10;g.lineCap='round';for(let i=0;i<10;i++){const a=i/10*PI*2,r1=60+d*300,r2=r1+50;g.globalAlpha=1-d/0.5;g.beginPath();g.moveTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);g.lineTo(x+Math.cos(a)*r2,y+Math.sin(a)*r2);g.stroke()}g.restore()}
function qmarks(x,y,t,n=3){for(let i=0;i<n;i++){const ph=(t*0.9+i/n)%1;g.save();g.globalAlpha=Math.sin(ph*PI);txt('?',x+(i-1)*90+20*Math.sin(t*3+i),y-ph*120,90+i*10,{fill:[YEL,CYAN,PINK][i%3],sw:16});g.restore()}}
function clapper(x,y,s,open,label,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#22222C';g.strokeStyle='#111';g.lineWidth=8;rr(-220,-40,440,220,16);g.fill();g.stroke();txt(label,0,70,label.length>9?54:64,{fill:col,sw:0,stroke:0});
  g.save();g.translate(-220,-40);g.rotate(-0.55*open);g.fillStyle='#fff';rr(0,-60,440,60,8);g.fill();g.stroke();g.fillStyle='#22222C';for(let i=0;i<6;i++){g.beginPath();g.moveTo(20+i*75,-60);g.lineTo(60+i*75,-60);g.lineTo(30+i*75,0);g.lineTo(-10+i*75,0);g.closePath();g.fill()}g.restore();g.restore()}
function brain(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FF9EC4';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();for(let i=0;i<=12;i++){const a=PI+i/12*PI,rr2=150+14*Math.sin(i*2.3);i?g.lineTo(Math.cos(a)*rr2*1.25,Math.sin(a)*rr2*0.95):g.moveTo(Math.cos(a)*rr2*1.25,Math.sin(a)*rr2*0.95)}g.quadraticCurveTo(170,60,60,70);g.lineTo(-120,70);g.quadraticCurveTo(-200,60,-187,0);g.closePath();g.fill();g.stroke();
  g.strokeStyle='#D9658F';g.lineWidth=6;for(let i=0;i<5;i++){g.beginPath();g.arc(-120+i*60,-40+(i%2)*30,30,0.4,2.6);g.stroke()}g.beginPath();g.moveTo(0,-140);g.quadraticCurveTo(10,-60,0,40);g.stroke();g.restore()}
function drawer(x,y,s,k,slam){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#8A93A8';g.strokeStyle='#111';g.lineWidth=8;rr(-260,-160,520,320,18);g.fill();g.stroke();const out=lerp(140,0,slam);g.fillStyle='#A9B4C8';rr(-220,-120+0,440,120,12);g.fill();g.stroke();
  g.fillStyle='#C9D3E6';rr(-220-out*0.0,20,440,110,12);g.fill();g.stroke();g.fillStyle='#111';rr(-50,-70,100,20,8);g.fill();rr(-50,65,100,20,8);g.fill();txt('OLD SCENE',0,-30,34,{fill:'#111',stroke:0});
  if(k<1){const cy=lerp(-320,40,ease(k));g.save();g.translate(0,cy);g.rotate(0.15*(1-k));g.fillStyle='#FFF8E8';rr(-150,-50,300,100,10);g.fill();g.stroke();cookie(-95,0,0.6);txt('GET A SNACK',30,0,30,{fill:'#111',stroke:0});g.restore()}g.restore()}
function monitor(x,y,s,t,pass){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#15151C';g.strokeStyle='#111';g.lineWidth=10;rr(-330,-210,660,400,24);g.fill();g.stroke();g.save();g.beginPath();rr(-306,-186,612,352,10);g.clip();
  g.fillStyle='#3A2F6B';g.fillRect(-306,-186,612,352);g.fillStyle='#C8915A';g.beginPath();g.moveTo(-306,166);g.lineTo(-120,20);g.lineTo(120,20);g.lineTo(306,166);g.fill();g.fillStyle='#6A4BA0';g.beginPath();g.moveTo(-306,-186);g.lineTo(-120,-80);g.lineTo(-120,20);g.lineTo(-306,166);g.fill();g.beginPath();g.moveTo(306,-186);g.lineTo(120,-80);g.lineTo(120,20);g.lineTo(306,166);g.fill();
  const z=1+pass*1.6;g.fillStyle='#F4EBD9';g.fillRect(-60*z,-80*z+20,120*z,100*z);g.fillStyle='#E0574F';g.fillRect(-45*z,-65*z+20,90*z,85*z);g.restore();g.fillStyle='#22222C';rr(-60,190,120,40,6);g.fill();g.restore()}
function bulb(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFE14D';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,-20,60,0.75*PI-PI,0.25*PI);g.lineTo(26,50);g.lineTo(-26,50);g.closePath();g.fill();g.stroke();g.fillStyle='#BFC3CC';rr(-28,50,56,34,8);g.fill();g.stroke();g.strokeStyle='#FFE14D';g.lineWidth=10;g.lineCap='round';for(let i=0;i<7;i++){const a=-PI+i/6*PI;g.beginPath();g.moveTo(Math.cos(a)*85,-20+Math.sin(a)*85);g.lineTo(Math.cos(a)*115,-20+Math.sin(a)*115);g.stroke()}g.restore()}
// ---------- staging ----------
const OCAM=[[1.7,2.6,8.4],[1.5,2.5,7.6]],OLOOK=[0.9,1.75,0];
function openShot(tt){putGuy(HS.S,1.45,0,0.45,-0.35);
  P(tt,{expr:'confused',mouth:'o',mouthSize:0.6,reachR:L(1.15,2.42,0.62),poleR:[-1,0.4,-0.3],curlR:0.5+0.2*Math.sin(tt*14),armL:[0.35,0.1],bendL:1.2,curlL:0.6,headRoll:0.1+0.04*Math.sin(tt*2),headYaw:-0.2,look:0.5*Math.sin(tt*1.7)});
  HS.shot(mix(OCAM[0],OCAM[1],ease(seg(tt,0,CU.c1))),OLOOK);const h=proj(headW(0.3),HS.cam);qmarks(h[0],h[1]-60,tt)}
function walkGuy(t,x,dir,o={}){putGuy(HS.S,x,0,0.4,dir>0?PI/2:-PI/2);P(t,{...walk(t,8),...o})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0.15,0.45))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHY DO YOU FORGET',W/2,200,78,{sw:16});txt('WHY YOU',W/2,315,120,{fill:'#fff',sw:24});txt('WALKED IN?!',W/2,455,124,{fill:YEL,sw:24});g.restore();
    comic('WAIT...',W*0.27,1130,90,t,1.2,{life:1.2,rot:-0.1,fill:CYAN})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(HS.S,1.45,0,0.45,-1.0);
    P(t,{expr:'angry',mouth:'teeth',reachR:L(0.55,1.75,0.75),poleR:[-1,-0.3,0],curlR:0.15,armL:[0.5,0.2],bendL:1.6,curlL:1,headYaw:-0.4,jump:0.03*Math.abs(Math.sin(u*8))});
    const[sx,sy]=shake(t,CU.c1+0.5,0.3,0.06);HS.shot([1.7+sx,2.4+sy,7.4],[0.6,1.75,0.3]);flash(t,CU.c1,0.15);
    const d=proj(HS.doorTop,HS.cam);g.save();g.globalAlpha=easeOut(seg(u,0.4,0.6));for(const s of [-1,1]){g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.ellipse(d[0]+s*48,d[1]+120,30,36,0,0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(d[0]+s*40+12,d[1]+126,12,0,7);g.fill();g.lineWidth=12;g.beginPath();g.moveTo(d[0]+s*80,d[1]+70);g.lineTo(d[0]+s*20,d[1]+92);g.stroke()}g.restore();
    comic('THE DOOR!',W/2,300,130,t,CU.c1+0.55,{life:0.95,rot:-0.06,fill:RED})}
  else if(t<CU.c3){const u=t-CU.c2;const x=lerp(-2.3,1.0,seg(u,0.1,2.8));walkGuy(t,x,1,{expr:x<0?'happy':'confused',mouth:x<0?'smile':'o',mouthSize:0.6,headYaw:-0.5});
    const cx=lerp(-1.0,0.7,seg(u,0,2.8));HS.shot([cx+0.6,2.9,8.6],[cx,1.6,0]);flash(t,CU.c2,0.15);
    pill('NOTRE DAME STUDY',W/2,240,64,'#1F4FA8','#fff',t,CU.c2+0.05,CU.c3);
    const h=proj(headW(0.4),HS.cam),pass=x>-0.1;bubble(h[0]+120,h[1]-200,pass?0:0.75*pop(t,CU.c2+0.25),1);if(pass){const tp=CU.c2+(lerp(0.1,2.8,(-0.1+2.3)/3.3));burst(h[0]+120,h[1]-200,t,tp);comic('POOF!',h[0]+120,h[1]-200,110,t,tp,{life:0.7,fill:PINK})}}
  else if(t<CU.c4){const u=t-CU.c3;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#B0367A,#2A0A24 78%)');putGuy(S.S,0,0,0,0.1);
    P(t,{expr:u<1.7?'thinking':'shocked',wide:u>1.7,mouth:u<1.7?'smile':'o',reachR:L(-0.22,1.9,0.42),poleR:[-1,-1,0],curlR:0.8,armL:[0.4,0.1],bendL:1.5,curlL:0.7,headPitch:-0.05,headRoll:0.06*Math.sin(u*2)});
    S.shot(mix([0.7,1.0,10.5],[0.6,1.1,9.6],ease(seg(u,0,2.7))),[0.5,2.3,0]);flash(t,CU.c3,0.15);
    brain(W/2,330,0.95*pop(t,CU.c3+0.05),t);
    const c1o=1-ease(seg(u,0.8,1.05));clapper(W*0.36,720,0.85*pop(t,CU.c3+0.25),c1o,'LIVING ROOM',CYAN);if(u>0.8)comic('CLAP!',W*0.36,560,70,t,CU.c3+1.05,{life:0.5,fill:YEL});
    if(u>1.7){const c2o=seg(u,1.7,1.95);clapper(W*0.7,1000,0.85*pop(t,CU.c3+1.7),c2o,'KITCHEN',GRN)}txt('SCENE 1',W*0.36,590,40,{fill:'#fff',sw:8});if(u>1.7)txt('SCENE 2',W*0.7,870,40*pop(t,CU.c3+1.7),{fill:'#fff',sw:8})}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(HS.S,2.0,0,-0.2,0.2);
    P(t,{expr:u<1.0?'confused':'sad',mouth:'o',mouthSize:0.6,headYaw:0.6*Math.sin(u*3.2),armL:[0.6,0.1],armR:[0.6,-0.1],bendL:1.0,bendR:1.0,curlL:0.2,curlR:0.2,twistL:-0.2,twistR:0.2});
    HS.shot(mix([2.9,2.6,7.4],[2.6,2.5,6.8],ease(seg(u,0,1.9))),[2.1,1.9,-0.6]);flash(t,CU.c4,0.15);
    drawer(W/2,360,0.95,seg(u,0.2,0.95),ease(seg(u,0.95,1.1)));if(u>1.1)comic('FILED!',W*0.75,200,74,t,CU.c4+1.1,{life:0.7,rot:0.1,fill:YEL});
    const h=proj(headW(0.3),HS.cam);qmarks(h[0],h[1]-50,t)}
  else if(t<CU.c6){const u=t-CU.c5;const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#127A6E,#03261F 78%)');putGuy(S.S,0,0,0,0);props.pad.visible=true;props.pad.position.set(0,1.12,0.62);props.pad.rotation.set(0.5,0,0);
    const pa=props.pad.position;const ex=u>1.1?'shocked':'happy';P(t,{expr:ex,wide:u>1.1,mouth:u>1.1?'o':'grin',reachL:[pa.x+0.16,pa.y-0.02,pa.z+0.04],reachR:[pa.x-0.16,pa.y-0.02,pa.z+0.04],poleL:[1,-1,0],poleR:[-1,-1,0],curlL:0.7+0.2*Math.sin(t*20),curlR:0.7+0.2*Math.cos(t*23),headPitch:-0.1});
    S.shot(mix([0.3,0.9,10.4],[0.2,1.0,9.6],ease(seg(u,0,2.1))),[0,2.3,0]);flash(t,CU.c5,0.15);
    const pass=seg(u,0.3,1.0);monitor(W/2,420,1.15,t,pass);const bx=W/2,by=330;if(u<1.0)bubble(bx+40,by-30,0.5,1);else{burst(bx+40,by-30,t,CU.c5+1.0);comic('POOF!',bx+40,by-30,90,t,CU.c5+1.0,{life:0.6,fill:PINK})}
    pill('EVEN IN VIRTUAL ROOMS',W/2,720,56,PUR,'#fff',t,CU.c5+0.3,CU.c6)}
  else if(t<CU.c7){const u=t-CU.c6;const back=u>2.4;const x=lerp(1.2,-1.6,seg(u,0.3,2.3));
    if(!back)walkGuy(t,x,-1,{expr:'determined',mouth:'smile',headYaw:0.5});else{putGuy(HS.S,-1.6,0,0.4,0.3);P(t,{expr:'excited',mouth:'grin',armL:[2.5,0.2],armR:[0.4,0],bendL:0.5,bendR:0.9,curlL:0,curlR:1,jump:0.15*Math.max(0,Math.sin(seg(u,2.4,2.9)*PI))})}
    const cx=lerp(0.6,-0.9,seg(u,0,2.4));HS.shot([cx+0.6,2.9,8.6],[cx,1.6,0]);flash(t,CU.c6,0.15);
    pill('THE FIX: GO BACK!',W/2,240,72,GRN,'#111',t,CU.c6+0.05,CU.c7);
    if(back){const h=proj(headW(0.4),HS.cam);bulb(h[0]-150,h[1]-190,0.9*pop(t,CU.c6+2.4));bubble(h[0]+130,h[1]-220,0.62*pop(t,CU.c6+2.55),1,'GET A SNACK!');comic('AHA!',W*0.3,1150,110,t,CU.c6+2.45,{life:0.8,rot:-0.1,fill:YEL})}}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c7,0.15)}
  vignette();captions(t)};
