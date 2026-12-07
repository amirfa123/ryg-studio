// ===== Chapter 5: everyone runs east (global 170.107 - 201.167) =====
const T0=170.107,TT=31.06;
const OUT5=()=>guy.outfit({snapforward:1,capColor:0x2E9E5B});
function seismo2(x,y,w,h,t,t0){g.save();panel(x,y,w,h,'#FFF8E8','#111',24);g.beginPath();g.rect(x-w/2+10,y-h/2+10,w-20,h-20);g.clip();
  g.strokeStyle='rgba(120,160,220,0.35)';g.lineWidth=2;for(let i=-10;i<30;i++){const gx=x-w/2+((i*60-((t*120)%60)));g.beginPath();g.moveTo(gx,y-h/2);g.lineTo(gx,y+h/2);g.stroke()}
  g.strokeStyle='#D0283A';g.lineWidth=5;g.beginPath();const pen=x+w*0.32;for(let px=x-w/2;px<=pen;px+=4){const tt=t-(pen-px)/120;let a=1.2*Math.sin(tt*37)*hash(Math.floor(tt*40));const d=tt-t0;if(d>0&&d<2)a+=h*0.35*Math.sin(d*30)*Math.exp(-d*2);px===x-w/2?g.moveTo(px,y+a):g.lineTo(px,y+a)}g.stroke();
  g.fillStyle='#222';g.beginPath();g.arc(pen,y,10,0,7);g.fill();g.restore()}
const RUNP=(t,o={})=>({...run(t),...guy.life(t),expr:'determined',...o});
window.render=function(tl){const t=tl,tg=t+T0;ebase();OUT5();
  runShots(t,[
  [2.0,(t,a,b)=>{CW.crowd(true,t,'run',1.6);putGuy(CW.S,0,0,-1.2,PI/2);guy.pose(RUNP(t));CW.shot([0,9,14],[0,0,-10],36);eIntro(t,5,'RUNS EAST',ACOL[4],4)}],
  // part five: everyone runs east
  [4.3,(t,a,b)=>{CW.crowd(true,t,'run',1.6);const k=seg(t,a,b);putGuy(CW.S,lerp(-1,2,k),0,-1.2,PI/2);guy.pose(RUNP(t));CW.shot([lerp(-2,1,k),2.4,6.2],[lerp(-1,2,k),1.2,-2]);speedLines(t,0.4);pill('PART 5: EVERYONE RUNS EAST',W*0.5,H*0.12,60,ACOL[4],'#111',t,a,b);arrow(W*0.62,H*0.25,W*0.9,H*0.25,ACOL[4],22);txt('EAST',W*0.76,H*0.32,44,{fill:'#fff',sw:9})}],
  // Earth spins east
  [5.75,(t,a,b)=>{clear3d();setBG(SPACEB);stars2D();spinEarth(W*0.5,H*0.56,lerp(150,280,easeOut(seg(t,a,a+0.5))),t,1,0)}],
  // so if we all run that way together
  [7.6,(t,a,b)=>{PLN.people(0,t,'still');PLN.guyTop(PI/2);guy.pose(RUNP(t));PLN.pl.rotation.z=-(t-a)*0.25;const k=ease(seg(t,a,b));PLN.shot(mix([0,6+1.5,6],[0,6+3,12],k),[0,6+1,0],SKYD);bigWord('ALL TOGETHER!',W*0.5,H*0.16,120,t,a+0.1,ACOL[4]);arrow(W*0.62,H*0.3,W*0.88,H*0.3,ACOL[4],20)}],
  // we push the ground the other way
  [9.3,(t,a,b)=>{clear3d();setBG(SPACEB);stars2D();spinEarth(W*0.5,H*0.52,250,t,1,seg(t,a,a+0.4))}],
  // does the day get longer?
  [10.5,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0.9,-1.55,0,-0.3);setBG('teal');guy.pose(P(t,'thinking',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.35,0.2],bendL:0.9}));S.shot([0,0.4,5],[0.5,0.4,0]);clockFace(W*0.27,H*0.5,190,(t-a)*3+10,(t-a)*180%60);bigWord('A LONGER DAY?',W*0.36,H*0.14,110,t,a+0.1,YEL)}],
  // technically, yes!
  [11.9,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0,-1.55,0,0);setBG('neon');guy.pose(P(t,'excited',{armL:[2.5,0.4],armR:[2.5,-0.4],bendL:0.4,bendR:0.4,curlL:1,curlR:1,jump:0.1*Math.abs(Math.sin(t*7))}));S.shot([0,0.4,4.8],[0,0.4,0],zoomPunch(t,a+0.7,0.1));bigWord('TECHNICALLY...',W*0.5,H*0.14,100,t,a+0.05,'#fff');if(t>a+0.7)stamp('YES!',W*0.8,H*0.5,170,'#5BE37A',t,a+0.7)}],
  // by less than a billionth of a second
  [13.95,(t,a,b)=>{clear3d();setBG('blue');dayCounter(W*0.5,H*0.5,seg(t,a,a+1.4),t);bigWord('< 1 BILLIONTH OF A SECOND',W*0.5,H*0.2,84,t,a+0.6,'#FF8AB0');comic('LOL',W*0.82,H*0.78,90,t,a+1.5,{life:0.5,fill:YEL})}],
  // the huge earthquake in Japan in 2011
  [16.65,(t,a,b)=>{clear3d();setBG('red');seismo2(W*0.5,H*0.55,1300,420,t,a+0.4);pill('2011 · JAPAN EARTHQUAKE',W*0.5,H*0.14,64,'#FF4A4A','#fff',t,a,b+0.2);const [sx,sy]=shake(t,a+0.4,10,1.2)}],
  // shortened the day by about 1.8 millionths of a second
  [20.2,(t,a,b)=>{clear3d();setBG('neon');earth2D(W*0.26,H*0.55,200,t*0.6);numPanel(W*0.64,H*0.45,'0.0000018 s','DAY GOT SHORTER',YEL,820);bigWord('1.8 MILLIONTHS',W*0.64,H*0.76,90,t,a+1.6,CYAN)}],
  // thousands of times more than all of us running
  [23.05,(t,a,b)=>{clear3d();setBG('blue');vsTiny(W*0.5,H*0.52,seg(t,a,a+1.6),t);bigWord('THOUSANDS OF TIMES MORE',W*0.5,H*0.13,80,t,a+0.8,YEL)}],
  // and as soon as we stop
  [24.35,(t,a,b)=>{CW.crowd(true,t,'still');putGuy(CW.S,0,0,0.3,0);guy.pose(P(t,'sleepy',{reachL:guy.bellyPoint(0.5,-0.3,1,0,0.06),reachR:guy.bellyPoint(-0.5,-0.3,1,0,0.06),curlL:0.6,curlR:0.6,headPitch:0.25,mouth:'o',mouthSize:0.7,jump:0.02*Math.sin(t*10)}));CW.shot([0.8,1.9,4.6],[0,1.4,0]);comic('*PANT*',W*0.72,H*0.3,90,t,a+0.1,{life:1.2,fill:'#fff'});bigWord('STOP!',W*0.26,H*0.2,140,t,a+0.05,'#FF4A4A')}],
  // it all evens out again
  [26.0,(t,a,b)=>{clear3d();setBG(SPACEB);stars2D();spinEarth(W*0.4,H*0.55,230,t,1,0);check(W*0.78,H*0.5,3.2*pop(t,a+0.3));bigWord('EVENS OUT',W*0.78,H*0.75,100,t,a+0.3,'#5BE37A')}],
  // Earth: one. Humanity: zero.
  [28.55,(t,a,b)=>{clear3d();setBG('teal');scoreE(W*0.5,H*0.52,1.6*pop(t,a),t,a);if(t>a+1.1)comic('WOMP WOMP',W*0.5,H*0.86-40,80,t,a+1.3,{life:1.2,fill:'#FF8AB0'})}],
  // but wait
  [29.15,(t,a,b)=>{clear3d();setBG('#111');const [sx,sy]=shake(t,a,14,0.4);bigWord('BUT WAIT...',W/2+sx,H*0.48+sy,190,t,a+0.02,'#FF4A4A')}],
  // the next one is the weirdest
  [TT,(t,a,b)=>{CW.crowd(true,t,'still');putGuy(CW.S,0,0.6,0.6,0);guy.pose(P(t,'confused',{...SHRUG(t)}));const k=ease(seg(t,a,b));CW.shot(mix([0,4,8],[0,30,22],k),mix([0,1.5,0],[0,0,-14],k),36);bigWord('THE WEIRDEST',W*0.5,H*0.18,140,t,a+0.3,PURP);flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudE(tg);cap16(tg)};
