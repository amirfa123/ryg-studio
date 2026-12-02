// ===== What would happen if it snowed everywhere on Earth at once? (crazy what-if) =====
const TT=20.95;
const CU={c1:3.49,c2:6.84,c3:9.2,c4:12.87,c5:17.24,c6:19.42};
guy.outfit({beanie:1,shades:1});
const tside=c=>new THREE.MeshToonMaterial({color:c,gradientMap:GM,side:THREE.DoubleSide});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- beach ----------
const BE={S:new THREE.Scene()};lights(BE.S);BE.cam=new THREE.PerspectiveCamera(32,W/H,0.1,300);
const BSNOW=[];
{const S=BE.S;part(S,new THREE.PlaneGeometry(200,60),toon(0xF2D49B),[0,0,-10],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(400,200),toon(0x2FB5D8),[0,-0.05,-120],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<8;i++)part(S,new THREE.PlaneGeometry(200,0.3),toon(0xFFFFFF),[0,0.01,-38-i*0.9],[1,1,1],[-PI/2,0,0],0);
  for(let k=-6;k<=6;k++)palm(S,k*4.5+1.2,-6-hash(k)*6,1.3+hash(k*3)*0.4,0.1+0.15*hash(k*2),hash(k*7)*6);
  const um=new THREE.Group();um.position.set(-2.2,0,-1.5);S.add(um);part(um,cap(0.04,2.4),toon(0xEDEDF2),[0,1.2,0]);for(let i=0;i<8;i++)part(um,new THREE.ConeGeometry(1.4,0.6,3,1,true),tside(i%2?0xFF4A4A:0xFFFFFF),[0,2.5,0],[1,1,1],[0,i*PI/4,0],0.01);
  const tw=new THREE.Group();tw.position.set(1.8,0.02,-0.6);tw.rotation.y=-0.4;S.add(tw);part(tw,new THREE.BoxGeometry(1.6,0.03,0.9),toon(0x3FC8FF),[0,0,0],[1,1,1],[0,0,0],0.004);for(let i=0;i<4;i++)part(tw,new THREE.BoxGeometry(1.6,0.035,0.1),toon(0xFFFFFF),[0,0,-0.35+i*0.23],[1,1,1],[0,0,0],0);
  for(let i=0;i<30;i++){const m=part(S,SPH,toon(0xFFFFFF),[(hash(i*3)-0.5)*14,0,-1-hash(i*5)*10],[0.6+hash(i)*0.8,0.12,0.5+hash(i*2)*0.6],[0,hash(i)*3,0],0.006);BSNOW.push(m)}}
function beShot(p,l,snowK){BSNOW.forEach((m,i)=>{m.visible=snowK>hash(i*9)*0.9;m.scale.y=0.05+0.18*snowK});BE.cam.position.set(...p);BE.cam.lookAt(...l);setBG('linear-gradient(#4FB8FF,#9BDCFF 55%,#E9F7FF)');r.setClearColor(0,0);r.render(BE.S,BE.cam)}
// ---------- snow field ----------
const SF={S:new THREE.Scene()};lights(SF.S);SF.cam=new THREE.PerspectiveCamera(32,W/H,0.1,300);
{const S=SF.S;part(S,new THREE.PlaneGeometry(300,300),toon(0xF4F9FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);for(let i=0;i<50;i++)part(S,SPH,toon(0xFFFFFF),[(hash(i)-0.5)*60,0,-3-hash(i*3)*40],[2+hash(i*5)*4,0.5+hash(i*2),2+hash(i*7)*3],[0,0,0],0.01);
  for(let i=0;i<12;i++){const x=(hash(i*11)-0.5)*40,z=-12-hash(i*13)*25;part(S,new THREE.ConeGeometry(4+hash(i)*4,6+hash(i*2)*8,5),toon(0xE6EEF8),[x,3,z],[1,1,1],[0,hash(i)*3,0],0.02);part(S,new THREE.ConeGeometry(2,3,5),toon(0xFFFFFF),[x,6+hash(i*2)*3,z],[1,1,1],[0,0,0],0)}}
function sfShot(p,l,bgk){SF.cam.position.set(...p);SF.cam.lookAt(...l);setBG(bgk||'linear-gradient(#5AA8E8,#CFE6FA 70%,#F4F9FF)');r.setClearColor(0,0);r.render(SF.S,SF.cam)}
// ---------- globe ----------
const GL={S:new THREE.Scene()};lights(GL.S);GL.cam=new THREE.PerspectiveCamera(32,W/H,0.1,300);
const GT=canvasTex(1024,512);const GLOBE=new THREE.Group();GL.S.add(GLOBE);
const blobs=[];for(let i=0;i<46;i++)blobs.push([hash(i*3.1)*1024,90+hash(i*5.3)*330,30+hash(i*7.7)*70]);
function paintGlobe(k){const c=GT.ctx;c.fillStyle='#2F86DE';c.fillRect(0,0,1024,512);c.fillStyle='#3DBA6A';for(const [x,y,rd] of blobs){c.beginPath();c.ellipse(x,y,rd*1.3,rd,0,0,7);c.fill();c.beginPath();c.ellipse((x+512)%1024,512-y,rd,rd*0.8,0,0,7);c.fill()}
  c.fillStyle='#C9A06A';for(let i=0;i<10;i++){c.beginPath();c.ellipse(hash(i*9)*1024,200+hash(i*4)*120,40,26,0,0,7);c.fill()}
  const lat=40+k*230;c.fillStyle='#F7FBFF';c.fillRect(0,0,1024,lat);c.fillRect(0,512-lat,1024,lat);c.beginPath();for(let x=0;x<=1024;x+=32){c.lineTo(x,lat+16*Math.sin(x*0.05))}c.lineTo(1024,0);c.lineTo(0,0);c.fill();c.beginPath();for(let x=0;x<=1024;x+=32){c.lineTo(x,512-lat-16*Math.sin(x*0.05))}c.lineTo(1024,512);c.lineTo(0,512);c.fill();GT.tx.needsUpdate=true}
part(GLOBE,new THREE.SphereGeometry(3,64,32),tmat(0xffffff,GT.tx),[0,0,0],[1,1,1],[0,0,0],0.02);
const VOLC=new THREE.Group();GL.S.add(VOLC);VOLC.visible=false;
function globeShot(p,l,k,spin){paintGlobe(k);GLOBE.rotation.set(0.2,spin,0);GL.cam.position.set(...p);GL.cam.lookAt(...l);setBG('radial-gradient(circle at 50% 40%,#1F2A6E,#070A20 75%)');r.setClearColor(0,0);r.render(GL.S,GL.cam)}
// ---------- volcano on ice ----------
const VO={S:new THREE.Scene()};lights(VO.S);VO.cam=new THREE.PerspectiveCamera(32,W/H,0.1,300);const LAVA=basic(0xFF5A1F);
{const S=VO.S;part(S,new THREE.PlaneGeometry(300,300),toon(0xEAF3FC),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  const v=new THREE.Group();v.position.set(0,0,-14);S.add(v);part(v,new THREE.CylinderGeometry(1.6,7,7,24,1,true),tside(0x5A3B2A),[0,3.5,0],[1,1,1],[0,0,0],0.03);part(v,new THREE.CylinderGeometry(1.5,1.5,0.2,24),LAVA,[0,6.9,0],[1,1,1],[0,0,0],0);
  
  for(let i=0;i<14;i++)part(S,SPH,toon(0xFFFFFF),[(hash(i)-0.5)*30,0,-4-hash(i*3)*18],[2+hash(i*5)*2,0.6,1.5+hash(i*2)],[0,0,0],0.01)}
function voShot(p,l,bgk){LAVA.color.setRGB(1,0.3+0.15*Math.sin(performance.now()*0),0.1);VO.cam.position.set(...p);VO.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(VO.S,VO.cam)}
// ---------- 2D ----------
function snowfall(t,a=1,wind=0,n=90){g.save();g.globalAlpha=a;g.fillStyle='#fff';for(let i=0;i<n;i++){const x=((hash(i*3.1)*W+Math.sin(t*1.3+i)*30+t*wind)%W+W)%W,y=(((hash(i*7.7)*H+t*(120+hash(i)*120))%H)+H)%H;g.beginPath();g.arc(x,y,3+hash(i*2)*6,0,7);g.fill()}g.restore()}
function sun(x,y,R,t){g.save();g.translate(x,y);g.rotate(t*0.3);g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=8;for(let i=0;i<12;i++){g.save();g.rotate(i*PI/6);g.beginPath();g.moveTo(R+8,-14);g.lineTo(R+44,0);g.lineTo(R+8,14);g.closePath();g.fill();g.stroke();g.restore()}g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();g.restore()}
function rays(x0,y0,yG,u,frac,n=5){for(let i=0;i<n;i++){const xs=x0+(i-(n-1)/2)*90,xg=xs+60;const p=clamp(u*1.4-i*0.12);if(p<=0)continue;const pd=Math.min(1,p*2);arrow(xs,y0,lerp(xs,xg,pd),lerp(y0,yG,pd),'#FFD23F',18);
  if(p>0.5&&i<Math.round(n*frac)){const pu=(p-0.5)*2;arrow(xg,yG,lerp(xg,xg-120,pu),lerp(yG,y0-40,pu),'#BFF4FF',16)}}}
function meter(x,y,lab,f,col,valTxt){g.save();g.translate(x,y);panel(0,0,860,200,'rgba(10,12,30,0.92)',col,44);txt(lab,-170,-45,44,{fill:col,sw:10});txt(valTxt,300,-42,64,{sw:12});bar(-390,10,780,64,f,col);g.restore()}
function therm(x,y,f){g.save();g.translate(x,y);panel(0,0,200,520,'rgba(10,12,30,0.9)','#5EC8FF',36);g.fillStyle='#222';rr(-30,-210,60,330,30);g.fill();g.fillStyle=f>0.5?'#FF4A4A':'#5EC8FF';g.beginPath();g.arc(0,170,52,0,7);g.fill();rr(-30,120-330*f,60,330*f+40,30);g.fill();g.strokeStyle='#fff';g.lineWidth=6;rr(-30,-210,60,330,30);g.stroke();g.restore()}
function loopDiag(x,y,t,k){g.save();g.translate(x,y);panel(0,0,900,560,'rgba(10,12,30,0.92)','#BFF4FF',44);const R=120,cy=30;g.save();g.translate(0,cy);g.rotate(t*0.9);g.strokeStyle='#BFF4FF';g.lineWidth=14;for(let i=0;i<3;i++){g.beginPath();g.arc(0,0,R,i*2*PI/3+0.3,i*2*PI/3+1.75);g.stroke();const a=i*2*PI/3+1.75;g.save();g.translate(Math.cos(a)*R,Math.sin(a)*R);g.rotate(a+PI/2);g.fillStyle='#BFF4FF';g.beginPath();g.moveTo(22,0);g.lineTo(-18,-20);g.lineTo(-18,20);g.fill();g.restore()}g.restore();
  const L=[['COLDER',0,-160,'#5EC8FF'],['MORE SNOW',240,200,'#fff'],['MORE SUN',-240,180,'#FFD23F'],['BOUNCED',-240,228,'#FFD23F']];L.forEach(([w,lx,ly,c],i)=>{if(k<Math.min(i,2)*0.3)return;txt(w,lx,ly,50,{fill:c,sw:10})});g.restore()}
function puff(x,y,t,i,lab){const p=((t*0.45+i/5)%1);g.save();g.globalAlpha=Math.sin(PI*p)*0.95;g.fillStyle='#8A8FA0';g.strokeStyle='#111';g.lineWidth=6;const r0=50+p*90,px=x+Math.sin(i*2+t)*60+(i-2)*50*p,py=y-p*620;g.beginPath();g.arc(px,py,r0,0,7);g.fill();g.stroke();if(lab)txt('CO₂',px,py+4,30+p*30,{fill:'#fff',sw:8});g.restore()}
// ---------- poses ----------
const P0=[0.9,2.2,8.6],L0=[0.1,2.5,0];
function openPose(tt){const sw=Math.sin(tt*2*PI/(TT/6));putGuy(BE.S,0,0,0,0.1);P(tt,{expr:'confused',armL:[0.9,0.6],armR:[0.9,-0.6],bendL:1.7,bendR:1.7,curlL:0,curlR:0,headPitch:-0.18,lookY:0.6,headYaw:0.12*sw,jump:0})}
window.render=function(t){g.clearRect(0,0,W,H);
  if(t<CU.c1){openPose(t);beShot(mix(P0,[0.7,2.1,7.4],ease(seg(t,0.15,CU.c1))),L0,seg(t,0.4,CU.c1)*0.8);snowfall(t,0.95);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT IF IT SNOWED',W/2,200,88,{sw:18});txt('EVERYWHERE',W/2,330,128,{fill:'#BFF4FF',sw:24});txt('AT ONCE?',W/2,465,112,{fill:'#FFD23F',sw:22});g.restore();
    comic('SNOW?!',W*0.74,780,96,t,1.0,{life:1.0,rot:0.12,fill:'#BFF4FF'});comic('ON THE BEACH',W*0.3,1130,70,t,1.6,{life:1.2,rot:-0.08,fill:'#FFD23F'})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(SF.S,0.75,0,0,-0.3);P(t,{expr:u<1.3?'smug':'excited',armL:[0.4,0.2],bendL:0.7,armR:[2.3,-0.3],bendR:0.8,curlR:0,headPitch:-0.15,mouth:'grin'});
    sfShot([1.0,1.7,9.6],[0.2,1.9,0]);flash(t,CU.c1,0.15);snowfall(t,0.4);
    sun(170,190,70,t);rays(W*0.22,330,1250,seg(u,0.2,2.4),0.9,4);
    if(u>1.3){const s=pop(t,CU.c1+1.3);g.save();g.translate(W/2,600);g.scale(s,s);meter(0,0,'FRESH SNOW BOUNCES',0.9*seg(u,1.3,2.4),'#BFF4FF','90%');g.restore()}
    comic('SO BRIGHT!',W*0.72,1120,78,t,CU.c1+0.5,{life:0.9,rot:0.1,fill:'#FFD23F'});pill('UP TO 90% OF SUNLIGHT',W/2,1640,60,'#BFF4FF','#111',t,CU.c1+0.1,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;putGuy(GL.S,0,3.0,0,0.15,0.9);P(t,{expr:'thinking',armR:[1.2,-0.5],bendR:1.6,curlR:0.5,armL:[0.4,0.2],headYaw:0.2,jump:0});
    const k=ease(seg(u,0,2.3));globeShot(mix([0,4.0,26],[1.2,4.2,23],k),[0,3.5,0],0,t*0.15);flash(t,CU.c2,0.15);
    sun(W-170,190,70,t);
    const s=pop(t,CU.c2+0.1);g.save();g.translate(W/2,350);g.scale(s,s);meter(0,0,'EARTH NORMALLY',0.3*seg(u,0.2,1.4),'#5EC8FF','~30%');g.restore();
    comic('JUST 30?',W*0.28,1150,80,t,CU.c2+1.5,{life:0.8,rot:-0.1,fill:'#5EC8FF'});pill('MOST SUNLIGHT GETS SOAKED UP',W/2,1640,54,'#5EC8FF','#111',t,CU.c2+0.1,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;const k=ease(seg(u,0,3.4));const sh=0.02*Math.sin(t*38);putGuy(GL.S,sh,3.0,0,0.15,0.9);P(t,{expr:u<1.5?'scared':'panic',reachL:[0.32,1.25,0.32],reachR:[-0.32,1.25,0.32],curlL:1,curlR:1,headRoll:0.06*Math.sin(t*30),jump:0});
    globeShot([3.5,4.5,24],[0,3.5,0],k*0.85,t*0.15+1);flash(t,CU.c3,0.15);snowfall(t,0.5,-300);
    const s=pop(t,CU.c3+0.05);g.save();g.translate(W/2,400);g.scale(s*0.85,s*0.85);loopDiag(0,0,t,seg(u,0.2,2.6));g.restore();
    therm(W*0.88,980,lerp(0.7,0.12,k));comic('BRRRR!',W*0.22,1160,96,t,CU.c3+1.6,{life:1.0,rot:-0.1,fill:'#5EC8FF'});pill('IT FEEDS ITSELF',W/2,1640,62,'#BFF4FF','#111',t,CU.c3+0.1,CU.c4)}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(GL.S,0,3.0,0,0.15,0.9);P(t,{expr:u<2.9?'shocked':'excited',armL:[1.2,0.7],armR:[1.2,-0.7],bendL:1.6,bendR:1.6,curlL:0,curlR:0,wide:true,jump:0});
    const a=0.4+u*0.25;globeShot([Math.sin(a)*24,4.2,Math.cos(a)*24],[0,3.5,0],1,t*0.15+2);flash(t,CU.c4,0.15);
    const yrs=Math.floor(lerp(0,700,easeOut(seg(u,0.2,2.6))));const s=pop(t,CU.c4+0.1);g.save();g.translate(W/2,360);g.scale(s,s);panel(0,0,900,250,'rgba(10,12,30,0.92)','#FFD23F',44);txt(yrs+',000,000',0,-30,96,{fill:'#FFD23F',sw:16});txt('YEARS AGO',0,70,54,{sw:10});g.restore();
    if(u>2.95){const s2=pop(t,CU.c4+2.95);g.save();g.translate(W/2,1170);g.scale(s2,s2);txt('SNOWBALL EARTH',0,0,110,{fill:'#BFF4FF',sw:22});g.restore()}
    pill('IT REALLY HAPPENED',W/2,1640,62,'#FFD23F','#111',t,CU.c4+0.1,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(VO.S,1.2,0,0,-0.35);P(t,{expr:u<0.8?'shocked':'relieved',armL:[0.5,0.3],bendL:0.8,armR:[1.5,-0.1],bendR:0.1,curlR:0,headYaw:-0.4,mouth:u>0.8?'grin':undefined});
    const sk=Math.sin(t*40)*0.04*(1-seg(u,0,0.8));voShot([3.0+sk,2.4,11.5],[-0.2,2.3,-6],'linear-gradient(#5A6A8E,#C9D6E8 70%,#EAF3FC)');flash(t,CU.c5,0.15);
    const vp=proj(new THREE.Vector3(0,7.2,-14),VO.cam);for(let i=0;i<5;i++)puff(vp[0],vp[1],t,i,i%2===0);
    const s=pop(t,CU.c5+0.1);g.save();g.translate(W/2,560);g.scale(s,s);panel(0,0,860,170,'rgba(10,12,30,0.92)','#FF8A3D',40);txt('CO₂ TRAPPED HEAT',0,-25,62,{fill:'#FF8A3D',sw:12});txt('OVER MILLIONS OF YEARS',0,45,40,{sw:9});g.restore();
    comic('PHEW!',W*0.78,860,96,t,CU.c5+0.9,{life:0.9,rot:0.12,fill:'#5BE37A'});pill('VOLCANOES SLOWLY SAVED US',W/2,1640,56,'#FF8A3D','#111',t,CU.c5+0.1,CU.c6)}
  else{const tt=t-TT;openPose(tt);beShot(P0,L0,0);snowfall(tt,0.95);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
