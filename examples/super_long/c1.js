// ===== Chapter 1: super speed (global 17.741 - 56.779) =====
const T0=17.741,TT=39.038;
function cityRun(t,sp,expr,o={},cam=null){const C=scene('city');C.mood(o.mood||'day');const x=t*sp;putGuy(C.S,x,0,2.4,PI/2);capeOn(t,o.flap||0.5);guy.pose(run(t,{expr,blink:false,...(o.pose||{})}));const c=cam||[x-1.5,1.7,10];C.shot(c,[x,1.2,2.4]);return C}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();guy.outfit({});
  runShots(t,[
  [2.04,(t,a,b)=>{capeOn(t,0.3);SG(t,a,b,0,'blue',run(t,{expr:'determined'}));speedLinesH(t,0.6);supIntro(t,1)}],
  // 2.04 part one: super speed
  [3.82,(t,a,b)=>{cityRun(t,9,'excited');speedLinesH(t,0.5);pill('POWER #1: SUPER SPEED',W*0.5,H*0.1,56,SCOL[1],'#fff',t,a,b)}],
  // 3.82 the fastest human ever
  [5.54,(t,a,b)=>{clear3d();setBG('orange');g.fillStyle='#C2462E';g.fillRect(0,H*0.7,W,H*0.3);g.strokeStyle='#fff';g.lineWidth=6;for(let i=0;i<4;i++){g.beginPath();g.moveTo(0,H*(0.74+i*0.07));g.lineTo(W,H*(0.74+i*0.07));g.stroke()}
    runner2D(lerp(W*0.2,W*0.75,seg(t,a,b)),H*0.6,2.4,t*1.4,'#F1C27D');speedLinesH(t,0.35);bigWord('FASTEST HUMAN EVER',W*0.5,H*0.14,110,t,a+0.1,'#fff')}],
  // 5.54 usain bolt topped out around 44 km/h
  [9.11,(t,a,b)=>{clear3d();setBG('neon');const v=lerp(0,44,easeOut(seg(t,a+1.0,a+3.0)));speedo(W*0.68,H*0.55,250,v,60,'KM/H','TOP SPEED');runner2D(W*0.25,H*0.58,2.2,t*1.4,'#F1C27D');pill('WORLD RECORD HOLDER',W*0.25,H*0.85,44,YEL,'#111',t,a+0.1,b);
    if(v>=43.5)comic('~44 KM/H!',W*0.68,H*0.17,100,t,a+3.05,{life:0.6,fill:YEL})}],
  // 9.11 and in his world record run
  [11.99,(t,a,b)=>{clear3d();setBG('orange');g.fillStyle='#C2462E';g.fillRect(0,H*0.72,W,H*0.28);for(let i=0;i<10;i++){g.fillStyle='#fff';g.fillRect(((i*220-(t-a)*900)%(W+220)+W+220)%(W+220)-110,H*0.86,90,10)}
    runner2D(W*0.42,H*0.6,2.3,t*1.6,'#F1C27D');stopwatch(W*0.78,H*0.42,150,Math.min(9.58,(t-a)*3.4));txt(Math.min(9.58,(t-a)*3.4).toFixed(2)+' s',W*0.78,H*0.75,80,{fill:'#fff',sw:14});bigWord('100 M RECORD',W*0.4,H*0.14,100,t,a+0.1,YEL)}],
  // 11.99 scientists found over 90% of his energy went into pushing air
  [15.91,(t,a,b)=>{clear3d();setBG('sky');runner2D(W*0.62,H*0.58,2.3,t*1.4,'#F1C27D');airPush(W*0.3,H*0.55,1.8,5,t,'#fff');const p=Math.round(lerp(0,92,easeOut(seg(t,a+0.3,a+1.8))));
    panel(W*0.28,H*0.2,620,150,'rgba(10,12,25,0.88)',CYAN,30);txt(p+'% OF ENERGY',W*0.28,H*0.2-8,64,{fill:CYAN,stroke:0});bar(W*0.36,H*0.82,W*0.56,56,p/100,CYAN,'');txt('...JUST PUSHING AIR',W*0.64,H*0.76,46,{fill:'#fff',sw:10});if(p>=92)comic('92%!',W*0.86,H*0.3,100,t,a+1.85,{life:0.8,fill:YEL,rot:0.1})}],
  // 15.91 air is the real boss
  [17.54,(t,a,b)=>{capeOn(t,0.7);SG(t,a,b,1,'sky',P(t,'determined',{armL:[1.4,0.3],armR:[1.4,-0.3],bendL:0.6,bendR:0.6,curlL:0,curlR:0,headPitch:0.15,yaw:-0.2}));wind2D(t,1,22);g.save();g.translate(W*0.3,H*0.5);g.rotate(-0.08);txt('AIR',0,-40,220,{fill:'#BFE6FF',sw:30});txt('= THE BOSS',0,130,100,{fill:'#fff',sw:18});g.restore()}],
  // 17.54 go ten times faster -> air pushes back ~100x harder
  [21.91,(t,a,b)=>{clear3d();setBG('blue');const k1=easeOut(seg(t,a+0.2,a+1.2)),k2=easeOut(seg(t,a+1.9,a+3.6));txt('SPEED',W*0.25,H*0.3,60,{fill:'#fff',sw:12});txt('AIR PUSH',W*0.25,H*0.62,60,{fill:'#fff',sw:12});
    g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=6;rr(W*0.4,H*0.27,lerp(40,400,k1),70,14);g.fill();g.stroke();g.fillStyle=RED;rr(W*0.4,H*0.59,lerp(40,1000,k2),70,14);g.fill();g.stroke();
    if(k1>0.1)txt('×10',W*0.4+lerp(40,400,k1)+90,H*0.3,72,{fill:YEL,sw:14});if(k2>0.1)comic('×100!',W*0.8,H*0.82,130,t,a+3.4,{life:1.1,fill:RED,rot:-0.06});bigWord('10× FASTER',W*0.5,H*0.12,100,t,a+0.1,YEL)}],
  // 21.91 now go faster than sound: ~1,200 km/h
  [26.2,(t,a,b)=>{cityRun(t,40,'scared',{flap:0.9},[t*40-2,2.0,12]);speedLinesH(t,0.8);const v=lerp(44,1235,easeOut(seg(t,a+0.4,a+3.6)));speedo(W*0.82,H*0.62,190,v,1400,'KM/H','');bigWord('FASTER THAN SOUND',W*0.42,H*0.13,100,t,a+0.1,'#fff');if(v>1200)comic('1,200+ KM/H',W*0.82,H*0.25,70,t,a+3.7,{life:0.7,fill:YEL})}],
  // 26.20 BOOM! a sonic boom follows you everywhere
  [29.22,(t,a,b)=>{clear3d();setBG('sky');const [sx,sy]=shake(t,a,26,0.7);g.save();g.translate(sx,sy);boomCone(lerp(W*0.2,W*0.85,seg(t,a,b)),H*0.5,1.6,t,1);g.restore();flash(t,a,0.25);bigWord('BOOM!',W*0.5,H*0.16,190,t,a+0.02,ORG,-0.06);pill('SONIC BOOM',W*0.5,H*0.86,56,'#fff','#111',t,a+0.7,b)}],
  // 29.22 rattling windows down the whole street
  [31.32,(t,a,b)=>{clear3d();setBG('#F4C9A8');for(let i=0;i<5;i++){const x=W*(0.12+i*0.19),hit=a+0.2+i*0.25;const [sx,sy]=shake(t,hit,12,0.5);window2D(x+sx,H*0.55+sy,1.25,t>hit?easeOut(seg(t,hit,hit+0.2)):0,t)}bigWord('RATTLE RATTLE',W*0.5,H*0.13,110,t,a+0.1,'#fff')}],
  // 31.32 bugs hit your face like tiny bullets
  [33.57,(t,a,b)=>{capeOn(t,0.9);SG(t,a,b,0,'sky',P(t,'shocked',{mouth:'o',mouthSize:1.1,wide:true,armL:[0.9,0.6],armR:[0.9,-0.6],bendL:1.4,bendR:1.4,headPitch:-0.1}),zoomPunch(t,a+1.2,0.08));wind2D(t,0.8,18);
    for(let i=0;i<5;i++){const hit=a+0.5+i*0.35;if(t<hit)bug2D(lerp(W*(i%2?1.1:-0.1),W*0.5+(i-2)*40,seg(t,hit-0.4,hit)),lerp(H*0.2,H*0.4+(i%3)*30,seg(t,hit-0.4,hit)),1.2,t);else bug2D(W*0.5+(i-2)*55,H*0.38+(i%3)*35,0.6,t,1)}comic('SPLAT!',W*0.78,H*0.2,90,t,a+0.85,{life:1.2,fill:GREEN})}],
  // 33.57 and stopping? your shoes are the brakes
  [35.72,(t,a,b)=>{const C=scene('city');C.mood('day');const x=lerp(8,13,easeOut(seg(t,a,b)));putGuy(C.S,x,0,2.4,PI/2);capeOn(t,0.6);guy.pose(P(t,'panic',{lean:-0.25,armL:[1.6,0.8],armR:[1.6,-0.8],bendL:0.8,bendR:0.8,legL:[0.5,0,0],legR:[0.5,0,0],mouth:'o',mouthSize:1}));C.shot([x+3.5,1.3,8.5],[x,0.9,2.4]);
    for(let i=0;i<8;i++){const p=((t*3+i/8)%1);g.fillStyle=`rgba(255,${180+i*8},60,${1-p})`;g.beginPath();g.arc(W*0.5-p*300,H*0.86-p*80*Math.sin(i),10,0,7);g.fill()}bigWord('STOPPING?',W*0.5,H*0.13,110,t,a+0.05,'#fff')}],
  // 35.72 bye bye, shoes
  [36.68,(t,a,b)=>{clear3d();setBG('red');shoe2D(W*0.5,H*0.55,2.2,easeOut(seg(t,a,b)),t);comic('BYE BYE, SHOES',W*0.5,H*0.16,100,t,a+0.15,{life:1.2,fill:YEL})}],
  // 36.68 but wait. speed isn't even the worst one.
  [TT,(t,a,b)=>{capeOn(t,0.15);SG(t,a,b,0,'purple',SHOCK(t,{expr:'shocked'}),zoomPunch(t,a+0.1,0.1));bigWord('BUT WAIT...',W*0.5,H*0.14,140,t,a+0.08,YEL);pill('NOT EVEN THE WORST ONE',W*0.5,H*0.84,56,RED,'#fff',t,a+0.7,b);whip(t,b-0.22)}],
  ]);
  supEnd(tg)};
