// ===== Chapter 6: 100 m sprint (global 177.168 - 203.817) =====
const T0=177.168,TT=26.649;
function sprinter(s){return s.pro(5,0xFFD23F,{pants:0x2A2A35})}
const BLOCKS={legL:[1.2,1.9,0,0.1],legR:[0.4,1.3,0,-0.1],jump:-0.42,reachL:[0.35,0.35,0.75],reachR:[-0.35,0.35,0.75],curlL:0,curlR:0,headPitch:-0.3};
function schoolSign(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.rotate(0.04*Math.sin(t*3));g.fillStyle='#9AA0AA';g.fillRect(-10,0,20,260);g.fillStyle='#FFE14D';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(0,-170);g.lineTo(130,-40);g.lineTo(0,90);g.lineTo(-130,-40);g.closePath();g.fill();g.stroke();
  person2D(-30,-40,0.45,'#111');person2D(30,-40,0.45,'#111');g.fillStyle='#fff';rr(-90,110,180,130,14);g.fill();g.stroke();txt('SPEED',0,140,30,{fill:'#111',stroke:0});txt('40',0,195,70,{fill:'#111',stroke:0});g.restore()}
function complaint(x,y,s,t,t0){g.save();g.translate(x,y);g.scale(s,s);g.rotate(-0.05);g.fillStyle='#FFF8E8';g.strokeStyle='#111';g.lineWidth=8;rr(-260,-320,520,640,16);g.fill();g.stroke();txt('OFFICIAL',0,-250,44,{fill:'#111',stroke:0});txt('COMPLAINT',0,-195,58,{fill:'#C2233A',stroke:0});
  const lines=['FROM: LEFT LEG','FROM: RIGHT LEG','RE: THE SPRINT','STATUS: FURIOUS'];lines.forEach((l,i)=>{if(t>t0+0.3+i*0.35)txt(l,-220,-110+i*70,34,{fill:'#333',stroke:0,align:'left'})});g.restore();if(t>t0+1.6)stamp('DENIED',x,y+180*s,90,'#C2233A',t,t0+1.6)}
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({bandana:1});
  runShots(t,[
  [2.08,(t,a,b)=>{const s=SP('track',SUNSETSKY,t,0.8);const k=ease(seg(t,0,b));shotZ(s,[lerp(12,7,k),lerp(14,6,k),lerp(-30,-20,k)],[0,0,-40]);spIntro(t,6,'100 m SPRINT','#FF3D7F',5)}],
  // final round: the hundred meter dash (in the blocks)
  [4.54,(t,a,b)=>{const s=SP('track',SUNSETSKY,t,0.6);G(s,0.61,0,PI,P(t,'determined',BLOCKS));const p=sprinter(s);p.root.position.set(-0.61,0,0);p.root.rotation.y=PI;p.pose({lL:-1.3,lR:-0.4,kL:2.0,kR:1.3,dy:-0.55,lean:1.2,aLx:-1.2,aRx:-1.2});
    const k=ease(seg(t,a,b));shotZ(s,[lerp(3.2,1.6,k),1.3,-6.4],[0,0.9,0]);pill('FINAL ROUND',W*0.5,H*0.12,64,'#FF3D7F','#fff',t,a,b)}],
  // 4.54 against the fastest human ever
  [6.54,(t,a,b)=>{const s=SP('track',SUNSETSKY,t,0.9);const p=sprinter(s);p.root.position.set(-0.61,0,0);p.root.rotation.y=PI+0.3;p.pose({aLx:-0.2,aLz:0.5,aRx:-2.6,eR:-0.2,eL:-1.6,twist:0.1*Math.sin(t*3)});shotZ(s,[-1.8,2.3,-7.2],[-0.6,2.4,0],zoomPunch(t,a,0.08));
    bigWord('FASTEST HUMAN EVER',W*0.62,H*0.2,90,t,a+0.15,YEL);sparkle(W*0.3,H*0.3,1.2,1)}],
  // 6.54 world record 9.58 s
  [9.38,(t,a,b)=>{clear3d();setBG('neon');const k=seg(t,a,a+1.8);stopwatch(W*0.3,H*0.5,190,k*9.58*6);bigWord((9.58*k).toFixed(2)+' s',W*0.68,H*0.42,190,t,a,k>=1?YEL:'#fff');if(k>=1)stamp('WORLD RECORD',W*0.68,H*0.7,80,'#FF3D7F',t,a+1.85)}],
  // 9.38 top speed ~44 km/h
  [13.18,(t,a,b)=>{const s=SP('track',SUNSETSKY,t,1.0);const p=sprinter(s);const k=seg(t,a,b);const z=lerp(-20,-60,k);p.root.position.set(-0.61,0,z);p.root.rotation.y=PI;p.run(t,16);shotZ(s,[-8,2.0,z+3.5],[-0.6,1.7,z]);speedLines(t,1);
    speedo(W*0.8,H*0.62,170,lerp(0,44,easeOut(seg(t,a,a+1.6))),50,'KM/H','TOP SPEED')}],
  // 13.18 faster than a car in a school zone
  [15.15,(t,a,b)=>{clear3d();setBG(SUNSETSKY);const k=seg(t,a,b);g.fillStyle='#3A3A48';g.fillRect(0,H*0.62,W,H*0.25);g.fillStyle='#fff';for(let i=0;i<10;i++)g.fillRect((i*240-k*300)%W,H*0.74,120,10);
    schoolSign(W*0.16,H*0.45,0.9,t);car2D(W*lerp(0.35,0.55,k),H*0.7,0,3.4,'#3FF0FF');txt('CAR 40 km/h',W*lerp(0.35,0.55,k),H*0.52,48,{fill:'#BFE6FF',sw:8});person2D(W*lerp(0.35,0.85,k),H*0.62,2.2,'#FFD23F');txt('PRO 44 km/h',W*lerp(0.35,0.85,k),H*0.4,52,{fill:YEL,sw:9});
    speedLines(t,0.4);if(k>0.6)comic('ZOOM',W*0.82,H*0.3,90,t,a+1.2,{life:0.6,fill:YEL})}],
  // 15.15 normal person 24 km/h
  [18.5,(t,a,b)=>{const s=SP('track',SUNSETSKY,t,0.6);const k=seg(t,a,b);const z=lerp(-10,-22,k);G(s,0.61,z,PI,{...run(t),...guy.life(t),expr:'determined',mouth:'o',wide:true});shotZ(s,[2.4,1.5,z-4.5],[-0.7,1.7,z]);
    speedo(W*0.86,H*0.68,150,lerp(0,24,easeOut(seg(t,a,a+1.4))),50,'KM/H','YOU');if(t>a+1.6)vsBars(W*0.64,H*0.24,[['PRO',44,'#FFD23F',null,'44'],['YOU',24,'#3FF0FF',null,'24']],seg(t,a+1.6,a+2.6),44,t)}],
  // 18.50 when the champion crosses the line I'm at ~60 m
  [21.0,(t,a,b)=>{clear3d();setBG('blue');race2D(W*0.5,H*0.5,1300,seg(t,a,b-0.1),t);pill('TOP VIEW',W*0.5,H*0.14,56,'#fff','#111',t,a,b)}],
  [22.55,(t,a,b)=>{const s=SP('track',SUNSETSKY,t,1.2);const k=seg(t,a,b);const p=sprinter(s);p.root.position.set(-0.61,0,lerp(-99,-104,k));p.root.rotation.y=PI;p.run(t,14);G(s,0.61,lerp(-58,-61,k),PI,{...run(t),...guy.life(t),expr:'panic',mouth:'o',wide:true});
    shotZ(s,[3.0,2.0,-108],[0,1.6,-88]);comic('WINNER',W*0.3,H*0.2,100,t,a+0.1,{life:1.4,fill:YEL});const [gx,gy]=scr(s,[0.61,2.3,-60]);txt('YOU (60 m)',gx,gy-130,50,{fill:'#3FF0FF',sw:10});arrow(gx,gy-90,gx,gy-20,'#3FF0FF',12)}],
  // 22.55 barely past halfway
  [24.05,(t,a,b)=>{clear3d();setBG('blue');race2D(W*0.5,H*0.55,1300,1,t);bigWord('BARELY HALFWAY',W*0.5,H*0.18,120,t,a+0.1,'#FF6A6A')}],
  // 24.05 legs filing a complaint
  [TT,(t,a,b)=>{const s=SP('track',SUNSETSKY,t,0.3);G(s,0.61,-60,0,P(t,'sleepy',{...TIRED(t),reachL:[0.45,0.75,0.55],reachR:[-0.45,0.75,0.55],curlL:0.6,curlR:0.6}));shotZ(s,[0.2,1.6,-55.8],[0.6,1.3,-60]);sweat(W*0.3,H*0.3,1.2,t);
    complaint(W*0.76,H*0.48,0.8,t,a+0.2);flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudSp(tg);cap16(tg)};
