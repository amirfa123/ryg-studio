// ===== Chapter 2: printing it (global 46.928 - 77.442) =====
const T0=46.928,TT=30.514;
const OUT2=()=>guy.outfit({hardhat:1});
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT2();
  runShots(t,[
  [2.05,(t,a,b)=>{const S=stageGuy(1.2,-0.3,'cash',P(t,'determined',{armL:[1.2,0.5],armR:[1.2,-0.5],bendL:1.2,bendR:1.2,curlL:1,curlR:1}),[0,0.4,5.0],[0.4,0.3,0]);printer2D(W*0.3,H*0.45,1.1,t,1);mIntro(t,2,'PRINTING IT',MCOL[2])}],
  // part two: printing it
  [3.45,(t,a,b)=>{const S=stageGuy(1.2,-0.3,'cash',P(t,'excited',{armR:[1.4,-0.7],bendR:0.25,curlR:0,armL:[0.4,0.3],bendL:1.0}),[0,0.4,lerp(5.2,4.6,seg(t,a,b))],[0.4,0.3,0]);printer2D(W*0.3,H*0.4,1.2,t,1);pill('PART 2: PRINTING IT',W*0.5,H*0.1,60,MCOL[2],'#111',t,a,b);comic('BRRRR',W*0.13,H*0.3,70,t,a+0.3,{life:1.0,fill:'#fff'})}],
  // 3.50 let's use hundred-dollar bills
  [5.15,(t,a,b)=>{clear3d();setBG('money');const k=easeOut(seg(t,a,a+0.5));bill2D(W*0.5,H*0.47,lerp(0.5,3.0,k),lerp(-2,0.08*Math.sin(t*2),k));bigWord('$100 BILLS',W*0.5,H*0.14,110,t,a+0.3,'#fff')}],
  // 5.17 that's eighty-two trillion bills
  [7.5,(t,a,b)=>{const S=stageGuy(0,0,'cash',SHOCK(t,{expr:'shocked'}),[0,0.4,5.6],[0,0.3,0],zoomPunch(t,a+0.6,0.1));billRain(t,a,70,2.4);const n=lerp(0,82,easeOut(seg(t,a+0.1,a+1.3)));numPanel(W/2,H*0.17,Math.round(n)+' TRILLION','BILLS NEEDED',GREEN,820)}],
  // 7.55 America prints around five billion notes in a whole year
  [10.75,(t,a,b)=>{clear3d();setBG('blue');printer2D(W*0.27,H*0.42,1.2,t,1);calendar2D(W*0.75,H*0.48,1.1*pop(t,a+0.3),1,0,0,'YEAR');const n=lerp(0,5,easeOut(seg(t,a+0.6,a+2.2)));
    txt('~'+n.toFixed(1)+' BILLION',W*0.5,H*0.13,96,{fill:CYAN,sw:16});txt('NOTES PRINTED PER YEAR (USA)',W*0.5,H*0.8,44,{fill:'#fff',sw:10})}],
  // 10.80 at that speed it would take over sixteen thousand years
  [14.35,(t,a,b)=>{const S=stageGuy(-1.3,0.3,'purple',P(t,'sleepy',{armL:[0.3,0.2],armR:[0.3,-0.2],bendL:1.4,bendR:1.4,headPitch:0.2,mouth:'o',mouthSize:0.6}),[0,0.4,5.4],[-0.3,0.3,0]);
    const v=Math.round(lerp(0,16400,easeOut(seg(t,a+0.2,a+3.0))));panel(W*0.66,H*0.4,760,240,'rgba(10,8,30,0.9)',PURP,34);txt(v.toLocaleString('en-US'),W*0.66,H*0.37,120,{fill:YEL,stroke:0});txt('YEARS OF PRINTING',W*0.66,H*0.48,40,{fill:'#fff',stroke:0});
    stopwatch(W*0.66,H*0.72,80,t*40);zzz(W*0.3,H*0.3,t)}],
  // 14.41 each bill weighs about one gram
  [16.35,(t,a,b)=>{clear3d();setBG('teal');scale2D(W*0.5,H*0.6,2.2,'1 g');const d=easeOut(seg(t,a,a+0.6));bill2D(W*0.5,lerp(H*0.05,H*0.47,d),1.0,0.05*Math.sin(t*3));bigWord('ABOUT 1 GRAM',W*0.5,H*0.13,100,t,a+0.6,YEL);comic('PLIP',W*0.66,H*0.42,60,t,a+0.6,{life:0.6})}],
  // 16.40 so the pile weighs eighty-two million tonnes
  [19.15,(t,a,b)=>{const S=stageGuy(1.3,-0.35,'orange',P(t,'panic',{...SHOCK(t)}),[0,0.4,5.6],[0.3,0.3,0]);const [sx,sy]=shake(t,a+1.6,16,0.5);const dr=easeOut(seg(t,a,a+0.5));
    weight2D(W*0.3+sx,lerp(-H*0.2,H*0.55,dr)+sy,1.5,'82,000,000 T');if(t>a+0.5)comic('THOOOM',W*0.3,H*0.85,90,t,a+0.5,{life:0.8,fill:'#fff'});bigWord('82 MILLION TONNES',W*0.4,H*0.12,90,t,a+1.6,YEL)}],
  // 19.20 that's like fourteen Great Pyramids of pure cash
  [22.3,(t,a,b)=>{clear3d();setBG('desert');sun2D(W*0.88,H*0.16,70,t);pyramid2D(W*0.13,H*0.6,1.1,'#E9C46A','STONE');for(let i=0;i<14;i++){const p=pop(t,a+0.4+i*0.11);if(p<=0)continue;const cx=W*0.3+(i%7)*W*0.1,cy=H*(0.42+Math.floor(i/7)*0.3);cashPyramid2D(cx,cy,0.55*p)}
    bigWord('× 14',W*0.13,H*0.25,140,t,a+1.0,GREEN);bigWord('PYRAMIDS OF CASH',W*0.52,H*0.12,80,t,a+0.2,'#fff')}],
  // 22.36 stack them flat and the tower would reach the moon
  [25.3,(t,a,b)=>{clear3d();setBG(SPACEB);stars2D();moonTower(W*0.5,H*0.7,H*0.24,easeOut(seg(t,a+0.3,a+2.6)),t);const S=null;bigWord('TO THE MOON',W*0.22,H*0.2,90,t,a+2.2,YEL);arrow(W*0.75,H*0.8,W*0.75,H*0.25,CYAN,18);txt('384,400 KM',W*0.8,H*0.52,40,{fill:'#fff',sw:8})}],
  // 25.35 twenty-three times
  [26.6,(t,a,b)=>{clear3d();setBG(SPACEB);stars2D();const n=Math.max(1,Math.round(lerp(1,23,easeOut(seg(t,a,a+1.0)))));earth2D(W*0.25,H*0.55,90,t);moon2D(W*0.75,H*0.45,60);
    for(let i=0;i<Math.min(n,8);i++){g.save();g.strokeStyle=i%2?GREEN:YEL;g.lineWidth=8;g.globalAlpha=0.7;g.beginPath();g.ellipse(W*0.5,H*0.5,W*0.27,40+i*16,0,0,7);g.stroke();g.restore()}bigWord('× '+n,W*0.5,H*0.18,180,t,a,GREEN)}],
  // 26.63 but okay
  [27.3,(t,a,b)=>{const S=stageGuy(0,0,'teal',SHRUG(t,{...guy.life(t),expr:'smug'}),[0,0.3,4.6],[0,0.3,0]);bigWord('BUT OKAY...',W*0.5,H*0.16,110,t,a+0.05,'#fff')}],
  // 27.33 say a magic printer does it overnight
  [29.25,(t,a,b)=>{const S=stageGuy(1.3,-0.3,'purple',P(t,'excited',{armR:[1.5,-0.7],bendR:0.2,curlR:0,armL:[2.4,0.3],bendL:0.5,curlL:0}),[0,0.4,5.0],[0.4,0.3,0]);const k=pop(t,a+0.1);
    for(let i=0;i<8;i++)sparkle(W*0.3+Math.cos(t*2+i)*260,H*0.45+Math.sin(t*2+i)*170,0.9,0.5+0.5*Math.sin(t*6+i));printer2D(W*0.3,H*0.42,1.3*k,t*2,1);bigWord('MAGIC PRINTER',W*0.3,H*0.12,96,t,a+0.3,PINK);moon2D(W*0.9,H*0.14,50)}],
  // 29.30 what happens on day one
  [TT,(t,a,b)=>{const S=stageGuy(1.2,-0.3,'blue',P(t,'thinking',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.35,0.2],bendL:0.9}),[0,0.4,4.8],[0.4,0.3,0]);calendar2D(W*0.3,H*0.48,1.3*pop(t,a),1,0,0,'DAY');qmarks(W*0.24,H*0.15,t,a+0.1,3,YEL);whip(t,b-0.22)}],
  ]);
  vignette();hudM(tg);cap16(tg)};
