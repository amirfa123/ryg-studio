// ===== Could a real person climb walls like Spider-Man? (pop culture / science, Cambridge 2016 PNAS gecko study) =====
const TT=18.65;
const CU={c1:3.1,c2:6.85,c3:9.9,c4:13.88,c5:17.05};
guy.outfit({snapforward:1,capColor:0x2F6BFF});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#B59CFF',LIME='#9BFF4A';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function L(x,y,z){guy.root.updateMatrixWorld(true);const v=guy.up.worldToLocal(V(x,y,z));return [v.x,v.y,v.z]}
// ---------- night alley ----------
const AL=(()=>{const S=new THREE.Scene();const hl=new THREE.HemisphereLight(0xB8C4FF,0x302040,1.1),dl=new THREE.DirectionalLight(0xFFE0C0,1.6);dl.position.set(5,8,6);S.add(hl,dl);const o={S};
  part(S,new THREE.PlaneGeometry(60,60),toon(0x3A3A48),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  const bt=canvasTex(512,512);{const c=bt.ctx;c.fillStyle='#6E2E2A';c.fillRect(0,0,512,512);for(let y=0;y<16;y++)for(let x=-1;x<8;x++){c.fillStyle=['#B5523F','#A8473A','#C05E48'][(x+y*3+9)%3];c.fillRect(x*68+(y%2)*34+3,y*32+3,62,26)}bt.tx.wrapS=bt.tx.wrapT=THREE.RepeatWrapping;bt.tx.repeat.set(4,3);bt.tx.needsUpdate=true}
  part(S,new THREE.BoxGeometry(0.4,12,24),new THREE.MeshToonMaterial({color:0xffffff,map:bt.tx,gradientMap:GM}),[-0.7,6,0],[1,1,1],[0,0,0],0);
  // back wall + window lights
  part(S,new THREE.PlaneGeometry(40,14),toon(0x2A2440),[0,7,-9],[1,1,1],[0,0,0],0);for(let i=0;i<14;i++)part(S,new THREE.PlaneGeometry(0.7,0.9),basic(hash(i)<0.5?0xFFE58A:0x4A4470),[1+(i%7)*1.4,2.5+Math.floor(i/7)*2.2,-8.95],[1,1,1],[0,0,0],0);
  // dumpster
  const dp=new THREE.Group();dp.position.set(0.6,0,-4.2);S.add(dp);part(dp,new THREE.BoxGeometry(1.8,1.2,1.1),toon(0x2E7D4F),[0,0.6,0],[1,1,1],[0,0,0],0.02);part(dp,new THREE.BoxGeometry(1.9,0.1,1.2),toon(0x235E3B),[0,1.25,0],[1,1,1],[0.12,0,0],0.01);
  // street lamp
  const lp=new THREE.Group();lp.position.set(3.4,0,-2.4);S.add(lp);part(lp,cap(0.06,4.2),toon(0x22222C),[0,2.2,0]);part(lp,SPH,basic(0xFFF2B0),[0,4.4,0],[0.25,0.2,0.25],[0,0,0],0);
  // puddles + crates
  part(S,new THREE.CircleGeometry(0.8,24),toon(0x5A6A9A),[2.2,0.01,1.6],[1.4,1,1],[-PI/2,0,0],0);
  for(let i=0;i<3;i++)part(S,new THREE.BoxGeometry(0.7,0.7,0.7),toon(0xA9784A),[2.6+(i%2)*0.2,0.35+Math.floor(i/2)*0.7,-1.6-i*0.75*(i<2?1:0)],[1,1,1],[0,0.2*i,0],0.012);
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#0A0A2A,#3A1E5C 70%,#7A2C7A)');r.render(S,o.cam)};return o})();
// ---------- gecko on a rock wall (stage) ----------
const GK=stageProp('gecko',gr=>{part(gr,new THREE.BoxGeometry(3.6,5.2,0.4),toon(0x9A8F84),[-0.9,2.6,-1.0],[1,1,1],[0,0,0],0.02);for(let i=0;i<10;i++)part(gr,SPH,toon(0x84796E),[-2.3+hash(i)*2.8,0.6+hash(i*3)*4.4,-0.8],[0.25+0.2*hash(i*7),0.18,0.06],[0,0,hash(i)],0);
  const gk=new THREE.Group();gk.position.set(-0.9,2.5,-0.72);gr.add(gk);gr.userData.gk=gk;const G=toon(0x5BC26A),G2=toon(0x3E9E50),Y=toon(0xF4E27A);
  part(gk,SPH,G,[0,0,0],[0.32,0.62,0.2],[0,0,0],0.015);part(gk,SPH,G,[0,0.72,0.02],[0.26,0.3,0.18],[0,0,0],0.015);for(const s of [-1,1]){part(gk,SPH,toon(0xFFFFFF),[s*0.16,0.82,0.14],[0.09,0.09,0.06],[0,0,0],0.006);part(gk,SPH,toon(0x111111),[s*0.16,0.82,0.19],[0.045,0.045,0.03],[0,0,0],0)}
  for(let k=0;k<6;k++)part(gk,SPH,G2,[0.05*Math.sin(k),-0.7-k*0.2,0],[0.16-k*0.02,0.16,0.12],[0,0,0],0.01);
  for(const [sx,sy] of [[-1,0.35],[1,0.35],[-1,-0.4],[1,-0.4]]){part(gk,cap(0.06,0.4),G,[sx*0.42,sy+(sy>0?0.12:-0.12),0],[1,1,1],[0,0,sx*(sy>0?-0.9:0.9)],0.008);
    for(let f=0;f<4;f++){const a=(f-1.5)*0.45+(sy>0?0:PI);part(gk,SPH,Y,[sx*0.62+Math.sin(a)*0.13*sx,sy+(sy>0?0.28:-0.28)+Math.cos(a)*0.13,0.02],[0.06,0.06,0.03],[0,0,0],0.005)}}
  for(let i=0;i<14;i++)part(gk,SPH,G2,[(hash(i)-0.5)*0.4,(hash(i*3)-0.5)*1.0,0.17],[0.03,0.03,0.01],[0,0,0],0)});
// magnifier in right hand
const MG=new THREE.Group();guy.arms.R.userData.hd.add(MG);MG.position.set(0,-0.15,0.05);part(MG,cap(0.03,0.3),toon(0x6B4426),[0,-0.12,0]);part(MG,new THREE.TorusGeometry(0.16,0.03,10,28),toon(0x22222C),[0,0.16,0],[1,1,1],[0,0,0],0);part(MG,new THREE.CircleGeometry(0.15,24),new THREE.MeshBasicMaterial({color:0xBFE9FF,transparent:true,opacity:0.45,side:THREE.DoubleSide}),[0,0.16,0],[1,1,1],[0,0,0],0);
// slime on palms
const SLM=[];for(const k of ['L','R']){const s=new THREE.Group();guy.arms[k].userData.hd.add(s);s.position.set(0,-0.12,0.02);part(s,SPH,new THREE.MeshToonMaterial({color:0x8CFF3A,transparent:true,opacity:0.85,gradientMap:GM}),[0,0,0],[0.11,0.13,0.08],[0,0,0],0.006);
  for(let i=0;i<3;i++)part(s,SPH,new THREE.MeshToonMaterial({color:0x8CFF3A,transparent:true,opacity:0.85,gradientMap:GM}),[(i-1)*0.05,-0.12-0.04*i,0.02],[0.03,0.06+0.02*i,0.03],[0,0,0],0);SLM.push(s)}
// giant shoes (holder children)
const SH=new THREE.Group();holder.add(SH);for(const s of [-1,1]){const sh=new THREE.Group();sh.position.set(s*0.34,0,0.42);SH.add(sh);const O=toon(0xFF7A1A);
  part(sh,new THREE.BoxGeometry(0.58,0.12,1.55),toon(0xFFFFFF),[0,0.06,0],[1,1,1],[0,0,0],0.012);part(sh,new THREE.BoxGeometry(0.56,0.36,1.2),O,[0,0.3,-0.15],[1,1,1],[0,0,0],0.015);part(sh,SPH,O,[0,0.24,0.5],[0.28,0.22,0.3],[0,0,0],0.015);
  part(sh,new THREE.BoxGeometry(0.4,0.04,0.5),toon(0xFFFFFF),[0,0.49,0.1],[1,1,1],[-0.15,0,0],0);for(let k=0;k<3;k++)part(sh,new THREE.BoxGeometry(0.44,0.03,0.05),toon(0x22222C),[0,0.5+0.0,0.0+k*0.14],[1,1,1],[-0.15,0,0],0);
  part(sh,new THREE.BoxGeometry(0.02,0.1,0.7),toon(0xFFFFFF),[s*0.285,0.32,-0.1],[1,1,1],[0,0,0],0)}
// ---------- 2D ----------
function zoomHairs(x,y,R,t,k){if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.fillStyle='#F4E27A';g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.save();g.clip();
  for(let i=0;i<46;i++){const bx=-R+i*(2*R/46),sw=6*Math.sin(t*3+i);g.strokeStyle=i%2?'#C9B24A':'#B59B30';g.lineWidth=7;g.beginPath();g.moveTo(bx,R);g.quadraticCurveTo(bx+sw,0,bx+12+sw,-R*0.35);g.stroke();
    for(let b=0;b<3;b++){g.lineWidth=3;g.beginPath();g.moveTo(bx+12+sw,-R*0.35);g.lineTo(bx+12+sw+(b-1)*10,-R*0.55);g.stroke()}}g.restore();g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,R,0,7);g.stroke();g.restore()}
function scaleChart(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,920,620,'rgba(255,250,238,0.97)','#111',40);txt('GET 10× BIGGER…',0,-255,52,{fill:'#111',stroke:0});
  const a=easeOut(clamp(f*2)),b=easeOut(clamp(f*2-0.6));
  txt('STICKY SKIN',-210,-195,38,{fill:'#2E9E50',stroke:0});txt('WEIGHT',210,-195,38,{fill:'#C0392B',stroke:0});
  g.fillStyle='#5BC26A';g.strokeStyle='#111';g.lineWidth=7;const h1=42*a;rr(-290,230-h1,160,h1,12);g.fill();g.stroke();txtA('×100',-210,190-h1,64,a,{fill:'#2E9E50',sw:10});
  g.fillStyle='#FF4A4A';const h2=360*b;rr(130,230-h2,160,h2,12);g.fill();g.stroke();txtA('×1,000',210,230-h2/2,50,b,{fill:'#fff',sw:10});g.restore()}
function bodyFill(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,420,700,'rgba(10,12,30,0.9)',LIME,40);const Pt=new Path2D();Pt.arc(0,-210,70,0,7);Pt.moveTo(-120,-120);Pt.lineTo(120,-120);Pt.lineTo(150,80);Pt.lineTo(90,80);Pt.lineTo(80,300);Pt.lineTo(-80,300);Pt.lineTo(-90,80);Pt.lineTo(-150,80);Pt.closePath();
  g.fillStyle='#3A3F55';g.fill(Pt);g.save();g.clip(Pt);g.fillStyle='#8CFF3A';const top=300-580*f;g.fillRect(-200,top,400,600);g.restore();g.strokeStyle='#fff';g.lineWidth=6;g.stroke(Pt);g.restore();txt(Math.round(f*80)+'%',x,y+250*s+0,100*s,{fill:LIME,sw:16})}
function footCompare(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,940,380,'rgba(255,250,238,0.97)','#111',40);
  g.fillStyle='#3FA8FF';g.strokeStyle='#111';g.lineWidth=7;rr(-400,-110,250*0.28/0.97,90,40);g.fill();g.stroke();txt('SIZE 10',-400+130,-150,44,{fill:'#111',stroke:0});
  const w=820*easeOut(f);g.fillStyle='#FF7A1A';rr(-400,20,w,110,50);g.fill();g.stroke();if(f>0.6)txt('SIZE 114  ≈ 1 METER LONG',0,78,44,{fill:'#fff',sw:10});g.restore()}
// ---------- staging ----------
function wallClimb(tt,o={}){putGuy(AL.S,0.38,0,0.2,-PI/2);const c=((tt%1.25)+1.25)%1.25/1.25;const up=c<0.55?easeOut(c/0.55):1-ease((c-0.55)/0.45);const y=0.05+0.45*up;holder.position.y=y;
  const step=Math.sin(c*PI*2);P(tt,{expr:up>0.6?'determined':'panic',wide:up<0.6,mouth:up>0.6?'smile':'o',mouthSize:0.8,reachL:L(-0.46,2.45+0.25*up,0.52),reachR:L(-0.46,2.25+0.35*up,-0.12),poleL:[1,0,0],poleR:[-1,0,0],curlL:0.2,curlR:0.2,
    legL:[0.6+0.3*step,0.9,0],legR:[0.3-0.3*step,0.7,0],headYaw:1.0,headPitch:-0.1,...o})}
function openShot(tt){wallClimb(tt);AL.shot(mix([3.6,2.5,5.2],[3.3,2.4,4.5],ease(seg(tt,0,CU.c1))),[-0.1,2.0,0.1])}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);MG.visible=false;SLM.forEach(s=>s.visible=false);SH.visible=false;GK.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('COULD YOU CLIMB',W/2,230,92,{fill:'#fff',sw:20});txt('WALLS LIKE',W/2,345,76,{sw:16});txt('SPIDER-MAN?',W/2,480,128,{fill:RED,sw:26});g.restore();
    comic('SLIIIDE',W*0.7,1150,80,t,1.35,{life:0.8,rot:0.1,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#3FB87A,#0B3A2A 80%)');GK.visible=true;const gk=GK.userData.gk;gk.position.y=2.5+0.05*Math.sin(u*3);gk.rotation.z=0.06*Math.sin(u*2);
    putGuy(S.S,1.25,0,0.5,-0.45);MG.visible=true;const look=u<1.9;
    P(t,{expr:look?'excited':'shocked',wide:!look,mouth:'o',mouthSize:0.7,reachR:look?[-0.45,2.2,0.6]:[-0.5,1.6,0.5],poleR:[-1,-0.3,0],curlR:0.9,twistR:1.4,armL:[0.4,0.3],bendL:1.3,curlL:0.5,headYaw:-0.35,headPitch:-0.05});
    S.shot(mix([1.0,2.4,10.4],[0.7,2.3,9.4],ease(seg(u,0,3.7))),[0.2,2.2,0]);flash(t,CU.c1,0.15);
    pill('GECKOS STICK TO WALLS',W/2,300,62,GRN,'#fff',t,CU.c1,CU.c1+1.9);
    if(u>1.85){const k=pop(t,CU.c1+1.85);const gp=proj(V(-0.9+0.62*0.8,2.5+0.62,-0.7),S.cam);g.save();g.strokeStyle='#fff';g.lineWidth=8;g.setLineDash([16,12]);g.beginPath();g.moveTo(gp[0],gp[1]);g.lineTo(W*0.62,620);g.stroke();g.restore();zoomHairs(W*0.62,620,230,t,k);
      pill('MILLIONS OF TINY HAIRS',W/2,300,62,YEL,'#111',t,CU.c1+1.9,CU.c2)}
    comic('WHOA',W*0.78,1170,80,t,CU.c1+2.0,{life:0.6,rot:0.1,fill:YEL})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#3A5FC2,#0C1640 80%)');putGuy(S.S,0,0,0,0);
    P(t,{expr:u<1.4?'thinking':'confused',mouth:'o',mouthSize:0.5,reachR:[-0.3,2.15,0.5],poleR:[-1,-0.4,0],curlR:0.7,armL:[0.5,0.3],bendL:1.6,curlL:1,headRoll:u>1.4?0.15:0,headYaw:0.1});
    S.shot([0,1.4,9.0],[0,2.7,0]);flash(t,CU.c2,0.15);scaleChart(W/2,560,0.95*pop(t,CU.c2+0.1),seg(u,0.3,2.4));comic('UH OH',W*0.75,1170,84,t,CU.c2+2.2,{life:0.7,rot:0.1,fill:RED})}
  else if(t<CU.c4){const u=t-CU.c3;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#5FA82E,#16300A 80%)');putGuy(S.S,0.6,0,0,-0.25);SLM.forEach(s=>s.visible=u>0.4);
    const sh=Math.sin(u*3);P(t,{expr:u<1.2?'confused':u<2.6?'shocked':'sad',wide:u>1.2&&u<2.6,mouth:'o',mouthSize:0.7,reachL:[0.38,1.4+0.05*sh,0.72],reachR:[-0.38,1.4-0.05*sh,0.72],poleL:[1,-0.4,0],poleR:[-1,-0.4,0],curlL:0.1,curlR:0.1,twistL:-0.2,twistR:0.2,headPitch:0.3,lookY:-0.6});
    S.shot([0,1.8,8.4],[0.2,1.9,0]);flash(t,CU.c3,0.15);bodyFill(W*0.24,720,0.85*pop(t,CU.c3+0.2),ease(seg(u,0.6,3.0)));
    pill('STICKY PADS ON 80% OF YOUR FRONT',W/2,300,50,LIME,'#111',t,CU.c3+0.4,CU.c4);comic('EWW!',W*0.74,1170,96,t,CU.c3+1.3,{life:0.8,rot:0.1,fill:LIME});comic('SQUISH',W*0.72,600,64,t,CU.c3+2.8,{life:0.6,rot:-0.1,fill:'#fff'})}
  else if(t<CU.c5){const u=t-CU.c4;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#FFB36B,#B8452E 85%)');SH.visible=true;const wd=Math.sin(u*5);putGuy(S.S,-0.2+0.3*seg(u,1.4,3.0),0,0,0.3);holder.rotation.z=u>1.4?0.06*wd:0;
    P(t,{expr:u<1.4?'shocked':'excited',wide:true,mouth:'o',mouthSize:1.0,armL:[1.0,0.6+0.2*wd],armR:[1.0,-0.6+0.2*wd],bendL:0.6,bendR:0.6,curlL:0.2,curlR:0.2,headPitch:u<1.4?0.25:0,lookY:u<1.4?-0.6:0});
    S.shot(mix([3.6,2.0,7.8],[3.0,2.1,8.6],ease(seg(u,0,3))),[0,1.75,0.4]);flash(t,CU.c4,0.15);
    footCompare(W/2,380,0.95*pop(t,CU.c4+0.75),seg(u,0.8,1.6));comic('CLOWN SHOES?!',W*0.34,1160,80,t,CU.c4+1.8,{life:1.0,rot:-0.08,fill:YEL})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
