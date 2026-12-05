// ===== Chapter 7: verdict (global 203.817 - 239.421) =====
const T0=203.817,TT=35.604;
const ROWT=[3.36,4.64,5.97,7.52,8.54,10.33],LABS=['STRUCK OUT','ACED','WRONG WAY','FOLDED','LADDER','LOST BY 40 m'];
function fb(t,a,i){// quick flashback of each fail
  if(i===0){const s=SP('diamond',GRASS,t,0.6);s.catcher.root.visible=false;G(s,-1.0,0,PI/2,P(t,'sad',{...batPose(1),yaw:(t-a)*6}));shotZ(s,[2.5,1.5,4.0],[-0.8,1.4,0])}
  if(i===1){const s=SP('tennis',GRASS,t,0.8);G(s,0.3,0.6,0.4,P(t,'shocked',racketPose(0.3)));s.ball('tennis',[lerp(-1,-3,seg(t,a,a+1)),1.2,lerp(-2,3,seg(t,a,a+1))],1.4);shotZ(s,[1.5,1.7,5],[0,1.4,0])}
  if(i===2){const s=SP('soccer',GRASS,t,0.8);G(s,-1.7,-0.7,PI,P(t,'sad',{reachL:[0.35,2.55,0.3],reachR:[-0.35,2.55,0.3]}),0.35);holder.rotation.z=-1.35;s.ball('soccer',[2.5,0.25,1.4]);shotZ(s,[-0.6,1.7,-6.0],[-1.0,0.6,-0.7])}
  if(i===3){const s=SP('gridiron',GRASS,t,0.8);G(s,0,1.6,PI,P(t,'sad',{blink:true}),0.25);holder.rotation.x=-1.45;shotZ(s,[2.2,3.5,4.2],[0,0.4,2.6])}
  if(i===4){const s=SP('court',NIGHTSKY,t,0.8);s.ladder.visible=true;s.ladder.position.set(0,0,0.75);G(s,0,1.05,PI*0.7,P(t,'smug',{reachR:[-0.05,2.35,0.95],curlR:0.2}),1.05);shotZ(s,[4.3,3.0,-0.5],[0,2.4,0.6])}
  if(i===5){const s=SP('track',SUNSETSKY,t,0.8);G(s,0.61,-60,0,P(t,'sleepy',TIRED(t)));shotZ(s,[0.2,1.6,-55.8],[0.6,1.3,-60])}}
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({snapback:1,chain:1,shades:1,capColor:0xFFD23F});
  const shots=[
  [2.12,(t,a,b)=>{const s=SP('diamond',NIGHTSKY,t,0.5);s.catcher.root.visible=false;s.screen(c=>{c.textAlign='center';c.font='900 230px Inter';c.fillStyle='#FFD23F';c.fillText('0',300,330);c.fillStyle='#fff';c.fillText('-',512,320);c.fillStyle='#FF4A4A';c.fillText('6',724,330);c.font='900 60px Inter';c.fillStyle='#BFE6FF';c.fillText('YOU          PROS',512,450)});
    const k=ease(seg(t,0,b));shotZ(s,[0,lerp(6,10,k),lerp(10,0,k)],[0,12,-54]);spIntro(t,7,'THE VERDICT','#FFD23F',6)}],
  // 2.12 so, final score (big screen)
  [3.36,(t,a,b)=>{const s=SP('diamond',NIGHTSKY,t,0.6);s.catcher.root.visible=false;G(s,0,-12,PI,P(t,'shocked',{headPitch:-0.35}));const k=ease(seg(t,a,b));shotZ(s,[1.5,1.2,lerp(-5,-7,k)],[0,7,-54]);bigWord('FINAL SCORE',W*0.76,H*0.55,110,t,a+0.1,YEL)}],
  ];
  for(let i=0;i<6;i++){const e=i<5?ROWT[i+1]:12.65;shots.push([e,(t,a,b)=>{fb(t,a,i);sportIcon(i,W*0.1,H*0.16,1.2*pop(t,a));stamp(LABS[i],W*0.74,H*0.7,110,'#FF4A4A',t,a+0.15);txt(SPORTS[i],W*0.1,H*0.27,40,{fill:'#fff',sw:8})}])}
  shots.push(
  // 12.65 zero for six
  [13.92,(t,a,b)=>{clear3d();setBG('red');scoreBoard(W*0.36,H*0.5,t,[0,0,0,0,0,0],LABS);const [sx,sy]=shake(t,a+0.2,12,0.4);bigWord('0 / 6',W*0.8+sx,H*0.45+sy,200,t,a+0.15,YEL)}],
  // 13.92 but here's the real twist
  [15.45,(t,a,b)=>{clear3d();setBG('#111');const [sx,sy]=shake(t,a,14,0.4);bigWord('PLOT TWIST',W/2+sx,H*0.48+sy,190,t,a+0.02,'#B07CFF')}],
  // 15.45 pros aren't superhuman
  [17.1,(t,a,b)=>{const s=SP('track',GRASS,t,0.4);const p=s.pro(5,0xFFD23F,{pants:0x2A2A35});p.root.position.set(-1.1,0,0);p.root.rotation.y=0.3;p.pose({aLx:-0.2,aLz:0.5,aRx:-0.2,aRz:-0.5,eL:-1.6,eR:-1.6});G(s,0.9,0,-0.3,P(t,'thinking',{reachR:[-0.2,1.5,0.6],curlR:0.6}));
    shotZ(s,[0,1.9,7.5],[0,2.0,0]);bigWord('NOT SUPERHUMAN',W*0.5,H*0.15,110,t,a+0.1,'#fff')}],
  // 17.10 basic reaction times only a little faster
  [21.09,(t,a,b)=>{clear3d();setBG('blue');const k=seg(t,a+0.3,a+1.6);txt('SIMPLE REACTION TIME',W*0.5,H*0.16,64,{fill:'#BFE6FF',sw:12});txt('(SHORTER = FASTER)',W*0.5,H*0.25,40,{fill:'#fff',sw:8});
    for(const [i,lab,col,v] of [[0,'PRO','#FFD23F',0.9],[1,'YOU','#3FF0FF',1.0]]){const y=H*(0.4+i*0.2);txt(lab,W*0.18,y,60,{fill:col,sw:12});g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=6;rr(W*0.26,y-40,W*0.55*v*k,80,40);g.fill();g.stroke()}
    if(k>=1)bigWord('ONLY A LITTLE FASTER',W*0.5,H*0.74,90,t,a+1.7,YEL)}],
  // 21.09 thousands of hours of practice
  [23.87,(t,a,b)=>{const s=SP('diamond',SUNSETSKY,t,0.2);s.catcher.root.visible=false;const ph=((t-a)%0.9)/0.9;G(s,-1.0,0,PI/2,P(t,'determined',batPose(ph<0.5?0:ease((ph-0.5)*2))));shotZ(s,[3.2,1.7,3.6],[-0.8,1.5,0]);
    practice2D(W*0.72,H*0.26,lerp(0,10000,easeOut(seg(t,a,b))),t);txt('THOUSANDS OF HOURS',W*0.72,H*0.45,44,{fill:'#fff',sw:10})}],
  // 23.87 brains learn to predict
  [25.55,(t,a,b)=>{clear3d();setBG('neon');brain2D(W*0.3,H*0.5,1.3,{t});for(let i=0;i<6;i++){const p=((t-a)*1.3+i/6)%1;g.save();g.globalAlpha=1-p;g.fillStyle='#FFE14D';g.beginPath();g.arc(W*0.3+Math.cos(i)*p*300,H*0.5+Math.sin(i*2)*p*200,10,0,7);g.fill();g.restore()}bigWord('PREDICT',W*0.7,H*0.45,170,t,a+0.15,'#B07CFF')}],
  // 25.55 they see the play before it happens
  [27.39,(t,a,b)=>{clear3d();setBG('blue');predict2D(W*0.5,H*0.5,1.3,seg(t,a,b),t);bigWord('BEFORE IT HAPPENS',W*0.5,H*0.12,90,t,a+0.1,'#5BE37A')}],
  // 27.39 with practice the gap shrinks
  [30.52,(t,a,b)=>{clear3d();setBG('teal');const k=ease(seg(t,a+0.3,b-0.4));bigWord('THE GAP SHRINKS',W*0.5,H*0.2,110,t,a+0.1,'#5BE37A');const gap=lerp(0.6,0.12,k);g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=6;rr(W*0.15,H*0.38,W*0.7,70,35);g.fill();g.stroke();g.fillStyle='#3FF0FF';rr(W*0.15,H*0.55,W*0.7*(1-gap),70,35);g.fill();g.stroke();
    txt('GAP',W*(0.85-gap*0.35),H*0.72,50,{fill:'#FF8A8A',sw:10});arrow(W*(0.85-gap*0.7),H*0.65,W*0.85,H*0.65,'#FF4A4A',12);txt('PRO',W*0.1,H*0.42,50,{fill:YEL,sw:10});txt('YOU',W*0.1,H*0.59,50,{fill:'#3FF0FF',sw:10})}],
  // 30.52 just maybe start with something slower
  [32.63,(t,a,b)=>{const s=SP('court',NIGHTSKY,t,0.3);G(s,0,3.5,0,P(t,'smug',{...SHRUG(t),reachR:[-0.55,1.0,0.6],curlR:0.6}));s.ball('bowling',[-0.6,1.0,4.1],1.3);shotZ(s,[0.6,1.9,8.2],[0,1.6,3.5]);bigWord('SOMETHING SLOWER',W*0.5,H*0.15,100,t,a+0.1,'#fff');snail2D(W*0.84,H*0.72,0.9)}],
  // 32.63 like bowling
  [TT,(t,a,b)=>{clear3d();setBG('neon');const k=seg(t,a,a+1.8);bowl2D(W*0.3,H*0.5,1.9,k,t);if(k>0.9){stamp('STRIKE!',W*0.7,H*0.4,170,'#5BE37A',t,a+1.65);confetti(t,a+1.65,70)}txt('BOWLING',W*0.7,H*0.68,70,{fill:'#fff',sw:14});if(t>a+2.2)txt('YOU 1 – PROS 6',W*0.7,H*0.8,56,{fill:YEL,sw:12})}],
  );
  runShots(t,shots);
  vignette();hudSp(tg);cap16(tg)};
