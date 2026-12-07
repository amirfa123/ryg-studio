// ===== Why does your brain love playing the same song on repeat? (body/everyday) =====
const TT=18.95;
const CU={c1:3.6,c2:6.88,c3:9.4,c4:11.4,c5:12.85,c6:15.0,c7:17.25};
guy.outfit({headphones:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const R=scene('room');R.cam.fov=50;R.cam.updateProjectionMatrix();
// recolor room to a teal/pink bedroom so it doesn't look like the gaming videos
R.S.traverse(o=>{if(o.isMesh&&o.material&&o.material.color){const h=o.material.color.getHex();if(h===0x5B3E8C)o.material.color.set(0x2E6E8E);if(h===0x4A3275)o.material.color.set(0x245A75);if(h===0x2FB5A8)o.material.color.set(0xFF7AAE)}});
// phone on right hand
const PH=new THREE.Group();guy.arms.R.userData.hd.add(PH);PH.position.set(0,-0.2,0.06);PH.rotation.set(-PI/2,0,0);
part(PH,new THREE.BoxGeometry(0.17,0.32,0.03),toon(0x1C1C26),[0,0,0],[1,1,1],[0,0,0],0.006);const PHS=canvasTex(128,240);part(PH,new THREE.PlaneGeometry(0.15,0.29),new THREE.MeshBasicMaterial({map:PHS.tx}),[0,0,0.017],[1,1,1],[0,0,0],0);
function phoneScreen(t){const c=PHS.ctx;const gr=c.createLinearGradient(0,0,0,240);gr.addColorStop(0,'#FF3DA6');gr.addColorStop(1,'#5A2AA8');c.fillStyle=gr;c.fillRect(0,0,128,240);c.fillStyle='#fff';c.fillRect(24,30,80,80);c.fillStyle='#FF3DA6';c.beginPath();c.arc(64,70,24,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,0.4)';c.fillRect(14,150,100,8);c.fillStyle='#fff';c.fillRect(14,150,100*((t*0.15)%1),8);c.font='900 40px Inter';c.textAlign='center';c.fillText('↻',64,215);PHS.tx.needsUpdate=true}
// speakers on the TV stand (pulse on the drop)
const SPK=[];for(const x of [-1.9,1.9]){const s=new THREE.Group();s.position.set(x,0.7,-2.6);R.S.add(s);part(s,new THREE.BoxGeometry(0.55,0.9,0.5),toon(0x1B1B26),[0,0.45,0],[1,1,1],[0,0,0],0.012);
  const cone=part(s,new THREE.CylinderGeometry(0.17,0.17,0.04,24),toon(0x55556A),[0,0.58,0.26],[1,1,1],[PI/2,0,0],0.006);part(s,new THREE.CylinderGeometry(0.08,0.08,0.04,20),toon(0x55556A),[0,0.22,0.26],[1,1,1],[PI/2,0,0],0.006);SPK.push({s,cone})}
// party lights (colored spheres on ceiling line)
const LGT=[];for(let i=0;i<7;i++)LGT.push(part(R.S,SPH,basic(0xffffff),[-3+i,3.6,-3.3],[0.12,0.12,0.12],[0,0,0],0));
function lightsOn(t,on){LGT.forEach((l,i)=>{const cs=[0xFF3DA6,0x3FF0FF,0xFFD23F,0x5BE37A,0x9B6BFF];l.material.color.set(on?cs[(i+Math.floor(t*6))%5]:0x666677)})}
function tvSong(t,big){tvDraw(R,(c,w,h)=>{const gr=c.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#2A0E5A');gr.addColorStop(1,'#FF3DA6');c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,0.85)';
  for(let i=0;i<32;i++){const v=0.3+0.7*Math.abs(Math.sin(i*1.7+t*(big?14:6)))*(big?1:0.6);c.fillRect(30+i*18,h/2-v*120,10,v*240)}c.font='900 44px Inter';c.textAlign='center';c.fillStyle='#fff';c.fillText(big?'THE DROP!!':'NOW PLAYING  ↻',w/2,58)})}
// ---------- 2D ----------
function notes(t,x,y,n=4){g.save();for(let i=0;i<n;i++){const k=(t*0.6+i/n)%1;g.globalAlpha=Math.sin(k*PI);const xx=x+Math.sin(k*6+i)*60+i*30-45,yy=y-k*260;g.fillStyle=[PINK,CYAN,YEL,GRN][i%4];g.strokeStyle='#111';g.lineWidth=6;
  g.beginPath();g.ellipse(xx,yy,20,15,-0.4,0,7);g.fill();g.stroke();g.fillRect(xx+14,yy-70,8,70);g.strokeRect(xx+14,yy-70,8,70);g.beginPath();g.moveTo(xx+22,yy-70);g.quadraticCurveTo(xx+50,yy-55,xx+42,yy-30);g.lineWidth=8;g.stroke()}g.restore()}
function brain(x,y,s,glow=0,t=0){g.save();g.translate(x,y);g.scale(s,s);if(glow>0){g.shadowColor=YEL;g.shadowBlur=60*glow}
  g.fillStyle='#FF9AC6';g.strokeStyle='#111';g.lineWidth=20;for(const sx of [-60,60]){g.beginPath();g.ellipse(sx,0,120,105,0,0,7);g.stroke()}g.shadowBlur=0;for(const sx of [-60,60]){g.beginPath();g.ellipse(sx,0,120,105,0,0,7);g.fill()}
  g.strokeStyle='#C2477E';g.lineWidth=9;g.lineCap='round';for(const [a,b,c,d] of [[-140,-30,-80,10],[-110,40,-40,20],[-60,-70,-20,-20],[20,-60,80,-30],[40,30,120,10],[90,-10,150,40],[-10,60,40,80]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c)/2,b-30,c,d);g.stroke()}
  g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(0,-95);g.lineTo(0,95);g.stroke();g.restore()}
function waveform(x,y,w,h,ph,fav,t,learn=1){g.save();panel(x,y,w+60,h+90,'rgba(10,12,25,0.9)',CYAN,30);const x0=x-w/2,n=46;
  for(let i=0;i<n;i++){const u=i/n,xx=x0+u*w;const amp=(0.25+0.55*Math.abs(Math.sin(i*0.9))*Math.abs(Math.sin(i*0.23)))*(u>fav-0.04&&u<fav+0.12?1.6:1);const known=u<learn;
    g.fillStyle=u<ph?(known?CYAN:'#3A6A7A'):(known?'rgba(63,240,255,0.45)':'rgba(255,255,255,0.15)');const hh=Math.min(h*0.95,amp*h*0.6);rr(xx,y-hh/2,w/n*0.6,hh,4);g.fill()}
  // favorite part marker
  g.fillStyle=PINK;g.globalAlpha=0.25;g.fillRect(x0+(fav-0.04)*w,y-h/2,0.16*w,h);g.globalAlpha=1;txt('★ FAV PART',x0+(fav+0.04)*w,y-h/2-14,30,{fill:PINK,stroke:0});
  g.fillStyle='#fff';g.fillRect(x0+ph*w-3,y-h/2-6,6,h+12);g.beginPath();g.arc(x0+ph*w,y-h/2-6,12,0,7);g.fill();g.restore()}
function meter(x,y,w,f,lab,col){g.save();txt(lab,x,y-54,40,{fill:col,sw:10});g.fillStyle='rgba(0,0,0,0.5)';rr(x-w/2,y-26,w,52,26);g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke();if(f>0.01){g.fillStyle=col;rr(x-w/2+5,y-21,Math.max(42,(w-10)*clamp(f)),42,21);g.fill()}g.restore()}
function dopa(x,y,t,n,on){if(!on)return;g.save();for(let i=0;i<n;i++){const k=(t*0.9+hash(i)*1)%1,a=hash(i*3)*PI*2,rad=40+k*220;g.globalAlpha=1-k;g.fillStyle=i%2?YEL:'#FF7AE0';g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.arc(x+Math.cos(a)*rad,y+Math.sin(a)*rad*0.8,10+6*(1-k),0,7);g.fill();g.stroke()}g.restore()}
function chart(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,700,560,'rgba(255,248,232,0.97)','#111',36);g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-280,-200);g.lineTo(-280,200);g.lineTo(300,200);g.stroke();
  txt('HOW MUCH YOU LIKE IT',-30,-240,32,{fill:'#111',stroke:0});txt('TIMES YOU HEARD IT →',30,240,30,{fill:'#111',stroke:0});
  const hs=[60,110,170,220,270,320];hs.forEach((hh,i)=>{const k=clamp(f*6-i);if(k<=0)return;g.fillStyle=[CYAN,GRN,YEL,ORG,PINK,PUR][i];g.strokeStyle='#111';g.lineWidth=6;rr(-240+i*88,200-hh*k,62,hh*k,8);g.fill();g.stroke()});
  if(f>0.9)heart(230,-150,1.0*backOut(seg(f,0.9,1)));g.restore()}
// ---------- staging ----------
const O0=[2.7,2.7,-2.5],OL=[0,1.45,1.6];
function couch(t,o={}){putGuy(R.S,0,0.12,1.75,PI);PH.visible=false;lightsOn(t,false);SPK.forEach(k=>k.s.scale.setScalar(1));P(t,{...SIT,...o})}
function openShot(tt){tvSong(tt,false);clockDraw(R,10,10);PH.visible=true;phoneScreen(tt);putGuy(R.S,0,0.12,1.75,PI);lightsOn(tt,false);SPK.forEach(k=>k.s.scale.setScalar(1));
  const b=Math.sin(tt*2*PI*2.1);P(tt,{...SIT,expr:'happy',reachR:[-0.12,1.3,0.62],poleR:[-1,-0.5,0],curlR:0.6,twistR:0.2,armL:[0.5,0.3],bendL:1.2,curlL:0.4,headPitch:0.1+0.08*b,headRoll:0.04*b,jump:0.01*b});
  R.shot(mix(O0,[2.3,2.55,-2.1],ease(seg(tt,0,CU.c1))),OL)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);PH.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHY DOES YOUR BRAIN LOVE',W/2,190,64,{sw:14});txt('THE SAME SONG',W/2,300,108,{fill:YEL,sw:22});txt('ON REPEAT?',W/2,430,128,{fill:PINK,sw:26});g.restore();
    notes(t,W*0.2,1250);notes(t+0.5,W*0.8,1200,3);pill('↻ PLAY #'+(46+Math.floor(t/1.2)),W/2,600,52,CYAN,'#111',t,1.0,CU.c1)}
  else if(t<CU.c2){const u=t-CU.c1;const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#3A2A7A,#120A2E 80%)');putGuy(S.S,0.6,0,0,-0.35);
    const b=Math.sin(t*2*PI*2.1);P(t,{expr:u<1.6?'thinking':'happy',armL:[0.9,0.4],bendL:1.6,curlL:0.8,armR:[0.3,0],bendR:0.6,headPitch:0.06*b,headRoll:0.05*b,headYaw:0.25});
    S.shot(mix([0,3.0,11],[0,2.9,10.2],ease(seg(u,0,3.3))),[0,2.6,0]);flash(t,CU.c1,0.15);
    brain(W*0.5,470,1.1*pop(t,CU.c1+0.05),0,t);const L=lerp(0.15,0.9,ease(seg(u,0.3,3.0)));
    txt('LEARNING THE SONG… '+Math.round(L*100)+'%',W/2,650,48,{fill:CYAN,sw:12});waveform(W/2,960,780,150,(u*0.35)%1,0.62,t,L);
    pill('REPLAY #'+(49+Math.floor(u/0.8)),W*0.5,770,46,PINK,'#fff',t,CU.c1+0.2,CU.c2);comic('AGAIN!',W*0.2,1330,84,t,CU.c1+1.4,{life:0.7,rot:-0.12,fill:YEL})}
  else if(t<CU.c3){const u=t-CU.c2;tvSong(t,false);PH.visible=true;phoneScreen(t);couch(t);PH.visible=true;
    const lean=ease(seg(u,0,1.2));P(t,{...SIT,expr:u<1.0?'smug':'excited',reachR:[-0.12,1.3,0.62],poleR:[-1,-0.5,0],curlR:0.6,twistR:0.2,armL:[1.9,0.3],bendL:0.8,curlL:0.5,headPitch:0.18*lean,jump:0.01*Math.sin(t*12)});
    R.shot(mix([-2.7,2.6,-2.6],[-2.3,2.5,-2.2],ease(seg(u,0,2.5))),[0,1.45,1.6]);flash(t,CU.c2,0.15);
    const ph=lerp(0.25,0.56,seg(u,0,2.5));waveform(W/2,430,820,170,ph,0.62,t,1);txt('IT\'S COMING…',W/2,640,64,{fill:YEL,sw:14});meter(W/2,800,640,ph/0.6,'ANTICIPATION',ORG)}
  else if(t<CU.c4){const u=t-CU.c3;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#5A1A6E,#14061E 80%)');putGuy(S.S,0.4,0,0,-0.3);
    P(t,{expr:'excited',armL:[1.2,0.5],armR:[1.2,0.5],bendL:1.5,bendR:1.5,curlL:1,curlR:1,headPitch:-0.08,jump:0.02*Math.abs(Math.sin(t*14))});
    S.shot(mix([-1.6,2.8,10.5],[-1.3,2.8,9.6],ease(seg(u,0,2))),[0,3.0,0]);flash(t,CU.c3,0.15);
    const gl=seg(u,0.3,1.2);brain(W/2,520,1.25*pop(t,CU.c3),gl,t);dopa(W/2,520,t,26,u>0.5);txt('DOPAMINE!',W/2,760,96,{fill:YEL,sw:20});
    waveform(W/2,950,760,130,lerp(0.52,0.6,seg(u,0,2)),0.62,t,1);meter(W/2,1160,560,0.25+0.75*gl,'REWARD — BEFORE THE DROP',PINK)}
  else if(t<CU.c5){const u=t-CU.c4;tvSong(t,true);putGuy(R.S,-2.1,0,0.4,PI*0.8);lightsOn(t,true);const bt=Math.abs(Math.sin(t*2*PI*2.1));SPK.forEach(k=>k.s.scale.setScalar(1+0.08*bt));
    const jumpH=u<0.5?0.5*Math.sin(u/0.5*PI):0.08*bt;P(t,{expr:'excited',armL:[2.6,0.3*Math.sin(t*9)],armR:[2.6,-0.3*Math.sin(t*9)],bendL:0.5,bendR:0.5,curlL:1,curlR:1,legL:[0.4*bt,0.5*bt,0],legR:[0.1,0.2,0],jump:jumpH,headPitch:-0.1*bt});
    R.shot(mix([1.0,2.3,-3.0],[0.7,2.2,-2.6],ease(seg(u,0,1.4))),[-1.9,1.7,0.4]);flash(t,CU.c4,0.2);
    comic('DROP!!',W*0.5,560,170,t,CU.c4+0.05,{life:1.3,rot:-0.08,fill:PINK});dopa(W*0.5,1000,t,18,true)}
  else if(t<CU.c6){const u=t-CU.c5;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#1E6E7A,#082428 80%)');putGuy(S.S,-0.3,0,0,0.6);
    P(t,{expr:u<1.0?'thinking':'smug',armL:[1.5,0.6],bendL:0.4,curlL:0,armR:[0.4,0],bendR:1.2,curlR:0.7,headYaw:0.5});
    S.shot(mix([0.3,2.8,10],[0.3,2.7,9.2],ease(seg(u,0,2.2))),[0.3,2.5,0]);flash(t,CU.c5,0.15);
    pill('SCIENCE SAYS:',W/2,340,58,CYAN,'#111',t,CU.c5,CU.c6);txtA('THE MERE',W/2,470,96,seg(t,CU.c5+0.5,CU.c5+0.8),{fill:YEL,sw:20});txtA('EXPOSURE EFFECT',W/2,580,88,seg(t,CU.c5+0.9,CU.c5+1.2),{fill:YEL,sw:20});
    txtA('familiar = feels good',W*0.62,1240,52,seg(t,CU.c5+1.3,CU.c5+1.6),{fill:'#fff',sw:12})}
  else if(t<CU.c7){const u=t-CU.c6;tvSong(t,false);couch(t);PH.visible=true;phoneScreen(t);
    P(t,{...SIT,expr:u<1.1?'happy':'relieved',reachR:[-0.12,1.3,0.62],poleR:[-1,-0.5,0],curlR:0.6,twistR:0.2,armL:[0.5,0.3],bendL:1.2,curlL:0.4,headPitch:0.08*Math.sin(t*13)});
    R.shot(mix([-1.2,3.9,-3.0],[-1.0,3.6,-2.6],ease(seg(u,0,2.2))),[0,2.0,1.6]);flash(t,CU.c6,0.15);
    chart(W/2,560,0.85*pop(t,CU.c6+0.05),seg(u,0.2,1.8));comic('↻ AGAIN',W*0.75,1250,80,t,CU.c6+1.6,{life:0.6,rot:0.1,fill:CYAN})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c7,0.15)}
  vignette();captions(t)};
