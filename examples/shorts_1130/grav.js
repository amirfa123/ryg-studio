// ===== What would happen if gravity switched off for five seconds? (crazy what-if) =====
const TT=20.35;
const CU={c1:3.45,c2:6.95,c3:10.35,c4:11.9,c5:15.9,c6:18.7};
guy.outfit({hardhat:1});
// ---------- backyard: grass, house, trampoline, giant GRAVITY switch ----------
const YD={S:new THREE.Scene()};lights(YD.S);YD.cam=new THREE.PerspectiveCamera(36,W/H,0.1,400);
{const S=YD.S;part(S,new THREE.PlaneGeometry(300,300),toon(0x6CCB5F),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<120;i++)part(S,new THREE.ConeGeometry(0.05,0.18,4),toon(0x4FAE47),[(hash(i*3)-0.5)*12,0.08,(hash(i*7)-0.5)*8],[1,1,1],[0,0,0],0);
  part(S,new THREE.PlaneGeometry(1.4,30),toon(0xE8D7B0),[-3.2,0.01,0],[1,1,1],[-PI/2,0,0],0);
  // fence
  for(let i=-14;i<=14;i++)part(S,new THREE.BoxGeometry(0.18,1.2,0.08),toon(0xFFFFFF),[i*0.5,0.6,-5],[1,1,1],[0,0,0],0.006);part(S,new THREE.BoxGeometry(15,0.12,0.06),toon(0xFFFFFF),[0,0.9,-4.97],[1,1,1],[0,0,0],0);
  // 3-storey house (9 m)
  const h=new THREE.Group();h.position.set(-5.2,0,-3.5);S.add(h);part(h,new THREE.BoxGeometry(4.5,9,4),toon(0xFF9E7A),[0,4.5,0],[1,1,1],[0,0,0],0.03);part(h,new THREE.ConeGeometry(3.5,2.2,4),toon(0x7A4E8C),[0,10.1,0],[1,1,1],[0,PI/4,0],0.03);
  for(let f=0;f<3;f++)for(const x of [-1.1,1.1])part(h,new THREE.PlaneGeometry(0.9,1.1),basic(0xBFE7FF),[x,1.6+f*3,2.01],[1,1,1],[0,0,0],0);
  for(let f=1;f<3;f++)part(h,new THREE.BoxGeometry(4.6,0.12,0.12),toon(0xFFFFFF),[0,f*3,2.02],[1,1,1],[0,0,0],0);
  // trees
  for(const [x,z,s] of [[4.5,-4,1.4],[6.5,-7,1.8],[-9,-8,2],[9,-10,2.2]]){part(S,cap(0.18*s,1.4*s),toon(0x7A4E2A),[x,0.7*s,z]);part(S,SPH,toon(0x2E9E5B),[x,2.0*s,z],[1.1*s,1.0*s,1.1*s],[0,0,0],0.015)}
  // trampoline
  YD.tr=new THREE.Group();YD.tr.position.set(-1.4,0,-1.8);S.add(YD.tr);part(YD.tr,new THREE.TorusGeometry(1.3,0.08,8,40),toon(0x1E7BFF),[0,0.75,0],[1,1,1],[PI/2,0,0],0.01);YD.mat=part(YD.tr,new THREE.CircleGeometry(1.22,40),toon(0x22222C),[0,0.74,0],[1,1,1],[-PI/2,0,0],0);
  for(let k=0;k<6;k++){const a=k/6*PI*2;part(YD.tr,cap(0.04,0.7),toon(0x8A8F99),[Math.cos(a)*1.25,0.37,Math.sin(a)*1.25])}
  // gravity switch on a post
  YD.sw=new THREE.Group();YD.sw.position.set(-1.35,0,0.5);S.add(YD.sw);part(YD.sw,cap(0.06,1.2),toon(0x5E6A7A),[0,0.6,0]);part(YD.sw,new THREE.BoxGeometry(0.62,0.82,0.22),toon(0xFFD23F),[0,1.55,0],[1,1,1],[0,0,0],0.012);
  YD.swl=canvasTex(256,320);part(YD.sw,new THREE.PlaneGeometry(0.54,0.7),new THREE.MeshBasicMaterial({map:YD.swl.tx}),[0,1.55,0.115],[1,1,1],[0,0,0],0);
  YD.lev=new THREE.Group();YD.lev.position.set(0,1.55,0.15);YD.sw.add(YD.lev);part(YD.lev,cap(0.035,0.3),toon(0x2A2A35),[0,0.17,0]);part(YD.lev,SPH,toon(0xE23B3B),[0,0.36,0],[0.07,0.07,0.07],[0,0,0],0.006);
  // ball + leaves
  YD.ball=new THREE.Group();S.add(YD.ball);part(YD.ball,SPH,toon(0xFF7A1A),[0,0,0],[0.22,0.22,0.22],[0,0,0],0.008);part(YD.ball,new THREE.TorusGeometry(0.22,0.012,4,24),toon(0x111111),[0,0,0],[1,1,1],[0,0,0],0);
  YD.leaves=new THREE.Group();S.add(YD.leaves);for(let i=0;i<14;i++)part(YD.leaves,SPH,toon(i%2?0xFFB21E:0xE0574F),[0,0,0],[0.1,0.02,0.07],[0,i,0],0.003);
  // ruler (40 cm)
  YD.rul=canvasTex(128,512);{const c=YD.rul.ctx;c.fillStyle='#FFD23F';c.fillRect(0,0,128,512);c.fillStyle='#111';for(let k=0;k<=50;k++){const y=512-k*10.24;c.fillRect(0,y-2,k%10?36:70,4)}c.font='900 34px Inter';for(let k=1;k<=5;k++)c.fillText(String(k*10),74,512-k*102.4+12);YD.rul.tx.needsUpdate=true}
  YD.ruler=part(S,new THREE.BoxGeometry(0.12,0.5,0.03),new THREE.MeshBasicMaterial({map:YD.rul.tx}),[0,0.25,0],[1,1,1],[0,0,0],0.004);YD.ruler.visible=false;
  YD.puff=new THREE.Group();S.add(YD.puff);for(let i=0;i<24;i++)part(YD.puff,SPH,toon(0xE8D7B0),[0,0,0],[0.18,0.18,0.18],[0,0,0],0.004)}
function swDraw(on){const c=YD.swl.ctx;c.fillStyle='#22222C';c.fillRect(0,0,256,320);c.textAlign='center';c.fillStyle='#FFD23F';c.font='900 40px Inter';c.fillText('GRAVITY',128,50);c.font='900 56px Inter';c.fillStyle=on?'#5BE37A':'#555';c.fillText('ON',128,120);c.fillStyle=on?'#555':'#FF4A4A';c.fillText('OFF',128,300);YD.swl.tx.needsUpdate=true}
function ydShot(p,l,bgk='day'){YD.cam.position.set(...p);YD.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(YD.S,YD.cam)}
function resetYD(){YD.ruler.visible=false;YD.puff.visible=false;YD.ball.position.set(0.9,0.22,1.3);YD.leaves.children.forEach((l,i)=>l.position.set((hash(i*3)-0.5)*5,0.02,(hash(i*5)-0.5)*3+0.5));YD.lev.rotation.x=-0.6;swDraw(true)}
// ---------- globe ----------
const GB={S:new THREE.Scene()};lights(GB.S);GB.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);
GB.g=new THREE.Group();GB.S.add(GB.g);GB.g.rotation.x=PI/2;
{part(GB.g,SPH,toon(0x2F7BFF),[0,0,0],[2,2,2],[0,0,0],0.03);for(let i=0;i<22;i++){const a=hash(i*3)*PI*2,b=(hash(i*7)-0.5)*2.6;const v=new THREE.Vector3(Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b));const m=part(GB.g,SPH,toon(i%5?0x5BC26A:0xE8D7B0),v.clone().multiplyScalar(1.92).toArray(),[0.5+hash(i)*0.4,0.18,0.4+hash(i*2)*0.3],[0,0,0],0);m.lookAt(v.multiplyScalar(5));m.rotateX(PI/2)}
}
GB.stars=new THREE.Group();GB.S.add(GB.stars);for(let i=0;i<80;i++)part(GB.stars,SPH,basic(0xFFFFFF),[(hash(i*3)-0.5)*40,(hash(i*5)-0.5)*60,-20],[0.06,0.06,0.06],[0,0,0],0);
function gbShot(p,l){GB.cam.position.set(...p);GB.cam.lookAt(...l);setBG('neon');r.setClearColor(0,0);r.render(GB.S,GB.cam)}
// ---------- 2D ----------
function tangentDiagram(x,y,k,t){panel(x,y,900,520,'rgba(10,12,30,0.88)','#3FF0FF');txt('SEEN FROM SPACE',x,y-215,40,{fill:'#3FF0FF',sw:9});
  const R=900,cx=x,cy=y+R-60;g.save();g.beginPath();rr(x-440,y-250,880,500,30);g.clip();
  g.fillStyle='#5BC26A';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(cx,cy,R,0,7);g.fill();g.stroke();
  // ground point moves along the arc, YOU moves along the tangent
  const a0=-PI/2-0.32,a=a0+0.62*k;const gx=cx+Math.cos(a)*R,gy=cy+Math.sin(a)*R;
  const px=cx+Math.cos(a0)*R,py=cy+Math.sin(a0)*R,tx=-Math.sin(a0),ty=Math.cos(a0);const L=0.62*k*R;const yx=px-tx*L*(-1),yy=py-ty*L*(-1);
  g.setLineDash([18,14]);g.strokeStyle='#FFD23F';g.lineWidth=7;g.beginPath();g.moveTo(px,py);g.lineTo(px+tx*R*0.8,py+ty*R*0.8);g.stroke();g.setLineDash([]);
  g.fillStyle='#FF3DA6';g.beginPath();g.arc(yx,yy-14,18,0,7);g.fill();g.stroke();txt('YOU',yx,yy-60,40,{fill:'#FF3DA6',sw:9});
  g.fillStyle='#fff';g.beginPath();g.arc(gx,gy,10,0,7);g.fill();txt('GROUND',gx,gy+40,30,{sw:7});g.restore()}
function altimeter(x,y,h,m,max){panel(x,y,220,h+130,'rgba(10,12,30,0.86)','#3FF0FF',30);const top=y-h/2,bot=y+h/2;
  g.save();g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(x-20,top);g.lineTo(x-20,bot);g.stroke();for(let k=0;k<=max;k+=2){const yy=bot-k/max*h;g.beginPath();g.moveTo(x-20,yy);g.lineTo(x+(k%4?0:16),yy);g.stroke()}g.restore();
  const yy=bot-clamp(m/max)*h;g.save();g.fillStyle='#FF3DA6';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.moveTo(x-30,yy);g.lineTo(x-75,yy-22);g.lineTo(x-75,yy+22);g.closePath();g.fill();g.stroke();g.restore();
  txt(m.toFixed(1)+' m',x,top-34,46,{fill:'#3FF0FF',sw:10})}
function stars(x,y,t){for(let i=0;i<4;i++){const a=t*5+i*PI/2;txt('★',x+Math.cos(a)*70,y+Math.sin(a)*22,46,{fill:'#FFD23F',sw:8})}}
// ---------- scenes ----------
const P0=[0.6,2.1,7.4],L0=[-0.4,1.5,0.2];
function openScene(t){resetYD();putGuy(YD.S,0,0,0.5,0.1);const sw=Math.sin(t*2*PI/(TT/6));
  guy.pose({armL:[0.35+0.05*sw,0],armR:[0.35,0],headYaw:-0.5+0.08*sw,mouth:'o',mouthSize:0.55,blink:BLINK(t),look:-0.6,tilt:0.02*sw})}
window.render=function(t){g.clearRect(0,0,W,H);
  if(t<CU.c1){openScene(t);const k=ease(seg(t,0.2,CU.c1));ydShot(mix(P0,[0.4,2.0,6.6],k),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('WHAT WOULD HAPPEN IF',W/2,200,72,{sw:16});txt('GRAVITY',W/2,320,150,{fill:'#3FF0FF',sw:30});txt('SWITCHED OFF',W/2,450,96,{fill:'#FFD23F',sw:22});txt('FOR 5 SECONDS?',W/2,560,80,{sw:18});g.restore();
    comic('HMM',W*0.8,880,90,t,1.3,{life:1.0,rot:0.12,fill:'#3FF0FF'})}
  else if(t<CU.c2){const u=t-CU.c1;GB.g.rotation.y=-t*0.6;putGuy(GB.S,0,2.0,0,0,0.42);guy.pose(walk(t,8,{mouth:'grin',armL:[0.3,-0.4*Math.sin(t*8)]}));
    gbShot(mix([0,2.6,15],[0,2.8,12.5],ease(clamp(u/3.4))),[0,1.3,0]);flash(t,CU.c1,0.15);
    const hp=proj(new THREE.Vector3(0,2.9,0),GB.cam);if(u>0.4){const kk=easeOut(seg(t,CU.c1+0.4,CU.c1+1.0));arrow(hp[0]-220,hp[1]-120,hp[0]-220+440*kk,hp[1]-120,'#FFD23F',22)}
    const v=Math.round(lerp(0,1670,easeOut(seg(t,4.9,6.4))));if(u>1.3){panel(W/2,1180,760,190,'rgba(10,12,30,0.88)','#FFD23F',30);txt('SPEED AT THE EQUATOR',W/2,1130,38,{fill:'#fff',sw:8});txt(v.toLocaleString('en-US')+' KM/H',W/2,1210,84,{fill:'#FFD23F',sw:16})}
    pill('YOU SPIN TOO',W/2,1640,66,'#FFD23F','#111',t,4.2,CU.c2);comic('WHEEE',W*0.75,700,90,t,5.2,{life:0.9,rot:0.1,fill:'#FF8FB1'})}
  else if(t<CU.c3){const u=t-CU.c2;resetYD();YD.lev.rotation.x=0.6;swDraw(false);const lift=0.05+0.12*easeOut(clamp(u/3));putGuy(YD.S,0,lift,0.5,0.1+u*0.12);holder.rotation.z=0.12*Math.sin(t*1.7);
    guy.pose({armL:[1.4+0.25*Math.sin(t*6),0.3],armR:[1.4+0.25*Math.sin(t*6+1.5),0.3],bendL:0.4,bendR:0.4,legL:[0.3*Math.sin(t*5),0.4,0],legR:[-0.3*Math.sin(t*5),0.4,0],mouth:'o',mouthSize:0.9,blink:false,wide:true});
    YD.ball.position.set(0.9,0.22+0.35*u,1.3);YD.ball.rotation.set(u,u*0.6,0);YD.leaves.children.forEach((l,i)=>{l.position.y=0.02+u*(0.15+hash(i)*0.35);l.rotation.set(u*hash(i*2)*3,u,0)});
    ydShot(mix([1.9,1.6,9.2],[1.5,1.5,8.2],ease(clamp(u/3.4))),[0.2,1.75,0.4]);flash(t,CU.c2,0.15);
    tangentDiagram(W/2,430,ease(seg(t,CU.c2+0.6,CU.c3-0.2)),t);
    comic('FLOATY',W*0.24,1180,86,t,7.6,{life:0.9,rot:-0.1,fill:'#3FF0FF'});pill('STRAIGHT LINE',W/2,1640,66,'#FFD23F','#111',t,8.3,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;resetYD();YD.lev.rotation.x=0.6;const lift=0.17+0.2*easeOut(clamp(u/1.2));putGuy(YD.S,0,lift,0.5,0.4);holder.rotation.z=0.05*Math.sin(t*2);
    guy.pose({armL:[1.2,0.3],armR:[1.2,0.3],bendL:0.4,bendR:0.4,legL:[0.1,0.3,0],legR:[-0.1,0.3,0],mouth:'grin',blink:BLINK(t),headPitch:0.35,look:0,lookY:-0.8});
    YD.ruler.visible=true;YD.ruler.position.set(0.6,0.25,0.95);YD.ruler.scale.set(2.2,1,1);YD.ball.position.set(-3,0.22,-2);
    ydShot([1.9,1.5,6.2],[0.3,1.05,0.5]);flash(t,CU.c3,0.15);
    const k=easeOut(seg(t,CU.c3+0.3,CU.c3+1.1));if(u>0.3){const s=pop(t,CU.c3+0.3);g.save();g.translate(W*0.3,1180);g.scale(s,s);txt(Math.round(40*k)+' CM',0,0,170,{fill:'#FFD23F',sw:30});g.restore()}
    pill('ABOUT A RULER-AND-A-BIT',W/2,1640,54,'#fff','#111',t,10.9,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;resetYD();YD.lev.rotation.x=0.6;const v0=2.6;const y=0.75+(u<0.35?0.3*Math.sin(PI*u/0.35)*0:0)+Math.max(0,u-0.3)*v0*1.15;
    putGuy(YD.S,-1.4,y,-1.8,0.2+u*0.25);holder.rotation.z=0.25*Math.sin(u*0.9);
    guy.pose({armL:[2.7,0.1],armR:[2.7,0.1],legL:[0.2,0.2,0],legR:[-0.2,0.2,0],mouth:u>2?'o':'grin',mouthSize:1,blink:false,wide:u>2});
    const m=Math.max(0,y-0.75);ydShot([1.4,Math.max(2.6,y+0.6),17],[-2.5,Math.max(2.0,y+0.3),-2]);flash(t,CU.c4,0.15);
    altimeter(W*0.84,700,620,m,14);
    if(u>2.4){panel(W*0.36,330,560,150,'rgba(10,12,30,0.88)','#FF8FB1',30);txt('HIGHER THAN A',W*0.36,300,38,{fill:'#fff',sw:8});txt('3-STOREY HOUSE',W*0.36,360,50,{fill:'#FF8FB1',sw:11})}
    comic('BOING',W*0.3,1150,100,t,12.4,{life:0.8,rot:-0.1,fill:'#FFD23F'});comic('WAIT...',W*0.3,900,90,t,13.8,{life:0.9,rot:0.08,fill:'#3FF0FF'});pill('10+ METERS!',W/2,1640,72,'#FF3DA6','#fff',t,14.8,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5,tf=1.95;const ytop=0.75+(CU.c5-CU.c4-0.3)*2.6*1.15;const fall=u<tf;const y=fall?Math.max(0,ytop-(ytop)*(u/tf)**2):0;
    resetYD();swDraw(true);putGuy(YD.S,0.4,fall?y:0,0.9,0.3);holder.rotation.z=fall?0.15*Math.sin(u*3):0;
    guy.pose(fall?{armL:[2.8,0],armR:[2.8,0],legL:[0.3,0.3,0],legR:[-0.3,0.3,0],mouth:'o',mouthSize:1.1,blink:false,wide:true}:{...SIT,armL:[0.5,0.4],armR:[0.5,0.4],mouth:'o',mouthSize:0.5,blink:true,tilt:0.08*Math.sin(t*4)});
    YD.puff.visible=!fall;YD.puff.children.forEach((p,i)=>{const d=u-tf,a=i/24*PI*2;p.position.set(0.4+Math.cos(a)*(0.6+d*2.0),0.15+d*1.2*hash(i)-d*d*0.8,0.9+Math.sin(a)*(0.5+d*1.6));p.scale.setScalar(0.18*Math.max(0.05,1-d*0.6))});
    ydShot([1.8,(fall?Math.max(1.0,y):1.0)+1.2,fall?11:lerp(11,8,ease(seg(u,tf,tf+0.7)))],[0.3,fall?Math.max(1.0,y):1.0,0.6]);flash(t,CU.c5,0.15);
    if(!fall){comic('THUD!',W*0.62,700,150,t,CU.c5+tf,{life:0.8,rot:-0.1,fill:'#FF4A4A'});const hp=proj(guy.up.localToWorld(new THREE.Vector3(0,2.0,0)),YD.cam);stars(hp[0],hp[1]-40,t)}
    pill('GRAVITY IS BACK',W/2,1640,64,'#5BE37A','#111',t,16.0,CU.c6)}
  else{const tt=t-TT;openScene(tt);const k=ease(seg(t,CU.c6,TT-0.1));ydShot(mix([1.0,2.4,8.6],P0,k),L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
