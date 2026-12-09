// ===== Chapter 4: prices explode (global 107.729 - 138.185) =====
const T0=107.729,TT=30.456;
const OUT4=()=>guy.outfit({bandana:1});
function balloon2D(x,y,R,lab,t){g.save();g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.moveTo(x,y+R);g.quadraticCurveTo(x+20,y+R+80,x,y+R+160);g.stroke();g.fillStyle='#FF4A4A';g.lineWidth=9;g.beginPath();g.ellipse(x,y,R*0.9,R,0,0,7);g.fill();g.stroke();
  g.fillStyle='rgba(255,255,255,0.45)';g.beginPath();g.ellipse(x-R*0.35,y-R*0.4,R*0.15,R*0.25,-0.4,0,7);g.fill();txt(lab,x,y,R*0.7,{fill:'#fff',sw:R*0.1});g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT4();
  runShots(t,[
  [2.05,(t,a,b)=>{const S=stageGuy(1.2,-0.3,'red',P(t,'panic',{...SHOCK(t)}),[0,0.4,5.0],[0.4,0.3,0]);for(let i=0;i<5;i++)priceTag(W*(0.12+i*0.09),H*(0.9-((t*0.5+i*0.2)%1)*0.9),0.8,'$'+(10*2**i),YEL,-0.2+i*0.1);mIntro(t,4,'PRICES EXPLODE',MCOL[4])}],
  // part four: prices explode
  [4.25,(t,a,b)=>{const S=stageGuy(1.2,-0.3,'red',P(t,'shocked',{...SHOCK(t)}),[0,0.4,lerp(5.4,4.6,seg(t,a,b))],[0.4,0.3,0],zoomPunch(t,a+1.3,0.1));for(let i=0;i<7;i++){const p=((t-a)*0.7+i/7)%1;priceTag(W*(0.08+i*0.07),H*(1.0-p*1.1),0.7+p*0.4,'$'+Math.round(10*Math.pow(3,p*6+i*0.2)).toLocaleString('en-US'),[YEL,ORG,PINK][i%3],-0.1)}
    pill('PART 4: PRICES EXPLODE',W*0.5,H*0.1,60,MCOL[4],'#fff',t,a,b);comic('KABOOM!',W*0.3,H*0.4,110,t,a+1.3,{life:0.8,fill:ORG})}],
  // 4.28 too much money chasing too little stuff
  [6.6,(t,a,b)=>{clear3d();setBG('money');const x0=(t-a)*420;for(let i=0;i<14;i++){const bx=-300+x0+(i%7)*-150+((i/7)|0)*-70,by=H*(0.45+((i/7)|0)*0.2)+Math.abs(Math.sin(t*9+i))*-30;bill2D(bx+W*0.5,by,0.8,0.15*Math.sin(t*9+i))}
    const px=W*0.62+x0*1.05;g.save();g.fillStyle='#FF8A3D';g.strokeStyle='#111';g.lineWidth=8;const bj=Math.abs(Math.sin(t*10))*-30;rr(px-60,H*0.52-60+bj,120,120,12);g.fill();g.stroke();txt('STUFF',px,H*0.52+bj,30,{fill:'#111',stroke:0});g.restore();
    bigWord('TOO MUCH MONEY',W*0.3,H*0.14,90,t,a+0.02,GREEN);bigWord('TOO LITTLE STUFF',W*0.68,H*0.74,80,t,a+1.0,ORG)}],
  // 6.64 that's inflation
  [7.65,(t,a,b)=>{clear3d();setBG('purple');const R=lerp(60,260,easeOut(seg(t,a,b)));balloon2D(W*0.5,H*0.42,R,'$',t);bigWord('INFLATION',W*0.5,H*0.12,140,t,a+0.05,'#fff');comic('FWOOSH',W*0.82,H*0.62,70,t,a+0.3,{life:0.8,fill:CYAN})}],
  // 7.68 the burger that cost ten dollars
  [9.25,(t,a,b)=>{const S=stageGuy(1.3,-0.35,'orange',P(t,'happy',{armR:[1.4,-0.5],bendR:0.4,curlR:0}),[0,0.4,4.8],[0.4,0.3,0]);burger2D(W*0.3,H*0.55,1.5*pop(t,a),0);priceTag(W*0.3,H*0.22,1.3*pop(t,a+0.4),'$10',YEL)}],
  // 9.28 costs a hundred / then a thousand / then ten thousand
  [12.45,(t,a,b)=>{const st=t<a+1.0?0:t<a+2.08?1:2;const vals=['$100','$1,000','$10,000'],cols=[ORG,PINK,RED],t0s=[a,a+1.0,a+2.08];const S=stageGuy(1.3,-0.35,'red',st<2?P(t,st?'scared':'shocked',SHOCK(t)):P(t,'panic',{...ANGRY(t)}),[0,0.4,lerp(4.8,4.0,seg(t,a,b))],[0.4,0.3,0],zoomPunch(t,t0s[st],0.12));
    const [sx,sy]=shake(t,t0s[st],14,0.35);burger2D(W*0.3+sx,H*0.58+sy,1.5+0.15*st,0);priceTag(W*0.3+sx,H*0.24+sy,1.3+0.25*st,vals[st],cols[st]);comic(['×10','×100','×1000'][st],W*0.6,H*0.18,90,t,t0s[st]+0.05,{life:0.8,fill:'#fff'})}],
  // 12.52 this has really happened
  [13.8,(t,a,b)=>{clear3d();setBG('linear-gradient(#5A4632,#2A1E12)');stamp('TRUE STORY',W*0.5,H*0.45,150,'#FFD27F',t,a+0.05);for(let i=0;i<6;i++){g.save();g.globalAlpha=0.15;g.fillStyle='#000';g.fillRect(hash(i+Math.floor(t*12))*W,0,3,H);g.restore()}}],
  // 13.83 in Hungary in 1946
  [15.85,(t,a,b)=>{clear3d();setBG('linear-gradient(#6A5338,#2A1E12)');const pk=pop(t,a);g.save();g.translate(W*0.3,H*0.5);g.scale(pk,pk);g.rotate(-0.05);g.fillStyle='#F4E7C8';g.strokeStyle='#111';g.lineWidth=10;rr(-230,-170,460,340,16);g.fill();g.stroke();txt('THE NEWS',0,-110,40,{fill:'#5A4632',stroke:0});txt('1946',0,10,150,{fill:'#2A1E12',stroke:0});txt('PRICES DOUBLE AGAIN!',0,120,30,{fill:'#8E1B2E',stroke:0});g.restore();pill('HUNGARY',W*0.68,H*0.36,80,'#FFD27F','#111',t,a+0.3,b);pill('1946',W*0.68,H*0.58,80,'#fff','#111',t,a+1.0,b)}],
  // 15.87 prices doubled about every fifteen hours
  [18.5,(t,a,b)=>{clear3d();setBG('red');const h=(t-a)*20;stopwatch(W*0.24,H*0.5,150,h);txt(Math.floor(h)%24+' H',W*0.24,H*0.82,60,{fill:'#fff',sw:12});const n=Math.floor(h/15);
    for(let i=0;i<=Math.min(n,4);i++){const p=pop(t,a+i*0.75);priceTag(W*0.62,H*(0.78-i*0.15),0.9*p,'$'+(10*2**i),[YEL,ORG,PINK,RED,'#fff'][i],-0.05)}bigWord('×2 EVERY 15 HOURS',W*0.42,H*0.1,80,t,a+0.1,YEL)}],
  // 18.56 you'd get paid in the morning and run to the store before lunch
  [21.6,(t,a,b)=>{const C=scene('city');C.mood('sunset');C.cop.c.visible=false;C.car.c.position.set(30,0,1.6);const k=seg(t,a,b);putGuy(C.S,lerp(-4,3,k),0,1.2,PI/2);guy.pose({...run(t),...guy.life(t),expr:'panic',armR:[1.6,-0.3],bendR:0.6,curlR:1});C.shot([lerp(-3.5,3,k),1.9,7.0],[lerp(-3.8,3,k),1.4,0]);speedLines(t,0.3);
    sun2D(lerp(W*0.15,W*0.85,k),H*0.15,60,t);txt(['8 AM','9 AM','10 AM','11 AM','11:59'][Math.min(4,Math.floor(k*5))],W*0.5,H*0.1,70,{fill:'#fff',sw:14});stack2D(W*0.12,H*0.82,0.6,4);comic('BEFORE LUNCH!',W*0.75,H*0.3,80,t,a+1.6,{life:1.4,fill:YEL})}],
  // 21.65 Zimbabwe printed a one hundred trillion dollar note
  [24.8,(t,a,b)=>{clear3d();setBG('purple');const k=easeOut(seg(t,a,a+0.7));note2D(W*0.5,H*0.48,lerp(0.4,1.9,k),'100,000,000,000,000','ONE HUNDRED TRILLION DOLLARS',lerp(-1.2,-0.04,k));bigWord('ZIMBABWE',W*0.5,H*0.12,110,t,a+0.1,YEL);sparkle(W*0.2,H*0.3,1.2,Math.sin(t*5))}],
  // 24.86 within weeks it was worth almost nothing
  [27.25,(t,a,b)=>{const S=stageGuy(1.3,-0.35,'blue',SAD(t,{...guy.life(t),expr:'sad'}),[0,0.4,4.8],[0.4,0.3,0]);const k=easeOut(seg(t,a+0.3,a+1.8));note2D(W*0.3,lerp(H*0.42,H*0.7,k),lerp(0.9,0.25,k),'100,000,000,000,000','',lerp(0,0.6,k));calendar2D(W*0.12,H*0.25,0.5,Math.min(8,1+Math.floor((t-a)*3)),0,0,'WEEK');stamp('≈ WORTHLESS',W*0.35,H*0.18,90,'#FF4A4A',t,a+1.5);comic('womp womp',W*0.65,H*0.75,60,t,a+1.8,{life:0.6,fill:'#BFE6FF'})}],
  // 27.30 but wait
  [27.8,(t,a,b)=>{clear3d();setBG('#111');const [sx,sy]=shake(t,a,14,0.4);bigWord('BUT WAIT...',W/2+sx,H*0.48+sy,190,t,a+0.02,'#FF4A4A')}],
  // 27.83 has free money ever wrecked a place without a printer?
  [TT,(t,a,b)=>{const S=stageGuy(1.3,-0.35,'gold',P(t,'confused',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.9,0.6],bendL:1.9}),[0,0.4,lerp(5.0,4.4,seg(t,a,b))],[0.4,0.3,0]);printer2D(W*0.22,H*0.5,0.8,t,0);cross(W*0.22,H*0.5,2.2);crown2D(W*0.45,H*0.36,1.1*pop(t,a+1.0),0.1*Math.sin(t*3));coinRain(t,a+1.0,16,2);bigWord('NO PRINTER?',W*0.3,H*0.14,100,t,a+0.6,'#fff');flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudM(tg);cap16(tg)};
