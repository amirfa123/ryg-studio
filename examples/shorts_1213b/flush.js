// ===== What would happen if everyone on Earth flushed the toilet at the same time? (crazy what-if, everyone family) =====
const TT=22.0;
const CU={c1:3.93,c2:6.21,c3:7.54,c4:11.5,c5:13.57,c6:15.82,c7:17.75,c8:20.43};
guy.outfit({crown:1});
// ---------- bathroom guy ----------
function bathGuy(t,fk,expr,o={}){const B=scene('bath');putGuy(B.S,0.05,0,-0.85,-0.55);B.handle.rotation.z=-0.5*fk;B.water.rotation.z=t*(2+10*fk);
  P(t,{expr,reachR:(()=>{const v=L(-1.0,1.18-0.06*fk,-1.72);return v})(),poleR:[-1,-0.6,0],curlR:0.6,armL:[0.45,0.3],bendL:1.1,curlL:0.5,...o});return B}
function bathOpen(tt){const B=bathGuy(tt,0,'smug',{headYaw:0.35,mouth:'grin',jump:0.01*Math.sin(tt*3)});B.water.material.color.set(0x5CC8FF);
  B.shot(mix([1.2,2.5,7.4],[1.0,2.35,6.6],ease(seg(tt,0,CU.c1))),[-0.55,1.15,-1.2]);setBG('linear-gradient(#BFE6E0,#E9FBF8)')}
// ---------- field of toilets (instanced) ----------
const TF=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(600,600),toon(0x9FD8F0),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  const N=2400,bowl=new THREE.CylinderGeometry(0.34,0.24,0.5,14);bowl.translate(0,0.25,0.1);const tank=new THREE.BoxGeometry(0.66,0.55,0.24);tank.translate(0,0.78,-0.26);const lid=new THREE.CylinderGeometry(0.36,0.36,0.05,14);lid.translate(0,0.53,0.1);
  const M=toon(0xF7F9FC);o.b=new THREE.InstancedMesh(bowl,M,N);o.k=new THREE.InstancedMesh(tank,M,N);o.l=new THREE.InstancedMesh(lid,toon(0xFFFFFF),N);S.add(o.b,o.k,o.l);
  const m=new THREE.Matrix4();o.P=[];let i=0;for(let r2=0;r2<60;r2++)for(let c=0;c<40;c++){const x=(c-19.5)*1.5+(r2%2)*0.75,z=-2.4-r2*1.5;if(Math.abs(x)<1.2&&r2<1){o.P.push(null);m.makeTranslation(0,-50,0)}else{o.P.push([x,z]);m.makeTranslation(x,0,z)}o.b.setMatrixAt(i,m);o.k.setMatrixAt(i,m);o.l.setMatrixAt(i,m);i++}
  o.n=i;o.b.count=o.k.count=o.l.count=i;
  o.show=k=>{const n=Math.floor(o.n*clamp(k));o.b.count=o.k.count=o.l.count=n};
  o.cam=new THREE.PerspectiveCamera(36,W/H,0.1,400);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#3E9BFF 0%,#8FD2FF 50%,#E6F7FF 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- outdoor olympic pool ----------
const PL=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(200,200),toon(0xE8E1D2),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.BoxGeometry(25,0.1,50),toon(0x2E9BEA),[0,0.01,-26],[1,1,1],[0,0,0],0);
  for(let l=0;l<=10;l++)part(S,new THREE.BoxGeometry(0.12,0.08,50),basic(l%2?0xFFD23F:0xFF4A4A),[-12.5+l*2.5,0.07,-26],[1,1,1],[0,0,0],0);
  for(let l=0;l<10;l++){part(S,new THREE.BoxGeometry(0.2,0.02,46),basic(0x1B6FB8),[-11.25+l*2.5,0.065,-26],[1,1,1],[0,0,0],0);const bl=new THREE.Group();bl.position.set(-11.25+l*2.5,0,-0.4);S.add(bl);part(bl,new THREE.BoxGeometry(0.6,0.7,0.6),toon(0xF4F4F8),[0,0.35,0],[1,1,1],[0,0,0],0.012);part(bl,new THREE.BoxGeometry(0.62,0.08,0.62),toon(0x3FA8FF),[0,0.72,0],[1,1,1],[0,0,0],0.008)}
  for(let k=0;k<5;k++)part(S,new THREE.BoxGeometry(34,0.6,1.4),toon([0xFF5E8A,0x3FA8FF,0xFFD23F,0x5BE37A,0xB59CFF][k]),[0,0.3+k*0.6,-54-k*1.4],[1,1,1],[0,0,0],0.015);
  for(const x of [-15,15])for(let k=0;k<6;k++)part(S,new THREE.BoxGeometry(1.2,0.5+k*0.5,6),toon(0xC9D3E6),[x+(x<0?-k*1.3:k*1.3),(0.5+k*0.5)/2,-30],[1,1,1],[0,0,0],0.012);
  o.cam=new THREE.PerspectiveCamera(34,W/H,0.1,300);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#2F8CFF 0%,#8FD2FF 60%,#FFF3D6 100%)');r.setClearColor(0,0);r.render(S,o.cam)};return o})();
// ---------- 2D ----------
function jug(x,y,s,k){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=8;g.fillStyle='rgba(255,255,255,0.85)';rr(-90,-140,180,260,30);g.fill();g.stroke();g.save();g.beginPath();rr(-86,-136,172,252,26);g.clip();g.fillStyle='#3FA8FF';const h=252*clamp(k);g.fillRect(-90,116-h,180,h);g.fillStyle='rgba(255,255,255,0.35)';g.fillRect(-60,116-h,20,h);g.restore();
  rr(-40,-180,80,44,10);g.fillStyle='#FF8A3D';g.fill();g.stroke();for(let i=1;i<6;i++){g.beginPath();g.moveTo(60,116-i*42);g.lineTo(86,116-i*42);g.stroke()}txt(Math.round(6*clamp(k))+' L',0,0,64,{fill:'#fff',sw:12});g.restore()}
function drop2(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#3FA8FF';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.moveTo(0,-34);g.bezierCurveTo(18,-8,26,6,26,16);g.arc(0,16,26,0,PI);g.bezierCurveTo(-26,6,-18,-8,0,-34);g.fill();g.stroke();g.restore()}
function splash2(t,t0,cx,cy,n=36){const d=t-t0;if(d<0||d>1.3)return;g.save();for(let i=0;i<n;i++){const a=-PI/2+(hash(i)-0.5)*2.6,v=420+hash(i*3)*700;const x=cx+Math.cos(a)*v*d,y=cy+Math.sin(a)*v*d+1100*d*d;g.globalAlpha=1-d/1.3;g.fillStyle=i%2?'#3FA8FF':'#8FD8FF';g.beginPath();g.arc(x,y,12+hash(i*5)*16,0,7);g.fill()}g.restore()}
function swirl(x,y,R,t,col='#3FA8FF'){g.save();g.translate(x,y);g.rotate(t*6);g.strokeStyle=col;g.lineCap='round';for(let k=0;k<3;k++){g.lineWidth=14-k*3;g.beginPath();for(let i=0;i<60;i++){const a=i/60*PI*3+k*2.1,rr2=R*(1-i/60);i?g.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2):g.moveTo(Math.cos(a)*rr2,Math.sin(a)*rr2)}g.stroke()}g.restore()}
function tvHockey(R,t){tvDraw(R,(c,w,h)=>{c.fillStyle='#EAF6FF';c.fillRect(0,0,w,h);c.strokeStyle='#D33';c.lineWidth=8;c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke();c.strokeStyle='#36C';c.beginPath();c.moveTo(w*0.3,0);c.lineTo(w*0.3,h);c.moveTo(w*0.7,0);c.lineTo(w*0.7,h);c.stroke();c.strokeStyle='#D33';c.lineWidth=5;c.beginPath();c.arc(w/2,h/2,50,0,7);c.stroke();
  c.fillStyle='#111';c.beginPath();c.arc(w/2+180*Math.sin(t*3),h/2+80*Math.cos(t*2.3),10,0,7);c.fill();for(let i=0;i<6;i++){c.fillStyle=i%2?'#D33':'#2A4FD0';c.beginPath();c.arc(w/2+220*Math.sin(t*1.7+i*1.6),h/2+110*Math.sin(t*2.1+i),18,0,7);c.fill();c.strokeStyle='#111';c.lineWidth=3;c.stroke()}
  c.fillStyle='rgba(0,0,0,0.7)';c.fillRect(20,20,170,44);c.fillStyle='#fff';c.font='900 28px Inter';c.fillText('2ND  15:42',34,52)})}
// ---------- render ----------
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){bathOpen(t);
    const a=easeOut(seg(t,0.15,0.45))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT IF EVERYONE',W/2,200,80,{sw:16});txt('FLUSHED',W/2,320,140,{fill:CYAN,sw:26});txt('AT ONCE?!',W/2,470,130,{fill:'#fff',sw:24});g.restore();
    comic('8 BILLION',W*0.72,1120,80,t,1.6,{life:1.4,rot:0.08,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;const fk=seg(u,0.15,0.35)*(1-seg(u,1.4,1.7));const B=bathGuy(t,fk,u<0.4?'determined':'happy',{mouth:'grin',headYaw:0.6,headPitch:0.25,lookY:-0.6});B.water.material.color.set(0x5CC8FF);
    B.shot(mix([2.4,2.5,6.6],[2.0,2.4,6.0],ease(seg(u,0,2.3))),[-0.6,1.15,-1.3]);flash(t,CU.c1,0.15);
    const tp=proj(V(-1.3,0.62,-1.4),B.cam);if(u>0.35)swirl(tp[0],tp[1]-10,90*Math.min(1,(u-0.35)*3),t);comic('FLUSH!',W*0.3,700,110,t,CU.c1+0.3,{life:0.8,rot:-0.1,fill:CYAN});
    jug(W*0.8,880,0.95*pop(t,CU.c1+0.6),seg(u,0.8,2.1));for(let i=0;i<4;i++){const ph=((u*1.8+i/4)%1);if(u>0.7)drop2(W*0.8,590+ph*160,0.6*(1-ph*0.4))}
    pill('ONE FLUSH ≈ 6 LITERS',W/2,240,64,BLU,'#fff',t,CU.c1+0.5,CU.c2)}
  else if(t<CU.c3){const u=t-CU.c2;TF.show(easeOut(seg(u,0,1.1)));putGuy(TF.S,0,0,-0.6,0);
    P(t,{expr:'excited',mouth:'grin',armL:[2.5,0.2],armR:[2.5,-0.2],bendL:0.6,bendR:0.6,curlL:0,curlR:0,jump:0.12*Math.abs(Math.sin(u*7))});
    const k=ease(seg(u,0,1.3));TF.shot(mix([0,2.4,6.2],[0,6.5,10.5],k),mix([0,1.3,-2],[0,0.4,-14],k));flash(t,CU.c2,0.15);
    const[sx,sy]=shake(t,CU.c2+0.1,0.3,10);txt('× 8,000,000,000',W/2+sx,300+sy,110*pop(t,CU.c2+0.05),{fill:YEL,sw:22});
    for(let i=0;i<5;i++)comic('FLUSH!',W*(0.15+0.18*i),620+((i*137)%260),56,t,CU.c2+0.3+i*0.15,{life:0.5,rot:(i%2?0.1:-0.1),fill:CYAN})}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(PL.S,1.2,0,1.6,-0.35);const jp=Math.max(0,Math.sin(seg(u,2.05,2.65)*PI))*0.5;
    P(t,{expr:u<1.8?'shocked':'excited',wide:u<1.8,mouth:u<1.8?'o':'grin',mouthSize:1.1,...(u<1.8?{reachL:guy.bellyPoint(0.3,0.9,0.6,0,0.25),reachR:guy.bellyPoint(-0.3,0.9,0.6,0,0.25),poleL:[1,0,0],poleR:[-1,0,0],curlL:0.7,curlR:0.7}:{armL:[2.6,0.1],armR:[2.6,-0.1],bendL:0.5,bendR:0.5,curlL:1,curlR:1}),jump:jp});
    PL.shot(mix([4.2,3.2,9.5],[2.8,3.0,8.2],ease(seg(u,0,3.9))),[-0.6,1.5,-6]);flash(t,CU.c3,0.15);
    const n=Math.round(lerp(0,50000000000,easeOut(seg(u,0.1,1.5))));panel(W/2,300,920,200,'rgba(10,12,25,0.9)',CYAN,40);txt(n.toLocaleString('en-US')+' L',W/2,280,n>9999999999?92:100,{fill:CYAN,sw:16});txt('OF WATER · ALL AT ONCE',W/2,360,40,{fill:'#fff',sw:0,stroke:0});
    if(u>1.7){g.save();g.globalAlpha=easeOut(seg(u,1.7,2.0));poolGrid(W/2,700,seg(u,1.7,3.3),t);g.restore();txt('≈ 20,000 OLYMPIC POOLS',W/2,1010,62*pop(t,CU.c3+2.0),{fill:YEL,sw:14})}
    comic('WOW!',W*0.25,1180,90,t,CU.c3+2.1,{life:0.9,rot:-0.1,fill:PINK})}
  else if(t<CU.c5){const u=t-CU.c4;const R=scene('room');putGuy(R.S,0,0,1.5,PI);tvHockey(R,t);
    const ch=Math.max(0,Math.sin(u*9));P(t,{...SIT,expr:'excited',mouth:'grin',armL:[2.3+0.25*ch,0.3],armR:[2.3+0.25*Math.max(0,Math.sin(u*9+1.5)),-0.3],bendL:0.5,bendR:0.5,curlL:1,curlR:1,headPitch:-0.05});
    R.shot(mix([1.9,3.4,9.0],[1.6,3.2,8.3],ease(seg(u,0,2.1))),[-0.3,1.5,-1.0]);setBG('room');flash(t,CU.c4,0.15);
    pill('BIG HOCKEY FINAL · CANADA',W/2,240,58,'#D33','#fff',t,CU.c4+0.1,CU.c5);comic('GO GO GO!',W*0.3,1120,76,t,CU.c4+0.6,{life:1.0,rot:-0.08,fill:YEL})}
  else if(t<CU.c6){const u=t-CU.c5;const R=scene('room');tvHockey(R,0);const rise=ease(seg(u,0,0.35)),go=ease(seg(u,1.5,2.25));putGuy(R.S,0,0,lerp(1.5,0.78,rise),lerp(PI,2.1,rise)+0.25*Math.sin(u*5)*go);
    const dn=Math.abs(Math.sin(u*10));P(t,{expr:'panic',wide:true,mouth:'o',mouthSize:1.0,legL:[0.4*Math.sin(u*10),0.3*dn,0],legR:[-0.4*Math.sin(u*10),0.3*(1-dn),0],reachL:guy.bellyPoint(0.4,-0.5,1,0,0.06),reachR:guy.bellyPoint(-0.4,-0.5,1,0,0.06),poleL:[1,-0.5,0],poleR:[-1,-0.5,0],curlL:0.6,curlR:0.6,jump:0.04*dn,...(u<0.35?{...SIT,sitY:lerp(-0.27,0,rise)}:{})});
    R.shot([6.6,3.4,-2.6],[0.4,2.2,0.8]);setBG('room');flash(t,CU.c5,0.15);
    g.save();g.globalAlpha=easeOut(seg(u,0.1,0.4));hockeyChart(W/2,560,820,420,seg(u,0.2,1.9),t);g.restore();
    comic('INTERMISSION!',W/2,1180,84,t,CU.c5+1.1,{life:1.1,rot:-0.05,fill:PINK})}
  else if(t<CU.c7){const u=t-CU.c6;const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#1F4FA8,#081633 75%)');putGuy(S.S,0,0,0,0.15);
    P(t,{expr:u<0.9?'scared':'confused',mouth:'o',mouthSize:0.8,reachL:L(0.38,2.45,0.25),reachR:L(-0.38,2.45,0.25),poleL:[1,0.3,-0.4],poleR:[-1,0.3,-0.4],curlL:0.5,curlR:0.5,headRoll:0.08*Math.sin(u*4)});
    S.shot(mix([0.3,1.6,10.5],[0.2,1.6,9.6],ease(seg(u,0,1.9))),[0,2.3,0]);flash(t,CU.c6,0.15);
    const bk=seg(u,0.9,1.3);pipe2D(W/2,470,900,t,bk);plant2D(W/2,700,1.0,bk,t);
    pill('NOT BUILT FOR THE WHOLE PLANET',W/2,240,50,RED,'#fff',t,CU.c6+0.3,CU.c7)}
  else if(t<CU.c8){const u=t-CU.c7;const stage=u<1.04?0:u<1.96?1:2;
    const back=stage==2?ease(seg(u,1.96,2.3)):0;
    const B=bathGuy(t,stage?1:0.3,stage==0?'confused':stage==1?'scared':'panic',{headPitch:stage==0?0.35:0.1,headYaw:stage==0?0.2:0.6,wide:stage>0,mouth:stage?'o':'smile',mouthSize:1.1,...(stage==2?{reachR:undefined,armR:[2.4,-0.3],armL:[2.4,0.3],bendL:0.5,bendR:0.5,curlL:0,curlR:0,jump:0.18*Math.sin(seg(u,1.96,2.5)*PI)}:{})});
    if(stage==2)holder.position.set(0.05+0.3*back,0,-0.85+0.35*back);
    B.water.material.color.set(stage==0?0x7FA6A0:0x8A7A40);
    const[sx,sy]=shake(t,CU.c7+(stage==1?1.04:0.1),0.5,0.08);B.shot([1.3+sx,2.3+sy,6.3],[-0.6,1.1,-1.3]);flash(t,CU.c7,0.12);
    const tp=proj(V(-1.3,0.62,-1.4),B.cam);swirl(tp[0],tp[1]-10,70,t*(stage?2:0.6),stage?'#8A7A40':'#5E9C96');
    if(stage==1){g.fillStyle=`rgba(255,40,40,${0.12*(0.5+0.5*Math.sin(t*14))})`;g.fillRect(0,0,W,H)}
    comic('GURGLE...',W*0.32,430,110,t,CU.c7+0.05,{life:1.0,rot:-0.08,fill:'#8BD15A'});comic('BACKUP!',W*0.66,430,120,t,CU.c7+1.06,{life:0.9,rot:0.08,fill:ORG});comic('SPLASH!',W*0.5,430,140,t,CU.c7+1.98,{life:0.6,rot:-0.05,fill:CYAN});
    splash2(t,CU.c7+1.98,tp[0],tp[1]-20)}
  else{const tt=t-TT;bathOpen(tt);flash(t,CU.c8,0.15)}
  vignette();captions(t)};
