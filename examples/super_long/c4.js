// ===== Chapter 4: going giant (global 111.805 - 141.394) =====
const T0=111.805,TT=29.589;
function giantCity(t,s,pose,cam,look,mood='day',x=2){const C=scene('city');C.mood(mood);putGuy(C.S,x,0,1.8,0.25,s);capeOn(t,0.2);guy.pose(pose);C.shot(cam,look);return C}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();guy.outfit({});
  runShots(t,[
  [2.04,(t,a,b)=>{capeOn(t,0.2);SG(t,a,b,0,'blue',P(t,'excited'));supIntro(t,4)}],
  // 2.04 part four: going giant
  [3.9,(t,a,b)=>{const k=easeOut(seg(t,a,b));giantCity(t,lerp(1,7,k),P(t,'excited',{armL:[2.3,0.5],armR:[2.3,-0.5],bendL:0.6,bendR:0.6,curlL:1,curlR:1}),[2-lerp(0,4,k),2.0,26],[2,lerp(1.5,9,k),0]);const [sx,sy]=shake(t,a+0.3,14,1.2);pill('POWER #4: GOING GIANT',W*0.5+sx,H*0.1+sy,56,SCOL[4],'#fff',t,a,b)}],
  // 3.90 let's make you ten times taller
  [5.7,(t,a,b)=>{clear3d();setBG('lab');const k=easeOut(seg(t,a+0.2,a+1.4));g.fillStyle='#3FA8FF';g.strokeStyle='#111';g.lineWidth=6;rr(W*0.3-35,H*0.9-70,70,70,16);g.fill();g.stroke();rr(W*0.6-120,H*0.9-lerp(70,700,k),240,lerp(70,700,k),40);g.fill();g.stroke();
    rulerHeight(W*0.22,H*0.9,70,'1.7 m','#111');rulerHeight(W*0.78,H*0.9,lerp(70,700,k),Math.round(lerp(1.7,17,k))+' m','#111');bigWord('10× TALLER',W*0.4,H*0.12,120,t,a+0.1,ORG)}],
  // 5.70 sounds strong, right?
  [6.79,(t,a,b)=>{giantCity(t,7,CHEER(t,{expr:'happy',armL:[2.4,0.6],armR:[2.4,-0.6],bendL:1.9,bendR:1.9,curlL:1,curlR:1}),[-3,4,24],[2,8,0]);comic('SO STRONG!',W*0.3,H*0.3,110,t,a+0.1,{life:1.0,fill:YEL,rot:-0.1})}],
  // 6.79 here's the math
  [7.55,(t,a,b)=>{clear3d();setBG('radial-gradient(circle,#2E5A3E,#0E2416)');g.fillStyle='#8A5A2E';g.fillRect(W*0.1,H*0.18,W*0.8,H*0.64);g.fillStyle='#1E3B2E';g.fillRect(W*0.12,H*0.21,W*0.76,H*0.58);txt('THE MATH',W*0.5,H*0.5,190*pop(t,a),{fill:'#F4F4F8',stroke:0})}],
  // 7.55 bones get 10x wider and 10x thicker -> 100x stronger
  [12.64,(t,a,b)=>{clear3d();setBG('radial-gradient(circle,#2E5A3E,#0E2416)');boneSq(W*0.22,H*0.52,60,'1 BONE');const k=seg(t,a+0.6,a+3.0),n=Math.floor(k*100),cs=40;txt('WIDER ×10',W*0.62,H*0.18,60,{fill:'#fff',sw:10});
    for(let i=0;i<n;i++){const xx=W*0.62-cs*5+(i%10)*cs,yy=H*0.27+Math.floor(i/10)*cs;g.fillStyle='#F4EBD9';g.strokeStyle='#111';g.lineWidth=3;g.fillRect(xx,yy,cs-2,cs-2);g.strokeRect(xx,yy,cs-2,cs-2)}txt('THICKER ×10',W*0.9,H*0.48,44,{fill:'#fff',sw:8});if(n>=100)comic('×100 STRONGER',W*0.62,H*0.76,90,t,a+3.05,{life:3,fill:GREEN})}],
  // 12.64 but your whole body grows 10x in every direction -> 1000x heavier
  [18.14,(t,a,b)=>{clear3d();setBG('blue');const k=seg(t,a+0.3,a+3.6);cubeGrid(W*0.5,H*0.3,10,30,k,ORG);const n=Math.round(1000*k);txt(n.toLocaleString('en-US')+' ×',W*0.17,H*0.5,110,{fill:'#fff',sw:16});txt('HEAVIER',W*0.17,H*0.63,60,{fill:ORG,sw:12});bigWord('EVERY DIRECTION',W*0.45,H*0.1,96,t,a+0.1,'#fff');if(n>=1000)comic('×1000!',W*0.82,H*0.5,140,t,a+3.65,{life:1.8,fill:RED,rot:0.08})}],
  // 18.14 a thousand times the weight on bones only a hundred times stronger
  [22.13,(t,a,b)=>{clear3d();setBG('red');const k1=easeOut(seg(t,a+0.1,a+1.0)),k2=easeOut(seg(t,a+1.8,a+2.6));txt('WEIGHT',W*0.2,H*0.36,64,{fill:'#fff',sw:12});txt('BONE STRENGTH',W*0.2,H*0.64,56,{fill:'#fff',sw:12});
    g.fillStyle=RED;g.strokeStyle='#111';g.lineWidth=6;rr(W*0.36,H*0.32,lerp(20,1050,k1),80,16);g.fill();g.stroke();g.fillStyle=GREEN;rr(W*0.36,H*0.6,lerp(20,105,k2),80,16);g.fill();g.stroke();if(k1>0.2)txt('×1000',W*0.36+lerp(20,1050,k1)-110,H*0.36,56,{fill:'#fff',sw:10});if(k2>0.2)txt('×100',W*0.36+200,H*0.64,56,{fill:GREEN,sw:10});
    if(t>a+2.8)stamp('10× THE STRESS',W*0.6,H*0.86,80,YEL,t,a+2.8,0.05);bigWord('UH OH...',W*0.45,H*0.12,110,t,a+0.1,YEL)}],
  // 22.13 every step?
  [23.11,(t,a,b)=>{const [sx,sy]=shake(t,a+0.6,0.6,0.4);giantCity(t,7,walk(t,3,{expr:'scared',jump:0}),[-3+sx,3+sy,30],[2,7,0]);bigWord('EVERY STEP?',W*0.3,H*0.14,110,t,a+0.05,'#fff')}],
  // 23.11 crack!
  [23.75,(t,a,b)=>{clear3d();setBG('red');const [sx,sy]=shake(t,a,20,0.5);bone2D(W*0.5+sx,H*0.55+sy,2.4,1,t);flash(t,a,0.2);comic('CRACK!',W*0.5,H*0.18,180,t,a,{life:0.7,fill:YEL,rot:-0.08})}],
  // 23.75 that's the square-cube law
  [25.26,(t,a,b)=>{clear3d();setBG('comic');panel(W*0.5,H*0.5,1200,520,'rgba(10,12,25,0.9)',YEL,40);g.fillStyle=CYAN;g.strokeStyle='#111';g.lineWidth=8;const p=pop(t,a+0.2);g.save();g.translate(W*0.32,H*0.48);g.scale(p,p);g.fillRect(-90,-90,180,180);g.strokeRect(-90,-90,180,180);g.restore();cubeGrid(W*0.68,H*0.33,3,60,pop(t,a+0.5),ORG);
    txt('STRENGTH = AREA',W*0.32,H*0.67,44,{fill:CYAN,stroke:0});txt('WEIGHT = VOLUME',W*0.68,H*0.67,44,{fill:ORG,stroke:0});bigWord('SQUARE-CUBE LAW',W*0.5,H*0.13,110,t,a+0.05,'#fff')}],
  // 25.26 it's why the biggest animal ever, the blue whale, lets the ocean hold it up
  [TT,(t,a,b)=>{clear3d();setBG('deep');upArrows(t,0.7,'rgba(191,230,255,0.6)');whale2D(lerp(W*0.85,W*0.45,seg(t,a,b)),H*0.55,1.4,t);bigWord('BIGGEST ANIMAL EVER',W*0.42,H*0.12,96,t,a+0.1,CYAN);if(t>a+3.0)pill('THE OCEAN HOLDS IT UP',W*0.5,H*0.86,56,'#fff','#111',t,a+3.0,b);whip(t,b-0.22)}],
  ]);
  supEnd(tg)};
