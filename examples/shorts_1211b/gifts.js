// ===== How fast would you have to deliver presents to every kid on Earth in one night? (wildcard / holiday math) =====
const TT=18.35;
const CU={c1:4.6,c2:7.53,c3:10.27,c4:13.32,c5:16.75};
guy.outfit({snapback:1,capColor:0xE23B3B});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',BLU='#3FA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const GC=[0xE23B3B,0x2FB55A,0x3FA8FF,0xFFD23F,0xB59CFF,0xFF8FB1],RC=[0xFFD23F,0xFFFFFF,0xE23B3B,0x2FB55A,0xFFFFFF,0x3FA8FF];
function mkGift(par,x,y,z,s,i,ry=0){const gr=new THREE.Group();gr.position.set(x,y,z);gr.rotation.y=ry;gr.scale.setScalar(s);par.add(gr);const c=GC[i%6],rc=RC[i%6];
  part(gr,new THREE.BoxGeometry(1,1,1),toon(c),[0,0.5,0],[1,1,1],[0,0,0],0.02);part(gr,new THREE.BoxGeometry(1.02,1.02,0.16),toon(rc),[0,0.5,0],[1,1,1],[0,0,0],0);part(gr,new THREE.BoxGeometry(0.16,1.02,1.02),toon(rc),[0,0.5,0],[1,1,1],[0,0,0],0);
  for(const s2 of [-1,1])part(gr,new THREE.TorusGeometry(0.16,0.06,8,16),toon(rc),[s2*0.15,1.08,0],[1,1,1],[0,PI/2,s2*0.6],0);return gr}
// ---------- snowy rooftops ----------
BUILD.roofs=()=>{const S=new THREE.Scene();const h=new THREE.HemisphereLight(0xB8C8FF,0x2A2A4A,1.3),d=new THREE.DirectionalLight(0xDDE6FF,1.5);d.position.set(-3,8,5);S.add(h,d);const o={S};
  const pal=[0xC2553A,0x3B6EA8,0x6A8A3A,0x8E5AA8,0xD08A3A];const mkHouse=(par,x,z,i,s=1)=>{const hh=new THREE.Group();hh.position.set(x,0,z);hh.scale.setScalar(s);par.add(hh);const w=2.6+hash(i*3.1)*1.2,ht=2.2+hash(i*5.3)*1.6;
    part(hh,new THREE.BoxGeometry(w,ht,2.4),toon(pal[i%5]),[0,ht/2,0],[1,1,1],[0,0,0],0.015);part(hh,new THREE.CylinderGeometry(0.01,w*0.78,1.4,4,1),toon(0xF4F8FF),[0,ht+0.7,0],[1,1,1.25],[0,PI/4,0],0.015);
    for(const xx of [-w*0.25,w*0.25])part(hh,new THREE.PlaneGeometry(0.5,0.6),basic(hash(i+xx)<0.75?0xFFE7A0:0x2A2A4A),[xx,ht*0.55,1.21],[1,1,1],[0,0,0],0);
    part(hh,new THREE.BoxGeometry(0.4,0.9,0.4),toon(0x8A4A3A),[w*0.28,ht+0.9,-0.3],[1,1,1],[0,0,0],0.008);return hh};
  part(S,new THREE.PlaneGeometry(300,200),toon(0xE8F2FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<14;i++)mkHouse(S,-24+i*3.8+hash(i)*0.6,-7-hash(i*2)*2,i,1);
  for(let i=0;i<10;i++)mkHouse(S,-30+i*6.5,-18-hash(i*3)*4,i+20,1.6);
  // fast-moving row (blink shot)
  o.row=new THREE.Group();S.add(o.row);for(let i=0;i<40;i++)mkHouse(o.row,i*3.4,0,i+50,1);o.row.position.set(0,0,-5);o.row.visible=false;
  // flat roof platform + chimney + sack + gifts
  part(S,new THREE.BoxGeometry(5,2.2,3.2),toon(0x5A4A6A),[0,1.1,0.2],[1,1,1],[0,0,0],0.015);part(S,new THREE.BoxGeometry(5.1,0.18,3.3),toon(0xF4F8FF),[0,2.27,0.2],[1,1,1],[0,0,0],0.01);
  part(S,new THREE.BoxGeometry(0.7,1.3,0.7),toon(0x9A4A3A),[1.7,2.95,-0.9],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.85,0.16,0.85),toon(0xF4F8FF),[1.7,3.65,-0.9],[1,1,1],[0,0,0],0.006);
  part(S,SPH,toon(0xB8322E),[-1.55,2.9,-0.6],[0.62,0.6,0.55],[0,0,0],0.015);part(S,cap(0.12,0.2),toon(0xFFD23F),[-1.55,3.5,-0.6]);
  [[-1.95,2.36,0.35,0.45,0],[-1.45,2.36,0.65,0.38,1],[1.75,2.36,0.3,0.4,2],[1.4,2.36,0.85,0.32,3]].forEach(q=>mkGift(S,q[0],q[1],q[2],q[3],q[4],q[4]*0.5));
  // stars + moon
  const N=220,sg=new THREE.SphereGeometry(0.07,4,3);const im=new THREE.InstancedMesh(sg,basic(0xFFFFFF),N);const m=new THREE.Matrix4();for(let k=0;k<N;k++){m.makeTranslation((hash(k*1.7)-0.5)*100,6+hash(k*2.9)*30,-45);im.setMatrixAt(k,m)}S.add(im);part(S,SPH,basic(0xFFF6D0),[-10,15,-44],[2,2,2],[0,0,0],0);
  o.snow=[];o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,300);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#060B2A 0%,#18245A 55%,#3A3F7A 100%)');r.render(o.S,o.cam)};return o};
const RF=scene('roofs'),ST=scene('stage');
// falling gifts (stage)
const RAIN=stageProp('rain',gr=>{gr.userData.g=[];for(let i=0;i<60;i++){const q=mkGift(gr,0,0,0,0.38+hash(i*2.2)*0.2,i,hash(i)*3);gr.userData.g.push(q)}});
mkProp('gift',p=>{mkGift(p,0,-0.16,0,0.34,0,0.3)});
// ---------- 2D ----------
function globe2D(x,y,R,t,t0,night=0){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.fillStyle='#2E86DE';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,0,R,0,7);g.fill();
  g.save();g.beginPath();g.arc(0,0,R,0,7);g.clip();const sh=(t*0.25)%1;g.fillStyle='#5BC26A';for(let i=0;i<7;i++){const px=((hash(i*3)+sh)%1)*R*3.2-R*1.6,py=(hash(i*7)-0.5)*R*1.4;g.beginPath();g.ellipse(px,py,R*(0.25+0.2*hash(i)),R*(0.18+0.15*hash(i*2)),hash(i)*2,0,7);g.fill()}
  if(night>0){g.fillStyle='rgba(5,10,40,0.6)';const nx=((t*0.4)%1)*R*4-R*2;g.fillRect(nx-R*0.9,-R,R*1.8,R*2)}
  g.fillStyle=YEL;for(let i=0;i<160;i++){if(t<t0+0.2+i*0.006)continue;const a=hash(i*1.9)*PI*2,rr2=Math.sqrt(hash(i*3.3))*R*0.92;g.beginPath();g.arc(Math.cos(a)*rr2,Math.sin(a)*rr2,R*0.025,0,7);g.fill()}
  g.restore();g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,0,R,0,7);g.stroke();g.restore()}
function counterTxt(v,x,y,size,col){txt(Math.round(v).toLocaleString('en-US'),x,y,size,{fill:col,sw:size*0.18})}
function clockBig(x,y,R,t,t0,f){const k=pop(t,t0);if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.fillStyle='#FFF8E8';g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();
  for(let i=0;i<12;i++){const a=i/12*PI*2;g.lineWidth=8;g.beginPath();g.moveTo(Math.sin(a)*R*0.78,-Math.cos(a)*R*0.78);g.lineTo(Math.sin(a)*R*0.9,-Math.cos(a)*R*0.9);g.stroke()}
  const ha=f*30/12*PI*2,ma=f*30*PI*2;g.lineCap='round';g.lineWidth=14;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(ha)*R*0.45,-Math.cos(ha)*R*0.45);g.stroke();g.strokeStyle='#E23B3B';g.lineWidth=9;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(ma)*R*0.7,-Math.cos(ma)*R*0.7);g.stroke();g.restore()}
function speedLines(t,a){if(a<=0)return;g.save();g.globalAlpha=a*0.6;g.strokeStyle='#fff';g.lineWidth=6;for(let i=0;i<18;i++){const y=200+hash(i*3.3)*1500,x=((hash(i*7.1)*W*2-t*3200)%(W*1.6)+W*1.6)%(W*1.6)-W*0.3;g.beginPath();g.moveTo(x,y);g.lineTo(x+260+hash(i)*200,y);g.stroke()}g.restore()}
// ---------- staging ----------
const O_CAM=[0.4,4.6,11.6],O_LOOK=[0,4.0,0];
function openShot(tt){putGuy(RF.S,0,2.36,0.3,-0.1);props.gift.visible=true;props.gift.position.set(-0.02,1.32,0.62);props.gift.rotation.set(0,0.3,0);
  P(tt,{expr:tt<2.2?'happy':'thinking',mouth:tt<2.2?'grin':'smile',reachL:[0.24,1.32,0.62],poleL:[1,-0.5,0],curlL:0.3,reachR:[-0.26,1.32,0.62],poleR:[-1,-0.5,0],curlR:0.3,headYaw:0.15*Math.sin(tt*0.9),headPitch:-0.05,jump:0.012*Math.sin(tt*2.4)});
  RF.shot(mix(O_CAM,[0.3,4.45,10.8],ease(seg(tt,0,CU.c1))),O_LOOK)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();holder.rotation.set(0,0,0);guy.root.rotation.set(0,0,0);RAIN.visible=false;RF.row.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('HOW FAST TO DELIVER',W/2,300,80,{sw:18});txt('TO EVERY KID',W/2,410,100,{fill:'#fff',sw:20});txt('ON EARTH?!',W/2,550,140,{fill:YEL,sw:28});g.restore()}
  else if(t<CU.c2){const v=t-CU.c1;setBG('radial-gradient(circle at 50% 40%,#3A1670,#12082E 78%)');putGuy(ST.S,0,0,0,0);props.gift.visible=true;props.gift.position.set(-0.02,1.32,0.62);
    P(t,{expr:v<1.0?'excited':'shocked',wide:v>1.0,mouth:'o',mouthSize:v<1?0.6:1.2,reachL:[0.24,1.32,0.62],poleL:[1,-0.5,0],curlL:0.3,reachR:[-0.26,1.32,0.62],poleR:[-1,-0.5,0],curlR:0.3,headPitch:-0.1,jump:v>1&&v<1.3?0.05*Math.sin((v-1)/0.3*PI):0});
    ST.shot([0,1.0,12.5],[0,3.1,0]);flash(t,CU.c1,0.15);globe2D(W/2,540,300,t,CU.c1+0.05);
    const f=easeOut(seg(t,5.25,6.9));counterTxt(f*2.4e9,W/2,960,96,YEL);txtA('KIDS',W/2,1060,64,seg(t,5.4,5.6),{fill:'#fff',sw:12});comic('WHOA',W*0.78,320,90,t,6.9,{life:0.6,rot:0.1,fill:PINK})}
  else if(t<CU.c3){const v=t-CU.c2;setBG('radial-gradient(circle at 50% 40%,#1F4FA8,#081633 78%)');putGuy(ST.S,0.9,0,0.3,-0.5);props.gift.visible=true;props.gift.position.set(-0.02,1.32,0.62);
    {const {armL,armR,bendL,bendR,...rn}=run(t);P(t,{...rn,expr:'determined',mouth:'o',mouthSize:0.7,reachL:[0.24,1.32,0.62],poleL:[1,-0.5,0],curlL:0.3,reachR:[-0.26,1.32,0.62],poleR:[-1,-0.5,0],curlR:0.3})}
    ST.shot([0,1.5,11],[0,2.6,0]);flash(t,CU.c2,0.15);speedLines(t,1);globe2D(W*0.33,560,240,t,CU.c2+0.05,1);clockBig(W*0.72,430,140,t,CU.c2+0.3,seg(t,CU.c2+0.3,10.1));
    const hrs=Math.round(30*easeOut(seg(t,CU.c2+0.3,10.1)));txt(hrs+' HOURS',W*0.72,640,70,{fill:YEL,sw:14});pill('TIME ZONES',W*0.33,250,58,CYAN,'#111',t,CU.c2+0.1,CU.c3)}
  else if(t<CU.c4){const v=t-CU.c3;setBG('radial-gradient(circle at 50% 40%,#8E1B2E,#22060C 78%)');putGuy(ST.S,0,0,0,0);RAIN.visible=true;
    RAIN.userData.g.forEach((q,i)=>{const t0=hash(i*5.7)*2.6,x=(hash(i*1.3)-0.5)*4.6,z=-1.6+hash(i*2.9)*2.4;if(Math.abs(x)<0.9&&z>-0.8){q.visible=false;return}q.visible=v>t0;const d=v-t0;const land=0.0+Math.floor(hash(i*9.1)*3)*0.38;const y=Math.max(land,6-9*d*d);q.position.set(x,y,z);q.rotation.set(y>land?d*4:0,hash(i)*3,y>land?d*3:0)});
    const j=Math.sin(t*9);P(t,{expr:v<1.4?'panic':'scared',wide:true,mouth:'o',mouthSize:1.3,armL:[2.4+0.3*j,0.5],armR:[2.4-0.3*j,-0.5],bendL:0.6,bendR:0.6,curlL:0,curlR:0,headPitch:-0.25,jump:0.04*Math.abs(Math.sin(t*8))});
    ST.shot([0,2.8,12.5],[0,2.2,0]);flash(t,CU.c3,0.15);
    const f=easeOut(seg(t,10.6,11.5));g.save();g.translate(W/2,330);const sc=1+0.05*Math.sin(t*20);g.scale(sc,sc);counterTxt(f*22000,0,0,150,YEL);g.restore();txtA('KIDS EVERY SECOND',W/2,470,64,seg(t,11.4,11.7),{fill:'#fff',sw:13});
    comic('CHA-CHING!',W*0.5,1180,90,t,12.1,{life:0.9,rot:-0.06,fill:GRN})}
  else if(t<CU.c5){const v=t-CU.c4;putGuy(RF.S,0,2.36,0.3,-0.1);RF.row.visible=true;RF.row.position.x=-(v*38)%60;
    const bl=v>0.25&&v<0.55;P(t,{expr:v<1.2?'determined':'shocked',wide:v>1.2,mouth:'o',mouthSize:v<1.2?0.4:1.1,blink:bl,armL:[0.35,0.3],bendL:1.2,curlL:0.6,armR:[0.35,-0.3],bendR:1.2,curlR:0.6});
    RF.shot([0.1,4.5,5.2],[0,4.15,0]);flash(t,CU.c4,0.15);speedLines(t,0.8);
    if(bl)txt('*BLINK*',W/2,560,110,{fill:'#fff',sw:20});
    const f=easeOut(seg(t,14.5,15.9));if(v>0.6){g.save();panel(W/2,330,760,230,'rgba(10,12,25,0.9)',YEL,36);txt('1 BLINK =',W/2,290,60,{fill:'#fff',sw:10});counterTxt(f*2000,W/2-60,370,80,YEL);txt('KIDS',W/2+170,370,60,{fill:'#fff',sw:10});g.restore()}
    comic('ZOOM!',W*0.78,620,90,t,CU.c4+0.6,{life:0.9,rot:0.1,fill:CYAN})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
