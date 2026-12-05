// ===== Chapter 0: intro (global 0 - 24.315) =====
const T0=0,TT=24.315;
const g0=G;
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({snapback:1,capColor:0xE23B3B});
  runShots(t,[
  // 0-4.19 the big question
  [2.2,(t,a,b)=>{const s=SP('diamond',NIGHTSKY,t,0.8);s.catcher.root.visible=false;const k=ease(seg(t,0,b));const an=lerp(-0.9,-0.2,k);g0(s,0,-7,0,P(t,'excited',{armL:[2.4,0.3],armR:[2.4,-0.3],curlL:0,curlR:0}));
    shotZ(s,[Math.sin(an)*lerp(16,9,k),lerp(6,2.4,k),-7+Math.cos(an)*lerp(16,9,k)],[0,1.4,-7]);
    bigWord('ONE PLAY',W*0.5,H*0.2,150,t,0.5,YEL);if(t>1.2)txtA('IN EVERY PRO SPORT?',W*0.5,H*0.34,80,pop(t,1.2),{fill:'#fff',sw:16})}],
  [4.19,(t,a,b)=>{const s=SP('diamond',NIGHTSKY,t,0.9);s.catcher.root.visible=false;const k=ease(seg(t,a,b));g0(s,0,-7,0,P(t,'shocked',{...SHOCK(t)}));shotZ(s,[0.3,1.9,lerp(-2.0,-3.0,k)],[0,2.35,-7],zoomPunch(t,a,0.1));
    txt('COULD YOU',W*0.5,H*0.14,90,{fill:'#fff',sw:18});bigWord('SURVIVE?!',W*0.5,H*0.3,170,t,a+0.15,'#FF4A4A');for(let i=0;i<6;i++){const p=pop(t,a+0.4+i*0.12);if(p>0)sportIcon(i,W*[0.08,0.17,0.26,0.74,0.83,0.92][i],H*0.62+20*Math.sin(t*5+i),1.0*p)}}],
  // 4.19 not a whole game / 5.25 just one play
  [5.25,(t,a,b)=>{clear3d();setBG('blue');const [sx,sy]=shake(t,a+0.5,10,0.3);stopwatch(W*0.32+sx,H*0.52+sy,150,(t-a)*25);txt('90 MIN',W*0.32,H*0.82,56,{fill:'#BFE6FF',sw:10});if(t>a+0.45)cross(W*0.32,H*0.52,3.2*pop(t,a+0.45));bigWord('NOT A WHOLE GAME',W*0.67,H*0.45,92,t,a+0.05,'#fff')}],
  [6.31,(t,a,b)=>{const s=SP('soccer',GRASS,t,0.4);g0(s,0,-6,0.2,P(t,'smug',{reachR:[-0.45,2.35,0.35],curlR:0.6,curlL:0.3}));shotZ(s,[1.0,1.9,-0.6],[0,1.6,-6],zoomPunch(t,a,0.08));bigWord('1 PLAY',W*0.76,H*0.5,200,t,a+0.1,YEL);comic('JUST ONE!',W*0.25,H*0.25,80,t,a+0.4,{life:0.7,fill:'#fff'})}],
  // 6.31 fastball
  [7.45,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.5);s.catcher.root.visible=true;const p=s.pro(0,0xE23B3B,{cap:0xE23B3B,glove:1});p.root.position.set(0,0.25,-18.4);proThrow(p,seg(t,a,a+0.8));const bk=seg(t,a+0.75,b);if(bk>0)s.ball('baseball',[0,lerp(2.6,1.0,bk),lerp(-17,1.2,bk)],1.4);
    shotZ(s,[2.2,2.4,-12],[0,1.8,-18.4]);pill('A PRO FASTBALL',W*0.5,H*0.12,64,'#E23B3B','#fff',t,a+0.05,b);sportIcon(0,W*0.12,H*0.16,1.1*pop(t,a))}],
  // 7.45 serve
  [8.41,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.5);const p=s.pro(1,0xFFFFFF,{racket:1,skin:0xE8C9A0,pants:0x2A2A35});p.root.position.set(0.8,0,-23.9);proServe(p,seg(t,a,b-0.1));shotZ(s,[2.5,2.0,-15],[0.8,2.2,-23.9]);
    if(t>a+0.55)streak(W*0.55,H*0.3,W*0.2,H*0.75,'#D8F23A',26);pill('A PRO SERVE',W*0.5,H*0.12,64,'#D8F23A','#111',t,a+0.05,b);sportIcon(1,W*0.12,H*0.16,1.1*pop(t,a))}],
  // 8.41 shot on goal
  [9.84,(t,a,b)=>{const s=SP('soccer',GRASS,t,0.6);g0(s,0,-0.6,PI,P(t,'scared',glovesAt([0.75,1.3,0.45],[-0.75,1.3,0.45])));props.gloves.visible=true;const p=s.pro(2,0x2E6FD0,{});p.root.position.set(-0.6,0,-12.2);proKick(p,seg(t,a,a+0.6));const bk=seg(t,a+0.5,a+0.95);s.ball('soccer',[lerp(0,2.4,bk),lerp(0.2,1.6,bk),lerp(-11,0.6,bk)]);
    if(bk>=1)s.goalNet.position.z=1.6+0.4*Math.max(0,1-(t-a-0.95)*3);else s.goalNet.position.z=1.6;shotZ(s,[-3.5,1.4,-16],[0,1.2,-3]);pill('A PRO SHOT',W*0.5,H*0.12,64,'#2E6FD0','#fff',t,a+0.05,b);sportIcon(2,W*0.12,H*0.16,1.1*pop(t,a));if(bk>=1)comic('GOAL',W*0.7,H*0.35,90,t,a+0.95,{life:0.5,fill:YEL})}],
  // 9.84 NFL hit
  [10.97,(t,a,b)=>{const s=SP('gridiron',GRASS,t,0.7);const p=s.pro(3,0x2A2A35,{helmet:0xC2233A,pads:1});const k=seg(t,a,b);p.root.position.set(0,0,lerp(-12,-1.5,k));p.run(t,14);shotZ(s,[0.4,1.3,3.2],[0,1.6,-6],zoomPunch(t,b-0.3,0.15));const [sx,sy]=shake(t,b-0.3,16,0.3);
    pill('AN NFL HIT',W*0.5+sx,H*0.12+sy,64,'#C2233A','#fff',t,a+0.05,b);sportIcon(3,W*0.12,H*0.16,1.1*pop(t,a));speedLines(t,0.6)}],
  // 10.97 slam dunk
  [12.11,(t,a,b)=>{const s=SP('court',NIGHTSKY,t,0.8);const p=s.pro(4,0xFF8A3D,{});const k=seg(t,a,b);p.root.position.set(0,lerp(0,0.9,Math.sin(PI*Math.min(1,k*1.2))),0.95);p.root.rotation.y=PI;proDunk(p,k);const bk=seg(t,a+0.55,a+0.9);s.ball('basket',[0,lerp(3.45,2.4,bk),-0.12]);
    s.hoopNet.rotation.y=bk>0&&bk<1?Math.sin(t*40)*0.2:0;shotZ(s,[3.8,2.4,7.5],[0,2.6,0]);pill('A SLAM DUNK',W*0.5,H*0.12,64,'#FF8A3D','#111',t,a+0.05,b);sportIcon(4,W*0.12,H*0.16,1.1*pop(t,a));if(bk>0.5)comic('SLAM!',W*0.74,H*0.4,100,t,a+0.75,{life:0.5,fill:YEL})}],
  // 12.11 race the fastest human ever
  [14.86,(t,a,b)=>{const s=SP('track',SUNSETSKY,t,0.8);const p=s.pro(5,0xFFD23F,{});const k=seg(t,a,b);const z=lerp(-30,6,k);p.root.position.set(1.2,0,z);p.root.rotation.y=0;p.run(t,15);
    shotZ(s,[-3.8,1.3,lerp(-22,-4,k)],[1.2,1.5,z]);speedLines(t,0.8);pill('A RACE vs THE FASTEST HUMAN',W*0.5,H*0.12,60,'#FFD23F','#111',t,a+0.05,b);sportIcon(5,W*0.12,H*0.16,1.1*pop(t,a))}],
  // 14.86 six sports
  [15.94,(t,a,b)=>{clear3d();setBG('neon');for(let i=0;i<6;i++){const p=pop(t,a+i*0.08);if(p>0){const cx=W*(0.22+(i%3)*0.28),cy=H*(0.36+Math.floor(i/3)*0.34);sportIcon(i,cx,cy+8*Math.sin(t*5+i),1.7*p)}}bigWord('6 SPORTS',W*0.5,H*0.54,130,t,a+0.5,YEL)}],
  // 15.94 one regular guy / 17.01 me
  [17.43,(t,a,b)=>{const s=SP('diamond',NIGHTSKY,t,0.2);s.catcher.root.visible=false;const me=t>17.0;g0(s,0,-8,0,P(t,me?'smug':'happy',me?{reachR:[-0.15,1.4,0.62],curlR:0.6,reachL:[0.6,1.0,0.45],curlL:1}:{...SHRUG(t)}));
    shotZ(s,[0,me?1.8:2.2,me?-4.6:-2.0],[0,me?1.7:1.3,-8],me?zoomPunch(t,17.01,0.12):1);if(!me)bigWord('1 REGULAR GUY',W*0.5,H*0.16,110,t,a+0.1,'#fff');else{bigWord('ME.',W*0.78,H*0.4,200,t,17.01,YEL);sparkle(W*0.3,H*0.3,1.2,1)}}],
  // 17.43 every round... faster / harder / smaller
  [19.0,(t,a,b)=>{clear3d();setBG('blue');for(let i=0;i<5;i++){const y=H*(0.2+i*0.15),k=((t-a)*1.8+i*0.23)%1;streak(W*lerp(-0.1,1.1,k)-300,y,W*lerp(-0.1,1.1,k),y,'#fff',18);sportIcon(i%3,W*lerp(-0.1,1.1,k),y,0.7)}bigWord('FASTER',W*0.5,H*0.5,190,t,a+0.1,YEL)}],
  [20.6,(t,a,b)=>{const s=SP('gridiron',GRASS,t,0.6);g0(s,0,0,0.2,P(t,'scared',{...SHOCK(t)}));const p=s.pro(3,0x2A2A35,{helmet:0xC2233A,pads:1});const k=seg(t,a,b);p.root.position.set(0.3,0,lerp(9,3,k));p.root.rotation.y=PI;p.run(t,14);
    shotZ(s,[2.6,1.6,-3.2],[0.3,1.4,2]);bigWord('HARDER',W*0.3,H*0.2,170,t,a+0.15,'#FF4A4A')}],
  [22.33,(t,a,b)=>{clear3d();setBG('red');const k=ease(seg(t,a,b-0.2));const v=lerp(50,2,k);bar(W*0.2,H*0.55,W*0.6,90,v/100,v<15?'#FF4A4A':YEL,Math.round(v)+'%');txt('MY CHANCES',W*0.5,H*0.42,64,{fill:'#fff',sw:12});bigWord('SMALLER',W*0.5,H*0.24,150,t,a+0.1,'#FFB0B0');if(k>0.8)comic('UH OH',W*0.8,H*0.72,80,t,a+1.3,{life:0.6,fill:YEL})}],
  // 22.33 let's find out how badly I lose
  [TT,(t,a,b)=>{const s=SP('diamond',NIGHTSKY,t,1.0);s.catcher.root.visible=false;const k=seg(t,a,b);const z=lerp(-14,-8,k);g0(s,0,z,0,{...walk(t,8),...guy.life(t),expr:'determined',armL:[0.3,0],armR:[0.3,0]});
    shotZ(s,[lerp(-2,2,k),1.6,z+6],[0,2.0,z]);bigWord("LET'S GO!",W*0.5,H*0.2,140,t,a+0.15,YEL);flash(t,b-0.12,0.12)}],
  ]);
  vignette();cap16(tg)};
