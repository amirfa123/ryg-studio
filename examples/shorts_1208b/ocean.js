// ===== What would happen if everyone on Earth jumped into the ocean at once? (crazy what-if, #ocean) =====
const TT=16.7;
const CU={c1:3.98,c2:6.28,c3:8.28,c4:11.5,c4b:12.62,c5:15.05};
guy.outfit({bandana:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF',BLU='#3FA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- tropical day beach + pier ----------
const BC=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  o.water=part(S,new THREE.PlaneGeometry(400,200),toon(0x19C2C9),[0,0,-94],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(400,12),toon(0x43D9D0),[0,0.005,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(400,80),toon(0xF6DFA4),[0,0.03,46],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(400,0.5),basic(0xFFFFFF),[0,0.035,6.1],[1,1,1],[-PI/2,0,0],0);
  o.foam=[];for(let i=0;i<80;i++){const m=part(S,new THREE.PlaneGeometry(1+hash(i)*2.2,0.07),basic(0xD8FBFF),[(hash(i*3)-0.5)*80,0.012,5-hash(i*7)*45],[1,1,1],[-PI/2,0,0],0);m.userData.x0=m.position.x;o.foam.push(m)}
  // pier
  const pr=new THREE.Group();S.add(pr);o.pier=pr;part(pr,new THREE.BoxGeometry(2.4,0.16,16),toon(0xB07A4A),[0,1.0,1.5],[1,1,1],[0,0,0],0.012);for(let i=0;i<16;i++)part(pr,new THREE.PlaneGeometry(2.4,0.03),toon(0x8A5A32),[0,1.085,-6+i],[1,1,1],[-PI/2,0,0],0);
  for(let z=-6;z<=9;z+=3)for(const x of [-1.1,1.1])part(pr,cap(0.12,1.6),toon(0x7A4E2A),[x,0.3,z],[1,1,1],[0,0,0],0.008);
  // measuring pole at pier end
  const rt=canvasTex(64,512);{const c=rt.ctx;c.fillStyle='#fff';c.fillRect(0,0,64,512);for(let i=0;i<=32;i++){c.fillStyle=i%4?'#333':'#E23B3B';c.fillRect(0,i*16,i%4?28:52,i%4?3:6)}rt.tx.needsUpdate=true}
  part(pr,new THREE.BoxGeometry(0.22,2.6,0.08),new THREE.MeshToonMaterial({map:rt.tx,gradientMap:GM}),[-1.35,0.6,-6.0],[1,1,1],[0,0,0],0.006);
  for(let k=-7;k<7;k++)if(Math.abs(k*6+2)>4)palm(S,k*6+2,24+hash(k)*4,1.6,0.15+0.1*hash(k*3),hash(k*5)*6);
  part(S,SPH,toon(0x4FB860),[-40,-1,-80],[18,6,8],[0,0,0],0.02);
  // towel stand
  const ts=new THREE.Group();ts.position.set(5,0.03,9);S.add(ts);o.stand=ts;part(ts,new THREE.BoxGeometry(2.4,1.1,1.0),toon(0xFF6B8A),[0,0.55,0],[1,1,1],[0,0,0],0.012);part(ts,new THREE.BoxGeometry(2.8,0.12,1.4),toon(0xFFFFFF),[0,2.4,0],[1,1,1],[0,0,0],0.01);for(const x of [-1.2,1.2])part(ts,cap(0.05,1.4),toon(0xFFFFFF),[x,1.7,0.5]);
  const tt=canvasTex(512,128);{const c=tt.ctx;c.fillStyle='#2E86DE';c.fillRect(0,0,512,128);c.fillStyle='#fff';c.font='900 80px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText('TOWELS',256,68);tt.tx.needsUpdate=true}
  part(ts,new THREE.PlaneGeometry(2.4,0.6),new THREE.MeshBasicMaterial({map:tt.tx}),[0,2.75,0.2],[1,1,1],[0,0,0],0);ts.visible=false;
  // instanced crowd (tiny yellow round people)
  const N=2600,bG=new THREE.CylinderGeometry(0.2,0.24,0.55,8),hG=new THREE.SphereGeometry(0.2,10,8);
  o.cb=new THREE.InstancedMesh(bG,toon(0x1FA3A0),N);o.ch=new THREE.InstancedMesh(hG,toon(0xFFD23F),N);S.add(o.cb);S.add(o.ch);
  o.cp=[];for(let i=0;i<N;i++)o.cp.push([(hash(i*1.7)-0.5)*70,7+hash(i*3.1)*22,hash(i*5.3)*6]);
  const M=new THREE.Matrix4();o.crowd=(t,hop,lineMode)=>{for(let i=0;i<N;i++){let [x,z,ph]=o.cp[i];if(lineMode){const k=i;x=5+Math.sin(k*0.35)*0.6;z=10.2+k*0.55}
      const y=0.03+(hop?Math.max(0,Math.sin(t*7+ph))*0.5:0.02*Math.sin(t*3+ph));M.makeTranslation(x,y+0.3,z);o.cb.setMatrixAt(i,M);M.makeTranslation(x,y+0.75,z);o.ch.setMatrixAt(i,M)}o.cb.instanceMatrix.needsUpdate=true;o.ch.instanceMatrix.needsUpdate=true};
  o.spray=[];for(let i=0;i<46;i++){const m=part(S,SPH,basic(0xFFFFFF),[0,0,0],[0.14,0.14,0.14],[0,0,0],0);m.visible=false;o.spray.push(m)}
  o.ring=part(S,new THREE.TorusGeometry(1,0.07,8,40),basic(0xFFFFFF),[0,0.03,0],[1,1,1],[PI/2,0,0],0);o.ring.visible=false;
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,400);o.shot=(p,l,fov=34)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);r.render(S,o.cam)};return o})();
function waves(t){BC.foam.forEach((m,i)=>{m.position.x=m.userData.x0+((t*0.6+i)%6)-3})}
function splash(t,t0,x,z){const u=t-t0;BC.spray.forEach((m,i)=>{const on=u>0&&u<1.2;m.visible=on;if(!on)return;const a=hash(i)*PI*2,sp=1.5+hash(i*3)*2.5,vy=3+hash(i*7)*4;m.position.set(x+Math.cos(a)*sp*u,Math.max(0,vy*u-4.9*u*u),z+Math.sin(a)*sp*u)});
  BC.ring.visible=u>0&&u<1.2;if(BC.ring.visible){BC.ring.position.set(x,0.03,z);BC.ring.scale.setScalar(0.5+u*3)}}
// towel on shoulders (guy.up local)
const TW=new THREE.Group();guy.up.add(TW);TW.position.set(0,1.02,0.68);part(TW,new THREE.CylinderGeometry(0.13,0.13,0.62,18),toon(0xFF6B8A),[0,0,0],[1,1,1],[0,0,PI/2],0.008);for(const x of [-0.2,0,0.2])part(TW,new THREE.CylinderGeometry(0.135,0.135,0.05,18),toon(0xFFFFFF),[x,0,0],[1,1,1],[0,0,PI/2],0);
// globe prop on stage
const GL=stageProp('globe',gr=>{const sp=new THREE.Group();sp.position.set(0,1.75,0);gr.add(sp);gr.userData.sp=sp;part(sp,new THREE.SphereGeometry(0.85,40,24),toon(0x2E86DE),[0,0,0],[1,1,1],[0,0,0],0.01);
  for(let i=0;i<16;i++){const a=hash(i*3)*PI*2,b=(hash(i*7)-0.5)*2.2;const v=new THREE.Vector3(Math.cos(b)*Math.cos(a),Math.sin(b),Math.cos(b)*Math.sin(a)).multiplyScalar(0.8);part(sp,SPH,toon(0x5BC26A),[v.x,v.y,v.z],[0.22+0.2*hash(i),0.18+0.15*hash(i*2),0.22],[a,b,0],0)}
  part(gr,cap(0.05,0.7),toon(0x2A2A35),[0,0.5,0]);part(gr,new THREE.CylinderGeometry(0.35,0.4,0.08,20),toon(0x2A2A35),[0,0.04,0]);part(gr,new THREE.TorusGeometry(0.95,0.035,8,40,PI),toon(0xC9A227),[0,1.75,0],[1,1,1],[0,PI/2,0.4],0)});
// ---------- 2D ----------
function counter(v,x,y,size,col){txt(Math.round(v).toLocaleString('en-US'),x,y,size,{fill:col,sw:size*0.18})}
function hairPanel(x,y,s,f,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,860,640,'rgba(255,252,240,0.97)','#111',40);txt('ZOOMED IN 1,000×',0,-255,40,{fill:'#111',stroke:0});
  const hk=easeOut(clamp(f*2));g.fillStyle='#6B4426';g.strokeStyle='#111';g.lineWidth=8;rr(-300,-170,170,330*hk,20);g.fill();g.stroke();txt('HUMAN',-215,215,40,{fill:'#111',stroke:0});txt('HAIR',-215,262,40,{fill:'#111',stroke:0});
  const wk=easeOut(clamp(f*2-1));g.fillStyle='#19C2C9';g.fillRect(70,155-12*wk,260,12*wk+2);g.strokeStyle='#111';g.lineWidth=5;g.strokeRect(70,155-12*wk,260,12*wk+2);txt('SEA LEVEL',200,215,40,{fill:'#111',stroke:0});txt('RISE',200,262,40,{fill:'#111',stroke:0});
  if(f>0.75){arrowSm(200,60,200,130);txtA('TINY!',200,20,64,seg(f,0.75,0.9),{fill:RED,sw:12})}g.restore()}
function arrowSm(x0,y0,x1,y1){g.save();g.strokeStyle=RED;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.beginPath();g.moveTo(x1-22,y1-26);g.lineTo(x1,y1);g.lineTo(x1+22,y1-26);g.stroke();g.restore()}
function drops(t,x,y){for(let i=0;i<8;i++){const k=(t*1.2+hash(i))%1;const xx=x+(hash(i*3)-0.5)*260,yy=y+k*300;g.globalAlpha=1-k;g.fillStyle='#7FE3FF';g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.moveTo(xx,yy-22);g.quadraticCurveTo(xx+16,yy,xx,yy+10);g.quadraticCurveTo(xx-16,yy,xx,yy-22);g.fill();g.stroke()}g.globalAlpha=1}
// ---------- staging ----------
const PZ=-5.2,PY=1.08;
function openShot(tt){waves(tt);BC.crowd(tt,false);BC.stand.visible=false;putGuy(BC.S,0,PY,PZ,PI);const sw=Math.sin(tt*3.2);
  P(tt,{expr:'excited',armL:[0.5+0.25*sw,0.6*sw],armR:[0.5-0.25*sw,-0.6*sw],bendL:0.9,bendR:0.9,curlL:0.6,curlR:0.6,legL:[0.35,0.7,0],legR:[0.35,0.7,0],sitY:-0.1,headPitch:-0.05});
  BC.shot([2.8,2.4,-11.8],[0,2.55,-3],36)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();stageOnly();GL.visible=false;guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);TW.visible=false;BC.spray.forEach(m=>m.visible=false);BC.ring.visible=false;setBG('day');BC.cb.visible=BC.ch.visible=true;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT IF EVERYONE',W/2,200,82,{sw:16});txt('JUMPED IN THE',W/2,310,82,{fill:'#fff',sw:16});txt('OCEAN?!',W/2,450,150,{fill:YEL,sw:28});g.restore();
    comic('8 BILLION',W*0.5,1180,90,t,2.0,{life:1.7,rot:-0.06,fill:CYAN})}
  else if(t<CU.c2){const u=t-CU.c1;waves(t);BC.crowd(t,true);BC.stand.visible=false;const ju=0.35,land=1.25;
    if(u<ju){putGuy(BC.S,0,PY,PZ+0.3-u*2,PI);P(t,{...run(t),expr:'excited'})}
    else if(u<land){const k=(u-ju)/(land-ju);putGuy(BC.S,0,PY+2.0*Math.sin(k*PI)-PY*k-0.3*k*k,PZ-0.4-k*2.6,PI);guy.root.rotation.x=-0.3*k;
      P(t,{expr:k<0.5?'excited':'shocked',legL:[1.6,2.2,0],legR:[1.6,2.2,0],reachL:[0.25,0.75,0.55],reachR:[-0.25,0.75,0.55],curlL:1,curlR:1,headPitch:0.2})}
    else{const k=u-land;putGuy(BC.S,0,-1.75+Math.min(0.3,k*0.6)+0.05*Math.sin(k*5),PZ-3.0,PI);P(t,{expr:'happy',mouth:'grin',armL:[1.2,0],armR:[1.2,0],bendL:0.8,bendR:0.8})}
    splash(t,CU.c1+land,0,PZ-3.0);BC.shot([13,3.0,-5.0],[0,1.9,-7.0],36);flash(t,CU.c1,0.15);
    counter(8e9*easeOut(seg(u,0.2,1.6)),W/2,330,104,YEL);txtA('CANNONBALLS!',W/2,450,72,seg(u,1.2,1.4),{fill:'#fff',sw:15});comic('SPLOOSH!',W*0.5,1150,110,t,CU.c1+land,{life:0.8,rot:-0.08,fill:CYAN})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('teal');GL.visible=true;GL.position.set(0.9,0,0);GL.userData.sp.rotation.y=t*0.8;putGuy(S.S,-0.8,0,0.2,0.35);
    P(t,{expr:u<0.9?'thinking':'excited',armL:[1.25,-0.4],bendL:0.35,curlL:0.05,armR:[0.4,0.3],bendR:1.5,curlR:0.8,headYaw:0.35});
    S.shot([0,1.9,9.6],[0.05,1.55,0]);flash(t,CU.c2,0.15);
    pill('OCEANS = 71% OF EARTH',W/2,330,62,BLU,'#fff',t,CU.c2,CU.c3);if(u>0.8){txtA('1.3 BILLION km³',W/2,1180,92,seg(u,0.8,1.0),{fill:CYAN,sw:18});txtA('OF WATER',W/2,1280,60,seg(u,0.9,1.1),{fill:'#fff',sw:12})}
    comic('HUGE',W*0.8,700,100,t,CU.c2+0.6,{life:0.8,rot:0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;waves(t);BC.crowd(t,false);BC.stand.visible=false;putGuy(BC.S,0.3,PY,PZ+0.4,2.2);
    P(t,{expr:u<1.4?'confused':'shocked',headPitch:0.35,armL:[0.35,0.2],armR:[0.4,0],bendL:1.6,bendR:1.4,curlL:0.8,reachR:[-0.15,1.85,0.35],poleR:[-1,-0.5,0],curlR:0.6,legL:[0.2,0.4,0],legR:[0.2,0.4,0],sitY:-0.06});
    BC.shot(mix([5.8,2.3,-10.2],[5.2,2.1,-9.4],ease(seg(u,0,3.2))),[0.4,2.75,-5.4],36);flash(t,CU.c3,0.15);
    pill('SEA LEVEL RISE?',W/2,330,62,CYAN,'#111',t,CU.c3,CU.c3+1.0);if(u>0.5)hairPanel(W/2,500,0.85*pop(t,CU.c3+0.5),seg(u,0.6,2.6),t);
    comic('THAT\'S IT?!',W*0.5,1180,90,t,CU.c3+2.4,{life:0.8,rot:-0.06,fill:ORG})}
  else if(t<CU.c4b){const u=t-CU.c4;waves(t);BC.crowd(t,false);BC.stand.visible=false;BC.cb.visible=BC.ch.visible=false;putGuy(BC.S,0,PY,7.6,0.2);const sh=Math.sin(t*40)*0.02;
    P(t,{expr:'shocked',armL:[0.5,0.6],armR:[0.5,0.6],bendL:2.0,bendR:2.0,curlL:1,curlR:1,headRoll:sh*3,jump:sh});
    BC.shot([1.6,2.8,13.8],[0,2.3,7.6],36);flash(t,CU.c4,0.15);pill('THE REAL PROBLEM?',W/2,330,66,RED,'#fff',t,CU.c4,CU.c4b);drops(t,W*0.42,900)}
  else if(t<CU.c5){const u=t-CU.c4b;waves(t);BC.crowd(t,false,true);BC.stand.visible=true;TW.visible=true;putGuy(BC.S,3.2,0.03,10.6,0.6);
    P(t,{expr:u<1.0?'smug':'panic',reachL:[0.36,1.02,0.66],reachR:[-0.36,1.02,0.66],poleL:[1,-1,0],poleR:[-1,-1,0],curlL:1,curlR:1,headYaw:u<1.0?0:0.8,look:u<1.0?0:0.8});
    const k=ease(seg(u,0.7,2.2));BC.shot(mix([4.6,2.3,16.4],[-6,6,6],k),mix([3.4,1.5,10.4],[5,0.5,26],k),36);flash(t,CU.c4b,0.15);
    txtA('8,000,000,000',W/2,330,104,seg(u,0.9,1.1),{fill:YEL,sw:18});txtA('TOWELS NEEDED',W/2,450,70,seg(u,1.0,1.2),{fill:'#fff',sw:15});comic('UH OH',W*0.25,1150,100,t,CU.c4b+1.6,{life:0.8,rot:-0.1,fill:PINK})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c5,0.15)}
  vignette();captions(t)};
