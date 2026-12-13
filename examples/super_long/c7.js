// ===== Chapter 7: teleportation (global 193.509 - 220.242) =====
const T0=193.509,TT=26.733;
function bigCount(v){return Math.round(v).toLocaleString('en-US')}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();guy.outfit({});
  runShots(t,[
  [2.06,(t,a,b)=>{capeOn(t,0.2);SG(t,a,b,0,'cosmos',P(t,'excited'));supIntro(t,7)}],
  // 2.06 part seven: teleportation
  [3.82,(t,a,b)=>{capeOn(t,0.2);SG(t,a,b,1,'cosmos',P(t,'excited',{armL:[1.2,0.5],armR:[1.2,-0.5],bendL:1.5,bendR:1.5}));portal2D(W*0.3,H*0.55,lerp(40,260,easeOut(seg(t,a,a+0.8))),t);pill('POWER #7: TELEPORTATION',W*0.5,H*0.1,56,SCOL[7],'#111',t,a,b)}],
  // 3.82 to beam you somewhere
  [5.1,(t,a,b)=>{clear3d();setBG('cosmos');stars2D();portal2D(W*0.18,H*0.55,220,t);portal2D(W*0.82,H*0.55,220,-t,CYAN);const k=seg(t,a+0.2,b-0.2);beam2D(W*0.18,H*0.55,W*0.82,H*0.55,t);g.save();g.globalAlpha=1-Math.abs(k-0.5)*1.6;g.fillStyle='#FFD23F';g.beginPath();g.arc(lerp(W*0.18,W*0.82,k),H*0.55,40,0,7);g.fill();g.restore();bigWord('BEAM ME!',W*0.42,H*0.13,120,t,a+0.05,CYAN)}],
  // 5.10 a machine has to scan you
  [7.46,(t,a,b)=>{capeOn(t,0.05);SG(t,a,b,0,'dark',P(t,'scared',{armL:[0.3,0.2],armR:[0.3,-0.2]}));scanner2D(W*0.5,H*0.55,1.5,t);bigWord('SCANNING...',W*0.42,H*0.13,110,t,a+0.1,CYAN)}],
  // 7.46 and send all your information
  [8.25,(t,a,b)=>{clear3d();setBG('retro');for(let i=0;i<40;i++){const x=hash(i)*W,y=((t*500+hash(i*3)*H)%H);txt(hash(i*7)>0.5?'1':'0',x,y,40,{fill:'#5BE37A',stroke:0})}dataBar(W*0.5,H*0.6,1100,0.0,'SENDING YOU...',GREEN);bigWord('ALL OF YOU',W*0.42,H*0.13,110,t,a+0.05,GREEN)}],
  // 8.25 physics students at the university of leicester did the math
  [11.12,(t,a,b)=>{clear3d();setBG('lab');g.save();g.translate(W*0.48,H*0.52);g.rotate(0.03*Math.sin(t*2));g.scale(pop(t,a),pop(t,a));panel(0,0,1100,400,'#FFFDF2','#2A1A4A',24);txt('UNIVERSITY OF LEICESTER',0,-110,64,{fill:'#2A1A4A',stroke:0});txt('PHYSICS STUDENTS',0,-30,44,{fill:'#7A5AC0',stroke:0});txt('1 human = 2.6 × 10⁴² bits',0,60,52,{fill:'#111',stroke:0,w:700});txt('@ 30 GHz → ?',0,130,46,{fill:'#E23B3B',stroke:0,w:700});g.restore();calc(W*0.84,H*0.74,0.9*pop(t,a+0.6));bigWord('THEY DID THE MATH',W*0.42,H*0.13,100,t,a+0.1,PURP)}],
  // 11.12 even with a super fast signal
  [13.04,(t,a,b)=>{clear3d();setBG('cosmos');stars2D();satellite2D(W*0.5,H*0.32,1.4,t);beam2D(W*0.18,H*0.85,W*0.5,H*0.32,t*3);beam2D(W*0.5,H*0.32,W*0.82,H*0.85,t*3);bigWord('SUPER FAST SIGNAL',W*0.42,H*0.13,100,t,a+0.1,CYAN)}],
  // 13.04 sending one human would take almost five quadrillion years
  [16.87,(t,a,b)=>{clear3d();setBG('retro');const v=lerp(0,4.85e15,easeOut(seg(t,a+0.2,a+2.4)));panel(W*0.5,H*0.42,1500,230,'rgba(4,14,10,0.92)',GREEN,30);txt(bigCount(v),W*0.5,H*0.39,104,{fill:GREEN,stroke:0});txt('YEARS',W*0.5,H*0.5,50,{fill:'#fff',stroke:0});
    dataBar(W*0.5,H*0.72,1100,0.0002+0.0002*Math.sin(t),'UPLOAD: 0.0000%',RED);if(t>a+2.4)comic('~5 QUADRILLION!',W*0.5,H*0.12,96,t,a+2.4,{life:1.4,fill:YEL})}],
  // 16.87 that's about 350,000 times the age of the universe
  [20.7,(t,a,b)=>{clear3d();setBG('cosmos');stars2D();const k=easeOut(seg(t,a+0.6,a+3.0));universeBar(W*0.5,H*0.48,1500,k*0.98,t);if(k>0.95)comic('×350,000',W*0.62,H*0.8,130,t,a+3.0,{life:0.9,fill:PINK,rot:-0.05});bigWord('VS THE UNIVERSE',W*0.42,H*0.13,110,t,a+0.1,'#fff')}],
  // 20.70 your pizza would get cold
  [22.06,(t,a,b)=>{capeOn(t,0.05);SG(t,a,b,1,'blue',P(t,'sleepy',{armL:[0.2,0],armR:[0.2,0]}));pizza2Dc(W*0.3,H*0.55,2.2,t>a+0.5,t);comic('COLD PIZZA',W*0.3,H*0.2,100,t,a+0.6,{life:1.0,fill:CYAN})}],
  // 22.06 and here's a creepier question
  [23.56,(t,a,b)=>{capeOn(t,0.05);const k=ease(seg(t,a,b));stageGuy(0,0,'dark',P(t,'scared'),[0,0.35,lerp(6,3.8,k)],[0,0.4,0]);tint('#000',0.25);bigWord('A CREEPIER QUESTION...',W*0.5,H*0.14,100,t,a+0.1,PURP)}],
  // 23.56 if the machine rebuilds you over there, is that still you?
  [TT,(t,a,b)=>{capeOn(t,0.1);SG(t,a,b,-1,'cosmos',P(t,'confused',{headYaw:-0.4,armR:[1.0,-0.5],bendR:1.6,curlR:0.6}));portal2D(W*0.7,H*0.62,230,t,CYAN);const k=easeOut(seg(t,a+0.5,a+1.6));g.save();g.globalAlpha=k;g.translate(W*0.7,H*0.55);g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,-150,70,0,7);g.fill();g.stroke();rr(-110,-80,220,260,90);g.fillStyle='#2AA6A6';g.fill();g.stroke();g.restore();
    if(t>a+1.8)comic('STILL YOU?',W*0.7,H*0.2,110,t,a+1.8,{life:2,fill:YEL});pill('COPY?',W*0.7,H*0.9,50,PURP,'#fff',t,a+1.0,b);whip(t,b-0.22)}],
  ]);
  supEnd(tg)};
