// ===== What happens if you lick a frozen pole? (body/everyday + winter) =====
const TT=19.15;
const CU={c1:2.62,c2:4.0,c3:6.62,c4:9.72,c5:12.12,c6:14.86,c7:17.36};
guy.outfit({beanie:1,capColor:0xE23B3B});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---- winter park scene ----
const S=new THREE.Scene();lights(S);S.fog=new THREE.Fog(0xDCEBFF,18,60);
const cam=new THREE.PerspectiveCamera(30,W/H,0.05,200);
part(S,new THREE.PlaneGeometry(300,300),toon(0xEEF5FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);
part(S,new THREE.PlaneGeometry(300,2.2),toon(0xC9D6EA),[0,0.01,1.6],[1,1,1],[-PI/2,0,0],0);
for(let i=0;i<40;i++){const x=(hash(i*3.1)-0.5)*60,z=-6-hash(i*7.3)*22,s=0.8+hash(i*1.7)*1.4;const tr=new THREE.Group();tr.position.set(x,0,z);tr.scale.setScalar(s);S.add(tr);
  part(tr,cap(0.12,0.6),toon(0x7A4E2A),[0,0.3,0]);for(let k=0;k<3;k++){part(tr,new THREE.ConeGeometry(1.0-k*0.25,1.2,10),toon(0x2E7D5B),[0,0.9+k*0.65,0],[1,1,1],[0,0,0],0.015);part(tr,new THREE.ConeGeometry(0.62-k*0.16,0.45,10),toon(0xFFFFFF),[0,1.25+k*0.65,0],[1,1,1],[0,0,0],0)}}
for(let i=0;i<14;i++)part(S,SPH,toon(0xFFFFFF),[(hash(i*5.5)-0.5)*30,0,-2-hash(i*2.2)*6],[0.8+hash(i)*0.8,0.35,0.6+hash(i*9)*0.6],[0,0,0],0.01);
// bench
{const B=new THREE.Group();B.position.set(-3.2,0,-2.2);B.rotation.y=0.3;S.add(B);const Wd=toon(0x9C6B3E),K=toon(0x2A2A35);for(let k=0;k<3;k++)part(B,new THREE.BoxGeometry(2.0,0.06,0.14),Wd,[0,0.5,-0.18+k*0.18],[1,1,1],[0,0,0],0.006);part(B,new THREE.BoxGeometry(2.0,0.35,0.06),Wd,[0,0.8,-0.3],[1,1,1],[0,0,0],0.006);for(const x of [-0.85,0.85])part(B,new THREE.BoxGeometry(0.06,0.5,0.5),K,[x,0.25,-0.05],[1,1,1],[0,0,0],0.006);part(B,new THREE.BoxGeometry(2.0,0.08,0.5),toon(0xFFFFFF),[0,0.56,0],[1,1,1],[0,0,0],0)}
// metal lamp pole
const PX=1.0,PR=0.075;const POLE=new THREE.Group();POLE.position.set(PX,0,0);S.add(POLE);
const MET=toon(0xA9B3C6);part(POLE,new THREE.CylinderGeometry(PR,PR,4.2,24),MET,[0,2.1,0],[1,1,1],[0,0,0],0.008);part(POLE,new THREE.CylinderGeometry(0.16,0.2,0.4,20),toon(0x6E7890),[0,0.2,0],[1,1,1],[0,0,0],0.01);
part(POLE,new THREE.BoxGeometry(0.9,0.07,0.07),toon(0x6E7890),[-0.35,4.15,0],[1,1,1],[0,0,0],0.006);part(POLE,new THREE.SphereGeometry(0.2,16,10,0,PI*2,0,PI/2),toon(0x6E7890),[-0.75,4.05,0],[1,1,1],[PI,0,0],0.008);part(POLE,SPH,basic(0xFFF2B0),[-0.75,4.0,0],[0.12,0.06,0.12],[0,0,0],0);
part(POLE,new THREE.CylinderGeometry(PR+0.012,PR+0.012,0.25,24),new THREE.MeshToonMaterial({color:0xE8F6FF,transparent:true,opacity:0.6,gradientMap:GM}),[0,1.66,0],[1,1,1],[0,0,0],0);
const FROST=part(POLE,new THREE.CylinderGeometry(PR+0.02,PR+0.02,0.14,24),new THREE.MeshToonMaterial({color:0xBFE8FF,transparent:true,opacity:0.0,gradientMap:GM}),[0,1.66,0],[1,1,1],[0,0,0],0);
// tongue on the head rig
const TG=new THREE.Group();TG.position.set(0,-0.2,0.235);guy.head.add(TG);const TM=toon(0xFF6F8E);
part(TG,cap(0.032,0.07),TM,[0,0,0.05],[1.25,1,0.75],[PI/2,0,0],0.006);const TIP=new THREE.Object3D();TIP.position.set(0,0,0.125);TG.add(TIP);
// cup prop (held right hand)
mkProp('mug',p=>{part(p,new THREE.CylinderGeometry(0.075,0.065,0.17,18),toon(0x2F6BFF),[0,0,0],[1,1,1],[0,0,0],0.006);part(p,new THREE.TorusGeometry(0.045,0.012,8,16),toon(0x2F6BFF),[0.085,0,0],[1,1,1],[0,0,0],0)});
const STREAM=part(S,cap(0.018,1),new THREE.MeshBasicMaterial({color:0x8FE3FF,transparent:true,opacity:0.85}),[0,0,0]);STREAM.visible=false;
const tmpV=new THREE.Vector3();
const RY=0.45;function place(back,ry,lean=0){putGuy(S,0,0,0,RY);guy.root.rotation.x=lean;TG.visible=true;holder.updateMatrixWorld(true);TIP.getWorldPosition(tmpV);const dx=Math.sin(RY),dz=Math.cos(RY);holder.position.x+=(PX-PR*dx+0.004)-tmpV.x-dx*back;holder.position.z+=(-PR*dz)-tmpV.z-dz*back;holder.rotation.y=RY+(ry||0)}
function shot(p,l,fov=30){cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);setBG('linear-gradient(#8FB8EE 0%,#CFE3FF 55%,#F3F8FF 100%)');r.render(S,cam)}
// ---- 2D ----
function snow2d(t){g.save();g.fillStyle='rgba(255,255,255,0.9)';for(let i=0;i<70;i++){const k=1+(i%2);const y=((hash(i*1.3)*H)+t/TT*H*k)%H;const x=hash(i*7.1)*W+18*Math.sin(t*2*PI/TT*3+i);g.beginPath();g.arc(x,y,4+hash(i*3.3)*6,0,7);g.fill()}g.restore()}
function badge(n,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,80,0,7);g.fill();g.stroke();txt(String(n),0,6,110,{fill:'#111',stroke:0});g.restore()}
function stepCard(n,title,sub,col,t,t0){const s=pop(t,t0);g.save();g.translate(W/2,320);g.scale(s,s);panel(60,0,840,sub?230:190,'rgba(10,12,30,0.92)',col,44);badge(n,-330,0,1.0,col);txt(title,90,sub?-30:0,62,{fill:'#fff',sw:12});if(sub)txt(sub,90,52,46,{fill:col,sw:10});g.restore()}
function thermo(x,y,s,f,col,label){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;rr(-28,-190,56,260,28);g.fill();g.stroke();g.beginPath();g.arc(0,100,52,0,7);g.fill();g.stroke();g.fillStyle=col;g.beginPath();g.arc(0,100,38,0,7);g.fill();rr(-14,90-250*f,28,250*f,14);g.fill();if(label)txt(label,0,200,54,{fill:col,sw:12});g.restore()}
function heatBars(x,y,u){g.save();g.translate(x,y);panel(0,0,860,330,'rgba(10,12,30,0.92)','#3FF0FF',40);txt('HEAT LEAVING YOUR TONGUE',0,-115,46,{fill:'#fff',sw:10});
  const rows=[['METAL',1.0,'#3FF0FF'],['WOOD',0.04,'#FFB01F']];rows.forEach(([n,f,c],i)=>{const yy=-20+i*110;txt(n,-300,yy,50,{fill:c,sw:10});g.fillStyle='#2A2E4A';rr(-180,yy-30,540,60,30);g.fill();g.fillStyle=c;rr(-180,yy-30,Math.max(60,540*f*clamp(u)),60,30);g.fill()});
  if(u>0.6)txt('WAY FASTER',180,-20,44,{fill:'#111',stroke:0});g.restore()}
function cutaway(x,y,R,u,t){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,30,0.95)';g.strokeStyle='#3FF0FF';g.lineWidth=14;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();g.save();g.beginPath();g.arc(0,0,R-8,0,7);g.clip();
  g.fillStyle='#A9B3C6';g.fillRect(R*0.25,-R,R,2*R);for(let i=0;i<6;i++){g.fillStyle='rgba(255,255,255,0.25)';g.fillRect(R*0.3+i*30,-R,8,2*R)}
  g.fillStyle='#FF6F8E';g.beginPath();g.ellipse(-R*0.55,0,R*0.75,R*0.45,0,0,7);g.fill();g.fillStyle='#E2527A';for(let i=0;i<18;i++){g.beginPath();g.arc(-R*0.9+hash(i)*R*0.7,-R*0.3+hash(i*3)*R*0.6,8,0,7);g.fill()}
  const lay=R*0.08;const ice=clamp(u*1.4);for(let i=0;i<14;i++){const yy=-R*0.42+i*R*0.065;const xx=R*0.2;g.fillStyle=ice>i/14?'#E8FAFF':'#5EC8FF';g.strokeStyle=ice>i/14?'#7FD3FF':'#2F8FCF';g.lineWidth=4;
    if(ice>i/14){g.save();g.translate(xx,yy);g.rotate(i);g.beginPath();for(let k=0;k<6;k++){g.moveTo(0,0);g.lineTo(Math.cos(k*PI/3)*lay,Math.sin(k*PI/3)*lay)}g.stroke();g.restore()}else{g.beginPath();g.arc(xx,yy,lay*0.6,0,7);g.fill();g.stroke()}}
  g.restore();txt('TONGUE',-R*0.5,R+60,46,{fill:'#FF6F8E',sw:10});txt('METAL',R*0.6,R+60,46,{fill:'#A9B3C6',sw:10});txt(ice>0.95?'SPIT = ICE GLUE':'SPIT',0,-R-50,52,{fill:ice>0.95?'#7FD3FF':'#5EC8FF',sw:12});g.restore()}
function steam(x,y,t,col='rgba(255,255,255,0.85)'){g.save();g.strokeStyle=col;g.lineWidth=10;g.lineCap='round';for(let k=0;k<3;k++){const ph=(t*1.5+k/3)%1;g.globalAlpha=1-ph;g.beginPath();const yy=y-ph*120;g.moveTo(x-30+k*30,yy);g.quadraticCurveTo(x-10+k*30,yy-30,x-30+k*30,yy-60);g.stroke()}g.restore()}
function warmAir(x0,y0,x1,y1,t){g.save();g.strokeStyle='#FFB01F';g.lineWidth=10;g.lineCap='round';for(let k=0;k<4;k++){const ph=(t*1.8+k/4)%1;g.globalAlpha=Math.sin(ph*PI);const xx=lerp(x0,x1,ph),yy=lerp(y0,y1,ph);g.beginPath();g.moveTo(xx,yy-40);g.quadraticCurveTo(xx+20,yy-20,xx,yy);g.quadraticCurveTo(xx-20,yy+20,xx,yy+40);g.stroke()}g.restore()}
// ---- shots ----
const P0=[-1.5,1.75,5.4],L0=[0.45,1.3,-0.3];
function openPose(tt){const sw=Math.sin(tt*2*PI/(TT/4));place(0.55,0.15);TG.visible=false;FROST.material.opacity=0;
  P(tt,{expr:'thinking',armR:[0.45,0.1],bendR:1.7,reachR:[-0.08,1.58,0.3],curlR:0.6,armL:[0.35,0.15],bendL:0.6,headPitch:0.05,headYaw:-0.25+0.06*sw,jump:0.01*Math.sin(tt*2*PI/(TT/8))})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();STREAM.visible=false;guy.root.rotation.x=0;
  if(t<CU.c1){openPose(t);shot(mix(P0,[-1.2,1.7,4.6],ease(seg(t,0,CU.c1))),L0);snow2d(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT IF YOU LICK',W/2,210,86,{sw:18});txt('A FROZEN POLE?',W/2,340,112,{fill:'#7FD3FF',sw:24});g.restore();
    if(t>1.0){const tp=proj(new THREE.Vector3(PX,1.66,0),cam);g.save();g.globalAlpha=clamp((t-1)*3)*(1-seg(t,CU.c1-0.2,CU.c1));thermo(tp[0]+170,tp[1]-120,0.5,0.15,'#3FA9FF','-10°C');g.restore()}}
  else if(t<CU.c2){const u=t-CU.c1;place(0,0,0.04*Math.sin(u*14));FROST.material.opacity=0.5;
    P(t,{expr:'panic',mouth:'o',mouthSize:0.7,armL:[1.4+0.5*Math.sin(u*16),0.3],armR:[1.4+0.5*Math.sin(u*16+2),0.3],bendL:0.9,bendR:0.9,curlL:0,curlR:0,jump:0.03*Math.abs(Math.sin(u*14))});
    shot([-1.2,1.8,3.4],[0.6,1.45,-0.2]);flash(t,CU.c1,0.15);snow2d(t);
    comic('STUCK!',W/2,330,150,t,CU.c1+0.1,{life:1.3,rot:-0.08,fill:'#FF4A4A'});pill('BAD IDEA',W/2,1640,64,'#FF4A4A','#fff',t,CU.c1+0.05,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;place(0,0);FROST.material.opacity=0.6;
    P(t,{expr:'scared',mouth:'o',mouthSize:0.7,armL:[0.5,0.2],bendL:1.2,armR:[0.5,0.2],bendR:1.2,headYaw:0});
    const k=ease(seg(u,0,2.6));shot(mix([-1.6,1.85,2.6],[-1.3,1.8,2.2],k),[0.75,1.55,-0.3]);flash(t,CU.c2,0.15);snow2d(t);
    const tp=proj(new THREE.Vector3(PX-PR-0.05,1.66,0),cam),pp=proj(new THREE.Vector3(PX,1.2,0),cam);for(let i=0;i<3;i++){const ph=(u*1.6+i/3)%1;g.save();g.globalAlpha=Math.sin(ph*PI);arrow(tp[0]-60+ph*20,tp[1]-40+i*40,lerp(tp[0]+40,pp[0]+60,ph),lerp(tp[1]-40+i*40,pp[1]+120,ph),'#FF6A2B',18);g.restore()}
    const s=pop(t,CU.c2+0.2);g.save();g.translate(W/2,360);g.scale(s,s);heatBars(0,0,seg(u,0.4,1.8));g.restore();
    comic('HEAT THIEF!',W*0.3,1150,80,t,CU.c2+1.2,{life:1.2,rot:-0.1,fill:'#FF6A2B'})}
  else if(t<CU.c4){const u=t-CU.c3;place(0,0);FROST.material.opacity=0.85;
    P(t,{expr:'sad',mouth:'o',mouthSize:0.6,armL:[0.25,0],armR:[0.25,0],bendL:0.5,bendR:0.5,headYaw:0});
    shot(mix([-2.6,3.2,5.8],[-2.2,2.9,5.0],ease(seg(u,0,3))),[0.5,2.3,-0.3],32);flash(t,CU.c3,0.15);snow2d(t);
    const s=pop(t,CU.c3+0.1);g.save();g.translate(W/2,470);g.scale(s,s);cutaway(0,0,290,seg(u,0.4,2.2),t);g.restore();
    comic('INSTANT ICE',W*0.72,1180,70,t,CU.c3+1.6,{life:1.3,rot:0.08,fill:'#7FD3FF'})}
  else if(t<CU.c5){const u=t-CU.c4;const yank=Math.max(0,Math.sin(u*9))*0.06;place(0,0,-0.04-yank);FROST.material.opacity=0.85;
    P(t,{expr:'angry',mouth:'o',mouthSize:0.6,reachL:[0.09,1.28,0.36],reachR:[-0.09,1.28,0.36],curlL:1,curlR:1,headYaw:0});
    shot([-0.7,1.6,4.3],[0.6,1.3,-0.2]);flash(t,CU.c4,0.15);snow2d(t);
    comic('YANK!',W*0.3,520,110,t,CU.c4+0.25,{life:0.7,rot:-0.12,fill:'#FFD23F'});
    if(u>0.7){const s=pop(t,CU.c4+0.7);g.save();g.translate(W/2,430);g.scale(s,s);cross(0,0,2.4);g.restore()}
    if(u>0.7)txt("DON'T YANK IT!",W/2,250,92,{fill:'#FF4A4A',sw:20});pill('IT RIPS OFF SKIN',W/2,1640,62,'#FF4A4A','#fff',t,CU.c4+1.0,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;place(0,0);FROST.material.opacity=0.85*(1-seg(u,0.6,2.6)*0.7);
    const tilt=ease(seg(u,0.3,0.8));props.mug.visible=true;props.mug.position.set(-0.14,1.62,0.42);props.mug.rotation.set(0,0,-0.4-1.2*tilt);
    P(t,{expr:'relieved',mouth:'o',mouthSize:0.6,reachR:[-0.16,1.6,0.38],curlR:0.8,armL:[0.35,0.1],bendL:0.9,headYaw:0});
    shot([-0.3,2.1,3.4],[0.65,1.45,-0.2]);flash(t,CU.c5,0.15);snow2d(t);
    if(u>0.7){holder.updateMatrixWorld(true);const a=new THREE.Vector3(-0.21,1.66,0.42);guy.up.localToWorld(a);const b=new THREE.Vector3(PX-0.02,1.66,0.03);const d=b.clone().sub(a);STREAM.visible=true;STREAM.position.copy(a.clone().add(b).multiplyScalar(0.5));STREAM.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());STREAM.scale.set(1,d.length()/1.0,1);r.render(S,cam);
      const tp=proj(b,cam);steam(tp[0],tp[1]-40,t)}
    stepCard(1,'POUR WARM WATER','NOT HOT!','#FFB01F',t,CU.c5+0.05);
    const s=pop(t,CU.c5+0.9);g.save();g.translate(W*0.16,760);g.scale(s*0.7,s*0.7);thermo(0,0,1,0.55,'#FFB01F','WARM');g.restore();
    comic('AHHH',W*0.25,1150,80,t,CU.c5+1.6,{life:1.0,rot:-0.1,fill:'#FFB01F'})}
  else if(t<CU.c7){const u=t-CU.c6;const free=u>1.75;FROST.material.opacity=free?0:0.25;
    if(!free){place(0,0);P(t,{expr:'thinking',mouth:'o',mouthSize:0.7,reachL:[0.1,1.62,0.3],reachR:[-0.1,1.62,0.3],curlL:0.6,curlR:0.6,headYaw:0})}
    else{const k=seg(u,1.75,2.1);place(0.3*backOut(k),0);TG.visible=k<0.3;P(t,{expr:'excited',armL:[2.5,0],armR:[2.5,0],bendL:0.3,bendR:0.3,curlL:0,curlR:0,jump:0.15*Math.sin(clamp(k*1.2)*PI)})}
    shot([-0.5,1.8,3.6],[0.6,1.45,-0.2]);flash(t,CU.c6,0.15);snow2d(t);
    if(!free){const m=proj(new THREE.Vector3(PX-0.2,1.66,0),cam);warmAir(m[0]-160,m[1]+10,m[0]+30,m[1],t)}
    stepCard(2,'BREATHE WARM AIR','UNTIL IT LETS GO','#5BE37A',t,CU.c6+0.05);
    comic('FREE!',W/2,800,140,t,CU.c6+1.8,{life:1.0,rot:0.08,fill:'#5BE37A'})}
  else{const tt=t-TT;openPose(tt);shot(P0,L0);flash(t,CU.c7,0.15);snow2d(t)}
  vignette();captions(t)};
