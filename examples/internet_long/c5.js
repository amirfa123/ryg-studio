// ===== Chapter 5: your brain (global 153.576 - 182.762) =====
const T0=153.576,TT=29.186;
const OUT5=()=>guy.outfit({});
function rainCloud(x,y,s,t){cloud(x,y,s,1);g.save();g.fillStyle='rgba(120,120,140,0.5)';g.beginPath();g.ellipse(x,y,90*s,40*s,0,0,7);g.fill();g.restore();for(let i=0;i<10;i++){const p=((t*1.6+i/10)%1);g.strokeStyle='#7FD3FF';g.lineWidth=5;g.beginPath();const xx=x+(hash(i)-0.5)*160*s;g.moveTo(xx,y+40*s+p*200*s);g.lineTo(xx-6,y+60*s+p*200*s);g.stroke()}}
function studentGrid(x,y,k,t){const n=200,cols=25;for(let i=0;i<n;i++){if(i>k*n)break;const cx=x+(i%cols-cols/2)*40,cy=y+Math.floor(i/cols)*52;personDot(cx,cy+3*Math.sin(t*6+i),1.1,'#'+PEEPC[i%8].toString(16).padStart(6,'0'),'#'+SKINS[i%5].toString(16).padStart(6,'0'))}}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT5();
  runShots(t,[
  [2.08,(t,a,b)=>{stageGuy(0,0,'purple',P(t,'sleepy',{armL:[0.2,0],armR:[0.2,0]}),[0,0.35,5.2],[0,0.3,0]);nIntro(t,5)}],
  // 2.08 part five: your brain
  [3.83,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'purple',P(t,'thinking',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.35,0.2],bendL:0.9}),[0,0.4,lerp(5.2,4.6,seg(t,a,b))],[0.4,0.3,0]);pill('PART 5: WITHDRAWAL',W*0.5,H*0.09,56,NCOL[5],'#fff',t,a,b);brain2D(W*0.27,H*0.5,1.3*pop(t,a+0.2),{t})}],
  // 3.83 day two
  [4.57,(t,a,b)=>{clear3d();setBG('purple');calendar2D(W*0.5,H*0.5,1.6*pop(t,a),2,Math.sin(t*20)*0.08);bigWord('DAY 2',W*0.5,H*0.13,130,t,a+0.05,'#fff')}],
  // 4.57 the boredom hits hard
  [6.24,(t,a,b)=>{const B=scene('bed');bedReset(B);B.mood('dim');B.clock('2:47');guyBed(B,t,{expr:'sleepy',blink:false,mouth:'o',mouthSize:0.3,lookY:0.6},0);const k=ease(seg(t,a,b));B.shot(mix([2.5,5.5,4.5],[0.2,3.0,1.6],k),mix([-2.4,0.8,-1.6],[-2.6,1.0,-2.2],k),'#1A1030');stamp('BORED.',W*0.5,H*0.18,130,'#9AA0AA',t,a+0.4)}],
  // 6.24 scientists actually tested this
  [8.14,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'mint',P(t,'excited',{armR:[2.2,-0.4],bendR:0.4,curlR:0}),[0,0.4,4.9],[0.4,0.3,0]);checklist(W*0.05,H*0.32,['24 HOURS','NO PHONE','NO TV','NO INTERNET'],t,a+0.2,0.35);bigWord('SCIENCE!',W*0.3,H*0.14,110,t,a+0.05,CYAN)}],
  // 8.14 university of maryland: 200 students, 24 hours without media
  [13.2,(t,a,b)=>{clear3d();setBG('blue');studentGrid(W*0.5,H*0.32,easeOut(seg(t,a+1.6,a+3.0)),t);const n=Math.round(200*easeOut(seg(t,a+1.6,a+3.0)));numPanel(W*0.3,H*0.13,String(n),'STUDENTS',YEL,520);
    if(t>a+3.3){panel(W*0.66,H*0.13,360,150,'rgba(10,12,25,0.92)',RED,30);txt(Math.min(24,Math.floor((t-a-3.3)*14))+' HRS',W*0.66,H*0.11,70,{fill:RED,stroke:0});txt('NO MEDIA',W*0.66,H*0.17,28,{fill:'#fff',stroke:0})}pill('UNIVERSITY OF MARYLAND STUDY',W*0.5,H*0.86,44,'#fff','#111',t,a+0.3,b)}],
  // 13.20 they said they felt in withdrawal
  [15.04,(t,a,b)=>{const [sx,sy]=shake(t,a+1.0,12,0.5);const S=stageGuy(0,0,'red',SHOCK(t,{expr:'panic'}),[0,0.35,4.8],[0,0.3,0]);stamp('WITHDRAWAL',W*0.5+sx,H*0.18+sy,120,RED,t,a+1.0);sweatDrops(W*0.58,H*0.3,t)}],
  // 15.04 frantically craving
  [16.47,(t,a,b)=>{const S=stageGuy(1.2,-0.5,'pink',P(t,'panic',{armR:[1.5,-0.2],bendR:0.1,curlR:0,armL:[1.4,0.3],bendL:0.2,curlL:0}),[0,0.4,4.9],[0.3,0.3,0]);const px=W*0.22+60*Math.sin(t*3);phone2D(px,H*0.45+20*Math.sin(t*4),2.2,0.2*Math.sin(t*5));bigWord('CRAVING',W*0.3,H*0.14,120,t,a+0.05,PINK)}],
  // 16.47 jittery
  [17.12,(t,a,b)=>{const S=stageGuy(0.04*Math.sin(t*60),0,'orange',P(t,'scared',{jump:0.03*Math.abs(Math.sin(t*30))}),[0,0.35,4.8],[0,0.3,0]);g.save();g.translate(6*Math.sin(t*70),5*Math.cos(t*63));bigWord('JITTERY',W*0.5,H*0.16,130,t,a,YEL);g.restore()}],
  // 17.12 antsy
  [17.87,(t,a,b)=>{const S=stageGuy(0.3*Math.sin(t*9),0,'teal',P(t,'angry',{jump:0.15*Math.abs(Math.sin(t*9))}),[0,0.35,4.8],[0,0.3,0]);bigWord('ANTSY',W*0.5,H*0.16,130,t,a,ORG)}],
  // 17.87 miserable
  [18.82,(t,a,b)=>{const S=stageGuy(0,0,'void',SAD(t,{expr:'sad'}),[0,0.35,4.8],[0,0.3,0]);rainCloud(W*0.5,H*0.12,1.4,t);bigWord('MISERABLE',W*0.2,H*0.5,90,t,a,'#7FD3FF')}],
  // 18.82 after one day!
  [20.04,(t,a,b)=>{clear3d();setBG('red');calendar2D(W*0.5,H*0.52,1.5*pop(t,a),1);stamp('AFTER 1 DAY!',W*0.5,H*0.16,110,'#fff',t,a+0.1)}],
  // 20.04 we have seven
  [21.0,(t,a,b)=>{const S=stageGuy(0,0,'red',SHOCK(t,{expr:'shocked'}),[0,0.35,lerp(5.2,4.2,seg(t,a,b))],[0,0.3,0],zoomPunch(t,a,0.12));for(let i=0;i<7;i++)calendar2D(W*(0.08+i*0.14),H*0.8,0.34*pop(t,a+i*0.05),i+1);bigWord('WE HAVE 7',W*0.5,H*0.15,130,t,a+0.05,YEL)}],
  // 21.00 you'll grab your phone a hundred times out of habit
  [23.72,(t,a,b)=>{const S=stageGuy(1.2,-0.4,'neon',P(t,'confused',{armR:[1.0+0.6*Math.abs(Math.sin(t*6)),-0.4],bendR:1.2,curlR:0.5,headPitch:0.25}),[0,0.4,4.9],[0.4,0.3,0]);const n=Math.round(lerp(0,100,seg(t,a+0.2,a+2.4)));
    numPanel(W*0.3,H*0.45,n+'×','PHONE GRABS',CYAN,560);phone2D(W*0.3,H*0.75,1.3,0.2*Math.sin(t*8));cross(W*0.3,H*0.75,1.3)}],
  // 23.72 your thumb will scroll on nothing
  [25.64,(t,a,b)=>{clear3d();setBG('#0A0A0E');g.strokeStyle='rgba(255,255,255,0.15)';g.lineWidth=8;rr(W*0.38,H*0.12,W*0.24,H*0.74,40);g.stroke();handScroll(W*0.5,H*0.55,1.6,t);comic('SWIPE',W*0.72,H*0.4,80,t,a+0.2,{life:0.7,fill:'#fff'});comic('SWIPE',W*0.28,H*0.6,80,t,a+1.0,{life:0.7,fill:'#fff'});bigWord('...NOTHING',W*0.5,H*0.92,70,t,a+0.8,'#9AA0AA')}],
  // 25.64 but wait
  [26.31,(t,a,b)=>{clear3d();setBG('#111');const [sx,sy]=shake(t,a,14,0.4);bigWord('BUT WAIT...',W/2+sx,H*0.48+sy,190,t,a+0.02,RED)}],
  // 26.31 around day three, something strange starts to happen
  [TT,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'mint',P(t,'confused',{headRoll:0.15*Math.sin(t*2),armL:[0.9,0.6],bendL:1.9}),[0,0.4,lerp(5.2,4.6,seg(t,a,b))],[0.4,0.3,0]);calendar2D(W*0.27,H*0.5,1.2*pop(t,a),3);for(let i=0;i<6;i++)sparkle(W*0.27+Math.cos(t*2+i)*240,H*0.5+Math.sin(t*2+i)*200,1,0.8);qmarks(W*0.55,H*0.25,t,a+0.6,3,YEL);bigWord('DAY 3...',W*0.27,H*0.13,110,t,a+0.05,GREEN);whip(t,b-0.22)}],
  ]);
  vignette();hudN(tg);cap16(tg)};
