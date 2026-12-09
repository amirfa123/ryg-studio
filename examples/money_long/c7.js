// ===== Chapter 7: when free money works (global 196.229 - 224.716) =====
const T0=196.229,TT=28.487;
const OUT7=()=>guy.outfit({snapforward:1,capColor:0x5BE37A});
function village(t){clear3d();setBG('day');sun2D(W*0.88,H*0.16,70,t);g.save();g.fillStyle='#7ACB52';g.fillRect(0,H*0.7,W,H*0.3);g.restore();for(let i=0;i<3;i++)shop2D(W*(0.2+i*0.3),H*0.52,1.4,0,t+i)}
function hiredBubble(x,y,s,t,t0){const p=pop(t,t0);if(p<=0)return;g.save();g.translate(x,y);g.scale(s*p,s*p);g.fillStyle='#5BE37A';g.strokeStyle='#111';g.lineWidth=6;rr(-90,-40,180,70,20);g.fill();g.stroke();txt('HIRED!',0,-4,34,{fill:'#111',stroke:0});g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT7();
  runShots(t,[
  [2.05,(t,a,b)=>{village(t);cow2D(W*((0.1+t*0.05)%1),H*0.8,0.7,t);mIntro(t,7,'WHEN IT WORKS',MCOL[7])}],
  // part seven: when free money works
  [4.3,(t,a,b)=>{const S=stageGuy(0.9,-0.25,'day',CHEER(t,{...guy.life(t),expr:'excited'}),[0,0.4,lerp(5.2,4.6,seg(t,a,b))],[0.3,0.3,0]);sun2D(W*0.2,H*0.35,90,t);pill('PART 7: WHEN FREE MONEY WORKS',W*0.5,H*0.1,56,MCOL[7],'#111',t,a,b);check(W*0.2,H*0.72,1.6*pop(t,a+0.5))}],
  // 4.36 in Kenya
  [5.2,(t,a,b)=>{village(t);pill('KENYA',W*0.5,H*0.2,110,'#fff','#111',t,a,b+1);pill('REAL STUDY',W*0.5,H*0.34,50,GREEN,'#111',t,a+0.3,b+1)}],
  // 5.24 researchers gave about a thousand dollars
  [7.2,(t,a,b)=>{clear3d();setBG('cash');stack2D(W*0.3,H*0.58,2.0*pop(t,a),8,-0.05);const v=Math.round(lerp(0,1000,easeOut(seg(t,a+0.2,a+1.4))));numPanel(W*0.66,H*0.45,'~'+moneyStr(v),'PER FAMILY',GREEN,620);bigWord('FREE CASH',W*0.5,H*0.12,110,t,a+0.1,'#fff')}],
  // 7.24 to over ten thousand families
  [9.25,(t,a,b)=>{clear3d();setBG('teal');const n=Math.floor(lerp(0,120,easeOut(seg(t,a,a+1.6))));for(let i=0;i<120;i++){if(i>=n)break;const cx=W*0.1+(i%20)*W*0.042,cy=H*0.32+Math.floor(i/20)*H*0.085;g.save();g.translate(cx,cy);g.scale(1.6,1.6);g.fillStyle='#FFE9C2';g.strokeStyle='#111';g.lineWidth=3;g.fillRect(-16,-6,32,24);g.strokeRect(-16,-6,32,24);g.fillStyle='#FF4A4A';g.beginPath();g.moveTo(-20,-4);g.lineTo(0,-22);g.lineTo(20,-4);g.closePath();g.fill();g.stroke();g.restore()}
    txt(Math.round(lerp(0,10500,easeOut(seg(t,a,a+1.6)))).toLocaleString('en-US')+'+ FAMILIES',W*0.5,H*0.16,90,{fill:YEL,sw:16})}],
  // 9.30 prices barely moved
  [10.6,(t,a,b)=>{clear3d();setBG('blue');priceTag(W*0.35,H*0.48,1.8,'$10',YEL,-0.05+0.01*Math.sin(t*20));check(W*0.66,H*0.48,2.6*pop(t,a+0.6));bigWord('PRICES: BARELY MOVED',W*0.5,H*0.14,90,t,a+0.05,'#fff')}],
  // 10.65 the local economy grew by about two and a half times the money given
  [14.45,(t,a,b)=>{const S=stageGuy(-1.6,0.3,'day',P(t,'excited',{armL:[2.4,0.3],armR:[1.3,-0.6],bendL:0.4,bendR:1.4,curlL:0}),[0,0.4,5.4],[-0.3,0.3,0]);const k=easeOut(seg(t,a+0.5,a+2.4));panel(W*0.64,H*0.48,760,600,'rgba(10,12,30,0.9)',GREEN,30);
    for(const [i,v,c,l] of [[0,1,CYAN,'GIVEN'],[1,2.5*k,GREEN,'ECONOMY GREW']]){const x=W*0.64+(i?170:-170),hh=170*Math.max(v,0.02);g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=8;rr(x-90,H*0.7-hh,180,hh,12);g.fill();g.stroke();txt(l,x,H*0.7+36,34,{fill:'#fff',stroke:0});txt('$'+(i?(2.5*k).toFixed(1):'1'),x,H*0.7-hh-34,50,{fill:c,sw:10})}
    bigWord('× 2.5',W*0.64,H*0.14,130,t,a+2.4,GREEN)}],
  // 14.52 why?
  [14.9,(t,a,b)=>{const S=stageGuy(0,0,'purple',P(t,'confused',SHRUG(t)),[0,0.35,4.2],[0,0.3,0],zoomPunch(t,a,0.12));bigWord('WHY?',W*0.5,H*0.18,180,t,a+0.02,YEL)}],
  // 14.96 people bought cows
  [16.6,(t,a,b)=>{village(t);for(let i=0;i<3;i++)cow2D(W*(0.15+i*0.3)+Math.sin(t*2+i)*20,H*0.78,1.0*pop(t,a+i*0.15),t+i);bigWord('COWS',W*0.5,H*0.14,140,t,a+0.05,'#fff');comic('MOO',W*0.8,H*0.4,80,t,a+0.5,{life:0.8,fill:'#fff'})}],
  // 16.64 tools and shop supplies
  [18.0,(t,a,b)=>{clear3d();setBG('orange');hammer2D(W*0.25,H*0.5,1.6*pop(t,a),-0.4+0.2*Math.sin(t*6));{const p=pop(t,a+0.3);g.save();g.translate(W*0.62,H*0.6);g.scale(p,p);[[-110,0,'#FF4A4A'],[110,0,'#3FA8FF'],[0,-150,'#FFD23F']].forEach(([x,y,c])=>{g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=8;rr(x-100,y-70,200,140,10);g.fill();g.stroke();g.beginPath();g.moveTo(x-100,y-20);g.lineTo(x+100,y-20);g.stroke()});g.restore()}bigWord('TOOLS',W*0.25,H*0.15,110,t,a+0.02,'#fff');bigWord('SUPPLIES',W*0.6,H*0.15,110,t,a+0.3,YEL)}],
  // 18.04 and made more stuff
  [19.2,(t,a,b)=>{clear3d();setBG('teal');g.save();g.fillStyle='#3A4258';g.strokeStyle='#111';g.lineWidth=8;rr(W*0.05,H*0.62,W*0.9,50,20);g.fill();g.stroke();g.restore();for(let i=0;i<9;i++){const x=((t-a)*500+i*230)%(W+200)-100;g.save();g.fillStyle=['#FF4A4A','#3FA8FF','#FFD23F','#5BE37A','#FF8A3D'][i%5];g.strokeStyle='#111';g.lineWidth=6;rr(x-55,H*0.62-110,110,110,10);g.fill();g.stroke();g.restore()}bigWord('MORE STUFF!',W*0.5,H*0.18,130,t,a+0.02,GREEN)}],
  // 19.25 shops opened
  [20.3,(t,a,b)=>{clear3d();setBG('day');g.save();g.fillStyle='#7ACB52';g.fillRect(0,H*0.72,W,H*0.28);g.restore();for(let i=0;i<4;i++){const p=pop(t,a+i*0.15);if(p<=0)continue;g.save();g.translate(W*(0.14+i*0.24),H*0.6);g.scale(p,p);shop2D(0,0,0.85,1,t+i);g.restore()}bigWord('SHOPS OPENED',W*0.5,H*0.12,110,t,a+0.02,'#fff')}],
  // 20.37 neighbors got hired
  [21.25,(t,a,b)=>{clear3d();setBG('pink');for(let i=0;i<6;i++){const cx=W*(0.12+i*0.152);personDot(cx,H*0.62,4,'#'+PEEPC[i%8].toString(16).padStart(6,'0'),'#'+SKINS[i%5].toString(16).padStart(6,'0'));hiredBubble(cx,H*0.36,1.0,t,a+i*0.1)}bigWord('HIRED!',W*0.5,H*0.12,130,t,a+0.02,GREEN)}],
  // 21.30 the money was small enough for the stuff to keep up
  [23.55,(t,a,b)=>{clear3d();setBG('blue');const k=easeOut(seg(t,a,b));panel(W*0.5,H*0.5,760,560,'rgba(10,12,30,0.9)',GREEN,30);for(const [i,c,l] of [[0,GREEN,'MONEY'],[1,ORG,'STUFF']]){const x=W*0.5+(i?140:-140),hh=60+300*k*(i?0.95:1);g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=8;rr(x-90,H*0.72-hh,180,hh,12);g.fill();g.stroke();txt(l,x,H*0.72+36,38,{fill:'#fff',stroke:0})}bigWord('STUFF KEEPS UP',W*0.5,H*0.12,100,t,a+0.3,'#fff')}],
  // 23.63 that's the secret
  [24.65,(t,a,b)=>{const S=stageGuy(0.9,-0.25,'neon',P(t,'smug',{armR:[2.5,-0.2],bendR:0.3,curlR:0.5,armL:[0.4,0.3],bendL:1.0}),[0,0.4,4.2],[0.3,0.4,0],zoomPunch(t,a,0.06));lockIcon(W*0.28,H*0.48,1.6,easeOut(seg(t,a+0.2,a+0.7)));bigWord('THE SECRET',W*0.3,H*0.16,110,t,a+0.05,YEL)}],
  // 24.72 money is just a ticket
  [26.1,(t,a,b)=>{clear3d();setBG('purple');const k=easeOut(seg(t,a,a+0.5));ticket2D(W*0.5,H*0.5,lerp(0.4,2.4,k),lerp(-0.8,-0.06,k),'$');bigWord('JUST A TICKET',W*0.5,H*0.14,110,t,a+0.3,'#fff')}],
  // 26.17 the real treasure is the stuff we make
  [TT,(t,a,b)=>{const S=stageGuy(1.3,-0.35,'gold',P(t,'happy',{armL:[1.3,0.6],armR:[1.3,-0.6],bendL:1.5,bendR:1.5,curlL:0,curlR:0}),[0,0.4,5.0],[0.4,0.3,0]);chest2D(W*0.3,H*0.62,1.4,1,t);const it=[()=>phone2D(0,0,1.4,0.2),()=>burger2D(0,0,0.6),()=>pizza2D(0,0,0.7),()=>car2D(0,0,0,1.5,'#3FF0FF'),()=>cow2D(0,0,0.45,t)];
    it.forEach((f,i)=>{const p=easeOut(seg(t,a+0.3+i*0.25,a+0.9+i*0.25));if(p<=0)return;g.save();g.translate(W*0.3+(i-2)*200*p,H*0.5-250*p+10*Math.sin(t*4+i));g.scale(1.7,1.7);f();g.restore()});bigWord('THE REAL TREASURE',W*0.3,H*0.1,84,t,a+0.1,YEL);flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudM(tg);cap16(tg)};
