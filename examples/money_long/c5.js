// ===== Chapter 5: the gold king (global 138.185 - 166.963) =====
const T0=138.185,TT=28.778;
const OUT5=()=>guy.outfit({snapforward:1,capColor:0xFFC93C});
function desert(t,camels=1,off=0){clear3d();setBG('desert');sun2D(W*0.85,H*0.18,80,t);g.save();g.fillStyle='#E9B872';g.beginPath();g.moveTo(0,H*0.72);for(let x=0;x<=W;x+=40)g.lineTo(x,H*0.72+20*Math.sin(x*0.004+1));g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.fill();g.restore();
  if(camels)for(let i=0;i<4;i++){const x=((t*110+i*520+off)%(W+700))-350;camel2D(x,H*0.6,1.5,t+i)}}
const GCHART=[0.92,0.92,0.92,0.9,0.72,0.72,0.73,0.75,0.77,0.79,0.81,0.83,0.85,0.87,0.89,0.9,0.92];
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT5();
  runShots(t,[
  [2.05,(t,a,b)=>{desert(t);pyramid2D(W*0.2,H*0.62,0.8,'#D9A05B');mIntro(t,5,'THE GOLD KING',MCOL[5])}],
  // part five: the gold king
  [4.1,(t,a,b)=>{clear3d();setBG('gold');crown2D(W*0.5,H*0.46,lerp(0.5,2.6,easeOut(seg(t,a,a+0.6))),0.08*Math.sin(t*3));coinRain(t,a,30,2.1);pill('PART 5: THE GOLD KING',W*0.5,H*0.1,60,MCOL[5],'#111',t,a,b)}],
  // 4.13 yes
  [4.75,(t,a,b)=>{const S=stageGuy(0,0,'gold',P(t,'determined',{headPitch:0.2*Math.sin((t-a)*14),armL:[0.4,0.3],armR:[0.4,-0.3],bendL:1.2,bendR:1.2,curlL:1,curlR:1}),[0,0.35,4.4],[0,0.3,0],zoomPunch(t,a,0.1));bigWord('YES.',W*0.25,H*0.3,180,t,a+0.02,'#fff')}],
  // 4.79 seven hundred years ago
  [6.2,(t,a,b)=>{clear3d();setBG('linear-gradient(#6A5338,#2A1E12)');const y=Math.round(lerp(2026,1324,easeOut(seg(t,a,a+1.2))));txt(String(y),W*0.5,H*0.45,260,{fill:'#FFD27F',sw:30});bigWord('700 YEARS AGO',W*0.5,H*0.16,100,t,a+0.1,'#fff');for(let i=0;i<6;i++){g.save();g.globalAlpha=0.15;g.fillStyle='#000';g.fillRect(hash(i+Math.floor(t*12))*W,0,3,H);g.restore()}}],
  // 6.23 Mansa Musa, the king of Mali
  [8.3,(t,a,b)=>{desert(t,0);const p=pop(t,a);g.save();g.translate(W*0.5,H*0.46);g.scale(p,p);panel(0,0,980,380,'rgba(40,20,0,0.88)','#FFC93C',36);crown2D(0,-110,1.1,0.05*Math.sin(t*3));txt('MANSA MUSA',0,30,110,{fill:'#FFC93C',stroke:0});txt('KING OF MALI · 1300s',0,120,44,{fill:'#fff',stroke:0});g.restore();for(let i=0;i<10;i++)sparkle(W*(0.2+hash(i)*0.6),H*(0.2+hash(i*3)*0.6),0.7,Math.sin(t*5+i))}],
  // 8.31 traveled through Cairo carrying tons of gold
  [11.0,(t,a,b)=>{desert(t,1,0);pyramid2D(W*0.86,H*0.6,0.9,'#D9A05B');pyramid2D(W*0.72,H*0.64,0.6,'#E0AC66');pill('CAIRO',W*0.8,H*0.36,56,'#fff','#111',t,a+0.2,b);bigWord('TONS OF GOLD',W*0.35,H*0.18,110,t,a+1.8,'#FFC93C');goldBar2D(W*0.12,H*0.4,1.0*pop(t,a+1.9),0.2);goldBar2D(W*0.2,H*0.44,0.9*pop(t,a+2.0),-0.1)}],
  // 11.00 he handed it out everywhere he went
  [13.1,(t,a,b)=>{clear3d();setBG(BGS.desert);for(let i=0;i<60;i++){const px=W*0.05+hash(i*1.7)*W*0.9,py=H*0.55+hash(i*2.3)*H*0.3,j=Math.max(0,Math.sin(t*9+i))*16;personDot(px,py-j,1.5,'#'+PEEPC[i%8].toString(16).padStart(6,'0'),'#'+SKINS[i%5].toString(16).padStart(6,'0'))}coinRain(t,a,40,2.2);crown2D(W*0.5,H*0.22,1.0,0.1*Math.sin(t*4));comic('FREE GOLD!',W*0.8,H*0.35,80,t,a+0.4,{life:1.4,fill:'#FFC93C'})}],
  // 13.13 sounds generous
  [14.0,(t,a,b)=>{const S=stageGuy(0.9,-0.25,'pink',P(t,'happy',{armL:[1.3,0.6],armR:[1.3,-0.6],bendL:1.6,bendR:1.6,curlL:0.5,curlR:0.5}),[0,0.35,4.6],[0.3,0.3,0]);heart(W*0.28,H*0.45+10*Math.sin(t*6),2.2*pop(t,a));bigWord('SO GENEROUS!',W*0.3,H*0.16,100,t,a+0.05,'#fff')}],
  // 14.03 but suddenly gold was everywhere, so it was worth less
  [17.35,(t,a,b)=>{clear3d();setBG('orange');const n=Math.floor(lerp(2,40,easeOut(seg(t,a,a+2.0))));for(let i=0;i<n;i++){const row=Math.floor(i/10);goldBar2D(W*0.12+(i%10)*72+row*20,H*0.78-row*44,0.9,0)}
    const v=Math.round(lerp(100,80,easeOut(seg(t,a+1.8,b))));panel(W*0.74,H*0.42,600,260,'rgba(20,8,0,0.9)','#FFC93C',30);txt('VALUE',W*0.74,H*0.34,44,{fill:'#fff',stroke:0});txt(v+'%',W*0.74,H*0.46,110,{fill:v>95?'#5BE37A':'#FF4A4A',stroke:0});if(t>a+1.8)arrow(W*0.92,H*0.3,W*0.92,H*0.55,'#FF4A4A',18);
    bigWord('GOLD EVERYWHERE',W*0.4,H*0.12,96,t,a+0.05,'#FFC93C')}],
  // 17.39 the value of gold in Cairo crashed by about twenty percent
  [21.0,(t,a,b)=>{clear3d();setBG('blue');lineChart(W*0.18,H*0.3,W*0.5,H*0.42,lerp(0.18,0.3,easeOut(seg(t,a,a+2.0))),GCHART,'#FFC93C',[[0,'1324'],[4,'CRASH']]);const [sx,sy]=shake(t,a+1.8,14,0.4);bigWord('−20%',W*0.82+sx,H*0.45+sy,200,t,a+1.8,'#FF4A4A');txt('GOLD IN CAIRO',W*0.43,H*0.14,70,{fill:'#fff',sw:14})}],
  // 21.00 it took around twelve years to recover
  [23.3,(t,a,b)=>{clear3d();setBG('blue');lineChart(W*0.18,H*0.3,W*0.5,H*0.42,lerp(0.3,1,easeOut(seg(t,a,b))),GCHART,'#FFC93C',[[0,'1324'],[16,'+12 YRS']]);const yrs=Math.round(lerp(0,12,easeOut(seg(t,a,b))));calendar2D(W*0.84,H*0.5,0.9,yrs,0,0,'YEARS');txt('GOLD IN CAIRO',W*0.43,H*0.14,70,{fill:'#fff',sw:14})}],
  // 23.31 one guy. one trip. twelve years.
  [26.15,(t,a,b)=>{clear3d();setBG('gold');const items=[[0,'ONE GUY',()=>crown2D(0,0,1.3,0)],[0.96,'ONE TRIP',()=>camel2D(-20,10,0.8,t)],[1.7,'12 YEARS',()=>txt('12',0,0,170,{fill:'#FF4A4A',sw:24})]];
    items.forEach(([d,l,f],i)=>{const p=pop(t,a+d);if(p<=0)return;g.save();g.translate(W*(0.2+i*0.3),H*0.48);g.scale(p,p);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;rr(-230,-200,460,400,30);g.fill();g.stroke();f();txt(l,0,150,56,{fill:'#111',stroke:0});g.restore()})}],
  // 26.17 now imagine eight billion Mansa Musas
  [TT,(t,a,b)=>{PLN.people(0.5,t,'hop');PLN.guyTop(0.25);guy.pose(P(t,'shocked',{...SHOCK(t)}));PLN.pl.rotation.y=t*0.4;const k=ease(seg(t,a,b));PLN.shot(mix([0.6,6+1.8,6],[0,8,22],k),mix([0,7,0],[0,4,0],k),'gold');coinRain(t,a,50,3);bigWord('× 8 BILLION',W*0.5,H*0.14,140,t,a+0.8,'#FFC93C');flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudM(tg);cap16(tg)};
