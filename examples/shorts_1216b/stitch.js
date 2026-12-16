// ===== Why do you get a stitch in your side when you run? (body/everyday, #running) =====
const TT=17.05;
const CU={c1:2.55,c2:5.3,c3:7.85,c4:10.25,c4b:11.55,c5:12.7,s2:14.62,s3:15.72,c6:16.62};
guy.outfit({snapback:1,capColor:0xFF3DA6});
const SPD=6,PER=8;
// ---------- running track at sunset ----------
const TK=(()=>{const S=new THREE.Scene();S.add(new THREE.HemisphereLight(0xFFE2C8,0x6A5A8A,1.5));const dl=new THREE.DirectionalLight(0xFFD2A0,2.2);dl.position.set(-4,5,4);S.add(dl);const o={S};
  part(S,new THREE.PlaneGeometry(400,200),toon(0x4FA84F),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(400,7.2),toon(0xC8553D),[0,0.01,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<=6;i++)part(S,new THREE.PlaneGeometry(400,0.06),basic(0xFFFFFF),[0,0.02,-3.6+i*1.2],[1,1,1],[-PI/2,0,0],0);
  const sc=new THREE.Group();S.add(sc);o.sc=sc;
  for(let k=-6;k<8;k++){const x=k*PER;for(let i=0;i<6;i++)part(sc,new THREE.PlaneGeometry(0.08,0.7),basic(0xFFFFFF),[x,0.021,-3.0+i*1.2],[1,1,1],[-PI/2,0,0],0);
    part(sc,new THREE.BoxGeometry(PER-0.3,1.2,2.4),toon(0x8A93A8),[x,0.6,-7.2],[1,1,1],[0,0,0],0.015);part(sc,new THREE.BoxGeometry(PER-0.3,1.0,1.6),toon(0xA9B2C6),[x,1.6,-7.8],[1,1,1],[0,0,0],0.015);part(sc,new THREE.BoxGeometry(PER-0.3,1.0,1.0),toon(0xC4CCDD),[x,2.5,-8.3],[1,1,1],[0,0,0],0.015);
    for(let j=0;j<6;j++)part(sc,SPH,toon([0xFF6A5A,0x3FA8FF,0xFFD23F,0x5BE37A][(j+k+20)%4]),[x-3+j*1.2,1.4+0.9*(j%2),-7.0-0.9*(j%2)],[0.14,0.14,0.14],[0,0,0],0.004);
    
    part(sc,new THREE.ConeGeometry(0.18,0.45,12),toon(0xFF8A3D),[x+4,0.23,3.9],[1,1,1],[0,0,0],0.006)}
  o.pp=makePeople(S,10,1.15);
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,300);o.shot=(p,l,t)=>{sc.position.x=-((t*SPD)%PER+PER)%PER;p=sideP(p,l);o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#5B3E9C,#FF7A59 55%,#FFC46B)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
const RUN=[[-1.0,-2.4],[1.6,-1.2],[-2.6,0],[0.6,1.2],[-0.4,2.4],[3.2,-2.4],[2.8,1.2],[-3.4,2.4],[4.6,0],[-4.6,-1.2]];
function runners(t,show=true){const pp=TK.pp;pp.vis(show);if(!show)return;RUN.forEach(([x,z],k)=>{pp.set(k,x,0.08*Math.abs(Math.sin(t*12+k)),z,PI/2,0.18)});pp.done()}
// ---------- picnic table ----------
const PK=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(80,80),toon(0x67C35B),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  const tb=new THREE.Group();tb.position.set(0,0,1.15);S.add(tb);const WD=toon(0xB97A45);part(tb,new THREE.BoxGeometry(1.9,0.08,0.8),WD,[0,0.78,0],[1,1,1],[0,0,0],0.01);for(const s of [-1,1])part(tb,new THREE.BoxGeometry(0.08,0.78,0.7),toon(0x8C5A30),[s*0.75,0.39,0],[1,1,1],[0,0,0],0.008);
  part(tb,new THREE.BoxGeometry(1.95,0.012,0.85),toon(0xE23B3B),[0,0.825,0],[1,1,1],[0,0,0],0);
  const bg=new THREE.Group();bg.position.set(0.3,0.83,0.05);tb.add(bg);o.burger=bg;const B=[[0xE8A24E,0.09,0.32,0.3],[0x6B3A1E,0.08,0.34,0.34],[0xFFD23F,0.02,0.36,0.36],[0x5BBF4A,0.03,0.37,0.37],[0x6B3A1E,0.08,0.34,0.34],[0xE23B3B,0.03,0.33,0.33]];let y=0;
  for(const [c,h,r1,r2] of B){part(bg,new THREE.CylinderGeometry(r1,r2,h,24),toon(c),[0,y+h/2,0],[1,1,1],[0,0,0],0.006);y+=h}part(bg,new THREE.SphereGeometry(0.33,24,12,0,PI*2,0,PI/2),toon(0xE8A24E),[0,y,0],[1,0.6,1],[0,0,0],0.006);
  const cup=new THREE.Group();cup.position.set(-0.45,0.83,0.05);tb.add(cup);part(cup,new THREE.CylinderGeometry(0.15,0.11,0.55,20),toon(0xFF3DA6),[0,0.275,0],[1,1,1],[0,0,0],0.008);part(cup,new THREE.CylinderGeometry(0.155,0.155,0.04,20),toon(0xFFFFFF),[0,0.56,0],[1,1,1],[0,0,0],0.004);part(cup,cap(0.015,0.35),toon(0x3FF0FF),[0.04,0.7,0],[1,1,1],[0,0,0.2],0);
  for(const x of [-6,5])for(const z of [-5,-8]){part(S,cap(0.14,1.5),toon(0x6B4A2E),[x+z*0.3,0.75,z]);part(S,SPH,toon(0x3E9E4A),[x+z*0.3,2.1,z],[1.1,1.2,1.1],[0,0,0],0.015)}
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,200);o.shot=(p,l)=>{p=sideP(p,l);o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#6FC3FF,#DFF3FF)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- dark lab stage ----------
const LB=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(60,60),toon(0x1E2A44),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.CylinderGeometry(1.3,1.4,0.16,40),toon(0x2F4A7A),[0,0.08,0],[1,1,1],[0,0,0],0.012);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);o.shot=(p,l)=>{p=sideP(p,l);o.cam.position.set(...p);o.cam.lookAt(...l);setBG('radial-gradient(circle at 50% 40%,#2E4C8C,#0A1022 75%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function pulseAt(x,y,t,s=1){const k=0.5+0.5*Math.sin(t*14);g.save();const gr=g.createRadialGradient(x,y,0,x,y,110*s);gr.addColorStop(0,`rgba(255,40,40,${0.75+0.2*k})`);gr.addColorStop(1,'rgba(255,40,40,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,(90+25*k)*s,0,7);g.fill();
  g.strokeStyle='#FF2A2A';g.lineWidth=8*s;g.lineCap='round';for(let i=0;i<6;i++){const a=i/6*PI*2+t*2;g.beginPath();g.moveTo(x+Math.cos(a)*70*s,y+Math.sin(a)*70*s);g.lineTo(x+Math.cos(a+0.15)*(110+20*k)*s,y+Math.sin(a+0.15)*(110+20*k)*s);g.stroke()}g.restore()}
function sideW(){return guy.up.localToWorld(V(...guy.bellyPoint(-1,0.15,0.35,0,0.02)))}
function belly2D(cx,cy,R,t,heat,jig){g.save();g.translate(cx,cy);panel(0,0,R*2.5,R*2.4,'rgba(10,12,25,0.9)',heat>0.5?RED:CYAN,40);
  g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.ellipse(0,20,R,R*0.95,0,0,7);g.fill();g.stroke();
  const hc=`rgb(${Math.round(lerp(255,255,heat))},${Math.round(lerp(150,40,heat))},${Math.round(lerp(170,40,heat))})`;g.strokeStyle=hc;g.lineWidth=22+10*heat*(0.5+0.5*Math.sin(t*14));g.beginPath();g.ellipse(0,20,R*0.84,R*0.8,0,0,7);g.stroke();
  const dy=jig*Math.sin(t*12)*26;g.fillStyle='#FF9DB0';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.ellipse(-R*0.25,-R*0.25+dy,R*0.32,R*0.24,-0.3,0,7);g.fill();g.stroke();
  g.fillStyle='#F2A0A0';for(let i=0;i<7;i++){const a=i*0.9;g.beginPath();g.arc(Math.cos(a)*R*0.28+R*0.1,R*0.3+Math.sin(a)*R*0.2+dy*1.2,R*0.13,0,7);g.fill();g.stroke()}
  g.fillStyle='#C9564A';g.beginPath();g.ellipse(R*0.38,-R*0.3+dy*0.8,R*0.22,R*0.16,0.4,0,7);g.fill();g.stroke();
  if(heat>0.3){for(let i=0;i<5;i++){const a=-1.3+i*0.65,ph=(t*3+i*0.3)%1;g.globalAlpha=1-ph;txt('✦',Math.cos(a)*R*0.84,20+Math.sin(a)*R*0.8,30+30*ph,{fill:YEL,sw:6})}g.globalAlpha=1}
  g.restore();txt('LINING',cx+R*0.95,cy+R*1.02,48,{fill:hc,sw:11})}
function titleS(a){if(a<=0)return;g.save();g.globalAlpha=a;txt('WHY DO YOU GET A',W/2,190,62,{sw:14});txt('SIDE STITCH?!',W/2,300,128,{fill:RED,sw:24});g.restore()}
function runPose(t,o={}){const R=run(t);return {...R,...o}}
function openShot(tt){putGuy(TK.S,0,0,0,PI/2);runners(tt,false);const sp=sideW();P(tt,runPose(tt,{expr:'panic',mouth:'o',mouthSize:1.0,reachR:L(sp.x,sp.y,sp.z),curlR:0.4,bendR:1.0,headRoll:0.1,armL:[0.5,-0.6*Math.sin(tt*12)],bendL:1.2}));
  const l=[0.2,1.45,0];TK.shot([4.5,1.75,5.0],l,tt);const p=proj(sideW(),TK.cam);pulseAt(p[0],p[1],tt,1.1);comic('OUCH!',W*0.25,1120,96,((tt%2)+2)%2,0.5,{life:0.9,rot:-0.1,fill:YEL})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);runners(t,false);
  if(t<CU.c1){openShot(t);titleS(1-seg(t,CU.c1-0.25,CU.c1))}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(TK.S,0.3,0,0.6,PI/2);runners(t,true);P(t,runPose(t,{expr:'determined'}));
    const l=[0.2,0.6,0];TK.shot(mix([7.5,8.0,9.0],[6.5,7.0,8.0],ease(seg(u,0,2.75))),l,t);flash(t,CU.c1,0.12);
    RUN.slice(0,7).forEach(([x,z],k)=>{const t0=CU.c1+0.35+k*0.22;if(t>t0){const p=proj(V(x,0.9,z),TK.cam);pulseAt(p[0],p[1],t,0.45*pop(t,t0))}});
    const n=Math.round(70*ease(seg(u,0.3,1.9)));g.save();const k=pop(t,CU.c1+0.25);g.translate(W/2,330);g.scale(k,k);txt(n+'%',0,0,190,{fill:RED,sw:30});txt('OF RUNNERS EVERY YEAR',0,120,52,{sw:12});g.restore()}
  else if(t<CU.c3){const u=t-CU.c2;putGuy(LB.S,0,0.16,0,0.35);P(t,runPose(t*0.7,{expr:'thinking',mouth:'o',mouthSize:0.5,legL:[0.5*Math.sin(t*8.4),0.6,0],legR:[-0.5*Math.sin(t*8.4),0.6,0]}));
    const l=[0,2.6,0];LB.shot(mix([0.6,1.6,11.5],[0.5,1.7,10.6],ease(seg(u,0,2.5))),l);flash(t,CU.c2,0.12);
    belly2D(W/2,560,250,t,ease(seg(u,0.9,2.2)),0.4);pill('BEST GUESS:',W/2,150,70,CYAN,'#111',t,CU.c2+0.05,CU.c3);
    if(u>1.2){const p=proj(sideW(),LB.cam);pulseAt(p[0],p[1],t,0.6)}}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(TK.S,0,0,0,PI/2);const sp=sideW();P(t,runPose(t,{expr:'angry',reachR:L(sp.x,sp.y,sp.z),curlR:0.4,bendR:1.0}));
    const l=[0,1.3,0];TK.shot(mix([1.4,1.6,5.4],[1.2,1.5,4.8],ease(seg(u,0,2.4))),l,t);flash(t,CU.c3,0.12);const p=proj(sideW(),TK.cam);pulseAt(p[0],p[1],t,0.8);
    belly2D(W*0.3,470,150,t,1,1.0);const ph=Math.floor((t*12)/PI);[0,1,2,3].forEach(i=>comic(i%2?'RUB':'RUB!',W*(i%2?0.78:0.22),900-i*30,72,t,CU.c3+0.35+i*0.5,{life:0.4,rot:i%2?0.12:-0.12,fill:RED}))}
  else if(t<CU.c4b){const u=t-CU.c4;putGuy(PK.S,0,0,0,0);const bp1=guy.bellyPoint(0.3,0.1,1),bp2=guy.bellyPoint(-0.3,-0.2,1);const rub=0.05*Math.sin(t*8);
    P(t,{expr:'happy',mouth:'grin',reachL:[bp1[0],bp1[1]+rub,bp1[2]],reachR:[bp2[0],bp2[1]-rub,bp2[2]],curlL:0.2,curlR:0.2,headPitch:0.1,jump:0.008*Math.sin(t*5)});
    const l=[-0.05,1.25,0.8];PK.shot(mix([0.7,2.1,5.6],[0.6,2.0,5.0],ease(seg(u,0,1.3))),l);flash(t,CU.c4,0.12);
    pill('BIG MEAL BEFORE?',W/2,250,82,ORG,'#111',t,CU.c4+0.05,CU.c4b);comic('NOM',W*0.75,700,90,t,CU.c4+0.3,{life:0.6,rot:0.1,fill:YEL})}
  else if(t<CU.c5){const u=t-CU.c4b;putGuy(TK.S,0,0,0,PI/2);const sp=sideW();P(t,runPose(t,{expr:'scared',mouth:'o',mouthSize:1.3,reachR:L(sp.x,sp.y,sp.z),curlR:0.4,bendR:1.0,reachL:L(sp.x,sp.y+0.1,sp.z+0.15),curlL:0.4}));
    const [sx,sy]=shake(t,CU.c4b+0.05,0.4,0.05);const l=[0.1,1.15,0];TK.shot([3.0+sx,1.6+sy,3.8],l,t);flash(t,CU.c4b,0.12);const p=proj(sideW(),TK.cam);pulseAt(p[0],p[1],t,1.6);
    pill('WAY WORSE',W/2,250,96,RED,'#fff',t,CU.c4b+0.05,CU.c5)}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(TK.S,0,0,0,PI/2);let l=[0.1,1.4,0];
    if(t<CU.s2){P(t,{...walk(t,5),expr:u<0.9?'sad':'relieved'});TK.shot(mix([4.6,1.8,5.2],[4.0,1.75,4.6],ease(seg(u,0,1.9))),l,t*0.35);step(1,'SLOW DOWN','WALK IT OFF',t,CU.c5+0.9,CU.s2,GRN)}
    else if(t<CU.s3){const b=0.5+0.5*Math.sin((t-CU.s2)*5.5-1.5);P(t,{expr:'relieved',blink:b>0.6,mouth:'o',mouthSize:0.4+0.4*b,armL:[0.4+0.5*b,0.5],armR:[0.4+0.5*b,0.5],bendL:1.0,bendR:1.0,headPitch:-0.15*b});
      TK.shot([3.2,1.8,4.6],l,CU.s2*0.35);step(2,'BREATHE DEEP','SLOW BELLY BREATHS',t,CU.s2+0.02,CU.s3,CYAN);const hp=proj(headW(0.1,0.5),TK.cam);g.save();g.strokeStyle=CYAN;g.lineWidth=10;g.globalAlpha=0.8;for(let i=0;i<3;i++){const ph=((t-CU.s2)*0.9+i/3)%1;g.globalAlpha=1-ph;g.beginPath();g.arc(hp[0],hp[1],70+ph*120,0,7);g.stroke()}g.restore()}
    else{const sp=sideW();P(t,{expr:'happy',mouth:'grin',reachR:L(sp.x,sp.y,sp.z),curlR:0.1,armL:[0.35,0.2],bendL:0.8,curlL:0.4,headPitch:0.15,look:-0.3});TK.shot([2.4,1.6,4.4],l,CU.s2*0.35);
      step(3,'PRESS THE SPOT','GENTLY, AS YOU BREATHE',t,CU.s3+0.02,CU.c6,YEL);const p=proj(sideW(),TK.cam);check(p[0]+90,p[1]-40,1.3*pop(t,CU.s3+0.3))}
    flash(t,CU.c5,0.12);flash(t,CU.s2,0.1);flash(t,CU.s3,0.1);if(t<CU.c5+0.9)pill('FIX IT:',W/2,300,110,GRN,'#111',t,CU.c5+0.05,CU.c5+0.9)}
  else{openShot(t-TT);flash(t,CU.c6,0.12);titleS(seg(t,TT-0.36,TT-0.12))}
  vignette();captions(t)};
