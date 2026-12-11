// ===== Chapter 8: verdict (global 241.039 - 268.756) =====
const T0=241.039,TT=27.717;
const OUT8=()=>guy.outfit({crown:1,chain:1});
function drawer2D(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#8A5A2E';g.strokeStyle='#111';g.lineWidth=9;rr(-220,-40,440,200,14);g.fill();g.stroke();g.fillStyle='#A8743E';rr(-200,-20+k*0,400,90,10);g.fill();g.stroke();g.fillStyle='#FFD23F';rr(-40,10,80,22,10);g.fill();g.stroke();g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT8();
  runShots(t,[
  [2.02,(t,a,b)=>{stageGuy(0,0,'gold',P(t,'smug',{armL:[1.5,1.2],armR:[1.5,-1.2],bendL:1.9,bendR:1.9,curlL:1,curlR:1}),[0,0.35,5.2],[0,0.3,0]);nIntro(t,8)}],
  // 2.02 so, the verdict
  [3.29,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'gold',POINT(t,{expr:'determined'}),[0,0.4,4.9],[0.4,0.3,0],zoomPunch(t,a+0.6,0.08));hammer2D(W*0.3,H*0.45,1.6,-0.8+0.8*easeOut(seg(t,a+0.2,a+0.6)));comic('BANG!',W*0.3,H*0.2,110,t,a+0.6,{life:0.6,fill:YEL})}],
  // 3.29 a week without internet would be total chaos
  [6.06,(t,a,b)=>{const S=stageGuy(0,0,'red',SHOCK(t,{expr:'panic',jump:0.05*Math.abs(Math.sin(t*12))}),[0,0.35,lerp(5.4,4.6,seg(t,a,b))],[0,0.3,0]);const ic=[(x,y)=>card2D(x,y,0.75,0.3*Math.sin(t*3)),(x,y)=>planeIcon(x,y,1.6),(x,y)=>pin2D(x,y+50,1.1),(x,y)=>wifi2D(x,y,0.75,0,'#fff',1,t),(x,y)=>phone2D(x,y,1.8,t)];
    ic.forEach((f,i)=>{const an=t*1.2+i*PI*2/5;f(W*0.5+Math.cos(an)*W*0.38,H*0.48+Math.sin(an)*H*0.28)});const [sx,sy]=shake(t,a+1.8,14,0.5);bigWord('TOTAL CHAOS',W*0.5+sx,H*0.14+sy,130,t,a+1.8,RED)}],
  // 6.06 no cards, no flights, no maps
  [8.62,(t,a,b)=>{clear3d();setBG('err');const it=[[0,()=>card2D(0,0,0.8,0)],[1.04,()=>planeIcon(0,0,1.8)],[2.08,()=>paperMap(0,0,0.6,t,0)]];const lab=['CARDS','FLIGHTS','MAPS'];
    it.forEach(([d,f],i)=>{const p=pop(t,a+d);if(p<=0)return;const x=W*(0.2+i*0.3);g.save();g.translate(x,H*0.5);g.scale(p,p);f();g.restore();cross(x,H*0.5,2.6*pop(t,a+d+0.25));txt('NO '+lab[i],x,H*0.8,60,{fill:'#fff',sw:12})})}],
  // 8.62 and six billion people refreshing a dead screen
  [11.42,(t,a,b)=>{PLN.people(0.2,t,'still');PLN.guyTop(0.25);guy.pose(ANGRY(t,{expr:'angry'}));PLN.pl.rotation.y=t*0.3;const k=ease(seg(t,a,b));PLN.shot(mix([0,9,26],[0,7,18],k),[0,4,0]);stars2D();
    for(let i=0;i<9;i++)spinner2D(W*(0.08+i*0.105),H*0.82+15*Math.sin(t*4+i),34,t+i*0.1,'#fff');bigWord('6 BILLION REFRESHING',W*0.46,H*0.12,90,t,a+0.1,'#fff')}],
  // 11.42 but by day seven, lots of us would be outside, talking, laughing and sleeping better
  [16.43,(t,a,b)=>{CW.crowd(true,t,'hop',1);putGuy(CW.S,0,0.6,0.6,0);guy.pose(CHEER(t,{expr:'excited'}));const k=ease(seg(t,a,b));CW.shot(mix([1.2,2.6,7],[0,10,16],k),mix([0,1.8,0],[0,0,-8],k),lerp(32,38,k));sun2D(W*0.86,H*0.16,70,t);
    bigWord('DAY 7',W*0.4,H*0.12,120,t,a+0.1,GREEN);const L=[[2.0,'OUTSIDE'],[2.8,'TALKING'],[3.44,'LAUGHING'],[4.16,'SLEEPING BETTER']];L.forEach(([d,s],i)=>{if(t>a+d){check(W*0.1,H*(0.32+i*0.13),0.9*pop(t,a+d));txt(s,W*0.13,H*(0.32+i*0.13),50,{fill:'#fff',sw:10,align:'left'})}})}],
  // 16.43 then the wi-fi comes back
  [17.96,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'mint',CHEER(t,{expr:'excited'}),[0,0.4,4.8],[0.4,0.3,0],zoomPunch(t,a+0.4,0.1));wifi2D(W*0.28,H*0.5,1.9*pop(t,a),Math.min(3,Math.floor((t-a)*5)),GREEN,0,t);confetti(t,a+0.4,80);bigWord("IT'S BACK!",W*0.3,H*0.13,120,t,a+0.4,GREEN)}],
  // 17.96 and everyone forgets all of it in about five seconds
  [21.15,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'neon',P(t,'happy',{headPitch:0.35,armR:[1.0,-0.4],bendR:1.6,curlR:0.6,armL:[1.0,0.4],bendL:1.6,curlL:0.6}),[0,0.4,4.8],[0.4,0.3,0]);const sec=Math.max(0,5-Math.floor((t-a)*2.2));
    stopwatch(W*0.27,H*0.48,160,sec);txt(String(sec),W*0.27,H*0.8,90,{fill:sec?YEL:RED,sw:14});if(sec===0){stamp('FORGOTTEN',W*0.3,H*0.15,110,RED,t,a+2.3)}else bigWord('FORGOTTEN IN...',W*0.3,H*0.15,90,t,a+0.1,'#fff')}],
  // 21.15 so here's a challenge
  [22.21,(t,a,b)=>{const S=stageGuy(0,0,'pink',P(t,'determined',{armR:[2.3,-0.3],bendR:0.3,curlR:1}),[0,0.35,4.8],[0,0.3,0],zoomPunch(t,a,0.1));stamp('CHALLENGE',W*0.5,H*0.16,140,YEL,t,a+0.05,0.05);confetti(t,a,50)}],
  // 22.21 put your phone down for one day
  [24.1,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'teal',P(t,'smug',{armL:[1.5,1.2],armR:[1.5,-1.2],bendL:1.9,bendR:1.9,curlL:1,curlR:1}),[0,0.4,4.9],[0.4,0.3,0]);const k=easeOut(seg(t,a+0.2,a+1.0));drawer2D(W*0.28,H*0.66,1.1,k,t);phone2D(W*0.28,lerp(H*0.25,H*0.6,k),1.6,0);
    if(t>a+1.0){drawer2D(W*0.28,H*0.66,1.1,1,t);lockIcon(W*0.28,H*0.45,0.6*pop(t,a+1.1),0)}bigWord('1 DAY. NO PHONE.',W*0.3,H*0.13,90,t,a+0.1,'#fff')}],
  // 24.10 and see how long you last
  [TT,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'gold',P(t,'smug',{armL:[1.5,1.2],armR:[1.5,-1.2],bendL:1.9,bendR:1.9,curlL:1,curlR:1}),[0,0.4,lerp(4.9,5.4,seg(t,a,b))],[0.4,0.3,0]);stopwatch(W*0.27,H*0.5,150*pop(t,a),(t-a)*25);bigWord('HOW LONG',W*0.3,H*0.14,110,t,a+0.1,YEL);bigWord('CAN YOU LAST?',W*0.3,H*0.8,90,t,a+0.6,'#fff')}],
  ]);
  vignette();hudN(tg);cap16(tg)};
