// ===== Could a tiny tardigrade really survive on Mars? (wildcard / animals) =====
const TT=19.65;
const CU={c1:3.3,c2:6.05,c3:9.2,c4:12.5,c5:16.1,c6:18.05};
guy.outfit({hardhat:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF',BLU='#3FA8FF',TCOL='#F2C9A0';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- Mars set ----------
const MS=(()=>{const S=new THREE.Scene();lights(S);S.fog=new THREE.Fog(0xE9B08A,16,55);const o={S};
  part(S,new THREE.PlaneGeometry(300,300),toon(0xC8623A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<16;i++){const x=(hash(i*3.1)-0.5)*70,z=-10-hash(i*2.3)*40;part(S,SPH,toon(i%2?0xB4552F:0xD27448),[x,-1,z],[6+hash(i)*8,2+hash(i*5)*3,4+hash(i*7)*5],[0,hash(i)*3,0],0)}
  for(let i=0;i<5;i++)part(S,new THREE.TorusGeometry(0.8+hash(i)*0.8,0.12,8,30),toon(0xA84A28),[(hash(i*8)-0.5)*12,0.02,-3-hash(i*4)*10],[1,1,0.35],[-PI/2,0,0],0);
  for(let i=0;i<14;i++)part(S,SPH,toon(0x8A3E22),[(hash(i*4.4)-0.5)*14,0.1,-1.5-hash(i*6.6)*10],[0.2+hash(i)*0.5,0.18+hash(i*2)*0.2,0.25+hash(i*3)*0.4],[0,i,0],0.008);
  // little flag pole marker
  part(S,cap(0.025,1.4),toon(0xDDDDDD),[1.5,0.7,-0.8]);part(S,new THREE.PlaneGeometry(0.5,0.32),new THREE.MeshToonMaterial({color:0x3FA8FF,side:THREE.DoubleSide,gradientMap:GM}),[1.76,1.25,-0.8],[1,1,1],[0,0,0],0);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,200);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#C97B5A,#F0B48C 60%,#E9B08A)');r.render(o.S,o.cam)};return o})();
// magnifying glass in right hand
const BTN=new THREE.Group();holder.add(BTN);BTN.position.set(0.55,0,0.55);part(BTN,new THREE.CylinderGeometry(0.16,0.2,0.92,20),toon(0x55556A),[0,0.46,0],[1,1,1],[0,0,0],0.008);part(BTN,new THREE.CylinderGeometry(0.11,0.11,0.06,20),toon(0xFF2E2E),[0,0.95,0],[1,1,1],[0,0,0],0.005);BTN.visible=false;
const MG=new THREE.Group();guy.arms.R.userData.hd.add(MG);MG.position.set(0,-0.14,0.03);
part(MG,cap(0.03,0.22),toon(0x8C5E36),[0,-0.08,0]);part(MG,new THREE.TorusGeometry(0.15,0.025,10,28),toon(0x333344),[0,-0.36,0],[1,1,1],[0,PI/2,0],0);part(MG,new THREE.CircleGeometry(0.14,28),new THREE.MeshBasicMaterial({color:0xBFF4FF,transparent:true,opacity:0.45,side:THREE.DoubleSide}),[0,-0.36,0],[1,1,1],[0,PI/2,0],0);
// ---------- 2D: original cartoon water bear ----------
function bear(x,y,s,t,curl=0,face=1){g.save();g.translate(x,y);g.scale(s*face,s);g.lineWidth=7;g.strokeStyle='#111';
  if(curl<1){g.save();g.globalAlpha=1-curl;
    const wob=Math.sin(t*8);
    for(let i=0;i<4;i++){const lx=-90+i*58,ph=Math.sin(t*8+i*1.3)*10*(1-curl);g.fillStyle='#E8B48A';g.beginPath();rr(lx-16,30+ph*0.3,32,lerp(46,10,curl),14);g.fill();g.stroke();g.fillStyle='#111';for(let k=-1;k<=1;k++){g.beginPath();g.arc(lx+k*8,76+ph*0.3-curl*36,3,0,7);g.fill()}}
    g.fillStyle=TCOL;g.beginPath();g.ellipse(0,0,140,62,0.02*wob,0,7);g.fill();g.stroke();
    g.strokeStyle='rgba(0,0,0,0.25)';g.lineWidth=5;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*45,-55);g.quadraticCurveTo(i*45+8,0,i*45,55);g.stroke()}
    g.strokeStyle='#111';g.lineWidth=7;g.fillStyle=TCOL;g.beginPath();g.ellipse(140,-6,42,36,0,0,7);g.fill();g.stroke();
    g.fillStyle='#111';g.beginPath();g.arc(150,-16,6,0,7);g.fill();g.fillStyle='#E57A8A';g.beginPath();g.arc(176,2,10,0,7);g.fill();g.stroke();g.restore()}
  if(curl>0){g.save();g.globalAlpha=Math.min(1,curl*1.5);const R=70;g.fillStyle='#D9A877';g.beginPath();g.arc(0,10,R,0,7);g.fill();g.stroke();g.strokeStyle='rgba(0,0,0,0.3)';g.lineWidth=5;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*24-10,-50);g.quadraticCurveTo(i*24+8,10,i*24-10,70);g.stroke()}g.restore()}
  g.restore()}
function microscopeView(x,y,R,t){g.save();g.beginPath();g.arc(x,y,R,0,7);g.clip();g.fillStyle='#DFF7E8';g.fillRect(x-R,y-R,2*R,2*R);for(let i=0;i<14;i++){g.fillStyle='rgba(120,200,150,0.35)';g.beginPath();g.arc(x+(hash(i)-0.5)*2*R,y+(hash(i*3)-0.5)*2*R,12+hash(i*5)*30,0,7);g.fill()}
  bear(x+Math.sin(t*0.8)*40,y+10,1.0,t,0,1);g.restore();g.strokeStyle='#111';g.lineWidth=18;g.beginPath();g.arc(x,y,R,0,7);g.stroke();g.strokeStyle='#5A5A6A';g.lineWidth=9;g.stroke()}
function ruler(x,y,w,t){g.save();g.translate(x,y);g.fillStyle='#FFE48A';g.strokeStyle='#111';g.lineWidth=6;rr(-w/2,-34,w,68,10);g.fill();g.stroke();for(let i=0;i<=10;i++){const xx=-w/2+20+i*(w-40)/10;g.beginPath();g.moveTo(xx,-34);g.lineTo(xx,i%5?-14:0);g.stroke()}txt('1 MM',0,22,34,{fill:'#111',stroke:0});g.restore()}
function chamber(x,y,s,t,on){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,620,460,'rgba(30,18,40,0.95)',on?RED:'#888',40);
  for(let i=0;i<36;i++){const cx=-250+(i%9)*62,cy=-140+Math.floor(i/9)*80;g.fillStyle='#D9A877';g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.arc(cx,cy,20,0,7);g.fill();g.stroke()}
  if(on){for(let i=0;i<10;i++){const k=(t*2+i/10)%1;g.strokeStyle=`rgba(255,240,80,${1-k})`;g.lineWidth=8;g.beginPath();const xx=-280+hash(i)*560;g.moveTo(xx,-220+k*80);g.lineTo(xx+20,-180+k*80);g.stroke()}}g.restore()}
function trefoil(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.rotate(t*0.6);g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,0,100,0,7);g.fill();g.stroke();g.fillStyle='#111';for(let i=0;i<3;i++){const a=i*PI*2/3-PI/2;g.beginPath();g.moveTo(0,0);g.arc(0,0,85,a-0.5,a+0.5);g.closePath();g.fill()}g.fillStyle=YEL;g.beginPath();g.arc(0,0,22,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(0,0,14,0,7);g.fill();g.restore()}
function cutaway(x,y,s,t,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,720,640,'rgba(255,248,232,0.97)','#111',40);
  g.save();g.beginPath();rr(-350,-310,700,620,36);g.clip();g.fillStyle='#F0B48C';g.fillRect(-360,-320,720,200);
  const lay=[['#C8623A',-120],['#A84A28',0],['#7A3418',120]];lay.forEach(([c,yy])=>{g.fillStyle=c;g.fillRect(-360,yy,720,200)});
  for(let i=0;i<14;i++){g.fillStyle='rgba(0,0,0,0.15)';g.beginPath();g.arc(-320+hash(i)*640,-90+hash(i*3)*380,8+hash(i*5)*14,0,7);g.fill()}
  // UV rays bouncing off the surface
  for(let i=0;i<5;i++){const k=(t*1.4+i/5)%1,sx=-260+i*120;const yy=lerp(-300,-125,Math.min(1,k*2));g.strokeStyle=PUR;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(sx,-300);g.lineTo(sx+60*Math.min(1,k*2)*0.5,yy);if(k>0.5){g.lineTo(sx+30+(k-0.5)*120,-125-(k-0.5)*300)}g.stroke()}
  bear(0,170,0.55,t,1,1);g.restore();
  txt('UV',-300,-260,40,{fill:PUR,sw:8});txt('SURFACE',220,-145,34,{fill:'#fff',sw:8});
  g.strokeStyle=GRN;g.lineWidth=10;g.setLineDash([18,12]);g.beginPath();g.arc(0,175,70,0,7);g.stroke();g.setLineDash([]);g.restore()}
function yearCounter(x,y,v){g.save();panel(x,y,700,250,'rgba(10,12,25,0.92)',YEL,40);txt(Math.round(v).toLocaleString('en-US')+'+',x,y+10,130,{fill:YEL,sw:18});txt('YEARS',x,y+95,48,{fill:'#fff',sw:10});g.restore()}
// ---------- staging ----------
function openShot(tt){putGuy(MS.S,0,0,0.3,-0.25);MG.visible=false;const k=Math.sin(tt*2.2);
  P(tt,{expr:tt<1.0?'thinking':'excited',armR:[0.75+0.05*k,0.7],bendR:0.35,curlR:0.2,armL:[0.4,0.3],bendL:1.6,curlL:0.6,headPitch:0.3,headYaw:-0.1,jump:0.01*Math.sin(tt*2.4)});
  MS.shot(mix([1.6,2.1,6.6],[1.3,1.95,5.8],ease(seg(tt,0,CU.c1))),[0.05,1.5,0.3]);
  bear(W*0.27,1640,0.42,tt,0,1)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);MG.visible=false;BTN.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('COULD A TARDIGRADE',W/2,190,70,{sw:16});txt('SURVIVE',W/2,300,100,{fill:'#fff',sw:20});txt('ON MARS?!',W/2,440,140,{fill:ORG,sw:28});g.restore();
    comic('HUH?',W*0.78,860,90,t,1.2,{life:1.1,rot:0.12,fill:YEL})}
  else if(t<CU.c2){const v=t-CU.c1;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#7FE3B0,#0E3A2A 80%)');putGuy(S.S,0.1,0,0.3,-0.2);
    P(t,{expr:v<1.2?'shocked':'happy',mouth:v<1.2?'o':'grin',wide:v<1.2,armL:[1.2,0.4],armR:[1.2,0.4],bendL:1.2,bendR:1.2,curlL:0,curlR:0,jump:0.03*Math.abs(Math.sin(v*5))});
    S.shot([0,1.9,8.6],[0.1,2.7,0]);flash(t,CU.c1,0.15);
    microscopeView(W/2,640,310*pop(t,CU.c1+0.05),t);pill('A "WATER BEAR"',W/2,250,60,GRN,'#111',t,CU.c1,CU.c2);
    if(v>1.1){ruler(W/2,1030,520*pop(t,CU.c1+1.15),t);txtA('SMALLER THAN 1 MM!',W/2,1130,56,seg(v,1.3,1.5),{fill:'#fff',sw:12})}
    comic('AWW!',W*0.8,420,80,t,CU.c1+0.6,{life:0.9,rot:0.1,fill:PINK})}
  else if(t<CU.c3){const v=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#FFD27F,#8A4A12 80%)');putGuy(S.S,0.55,0,0,-0.4);
    const c=ease(seg(v,0.6,2.2));P(t,{expr:v<1.4?'confused':'smug',reachL:[0.32,1.25,0.62],reachR:[-0.32,1.25,0.62],poleL:[1,-0.4,0],poleR:[-1,-0.4,0],curlL:0.9,curlR:0.9,headPitch:0.25*c,jump:-0.03*c});
    S.shot([0,1.9,8.6],[0.3,2.0,0]);flash(t,CU.c2,0.15);
    for(let i=0;i<5;i++){const k=((t*0.8+i/5)%1);txtA('~',W*0.25+(i-2)*60,lerp(760,560,k),60,(1-c)*Math.sin(k*PI),{fill:'#7FD3FF',sw:8})}
    bear(W*0.33,820,1.2*pop(t,CU.c2+0.05),t,c,1);pill('DRIES UP INTO A BALL',W/2,280,56,ORG,'#111',t,CU.c2,CU.c3);
    if(v>2.3){const k=pop(t,CU.c2+2.35);g.save();g.translate(W*0.33,560);g.scale(k,k);txt('"TUN"',0,0,130,{fill:YEL,sw:24});g.restore()}}
  else if(t<CU.c4){const v=t-CU.c3;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#9B6BFF,#1A0A3A 80%)');putGuy(S.S,-0.45,0,0.3,0.45);
    BTN.visible=true;const push=v>0.4&&v<0.9?1:0;P(t,{expr:v<0.9?'determined':'excited',mouth:v<0.9?'smile':'grin',reachL:[0.55,1.1-0.05*push,0.55],poleL:[1,-0.4,0],curlL:push?0.9:0.4,armR:[0.6,0.2],bendR:1.6,curlR:0.6,headYaw:0.3,headPitch:0.1});
    S.shot([0,1.9,8.6],[0.3,2.2,0]);flash(t,CU.c3,0.15);
    chamber(W*0.6,640,1.0*pop(t,CU.c3+0.1),t,v>0.7);
    if(v>0.7){trefoil(W*0.86,1000,0.7*pop(t,CU.c3+0.75),t)}
    const k=pop(t,CU.c3+1.0);g.save();g.translate(W/2,270);g.scale(k,k);txt('6,000 TARDIGRADES',0,-30,70,{fill:'#fff',sw:16});txt('VS MARS CONDITIONS',0,55,56,{fill:ORG,sw:12});g.restore();
    comic('ZAP!',W*0.3,980,100,t,CU.c3+0.8,{life:0.8,rot:-0.1,fill:YEL})}
  else if(t<CU.c5){const v=t-CU.c4;putGuy(MS.S,-0.3,0,0.6,0.5);MG.visible=false;
    P(t,{expr:v<1.3?'thinking':'relieved',armR:[0.5,0.2],bendR:1.7,curlR:0.4,reachL:[0.35,1.3,0.55],poleL:[1,-0.4,0],curlL:0,headPitch:0.25,headYaw:0.4});
    MS.shot([0.6,1.6,7.2],[0.0,1.85,0.6]);flash(t,CU.c4,0.15);
    cutaway(W*0.58,700,0.95*pop(t,CU.c4+0.1),t,1);pill('SHIELDED FROM UV',W/2,280,62,PUR,'#fff',t,CU.c4+0.3,CU.c5);
    txtA('SAFE & ASLEEP',W*0.58,1080,52,seg(v,1.4,1.6),{fill:GRN,sw:12})}
  else if(t<CU.c6){const v=t-CU.c5;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#FF8A3D,#5A1A0A 80%)');putGuy(S.S,0,0,0.3,0);
    P(t,{expr:'excited',mouth:'grin',armL:[2.5+0.2*Math.sin(v*9),0.3],armR:[2.5+0.2*Math.sin(v*9+1),0.3],bendL:0.5,bendR:0.5,curlL:1,curlR:1,jump:0.08*Math.abs(Math.sin(v*7))});
    S.shot([0,1.9,8.6],[0,2.4,0]);flash(t,CU.c5,0.15);
    yearCounter(W/2,560,1000*easeOut(seg(v,0.1,1.7)));txtA('DORMANT',W/2,330,70,seg(v,0,0.2),{fill:'#fff',sw:14});
    bear(W*0.2,1180,0.5,t,1,1);comic('ZZZ',W*0.28,1080,60,t,CU.c5+0.3,{life:1.4,rot:-0.1,fill:'#fff'})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
