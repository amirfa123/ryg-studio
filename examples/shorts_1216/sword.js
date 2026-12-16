// ===== Could a sword really slice a boulder, like in Demon Slayer? (pop culture / science, #demonslayer) =====
const TT=15.7;
const CU={c1:3.9,c2:4.75,c3:6.7,c4:8.55,c5:10.3,c6:13.15,c7:15.28};
// ---------- original plain sword (blade along +y from the grip) ----------
function makeSword(){const s=new THREE.Group();const St=toon(0xDCE3EC),Ed=toon(0xF7FBFF),Hd=toon(0x2A1E3A),Gd=toon(0xC9A040);
  part(s,new THREE.CylinderGeometry(0.036,0.04,0.36,12),Hd,[0,-0.12,0],[1,1,1],[0,0,0],0.006);for(let i=0;i<5;i++)part(s,new THREE.TorusGeometry(0.039,0.008,6,12),toon(0xE8E0F0),[0,-0.26+i*0.07,0],[1,1,1],[PI/2,0,0.4],0);
  part(s,new THREE.CylinderGeometry(0.1,0.1,0.03,20),Gd,[0,0.075,0],[1,1,1],[0,0,0],0.006);
  part(s,new THREE.BoxGeometry(0.06,1.1,0.014),St,[0,0.64,0],[1,1,1],[0,0,0],0.004);part(s,new THREE.BoxGeometry(0.014,1.1,0.016),Ed,[0.034,0.64,0],[1,1,1],[0,0,0],0);
  part(s,new THREE.ConeGeometry(0.035,0.16,4),St,[0.004,1.26,0],[1,0.9,0.25],[0,PI/4,0],0.003);
  const chips=new THREE.Group();s.add(chips);for(const y of [0.55,0.72,0.86,1.0])part(chips,new THREE.BoxGeometry(0.03,0.035,0.03),basic(0x3A3F4A),[0.04,y,0],[1,1,1],[0,0,PI/4],0);chips.visible=false;
  return {g:s,chips}}
const SW=makeSword();
const _q=new THREE.Quaternion();
function holdSword(sc,grip,dir){if(SW.g.parent!==sc)sc.add(SW.g);SW.g.visible=true;SW.g.position.set(...grip);const d=V(...dir).normalize();_q.setFromUnitVectors(V(0,1,0),d);SW.g.quaternion.copy(_q);
  return {reachR:L(...grip),reachL:L(grip[0]-d.x*0.2,grip[1]-d.y*0.2,grip[2]-d.z*0.2),poleL:[1,-0.4,-0.3],poleR:[-1,-0.4,-0.3],curlL:1,curlR:1}}
function angDir(a,z=0){return [Math.cos(a),Math.sin(a),z]}
// granite texture
const GT=(()=>{const c=canvasTex(512,512);const x=c.ctx;x.fillStyle='#B4AEA8';x.fillRect(0,0,512,512);for(let i=0;i<900;i++){x.fillStyle=['#E9E6E2','#D8A79A','#3A3634','#CFCBC6','#8E8882'][Math.floor(hash(i*1.3)*5)];const r2=2+hash(i*7.7)*7;x.beginPath();x.ellipse(hash(i*3.1)*512,hash(i*5.9)*512,r2,r2*0.7,hash(i),0,7);x.fill()}c.tx.wrapS=c.tx.wrapT=THREE.RepeatWrapping;c.tx.repeat.set(2,1);return c.tx})();
const GRN_M=new THREE.MeshToonMaterial({color:0xffffff,map:GT,gradientMap:GM});
// ---------- misty mountain clearing ----------
const MT=(()=>{const S=new THREE.Scene();const o={S};S.add(new THREE.HemisphereLight(0xEAF2FF,0x5A6A5A,1.5));const dl=new THREE.DirectionalLight(0xFFE6C8,2.1);dl.position.set(-3,6,5);S.add(dl);S.fog=new THREE.Fog(0xC9D6E6,16,60);
  part(S,new THREE.PlaneGeometry(200,200),toon(0x6E9A5A),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.CircleGeometry(4.5,40),toon(0x8FA77A),[0.9,0.005,0],[1.3,1,1],[-PI/2,0,0],0);
  for(let i=0;i<7;i++)part(S,new THREE.ConeGeometry(9+hash(i)*5,14+hash(i*3)*8,7),toon(i%2?0x7F8FA8:0x8E9DB5),[-40+i*14,6,-38-hash(i*2)*10],[1,1,1],[0,hash(i),0],0);
  for(let i=0;i<26;i++){const a=i/26*PI*2,R=8+hash(i)*6;const x=Math.cos(a)*R+1,z=Math.sin(a)*R-2;if(z>3)continue;const tr=new THREE.Group();tr.position.set(x,0,z);tr.scale.setScalar(0.9+hash(i*5)*0.6);S.add(tr);part(tr,cap(0.12,0.8),toon(0x5A3E2A),[0,0.4,0]);for(let k=0;k<3;k++)part(tr,new THREE.ConeGeometry(0.9-k*0.22,1.2,8),toon(i%2?0x2F6B45:0x3B7D50),[0,1.2+k*0.65,0],[1,1,1],[0,0,0],0.012)}
  const b=new THREE.Group();b.position.set(2.9,0,0);S.add(b);o.boulder=b;part(b,SPH,GRN_M,[0,1.15,0],[1.35,1.22,1.3],[0,0.4,0.05],0.02);part(b,SPH,GRN_M,[-0.4,0.5,0.6],[0.7,0.5,0.6],[0,0,0],0.015);part(b,SPH,GRN_M,[0.5,0.45,-0.6],[0.8,0.5,0.7],[0,0,0],0.015);
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,200);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#7FA8D9 0%,#C5D7EE 45%,#F6E2C6 80%,#F4CFA8 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- lab stage ----------
const LB=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(60,60),toon(0x2B2348),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.CylinderGeometry(1.5,1.6,0.2,40),toon(0x463A72),[0,0.1,0],[1,1,1],[0,0,0],0.012);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);o.shot=(p,l,bgk)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- granite quarry with a wire saw ----------
const QY=(()=>{const S=new THREE.Scene();const o={S};S.add(new THREE.HemisphereLight(0xFFF6E8,0x8A7A6A,1.5));const dl=new THREE.DirectionalLight(0xFFF0D8,2.2);dl.position.set(4,7,5);S.add(dl);
  part(S,new THREE.PlaneGeometry(200,200),toon(0xC9C0B4),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let k=0;k<4;k++)part(S,new THREE.BoxGeometry(60,2.2,6),GRN_M,[0,1.1+k*2.2,-7-k*3.2],[1,1,1],[0,0,0],0.02);
  const blk=new THREE.Group();blk.position.set(1.2,0,-1.2);S.add(blk);o.blk=blk;part(blk,new THREE.BoxGeometry(3.2,2.0,2.2),GRN_M,[0,1.0,0],[1,1,1],[0,0,0],0.02);
  o.cut=part(blk,new THREE.BoxGeometry(0.06,2.02,2.24),basic(0x2A2622),[0.3,1.0,0],[1,1,1],[0,0,0],0);
  const mc=new THREE.Group();mc.position.set(0.3,0,3.4);S.add(mc);o.mc=mc;for(const x of [-0.5,0.5])part(mc,new THREE.BoxGeometry(0.12,0.08,5),toon(0x5A5F6A),[x,0.04,1.6],[1,1,1],[0,0,0],0);
  part(mc,new THREE.BoxGeometry(1.4,1.0,1.2),toon(0xF2B01E),[0,0.65,0.4],[1,1,1],[0,0,0],0.015);part(mc,new THREE.BoxGeometry(1.0,0.3,0.8),toon(0x2A2A35),[0,1.3,0.5],[1,1,1],[0,0,0],0.012);
  const wh=new THREE.Group();wh.position.set(0,1.0,-0.3);mc.add(wh);o.wh=wh;part(wh,new THREE.CylinderGeometry(0.75,0.75,0.14,32),toon(0x3A3F4A),[0,0,0],[1,1,1],[0,0,PI/2],0.012);for(let i=0;i<4;i++)part(wh,new THREE.BoxGeometry(0.16,1.3,0.06),toon(0xBFC3CC),[0,0,0],[1,1,1],[i*PI/4,0,0],0);
  // wire loop: wheel top/bottom -> around the block through the cut
  const pts=[V(0.3,1.75,3.1),V(0.3,2.05,-1.2),V(0.3,1.0,-2.4),V(0.3,0.25,3.1)];o.path=[pts[0],pts[1],pts[2],pts[3],pts[0]];
  const WM=toon(0x9AA3B5);for(let i=0;i<4;i++){const a=o.path[i],b=o.path[i+1];const m=part(S,new THREE.CylinderGeometry(0.022,0.022,a.distanceTo(b),8),WM,[(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2],[1,1,1],[0,0,0],0);m.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize())}
  o.beads=[];for(let i=0;i<22;i++){const m=new THREE.Mesh(SPH,basic(0xBFF3FF));m.scale.setScalar(0.04);S.add(m);o.beads.push(m)}
  o.seat=part(S,new THREE.BoxGeometry(1.2,0.52,0.9),GRN_M,[-2.3,0.26,1.6],[1,1,1],[0,0,0],0.012);
  o.mist=makeMist(S,14,0xEDE7DE);
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,200);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#5FB0EE,#BFE3FA 60%,#F2EBDD)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
function wireRun(t){const P=QY.path;const seg_=[];let tot=0;for(let i=0;i<4;i++){const d=P[i].distanceTo(P[i+1]);seg_.push(d);tot+=d}
  QY.beads.forEach((m,i)=>{let s=((i/QY.beads.length)*tot+t*6)%tot;let k=0;while(s>seg_[k]){s-=seg_[k];k++}m.position.copy(P[k]).lerp(P[k+1],s/seg_[k])});QY.wh.rotation.x=-t*8}
// ---------- 2D ----------
function crystals(x,y,R,k,t){g.save();g.beginPath();g.arc(x,y,R,0,7);g.clip();g.fillStyle='#9A948E';g.fillRect(x-R,y-R,2*R,2*R);
  for(let i=0;i<70;i++){const cx=x+(hash(i*2.1)-0.5)*2*R,cy=y+(hash(i*4.3)-0.5)*2*R,s=30+hash(i*6.7)*50,ty=Math.floor(hash(i*8.9)*4);g.fillStyle=['#EDEBEA','#E0A595','#2E2A28','#D9D6D2'][ty];g.strokeStyle='#111';g.lineWidth=3;
    g.beginPath();for(let k2=0;k2<6;k2++){const a=k2/6*PI*2+hash(i);const rr2=s*(0.6+0.4*hash(i+k2*13));g.lineTo(cx+Math.cos(a)*rr2,cy+Math.sin(a)*rr2*0.85)}g.closePath();g.fill();g.stroke();
    if(ty===0||ty===3){g.fillStyle='rgba(255,255,255,0.7)';g.beginPath();g.arc(cx-s*0.2,cy-s*0.25,s*0.12,0,7);g.fill()}}
  g.restore();g.lineWidth=12;g.strokeStyle='#111';g.beginPath();g.arc(x,y,R,0,7);g.stroke();g.lineWidth=7;g.strokeStyle=CYAN;g.beginPath();g.arc(x,y,R+8,0,7);g.stroke()}
function mohs(x,y,k){g.save();panel(x,y,420,880,'rgba(10,12,25,0.92)',PUR,34);txt('HARDNESS',x,y-385,44,{fill:'#fff',sw:10});const y0=y+360,h=680;
  for(let i=1;i<=10;i++){const yy=y0-(i-1)/9*h;g.strokeStyle='rgba(255,255,255,0.3)';g.lineWidth=3;g.beginPath();g.moveTo(x-170,yy);g.lineTo(x+170,yy);g.stroke();txt(String(i),x-175,yy,30,{fill:'#fff',stroke:0,align:'right'})}
  const bar=(v,col,lab,xx,kk)=>{const hh=(v-1)/9*h*ease(clamp(kk));g.fillStyle=col;rr(xx-50,y0-hh,100,hh+6,16);g.fill();g.strokeStyle='#111';g.lineWidth=5;g.stroke();if(kk>0.8)txt(lab,xx,y0-hh-36,34,{fill:col,sw:8})};
  bar(6.0,'#BFC9D8','STEEL',x-55,k*1.6);bar(7,'#F4F0E6','QUARTZ',x+85,k*1.6-0.6);g.restore()}
function chippedEdge(x,y,R,k){g.save();g.beginPath();g.arc(x,y,R,0,7);g.fillStyle='#1B2236';g.fill();g.save();g.clip();g.fillStyle='#DCE3EC';g.beginPath();g.moveTo(x-R,y+40);
  for(let i=0;i<=12;i++){const xx=x-R+i*(2*R/12);const notch=(i%3===1)&&k>0.2?60*ease(clamp((k-0.2)*3)):0;g.lineTo(xx,y-40+notch)}g.lineTo(x+R,y+40);g.closePath();g.fill();g.fillStyle='#F7FBFF';g.fillRect(x-R,y+30,2*R,14);g.restore();
  g.lineWidth=12;g.strokeStyle='#111';g.beginPath();g.arc(x,y,R,0,7);g.stroke();g.lineWidth=7;g.strokeStyle=RED;g.beginPath();g.arc(x,y,R+8,0,7);g.stroke();g.restore()}
function clockPanel(x,y,k,t){g.save();panel(x,y,880,250,'rgba(10,12,25,0.92)',YEL,34);clockFace(x-300,y,90,Math.floor(k*1.25),(k*75)%60);
  txt('~2 m² PER HOUR',x+90,y-50,56,{fill:YEL,sw:12});g.fillStyle='#333';rr(x-110,y+20,400,44,22);g.fill();g.fillStyle=GRN;rr(x-110,y+20,400*clamp(k),44,22);g.fill();txt(Math.round(clamp(k)*100)+'% CUT',x+90,y+42,30,{fill:'#111',stroke:0});g.restore()}
function sparks(x,y,t,t0,n=14){const d=t-t0;if(d<0||d>0.6)return;g.save();for(let i=0;i<n;i++){const a=-PI*0.9+hash(i*3.3)*PI*0.8,sp=500+hash(i*5.1)*700;const px=x+Math.cos(a)*sp*d,py=y+Math.sin(a)*sp*d+600*d*d;g.strokeStyle=i%2?'#FFE27A':'#FFFFFF';g.lineWidth=7;g.globalAlpha=1-d/0.6;g.beginPath();g.moveTo(px,py);g.lineTo(px-Math.cos(a)*40,py-Math.sin(a)*40);g.stroke()}g.restore()}
function slashArc(x,y,R,a0,a1,alpha){if(alpha<=0)return;g.save();g.globalAlpha=alpha;g.lineCap='round';g.strokeStyle='rgba(160,230,255,0.9)';g.lineWidth=40;g.beginPath();g.arc(x,y,R,a0,a1);g.stroke();g.strokeStyle='#fff';g.lineWidth=14;g.stroke();g.restore()}
function titleS(a){if(a<=0)return;g.save();g.globalAlpha=a;txt('CAN A SWORD SLICE',W/2,200,80,{sw:18});txt('A BOULDER?!',W/2,320,124,{fill:YEL,sw:26});g.restore()}
// ---------- staging ----------
const GX=-0.4;
function raised(tt){return angDir(1.95+0.05*Math.sin(tt*3))}
function openShot(tt){guy.outfit({bandana:1});putGuy(MT.S,GX,0,0,PI/2);
  const st=holdSword(MT.S,[GX+0.38,2.3+0.02*Math.sin(tt*3),0],raised(tt));P(tt,{...st,expr:'determined',legL:[0.25,0.1,0],legR:[-0.3,0.1,0],jump:0.01*Math.sin(tt*3)});
  MT.shot(sideP([7.2,1.7,9.6],[1.3,1.55,0]),[1.3,1.55,0])}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);SW.g.visible=true;SW.chips.visible=false;
  if(t<CU.c1){if(t<3.5){openShot(t);titleS(1-seg(t,3.25,3.5))}
    else{const u=seg(t,3.5,3.85);const a=lerp(1.95,-0.12,ease(u));guy.outfit({bandana:1});putGuy(MT.S,GX,0,0,PI/2);
      const gp=[GX+lerp(0.38,0.65,u),lerp(2.3,1.5,ease(u)),0];const st=holdSword(MT.S,gp,angDir(a));P(t,{...st,expr:'angry',legL:[0.45,0.15,0],legR:[-0.4,0.1,0]});
      MT.shot(sideP([7.2,1.7,9.6],[1.3,1.55,0]),[1.3,1.55,0]);const c=proj(V(GX+0.5,1.9,0),MT.cam);slashArc(c[0],c[1],240,-PI*0.75,-PI*0.75+PI*0.9*ease(u),1-seg(t,3.8,3.9));comic('HYAAA!',W*0.3,1150,90,t,3.5,{life:0.5,rot:-0.1,fill:YEL})}}
  else if(t<CU.c2){const u=t-CU.c1;guy.outfit({bandana:1});const [sx,sy]=shake(t,CU.c1,0.5,0.05);putGuy(MT.S,GX+sx,0,sy,PI/2);
    const a=-0.12+0.5*Math.max(0,Math.sin(seg(u,0,0.35)*PI))*0.6;const st=holdSword(MT.S,[GX+0.65,1.5,0],angDir(a));P(t,{...st,expr:'shocked',wide:true,legL:[0.45,0.15,0],legR:[-0.4,0.1,0],headRoll:0.06*Math.sin(t*50)*(1-seg(u,0,0.5))});
    const l=[0.6,1.5,0];MT.shot(sideP([2.8,2.1,6.4],l),l);const c=proj(V(1.5,1.28,0),MT.cam);sparks(c[0],c[1],t,CU.c1);flash(t,CU.c1,0.12);
    comic('CLANG!',W*0.62,700,130,t,CU.c1+0.02,{life:0.8,rot:0.1,fill:YEL});pill('NOPE!',W/2,260,96,RED,'#fff',t,CU.c1+0.05,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;guy.outfit({bandana:1});SW.g.visible=false;putGuy(MT.S,0.3,0,1.6,0.55);
    P(t,{expr:u<1.0?'thinking':'excited',armL:[1.15,-0.7],bendL:0.35,curlL:0,twistL:-0.3,armR:[0.35,0.4],bendR:1.6,curlR:0.6,headYaw:0.5,look:0.6,lookY:0.2});
    const l=[1.6,1.4,0.6];MT.shot(sideP(mix([5.4,2.1,9.6],[4.9,2.0,8.8],ease(seg(u,0,1.95))),l),l);flash(t,CU.c2,0.15);
    const R=260*ease(seg(u,0.05,0.35));if(R>5)crystals(W*0.5,560,R,1,t);pill('GRANITE',W/2,230,70,'#fff','#111',t,CU.c2+0.05,CU.c3);
    if(u>0.9){const k=pop(t,CU.c2+0.9);g.save();g.translate(W*0.82,800);g.scale(k,k);pill('QUARTZ',0,0,52,CYAN,'#111',t,CU.c2+0.9,CU.c3);g.restore();arrow(W*0.78,760,W*0.6,640,CYAN,16)}}
  else if(t<CU.c4){const u=t-CU.c3;guy.outfit({bandana:1});putGuy(LB.S,-0.5,0.2,0,0.25);
    const st=holdSword(LB.S,[-0.25,1.25,0.55],[0.05,1,0.1]);P(t,{...st,expr:u<1.0?'confused':'shocked',wide:u>1.0,headYaw:0.25,look:0.7,lookY:0.4});
    const l=[0.5,1.45,0];LB.shot(sideP(mix([1.6,1.9,7.4],[1.4,1.8,6.6],ease(seg(u,0,1.85))),l),l,'radial-gradient(circle at 35% 50%,#4A3A8A,#120C2A 78%)');flash(t,CU.c3,0.15);
    mohs(W*0.74,760,seg(u,0.05,1.2));pill('HARDER THAN MOST STEEL',W/2,200,54,PUR,'#111',t,CU.c3+0.05,CU.c4);if(u>1.0)comic('7 > 6!',W*0.28,1150,100,t,CU.c3+1.0,{life:0.85,rot:-0.08,fill:YEL})}
  else if(t<CU.c5){const u=t-CU.c4;guy.outfit({bandana:1});putGuy(MT.S,0.0,0,1.2,0.35);SW.chips.visible=true;
    const st=holdSword(MT.S,[0.35,1.4,1.85],[0.98,0.18,-0.05]);P(t,{...st,expr:'sad',headPitch:0.15,look:0.5,lookY:-0.3});
    const l=[0.6,1.45,1.4];MT.shot(sideP(mix([1.7,2.1,6.6],[1.6,2.0,6.0],ease(seg(u,0,1.75))),l),l);flash(t,CU.c4,0.15);
    chippedEdge(W*0.5,520,250,seg(u,0.2,0.9));pill('CHIPPED!',W/2,220,80,RED,'#fff',t,CU.c4+0.35,CU.c5);comic('CRACK',W*0.78,860,80,t,CU.c4+0.45,{life:0.6,rot:0.12,fill:'#fff'})}
  else if(t<CU.c6){const u=t-CU.c5;guy.outfit({hardhat:1});SW.g.visible=false;wireRun(t);QY.cut.scale.y=1;QY.seat.visible=true;putGuy(QY.S,-2.0,0,2.4,0.5);
    P(t,{expr:u<1.0?'shocked':'excited',armL:[1.2,-0.5],bendL:0.3,curlL:0,twistL:-0.2,armR:[0.35,0.3],bendR:1.3,curlR:0.6,headYaw:0.45,look:0.6,jump:0.02*Math.sin(t*4)});
    mistAt(QY.mist,[1.5,0.5,-0.1],[0,0.9,0.6],(u*0.9)%1,1.0,0.35,0.5);
    const l=[-0.2,1.4,0.6];QY.shot(sideP(mix([-5.6,3.8,12.6],[-5.0,3.5,11.6],ease(seg(u,0,2.85))),l),l);flash(t,CU.c5,0.15);
    pill('DIAMOND-STUDDED WIRE',W/2,230,62,CYAN,'#111',t,CU.c5+0.05,CU.c6);const wp=proj(V(0.3,1.9,1.0),QY.cam);
    if(u>0.7){const k=pop(t,CU.c5+0.7);g.save();g.translate(W*0.74,470);g.scale(k,k);g.beginPath();g.arc(0,0,130,0,7);g.fillStyle='#1B2236';g.fill();g.lineWidth=8;g.strokeStyle=CYAN;g.stroke();g.fillStyle='#9AA3B5';rr(-120,-26,240,52,26);g.fill();
      for(let i=0;i<4;i++){g.fillStyle='#BFF3FF';g.save();g.translate(-75+i*50,0);g.rotate(PI/4);g.fillRect(-16,-16,32,32);g.strokeStyle='#111';g.lineWidth=4;g.strokeRect(-16,-16,32,32);g.restore()}g.restore();arrow(W*0.7,620,wp[0],wp[1],CYAN,14)}
    comic('BZZZZ',W*0.3,1150,80,t,CU.c5+1.6,{life:0.9,rot:-0.1,fill:'#fff'})}
  else if(t<CU.c7){const u=t-CU.c6;guy.outfit({hardhat:1});SW.g.visible=false;wireRun(t);QY.seat.visible=true;putGuy(QY.S,-2.3,0.52,1.6,0.6);
    P(t,{...SIT,expr:u<0.9?'confused':'sleepy',armL:[0.3,0.6],armR:[0.3,0.6],bendL:1.4,bendR:1.4,curlL:0.6,curlR:0.6,headPitch:u>0.9?0.25:0,headRoll:u>0.9?0.1*Math.sin(t*1.5):0});
    mistAt(QY.mist,[1.5,0.5,-0.1],[0,0.9,0.6],(u*0.9)%1,1.0,0.35,0.5);
    const l=[-1.9,1.2,0.9];QY.shot(sideP(mix([-0.6,2.6,9.6],[-0.8,2.4,8.8],ease(seg(u,0,2.13))),l),l);flash(t,CU.c6,0.15);
    clockPanel(W/2,330,seg(u,0.1,2.0),t);pill('OVER AN HOUR',W/2,560,64,YEL,'#111',t,CU.c6+0.6,CU.c7);
    if(u>1.0){const p=proj(V(-2.1,2.3,1.6),QY.cam);for(let i=0;i<3;i++){const ph=((t*0.9+i/3)%1);txtA('Z',p[0]+ph*90,p[1]-ph*140,40+i*12,1-ph,{fill:'#fff'})}}}
  else{openShot(t-TT);flash(t,CU.c7,0.15);titleS(seg(t,TT-0.36,TT-0.16))}
  vignette();captions(t)};
