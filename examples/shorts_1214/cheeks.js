// ===== Why do your cheeks turn red in the cold? (body/everyday, winter) =====
const TT=19.25;
const CU={c1:2.64,c2:5.28,c3:9.44,c3b:11.92,c4:14.84,c4b:16.72,c5:17.6};
guy.outfit({beanie:1});
// rosy cheek patches on the face (opacity animated)
const CHM=new THREE.MeshBasicMaterial({color:0xFF3B5C,transparent:true,opacity:0,depthWrite:false});
const CHK=[];for(const s of [-1,1]){const m=new THREE.Mesh(SPH,CHM);m.position.set(s*0.172,-0.078,0.205);m.scale.set(0.062,0.04,0.022);m.rotation.y=s*0.62;guy.head.add(m);CHK.push(m)}
function blush(k){CHM.opacity=0.85*clamp(k)}
// ---------- snowy park (daytime) ----------
const PK=(()=>{const S=new THREE.Scene();const hl=new THREE.HemisphereLight(0xEAF4FF,0x8FA6C8,1.5),dl=new THREE.DirectionalLight(0xFFF4E0,2.0);dl.position.set(4,7,5);S.add(hl,dl);const o={S};
  part(S,new THREE.PlaneGeometry(90,90),toon(0xF4F8FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(1.4,40),toon(0xC9D3E6),[1.8,0.004,0],[1,1,1],[-PI/2,0,0.25],0);
  for(const [x,z,s] of [[-3,-3,1.3],[-5.5,-6,1.8],[3.4,-4,1.5],[6.5,-9,2.2],[-8,-11,2.4],[1,-12,2.6],[-1.6,-7,1.2]]){part(S,cap(0.12*s,0.8*s),toon(0x7A4E2E),[x,0.4*s,z]);for(let k=0;k<3;k++){part(S,new THREE.ConeGeometry(0.9*s-k*0.22*s,1.0*s,10),toon(0x2E7D5B),[x,0.9*s+k*0.55*s,z],[1,1,1],[0,0,0],0.012);part(S,new THREE.ConeGeometry(0.75*s-k*0.2*s,0.35*s,10),toon(0xFFFFFF),[x,1.32*s+k*0.55*s,z],[1,1,1],[0,0,0],0)}}
  // bench
  const b=new THREE.Group();b.position.set(-1.9,0,-1.2);b.rotation.y=0.35;S.add(b);for(let i=0;i<3;i++)part(b,new THREE.BoxGeometry(1.6,0.06,0.14),toon(0x9C6B3E),[0,0.5,-0.18+i*0.18],[1,1,1],[0,0,0],0.006);part(b,new THREE.BoxGeometry(1.6,0.05,0.4),toon(0xFFFFFF),[0,0.55,0],[1,1,1],[0,0,0],0);for(const x of [-0.7,0.7])part(b,new THREE.BoxGeometry(0.06,0.5,0.4),toon(0x2A2A35),[x,0.25,0]);
  // snowman (original, plain)
  const sm=new THREE.Group();sm.position.set(1.5,0,-0.6);S.add(sm);o.snowman=sm;const Wt=toon(0xFFFFFF);part(sm,SPH,Wt,[0,0.42,0],[0.45,0.42,0.45],[0,0,0],0.012);part(sm,SPH,Wt,[0,1.05,0],[0.32,0.3,0.32],[0,0,0],0.012);part(sm,SPH,Wt,[0,1.5,0],[0.22,0.22,0.22],[0,0,0],0.012);
  part(sm,new THREE.ConeGeometry(0.04,0.22,10),toon(0xFF8A3D),[0,1.5,0.28],[1,1,1],[PI/2,0,0],0.004);for(const s of [-1,1])part(sm,SPH,toon(0x22222C),[s*0.08,1.57,0.19],[0.03,0.03,0.02],[0,0,0],0);part(sm,new THREE.TorusGeometry(0.22,0.05,8,20),toon(0x3FA8FF),[0,1.3,0],[1,1,1],[PI/2,0,0],0.006);
  for(let i=0;i<24;i++)part(S,SPH,toon(0xFFFFFF),[(hash(i*3)-0.5)*14,0,-1+hash(i*7)*5],[0.5+hash(i)*0.6,0.16,0.4],[0,0,0],0.008);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,200);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#7EC3FF 0%,#B9E0FF 55%,#EAF6FF 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function snow(t,n=60){g.save();g.fillStyle='rgba(255,255,255,0.9)';for(let i=0;i<n;i++){const x=(hash(i*3.1)*W+40*Math.sin(t*0.8+i))%W,y=((hash(i*5.7)*H+t*(90+hash(i)*80))%H);g.beginPath();g.arc(x,y,3+hash(i*9)*5,0,7);g.fill()}g.restore()}
function wind(t,a=1){g.save();g.strokeStyle=`rgba(255,255,255,${0.7*a})`;g.lineWidth=8;g.lineCap='round';for(let i=0;i<7;i++){const y=380+i*130,x=((t*900+hash(i)*W)%(W+600))-300;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+120,y-30,x+260,y);g.stroke()}g.restore()}
function thermo(x,y,s,f,label){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-30,-200,60,320,30);g.fill();g.stroke();g.beginPath();g.arc(0,150,56,0,7);g.fill();g.stroke();g.fillStyle='#3FA8FF';g.beginPath();g.arc(0,150,40,0,7);g.fill();const h=lerp(40,260,clamp(f));rr(-16,140-h,32,h,16);g.fill();txt(label,0,250,52,{fill:'#3FA8FF',sw:12});g.restore()}
function shield(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.rotate(0.05*Math.sin(t*4));g.fillStyle=ORG;g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(0,-120);g.quadraticCurveTo(100,-100,110,-70);g.quadraticCurveTo(110,60,0,130);g.quadraticCurveTo(-110,60,-110,-70);g.quadraticCurveTo(-100,-100,0,-120);g.fill();g.stroke();
  g.fillStyle='#FFE28A';g.beginPath();g.moveTo(-10,-70);g.lineTo(-40,20);g.lineTo(-5,20);g.lineTo(-20,90);g.lineTo(45,-10);g.lineTo(8,-10);g.lineTo(25,-70);g.closePath();g.fill();g.stroke();g.restore()}
// skin cutaway: w = vessel width factor (0.35 squeezed .. 1 open), sp = blood speed
function skinDiagram(x,y,t,w,sp,warm){g.save();g.translate(x,y);panel(0,0,980,620,'rgba(250,246,240,0.97)','#111',34);
  g.save();g.beginPath();rr(-460,-250,920,500,24);g.clip();
  g.fillStyle=warm?'#FFD0C8':'#EAF2FF';g.fillRect(-460,-250,920,130);txt('COLD AIR',-300,-190,40,{fill:'#3FA8FF',stroke:0});
  g.fillStyle='#F7C9A0';g.fillRect(-460,-120,920,90);g.fillStyle='#F3B888';g.fillRect(-460,-30,920,280);txt('SKIN',380,-78,34,{fill:'#9A5A30',stroke:0});
  const vy=70,vh=lerp(14,64,w);g.fillStyle='#C0392B';g.strokeStyle='#7A1E14';g.lineWidth=6;g.beginPath();g.moveTo(-460,vy-vh/2);for(let i=0;i<=46;i++){const xx=-460+i*20;g.lineTo(xx,vy-vh/2+4*Math.sin(i*0.6))}g.lineTo(460,vy+vh/2);for(let i=46;i>=0;i--){const xx=-460+i*20;g.lineTo(xx,vy+vh/2+4*Math.sin(i*0.6))}g.closePath();g.fill();g.stroke();
  g.fillStyle='#FF6B5C';const n=Math.round(lerp(5,16,w));for(let i=0;i<n;i++){const xx=-460+((i/n*920+t*sp*300)%920),yy=vy+(hash(i)-0.5)*vh*0.5;g.beginPath();g.ellipse(xx,yy,16*Math.min(1,w+0.3),10*Math.min(1,w+0.3),0,0,7);g.fill()}
  txt('BLOOD VESSEL',-280,vy+vh/2+50,34,{fill:'#7A1E14',stroke:0});
  if(!warm){g.fillStyle='#3FA8FF';for(let i=0;i<5;i++){const xx=-360+i*180,yy=-170+((t*120+i*40)%60);g.beginPath();g.moveTo(xx,yy+50);g.lineTo(xx-22,yy);g.lineTo(xx+22,yy);g.closePath();g.fill()}}
  else{g.fillStyle='rgba(255,90,70,0.35)';g.fillRect(-460,-120,920,90)}
  g.restore();g.restore()}
function meter(x,y,f,t){g.save();g.translate(x,y);panel(0,0,860,210,'rgba(10,12,25,0.92)',PINK,30);txt('BLOOD NEAR THE SURFACE',0,-58,40,{fill:'#fff',stroke:0});const gr=g.createLinearGradient(-380,0,380,0);gr.addColorStop(0,'#F4D9B0');gr.addColorStop(1,'#FF3B5C');g.fillStyle=gr;rr(-380,-10,760,60,30);g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke();
  const px=lerp(-360,360,clamp(f));g.fillStyle='#fff';g.beginPath();g.moveTo(px,-22);g.lineTo(px-20,-50);g.lineTo(px+20,-50);g.closePath();g.fill();g.stroke();txt('PALE',-330,82,28,{fill:'#F4D9B0',stroke:0});txt('RED',340,82,28,{fill:'#FF3B5C',stroke:0});g.restore()}
// ---------- staging ----------
function shiver(t,o={}){const sh=0.04*Math.sin(t*40);P(t,{reachL:[-0.26,1.42,0.42],reachR:[0.26,1.5,0.36],poleL:[1,-0.4,0.3],poleR:[-1,-0.4,0.3],curlL:0.8,curlR:0.8,headRoll:sh,jump:0.008*Math.sin(t*50),...o})}
function headless(x,y,z){holder.updateMatrixWorld(true);const v=guy.up.localToWorld(V(x,y,z));return [v.x,v.y,v.z]}
const OC0=[1.0,2.1,4.4],OC1=[0.8,2.05,3.9],OL=[-0.05,1.85,0];
function openShot(tt){putGuy(PK.S,-0.1,0,0,0.1);blush(1);shiver(tt,{expr:tt<1.2?'shocked':'scared',wide:true});PK.shot(mix(OC0,OC1,ease(seg(tt,0,CU.c1))),OL);snow(tt)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);blush(0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0.15,0.45))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHY DO YOUR',W/2,200,84,{sw:16});txt('CHEEKS TURN',W/2,320,112,{fill:'#fff',sw:22});txt('RED IN THE COLD?',W/2,450,104,{fill:'#FF3B5C',sw:22});g.restore();
    comic('BRRR!',W*0.76,1120,96,t,0.8,{life:1.4,rot:0.1,fill:CYAN})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(PK.S,-0.1,0,0,0.1);blush(0.25+0.3*seg(u,0,2.6));P(t,{expr:u<1.1?'determined':'angry',mouth:u<1.1?'smile':'teeth',armR:[0.6,-0.2],bendR:1.7,curlR:1,armL:[0.6,0.2],bendL:1.7,curlL:1,headRoll:0.03*Math.sin(t*30)});
    PK.shot(mix([0.7,2.05,2.9],[0.6,2.0,2.5],ease(seg(u,0,2.6))),[-0.1,1.95,0]);wind(t,0.8);flash(t,CU.c1,0.15);
    thermo(W*0.14,760,0.85,1-seg(u,0,2.0)*0.75,'-5°C');shield(W*0.82,640,1.1*pop(t,CU.c1+0.5),t);pill('FACE DEFENSE MODE',W/2,240,72,ORG,'#111',t,CU.c1+0.1,CU.c2);comic('ACTIVATE!',W*0.8,880,64,t,CU.c1+0.9,{life:1.1,rot:0.08,fill:YEL})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#5AA8FF,#0B2A5A 78%)');putGuy(S.S,0.1,0,0,0.2);blush(0);
    shiver(t,{expr:u<2?'scared':'sad'});S.shot([0.3,1.6,11.5],[0.2,2.9,0]);flash(t,CU.c2,0.15);
    const w=lerp(1,0.32,ease(seg(u,1.0,2.4)));skinDiagram(W/2,560,t,w,lerp(1,0.25,seg(u,1.0,2.4)),false);
    if(u>1.2)comic('SQUEEZE!',W*0.72,330,74,t,CU.c2+1.2,{life:1.4,rot:0.08,fill:CYAN});if(u>2.6)pill('SKIN GETS PALE + COLD',W/2,950,56,BLU,'#fff',t,CU.c2+2.6,CU.c3)}
  else if(t<CU.c4){const u=t-CU.c3;const late=t>=CU.c3b;
    if(!late){const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#FF7A5C,#4A0E14 78%)');putGuy(S.S,0.1,0,0,0.2);blush(seg(u,0.8,2.4));
      P(t,{expr:u<1.0?'sad':'excited',mouth:u<1.0?'frown':'grin',armL:[0.5+0.6*seg(u,1,1.4),0.3],bendL:1.4,armR:[0.5+0.6*seg(u,1,1.4),-0.3],bendR:1.4,curlL:1,curlR:1,jump:0.03*Math.max(0,Math.sin(t*8))*seg(u,1,1.4)});S.shot([0.3,1.6,11.5],[0.2,2.9,0]);flash(t,CU.c3,0.15);
      const w=lerp(0.32,1.15,ease(seg(u,0.4,1.4)));skinDiagram(W/2,560,t,w,lerp(0.25,2.4,seg(u,0.4,1.4)),u>0.7);if(u>0.6)comic('OPEN UP!',W*0.3,330,74,t,CU.c3+0.6,{life:1.2,rot:-0.08,fill:YEL});heart(W*0.85,960,(0.9+0.15*Math.sin(t*14))*pop(t,CU.c3+0.9))}
    else{const v=t-CU.c3b;putGuy(PK.S,-0.1,0,0,0.1);blush(1);P(t,{expr:v<1.3?'excited':'relieved',mouth:v<1.3?'grin':'smile',armL:[0.4,0.2],armR:[0.4,-0.2],bendL:1.2,bendR:1.2,headYaw:0.25*Math.sin(v*2.4)});
      PK.shot(mix([0.6,2.0,2.4],[0.5,1.98,2.0],ease(seg(v,0,2.9))),[-0.1,1.92,0]);flash(t,CU.c3b,0.12);snow(t,25);
      for(const sx of [-1,1]){holder.updateMatrixWorld(true);const c=proj(guy.head.localToWorld(V(sx*0.18,-0.08,0.2)),PK.cam);g.save();g.strokeStyle='#FF3B5C';g.lineWidth=12;g.lineCap='round';const k=(t*2)%1;for(let i=0;i<3;i++){const a=PI/2+sx*0.6+i*0.25*sx,d=120+((k+i/3)%1)*120;g.globalAlpha=1-((k+i/3)%1);g.beginPath();g.moveTo(c[0]+Math.cos(a)*d,c[1]+Math.sin(a)*d);g.lineTo(c[0]+Math.cos(a)*(d-60),c[1]+Math.sin(a)*(d-60));g.stroke()}g.restore()}
      pill('WARM BLOOD RUSH!',W/2,240,76,RED,'#fff',t,CU.c3b+0.05,CU.c3b+1.7);if(v>1.7){pill("SO THEY DON'T FREEZE",W/2,240,66,CYAN,'#111',t,CU.c3b+1.7,CU.c4);check(W*0.82,430,1.3*pop(t,CU.c3b+2.0))}}}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(PK.S,0.15,0,0.3,0.3);blush(1);const hit=t>=CU.c4b;const bk=hit?seg(t,CU.c4b,CU.c4b+0.35):0;holder.rotation.z=hit?0.12*Math.sin(bk*PI):0;
    P(t,hit?{expr:'shocked',wide:true,mouth:'o',mouthSize:1.2,armL:[1.8,0.6],armR:[1.8,-0.6],bendL:0.8,bendR:0.8,curlL:0,curlR:0,headRoll:-0.2*Math.sin(bk*PI)}:{expr:'smug',mouth:'smile',armR:[2.5,-0.25],bendR:0.3,curlR:0,armL:[0.4,0.1],bendL:1.3,curlL:0.6,headPitch:-0.15});
    PK.shot(mix([0.6,1.9,7.6],[0.55,1.9,7.0],ease(seg(u,0,2.8))),[0.5,1.75,0]);flash(t,CU.c4,0.15);snow(t,30);
    meter(W/2,260,lerp(0.2,0.95,ease(seg(u,0.3,1.8))),t);
    if(hit){const h=proj(headW(0.05,0.25),PK.cam);const fl=seg(t,CU.c4b-0.25,CU.c4b);if(fl<1){}g.save();g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=6;for(let i=0;i<9;i++){const a=i/9*PI*2,d=40+bk*110;g.beginPath();g.arc(h[0]+Math.cos(a)*d,h[1]+Math.sin(a)*d,14,0,7);g.fill();g.stroke()}g.restore();comic('BONK!',W*0.7,600,100,t,CU.c4b,{life:0.8,rot:0.1,fill:YEL})}
    else{const k=seg(t,CU.c4b-0.35,CU.c4b);if(k>0){const h=proj(headW(0.05,0.25),PK.cam);g.save();g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(lerp(W+60,h[0],k),lerp(500,h[1],k),40,0,7);g.fill();g.stroke();g.restore()}}}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
