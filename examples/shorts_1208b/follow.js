// ===== What should you do if someone is following you? (useful scenario, #safety) =====
const TT=17.3;
const CU={c1:2.55,c2:6.45,c3:9.0,c3b:10.45,c4:12.4,c5:15.6};
guy.outfit({beanie:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- simple original figures (stranger = faceless hoodie, clerk = friendly) ----------
function makeFig(col,friendly){const f=new THREE.Group();const C=toon(col),D=toon(0x1C1E26);const o={f,legs:[],arms:[]};
  part(f,cap(0.3,0.75),C,[0,1.12,0],[1,1,1],[0,0,0],0.012);
  const hd=new THREE.Group();hd.position.set(0,1.78,0);f.add(hd);o.hd=hd;
  if(friendly){part(hd,SPH,toon(0xE8B48A),[0,0,0],[0.26,0.28,0.26],[0,0,0],0.01);part(hd,SPH,toon(0x4A2E1E),[0,0.12,-0.03],[0.27,0.18,0.26],[0,0,0],0.008);
    for(const s of [-1,1])part(hd,SPH,basic(0x111111),[s*0.09,0.03,0.235],[0.03,0.04,0.02],[0,0,0],0);part(hd,new THREE.TorusGeometry(0.07,0.015,6,14,PI),basic(0x111111),[0,-0.08,0.24],[1,1,1],[0,0,PI],0);
    part(f,new THREE.BoxGeometry(0.5,0.6,0.05),toon(0x3DBA6A),[0,1.05,0.31],[1,1,1],[0,0,0],0.006)}
  else{part(hd,SPH,C,[0,0,0],[0.3,0.32,0.3],[0,0,0],0.012);part(hd,SPH,D,[0,-0.03,0.13],[0.2,0.22,0.2],[0,0,0],0)}
  for(const s of [-1,1]){const l=new THREE.Group();l.position.set(s*0.14,0.75,0);f.add(l);part(l,cap(0.11,0.5),toon(0x2A2F45),[0,-0.36,0],[1,1,1],[0,0,0],0.01);part(l,SPH,D,[0,-0.72,0.06],[0.13,0.08,0.2],[0,0,0],0.006);o.legs.push(l);
    const a=new THREE.Group();a.position.set(s*0.36,1.42,0);f.add(a);part(a,cap(0.09,0.45),C,[0,-0.3,0],[1,1,1],[0,0,0],0.01);part(a,SPH,friendly?toon(0xE8B48A):D,[0,-0.6,0],[0.09,0.09,0.09],[0,0,0],0.006);a.rotation.z=s*0.12;o.arms.push(a)}
  o.walk=(t,sp=7,amp=0.5)=>{const s=Math.sin(t*sp);o.legs[0].rotation.x=amp*s;o.legs[1].rotation.x=-amp*s;o.arms[0].rotation.x=-amp*0.8*s;o.arms[1].rotation.x=amp*0.8*s;f.position.y=(o.by||0)+0.03*Math.abs(Math.cos(t*sp))};
  o.stand=()=>{o.legs.forEach(l=>l.rotation.x=0);o.arms.forEach(a=>a.rotation.x=0);f.position.y=o.by||0};return o}
// ---------- night street set ----------
const NS=(()=>{const S=new THREE.Scene();lights(S);S.children.filter(c=>c.isLight).forEach(l=>l.intensity*=0.6);const o={S};
  part(S,new THREE.PlaneGeometry(300,120),toon(0x2B2A3A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=-30;i<30;i++)part(S,new THREE.PlaneGeometry(1.6,0.14),basic(0xE8D27A),[i*3.4,0.02,0],[1,1,1],[-PI/2,0,0],0);
  for(const z of [-4.6,4.6])part(S,new THREE.BoxGeometry(300,0.16,3.0),toon(0x6E6A86),[0,0.08,z],[1,1,1],[0,0,0],0.004);
  for(let i=0;i<7;i++)part(S,new THREE.PlaneGeometry(0.5,5.8),basic(0xF4F4F4),[-1.8+i*0.6,0.025,0],[1,1,1],[-PI/2,0,0],0);
  // lamps (front & back) with glow cones
  o.cones=[];for(let k=-8;k<8;k++)for(const z of [-5.7]){const lp=new THREE.Group();lp.position.set(k*8+(z>0?4:0),0.16,z);S.add(lp);part(lp,cap(0.06,3.6),toon(0x1B1B26),[0,1.9,0]);part(lp,new THREE.BoxGeometry(0.7,0.1,0.14),toon(0x1B1B26),[0,3.75,z>0?-0.3:0.3]);part(lp,SPH,basic(0xFFF0B0),[0,3.66,z>0?-0.6:0.6],[0.16,0.08,0.16],[0,0,0],0);
    const cm=new THREE.MeshBasicMaterial({color:0xFFE9A0,transparent:true,opacity:0.12,depthWrite:false});const cn=part(lp,new THREE.ConeGeometry(1.6,3.6,24,1,true),cm,[0,1.85,z>0?-0.6:0.6],[1,1,1],[0,0,0],0);o.cones.push(cn)}
  // back row houses with lit windows
  const hc=[0x5B4A8C,0x3F5E8C,0x7A4A6A,0x4A6E6A,0x6A5A3A];for(let k=-10;k<10;k++){const x=k*7,w=5.2,h=3.6+hash(k)*1.6;if(Math.abs(x-14)<4)continue;
    part(S,new THREE.BoxGeometry(w,h,4),toon(hc[(k+20)%5]),[x,h/2,-9],[1,1,1],[0,0,0],0.02);part(S,new THREE.ConeGeometry(w*0.75,1.8,4),toon(0x2A2236),[x,h+0.9,-9],[1.0,1,0.6],[0,PI/4,0],0.02);
    for(const dx of [-1.5,1.5])part(S,new THREE.PlaneGeometry(0.9,0.9),basic(hash(k*3+dx)<0.6?0xFFD98A:0x2A2F4A),[x+dx,h*0.55,-6.98],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(0.9,1.7),toon(0x2A1A12),[x,0.85+0.16,-6.98],[1,1,1],[0,0,0],0)}
  // "home" = house at x=-14 (yellow door)
  part(S,new THREE.PlaneGeometry(0.92,1.72),toon(0xFFC23F),[-14,1.02,-6.97],[1,1,1],[0,0,0],0);
  // bright 24/7 shop at x=14
  const sh=new THREE.Group();sh.position.set(14,0,-9);S.add(sh);part(sh,new THREE.BoxGeometry(7,4.6,4),toon(0xEDEDF2),[0,2.3,0],[1,1,1],[0,0,0],0.02);
  part(sh,new THREE.PlaneGeometry(5.6,2.4),basic(0xFFF7D6),[0,1.6,2.01],[1,1,1],[0,0,0],0);for(let i=0;i<5;i++)part(sh,cap(0.18,0.5),toon([0x3F5E8C,0xC2337A,0x3DBA6A,0xFF8A3D,0x7A4A6A][i]),[-2.2+i*1.1,1.2,2.2],[1,1,1],[0,0,0],0.008);
  const st=canvasTex(512,128);{const c=st.ctx;c.fillStyle='#E23B3B';c.fillRect(0,0,512,128);c.fillStyle='#fff';c.font='900 76px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText('OPEN 24/7',256,68);st.tx.needsUpdate=true}
  part(sh,new THREE.PlaneGeometry(5,1.2),new THREE.MeshBasicMaterial({map:st.tx}),[0,3.75,2.02],[1,1,1],[0,0,0],0);
  part(sh,new THREE.BoxGeometry(7.4,0.2,1.4),toon(0x3DBA6A),[0,3.05,2.6],[1,1,1],[0.25,0,0],0.01);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,300);o.shot=(p,l,fov=32)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
const STR=makeFig(0x30333F,false);NS.S.add(STR.f);
// ---------- shop interior ----------
const SI=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(40,40),toon(0xDCD6C8),[0,0,0],[1,1,1],[-PI/2,0,0],0);for(let i=-10;i<10;i++)part(S,new THREE.PlaneGeometry(40,0.03),toon(0xC4BDAC),[0,0.004,i*0.8],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(40,10),toon(0xF4EFE3),[0,5,-3.5],[1,1,1],[0,0,0],0);
  const pc=[0xE23B3B,0x3FA8FF,0xFFB000,0x5BC26A,0x9B6BFF,0xFF7AB0];for(let sx=-3;sx<=3;sx+=6){for(let lv=0;lv<4;lv++){part(S,new THREE.BoxGeometry(3.6,0.08,0.7),toon(0xB8BCC8),[sx,0.5+lv*0.7,-3.1],[1,1,1],[0,0,0],0.006);for(let i=0;i<9;i++)part(S,new THREE.BoxGeometry(0.28,0.4,0.28),toon(pc[(i+lv*2+(sx>0?3:0))%6]),[sx-1.6+i*0.4,0.75+lv*0.7,-3.0],[1,1,1],[0,0,0],0.005)}}
  // counter + register
  const ct=new THREE.Group();ct.position.set(0.9,0,-0.6);S.add(ct);part(ct,new THREE.BoxGeometry(2.6,1.05,0.9),toon(0x3DBA6A),[0,0.525,0],[1,1,1],[0,0,0],0.012);part(ct,new THREE.BoxGeometry(2.7,0.08,1.0),toon(0xF4F4F8),[0,1.08,0],[1,1,1],[0,0,0],0.006);
  part(ct,new THREE.BoxGeometry(0.5,0.32,0.4),toon(0x2A2A35),[0.7,1.28,-0.05],[1,1,1],[-0.3,0,0],0.006);part(ct,new THREE.PlaneGeometry(0.4,0.2),basic(0x3FF0FF),[0.7,1.33,0.17],[1,1,1],[-0.3,0,0],0);
  // window strip (night outside, police lights later)
  o.win=new THREE.MeshBasicMaterial({color:0x1A1C3A});part(S,new THREE.PlaneGeometry(3.2,1.8),o.win,[-4.2,2.0,-0.6],[1,1,1],[0,PI/2,0],0);part(S,new THREE.PlaneGeometry(14,10),toon(0xEDE6D6),[-4.25,5,0],[1,1,1],[0,PI/2,0],0);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,100);o.shot=(p,l,fov=32)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
const CLK=makeFig(0x3F5E8C,true);SI.S.add(CLK.f);CLK.f.position.set(1.0,0,-1.6);
// phone in right hand
const PH=new THREE.Group();guy.arms.R.userData.hd.add(PH);PH.position.set(0,-0.17,0.05);part(PH,new THREE.BoxGeometry(0.11,0.22,0.03),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.004);part(PH,new THREE.PlaneGeometry(0.09,0.18),basic(0x3FF0FF),[0,0,0.017],[1,1,1],[0,0,0],0);
// ---------- 2D ----------
function step(n,a,b,t,t0,t1,col){if(t<t0||t>t1)return;const k=easeOut(seg(t,t0,t0+0.25))*(1-seg(t,t1-0.15,t1)),s=0.85+0.15*backOut(seg(t,t0,t0+0.3));g.save();g.globalAlpha=k;g.translate(W/2,330);g.scale(s,s);
  panel(0,0,960,230,'rgba(10,12,25,0.92)',col,40);g.fillStyle=col;g.beginPath();g.arc(-380,0,72,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.stroke();txt(String(n),-380,4,96,{fill:'#111',stroke:0});
  txt(a,90,-48,52,{fill:'#fff',sw:0,stroke:0});txt(b,90,38,Math.min(74,1150/b.length),{fill:col,sw:0,stroke:0});g.restore()}
function houseIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFC23F';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(-90,-10);g.lineTo(0,-95);g.lineTo(90,-10);g.lineTo(70,-10);g.lineTo(70,80);g.lineTo(-70,80);g.lineTo(-70,-10);g.closePath();g.fill();g.stroke();g.fillStyle='#5A3B24';rr(-22,20,44,60,6);g.fill();g.stroke();g.restore()}
function bubble(s,x,y,size,t,t0){if(t<t0)return;const k=pop(t,t0,0.3);g.save();g.translate(x,y);g.scale(k,k);g.font=`900 ${size}px Inter`;const w=g.measureText(s).width+70;g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-w/2,-size,w,size*2,size*0.6);g.fill();g.stroke();g.beginPath();g.moveTo(w*0.18,size-4);g.lineTo(w*0.3,size+50);g.lineTo(w*0.32,size-4);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(w*0.17,size-12,w*0.17,10);txt(s,0,4,size,{fill:'#111',stroke:0});g.restore()}
function dotPath(pts,f,col){g.save();g.setLineDash([22,20]);g.lineCap='round';g.strokeStyle='#111';g.lineWidth=22;const n=Math.max(2,Math.floor(pts.length*f));g.beginPath();pts.slice(0,n).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.strokeStyle=col;g.lineWidth=12;g.stroke();g.restore()}
function phone911(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.rotate(0.06*Math.sin(t*6));g.fillStyle='#22222C';g.strokeStyle='#111';g.lineWidth=10;rr(-130,-230,260,460,40);g.fill();g.stroke();g.fillStyle='#0E3B2A';rr(-110,-200,220,380,20);g.fill();
  txt('CALLING',0,-120,38,{fill:'#9CFFC2',stroke:0});txt('911',0,-20,120,{fill:'#fff',sw:0,stroke:0});const k=(t*1.5)%1;g.strokeStyle='rgba(91,227,122,'+(1-k)+')';g.lineWidth=10;g.beginPath();g.arc(0,110,40+k*60,0,7);g.stroke();g.fillStyle=GRN;g.beginPath();g.arc(0,110,40,0,7);g.fill();g.restore()}
// ---------- staging ----------
const GZ=4.6,GX0=-4;
function openShot(tt){const gx=GX0+0.9*tt;putGuy(NS.S,gx,0.16,GZ,PI/2);const w=walk(tt,6.5);
  P(tt,{...w,expr:'scared',headYaw:0.55+0.4*Math.sin(tt*2.2),look:0.6,armL:[0.3,w.armL[1]],armR:[0.3,w.armR[1]],bendL:0.9,bendR:0.9,curlL:0.8,curlR:0.8});
  STR.f.position.set(gx-4.4,0.16,GZ-0.3);STR.f.rotation.y=PI/2;STR.by=0.16;STR.walk(tt,6.5,0.4);
  NS.shot([gx+6.8,2.0,GZ+6.6],[gx-1.4,1.35,GZ-0.3],34)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);PH.visible=false;setBG('night');
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT IF SOMEONE',W/2,200,80,{sw:16});txt('IS FOLLOWING',W/2,320,110,{fill:YEL,sw:24});txt('YOU?!',W/2,450,130,{fill:YEL,sw:26});g.restore();
    comic('?!',W*0.2,820,120,t,1.2,{life:1.2,rot:-0.12,fill:RED})}
  else if(t<CU.c2){const u=t-CU.c1;const stop=u>2.6;const ux=stop?2.6:u;const gx=0+4.2*ux;putGuy(NS.S,gx,0.16,GZ,stop?0:PI/2);
    if(!stop)P(t,{...run(t),expr:'panic',headYaw:0.5});else P(t,{expr:'shocked',armL:[1.0,0.2],armR:[1.0,0.2],bendL:1.5,bendR:1.5,curlL:0,curlR:0,jump:0.04*Math.max(0,1-(u-2.6)*4)});
    STR.f.position.set(gx-3.3,0.16,GZ-0.3);STR.f.rotation.y=PI/2;STR.by=0.16;if(!stop)STR.walk(t,11,0.8);else STR.stand();
    const cx=gx-1.3;NS.shot([cx,2.6,GZ+15],[cx,1.6,GZ-2],34);flash(t,CU.c1,0.15);
    pill('PANIC-SPRINT HOME?',W/2,330,60,PINK,'#fff',t,CU.c1,CU.c2);
    if(u>1.2){houseIcon(W*0.5,700,1.3*pop(t,CU.c1+1.2));txtA('YOUR HOUSE',W*0.5,880,56,seg(t,CU.c1+1.3,CU.c1+1.5),{fill:YEL,sw:12})}
    if(u>2.7){g.save();g.translate(W*0.5,700);g.scale(pop(t,CU.c1+2.7),pop(t,CU.c1+2.7));cross(0,0,4.6);g.restore();txtA('NEVER LEAD THEM HOME!',W/2,1010,64,seg(t,CU.c1+2.8,CU.c1+3.0),{fill:RED,sw:15})}
    comic('NOPE',W*0.78,1150,100,t,CU.c1+2.65,{life:0.7,rot:0.1,fill:YEL})}
  else if(t<CU.c3){const u=t-CU.c2;const k=ease(seg(u,0.1,1.6));const gz=lerp(GZ,-3.7,k);putGuy(NS.S,0,Math.abs(gz)>3.1?0.16:0,gz,PI);const w=walk(t,7);
    P(t,k<1?{...w,expr:'thinking',headYaw:0.6+0.4*Math.sin(t*3),look:0.6}:{expr:u>2.0?'determined':'shocked',headYaw:-1.2,look:-0.8,armL:[0.3,0],armR:[0.3,0]});
    const sk=ease(seg(u,0.9,2.3));STR.f.position.set(-1.3+0.5*sk,0.16,lerp(GZ,-1.0,sk));STR.f.rotation.y=lerp(PI/2,PI,clamp(sk*3));STR.by=Math.abs(STR.f.position.z)>3.1?0.16:0;if(sk>0&&sk<1)STR.walk(t,6.5,0.4);else STR.stand();
    NS.shot([6,14,16],[-0.6,0,0.1],34);flash(t,CU.c2,0.15);step(1,'CROSS THE STREET','TO CHECK',t,CU.c2,CU.c3,CYAN);
    if(u>1.7)comic('STILL THERE?!',W*0.5,1180,84,t,CU.c2+1.7,{life:0.8,rot:-0.05,fill:ORG})}
  else if(t<CU.c3b){const u=t-CU.c3;const gx=lerp(9,13.2,ease(seg(u,0,1.3)));putGuy(NS.S,gx,0.16,-GZ,PI/2+0.3);P(t,{...walk(t,8),expr:'determined',headYaw:-0.3});
    STR.f.position.set(-1.5,0,-1.0);STR.by=0;STR.f.rotation.y=PI;STR.stand();
    NS.shot([gx-3.5,2.2,2.6],[gx+1.8,1.9,-7],38);flash(t,CU.c3,0.15);step(2,'GO INTO A BUSY SHOP','AND TELL THE STAFF',t,CU.c3,CU.c3b+1.9,GRN)}
  else if(t<CU.c4){const u=t-CU.c3b;putGuy(SI.S,-0.3,0,0.5,0.55);const pt=u>0.3&&u<1.5;
    P(t,{expr:u<1.4?'scared':'relieved',armL:pt?[1.3,-0.4]:[0.4,0.2],bendL:pt?0.3:1.0,curlL:pt?0.1:0.5,armR:[0.5,0.3],bendR:1.4,headYaw:pt?0.3:-0.3});
    CLK.f.rotation.y=0.1;CLK.arms[1].rotation.x=u>1.5?-0.6:0;CLK.hd.rotation.x=0.08*Math.sin(t*4);
    SI.shot([0.9,2.3,9.6],[0.4,1.5,-0.6],34);flash(t,CU.c3b,0.15);setBG('#F4EFE3');
    bubble('SOMEONE IS FOLLOWING ME!',W*0.45,1010,46,t,CU.c3b+0.3);if(u>1.5)check(W*0.78,780,1.4*pop(t,CU.c3b+1.5),GRN);comic('SAFE',W*0.75,640,90,t,CU.c3b+1.6,{life:0.6,rot:-0.08,fill:GRN})}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(SI.S,-2.2,0,1.0,0.6);PH.visible=true;
    P(t,{expr:u<1.2?'determined':'relieved',reachR:[-0.4,1.86,0.18],poleR:[-1,-1,0],curlR:0.7,twistR:0.4,armL:[0.4,0.3],bendL:1.6,curlL:0.8,headYaw:-0.15,headRoll:-0.1});
    const fl=(t*3)%1<0.5;SI.win.color.set(u>1.4?(fl?0xFF2A2A:0x2A5BFF):0x1A1C3A);
    SI.shot(mix([0.6,2.1,5.2],[0.2,2.0,4.4],ease(seg(u,0,3.2))),[-2.5,1.6,0.6],34);flash(t,CU.c4,0.15);setBG('#F4EFE3');
    step(3,'CALL 911','IF YOU FEEL IN DANGER',t,CU.c4,CU.c5,RED);if(u>0.4)phone911(W*0.8,1180,0.7*pop(t,CU.c4+0.4),t)}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
