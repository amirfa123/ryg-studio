// ===== Could anyone actually lift Thor's hammer? (pop culture, Avengers: Doomsday Dec 18) =====
const TT=19.9;
const CU={c1:2.79,c2:6.19,c2b:8.30,c3:9.81,c4:14.11,c4b:15.74,c5:18.34};
guy.outfit({bandana:1});
// ---------- stormy cliff ----------
const CL=(()=>{const S=new THREE.Scene();const hl=new THREE.HemisphereLight(0xC8D2FF,0x4A4060,1.4),dl=new THREE.DirectionalLight(0xFFE0C0,2.0);dl.position.set(-3,6,6);S.add(hl,dl);const o={S};
  part(S,new THREE.PlaneGeometry(90,90),toon(0x5C6B57),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.CircleGeometry(2.2,32),toon(0x6E6A60),[0,0.005,0.6],[1,0.8,1],[-PI/2,0,0],0);
  o.rock=part(S,new THREE.DodecahedronGeometry(0.5,0),toon(0x7D7A72),[0,0.02,0.66],[1,0.36,1],[0,0.4,0],0.014);
  o.ham=makeHammer();o.ham.position.set(0,0.13,0.64);o.ham.scale.setScalar(1.35);o.ham.rotation.y=0.3;S.add(o.ham);
  for(const [x,z,s] of [[-3.5,-2,1.2],[3.8,-3,1.6],[-6,-6,2.4],[6,-8,2.8],[2.2,2.5,0.5],[-2.6,2.2,0.6]])part(S,new THREE.DodecahedronGeometry(s*0.6,0),toon(0x6A675F),[x,s*0.2,z],[1,0.6,1],[0,x,0],0.014);
  for(const [x,z,h,c] of [[-14,-30,14,0x3B3557],[0,-36,18,0x332E4D],[15,-32,15,0x3B3557],[-28,-40,20,0x2C2843],[30,-42,22,0x2C2843]]){part(S,new THREE.ConeGeometry(h*0.7,h,6),toon(c),[x,h/2,z],[1,1,1],[0,x,0],0);part(S,new THREE.ConeGeometry(h*0.24,h*0.34,6),toon(0xE8ECFF),[x,h*0.83,z],[1,1,1],[0,x,0],0)}
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,200);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#1A1438 0%,#3B2E6E 40%,#7A5A9E 72%,#E3A27A 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- kitchen table + glowing spoon ----------
const KT=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(30,30),toon(0xC98B55),[0,0,0],[1,1,1],[-PI/2,0,0],0);for(let i=-6;i<=6;i++)part(S,new THREE.PlaneGeometry(0.03,30),toon(0xA87040),[i*0.5,0.003,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(30,10),toon(0xF2D27A),[0,5,-3],[1,1,1],[0,0,0],0);for(let i=0;i<12;i++)part(S,new THREE.PlaneGeometry(0.5,0.5),toon(i%2?0xFFFFFF:0x5AB0D8),[-2.75+i*0.5,1.5,-2.98],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(6,0.9,0.7),toon(0x3E7FB0),[-0.5,0.45,-2.6],[1,1,1],[0,0,0],0.02);part(S,new THREE.BoxGeometry(6.1,0.06,0.75),toon(0xF4F4F4),[-0.5,0.93,-2.6],[1,1,1],[0,0,0],0.01);
  part(S,new THREE.BoxGeometry(6,0.7,0.5),toon(0x3E7FB0),[-0.5,2.6,-2.7],[1,1,1],[0,0,0],0.02);
  const mkHalf=(px,sgn)=>{const gr=new THREE.Group();gr.position.set(px,0,0.1);S.add(gr);const T=toon(0xFFFFFF),Lg=toon(0x8A5A32);
    part(gr,new THREE.BoxGeometry(0.8,0.08,0.8),T,[sgn*0.4,1.0,0],[1,1,1],[0,0,0],0.01);part(gr,new THREE.BoxGeometry(0.8,0.02,0.82),toon(0xE25555),[sgn*0.4,1.045,0],[1,1,1],[0,0,0],0);
    for(const z of [-0.32,0.32])part(gr,cap(0.04,0.9),Lg,[sgn*0.72,0.5,z]);return gr};
  o.hl=mkHalf(0.4,1);o.hr=mkHalf(2.0,-1);
  const sp0=new THREE.Group();S.add(sp0);o.spoon=sp0;const sp=new THREE.Group();sp.scale.setScalar(2.4);sp0.add(sp);part(sp,SPH,toon(0xD6DCE6),[0,0.02,0],[0.07,0.025,0.05],[0,0,0],0.005);part(sp,cap(0.012,0.26),toon(0xD6DCE6),[0.17,0.03,0],[1,1,1],[0,0,PI/2-0.1],0.004);
  o.glow=part(sp,SPH,basic(0xBFF4FF),[0,0.045,0],[0.04,0.03,0.035],[0,0,0],0);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('room');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- gym barbell ----------
const GY=(()=>{const G=scene('gym');const bb=new THREE.Group();G.S.add(bb);G.bar=bb;part(bb,cap(0.035,2.4),toon(0xBFC3CC),[0,0,0],[1,1,1],[0,0,PI/2],0);
  for(const s of [-1,1])for(let k=0;k<4;k++)part(bb,new THREE.CylinderGeometry(0.42-k*0.03,0.42-k*0.03,0.09,24),toon(k%2?0x2A2A35:0xE84B3C),[s*(0.8+k*0.1),0,0],[1,1,1],[0,0,PI/2],0.008);return G})();
// ---------- 2D ----------
function crack(x,y,k,s=1){if(k<=0)return;g.save();g.translate(x,y);g.scale(s,s*0.45);g.strokeStyle='#3A2616';g.lineWidth=12;g.lineCap='round';g.lineJoin='round';for(let i=0;i<9;i++){const a=i/9*PI*2+hash(i)*0.5;let px=0,py=0;g.beginPath();g.moveTo(0,0);const n=Math.floor(6*k);for(let j=0;j<n;j++){px+=Math.cos(a+(hash(i*7+j)-0.5)*0.9)*55;py+=Math.sin(a+(hash(i*5+j)-0.5)*0.9)*55;g.lineTo(px,py)}g.stroke()}g.restore()}
function starCollapse(x,y,t,t0){const u=t-t0;const k=ease(seg(u,1.6,2.1));if(k<1){const R=lerp(230,30,k)*(1+0.04*Math.sin(t*8));const gr=g.createRadialGradient(x,y,0,x,y,R*1.6);gr.addColorStop(0,'#FFF3B0');gr.addColorStop(0.45,'#FF9A3D');gr.addColorStop(0.75,'rgba(255,74,74,0.5)');gr.addColorStop(1,'rgba(255,74,74,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,R*1.6,0,7);g.fill();
    if(u<1.6)txt('DYING STAR',x,y+R+70,50,{fill:ORG,sw:10})}
  else{const p=pop(t,t0+2.1,0.35);g.save();g.strokeStyle='rgba(160,220,255,0.8)';g.lineWidth=6;for(let i=0;i<3;i++){g.beginPath();g.ellipse(x,y,(70+i*40)*p,(22+i*12)*p,0.3,0,7);g.stroke()}const gr=g.createRadialGradient(x,y,0,x,y,70);gr.addColorStop(0,'#FFFFFF');gr.addColorStop(0.4,'#BFF4FF');gr.addColorStop(1,'rgba(90,168,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,70*p,0,7);g.fill();g.restore();
    txt('NEUTRON STAR',x,y+150,56,{fill:CYAN,sw:12});txt('(TINY + SUPER DENSE)',x,y+210,34,{fill:'#fff',sw:8})}
  flash(t,t0+2.1,0.2)}
function hammer2D(x,y,s,rot=0){g.save();g.translate(x,y);g.scale(s,s);g.rotate(rot);g.fillStyle='#6B4226';g.strokeStyle='#111';g.lineWidth=8;rr(-14,-10,28,190,10);g.fill();g.stroke();g.fillStyle='#8D96A8';rr(-110,-80,220,110,18);g.fill();g.stroke();g.fillStyle='#C9893A';g.fillRect(-20,-76,40,102);g.strokeRect(-20,-76,40,102);g.restore()}
function weighBars(x,y,k,t){g.save();panel(x,y,940,360,'rgba(10,12,25,0.92)',YEL,34);txt('HOW HEAVY?',x,y-130,46,{fill:YEL,stroke:0});
  txt('STRONGEST HUMAN',x-460+30,y-55,34,{fill:'#fff',stroke:0,align:'left'});bar(x-430,y-28,860,56,0.012*clamp(k*3),GRN);txt('~500 KG',x+330,y-55,34,{fill:GRN,stroke:0});
  txt('ONE TEASPOON OF STAR',x-460+30,y+55,34,{fill:'#fff',stroke:0,align:'left'});const f=clamp((k-0.2)*1.6);bar(x-430,y+82,860,56,f,RED);if(f>0.98)txt('OFF THE CHART!',x,y+112,40,{fill:'#fff',sw:10});g.restore()}
// ---------- staging ----------
const OC0=[2.6,1.6,7.0],OC1=[2.3,1.6,6.3],OL=[0.1,1.45,0.3];
function grip(t,lean,o={}){holder.rotation.x=lean;const tr=0.012*Math.sin(t*38);P(t,{expr:'angry',wide:true,reachL:L(0.03,1.43+tr,0.6),reachR:L(-0.03,1.29+tr,0.62),poleL:[1,-0.3,-0.2],poleR:[-1,-0.3,-0.2],curlL:1,curlR:1,legL:[-0.35,0.1,0.15],legR:[0.25,0.1,-0.1],headPitch:-0.12,...o})}
function openShot(tt){putGuy(CL.S,0,0,0.1,0.05);grip(tt,-0.05-0.02*Math.sin(tt*6));CL.shot(mix(OC0,OC1,ease(seg(tt,0,CU.c1))),OL);
  if(((tt+5)*1.3)%1<0.08)lightning(W*0.78,0,520,tt,Math.floor((tt+5)*1.3));sweat(W*0.38,760,tt)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0.15,0.45))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('COULD ANYONE',W/2,200,84,{sw:16});txt('LIFT THOR\'S',W/2,320,112,{fill:'#fff',sw:22});txt('HAMMER?!',W/2,460,140,{fill:YEL,sw:26});g.restore();
    comic('HNNNGH!',W*0.74,1150,80,t,0.9,{life:1.4,rot:0.1,fill:ORG})}
  else if(t<CU.c2){const u=t-CU.c1;const S=scene('stage');setBG('radial-gradient(circle at 50% 30%,#2A1F6B,#07061C 72%)');
    const col=u>2.1;putGuy(S.S,0.1,col?0.0:0,0,0.15);P(t,{expr:col?'shocked':'excited',wide:true,mouth:col?'o':'grin',armR:[2.7,-0.25],bendR:0.25,curlR:0,armL:[0.5,0.2],bendL:1.2,jump:col?0.18*Math.max(0,Math.sin((u-2.1)*7))*(1-seg(u,2.1,3.0)):0.01*Math.sin(t*3),headPitch:-0.35,lookY:0.9});
    S.shot(mix([0.8,1.5,9.6],[0.7,1.6,8.8],ease(seg(u,0,3.4))),[0.5,2.9,0]);
    g.save();g.fillStyle='#fff';for(let i=0;i<70;i++){g.globalAlpha=0.4+0.6*hash(i*3);g.beginPath();g.arc(hash(i*7.1)*W,hash(i*3.3)*H*0.75,2+hash(i)*3,0,7);g.fill()}g.restore();
    starCollapse(W/2,560,t,CU.c1);flash(t,CU.c1,0.15);pill('"FORGED IN A DYING STAR"',W/2,190,54,PUR,'#111',t,CU.c1+0.1,CU.c2);
    if(u>2.3){hammer2D(W*0.8,900,0.7*pop(t,CU.c1+2.3),0.3);comic('FORGED!',W*0.8,1120,64,t,CU.c1+2.4,{life:0.9,fill:CYAN})}}
  else if(t<CU.c3){const u=t-CU.c2;const crash=seg(t,CU.c2b,CU.c2b+0.35);const ck=ease(crash);
    KT.hl.rotation.z=0.75*ck;KT.hr.rotation.z=-0.75*ck;KT.hl.position.y=0;KT.hr.position.y=0;
    const sy=lerp(1.05,0.02,ck*ck);KT.spoon.position.set(1.2,sy,0.1);KT.spoon.rotation.set(0,0.4,0.5*ck);KT.glow.scale.setScalar(0.04*(1+0.25*Math.sin(t*10)));
    if(t<CU.c2b){putGuy(KT.S,-0.3,0,0.15,1.15);const pk=0.04*Math.max(0,Math.sin(u*8))*seg(u,0.6,1.2);P(t,{expr:u<0.9?'thinking':'confused',reachR:L(1.05-0.07+pk,1.13,0.13),poleR:[-0.3,-1,0.6],curlR:0.6,armL:[0.4,0.2],bendL:1.3,headYaw:0.2,headPitch:0.25,lookY:-0.6})}
    else{const v=t-CU.c2b;const hop=ease(seg(v,0,0.35));putGuy(KT.S,-0.3-0.35*hop,0.25*Math.sin(Math.min(1,v/0.35)*PI),0.15,0.9);P(t,{expr:v<1.0?'shocked':'panic',wide:true,armL:[2.3,0.5],armR:[2.3,-0.5],bendL:0.7,bendR:0.7,curlL:0,curlR:0,legL:[0.4*(1-hop),0.3,0],legR:[-0.2,0.3,0]})}
    const[sx,sy2]=shake(t,CU.c2b+0.3,0.4,0.12);KT.shot(mix([0.6+sx,2.3+sy2,10.8],[0.55+sx,2.2+sy2,10.0],ease(seg(u,0,3.6))),[0.6,1.75,0.1]);flash(t,CU.c2,0.15);
    if(t<CU.c2b+0.4){const q=proj(KT.spoon.position,KT.cam);g.save();g.strokeStyle='rgba(160,240,255,0.9)';g.lineWidth=6;g.beginPath();g.arc(q[0],q[1]-10,50+8*Math.sin(t*10),0,7);g.stroke();g.restore()}
    pill('1 TEASPOON OF NEUTRON STAR',W/2,210,52,CYAN,'#111',t,CU.c2+0.05,CU.c3);
    if(t>CU.c2b+0.3){const p=proj(V(1.2,0.0,0.1),KT.cam);const hk=pop(t,CU.c2b+0.3,0.3);g.save();g.fillStyle='#24150A';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();for(let i=0;i<14;i++){const a=i/14*PI*2,rr3=(i%2?70:120)*(0.8+0.4*hash(i*3))*hk;g.lineTo(p[0]+Math.cos(a)*rr3,p[1]+Math.sin(a)*rr3*0.38)}g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,240,220,0.6)';for(let i=0;i<8;i++){const d=(t-CU.c2b-0.3)*200;g.beginPath();g.arc(p[0]+(i-3.5)*40,p[1]-20-d*hash(i),18+d*0.1,0,7);g.fill()}g.restore()}
    if(t>CU.c2b){const k=pop(t,CU.c2b+0.1,0.35);g.save();g.translate(W/2,520);g.scale(k,k);panel(0,0,900,250,'rgba(10,12,25,0.92)',RED,34);txt('WEIGHS',0,-62,48,{fill:'#fff',stroke:0});txt('MILLIONS OF TONS',0,30,84,{fill:RED,sw:14});g.restore()}
    comic('CRUNCH!',W*0.72,880,96,t,CU.c2b+0.2,{life:0.9,rot:0.1,fill:YEL});comic('POKE',W*0.55,760,60,t,CU.c2+0.75,{life:0.6,rot:-0.1,fill:'#fff'})}
  else if(t<CU.c4){const u=t-CU.c3;const G=GY;G.bar.visible=true;const gp=easeOut(seg(u,0.1,0.9)),lift=ease(seg(u,1.1,2.5));const by=lerp(0.42,0.92,lift),sq=lerp(0,gp,1-lift);const q=lift>0.99?0.012*Math.sin(t*45):0;
    G.bar.position.set(0,by+q,0.62);putGuy(G.S,0,0,0,0);guy.pose({...guy.life(t),expr:lift>0.2?'angry':'determined',wide:lift>0.2,reachL:[0.55,by+q,0.62],reachR:[-0.55,by+q,0.62],poleL:[1,0,-0.3],poleR:[-1,0,-0.3],curlL:1,curlR:1,legL:[0.9*sq,1.5*sq,-0.6*sq,0.22],legR:[0.9*sq,1.5*sq,-0.6*sq,-0.22],jump:-0.34*sq,headPitch:-0.1});
    G.shot(mix([1.5,1.9,6.6],[1.2,1.8,5.9],ease(seg(u,0,4.3))),[0.1,1.6,0.3]);flash(t,CU.c3,0.15);if(lift>0.99&&u<2.9)sweat(W*0.42,700,t);
    if(u<2.9){pill('WORLD RECORD DEADLIFT',W/2,180,58,GRN,'#111',t,CU.c3+0.1,CU.c3+2.9);const kg=Math.round(lerp(0,505,ease(seg(u,1.0,2.6))));if(u>1.0)counter(W/2,340,'',kg+(kg>=505?'+':'')+' KG',YEL,120)}
    else weighBars(W/2,330,seg(u,3.0,4.0),t);
    comic('HNNGH!',W*0.25,1120,84,t,CU.c3+1.3,{life:1.2,rot:-0.1,fill:ORG})}
  else if(t<CU.c5){const u=t-CU.c4;const v=t-CU.c4b;const let_=seg(t,17.15,17.5);
    if(let_<=0){putGuy(CL.S,0,0,0.1,0.05);grip(t,-0.07-0.03*Math.sin(t*9),{expr:v>0.8?'scared':'angry'})}
    else{const hop=ease(let_);putGuy(CL.S,0,0.2*Math.sin(hop*PI),0.1-0.6*hop,0.05);P(t,{expr:'shocked',wide:true,mouth:'o',mouthSize:1.3,armL:[2.2,0.4],armR:[2.2,-0.4],bendL:0.6,bendR:0.6,curlL:0,curlR:0,lookY:-0.8,headPitch:0.25})}
    const[sx,sy]=shake(t,16.5,0.9,0.1);CL.shot(mix([-2.0+sx,1.2+sy,6.4],[-2.4+sx,1.5+sy,7.0],ease(seg(u,0,4.2))),[0.1,1.3,0.4]);flash(t,CU.c4,0.15);
    if(v>0){const p=proj(V(0,0.02,0.66),CL.cam);crack(p[0],p[1],seg(v,0.2,1.4),1.8);if(v>0.7){g.save();g.fillStyle='#8D8A80';g.strokeStyle='#111';g.lineWidth=5;for(let i=0;i<10;i++){const a=-PI/2+(hash(i)-0.5)*2.2,d=((v-0.7)*1.6+hash(i*3)*0.3)*260;if(d>380)continue;g.beginPath();g.arc(p[0]+Math.cos(a)*d,p[1]+Math.sin(a)*d+d*d*0.003,10+hash(i*5)*10,0,7);g.fill();g.stroke()}g.restore()}}
    if(u<1.6){pill("YOU'D NEVER LIFT IT",W/2,230,72,RED,'#fff',t,CU.c4+0.05,CU.c4b);bigX(W/2,520,0.55,t,CU.c4+0.9)}
    else{pill('THE GROUND BREAKS FIRST',W/2,230,64,ORG,'#111',t,CU.c4b,CU.c5);comic('CRACK!',W*0.68,620,120,t,16.5,{life:1.0,rot:0.08,fill:YEL})}}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
