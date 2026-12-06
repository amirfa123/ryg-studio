// ===== What would happen if Earth's core cooled down? (crazy what-if) =====
const TT=17.5;
const CU={c1:2.9,c2:4.85,c3:7.3,c4:8.45,c5:11.25,c6:12.9,c7:15.84};
guy.outfit({hardhat:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
// ---------- mini planet with a cutaway wedge ----------
const PL=(()=>{const S=new THREE.Scene();const h=new THREE.HemisphereLight(0xEAF2FF,0x3A3060,1.4),d=new THREE.DirectionalLight(0xFFF2D8,2.4);d.position.set(4,6,8);S.add(h,d);const o={S};
  const R=3,C=V(0,-R,0);const E=new THREE.Group();E.position.copy(C);S.add(E);o.E=E;
  const et=canvasTex(1024,512);{const c=et.ctx;c.fillStyle='#2E86DE';c.fillRect(0,0,1024,512);for(let i=0;i<26;i++){c.fillStyle=i%3?'#4FB860':'#6CC24A';c.beginPath();const x=hash(i*3.1)*1024,y=80+hash(i*7.3)*350;for(let k=0;k<12;k++){const a=k/12*PI*2,rr2=40+hash(i*11+k)*70;c.lineTo(x+Math.cos(a)*rr2*1.4,y+Math.sin(a)*rr2)}c.fill()}c.fillStyle='#F4F8FF';c.fillRect(0,0,1024,34);c.fillRect(0,478,1024,34);et.tx.needsUpdate=true}
  const mt=canvasTex(512,256);{const c=mt.ctx;c.fillStyle='#C8643A';c.fillRect(0,0,512,256);for(let i=0;i<40;i++){c.fillStyle=i%2?'#A84E2A':'#D9804E';c.beginPath();c.arc(hash(i*5.1)*512,hash(i*2.7)*256,6+hash(i)*20,0,7);c.fill()}c.fillStyle='#F2E6DA';c.fillRect(0,0,512,14);mt.tx.needsUpdate=true}
  const seg3=(r,m)=>new THREE.Mesh(new THREE.SphereGeometry(r,48,32,PI,PI*1.5),m);
  o.surf=tmat(0xffffff,et.tx);o.surf.side=THREE.DoubleSide;o.mars=tmat(0xffffff,mt.tx);o.mars.side=THREE.DoubleSide;
  o.shell=seg3(R,o.surf);E.add(o.shell);
  const L=[[2.85,0xC9502A],[1.65,0xF08A24],[0.9,0xFFE27A]];o.lm=[];
  L.forEach(([r,c],i)=>{const m=i==0?new THREE.MeshToonMaterial({color:c,gradientMap:GM,side:THREE.DoubleSide}):new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide});E.add(seg3(r,m));o.lm.push(m)});
  // flat cut faces: plane x=0 (z>0) and plane z=0 (x>0)
  o.faces=[];[[R,o.surf,0x6B4426],[2.85,null,0xC9502A],[1.65,null,0xF08A24],[0.9,null,0xFFE27A]].forEach(([r,_m,c],i)=>{const m=i<2?new THREE.MeshToonMaterial({color:c,gradientMap:GM,side:THREE.DoubleSide}):new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide});o.faces.push(m);
    const a=new THREE.Mesh(new THREE.CircleGeometry(r,48,-PI/2,PI),m);a.rotation.y=-PI/2;a.position.x=0.004*i;E.add(a);
    const b=new THREE.Mesh(new THREE.CircleGeometry(r,48,-PI/2,PI),m);b.position.z=0.004*i;E.add(b)});
  o.atm=new THREE.Mesh(new THREE.SphereGeometry(3.45,48,32,PI,PI*1.5),new THREE.MeshBasicMaterial({color:0x8FD8FF,transparent:true,opacity:0.22,depthWrite:false,side:THREE.DoubleSide}));E.add(o.atm);
  const sg=new THREE.BufferGeometry();const sp=[];for(let i=0;i<500;i++){const u=hash(i*1.7)*2-1,a=hash(i*3.9)*PI*2,r=90;sp.push(Math.sqrt(1-u*u)*Math.cos(a)*r,u*r,Math.sqrt(1-u*u)*Math.sin(a)*r)}sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
  S.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:0.35})));
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,300);
  o.set=(cool,mars,air)=>{const k=cool;const mixC=(a,b)=>new THREE.Color(a).lerp(new THREE.Color(b),k);o.lm[1].color.copy(mixC(0xF08A24,0x5A6E8A));o.lm[2].color.copy(mixC(0xFFE27A,0x9AA8BE));o.faces[2].color.copy(o.lm[1].color);o.faces[3].color.copy(o.lm[2].color);
    o.shell.material=mars?o.mars:o.surf;o.faces[0].color.set(mars?0x8A4A2A:0x6B4426);o.atm.material.opacity=0.22*air;o.atm.scale.setScalar(lerp(3.04/3.45,1,air))};
  o.shot=(p,l,fov=34)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
const SKY='radial-gradient(circle at 50% 45%,#23307A,#0A0C26 75%)',SKYM='radial-gradient(circle at 50% 45%,#6A2A3A,#1A0A14 75%)';
const pp=(x,y,z)=>proj(V(x,y,z),PL.cam);
// ---------- 2D ----------
function swirl(cx,cy,R,t,spd,a){if(a<=0)return;g.save();g.globalAlpha=a;g.lineCap='round';for(let i=0;i<5;i++){const r0=R*(0.45+i*0.12),st=t*spd+i*1.3;g.strokeStyle='#111';g.lineWidth=16;g.beginPath();g.arc(cx,cy,r0,st,st+1.6);g.stroke();g.strokeStyle='#FFF2B0';g.lineWidth=8;g.stroke();
  const ex=cx+Math.cos(st+1.6)*r0,ey=cy+Math.sin(st+1.6)*r0;g.save();g.translate(ex,ey);g.rotate(st+1.6+PI/2);g.fillStyle='#FFF2B0';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.moveTo(14,0);g.lineTo(-10,-12);g.lineTo(-10,12);g.closePath();g.fill();g.stroke();g.restore()}g.restore()}
function field(cx,cy,R,t,a,flick=0){if(a<=0)return;g.save();for(let k=1;k<=4;k++){const w=R*(0.9+k*0.55),al=a*(flick?(0.5+0.5*Math.sin(t*40+k*2)):1);g.globalAlpha=al;g.strokeStyle='#7FE8FF';g.lineWidth=9;g.setLineDash([34,22]);g.lineDashOffset=-t*120;
  for(const s of [-1,1]){g.beginPath();g.moveTo(cx,cy-R*0.95);g.bezierCurveTo(cx+s*w,cy-R*1.6-k*40,cx+s*w,cy+R*1.6+k*40,cx,cy+R*0.95);g.stroke()}}g.setLineDash([]);g.restore()}
function compass(x,y,s,t,ang){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#C9A24A';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,0,190,0,7);g.fill();g.stroke();g.fillStyle='#FFF8E8';g.beginPath();g.arc(0,0,160,0,7);g.fill();g.stroke();
  for(const [l,a] of [['N',0],['E',PI/2],['S',PI],['W',-PI/2]])txt(l,Math.sin(a)*122,-Math.cos(a)*122,48,{fill:'#111',stroke:0});g.rotate(ang);g.fillStyle='#E8323C';g.beginPath();g.moveTo(0,-120);g.lineTo(22,0);g.lineTo(-22,0);g.closePath();g.fill();g.stroke();g.fillStyle='#E9EDF2';g.beginPath();g.moveTo(0,120);g.lineTo(22,0);g.lineTo(-22,0);g.closePath();g.fill();g.stroke();
  g.fillStyle='#111';g.beginPath();g.arc(0,0,14,0,7);g.fill();g.restore()}
function wind(t,x0,x1,cy,spread,a,hitX){if(a<=0)return;g.save();g.lineCap='round';for(let i=0;i<34;i++){const p=((t*0.9+hash(i*3.7))%1),y=cy+(hash(i*5.1)-0.5)*spread,len=90+hash(i)*140;let x=lerp(x0,x1,p);if(hitX&&x>hitX)continue;g.globalAlpha=a*(0.4+0.6*hash(i*9));g.strokeStyle='#FFE680';g.lineWidth=8;g.beginPath();g.moveTo(x-len,y);g.lineTo(x,y);g.stroke()}g.restore()}
function airOff(cx,cy,R,t,a){if(a<=0)return;g.save();for(let i=0;i<40;i++){const p=((t*0.6+hash(i*2.3))%1),an=(hash(i*4.4)-0.5)*2.4;g.globalAlpha=a*(1-p);g.fillStyle='#9FE3FF';const rr2=R*1.05+p*R*1.3;g.beginPath();g.arc(cx+Math.cos(an)*rr2+p*180,cy+Math.sin(an)*rr2,8+p*8,0,7);g.fill()}g.restore()}
function gauge(x,y,lab,f,col){txt(lab,x,y-52,46,{fill:'#fff',sw:10});bar(x-260,y-28,520,64,f,col,Math.round(f*100)+'%')}
function cal(x,y,s,t,k){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,700,300,'rgba(10,12,25,0.9)',GRN,36);txt('BILLIONS',0,-30,104*(1+0.04*Math.sin(t*6)),{fill:GRN,sw:18});txt('OF YEARS',0,70,56,{fill:'#fff',sw:12});g.restore()}
// ---------- shots ----------
const O0=[8.6,2.4,12.2],OL=[0,0.2,0];
function onTop(ry){putGuy(PL.S,0,0,0,ry)}
function openShot(tt){PL.set(0,0,1);setBG(SKY);onTop(0.55);
  P(tt,{expr:tt<1.5?'thinking':'confused',mouth:'o',mouthSize:0.5,reachR:[-0.08,1.62,0.42],poleR:[-1,-0.5,0],curlR:0.7,armL:[0.4,0.3],bendL:1.2,curlL:0.4,headPitch:0.35,headYaw:0.15*Math.sin(tt*1.1)});
  PL.E.rotation.y=0.12*Math.sin(tt*0.6);
  PL.shot(mix(O0,[8.0,2.3,11.4],ease(seg(tt,0,CU.c1))),OL);
  const c=pp(0,-3,0);swirl(c[0]+40,c[1]+30,110,tt,2.4,0.8)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);PL.E.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT WOULD HAPPEN IF',W/2,190,64,{sw:13});txt("EARTH'S CORE",W/2,300,120,{fill:ORG,sw:24});txt('COOLED DOWN?',W/2,415,100,{fill:CYAN,sw:20});g.restore();
    comic('HMMM...',W*0.75,620,84,t,1.2,{life:1.1,rot:0.1,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;const k=ease(seg(u,0.4,1.8));PL.set(k,0,1);setBG(SKY);onTop(0.55);
    P(t,{expr:k<0.5?'excited':'shocked',wide:k>0.5,mouth:k<0.5?'grin':'o',armL:[0.6,0.6],armR:[0.6,-0.6],bendL:1.3,bendR:1.3,curlL:0.1,curlR:0.1,headPitch:0.4});
    PL.shot(mix([6.4,-1.0,9.0],[5.6,-1.4,8.0],ease(seg(u,0,1.95))),[0.4,-2.6,0.4],32);flash(t,CU.c1,0.15);
    const c=pp(0,-3,0);swirl(c[0]+30,c[1]+20,170,t,lerp(3,0,k),1-k*0.85);
    txt('LIQUID IRON',W/2,300,100,{fill:ORG,sw:20});txtA('STOPS SWIRLING',W/2,410,80,seg(u,0.6,0.9),{fill:'#9AB4D8',sw:16});
    thermo2(W*0.13,1050,0.8,1-k);comic('BRRR',W*0.8,1150,90,t,CU.c1+1.3,{life:0.6,rot:0.1,fill:CYAN})}
  else if(t<CU.c3){const u=t-CU.c2;PL.set(1,0,1);setBG(SKY);onTop(0.2);const off=u>1.2;
    P(t,{expr:off?'panic':'scared',wide:true,armL:[2.5,0.5],armR:[2.5,-0.5],bendL:0.6,bendR:0.6,curlL:0,curlR:0,jump:off?0.1*Math.abs(Math.sin(t*10)):0,headYaw:0.25*Math.sin(t*6)});
    PL.shot(mix([0.2,1.2,24],[0.2,0.8,21.5],ease(seg(u,0,2.4))),[0,-2.0,0],34);flash(t,CU.c2,0.15);
    const c=pp(0,-3,0),c2=pp(0,0,0);const Rp=c[1]-c2[1];field(c[0],c[1],Rp,t,off?1-seg(u,1.2,1.9):1,off);
    txt('MAGNETIC SHIELD',W/2,290,90,{fill:'#7FE8FF',sw:18});if(off){const s=pop(t,CU.c2+1.25);g.save();g.translate(W/2,410);g.scale(s,s);txt('OFF!',0,0,130,{fill:RED,sw:24});g.restore()}
    comic('BZZT',W*0.2,1180,90,t,CU.c2+1.2,{life:0.6,rot:-0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;PL.set(1,0,1);setBG(SKY);onTop(-0.3);
    P(t,{expr:'confused',mouth:'o',mouthSize:0.6,reachL:[0.12,1.32,0.5],reachR:[-0.12,1.32,0.5],curlL:0.8,curlR:0.8,headPitch:0.35,headRoll:0.12*Math.sin(t*4)});
    PL.shot([-3.4,2.8,6.6],[0,1.2,0],30);flash(t,CU.c3,0.15);
    const s=pop(t,CU.c3+0.05);compass(W*0.5,1050,0.95*s,t,t*14+Math.sin(t*5)*2);txt('COMPASSES SPIN',W/2,300,90,{fill:YEL,sw:18});comic('???',W*0.8,700,110,t,CU.c3+0.3,{life:0.8,rot:0.1,fill:'#fff'})}
  else if(t<CU.c5){const u=t-CU.c4;const air=1-ease(seg(u,0.4,2.6))*0.75;PL.set(1,0,air);setBG(SKY);onTop(-0.9);
    holder.rotation.z=0;P(t,{expr:'panic',wide:true,reachL:[0.35,1.35,0.55],reachR:[-0.35,1.35,0.55],curlL:1,curlR:1,headYaw:-0.4,headPitch:-0.1,jump:0.02*Math.sin(t*20)});
    PL.shot(mix([2.0,1.0,22],[1.2,0.6,19.5],ease(seg(u,0,2.8))),[0.4,-1.8,0],34);flash(t,CU.c4,0.15);
    const c=pp(0,-3,0),c2=pp(0,0,0);const Rp=c[1]-c2[1];sunDisk(-60,780,220);wind(t,0,W+200,c[1],Rp*2.8,1,null);airOff(c[0],c[1],Rp,t,0.9);
    txt('SOLAR WIND',W/2,290,104,{fill:YEL,sw:20});txtA('STRIPS OUR AIR',W/2,400,72,seg(u,0.8,1.1),{fill:CYAN,sw:15});gauge(W/2,1250,'AIR',air,CYAN);
    comic('WHOOSH',W*0.72,620,86,t,CU.c4+0.5,{life:0.9,rot:0.1,fill:'#fff'})}
  else if(t<CU.c6){const u=t-CU.c5;PL.set(1,1,0.15);setBG(SKYM);onTop(0.6);PL.E.rotation.y=u*0.25;
    P(t,{expr:u<0.8?'shocked':'sad',mouth:'o',mouthSize:u<0.8?1.1:0.5,wide:u<0.8,armL:[0.3,0.2],armR:[0.3,-0.2],bendL:0.5,bendR:0.5,curlL:0.4,curlR:0.4,headPitch:0.2});
    PL.shot(mix([9.0,4.0,16],[8.0,3.4,14.5],ease(seg(u,0,1.7))),[0,-1.4,0],34);flash(t,CU.c5,0.15);
    txt('JUST LIKE MARS',W/2,290,104,{fill:ORG,sw:20});const s=pop(t,CU.c5+0.4);g.save();g.translate(W/2,1190);g.scale(s,s);panel(0,0,760,170,'rgba(20,8,10,0.9)',ORG,36);txt('AIR: < 1% OF EARTH\'S',0,4,62,{fill:'#fff',sw:12});g.restore();
    comic('OOF',W*0.8,640,96,t,CU.c5+0.9,{life:0.6,rot:0.12,fill:RED})}
  else if(t<CU.c7){const u=t-CU.c6;PL.set(0,0,1);setBG(SKY);onTop(0.4);const j=Math.max(0,Math.sin(PI*seg(u,0.2,0.75)));
    P(t,{expr:u<0.9?'relieved':'happy',mouth:'grin',armL:[2.6,0.5],armR:[2.6,-0.5],bendL:0.4,bendR:0.4,curlL:0,curlR:0,jump:0.6*j});
    PL.shot(mix([-7.5,3.0,15],[-6.6,2.6,13.6],ease(seg(u,0,2.9))),[0,-0.4,0],34);flash(t,CU.c6,0.15);
    const c=pp(0,-3,0);swirl(c[0],c[1],100,t,2.4,0.6);
    txt('GOOD NEWS:',W/2,290,104,{fill:GRN,sw:20});cal(W/2,1150,0.9*pop(t,CU.c6+0.9),t,seg(u,0.9,2.3));comic('PHEW!',W*0.75,560,100,t,CU.c6+0.2,{life:0.8,rot:0.1,fill:YEL})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c7,0.15)}
  vignette();captions(t)};
function thermo2(x,y,s,k){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=9;rr(-30,-190,60,300,30);g.fill();g.stroke();g.beginPath();g.arc(0,140,52,0,7);g.fill();g.stroke();const col=k>0.5?'#FF5A3D':'#5AA8FF';g.fillStyle=col;g.beginPath();g.arc(0,140,38,0,7);g.fill();rr(-16,lerp(120,-140,k),32,lerp(20,260,k),16);g.fill();g.restore()}
