// ===== Cold long-form library (16:9): "How cold can a human actually survive?" =====
const ICE='#9FE3FF',FROST='#E8F7FF',COLDB='#2E86DE',HOT='#FF5A3D';
BGS.ice='radial-gradient(circle at 50% 45%,#2C7FB8,#071C3A 75%)';BGS.frost='linear-gradient(#BFE6FF,#E8F7FF 60%,#FFFFFF)';BGS.aurora='linear-gradient(#020414 0%,#0B1A3A 40%,#14506A 70%,#1E7A6A 100%)';BGS.warm='radial-gradient(circle at 50% 45%,#C2551F,#3A1206 75%)';BGS.snowday='linear-gradient(#8EC9F0,#CFE9FB 60%,#F2FAFF)';BGS.storm='linear-gradient(#5A6A80,#9AA8B8 60%,#D8E0E8)';
// ---------- snow-flake points shared by both scenes ----------
function makeSnow(S,n=900,R=26){const geo=new THREE.BufferGeometry();const pos=new Float32Array(n*3);geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const mat=new THREE.PointsMaterial({color:0xffffff,size:0.07,transparent:true,opacity:0.9,depthWrite:false});const P=new THREE.Points(geo,mat);P.frustumCulled=false;S.add(P);
  const seed=[];for(let i=0;i<n;i++)seed.push([(hash(i*1.3)-0.5)*R*2,hash(i*2.7)*10,(hash(i*3.9)-0.5)*R*2,0.6+hash(i*5.1)*0.8]);
  return {P,set(t,amt=1,wind=0,cx=0,cz=0){const m=Math.floor(n*clamp(amt));for(let i=0;i<n;i++){const s=seed[i];const y=((s[1]-t*s[3]*(1+wind*1.5))%10+10)%10;pos[i*3]=cx+s[0]+Math.sin(t*0.8+i)*0.3+wind*((t*3+s[1])%6-3);pos[i*3+1]=i<m?y:-50;pos[i*3+2]=cz+s[2]}geo.attributes.position.needsUpdate=true;mat.size=0.05+0.04*wind}}}
function snowTree(parent,x,z,s=1){const t=new THREE.Group();t.position.set(x,0,z);t.scale.setScalar(s);parent.add(t);part(t,cap(0.16,1.2),toon(0x6B4A2E),[0,0.6,0]);
  for(let k=0;k<3;k++){part(t,new THREE.ConeGeometry(1.25-k*0.3,1.6,9),toon([0x2F6A55,0x377A62,0x3F8A70][k]),[0,1.4+k*0.85,0],[1,1,1],[0,hash(x*3+z+k),0],0.012);part(t,new THREE.ConeGeometry(0.95-k*0.28,0.7,9),toon(0xF4FAFF),[0,1.85+k*0.85,0],[1,1,1],[0,hash(x+k),0],0)}return t}
// ---------- the snow valley: frozen lake w/ ice hole, cabin, flag pole, trees ----------
BUILD.snow=()=>{const S=new THREE.Scene();const L=[];{const h=new THREE.HemisphereLight(0xffffff,0x8899aa,1.5),d=new THREE.DirectionalLight(0xffffff,2.2);d.position.set(-2,4,5);S.add(h,d);L.push(h,d)}
  S.fog=new THREE.Fog(0xDDEEFF,22,80);const o={S,L};
  part(S,new THREE.PlaneGeometry(300,300),toon(0xEEF5FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<80;i++){const x=(hash(i*3)-0.5)*70,z=(hash(i*7)-0.5)*60;if(Math.hypot(x-6,z)<6.5)continue;part(S,SPH,toon(0xF8FBFF),[x,0,z],[0.8+hash(i)*1.4,0.25+hash(i*2)*0.3,0.8+hash(i*5)*1.2],[0,0,0],0)}
  // frozen lake centred (6,0,0) r=5.5, hole at (6,0,0.8)
  const lake=new THREE.Group();lake.position.set(6,0,0);S.add(lake);part(lake,new THREE.CircleGeometry(5.5,48),toon(0xA8DDF5),[0,0.012,0],[1,1,1],[-PI/2,0,0],0);
  for(let k=0;k<8;k++)part(lake,new THREE.PlaneGeometry(2.4+hash(k)*2,0.025),basic(0xFFFFFF),[(hash(k*3)-0.5)*6,0.016,(hash(k*5)-0.5)*6],[1,1,1],[-PI/2,0,hash(k*7)*3],0);
  o.hole=new THREE.Group();o.hole.position.set(0,0,0.8);lake.add(o.hole);part(o.hole,new THREE.CircleGeometry(0.95,32),toon(0x163E66),[0,0.02,0],[1,1,1],[-PI/2,0,0],0);
  for(let k=0;k<12;k++){const a=k/12*PI*2;part(o.hole,new THREE.BoxGeometry(0.34,0.08,0.24),toon(0xD8F2FF),[Math.cos(a)*1.02,0.04,Math.sin(a)*1.02],[1,1,1],[0,-a,0],0.006)}
  o.ripple=part(o.hole,new THREE.RingGeometry(0.4,0.48,32),basic(0x9FE3FF,{transparent:true,opacity:0.6}),[0,0.025,0],[1,1,1],[-PI/2,0,0],0);
  // cabin (-6,0,-7)
  const cab=new THREE.Group();cab.position.set(-6,0,-7.5);S.add(cab);part(cab,new THREE.BoxGeometry(4,2.4,3),toon(0x8A5232),[0,1.2,0],[1,1,1],[0,0,0],0.02);const roof=toon(0xF4FAFF);
  for(const s of [-1,1])part(cab,new THREE.BoxGeometry(4.4,0.2,2.0),roof,[0,2.95,s*0.78],[1,1,1],[s*0.62,0,0],0.01);part(cab,new THREE.BoxGeometry(0.5,1.2,0.5),toon(0x6A4A3A),[1.2,3.4,0],[1,1,1],[0,0,0],0.01);
  for(const x of [-1.1,1.1])part(cab,new THREE.PlaneGeometry(0.8,0.7),basic(0xFFC861),[x,1.4,1.51],[1,1,1],[0,0,0],0);part(cab,new THREE.PlaneGeometry(0.8,1.6),toon(0x4A2A1A),[0,0.8,1.51],[1,1,1],[0,0,0],0);
  o.smoke=[];for(let k=0;k<6;k++){o.smoke.push(part(cab,SPH,new THREE.MeshBasicMaterial({color:0xDDDDDD,transparent:true,opacity:0.6}),[1.2,4,0],[0.25,0.25,0.25],[0,0,0],0))}
  // metal flag pole (-2.6,0,-2.2)
  o.pole=new THREE.Group();o.pole.position.set(-2.6,0,-2.2);S.add(o.pole);part(o.pole,new THREE.CylinderGeometry(0.07,0.07,4.2,14),toon(0xC9D2DC),[0,2.1,0],[1,1,1],[0,0,0],0.006);part(o.pole,SPH,toon(0xFFD23F),[0,4.25,0],[0.13,0.13,0.13],[0,0,0],0.004);
  // trees (keep x -5..12, z -5..6 clear)
  for(let i=0;i<120;i++){const x=(hash(i*2.3)-0.5)*90,z=-9-hash(i*3.7)*34;snowTree(S,x,z,1.2+hash(i*5)*1.0)}
  for(let i=0;i<50;i++){const x=(hash(i*6.1)-0.5)*90,z=-8+hash(i*1.9)*40;if(x>-9&&x<15&&z<14)continue;snowTree(S,x,z,1.2+hash(i*2)*0.8)}
  o.snow=makeSnow(S);o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,300);
  o.mood=m=>{const f=m==='night'?0.55:m==='storm'?0.8:m==='dusk'?0.85:1;L[0].intensity=1.5*f;L[1].intensity=2.2*f;S.fog.color.set(m==='night'?0x1C2A50:m==='storm'?0xB8C4D0:m==='dusk'?0xE8B8A0:0xDDEEFF);S.fog.near=m==='storm'?6:22;S.fog.far=m==='storm'?34:80;setBG(m==='night'?'night':m==='storm'?'storm':m==='dusk'?'sunset':'snowday')};
  o.shot=(p,l,m='day',t=0,amt=0.6,wind=0)=>{o.mood(m);o.snow.set(t,amt,wind,p[0],p[2]);o.smoke.forEach((s,k)=>{const q=((t*0.35+k/6)%1);s.position.set(1.2+q*0.8,3.9+q*2.4,0);s.scale.setScalar(0.2+q*0.5);s.material.opacity=0.6*(1-q)});o.ripple.scale.setScalar(1+((t*0.8)%1)*0.9);o.ripple.material.opacity=0.6*(1-((t*0.8)%1));o.cam.position.set(...p);o.cam.lookAt(...l);r.render(o.S,o.cam)};return o};
// ---------- the polar plateau: station on stilts, ceremonial pole, sauna hut ----------
BUILD.polar=()=>{const S=new THREE.Scene();const L=[];{const h=new THREE.HemisphereLight(0xCFE0FF,0x6677aa,1.3),d=new THREE.DirectionalLight(0xffffff,1.8);d.position.set(-2,4,5);S.add(h,d);L.push(h,d)}
  S.fog=new THREE.Fog(0x1A2A50,30,120);const o={S,L};
  part(S,new THREE.PlaneGeometry(400,400),toon(0xDCE8FA),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<60;i++)part(S,SPH,toon(0xE8F0FF),[(hash(i*3)-0.5)*90,0,(hash(i*7)-0.5)*90],[1.5+hash(i)*2,0.18,0.7+hash(i*2)*0.6],[0,hash(i*9)*3,0],0);
  // station (0,0,-14)
  const st=new THREE.Group();st.position.set(2,0,-16);S.add(st);for(const x of [-5,-1.7,1.7,5])for(const z of [-1.4,1.4])part(st,new THREE.BoxGeometry(0.3,2.2,0.3),toon(0x5A6270),[x,1.1,z],[1,1,1],[0,0,0],0.006);
  part(st,new THREE.BoxGeometry(11,2.6,3.4),toon(0x8A93A3),[0,3.5,0],[1,1,1],[0,0,0],0.03);for(let k=0;k<7;k++)part(st,new THREE.PlaneGeometry(0.9,0.6),basic(0xFFD27F),[-4.5+k*1.5,3.6,1.71],[1,1,1],[0,0,0],0);
  part(st,new THREE.CylinderGeometry(0.06,0.06,3,8),toon(0x444A55),[4.5,6.3,0],[1,1,1],[0,0,0],0);part(st,SPH,toon(0xFF4A4A),[4.5,7.8,0],[0.15,0.15,0.15],[0,0,0],0);
  // ceremonial pole w/ mirror ball (0,0,0) + flags ring
  o.cpole=new THREE.Group();S.add(o.cpole);for(let k=0;k<10;k++)part(o.cpole,new THREE.CylinderGeometry(0.09,0.09,0.15,14),toon(k%2?0xD03A3A:0xF4F4F8),[0,0.075+k*0.15,0],[1,1,1],[0,0,0],0);
  part(o.cpole,SPH,toon(0xDDE6F0),[0,1.75,0],[0.28,0.28,0.28],[0,0,0],0);
  const fc=[0xD03A3A,0x2E6FD0,0xE8B83A,0x3A8E50,0xF4F4F8,0x8A3DD0,0xFF8A1F,0x2EA5A5];for(let k=0;k<8;k++){const a=k/8*PI*2;const f=new THREE.Group();f.position.set(Math.cos(a)*2.6,0,Math.sin(a)*2.6-0.3);o.cpole.add(f);part(f,new THREE.CylinderGeometry(0.03,0.03,2.6,8),toon(0x888C96),[0,1.3,0],[1,1,1],[0,0,0],0);part(f,new THREE.PlaneGeometry(0.7,0.45),new THREE.MeshToonMaterial({color:fc[k],gradientMap:GM,side:THREE.DoubleSide}),[0.36,2.3,0],[1,1,1],[0,0,0],0)}
  // sauna hut (-7,0,-3)
  const sa=new THREE.Group();sa.position.set(-7,0,-3.5);S.add(sa);o.sauna=sa;part(sa,new THREE.BoxGeometry(2.6,2.3,2.2),toon(0xB07A4A),[0,1.15,0],[1,1,1],[0,0,0],0.02);part(sa,new THREE.BoxGeometry(2.9,0.25,2.5),toon(0xF4FAFF),[0,2.4,0],[1,1,1],[0,0,0],0.01);part(sa,new THREE.PlaneGeometry(0.8,1.7),toon(0x5A3420),[0.6,0.85,1.11],[1,1,1],[0,0,0],0);part(sa,new THREE.PlaneGeometry(0.5,0.4),basic(0xFF9A4A),[-0.6,1.5,1.11],[1,1,1],[0,0,0],0);
  o.steam=[];for(let k=0;k<6;k++)o.steam.push(part(sa,SPH,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.6}),[0.6,1.8,1.3],[0.2,0.2,0.2],[0,0,0],0));
  o.snow=makeSnow(S,700,30);o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,400);
  o.shot=(p,l,t=0,amt=0.3,wind=0.5,bgk='aurora')=>{setBG(bgk);o.snow.set(t,amt,wind,p[0],p[2]);o.steam.forEach((s,k)=>{const q=((t*0.6+k/6)%1);s.position.set(0.6+q*0.6,1.8+q*1.6,1.3+q*0.6);s.scale.setScalar(0.15+q*0.45);s.material.opacity=0.6*(1-q)});o.cam.position.set(...p);o.cam.lookAt(...l);r.render(o.S,o.cam)};return o};
// ---------- guy helpers ----------
const COLDF=(t,o={})=>({...guy.life(t),...shiverPose(t),expr:'scared',teethGap:0.6+0.4*Math.sin(t*40),mouth:'teeth',...o});
function P(t,expr,o={}){return {...idle(t),...guy.life(t),expr,...o}}
function swimPose(t,o={}){const s=Math.sin(t*5);return {...guy.life(t),armL:[1.6+0.4*s,0.9],armR:[1.6-0.4*s,-0.9],bendL:0.5,bendR:0.5,curlL:0,curlR:0,expr:'panic',mouth:'o',mouthSize:0.9,...o}}
// ---------- persistent HUD: temperature readout + chapter pips ----------
const TEMPS=[[0,20],[21.06,20],[22.3,10],[58.69,10],[59.9,0],[89.53,0],[90.6,-10],[119.53,-10],[120.7,-20],[146.31,-20],[147.4,-40],[164.5,-40],[165.8,-68],[173.01,-68],[174.3,-89.2],[202.03,-89.2],[203.0,0]];
function tempAt(tg){if(!TEMPS.length)return 20;for(let i=1;i<TEMPS.length;i++)if(tg<TEMPS[i][0]){const [a,va]=TEMPS[i-1],[b,vb]=TEMPS[i];return lerp(va,vb,ease(seg(tg,a,b)))}return TEMPS[TEMPS.length-1][1]}
function hud(tg,show=1){if(!show)return;if(tg>STARTS[8])return;const c=tempAt(tg),f=c*9/5+32;const x=W-250,y=74;const col=c<-30?'#B07CFF':c<0?CYAN:c<15?'#7FD3FF':YEL;
  g.save();g.fillStyle='rgba(8,16,36,0.8)';rr(x-190,y-46,380,92,46);g.fill();g.strokeStyle=col;g.lineWidth=5;g.stroke();g.restore();
  // mini thermometer
  g.save();g.translate(x-150,y+2);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=4;rr(-8,-32,16,48,8);g.fill();g.stroke();g.beginPath();g.arc(0,22,13,0,7);g.fill();g.stroke();g.fillStyle=col;g.beginPath();g.arc(0,22,9,0,7);g.fill();const hh=clamp((c+90)/110)*40;g.fillRect(-4,18-hh,8,hh);g.restore();
  txt((c>0?'+':c<0?'−':'')+Math.abs(Math.round(c))+'°C',x-10,y-8,48,{fill:col,sw:10});txt((f<0?'−':'')+Math.abs(Math.round(f))+'°F',x+122,y-8,30,{fill:'#fff',sw:7});txt('OUTSIDE',x+122,y+24,18,{stroke:0,fill:'#BFE6FF'});
  for(let i=1;i<9;i++){const px=x-150+i*36,py=y+64,on=tg>=STARTS[i];g.fillStyle=on?CYAN:'rgba(255,255,255,0.3)';g.beginPath();g.arc(px,py,9,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=3;g.stroke()}}
// frost creeping in from the screen edges (k 0..1)
function frostEdge(k,t=0){if(k<=0)return;g.save();const gr=g.createRadialGradient(W/2,H/2,H*lerp(0.75,0.35,k),W/2,H/2,H*1.0);gr.addColorStop(0,'rgba(220,245,255,0)');gr.addColorStop(1,`rgba(220,245,255,${0.85*k})`);g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.strokeStyle=`rgba(255,255,255,${0.7*k})`;g.lineWidth=3;for(let i=0;i<40;i++){const side=i%4;const u=hash(i*3.3);let x0=side===0?u*W:side===1?W:side===2?u*W:0,y0=side===0?0:side===1?u*H:side===2?H:u*H;const ang=Math.atan2(H/2-y0,W/2-x0)+(hash(i*7)-0.5)*0.8,len=(60+hash(i*5)*160)*k;
    g.beginPath();g.moveTo(x0,y0);const x1=x0+Math.cos(ang)*len,y1=y0+Math.sin(ang)*len;g.lineTo(x1,y1);for(const s of [-1,1]){g.moveTo(x0+Math.cos(ang)*len*0.5,y0+Math.sin(ang)*len*0.5);g.lineTo(x0+Math.cos(ang+s*0.6)*len*0.8,y0+Math.sin(ang+s*0.6)*len*0.8)}g.stroke()}g.restore()}
function snow2D(t,n=60,wind=0,a=1){g.save();g.globalAlpha=a;g.fillStyle='#fff';for(let i=0;i<n;i++){const sp=60+hash(i*2.1)*90;const y=((hash(i*3.7)*H+t*sp)%(H+40))-20;const x=((hash(i*1.3)*W+Math.sin(t+i)*30+wind*t*400*(0.5+hash(i)))%W+W)%W;g.beginPath();g.arc(x,y,3+hash(i*5)*5,0,7);g.fill()}g.restore()}
function flake(x,y,s,rot=0,col='#fff'){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.strokeStyle='#111';g.lineCap='round';for(const [lw,c] of [[16,'#111'],[8,col]]){g.strokeStyle=c;g.lineWidth=lw;for(let i=0;i<6;i++){g.save();g.rotate(i*PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-60);g.moveTo(0,-34);g.lineTo(-16,-48);g.moveTo(0,-34);g.lineTo(16,-48);g.stroke();g.restore()}}g.restore()}
// big thermometer (°C value, range lo..hi) with both scales
function thermoBig(x,y,s,c,lo=-90,hi=40,label=true){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;rr(-40,-330,80,360,40);g.fill();g.stroke();g.beginPath();g.arc(0,70,70,0,7);g.fill();g.stroke();
  const f=clamp((c-lo)/(hi-lo));const col=c<-30?'#9A6BFF':c<0?'#2EA8FF':c<20?'#7FD3FF':'#FF4A4A';g.fillStyle=col;g.beginPath();g.arc(0,70,54,0,7);g.fill();const top=lerp(20,-310,f);rr(-22,top,44,60-top,22);g.fill();
  for(let i=0;i<=10;i++){const yy=lerp(20,-310,i/10);g.fillStyle='#111';g.fillRect(40,yy-3,i%5?16:30,6)}g.restore();
  if(label){txt((c>0?'+':c<0?'−':'')+Math.abs(c%1?c.toFixed(1):Math.round(c))+'°C',x+80*s,y-120*s,80*s,{fill:col,sw:16*s,align:'left'});const F=c*9/5+32;txt((F<0?'−':'')+Math.abs(Math.round(F))+'°F',x+80*s,y-30*s,50*s,{fill:'#fff',sw:10*s,align:'left'})}}
// skin cross-section: hairs stand up (k 0..1)
function skin2D(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFD7A8';g.strokeStyle='#111';g.lineWidth=8;rr(-360,-40,720,260,30);g.fill();g.stroke();g.fillStyle='#F7B98A';g.fillRect(-352,60,704,150);
  for(let i=0;i<5;i++){const hx=-280+i*140;const bump=k*26;g.fillStyle='#FFD7A8';g.beginPath();g.ellipse(hx,-40,46,bump+2,0,PI,0);g.fill();g.stroke();
    const ang=lerp(1.25,0.1,k)+0.04*Math.sin(t*6+i);g.strokeStyle='#4A2E1A';g.lineWidth=7;g.beginPath();g.moveTo(hx,-30-bump);g.lineTo(hx+Math.sin(ang)*140,-30-bump-Math.cos(ang)*140);g.stroke();
    g.strokeStyle='#C2337A';g.lineWidth=10;g.beginPath();g.moveTo(hx,20);g.lineTo(hx+60,90-k*16);g.stroke();g.strokeStyle='#111';g.lineWidth=8}
  txt('MUSCLE',220,150,30,{stroke:0,fill:'#8A1E52'});g.restore()}
// body heat map: core red stays, hands/feet go blue (k 0..1)
function bodyHeat(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);const P=new Path2D('M0,-250 C45,-250 60,-210 55,-170 C50,-140 30,-130 30,-120 L110,-100 C140,-90 150,-60 160,-20 L200,110 C205,130 180,140 170,120 L120,0 L110,40 L100,140 L95,280 C95,300 50,300 50,280 L30,150 L0,150 L-30,150 L-50,280 C-50,300 -95,300 -95,280 L-100,140 L-110,40 L-120,0 L-170,120 C-180,140 -205,130 -200,110 L-160,-20 C-150,-60 -140,-90 -110,-100 L-30,-120 C-30,-130 -50,-140 -55,-170 C-60,-210 -45,-250 0,-250 Z');
  g.save();g.clip(P);const gr=g.createRadialGradient(0,-40,20,0,-40,lerp(380,170,k));gr.addColorStop(0,'#FF3A2A');gr.addColorStop(0.45,'#FFB020');gr.addColorStop(0.75,k>0.3?'#5BC8FF':'#FFE04D');gr.addColorStop(1,k>0.3?'#2E5BFF':'#FF9A3D');g.fillStyle=gr;g.fillRect(-260,-300,520,620);g.restore();
  g.strokeStyle='#111';g.lineWidth=10;g.stroke(P);
  if(k>0.4){heart(0,-60,0.6*(1+0.1*Math.sin(t*8)));}g.restore()}
// blood vessel near skin: open -> squeezed (k)
function vessel2D(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,760,300,'rgba(10,20,40,0.9)',ICE,30);const h=lerp(90,26,k);g.fillStyle='#C2233A';g.strokeStyle='#111';g.lineWidth=8;rr(-320,-h/2,640,h,h/2);g.fill();g.stroke();
  const n=k>0.5?3:10;for(let i=0;i<n;i++){const px=((i/n*640+t*(k>0.5?60:260))%640)-320;g.fillStyle='#FF6A6A';g.beginPath();g.ellipse(px,0,Math.min(22,h*0.3),Math.min(14,h*0.22),0,0,7);g.fill()}
  for(const sd of [-1,1]){g.strokeStyle=ICE;g.lineWidth=8;const ax=sd*140;g.beginPath();g.moveTo(ax,sd*(-130));g.lineTo(ax,sd*(-h/2-14));g.stroke();g.beginPath();g.moveTo(ax-16,sd*(-h/2-34));g.lineTo(ax,sd*(-h/2-12));g.lineTo(ax+16,sd*(-h/2-34));g.stroke()}g.restore()}
// shivering heat meter x1..x5
function heatMul(x,y,s,v,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,560,260,'rgba(40,10,6,0.9)','#FF8A1F',30);txt('BODY HEAT',0,-80,40,{fill:'#FFB020',sw:9});for(let i=0;i<5;i++){const on=v>=i+1-0.001+0*t;g.fillStyle=on?['#FFE04D','#FFC02E','#FF9A2E','#FF6A2E','#FF3A2A'][i]:'rgba(255,255,255,0.15)';g.strokeStyle='#111';g.lineWidth=6;rr(-230+i*94,-30+(4-i)*-8,80,110+i*16,14);g.fill();g.stroke()}txt('×'+Math.max(1,Math.floor(v)),190,-80,60,{fill:'#fff',sw:12});g.restore()}
// fuel gauge draining
function fuel2D(x,y,s,f,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,420,260,'rgba(10,12,30,0.9)','#FF4A4A',30);gauge(0,60,150,f,1,'FUEL',undefined);g.restore()}
// 1-10-1 rule card
function ruleCard(x,y,s,n,unit,line,col,a=1,hl=0){if(a<=0)return;g.save();g.translate(x,y);g.scale(s*a*(1+0.06*hl),s*a*(1+0.06*hl));g.fillStyle='rgba(0,0,0,0.3)';rr(-150,-200,310,420,30);g.fill();g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=10;rr(-160,-210,320,420,30);g.fill();g.stroke();
  txt(String(n),0,-70,180,{fill:'#fff',sw:24});txt(unit,0,50,48,{fill:'#111',stroke:0});g.fillStyle='rgba(0,0,0,0.25)';rr(-140,100,280,90,20);g.fill();txt(line,0,146,34,{fill:'#fff',stroke:0});g.restore()}
// ice hole cutaway: guy dot in water, arrows for kick/slide/roll (phase 0..3)
function iceCut(x,y,w,h,ph,t){g.save();g.translate(x,y);panel(0,0,w+40,h+40,'rgba(8,20,40,0.92)',ICE,30);g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();
  g.fillStyle='#BFE6FF';g.fillRect(-w/2,-h/2,w,h*0.35);g.fillStyle='#1E5A8A';g.fillRect(-w/2,-h/2+h*0.35,w,h*0.65);g.fillStyle='#E8F7FF';g.strokeStyle='#111';g.lineWidth=6;g.fillRect(-w/2,-h/2+h*0.3,w*0.42,h*0.08);g.strokeRect(-w/2,-h/2+h*0.3,w*0.42,h*0.08);g.fillRect(w*0.08,-h/2+h*0.3,w*0.42,h*0.08);g.strokeRect(w*0.08,-h/2+h*0.3,w*0.42,h*0.08);
  const iy=-h/2+h*0.3;let gx=-w*0.04,gy=iy+60,rot=0;if(ph>=1){const k=clamp(ph-1);gx=lerp(-w*0.04,w*0.16,k);gy=lerp(iy+60,iy-22,k);rot=lerp(-1.2,-PI/2,k)}if(ph>=2){const k=clamp(ph-2);gx=lerp(w*0.16,w*0.4,k);gy=iy-22;rot=-PI/2-k*PI*4}
  g.save();g.translate(gx,gy);g.rotate(rot+(ph<1?0.15*Math.sin(t*6):0));g.scale(2.4,2.4);g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(0,-34,22,0,7);g.fill();g.stroke();g.fillStyle='#2FB5A8';rr(-22,-14,44,60,18);g.fill();g.stroke();g.restore();
  if(ph<1){g.strokeStyle=YEL;g.lineWidth=8;for(let i=0;i<3;i++){const p=((t*2+i/3)%1);g.globalAlpha=1-p;g.beginPath();g.arc(gx,gy+30,30+p*50,0.2,PI-0.2);g.stroke()}g.globalAlpha=1}
  g.restore()}
// person outline 2D (no face detail) for hypothermia stages
function stageBar(x,y,w,c,t){panel(x,y,w+60,170,'rgba(10,12,30,0.9)',CYAN,26);const z=[[37,'#5BE37A','NORMAL'],[35,'#FFD23F','MILD'],[32,'#FF8A1F','MODERATE'],[28,'#FF4A4A','SEVERE']];const x0=x-w/2;
  for(let i=0;i<4;i++){g.fillStyle=z[i][1];g.strokeStyle='#111';g.lineWidth=5;rr(x0+i*w/4+4,y-30,w/4-8,50,14);g.fill();g.stroke();txt(z[i][2],x0+i*w/4+w/8,y-4,26,{stroke:0,fill:'#111'});txt(z[i][0]+'°',x0+i*w/4+w/8,y+48,30,{sw:7})}
  const u=clamp((37-c)/12);const mx=x0+u*w;g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.moveTo(mx,y-36);g.lineTo(mx-16,y-64);g.lineTo(mx+16,y-64);g.closePath();g.fill();g.stroke()}
function tricks2D(x,y,s,n,t){// toolbox of tricks emptying
  g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#D03A3A';g.strokeStyle='#111';g.lineWidth=10;rr(-200,-60,400,200,24);g.fill();g.stroke();g.beginPath();g.moveTo(-80,-60);g.lineTo(-80,-110);g.lineTo(80,-110);g.lineTo(80,-60);g.lineWidth=16;g.stroke();
  const items=['GOOSEBUMPS','SQUEEZE','SHIVER'];for(let i=0;i<3;i++){const gone=i>=n;g.globalAlpha=gone?0.25:1;txt(items[i],0,-10+i*48,34,{fill:gone?'#999':'#fff',sw:8});g.globalAlpha=1}g.restore()}
// clothes flying off (paradoxical undressing) — jacket/hat/scarf icons
function clothes2D(x,y,s,k,t){const it=[['#D03A3A','JACKET'],['#2E6FD0','HAT'],['#E8B83A','SCARF']];it.forEach((c,i)=>{const kk=clamp(k*1.6-i*0.3);if(kk<=0)return;const px=x+(i-1)*260*s*kk+Math.sin(i*2)*40,py=y-kk*260*s+kk*kk*200*s;g.save();g.translate(px,py);g.rotate(kk*(i-1)*4);g.scale(s,s);g.fillStyle=c[0];g.strokeStyle='#111';g.lineWidth=8;
  if(i===0){g.beginPath();g.moveTo(-70,-60);g.lineTo(70,-60);g.lineTo(110,40);g.lineTo(70,40);g.lineTo(70,90);g.lineTo(-70,90);g.lineTo(-70,40);g.lineTo(-110,40);g.closePath();g.fill();g.stroke()}else if(i===1){g.beginPath();g.arc(0,20,70,PI,0);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,-56,20,0,7);g.fill();g.stroke()}else{rr(-100,-22,200,44,22);g.fill();g.stroke();rr(50,-10,40,110,16);g.fill();g.stroke()}g.restore()})}
// weather app card
function weatherApp(x,y,s,real,feels,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#22222C';g.strokeStyle='#111';g.lineWidth=10;rr(-170,-300,340,600,40);g.fill();g.stroke();const gr=g.createLinearGradient(0,-280,0,280);gr.addColorStop(0,'#2E6FD0');gr.addColorStop(1,'#0E1440');g.fillStyle=gr;rr(-150,-280,300,560,26);g.fill();
  txt('NOW',0,-220,30,{stroke:0,fill:'#BFE6FF'});txt(real+'°',0,-130,110,{sw:14});flake(0,10,0.6,t*0.5);txt('FEELS LIKE',0,130,30,{stroke:0,fill:'#BFE6FF'});txt(feels+'°',0,210,90,{fill:CYAN,sw:14});g.restore()}
// wind streaks
function wind2D(t,a=1,n=18){g.save();g.globalAlpha=a;g.strokeStyle='rgba(255,255,255,0.8)';g.lineCap='round';for(let i=0;i<n;i++){const y=hash(i*3.3)*H,len=120+hash(i*5)*240,x=((hash(i)*W*1.5-t*1400*(0.7+hash(i*2)))%(W*1.5)+W*1.5)%(W*1.5)-W*0.25;g.lineWidth=4+hash(i*7)*6;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+len/2,y-20*Math.sin(t*3+i),x+len,y);g.stroke()}g.restore()}
// finger stages 0 normal,1 white,2 hard,3 numb
function finger2D(x,y,s,st,t){g.save();g.translate(x,y);g.scale(s,s);const cols=['#FFCC2E','#F4F4F8','#D8E4EE','#C9D2DC'];g.fillStyle=cols[st];g.strokeStyle='#111';g.lineWidth=10;rr(-60,-220,120,360,60);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,0.7)';rr(-40,-210,80,70,30);g.fill();g.stroke();
  if(st>=2){g.strokeStyle='#9AB8D0';g.lineWidth=6;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-50,-120+i*60);g.lineTo(40,-140+i*60);g.stroke()}}
  if(st>=1)for(let i=0;i<6;i++)flake(-40+hash(i)*80,-160+hash(i*3)*260,0.18,t+i);g.restore()}
// ice crystals growing inside cells
function crystals2D(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,820,420,'rgba(10,20,40,0.92)',ICE,30);for(let i=0;i<6;i++)for(let j=0;j<3;j++){const cx=-300+i*120,cy=-100+j*100;g.fillStyle=k>0.7?'#C9A0B0':'#FF9EC4';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.ellipse(cx,cy,52,42,0,0,7);g.fill();g.stroke();
  const kk=clamp(k*1.4-(i+j)*0.06);if(kk>0)flake(cx+30,cy-20,0.45*kk,t*0.3+i,'#E8F7FF');if(k>0.8){g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.moveTo(cx-30,cy-10);g.lineTo(cx,cy+8);g.lineTo(cx+20,cy-12);g.stroke()}}g.restore()}
// tongue on pole (2D cartoon close-up)
function tongue2D(x,y,s,stuck,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#C9D2DC';g.strokeStyle='#111';g.lineWidth=10;rr(80,-360,90,720,20);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,0.6)';g.fillRect(100,-340,18,680);
  g.fillStyle='#FFCC2E';g.beginPath();g.arc(-200,0,170,0,7);g.fill();g.stroke();g.fillStyle='#4A2E1A';g.beginPath();g.ellipse(-150,40,80,22,0,0,7);g.fill();
  const tl=lerp(40,150,stuck);g.fillStyle='#FF6A8A';g.beginPath();g.ellipse(-30+tl*0.4,40,tl*0.6,30,0,0,7);g.fill();g.stroke();
  if(stuck>0.9){for(let i=0;i<5;i++)flake(80,-10+(i-2)*30,0.14,t+i,'#E8F7FF')}g.fillStyle='#111';for(const ex of [-240,-150]){g.beginPath();g.arc(ex,-60,stuck>0.9?22:14,0,7);g.fill()}g.restore()}
// warm-water jug pouring
function jug2D(x,y,s,pour,t){g.save();g.translate(x,y);g.rotate(-pour*0.9);g.scale(s,s);g.fillStyle='#4FB8FF';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-60,-80);g.lineTo(60,-80);g.lineTo(70,90);g.lineTo(-70,90);g.closePath();g.fill();g.stroke();g.beginPath();g.arc(80,0,36,-PI/2,PI/2);g.lineWidth=14;g.stroke();g.restore();
  if(pour>0.5){g.save();g.strokeStyle='rgba(120,200,255,0.9)';g.lineWidth=16*s;g.lineCap='round';g.beginPath();g.moveTo(x-90*s,y-60*s);g.quadraticCurveTo(x-150*s,y+40*s,x-150*s,y+200*s);g.stroke();g.restore();steam(x-150*s,y+120*s,t,s*0.7)}}
// two thermometers equal at -40
function cfEqual(x,y,s,k,t){thermoBig(x-260*s,y,s*0.9,lerp(20,-40,k),-60,40,false);thermoBig(x+260*s,y,s*0.9,lerp(20,-40,k),-60,40,false);const c=lerp(20,-40,k),f=c*9/5+32;txt(Math.round(c)+'°C',x-260*s,y+200*s,70*s,{fill:CYAN,sw:14*s});txt(Math.round(f)+'°F',x+260*s,y+200*s,70*s,{fill:CYAN,sw:14*s});
  if(k>=1)txtA('=',x,y-60*s,170*s,pop(t,0)+1,{fill:YEL,sw:24*s})}
// hot-water snow burst; k 0..1 from throw
function burst2D(x,y,s,k){if(k<=0)return;g.save();for(let i=0;i<90;i++){const a=-PI/2+(hash(i*1.7)-0.5)*2.6,sp=(120+hash(i*3.1)*420)*s;const px=x+Math.cos(a)*sp*easeOut(k),py=y+Math.sin(a)*sp*easeOut(k)+k*k*120*s;g.globalAlpha=clamp(1.3-k)*0.9;g.fillStyle=i%3?'#FFFFFF':'#CFEFFF';g.beginPath();g.arc(px,py,(6+hash(i*5)*16)*s*(0.5+k),0,7);g.fill()}g.restore()}
function cupThrow(x,y,s,k){if(k>0.25)return;g.save();g.translate(x+k*300*s,y-k*600*s);g.rotate(k*6);g.scale(s,s);g.fillStyle='#FFFFFF';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-40,-50);g.lineTo(40,-50);g.lineTo(30,50);g.lineTo(-30,50);g.closePath();g.fill();g.stroke();g.restore()}
// map pin on a simple globe
function pin2D(x,y,s,col='#FF4A4A'){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-40,-50,-40,-100,0,-100);g.bezierCurveTo(40,-100,40,-50,0,0);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,-66,14,0,7);g.fill();g.stroke();g.restore()}
function mapCard(x,y,s,name,temp,col,t,a=1){if(a<=0)return;g.save();g.translate(x,y);g.scale(s*a,s*a);panel(0,0,620,360,'rgba(10,16,36,0.92)',col,30);earth2D(-170,10,120,t*0.2);pin2D(-150,-30,0.8,col);txt(name,130,-70,52,{sw:10});const fs=temp.length>6?80:temp.length>5?96:110;txt(temp,130,40,fs,{fill:col,sw:fs*0.16});g.restore()}
function school2D(x,y,s,open,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#D8553A';g.strokeStyle='#111';g.lineWidth=10;rr(-220,-120,440,260,14);g.fill();g.stroke();g.fillStyle='#F4F4F8';g.beginPath();g.moveTo(-250,-120);g.lineTo(0,-230);g.lineTo(250,-120);g.closePath();g.fill();g.stroke();g.fillStyle='#4A2A1A';rr(-50,20,100,120,10);g.fill();g.stroke();for(const wx of [-150,150]){g.fillStyle='#FFE680';rr(wx-45,-60,90,70,8);g.fill();g.stroke()}
  g.fillStyle='#F4FAFF';rr(-240,-138,480,30,14);g.fill();txt(open?'OPEN':'CLOSED',0,-170,46,{fill:open?'#5BE37A':'#FF4A4A',sw:10});g.restore()}
// split temps (sauna vs outside)
function swing2D(x,y,s,k,t){const L=lerp(0,1,clamp(k*2)),R=clamp(k*2-1);thermoBig(x-380*s,y,s*0.85,lerp(20,93,L),-75,100,false);thermoBig(x+380*s,y,s*0.85,lerp(20,-73,R),-75,100,false);txt('+200°F',x-380*s,y+190*s,70*s,{fill:'#FF4A4A',sw:14*s});txt('−100°F',x+380*s,y+190*s,70*s,{fill:CYAN,sw:14*s});
  if(k>0.9){g.save();g.strokeStyle=YEL;g.lineWidth=14*s;g.lineCap='round';g.beginPath();g.arc(x,y-60*s,240*s,PI*1.15,PI*1.85);g.stroke();g.restore();txtA('300°',x,y-330*s,120*s,pop(k*10,9),{fill:YEL,sw:20*s})}}
// ECG strip: flat (0) -> beating (1)
function ecg2D(x,y,w,h,beat,t){panel(x,y,w+40,h+40,'rgba(4,14,10,0.92)','#5BE37A',24);g.save();g.beginPath();g.rect(x-w/2,y-h/2,w,h);g.clip();g.strokeStyle='#5BE37A';g.lineWidth=7;g.beginPath();for(let i=0;i<=200;i++){const u=i/200,xx=x-w/2+u*w;const ph=((u*3-t*1.2)%1+1)%1;let v=0;if(beat>0.5){v=ph>0.45&&ph<0.5?-1:ph>0.5&&ph<0.55?0.6:ph>0.7&&ph<0.8?-0.15*Math.sin((ph-0.7)/0.1*PI):0}g.lineTo(xx,y+v*h*0.4)}g.stroke();g.restore()}
// warming machine (blood loop)
function machine2D(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#E9EBF0';g.strokeStyle='#111';g.lineWidth=10;rr(-150,-160,300,320,24);g.fill();g.stroke();g.fillStyle='#0E1440';rr(-110,-120,220,110,12);g.fill();txt('WARMING',0,-80,30,{stroke:0,fill:'#5BE37A'});txt('+',0,-38,40,{stroke:0,fill:'#FF4A4A'});
  for(let i=0;i<2;i++){g.save();g.translate(-60+i*120,70);g.rotate(t*3*(i?-1:1));g.strokeStyle='#111';g.lineWidth=8;g.fillStyle='#C9CDD6';g.beginPath();g.arc(0,0,44,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-40,0);g.lineTo(40,0);g.moveTo(0,-40);g.lineTo(0,40);g.stroke();g.restore()}g.restore()}
function tubes2D(x0,y0,x1,y1,t,warm=1){g.save();g.lineCap='round';g.strokeStyle='#111';g.lineWidth=26;g.beginPath();g.moveTo(x0,y0);g.bezierCurveTo((x0+x1)/2,y0-200,(x0+x1)/2,y1+200,x1,y1);g.stroke();g.strokeStyle=warm?'#E8343A':'#5A6BC0';g.lineWidth=16;g.stroke();g.setLineDash([20,30]);g.lineDashOffset=-t*200;g.strokeStyle='rgba(255,255,255,0.6)';g.lineWidth=6;g.stroke();g.setLineDash([]);g.restore()}
// layers stack (base, mid, shell)
function layers2D(x,y,s,n,t){const L=[['#FF8A1F','BASE LAYER'],['#3A8E50','FLEECE'],['#2E6FD0','SHELL']];g.save();g.translate(x,y);g.scale(s,s);for(let i=2;i>=0;i--){if(n<i)continue;const a=Math.min(1,pop(n,i,0.6));const yy=(i-1)*120;g.save();g.translate(lerp(-500,0,a),yy);g.fillStyle=L[i][0];g.strokeStyle='#111';g.lineWidth=10;rr(-260,-50,520,100,30);g.fill();g.stroke();txt(L[i][1],0,4,46,{sw:10});g.restore()}g.restore()}
// head heat pie (10%)
function pie2D(x,y,R,f,t){g.save();g.fillStyle='rgba(10,12,30,0.9)';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(x,y,R,0,7);g.fill();g.stroke();g.fillStyle='#FF4A4A';g.beginPath();g.moveTo(x,y);g.arc(x,y,R,-PI/2,-PI/2+PI*2*f);g.closePath();g.fill();g.stroke();g.restore();txt(Math.round(f*100)+'%',x,y+R+60,70,{fill:'#FF4A4A',sw:14})}
function sweat(x,y,s,t){for(let i=0;i<3;i++){const p=((t*1.2+i/3)%1);g.save();g.globalAlpha=1-p;g.fillStyle='#7FD3FF';g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.ellipse(x+(i-1)*40*s,y+p*80*s,10*s,15*s,0,0,7);g.fill();g.stroke();g.restore()}}
function mask2D(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#2E2E3A';g.strokeStyle='#111';g.lineWidth=8;rr(-110,-60,220,120,50);g.fill();g.stroke();g.fillStyle='#5A5A6A';for(const sx of [-50,50]){g.beginPath();g.arc(sx,0,28,0,7);g.fill();g.stroke()}g.restore()}

// shot list runner: list = [[endLocal, fn(t,a,b)], ...]
function runShots(t,list){let a=0;for(let i=0;i<list.length;i++){const [b,fn]=list[i];if(t<b||i===list.length-1){fn(t,a,b);if(a>0)flash(t,a,0.1);return}a=b}}
function base(){for(const k in SC){const c=SC[k].cam;if(c&&c.fov!==30){c.fov=30;c.updateProjectionMatrix()}}g.clearRect(0,0,W,H);hideProps();hideFX();holder.visible=true;holder.rotation.order='XYZ';holder.rotation.set(0,0,0);guy.outfit({beanie:1})}

function shk(t,t0,amp=0.15,d=0.5){const k=seg(t,t0,t0+d);return k>0&&k<1?amp*(1-k)*Math.sin(t*70):0}
function furball2D(x,y,s,puff,t){g.save();g.translate(x,y);g.scale(s,s);const R=90+puff*50;g.fillStyle='#B07A4A';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();for(let i=0;i<=60;i++){const a=i/60*PI*2,rr2=R+(i%2?0:18+puff*30)+4*Math.sin(t*8+i);g.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2)}g.closePath();g.fill();g.stroke();
  g.fillStyle='#fff';for(const sx of [-30,30]){g.beginPath();g.arc(sx,-15,20,0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(sx,-12,9,0,7);g.fill();g.fillStyle='#fff'}g.fillStyle='#4A2E1A';g.beginPath();g.ellipse(0,18,14,9,0,0,7);g.fill();g.restore()}
function heatLoss(x,y,s,t,k=1){g.save();g.strokeStyle='#FF6A3D';g.lineCap='round';for(let i=0;i<8;i++){const p=((t*1.4+i/8)%1);g.globalAlpha=(1-p)*k;g.lineWidth=10*s;const yy=y+(i-4)*40*s,xx=x+p*600*s;g.beginPath();g.moveTo(xx,yy);g.bezierCurveTo(xx+40*s,yy-20*s,xx+80*s,yy+20*s,xx+120*s,yy);g.stroke()}g.restore()}
function bubble(x,y,w,h,s,t,wob=0){g.save();g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(x-w/2,y-h/2,w,h,40);g.fill();g.stroke();g.beginPath();g.moveTo(x-30,y+h/2-4);g.lineTo(x-70,y+h/2+50);g.lineTo(x+10,y+h/2-4);g.closePath();g.fill();g.stroke();g.fillRect(x-34,y+h/2-12,48,14);
  const ch=s.split('');let cx=x-(ch.length*34)/2+17;ch.forEach((c,i)=>{g.save();g.translate(cx+i*34,y+wob*14*Math.sin(t*6+i));g.rotate(wob*0.3*Math.sin(t*5+i*1.7));txt(c,0,0,56,{fill:'#111',stroke:0});g.restore()});g.restore()}
function warnSign(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.rotate(0.05*Math.sin(t*6));g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=14;g.lineJoin='round';g.beginPath();g.moveTo(0,-150);g.lineTo(150,120);g.lineTo(-150,120);g.closePath();g.fill();g.stroke();txt('!',0,30,170,{fill:'#111',stroke:0});g.restore()}
function snowCave(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#F4FAFF';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.ellipse(0,40,320,200,0,PI,0);g.closePath();g.fill();g.stroke();g.fillStyle='#24345A';g.beginPath();g.ellipse(60,40,90,70,0,PI,0);g.closePath();g.fill();g.stroke();
  const px=lerp(-260,40,k);g.save();g.translate(px,20+6*Math.sin(t*10));g.globalAlpha=1-clamp((k-0.8)*5)*0.7;g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(30,-10,24,0,7);g.fill();g.stroke();g.fillStyle='#2FB5A8';rr(-60,-20,80,40,18);g.fill();g.stroke();g.restore();g.restore()}
function skiIcon(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.rotate(-0.3);g.strokeStyle='#111';g.lineWidth=26;g.lineCap='round';for(const d of [-30,30]){g.beginPath();g.moveTo(-160,d);g.lineTo(160,d);g.quadraticCurveTo(190,d,190,d-30);g.stroke()}g.strokeStyle='#FF4A4A';g.lineWidth=14;for(const d of [-30,30]){g.beginPath();g.moveTo(-160,d);g.lineTo(160,d);g.quadraticCurveTo(190,d,190,d-30);g.stroke()}g.restore()}
