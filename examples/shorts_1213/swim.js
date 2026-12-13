// ===== Could you swim through the Florida Keys, like in GTA 6? (pop culture + GTA 6) =====
const TT=17.75;
const CU={c1:3.45,c2:6.95,c3:10.75,c4:13.85,c5:16.05};
guy.outfit({snapback:1,shades:1,capColor:0xFF3DA6});
const KS=scene('keys');KS.car.c.visible=false;
const KL=KS.S.children.filter(c=>c.isLight);const KLI=KL.map(l=>l.intensity);
function mood(k){KL.forEach((l,i)=>l.intensity=KLI[i]*k)}
// waves (white streaks around the swimmer)
const WAKE=new THREE.Group();KS.S.add(WAKE);for(let i=0;i<14;i++){const m=part(WAKE,new THREE.TorusGeometry(0.3+0.05*i,0.025,6,24,PI),basic(0xFFFFFF),[0,0.03,0],[1,1,1],[-PI/2,0,0],0);m.userData.k=i}
// support boat
const BOAT=new THREE.Group();KS.S.add(BOAT);part(BOAT,new THREE.BoxGeometry(3.2,0.7,1.3),toon(0xF4F4F8),[0,0.2,0],[1,1,1],[0,0,0],0.04);part(BOAT,new THREE.BoxGeometry(3.24,0.14,1.34),toon(0x3B6FD9),[0,0.5,0],[1,1,1],[0,0,0],0.01);
part(BOAT,new THREE.BoxGeometry(1.2,0.8,1.0),toon(0xF4F4F8),[-0.4,0.95,0],[1,1,1],[0,0,0],0.03);part(BOAT,new THREE.BoxGeometry(1.22,0.3,1.02),basic(0x6FD3FF),[-0.4,1.05,0],[1,1,1],[0,0,0],0);part(BOAT,cap(0.03,1.2),toon(0x888899),[0.3,1.6,0]);
const BLAMP=part(BOAT,SPH,basic(0xFFF2A0),[0.3,2.2,0],[0.12,0.12,0.12],[0,0,0],0);BOAT.visible=false;
// jellyfish
const JM=new THREE.MeshToonMaterial({color:0xFF8FD8,transparent:true,opacity:0.8,gradientMap:GM}),JT=new THREE.MeshToonMaterial({color:0xFFB8E8,transparent:true,opacity:0.7,gradientMap:GM});
const JELL=[];for(let i=0;i<6;i++){const j=new THREE.Group();part(j,new THREE.SphereGeometry(1,20,10,0,PI*2,0,PI/2),JM,[0,0,0],[0.42,0.34,0.42],[0,0,0],0.012);part(j,SPH,basic(0xFF4FB8),[0,0.12,0],[0.18,0.12,0.18],[0,0,0],0);for(let k=0;k<5;k++)part(j,cap(0.025,0.7),JT,[Math.cos(k*1.26)*0.22,-0.35,Math.sin(k*1.26)*0.22],[1,1,1],[0.15*Math.sin(k),0,0.15*Math.cos(k)],0);KS.S.add(j);j.visible=false;JELL.push(j)}
function hideSwim(){BOAT.visible=false;JELL.forEach(j=>j.visible=false);WAKE.visible=false}
// ---------- swimmer ----------
function swim(t,x,z,o={}){putGuy(KS.S,x,0.08,z,0);holder.rotation.set(o.rx??1.3,0,-PI/2);const w=o.w??5.2,th=t*w;
  P(t,{expr:o.expr||'determined',mouth:o.mouth||'teeth',teethGap:0.3,wide:o.wide,armR:[0.22,th%(2*PI)],armL:[0.22,(th+PI)%(2*PI)],bendL:0.45,bendR:0.45,curlL:0.2,curlR:0.2,legL:[0.25*Math.sin(t*13),0.25,0],legR:[-0.25*Math.sin(t*13),0.25,0],headYaw:-1.2+0.15*Math.sin(th),headPitch:-0.25,...(o.extra||{})});
  WAKE.visible=true;WAKE.position.set(x+1.9,0,z);WAKE.children.forEach(m=>{const f=((t*1.4+m.userData.k/14)%1);m.scale.setScalar(1+f*2.2);m.material.opacity=1;m.visible=f<0.85;m.position.x=-f*1.6})}
// ---------- 2D ----------
const MAPC=[[640,470],[590,560],[530,640],[455,700],[375,745],[300,775],[230,790]];
function mapPanel(t,t0,f){const k=pop(t,t0,0.35);if(k<=0)return;g.save();g.translate(W/2,520);g.scale(k,k);g.translate(-W/2,-520);
  panel(W/2,520,940,700,'rgba(14,60,90,0.95)',CYAN,40);
  // original stylized peninsula
  g.fillStyle='#F2C97A';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(420,190);g.lineTo(760,190);g.lineTo(760,330);g.quadraticCurveTo(745,420,690,455);g.quadraticCurveTo(620,470,600,420);g.quadraticCurveTo(560,330,470,300);g.quadraticCurveTo(420,260,420,190);g.closePath();g.fill();g.stroke();
  g.fillStyle='#5BE37A';g.beginPath();g.arc(560,280,26,0,7);g.fill();
  // keys chain
  MAPC.forEach(([x,y],i)=>{g.fillStyle='#F2C97A';g.beginPath();g.ellipse(x,y,26-i*1.5,14,-0.5,0,7);g.fill();g.stroke()});
  // swim path
  g.save();g.setLineDash([18,14]);g.strokeStyle=YEL;g.lineWidth=10;g.beginPath();const n=MAPC.length-1,pf=f*n;for(let i=0;i<=Math.floor(pf);i++){const [x,y]=MAPC[i];i?g.lineTo(x,y+30):g.moveTo(x,y+30)}const i0=Math.min(n-1,Math.floor(pf)),fr=pf-i0;const px=lerp(MAPC[i0][0],MAPC[i0+1][0],fr),py=lerp(MAPC[i0][1],MAPC[i0+1][1],fr)+30;g.lineTo(px,py);g.stroke();g.restore();
  g.fillStyle=PINK;g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(px,py,24,0,7);g.fill();g.stroke();txt('YOU',px,py-50,40,{fill:'#fff',sw:10});
  txt(Math.round(f*113)+' MILES',W*0.68,780,82,{fill:YEL,sw:16});txt('THE REAL KEYS',W*0.3,250,40,{fill:'#fff',sw:10});g.restore()}
function routeCard(t,t0){const k=pop(t,t0,0.35);if(k<=0)return;g.save();g.translate(W/2,470);g.scale(k,k);panel(0,0,900,330,'rgba(8,10,30,0.92)',YEL,40);
  txt('CUBA',-300,-70,70,{fill:'#fff',sw:12});txt('KEY WEST',230,-70,70,{fill:'#fff',sw:12});const f=ease(seg(t,t0+0.3,t0+1.6));arrow(-180,-70,lerp(-180,90,f),-70,CYAN,22);
  txt(Math.round(110*f)+' MILES',0,50,110,{fill:YEL,sw:20});txt('RECORD SWIM · 2013',0,130,40,{fill:CYAN,sw:8});g.restore()}
function hourClock(x,y,R,h){g.save();g.translate(x,y);g.fillStyle='#FFF8E8';g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();for(let i=0;i<12;i++){const a=i/12*2*PI;g.lineWidth=8;g.beginPath();g.moveTo(Math.sin(a)*R*0.8,-Math.cos(a)*R*0.8);g.lineTo(Math.sin(a)*R*0.92,-Math.cos(a)*R*0.92);g.stroke()}
  const ah=h/12*2*PI,am=h*2*PI;g.lineCap='round';g.lineWidth=14;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(ah)*R*0.5,-Math.cos(ah)*R*0.5);g.stroke();g.strokeStyle=RED;g.lineWidth=9;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(am)*R*0.75,-Math.cos(am)*R*0.75);g.stroke();g.fillStyle='#111';g.beginPath();g.arc(0,0,14,0,7);g.fill();g.restore()}
function moon(x,y,R){g.save();g.fillStyle='#FFF6C8';g.beginPath();g.arc(x,y,R,0,7);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(x+R*0.45,y-R*0.2,R*0.85,0,7);g.fill();g.restore()}
function nightStars(t){for(let i=0;i<40;i++){const x=hash(i*3.1)*W,y=hash(i*7.7)*H*0.4;g.fillStyle=`rgba(255,255,255,${0.4+0.4*Math.sin(t*3+i)})`;g.beginPath();g.arc(x,y,2+hash(i)*3,0,7);g.fill()}}
// ---------- staging ----------
function openShot(tt){hideSwim();mood(1);setBG('sunset');const x=0.5*tt;swim(tt,x,6.5,{expr:tt<1.4?'happy':'determined',mouth:tt<1.4?'grin':'teeth'});KS.shot([x+1.4,2.1,13.2],[x+1.4,1.25,6.5]);const hz=proj(V(x+1.4,0,-150),KS.cam)[1];g.save();g.beginPath();g.rect(0,0,W,hz);g.clip();sunDisk(W*0.72,hz-20,120);g.restore()}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();hideSwim();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);mood(1);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('COULD YOU SWIM',W/2,210,92,{sw:18});txt('THROUGH THE',W/2,320,80,{fill:'#fff',sw:16});txt('FLORIDA KEYS?!',W/2,450,118,{fill:YEL,sw:24});g.restore();
    pill('LIKE IN GTA 6',W/2,590,56,PINK,'#fff',t,1.9,CU.c1);comic('SPLASH',W*0.25,1150,80,t,0.3,{life:0.8,rot:-0.1,fill:CYAN})}
  else if(t<CU.c2){const u=t-CU.c1;setBG('day');const x=1.5+0.5*u;swim(t,x,8,{expr:'happy',mouth:'grin'});KS.shot([x+1.4,3.2,15.2],[x+1.4,1.35,8]);flash(t,CU.c1,0.15);
    mapPanel(t,CU.c1+0.05,ease(seg(u,0.4,3.0)));comic('113 MILES?!',W*0.5,1040,80,t,CU.c1+3.0,{life:0.6,fill:RED})}
  else if(t<CU.c3){const u=t-CU.c2;mood(0.45);setBG('night');const x=3+0.6*u;swim(t,x,9,{expr:'determined',mouth:'teeth'});BOAT.visible=true;BOAT.position.set(x+0.6,0,5.6);BOAT.rotation.z=0.03*Math.sin(t*2);BLAMP.visible=Math.sin(t*6)>0;
    KS.shot(mix([x+4.5,2.6,17.5],[x+3.6,2.3,16.5],ease(seg(u,0,3.8))),[x+1.1,0.9,8.5]);nightStars(t);moon(W*0.2,300,60);flash(t,CU.c2,0.15);
    routeCard(t,CU.c2+0.1);comic('RECORD!',W*0.74,780,84,t,CU.c2+1.9,{life:0.9,rot:0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;const h=ease(seg(u,0.1,2.8))*53;const day=0.5+0.5*Math.cos(h/24*2*PI);mood(0.45+0.55*day);
    setBG(`linear-gradient(rgb(${Math.round(lerp(8,79,day))},${Math.round(lerp(10,184,day))},${Math.round(lerp(36,255,day))}),rgb(${Math.round(lerp(74,233,day))},${Math.round(lerp(31,247,day))},${Math.round(lerp(110,255,day))}))`);
    const tired=seg(u,1.2,2.6);const x=6+0.3*u;swim(t,x,7,{w:lerp(5.2,2.8,tired),expr:tired<0.5?'determined':'sleepy',mouth:tired<0.5?'teeth':'o',extra:{mouthSize:0.5}});
    KS.shot([x+1.4,1.9,14.2],[x+1.4,1.0,7]);if(day<0.5)nightStars(t);flash(t,CU.c3,0.15);
    hourClock(W/2,560,190*pop(t,CU.c3+0.05),h);txt('HOUR '+Math.round(h),W/2,830,92,{fill:YEL,sw:18});pill('NONSTOP!',W/2,250,74,RED,'#fff',t,CU.c3+1.7,CU.c4);
    comic('*YAWN*',W*0.76,1080,62,t,CU.c3+2.2,{life:0.8,rot:0.08,fill:CYAN})}
  else if(t<CU.c5){const u=t-CU.c4;setBG('day');const dz=0.5*Math.sin(u*5);const x=8+0.25*u;swim(t,x,7+dz,{w:7,expr:'panic',mouth:'o',wide:true,extra:{mouthSize:1.1}});
    JELL.forEach((j,i)=>{j.visible=true;const a=i/6*2*PI+u*0.4;j.position.set(x+1.1+Math.cos(a)*(2.0+0.3*(i%2)),0.08+0.08*Math.sin(t*3+i),7+Math.sin(a)*1.7);j.scale.setScalar(0.9+0.08*Math.sin(t*4+i))});
    const[sx,sy]=shake(t,CU.c4+0.9,0.3,0.08);KS.shot([x+1.1+sx,4.6+sy,15.5],[x+1.3,0.45,7]);flash(t,CU.c4,0.15);
    pill('JELLYFISH EVERYWHERE',W/2,280,64,PINK,'#fff',t,CU.c4,CU.c5);comic('ZAP!',W*0.26,700,100,t,CU.c4+0.9,{life:0.5,rot:-0.12,fill:YEL});comic('NOPE!',W*0.74,760,96,t,CU.c4+1.4,{life:0.6,rot:0.12,fill:RED})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
