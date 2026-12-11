// ===== Chapter 3: money (global 87.557 - 119.523) =====
const T0=87.557,TT=31.966;
const OUT3=()=>guy.outfit({snapback:1,chain:1});
function bank2D(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#E8E8EE';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-170,-60);g.lineTo(0,-150);g.lineTo(170,-60);g.closePath();g.fill();g.stroke();
  for(let i=0;i<4;i++){rr(-140+i*84,-50,40,170,6);g.fill();g.stroke()}rr(-180,120,360,40,6);g.fill();g.stroke();txt('BANK',0,-82,40,{fill:'#111',stroke:0});g.restore()}
function appTile(x,y,s,col,lab,dead,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=dead?'#555':col;g.strokeStyle='#111';g.lineWidth=8;rr(-90,-90,180,180,40);g.fill();g.stroke();txt('$',0,-8,90,{fill:'#fff',sw:12});txt(lab,0,130,34,{fill:'#fff',sw:8});g.restore();if(dead)cross(x,y,1.8*s)}
function clock2D(x,y,R,h){R=Math.max(R,30);g.save();g.translate(x,y);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();for(let i=0;i<12;i++){g.save();g.rotate(i*PI/6);g.fillStyle='#111';g.fillRect(-4,-R+10,8,18);g.restore()}
  g.fillStyle='rgba(255,74,74,0.35)';g.beginPath();g.moveTo(0,0);g.arc(0,0,R-14,-PI/2,-PI/2+h/12*PI*2);g.closePath();g.fill();
  g.strokeStyle='#111';g.lineCap='round';g.lineWidth=12;g.save();g.rotate(h/12*PI*2);g.beginPath();g.moveTo(0,0);g.lineTo(0,-R*0.5);g.stroke();g.restore();g.lineWidth=7;g.save();g.rotate(h*PI*2);g.beginPath();g.moveTo(0,0);g.lineTo(0,-R*0.8);g.stroke();g.restore();g.restore()}
function appBlob(x,y,s,col,t,gone){const a=1-gone;if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s*(1-gone*0.5),s*(1-gone*0.5));g.rotate(gone*2);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=8;rr(-90,-90,180,180,44);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,0.9)';g.beginPath();g.arc(0,0,40,0,7);g.fill();g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT3();
  runShots(t,[
  [2.06,(t,a,b)=>{stageGuy(0,0,'money',P(t,'smug',{armL:[1.5,1.2],armR:[1.5,-1.2],bendL:1.9,bendR:1.9,curlL:1,curlR:1}),[0,0.35,5.2],[0,0.3,0]);nIntro(t,3)}],
  // 2.06 part three: money. tap your card.
  [4.1,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'money',P(t,'happy',{armR:[1.3,-0.3],bendR:1.0,curlR:0.4}),[0,0.4,4.9],[0.4,0.3,0]);pill('PART 3: NO MONEY',W*0.5,H*0.09,56,NCOL[3],'#111',t,a,b);terminal2D(W*0.24,H*0.55,0.9,t,t<a+1.3?'TAP':'...','#fff');
    const k=easeOut(seg(t,a+1.2,a+1.8));card2D(lerp(W*0.5,W*0.27,k),lerp(H*0.75,H*0.42,k),0.8,-0.2*k);if(t>a+1.8)comic('BEEP',W*0.38,H*0.3,70,t,a+1.8,{life:0.4,fill:'#fff'})}],
  // 4.10 declined
  [4.85,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'red',SHOCK(t,{expr:'shocked'}),[0,0.4,4.6],[0.4,0.3,0],zoomPunch(t,a,0.1));const [sx,sy]=shake(t,a,14,0.4);terminal2D(W*0.24+sx,H*0.55+sy,0.9,t,'DECLINED',RED);stamp('DECLINED',W*0.5,H*0.18,120,RED,t,a+0.05)}],
  // 4.85 card machines need the network to talk to your bank
  [7.35,(t,a,b)=>{clear3d();setBG('blue');terminal2D(W*0.18,H*0.52,0.85,t,'...','#fff');bank2D(W*0.82,H*0.52,1.3);beam2D(W*0.27,H*0.45,W*0.7,H*0.45,t);wifi2D(W*0.5,H*0.34,0.9,3,CYAN,t>a+1.3,t);if(t>a+1.3){cross(W*0.5,H*0.58,2.4*pop(t,a+1.3))}
    bigWord('CARD → BANK',W*0.5,H*0.12,100,t,a+0.05,'#fff');if(t>a+1.4)bigWord('NEEDS THE NETWORK',W*0.5,H*0.8,80,t,a+1.4,YEL)}],
  // 7.35 so do banking apps
  [8.55,(t,a,b)=>{clear3d();setBG('purple');bigPhone(W*0.32,H*0.5,0.85,-0.05,()=>{g.fillStyle='#F2F3F8';g.fillRect(-150,-280,300,560);appTile(0,-60,0.9,'#3FA8FF','BANK',0,t)});errorWin(W*0.66,H*0.5,1.0,'BANK APP','CONNECTION FAILED',t,a+0.3);bigWord('BANKING APPS',W*0.62,H*0.16,96,t,a+0.05,'#fff')}],
  // 8.55 so does every payment app
  [10.18,(t,a,b)=>{clear3d();setBG('teal');const C=['#5BE37A','#FF8A3D','#B07CFF','#FF3DA6','#3FF0FF','#FFD23F'];for(let i=0;i<6;i++){const x=W*(0.2+(i%3)*0.3),y=H*(0.38+Math.floor(i/3)*0.34);appTile(x,y,0.85*pop(t,a+i*0.05),C[i],'PAY',t>a+0.4+i*0.15,t)}bigWord('EVERY PAYMENT APP',W*0.46,H*0.12,84,t,a+0.05,'#fff')}],
  // 10.18 suddenly the only money that works is the paper kind
  [13.59,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'money',P(t,'smug',{armR:[1.3,-0.3],bendR:1.2,curlR:0.5}),[0,0.4,lerp(5.0,4.5,seg(t,a,b))],[0.4,0.3,0]);for(let i=0;i<5;i++)bill2D(W*0.26+(i-2)*60,H*0.5-Math.abs(i-2)*16,1.1*pop(t,a+1.2+i*0.07),(i-2)*0.22);
    billRain(t,a+1.4,24,2);bigWord('CASH ONLY!',W*0.27,H*0.16,120,t,a+1.4,GREEN);comic('CHA-CHING',W*0.62,H*0.18,80,t,a+1.6,{life:0.7,fill:YEL})}],
  // 13.59 everyone runs to the atm
  [15.12,(t,a,b)=>{CW.crowd(true,t,'run',1.6);putGuy(CW.S,lerp(-1,2,seg(t,a,b)),0,-1.2,PI/2);guy.pose({...run(t),...guy.life(t),expr:'excited'});const k=seg(t,a,b);CW.shot([lerp(-2,2,k),2.6,6.5],[lerp(-1,2,k),1.2,-2]);speedLines(t,0.4);bigWord('TO THE ATM!',W*0.5,H*0.14,110,t,a+0.05,YEL)}],
  // 15.12 but most atms need the network too
  [17.19,(t,a,b)=>{const S=stageGuy(-1.2,0.35,'void',SAD(t,{expr:'sad'}),[0,0.4,lerp(5.0,4.6,seg(t,a,b))],[-0.4,0.3,0]);atm2D(W*0.7,H*0.52,0.95,t,'OFFLINE');comic('BZZT',W*0.86,H*0.25,70,t,a+0.3,{life:0.5,fill:RED})}],
  // 17.19 this kind of chaos has happened before
  [19.29,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'gold',P(t,'thinking',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.35,0.2],bendL:0.9}),[0,0.4,4.9],[0.4,0.3,0]);tint('#704214',0.25);calendar2D(W*0.27,H*0.5,1.2*pop(t,a+0.1),"'21",Math.sin(t*20)*0.05,0,'FLASHBACK');pill('IT HAPPENED BEFORE',W*0.5,H*0.12,56,YEL,'#111',t,a,b)}],
  // 19.29 in 2021, facebook, instagram and whatsapp vanished for about six hours
  [24.46,(t,a,b)=>{clear3d();setBG('neon');const labs=['FACEBOOK','INSTAGRAM','WHATSAPP'],cols=['#3F6FD8','#E0457B','#3FBF6A'],ds=[1.75,2.39,3.27];
    labs.forEach((l,i)=>{const x=W*(0.22+i*0.18),gone=seg(t,a+3.9+i*0.1,a+4.4+i*0.1);if(t>a+ds[i]){appBlob(x,H*0.48,0.95*pop(t,a+ds[i]),cols[i],t,gone);if(gone<0.5)txt(l,x,H*0.66,34,{fill:'#fff',sw:8})}});
    clock2D(W*0.8,H*0.48,180,clamp((t-a-3.9)/1.2)*6);bigWord('2021',W*0.42,H*0.14,120,t,a+0.05,'#fff');if(t>a+4.5)bigWord('6 HOURS',W*0.74,H*0.8,80,t,a+4.5,RED);if(t>a+3.9)comic('POOF!',W*0.4,H*0.8,90,t,a+3.9,{life:0.7,fill:YEL})}],
  // 24.46 reports said some workers couldn't get into their buildings, badges stopped working
  [29.6,(t,a,b)=>{const lk=t>a+3.0;stageGuy(-1.3,0.4,'blue',lk?ANGRY(t,{expr:'angry'}):P(t,'determined',{armR:[1.3,-0.3],bendR:0.5,curlR:0.4}),[0,0.4,5.0],[-0.4,0.3,0]);door2D(W*0.66,H*0.52,0.9,t,1);badge2D(W*0.8,H*0.47,0.6,0.15*Math.sin(t*3));
    if(t>a+3.0){stamp('ACCESS DENIED',W*0.5,H*0.18,90,RED,t,a+3.0);comic('BZZT!',W*0.84,H*0.32,80,t,a+3.0,{life:0.5,fill:RED});comic('BZZT!',W*0.84,H*0.32,80,t,a+3.8,{life:0.5,fill:RED})}else bigWord('THEY GOT LOCKED OUT',W*0.5,H*0.14,90,t,a+0.1,'#fff');chatBubble(W*0.3,H*0.3,0.9*pop(t,a+3.3),'UHH...','#fff','#111',1)}],
  // 29.60 six hours
  [30.68,(t,a,b)=>{clear3d();setBG('neon');clock2D(W*0.5,H*0.5,190*pop(t,a),6);bigWord('6 HOURS',W*0.5,H*0.14,130,t,a+0.05,'#fff')}],
  // 30.68 we have a whole week
  [TT,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'red',SHOCK(t,{expr:'shocked'}),[0,0.4,4.6],[0.4,0.3,0],zoomPunch(t,a,0.12));for(let i=0;i<7;i++)calendar2D(W*(0.08+i*0.07),H*0.55+10*Math.sin(t*5+i),0.38*pop(t,a+i*0.05),i+1);bigWord('7 DAYS?!',W*0.3,H*0.2,130,t,a+0.1,YEL);whip(t,b-0.22)}],
  ]);
  vignette();hudN(tg);cap16(tg)};
