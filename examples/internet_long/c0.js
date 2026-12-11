// ===== Chapter 0: intro (global 0 - 18.48) =====
const T0=0,TT=18.48;
const OUT0=()=>guy.outfit({headphones:1});
function feed(t){const cols=['#FF5E8A','#3FA8FF','#5BE37A','#FFB13D','#B59CFF'];for(let i=0;i<6;i++){const yy=-280+((i*190-t*260)%1140+1140)%1140-190;g.fillStyle=cols[i%5];rr(-140,yy,280,170,18);g.fill();g.fillStyle='rgba(255,255,255,0.8)';g.beginPath();g.moveTo(-20,yy+55);g.lineTo(30,yy+85);g.lineTo(-20,yy+115);g.closePath();g.fill()}}
function sigBars(x,y,s,n,dead){g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<4;i++){g.fillStyle=i<n?'#fff':'rgba(255,255,255,0.2)';g.strokeStyle='#111';g.lineWidth=6;rr(-110+i*60,60-i*45,44,40+i*45,8);g.fill();g.stroke()}txt('5G',120,-70,70,{fill:'#fff',sw:12});if(dead)cross(0,10,3.2);g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT0();
  runShots(t,[
  // 0 what if tomorrow morning, the entire internet just died?
  [3.5,(t,a,b)=>{const dead=t>2.85;const S=stageGuy(1.15,-0.35,dead?'err':'neon',dead?SHOCK(t,{expr:'shocked'}):P(t,'happy',{armR:[1.0,-0.5],bendR:1.6,curlR:0.6,headYaw:0.25}),[0,0.4,lerp(5.6,4.9,seg(t,a,b))],[0.35,0.3,0],zoomPunch(t,2.85,0.1));
    bigPhone(W*0.3,H*0.5,0.95*pop(t,0.05),-0.06+0.03*Math.sin(t*2),()=>dead?scrNoNet(t):feed(t));if(dead){const [sx,sy]=shake(t,2.85,16,0.4);g.save();g.translate(sx,sy);bigWord('THE INTERNET',W*0.68,H*0.14,90,t,2.88,'#fff');bigWord('DIED?!',W*0.68,H*0.27,120,t,3.05,RED);g.restore()}
    else{bigWord('WHAT IF...',W*0.66,H*0.16,110,t,0.1,'#fff');pill('TOMORROW MORNING',W*0.66,H*0.3,48,YEL,'#111',t,0.6,2.85)}}],
  // 3.52 no wi-fi
  [4.56,(t,a,b)=>{clear3d();setBG('err');const [sx,sy]=shake(t,a,14,0.35);wifi2D(W*0.5+sx,H*0.48+sy,2.2*pop(t,a),3,'#fff',t>a+0.15,t);bigWord('NO WI-FI',W*0.5,H*0.14,130,t,a+0.05,'#fff')}],
  // 4.56 no data
  [5.37,(t,a,b)=>{clear3d();setBG('blue');const n=Math.max(0,4-Math.floor((t-a)*8));sigBars(W*0.5,H*0.5,1.9*pop(t,a),n,n===0);bigWord('NO DATA',W*0.5,H*0.14,130,t,a+0.05,CYAN)}],
  // 5.37 no videos, no games, no group chat
  [8.03,(t,a,b)=>{clear3d();setBG('purple');const it=[[0.16,()=>{g.fillStyle='#FF4A4A';rr(-110,-80,220,160,30);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(-30,-45);g.lineTo(50,0);g.lineTo(-30,45);g.closePath();g.fill()},'VIDEOS'],
      [1.12,()=>controller2D(0,0,0.55),'GAMES'],[2.0,()=>{chatBubble(-20,-20,0.9,'lol',CYAN,'#111',-1);chatBubble(30,60,0.8,'wait',YEL,'#111',1)},'GROUP CHAT']];
    it.forEach(([d,f,lab],i)=>{const p=pop(t,a+d);if(p<=0)return;const cx=W*(0.2+i*0.3),cy=H*0.5+10*Math.sin(t*4+i);g.save();g.translate(cx,cy);g.scale(1.25*p,1.25*p);panel(0,0,300,300,'rgba(10,12,25,0.85)','#fff',40);f();g.restore();
      if(t>a+d+0.35)cross(cx,cy,2.6*pop(t,a+d+0.35));txt(lab,cx,H*0.8,56,{fill:'#fff',sw:12})});bigWord('NO...',W*0.5,H*0.13,110,t,a,'#fff')}],
  // 8.03 for a whole week
  [9.38,(t,a,b)=>{clear3d();setBG('red');const d=Math.min(7,1+Math.floor((t-a)*6));calendar2D(W*0.5,H*0.5,1.5*pop(t,a),d,Math.sin(t*20)*0.1);bigWord('A WHOLE WEEK',W*0.5,H*0.12,120,t,a+0.05,'#fff');if(d===7)comic('7 DAYS!',W*0.78,H*0.5,90,t,a+1.0,{life:0.5,fill:YEL,rot:0.12})}],
  // 9.38 six billion people online, all kicked off at the same second
  [13.26,(t,a,b)=>{const off=t>a+2.1;PLN.people(0.3,t,off?'still':'hop');PLN.guyTop(0.25);guy.pose(off?SHOCK(t,{expr:'shocked'}):P(t,'happy',{armL:[2.5,0.4],armR:[2.5,-0.4],bendL:0.4,bendR:0.4,curlL:0,curlR:0}));PLN.pl.rotation.y=t*0.3;const k=ease(seg(t,a,b));PLN.shot(mix([0,9,26],[0,7,17],k),[0,4,0]);stars2D();
    const n=Math.round(lerp(0,6000000000,easeOut(seg(t,a+0.05,a+1.4))));numPanel(W/2,H*0.14,n.toLocaleString('en-US'),'PEOPLE ONLINE',CYAN,860);if(off){tint('#300',0.25);stamp('KICKED OFF!',W*0.5,H*0.5,120,RED,t,a+2.15);for(let i=0;i<8;i++)wifi2D(W*(0.1+i*0.115),H*0.8+20*Math.sin(t*3+i),0.35,0,'#fff',1,t)}}],
  // 13.26 sounds like a nightmare, right?
  [14.58,(t,a,b)=>{const S=stageGuy(0,0,'red',P(t,'scared',{armL:[1.4,0.8],armR:[1.4,-0.8],bendL:1.9,bendR:1.9,curlL:0.2,curlR:0.2,jump:0.03*Math.abs(Math.sin(t*14))}),[0,0.35,lerp(5.4,4.6,seg(t,a,b))],[0,0.3,0]);const [sx,sy]=shake(t,a+0.1,10,0.5);bigWord('NIGHTMARE?!',W*0.5+sx,H*0.16+sy,130,t,a+0.08,'#fff');sweatDrops(W*0.6,H*0.3,t)}],
  // 14.58 but by day seven, something weird happens
  [17.22,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'mint',P(t,'thinking',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.35,0.2],bendL:0.9}),[0,0.4,lerp(5.4,4.8,seg(t,a,b))],[0.4,0.3,0]);calendar2D(W*0.27,H*0.5,1.2*pop(t,a+0.1),7);
    for(let i=0;i<6;i++)sparkle(W*0.27+Math.cos(t*2+i)*240,H*0.5+Math.sin(t*2+i)*200,1,0.8);bigWord('DAY 7...',W*0.27,H*0.13,110,t,a+0.1,YEL);if(t>a+1.6)pill('SOMETHING WEIRD',W*0.7,H*0.14,54,PINK,'#fff',t,a+1.6,b);qmarks(W*0.62,H*0.32,t,a+1.8,3,YEL)}],
  // 17.22 let's break the internet
  [TT,(t,a,b)=>{guy.outfit({hardhat:1});const S=stageGuy(-1.3,0.35,'gold',P(t,'determined',{armR:[2.2+0.9*Math.sin(t*10),-0.4],bendR:0.6,curlR:1,armL:[0.4,0.3],bendL:1.0}),[0,0.35,5.0],[-0.4,0.3,0],zoomPunch(t,a+0.6,0.08));
    router2D(W*0.68,H*0.58,1.3,t,t>a+0.6);comic('BONK!',W*0.72,H*0.32,90,t,a+0.6,{life:0.6,fill:YEL,rot:0.1});bigWord("LET'S BREAK IT",W*0.66,H*0.13,100,t,a+0.05,'#fff');whip(t,b-0.22)}],
  ]);
  vignette();hudN(tg);cap16(tg)};
