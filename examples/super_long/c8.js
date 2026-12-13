// ===== Chapter 8: verdict (global 220.242 - 256.118) =====
const T0=220.242,TT=35.876;
function raceScene(t,hx,mx,label){clear3d();setBG('grass');g.fillStyle='#C9A26A';g.fillRect(0,H*0.68,W,H*0.14);g.strokeStyle='#fff';g.lineWidth=5;g.setLineDash([30,20]);g.lineDashOffset=t*200;g.beginPath();g.moveTo(0,H*0.75);g.lineTo(W,H*0.75);g.stroke();g.setLineDash([]);
  for(let i=0;i<6;i++){const tx=((i*380-t*120)%(W+380)+W+380)%(W+380)-190;tree2D(tx,H*0.6,0.8,0)}horse2D(hx,H*0.62+6*Math.sin(t*14),1.0);runner2D(mx,H*0.62,1.2,t,'#FFD23F');if(label)txt(label,W*0.5,H*0.9,50,{fill:'#fff',sw:10})}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();guy.outfit({});
  runShots(t,[
  [2.06,(t,a,b)=>{capeOn(t,0.2);SG(t,a,b,0,'comic',P(t,'thinking'));supIntro(t,8)}],
  // 2.06 so, the final score
  [3.64,(t,a,b)=>{clear3d();setBG('hero');scoreDuo(W*0.5,H*0.55,pop(t,a),'0','7',0,0,t);bigWord('FINAL SCORE',W*0.5,H*0.13,120,t,a+0.05,'#fff')}],
  // 3.64 superpowers: zero
  [5.45,(t,a,b)=>{clear3d();setBG('hero');const [sx,sy]=shake(t,a+0.9,14,0.4);scoreDuo(W*0.5+sx,H*0.55+sy,1,0,7,seg(t,a+0.9,a+1.2),0,t);bigWord('FINAL SCORE',W*0.5,H*0.13,120,t,a-5,'#fff')}],
  // 5.45 science: seven
  [6.7,(t,a,b)=>{clear3d();setBG('hero');scoreDuo(W*0.5,H*0.55,1,0,7,1,seg(t,a+0.8,a+1.1),t);if(t>a+0.9)confetti(t,a+0.9,60);bigWord('FINAL SCORE',W*0.5,H*0.13,120,t,a-5,'#fff')}],
  // 6.70 but here's the twist
  [7.83,(t,a,b)=>{capeOn(t,0.2);SG(t,a,b,0,'purple',P(t,'smug',{armR:[1.0,-0.5],bendR:1.6,curlR:0.6}),zoomPunch(t,a+0.4,0.08));bigWord('THE TWIST',W*0.5,H*0.14,140,t,a+0.4,YEL)}],
  // 7.83 you already have a real one
  [9.6,(t,a,b)=>{capeOn(t,0.25);SG(t,a,b,1,'comic',POINT(t,{expr:'excited',armR:[1.5,0.2],bendR:0.1,curlR:0.3}));emblem(W*0.3,H*0.52,1.7*pop(t,a+0.2),YEL,0.15*Math.sin(t*3));bigWord('YOU HAVE ONE',W*0.32,H*0.13,110,t,a+0.1,'#fff')}],
  // 9.60 endurance.
  [10.57,(t,a,b)=>{clear3d();setBG('gold');const p=pop(t,a);g.save();g.translate(W*0.5,H*0.5);g.scale(p,p);txt('ENDURANCE',0,0,200,{fill:YEL,sw:30});g.restore();for(let i=0;i<10;i++)sparkle(W*0.5+Math.cos(i*0.63+t)*700,H*0.5+Math.sin(i*0.63+t)*300,1.4,0.9)}],
  // 10.57 humans have almost no fur, and we sweat like crazy
  [14.04,(t,a,b)=>{capeOn(t,0.4);const S=SG(t,a,b,1,'orange',run(t,{expr:'determined',blink:false}));sun2D(W*0.12,H*0.2,90,t);sweatBig(W*0.66,H*0.32,1.4,t);furball2D(W*0.3,H*0.55,1.3*pop(t,a+0.1),0.4,t);cross(W*0.3,H*0.55,2.4*pop(t,a+0.8));txt('NO FUR',W*0.3,H*0.82,70,{fill:'#fff',sw:14});if(t>a+1.7)bigWord('SWEAT LIKE CRAZY',W*0.42,H*0.13,100,t,a+1.7,CYAN)}],
  // 14.04 so we can keep running in the heat long after lots of animals need to stop
  [17.84,(t,a,b)=>{clear3d();setBG('desert');sun2D(W*0.85,H*0.18,90,t);const k=seg(t,a,b);g.fillStyle='#C98A4A';g.fillRect(0,H*0.72,W,H*0.28);runner2D(lerp(W*0.3,W*0.75,k),H*0.6,1.6,t,'#FFD23F');sweatBig(lerp(W*0.3,W*0.75,k),H*0.38,1,t);
    dog2D(W*0.22,H*0.66,1.0,0);txt('PHEW...',W*0.22,H*0.5,50,{fill:'#fff',sw:10});steam(W*0.22,H*0.56,t,0.8);bigWord('WE KEEP GOING',W*0.42,H*0.13,110,t,a+0.1,ORG)}],
  // 17.84 in wales, there's a race called man versus horse
  [20.83,(t,a,b)=>{clear3d();setBG('comic');panel(W*0.5,H*0.52,1200,560,'#FFF6E0','#111',40);txt('MAN',W*0.3,H*0.34,110,{fill:'#E23B3B',sw:16});txt('vs',W*0.5,H*0.34,80,{fill:'#111',stroke:0});txt('HORSE',W*0.7,H*0.34,110,{fill:'#A0623A',sw:16});runner2D(W*0.32,H*0.6,1.2,t,'#FFD23F');horse2D(W*0.7,H*0.62,1.0);pill('WALES',W*0.5,H*0.8,50,GREEN,'#111',t,a+0.3,b)}],
  // 20.83 about thirty-five kilometers
  [22.42,(t,a,b)=>{raceScene(t,W*0.45,W*0.3,'');const km=Math.round(lerp(0,35,easeOut(seg(t,a,a+1.2))));numPanel(W*0.5,H*0.2,'~'+km+' KM','MOUNTAIN RACE',YEL,560)}],
  // 22.42 horses usually win
  [23.67,(t,a,b)=>{raceScene(t,lerp(W*0.5,W*0.8,seg(t,a,b)),W*0.25,'');bigWord('HORSES USUALLY WIN',W*0.45,H*0.13,100,t,a+0.05,'#fff')}],
  // 23.67 but in 2004, a human beat the horse
  [26.57,(t,a,b)=>{const k=easeOut(seg(t,a+0.4,b-0.3));raceScene(t,lerp(W*0.62,W*0.58,k),lerp(W*0.35,W*0.82,k),'');g.fillStyle='#fff';g.fillRect(W*0.78,H*0.55,14,H*0.27);if(k>0.9){confetti(t,b-0.6,60);comic('HUMAN WINS!',W*0.5,H*0.35,110,t,b-0.6,{life:1,fill:GREEN})}bigWord('2004',W*0.5,H*0.14,170,t,a+0.6,YEL)}],
  // 26.57 and humans have won it again since
  [28.53,(t,a,b)=>{clear3d();setBG('grass');['2007','2022','2023','2025'].forEach((y,i)=>{const p=pop(t,a+0.2+i*0.3);if(p<=0)return;g.save();g.translate(W*(0.2+i*0.2),H*0.52);g.scale(p,p);panel(0,0,300,220,'rgba(10,12,25,0.9)',GREEN,30);txt(y,0,-30,80,{fill:'#fff',stroke:0});check(0,55,1.2);g.restore()});bigWord('AND AGAIN!',W*0.45,H*0.14,120,t,a+0.1,'#fff')}],
  // 28.53 so forget the cape
  [29.67,(t,a,b)=>{const gone=t>a+0.55;if(!gone)capeOn(t,0.3);SG(t,a,b,0,'comic',P(t,'smug',{armL:[0.6,0.4],bendL:1.6,armR:[0.6,-0.4],bendR:1.6}));if(gone){const d=t-a-0.55;for(let i=0;i<8;i++){g.fillStyle=`rgba(255,255,255,${Math.max(0,0.8-d)})`;g.beginPath();g.arc(W*0.5+Math.cos(i)*d*500,H*0.6+Math.sin(i)*d*300,60,0,7);g.fill()}}bigWord('FORGET THE CAPE',W*0.5,H*0.14,110,t,a+0.05,'#fff')}],
  // 29.67 your real superpower is sweat
  [31.76,(t,a,b)=>{SG(t,a,b,1,'gold',CHEER(t,{expr:'excited'}));sweatBig(W*0.66,H*0.3,1.4,t);g.save();g.translate(W*0.3,H*0.52);g.rotate(0.1*Math.sin(t*3));raindrop2D(0,0,1.6*pop(t,a+0.8),'rgba(127,232,255,0.95)');g.restore();if(t>a+1.3)bigWord('SWEAT!',W*0.3,H*0.16,160,t,a+1.3,CYAN);else bigWord('REAL SUPERPOWER',W*0.42,H*0.13,100,t,a+0.1,YEL)}],
  // 31.76 gross.
  [32.8,(t,a,b)=>{SG(t,a,b,0,'lime',P(t,'confused',{mouth:'teeth',teethGap:0.3,headRoll:0.2,armL:[0.9,0.6],armR:[0.9,-0.6],bendL:1.9,bendR:1.9}),zoomPunch(t,a+0.1,0.08));comic('GROSS.',W*0.5,H*0.16,150,t,a+0.05,{life:1.1,fill:GREEN,rot:0.06})}],
  // 32.80 but awesome.
  [TT,(t,a,b)=>{SG(t,a,b,0,'hero',CHEER(t,{expr:'excited'}));confetti(t,a+0.1,80);sweatBig(W*0.6,H*0.3,1.2,t);comic('AWESOME!',W*0.5,H*0.16,170,t,a+0.25,{life:3,fill:YEL,rot:-0.05})}],
  ]);
  supEnd(tg)};
