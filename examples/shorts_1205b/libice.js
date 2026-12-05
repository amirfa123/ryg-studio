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
function swimPose(t,o={}){const s=Math.sin(t*5);return {...guy.life(t),armL:[1.6+0.4*s,0.9],armR:[1.6-0.4*s,-0.9],bendL:0.5,bendR:0.5,curlL:0,curlR:0,expr:'panic',mouth:'o',mouthSize:0.9,...o}}
function ruleCard(x,y,s,n,unit,line,col,a=1,hl=0){if(a<=0)return;g.save();g.translate(x,y);g.scale(s*a*(1+0.06*hl),s*a*(1+0.06*hl));g.fillStyle='rgba(0,0,0,0.3)';rr(-150,-200,310,420,30);g.fill();g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=10;rr(-160,-210,320,420,30);g.fill();g.stroke();
  txt(String(n),0,-70,180,{fill:'#fff',sw:24});txt(unit,0,50,48,{fill:'#111',stroke:0});g.fillStyle='rgba(0,0,0,0.25)';rr(-140,100,280,90,20);g.fill();txt(line,0,146,34,{fill:'#fff',stroke:0});g.restore()}
// ice hole cutaway: guy dot in water, arrows for kick/slide/roll (phase 0..3)
function iceCut(x,y,w,h,ph,t){g.save();g.translate(x,y);panel(0,0,w+40,h+40,'rgba(8,20,40,0.92)',ICE,30);g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();
  g.fillStyle='#BFE6FF';g.fillRect(-w/2,-h/2,w,h*0.35);g.fillStyle='#1E5A8A';g.fillRect(-w/2,-h/2+h*0.35,w,h*0.65);g.fillStyle='#E8F7FF';g.strokeStyle='#111';g.lineWidth=6;g.fillRect(-w/2,-h/2+h*0.3,w*0.42,h*0.08);g.strokeRect(-w/2,-h/2+h*0.3,w*0.42,h*0.08);g.fillRect(w*0.08,-h/2+h*0.3,w*0.42,h*0.08);g.strokeRect(w*0.08,-h/2+h*0.3,w*0.42,h*0.08);
  const iy=-h/2+h*0.3;let gx=-w*0.04,gy=iy+60,rot=0;if(ph>=1){const k=clamp(ph-1);gx=lerp(-w*0.04,w*0.16,k);gy=lerp(iy+60,iy-22,k);rot=lerp(-1.2,-PI/2,k)}if(ph>=2){const k=clamp(ph-2);gx=lerp(w*0.16,w*0.4,k);gy=iy-22;rot=-PI/2-k*PI*4}
  g.save();g.translate(gx,gy);g.rotate(rot+(ph<1?0.15*Math.sin(t*6):0));g.scale(2.4,2.4);g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(0,-34,22,0,7);g.fill();g.stroke();g.fillStyle='#2FB5A8';rr(-22,-14,44,60,18);g.fill();g.stroke();g.restore();
  if(ph<1){g.strokeStyle=YEL;g.lineWidth=8;for(let i=0;i<3;i++){const p=((t*2+i/3)%1);g.globalAlpha=1-p;g.beginPath();g.arc(gx,gy+30,30+p*50,0.2,PI-0.2);g.stroke()}g.globalAlpha=1}
  g.restore()}
