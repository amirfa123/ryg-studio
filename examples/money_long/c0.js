// ===== Chapter 0: intro (global 0 - 17.936) =====
const T0=0,TT=17.936;
const OUT0=()=>guy.outfit({crown:1,chain:1,shades:1});
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT0();
  runShots(t,[
  // 0 what if tomorrow morning
  [1.5,(t,a,b)=>{guy.outfit({});const S=stageGuy(0,0,BGS.sunset,P(t,'sleepy',{armL:[2.8,0.5],armR:[2.8,-0.5],bendL:0.5,bendR:0.5,curlL:0.2,curlR:0.2,mouth:'o',mouthSize:0.8}),[0,0.2,lerp(5.4,4.6,seg(t,a,b))],[0,0.2,0]);
    sun2D(W*0.8,lerp(H*0.95,H*0.3,easeOut(seg(t,0,1.4))),110,t);bigWord('WHAT IF',W*0.25,H*0.2,130,t,0.05,'#fff');bigWord('TOMORROW...',W*0.27,H*0.36,100,t,0.6,YEL)}],
  // 1.5 every single person on Earth
  [3.0,(t,a,b)=>{PLN.people(0.3,t,'hop');PLN.guyTop(0.25);guy.pose(P(t,'happy',{armL:[2.5,0.4],armR:[2.5,-0.4],bendL:0.4,bendR:0.4,curlL:0,curlR:0}));PLN.pl.rotation.y=t*0.3;const k=ease(seg(t,a,b));PLN.shot(mix([0.8,6+1.8,6],[0,8,24],k),mix([0,7,0],[0,4,0],k));stars2D();
    bigWord('EVERY PERSON',W*0.5,H*0.12,110,t,a+0.1,'#fff');bigWord('ON EARTH',W*0.5,H*0.25,110,t,a+0.6,CYAN)}],
  // 3.0 woke up with one million dollars
  [5.3,(t,a,b)=>{const k=easeOut(seg(t,a+0.8,a+2.0));showCash(k,-1.3,-1.55,-0.9,1.2);const S=stageGuy(0.9,-0.25,'money',P(t,k>0.1?'excited':'shocked',k>0.1?CHEER(t,{expr:'excited'}):SHOCK(t)),[0,0.6,lerp(6.4,5.8,seg(t,a,b))],[-0.2,0.2,0],zoomPunch(t,a+0.85,0.1));
    billRain(t,a+0.7,36,2.6);const v=Math.round(lerp(0,1000000,easeOut(seg(t,a+0.2,a+1.4))));numPanel(W*0.32,H*0.16,moneyStr(v),'IN YOUR ACCOUNT',GREEN,700);comic('KA-CHING!',W*0.74,H*0.22,90,t,a+1.4,{life:0.8,fill:YEL,rot:0.1})}],
  // 5.3 all eight billion of us
  [6.85,(t,a,b)=>{CW.crowd(true,t,'hop',1);putGuy(CW.S,0,0.6,0.6,0);guy.pose(CHEER(t,{expr:'excited'}));const k=ease(seg(t,a,b));CW.shot(mix([1.2,2.6,7],[0,40,24],k),mix([0,1.8,0],[0,0,-22],k),lerp(32,40,k));
    const n=Math.round(lerp(0,8200000000,easeOut(seg(t,a+0.1,a+1.2))));numPanel(W/2,H*0.16,n.toLocaleString('en-US'),'NEW MILLIONAIRES',YEL,900);billRain(t,a,24,1.6)}],
  // 6.87 your teacher / cousin / dog's vet
  [9.95,(t,a,b)=>{clear3d();setBG('purple');const zz=1+0.03*Math.sin(t*2);
    mcard(W*0.2,H*0.52,1.2*zz,'TEACHER','#FFD23F',()=>{personDot(0,20,4.2,'#3FA8FF','#F1C27D');g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(-20,-82,14,0,7);g.arc(20,-82,14,0,7);g.stroke()},t,a+0.02);
    mcard(W*0.5,H*0.52,1.2*zz,'LITTLE COUSIN','#5BE37A',()=>personDot(0,40,3.0,'#FF8A3D','#C68642'),t,a+0.98);
    mcard(W*0.8,H*0.52,1.2*zz,"DOG'S VET",'#3FF0FF',()=>{personDot(-40,20,3.2,'#fff','#8D5524');dog2D(55,70,0.55,0.1*Math.sin(t*5))},t,a+2.0);
    bigWord('EVERYONE GETS ONE',W*0.5,H*0.12,90,t,a+0.1,'#fff')}],
  // 9.97 YOU. sounds like the best day in history
  [12.38,(t,a,b)=>{const ch=t>a+0.5;const S=stageGuy(0,0,ch?'gold':'neon',ch?CHEER(t,{expr:'excited'}):POINT(t,{expr:'happy',armR:[1.5,0],bendR:0.1,curlR:0.3}),[0,0.35,lerp(4.4,5.4,seg(t,a,b))],[0,0.25,0],zoomPunch(t,a,0.12));
    if(!ch)bigWord('YOU!',W*0.2,H*0.25,200,t,a+0.02,YEL);else{bigWord('BEST DAY',W*0.22,H*0.22,120,t,a+0.5,'#fff');bigWord('IN HISTORY?',W*0.78,H*0.22,110,t,a+1.0,YEL);confetti(t,a+0.5,80)}}],
  // 12.41 it's not
  [13.05,(t,a,b)=>{const S=stageGuy(0,0,'gold',SHOCK(t,{expr:'shocked',jump:0}),[0,0.35,5.4],[0,0.25,0]);tint('rgba(30,30,40,1)',0.45);const [sx,sy]=shake(t,a+0.3,14,0.4);stamp("IT'S NOT.",W*0.5+sx,H*0.3+sy,150,'#FF4A4A',t,a+0.3);comic('SCRRRTCH',W*0.8,H*0.75,70,t,a,{life:0.6,fill:'#fff'})}],
  // 13.08 by the end your million might not buy you a sandwich
  [16.9,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'red',SAD(t,{expr:'sad'}),[0,0.4,lerp(5.6,5.0,seg(t,a,b))],[0.2,0.2,0]);const k=pop(t,a+2.9);
    sandwich2D(W*0.27,H*0.52,1.4*Math.max(0.01,pop(t,a+0.4)));if(t>a+1.4){const v=Math.round(lerp(10,1000000,easeOut(seg(t,a+1.4,a+2.9))));priceTag(W*0.3,H*0.2,1.1,moneyStr(v),YEL,-0.06)}
    if(k>0){g.save();g.translate(W*0.72,H*0.2);g.scale(k,k);txt('YOUR $1M',0,0,90,{fill:'#fff',sw:16});txt('< 1 SANDWICH?',0,100,80,{fill:'#FF8A8A',sw:16});g.restore()}}],
  // 16.92 let's find out why
  [TT,(t,a,b)=>{const S=stageGuy(0,0,'money',P(t,'determined',{reachR:[-0.45,2.3,0.35],curlR:0.6,armL:[0.4,0.2],bendL:1.1,jump:0.05*Math.abs(Math.sin(t*5))}),[0,0.3,5.2],[0,0.4,0],zoomPunch(t,a,0.06));qmarks(W*0.7,H*0.3,t,a+0.1,3,YEL);bigWord("LET'S FIND OUT",W*0.3,H*0.2,100,t,a+0.05,YEL);whip(t,b-0.22)}],
  ]);
  vignette();hudM(tg);cap16(tg)};
