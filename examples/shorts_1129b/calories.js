// ===== How many calories would you burn running from the cops like in GTA 6? (body/everyday + GTA 6) =====
const TT=18.5;
const CU={c1:4.55,c2:7.6,c3:9.95,c4:12.35,c5:14.45,c6:16.85};
guy.outfit({bandana:1,chain:1,shades:1});
// ---- pizza builder (slices as cylinder sectors) ----
function makePizza(n=8){const p=new THREE.Group();const sl=[];const DOUGH=toon(0xE8B866),CHEESE=toon(0xFFD966),PEP=toon(0xC7372F);
  for(let i=0;i<n;i++){const s=new THREE.Group();p.add(s);const a0=i/n*PI*2,da=PI*2/n;
    part(s,new THREE.CylinderGeometry(1,1,0.15,10,1,false,a0,da),DOUGH,[0,0.075,0],[1,1,1],[0,0,0],0.008);
    part(s,new THREE.CylinderGeometry(0.9,0.9,0.03,10,1,false,a0+0.02,da-0.04),CHEESE,[0,0.16,0],[1,1,1],[0,0,0],0);
    for(let k=0;k<2;k++){const am=a0+da*(0.3+0.4*k),rr2=0.35+0.3*k;part(s,new THREE.CylinderGeometry(0.11,0.11,0.02,14),PEP,[Math.sin(am)*rr2,0.18,Math.cos(am)*rr2],[1,1,1],[0,0,0],0.004)}
    sl.push(s)}return {p,sl}}
// ---- stage table ----
function tableProp(){return stageProp('tbl',p=>{part(p,new THREE.CylinderGeometry(1.6,1.6,0.12,40),toon(0xF4EBD9),[0,1.0,0],[1,1,1],[0,0,0],0.012);part(p,cap(0.09,0.9),toon(0x8C5E36),[0,0.5,0]);part(p,new THREE.CylinderGeometry(0.6,0.6,0.06,30),toon(0x8C5E36),[0,0.03,0],[1,1,1],[0,0,0],0.006);
  const pz=makePizza(8);pz.p.position.set(0,1.07,0);pz.p.scale.setScalar(1.15);p.add(pz.p);p.userData.pz=pz;
  part(p,new THREE.CircleGeometry(5,48),toon(0xFFE3A8),[0,0,0],[1,1,1],[-PI/2,0,0],0)})}
// ---- calorie flame icon ----
function flame(x,y,s,t){g.save();g.translate(x,y);g.scale(s*(1+0.06*Math.sin(t*14)),s);g.fillStyle='#FF7A1A';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(0,-90);g.bezierCurveTo(70,-20,60,60,0,70);g.bezierCurveTo(-60,60,-70,-20,-15,-50);g.bezierCurveTo(-10,-20,10,-30,0,-90);g.fill();g.stroke();
  g.fillStyle='#FFD23F';g.beginPath();g.moveTo(0,-20);g.bezierCurveTo(35,10,30,55,0,58);g.bezierCurveTo(-30,55,-35,15,0,-20);g.fill();g.restore()}
function calBox(x,y,v,col='#FF7A1A'){panel(x,y,560,170,'rgba(12,10,30,0.9)',col,34);flame(x-190,y,0.85,0);txt(Math.round(v)+' CAL',x+50,y+4,88,{fill:col,sw:16})}
function stopwatch(x,y,R,sec,col='#3FF0FF'){g.save();g.translate(x,y);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();g.fillStyle='#111';g.fillRect(-14,-R-28,28,24);
  const a=(sec%60)/60*PI*2;g.strokeStyle=col;g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(a)*R*0.75,-Math.cos(a)*R*0.75);g.stroke();g.restore()}
// cop lights flash
function copFlash(C,t){const on=Math.floor(t*6)%2;C.copR.color.set(on?0xFF2A2A:0x441111);C.copB.color.set(on?0x220a44:0x2A6BFF)}
const P0=[1.6,2.3,10.5],L0=[0.2,1.75,2.4];
function openScene(t){const C=scene('city');C.mood('night');C.car.c.position.set(4.2,0,1.6);C.cop.c.visible=true;C.cop.c.position.set(-4.6,0,-0.4);C.cop.c.rotation.y=0.3;copFlash(C,t);
  putGuy(C.S,0.2,0.18,2.4,0.2);guy.pose(idle(t,{armL:[0.35+0.04*Math.sin(t*2*PI/(TT/6)),0],armR:[0.35,0],headYaw:0.1*Math.sin(t*2*PI/(TT/4)),look:-0.3,mouth:'o',mouthSize:0.6,wide:true,jump:0.012*Math.sin(t*2*PI/(TT/16))}));return C}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();const st=scene('stage');if(st.tbl)st.tbl.visible=false;
  if(t<CU.c1){const C=openScene(t);C.shot(mix(P0,[1.3,2.2,9.4],ease(seg(t,0.3,CU.c1))),L0);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.3,CU.c1));g.save();g.globalAlpha=a;txt('HOW MANY CALORIES',W/2,200,80,{sw:18});txt('RUNNING FROM THE COPS',W/2,300,66,{fill:'#3FF0FF',sw:15});txt('IN GTA 6?',W/2,430,140,{fill:'#FFD23F',sw:28});g.restore();
    comic('WEE-OOO!',W*0.24,1130,84,t,2.3,{life:1.2,rot:-0.12,fill:'#FF4A4A'})}
  else if(t<CU.c2){const C=scene('city');C.mood('night');copFlash(C,t);const u=t-CU.c1,x=u*7.5;C.car.c.position.set(40,0,1.6);
    C.cop.c.visible=true;C.cop.c.rotation.y=0;C.cop.c.position.set(x-6.0+0.3*Math.sin(u*2),0,1.2);putGuy(C.S,x,0.18,2.6,PI/2);guy.pose(run(t));
    C.shot([x+6.5,2.0,8.0],[x-1.8,1.3,2.0]);flash(t,CU.c1,0.15);
    const k=seg(t,4.9,7.3);calBox(W/2,330,lerp(0,100,k));bar(W/2-380,470,760,70,k,'#5BE37A',k<0.99?(k*1).toFixed(2)+' MILE':'1 MILE');
    comic('RUN!',W*0.78,700,110,t,4.75,{life:0.8,rot:0.12,fill:'#FFD23F'});pill('~100 CAL PER MILE',W/2,1640,60,'#FF7A1A','#111',t,6.0,CU.c2)}
  else if(t<CU.c3){const C=scene('city');C.mood('night');C.cop.c.visible=true;copFlash(C,t);const u=t-CU.c2;C.cop.c.rotation.y=0;C.cop.c.position.set(-8+u*9,0,1.0);C.car.c.position.set(40,0,1.6);
    putGuy(C.S,-4.0,0.18,-2.45,0.2);const pant=Math.sin(t*9);guy.pose({...SIT,sitY:-0.3,armL:[0.6,0.2],armR:[0.6,0.2],bendL:0.6,bendR:0.6,mouth:'o',mouthSize:0.8+0.2*pant,wide:true,jump:0.012*pant,look:0.6});
    C.shot(mix([-1.4,1.9,5.2],[-1.8,1.8,4.6],seg(t,CU.c2,CU.c3)),[-3.8,1.0,-2.6]);flash(t,CU.c2,0.15);
    const a=pop(t,7.9);g.save();g.translate(W*0.24,420);g.scale(a,a);stopwatch(0,0,110,u*20);g.restore();
    pill('1 MILE ESCAPE',W*0.64,360,58,'#5BE37A','#111',t,8.1,CU.c3);comic('HUFF... PUFF',W/2,1150,80,t,8.6,{life:1.1,rot:-0.06,fill:'#fff'});comic('PHEW',W*0.8,760,86,t,9.3,{life:0.6,rot:0.1,fill:'#3FF0FF'})}
  else if(t<CU.c4){const S=scene('stage');setBG('gold');const T=tableProp();T.visible=true;T.position.set(0,0,0);const pz=T.userData.pz;
    // two-thirds of one slice fade; the remaining third glows
    pz.sl.forEach((s,i)=>{s.visible=i===0;s.position.set(0,0,0);s.scale.set(1,1,1)});pz.sl[0].position.set(0.25,0,0.25);
    putGuy(S.S,0.3,0,-2.1,-0.25);const sh=t>11.1;guy.pose({armL:[sh?1.5:0.4,sh?0.3:0],armR:[sh?1.5:0.4,sh?0.3:0],bendL:sh?0.5:0,bendR:sh?0.5:0,mouth:sh?'o':'smile',mouthSize:0.9,wide:sh,blink:!sh&&BLINK(t),look:-0.3,lookY:-0.4});
    S.shot(mix([-3.6,4.4,9.6],[-3.2,4.1,8.6],seg(t,CU.c3,CU.c4)),[0,1.25,-0.6]);flash(t,CU.c3,0.15);
    // 2D thirds diagram
    const a=pop(t,10.6);if(a>0){g.save();g.translate(W/2,300);g.scale(a*0.8,a*0.8);panel(0,0,700,320,'rgba(12,10,30,0.9)','#FFD23F');
      for(let k=0;k<3;k++){const x0=-200+k*200;g.fillStyle=k===0?'#FFD966':'rgba(255,217,102,0.18)';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(x0,110);g.lineTo(x0+180,110);g.lineTo(x0+90,-110);g.closePath();g.fill();g.stroke();if(k===0){g.fillStyle='#C7372F';g.beginPath();g.arc(x0+90,40,20,0,7);g.fill()}}
      g.restore();}
    pill('1 MILE = 1/3 SLICE',W/2,1640,62,'#FFD23F','#111',t,11.2,CU.c4);comic('THAT\'S IT?!',W*0.72,800,88,t,11.5,{life:0.85,rot:0.1,fill:'#FF4A4A'})}
  else if(t<CU.c5){const S=scene('stage');setBG('pink');const T=tableProp();T.visible=true;const pz=T.userData.pz;pz.sl.forEach((s,i)=>{s.visible=true;s.position.set(0,0,0)});T.rotation.y=(t-CU.c4)*0.4;
    putGuy(S.S,0,0,-2.1,0);guy.pose({armL:[1.0+0.15*Math.sin(t*6),0.6],armR:[1.0+0.15*Math.sin(t*6+1),0.6],mouth:'grin',blink:BLINK(t),look:0,lookY:-0.6,jump:0.02*Math.sin(t*8)});
    S.shot(mix([0,3.8,7.4],[0,3.5,6.6],seg(t,CU.c4,CU.c5)),[0,1.9,-1.0]);flash(t,CU.c4,0.15);
    const k=easeOut(seg(t,12.7,13.8));calBox(W/2,330,lerp(0,2300,k),'#FF3DA6');pill('WHOLE LARGE PIZZA',W/2,520,52,'#fff','#111',t,13.0,CU.c5);
    comic('NOM',W*0.2,780,90,t,13.4,{life:0.6,rot:-0.12,fill:'#FFD23F'});pill('≈ 23 MILES OF RUNNING',W/2,1640,58,'#FF3DA6','#fff',t,13.9,CU.c5)}
  else if(t<CU.c6){const K=scene('keys');setBG('sunset');const u=t-CU.c5,x=u*6;K.car.c.position.set(60,1.78,0.6);
    putGuy(K.S,x,1.78,-0.5,PI/2);guy.pose(run(t,{mouth:'o',mouthSize:0.9}));K.shot([x+7,3.4,8.5],[x+0.6,2.4,-0.5]);flash(t,CU.c5,0.15);
    const mi=lerp(0,23,easeOut(seg(t,14.6,16.5)));panel(W/2,360,860,260,'rgba(12,10,30,0.9)','#3FF0FF');bar(W/2-380,320,760,70,mi/26.2,'#3FF0FF',mi.toFixed(1)+' MI');
    const fx=W/2-380+760;g.fillStyle='#fff';g.fillRect(fx-6,280,8,140);txt('MARATHON 26.2',W/2+170,440,40,{fill:'#FFD23F',sw:9});
    comic('ALMOST!',W*0.72,760,96,t,15.9,{life:0.8,rot:0.1,fill:'#3FF0FF'});pill('ALMOST A MARATHON',W/2,1640,62,'#3FF0FF','#111',t,15.6,CU.c6)}
  else{const tt=t-TT;const C=openScene(tt);const k=ease(seg(t,CU.c6,TT-0.08));C.shot(mix([2.6,2.6,12.5],P0,k),L0);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
