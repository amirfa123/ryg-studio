// ===== What should you do if you lock yourself out? (useful scenario, winter) =====
const TT=20.35;
const CU={c1:2.33,c2:5.46,c3:7.86,c4:11.42,c4b:13.42,c5:15.06,c5b:17.31,c6:18.62};
guy.outfit({headphones:1});
// ---------- snowy house front (evening) ----------
const HF=(()=>{const S=new THREE.Scene();const hl=new THREE.HemisphereLight(0xDDE6FF,0x7A86B0,1.3),dl=new THREE.DirectionalLight(0xFFE2C0,1.7);dl.position.set(3,7,6);S.add(hl,dl);const o={S};
  part(S,new THREE.PlaneGeometry(80,80),toon(0xF2F6FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(1.6,9),toon(0xA9B4C8),[0,0.005,3.5],[1,1,1],[-PI/2,0,0],0);
  // facade (front face at z=-1.0)
  part(S,new THREE.BoxGeometry(9,3.6,0.2),toon(0x3E6FB8),[0,1.8,-1.1],[1,1,1],[0,0,0],0.02);
  for(let i=0;i<9;i++)part(S,new THREE.BoxGeometry(9,0.03,0.03),toon(0x335E9E),[0,0.3+i*0.38,-0.99],[1,1,1],[0,0,0],0);
  part(S,new THREE.ConeGeometry(6.6,2.0,4),toon(0x3A2F4A),[0,4.6,-2.6],[1,1,0.55],[0,PI/4,0],0.02);part(S,new THREE.ConeGeometry(6.3,0.5,4),toon(0xFFFFFF),[0,5.4,-2.6],[1,1,0.55],[0,PI/4,0],0);
  part(S,new THREE.BoxGeometry(9.4,0.25,0.5),toon(0xFFFFFF),[0,3.65,-0.95],[1,1,1],[0,0,0],0.01);
  // front door
  part(S,new THREE.BoxGeometry(1.3,2.4,0.12),toon(0xFFFFFF),[0,1.2,-0.98],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(1.1,2.25,0.1),toon(0xD8343F),[0,1.13,-0.94],[1,1,1],[0,0,0],0.01);
  for(const y of [0.6,1.6])part(S,new THREE.BoxGeometry(0.8,0.7,0.03),toon(0xB82A35),[0,y,-0.88],[1,1,1],[0,0,0],0.006);
  part(S,SPH,toon(0xFFD23F),[0.42,1.05,-0.86],[0.06,0.06,0.06],[0,0,0],0.006);part(S,new THREE.BoxGeometry(0.1,0.16,0.03),toon(0xBFC3CC),[0.42,1.2,-0.87],[1,1,1],[0,0,0],0.004);
  // wreath
  part(S,new THREE.TorusGeometry(0.22,0.07,8,20),toon(0x2E8B57),[0,1.95,-0.84],[1,1,1],[0,0,0],0.008);part(S,SPH,toon(0xFF3D3D),[0,1.76,-0.82],[0.06,0.05,0.04],[0,0,0],0.004);
  // doormat
  o.mat=new THREE.Group();o.mat.position.set(0,0,-0.35);S.add(o.mat);part(o.mat,new THREE.BoxGeometry(1.1,0.04,0.6),toon(0x8A5A32),[0,0.02,0],[1,1,1],[0,0,0],0.006);part(o.mat,new THREE.BoxGeometry(0.9,0.045,0.42),toon(0x6B4426),[0,0.022,0],[1,1,1],[0,0,0],0);
  // window (left) + bin under it
  part(S,new THREE.BoxGeometry(1.4,1.1,0.1),toon(0xFFFFFF),[-2.3,2.75,-0.98],[1,1,1],[0,0,0],0.01);const wt=canvasTex(256,200);{const c=wt.ctx;c.fillStyle='#FFD98A';c.fillRect(0,0,256,200);c.fillStyle='#E9A04A';c.fillRect(0,140,256,60);c.fillStyle='#fff';c.fillRect(124,0,8,200);c.fillRect(0,96,256,8);c.fillStyle='#C9564A';c.fillRect(150,110,70,30);c.fillStyle='#FFD23F';c.beginPath();c.arc(185,108,10,0,7);c.fill();wt.tx.needsUpdate=true}
  part(S,new THREE.PlaneGeometry(1.2,0.9),new THREE.MeshBasicMaterial({map:wt.tx}),[-2.3,2.75,-0.92],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(1.6,0.1,0.25),toon(0xFFFFFF),[-2.3,2.17,-0.88],[1,1,1],[0,0,0],0.01);
  const bin=new THREE.Group();bin.position.set(-2.3,0,-0.5);S.add(bin);o.bin=bin;part(bin,new THREE.CylinderGeometry(0.34,0.29,0.7,18),toon(0x6A7488),[0,0.35,0],[1,1,1],[0,0,0],0.012);part(bin,new THREE.CylinderGeometry(0.37,0.37,0.05,18),toon(0x4E5668),[0,0.72,0],[1,1,1],[0,0,0],0.008);
  // side door (right)
  part(S,new THREE.BoxGeometry(1.2,2.3,0.12),toon(0xFFFFFF),[3.1,1.15,-0.98],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(1.0,2.15,0.1),toon(0x2E9E8A),[3.1,1.08,-0.94],[1,1,1],[0,0,0],0.01);part(S,SPH,toon(0xFFD23F),[2.75,1.05,-0.86],[0.06,0.06,0.06],[0,0,0],0.006);
  // porch lamps + bushes with snow
  for(const x of [-0.95,0.95]){part(S,new THREE.BoxGeometry(0.18,0.3,0.14),basic(0xFFE7A0),[x,2.15,-0.92],[1,1,1],[0,0,0],0.008)}
  for(const [x,s] of [[-4.0,1.0],[1.7,0.7],[4.4,0.9],[-1.3,0.6]]){part(S,SPH,toon(0x2E7D5B),[x,0.35*s,-0.6],[0.6*s,0.5*s,0.4*s],[0,0,0],0.012);part(S,SPH,toon(0xFFFFFF),[x,0.62*s,-0.6],[0.5*s,0.18*s,0.32*s],[0,0,0],0)}
  for(let i=0;i<30;i++)part(S,SPH,toon(0xFFFFFF),[(hash(i*3)-0.5)*16,0,1+hash(i*7)*6],[0.5+hash(i)*0.7,0.18,0.4],[0,0,0],0.008);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#1C2458 0%,#41509A 45%,#9E8CCB 80%,#F4C6B8 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- props ----------
const KEY=new THREE.Group();{const G=toon(0xFFC83D);part(KEY,new THREE.TorusGeometry(0.06,0.018,8,16),G,[0,0.06,0],[1,1,1],[0,0,0],0.004);part(KEY,new THREE.BoxGeometry(0.03,0.14,0.012),G,[0,-0.05,0],[1,1,1],[0,0,0],0.003);for(const y of [-0.08,-0.11])part(KEY,new THREE.BoxGeometry(0.04,0.018,0.012),G,[0.025,y,0],[1,1,1],[0,0,0],0)}
const PHN=new THREE.Group();part(PHN,new THREE.BoxGeometry(0.08,0.16,0.02),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.006);part(PHN,new THREE.PlaneGeometry(0.065,0.13),basic(0x3FF0FF),[0,0,0.011],[1,1,1],[0,0,0],0);
function placeAt(o,sc,p,show=true){if(o.parent!==sc)sc.add(o);o.position.copy(p);o.visible=show}
function hideAll(){KEY.visible=false;PHN.visible=false}
// ---------- 2D ----------
function snow(t,n=60){g.save();g.fillStyle='rgba(255,255,255,0.85)';for(let i=0;i<n;i++){const x=(hash(i*3.1)*W+40*Math.sin(t*0.8+i))%W,y=((hash(i*5.7)*H+t*(90+hash(i)*80))%H);g.beginPath();g.arc(x,y,3+hash(i*9)*5,0,7);g.fill()}g.restore()}
function keyIcon(x,y,s,rot=0){g.save();g.translate(x,y);g.scale(s,s);g.rotate(rot);g.fillStyle='#FFC83D';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(-50,0,36,0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(-50,0,12,0,7);g.fill();g.fillStyle='#FFC83D';rr(-16,-12,110,24,6);g.fill();g.stroke();rr(60,10,14,26,3);g.fill();g.stroke();rr(80,10,14,20,3);g.fill();g.stroke();g.restore()}
function listCard(x,y,s,rows,k){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,560,90+rows.length*96,'rgba(250,248,240,0.96)','#111',30);rows.forEach(([lab,st],i)=>{const yy=-((rows.length-1)*96)/2+i*96;const p=clamp((k-i*0.33)*3);if(p<=0)return;txt(lab,-60,yy,44,{fill:'#111',stroke:0});if(st==='x')cross(190,yy,1.0*backOut(p));else if(st==='v')check(190,yy,1.1*backOut(p));else if(st==='k')keyIcon(190,yy,0.45*backOut(p),-0.3)});g.restore()}
function van(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFFFFF';g.strokeStyle='#111';g.lineWidth=8;rr(-200,-90,300,150,20);g.fill();g.stroke();g.beginPath();g.moveTo(100,-60);g.lineTo(170,-60);g.lineTo(210,0);g.lineTo(210,60);g.lineTo(100,60);g.closePath();g.fill();g.stroke();g.fillStyle='#9FD4FF';g.beginPath();g.moveTo(112,-48);g.lineTo(164,-48);g.lineTo(194,-4);g.lineTo(112,-4);g.closePath();g.fill();
  for(const wx of [-130,130]){g.fillStyle='#22222C';g.beginPath();g.arc(wx,62,34,0,7);g.fill();g.fillStyle='#BFC3CC';g.beginPath();g.arc(wx,62,12,0,7);g.fill()}keyIcon(-60,-12,0.7);txt('LOCKSMITH',-50,38,30,{fill:'#1F4FA8',stroke:0});g.restore()}
function badge(x,y,s,lab,col){g.save();g.translate(x,y);g.scale(s,s);g.rotate(-0.12);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=8;g.beginPath();for(let i=0;i<24;i++){const a=i/24*PI*2,r2=i%2?100:118;g.lineTo(Math.cos(a)*r2,Math.sin(a)*r2)}g.closePath();g.fill();g.stroke();txt(lab,0,-8,36,{fill:'#111',stroke:0});check(0,40,0.8);g.restore()}
function steam(x,y,t){g.save();g.strokeStyle='rgba(255,255,255,0.8)';g.lineWidth=10;g.lineCap='round';for(let i=0;i<3;i++){const ph=(t*0.8+i/3)%1;g.globalAlpha=Math.sin(ph*PI);g.beginPath();for(let k=0;k<10;k++){const yy=y-ph*120-k*12,xx=x+(i-1)*34+14*Math.sin(k*0.8+t*4+i);k?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}g.restore()}
function houseHeart(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FF8A3D';g.strokeStyle='#111';g.lineWidth=8;rr(-90,-40,180,130,10);g.fill();g.stroke();g.fillStyle='#8B3A2A';g.beginPath();g.moveTo(-115,-35);g.lineTo(0,-120);g.lineTo(115,-35);g.closePath();g.fill();g.stroke();heart(0,25,0.7);g.restore()}
// ---------- staging ----------
const OC0=[1.9,2.3,7.8],OC1=[1.6,2.2,7.0],OL=[0.2,1.45,-0.4];
function openShot(tt){putGuy(HF.S,-0.25,0,-0.08,0.85);const pl=0.06*Math.max(0,Math.sin(tt*9));
  P(tt,{expr:tt<0.9?'shocked':'panic',wide:true,mouth:'o',mouthSize:1.0,reachL:L(0.42+0.02,1.06,-0.82+pl),poleL:[1,-0.6,0],curlL:0.9,armR:[0.8+0.15*Math.sin(tt*7),0.4],bendR:1.4,curlR:0.1,headYaw:-0.8,headRoll:0.05*Math.sin(tt*8)});
  HF.shot(mix(OC0,OC1,ease(seg(tt,0,CU.c1))),OL);snow(tt)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();hideAll();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0.15,0.45))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT DO YOU DO IF',W/2,200,76,{sw:16});txt("YOU'RE",W/2,310,110,{fill:'#fff',sw:22});txt('LOCKED OUT?!',W/2,450,124,{fill:CYAN,sw:24});g.restore();
    comic('RATTLE',W*0.72,1120,80,t,0.9,{life:1.2,rot:0.1,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;const B=HF.bin.position;const fall=seg(u,1.55,2.05);
    if(fall<=0){putGuy(HF.S,-2.3,0.72,-0.18,PI);const wb=0.07*Math.sin(u*9)*seg(u,0.3,1.5);holder.rotation.z=wb;
      P(t,{expr:'determined',reachL:L(-2.05,2.24,-0.86),reachR:L(-2.55,2.24,-0.86),poleL:[1,-0.5,0.5],poleR:[-1,-0.5,0.5],curlL:0.8,curlR:0.8,legL:[0.1,0.2,0],legR:[-0.1,0.2,0]})}
    else{const k=ease(fall);putGuy(HF.S,-2.3+0.3*k,0.72*(1-k)+0.35*Math.sin(k*PI),-0.18+1.1*k,PI-PI*k*0.85);holder.rotation.x=-0.25*Math.sin(k*PI);
      P(t,{expr:u<2.2?'scared':'sad',wide:true,mouth:'o',mouthSize:1.2,armL:[2.2,0.4],armR:[2.2,-0.4],bendL:0.5,bendR:0.5,curlL:0,curlR:0,legL:[0.5*k,0.3,0],legR:[0.2*k,0.3,0]})}
    const[sx,sy]=shake(t,CU.c1+2.05,0.3,0.08);HF.shot([-1.2+sx,2.4+sy,6.6],[-2.1,1.75,-0.6]);flash(t,CU.c1,0.15);snow(t);
    pill('CLIMB IN?',W/2,250,84,ORG,'#fff',t,CU.c1+0.05,CU.c1+1.5);bigX(W/2,560,0.7,t,CU.c1+2.1);if(u>2.2){const h=proj(headW(0.35),HF.cam);stars(h[0],h[1],t,5,90)}
    comic('WOBBLE',W*0.27,760,74,t,CU.c1+0.6,{life:0.8,rot:-0.1,fill:YEL});comic('BONK!',W*0.72,900,100,t,CU.c1+2.05,{life:0.7,rot:0.1,fill:RED});if(u>2.3)txt('PEOPLE GET HURT',W/2,1230,58,{fill:RED,sw:14})}
  else if(t<CU.c3){const u=t-CU.c2;const x=lerp(0.6,2.85,ease(seg(u,0.1,1.2)));const at=u>1.2;putGuy(HF.S,x,0,-0.05,at?PI-0.7:PI/2);
    if(!at)P(t,{...walk(t,9),expr:'determined',mouth:'smile'});else{const pl=0.05*Math.max(0,Math.sin(u*10));P(t,{expr:u<1.9?'thinking':'sad',mouth:'o',mouthSize:0.6,reachR:L(2.75,1.06,-0.82+pl),poleR:[-1,-0.6,0],curlR:0.9,armL:[0.4,0.1],bendL:1.1})}
    HF.shot(mix([2.6,2.4,7.4],[3.2,2.3,6.8],ease(seg(u,0,2.3))),[2.2,1.5,-0.5]);flash(t,CU.c2,0.15);snow(t);
    step(1,'CHECK EVERY OTHER DOOR','BACK, SIDE, GARAGE',t,CU.c2,CU.c3,GRN);listCard(W*0.3,760,0.8,[['FRONT','x'],['SIDE','x'],['BACK','x']],seg(u,0.4,2.2))}
  else if(t<CU.c4){const u=t-CU.c3;const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#2D6BD8,#0A1B45 78%)');putGuy(S.S,-0.15,0,0,0.25);
    const hp=headW(0,0);P(t,{expr:u<2.1?'happy':'excited',mouth:'grin',reachR:L(hp.x-0.33,hp.y-0.02,hp.z+0.12),poleR:[-1,-0.5,-0.3],curlR:0.7,armL:[0.5+0.1*Math.sin(u*4),0.2],bendL:1.2,curlL:0.6,headRoll:0.12,headYaw:0.15});
    const hr=handW('R');placeAt(PHN,S.S,V(hr.x,hr.y+0.05,hr.z+0.04));PHN.rotation.set(0,0.6,0.3);
    S.shot(mix([0.9,1.3,10.4],[0.8,1.4,9.5],ease(seg(u,0,3.4))),[0.65,2.3,0]);flash(t,CU.c3,0.15);
    step(2,'CALL WHOEVER HAS A SPARE','OR YOUR LANDLORD',t,CU.c3,CU.c4,CYAN);listCard(W*0.68,800,0.82,[['MOM','k'],['ROOMMATE','k'],['LANDLORD','k']],seg(u,0.5,2.6));comic('RING RING',W*0.68,1180,70,t,CU.c3+0.3,{life:1.0,rot:0.08,fill:YEL})}
  else if(t<CU.c5){const u=t-CU.c4;const S=scene('stage');const warm=t>=CU.c4b;setBG(warm?'radial-gradient(circle at 50% 45%,#E0782A,#3A1405 78%)':'radial-gradient(circle at 50% 45%,#6B3FC0,#170B3A 78%)');putGuy(S.S,-0.15,0,0,warm?-0.2:0.15);
    if(!warm){P(t,{expr:'determined',mouth:'smile',armR:[0.5,0],bendR:1.7,curlR:1,armL:[0.4,0.1],bendL:1.0,headYaw:0.2});
      van(W*0.62,760,1.15*pop(t,CU.c4+0.2));badge(W*0.8,1060,0.95*pop(t,CU.c4+0.9),'LICENSED',YEL);comic('VROOM',W*0.4,600,70,t,CU.c4+0.25,{life:0.7,rot:-0.1,fill:CYAN})}
    else{props.cup.visible=true;props.cup.position.set(0.02,1.32,0.62);props.cup.rotation.set(0,0,0);const cp=props.cup.position;
      P(t,{expr:'relieved',mouth:'grin',reachL:[cp.x+0.12,cp.y-0.04,cp.z+0.03],reachR:[cp.x-0.12,cp.y-0.04,cp.z+0.03],poleL:[1,-1,0],poleR:[-1,-1,0],curlL:0.6,curlR:0.6,headPitch:0.08,jump:0.01*Math.sin(t*3)});
      g.save();panel(W*0.73,700,340,300,'#2A1848','#fff',20);g.beginPath();rr(W*0.73-150,700-130,300,260,10);g.clip();g.fillStyle='#41509A';g.fillRect(0,0,W,H);g.fillStyle='#fff';for(let i=0;i<26;i++){g.beginPath();g.arc(W*0.73-140+hash(i*3)*280,570+((hash(i*7)*260+t*120)%260),4+hash(i)*5,0,7);g.fill()}g.restore();txt('COLD OUTSIDE',W*0.73,900,34,{fill:'#fff',sw:8});comic('AHHH...',W*0.3,640,80,t,CU.c4b+0.3,{life:1.0,rot:-0.08,fill:YEL})}
    S.shot(mix([0.9,1.3,10.4],[0.8,1.4,9.6],ease(seg(u,0,3.6))),[0.65,2.3,0]);flash(t,CU.c4,0.15);flash(t,CU.c4b,0.12);
    if(warm){const cp=proj(guy.up.localToWorld(V(0.02,1.55,0.62)),S.cam);steam(cp[0],cp[1],t)}
    step(3,'CALL A LICENSED LOCKSMITH','AND WAIT SOMEWHERE WARM',t,CU.c4,CU.c5,PINK)}
  else if(t<CU.c6){const u=t-CU.c5;const late=t>=CU.c5b;
    if(!late){putGuy(HF.S,0.9,0,0.9,-0.5);P(t,{expr:'happy',mouth:'grin',reachR:[-0.55,2.05,0.45],poleR:[-1,-0.3,0],curlR:0.8,armL:[0.4,0.1],bendL:1.0,jump:0.02*Math.sin(t*4)});const hr=handW('R');placeAt(KEY,HF.S,V(hr.x,hr.y+0.12,hr.z+0.04));KEY.rotation.set(0,0.5,0.3);
      HF.shot(mix([0.2,2.0,6.6],[0.4,2.0,6.0],ease(seg(u,0,2.2))),[0.7,1.7,0.2]);snow(t);
      pill('SPARE KEY → SOMEONE YOU TRUST',W/2,250,50,GRN,'#111',t,CU.c5+0.05,CU.c5b);const kp=proj(V(hr.x,hr.y+0.12,hr.z),HF.cam);const fl=easeOut(seg(u,0.9,1.7));keyIcon(lerp(kp[0],W*0.25,fl),lerp(kp[1],560,fl),0.7*pop(t,CU.c5+0.9),-0.3);houseHeart(W*0.25,620,0.9*pop(t,CU.c5+0.5));if(u>1.7)comic('SAFE!',W*0.25,820,74,t,CU.c5+1.7,{life:0.6,fill:YEL})}
    else{const v=t-CU.c5b;putGuy(HF.S,1.1,0,0.5,-0.7);P(t,{expr:v<0.5?'smug':'shocked',wide:v>0.5,mouth:v<0.5?'smile':'o',armL:[0.4,0.1],armR:[0.4,-0.1],bendL:1.0,bendR:1.0,headPitch:0.35,lookY:-0.8,headYaw:-0.3});
      HF.shot([-0.4,3.0,6.6],[0.45,0.75,-0.3]);flash(t,CU.c5b,0.12);snow(t,30);const m=proj(V(0.42,0.06,-0.2),HF.cam);keyIcon(m[0],m[1]-60,0.6,-0.2);if((t*3)%1<0.5)stars(m[0],m[1]-60,t,3,60);bigX(m[0],m[1]-200,0.8,t,CU.c5b+0.4);
      pill('NOT UNDER THE MAT!',W/2,300,74,RED,'#fff',t,CU.c5b+0.1,CU.c6);if(v>0.6)txt("IT'S THE FIRST PLACE THIEVES CHECK",W/2,420,40,{fill:'#fff',sw:10})}
    flash(t,CU.c5,0.15)}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
