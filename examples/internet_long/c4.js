// ===== Chapter 4: getting around (global 119.523 - 153.576) =====
const T0=119.523,TT=34.053;
const OUT4=()=>guy.outfit({beanie:1});
function screenGrid(x,y,cols,rows,k,t){const cw=56,ch=38;for(let i=0;i<cols*rows;i++){const cx=x+(i%cols-cols/2)*(cw+10),cy=y+(Math.floor(i/cols)-rows/2)*(ch+12);const dead=hash(i*1.7)<k;
  g.fillStyle='#22222C';rr(cx-4,cy-4,cw+8,ch+8,6);g.fill();g.fillStyle=dead?'#1F5FD0':'#3FC8FF';g.fillRect(cx,cy,cw,ch);if(dead){g.fillStyle='#fff';g.font='900 18px Inter';g.textAlign='center';g.fillText(':(',cx+cw/2,cy+ch/2+6)}}}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT4();
  runShots(t,[
  [2.06,(t,a,b)=>{stageGuy(0,0,'sky',P(t,'happy',{armR:[1.4,-0.3],bendR:0.3}),[0,0.35,5.2],[0,0.3,0]);nIntro(t,4)}],
  // 2.06 part four: getting around
  [3.69,(t,a,b)=>{const S=stageGuy(1.1,-0.5,'sky',{...walk(t),...guy.life(t),expr:'happy'},[0,0.4,5.0],[0.4,0.3,0]);pill('PART 4: LOST',W*0.5,H*0.09,56,NCOL[4],'#111',t,a,b);const k=seg(t,a,b);planeIcon(lerp(-100,W*0.5,k),lerp(H*0.6,H*0.25,k),1.3);cloud(W*0.2,H*0.3,1.2,0.9)}],
  // 3.69 airports run on computers
  [5.41,(t,a,b)=>{clear3d();setBG('blue');departures(W*0.25,H*0.22,W*0.5,t,0);for(let i=0;i<3;i++){const x=W*(0.82),y=H*(0.3+i*0.2);g.fillStyle='#22222C';rr(x-90,y-55,180,110,10);g.fill();g.fillStyle='#3FC8FF';g.fillRect(x-80,y-45,160,90)}bigWord('AIRPORTS = COMPUTERS',W*0.42,H*0.1,76,t,a+0.05,'#fff')}],
  // 5.41 in 2024, one bad software update
  [8.19,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'neon',P(t,'confused',{armL:[0.9,0.6],bendL:1.9}),[0,0.4,4.9],[0.4,0.3,0]);bigWord('2024',W*0.27,H*0.14,120,t,a+0.05,'#fff');progressBar(W*0.27,H*0.5,560,clamp((t-a-1.2)/1.4),CYAN,'INSTALLING UPDATE...');
    if(t>a+2.4){const [sx,sy]=shake(t,a+2.4,10,0.3);errorWin(W*0.27+sx,H*0.72+sy,0.8,'ERROR','BAD UPDATE!',t,a+2.4)}}],
  // 8.19 crashed about eight and a half million windows computers
  [11.16,(t,a,b)=>{clear3d();setBG('#08122E');const k=easeOut(seg(t,a,a+2.4));screenGrid(W*0.5,H*0.55,22,10,k,t);const n=Math.round(lerp(0,8500000,k));numPanel(W*0.5,H*0.14,n.toLocaleString('en-US'),'COMPUTERS CRASHED',RED,860)}],
  // 11.16 airlines canceled thousands of flights
  [13.44,(t,a,b)=>{clear3d();setBG('blue');departures(W*0.25,H*0.22,W*0.5,t,seg(t,a,a+1.6));stamp('CANCELED',W*0.5,H*0.84,90,RED,t,a+1.6);bigWord('THOUSANDS OF FLIGHTS',W*0.42,H*0.1,76,t,a+0.05,'#fff')}],
  // 13.44 less than one percent of windows machines
  [16.19,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'purple',SHOCK(t,{expr:'shocked'}),[0,0.4,4.9],[0.4,0.3,0],zoomPunch(t,a+1.2,0.08));pie2D(W*0.27,H*0.5,190*pop(t,a),0.01,t);bigWord('< 1%',W*0.27,H*0.14,130,t,a+0.9,RED);txt('OF WINDOWS PCs',W*0.27,H*0.82,44,{fill:'#fff',sw:10})}],
  // 16.19 now imagine everything offline
  [18.28,(t,a,b)=>{clear3d();setBG('#08122E');screenGrid(W*0.5,H*0.55,22,10,1,t);tint('#000',0.5*seg(t,a+0.8,a+1.6));bigWord('EVERYTHING',W*0.5,H*0.14,130,t,a+0.5,RED);if(t>a+1.2)stamp('OFFLINE',W*0.5,H*0.55,150,RED,t,a+1.2)}],
  // 18.28 planes stay parked
  [19.44,(t,a,b)=>{const S=stageGuy(1.3,-0.35,'sky',SAD(t,{expr:'sad'}),[0,0.4,5.0],[0.4,0.3,0]);for(let i=0;i<3;i++)planeIcon(W*(0.12+i*0.16),H*0.68,1.3,'#F4F4F8');g.fillStyle='#555';g.fillRect(0,H*0.78,W*0.6,16);bigWord('PARKED.',W*0.3,H*0.18,120,t,a+0.05,'#fff');zzz(W*0.4,H*0.5,t,a,1)}],
  // 19.44 but here's a twist
  [20.48,(t,a,b)=>{const S=stageGuy(0,0.6*Math.sin((t-a)*9),'pink',SHOCK(t,{expr:'excited'}),[0,0.35,4.8],[0,0.3,0],zoomPunch(t,a,0.1));stamp('TWIST!',W*0.5,H*0.2,140,YEL,t,a+0.05,0.1)}],
  // 20.48 your gps still works!
  [22.07,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'mint',CHEER(t,{expr:'excited'}),[0,0.4,4.9],[0.4,0.3,0]);gpsView(W*0.28,H*0.5,500,500,t,0);check(W*0.42,H*0.28,2.2*pop(t,a+0.4));bigWord('GPS WORKS!',W*0.3,H*0.1,100,t,a+0.1,GREEN)}],
  // 22.07 it listens to satellites, not the internet
  [24.32,(t,a,b)=>{clear3d();setBG('space');stars2D();earth2D(W*0.5,H*1.25,560,t*0.1);for(let i=0;i<3;i++){const sx=W*(0.2+i*0.3),sy=H*(0.22+0.06*Math.sin(t+i));satellite2D(sx,sy,0.9,t+i);beam2D(sx,sy+40,W*0.5,H*0.72,t)}phone2D(W*0.5,H*0.76,1.6,0);
    bigWord('SATELLITES',W*0.5,H*0.42,100,t,a+0.2,CYAN);if(t>a+1.3){wifi2D(W*0.82,H*0.6,0.9,0,'#fff',1,t);txt('NOT NEEDED',W*0.82,H*0.74,40,{fill:'#fff',sw:8})}}],
  // 24.32 the blue dot knows exactly where you are
  [26.5,(t,a,b)=>{clear3d();setBG('blue');const z=lerp(1,1.2,seg(t,a,b));gpsView(W*0.5,H*0.52,900*z,640*z,t,0);bigWord('YOU ARE HERE',W*0.5,H*0.1,100,t,a+0.6,'#fff');arrow(W*0.62,H*0.3,W*0.53,H*0.45,YEL,22)}],
  // 26.50 the problem? the map never downloaded
  [28.73,(t,a,b)=>{clear3d();setBG('blue');const bl=t>a+0.9;gpsView(W*0.5,H*0.52,900,640,t,bl);if(bl){progressBar(W*0.5,H*0.8,520,0.12,RED,'MAP DOWNLOAD FAILED');}bigWord('THE PROBLEM?',W*0.5,H*0.1,100,t,a+0.05,RED)}],
  // 28.73 you're a blue dot in a blank gray void
  [31.23,(t,a,b)=>{clear3d();setBG('void');const k=ease(seg(t,a,b));gpsView(W*0.5,H*0.52,lerp(900,1800,k),lerp(640,1000,k),t,1);bigWord('GRAY VOID',W*0.5,H*0.14,120,t,a+1.5,'#fff');comic('...HELLO?',W*0.7,H*0.7,60,t,a+0.8,{life:1.5,fill:'#9AA0AA'})}],
  // 31.23 time for a paper map
  [32.48,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'park',P(t,'happy',{armR:[1.2,-0.4],bendR:1.4,curlR:0.4}),[0,0.4,4.9],[0.4,0.3,0]);paperMap(W*0.28,H*0.52,1.1*pop(t,a),t,0);bigWord('PAPER MAP!',W*0.3,H*0.14,110,t,a+0.1,ORG)}],
  // 32.48 does anyone know how to fold one?
  [TT,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'park',ANGRY(t,{expr:'confused'}),[0,0.4,4.9],[0.4,0.3,0]);paperMap(W*0.28,H*0.52,1.1,t,seg(t,a,a+0.8));comic('CRUMPLE!',W*0.28,H*0.2,90,t,a+0.4,{life:1.0,fill:YEL,rot:-0.1});whip(t,b-0.22)}],
  ]);
  vignette();hudN(tg);cap16(tg)};
