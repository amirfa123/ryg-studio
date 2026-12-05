// ===== How do you escape if you fall through thin ice? (useful scenario, winter) =====
const TT=18.5;
const CU={c1:2.98,c2:4.75,c3:8.72,c4:11.85,c5:14.42,c6:16.91};
guy.outfit({beanie:1});
const YEL='#FFD23F',CYAN='#3FF0FF';
const Pz=(t,o)=>guy.pose({...guy.life(t),...o});
const S=scene('snow');
// footprints from the back shore to the hole
const FP=new THREE.Group();S.S.add(FP);for(let i=0;i<11;i++){const z=-5.2+i*0.46;part(FP,new THREE.CircleGeometry(0.11,12),basic(0x7FA8C8),[6+(i%2?0.17:-0.17),0.022,z],[1,1.6,1],[-PI/2,0,0],0)}
// extra cracks around the hole
for(let k=0;k<7;k++){const a=k/7*PI*2+0.3;part(S.hole,new THREE.PlaneGeometry(1.4,0.04),basic(0xFFFFFF),[Math.cos(a)*1.7,0.024,Math.sin(a)*1.7],[1,1,1],[-PI/2,0,-a],0)}
function inHole(t,pose,ry=0,y=-0.95){putGuy(S.S,6,y,0.8,ry);Pz(t,pose)}
function shotS(p,l,t,amt=0.5){S.shot(p,l,'day',t,amt)}
function splash2D(x,y,s,t,a=1){g.save();for(let i=0;i<18;i++){const p=((t*2.2+i/18)%1);const ang=-PI/2+(hash(i*2.1)-0.5)*2.6;const sp=(120+hash(i*3.3)*200)*s;g.globalAlpha=a*(1-p);g.fillStyle=i%2?'#BFE6FF':'#fff';g.strokeStyle='#111';g.lineWidth=3;g.beginPath();g.arc(x+Math.cos(ang)*sp*p,y+Math.sin(ang)*sp*p+p*p*240*s,(9+hash(i)*12)*s,0,7);g.fill();g.stroke()}g.restore()}
function stepTag(n,label,col,t,t0,t1){pill('STEP '+n+':  '+label,W/2,250,62,col,'#111',t,t0,t1)}
function breathRing(x,y,t,t0){const k=t-t0;if(k<0)return;const ph=(k%3.2)/3.2;const r=ph<0.4?lerp(70,140,ease(ph/0.4)):lerp(140,70,ease((ph-0.4)/0.6));g.save();g.strokeStyle=CYAN;g.lineWidth=14;g.globalAlpha=0.9;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.fillStyle='rgba(63,240,255,0.18)';g.fill();g.restore();txt(ph<0.4?'IN':'OUT',x,y,54,{fill:'#fff',sw:10})}
function timer60(x,y,s,sec){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,0,110,0,7);g.fill();g.stroke();g.fillRect(-18,-150,36,40);g.strokeRect(-18,-150,36,40);
  g.fillStyle='rgba(63,240,255,0.55)';g.beginPath();g.moveTo(0,0);g.arc(0,0,100,-PI/2,-PI/2+PI*2*clamp(sec/60));g.closePath();g.fill();g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(0,0);const a=-PI/2+PI*2*sec/60;g.lineTo(Math.cos(a)*88,Math.sin(a)*88);g.stroke();
  txt(Math.round(sec)+'s',0,175,56,{fill:YEL,sw:10});g.restore()}
// opening: in the hole, panicking
const O0=[7.6,2.3,6.2],OL=[6,0.55,0.8];
function openShot(tt){inHole(tt,swimPose(tt,{expr:'scared'}));shotS(mix(O0,[7.3,2.1,5.6],ease(seg(tt,0,CU.c1))),OL,tt)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.2,CU.c1));g.save();g.globalAlpha=a;txt('FELL THROUGH',W/2,210,110,{sw:22});txt('THIN ICE?',W/2,340,140,{fill:CYAN,sw:28});txt('HOW DO YOU ESCAPE',W/2,460,58,{fill:YEL,sw:12});g.restore();
    comic('CRACK!',W*0.25,1120,100,t,0.9,{life:0.9,rot:-0.1,fill:'#fff'})}
  else if(t<CU.c1+1.77&&t<CU.c2){const u=t-CU.c1;inHole(t,swimPose(t*2.6,{expr:'panic',armL:[2.4+0.6*Math.sin(t*16),0.9],armR:[2.4-0.6*Math.sin(t*16),-0.9]}),0.3*Math.sin(t*7),-0.85+0.08*Math.sin(t*13));
    shotS([7.0,1.8,4.6],[6,0.75,0.8],t);flash(t,CU.c1,0.15);splash2D(W*0.5,1000,1.3,t,1);
    const s=pop(t,CU.c1+0.25);g.save();g.translate(W*0.82,700);g.scale(s,s);cross(0,0,2.4);g.restore();
    txt("DON'T THRASH!",W/2,260,110,{fill:'#FF4A4A',sw:22});comic('SPLASH SPLASH',W*0.5,1130,80,t,CU.c1+0.1,{life:1.0,rot:-0.05,fill:CYAN})}
  else if(t<CU.c3){const u=t-CU.c2;const gasp=u<1.6;inHole(t,gasp?{...swimPose(t,{expr:'shocked'}),mouth:'o',mouthSize:1.3,wide:true,jump:0.03*Math.sin(t*20)}:{armL:[1.5,1.0],armR:[1.5,-1.0],bendL:0.3,bendR:0.3,curlL:0,curlR:0,expr:'relieved',mouth:'o',mouthSize:0.4+0.3*Math.sin(u*2)},-0.4);
    shotS(mix([3.6,2.0,6.4],[4.1,1.9,5.6],ease(seg(u,0,3.9))),[6,0.7,0.8],t);flash(t,CU.c2,0.15);
    if(gasp)comic('GASP!',W*0.5,330,150,t,CU.c2+0.35,{life:1.0,rot:-0.08,fill:YEL});
    timer60(W*0.2,880,0.75*pop(t,CU.c2+0.3),lerp(0,60,seg(u,0.3,3.9)));pill('~1 MINUTE OF COLD SHOCK',W/2,520,48,'#fff','#111',t,CU.c2+0.6,CU.c3);
    if(!gasp){breathRing(W*0.8,880,t,CU.c2+1.6);stepTag(1,'BREATHE',CYAN,t,CU.c2+1.7,CU.c3)}}
  else if(t<CU.c4){const u=t-CU.c3;const k=ease(seg(u,0.2,1.4));inHole(t,{...swimPose(t*0.7,{expr:u<1.4?'thinking':'determined'}),armL:[1.5,1.0],armR:[1.5,-1.0],bendL:0.3,bendR:0.3},lerp(0,PI,k));
    shotS(mix([6.0,12.5,6.6],[6.0,11.8,6.0],ease(seg(u,0,3.1))),[6,0,-0.6],t,0.3);flash(t,CU.c3,0.15);
    const pr=(x,y,z)=>proj(new THREE.Vector3(x,y,z),S.cam);const a0=pr(6,0,-0.4),a1=pr(6,0,-4.2);const ka=ease(seg(u,0.8,1.6));if(ka>0)arrow(a0[0],a0[1],lerp(a0[0],a1[0],ka),lerp(a0[1],a1[1],ka),'#5BE37A',30);
    if(u>1.4){const q=pr(6,0,-3.0);pill('THIS ICE HELD YOU',q[0]+180,q[1],48,'#5BE37A','#111',t,CU.c3+1.4,CU.c4)}
    stepTag(2,'TURN BACK',YEL,t,CU.c3+0.3,CU.c4);comic('FOOTPRINTS!',W*0.68,760,76,t,CU.c3+0.5,{life:0.9,rot:-0.06,fill:YEL})}
  else if(t<CU.c5){const u=t-CU.c4;const kk=Math.sin(t*9);inHole(t,{expr:'determined',armL:[1.45,0.15],armR:[1.45,-0.15],bendL:0.15,bendR:0.15,curlL:0,curlR:0,tilt:0.25,legL:[0.5*kk,0.2,0],legR:[-0.5*kk,0.2,0],mouth:'teeth',teethGap:0.4},PI,-0.72+0.04*Math.abs(kk));
    shotS(mix([13.0,3.6,4.2],[12.2,3.3,3.8],ease(seg(u,0,2.6))),[6,0.5,0.0],t,0.3);flash(t,CU.c4,0.15);
    const pr=(x,y,z)=>proj(new THREE.Vector3(x,y,z),S.cam);const q=pr(6,0,1.4);splash2D(q[0],q[1],0.8,t,0.9);
    stepTag(3,'ARMS FLAT + KICK',CYAN,t,CU.c4+0.1,CU.c5);comic('KICK KICK!',W*0.7,1080,84,t,CU.c4+1.3,{life:1.0,rot:0.08,fill:YEL})}
  else if(t<CU.c6){const u=t-CU.c5;const sl=ease(seg(u,0,1.1)),ro=ease(seg(u,1.1,2.45));const phi=ro*PI*2;
    const gx=6+phi*0.62,gz=lerp(0.6,-0.9,sl);putGuy(S.S,gx,lerp(-0.2,0.62,clamp(sl*1.6)),gz,PI);guy.root.rotation.set(PI/2,0,0);holder.rotation.z=phi;
    Pz(t,{expr:u<1.1?'determined':'happy',armL:[0.15,0],armR:[0.15,0],bendL:0.2,bendR:0.2,legL:[0,0,0],legR:[0,0,0]});
    shotS([gx+2.2,6.8,gz+8.5],[gx-0.3,0.3,gz-0.8],t,0.3);flash(t,CU.c5,0.15);
    if(u<1.1)stepTag(4,'SLIDE OUT FLAT',CYAN,t,CU.c5+0.05,CU.c5+1.1);else stepTag(5,'ROLL AWAY',('#5BE37A'),t,CU.c5+1.1,CU.c6);
    pill('SPREADS YOUR WEIGHT',W/2,400,46,'#fff','#111',t,CU.c5+1.4,CU.c6);comic('ROLL ROLL ROLL',W*0.5,1120,80,t,CU.c5+1.3,{life:1.1,rot:-0.05,fill:YEL})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
