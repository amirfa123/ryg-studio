// ===== Why do reindeer eyes turn blue in winter? (wildcard / animals, #reindeer) =====
const TT=17.2;
const CU={c1:2.98,c2:6.32,c3:8.42,c4:10.8,c5:13.24,c6:15.55};
guy.outfit({snapforward:1,capColor:0x2E86DE});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF',BLU='#3FA8FF',GOLD='#FFB300';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
// ---------- original reindeer ----------
function makeDeer(){const d=new THREE.Group();const B=toon(0x8A5A3A),L=toon(0xD9C2A0),K=toon(0x2A1A12),A=toon(0xC9AE82);const o={d,legs:[]};
  part(d,SPH,B,[0,1.15,0],[0.95,0.45,0.42],[0,0,0],0.012);part(d,SPH,L,[0.05,1.0,0],[0.8,0.3,0.36],[0,0,0],0);part(d,SPH,toon(0xF2EAD8),[0.55,1.12,0],[0.38,0.38,0.36],[0,0,0],0.01);
  part(d,SPH,toon(0xF4F0E6),[-0.92,1.3,0],[0.12,0.1,0.1],[0,0,0],0.006);
  for(const [x,z] of [[0.6,0.2],[0.6,-0.2],[-0.6,0.2],[-0.6,-0.2]]){const l=new THREE.Group();l.position.set(x,0.95,z);d.add(l);part(l,cap(0.08,0.62),B,[0,-0.42,0],[1,1,1],[0,0,0],0.008);part(l,SPH,K,[0,-0.86,0.02],[0.1,0.06,0.12],[0,0,0],0.006);o.legs.push(l)}
  const nk=new THREE.Group();nk.position.set(0.75,1.35,0);d.add(nk);o.neck=nk;part(nk,cap(0.17,0.5),toon(0xEDE2CC),[0.15,0.25,0],[1,1,1],[0,0,-0.55],0.01);
  const hd=new THREE.Group();hd.position.set(0.35,0.62,0);nk.add(hd);o.head=hd;part(hd,SPH,B,[0.1,0,0],[0.32,0.22,0.2],[0,0,-0.25],0.01);part(hd,SPH,B,[0.36,-0.1,0],[0.18,0.14,0.15],[0,0,0],0.008);part(hd,SPH,K,[0.52,-0.08,0],[0.06,0.055,0.07],[0,0,0],0.004);
  for(const s of [-1,1])part(hd,SPH,B,[-0.05,0.17,s*0.18],[0.14,0.05,0.07],[s*0.6,0,0.3],0.006);
  o.eyeM=new THREE.MeshBasicMaterial({color:0x2EA8FF});o.eyes=[];for(const s of [-1,1]){part(hd,SPH,K,[0.12,0.06,s*0.17],[0.06,0.06,0.04],[0,0,0],0);o.eyes.push(part(hd,SPH,o.eyeM,[0.14,0.065,s*0.195],[0.04,0.04,0.02],[0,0,0],0))}
  for(const s of [-1,1]){const an=new THREE.Group();an.position.set(-0.02,0.18,s*0.1);hd.add(an);part(an,cap(0.03,0.55),A,[-0.12,0.3,s*0.08],[1,1,1],[s*-0.35,0,0.4],0.004);part(an,cap(0.025,0.4),A,[-0.3,0.62,s*0.2],[1,1,1],[s*-0.3,0,-0.5],0.004);part(an,cap(0.022,0.28),A,[0.0,0.55,s*0.16],[1,1,1],[s*-0.3,0,-0.3],0.004);part(an,cap(0.022,0.3),A,[-0.45,0.82,s*0.24],[1,1,1],[0,0,0.6],0.004);part(an,cap(0.02,0.22),A,[0.12,0.25,s*0.06],[1,1,1],[0,0,-1.1],0.004)}
  o.walk=(t,sp=5)=>{const s=Math.sin(t*sp);o.legs[0].rotation.z=0.35*s;o.legs[3].rotation.z=0.35*s;o.legs[1].rotation.z=-0.35*s;o.legs[2].rotation.z=-0.35*s};o.stand=()=>o.legs.forEach(l=>l.rotation.z=0);return o}
// ---------- Arctic night set ----------
const AR=(()=>{const S=new THREE.Scene();lights(S);S.children.filter(c=>c.isLight).forEach(l=>l.intensity*=0.55);const o={S};
  part(S,new THREE.PlaneGeometry(300,200),toon(0xCFE3F5),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<40;i++)part(S,SPH,toon(0xE6F1FB),[(hash(i*2.1)-0.5)*60,-0.2,-4-hash(i*4.3)*40],[2+hash(i)*3,0.8+hash(i*5)*0.8,2+hash(i*7)*2],[0,0,0],0.01);
  for(let i=0;i<34;i++){const x=(hash(i*3.7)-0.5)*70,z=-8-hash(i*1.9)*40;if(Math.abs(x)<5&&z>-12)continue;const tr=new THREE.Group();tr.position.set(x,0,z);tr.scale.setScalar(1+hash(i)*1.2);S.add(tr);part(tr,cap(0.12,0.6),toon(0x4A3020),[0,0.3,0]);for(let k=0;k<3;k++){part(tr,new THREE.ConeGeometry(1.1-k*0.28,1.3,10),toon(0x1E4A3A),[0,1.0+k*0.75,0],[1,1,1],[0,0,0],0.01);part(tr,new THREE.ConeGeometry(0.75-k*0.2,0.5,10),toon(0xF4F8FF),[0,1.45+k*0.75,0],[1,1,1],[0,0,0],0)}}
  // aurora plane
  const at=canvasTex(1024,512);{const c=at.ctx;c.clearRect(0,0,1024,512);for(let b=0;b<3;b++){for(let x=0;x<1024;x+=4){const y=180+b*60+Math.sin(x*0.008+b)*60+Math.sin(x*0.021+b*2)*25;const gr=c.createLinearGradient(0,y-140,0,y+20);gr.addColorStop(0,'rgba(80,255,180,0)');gr.addColorStop(0.7,b==1?'rgba(170,110,255,0.35)':'rgba(80,255,180,0.45)');gr.addColorStop(1,'rgba(80,255,180,0)');c.fillStyle=gr;c.fillRect(x,y-140,4,160)}}at.tx.needsUpdate=true}
  o.aur=new THREE.MeshBasicMaterial({map:at.tx,transparent:true,depthWrite:false});part(S,new THREE.PlaneGeometry(160,60),o.aur,[0,30,-70],[1,1,1],[0,0,0],0);
  // lichen patch (food under snow)
  o.lichen=new THREE.Group();o.lichen.position.set(0.5,0.02,0.2);S.add(o.lichen);for(let i=0;i<12;i++)part(o.lichen,SPH,toon(i%2?0x9DBF6A:0xC8D98A),[(hash(i)-0.5)*0.7,0.03,(hash(i*3)-0.5)*0.5],[0.12,0.06,0.12],[0,0,0],0.004);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,300);o.shot=(p,l,fov=34)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
const DR=makeDeer();AR.S.add(DR.d);
// flashlight in right hand
const FLH=new THREE.Group();guy.arms.R.userData.hd.add(FLH);FLH.position.set(0,-0.16,0.04);part(FLH,new THREE.CylinderGeometry(0.045,0.035,0.3,14),toon(0x2A2A35),[0,0,0],[1,1,1],[0,0,0],0.004);part(FLH,new THREE.CylinderGeometry(0.06,0.045,0.08,14),toon(0xFFD23F),[0,-0.17,0],[1,1,1],[0,0,0],0.004);
const BEAM=part(FLH,new THREE.ConeGeometry(0.9,4,24,1,true),new THREE.MeshBasicMaterial({color:0xFFF4C0,transparent:true,opacity:0.16,depthWrite:false,side:THREE.DoubleSide}),[0,-2.2,0],[1,1,1],[0,0,0],0);
// ---------- 2D ----------
function stars(t){for(let i=0;i<70;i++){const a=0.4+0.6*Math.abs(Math.sin(t*1.5+i));g.fillStyle='rgba(255,255,255,'+a+')';g.fillRect(hash(i*3)*W,hash(i*7)*H*0.45,4,4)}}
function glow(x,y,R,col){const gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,R,0,7);g.fill()}
function eyeBig(x,y,s,pu,col,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#4A2E1E';g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.ellipse(0,0,300,190,0,0,7);g.fill();g.stroke();
  g.fillStyle='#2A1A12';g.beginPath();g.ellipse(0,0,250,165,0,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.ellipse(0,0,60+170*pu,40+110*pu,0,0,7);g.fill();
  g.save();g.globalAlpha=0.55*pu;glow(0,0,90+150*pu,col);g.restore();g.fillStyle='rgba(255,255,255,0.9)';g.beginPath();g.ellipse(-90,-70,34,22,-0.5,0,7);g.fill();g.restore()}
function cutaway(x,y,s,f,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,900,700,'rgba(255,250,238,0.97)','#111',40);
  g.fillStyle='#F2EDE4';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,30,250,0,7);g.fill();g.stroke();
  g.fillStyle='rgba(120,200,255,0.5)';g.beginPath();g.ellipse(-220,30,40,110,0,0,7);g.fill();g.stroke();txt('LIGHT IN',-330,-150,34,{fill:'#111',stroke:0});arrowS(-400,-90,-270,-10,YEL);
  // tapetum fibers at the back (right side)
  const gap=lerp(20,9,f),col=f<0.5?GOLD:BLU;g.save();g.beginPath();g.arc(0,30,250,-1.0,1.0);g.arc(0,30,180,1.0,-1.0,true);g.closePath();g.clip();g.fillStyle=f<0.5?'#5A3A10':'#0E2A55';g.fillRect(150,-260,120,580);
  g.strokeStyle=col;g.lineWidth=5;for(let r=170;r<260;r+=gap){g.beginPath();g.arc(0,30,r,-1.0,1.0);g.stroke()}g.restore();
  txt('MIRROR',330,-60,36,{fill:'#111',stroke:0});txt('LAYER',330,-18,36,{fill:'#111',stroke:0});
  if(f>0.15){const k=Math.sin(t*10)*8;for(const a of [-0.8,-0.4,0,0.4,0.8]){const ax=Math.cos(a)*380,ay=30+Math.sin(a)*380*0.9;arrowS(ax+k,ay,Math.cos(a)*275,30+Math.sin(a)*275,RED)}txt('PRESSURE',0,330,40,{fill:RED,stroke:0})}
  txt('SQUEEZED!',0,-280,52*clamp(f*2),{fill:col,sw:10});g.restore()}
function arrowS(x0,y0,x1,y1,c){const a=Math.atan2(y1-y0,x1-x0);g.save();g.strokeStyle='#111';g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.beginPath();g.moveTo(x1-Math.cos(a-0.5)*34,y1-Math.sin(a-0.5)*34);g.lineTo(x1,y1);g.lineTo(x1-Math.cos(a+0.5)*34,y1-Math.sin(a+0.5)*34);g.stroke();
  g.strokeStyle=c;g.lineWidth=10;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.beginPath();g.moveTo(x1-Math.cos(a-0.5)*34,y1-Math.sin(a-0.5)*34);g.lineTo(x1,y1);g.lineTo(x1-Math.cos(a+0.5)*34,y1-Math.sin(a+0.5)*34);g.stroke();g.restore()}
function sunPanel(x,y,s,f,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,820,420,'rgba(10,14,40,0.9)',CYAN,40);
  g.strokeStyle='#9AB8E0';g.lineWidth=8;g.beginPath();g.moveTo(-340,60);g.lineTo(340,60);g.stroke();txt('HORIZON',250,100,30,{fill:'#9AB8E0',stroke:0});
  const sy=lerp(-60,140,f);g.save();g.beginPath();g.rect(-400,-200,800,260);g.clip();g.fillStyle=YEL;g.beginPath();g.arc(-40,sy,60,0,7);g.fill();g.restore();
  txt('NOV → JAN',0,-140,56,{fill:'#fff',sw:0,stroke:0});if(f>0.6)txtA('SUN STAYS DOWN',0,150,54,seg(f,0.6,0.8),{fill:YEL,sw:10});g.restore()}
function compare(x,y,s,f,t){g.save();g.translate(x,y);g.scale(s,s);for(const [i,lab,col] of [[-1,'SUMMER',GOLD],[1,'WINTER',BLU]]){const k=clamp(f*2-(i>0?1:0));if(k<=0)continue;g.save();g.translate(i*250,0);g.scale(backOut(k),backOut(k));
  panel(0,0,440,420,'rgba(10,14,40,0.9)',col,36);g.fillStyle='#2A1A12';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.ellipse(0,-10,150,100,0,0,7);g.fill();g.stroke();glow(0,-10,120,col);g.fillStyle='#111';g.beginPath();g.ellipse(0,-10,50,36,0,0,7);g.fill();
  txt(lab,0,150,52,{fill:col,sw:10});g.restore()}g.restore()}
// ---------- staging ----------
function deerAt(x,z,ry,col){DR.d.position.set(x,0,z);DR.d.rotation.y=ry;DR.eyeM.color.set(col);DR.stand()}
function openShot(tt){setBG('linear-gradient(#050A24 0%,#0E1E4A 55%,#24407A 100%)');deerAt(2.2,-1.6,-2.4,0x3FB8FF);DR.neck.rotation.z=0.05*Math.sin(tt*1.3);DR.head.rotation.z=0.05*Math.sin(tt*1.7);
  putGuy(AR.S,-1.3,0,1.2,0.75);FLH.visible=true;BEAM.visible=true;
  P(tt,{expr:'shocked',reachR:[-0.15,1.25,0.7],poleR:[-1,-0.6,0],curlR:0.9,twistR:1.6,armL:[0.9,0.4],bendL:1.6,curlL:0.2,headYaw:0.15,look:0.6});
  AR.shot([-2.6,2.1,8.2],[0.15,1.5,-0.6],36);stars(tt);const p=proj(DR.eyes[0].getWorldPosition(V3(0,0,0)),AR.cam),q=proj(DR.eyes[1].getWorldPosition(V3(0,0,0)),AR.cam);glow(p[0],p[1],60+8*Math.sin(tt*6),'rgba(80,200,255,0.9)');glow(q[0],q[1],60+8*Math.sin(tt*6+1),'rgba(80,200,255,0.9)')}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();stageOnly();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);FLH.visible=false;BEAM.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHY DO REINDEER',W/2,200,84,{sw:16});txt('EYES TURN',W/2,320,96,{fill:'#fff',sw:18});txt('BLUE?!',W/2,460,150,{fill:BLU,sw:28});g.restore();
    comic('GLOWING?!',W*0.3,1150,90,t,1.3,{life:1.2,rot:-0.1,fill:CYAN})}
  else if(t<CU.c2){const u=t-CU.c1;setBG('linear-gradient(#02040F 0%,#081236 60%,#152A55 100%)');AR.aur.opacity=0.7+0.3*Math.sin(t*1.5);deerAt(lerp(-3.8,-1.2,u/3.3),-4.5,0.15,0x3FB8FF);DR.walk(t,4);
    putGuy(AR.S,0.8,0,0.6,-0.35);const sh=Math.sin(t*38)*0.015;P(t,{expr:u<1.5?'sleepy':'sad',armL:[0.55,0.6],armR:[0.55,0.6],bendL:2.0,bendR:2.0,curlL:1,curlR:1,headRoll:sh*3,jump:sh});
    AR.shot(mix([1.5,2.0,8.5],[1.0,2.6,7.5],ease(seg(u,0,3.3))),[-0.5,2.6,-3],36);stars(t);flash(t,CU.c1,0.15);
    pill('THE ARCTIC WINTER',W/2,330,62,PUR,'#fff',t,CU.c1,CU.c1+1.2);if(u>1.0)sunPanel(W/2,620,0.95*pop(t,CU.c1+1.0),seg(u,1.2,2.6),t);comic('BRRR',W*0.78,1180,96,t,CU.c1+0.5,{life:0.8,rot:0.1,fill:CYAN})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 35%,#1E3A7A,#060C22 80%)');putGuy(S.S,0,0,0,0);
    P(t,{expr:u<0.8?'thinking':'excited',armR:[1.6,0.5],bendR:0.4,curlR:0.2,armL:[0.4,0.2],bendL:1.6,curlL:1,headPitch:-0.25,look:0,lookY:1});
    S.shot([0,3.0,8.6],[0,2.7,0]);flash(t,CU.c2,0.15);eyeBig(W/2,640,1.0*pop(t,CU.c2),easeOut(seg(u,0.4,1.6)),'rgba(80,200,255,0.9)',t);
    pill('PUPILS STAY WIDE OPEN',W/2,330,58,CYAN,'#111',t,CU.c2,CU.c3);comic('WIDE!',W*0.8,950,96,t,CU.c2+1.2,{life:0.7,rot:0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;const S=scene('stage');setBG('radial-gradient(circle at 50% 35%,#7A2E5A,#1E0818 80%)');putGuy(S.S,0,0,0,0);const sq=easeOut(seg(u,0.3,1.6));
    P(t,{expr:'determined',reachL:[lerp(0.75,0.18,sq),1.25,0.55],reachR:[lerp(-0.75,-0.18,sq),1.25,0.55],poleL:[1,-1,0],poleR:[-1,-1,0],curlL:0.1,curlR:0.1,twistL:0,twistR:0});
    S.shot([0,3.2,9.2],[0,2.9,0]);flash(t,CU.c3,0.15);cutaway(W/2,640,0.95*pop(t,CU.c3),sq,t);comic('SQUEEZE',W*0.5,1180,96,t,CU.c3+1.3,{life:0.8,rot:-0.06,fill:PINK})}
  else if(t<CU.c5){const u=t-CU.c4;setBG('linear-gradient(#050A24 0%,#0E1E4A 55%,#24407A 100%)');const k=seg(u,0.6,1.4);const c=new THREE.Color(0xFFB300).lerp(new THREE.Color(0x3FB8FF),k);
    deerAt(0,0,-PI/2+0.5,c);DR.neck.rotation.z=0.06*Math.sin(t*1.5);putGuy(AR.S,-6,0,-4,0);
    DR.d.updateMatrixWorld(true);const ep=DR.head.getWorldPosition(V3(0,0,0)),fw=V3(Math.cos(DR.d.rotation.y),0,-Math.sin(DR.d.rotation.y)),sd=V3(-fw.z,0,fw.x),dd=lerp(3.2,2.7,ease(seg(u,0,2.4)));
    const cp=ep.clone().addScaledVector(fw,dd).addScaledVector(sd,1.3);AR.shot([cp.x,ep.y+0.35,cp.z],[ep.x,ep.y+0.12,ep.z],36);stars(t);flash(t,CU.c4,0.15);
    const p=proj(DR.eyes[1].getWorldPosition(V3(0,0,0)),AR.cam);glow(p[0],p[1],110,'#'+c.getHexString()+'CC');
    compare(W/2,560,0.85*pop(t,CU.c4+0.2),seg(u,0.3,1.5),t);if(u>1.4)comic('BLUE MODE',W*0.5,1620,90,t,CU.c4+1.4,{life:0.8,rot:-0.06,fill:BLU})}
  else if(t<CU.c6){const u=t-CU.c5;setBG('linear-gradient(#02040F 0%,#081236 60%,#152A55 100%)');AR.aur.opacity=0.8;deerAt(1.8,-1.2,-2.36,0x3FB8FF);DR.neck.rotation.z=-0.55*ease(seg(u,0.8,1.4));
    putGuy(AR.S,-1.7,0,1.6,0.5);P(t,{expr:u<1.2?'happy':'relieved',mouth:'grin',armL:[0.5,0.3],bendL:1.5,curlL:0.9,armR:[1.3,-0.3],bendR:0.4,curlR:0.1,headYaw:0.3});
    AR.shot(mix([-1.2,2.3,9.4],[-0.9,2.2,8.6],ease(seg(u,0,2.3))),[-0.3,1.5,0],40);stars(t);flash(t,CU.c5,0.15);
    const p=proj(DR.eyes[1].getWorldPosition(V3(0,0,0)),AR.cam);glow(p[0],p[1],70,'rgba(80,200,255,0.9)');for(let i=0;i<4;i++){const a=-1.2+i*0.25,k=(t*0.8+i*0.25)%1;arrowS(p[0]+Math.cos(a)*(520-k*380),p[1]+Math.sin(a)*(520-k*380),p[0]+Math.cos(a)*(400-k*380+10),p[1]+Math.sin(a)*(400-k*380+10),YEL)}
    pill('CATCHES WAY MORE LIGHT',W/2,330,58,YEL,'#111',t,CU.c5,CU.c6);bar(W*0.2,450,W*0.6,64,ease(seg(u,0.3,1.8)),CYAN,'LIGHT CAUGHT');if(u>1.4)comic('FOUND FOOD!',W*0.65,1160,84,t,CU.c5+1.4,{life:0.8,rot:0.08,fill:GRN})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
