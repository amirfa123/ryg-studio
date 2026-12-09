// ===== Chapter 3: day one (global 77.442 - 107.729) =====
const T0=77.442,TT=30.287;
const OUT3=()=>guy.outfit({snapback:1,chain:1,shades:1});
function truck2D(x,y,s,t,mv=0){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=8;g.fillStyle='#F4F4F8';rr(-260,-130,330,190,12);g.fill();g.stroke();g.fillStyle='#FF8A3D';rr(70,-80,140,140,16);g.fill();g.stroke();g.fillStyle='#7FD3FF';rr(110,-60,80,50,8);g.fill();g.stroke();
  for(const wx of [-190,-40,150]){g.save();g.translate(wx,70);g.rotate(mv*t*8);g.fillStyle='#22222C';g.beginPath();g.arc(0,0,38,0,7);g.fill();g.stroke();g.fillStyle='#888';g.fillRect(-6,-30,12,60);g.restore()}txt('DELIVERY',-95,-36,40,{fill:'#111',stroke:0});g.restore()}
function quitBubble(x,y,s,t,t0,txtS='I QUIT!'){const p=pop(t,t0);if(p<=0)return;g.save();g.translate(x,y);g.scale(s*p,s*p);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=6;rr(-90,-40,180,70,20);g.fill();g.stroke();g.beginPath();g.moveTo(-20,30);g.lineTo(0,55);g.lineTo(14,30);g.fill();g.stroke();txt(txtS,0,-4,32,{fill:'#FF4A4A',stroke:0});g.restore()}
function shopShot(t,a,b,f,pose,cam,look,gx=0,gz=0.6){const S=scene('shop');S.stock(f);putGuy(S.S,gx,0,gz,0);guy.pose(pose);S.shot(cam,look);return S}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT3();
  runShots(t,[
  [2.05,(t,a,b)=>{shopShot(t,a,b,1,CHEER(t,{...guy.life(t),expr:'excited'}),[0,2.2,7],[0,1.4,-1.5]);mIntro(t,3,'DAY ONE',MCOL[3])}],
  // part three: day one
  [3.6,(t,a,b)=>{const k=seg(t,a,b);shopShot(t,a,b,1,{...walk(t),...guy.life(t),expr:'excited'},[lerp(-1.5,1.0,k),1.9,6.0],[0,1.3,-1.0],0,lerp(2.5,0.8,k));pill('PART 3: DAY ONE',W*0.5,H*0.1,60,MCOL[3],'#111',t,a,b);calendar2D(W*0.12,H*0.3,0.6*pop(t,a+0.2),1)}],
  // 3.67 everyone goes shopping
  [5.0,(t,a,b)=>{CW.crowd(true,t,'run',1.6);putGuy(CW.S,lerp(-1,2,seg(t,a,b)),0,-1.2,PI/2);guy.pose({...run(t),...guy.life(t),expr:'excited'});const k=seg(t,a,b);CW.shot([lerp(-2,2,k),2.6,6.5],[lerp(-1,2,k),1.2,-2]);speedLines(t,0.4);bigWord('SHOPPING SPREE!',W*0.5,H*0.14,110,t,a+0.05,ORG)}],
  // 5.01 phones
  [5.8,(t,a,b)=>{const S=stageGuy(1.2,-0.3,'blue',P(t,'excited',{armR:[1.5,-0.6],bendR:0.3,curlR:0,armL:[0.4,0.3],bendL:1.0}),[0,0.4,4.8],[0.4,0.3,0],zoomPunch(t,a,0.08));for(let i=0;i<3;i++)phone2D(W*(0.16+i*0.11),H*0.5+10*Math.sin(t*5+i),2.0*pop(t,a+i*0.12),(i-1)*0.2);bigWord('PHONES',W*0.27,H*0.15,120,t,a+0.02,CYAN)}],
  // 5.81 cars
  [6.6,(t,a,b)=>{clear3d();setBG('pink');const k=easeOut(seg(t,a,b));for(let i=0;i<3;i++)car2D(lerp(-300,W*(0.25+i*0.25),clamp(k*1.4-i*0.15)),H*0.6,0,4.2,['#FF3D7F','#3FF0FF','#FFD23F'][i]);speedLines(t,0.5);bigWord('CARS',W*0.5,H*0.18,140,t,a+0.02,'#fff')}],
  // 6.61 gaming setups
  [7.7,(t,a,b)=>{clear3d();setBG('neon');tv2D(W*0.5,H*0.42,1.1*pop(t,a),t);controller2D(W*0.5,H*0.78,0.7*pop(t,a+0.2));for(let i=0;i<6;i++){g.save();g.globalAlpha=0.5;g.fillStyle=[PINK,CYAN,YEL][i%3];g.fillRect(W*(0.05+i*0.17),H*0.9-40*Math.abs(Math.sin(t*6+i)),40,40*Math.abs(Math.sin(t*6+i))+4);g.restore()}bigWord('GAMING SETUPS',W*0.5,H*0.1,100,t,a+0.02,PINK)}],
  // 7.73 pizza for breakfast
  [8.9,(t,a,b)=>{const S=stageGuy(0.9,-0.25,BGS.sunset,P(t,'happy',{armR:[1.4,-0.3],bendR:1.6,curlR:0.8,mouth:'grin'}),[0,0.4,4.6],[0.3,0.3,0]);sun2D(W*0.85,H*0.2,80,t);for(let i=0;i<3;i++)pizza2D(W*(0.15+i*0.14),H*0.55+8*Math.sin(t*4+i),1.3*pop(t,a+i*0.1));bigWord('PIZZA FOR BREAKFAST',W*0.36,H*0.14,90,t,a+0.02,YEL)}],
  // 8.91 lots of people quit their jobs
  [10.75,(t,a,b)=>{clear3d();setBG('red');for(let i=0;i<12;i++){const cx=W*(0.12+(i%6)*0.152),cy=H*(0.45+Math.floor(i/6)*0.3);personDot(cx,cy,3.6,'#'+PEEPC[i%8].toString(16).padStart(6,'0'),'#'+SKINS[i%5].toString(16).padStart(6,'0'));quitBubble(cx,cy-120,0.9,t,a+0.15+i*0.1)}bigWord('I QUIT!',W*0.5,H*0.12,130,t,a+0.1,'#fff')}],
  // 10.80 the pizza guy quits
  [12.05,(t,a,b)=>{clear3d();setBG('orange');const k=easeOut(seg(t,a+0.5,b));personDot(lerp(W*0.5,W*1.1,k),H*0.62,6,'#FF4A4A','#C68642');g.fillStyle='#FF4A4A';pizza2D(W*0.3,H*0.62,1.4);stamp('PIZZA GUY: QUIT',W*0.5,H*0.2,90,'#fff',t,a+0.15);comic('BYE!',W*0.75,H*0.45,90,t,a+0.5,{life:0.8})}],
  // 12.08 the truck drivers quit
  [13.35,(t,a,b)=>{clear3d();setBG('blue');truck2D(W*0.4,H*0.58,1.5,t,0);const k=easeOut(seg(t,a+0.5,b));personDot(lerp(W*0.66,W*1.05,k),H*0.64,5.5,'#3FA8FF','#8D5524');stamp('NO DRIVER',W*0.42,H*0.2,96,'#FF4A4A',t,a+0.2)}],
  // 13.37 why work? you're a millionaire
  [15.15,(t,a,b)=>{const S=stageGuy(0,0,'gold',P(t,'smug',{armL:[1.5,1.2],armR:[1.5,-1.2],bendL:1.9,bendR:1.9,curlL:1,curlR:1,jump:0.03*Math.abs(Math.sin(t*4))}),[0,0.35,lerp(5.2,4.4,seg(t,a,b))],[0,0.3,0]);bigWord('WHY WORK?',W*0.22,H*0.25,110,t,a+0.02,'#fff');bigWord('MILLIONAIRE',W*0.78,H*0.25,100,t,a+0.85,GREEN);stack2D(W*0.8,H*0.62,1.1*pop(t,a+0.9),7)}],
  // 15.16 but here's the catch
  [16.15,(t,a,b)=>{clear3d();setBG('#111');const [sx,sy]=shake(t,a,14,0.4);bigWord("HERE'S THE CATCH",W/2+sx,H*0.48+sy,150,t,a+0.02,'#FF4A4A')}],
  // 16.16 the shelves don't refill by magic / everyone got way more money
  [20.0,(t,a,b)=>{const f=lerp(1,0.55,seg(t,a,b));shopShot(t,a,b,f,P(t,t<a+1.6?'confused':'excited',{armL:[1.2,0.6],armR:[1.2,-0.6],bendL:1.4,bendR:1.4}),[0.6,1.8,lerp(5.6,5.0,seg(t,a,b))],[0,1.4,-1.5]);
    if(t<a+1.95)bigWord('NO MAGIC REFILL',W*0.5,H*0.12,96,t,a+0.1,'#fff');else{bigWord('MONEY ↑↑↑',W*0.3,H*0.14,110,t,a+1.98,GREEN);billRain(t,a+1.98,30,1.9)}}],
  // 20.03 stuff didn't
  [20.85,(t,a,b)=>{clear3d();setBG('purple');const kb=easeOut(seg(t,a-0.3,a+0.3));panel(W*0.5,H*0.47,760,560,'rgba(10,12,30,0.9)','#FF3DA6',30);for(const [i,v,c,l] of [[0,1,GREEN,'MONEY'],[1,0.12,ORG,'STUFF']]){const x=W*0.5+(i?140:-140),hh=420*v*kb;g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=8;rr(x-90,H*0.72-hh,180,Math.max(10,hh),12);g.fill();g.stroke();txt(l,x,H*0.72+40,40,{fill:'#fff',stroke:0})}txt('×1000',W*0.5-140,H*0.24,50,{fill:GREEN,sw:10});txt('SAME',W*0.5+140,H*0.62,44,{fill:ORG,sw:10});comic('NOPE',W*0.66,H*0.6,70,t,a+0.3,{life:0.6,fill:'#FF8A8A'})}],
  // 20.87 same number of pizzas / same number of cars
  [23.8,(t,a,b)=>{clear3d();setBG('teal');const r2=t>a+1.5;for(let i=0;i<5;i++){const x=W*(0.2+i*0.15);if(!r2)pizza2D(x,H*0.48+8*Math.sin(t*4+i),1.1*pop(t,a+i*0.08));else car2D(x,H*0.5,0,1.9*pop(t,a+1.5+i*0.08),['#FF3D7F','#3FF0FF','#FFD23F','#5BE37A','#FF8A3D'][i])}
    bigWord(r2?'SAME CARS':'SAME PIZZAS',W*0.5,H*0.16,120,t,r2?a+1.52:a+0.02,'#fff');txt('5 BEFORE = 5 AFTER',W*0.5,H*0.78,54,{fill:YEL,sw:12})}],
  // 23.84 and way fewer people making them
  [25.7,(t,a,b)=>{clear3d();setBG('red');const n=Math.round(lerp(12,3,easeOut(seg(t,a+0.4,a+1.6))));for(let i=0;i<12;i++){const cx=W*(0.15+(i%6)*0.14),cy=H*(0.42+Math.floor(i/6)*0.25);if(i<n)personDot(cx,cy,2.4,'#FF8A3D','#F1C27D');else{g.save();g.globalAlpha=0.25;personDot(cx,cy,2.4,'#888','#888');g.restore()}}
    numPanel(W*0.5,H*0.14,n+' / 12','WORKERS LEFT',RED,600);}],
  // 25.74 so the stores run out. fast.
  [27.7,(t,a,b)=>{const f=lerp(0.4,0,easeOut(seg(t,a,a+1.0)));shopShot(t,a,b,f,P(t,'panic',{...SHOCK(t)}),[0.8,1.8,5.4],[0,1.4,-1.5]);const [sx,sy]=shake(t,a+1.3,14,0.4);stamp('SOLD OUT',W*0.5+sx,H*0.2+sy,130,'#FF4A4A',t,a+0.3);comic('FAST!',W*0.8,H*0.5,110,t,a+1.3,{life:0.7,fill:YEL})}],
  // 27.73 and when a store runs out, it does one thing
  [TT,(t,a,b)=>{const S=stageGuy(1.3,-0.35,'orange',P(t,'thinking',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.35,0.2],bendL:0.9}),[0,0.4,lerp(5.0,4.2,seg(t,a,b))],[0.4,0.3,0]);const [sx,sy]=shake(t,a+1.6,6,1.0);priceTag(W*0.3+sx,H*0.45+sy,lerp(1.2,1.8,seg(t,a,b)),'$ ???',YEL,-0.1+0.05*Math.sin(t*12));bigWord('ONE THING...',W*0.3,H*0.14,100,t,a+1.4,'#fff');flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudM(tg);cap16(tg)};
