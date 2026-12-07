// ===== Chapter 2: everyone screams (global 56.338 - 92.799) =====
const T0=56.338,TT=36.461;
const OUT2=()=>guy.outfit({snapback:1,capColor:0xFF3DA6});
const SCR=(t,o={})=>({...guy.life(t),expr:'angry',mouth:'o',mouthSize:1.25,wide:true,armL:[1.0,0.9],armR:[1.0,-0.9],bendL:1.5,bendR:1.5,curlL:1,curlR:1,headPitch:-0.18,jump:0.015*Math.sin(t*45),...o});
const EARS=(t,o={})=>({...guy.life(t),expr:'scared',reachL:[0.42,1.72,0.2],reachR:[-0.42,1.72,0.2],curlL:0.3,curlR:0.3,mouth:'teeth',teethGap:0.6,...o});
window.render=function(tl){const t=tl,tg=t+T0;ebase();OUT2();
  runShots(t,[
  [2.0,(t,a,b)=>{const s=SPE('soccer',NIGHTSKY,t,0.3,'SCREAM');G(s,0,-4,0,P(t,'neutral'));shotZ(s,[0,6,12],[0,3,-10]);eIntro(t,2,'SCREAMS',ACOL[1],1)}],
  // part two: everyone screams
  [4.3,(t,a,b)=>{const s=SPE('soccer',NIGHTSKY,t,1,'SCREAM');const k=seg(t,a+0.7,a+0.9);G(s,0,-4,0,k>0?SCR(t):P(t,'determined',{headPitch:0.1,armL:[0.6,0.5],armR:[0.6,-0.5],bendL:1.2,bendR:1.2}));
    shotZ(s,mix([0,2.4,4],[0.3,1.9,-1.0],ease(seg(t,a,b))),[0,1.8,-4]);if(k>0){soundRings(W*0.5,H*0.42,t,0.7,'255,61,166',1.6);comic('AAAAH!',W*0.75,H*0.3,120,t,a+0.75,{life:1.4,fill:PINK})}pill('PART 2: EVERYONE SCREAMS',W*0.5,H*0.12,60,ACOL[1],'#fff',t,a,a+1.2)}],
  // 4.31 loudest yell ever measured ~122 dB
  [8.8,(t,a,b)=>{const s=SPE('soccer',NIGHTSKY,t,0.6,'122 dB');G(s,-1.2,-4,0.25,SCR(t));shotZ(s,[-0.5,1.9,0.2],[-0.6,1.8,-4]);const v=lerp(30,122,easeOut(seg(t,a+0.3,a+3.4)));dbMeter(W*0.72,H*0.62,300,v,t);
    bigWord('LOUDEST YELL EVER',W*0.4,H*0.14,90,t,a+0.1,'#fff');if(v>121.5)stamp('RECORD',W*0.72,H*0.32,90,YEL,t,a+3.4)}],
  // 8.83 jet-plane territory
  [10.5,(t,a,b)=>{clear3d();setBG('linear-gradient(#5BB8FF,#CFEFFF)');const k=seg(t,a,b);jet2D(lerp(-200,W+200,k),H*0.42-60*k,2.2);soundRings(lerp(-200,W+200,k),H*0.42,t,0.4);cloud(W*0.2,H*0.75,1.4);cloud(W*0.8,H*0.2,1.0);bigWord('JET-PLANE LOUD',W*0.5,H*0.78,120,t,a+0.1,'#FF3DA6')}],
  // 10.53 from one person
  [11.7,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0,-1.55,0,0);setBG('radial-gradient(circle at 50% 40%,#5A4A8A,#0A0820 70%)');guy.pose(SCR(t));S.shot([0,0.6,4.2],[0,0.5,0],zoomPunch(t,a,0.1));
    g.save();const gr=g.createRadialGradient(W/2,H*0.5,40,W/2,H*0.5,600);gr.addColorStop(0,'rgba(255,255,220,0.25)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore();bigWord('FROM ONE PERSON',W*0.5,H*0.13,100,t,a+0.1,YEL)}],
  // 11.70 so eight billion screams
  [13.3,(t,a,b)=>{PLN.people(1,t,'hop');PLN.guyTop(0.2);guy.pose(SCR(t));PLN.pl.rotation.y=t*0.1;const k=easeOut(seg(t,a,b));PLN.shot(mix([1,6+2,8],[0,4,30],k),mix([0,6+1,0],[0,1,0],k),SPACEB);stars2D();soundRings(W*0.5,H*0.55,t,0.8,'255,61,166',2);
    bigWord('8 BILLION SCREAMS',W*0.5,H*0.14,110,t,a+0.1,ACOL[1])}],
  // 13.30 must shatter the planet, right?
  [14.85,(t,a,b)=>{clear3d();setBG(SPACEB);stars2D();const [sx,sy]=shake(t,a,16,1.4);earth2D(W*0.5+sx,H*0.55+sy,260,t*0.3);g.save();g.strokeStyle='#111';g.lineWidth=8;g.beginPath();const k=seg(t,a+0.3,a+1.2);for(let i=0;i<6;i++){const an=i*1.05;g.moveTo(W*0.5+sx,H*0.55+sy);g.lineTo(W*0.5+sx+Math.cos(an)*260*k,H*0.55+sy+Math.sin(an)*260*k*0.9+30*Math.sin(i*5)*k)}g.stroke();g.restore();
    bigWord('SHATTER THE PLANET?!',W*0.5,H*0.13,100,t,a+0.1,'#FF4A4A')}],
  // 14.87 NOPE
  [15.3,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0,-1.55,0,0);setBG('red');guy.pose(P(t,'smug',{headYaw:0.5*Math.sin(t*14),armL:[0.4,0.3],armR:[0.4,-0.3],bendL:1.1,bendR:1.1}));S.shot([0,0.5,4.4],[0,0.5,0]);stamp('NOPE',W*0.5,H*0.25,220,'#fff',t,a)}],
  // 15.27 decibels don't add up like normal numbers
  [17.6,(t,a,b)=>{clear3d();setBG('neon');txt('120 dB + 120 dB',W*0.5,H*0.32,110,{fill:'#fff',sw:20});const k=pop(t,a+0.5);g.save();g.translate(W*0.5,H*0.56);g.scale(k,k);txt('= 240 dB ?',0,0,150,{fill:YEL,sw:26});g.restore();if(t>a+1.2)cross(W*0.5,H*0.56,4*pop(t,a+1.2));if(t>a+1.6)bigWord('IT\'S ONLY ≈ 123 dB',W*0.5,H*0.82,80,t,a+1.6,CYAN)}],
  // 17.63 ten screams together only twice as loud
  [21.1,(t,a,b)=>{clear3d();setBG('blue');loudBars(W*0.5,H*0.52,seg(t,a+0.3,a+2.6),t);bigWord('10 SCREAMS ≈ 2× AS LOUD',W*0.5,H*0.14,90,t,a+1.2,YEL)}],
  // 21.10 sound fades fast with distance
  [23.3,(t,a,b)=>{CW.crowd(false);putGuy(CW.S,0,0,0,0.4);guy.pose(SCR(t));const k=ease(seg(t,a,b));CW.shot(mix([1.2,2,5],[2,8,22],k),[0,1.4,-2]);soundRings(W*0.48,H*0.45,t,lerp(0.9,0.25,k),'255,255,255',1.5);
    for(const [d,x] of [['1 m',0.62],['10 m',0.75],['100 m',0.9]])txt(d,W*x,H*0.78,44,{fill:'#fff',sw:10});bigWord('SOUND FADES FAST',W*0.32,H*0.14,90,t,a+0.1,'#fff')}],
  // 23.28 other side of the world: ~16 hours
  [27.2,(t,a,b)=>{clear3d();setBG(SPACEB);stars2D();const k=seg(t,a+0.3,b);globeSound(W*0.38,H*0.5,260,t,k);stopwatch(W*0.78,H*0.48,130,(t-a)*20);bigWord(Math.round(lerp(0,16,clamp(k*1.3)))+' HOURS',W*0.78,H*0.82,110,t,a+0.3,YEL)}],
  // 27.45 fade to nothing long before
  [29.75,(t,a,b)=>{clear3d();setBG(SPACEB);stars2D();const k=seg(t,a,b);globeSound(W*0.5,H*0.52,260,t,1);g.save();g.globalAlpha=1-k;txt('aaah...',W*0.5+lerp(-300,0,k),H*0.85,lerp(90,30,k),{fill:PINK,sw:10});g.restore();bigWord('FADES TO NOTHING',W*0.5,H*0.12,100,t,a+0.2,'#BFC6D8')}],
  // 29.77 you'd just hear your neighbors
  [31.45,(t,a,b)=>{CW.crowd(true,t,'scream');putGuy(CW.S,0,0,0.4,0);guy.pose(EARS(t));CW.shot([0.6,1.9,4.6],[0,1.5,0],32);for(let i=0;i<4;i++)comic(['AAH','EEK','WAA','AAA'][i],W*(0.15+i*0.23),H*(0.25+0.1*(i%2)),70,t,a+0.15+i*0.3,{life:0.9,fill:PINK});bigWord('JUST YOUR NEIGHBORS',W*0.5,H*0.86-80,80,t,a+0.6,'#fff')}],
  // 31.46 loud, yes
  [32.8,(t,a,b)=>{clear3d();setBG('teal');dbMeter(W*0.4,H*0.62,280,lerp(60,105,easeOut(seg(t,a,a+0.6))),t,'A STADIUM CROWD');check(W*0.75,H*0.45,3*pop(t,a+0.2));bigWord('LOUD? YES.',W*0.75,H*0.75,100,t,a+0.2,'#5BE37A')}],
  // 32.84 planet-breaking, no
  [34.25,(t,a,b)=>{clear3d();setBG(SPACEB);stars2D();earth2D(W*0.38,H*0.55,230,t*0.3);sparkle(W*0.25,H*0.3,1.2,1);cross(W*0.75,H*0.45,3*pop(t,a+0.2));bigWord('PLANET-BREAKING? NO.',W*0.62,H*0.8,90,t,a+0.2,'#FF4A4A')}],
  // 34.29 but the next one is a real problem
  [TT,(t,a,b)=>{BLN.wiggle(t);putGuy(BLN.S,0.2,0,0,0.25);guy.pose(P(t,'panic',{reachL:guy.bellyPoint(0.4,-0.6,1,0,0.06),reachR:guy.bellyPoint(-0.4,-0.6,1,0,0.06),curlL:0.6,curlR:0.6,headYaw:0.3*Math.sin(t*3)}));BLN.shot([1.6,2.4,5.2],[-0.6,1.3,-6]);
    const [sx,sy]=shake(t,a+0.3,10,0.4);bigWord('REAL PROBLEM',W*0.5+sx,H*0.18+sy,140,t,a+0.3,'#FF4A4A');flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudE(tg);cap16(tg)};
