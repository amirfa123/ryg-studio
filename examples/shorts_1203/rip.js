// ===== How do you escape a rip current? (useful scenario) =====
const TT=18.85;
const CU={c1:1.97,c2:3.42,c3:8.18,c4:9.94,c5:14.12,c6:17.16};
guy.outfit({shades:1});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const S=new THREE.Scene();lights(S);S.fog=new THREE.Fog(0xCFEFFF,40,140);
const cam=new THREE.PerspectiveCamera(30,W/H,0.1,400);
part(S,new THREE.PlaneGeometry(600,600),toon(0x23AFCF),[0,0,0],[1,1,1],[-PI/2,0,0],0);
const SHORE=9;
part(S,new THREE.BoxGeometry(600,0.3,60),toon(0xF2D59A),[0,0.0,SHORE+30],[1,1,1],[0,0,0],0);
part(S,new THREE.PlaneGeometry(600,2.2),toon(0x7FD8E6),[0,0.006,SHORE-1.0],[1,1,1],[-PI/2,0,0],0);
// rip channel: darker gap in the waves
part(S,new THREE.PlaneGeometry(5,26),toon(0x167F9E),[0,0.008,SHORE-14],[1,1,1],[-PI/2,0,0],0);
const FOAM=[];for(const zz of [SHORE-0.4,SHORE-3.4,SHORE-6.8])for(const side of [-1,1]){const m=part(S,new THREE.BoxGeometry(60,0.08,0.5),toon(0xFFFFFF),[side*32.6,0.03,zz],[1,1,1],[0,0,0],0);FOAM.push({m,z0:zz})}
const CHEV=[];for(let i=0;i<16;i++){const c=new THREE.Group();S.add(c);const M=basic(0xBFF6F6);part(c,new THREE.BoxGeometry(0.9,0.03,0.18),M,[-0.35,0,0],[1,1,1],[0,0.6,0],0);part(c,new THREE.BoxGeometry(0.9,0.03,0.18),M,[0.35,0,0],[1,1,1],[0,-0.6,0],0);CHEV.push({c,x:(hash(i*3.3)-0.5)*3,o:hash(i*7.7)})}
for(let k=-12;k<12;k++)palm(S,k*8+2,SHORE+10+hash(k)*8,1.5,0.2,k);
for(let i=0;i<6;i++){const u=new THREE.Group();u.position.set(-14+i*6+hash(i)*2,0.15,SHORE+4+hash(i*5)*3);S.add(u);part(u,cap(0.04,2.2),toon(0xFFFFFF),[0,1.1,0]);part(u,new THREE.ConeGeometry(1.2,0.6,12),toon(i%2?0xFF3D7F:0xFFD23F),[0,2.3,0],[1,1,1],[0,0,0],0.01)}
// lifeguard tower
{const L=new THREE.Group();L.position.set(6.5,0.15,SHORE+3.5);L.rotation.y=-0.3;S.add(L);const Wd=toon(0xFFFFFF),R=toon(0xE23B3B);for(const [x,z] of [[-0.8,-0.8],[0.8,-0.8],[-0.8,0.8],[0.8,0.8]])part(L,cap(0.07,2.4),Wd,[x,1.2,z]);part(L,new THREE.BoxGeometry(2.0,1.4,2.0),R,[0,3.1,0],[1,1,1],[0,0,0],0.02);part(L,new THREE.ConeGeometry(1.7,0.7,4),Wd,[0,4.15,0],[1,1,1],[0,PI/4,0],0.02);part(L,cap(0.03,1.3),toon(0x2A2A35),[1.1,4.6,0]);part(L,new THREE.BoxGeometry(0.6,0.4,0.03),R,[1.4,5.0,0],[1,1,1],[0,0,0],0)}
function setWater(t){CHEV.forEach((c,i)=>{const ph=((c.o+t/TT*4)%1);c.c.position.set(c.x,0.03,SHORE-4-ph*16);c.c.visible=true});FOAM.forEach((f,i)=>{f.m.position.z=f.z0+0.25*Math.sin(t*2*PI*5/TT+i)})}
function shot(p,l,fov=30){cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);setBG('day');r.render(S,cam)}
function upright(x,z,ry){putGuy(S,x,-0.92,z,ry);guy.root.rotation.set(0,0,0)}
// 2D
function badge(n,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,80,0,7);g.fill();g.stroke();txt(String(n),0,6,110,{fill:'#111',stroke:0});g.restore()}
function stepCard(n,title,sub,col,t,t0,y=320){const s=pop(t,t0);g.save();g.translate(W/2,y);g.scale(s,s);panel(60,0,860,sub?230:190,'rgba(10,12,30,0.92)',col,44);badge(n,-330,0,1.0,col);txt(title,90,sub?-30:0,60,{fill:'#fff',sw:12});if(sub)txt(sub,90,52,42,{fill:col,sw:10});g.restore()}
function race(x,y,u){g.save();g.translate(x,y);panel(0,0,900,330,'rgba(10,12,30,0.92)','#3FF0FF',40);
  [['RIP CURRENT','UP TO 8 FT/S',1.0,'#3FF0FF'],['OLYMPIC SWIMMER','~7 FT/S',0.86,'#FFD23F']].forEach(([n,v,f,c],i)=>{const yy=-80+i*150;txt(n,-400,yy-42,40,{fill:c,sw:10,align:'left'});txt(v,400,yy-42,40,{fill:'#fff',sw:10,align:'right'});g.fillStyle='#2A2E4A';rr(-400,yy-10,800,52,26);g.fill();g.fillStyle=c;rr(-400,yy-10,Math.max(52,800*f*clamp(u)),52,26);g.fill()});
  g.restore()}
function chevrons2d(x,y,t,col='#fff'){g.save();g.strokeStyle=col;g.lineWidth=14;g.lineCap='round';g.lineJoin='round';for(let k=0;k<3;k++){const ph=(t*1.5+k/3)%1;g.globalAlpha=Math.sin(ph*PI);const yy=y+60-ph*200;g.beginPath();g.moveTo(x-50,yy+30);g.lineTo(x,yy-10);g.lineTo(x+50,yy+30);g.stroke()}g.restore()}
function splash(x,y,t){g.save();g.fillStyle='rgba(255,255,255,0.9)';for(let i=0;i<8;i++){const ph=(t*3+hash(i))%1;g.globalAlpha=1-ph;g.beginPath();g.arc(x+(hash(i*3)-0.5)*180*ph*2,y-ph*120+ph*ph*140,10*(1-ph)+4,0,7);g.fill()}g.restore()}
const P0=[1.6,2.0,13.5],L0=[0,1.0,3.5];
function openPose(tt){setWater(tt);const b=0.06*Math.sin(tt*2*PI*4/TT);upright(0,3.6,-0.12);holder.position.y+=b;
  P(tt,{expr:'scared',wide:true,mouth:'o',mouthSize:0.8,armL:[1.0+0.2*Math.sin(tt*2*PI*8/TT),0.3],armR:[1.0+0.2*Math.sin(tt*2*PI*8/TT+2),0.3],bendL:0.8,bendR:0.8,curlL:0,curlR:0,headYaw:0.1*Math.sin(tt*2*PI*2/TT)})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);
  if(t<CU.c1){openPose(t);shot(mix(P0,[1.3,1.8,11.5],ease(seg(t,0,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('CAUGHT IN A',W/2,210,92,{sw:18});txt('RIP CURRENT?',W/2,345,124,{fill:'#3FF0FF',sw:24});g.restore();
    const gp=proj(new THREE.Vector3(0,0.2,1.8),cam);chevrons2d(gp[0],gp[1],t)}
  else if(t<CU.c2){const u=t-CU.c1;setWater(t);upright(0,4.0-u*0.4,0);holder.position.y+=0.05*Math.sin(u*14);
    P(t,{expr:'angry',mouth:'teeth',armL:[1.6,2.6*Math.sin(u*12)],armR:[1.6,2.6*Math.sin(u*12+PI)],bendL:0.5,bendR:0.5,curlL:0.2,curlR:0.2});
    shot([4.6,2.0,9.6],[0,1.0,3.6],32);flash(t,CU.c2-1.45,0.15);const gp=proj(new THREE.Vector3(0,1.2,3.6),cam);splash(gp[0],gp[1],t);
    const s=pop(t,CU.c1+0.25);if(t>CU.c1+0.25){g.save();g.translate(W/2,560);g.scale(s,s);cross(0,0,2.0);g.restore()}
    txt("DON'T FIGHT IT!",W/2,270,96,{fill:'#FF4A4A',sw:20});comic('GOING NOWHERE',W/2,1170,72,t,CU.c1+0.6,{life:0.85,rot:-0.06,fill:'#FFD23F'})}
  else if(t<CU.c3){const u=t-CU.c2;setWater(t);const z=lerp(SHORE-3,SHORE-13,ease(seg(u,0,4.7)));upright(0,z,0);
    P(t,{expr:'shocked',wide:true,mouth:'o',mouthSize:1.0,armL:[1.8,0.2],armR:[1.8,0.2],bendL:0.4,bendR:0.4,curlL:0,curlR:0});
    shot(mix([0,34,SHORE+12],[0,30,SHORE+8],ease(seg(u,0,4.7))),[0,0,SHORE-6],34);flash(t,CU.c2,0.15);
    const gp=proj(new THREE.Vector3(0,0.5,z),cam);txt('YOU',gp[0],gp[1]-90,50,{fill:'#FFD23F',sw:12});
    for(const dx of [-0.7,0.7]){const cp=proj(new THREE.Vector3(dx,0,SHORE-5),cam);chevrons2d(cp[0],cp[1],t)}
    const s=pop(t,CU.c2+0.6);g.save();g.translate(W/2,350);g.scale(s,s);race(0,0,seg(u,0.8,2.6));g.restore();
    comic('WHOOSH!',W*0.72,800,90,t,CU.c2+0.3,{life:1.0,rot:0.1,fill:'#3FF0FF'});pill('FASTER THAN A PRO',W/2,1640,60,'#3FF0FF','#111',t,CU.c2+2.8,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;setWater(t);putGuy(S,0,-0.06+0.04*Math.sin(u*3),SHORE-13,0);guy.root.rotation.set(-PI/2,0,0);
    P(t,{expr:'relieved',mouth:'smile',armL:[1.3,0],armR:[1.3,0],bendL:0.3,bendR:0.3,curlL:0.1,curlR:0.1,legL:[0,0.2,0],legR:[0,0.2,0]});
    shot([1.4,4.8,SHORE-10.6],[0,0.1,SHORE-14.0],32);flash(t,CU.c3,0.15);stepCard(1,'RELAX & FLOAT','SAVE YOUR ENERGY','#5BE37A',t,CU.c3+0.05);
    comic('CHILL...',W*0.7,1120,80,t,CU.c3+0.6,{life:1.1,rot:0.08,fill:'#5BE37A'})}
  else if(t<CU.c5){const u=t-CU.c4;setWater(t);const k1=ease(seg(u,0,2.3)),k2=ease(seg(u,2.3,4.1));const x=lerp(0,8,k1)+lerp(0,1.5,k2),z=lerp(SHORE-13,SHORE-13,k1)+lerp(0,9,k2);
    const ry=u<2.3?PI/2:lerp(PI/2,0.3,seg(u,2.3,2.7));putGuy(S,x,-0.55+0.05*Math.sin(u*10),z,ry);guy.root.rotation.set(1.15,0,0);
    P(t,{expr:'determined',armL:[0.4,2.8*Math.sin(u*7)],armR:[0.4,2.8*Math.sin(u*7+PI)],bendL:0.3,bendR:0.3,curlL:0.2,curlR:0.2,legL:[0.3*Math.sin(u*14),0.1,0],legR:[-0.3*Math.sin(u*14),0.1,0],headPitch:-0.5});
    shot([x+3.5,11,z+10],[x+0.5,0,z-1.5],34);flash(t,CU.c4,0.15);
    const gp=proj(new THREE.Vector3(x,0.5,z),cam);splash(gp[0],gp[1],t);
    const a=proj(new THREE.Vector3(0,0,SHORE-13),cam),b=proj(new THREE.Vector3(8,0,SHORE-13),cam),c=proj(new THREE.Vector3(9.5,0,SHORE-3.5),cam);
    g.save();g.setLineDash([22,16]);g.lineWidth=14;g.strokeStyle='#5BE37A';g.beginPath();g.moveTo(...a);g.lineTo(...b);if(u>2.3)g.lineTo(...c);g.stroke();g.restore();
    for(const dx of [-0.7,0.7]){const cp=proj(new THREE.Vector3(dx,0,SHORE-6),cam);chevrons2d(cp[0],cp[1],t)}
    stepCard(2,'SWIM PARALLEL','TO THE SHORE, THEN BACK IN','#3FF0FF',t,CU.c4+0.05);comic('OUT OF THE RIP!',W/2,1230,72,t,CU.c4+2.4,{life:1.4,rot:-0.06,fill:'#5BE37A'})}
  else if(t<CU.c6){const u=t-CU.c5;setWater(t);upright(-0.5,SHORE-5,-0.25);holder.position.y+=0.05*Math.sin(u*3);
    P(t,{expr:'excited',mouth:'o',mouthSize:1.2,wide:true,armL:[2.7+0.35*Math.sin(u*9),0],armR:[2.7+0.35*Math.sin(u*9+PI),0],bendL:0.2,bendR:0.2,curlL:0,curlR:0});
    shot([2.0,2.1,SHORE+4.5],[-0.3,1.1,SHORE-5],30);flash(t,CU.c5,0.15);stepCard(3,'WAVE & YELL','FOR HELP','#FFD23F',t,CU.c5+0.05);
    comic('HELP!',W*0.26,780,110,t,CU.c5+1.2,{life:0.8,rot:-0.12,fill:'#FFD23F'});comic('OVER HERE!',W*0.7,860,80,t,CU.c5+2.0,{life:1.0,rot:0.1,fill:'#FFD23F'})}
  else{const tt=t-TT;openPose(tt);shot(P0,L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
