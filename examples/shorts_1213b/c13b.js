// ===== shared helpers for the Dec 13 shorts =====
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#B59CFF',BLU='#5AA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function L(x,y,z){holder.updateMatrixWorld(true);const v=guy.up.worldToLocal(V(x,y,z));return [v.x,v.y,v.z]}
function handW(k='R'){holder.updateMatrixWorld(true);return guy.arms[k].userData.hd.localToWorld(V(0,-0.06,0))}
function headW(dy=0,dz=0){holder.updateMatrixWorld(true);return guy.head.localToWorld(V(0,dy,dz))}
function stars(x,y,t,n=5,R=90){for(let i=0;i<n;i++){const a=t*3+i/n*PI*2;const px=x+Math.cos(a)*R,py=y+Math.sin(a)*R*0.45;g.save();g.translate(px,py);g.rotate(t*4+i);g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=5;g.beginPath();for(let k=0;k<10;k++){const rr2=k%2?10:24;g.lineTo(Math.cos(k*PI/5)*rr2,Math.sin(k*PI/5)*rr2)}g.closePath();g.fill();g.stroke();g.restore()}}
function step(n,a,b,t,t0,t1,col){if(t<t0||t>t1)return;const k=easeOut(seg(t,t0,t0+0.25))*(1-seg(t,t1-0.15,t1)),s=0.85+0.15*backOut(seg(t,t0,t0+0.3));g.save();g.globalAlpha=k;g.translate(W/2,300);g.scale(s,s);
  panel(0,0,960,230,'rgba(10,12,25,0.92)',col,40);g.fillStyle=col;g.beginPath();g.arc(-380,0,72,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.stroke();txt(String(n),-380,4,96,{fill:'#111',stroke:0});
  txt(a,90,-48,Math.min(56,1300/a.length),{fill:'#fff',sw:0,stroke:0});txt(b,90,38,Math.min(60,1150/b.length),{fill:col,sw:0,stroke:0});g.restore()}
function bigX(x,y,s,t,t0){if(t<t0)return;const k=pop(t,t0,0.25);g.save();g.translate(x,y);g.scale(k*s,k*s);g.rotate(-0.08);cross(0,0,4.2);g.restore()}
function shake(t,t0,d=0.3,a=0.08){if(t<t0||t>t0+d)return [0,0];const k=1-(t-t0)/d;return [Math.sin(t*90)*a*k,Math.cos(t*77)*a*k]}
// ---- borrowed from everyone_long/libE.js ----
const SKYD='linear-gradient(#3E9BFF 0%,#8FD2FF 55%,#E6F7FF 100%)',SPACEB='radial-gradient(circle at 50% 50%,#1A1F55,#05061A 75%)';
const PEEPC=[0xFF5E8A,0x3FA8FF,0x5BE37A,0xFFB13D,0xB59CFF,0xFF7A2B,0x2FD0C0,0xF2F2F2],SKINS=[0xF1C27D,0xC68C5A,0x8D5524,0xFFDBAC,0xE0AC69];
function personDot(x,y,s,col='#FF5E8A',skin='#F1C27D'){g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=4*s;rr(x-14*s,y-10*s,28*s,40*s,14*s);g.fill();g.stroke();g.fillStyle=skin;g.beginPath();g.arc(x,y-24*s,13*s,0,7);g.fill();g.stroke()}
function toiletShape(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#F4F6FA';g.strokeStyle='#111';g.lineWidth=10;rr(-30,-110,90,70,12);g.fill();g.stroke();g.beginPath();g.moveTo(-80,-30);g.lineTo(60,-30);g.quadraticCurveTo(60,40,10,60);g.lineTo(10,90);g.lineTo(-40,90);g.lineTo(-40,60);g.quadraticCurveTo(-80,40,-80,-30);g.closePath();g.fill();g.stroke();g.fillStyle='#9AA3B5';g.fillRect(40,-100,26,10);g.restore()}
function crowdBlob(x,y,w,h,t,n=120,hop=0){for(let i=0;i<n;i++){const px=x+(hash(i*1.7)-0.5)*w,py=y+(hash(i*2.3)-0.5)*h,j=hop*Math.max(0,Math.sin(t*9+i))*10;personDot(px,py-j,0.55,'#'+PEEPC[i%8].toString(16).padStart(6,'0'),'#'+SKINS[i%5].toString(16).padStart(6,'0'))}}
function poolGrid(x,y,k,t){const n=Math.floor(lerp(0,60,clamp(k)));g.save();for(let i=0;i<n;i++){const cx=x-540+(i%12)*90,cy=y-160+Math.floor(i/12)*72;g.fillStyle='#3FA8FF';g.strokeStyle='#111';g.lineWidth=5;rr(cx-36,cy-24,72,48,8);g.fill();g.stroke();g.strokeStyle='rgba(255,255,255,0.8)';g.lineWidth=3;for(let l=1;l<4;l++){g.beginPath();g.moveTo(cx-30,cy-24+l*12);g.lineTo(cx+30,cy-24+l*12);g.stroke()}}g.restore()}
function hockeyChart(x,y,w,h,k,t){g.save();panel(x,y,w+80,h+140,'rgba(250,248,240,0.96)','#111',26);const x0=x-w/2,y0=y+h/2-10;
  txt('CITY WATER USE DURING THE BIG GAME',x,y-h/2-20,34,{fill:'#111',stroke:0});txt('(SIMPLIFIED)',x+w/2-80,y+h/2+40,22,{fill:'#666',stroke:0});
  const per=[[0,0.22,'PLAY'],[0.22,0.33,'BREAK'],[0.33,0.55,'PLAY'],[0.55,0.66,'BREAK'],[0.66,0.88,'PLAY'],[0.88,1,'']];for(const [a,b,l] of per){if(l==='BREAK'){g.fillStyle='rgba(63,168,255,0.18)';g.fillRect(x0+a*w,y-h/2+20,(b-a)*w,h-30)}txt(l,x0+(a+b)/2*w,y+h/2+12,22,{fill:l==='BREAK'?'#1F6FD0':'#555',stroke:0})}
  const f=u=>{let v=0.5;for(const c of [0.275,0.605,0.93]){v+=0.42*Math.exp(-Math.pow((u-c)/0.025,2))}if((u>0.03&&u<0.22)||(u>0.36&&u<0.55)||(u>0.69&&u<0.88))v-=0.18;return v};
  g.strokeStyle='#1F6FD0';g.lineWidth=7;g.lineJoin='round';g.beginPath();const kk=clamp(k);for(let i=0;i<=200*kk;i++){const u=i/200;const px=x0+u*w,py=y0-f(u)*(h*0.8)+3*Math.sin(u*90);i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke();
  if(kk>0.3){const px=x0+0.275*w,py=y0-f(0.275)*h*0.8;txt('FLUSH!',px,py-36,30,{fill:'#FF3DA6',sw:7})}g.restore()}
function pipe2D(x,y,w,t,burst){g.save();g.fillStyle='#8A93A8';g.strokeStyle='#111';g.lineWidth=8;rr(x-w/2,y-40,w,80,20);g.fill();g.stroke();for(let i=1;i<5;i++){g.fillStyle='#6B7385';g.fillRect(x-w/2+i*w/5-10,y-48,20,96)}
  const flow=(t*4)%1;g.fillStyle='rgba(63,168,255,0.9)';for(let i=0;i<8;i++){const px=x-w/2+((i/8+flow*(1+burst*3))%1)*w;g.beginPath();g.arc(px,y,12,0,7);g.fill()}
  if(burst>0){for(let i=0;i<24;i++){const a=-PI/2+(hash(i)-0.5)*1.6,d=((t*2+hash(i*3))%1)*260*burst;g.fillStyle='#3FA8FF';g.beginPath();g.arc(x+Math.cos(a)*d,y-40+Math.sin(a)*d+d*d*0.003,10,0,7);g.fill()}txt('BURST!',x,y-200,80,{fill:'#3FA8FF',sw:16})}g.restore()}
function plant2D(x,y,s,over,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#A9B4C8';g.strokeStyle='#111';g.lineWidth=8;rr(-200,-120,400,160,16);g.fill();g.stroke();for(const cx of [-110,0,110]){g.fillStyle='#3FA8FF';g.beginPath();g.ellipse(cx,-120,46,16,0,0,7);g.fill();g.stroke()}
  txt('TREATMENT PLANT',0,-40,30,{fill:'#111',stroke:0});if(over>0){g.fillStyle='rgba(120,90,40,0.85)';for(let i=0;i<14;i++){const a=-PI/2+(hash(i)-0.5)*2,d=((t*1.5+hash(i*2))%1)*180*over;g.beginPath();g.arc(Math.cos(a)*d,-130+Math.sin(a)*d+d*d*0.004,12,0,7);g.fill()}}g.restore()}
BUILD.bath=()=>{const S=new THREE.Scene();lights(S);const o={S};
  const ft=canvasTex(256,256);{const cx=ft.ctx;for(let i=0;i<8;i++)for(let j=0;j<8;j++){cx.fillStyle=(i+j)%2?'#EAF4FF':'#7FC8FF';cx.fillRect(i*32,j*32,32,32)}ft.tx.wrapS=ft.tx.wrapT=THREE.RepeatWrapping;ft.tx.repeat.set(10,10)}
  part(S,new THREE.PlaneGeometry(30,30),tmat(0xffffff,ft.tx),[0,0,0],[1,1,1],[-PI/2,0,0],0);const wt=canvasTex(256,256);{const cx=wt.ctx;cx.fillStyle='#BFE6E0';cx.fillRect(0,0,256,256);cx.strokeStyle='#9FCFC8';cx.lineWidth=4;for(let i=0;i<=8;i++){cx.beginPath();cx.moveTo(i*32,0);cx.lineTo(i*32,256);cx.moveTo(0,i*32);cx.lineTo(256,i*32);cx.stroke()}wt.tx.wrapS=wt.tx.wrapT=THREE.RepeatWrapping;wt.tx.repeat.set(8,3)}
  part(S,new THREE.PlaneGeometry(30,10),tmat(0xffffff,wt.tx),[0,5,-2.2],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(14,10),toon(0xA8DCD4),[-5,5,3],[1,1,1],[0,PI/2,0],0);
  const T=new THREE.Group();T.position.set(-1.3,0,-1.55);S.add(T);o.toilet=T;const wh=toon(0xF7F9FC);
  part(T,new THREE.CylinderGeometry(0.22,0.28,0.4,20),wh,[0,0.2,0.05],[1,1,1],[0,0,0],0.02);part(T,new THREE.CylinderGeometry(0.42,0.3,0.32,28),wh,[0,0.5,0.15],[1,1,1.25],[0,0,0],0.02);
  part(T,new THREE.TorusGeometry(0.36,0.06,10,28),toon(0xFFFFFF),[0,0.67,0.15],[1,1.25,1],[PI/2,0,0],0.015);o.water=part(T,new THREE.CircleGeometry(0.3,24),toon(0x5CC8FF),[0,0.6,0.15],[1,1.25,1],[-PI/2,0,0],0);
  part(T,new THREE.BoxGeometry(0.82,0.62,0.28),wh,[0,0.98,-0.32],[1,1,1],[0,0,0],0.02);part(T,new THREE.BoxGeometry(0.88,0.06,0.32),wh,[0,1.31,-0.32],[1,1,1],[0,0,0],0.015);
  o.handle=new THREE.Group();o.handle.position.set(0.3,1.18,-0.17);T.add(o.handle);part(o.handle,new THREE.BoxGeometry(0.16,0.04,0.05),toon(0xB8C0CC),[0.08,0,0],[1,1,1],[0,0,0],0.008);
  part(T,new THREE.BoxGeometry(0.72,0.05,0.5),toon(0xFFFFFF),[0,0.92,-0.13],[1,1,1],[1.35,0,0],0.012);
  // mirror + sink-ish shelf + plant (dressing)
  part(S,new THREE.BoxGeometry(1.4,1.0,0.06),toon(0xDDEFFF),[1.4,2.4,-2.15],[1,1,1],[0,0,0],0.02);part(S,new THREE.BoxGeometry(1.2,0.12,0.5),toon(0xF4F4F8),[1.4,1.2,-1.95],[1,1,1],[0,0,0],0.015);
  const pt=new THREE.Group();pt.position.set(3.4,0,-1.7);S.add(pt);part(pt,new THREE.CylinderGeometry(0.22,0.18,0.4,16),toon(0xFF8A3D),[0,0.2,0]);part(pt,SPH,toon(0x2E9E5B),[0,0.7,0],[0.35,0.45,0.35],[0,0,0],0.01);
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);r.setClearColor(0,0);r.render(S,o.cam)};return o};
