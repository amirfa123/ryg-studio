// ===== Why do some people feel sick playing GTA 6? (body/everyday + GTA 6) =====
const TT=19.9;
const CU={c1:3.6,c2:6.1,c3:9.4,c4:14.2,c5:16.95,c6:18.1};
guy.outfit({headphones:1,snapforward:1,capColor:0x7A3BFF});
const P0=[3.4,2.75,-2.45],L0=[0,1.45,1.75];
// TV: neon drive, with optional motion blur streaks
function driveTV(R,t,blur=0){tvDraw(R,(c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0B1E4A');gr.addColorStop(0.5,'#2B6F9F');gr.addColorStop(1,'#FFB36B');c.fillStyle=gr;c.fillRect(0,0,w,h);
  c.fillStyle='#FFE680';c.beginPath();c.arc(w*0.7,h*0.45,46,0,7);c.fill();
  for(let i=0;i<18;i++){const bw=28+hash(i*3)*24,bh=40+hash(i*7)*90,x=((i*40-((t*90)%40))-20);c.fillStyle=i%2?'#14234A':'#1D2F5E';c.fillRect(x,h*0.55-bh,bw,bh);c.fillStyle=['#FF3DA6','#3FF0FF','#FFE14D'][i%3];c.fillRect(x,h*0.55-bh,bw,3)}
  c.fillStyle='#2E2B40';c.beginPath();c.moveTo(0,h);c.lineTo(w*0.42,h*0.55);c.lineTo(w*0.58,h*0.55);c.lineTo(w,h);c.closePath();c.fill();
  c.fillStyle='#FFD23F';for(let k=0;k<6;k++){const z=((k/6+t*1.6)%1);const y=h*0.55+z*z*h*0.45,ww=4+z*16,hh=4+z*26;c.fillRect(w/2-ww/2,y,ww,hh)}
  if(blur>0){c.save();c.globalAlpha=0.55*blur;c.strokeStyle='#ffffff';c.lineCap='round';for(let i=0;i<26;i++){const a=hash(i*5)*PI*2,r0=60+hash(i)*80,l=90+hash(i*3)*120;c.lineWidth=3+hash(i*7)*6;c.beginPath();c.moveTo(w/2+Math.cos(a)*r0,h*0.55+Math.sin(a)*r0*0.6);c.lineTo(w/2+Math.cos(a)*(r0+l),h*0.55+Math.sin(a)*(r0+l)*0.6);c.stroke()}c.restore()}
  const cx=w/2+Math.sin(t*2.4)*40;c.save();c.translate(cx,h*0.86);c.fillStyle='#FF7A1A';c.strokeStyle='#111';c.lineWidth=5;c.beginPath();c.roundRect(-80,-40,160,50,12);c.fill();c.stroke();c.beginPath();c.roundRect(-55,-72,110,36,10);c.fill();c.stroke();
  c.fillStyle='#FF3030';c.fillRect(-72,-28,28,10);c.fillRect(44,-28,28,10);c.fillStyle='#111';c.fillRect(-70,8,30,16);c.fillRect(40,8,30,16);c.restore()})}
const PAD={reachL:[0.15,1.0,0.6],reachR:[-0.15,1.0,0.6]};
function sitPad(R,o={}){putGuy(R.S,0,0.12,1.75,PI);props.pad.visible=true;props.pad.position.set(0,1.0,0.62);guy.pose({...SIT,...PAD,mouth:'smile',...o})}
// stage floor for the brain scene
function floorProp(){return stageProp('flr',p=>{part(p,new THREE.CircleGeometry(4,48),toon(0xF2A7C8),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(p,new THREE.TorusGeometry(4,0.06,8,64),basic(0xFFFFFF),[0,0.01,0],[1,1,1],[PI/2,0,0],0)})}
// 2D inner ear (semicircular canals + fluid)
function innerEar(x,y,s,t,move){g.save();g.translate(x,y);g.scale(s,s);g.lineCap='round';
  const loops=[[-40,-70,95,60,-0.3],[60,-40,70,95,0.5],[10,30,100,55,0.1]];
  for(const [lx,ly,rx,ry,rot] of loops){g.save();g.translate(lx,ly);g.rotate(rot);g.strokeStyle='#111';g.lineWidth=46;g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.stroke();g.strokeStyle='#F7C6A0';g.lineWidth=32;g.stroke();
    // fluid inside
    g.strokeStyle='#3FB4FF';g.lineWidth=16;const sl=move*Math.sin(t*9)*0.9;g.beginPath();g.ellipse(0,0,rx,ry,0,0.4+sl,2.7+sl);g.stroke();g.restore()}
  // cochlea snail
  g.translate(-150,90);g.strokeStyle='#111';g.lineWidth=40;g.beginPath();for(let a=0;a<PI*4.2;a+=0.1){const r=70-a*4.6;const px=Math.cos(a)*r,py=Math.sin(a)*r;a?g.lineTo(px,py):g.moveTo(px,py)}g.stroke();g.strokeStyle='#F7C6A0';g.lineWidth=26;g.stroke();g.restore()}
function brainIcon(x,y,s,shake=0){g.save();g.translate(x+shake*Math.sin(performance.now?0:0),y);g.scale(s,s);g.fillStyle='#FF9EC0';g.strokeStyle='#111';g.lineWidth=9;g.beginPath();g.ellipse(0,0,150,105,0,0,7);g.fill();g.stroke();
  g.strokeStyle='#C2577E';g.lineWidth=7;for(const [a,b,c2,d] of [[-110,-30,-50,-80],[-40,-90,20,-50],[40,-80,110,-30],[-100,30,-30,10],[0,20,90,40],[-50,70,40,80]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c2)/2,b-28,c2,d);g.stroke()}
  g.strokeStyle='#C2577E';g.lineWidth=6;g.beginPath();g.moveTo(0,-100);g.lineTo(0,100);g.stroke();g.restore()}
function warnSign(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=14;g.lineJoin='round';g.beginPath();g.moveTo(0,-110);g.lineTo(120,95);g.lineTo(-120,95);g.closePath();g.fill();g.stroke();txt('!',0,25,150,{fill:'#111',stroke:0});g.restore()}
function bottle(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#7CF26B';g.strokeStyle='#111';g.lineWidth=9;rr(-55,-40,110,150,26);g.fill();g.stroke();g.fillStyle='#5BC24A';rr(-24,-100,48,64,10);g.fill();g.stroke();g.fillStyle='#8A5A2B';rr(-30,-125,60,30,8);g.fill();g.stroke();
  g.fillStyle='#fff';rr(-42,0,84,70,10);g.fill();g.stroke();txt('X',0,36,60,{fill:'#111',stroke:0});g.restore()}
function speedo(x,y,R,v,max,label,col){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,25,0.85)';g.strokeStyle=col;g.lineWidth=10;g.beginPath();g.arc(0,0,R,PI,0);g.closePath();g.fill();g.stroke();
  for(let i=0;i<=8;i++){const a=PI+i/8*PI;g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(Math.cos(a)*R*0.82,Math.sin(a)*R*0.82);g.lineTo(Math.cos(a)*R*0.95,Math.sin(a)*R*0.95);g.stroke()}
  const a=PI+clamp(v/max)*PI;g.strokeStyle=col;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R*0.8,Math.sin(a)*R*0.8);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,0,14,0,7);g.fill();g.restore();
  txt(Math.round(v)+' km/h',x,y+55,52,{fill:col,sw:11});if(label)txt(label,x,y-R-40,44,{fill:'#fff',sw:10})}
function toggle(x,y,on,lab){panel(x,y,820,150,'rgba(15,18,40,0.95)','#3FF0FF',30);txt(lab,x-150,y+2,54,{fill:'#fff',stroke:0,align:'center'});
  g.fillStyle=on?'#5BE37A':'#555A70';rr(x+190,y-40,190,80,40);g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(x+(on?340:230),y,32,0,7);g.fill();g.stroke();txt(on?'ON':'OFF',x+(on?245:325),y+2,30,{fill:on?'#111':'#fff',stroke:0})}
function openScene(t){const R=scene('room');driveTV(R,t);clockDraw(R,3,10);sitPad(R,{blink:BLINK(t),mouth:'grin',jump:0.008*Math.sin(t*2*PI/0.995),headYaw:0.06*Math.sin(t*2*PI/(TT/8))});return R}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();const st=scene('stage');if(st.flr)st.flr.visible=false;
  if(t<CU.c1){const R=openScene(t);const k=ease(seg(t,0.3,CU.c1));R.shot(mix(P0,[3.0,2.6,-2.0],k),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('WHY DO PEOPLE',W/2,200,92,{sw:20});txt('FEEL SICK PLAYING',W/2,310,84,{fill:'#7CF26B',sw:18});txt('GTA 6?',W/2,450,160,{fill:'#FFD23F',sw:30});g.restore();
    comic('BLEH...',W*0.74,1150,90,t,2.0,{life:1.4,rot:0.1,fill:'#7CF26B'})}
  else if(t<CU.c2){const C=scene('city');C.mood('sunset');const u=t-CU.c1,x=4+u*u*3+u*12;C.car.c.position.set(x,0,1.6);C.cop.c.visible=false;
    C.shot([x+11,2.6,16],[x-0.3,1.0,1.6]);flash(t,CU.c1,0.15);
    // speed lines
    g.save();g.strokeStyle='rgba(255,255,255,0.7)';g.lineCap='round';for(let i=0;i<16;i++){const yy=700+hash(i*3)*700,ph=((t*3+hash(i))%1);g.lineWidth=4+hash(i*5)*6;g.beginPath();g.moveTo(W*(1-ph)+60,yy);g.lineTo(W*(1-ph)+60+180+hash(i)*160,yy);g.stroke()}g.restore();
    const a=pop(t,3.85);g.save();g.translate(W*0.22,420);g.scale(a,a);eyeIcon(0,0,1.25);g.restore();pill('EYES: "WE\'RE MOVING!"',W*0.6,420,48,'#3FF0FF','#111',t,4.0,CU.c2);
    speedo(W/2,1720,150,lerp(0,180,easeOut(seg(t,4.6,5.8))),200,'',`#FFD23F`);comic('VROOOM',W*0.72,640,96,t,4.8,{life:0.9,rot:-0.1,fill:'#FF7A1A'})}
  else if(t<CU.c3){const R=scene('room');driveTV(R,t);clockDraw(R,3,11);sitPad(R,{blink:BLINK(t),mouth:'smile',headYaw:0.0});
    R.shot(mix([-4.0,3.2,-2.7],[-3.6,3.0,-2.4],seg(t,CU.c2,CU.c3)),[0,1.75,1.75]);flash(t,CU.c2,0.15);
    panel(W/2,400,700,420,'rgba(10,12,30,0.88)','#F7A06B');txt('INNER EAR',W/2,232,50,{fill:'#F7A06B',sw:12});innerEar(W/2+50,430,0.95,t,0);
    pill('BALANCE SENSOR',W/2,650,46,'#F7A06B','#111',t,6.6,CU.c3);
    speedo(W/2,1700,110,0,200,'',`#5BE37A`);pill('"WE\'RE SITTING STILL."',W/2,1550,46,'#5BE37A','#111',t,7.6,CU.c3);comic('CHILL',W*0.2,1110,80,t,8.4,{life:0.8,rot:-0.12,fill:'#5BE37A'})}
  else if(t<CU.c4){const S=scene('stage');setBG('pink');const F=floorProp();F.visible=true;putGuy(S.S,0,0,0,0.15);
    const sick=seg(t,12.3,13.0),sway=0.06*Math.sin(t*3.2)*(0.4+sick);
    const bp=guy.bellyPoint(0.4,-0.1,1),bq=guy.bellyPoint(-0.4,-0.1,1);
    guy.pose({reachL:sick>0?bp:undefined,reachR:sick>0?bq:undefined,poleL:[1,-0.4,0.3],poleR:[-1,-0.4,0.3],armL:[0.5+0.3*Math.sin(t*4),0],armR:[0.5+0.3*Math.sin(t*4+1),0],tilt:sway,mouth:'o',mouthSize:sick>0?0.5:0.9,wide:sick<=0,blink:false,headPitch:0.12*sick,brow:-0.01*sick,look:Math.sin(t*5)*0.6});
    S.shot(mix([0.6,1.6,8.0],[0.4,1.5,7.0],seg(t,CU.c3,CU.c4)),[0,1.75,0]);flash(t,CU.c3,0.15);
    const sh=t>10.5&&t<12.2?8*Math.sin(t*50):0;brainIcon(W/2+sh,520,1.0);
    const k1=easeOut(seg(t,9.7,10.3)),k2=easeOut(seg(t,9.9,10.5));if(k1>0)arrow(W*0.08,250,lerp(W*0.08,W/2-170,k1),lerp(250,470,k1),'#3FF0FF',22);if(k2>0)arrow(W*0.92,250,lerp(W*0.92,W/2+170,k2),lerp(250,470,k2),'#F7A06B',22);
    pill('MOVING!',W*0.2,180,42,'#3FF0FF','#111',t,9.8,CU.c4);pill('STILL!',W*0.8,180,42,'#F7A06B','#111',t,10.0,CU.c4);
    if(t>10.6&&t<12.3){const a=pop(t,10.6);g.save();g.translate(W/2,760);g.rotate(-0.08);g.scale(a,a);panel(0,0,460,120,'#E23B3B','#111',20);txt('ERROR',0,4,80,{fill:'#fff',stroke:0});g.restore()}
    if(t>12.3){const a=pop(t,12.3);g.save();g.translate(W*0.24,800);g.scale(a,a);warnSign(0,0,0.8);g.restore();g.save();g.translate(W*0.76,800);g.scale(a,a);bottle(0,0,0.95);g.restore();pill('"POISON?! GET IT OUT!"',W/2,1640,58,'#7CF26B','#111',t,12.9,CU.c4)}
    comic('UH OH',W*0.74,1130,100,t,13.3,{life:0.85,rot:0.1,fill:'#7CF26B'})}
  else if(t<CU.c5){const R=scene('room');const off=t>16.35;driveTV(R,t,off?0:1);clockDraw(R,3,12);sitPad(R,{blink:BLINK(t),mouth:off?'grin':'o',mouthSize:0.6});
    R.shot(mix([0.9,2.6,2.85],[0.7,2.5,2.6],seg(t,CU.c4,CU.c5)),[0,1.95,-2.9]);flash(t,CU.c4,0.15);
    const a=pop(t,14.4);g.save();g.translate(W/2,420);g.scale(a,a);panel(0,-130,880,110,'rgba(15,18,40,0.95)','#FFD23F',30);txt('⚙ SETTINGS',0,-128,58,{fill:'#FFD23F',stroke:0});toggle(0,20,!off,'MOTION BLUR');g.restore();
    if(off){g.save();const s=pop(t,16.4);g.translate(W*0.86,420);g.scale(s,s);check(0,0,1.1);g.restore()}
    if(!off){g.save();g.globalAlpha=0.35;g.strokeStyle='#fff';g.lineCap='round';for(let i=0;i<14;i++){const yy=900+hash(i*3)*300;g.lineWidth=6;g.beginPath();g.moveTo(100+hash(i)*300,yy);g.lineTo(600+hash(i*7)*380,yy);g.stroke()}g.restore()}
    pill('BLUR = WORSE',W/2,1640,66,'#FF4A4A','#fff',t,15.0,16.35);pill('TURN IT OFF',W/2,1640,66,'#5BE37A','#111',t,16.4,CU.c5);comic('CLICK!',W*0.3,700,90,t,16.35,{life:0.6,rot:-0.1,fill:'#3FF0FF'})}
  else if(t<CU.c6){const R=scene('room');driveTV(R,t);clockDraw(R,3,20);const u=t-CU.c5;putGuy(R.S,3.3,0,-1.9,-0.4);
    guy.pose({armL:[2.9,0.1],armR:[2.9,0.1],bendL:0.25+0.15*Math.sin(u*5),bendR:0.25+0.15*Math.sin(u*5),mouth:'o',mouthSize:0.8,blink:u>0.5,jump:0.03*Math.sin(u*6)});
    R.shot([0.4,2.4,2.8],[3.3,1.6,-1.9]);flash(t,CU.c5,0.15);pill('TAKE BREAKS',W/2,1640,70,'#FFD23F','#111',t,17.0,CU.c6);comic('AHHH',W*0.3,520,96,t,17.25,{life:0.8,rot:-0.1,fill:'#FFD23F'})}
  else{const tt=t-TT;const R=openScene(tt);const k=ease(seg(t,CU.c6,TT-0.1));R.shot(mix([2.6,2.5,-1.5],P0,k),L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
