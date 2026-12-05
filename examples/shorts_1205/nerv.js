// ===== What should you do if you're super nervous before a presentation? (useful scenario) =====
const TT=19.05;
const CU={c1:3.47,c2:5.40,c3:7.09,c4:10.49,c5:13.32,c6:14.83,c7:17.51};
guy.outfit({});
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- auditorium stage ----------
const A=new THREE.Scene();lights(A);
part(A,new THREE.PlaneGeometry(80,80),toon(0x3A2A4A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
const STG=new THREE.Group();A.add(STG);
part(STG,new THREE.BoxGeometry(12,0.6,6),toon(0x9C6B3E),[0,0.3,-1],[1,1,1],[0,0,0],0.02);
for(let i=0;i<12;i++)part(STG,new THREE.PlaneGeometry(12,0.04),toon(0x7A4E2A),[0,0.605,-3.8+i*0.5],[1,1,1],[-PI/2,0,0],0);
// curtains
for(let i=0;i<26;i++){const x=-12+i*0.95;part(A,cap(0.5,7),toon(i%2?0xB8213A:0xD12B48),[x,4.0,-4.2],[1,1,1],[0,0,0],0.01)}
part(A,new THREE.BoxGeometry(26,1.3,0.6),toon(0x8E1B2E),[0,7.4,-3.6],[1,1,1],[0,0,0],0.02);
for(let i=0;i<9;i++)part(A,SPH,toon(0xFFD23F),[-8+i*2,6.75,-3.3],[0.12,0.12,0.12],[0,0,0],0.005);
// podium
const POD=new THREE.Group();POD.position.set(0.95,0.6,0.55);POD.rotation.y=-0.35;A.add(POD);
part(POD,new THREE.BoxGeometry(1.2,1.15,0.6),toon(0x3B4A66),[0,0.575,0],[1,1,1],[0,0,0],0.02);
part(POD,new THREE.BoxGeometry(1.4,0.08,0.8),toon(0x2A3550),[0,1.18,-0.05],[1,1,1],[0.18,0,0],0.01);
part(POD,new THREE.CylinderGeometry(0.03,0.03,0.4,8),toon(0x222230),[0.35,1.38,-0.1],[1,1,1],[0.5,0,0],0);
part(POD,SPH,toon(0x222230),[0.35,1.58,-0.2],[0.06,0.08,0.06],[0,0,0],0.004);
part(POD,new THREE.BoxGeometry(0.5,0.02,0.36),toon(0xF4F4F4),[-0.15,1.23,-0.05],[1,1,1],[0.18,0,0.08],0);
// spotlight glow
const spotM=new THREE.MeshBasicMaterial({color:0xFFF2B0,transparent:true,opacity:0.16,depthWrite:false});
part(A,new THREE.ConeGeometry(2.2,9,32,1,true),spotM,[0,5.0,0.2],[1,1,1],[0,0,0],0);
part(A,new THREE.CircleGeometry(1.9,32),new THREE.MeshBasicMaterial({color:0xFFF2B0,transparent:true,opacity:0.25,depthWrite:false}),[0,0.61,0.2],[1,1,1],[-PI/2,0,0],0);
// audience rows (original blob people, seen from behind)
const AUD=[];const cols=[0xFF8FB1,0x7FE0D6,0xFFD27F,0xB59CFF,0xFFB38A,0x8FD0FF,0x9DFF6B];
for(let r=0;r<4;r++)for(let k=0;k<9;k++){const x=-5.2+k*1.3+(r%2)*0.6,z=4.2+r*1.4;const s=new THREE.Group();s.position.set(x,0,z);A.add(s);
  part(s,new THREE.BoxGeometry(0.9,0.5,0.8),toon(0x5A2234),[0,0.25,0.1],[1,1,1],[0,0,0],0.01);part(s,new THREE.BoxGeometry(0.9,0.9,0.15),toon(0x6E2A40),[0,0.75,0.5],[1,1,1],[0,0,0],0.01);
  const c=cols[(r*9+k)%7];const b=part(s,SPH,toon(c),[0,0.95,0.05],[0.36,0.42,0.33],[0,0,0],0.01);const hd=part(s,SPH,toon(c),[0,1.5,0.05],[0.27,0.27,0.27],[0,0,0],0.01);AUD.push({b,hd,i:r*9+k})}
function audBob(t,amp){AUD.forEach(a=>{const y=amp*Math.abs(Math.sin(t*6+a.i));a.hd.position.y=1.5+y;a.b.position.y=0.95+y*0.6})}
const camA=new THREE.PerspectiveCamera(30,W/H,0.1,200);
function shotA(p,l,fov=30){camA.fov=fov;camA.updateProjectionMatrix();camA.position.set(...p);camA.lookAt(...l);setBG('linear-gradient(#1A0E2A,#3A1838)');r.render(A,camA)}
// ---------- backstage (calm blue) ----------
const B=new THREE.Scene();lights(B);
part(B,new THREE.PlaneGeometry(40,40),toon(0x2E3A5A),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(B,new THREE.PlaneGeometry(40,12),toon(0x3E5C8A),[0,6,-3],[1,1,1],[0,0,0],0);
const bench=new THREE.Group();B.add(bench);part(bench,new THREE.BoxGeometry(2.4,0.14,0.7),toon(0xC9A27A),[0,0.55,0],[1,1,1],[0,0,0],0.01);for(const x of [-1.05,1.05])part(bench,new THREE.BoxGeometry(0.12,0.55,0.6),toon(0x5A4632),[x,0.27,0]);
// mirror with bulbs
const MIR=new THREE.Group();MIR.position.set(0,2.6,-2.95);B.add(MIR);part(MIR,new THREE.BoxGeometry(2.6,2.0,0.08),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.01);part(MIR,new THREE.PlaneGeometry(2.3,1.7),basic(0x9FD8FF),[0,0,0.05],[1,1,1],[0,0,0],0);
for(let i=0;i<6;i++){part(MIR,SPH,basic(0xFFF2B0),[-1.2+i*0.48,1.05,0.06],[0.09,0.09,0.09],[0,0,0],0)}
const plant=new THREE.Group();plant.position.set(-2.6,0,-1.8);B.add(plant);part(plant,new THREE.CylinderGeometry(0.3,0.22,0.6,16),toon(0xE07A4A),[0,0.3,0],[1,1,1],[0,0,0],0.01);for(let k=0;k<5;k++)part(plant,SPH,toon(0x3DBA6A),[Math.cos(k*1.3)*0.25,0.9+0.15*k%2,Math.sin(k*1.3)*0.2],[0.25,0.45,0.25],[0.3*Math.cos(k),0,0.3*Math.sin(k)],0.01);
const camB=new THREE.PerspectiveCamera(30,W/H,0.1,100);
function shotB(p,l){camB.position.set(...p);camB.lookAt(...l);setBG('#1E2A44');r.render(B,camB)}
mkProp('paper',p=>{part(p,new THREE.BoxGeometry(0.02,0.36,0.27),toon(0xF8F8F8),[0,0,0],[1,1,1],[0,0,0],0)});
// ---------- 2D ----------
function badge(n,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,80,0,7);g.fill();g.stroke();txt(String(n),0,6,110,{fill:'#111',stroke:0});g.restore()}
function stepCard(n,title,sub,col,t,t0,y=290){const s=pop(t,t0);g.save();g.translate(W/2,y);g.scale(s,s);panel(60,0,880,sub?230:190,'rgba(10,12,30,0.92)',col,44);badge(n,-330,0,1.0,col);txt(title,90,sub?-30:0,title.length>14?54:64,{fill:'#fff',sw:12});if(sub)txt(sub,90,52,38,{fill:col,sw:10});g.restore()}
function sweatDrops(cx,cy,t,a=1){g.save();g.globalAlpha=a;for(let i=0;i<3;i++){const ph=(t*1.6+i/3)%1;const x=cx+(i-1)*70,y=cy+ph*120;g.fillStyle='#8FE3FF';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.moveTo(x,y-22);g.quadraticCurveTo(x+16,y+4,x,y+12);g.quadraticCurveTo(x-16,y+4,x,y-22);g.fill();g.stroke()}g.restore()}
function heartMon(x,y,s,bpm,t,col){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,520,240,'rgba(8,16,12,0.92)',col,30);g.strokeStyle=col;g.lineWidth=8;g.lineJoin='round';g.beginPath();
  for(let i=0;i<=60;i++){const xx=-230+i*7.7;const ph=((i/60)*bpm/40+t*bpm/60)%1;const yy=ph<0.08?-70*Math.sin(ph/0.08*PI):ph<0.13?40*Math.sin((ph-0.08)/0.05*PI):0;if(i)g.lineTo(xx,yy-20);else g.moveTo(xx,yy-20)}g.stroke();
  heart(-190,70,0.55+0.08*Math.abs(Math.sin(t*bpm/60*PI)),'#FF3D7F');txt(Math.round(bpm)+' BPM',60,72,64,{fill:col,sw:10});g.restore()}
function barsPanel(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,860,420,'rgba(245,240,225,0.97)','#111',36);txt('SPEAKER RATINGS',0,-160,46,{fill:'#111',stroke:0});
  const rows=[['"CALM DOWN"',0.45,'#9AA0AA'],['"I\'M EXCITED!"',0.85,'#FF3DA6']];rows.forEach(([l,v,c],i)=>{const yy=-60+i*130;txt(l,-200,yy,40,{fill:'#111',stroke:0});g.fillStyle='rgba(0,0,0,0.12)';rr(-20,yy-34,400,68,20);g.fill();g.fillStyle=c;rr(-20,yy-34,Math.max(40,400*v*f),68,20);g.fill()});g.restore()}
function breathCircle(x,y,t){const ph=(t%4.5)/4.5;const inh=ph<0.4;const k=inh?ease(ph/0.4):1-ease((ph-0.4)/0.6);const R=110+110*k;g.save();g.translate(x,y);g.fillStyle='rgba(91,227,122,0.25)';g.beginPath();g.arc(0,0,R+30,0,7);g.fill();g.fillStyle='#5BE37A';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();
  txt(inh?'IN':'OUT',0,-14,inh?70:90,{fill:'#111',stroke:0});txt(inh?'4 SEC':'6 SEC',0,56,46,{fill:'#111',stroke:0});g.restore()}
function feelPanel(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,860,440,'rgba(10,12,30,0.92)','#FFD23F',36);
  txt('HOW NERVOUS YOU FEEL',0,-150,44,{fill:'#fff',sw:10});bar(-380,-115,760,80,f,'#FF4A4A','');txt('WHAT THEY SEE',0,40,44,{fill:'#fff',sw:10});bar(-380,75,760,80,f*0.22,'#5BE37A','');g.restore()}
function confetti(t,t0){const d=t-t0;if(d<0||d>2.5)return;const cs=['#FF3DA6','#3FF0FF','#FFD23F','#5BE37A','#B59CFF'];for(let i=0;i<60;i++){const x=W*hash(i*3.1)+Math.sin(d*3+i)*40,y=-50+d*(500+300*hash(i*7.3))-80*hash(i);g.save();g.translate(x,y);g.rotate(d*5+i);g.fillStyle=cs[i%5];g.fillRect(-12,-7,24,14);g.restore()}}
// ---------- shots ----------
const PP0=[0.2,3.0,10.8],PL0=[0.1,2.15,0.3];
function atPodium(t,o){putGuy(A,-0.35,0.6,0.2,0.15);P(t,{armL:[0.35,0.1],armR:[0.35,-0.1],bendL:0.5,bendR:0.5,...o})}
function openShot(tt){hideProps();audBob(tt,0);const sh=0.03*Math.sin(tt*31);atPodium(tt,{expr:'scared',headYaw:sh*3,jump:0.01*Math.abs(Math.sin(tt*20))});
  shotA(mix(PP0,[0.1,2.8,9.6],ease(seg(tt,0,CU.c1))),PL0,26);const hp=proj(new THREE.Vector3(-0.35,2.9,0.3),camA);sweatDrops(hp[0],hp[1],tt)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.2,CU.c1));g.save();g.globalAlpha=a;txt('NERVOUS',W/2,230,150,{fill:'#FFD23F',sw:28});txt('BEFORE A',W/2,370,90,{sw:20});txt('PRESENTATION?',W/2,470,90,{sw:20});g.restore();
    comic('GULP',W*0.78,1130,90,t,0.7,{life:1.0,rot:0.1,fill:'#8FE3FF'})}
  else if(t<CU.c2){const u=t-CU.c1;atPodium(t,{expr:u<0.8?'determined':'panic',headYaw:0.05*Math.sin(t*30),armL:[0.5,0.2],armR:[0.5,-0.2],bendL:1.6,bendR:1.6,curlL:1,curlR:1});audBob(t,0);
    shotA([0.6,2.9,5.4],[-0.3,2.45,0.2]);flash(t,CU.c1,0.15);
    const s=pop(t,CU.c1+0.1);g.save();g.translate(W/2,330);g.scale(s,s);g.rotate(-0.06);panel(0,0,760,170,'rgba(255,255,255,0.95)','#FF4A4A',30);txt('"CALM DOWN..."',0,4,80,{fill:'#111',stroke:0});g.restore();
    if(u>0.7){const s2=pop(t,CU.c1+0.7);g.save();g.translate(W/2,330);g.scale(s2*3,s2*3);cross(0,0,1);g.restore()}
    heartMon(W/2,560,0.85,lerp(95,150,seg(u,0,1.6)),t,'#FF4A4A');comic('NOPE!',W*0.25,1170,96,t,CU.c1+0.9,{life:0.9,rot:-0.1,fill:'#FF4A4A'})}
  else if(t<CU.c3){const u=t-CU.c2;putGuy(B,0,0,0.2,0);const k=Math.abs(Math.sin(u*7));
    P(t,{expr:'excited',armL:[2.6-0.3*k,0.25],armR:[2.6-0.3*k,-0.25],bendL:0.6,bendR:0.6,curlL:1,curlR:1,jump:0.18*k});
    shotB([0,1.9,6.4],[0,1.45,0]);flash(t,CU.c2,0.15);confetti(t,CU.c2+0.6);
    stepCard(1,'SAY "I\'M EXCITED!"','NOT "CALM DOWN"','#FF3DA6',t,CU.c2+0.05);comic('LET\'S GO!',W*0.7,1150,90,t,CU.c2+0.8,{life:0.9,rot:0.08,fill:'#FFD23F'})}
  else if(t<CU.c4){const u=t-CU.c3;const k=Math.sin(u*3);atPodium(t,{expr:u<1.6?'happy':'excited',armL:[1.2+0.25*k,0.5],bendL:1.1,curlL:0,twistL:-0.4,armR:[0.9-0.2*k,-0.4],bendR:1.0,curlR:0});audBob(t,0.06);
    shotA(mix([3.2,3.6,11.5],[2.4,3.3,10.0],ease(seg(u,0,3.4))),[0,1.9,0.6],26);flash(t,CU.c3,0.15);
    const s=pop(t,CU.c3+0.4);g.save();g.translate(W/2,400);g.scale(s,s);barsPanel(0,0,1,seg(u,0.6,1.8));g.restore();
    pill('BETTER SPEAKERS',W/2,140,58,'#FF3DA6','#fff',t,CU.c3+1.6,CU.c4);comic('HARVARD STUDY',W*0.5,160,64,t,CU.c3+0.1,{life:1.4,rot:-0.04,fill:'#3FF0FF'});
    comic('CLAP CLAP',W*0.28,1170,80,t,CU.c3+2.4,{life:0.9,rot:-0.08,fill:'#FFD23F'})}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(B,0,0.12,0.2,0);const ph=(u%4.5)/4.5,inh=ph<0.4;
    P(t,{...SIT,expr:inh?'thinking':'relieved',reachL:[0.32,0.62,0.45],reachR:[-0.32,0.62,0.45],headPitch:inh?-0.12:0.05,blink:!inh&&ph>0.5});
    shotB(mix([2.2,1.7,6.4],[1.6,1.6,5.8],ease(seg(u,0,2.8))),[0,1.75,0.2]);flash(t,CU.c4,0.15);
    stepCard(2,'BREATHE OUT SLOWER','THAN YOU BREATHE IN','#5BE37A',t,CU.c4+0.05);if(u>0.4){const s=pop(t,CU.c4+0.4);g.save();g.translate(W*0.5,610);g.scale(s*0.75,s*0.75);breathCircle(0,0,u);g.restore()}
    comic('AHHH...',W*0.72,1160,84,t,CU.c4+1.4,{life:1.1,rot:0.06,fill:'#5BE37A'})}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(B,0.3,0,0.3,-0.25);props.paper.visible=true;props.paper.position.set(0.3,1.25,0.55);props.paper.rotation.set(0,0.5,0.1);
    P(t,{expr:'determined',reachL:[0.28,1.2,0.5],armR:[1.0+0.4*Math.sin(u*9),0.4],bendR:1.2,curlR:0,mouth:(u*8)%1<0.5?'o':'grin',headYaw:0.15*Math.sin(u*3)});
    shotB([-0.4,2.0,5.4],[0.2,1.85,0.3]);flash(t,CU.c5,0.15);stepCard(3,'PRACTICE OUT LOUD','JUST ONCE','#3FF0FF',t,CU.c5+0.05);
    comic('BLAH BLAH',W*0.5,1150,90,t,CU.c5+0.3,{life:1.1,rot:-0.05,fill:'#3FF0FF'})}
  else if(t<CU.c7){const u=t-CU.c6;atPodium(t,{expr:u<1.2?'smug':'happy',armL:[1.0,0.6],bendL:1.2,curlL:0,twistL:-0.4});audBob(t,0.03);
    shotA([-1.8,3.0,8.0],[-0.2,2.0,0.4],28);flash(t,CU.c6,0.15);const s=pop(t,CU.c6+0.15);g.save();g.translate(W/2,420);g.scale(s,s);feelPanel(0,0,1,ease(seg(u,0.3,1.3)));g.restore();
    comic('THEY CAN\'T TELL!',W*0.5,1170,74,t,CU.c6+1.5,{life:1.1,rot:-0.05,fill:'#FFD23F'})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c7,0.15)}
  vignette();captions(t)};
