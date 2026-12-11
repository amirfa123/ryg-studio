// ===== Chapter 7: the fix (global 208.57 - 241.039) =====
const T0=208.57,TT=32.469;
const OUT7=()=>guy.outfit({hardhat:1});
function oldPC(x,y,s,lab,t,on=1){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#C9C1A8';g.strokeStyle='#111';g.lineWidth=8;rr(-120,-150,240,300,14);g.fill();g.stroke();for(let i=0;i<6;i++){g.fillStyle=on&&Math.sin(t*9+i*2)>0?'#FF4A4A':'#5A2020';g.beginPath();g.arc(-70+i*28,-110,9,0,7);g.fill()}
  for(let i=0;i<2;i++){g.fillStyle='#22222C';g.beginPath();g.arc(-40+i*80,-20,40,0,7);g.fill();g.stroke()}txt(lab,0,100,36,{fill:'#111',stroke:0});g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT7();
  runShots(t,[
  [2.06,(t,a,b)=>{stageGuy(0,0,'ocean',P(t,'determined',{armL:[0.5,0.3],bendL:1.2}),[0,0.35,5.2],[0,0.3,0]);nIntro(t,7)}],
  // 2.06 part seven: the fix
  [3.69,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'ocean',P(t,'determined',{armR:[2.3,-0.3],bendR:0.3,curlR:1}),[0,0.4,lerp(5.2,4.6,seg(t,a,b))],[0.4,0.3,0]);pill('PART 7: THE FIX',W*0.5,H*0.09,56,NCOL[7],'#111',t,a,b);router2D(W*0.28,H*0.55,1.2*pop(t,a+0.2),t,1);comic('LET\'S GO!',W*0.28,H*0.3,90,t,a+0.6,{life:1.0,fill:YEL})}],
  // 3.69 special repair ships sail out
  [5.77,(t,a,b)=>{clear3d();setBG('ocean');const k=seg(t,a,b);seaScene(t,{ship:lerp(-200,W*0.5,easeOut(k)),cut:1});bigWord('REPAIR SHIPS',W*0.5,H*0.13,110,t,a+0.1,'#fff');speedLines(t,0.25)}],
  // 5.77 pull broken cables up from the sea floor with giant hooks
  [9.05,(t,a,b)=>{clear3d();setBG('ocean');g.fillStyle='#7FD3FF';g.fillRect(0,0,W,H*0.3);g.fillStyle='#1C6FB8';g.fillRect(0,H*0.3,W,H*0.7);ship2D(W*0.3,H*0.27,1.1,t);crane2D(W*0.38,H*0.22,0.9,t,easeOut(seg(t,a+0.4,a+2.8)));
    bigWord('GIANT HOOKS',W*0.72,H*0.14,100,t,a+2.2,YEL);comic('HEAVE!',W*0.78,H*0.4,90,t,a+1.0,{life:0.8,fill:'#fff'});comic('HO!',W*0.78,H*0.55,90,t,a+1.9,{life:0.8,fill:'#fff'})}],
  // 9.05 and splice them back together
  [10.73,(t,a,b)=>{clear3d();setBG('neon');fibers2D(W*0.5,H*0.52,W*0.5,t,easeOut(seg(t,a+0.2,a+1.3)));bigWord('SPLICE!',W*0.5,H*0.15,130,t,a+0.9,GREEN)}],
  // 10.73 one tiny glass fiber at a time
  [12.94,(t,a,b)=>{const S=stageGuy(1.25,-0.35,'neon',P(t,'thinking',{headPitch:0.15,armR:[1.0,-0.3],bendR:1.7,curlR:0.8}),[0,0.4,4.8],[0.4,0.3,0]);const z=lerp(120,230,easeOut(seg(t,a,b)));cableCut(W*0.28,H*0.52,z,t);bigWord('1 FIBER AT A TIME',W*0.3,H*0.12,80,t,a+0.6,CYAN);txt('about as thin as a hair!',W*0.28,H*0.88,40,{fill:'#fff',sw:8})}],
  // 12.94 engineers reboot the network, city by city
  [15.72,(t,a,b)=>{clear3d();setBG('space');const k=easeOut(seg(t,a,b));worldNet(W*0.5,H*0.47,1200,480,k,t,0);progressBar(W*0.5,H*0.79,700,k,GREEN,'REBOOTING THE NETWORK...');bigWord('CITY BY CITY',W*0.5,H*0.1,100,t,a+0.6,GREEN)}],
  // 15.72 and when it finally wakes up, it might feel like the very first internet message
  [20.06,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'mint',CHEER(t,{expr:'excited'}),[0,0.4,lerp(5.2,4.6,seg(t,a,b))],[0.4,0.3,0]);wifi2D(W*0.28,H*0.48,1.6,Math.min(3,Math.floor((t-a)*2)),GREEN,0,t);if(t>a+1.6)bigWord('IT WAKES UP!',W*0.28,H*0.13,110,t,a+1.6,GREEN);
    if(t>a+2.6)pill('THE VERY FIRST MESSAGE...',W*0.3,H*0.84,46,YEL,'#111',t,a+2.6,b)}],
  // 20.06 in 1969, scientists tried to send the word login between two computers
  [25.17,(t,a,b)=>{clear3d();setBG('retro');oldPC(W*0.18,H*0.55,1.1,'UCLA',t);oldPC(W*0.82,H*0.55,1.1,'SRI',t);beam2D(W*0.27,H*0.5,W*0.73,H*0.5,t);bigWord('1969',W*0.5,H*0.16,150,t,a+0.1,'#5BFF8A');if(t>a+2.4){g.save();g.translate(W*0.5,H*0.4);g.scale(pop(t,a+2.4),pop(t,a+2.4));panel(0,0,420,130,'#021A08','#5BFF8A',20);txt('"LOGIN"',0,4,80,{fill:'#5BFF8A',stroke:0});g.restore()}}],
  // 25.17 they typed L
  [26.42,(t,a,b)=>{clear3d();setBG('retro');retroTerm(W*0.5,H*0.5,W*0.6,H*0.5,t,'L');comic('TAP',W*0.85,H*0.3,70,t,a+0.1,{life:0.4,fill:'#fff'})}],
  // 26.42 then O
  [27.47,(t,a,b)=>{clear3d();setBG('retro');retroTerm(W*0.5,H*0.5,W*0.6,H*0.5,t,'LO');comic('TAP',W*0.85,H*0.3,70,t,a+0.1,{life:0.4,fill:'#fff'})}],
  // 27.47 then the whole system crashed
  [29.25,(t,a,b)=>{clear3d();setBG('err');const [sx,sy]=shake(t,a+0.1,18,0.6);g.save();g.translate(sx,sy);retroTerm(W*0.5,H*0.5,W*0.6,H*0.5,t,'LO',1);g.restore();stamp('CRASH!',W*0.5,H*0.15,140,RED,t,a+0.1)}],
  // 29.25 so the first message in internet history was just:
  [31.97,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'retro',P(t,'smug',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.35,0.2],bendL:0.9}),[0,0.4,lerp(5.2,4.6,seg(t,a,b))],[0.4,0.3,0]);bigWord('THE FIRST MESSAGE EVER:',W*0.35,H*0.15,80,t,a+0.1,'#fff');qmarks(W*0.28,H*0.45,t,a+0.6,3,'#5BFF8A')}],
  // 31.97 lo.
  [TT,(t,a,b)=>{const S=stageGuy(1.3,-0.35,'retro',CHEER(t,{expr:'excited'}),[0,0.4,4.8],[0.4,0.3,0],zoomPunch(t,a,0.1));g.save();g.translate(W*0.3,H*0.5);const s=pop(t,a);g.scale(s,s);txt('"LO"',0,0,300,{fill:'#5BFF8A',sw:40});g.restore()}],
  ]);
  vignette();hudN(tg);cap16(tg)};
