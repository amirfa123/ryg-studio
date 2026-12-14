// ===== Why do some sand dunes sing, like in Dune? (pop culture / wildcard, #dune) =====
const TT=18.15;
const CU={c1:3.68,c2:6.48,c2b:9.08,c3:11.52,c4:14.28,c5:16.44};
guy.outfit({shades:1});
// ---------- desert heightfield (original, no film design) ----------
function dh(x,z){const a=1+0.12*Math.sin(x*0.16)+0.06*Math.sin(x*0.41);const zc=-6+0.6*Math.sin(x*0.09);const d=z-zc;const k=d>0?2.3:5.5;
  return 5.2*a*Math.exp(-(d/k)*(d/k))+7*Math.exp(-Math.pow((z+24)/5,2))*(1+0.2*Math.sin(x*0.12+1))+4*Math.exp(-Math.pow((x-16)/6,2)-Math.pow((z-4)/5,2))+0.05*Math.sin(x*3+z*2)}
function slope(x,z){return Math.atan2(dh(x,z+0.05)-dh(x,z-0.05),0.1)}
const DS=(()=>{const S=new THREE.Scene();const hl=new THREE.HemisphereLight(0xFFE2C0,0x8A5A3A,1.3),dl=new THREE.DirectionalLight(0xFFD9A0,2.4);dl.position.set(-6,5,3);S.add(hl,dl);const o={S};
  const geo=new THREE.PlaneGeometry(120,120,220,220);geo.rotateX(-PI/2);const pa=geo.attributes.position;for(let i=0;i<pa.count;i++){pa.setY(i,dh(pa.getX(i),pa.getZ(i)))}geo.computeVertexNormals();
  o.ground=new THREE.Mesh(geo,toon(0xE6AE62));S.add(o.ground);
  const N=700;o.N=N;o.grains=new THREE.InstancedMesh(new THREE.SphereGeometry(0.07,6,4),toon(0xC98A3E),N);o.grains.visible=false;S.add(o.grains);
  for(const [x,z,s] of [[-9,3,0.5],[7,6,0.4],[-4,8,0.3]])part(S,new THREE.DodecahedronGeometry(s,0),toon(0xA9744A),[x,dh(x,z)+s*0.3,z],[1,0.6,1],[0,x,0],0.01);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,300);o.shot=(p,l,bgk)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG(bgk||'linear-gradient(#3B1E5E 0%,#B24A6E 38%,#F2905A 62%,#FFD08A 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
const _m=new THREE.Matrix4();
function avalanche(t,t0,x0=0,spread=3){const u=t-t0;DS.grains.visible=u>0;if(u<=0)return;for(let i=0;i<DS.N;i++){const x=x0+(hash(i*1.7)-0.5)*spread*2;const zc=-6+0.6*Math.sin(x*0.09);const sp=1.6+hash(i*3.1)*0.9;const ph=hash(i*5.3)*1.2;
    let d=Math.max(0,(u-ph))*sp;const z=zc+0.2+Math.min(d,7.5);const y=dh(x,z)+0.07+0.05*Math.sin(i+u*9);const s=u>ph?1:0.001;_m.makeScale(s,s,s);_m.setPosition(x,y,z);DS.grains.setMatrixAt(i,_m)}DS.grains.instanceMatrix.needsUpdate=true}
function notes(x,y,t,n=4,col=YEL){g.save();for(let i=0;i<n;i++){const k=(t*0.6+i/n)%1;const px=x+Math.sin(k*6+i*2)*60+(i-n/2)*40,py=y-k*320;g.globalAlpha=Math.sin(k*PI);g.translate(px,py);g.rotate(0.2*Math.sin(t*3+i));g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=6;
  g.beginPath();g.ellipse(0,0,24,17,-0.4,0,7);g.fill();g.stroke();g.fillRect(18,-90,9,90);g.strokeRect(18,-90,9,90);if(i%2){g.beginPath();g.moveTo(27,-90);g.quadraticCurveTo(60,-70,50,-40);g.lineWidth=8;g.stroke()}g.setTransform(1,0,0,1,0,0)}g.restore()}
function grainPanel(x,y,t,k,speaker){g.save();panel(x,y,960,560,'rgba(20,12,8,0.9)',ORG,40);g.beginPath();rr(x-470,y-270,940,540,36);g.clip();
  // slope
  const ang=-0.42;g.translate(x,y+40);g.rotate(ang);g.fillStyle='#B97A3A';g.fillRect(-600,40,1200,400);
  const off=(t*140)%56;for(let row=0;row<4;row++)for(let i=-12;i<12;i++){const px=i*56+off*(1-row*0.0)+(row%2)*28,py=22-row*44;g.fillStyle=['#F2C27A','#E6AE62','#D99A4E','#F7D08E'][row];g.strokeStyle='#5A3416';g.lineWidth=4;g.beginPath();g.arc(px,py,21,0,7);g.fill();g.stroke()}
  g.restore();g.save();
  txt('BILLIONS OF GRAINS',x,y-200,54,{fill:'#fff',sw:12});arrow(x+150,y+170,x+380,y+60,CYAN,22);txt('IN SYNC!',x-170,y+200,62,{fill:CYAN,sw:13});
  if(speaker>0){const s=pop(t,speaker,0.35);g.save();g.globalAlpha=1;g.fillStyle="#140C08";g.beginPath();rr(x-480,y-280,960,560,40);g.fill();g.restore();
    const cx=x-40,cy=y+30;g.save();g.translate(cx,cy);g.scale(s,s);g.fillStyle='#E6AE62';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(-330,170);g.quadraticCurveTo(-60,-200,40,-120);g.lineTo(330,170);g.closePath();g.fill();g.stroke();
      g.fillStyle='#2A2A35';g.beginPath();g.arc(0,40,95,0,7);g.fill();g.stroke();g.fillStyle='#55556A';g.beginPath();g.arc(0,40,55+4*Math.sin(t*60),0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(0,40,18,0,7);g.fill();g.restore();
    g.save();g.strokeStyle=YEL;g.lineWidth=9;for(let i=0;i<4;i++){const k=(t*1.2+i/4)%1;g.globalAlpha=1-k;g.beginPath();g.arc(cx,cy+40,130+k*260,-0.6,0.6);g.stroke();g.beginPath();g.arc(cx,cy+40,130+k*260,PI-0.6,PI+0.6);g.stroke()}g.restore();
    txt('THE DUNE = A GIANT SPEAKER',x,y-215,50,{fill:YEL,sw:12})}
  g.restore()}
function wave(x,y,w,t,amp,col){g.save();g.strokeStyle=col;g.lineWidth=12;g.lineCap='round';g.beginPath();for(let i=0;i<=120;i++){const px=x-w/2+i*w/120;g.lineTo(px,y+Math.sin(i/120*PI*2*3-t*14)*amp)}g.stroke();g.restore()}
// ---------- staging ----------
const OC0=[0.6,1.7,9.4],OC1=[0.4,1.75,8.4],OL=[0,2.3,-2];
function openShot(tt){DS.grains.visible=false;const y0=dh(0,2.2);putGuy(DS.S,0,y0,2.2,0.15);P(tt,{expr:'confused',reachR:L(-0.55,2.05,2.25),poleR:[-1,0.4,0],curlR:0.2,armL:[0.4,0.1],bendL:1.0,headYaw:-0.35,headRoll:0.12,look:-0.6,lookY:0.4,jump:0.006*Math.sin(tt*3)});
  DS.shot(mix(OC0,OC1,ease(seg(tt,0,CU.c1))),OL);notes(W*0.62,820,tt+5,4)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0.15,0.45))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHY DO SAND',W/2,200,96,{sw:18});txt('DUNES',W/2,330,150,{fill:ORG,sw:28});txt('SING?!',W/2,480,150,{fill:YEL,sw:28});g.restore();
    comic('HMMMMM~',W*0.7,1180,80,t,1.0,{life:1.6,rot:0.08,fill:'#fff'})}
  else if(t<CU.c2){const u=t-CU.c1;avalanche(t,CU.c1+0.3,0.6,3.2);const k=ease(seg(u,0.5,2.6));const zc=-6+0.6*Math.sin(0.6*0.09);const z=zc+0.15+k*6.0,x=0.6;
    putGuy(DS.S,x,dh(x,z)+0.02,z,0);holder.rotation.x=k>0&&k<1?-slope(x,z)*0.85:0;P(t,{...SIT,expr:k>0.05&&k<0.98?'excited':'happy',wide:k>0.05,mouth:k>0.05&&k<0.98?'o':'grin',armL:[1.6+0.3*Math.sin(t*9),0.2],armR:[1.6+0.3*Math.sin(t*9+1),0.2],bendL:0.5,bendR:0.5,curlL:0,curlR:0,sitY:-0.27});
    const ty=dh(x,z);DS.shot(mix([9.5,ty+2.2,z+3.5],[8.6,ty+1.9,z+3.0],ease(seg(u,0,2.8))),[x,ty+0.9,z-0.3]);flash(t,CU.c1,0.15);
    pill('DRY SAND AVALANCHE',W/2,230,62,ORG,'#111',t,CU.c1+0.1,CU.c2);comic('WHEEEE!',W*0.3,900,86,t,CU.c1+0.8,{life:1.3,rot:-0.1,fill:YEL});comic('SHHHHH',W*0.7,1150,64,t,CU.c1+1.4,{life:1.2,rot:0.1,fill:'#fff'})}
  else if(t<CU.c3){const u=t-CU.c2;DS.grains.visible=false;const x=-2.5,z=1.5;putGuy(DS.S,x,dh(x,z),z,0.55);
    const sp=t>CU.c2b;P(t,{expr:sp?'shocked':'excited',wide:true,mouth:sp?'o':'grin',armL:sp?[2.3,0.3]:[0.6,0.2],armR:sp?[2.3,-0.3]:[1.5,0.5],bendL:sp?0.6:1.1,bendR:sp?0.6:0.4,curlL:sp?0:0.4,curlR:0,jump:sp?0.1*Math.max(0,Math.sin((t-CU.c2b)*8))*(1-seg(t,CU.c2b,CU.c2b+1.2)):0});
    DS.shot(mix([-1.0,1.5,11.5],[-1.3,1.45,10.6],ease(seg(u,0,5))),[-2.2,2.9,-2]);flash(t,CU.c2,0.15);
    grainPanel(W/2,560,t,1,sp?CU.c2b:0);if(sp)comic('WOAH!',W*0.72,1180,90,t,CU.c2b+0.3,{life:1.0,rot:0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;const x=0.8,z=3;const vib=0.012*Math.sin(t*70);putGuy(DS.S,x+vib,dh(x,z),z,-0.25);
    P(t,{expr:u<1.2?'shocked':'happy',wide:true,mouth:u<1.2?'o':'grin',reachL:L(x+0.38,2.05,z+0.05),reachR:L(x-0.38,2.05,z+0.05),poleL:[1,0.3,0],poleR:[-1,0.3,0],curlL:0.2,curlR:0.2,headRoll:0.05*Math.sin(t*20)});
    DS.shot(mix([1.6,1.9,9.4],[1.4,1.85,8.6],ease(seg(u,0,2.8))).map((v,i)=>v+(i==1?0.01*Math.sin(t*60):0)),[0.6,1.9,2.4]);flash(t,CU.c3,0.15);
    const hz=Math.round(lerp(0,100,ease(seg(u,0.3,1.4))));g.save();panel(W/2,330,900,300,'rgba(20,12,8,0.9)',YEL,40);txt('~'+hz+' HZ',W/2,300,130,{fill:YEL,sw:22});txt('A DEEP, LOW HUM',W/2,420,44,{fill:'#fff',stroke:0});g.restore();
    wave(W/2,620,820,t,30+20*seg(u,0.3,1.4),ORG);comic('VMMMMM',W*0.27,1150,74,t,CU.c3+0.6,{life:1.6,rot:-0.1,fill:ORG})}
  else if(t<CU.c5){const u=t-CU.c4;avalanche(t,CU.c4-1.0,-1,4);const x=16,z=4;putGuy(DS.S,x,dh(x,z),z,-1.0);const hop=Math.max(0,Math.sin(Math.max(0,u-0.9)*7))*(u>0.9&&u<1.8?1:0);
    P(t,{expr:u<0.9?'thinking':'excited',wide:u>0.9,mouth:u>0.9?'grin':'smile',jump:0.18*hop,reachR:L(x-0.5,2.05,z+0.2),poleR:[-1,0.4,0],curlR:0.2,armL:u>0.9?[2.4,0.2]:[0.5,0.2],bendL:0.5,curlL:0,headYaw:-0.4});
    DS.shot(mix([22,9,26],[24,11,29],ease(seg(u,0,2.2))),[13,2.5,0]);flash(t,CU.c4,0.15);
    const src=proj(V(-1,4.5,-5.6),DS.cam);g.save();g.strokeStyle=YEL;g.lineWidth=8;for(let i=0;i<5;i++){const k=(t*0.8+i/5)%1;g.globalAlpha=(1-k)*0.9;g.beginPath();g.ellipse(src[0],src[1],60+k*900,20+k*300,0,0,7);g.stroke()}g.restore();
    const gp=proj(V(x,dh(x,z)+2.6,z),DS.cam);txt('YOU',gp[0],gp[1]-40,48,{fill:CYAN,sw:11});arrow(gp[0],gp[1]-10,gp[0],gp[1]+40,CYAN,14);
    pill('HEARD FOR MILES!',W/2,240,72,YEL,'#111',t,CU.c4+0.1,CU.c5);notes(src[0],src[1]-40,t,3,ORG)}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
