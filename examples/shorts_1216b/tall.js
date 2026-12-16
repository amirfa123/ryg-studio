// ===== What would happen if you woke up 7'4" tall, like Wembanyama? (crazy what-if / NBA, #nba) =====
const TT=16.85;
const CU={c1:3.9,c2:4.8,c3:6.95,c4:8.62,c5:10.55,c6:13.3,c7:16.45};
guy.outfit({snapforward:1,capColor:0x2F6BFF});
const IN=2.24/88; // guy = 7'4" = 88 in
const DOORH=80*IN,DOORW=1.6,DX=1.15,WZ=-1.5;
function room(floor,bgcss,fov=36){const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(60,60),toon(floor),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  o.cam=new THREE.PerspectiveCamera(fov,W/H,0.1,120);o.shot=(p,l)=>{p=sideP(p,l);o.cam.position.set(...p);o.cam.lookAt(...l);setBG(bgcss);r.setClearColor(0,0);r.render(S,o.cam)};return o}
// ---------- hallway with a 6'8" door ----------
const HS=(()=>{const o=room(0xB98A5A,'#2A3A5C');const S=o.S;const WM=toon(0x7FC8D6),TR=toon(0xFFFFFF);
  const l=DX-DOORW/2,rgt=DX+DOORW/2;part(S,new THREE.BoxGeometry(l+9,5,0.2),WM,[(l-9)/2,2.5,WZ],[1,1,1],[0,0,0],0.015);part(S,new THREE.BoxGeometry(9-rgt,5,0.2),WM,[(rgt+9)/2,2.5,WZ],[1,1,1],[0,0,0],0.015);
  part(S,new THREE.BoxGeometry(DOORW,5-DOORH,0.2),WM,[DX,(5+DOORH)/2,WZ],[1,1,1],[0,0,0],0.015);
  for(const s of [-1,1])part(S,new THREE.BoxGeometry(0.1,DOORH,0.26),TR,[DX+s*(DOORW/2+0.05),DOORH/2,WZ],[1,1,1],[0,0,0],0.008);part(S,new THREE.BoxGeometry(DOORW+0.2,0.1,0.26),TR,[DX,DOORH+0.05,WZ],[1,1,1],[0,0,0],0.008);
  const lf=new THREE.Group();lf.position.set(DX+DOORW/2,0,WZ-0.12);lf.rotation.y=-2.0;S.add(lf);part(lf,new THREE.BoxGeometry(DOORW-0.05,DOORH-0.03,0.06),toon(0xE9D3B0),[-(DOORW-0.05)/2,DOORH/2,0],[1,1,1],[0,0,0],0.01);part(lf,SPH,toon(0xD4A537),[-DOORW+0.2,1.1,0.06],[0.05,0.05,0.05],[0,0,0],0);
  part(S,new THREE.PlaneGeometry(30,6),toon(0xF2C9E0),[0,3,-6],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(0.9,1.2,0.05),toon(0xFFD27F),[-1.7,2.6,WZ+0.13],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.75,1.05,0.06),toon(0x5AA8FF),[-1.7,2.6,WZ+0.14],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(0.12,0.2,0.04),TR,[DX-DOORW/2-0.35,1.2,WZ+0.12],[1,1,1],[0,0,0],0.004);part(S,new THREE.BoxGeometry(30,0.12,0.06),toon(0xFFFFFF),[0,0.06,WZ+0.13],[1,1,1],[0,0,0],0);
  const ball=new THREE.Group();ball.position.set(-1.0,0.12,0.1);S.add(ball);part(ball,new THREE.SphereGeometry(0.12,20,14),toon(0xFF7A1A),[0,0,0],[1,1,1],[0,0,0],0.008);part(ball,new THREE.TorusGeometry(0.121,0.006,6,30),basic(0x222222),[0,0,0],[1,1,1],[PI/2,0,0],0);part(ball,new THREE.TorusGeometry(0.121,0.006,6,30),basic(0x222222),[0,0,0],[1,1,1],[0,0,0],0);
  o.pp=makePeople(S,1,1.42);o.pp.set(0,-1.45,0,-0.5,0.3);o.pp.done();return o})();
// ---------- bedroom ----------
const BD=(()=>{const o=room(0x6FA8DC,'#3B2F6B');const S=o.S;part(S,new THREE.PlaneGeometry(30,8),toon(0xB59CFF),[0,4,-3.2],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(30,8),toon(0x9C84E8),[-3.2,4,0],[1,1,1],[0,PI/2,0],0);
  const L=75*IN,z0=-2.3;part(S,new THREE.BoxGeometry(1.25,0.35,L+0.08),toon(0x8C5E36),[0,0.2,z0+L/2],[1,1,1],[0,0,0],0.012);part(S,new THREE.BoxGeometry(1.15,0.22,L),toon(0xF4F4F8),[0,0.49,z0+L/2],[1,1,1],[0,0,0],0.012);
  part(S,new THREE.BoxGeometry(1.17,0.06,L*0.62),toon(0x3FA8FF),[0,0.62,z0+L*0.62],[1,1,1],[0,0,0],0.008);part(S,new THREE.BoxGeometry(1.3,1.3,0.12),toon(0x8C5E36),[0,0.65,z0-0.05],[1,1,1],[0,0,0],0.012);
  part(S,SPH,toon(0xFFFFFF),[0,0.62,z0+0.28],[0.42,0.07,0.2],[0,0,0],0.008);part(S,new THREE.BoxGeometry(0.6,0.55,0.5),toon(0xE0B07A),[-1.1,0.28,z0+0.2],[1,1,1],[0,0,0],0.01);part(S,new THREE.CylinderGeometry(0.12,0.16,0.25,16),basic(0xFFE7A0),[-1.1,0.75,z0+0.2],[1,1,1],[0,0,0],0);
  o.L=L;o.z0=z0;return o})();
// ---------- shoe store ----------
function shoe(len,col){const s=new THREE.Group();const k=len/0.4;part(s,new THREE.BoxGeometry(0.15*k,0.04*k,0.4*k),toon(0xFFFFFF),[0,0.02*k,0],[1,1,1],[0,0,0],0.006);part(s,SPH,toon(col),[0,0.07*k,-0.02*k],[0.075*k,0.07*k,0.19*k],[0,0,0],0.006);part(s,new THREE.CylinderGeometry(0.06*k,0.065*k,0.08*k,16),toon(col),[0,0.12*k,0.1*k],[1,1,1],[0,0,0],0.006);
  for(let i=0;i<3;i++)part(s,new THREE.BoxGeometry(0.07*k,0.008*k,0.012*k),toon(0xFFFFFF),[0,0.13*k,(-0.07+i*0.04)*k],[1,1,1],[0.5,0,0],0);return s}
const SH=(()=>{const o=room(0xD9DDE6,'#FF8A3D',50);const S=o.S;part(S,new THREE.PlaneGeometry(30,8),toon(0xFFB38A),[0,4,-2.6],[1,1,1],[0,0,0],0);
  for(let i=0;i<4;i++){part(S,new THREE.BoxGeometry(5,0.06,0.4),toon(0xFFFFFF),[0,1.0+i*0.55,-2.4],[1,1,1],[0,0,0],0.006);for(let k=0;k<6;k++){const sh=shoe(0.28,[0xFF3DA6,0x3FA8FF,0x5BE37A,0xB59CFF][(i+k)%4]);sh.position.set(-2.1+k*0.84,1.03+i*0.55,-2.4);sh.rotation.y=PI/2;S.add(sh)}}
  part(S,new THREE.BoxGeometry(1.6,0.42,0.6),toon(0xF4F4F8),[0.3,0.21,1.0],[1,1,1],[0,0,0],0.012);
  o.small=shoe(11.4*IN,0xFF8A3D);o.small.position.set(0.05,0.42,1.05);o.small.rotation.y=-1.35;S.add(o.small);o.big=shoe(14.7*IN,0xFF8A3D);o.big.position.set(0.6,0.42,1.05);o.big.rotation.y=-1.35;S.add(o.big);return o})();
// ---------- airplane cabin ----------
const PL=(()=>{const o=room(0x46506A,'#BFE6FF',50);const S=o.S;const CW=toon(0xEDEFF4);
  part(S,new THREE.BoxGeometry(0.2,3,30),CW,[-1.35,1.5,0],[1,1,1],[0,0,0],0.012);part(S,new THREE.BoxGeometry(30,0.2,30),CW,[0,2.85,0],[1,1,1],[0,0,0],0);
  for(let z=-12;z<12;z+=1.1)part(S,SPH,basic(0x9FD8FF),[-1.24,1.55,z],[0.02,0.22,0.15],[0,0,0],0.008);
  part(S,new THREE.BoxGeometry(1.0,0.45,30),toon(0xD8DCE6),[-0.85,2.45,0],[1,1,1],[0,0,0],0.01);
  o.seats=[];for(const z of [-2.2,-1.05,0.1,1.25])for(const x of [-0.75,0.0]){const st=new THREE.Group();st.position.set(x,0,z);S.add(st);const SM=toon(0x2F5FB0);
    part(st,new THREE.BoxGeometry(0.66,0.16,0.6),SM,[0,0.5,-0.02],[1,1,1],[0,0,0],0.01);part(st,new THREE.BoxGeometry(0.66,1.05,0.16),SM,[0,1.0,0.36],[1,1,1],[0,-0,0],0.01);part(st,new THREE.BoxGeometry(0.5,0.18,0.18),toon(0xFFFFFF),[0,1.45,0.32],[1,1,1],[0,0,0],0.006);part(st,cap(0.05,0.4),toon(0x666C7A),[0,0.22,0]);}
  return o})();
// ---------- kitchen top shelf ----------
const KS=(()=>{const o=room(0xE6E2D6,'#3A2A1A');const S=o.S;part(S,new THREE.PlaneGeometry(30,8),toon(0xFFE7A0),[0,4,-2.0],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(30,8),toon(0xF5D98A),[-1.9,4,0],[1,1,1],[0,PI/2,0],0);
  part(S,new THREE.BoxGeometry(0.9,0.95,2.4),toon(0xFFFFFF),[-1.45,0.475,-0.6],[1,1,1],[0,0,0],0.012);part(S,new THREE.BoxGeometry(0.95,0.06,2.45),toon(0x5A5F6A),[-1.43,0.98,-0.6],[1,1,1],[0,0,0],0.008);
  for(const y of [1.7,2.25])part(S,new THREE.BoxGeometry(0.5,0.06,2.2),toon(0xC98A4E),[-1.65,y,-0.6],[1,1,1],[0,0,0],0.008);
  const jar=new THREE.Group();jar.position.set(-1.62,2.28,-0.35);S.add(jar);o.jar=jar;part(jar,new THREE.CylinderGeometry(0.13,0.13,0.28,18),new THREE.MeshToonMaterial({color:0xCFEFFF,transparent:true,opacity:0.8,gradientMap:GM}),[0,0.14,0],[1,1,1],[0,0,0],0.006);part(jar,new THREE.CylinderGeometry(0.14,0.14,0.05,18),toon(0xE23B3B),[0,0.3,0],[1,1,1],[0,0,0],0.004);for(let i=0;i<4;i++)part(jar,new THREE.CylinderGeometry(0.06,0.06,0.02,12),toon(0xB0703A),[0,0.04+i*0.05,0],[1,1,1],[0.3*i,0,0.2],0);
  for(let i=0;i<3;i++)part(S,new THREE.CylinderGeometry(0.09,0.09,0.22,14),toon([0x5BE37A,0xFF8A3D,0x3FA8FF][i]),[-1.65,1.84,-1.3+i*0.3],[1,1,1],[0,0,0],0.006);
  const stool=new THREE.Group();stool.position.set(0.7,0,-1.3);S.add(stool);part(stool,new THREE.BoxGeometry(0.5,0.08,0.4),toon(0xE23B3B),[0,0.5,0],[1,1,1],[0,0,0],0.008);for(const s of [-1,1])part(stool,new THREE.BoxGeometry(0.06,0.5,0.36),toon(0xB02A2A),[s*0.2,0.25,0],[1,1,1],[0,0,0],0.006);
  return o})();
// ---------- 2D ----------
function ruler(sc,t){const d=proj(V(DX+DOORW/2+0.1,DOORH,WZ+0.1),sc.cam),h=proj(V(-0.35,2.24,-0.75),sc.cam),p=proj(V(-1.45,1.76,-0.5),sc.cam);
  g.save();g.setLineDash([22,14]);g.lineWidth=8;g.strokeStyle=CYAN;g.beginPath();g.moveTo(d[0]-560,d[1]);g.lineTo(d[0]+20,d[1]);g.stroke();g.strokeStyle=YEL;g.beginPath();g.moveTo(h[0]-160,h[1]);g.lineTo(h[0]+700,h[1]);g.stroke();g.restore();
  txt('YOU 7\'4"',Math.min(W-170,h[0]+520),h[1]-46,58,{fill:YEL,sw:13});txt('DOOR 6\'8"',Math.min(W-170,d[0]+150),d[1]+50,52,{fill:CYAN,sw:12});txt('5\'9"',p[0],p[1]-60,44,{fill:'#fff',sw:10})}
function titleT(a){if(a<=0)return;g.save();g.globalAlpha=a;txt('WHAT IF YOU WOKE UP',W/2,190,64,{sw:15});txt('7\'4" TALL?!',W/2,300,130,{fill:YEL,sw:24});g.restore()}
function openShot(tt){putGuy(HS.S,-0.35,0,-0.75,0.12);P(tt,{expr:'shocked',mouth:'o',mouthSize:1.1,armL:[0.7+0.05*Math.sin(tt*3),0.5],armR:[0.7+0.05*Math.sin(tt*3+1),0.5],bendL:1.5,bendR:1.5,curlL:0.1,curlR:0.1,headPitch:0.12,look:0.3,jump:0.01*Math.sin(tt*4)});
  const k=ease(clamp((tt+TT*0)/3.9));HS.shot([-0.05,1.55,lerp(9.4,8.6,k)],[-0.05,1.2,-0.9]);ruler(HS,tt);comic('WHOA',W*0.2,560,70,tt,0.6,{life:0.9,rot:-0.12,fill:'#fff'})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);titleT(1-seg(t,CU.c1-0.25,CU.c1))}
  else if(t<CU.c2){const u=t-CU.c1;const zz=u<0.12?lerp(-2.55,-2.07,u/0.12):lerp(-2.07,-2.4,easeOut(seg(u,0.12,0.5)));putGuy(HS.S,DX,0,zz,0);
    P(t,u<0.12?{...walk(t,10),expr:'determined'}:{expr:'shocked',mouth:'o',mouthSize:1.3,headPitch:-0.25,armL:[0.9,0.3],armR:[0.9,0.3],bendL:1.6,bendR:1.6,curlL:0.6,curlR:0.6});
    const [sx,sy]=shake(t,CU.c1+0.12,0.35,0.06);const l=[DX,1.75,-1.9];HS.shot([DX+2.6+sx,1.95+sy,2.6],l);flash(t,CU.c1+0.12,0.12);
    comic('BONK!',W*0.5,560,150,t,CU.c1+0.1,{life:0.75,rot:-0.08,fill:YEL});if(u>0.15){const hp=proj(headW(0.45),HS.cam);stars(hp[0],hp[1],t,5,110)}}
  else if(t<CU.c3){const u=t-CU.c2;const zz=lerp(-2.6,-0.1,ease(seg(u,0,2.15)));putGuy(HS.S,DX,0,zz,0);guy.root.rotation.x=0.55*Math.min(1,seg(u,0,0.35))*(1-seg(zz,-0.9,-0.4));
    P(t,{...walk(t,6),expr:'confused',mouth:'o',mouthSize:0.6,legL:[0.3*Math.sin(t*6)-0.2,0.6,0],legR:[-0.3*Math.sin(t*6)-0.2,0.6,0],armL:[0.35,0.2],armR:[0.35,0.2],bendL:1.2,bendR:1.2,headPitch:-0.4});
    const l=[DX,1.2,-1.2];HS.shot(mix([DX-0.8,1.5,6.2],[DX-0.5,1.4,5.4],ease(seg(u,0,2.15))),l);flash(t,CU.c2,0.12);
    pill('DOORWAYS: 6\'8"',W/2,250,80,CYAN,'#111',t,CU.c2+0.05,CU.c3);comic('DUCK!',W*0.75,620,100,t,CU.c2+0.3,{life:0.8,rot:0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(BD.S,0,1.1,-2.27+2.2,0);holder.rotation.set(-PI/2,0,0);const w=Math.sin(t*9);
    P(t,{expr:u<0.8?'sad':'angry',mouth:'o',mouthSize:0.5,legL:[0.05+0.12*w,0.1,0],legR:[0.05-0.12*w,0.1,0],armL:[0.15,0],armR:[0.15,0],bendL:0.5,bendR:0.5});
    const l=[0,0.7,-1.0];BD.shot(mix([3.2,3.6,3.4],[2.9,3.3,3.0],ease(seg(u,0,1.7))),l);flash(t,CU.c3,0.12);
    pill('TWIN BED: 6\'3"',W/2,250,80,PUR,'#fff',t,CU.c3+0.05,CU.c4);const f=proj(V(0,0.7,0.1),BD.cam);comic('COLD FEET',Math.max(260,f[0]),f[1]-120,64,t,CU.c3+0.6,{life:1.0,rot:-0.06,fill:CYAN});sweat(f[0],f[1]-30,t)}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(SH.S,-0.45,0,0.1,0.2);const tg=SH.big.position.clone().add(V(0,0.25,0));
    P(t,{expr:u<0.9?'confused':'excited',headPitch:0.45,reachL:L(tg.x-0.15,tg.y+0.25,tg.z-0.1),curlL:0.2,armR:[0.45,0.3],bendR:1.2,curlR:0.5});
    const l=[0.3,0.5,1.05];SH.shot(mix([0.35,1.0,3.0],[0.32,0.95,2.7],ease(seg(u,0,1.9))),l);flash(t,CU.c4,0.12);
    const a=proj(SH.small.position.clone().add(V(0,0.2,0)),SH.cam),b=proj(SH.big.position.clone().add(V(0,0.25,0)),SH.cam);
    if(u>0.25){txt('SIZE 10',a[0],a[1]-70,60,{fill:'#fff',sw:12});}if(u>0.6){g.save();const k=pop(t,CU.c4+0.6);g.translate(b[0],b[1]-80);g.scale(k,k);txt('SIZE 20',0,0,80,{fill:YEL,sw:14});g.restore()}
    pill('CUSTOM SHOES ONLY',W/2,250,74,ORG,'#111',t,CU.c4+0.05,CU.c5);comic('BOING',W*0.78,520,70,t,CU.c4+0.65,{life:0.6,rot:0.1,fill:GRN})}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(PL.S,0,0.02,0.1-0.02,PI);const jit=0.015*Math.sin(t*20);
    P(t,{...SIT,expr:u<1.2?'panic':'scared',mouth:'o',mouthSize:0.9,legL:[1.95,2.3,0.08],legR:[1.95,2.3,-0.08],armL:[0.25,0.5],armR:[0.25,0.5],bendL:1.7,bendR:1.7,curlL:0.7,curlR:0.7,jump:jit,headPitch:0.1});
    const l=[0,1.05,-0.3];PL.shot(mix([1.4,2.25,-2.7],[1.25,2.15,-2.4],ease(seg(u,0,2.7))),l);flash(t,CU.c5,0.12);
    pill('PLANE SEATS?',W/2,250,84,'#2F5FB0','#fff',t,CU.c5+0.05,CU.c6);comic('SQUISH!',W*0.72,620,100,t,CU.c5+0.7,{life:0.9,rot:0.1,fill:PINK});if(u>1.4)bigX(W*0.28,640,0.8,t,CU.c5+1.45)}
  else if(t<CU.c7){const u=t-CU.c6;putGuy(KS.S,-0.6,0,-0.3,-0.7);const reach=ease(seg(u,0.3,1.3)),back=ease(seg(u,2.0,2.8));
    const jp=KS.jar.position.clone().add(V(0,0.16,0));const rest=V(-0.6,0.9,0.2);const hp=rest.clone().lerp(V(jp.x+0.12,jp.y,jp.z+0.06),reach*(1-back*0.0));
    if(u>1.3)KS.jar.position.set(-1.62+(-0.0),2.28,-0.35);
    P(t,{expr:u<1.4?'determined':u<2.4?'smug':'happy',reachR:L(hp.x,hp.y,hp.z),curlR:reach>0.95?0.8:0.2,armL:[0.35,0.2],bendL:0.9,curlL:0.4,headPitch:-0.35*reach,look:-0.3});
    const l=[-0.95,1.6,-0.5];KS.shot(mix([0.6,1.7,4.4],[0.4,1.8,3.8],ease(seg(u,0,3.1))),l);flash(t,CU.c6,0.12);
    pill('TOP SHELF? EASY.',W/2,250,82,GRN,'#111',t,CU.c6+0.05,CU.c7);
    comic('EZ',W*0.22,520,110,t,CU.c6+1.35,{life:0.8,rot:-0.12,fill:YEL})}
  else{openShot(t-TT);flash(t,CU.c7,0.12);titleT(seg(t,TT-0.36,TT-0.12))}
  vignette();captions(t)};
