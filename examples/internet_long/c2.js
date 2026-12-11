// ===== Chapter 2: minute one (global 59.429 - 87.557) =====
const T0=59.429,TT=28.128;
const OUT2=()=>guy.outfit({headphones:1});
function netTV(R,t,mode){tvDraw(R,(c,w,h)=>{if(mode==='game'){const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3A1670');gr.addColorStop(1,'#FF5E8A');c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle='#FFD23F';for(let i=0;i<5;i++){c.beginPath();c.arc((i*150+t*300)%w,h*0.7-40*Math.abs(Math.sin(t*4+i)),22,0,7);c.fill()}c.fillStyle='#5BE37A';c.fillRect(0,h*0.82,w,h*0.18);c.font='900 40px Inter';c.textAlign='left';c.fillStyle='#fff';c.fillText('SCORE 9,420',20,50)}
  else{c.fillStyle='#14141c';c.fillRect(0,0,w,h);c.font='900 64px Inter';c.textAlign='center';c.fillStyle='#FF4A4A';c.fillText('DISCONNECTED',w/2,h/2);c.font='700 30px Inter';c.fillStyle='#9AA0AA';c.fillText('Lost connection to server',w/2,h/2+60)}})}
function room(t,mode,pose,cam,look){const R=scene('room');netTV(R,t,mode);putGuy(R.S,0,0.12,1.5,PI);guy.pose(pose);R.shot(cam,look);return R}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT2();
  runShots(t,[
  [2.02,(t,a,b)=>{room(t,'game',P(t,'happy',{...SIT}),[2.2,2.4,4.6],[0,1.3,0]);nIntro(t,2)}],
  // 2.02 part two: minute one
  [3.62,(t,a,b)=>{const k=seg(t,a,b);room(t,'game',P(t,'excited',{...SIT,armL:[1.2,0.4],armR:[1.2,-0.4],bendL:1.5,bendR:1.5,curlL:1,curlR:1}),[lerp(2.4,1.6,k),2.2,4.4],[0,1.3,-0.5]);pill('PART 2: MINUTE ONE',W*0.5,H*0.09,56,NCOL[2],'#fff',t,a,b);stopwatch(W*0.12,H*0.3,90*pop(t,a),0)}],
  // 3.62 six billion people do the exact same thing
  [7.05,(t,a,b)=>{CW.crowd(true,t,'still');putGuy(CW.S,0,0.6,0.6,0);guy.pose(P(t,'confused',{armR:[1.0,-0.5],bendR:1.6,curlR:0.6,headPitch:0.25}));const k=ease(seg(t,a,b));CW.shot(mix([0,30,22],[0,10,14],k),[0,0,-14],38);
    numPanel(W/2,H*0.16,'6,000,000,000','PEOPLE. SAME MOVE.',PINK,860);for(let i=0;i<10;i++)phone2D(W*(0.06+i*0.098),H*0.86+12*Math.sin(t*6+i),0.9*pop(t,a+0.8+i*0.05),0.2*Math.sin(t*5+i))}],
  // 7.05 refresh x3
  [8.97,(t,a,b)=>{const i=t<a+0.77?0:t<a+1.59?1:2,ti=a+[0,0.77,1.59][i];const S=stageGuy(1.2,-0.35,'err',ANGRY(t,{expr:'angry'}),[0,0.4,lerp(5.0,4.4,seg(t,a,b))],[0.4,0.3,0],zoomPunch(t,ti,0.07));
    const [sx,sy]=shake(t,ti,10,0.25);bigPhone(W*0.3+sx,H*0.5+sy,0.85,-0.05,()=>{scrNoNet(t);spinner2D(0,-60,70,t,CYAN)});bigWord('REFRESH'+'!'.repeat(i+1),W*0.58,H*0.16+i*0,110+i*14,t,ti,[YEL,ORG,RED][i])}],
  // 8.97 restart the router
  [9.81,(t,a,b)=>{const S=stageGuy(-1.2,0.35,'blue',P(t,'determined',{armR:[1.3,-0.2],bendR:0.5,curlR:1}),[0,0.4,4.8],[-0.4,0.3,0]);router2D(W*0.66,H*0.58,1.3,t,1);comic('OFF...',W*0.6,H*0.3,80,t,a+0.05,{life:0.4,fill:'#fff'});comic('...ON!',W*0.76,H*0.3,80,t,a+0.45,{life:0.4,fill:GREEN})}],
  // 9.81 blame your little brother
  [11.4,(t,a,b)=>{const S=stageGuy(1.1,-0.4,'orange',ANGRY(t,{expr:'angry',armR:[1.5,0.1],bendR:0.1,curlR:0.3}),[0,0.4,5.0],[0.3,0.3,0]);personDot(W*0.25,H*0.62,6,'#5BE37A','#F1C27D');chatBubble(W*0.25,H*0.32,1.1*pop(t,a+0.6),'NOT ME!','#fff','#111',-1);comic('YOU!',W*0.6,H*0.2,110,t,a+0.1,{life:1.2,fill:RED})}],
  // 11.47 nothing
  [12.2,(t,a,b)=>{clear3d();setBG('#0A0A0E');txt('NOTHING.',W*0.5,H*0.48,150,{fill:'#9AA0AA',sw:20});const p=((t-a)*0.5)%1;g.save();g.translate(lerp(-100,W+100,p),H*0.75);g.rotate(t*6);g.strokeStyle='#8A6A3A';g.lineWidth=6;for(let i=0;i<8;i++){g.beginPath();g.arc(0,0,30+i*4,i,i+3);g.stroke()}g.restore()}],
  // 11.70 your game kicks you mid-match
  [13.42,(t,a,b)=>{const k=seg(t,a,b);room(t,'dc',SHOCK(t,{...SIT,expr:'shocked',jump:0}),[lerp(2.0,1.5,k),2.2,4.4],[0,1.3,-0.5]);bigWord('KICKED!',W*0.5,H*0.14,120,t,a+0.05,RED)}],
  // 13.42 your streak is gone
  [14.64,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'void',SAD(t,{expr:'sad'}),[0,0.4,lerp(4.8,4.4,seg(t,a,b))],[0.4,0.3,0]);const dead=t>a+0.45;streak2D(W*0.28,H*0.45,1.5,365,dead,t);if(dead)stamp('STREAK LOST',W*0.28,H*0.82,70,RED,t,a+0.45);else bigWord('365-DAY STREAK',W*0.3,H*0.12,80,t,a,ORG)}],
  // 14.64 your group chat goes silent mid-sentence
  [17.04,(t,a,b)=>{const S=stageGuy(1.25,-0.35,'purple',P(t,'confused',{armL:[0.9,0.6],bendL:1.9,headRoll:0.15}),[0,0.4,5.0],[0.4,0.3,0]);const k=Math.min(1,(t-a)/1.6);bigPhone(W*0.3,H*0.5,0.85,0.04,()=>scrChat(t,k));if(k>=1)bigWord('...SILENCE',W*0.6,H*0.16,100,t,a+1.6,'#fff');else bigWord('GROUP CHAT',W*0.6,H*0.16,100,t,a,PINK)}],
  // 17.04 your phone still turns on
  [18.64,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'neon',P(t,'happy',{armR:[1.2,-0.4],bendR:1.4,curlR:0.4}),[0,0.4,4.9],[0.4,0.3,0]);bigPhone(W*0.3,H*0.5,0.85*pop(t,a),-0.04,()=>{const gr=g.createLinearGradient(0,-280,0,280);gr.addColorStop(0,'#3A1670');gr.addColorStop(1,'#FF5E8A');g.fillStyle=gr;g.fillRect(-150,-280,300,560);txt('7:02',0,-120,90,{fill:'#fff',stroke:0});txt('Friday',0,-50,30,{fill:'#fff',stroke:0,w:700})});comic('IT WORKS!',W*0.6,H*0.18,90,t,a+0.4,{life:1.2,fill:GREEN})}],
  // 18.64 basically a calculator with a camera
  [21.11,(t,a,b)=>{clear3d();setBG('teal');bigPhone(W*0.3,H*0.5,0.85,-0.08+0.03*Math.sin(t*3),()=>scrCalc(t));txt('+',W*0.5,H*0.5,160,{fill:'#fff',sw:20});camIcon(W*0.7,H*0.5,2.2*pop(t,a+1.1),t);bigWord('CALCULATOR',W*0.3,H*0.12,96,t,a+0.6,YEL);bigWord('+ CAMERA',W*0.66,H*0.2,96,t,a+1.2,CYAN)}],
  // 21.11 and then people notice something scarier
  [23.14,(t,a,b)=>{const k=ease(seg(t,a,b));const S=stageGuy(0,0,'red',P(t,'scared',{armL:[1.0,0.7],armR:[1.0,-0.7],bendL:1.8,bendR:1.8,curlL:0.3,curlR:0.3}),[0,0.35,lerp(6.0,3.9,k)],[0,0.4,0]);tint('#000',0.15);bigWord('SOMETHING SCARIER',W*0.5,H*0.14,100,t,a+1.0,RED)}],
  // 23.14 it's not just phones
  [24.41,(t,a,b)=>{clear3d();setBG('blue');for(let i=0;i<5;i++){const x=W*(0.14+i*0.18);phone2D(x,H*0.5,2.0*pop(t,a+i*0.06),0.1*Math.sin(t*4+i))}bigWord('NOT JUST PHONES',W*0.5,H*0.15,110,t,a+0.1,'#fff');comic('...',W*0.5,H*0.8,90,t,a+0.6,{life:1,fill:YEL})}],
  // 24.41 the cash registers are offline too
  [26.41,(t,a,b)=>{const Sh=scene('shop');Sh.stock(1);putGuy(Sh.S,0,0,0.6,0);guy.pose(SHOCK(t,{...guy.life(t),expr:'shocked'}));Sh.shot([0,2.2,7],[0,1.4,-1.5]);terminal2D(W*0.82,H*0.5,1.0*pop(t,a+0.2),t,'OFFLINE');stamp('REGISTERS DOWN',W*0.36,H*0.16,80,RED,t,a+0.6)}],
  // 26.41 so how do you buy anything?
  [TT,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'money',SHRUG(t,{expr:'confused'}),[0,0.4,lerp(5.0,4.5,seg(t,a,b))],[0.4,0.3,0]);card2D(W*0.27,H*0.48,1.1*pop(t,a),0.1*Math.sin(t*3));qmarks(W*0.18,H*0.25,t,a+0.3,3,YEL);bigWord('HOW DO YOU PAY?',W*0.5,H*0.12,100,t,a+0.1,'#fff');whip(t,b-0.22)}],
  ]);
  vignette();hudN(tg);cap16(tg)};
