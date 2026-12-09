// ===== Chapter 1: the math (global 17.936 - 46.928) =====
const T0=17.936,TT=28.992;
const OUT1=()=>guy.outfit({snapforward:1,capColor:0x2E7D3E});
function citySet(night=true){const C=scene('city');C.mood(night?'night':'sunset');C.cop.c.visible=false;C.car.c.position.set(30,0,1.6);return C}
function scissors2D(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);const o=0.3*Math.abs(Math.sin(t*8));g.strokeStyle='#111';g.lineWidth=8;for(const sg of [-1,1]){g.save();g.rotate(sg*o);g.fillStyle='#C9CDD6';g.beginPath();g.moveTo(0,0);g.lineTo(-sg*8,-120);g.lineTo(sg*14,-110);g.closePath();g.fill();g.stroke();g.fillStyle='#FF3DA6';g.beginPath();g.arc(sg*30,40,24,0,7);g.fill();g.stroke();g.restore()}g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT1();
  runShots(t,[
  [2.0,(t,a,b)=>{PLN.people(0.2,t,'hop');PLN.guyTop(0.25);guy.pose(P(t,'excited',{armL:[2.5,0.4],armR:[2.5,-0.4],bendL:0.4,bendR:0.4,curlL:0,curlR:0}));PLN.pl.rotation.y=t*0.5;PLN.shot([0,8,20],[0,4,0]);stars2D();mIntro(t,1,'THE MATH',MCOL[1])}],
  // part one: the math
  [3.5,(t,a,b)=>{const S=stageGuy(1.0,-0.3,'teal',P(t,'thinking',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.35,0.2],bendL:0.9}),[0,0.4,lerp(5.2,4.6,seg(t,a,b))],[0.4,0.3,0]);calc(W*0.28,H*0.5,1.5*pop(t,a+0.1));
    pill('PART 1: THE MATH',W*0.5,H*0.1,60,MCOL[1],'#111',t,a,b);comic('BEEP BOOP',W*0.28,H*0.2,60,t,a+0.6,{life:0.8,fill:'#fff'})}],
  // 3.54 eight point two billion people
  [5.5,(t,a,b)=>{CW.crowd(true,t,'still');putGuy(CW.S,0,0.6,0.6,0);guy.pose(P(t,'happy'));const k=ease(seg(t,a,b));CW.shot(mix([0,30,22],[0,12,14],k),[0,0,-18],38);
    const n=Math.round(lerp(0,8200000000,easeOut(seg(t,a+0.05,a+1.2))));numPanel(W/2,H*0.18,n.toLocaleString('en-US'),'PEOPLE',YEL,860)}],
  // 5.52 times one million dollars
  [7.25,(t,a,b)=>{clear3d();setBG('money');const k=pop(t,a+0.05);txt('8,200,000,000',W*0.5,H*0.28,110,{fill:YEL,sw:20});if(k>0){g.save();g.translate(W*0.5,H*0.52);g.scale(k,k);txt('× $1,000,000',0,0,150,{fill:'#fff',sw:26});g.restore()}
    stack2D(W*0.15,H*0.75,1.2*pop(t,a+0.3),8,-0.1);stack2D(W*0.85,H*0.75,1.2*pop(t,a+0.5),8,0.1);const [sx,sy]=shake(t,a+0.05,10,0.3)}],
  // 7.29 that's eight point two quadrillion dollars
  [9.9,(t,a,b)=>{const S=stageGuy(1.35,-0.35,'gold',SHOCK(t,{expr:'shocked'}),[0,0.4,5.4],[0.3,0.3,0],zoomPunch(t,a+1.1,0.12));const G6=['8','200','000','000','000','000'];const d=Math.max(1,Math.ceil(lerp(0,6,easeOut(seg(t,a+0.1,a+1.2)))));const s='$'+G6.slice(0,d).join(',');const fs=Math.min(110,1200/(s.length*0.6));txt(s,W*0.38,H*0.42,fs,{fill:GREEN,sw:fs*0.16});bigWord('8.2 QUADRILLION',W*0.38,H*0.2,100,t,a+1.1,YEL);coinRain(t,a+1.1,24,1.5)}],
  // 9.95 a quadrillion is a thousand trillion
  [12.35,(t,a,b)=>{clear3d();setBG('blue');const n=Math.floor(lerp(1,1000,easeOut(seg(t,a+0.6,a+2.0))));const cs=14,x0=W*0.5-20*cs*1.1/2,y0=H*0.32;
    for(let i=0;i<1000;i++){const cx=x0+(i%50)*cs*0.75,cy=y0+Math.floor(i/50)*cs*1.25;g.fillStyle=i<n?(i===0?'#FFD23F':CASHG):'rgba(255,255,255,0.08)';g.fillRect(cx-x0+W*0.5-50*cs*0.75/2,cy,cs*0.6,cs)}
    txt('1 TRILLION',W*0.18,H*0.25,46,{fill:YEL,sw:10});arrow(W*0.18,H*0.3,W*0.31,H*0.33,YEL,14);bigWord('1,000 TRILLION',W*0.5,H*0.12,100,t,a+1.0,GREEN);txt('= 1 QUADRILLION',W*0.5,H*0.8,64,{fill:'#fff',sw:12})}],
  // 12.42 everything the whole world makes in a year
  [14.65,(t,a,b)=>{PLN.people(0,t,'still');PLN.guyTop(0.25);guy.pose(P(t,'happy',{armL:[1.2,0.5],armR:[1.2,-0.5],bendL:1.2,bendR:1.2}));PLN.pl.rotation.y=t*0.4;const k=ease(seg(t,a,b));PLN.shot(mix([0,9,26],[0,7,18],k),[0,4,0]);stars2D();
    bigWord('THE WHOLE WORLD',W*0.5,H*0.12,96,t,a+0.1,'#fff');pill('1 YEAR OF EVERYTHING',W*0.5,H*0.25,52,CYAN,'#111',t,a+0.9,b)}],
  // 14.70 every phone, every burger, every haircut
  [17.6,(t,a,b)=>{clear3d();setBG('purple');const items=[[0.0,()=>phone2D(W*0.2,H*0.48,2.2*pop(t,a),0.1*Math.sin(t*3)),'PHONES'],[1.08,()=>burger2D(W*0.5,H*0.5,1.5*pop(t,a+1.08)),'BURGERS'],[2.04,()=>scissors2D(W*0.8,H*0.52,1.4*pop(t,a+2.04),t),'HAIRCUTS']];
    items.forEach(([d,f,lab],i)=>{if(t<a+d)return;f();comic(lab,W*(0.2+i*0.3),H*0.8,64,t,a+d+0.1,{life:3,fill:[CYAN,YEL,PINK][i]})});bigWord('EVERY...',W*0.5,H*0.13,90,t,a,'#fff')}],
  // 17.63 worth about 115 trillion dollars
  [20.65,(t,a,b)=>{const S=stageGuy(-1.5,0.3,'cash',P(t,'smug',{armL:[1.5,1.2],armR:[1.5,-1.2],bendL:1.9,bendR:1.9,curlL:1,curlR:1}),[0,0.4,5.4],[-0.4,0.3,0]);const v=lerp(0,115,easeOut(seg(t,a+0.3,a+2.4)));
    panel(W*0.66,H*0.42,820,260,'rgba(8,20,12,0.9)',GREEN,34);txt('$'+Math.round(v)+' TRILLION',W*0.66,H*0.39,104,{fill:GREEN,stroke:0});txt('PER YEAR · WHOLE PLANET',W*0.66,H*0.5,38,{fill:'#fff',stroke:0});earth2D(W*0.66,H*0.76,lerp(40,90,pop(t,a+0.4)),t*0.5)}],
  // 20.74 so this gift is like seventy years of the entire planet's work
  [24.4,(t,a,b)=>{clear3d();setBG('neon');const n=Math.floor(lerp(0,70,easeOut(seg(t,a+0.8,a+3.2))));for(let i=0;i<70;i++){const cx=W*0.18+(i%14)*W*0.047,cy=H*0.28+Math.floor(i/14)*H*0.105;if(i<n)earth2D(cx,cy,30,t*0.6+i);else{g.fillStyle='rgba(255,255,255,0.1)';g.beginPath();g.arc(cx,cy,30,0,7);g.fill()}}
    txt(n+' YEARS',W*0.5,H*0.8,90,{fill:YEL,sw:16});bigWord('OF THE ENTIRE PLANET',W*0.5,H*0.14,84,t,a+0.2,'#fff')}],
  // 24.45 handed out overnight
  [25.7,(t,a,b)=>{const C=citySet(true);putGuy(C.S,-0.5,0,1.2,0.1);guy.pose(CHEER(t,{...guy.life(t),expr:'excited'}));C.shot([0.1,2.0,lerp(5.4,4.6,seg(t,a,b))],[-0.4,1.6,0]);moon2D(W*0.85,H*0.16,70);billRain(t,a,40,1.5);bigWord('OVERNIGHT',W*0.3,H*0.2,120,t,a+0.1,CYAN)}],
  // 25.73 for free
  [26.4,(t,a,b)=>{clear3d();setBG('money');priceTag(W*0.5,H*0.48,2.2*pop(t,a),'$0',YEL,-0.1);stamp('FREE!',W*0.5,H*0.2,120,'#FF3DA6',t,a+0.2)}],
  // 26.43 but wait
  [27.0,(t,a,b)=>{clear3d();setBG('#111');const [sx,sy]=shake(t,a,14,0.4);bigWord('BUT WAIT...',W/2+sx,H*0.48+sy,190,t,a+0.02,'#FF4A4A')}],
  // 27.03 where does all that cash even come from
  [TT,(t,a,b)=>{const S=stageGuy(1.1,-0.3,'blue',P(t,'confused',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.9,0.6],bendL:1.9,headRoll:0.15*Math.sin(t*3)}),[0,0.4,lerp(5.0,4.4,seg(t,a,b))],[0.4,0.3,0]);
    printer2D(W*0.3,H*0.45,1.2*pop(t,a+0.1),t,0);txt('?',W*0.3,H*0.42,160,{fill:YEL,sw:24});bigWord('WHERE FROM?',W*0.3,H*0.14,100,t,a+0.3,YEL);flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudM(tg);cap16(tg)};
