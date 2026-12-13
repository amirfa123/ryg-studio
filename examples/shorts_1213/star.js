// ===== What would happen if a shooting star landed in your backyard? (crazy what-if, Geminids) =====
const TT=16.85;
const CU={c1:3.6,c2:7.7,c3:9.15,c4:12.15,c5:15.15};
guy.outfit({beanie:1});
// ---------- night backyard ----------
const YD=(()=>{const S=new THREE.Scene();lights(S);const o={S};o.L=S.children.filter(c=>c.isLight);o.LI=o.L.map(l=>l.intensity);
  part(S,new THREE.PlaneGeometry(80,80),toon(0x3E8A4E),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<60;i++)part(S,new THREE.ConeGeometry(0.05,0.25,4),toon(0x4FA25E),[(hash(i*3)-0.5)*14,0.1,(hash(i*5)-0.5)*10],[1,1,1],[0,0,0],0);
  // fence
  for(let i=-14;i<=14;i++)part(S,new THREE.BoxGeometry(0.42,1.8,0.08),toon(0xC98B4A),[i*0.48,0.9,-5],[1,1,1],[0,0,0],0.006);part(S,new THREE.BoxGeometry(14,0.12,0.06),toon(0x9C6B3E),[0,1.4,-4.94]);part(S,new THREE.BoxGeometry(14,0.12,0.06),toon(0x9C6B3E),[0,0.5,-4.94]);
  // house (right)
  const hs=new THREE.Group();hs.position.set(5.2,0,-2.6);hs.rotation.y=-0.5;S.add(hs);part(hs,new THREE.BoxGeometry(4,3,3.6),toon(0x7FA8D9),[0,1.5,0],[1,1,1],[0,0,0],0.02);part(hs,new THREE.ConeGeometry(3.1,1.6,4),toon(0x8E3B4A),[0,3.8,0],[1,1,1],[0,PI/4,0],0.02);
  o.win=basic(0xFFD86B);part(hs,new THREE.PlaneGeometry(1.0,0.9),o.win,[-0.8,1.7,1.81]);part(hs,new THREE.PlaneGeometry(1.0,0.9),o.win,[0.9,1.7,1.81]);part(hs,new THREE.BoxGeometry(0.9,1.8,0.05),toon(0x5A3B24),[-2.01,0.9,0.6],[1,1,1],[0,PI/2,0]);
  // tree (left)
  part(S,cap(0.2,2.4),toon(0x7A4E2A),[-4.4,1.2,-3.2]);part(S,SPH,toon(0x2E7A4A),[-4.4,3.0,-3.2],[1.5,1.6,1.5],[0,0,0],0.02);
  // lawn chair (left of center)
  const ch=new THREE.Group();ch.position.set(-1.9,0,0.4);ch.rotation.y=0.5;S.add(ch);o.chair=ch;const CM=toon(0x3FA8FF);part(ch,new THREE.BoxGeometry(0.7,0.06,0.7),CM,[0,0.45,0],[1,1,1],[0,0,0],0.01);part(ch,new THREE.BoxGeometry(0.7,0.8,0.06),CM,[0,0.85,-0.38],[1,1,1],[-0.3,0,0],0.01);for(const [x,z] of [[-0.32,-0.32],[0.32,-0.32],[-0.32,0.32],[0.32,0.32]])part(ch,cap(0.025,0.45),toon(0xBFC3CC),[x,0.22,z]);
  // string lights on fence
  o.bulbs=[];for(let i=0;i<16;i++){const b=part(S,SPH,basic([0xFF8FB1,0xFFD23F,0x7FE0D6][i%3]),[-6+i*0.8,1.95+0.12*Math.sin(i*1.4),-4.9],[0.07,0.07,0.07],[0,0,0],0);o.bulbs.push(b)}
  // crater (hidden until landing)
  o.crater=new THREE.Group();o.crater.position.set(1.3,0.01,0.6);S.add(o.crater);part(o.crater,new THREE.RingGeometry(0.42,0.85,28),toon(0x6B4A2E),[0,0.012,0],[1,1,1],[-PI/2,0,0],0);part(o.crater,new THREE.CircleGeometry(0.44,28),toon(0x3A2A1A),[0,0.014,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<8;i++)part(o.crater,SPH,toon(0x7A5A3A),[Math.cos(i*0.8)*0.95,0.04,Math.sin(i*0.8)*0.95],[0.12,0.06,0.1],[0,i,0],0.006);o.crater.visible=false;
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,200);o.mood=k=>o.L.forEach((l,i)=>l.intensity=o.LI[i]*k);
  o.shot=(p,l,fov=34)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#050820 0%,#141A4A 50%,#2C2A6A 85%,#4A3A7A 100%)');r.render(S,o.cam)};return o})();
// meteorite rock
const ROCKM=new THREE.MeshToonMaterial({color:0x4A4440,gradientMap:GM}),ROCK=new THREE.Group();const rk=part(ROCK,new THREE.DodecahedronGeometry(0.3,0),ROCKM,[0,0,0],[1,0.85,0.9],[0.3,0.5,0.1],0.012);
part(ROCK,new THREE.DodecahedronGeometry(0.16,0),ROCKM,[0.18,0.1,0.08],[1,1,1],[1,0.2,0.4],0.008);
const FROST=new THREE.Group();ROCK.add(FROST);for(let i=0;i<16;i++){const a=hash(i*2.3)*PI*2,b=hash(i*4.1)*PI;part(FROST,new THREE.OctahedronGeometry(0.05,0),basic(0xE8F8FF),[Math.cos(a)*Math.sin(b)*0.3,Math.cos(b)*0.26,Math.sin(a)*Math.sin(b)*0.28],[1,1.6,1],[a,b,0],0)}
const GLOW=part(ROCK,SPH,new THREE.MeshBasicMaterial({color:0xFF8A3D,transparent:true,opacity:0.55}),[0,0,0],[0.5,0.5,0.5],[0,0,0],0);
YD.S.add(ROCK);ROCK.visible=false;
function hideStar(){ROCK.visible=false;YD.crater.visible=false;FROST.visible=false;GLOW.visible=false;ROCKM.color.setHex(0x4A4440);YD.mood(0.55)}
// ---------- 2D ----------
function skyStars(t){for(let i=0;i<70;i++){const x=hash(i*3.1)*W,y=hash(i*7.7)*H*0.5;g.fillStyle=`rgba(255,255,255,${0.35+0.35*Math.sin(t*2.5+i)})`;g.beginPath();g.arc(x,y,1.5+hash(i)*3,0,7);g.fill()}}
function streak(x,y,a,len,al,w=6){g.save();g.translate(x,y);g.rotate(a);const gr=g.createLinearGradient(-len,0,0,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,`rgba(255,250,220,${al})`);g.strokeStyle=gr;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(-len,0);g.lineTo(0,0);g.stroke();g.fillStyle=`rgba(255,255,240,${al})`;g.beginPath();g.arc(0,0,w*0.8,0,7);g.fill();g.restore()}
function meteors(t,n=6,top=0,bot=0.45,sp=1){for(let i=0;i<n;i++){const P0=1.1+hash(i*9)*1.3,ph=((t*sp+hash(i*5)*P0)%P0)/P0;if(ph>0.45)continue;const k=ph/0.45;const x0=W*(0.15+0.8*hash(i*2.2)),y0=H*(top+(bot-top)*hash(i*3.3)*0.6);streak(x0-260*k,y0+200*k,2.5,220,Math.sin(PI*k),5)}}
function fireTrail(p,q,t){g.save();const a=Math.atan2(q[1]-p[1],q[0]-p[0]);const len=Math.hypot(q[0]-p[0],q[1]-p[1]);g.translate(q[0],q[1]);g.rotate(a);const gr=g.createLinearGradient(-len,0,0,0);gr.addColorStop(0,'rgba(255,90,40,0)');gr.addColorStop(0.7,'rgba(255,150,60,0.7)');gr.addColorStop(1,'rgba(255,240,180,0.95)');g.fillStyle=gr;g.beginPath();g.moveTo(-len,0);g.lineTo(0,-46-6*Math.sin(t*30));g.arc(0,0,46,-PI/2,PI/2);g.lineTo(-len,0);g.fill();g.restore()}
function gauge(x,y,R,f,lab){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,30,0.9)';g.beginPath();g.arc(0,0,R+24,PI,2*PI);g.lineTo(R+24,40);g.lineTo(-R-24,40);g.closePath();g.fill();g.strokeStyle=YEL;g.lineWidth=6;g.stroke();
  const cols=[GRN,YEL,ORG,RED];for(let i=0;i<4;i++){g.strokeStyle=cols[i];g.lineWidth=26;g.beginPath();g.arc(0,0,R-10,PI+i*PI/4,PI+(i+1)*PI/4);g.stroke()}
  const a=PI+PI*f;g.strokeStyle='#fff';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R*0.85,Math.sin(a)*R*0.85);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,0,16,0,7);g.fill();g.restore();txt(lab,x,y+80,44,{fill:'#fff',sw:10})}
function thermo(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-28,-170,56,250,28);g.fill();g.stroke();g.beginPath();g.arc(0,100,50,0,7);g.fill();g.stroke();g.fillStyle=BLU;g.beginPath();g.arc(0,100,38,0,7);g.fill();rr(-14,-150+200*(1-f),28,250-200*(1-f),14);g.fill();g.restore()}
function snowflake(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.strokeStyle='#E8F8FF';g.lineWidth=5*s;g.lineCap='round';for(let i=0;i<6;i++){g.rotate(PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-26*s);g.moveTo(0,-15*s);g.lineTo(-8*s,-22*s);g.moveTo(0,-15*s);g.lineTo(8*s,-22*s);g.stroke()}g.restore()}
function layers(t,t0){const k=pop(t,t0,0.35);if(k<=0)return;g.save();g.globalAlpha=Math.min(1,k);
  const bands=[['rgba(90,170,255,0.18)',760],['rgba(90,170,255,0.12)',560],['rgba(90,170,255,0.07)',360]];bands.forEach(([c,y])=>{g.fillStyle=c;g.fillRect(0,y,W,200)});
  g.setLineDash([16,12]);g.strokeStyle='rgba(255,255,255,0.6)';g.lineWidth=4;g.beginPath();g.moveTo(0,460);g.lineTo(W,460);g.stroke();g.setLineDash([]);
  txt('BURN-UP ZONE',W*0.27,420,44,{fill:ORG,sw:10});arrow(W*0.88,1000,W*0.88,520,CYAN,18);txt('HIGH',W*0.88,1060,44,{fill:CYAN,sw:10});
  for(let i=0;i<5;i++){const ph=((t*0.9+i*0.21)%1);const x=W*(0.2+0.15*i)+120*ph,y=200+260*ph;streak(x,y,0.9,150,ph<0.85?1:0,5);if(ph>0.6){g.fillStyle=`rgba(255,180,80,${1-ph})`;for(let s=0;s<4;s++){g.beginPath();g.arc(x+20*Math.cos(s*1.7+ph*9),y+20*Math.sin(s*2.1+ph*9),5,0,7);g.fill()}}}g.restore()}
// ---------- staging ----------
const O0=[0.7,2.0,10.2],O1=[0.5,2.0,9.2],OL=[0.1,2.9,0];
function openShot(tt){hideStar();putGuy(YD.S,0,0,0.6,-0.15);const pt=Math.sin(tt*2.2);
  P(tt,{expr:tt<1.4?'excited':'happy',mouth:'grin',headPitch:-0.45,lookY:0.9,reachR:[-0.55,2.75,0.55],poleR:[-1,0,0],curlR:0.15,armL:[0.45+0.05*pt,0.1],bendL:0.9,jump:0.01*Math.sin(tt*3)});
  YD.bulbs.forEach((b,i)=>b.visible=Math.sin(tt*3+i)>-0.6);YD.shot(mix(O0,O1,ease(seg(tt,0,CU.c1))),OL);skyStars(tt);meteors(tt,7,0.02,0.4)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();hideStar();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT IF A',W/2,560,80,{sw:16});txt('SHOOTING STAR',W/2,670,108,{fill:YEL,sw:22});txt('LANDED IN',W/2,790,80,{fill:'#fff',sw:16});txt('YOUR BACKYARD?!',W/2,900,92,{fill:CYAN,sw:18});g.restore();
    comic('WOW!',W*0.78,1120,90,t,0.8,{life:1.0,rot:0.1,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(YD.S,-1.9,0,0.4,0.5);
    P(t,{...SIT,expr:u<2?'happy':'thinking',mouth:u<2?'grin':'smile',headPitch:-0.5,lookY:1,armL:[0.4,-0.2],bendL:1.4,armR:[0.4,-0.2],bendR:1.4,curlL:0.6,curlR:0.6});YD.chair.position.y=-0.0;
    YD.shot(mix([0.8,1.1,5.4],[0.5,1.1,4.9],ease(seg(u,0,4))),[-1.9,2.5,-1.8],44);skyStars(t);flash(t,CU.c1,0.15);layers(t,CU.c1+0.1);
    pill('GEMINIDS = MOSTLY DUST',W/2,250,62,PUR,'#fff',t,CU.c1+0.2,CU.c2);comic('PFFT',W*0.3,620,64,t,CU.c1+2.5,{life:0.5,fill:ORG});comic('FZZT',W*0.62,560,64,t,CU.c1+3.0,{life:0.5,fill:ORG})}
  else if(t<CU.c3){const u=t-CU.c2;putGuy(YD.S,0,0,0.6,-0.15);ROCK.visible=true;GLOW.visible=true;const k=u/1.45;ROCK.position.set(lerp(-6,-0.8,k),lerp(14,4.6,k),lerp(-10,-4.5,k));ROCK.rotation.set(t*3,t*2,0);
    P(t,{expr:'shocked',wide:true,mouth:'o',mouthSize:1.3,headPitch:-0.35,lookY:0.8,look:-0.6,armL:[1.0,0.3],bendL:1.3,armR:[1.0,0.3],bendR:1.3,curlL:0,curlR:0,tilt:-0.05});
    YD.mood(0.55+0.35*Math.abs(Math.sin(t*12)));const zz=zp(t,CU.c2+0.1,0.3,0.1);YD.shot([0.8*zz,1.5,6.8*zz],[-1.0,3.4,-2],40);skyStars(t);
    const q=proj(ROCK.position,YD.cam);fireTrail([q[0]-420,q[1]-260],q,t);flash(t,CU.c2,0.2);pill('BUT A BIG ROCK?',W/2,280,80,RED,'#fff',t,CU.c2,CU.c3);comic('UH OH',W*0.7,1120,90,t,CU.c2+0.4,{life:1.0,rot:0.1,fill:RED})}
  else if(t<CU.c4){const u=t-CU.c3;const k=ease(seg(u,0,2.4));const land=u>2.45;ROCK.visible=true;GLOW.visible=u<1.4;GLOW.material.opacity=0.55*(1-seg(u,0,1.4));
    ROCKM.color.setRGB(lerp(1.0,0.29,seg(u,0,1.6)),lerp(0.45,0.27,seg(u,0,1.6)),lerp(0.2,0.25,seg(u,0,1.6)));
    ROCK.position.set(lerp(-0.6,1.3,k),land?0.22:lerp(9,0.22,Math.pow(seg(u,0,2.45),1.4)),lerp(-4,0.6,k));ROCK.rotation.set(t*(land?0:2),t*(land?0:1.5),0);YD.crater.visible=land;
    putGuy(YD.S,-0.45,0,1.1,0.45);const duck=u>1.9;P(t,{expr:duck?'scared':'shocked',wide:true,mouth:'o',mouthSize:duck?0.8:1.1,reachR:duck?[-0.3,2.35,0.45]:undefined,poleR:[-1,0,0],reachL:duck?[0.3,2.35,0.45]:undefined,poleL:[1,0,0],armL:[0.9,0.2],armR:[0.9,0.2],bendL:1.2,bendR:1.2,headPitch:duck?0.3:-0.3,lookY:duck?-0.3:0.8,jump:land?0.06*Math.max(0,1-(u-2.45)*4):0});
    const[sx,sy]=shake(t,CU.c3+2.45,0.35,0.12);YD.shot([0.45+sx,2.5+sy,9.6],[0.45,2.0,0],36);skyStars(t);flash(t,CU.c3,0.12);
    gauge(W/2,560,190,1-ease(seg(u,0.2,2.0)),u<1.0?'TENS OF THOUSANDS MPH':u<2.0?'SLOWING DOWN...':'FALLING-ROCK SPEED');pill('AIR BRAKES',W/2,240,70,CYAN,'#111',t,CU.c3,CU.c3+2.3);
    if(land){const q=proj(V(1.3,0.3,0.6),YD.cam);comic('THUD!',q[0],q[1]-160,110,t,CU.c3+2.45,{life:0.6,rot:-0.08,fill:YEL})}}
  else if(t<CU.c5){const u=t-CU.c4;YD.crater.visible=true;putGuy(YD.S,0.9,0,1.5,-0.35);const hold=[0.0,1.42,0.8];
    ROCK.visible=true;holder.updateMatrixWorld(true);const rw=guy.up.localToWorld(V(...hold));ROCK.position.copy(rw);ROCK.rotation.set(0.2,u*0.4,0);FROST.visible=u>0.9;FROST.scale.setScalar(backOut(seg(u,0.9,1.3)));
    const shiv=u>1.0?0.03*Math.sin(t*40):0;P(t,{expr:u<0.8?'shocked':u<2.0?'excited':'happy',wide:u<0.8,mouth:u<0.8?'o':'grin',reachR:[hold[0]-0.3,hold[1],hold[2]],poleR:[-1,-0.5,0],reachL:[hold[0]+0.3,hold[1],hold[2]],poleL:[1,-0.5,0],curlL:0.5,curlR:0.5,headPitch:0.12,lookY:-0.5,tilt:shiv});
    YD.shot(mix([1.9,2.3,7.4],[1.7,2.2,6.6],ease(seg(u,0,3))),[0.9,1.9,1.2]);skyStars(t);flash(t,CU.c4,0.15);
    pill("IT'S COLD!",W/2,250,84,BLU,'#fff',t,CU.c4,CU.c4+1.0);pill('SOME HAD FROST ON THEM',W/2,250,62,CYAN,'#111',t,CU.c4+1.0,CU.c5);
    thermo(W*0.82,700,1.0*pop(t,CU.c4+0.2),1-ease(seg(u,0.2,1.0)));if(u>0.9)for(let i=0;i<6;i++)snowflake(W*(0.12+0.15*i),600+80*Math.sin(t*2+i)+((t*90+i*120)%300),1.2,t+i);
    comic('BRRR!',W*0.24,1060,90,t,CU.c4+1.1,{life:1.0,rot:-0.1,fill:CYAN})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
