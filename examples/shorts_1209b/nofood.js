// ===== How long could you survive without food, like a Hunger Games tribute? (pop culture + body) =====
const TT=16.35;
const CU={c1:3.9,c2:6.7,c3:9.6,c4:12.4,c5:14.75};
guy.outfit({bandana:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF',BLU='#3FA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- forest arena set ----------
const AR=(()=>{const S=new THREE.Scene();lights(S);S.fog=new THREE.Fog(0xA8D8B0,14,42);const o={S};
  part(S,new THREE.PlaneGeometry(200,200),toon(0x5FA84A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  // stream
  o.water=new THREE.MeshToonMaterial({color:0x3FA8FF,gradientMap:GM});part(S,new THREE.PlaneGeometry(60,1.6),o.water,[0,0.01,1.6],[1,1,1],[-PI/2,0,0.12],0);
  for(let i=0;i<12;i++)part(S,SPH,toon(0x8C8C9C),[-6+i*1.1+hash(i)*0.4,0.05,1.6+(i*0.12-0.7)*0.12+(hash(i*3)<0.5?-0.85:0.85)],[0.25,0.12,0.2],[0,i,0],0.008);
  for(let i=0;i<34;i++){const x=(hash(i*2.3)-0.5)*30,z=-3-hash(i*5.7)*18;if(Math.abs(x)<1.6&&z>-4.5)continue;const tr=new THREE.Group();tr.position.set(x,0,z);const s=0.9+hash(i*9)*0.9;tr.scale.setScalar(s);S.add(tr);
    part(tr,cap(0.16,1.4),toon(0x6B4426),[0,0.8,0]);part(tr,new THREE.ConeGeometry(1.0,2.2,9),toon(i%3?0x2E7D4B:0x3C9A5A),[0,2.4,0],[1,1,1],[0,0,0],0.012);part(tr,new THREE.ConeGeometry(0.75,1.7,9),toon(0x3C9A5A),[0,3.4,0],[1,1,1],[0,0,0],0.012)}
  for(let i=0;i<10;i++)part(S,SPH,toon(0x4A8F3A),[(hash(i*4.4)-0.5)*16,0.2,-2-hash(i*6.6)*6],[0.7,0.45,0.6],[0,0,0],0.01);
  // stump with an empty plate
  const st=new THREE.Group();st.position.set(1.15,0,-0.2);S.add(st);o.st=st;part(st,new THREE.CylinderGeometry(0.42,0.48,0.75,20),toon(0x8A5A2B),[0,0.375,0],[1,1,1],[0,0,0],0.012);part(st,new THREE.CylinderGeometry(0.42,0.42,0.02,20),toon(0xD9B27A),[0,0.76,0],[1,1,1],[0,0,0],0);
  part(st,new THREE.CylinderGeometry(0.3,0.24,0.04,24),toon(0xFFFFFF),[0,0.79,0],[1,1,1],[0,0,0],0.006);for(let k=0;k<4;k++)part(st,SPH,toon(0xC99A5B),[(hash(k)-0.5)*0.3,0.82,(hash(k*3)-0.5)*0.3],[0.02,0.012,0.02],[0,0,0],0);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,120);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#7FC8F0,#CDEBD6 70%,#A8D8B0)');r.render(o.S,o.cam)};return o})();
// water bottle in right hand
const BT=new THREE.Group();guy.arms.R.userData.hd.add(BT);BT.position.set(0,-0.16,0.04);
part(BT,new THREE.CylinderGeometry(0.07,0.07,0.32,16),new THREE.MeshToonMaterial({color:0x7FD3FF,transparent:true,opacity:0.85,gradientMap:GM}),[0,-0.02,0],[1,1,1],[0,0,0],0.006);part(BT,new THREE.CylinderGeometry(0.04,0.04,0.06,12),toon(0x2C5DA8),[0,-0.2,0],[1,1,1],[0,0,0],0.004);
// ---------- 2D ----------
function battery(x,y,f,t){g.save();g.translate(x,y);g.fillStyle='#22222C';g.strokeStyle='#111';g.lineWidth=10;rr(-110,-260,220,500,30);g.fill();g.stroke();rr(-45,-300,90,44,10);g.fill();g.stroke();
  const col=f>0.5?GRN:f>0.2?ORG:RED;g.fillStyle=col;const hh=470*f;rr(-95,235-hh,190,hh,20);g.fill();
  txt(Math.round(f*100)+'%',0,-40,78,{fill:'#fff',sw:14});g.restore();txt('SUGAR TANK',x,y+320,52,{fill:YEL,sw:12})}
function flame(x,y,s,t){g.save();g.translate(x,y);g.scale(s*(1+0.06*Math.sin(t*20)),s*(1+0.08*Math.sin(t*17)));g.fillStyle=ORG;g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(0,-90);g.bezierCurveTo(60,-30,60,40,0,50);g.bezierCurveTo(-60,40,-60,-30,0,-90);g.fill();g.stroke();
  g.fillStyle=YEL;g.beginPath();g.moveTo(0,-30);g.bezierCurveTo(28,0,28,35,0,40);g.bezierCurveTo(-28,35,-28,0,0,-30);g.fill();g.restore()}
function fuelBar(y,lab,f,col,t,on){const x=W*0.12,w=W*0.76;txt(lab,x,y-50,48,{align:'left',fill:'#fff',sw:10});bar(x,y,w,64,f,col);if(on)flame(x+w*f+10,y+20,0.6,t)}
function calendar(x,y,s,d){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;rr(-170,-170,340,340,30);g.fill();g.stroke();g.fillStyle=RED;rr(-170,-170,340,90,30);g.fill();g.fillRect(-170,-110,340,30);g.strokeRect(-170,-170,340,340);
  txt('DAY',0,-122,46,{fill:'#fff',stroke:0});txt(String(d),0,40,150,{fill:'#111',stroke:0});g.restore()}
function drop(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=BLU;g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(0,-90);g.bezierCurveTo(70,0,60,70,0,70);g.bezierCurveTo(-60,70,-70,0,0,-90);g.fill();g.stroke();g.restore()}
function sun(x,y,R,t){g.save();g.translate(x,y);g.rotate(t*0.5);g.fillStyle='#FFB020';for(let i=0;i<12;i++){g.rotate(PI/6);g.beginPath();g.moveTo(R*0.9,-18);g.lineTo(R*1.45,0);g.lineTo(R*0.9,18);g.fill()}g.restore();g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(x,y,R,0,7);g.fill();g.stroke()}
// ---------- staging ----------
function openShot(tt){putGuy(AR.S,-0.25,0,0.15,0.3);BT.visible=false;const gr=seg(tt,0.9,1.3)*(1-seg(tt,2.6,3.0));
  const bL=guy.bellyPoint(0.5,-0.15,0.85),bR=guy.bellyPoint(-0.5,-0.15,0.85);
  P(tt,{expr:tt<0.9?'thinking':(gr>0?'shocked':'sad'),reachL:bL,reachR:bR,poleL:[1,-0.5,0],poleR:[-1,-0.5,0],curlL:0.3,curlR:0.3,headPitch:0.15+0.15*gr,headYaw:0.35*(1-gr),jump:0.01*Math.sin(tt*2.4)+0.015*gr*Math.sin(tt*40)});
  AR.shot(mix([2.1,2.3,8.8],[1.8,2.2,8.0],ease(seg(tt,0,CU.c1))),[0.45,1.2,0])}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);BT.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('HOW LONG',W/2,200,96,{sw:18});txt('WITHOUT',W/2,320,110,{fill:'#fff',sw:20});txt('FOOD?!',W/2,460,170,{fill:YEL,sw:30});g.restore();
    comic('GRRRWL',W*0.66,980,96,t,1.0,{life:1.4,rot:0.1,fill:ORG})}
  else if(t<CU.c2){const v=t-CU.c1;const S=scene('stage');setBG('gold');putGuy(S.S,-0.55,0,0,0.35);
    const tired=seg(v,1.2,2.4);P(t,{expr:tired>0.5?'sleepy':'confused',armL:[0.25,0.05],armR:[0.25,0.05],bendL:0.3+0.4*tired,bendR:0.3+0.4*tired,curlL:0.4,curlR:0.4,headPitch:0.35*tired,headRoll:0.1*tired,jump:-0.02*tired});
    S.shot([0,1.9,9.0],[0.3,1.9,0]);flash(t,CU.c1,0.15);battery(W*0.74,760,1-easeOut(seg(v,0.3,2.3)),t);
    pill('GONE IN UNDER 1 DAY',W/2,300,62,ORG,'#111',t,CU.c1+0.5,CU.c2);comic('ZZZ',W*0.28,700,90,t,CU.c1+1.9,{life:0.9,rot:-0.1,fill:'#fff'})}
  else if(t<CU.c3){const v=t-CU.c2;const S=scene('stage');setBG('pink');putGuy(S.S,0,0,0,0);const ms=v>2.0;
    P(t,{expr:ms?'shocked':'determined',mouth:ms?'o':'grin',wide:ms,armR:[2.2,0.2],bendR:ms?1.2:1.9,curlR:1,twistR:0.6,armL:[ms?1.0:0.4,0.4],bendL:ms?1.5:0.6,curlL:ms?0.2:0.6,headYaw:-0.35,jump:0.01*Math.sin(t*3)});
    S.shot([0,1.9,7.6],[0,2.2,0]);flash(t,CU.c3-CU.c3+CU.c2,0.15);
    panel(W/2,470,940,520,'rgba(10,12,25,0.88)',YEL,40);
    fuelBar(330,'1. SUGAR',0.02,GRN,t,false);fuelBar(470,'2. FAT',1-0.45*easeOut(seg(v,0.3,2.6)),YEL,t,v>0.3);txtA('3. MUSCLE',W*0.12,560,48,seg(v,1.8,2.0),{align:'left',fill:'#fff',sw:10});if(v>1.9){bar(W*0.12,610,W*0.76,64,1-0.25*easeOut(seg(v,2.1,2.9)),RED);if(v>2.1)flame(W*0.12+W*0.76*(1-0.25*easeOut(seg(v,2.1,2.9)))+10,630,0.6,t)}
    comic('UH OH',W*0.74,1000,90,t,CU.c2+2.15,{life:0.8,rot:0.1,fill:RED})}
  else if(t<CU.c4){const v=t-CU.c3;putGuy(AR.S,-0.3,0,0.65,0.5);BT.visible=true;const sip=Math.sin(v*5)>0.3?1:0;
    P(t,{expr:v<1.4?'relieved':'happy',reachR:[-0.12,1.78,0.44],poleR:[-1,-0.2,0],curlR:0.85,armL:[0.4,0.3],bendL:1.0,curlL:0.5,headPitch:-0.25,headYaw:-0.1});
    AR.shot([3.2,1.7,7.8],[0.2,1.6,0.6]);flash(t,CU.c3,0.15);
    calendar(W*0.74,640,0.9*pop(t,CU.c3+0.2),Math.max(1,Math.round(60*easeOut(seg(v,0.4,2.4)))));
    pill('~2 MONTHS WITH WATER',W/2,300,58,BLU,'#fff',t,CU.c3+0.3,CU.c4);txtA("DON'T TRY THIS!",W*0.74,900,46,seg(v,1.0,1.2),{fill:'#fff',sw:10});comic('GLUG',W*0.3,760,80,t,CU.c3+0.3,{life:0.8,rot:-0.1,fill:CYAN})}
  else if(t<CU.c5){const v=t-CU.c4;const S=scene('stage');setBG('linear-gradient(#FF9A3D,#FFD27F 55%,#E8B46A)');putGuy(S.S,0,0,0,0);
    P(t,{expr:'panic',armL:[2.2+0.2*Math.sin(v*10),0.5],armR:[2.2+0.2*Math.sin(v*10+1),0.5],bendL:0.5,bendR:0.5,curlL:0.1,curlR:0.1,jump:0.05*Math.abs(Math.sin(v*8))});
    S.shot([0,1.8,9.2],[0,2.4,0]);flash(t,CU.c4,0.15);sun(W*0.82,260,80,t);
    drop(W*0.18,900,1.0*pop(t,CU.c4+0.1));if(v>0.35){g.save();g.translate(W*0.18,900);g.scale(pop(t,CU.c4+0.35),pop(t,CU.c4+0.35));cross(0,0,3.0);g.restore()}
    const k=pop(t,CU.c4+0.9);g.save();g.translate(W/2,520);g.scale(k,k);txt('NO WATER =',0,-60,64,{fill:'#fff',sw:14});txt('A FEW DAYS!',0,50,110,{fill:RED,sw:22});g.restore()}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
