// ===== Chapter 6: the glow-up (global 182.762 - 208.57) =====
const T0=182.762,TT=25.808;
const OUT6=()=>guy.outfit({shades:1});
function notes2D(x,y,t){for(let i=0;i<5;i++){const p=((t*0.7+i/5)%1);g.save();g.globalAlpha=Math.sin(PI*p);g.translate(x+i*30+Math.sin(t*3+i)*30,y-p*220);g.fillStyle=[YEL,PINK,CYAN,GREEN,ORG][i];g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.ellipse(0,0,18,13,-0.4,0,7);g.fill();g.stroke();g.fillRect(14,-60,6,60);g.strokeRect(14,-60,6,60);g.restore()}}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT6();
  runShots(t,[
  [2.06,(t,a,b)=>{stageGuy(0,0,'park',CHEER(t,{expr:'happy'}),[0,0.35,5.2],[0,0.3,0]);nIntro(t,6)}],
  // 2.06 part six: the glow-up
  [3.86,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'park',P(t,'smug',{armL:[1.5,1.2],armR:[1.5,-1.2],bendL:1.9,bendR:1.9,curlL:1,curlR:1}),[0,0.4,lerp(5.2,4.6,seg(t,a,b))],[0.4,0.3,0]);pill('PART 6: THE GLOW-UP',W*0.5,H*0.09,56,NCOL[6],'#111',t,a,b);sun2D(W*0.25,H*0.35,110*pop(t,a+0.2),t);for(let i=0;i<8;i++)sparkle(W*0.25+Math.cos(t+i)*220,H*0.35+Math.sin(t+i)*180,1,0.9)}],
  // 3.86 people go outside
  [5.18,(t,a,b)=>{CW.crowd(true,t,'hop',1);putGuy(CW.S,0,0.6,0.6,0);guy.pose(CHEER(t,{expr:'excited'}));const k=ease(seg(t,a,b));CW.shot(mix([1.2,2.6,7],[0,14,18],k),mix([0,1.8,0],[0,0,-10],k),lerp(32,38,k));sun2D(W*0.85,H*0.15,80,t);bigWord('OUTSIDE!',W*0.4,H*0.14,130,t,a+0.05,YEL)}],
  // 5.18 neighbors actually talk to each other
  [7.05,(t,a,b)=>{const S=stageGuy(0.2,0.3,'park',P(t,'happy',{armR:[1.2,-0.3],bendR:0.6,curlR:0,mouth:'grin'}),[0,0.4,5.4],[0.1,0.3,0]);personDot(W*0.22,H*0.66,6.5,'#FF8A3D','#8D5524');personDot(W*0.82,H*0.66,6.5,'#B59CFF','#F1C27D');
    chatBubble(W*0.22,H*0.34,1.0*pop(t,a+0.3),'HI!!','#fff','#111',-1);chatBubble(W*0.5,H*0.18,1.0*pop(t,a+0.8),'HEY NEIGHBOR!',YEL,'#111',1);chatBubble(W*0.82,H*0.34,1.0*pop(t,a+1.3),'WHO ARE YOU?','#fff','#111',1)}],
  // 7.05 someone dusts off a board game
  [8.73,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'orange',P(t,'excited',{armL:[1.3,0.6],bendL:1.3,armR:[1.3,-0.6],bendR:1.3}),[0,0.4,4.9],[0.4,0.3,0]);boardGame2D(W*0.3,H*0.55,1.3*pop(t,a),t);if(t<a+0.8){g.save();g.globalAlpha=1-seg(t,a,a+0.8);for(let i=0;i<12;i++){g.fillStyle='rgba(200,190,170,0.8)';g.beginPath();g.arc(W*0.3+(hash(i)-0.5)*400*(t-a+0.3),H*0.5+(hash(i*3)-0.5)*300*(t-a+0.3),20,0,7);g.fill()}g.restore()}bigWord('GAME NIGHT',W*0.3,H*0.14,110,t,a+0.3,ORG)}],
  // 8.73 friends meet at the park
  [11.71,(t,a,b)=>{const F=scene('forest');forestReset(F);F.tick(t);const x=lerp(-6,-1,seg(t,a,b));putGuy(F.S,x,0,3.0,PI/2-0.2);guy.pose(walk(t,7,{headYaw:0.4*Math.sin(t*1.5),expr:'happy'}));F.shot([x+1.5,2.0,11.5],[x+0.8,1.3,2],'day');bigWord('MEET AT THE PARK',W*0.44,H*0.13,96,t,a+0.1,'#fff');if(t>a+1.5)pill('NO TEXTING. JUST SHOW UP.',W*0.5,H*0.82,46,GREEN,'#111',t,a+1.5,b)}],
  // 11.71 you read a real book
  [13.03,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'mint',P(t,'happy',{headPitch:0.2,armL:[1.0,0.4],bendL:1.6,armR:[1.0,-0.4],bendR:1.6}),[0,0.4,4.9],[0.4,0.3,0]);book2D(W*0.3,H*0.52,1.1*pop(t,a),t);bigWord('A REAL BOOK',W*0.3,H*0.14,110,t,a+0.05,'#fff')}],
  // 13.03 you fall asleep earlier, with no screen keeping you up at midnight
  [16.5,(t,a,b)=>{guy.outfit({});const B=scene('bed');bedReset(B);B.mood('night');B.clock(t<a+1.65?'9:30':'12:00');guyBed(B,t,{blink:true,mouth:'smile'});const k=ease(seg(t,a,b));B.shot(mix([0.6,3.8,0.6],[-0.6,3.0,-0.6],k),[-2.6,1.0,-2.2],'#070A20');zzz(W*0.5,H*0.35,t,a,1.4);
    bigWord('ASLEEP BY 9:30',W*0.5,H*0.13,100,t,a+0.1,'#BFE6FF');if(t>a+1.65){phone2D(W*0.82,H*0.62,1.8,0.2);cross(W*0.82,H*0.62,1.8*pop(t,a+1.65))}}],
  // 16.50 old radios turn back on
  [18.2,(t,a,b)=>{const S=stageGuy(1.2,0.25*Math.sin(t*4),'orange',CHEER(t,{expr:'happy'}),[0,0.4,4.9],[0.4,0.3,0]);radio2D(W*0.28,H*0.56,1.0*pop(t,a),t);notes2D(W*0.28,H*0.36,t);bigWord('RADIO!',W*0.28,H*0.13,120,t,a+0.1,YEL)}],
  // 18.20 tv news still comes through the antenna
  [20.4,(t,a,b)=>{clear3d();setBG('blue');antennaTV(W*0.5,H*0.6,1.1*pop(t,a),t);g.fillStyle=RED;g.fillRect(W*0.5-260,H*0.6+60,520,40);txt('BREAKING: INTERNET STILL DOWN',W*0.5,H*0.6+81,22,{fill:'#fff',stroke:0});bigWord('OVER THE AIR',W*0.5,H*0.12,110,t,a+0.3,CYAN);soundRings(W*0.5,H*0.3,t,0.6)}],
  // 20.40 your little brother finally learns to ride a bike
  [23.16,(t,a,b)=>{const S=stageGuy(1.3,-0.35,'park',CHEER(t,{expr:'excited'}),[0,0.4,5.2],[0.4,0.3,0]);const k=seg(t,a,b);bike2D(lerp(-150,W*0.5,k),H*0.7+6*Math.sin(t*12),0.9,t);if(t>a+1.8)confetti(t,a+1.8,60);bigWord('BIKE UNLOCKED!',W*0.32,H*0.14,80,t,a+0.6,'#fff')}],
  // 23.16 not bad at all
  [24.15,(t,a,b)=>{const S=stageGuy(0,0,'gold',P(t,'smug',{armL:[1.5,1.2],armR:[1.5,-1.2],bendL:1.9,bendR:1.9,curlL:1,curlR:1}),[0,0.35,4.6],[0,0.3,0],zoomPunch(t,a,0.08));bigWord('NOT BAD!',W*0.5,H*0.15,130,t,a+0.05,YEL)}],
  // 24.15 but how do we get the internet back?
  [TT,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'blue',P(t,'thinking',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.35,0.2],bendL:0.9}),[0,0.4,4.9],[0.4,0.3,0]);wifi2D(W*0.28,H*0.5,1.5,Math.floor((t*3)%4),'#fff',0,t);qmarks(W*0.4,H*0.25,t,a+0.3,3,YEL);bigWord('HOW DO WE FIX IT?',W*0.36,H*0.12,90,t,a+0.05,'#fff');whip(t,b-0.22)}],
  ]);
  vignette();hudN(tg);cap16(tg)};
