// ===== Chapter 6: the sandwich (global 166.963 - 196.229) =====
const T0=166.963,TT=29.266;
const OUT6=()=>guy.outfit({chefhat:1});
function house2D(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=8;g.fillStyle='#FFE9C2';g.fillRect(-120,-40,240,160);g.strokeRect(-120,-40,240,160);g.fillStyle='#FF4A4A';g.beginPath();g.moveTo(-150,-30);g.lineTo(0,-150);g.lineTo(150,-30);g.closePath();g.fill();g.stroke();
  g.fillStyle='#A0652A';g.fillRect(-30,40,60,80);g.strokeRect(-30,40,60,80);g.fillStyle='#7FD3FF';g.fillRect(-100,0,50,40);g.strokeRect(-100,0,50,40);g.fillRect(50,0,50,40);g.strokeRect(50,0,50,40);g.restore()}
function balance2D(x,y,s,tilt,l1,l2,t){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=10;g.fillStyle='#8A93AA';g.beginPath();g.moveTo(-60,220);g.lineTo(60,220);g.lineTo(0,0);g.closePath();g.fill();g.stroke();g.rotate(tilt);g.fillStyle='#C9CDD6';rr(-360,-14,720,28,10);g.fill();g.stroke();
  for(const [sx,l,c] of [[-300,l1,GREEN],[300,l2,YEL]]){g.save();g.translate(sx,0);g.rotate(-tilt);g.beginPath();g.moveTo(0,0);g.lineTo(-90,120);g.moveTo(0,0);g.lineTo(90,120);g.stroke();g.fillStyle=c;rr(-130,110,260,40,14);g.fill();g.stroke();txt(l,0,70,44,{fill:'#fff',sw:10});g.restore()}g.restore()}
function hidePig(){if(SC.stage&&SC.stage.pig)SC.stage.pig.visible=false}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();hidePig();OUT6();
  runShots(t,[
  [2.05,(t,a,b)=>{const K=scene('kitchen');putGuy(K.S,1.9,0,-1.0,-0.2+0.2*Math.sin(t*3));guy.pose(P(t,'happy',{armL:[1.2,0.5],armR:[1.2,-0.5],bendL:1.4,bendR:1.4}));K.shot([-0.4,2.1,4.2],[1.6,1.3,-2]);mIntro(t,6,'THE SANDWICH',MCOL[6])}],
  // part six: the sandwich
  [4.05,(t,a,b)=>{clear3d();setBG('pink');const k=easeOut(seg(t,a,a+0.6));sandwich2D(W*0.5,H*0.5,lerp(0.5,2.4,k));priceTag(W*0.74,H*0.28,1.2*pop(t,a+0.5),'$ ???',YEL,0.1);pill('PART 6: THE SANDWICH',W*0.5,H*0.1,60,MCOL[6],'#fff',t,a,b)}],
  // 4.09 so where does it end?
  [5.35,(t,a,b)=>{const S=stageGuy(1.2,-0.3,'purple',P(t,'thinking',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.35,0.2],bendL:0.9}),[0,0.4,lerp(5.0,4.5,seg(t,a,b))],[0.4,0.3,0]);qmarks(W*0.22,H*0.4,t,a+0.1,3,PINK);bigWord('WHERE DOES IT END?',W*0.33,H*0.15,84,t,a+0.05,'#fff')}],
  // 5.38 when prices rise enough
  [6.8,(t,a,b)=>{clear3d();setBG('red');lineChart(W*0.2,H*0.28,W*0.6,H*0.45,easeOut(seg(t,a,b)),[0.05,0.07,0.1,0.15,0.22,0.32,0.45,0.6,0.78,0.95],RED,[[0,'DAY 1'],[9,'LATER']]);bigWord('PRICES ↑↑↑',W*0.5,H*0.12,110,t,a+0.1,RED)}],
  // 6.82 your million buys roughly what your old savings bought
  [9.8,(t,a,b)=>{clear3d();setBG('teal');const tl=lerp(-0.35,0,easeOut(seg(t,a+0.8,a+2.2)));balance2D(W*0.5,H*0.4,1.5,tl,'$1,000,000 NOW','OLD SAVINGS',t);if(t>a+2.2)comic('SAME STUFF!',W*0.5,H*0.8,80,t,a+2.2,{life:1.0,fill:YEL});bigWord('YOUR MILLION =',W*0.5,H*0.1,90,t,a+0.05,'#fff')}],
  // 9.85 everyone is a millionaire, so nobody is rich
  [12.55,(t,a,b)=>{CW.crowd(true,t,t<a+1.3?'hop':'still',1);putGuy(CW.S,0,0.6,0.6,0);guy.pose(t<a+1.3?CHEER(t,{...guy.life(t),expr:'excited'}):P(t,'sad',SAD(t)));const k=ease(seg(t,a,b));CW.shot(mix([1.2,2.6,7],[0,22,18],k),mix([0,1.8,0],[0,0,-10],k),36);
    if(t<a+1.3)bigWord('ALL MILLIONAIRES',W*0.5,H*0.14,100,t,a+0.05,GREEN);else stamp('NOBODY IS RICH',W*0.5,H*0.2,110,'#FF4A4A',t,a+1.32)}],
  // 12.60 rent costs fifty thousand a month
  [14.8,(t,a,b)=>{const S=stageGuy(1.3,-0.35,'blue',SHOCK(t,{expr:'shocked'}),[0,0.4,5.0],[0.4,0.3,0],zoomPunch(t,a+0.8,0.1));house2D(W*0.28,H*0.55,1.5*pop(t,a));const v=Math.round(lerp(1500,50000,easeOut(seg(t,a+0.3,a+1.4))));priceTag(W*0.3,H*0.2,1.1,moneyStr(v)+'/mo',YEL,-0.06)}],
  // 14.86 a sandwich costs thousands
  [16.7,(t,a,b)=>{const K=scene('kitchen');putGuy(K.S,1.9,0,-1.0,-0.2);guy.pose(P(t,'angry',{...ANGRY(t)}));K.shot([-0.4,2.1,4.0],[1.6,1.3,-2]);sandwich2D(W*0.2,H*0.6,1.2);const v=Math.round(lerp(8,4000,easeOut(seg(t,a,a+1.0))));priceTag(W*0.22,H*0.28,1.1,moneyStr(v),RED,-0.08);comic('WHAT?!',W*0.5,H*0.15,100,t,a+1.0,{life:0.8,fill:'#fff'})}],
  // 16.72 but here's a twist
  [17.7,(t,a,b)=>{clear3d();setBG('#111');const [sx,sy]=shake(t,a,14,0.4);bigWord('PLOT TWIST',W/2+sx,H*0.48+sy,190,t,a+0.02,CYAN)}],
  // 17.73 if you owed money, you win
  [19.6,(t,a,b)=>{const S=stageGuy(0,0,'gold',t<a+1.2?P(t,'confused',SHRUG(t)):CHEER(t,{...guy.life(t),expr:'excited'}),[0,0.35,lerp(5.2,4.4,seg(t,a,b))],[0,0.3,0],zoomPunch(t,a+1.25,0.1));bigWord('OWE MONEY?',W*0.22,H*0.25,100,t,a+0.05,'#fff');if(t>a+1.25){bigWord('YOU WIN!',W*0.78,H*0.25,120,t,a+1.28,GREEN);confetti(t,a+1.28,60)}}],
  // 19.66 a debt of twenty thousand dollars? pay it off on day one
  [22.75,(t,a,b)=>{clear3d();setBG('purple');const k=easeOut(seg(t,a+1.9,a+2.6));panel(W*0.5,H*0.45,1100,280,'rgba(10,12,30,0.9)',RED,34);txt('DEBT: '+moneyStr(20000*(1-k)),W*0.5,H*0.39,80,{fill:'#fff',stroke:0});bar(W*0.5-480,H*0.47,960,64,1-k,RED);if(k>=1){check(W*0.5,H*0.72,2.2);stamp('PAID OFF!',W*0.5,H*0.2,110,'#5BE37A',t,a+2.6)}else bigWord('$20,000 DEBT',W*0.5,H*0.18,110,t,a+0.05,RED);if(t>a+1.9)billRain(t,a+1.9,26,1.2)}],
  // 22.80 people who saved for years? they lose the most
  [25.6,(t,a,b)=>{const S=scene('stage');const pg=stageProp('pig',piggy);pg.visible=true;pg.position.set(-1.5,-1.55,0.3);pg.rotation.set(0,0.5+0.1*Math.sin(t*3),0);pg.scale.setScalar(1.0);stageGuy(1.0,-0.3,'blue',P(t,'sad',SAD(t)),[0,0.3,6.6],[0,0.0,0]);
    const v=Math.round(lerp(100,5,easeOut(seg(t,a+1.6,b))));panel(W*0.3,H*0.18,780,170,'rgba(10,12,30,0.9)',PINK,28);txt('SAVINGS WORTH: '+v+'%',W*0.3,H*0.18,52,{fill:v>50?'#fff':'#FF8A8A',stroke:0});if(t>a+1.7)tear(W*0.62,H*0.42,1.0,t);comic('LOSE THE MOST',W*0.68,H*0.78,70,t,a+1.7,{life:1.2,fill:'#FF8A8A'})}],
  // 25.66 so is free money always a disaster?
  [28.2,(t,a,b)=>{hidePig();const S=stageGuy(1.2,-0.3,'teal',P(t,'thinking',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.35,0.2],bendL:0.9}),[0,0.4,lerp(5.0,4.4,seg(t,a,b))],[0.4,0.3,0]);bill2D(W*0.27,H*0.48,1.6,0.1*Math.sin(t*3));txt('?',W*0.27,H*0.47,150,{fill:YEL,sw:22});bigWord('ALWAYS A DISASTER?',W*0.33,H*0.15,84,t,a+0.2,'#fff')}],
  // 28.27 not exactly
  [TT,(t,a,b)=>{hidePig();const S=stageGuy(0,0,'money',P(t,'smug',{armR:[2.4,-0.2],bendR:0.3,curlR:0.6,armL:[0.4,0.3],bendL:1.0,headRoll:0.12*Math.sin(t*10)}),[0,0.35,4.4],[0,0.3,0],zoomPunch(t,a,0.08));bigWord('NOT EXACTLY.',W*0.5,H*0.15,120,t,a+0.05,GREEN);whip(t,b-0.22)}],
  ]);
  vignette();hudM(tg);cap16(tg)};
