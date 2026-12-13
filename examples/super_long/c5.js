// ===== Chapter 5: super strength (global 141.394 - 169.187) =====
const T0=141.394,TT=27.793;
const LIFT=(t,o={})=>P(t,'determined',{armL:[2.8,0.35],armR:[2.8,-0.35],bendL:0.7,bendR:0.7,curlL:0.6,curlR:0.6,jump:0,...o});
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();guy.outfit({chain:1});
  runShots(t,[
  [2.02,(t,a,b)=>{capeOn(t,0.2);SG(t,a,b,0,'orange',CHEER(t,{expr:'excited',armL:[2.4,0.6],armR:[2.4,-0.6],bendL:1.9,bendR:1.9,curlL:1,curlR:1}));supIntro(t,5)}],
  // 2.02 part five: super strength
  [3.97,(t,a,b)=>{capeOn(t,0.2);SG(t,a,b,1,'hero',CHEER(t,{expr:'smug',armL:[2.4,0.6],armR:[2.4,-0.6],bendL:1.9,bendR:1.9,curlL:1,curlR:1}));muscle2D(W*0.3,H*0.72,1.3*pop(t,a),0);pill('POWER #5: SUPER STRENGTH',W*0.5,H*0.1,56,SCOL[5],'#fff',t,a,b)}],
  // 3.97 okay, you lift a bus
  [5.47,(t,a,b)=>{capeOn(t,0.15);const up=easeOut(seg(t,a,a+0.8));SG(t,a,b,0,'road',LIFT(t,{expr:'excited'}));bus2D(W*0.5,lerp(H*0.7,H*0.29,up),1.35,0,t);comic('EASY!',W*0.83,H*0.4,90,t,a+0.9,{life:0.6,fill:GREEN})}],
  // 5.47 a city bus weighs over ten tons
  [7.7,(t,a,b)=>{clear3d();setBG('blue');bus2D(W*0.5,H*0.42,1.5*pop(t,a),0,t);weight2D(W*0.5,H*0.78,0.9*pop(t,a+0.4),'10+ TONS');bigWord('OVER 10 TONS',W*0.42,H*0.12,110,t,a+0.1,YEL)}],
  // 7.70 but buses aren't built to be held by two hands
  [10.08,(t,a,b)=>{clear3d();setBG('road');bus2D(W*0.5,H*0.42,1.6,0,t);for(const hx of [-1,1]){g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(W*0.5+hx*120,H*0.58+12*Math.sin(t*6+hx),44*pop(t,a+0.4),0,7);g.fill();g.stroke()}qmarks(W*0.5,H*0.2,t,a+0.6,3,YEL);bigWord('2 HANDS?',W*0.42,H*0.12,110,t,a+0.1,'#fff')}],
  // 10.08 all that weight, pressing on two palm-sized spots
  [13.35,(t,a,b)=>{clear3d();setBG('red');bus2D(W*0.36,H*0.38,1.3,lerp(0,0.15,seg(t,a,b)),t);for(let i=0;i<7;i++){const x0=W*(0.12+i*0.08),k=seg(t,a+0.2+i*0.08,a+1.4+i*0.08);arrowSm(x0,H*0.5,lerp(x0,W*0.36+(i<3.5?-100:100),k),lerp(H*0.5,H*0.68,k),YEL)}
    gauge(W*0.78,H*0.62,210,lerp(0,1,easeOut(seg(t,a+0.4,a+2.8))),1,'PRESSURE',undefined);bigWord('2 TINY SPOTS',W*0.42,H*0.12,110,t,a+0.1,YEL)}],
  // 13.35 crunch! it folds like a soda can
  [15.73,(t,a,b)=>{capeOn(t,0.15);const cr=easeOut(seg(t,a,a+0.5));SG(t,a,b,0,'road',LIFT(t,{expr:'shocked',mouth:'o',mouthSize:1}),zoomPunch(t,a,0.1));const [sx,sy]=shake(t,a,18,0.5);bus2D(W*0.5+sx,H*0.29+sy+cr*25,1.35,cr,t);flash(t,a,0.15);comic('CRUNCH!',W*0.2,H*0.3,130,t,a+0.02,{life:1.4,fill:RED,rot:-0.1});if(t>a+0.8)pill('LIKE A SODA CAN',W*0.8,H*0.62,48,'#fff','#111',t,a+0.8,b)}],
  // 15.73 your feet push all that weight into the road, so you sink right into it
  [20.06,(t,a,b)=>{clear3d();setBG('road');const sink=lerp(0,160,easeOut(seg(t,a+1.6,a+3.6)));roadCut(W*0.5,H*0.58,W,sink,t);const gy=H*0.58-55+sink;g.save();g.translate(W*0.5,gy);runner2D(0,-90,1.5,0,'#FFD23F');g.restore();bus2D(W*0.5,gy-330,0.8,0.6,t);
    for(let i=0;i<3;i++)arrowSm(W*0.5+(i-1)*60,gy-120,W*0.5+(i-1)*60,gy-20,RED);bigWord('SINKING!',W*0.42,H*0.12,110,t,a+1.8,ORG)}],
  // 20.06 plus, every push pushes back
  [22.21,(t,a,b)=>{clear3d();setBG('purple');const k=0.5+0.5*Math.sin((t-a)*5);g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(W*0.5,H*0.5,60,0,7);g.fill();g.stroke();arrowSm(W*0.5-80,H*0.5,W*0.5-280-60*k,H*0.5,GREEN);arrowSm(W*0.5+80,H*0.5,W*0.5+280+60*k,H*0.5,RED);
    txt('PUSH',W*0.28,H*0.38,64,{fill:GREEN,sw:12});txt('PUSH BACK',W*0.74,H*0.38,64,{fill:RED,sw:12});bigWord('EVERY PUSH PUSHES BACK',W*0.42,H*0.12,96,t,a+0.1,'#fff')}],
  // 22.21 that's newton's third law
  [23.65,(t,a,b)=>{clear3d();setBG('lab');panel(W*0.5,H*0.5,1100,380,'rgba(10,12,25,0.92)',YEL,40);txt("NEWTON'S 3RD LAW",W*0.5,H*0.42,100*pop(t,a),{fill:YEL,stroke:0});txt('ACTION = REACTION',W*0.5,H*0.58,60*pop(t,a+0.3),{fill:'#fff',stroke:0})}],
  // 23.65 shove a giant truck while standing on ice
  [26.21,(t,a,b)=>{capeOn(t,0.2);SG(t,a,b,-1,'icy',P(t,'determined',{reachL:[0.35,1.25,0.85],reachR:[-0.35,1.25,0.85],curlL:0.1,curlR:0.1,yaw:-0.2,jump:0}));truck2D(W*0.72,H*0.6,1.3,t);for(let i=0;i<5;i++)flake(W*(0.1+i*0.2),H*(0.15+0.05*(i%2))+((t*60+i*90)%200),0.3);bigWord('ON ICE',W*0.4,H*0.12,110,t,a+1.2,CYAN)}],
  // 26.21 and you're the one who goes flying
  [TT,(t,a,b)=>{capeOn(t,0.9);const k=easeOut(seg(t,a,b));const S=scene('stage');putGuy(S.S,lerp(-1.2,-5.5,k),-1.55+0.6*Math.sin(PI*k),0,0.35);setBG('icy');guy.pose({...guy.life(t),...SHOCK(t,{expr:'panic',armL:[2.4,0.6],armR:[2.4,-0.6]})});holder.rotation.z=lerp(0,0.6,k);shotZ(S,[0,0.4,5.2],[-0.4,0.3,0],1);truck2D(W*0.72,H*0.6,1.3,t);speedLinesH(t,0.6);comic('WHOOSH!',W*0.35,H*0.3,130,t,a+0.1,{life:1.4,fill:CYAN,rot:0.1});whip(t,b-0.22)}],
  ]);
  supEnd(tg)};
