// ===== How long could you survive in Dune's desert without a stillsuit? (pop culture + body) =====
const TT=18.05;
const CU={c1:3.55,c2:8.2,c3:12.3,c4:14.25,c5:16.4};
guy.outfit({shades:1,bandana:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF',BLU='#3FA8FF',SAND='#E8B46A';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- original desert set ----------
const DS=(()=>{const S=new THREE.Scene();lights(S);S.fog=new THREE.Fog(0xF3C98B,18,60);const o={S};
  part(S,new THREE.PlaneGeometry(300,300),toon(0xE8B46A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<22;i++){const x=(hash(i*3.7)-0.5)*60,z=-6-hash(i*1.9)*40;part(S,SPH,toon(i%2?0xE2A85A:0xF0C27E),[x,-0.6,z],[4+hash(i)*6,1.6+hash(i*5)*2.6,3+hash(i*7)*4],[0,hash(i)*3,0],0)}
  // ripples
  for(let i=0;i<18;i++)part(S,new THREE.BoxGeometry(3+hash(i)*3,0.03,0.12),toon(0xD39A52),[(hash(i*9)-0.5)*10,0.015,-1-i*0.7],[1,1,1],[0,0.2*hash(i),0],0);
  for(let i=0;i<8;i++)part(S,SPH,toon(0xA8744A),[(hash(i*4.4)-0.5)*14,0.1,-2-hash(i*6.6)*10],[0.5+hash(i),0.35,0.5],[0,i,0],0.01);
  // a lonely empty canteen in the sand
  const cn=new THREE.Group();cn.position.set(1.1,0.12,0.9);cn.rotation.set(0,0.6,PI/2);S.add(cn);o.cn=cn;part(cn,new THREE.CylinderGeometry(0.14,0.14,0.08,20),toon(0x6E7F5A),[0,0,0],[1,1,1],[PI/2,0,0],0.006);part(cn,cap(0.025,0.06),toon(0x333333),[0,0.17,0]);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,200);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#FF9A3D,#FFD27F 55%,#F3C98B)');r.render(o.S,o.cam)};return o})();
// ---------- 2D ----------
function sun(x,y,R,t){g.save();g.translate(x,y);g.rotate(t*0.5);g.fillStyle='#FFB020';for(let i=0;i<12;i++){g.rotate(PI/6);g.beginPath();g.moveTo(R*0.9,-18);g.lineTo(R*1.45,0);g.lineTo(R*0.9,18);g.fill()}g.restore();g.fillStyle='#FFE14A';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(x,y,R,0,7);g.fill();g.stroke()}
function heatWaves(t,y0,n=5){g.save();g.strokeStyle='rgba(255,255,255,0.35)';g.lineWidth=6;for(let i=0;i<n;i++){const y=y0+i*60;g.beginPath();for(let x=0;x<=W;x+=20)g.lineTo(x,y+Math.sin(x*0.02+t*6+i)*10);g.stroke()}g.restore()}
function headW(dy=0.1,dz=0.2){holder.updateMatrixWorld(true);return guy.head.localToWorld(new THREE.Vector3(0,dy,dz))}
function sweat(t,cam,n=6,rate=1.4){const p=proj(headW(),cam);for(let i=0;i<n;i++){const k=((t*rate+i/n)%1);const sd=i%2?1:-1;const x=p[0]+sd*(60+k*110)+(hash(i)-0.5)*30,y=p[1]-20+k*k*300-Math.sin(k*PI)*90;g.globalAlpha=1-k*0.5;g.fillStyle='#7FD3FF';g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.moveTo(x,y-22);g.quadraticCurveTo(x+14,y+4,x,y+12);g.quadraticCurveTo(x-14,y+4,x,y-22);g.fill();g.stroke()}g.globalAlpha=1}
function thermo(x,y,s,f,lab){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,240,560,'rgba(255,248,232,0.97)','#111',36);
  g.fillStyle='#DDD';rr(-24,-230,48,330,24);g.fill();g.fillStyle=RED;rr(-24,100-330*f,48,330*f,24);g.fill();g.beginPath();g.arc(0,150,50,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,150,50,0,7);g.stroke();rr(-24,-230,48,330,24);g.stroke();
  g.restore();txt(lab,x,y+330*s,60*s+10,{fill:RED,sw:12})}
function jug(x,y,s,f,t){g.save();g.translate(x,y);g.scale(s,s);
  g.fillStyle='rgba(255,255,255,0.25)';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();rr(-130,-200,260,400,50);g.fill();g.stroke();
  g.save();g.beginPath();rr(-125,-195,250,390,46);g.clip();const lv=195-390*f;g.fillStyle='#3FA8FF';g.beginPath();g.moveTo(-130,lv);for(let xx=-130;xx<=130;xx+=10)g.lineTo(xx,lv+Math.sin(xx*0.05+t*8)*8);g.lineTo(130,200);g.lineTo(-130,200);g.closePath();g.fill();g.restore();
  g.strokeStyle='#111';g.lineWidth=10;g.beginPath();rr(-130,-200,260,400,50);g.stroke();for(let i=1;i<4;i++){g.beginPath();g.moveTo(80,195-i*97);g.lineTo(125,195-i*97);g.stroke()}g.restore()}
function bodyGauge(x,y,s,f,t,alarm){g.save();g.translate(x,y);g.scale(s,s);
  const path=new Path2D();path.arc(0,-230,70,0,7);path.roundRect(-120,-150,240,300,90);path.roundRect(-110,130,90,200,40);path.roundRect(20,130,90,200,40);path.roundRect(-175,-130,60,230,30);path.roundRect(115,-130,60,230,30);
  g.fillStyle='rgba(255,255,255,0.2)';g.fill(path);g.save();g.clip(path);const top=330-640*f;g.fillStyle=alarm&&Math.sin(t*16)>0?'#FF6B6B':'#3FA8FF';g.beginPath();g.moveTo(-200,top);for(let xx=-200;xx<=200;xx+=10)g.lineTo(xx,top+Math.sin(xx*0.05+t*6)*8);g.lineTo(200,340);g.lineTo(-200,340);g.closePath();g.fill();g.restore();
  g.strokeStyle='#111';g.lineWidth=10;g.stroke(path);g.restore()}
function siren(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);const on=Math.sin(t*14)>0;g.fillStyle=on?'#FF2E2E':'#8A1010';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,0,70,PI,0);g.lineTo(70,20);g.lineTo(-70,20);g.closePath();g.fill();g.stroke();g.fillStyle='#333';rr(-90,20,180,36,8);g.fill();g.stroke();
  if(on){g.strokeStyle='rgba(255,80,80,0.8)';g.lineWidth=10;for(const sd of [-1,1]){g.beginPath();g.moveTo(sd*95,-30);g.lineTo(sd*140,-60);g.stroke();g.beginPath();g.moveTo(sd*100,0);g.lineTo(sd*150,0);g.stroke()}}g.restore()}
function shadeIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FF6A8A';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,0,110,PI,0);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(0,0);g.lineTo(0,150);g.lineWidth=12;g.stroke();g.restore()}
function canteen(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#6E7F5A';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,0,90,0,7);g.fill();g.stroke();g.fillStyle='#333';rr(-18,-130,36,46,6);g.fill();g.stroke();txt('EMPTY',0,10,38,{fill:'#fff',sw:8});g.restore()}
function dayDial(x,y,R,f){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,25,0.92)';g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();
  for(let i=0;i<24;i++){const a=i/24*PI*2;g.strokeStyle='#555';g.lineWidth=i%6?4:10;g.beginPath();g.moveTo(Math.sin(a)*R*0.8,-Math.cos(a)*R*0.8);g.lineTo(Math.sin(a)*R*0.92,-Math.cos(a)*R*0.92);g.stroke()}
  g.strokeStyle=RED;g.lineWidth=R*0.12;g.beginPath();g.arc(0,0,R*0.62,-PI/2,-PI/2+PI*2*f);g.stroke();const a=PI*2*f;g.strokeStyle='#fff';g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(a)*R*0.7,-Math.cos(a)*R*0.7);g.stroke();
  txt('24 H',0,R*0.35,R*0.2,{fill:'#fff',stroke:0});g.restore()}
// ---------- staging ----------
function wipe(tt){const k=Math.sin(tt*5);return {reachR:[0.05+0.1*k,2.06,0.46],poleR:[-1,0.3,0],curlR:0.1}}
function openShot(tt){putGuy(DS.S,0,0,0.2,-0.25);DS.cn.visible=true;
  P(tt,{expr:tt<1.2?'confused':'scared',...wipe(tt),armL:[0.5,0.3],bendL:1.2,curlL:0.5,headRoll:0.04*Math.sin(tt*2),headPitch:-0.05,jump:0.01*Math.sin(tt*2.4)});
  DS.shot(mix([1.4,2.0,7.2],[1.1,1.9,6.2],ease(seg(tt,0,CU.c1))),[0.15,1.45,0]);sun(W*0.8,700,70,tt);heatWaves(tt,1050,3);sweat(tt,DS.cam,4,1.1)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);DS.cn.visible=true;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('HOW LONG IN THE',W/2,190,74,{sw:16});txt('DESERT WITHOUT A',W/2,290,84,{fill:'#fff',sw:18});txt('STILLSUIT?!',W/2,420,140,{fill:ORG,sw:28});g.restore();
    comic('SO HOT!',W*0.24,900,90,t,1.3,{life:1.3,rot:-0.1,fill:RED})}
  else if(t<CU.c2){const v=t-CU.c1;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#FFB347,#B8360B 80%)');putGuy(S.S,0,0,0.3,0.15);
    const fan=Math.sin(v*14);P(t,{expr:v<2?'shocked':'panic',mouth:'o',wide:v>2,armR:[1.9+0.35*fan,0.6],bendR:1.3,curlR:0,twistR:0.2,armL:[0.4,0.3],bendL:1.6,curlL:0.6,headYaw:0.2,jump:0.012*Math.sin(t*3)});
    S.shot([0,1.9,7.2],[0,1.95,0]);flash(t,CU.c1,0.15);sweat(t,S.cam,8,1.6);
    thermo(W*0.14,620,0.7*pop(t,CU.c1+0.1),0.3+0.65*easeOut(seg(v,0.1,1.2)),'50°C');
    pill('EXTREME HEAT',W/2,280,60,ORG,'#111',t,CU.c1,CU.c1+1.4);
    if(v>1.4){jug(W*0.84,640,0.7*pop(t,CU.c1+1.45),easeOut(seg(v,1.6,4.4)),t);const k=pop(t,CU.c1+2.4);g.save();g.translate(W/2,280);g.scale(k,k);txt('1.5 L OF SWEAT',0,-30,74,{fill:CYAN,sw:16});txt('EVERY HOUR',0,60,60,{fill:'#fff',sw:14});g.restore()}
    comic('DRIP DRIP',W*0.3,1150,70,t,CU.c1+1.6,{life:1.0,rot:0.08,fill:'#fff'})}
  else if(t<CU.c3){const v=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#FF6B8A,#4A0A2A 80%)');putGuy(S.S,0.4,0,0.3,-0.35);
    const dz=seg(v,1.6,3.2);P(t,{expr:v<1.6?'sad':'sleepy',armL:[0.3,0.1],armR:[0.3,0.1],bendL:0.6,bendR:0.6,curlL:0.4,curlR:0.4,headRoll:0.12*Math.sin(t*3)*dz,headPitch:0.2*dz,jump:0.01*Math.sin(t*2)});
    S.shot([0,1.9,8.4],[0.0,1.8,0]);flash(t,CU.c2,0.15);
    const f=1-0.1*easeOut(seg(v,0.4,2.2));bodyGauge(W*0.27,760,1.0*pop(t,CU.c2+0.1),f,t,v>2.2);txt(Math.round(f*100)+'%',W*0.27,1160,70,{fill:v>2.2?RED:CYAN,sw:14});
    const k=pop(t,CU.c2+0.6);g.save();g.translate(W/2,260);g.scale(k,k);txt('LOSE ~10% OF YOUR',0,-30,62,{fill:'#fff',sw:14});txt('BODY WEIGHT IN WATER',0,50,56,{fill:CYAN,sw:12});g.restore();
    if(v>3.0){siren(W*0.78,560,1.1*pop(t,CU.c2+3.0),t);txtA('EMERGENCY!',W/2,450,96,seg(v,3.0,3.15),{fill:RED,sw:18})}}
  else if(t<CU.c4){const v=t-CU.c3;putGuy(DS.S,lerp(-0.4,0.3,ease(seg(v,0,2))),0,-0.6,0.9);DS.cn.visible=false;
    P(t,{...walk(t,5),expr:'sad',headPitch:0.25,headYaw:-0.5,bendL:0.6,bendR:0.6});
    DS.shot([0.2,1.6,7.0],[0.1,1.85,-0.6]);sun(W*0.5,300,80,t);heatWaves(t,1000,4);flash(t,CU.c3,0.15);
    canteen(W*0.2,560,0.9*pop(t,CU.c3+0.1));cross(W*0.2,560,2.2*pop(t,CU.c3+0.5));
    if(v>1.0){shadeIcon(W*0.8,540,0.8*pop(t,CU.c3+1.05));cross(W*0.8,560,2.2*pop(t,CU.c3+1.3))}
    txtA('NO WATER',W*0.2,720,50,seg(v,0.2,0.35),{fill:'#fff',sw:12});txtA('NO SHADE',W*0.8,720,50,seg(v,1.1,1.25),{fill:'#fff',sw:12})}
  else if(t<CU.c5){const v=t-CU.c4;const S=scene('stage');setBG('linear-gradient(#2A1A4A,#FF7A3D 70%,#FFD27F)');putGuy(S.S,0,0,0.2,0);
    P(t,{expr:v<0.9?'scared':'shocked',mouth:'o',wide:v>0.9,armL:[0.5,0.4],armR:[0.5,0.4],bendL:1.9,bendR:1.9,curlL:1,curlR:1,jump:0.01*Math.sin(t*3)});
    S.shot([0,2.0,8.8],[0,2.5,0]);flash(t,CU.c4,0.15);
    dayDial(W/2,560,200*pop(t,CU.c4+0.1),0.85*easeOut(seg(v,0.2,1.4)));
    const k=pop(t,CU.c4+0.75);g.save();g.translate(W/2,240);g.scale(k,k);txt('LESS THAN',0,-40,70,{fill:'#fff',sw:16});txt('A DAY!',0,60,120,{fill:RED,sw:24});g.restore();
    txtA('(PLEASE STAY HYDRATED)',W/2,830,42,seg(v,1.2,1.4),{fill:'#fff',sw:10})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
