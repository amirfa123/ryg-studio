// ===== Chapter 7: the record survivor (global 202.03 - 231.611) =====
const T0=202.03,TT=29.581;
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({hardhat:1});
  runShots(t,[
  [3.9,(t,a,b)=>{const St=scene('stage');setBG('blue');putGuy(St.S,-1.6,-1.1,0,0.3);guy.pose(P(t,'thinking',{armR:[1.0,-0.3],bendR:2.0,curlR:0.6,headRoll:0.12}));const k=ease(seg(t,a,b));St.shot([lerp(0.5,0,k),0.7,lerp(9,8,k)],[0,0.5,0]);thermoBig(W*0.66,H*0.6,0.9,lerp(37,20,seg(t,1.2,3.8)),0,40,false);txt('???',W*0.66+90,H*0.36,100,{fill:CYAN,sw:16,align:'left'});
    chSlam(t,0,1.0,'THE RECORD','PART 7','#5BE37A');chCard(t,1.0,2.4,'PART 7','THE SURVIVOR','#5BE37A')}],
  [9.3,(t,a,b)=>{clear3d();setBG('snowday');snow2D(t,40);mapCard(W*0.3,H*0.45,1.3,'NORWAY','1999','#5BE37A',t,pop(t,a+0.1));skiIcon(W*0.75,H*0.32,1.4*pop(t,5.9),t);if(t>7.1){g.save();g.fillStyle='#1E5A8A';g.strokeStyle='#111';g.lineWidth=8;rr(W*0.58,H*0.62,W*0.34,H*0.18,30);g.fill();g.stroke();g.restore();txt('FROZEN STREAM',W*0.75,H*0.71,48,{fill:'#BFE6FF',sw:9});comic('CRACK!',W*0.75,H*0.52,90,t,7.2,{life:0.8,fill:'#fff'})}}],
  [11.5,(t,a,b)=>{clear3d();setBG('#0B2A4A');g.fillStyle='#1E5A8A';g.fillRect(0,H*0.25,W,H*0.75);g.fillStyle='#BFE6FF';g.fillRect(0,H*0.22,W,H*0.05);bubblesUnder(t);stopwatch(W*0.5,H*0.5,170,lerp(0,4800,ease(seg(t,a+0.1,b-0.1))));pill('TRAPPED ~80 MINUTES',W/2,H*0.1,64,'#FF4A4A','#fff',t,a+0.1,b)}],
  [12.6,(t,a,b)=>{clear3d();setBG('#000');ecg2D(W/2,H*0.45,1100,300,0,t);bigWord('HEART STOPPED',W/2,H*0.8,110,t,a+0.3,'#FF4A4A')}],
  [16.6,(t,a,b)=>{clear3d();setBG('blue');hosp2D(W*0.16,H*0.3,1.3*pop(t,a));const c=lerp(25,13.7,ease(seg(t,a+0.4,15.6)));thermoBig(W*0.42,H*0.62,1.0,c,0,40,false);if(t>14.3)bigWord('13.7°C',W*0.74,H*0.45,190,t,15.2,CYAN,-0.04);pill('BODY TEMPERATURE',W*0.74,H*0.18,60,'#fff','#111',t,a+0.3,b)}],
  [18.3,(t,a,b)=>{clear3d();setBG('blue');bigWord('≈ 57°F',W*0.5,H*0.35,200,t,a+0.1,'#fff');pill('NORMAL IS 98.6°F',W*0.5,H*0.7,64,'#5BE37A','#111',t,a+0.5,b)}],
  [21.2,(t,a,b)=>{clear3d();setBG('warm');const c=lerp(13.7,30,ease(seg(t,a+0.5,b)));machine2D(W*0.72,H*0.5,1.2,t);tubes2D(W*0.62,H*0.55,W*0.36,H*0.55,t,1);thermoBig(W*0.24,H*0.62,0.9,c,0,40,false);pill('WARMED FOR HOURS',W*0.5,H*0.12,64,'#FF8A1F','#111',t,a+0.2,b);clockFace(W*0.5,H*0.82,70,(t-a)*4,((t-a)*240)%60)}],
  [22.6,(t,a,b)=>{clear3d();setBG('teal');ecg2D(W/2,H*0.45,1100,300,1,t);heart(W*0.5,H*0.45,1.2*(1+0.15*Math.sin(t*9))*pop(t,a+0.2));bigWord('SHE SURVIVED!',W/2,H*0.8,120,t,21.7,'#5BE37A');confetti(t,21.8)}],
  [25.1,(t,a,b)=>{const St=scene('stage');setBG('teal');putGuy(St.S,1.8,-1.1,0,-0.3);guy.pose({...CHEER(t),...guy.life(t),expr:'excited'});St.shot([0,0.7,8],[0,0.5,0]);hosp2D(W*0.3,H*0.45,1.8*pop(t,a+0.1));pill('LATER: A DOCTOR THERE',W*0.3,H*0.75,60,'#fff','#111',t,a+0.4,b);heart(W*0.4,H*0.3,0.5)}],
  [TT,(t,a,b)=>{const St=scene('stage');setBG('neon');putGuy(St.S,2.3,-1.1,0,-0.3+0.1*Math.sin(t*2));guy.pose(P(t,t<27.4?'thinking':'smug',{armR:[1.5,-0.1],bendR:0.1,curlR:0}));const k=ease(seg(t,a,b));St.shot([lerp(-0.5,0.8,k),0.7,lerp(9.5,8.5,k)],[0,0.5,0]);
    pill('ER DOCTORS SAY:',W/2,H*0.1,56,'#fff','#111',t,a+0.2,b);if(t>27.0)bigWord('"NOT DEAD UNTIL',W*0.36,H*0.36,96,t,27.0,'#fff');if(t>28.3)bigWord('WARM AND DEAD"',W*0.36,H*0.54,104,t,28.3,YEL)}],
  ]);
  vignette();hud(tg);cap16(tg)};
function bubblesUnder(t){g.save();for(let i=0;i<30;i++){const p=((t*0.4+hash(i))%1);g.globalAlpha=0.7*(1-p);g.strokeStyle='#E8F7FF';g.lineWidth=4;g.beginPath();g.arc(hash(i*3)*W,H-p*H*0.7,6+hash(i*5)*12,0,7);g.stroke()}g.restore()}
