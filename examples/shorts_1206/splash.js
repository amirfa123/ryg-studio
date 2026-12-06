// ===== What really happens if someone splashes you with ice-cold water, like in Ranma? (body/everyday + anime) =====
const TT=19.6;
const CU={c1:4.75,c2:7.1,c3:10.45,c4:12.0,c5:16.0,c6:17.9};
guy.outfit({bandana:1});
const YEL='#FFD23F',CYAN='#3FF0FF',ICEC='#9FE3FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
// ---------- yard scene: grass, wooden fence, prank bucket on a frame ----------
const Y=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(80,80),toon(0x7DBA5A),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<9;i++)part(S,new THREE.CircleGeometry(0.42,16),toon(0xBDB3A2),[-2.6+i*0.62,0.01,1.6+0.15*Math.sin(i)],[1,0.8,1],[-PI/2,0,hash(i)],0);
  for(let i=-14;i<15;i++){part(S,new THREE.BoxGeometry(0.5,2.2,0.12),toon(i%2?0xC08A52:0xB27C46),[i*0.55,1.1,-3.4],[1,1,1],[0,0,0],0.01);part(S,new THREE.ConeGeometry(0.28,0.3,4),toon(0xB27C46),[i*0.55,2.35,-3.4],[1,1,1],[0,PI/4,0],0.006)}
  for(const y of [0.6,1.7])part(S,new THREE.BoxGeometry(17,0.14,0.1),toon(0x8E5E33),[0,y,-3.3],[1,1,1],[0,0,0],0.006);
  // bushes + barrel
  for(let k=0;k<8;k++)part(S,SPH,toon(k%2?0x3E9F5A:0x4FB86A),[-6+k*1.7,0.45,-2.9],[0.8,0.6,0.5],[0,0,0],0.012);
  const bar=new THREE.Group();bar.position.set(2.6,0,-1.6);S.add(bar);part(bar,new THREE.CylinderGeometry(0.45,0.4,1.0,20),toon(0x8A5A2B),[0,0.5,0],[1,1,1],[0,0,0],0.012);for(const y of [0.2,0.8])part(bar,new THREE.TorusGeometry(0.44,0.03,8,24),toon(0x333340),[0,y,0],[1,1,1],[PI/2,0,0],0);part(bar,new THREE.CircleGeometry(0.4,20),toon(0x3E86C8),[0,0.95,0],[1,1,1],[-PI/2,0,0],0);
  // frame: two posts + crossbar
  const WD=toon(0x7A4E2A);for(const x of [-1.4,1.4])part(S,new THREE.BoxGeometry(0.18,3.7,0.18),WD,[x,1.85,-0.35],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(3.2,0.2,0.2),WD,[0,3.7,-0.35],[1,1,1],[0,0,0],0.01);
  part(S,cap(0.018,0.25),toon(0xE8DCC0),[0,3.5,-0.1],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(0.08,0.06,0.5),WD,[0,3.62,-0.2],[1,1,1],[0,0,0],0);
  // bucket on a pivot (tips around z)
  o.piv=new THREE.Group();o.piv.position.set(0,3.36,0.12);S.add(o.piv);const BK=toon(0x9AA6B4);
  part(o.piv,new THREE.CylinderGeometry(0.36,0.28,0.5,24,1,true),new THREE.MeshToonMaterial({color:0x9AA6B4,gradientMap:GM,side:THREE.DoubleSide}),[0,-0.3,0],[1,1,1],[0,0,0],0.012);
  part(o.piv,new THREE.CircleGeometry(0.28,24),BK,[0,-0.55,0],[1,1,1],[PI/2,0,0],0);part(o.piv,new THREE.TorusGeometry(0.36,0.025,8,24),toon(0x6E7884),[0,-0.05,0],[1,1,1],[PI/2,0,0],0);
  part(o.piv,new THREE.TorusGeometry(0.36,0.015,6,24,PI),toon(0x333340),[0,-0.05,0],[1,1,1],[0,0,0],0);
  o.water=part(o.piv,new THREE.CircleGeometry(0.33,24),basic(0x7FD3FF),[0,-0.12,0],[1,1,1],[-PI/2,0,0],0);
  for(let k=0;k<4;k++)part(o.piv,new THREE.BoxGeometry(0.12,0.08,0.12),basic(0xE8F7FF),[Math.cos(k*1.7)*0.16,-0.08,Math.sin(k*1.7)*0.16],[1,1,1],[k,k*2,0],0);
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,200);
  o.shot=(p,l,fov=30)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#5FB8F5,#A6DDFB 55%,#E9F7FF)');r.render(S,o.cam)};return o})();
// ---------- winter pier ----------
const PR=(()=>{const S=new THREE.Scene();const h=new THREE.HemisphereLight(0xffffff,0x8899aa,1.4),d=new THREE.DirectionalLight(0xffffff,2.0);d.position.set(3,5,4);S.add(h,d);S.fog=new THREE.Fog(0xB8C4D0,12,46);const o={S};
  part(S,new THREE.PlaneGeometry(200,200),toon(0x24557E),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<40;i++)part(S,new THREE.PlaneGeometry(0.9+hash(i)*1.4,0.04),basic(0x6FA6CF),[(hash(i*3)-0.5)*30,0.01,(hash(i*7)-0.5)*24],[1,1,1],[-PI/2,0,hash(i*5)],0);
  for(let i=0;i<10;i++)part(S,new THREE.CircleGeometry(0.6+hash(i*2)*0.9,12),basic(0xE8F4FF),[(hash(i*4.1)-0.5)*16,0.02,-4-hash(i*6.3)*10],[1,0.5,1],[-PI/2,0,0],0);
  part(S,new THREE.BoxGeometry(200,0.6,20),toon(0xF2F8FF),[0,0.2,-26],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(200,0.6,30),toon(0xF2F8FF),[0,0.2,22],[1,1,1],[0,0,0],0);
  for(let i=0;i<60;i++){const x=(hash(i*2.3)-0.5)*80,z=-18-hash(i*3.7)*14;const tr=new THREE.Group();tr.position.set(x,0.4,z);tr.scale.setScalar(1.3+hash(i)*1.2);S.add(tr);part(tr,cap(0.12,0.9),toon(0x6B4A2E),[0,0.4,0]);for(let k=0;k<3;k++){part(tr,new THREE.ConeGeometry(1.1-k*0.28,1.4,8),toon(0x2F6A55),[0,1.2+k*0.7,0],[1,1,1],[0,0,0],0.01);part(tr,new THREE.ConeGeometry(0.85-k*0.26,0.55,8),toon(0xF4FAFF),[0,1.6+k*0.7,0],[1,1,1],[0,0,0],0)}}
  // pier from the near shore (z=+7) out to z=-1.8
  const PL=toon(0x8A5A34),PL2=toon(0x7A4E2A);for(let k=0;k<22;k++)part(S,new THREE.BoxGeometry(2.2,0.1,0.38),k%2?PL:PL2,[0,0.62,7-k*0.42],[1,1,1],[0,0,0],0.008);
  for(let k=0;k<22;k+=3)part(S,new THREE.BoxGeometry(2.24,0.035,0.4),basic(0xF4FAFF),[0,0.68,7-k*0.42+0.05],[1,1,1],[0,0,0],0);
  for(const z of [6.6,3.2,-0.2,-1.7])for(const x of [-1.0,1.0])part(S,cap(0.1,1.2),PL2,[x,0.35,z]);
  // warning sign on the pier
  const sg=new THREE.Group();sg.position.set(-1.2,0.6,0.9);S.add(sg);part(sg,cap(0.04,1.3),toon(0x555560),[0,0.7,0]);const st=canvasTex(256,192);{const c=st.ctx;c.fillStyle='#FFD23F';c.fillRect(0,0,256,192);c.strokeStyle='#111';c.lineWidth=14;c.strokeRect(7,7,242,178);c.fillStyle='#111';c.font='900 52px Inter';c.textAlign='center';c.fillText('THIN ICE',128,82);c.font='900 40px Inter';c.fillText('NO JUMPING',128,148);st.tx.needsUpdate=true}
  part(sg,new THREE.PlaneGeometry(0.8,0.6),new THREE.MeshBasicMaterial({map:st.tx}),[0,1.45,0.02],[1,1,1],[0,0.4,0],0);
  // snow
  const n=700,geo=new THREE.BufferGeometry(),pos=new Float32Array(n*3);geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffffff,size:0.06,transparent:true,opacity:0.9,depthWrite:false}));pts.frustumCulled=false;S.add(pts);
  o.snow=t=>{for(let i=0;i<n;i++){const y=((hash(i*2.7)*8-t*(0.6+hash(i*5.1)*0.7))%8+8)%8;pos[i*3]=(hash(i*1.3)-0.5)*24+Math.sin(t+i)*0.2;pos[i*3+1]=y;pos[i*3+2]=(hash(i*3.9)-0.5)*24}geo.attributes.position.needsUpdate=true};
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,200);o.shot=(p,l,t)=>{o.snow(t);o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#5A6A80,#9AA8B8 60%,#D8E0E8)');r.render(S,o.cam)};return o})();
// ---------- 2D helpers ----------
const pr=(cam,x,y,z)=>proj(V(x,y,z),cam);
function splash2D(x,y,s,t,a=1){g.save();for(let i=0;i<20;i++){const p=((t*2.2+i/20)%1);const ang=-PI/2+(hash(i*2.1)-0.5)*2.8;const sp=(120+hash(i*3.3)*200)*s;g.globalAlpha=a*(1-p);g.fillStyle=i%2?'#BFE6FF':'#fff';g.strokeStyle='#111';g.lineWidth=3;g.beginPath();g.arc(x+Math.cos(ang)*sp*p,y+Math.sin(ang)*sp*p+p*p*240*s,(9+hash(i)*12)*s,0,7);g.fill();g.stroke()}g.restore()}
function stream(x0,y0,x1,y1,w,t,a=1){if(a<=0)return;g.save();g.globalAlpha=a*0.9;const N=14;g.fillStyle='rgba(127,211,255,0.85)';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();for(let i=0;i<=N;i++){const k=i/N;const x=lerp(x0,x1,k)+Math.sin(t*30+k*9)*6,y=lerp(y0,y1,k);const ww=w*(1-0.35*k);i?g.lineTo(x-ww/2,y):g.moveTo(x-ww/2,y)}for(let i=N;i>=0;i--){const k=i/N;const x=lerp(x0,x1,k)+Math.sin(t*30+k*9+1)*6,y=lerp(y0,y1,k);const ww=w*(1-0.35*k);g.lineTo(x+ww/2,y)}g.closePath();g.fill();g.stroke();
  g.fillStyle='#E8F7FF';for(let i=0;i<8;i++){const k=((t*3+i/8)%1);g.beginPath();g.arc(lerp(x0,x1,k)+(hash(i)-0.5)*w*0.6,lerp(y0,y1,k),7,0,7);g.fill()}g.restore()}
function drips(cx,cy,wd,ht,t,a=1){if(a<=0)return;g.save();g.globalAlpha=a;for(let i=0;i<16;i++){const p=((t*1.3+hash(i*4.4))%1);const x=cx+(hash(i*2.2)-0.5)*wd,y=cy+(hash(i*6.6)-0.3)*ht*0.6+p*ht*0.7;g.fillStyle='#7FD3FF';g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.moveTo(x,y-16);g.quadraticCurveTo(x+11,y+3,x,y+9);g.quadraticCurveTo(x-11,y+3,x,y-16);g.globalAlpha=a*(1-p);g.fill();g.stroke()}g.restore()}
function shiver(cx,cy,r,t,a=1){if(a<=0)return;g.save();g.globalAlpha=a;g.strokeStyle=ICEC;g.lineWidth=9;g.lineCap='round';for(const s of [-1,1])for(let i=0;i<3;i++){const x=cx+s*(r+i*26)+Math.sin(t*40+i)*5;g.beginPath();g.moveTo(x,cy-40+i*10);g.lineTo(x+s*8,cy-14+i*10);g.lineTo(x,cy+12+i*10);g.stroke()}g.restore()}
function sparkles(cx,cy,R,t,k){if(k<=0)return;g.save();for(let i=0;i<14;i++){const a=t*6+i/14*PI*2,rr2=R*(0.6+0.4*Math.sin(t*3+i));const x=cx+Math.cos(a)*rr2,y=cy+Math.sin(a)*rr2*0.55-i*8*k;g.globalAlpha=k*(0.6+0.4*Math.sin(t*20+i));g.fillStyle=i%3?'#FFE680':'#FF9DE0';g.beginPath();for(let j=0;j<8;j++){const aa=j/8*PI*2,rad=j%2?8:22;g.lineTo(x+Math.cos(aa)*rad,y+Math.sin(aa)*rad)}g.closePath();g.fill()}g.restore()}
function poofCloud(cx,cy,s,k){if(k<=0||k>=1)return;g.save();g.globalAlpha=1-k;g.fillStyle='#F4F4F8';g.strokeStyle='#111';g.lineWidth=6;for(let i=0;i<9;i++){const a=i/9*PI*2;const d=(40+k*170)*s;g.beginPath();g.arc(cx+Math.cos(a)*d,cy+Math.sin(a)*d*0.7,(60+30*hash(i))*s*(1-0.4*k),0,7);g.fill();g.stroke()}g.restore()}
function stamp(s,x,y,size,col,t,t0){if(t<t0)return;const k=seg(t,t0,t0+0.18);const sc=lerp(2.2,1,easeOut(k));g.save();g.translate(x,y);g.rotate(-0.16);g.scale(sc,sc);g.globalAlpha=k;g.font=`900 ${size}px Inter`;const w=g.measureText(s).width+60;g.strokeStyle=col;g.lineWidth=14;rr(-w/2,-size*0.75,w,size*1.5,18);g.stroke();txt(s,0,4,size,{fill:col,stroke:'#fff',sw:10});g.restore()}
function lungs(x,y,s,t,rate,k=1){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,560,520,'rgba(8,20,40,0.92)',CYAN,36);const b=0.5+0.5*Math.sin(t*rate);const sc=0.85+0.22*b*k;
  g.strokeStyle='#111';g.lineWidth=9;g.fillStyle='#E9EEF5';rr(-14,-210,28,110,12);g.fill();g.stroke();for(const sx of [-1,1]){g.save();g.translate(sx*95,-10);g.scale(sc,sc);g.fillStyle='#FF8FA8';g.beginPath();g.ellipse(0,0,95,150,sx*0.12,0,7);g.fill();g.stroke();g.strokeStyle='#C9567A';g.lineWidth=6;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-sx*40,-60+i*40);g.quadraticCurveTo(0,-40+i*40,sx*40,-20+i*50);g.stroke()}g.restore()}
  g.strokeStyle='#111';g.lineWidth=9;g.beginPath();g.moveTo(0,-100);g.lineTo(-60,-60);g.moveTo(0,-100);g.lineTo(60,-60);g.stroke();
  for(let i=0;i<3;i++){const p=((t*rate/6+i/3)%1);g.globalAlpha=(1-p)*k;g.strokeStyle=CYAN;g.lineWidth=8;g.beginPath();g.arc(0,-225-p*40,20+p*40,PI*1.15,PI*1.85);g.stroke()}g.globalAlpha=1;
  txt('HUFF HUFF',0,205,52,{fill:CYAN,sw:10});g.restore()}
function ecg(x,y,w,h,t,bpm,col='#FF4A4A'){g.save();g.strokeStyle=col;g.lineWidth=8;g.lineJoin='round';g.shadowColor=col;g.shadowBlur=14;g.beginPath();const per=w*60/bpm/3;
  for(let i=0;i<=w;i+=4){const ph=((i+t*w/3)%per)/per;let v=0;if(ph>0.4&&ph<0.45)v=-0.3;else if(ph>0.45&&ph<0.5)v=1;else if(ph>0.5&&ph<0.55)v=-0.45;else if(ph>0.7&&ph<0.8)v=0.18*Math.sin((ph-0.7)*PI*10);i?g.lineTo(x+i,y-v*h):g.moveTo(x+i,y-v*h)}g.stroke();g.restore()}
const BEAT=(t,bpm)=>{const p=(((t*bpm/60)%1)+1)%1;return 1+0.18*Math.exp(-p*14)+0.1*Math.exp(-Math.max(0,p-0.18)*14)*(p>0.18)};
function bpmCard(x,y,s,bpm,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,860,330,'rgba(12,8,20,0.92)','#FF4A4A',36);heart(-310,-20,1.25*BEAT(t,bpm));ecg(-200,-20,560,70,t,bpm);txt(Math.round(bpm)+' BPM',150,100,84,{fill:'#fff',sw:14});g.restore()}
function timer60(x,y,s,sec){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,0,110,0,7);g.fill();g.stroke();g.fillRect(-18,-150,36,40);g.strokeRect(-18,-150,36,40);
  g.fillStyle='rgba(63,240,255,0.55)';g.beginPath();g.moveTo(0,0);g.arc(0,0,100,-PI/2,-PI/2+PI*2*clamp(sec/60));g.closePath();g.fill();g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(0,0);const a=-PI/2+PI*2*sec/60;g.lineTo(Math.cos(a)*88,Math.sin(a)*88);g.stroke();
  txt(Math.round(sec)+'s',0,175,56,{fill:YEL,sw:10});g.restore()}
function underCut(x,y,s,t,k){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,620,560,'rgba(8,20,40,0.94)','#FF4A4A',36);g.beginPath();g.rect(-290,-260,580,520);g.clip();
  g.fillStyle='#DDEAF5';g.fillRect(-290,-260,580,90);g.fillStyle='#1E5A8A';g.fillRect(-290,-170,580,430);g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();for(let i=-290;i<=290;i+=20)g.lineTo(i,-170+5*Math.sin(i*0.05+t*4));g.stroke();
  const hy=40+6*Math.sin(t*3);g.fillStyle='#FFCC2E';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(-40,hy,90,0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(-75,hy-20,9,0,7);g.arc(-5,hy-20,9,0,7);g.fill();g.beginPath();g.ellipse(-40,hy+35,22,28*(0.6+0.4*k),0,0,7);g.fill();
  // water rushing into mouth
  for(let i=0;i<8;i++){const p=((t*2+i/8)%1);g.globalAlpha=k*(1-p);g.fillStyle='#BFE6FF';g.beginPath();g.arc(lerp(150,-30,p),lerp(hy+40+(i%3-1)*30,hy+38,p),10,0,7);g.fill()}g.globalAlpha=1;
  for(let i=0;i<6;i++){const p=((t*0.9+i/6)%1);g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(-40+(hash(i)-0.5)*60,hy-100-p*160,8+i%3*4,0,7);g.stroke()}
  if(k>0.5)arrow(170,hy+40,40,hy+38,'#FF4A4A',18);g.restore();txt('GASP UNDERWATER',x,y+330*s,56*s/0.9,{fill:'#FF4A4A',sw:12});txt('= WATER IN LUNGS',x,y+400*s,50*s/0.9,{fill:'#fff',sw:10})}
// ---------- opening shot (yard) ----------
const O0=[2.6,2.1,7.7],OL=[0,2.15,0];
function bucketTip(tt){return ease(seg(tt,1.55,2.05))*2.25}
function openShot(tt){const tip=bucketTip(tt);Y.piv.rotation.z=tip;Y.water.visible=tip<1.2;putGuy(Y.S,0,0,0.12,0);
  const hit=tt>2.15;const wet=seg(tt,2.15,2.6);
  if(!hit)P(tt,{expr:'happy',mouth:'smile',armL:[0.35,0.1],armR:[0.35,-0.1],bendL:0.5,bendR:0.5,headYaw:0.15*Math.sin(tt*1.6),jump:0.012*Math.sin(tt*2.4)});
  else P(tt,{expr:'shocked',wide:true,mouth:'o',mouthSize:1.1,armL:[2.3+0.15*Math.sin(tt*30),0.7],armR:[2.3-0.15*Math.sin(tt*30),-0.7],bendL:0.6,bendR:0.6,curlL:0,curlR:0,jump:0.06*Math.exp(-(tt-2.15)*4)+0.008*Math.sin(tt*50),headYaw:0.02*Math.sin(tt*45)});
  Y.shot(mix(O0,[2.25,2.05,7.0],ease(seg(tt,0,CU.c1))),OL,30);
  const m=pr(Y.cam,-0.42,3.0,0.12),h=pr(Y.cam,0,2.1,0.12);if(tt>1.85&&tt<2.85)stream(m[0],m[1],h[0],h[1],70,tt,fade(tt,1.85,2.85,0.15));
  if(hit){splash2D(h[0],h[1]+10,1.2,tt,1-seg(tt,2.9,3.6));const b=pr(Y.cam,0,1.3,0.12);drips(b[0],b[1],260,520,tt,wet);shiver(b[0],b[1]-160,150,tt,seg(tt,2.6,2.9))}}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);Y.piv.rotation.z=0;Y.water.visible=true;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT HAPPENS IF',W/2,200,76,{sw:16});txt('ICE WATER',W/2,320,138,{fill:CYAN,sw:28});txt('HITS YOU?  (LIKE IN RANMA)',W/2,440,54,{fill:YEL,sw:12});g.restore();
    comic('SPLOOSH!',W*0.27,1080,104,t,2.2,{life:1.0,rot:-0.1,fill:CYAN});comic('BRRR!',W*0.75,960,96,t,3.2,{life:1.1,rot:0.1,fill:'#fff'})}
  else if(t<CU.c2){const u=t-CU.c1;Y.piv.rotation.z=2.25;Y.water.visible=false;putGuy(Y.S,0,0,0.12,0.25);const look=u>1.3;
    P(t,{expr:u<1.25?'excited':look?'confused':'shocked',mouth:look?'o':'grin',mouthSize:0.5,armL:look?[1.1,0.4]:[1.6+0.3*Math.sin(t*9),0.8],armR:look?[1.1,-0.4]:[1.6-0.3*Math.sin(t*9),-0.8],bendL:look?1.3:0.4,bendR:look?1.3:0.4,curlL:look?0.1:0,curlR:look?0.1:0,headPitch:look?0.35:-0.1,jump:u<1.25?0.04*Math.abs(Math.sin(t*8)):0});
    Y.shot(mix([-3.4,1.9,6.4],[-3.0,1.85,5.7],ease(seg(u,0,2.35))),[0,1.3,0],32);flash(t,CU.c1,0.15);
    const c=pr(Y.cam,0,1.4,0.12);sparkles(c[0],c[1],300,t,seg(u,0.05,0.3)*(1-seg(u,1.15,1.3)));poofCloud(c[0],c[1],1.2,seg(u,1.15,1.75));drips(c[0],c[1],260,600,t,1);
    pill('TRANSFORMING...',W/2,300,62,'#FF9DE0','#111',t,CU.c1+0.1,CU.c1+1.2);stamp('NOPE',W/2,330,120,'#FF4A4A',t,CU.c1+1.75);if(u>1.8)txtA('STILL JUST YOU',W/2,500,60,seg(u,1.8,2.0),{fill:'#fff',sw:12});
    comic('POOF',W*0.74,900,96,t,CU.c1+1.15,{life:0.8,rot:0.1,fill:'#fff'})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');putGuy(S.S,0,0,0,0);const gasp=u<1.45;
    P(t,gasp?{expr:'shocked',wide:true,mouth:'o',mouthSize:1.35,armL:[0.7,0.5],armR:[0.7,-0.5],bendL:1.5,bendR:1.5,curlL:0.9,curlR:0.9,headPitch:-0.18,jump:0.05*backOut(seg(u,0.6,0.9))*(1-seg(u,0.9,1.4))}
      :{expr:'panic',mouth:'o',mouthSize:0.55+0.45*Math.abs(Math.sin(t*9)),armL:[0.45,0.2],armR:[0.45,-0.2],bendL:1.0,bendR:1.0,curlL:0.6,curlR:0.6,bellyPuff:0.05*Math.abs(Math.sin(t*9)),jump:0.015*Math.abs(Math.sin(t*9)),headPitch:0.05*Math.sin(t*9)});
    S.shot(mix([0.5,2.0,5.6],[0.3,1.95,4.8],ease(seg(u,0,3.35))),[0,1.45,0]);setBG('radial-gradient(circle at 50% 45%,#2C7FB8,#071C3A 75%)');flash(t,CU.c2,0.15);
    if(gasp){comic('GASP!',W*0.5,330,190,t,CU.c2+0.65,{life:0.9,rot:-0.08,fill:YEL});pill('AUTOMATIC REFLEX',W/2,520,52,'#fff','#111',t,CU.c2+0.2,CU.c2+1.45)}
    else{const s=pop(t,CU.c2+1.45);g.save();g.translate(W*0.2,900);g.scale(s,s);lungs(0,0,0.62,t,11);g.restore();pill('PANTING',W*0.72,420,66,CYAN,'#111',t,CU.c2+1.6,CU.c3)}
    shiver(W/2,1050,260,t,0.8)}
  else if(t<CU.c4){const u=t-CU.c3;const S=scene('stage');putGuy(S.S,0.1,0,0,-0.35);const b=BEAT(t,120);
    P(t,{expr:'scared',wide:true,mouth:'o',mouthSize:0.7,reachL:guy.bellyPoint(0.25,0.75,0.6,0,0.02),poleL:[1,0,0.5],curlL:0.15,armR:[0.5,-0.3],bendR:1.1,curlR:0.8,jump:0.02*(b-1)*5});
    S.shot(mix([1.3,0.95,4.6],[1.1,1.0,4.1],ease(seg(u,0,1.55))),[0,1.75,0]);setBG('radial-gradient(circle at 50% 45%,#8E1B2E,#22060C 75%)');flash(t,CU.c3,0.15);
    const s=pop(t,CU.c3+0.05);g.save();g.translate(W/2,300);g.scale(s,s);bpmCard(0,0,0.95,lerp(72,120,seg(u,0.1,1.1)),t);g.restore();comic('BA-DUM BA-DUM',W*0.5,1100,82,t,CU.c3+0.4,{life:1.1,rot:-0.05,fill:'#FF4A4A'})}
  else if(t<CU.c5){const u=t-CU.c4;const lean=u<1.6;const back=u>1.9;const gz=lerp(-1.25,-0.2,ease(seg(u,1.9,2.6)));putGuy(PR.S,0,0.67,gz,PI);
    P(t,lean?{expr:'excited',mouth:'grin',armL:[1.2,0.3],armR:[1.2,-0.3],bendL:0.6,bendR:0.6,curlL:0,curlR:0,tilt:0.18,legL:[0.35,0.5,0],legR:[0.35,0.5,0],jump:-0.06}
      :{...(back?walk(t*0.8,7):{}),expr:back?'scared':'shocked',wide:true,mouth:'o',mouthSize:0.8,armL:[0.6,0.6],armR:[0.6,-0.6],bendL:1.4,bendR:1.4,curlL:0.2,curlR:0.2,tilt:-0.08});
    PR.shot(mix([5.8,2.6,-6.2],[5.0,2.4,-5.4],ease(seg(u,0,4.0))),[0,1.2,-0.6],t);flash(t,CU.c4,0.15);
    const s=pop(t,CU.c4+0.05);g.save();g.translate(W/2,270);g.scale(s,s);txt("THAT'S",0,-70,70,{sw:14});txt('COLD SHOCK',0,40,130,{fill:CYAN,sw:26});g.restore();
    if(u>1.6&&u<2.9){const c=pr(PR.cam,0,1.5,gz);g.save();g.translate(c[0],c[1]);cross(0,0,3.2*pop(t,CU.c4+1.65));g.restore();comic("DON'T JUMP IN!",W*0.5,1100,90,t,CU.c4+1.7,{life:1.2,rot:-0.05,fill:'#FF4A4A'})}
    if(u>2.65){const s2=pop(t,CU.c4+2.65);g.save();g.translate(W*0.5,760);g.scale(s2,s2);underCut(0,0,0.9,t,seg(u,2.8,3.2));g.restore()}}
  else if(t<CU.c6){const u=t-CU.c5;Y.piv.rotation.z=2.25;Y.water.visible=false;putGuy(Y.S,0.3,0,0.6,-0.4);const k=seg(u,0.1,1.7);
    P(t,{expr:u<0.9?'relieved':'happy',mouth:'smile',armL:[0.35,0.15],armR:[1.1+0.2*Math.sin(t*3),-0.6],bendL:0.5,bendR:1.3,curlR:0,headYaw:0.1*Math.sin(t*1.5),jump:0.012*Math.sin(t*2.4)});
    Y.shot(mix([5.8,2.3,6.8],[5.2,2.2,6.1],ease(seg(u,0,1.9))),[0.2,1.35,0.4],32);flash(t,CU.c5,0.15);
    timer60(W*0.24,620,0.9*pop(t,CU.c5+0.05),lerp(0,60,k));const s=pop(t,CU.c5+0.2);g.save();g.translate(W*0.7,560);g.scale(s,s);bpmCard(0,0,0.55,lerp(120,75,k),t);g.restore();
    pill('FADES IN ~1 MINUTE',W/2,300,62,'#5BE37A','#111',t,CU.c5+0.1,CU.c6);comic('PHEW',W*0.3,1080,100,t,CU.c5+1.0,{life:0.85,rot:-0.08,fill:'#5BE37A'})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
