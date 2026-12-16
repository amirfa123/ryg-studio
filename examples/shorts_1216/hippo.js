// ===== Could you outrun a hippo? (dangerous animals, #hippo) =====
const TT=16.2;
const CU={c1:1.94,c2:3.1,c3:4.27,c4:6.9,c5:9.24,c6:12.35,c7:15.7};
guy.outfit({snapback:1,capColor:0xB89E5E});
// ---------- original cartoon hippo (+x = forward, feet at y=0) ----------
function makeHippo(){const h=new THREE.Group();const B=toon(0x8E7C96),Bd=toon(0x7A6884),Pk=toon(0xE48A94),Wt=toon(0xFFFFF4),K=basic(0x15121A);
  const body=new THREE.Group();h.add(body);
  part(body,SPH,B,[0,1.18,0],[1.75,0.78,0.85],[0,0,0],0.02);part(body,SPH,toon(0xB49AA8),[0.1,0.82,0],[1.35,0.42,0.68],[0,0,0],0);
  part(body,SPH,B,[-1.72,1.25,0],[0.08,0.08,0.08],[0,0,0],0.006);
  const head=new THREE.Group();head.position.set(1.45,1.38,0);body.add(head);
  part(head,SPH,B,[0.38,0.08,0],[0.62,0.48,0.56],[0,0,0],0.02);part(head,SPH,B,[0.95,0.02,0],[0.42,0.3,0.52],[0,0,0],0.018);
  for(const s of [-1,1]){part(head,SPH,Wt,[0.42,0.47,s*0.24],[0.12,0.12,0.12],[0,0,0],0.008);part(head,SPH,K,[0.52,0.49,s*0.25],[0.05,0.06,0.05],[0,0,0],0);
    part(head,SPH,Bd,[0.12,0.52,s*0.34],[0.08,0.11,0.06],[0,0,0],0.006);part(head,SPH,K,[1.27,0.2,s*0.16],[0.04,0.03,0.05],[0,0,0],0)}
  const jaw=new THREE.Group();jaw.position.set(0.3,-0.18,0);head.add(jaw);
  part(jaw,SPH,B,[0.55,-0.14,0],[0.68,0.2,0.5],[0,0,0],0.018);part(jaw,SPH,Pk,[0.5,0.0,0],[0.58,0.06,0.42],[0,0,0],0);
  for(const s of [-1,1]){part(jaw,new THREE.ConeGeometry(0.06,0.3,8),Wt,[1.02,0.12,s*0.3],[1,1,1],[0,0,0],0.006);part(jaw,new THREE.ConeGeometry(0.04,0.16,8),Wt,[0.9,0.06,s*0.12],[1,1,1],[0,0,0],0.004)}
  part(head,SPH,Pk,[0.85,-0.2,0],[0.4,0.05,0.42],[0,0,0],0);
  const legs=[];for(const [x,z,ph] of [[0.95,0.48,0],[0.95,-0.48,PI],[-0.95,0.48,PI],[-0.95,-0.48,0]]){const l=new THREE.Group();l.position.set(x,0.64,z);body.add(l);part(l,cap(0.25,0.18),B,[0,-0.3,0],[1,1,1],[0,0,0],0.015);part(l,SPH,Bd,[0.05,-0.6,0],[0.27,0.07,0.27],[0,0,0],0);l.userData.ph=ph;legs.push(l)}
  return {g:h,body,head,jaw,set(t,o={}){const sp=o.sp||0,gal=o.run?1:0;legs.forEach(l=>l.rotation.z=gal*0.55*Math.sin(t*sp+l.userData.ph)+(o.walk?0.25*Math.sin(t*5+l.userData.ph):0));
    body.position.y=gal*0.08*Math.abs(Math.sin(t*sp))+(o.walk?0.02*Math.sin(t*10):0);body.rotation.z=gal*0.04*Math.sin(t*sp);jaw.rotation.z=-(o.open||0);head.rotation.z=(o.open||0)*0.35+(o.nod||0)}}}
const HP=makeHippo();
function placeHP(sc,x,y,z,ry,s=1){if(HP.g.parent!==sc)sc.add(HP.g);HP.g.visible=true;HP.g.position.set(x,y,z);HP.g.rotation.set(0,ry,0);HP.g.scale.setScalar(s)}
// ---------- savanna chase (scrolling scenery) ----------
const SV=(()=>{const S=new THREE.Scene();const o={S};S.add(new THREE.HemisphereLight(0xFFF0D0,0x8A6A3A,1.5));const dl=new THREE.DirectionalLight(0xFFD9A0,2.2);dl.position.set(3,6,5);S.add(dl);
  part(S,new THREE.PlaneGeometry(300,120),toon(0xD9B45A),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(300,3.2),toon(0xC99E48),[0,0.005,0.2],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<8;i++)part(S,SPH,toon(i%2?0xB79A62:0xA98C58),[-40+i*12,0,-34-hash(i)*8],[9+hash(i*3)*6,3+hash(i*5)*3,4],[0,0,0],0);
  o.items=[];const P=60;
  const acacia=(gr)=>{part(gr,cap(0.14,2.6),toon(0x6B4A2E),[0,1.3,0],[1,1,1],[0,0,0.08]);part(gr,SPH,toon(0x5E8A3A),[0.15,2.9,0],[1.7,0.35,1.3],[0,0,0],0.015);part(gr,SPH,toon(0x6E9A44),[-0.4,2.75,0.2],[1.0,0.28,0.9],[0,0,0],0.012)};
  for(let i=0;i<10;i++){const gr=new THREE.Group();S.add(gr);acacia(gr);gr.userData={x0:i*6+hash(i)*3,z:-6-hash(i*2)*10};gr.scale.setScalar(1+hash(i*4)*0.5);o.items.push(gr)}
  for(let i=0;i<40;i++){const gr=new THREE.Group();S.add(gr);const m=toon(i%3?0xB89A48:0x9DA04A);for(let k=0;k<4;k++)part(gr,new THREE.ConeGeometry(0.06,0.4+hash(i+k)*0.3,5),m,[(k-1.5)*0.07,0.2,(hash(k*i)-0.5)*0.1],[1,1,1],[0,0,(k-1.5)*0.25],0);
    gr.userData={x0:hash(i*1.7)*P,z:(hash(i*3.3)-0.5)*9-1};o.items.push(gr)}
  for(let i=0;i<10;i++){const gr=new THREE.Group();S.add(gr);part(gr,SPH,toon(0x9A8F84),[0,0.1,0],[0.35,0.22,0.3],[0,hash(i),0],0.01);gr.userData={x0:hash(i*9.1)*P,z:(hash(i*5.5)-0.5)*8+2.5};o.items.push(gr)}
  o.scroll=off=>{for(const it of o.items){const x=((it.userData.x0-off)%P+P)%P-P/2;it.position.set(x,0,it.userData.z)}};
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,300);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#5BB6F0 0%,#A9DDF5 45%,#FFE2A8 85%,#FFD08A 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- weigh stage ----------
const WS=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(60,60),toon(0x22304A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.BoxGeometry(4.6,0.25,2.4),toon(0x9AA3B5),[0.8,0.125,0],[1,1,1],[0,0,0],0.015);part(S,new THREE.BoxGeometry(4.4,0.04,2.2),toon(0x6C7488),[0.8,0.26,0],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(0.18,3.2,0.18),toon(0x6C7488),[1.2,1.6,-1.6],[1,1,1],[0,0,0],0.01);o.disp=V(1.2,3.35,-1.6);
  part(S,new THREE.BoxGeometry(1.4,0.8,0.25),toon(0x1B1F2E),[1.2,3.35,-1.6],[1,1,1],[0,0,0],0.015);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('radial-gradient(circle at 50% 40%,#3B5C8A,#0B1426 78%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- running track with grandstand ----------
const TK=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(200,100),toon(0x4FA04A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(200,5.2),toon(0xC8553D),[0,0.01,0],[1,1,1],[-PI/2,0,0],0);for(const z of [-2.6,-0.9,0,0.9,2.6].filter(z=>z!==0))part(S,new THREE.PlaneGeometry(200,0.07),basic(0xFFFFFF),[0,0.02,z],[1,1,1],[-PI/2,0,0],0);
  for(let i=-4;i<12;i++)part(S,new THREE.PlaneGeometry(0.12,5.2),basic(0xF4F4F4),[i*8,0.02,0],[1,1,1],[-PI/2,0,0],0);
  const st=new THREE.Group();st.position.set(0,0,-8);S.add(st);for(let k=0;k<4;k++)part(st,new THREE.BoxGeometry(120,0.6,1.2),toon(k%2?0x8A93A8:0x9DA6BA),[15,0.3+k*0.6,-k*1.2],[1,1,1],[0,0,0],0.01);
  const pp=makePeople(st,360,1.1);for(let k=0;k<360;k++){const row=k%4,col=Math.floor(k/4);pp.set(k,-44+col*1.3+hash(k)*0.4,0.6+row*0.6,-row*1.2+0.1,0,0)}pp.done();
  o.cam=new THREE.PerspectiveCamera(38,W/H,0.1,200);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#3E8EE8,#9FD6FF 60%,#E6F6FF)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- river (dusk raft + day bank) ----------
const RV=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(300,200),toon(0x2F86B8),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.BoxGeometry(40,0.4,60),toon(0x6FAE48),[-18.5,0.0,0],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.8,0.25,60),toon(0xA88A5A),[1.3,-0.02,0],[1,1,1],[0,0.0,0],0);
  for(let i=0;i<12;i++)part(S,new THREE.ConeGeometry(0.08,0.6+hash(i)*0.4,5),toon(0x4E8A3A),[0.6+hash(i*2)*0.6,0.3,-8+i*1.4],[1,1,1],[0,0,(hash(i)-0.5)*0.4],0);
  for(let i=0;i<5;i++){const gr=new THREE.Group();gr.position.set(-7-hash(i)*6,0.2,-9-i*3);S.add(gr);part(gr,cap(0.14,2.6),toon(0x6B4A2E),[0,1.3,0]);part(gr,SPH,toon(0x5E8A3A),[0.15,2.9,0],[1.7,0.35,1.3],[0,0,0],0.015)}
  o.ripples=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.RingGeometry(0.9,1.0,40),new THREE.MeshBasicMaterial({color:0xDFF4FF,transparent:true,opacity:0.6,depthWrite:false}));m.rotation.x=-PI/2;S.add(m);o.ripples.push(m)}
  const raft=new THREE.Group();S.add(raft);o.raft=raft;for(let k=-3;k<=3;k++)part(raft,cap(0.11,1.5),toon(k%2?0xA0703E:0x8A5E32),[k*0.23,0,0],[1,1,1],[PI/2,0,0],0.008);
  part(raft,new THREE.BoxGeometry(1.7,0.05,0.12),toon(0x6B4426),[0,0.1,0.6]);part(raft,new THREE.BoxGeometry(1.7,0.05,0.12),toon(0x6B4426),[0,0.1,-0.6]);
  o.mist=makeMist(S,16,0xE8F8FF);
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,300);o.shot=(p,l,bgk)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function speedoM(x,y,R,v,max,label,col){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,25,0.88)';g.strokeStyle=col;g.lineWidth=10;g.beginPath();g.arc(0,0,R,PI,0);g.closePath();g.fill();g.stroke();
  for(let i=0;i<=8;i++){const a=PI+i/8*PI;g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(Math.cos(a)*R*0.82,Math.sin(a)*R*0.82);g.lineTo(Math.cos(a)*R*0.95,Math.sin(a)*R*0.95);g.stroke()}
  const a=PI+clamp(v/max)*PI;g.strokeStyle=col;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R*0.8,Math.sin(a)*R*0.8);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,0,14,0,7);g.fill();g.restore();
  txt(Math.round(v)+' MPH',x,y+62,64,{fill:col,sw:13});if(label)txt(label,x,y-R-44,48,{fill:'#fff',sw:11})}
function barsPanel(x,y,k){g.save();panel(x,y,940,330,'rgba(10,12,25,0.92)',ORG,34);const x0=x-420,L=820;
  txt('TOP SPRINT SPEED',x,y-122,44,{fill:'#fff',sw:10});
  g.fillStyle=ORG;rr(x0,y-70,L*ease(clamp(k*1.4)),82,20);g.fill();g.strokeStyle='#111';g.lineWidth=5;g.stroke();txt('HIPPO  ~19 MPH',x0+24,y-28,44,{align:'left',fill:'#111',stroke:0});
  const k2=ease(clamp(k*1.4-0.3));g.fillStyle=YEL;rr(x0,y+40,L*0.74*k2,82,20);g.fill();g.stroke();if(k2>0.5)txt('MOST PEOPLE  ~12-15',x0+24,y+82,40,{align:'left',fill:'#111',stroke:0});g.restore()}
function scaleDisp(x,y,k){g.save();g.translate(x,y);panel(0,0,330,140,'#0E1A10',GRN,22);const n=Math.round(3000*ease(clamp(k)));txt(n.toLocaleString('en-US')+' KG',0,4,58,{fill:GRN,stroke:0});g.restore()}
function deathHUD(x,y,k){g.save();panel(x,y,900,200,'rgba(10,12,25,0.92)',RED,34);const n=Math.round(500*ease(clamp(k)));txt('~'+n,x-250,y+4,110,{fill:RED,sw:18});txt('HUMAN DEATHS',x+170,y-34,48,{fill:'#fff',stroke:0});txt('EVERY YEAR',x+170,y+36,48,{fill:YEL,stroke:0});g.restore()}
function titleQ(a){if(a<=0)return;g.save();g.globalAlpha=a;txt('COULD YOU',W/2,210,92,{sw:20});txt('OUTRUN A HIPPO?',W/2,330,100,{fill:YEL,sw:24});g.restore()}
// ---------- staging ----------
const VS=6;
function openShot(tt){SV.scroll(VS*tt);putGuy(SV.S,0,0,0,PI/2);
  P(tt,{...run(tt),expr:'panic',mouthSize:1.4,curlL:1,curlR:1,headYaw:-0.25,look:-0.4});
  placeHP(SV.S,-3.6+0.12*Math.sin(tt*2.1),0,0.9,0);HP.set(tt,{run:1,sp:11,open:0.55+0.15*Math.sin(tt*5)});
  SV.shot(sideP([6.4,1.7,6.6],[-1.6,1.25,0]),[-1.6,1.25,0]);
  if(((tt+40)*1.6)%1<0.55)comic('STOMP',W*0.24,1180,64,tt+40,Math.floor((tt+40)*1.6)/1.6,{life:0.4,rot:-0.12,fill:ORG})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);titleQ(1-seg(t,CU.c1-0.25,CU.c1))}
  else if(t<CU.c2){const u=t-CU.c1;SV.scroll(VS*t);putGuy(SV.S,0,0,0,PI/2);P(t,{...run(t),expr:'scared',curlL:1,curlR:1,headYaw:-0.5,look:-0.7});
    const hx=lerp(-3.6,-3.0,ease(seg(u,0,1.1)));placeHP(SV.S,hx,0,0.9,0);HP.set(t,{run:1,sp:11,open:0.4+0.3*Math.sin(t*6)});
    const l=[-1.2,1.4,0.45];SV.shot(sideP(mix([7.8,0.7,2.4],[7.0,0.65,2.2],ease(seg(u,0,1.16))),l),l);flash(t,CU.c1,0.15);
    pill('PROBABLY NOT!',W/2,260,84,RED,'#fff',t,CU.c1+0.05,CU.c2);comic('GULP',W*0.75,800,80,t,CU.c1+0.5,{life:0.6,rot:0.1,fill:'#fff'})}
  else if(t<CU.c3){const u=t-CU.c2;placeHP(WS.S,0.7,0.27,0,-0.35);HP.set(t,{open:0.35*Math.max(0,Math.sin(seg(u,0.3,1.1)*PI))});
    putGuy(WS.S,-0.5,0,2.8,0.8);P(t,{expr:u<0.5?'shocked':'excited',armL:[1.25,-0.5],bendL:0.25,curlL:0,twistL:-0.2,armR:[0.35,0.2],bendR:1.2,curlR:0.6,headYaw:0.35,look:0.6,jump:0.15*Math.max(0,Math.sin(seg(u,0,0.35)*PI))});
    const l=[1.0,1.6,0.8];WS.shot(sideP(mix([13.6,3.6,15.6],[12.6,3.3,14.4],ease(seg(u,0,1.17))),l),l);flash(t,CU.c2,0.15);
    const pd=proj(WS.disp,WS.cam);scaleDisp(pd[0],pd[1],seg(u,0.1,0.9));pill('THREE-TON TANK',W/2,250,76,ORG,'#111',t,CU.c2+0.05,CU.c3);
    if(u>0.5)pill('≈ 2 CARS',W/2,390,56,'#fff','#111',t,CU.c2+0.5,CU.c3);comic('THUD',W*0.3,1150,90,t,CU.c2+0.12,{life:0.6,rot:-0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;const gx=-2+5.5*u,hx=-7.5+9.2*u;putGuy(TK.S,gx,0,1.7,PI/2);P(t,{...run(t),expr:u<1.4?'determined':'panic',curlL:1,curlR:1});
    placeHP(TK.S,hx,0,-1.5,0);HP.set(t,{run:1,sp:12,open:0.25});const cx=(gx+hx)/2;
    const l=[cx,1.1,0];TK.shot(sideP([cx-0.5,3.4,15.5],l),l);flash(t,CU.c3,0.15);
    speedoM(W*0.3,470,150,19*ease(seg(u,0.1,1.6)),25,'HIPPO',ORG);speedoM(W*0.72,470,150,15*ease(seg(u,0.1,1.6))+0.4*Math.sin(t*9),25,'YOU',YEL);
    comic('ZOOM!',W*0.6,1150,110,t,CU.c3+1.25,{life:0.8,rot:0.1,fill:ORG})}
  else if(t<CU.c5){const u=t-CU.c4;const gx=12.5+0.6*easeOut(seg(u,0,0.6)),hx=16.7+9*u;putGuy(TK.S,gx,0,1.7,1.0);
    P(t,{expr:'sad',mouth:'o',mouthSize:1.1,armL:[0.45,0.5],armR:[0.45,0.5],bendL:1.0,bendR:1.0,curlL:0.7,curlR:0.7,headPitch:0.18+0.05*Math.sin(t*7),jump:0.015*Math.sin(t*7),look:0.4});
    placeHP(TK.S,hx,0,-1.5,0);HP.set(t,{run:1,sp:12,open:0.2});
    const l=[gx+0.3,1.75,1.2];TK.shot(sideP(mix([gx+1.2,2.2,10.4],[gx+1.0,2.1,9.4],ease(seg(u,0,2.3))),l),l);flash(t,CU.c4,0.15);
    barsPanel(W/2,360,seg(u,0.1,1.2));sweat(W*0.5,1010,t);comic('HUFF',W*0.22,1120,70,t,CU.c4+0.9,{life:0.6,fill:'#fff'});comic('PUFF',W*0.78,1060,70,t,CU.c4+1.5,{life:0.6,fill:'#fff'})}
  else if(t<CU.c6){const u=t-CU.c5;const rise=ease(seg(u,0.2,1.0));RV.raft.position.set(8,0.03+0.04*Math.sin(t*3),0.6);const tilt=0.2*Math.sin(clamp((u-0.9)/1.2)*PI)*Math.sin(t*6);RV.raft.rotation.set(tilt,0,0.06*Math.sin(t*2.4));
    putGuy(RV.S,8,0.15,0.6,0.35);holder.rotation.x=tilt;P(t,{expr:u<0.9?'thinking':'scared',wide:u>0.9,armL:[0.8+0.4*Math.sin(t*5),0.3],armR:[0.8-0.4*Math.sin(t*5),0.3],bendL:0.9,bendR:0.9,curlL:0.3,curlR:0.3,headYaw:0.5,look:0.7});
    placeHP(RV.S,10.0,lerp(-1.4,-0.65,rise),-1.6,PI*0.75);HP.set(t,{open:0.75*ease(seg(u,1.0,1.5))*(1-0.3*seg(u,2.4,3.0)),nod:-0.1});
    RV.ripples.forEach((m,i)=>{const ph=((u*0.8+i/6)%1);m.position.set(10.2,0.02,-1.4);m.scale.setScalar(0.6+ph*2.2);m.material.opacity=0.6*(1-ph)*rise});
    mistAt(RV.mist,[10.3,0.2,-1.3],[0,1.4,0.3],seg(u,0.3,1.3),1.2,0.4,0.6);
    const l=[9.0,0.7,-0.5];RV.shot(sideP(mix([4.6,3.2,10.6],[5.2,2.9,9.6],ease(seg(u,0,3.1))),l),l,'linear-gradient(#2A1E5C 0%,#8A3F7A 40%,#F08A5A 72%,#FFC680 100%)');flash(t,CU.c5,0.15);
    deathHUD(W/2,280,seg(u,0.2,1.6));comic('SPLASH!',W*0.72,700,90,t,CU.c5+0.55,{life:0.8,rot:0.12,fill:CYAN});if(u>1.8)pill('MOSTLY BOATS TIPPED OVER',W/2,540,46,'#fff','#111',t,CU.c5+1.8,CU.c6)}
  else if(t<CU.c7){const u=t-CU.c6;const mv=ease(seg(u,1.75,2.35));const gz=lerp(-0.6,1.9,mv);
    putGuy(RV.S,-0.9,0.2,gz,0);P(t,{expr:u<1.75?'panic':'relieved',wide:u<1.75,jump:0.45*Math.sin(mv*PI)+0.01*Math.sin(t*3),armL:[0.9,0.2],armR:[0.9,0.2],bendL:0.8,bendR:0.8,curlL:0.4,curlR:0.4,headYaw:u<1.75?-0.6:0,look:u<1.75?-0.8:0});
    const hx=lerp(-5.2,-3.2,ease(seg(u,2.5,3.35)));placeHP(RV.S,hx,0.2,-0.6,0);HP.set(t,{walk:u>2.5?1:0,open:u<1.75?0.3:0});RV.raft.position.set(0,-5,0);RV.ripples.forEach(m=>m.material.opacity=0);RV.mist.visible=false;
    const l=[-2.0,0.6,-0.4];RV.shot(sideP(mix([-1.2,6.6,9.4],[-1.4,6.0,8.6],ease(seg(u,0,3.35))),l),l,'linear-gradient(#4FB8FF,#BFE8FF)');flash(t,CU.c6,0.15);
    const a=proj(V(-3.4,1.0,-0.6),RV.cam),b=proj(V(3.0,0.4,-0.6),RV.cam);g.save();g.globalAlpha=0.95;arrow(a[0],a[1],b[0],b[1],u<1.75?RED:GRN,22);g.restore();
    const pg=proj(V(-0.9,1.1,-0.6),RV.cam);if(u>0.6&&u<1.75)bigX(pg[0],pg[1],0.9,t,CU.c6+0.6);if(u>2.2){g.save();g.translate(b[0]-40,b[1]-140);const k=pop(t,CU.c6+2.2);g.scale(k,k);check(0,0,2.2);g.restore()}
    pill('GOLDEN RULE',W/2,240,80,YEL,'#111',t,CU.c6+0.05,CU.c7);if(u>0.9)pill('NEVER BLOCK ITS PATH TO WATER',W/2,380,48,'#fff','#111',t,CU.c6+0.9,CU.c7)}
  else{openShot(t-TT);flash(t,CU.c7,0.15);titleQ(seg(t,TT-0.42,TT-0.2))}
  vignette();captions(t)};
