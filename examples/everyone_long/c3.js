// ===== Chapter 3: everyone flushes (global 92.799 - 131.469) =====
const T0=92.799,TT=38.67;
const OUT3=()=>guy.outfit({beanie:1});
function W2L(px,pz,ry,wx,wy,wz){const dx=wx-px,dz=wz-pz,c=Math.cos(ry),s=Math.sin(ry);return [dx*c-dz*s,wy,dx*s+dz*c]}
function bathGuy(t,flushK,expr,o={}){const B=scene('bath');putGuy(B.S,0.05,0,-0.85,-0.55);const rl=W2L(0.05,-0.85,-0.55,-1.0,1.18,-1.72);B.handle.rotation.z=-0.5*flushK;B.water.material.color.set(0x5CC8FF);B.water.rotation.z=t*(2+10*flushK);
  guy.pose(P(t,expr,{reachR:[rl[0],rl[1]-0.06*flushK,rl[2]],curlR:0.6,armL:[0.4,0.3],bendL:1.0,...o}));return B}
function splash2D(t,t0,n=40){const d=t-t0;if(d<0||d>1.4)return;g.save();for(let i=0;i<n;i++){const a=-PI/2+(hash(i)-0.5)*2.4,v=500+hash(i*3)*700;const x=W*0.3+Math.cos(a)*v*d,y=H*0.6+Math.sin(a)*v*d+900*d*d;g.fillStyle=i%2?'#3FA8FF':'#8FD8FF';g.beginPath();g.arc(x,y,14+hash(i*5)*14,0,7);g.fill()}g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;ebase();OUT3();
  runShots(t,[
  [2.0,(t,a,b)=>{bathGuy(t,0,'neutral');scene('bath').shot([0.5,2.6,5.5],[-0.6,1.0,-1.4]);eIntro(t,3,'FLUSHES',ACOL[2],2)}],
  // part three: everyone flushes
  [4.0,(t,a,b)=>{const B=bathGuy(t,seg(t,a+1.0,a+1.2),'determined');B.shot(mix([-1.6,2.1,4.2],[-1.2,2.0,3.4],ease(seg(t,a,b))),[-0.6,1.2,-1.3]);pill('PART 3: EVERYONE FLUSHES',W*0.5,H*0.12,60,ACOL[2],'#fff',t,a,b);if(t>a+1.2)comic('FLUSH!',W*0.3,H*0.5,100,t,a+1.2,{life:0.8,fill:CYAN})}],
  // quick fact first
  [5.3,(t,a,b)=>{clear3d();setBG('blue');stamp('QUICK FACT',W*0.5,H*0.48,170,YEL,t,a+0.02);sparkle(W*0.2,H*0.25,1.4,1);sparkle(W*0.82,H*0.72,1.1,1)}],
  // billions of people don't even have a flushing toilet
  [8.0,(t,a,b)=>{clear3d();setBG('teal');crowdBlob(W*0.3,H*0.56,520,320,t,130);toiletShape(W*0.72,H*0.52,1.6*pop(t,a+0.3));if(t>a+0.8)cross(W*0.72,H*0.52,3.4*pop(t,a+0.8));bigWord('BILLIONS',W*0.3,H*0.14,130,t,a+0.1,YEL);bigWord('NO FLUSH TOILET',W*0.68,H*0.76,80,t,a+0.9,'#fff')}],
  // but let's pretend everyone does
  [9.8,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0,-1.55,0,0);setBG('pink');guy.pose(P(t,'smug',{reachR:[-0.5,2.0,0.4],curlR:0,armL:[0.4,0.3],bendL:1.0}));S.shot([0,0.4,5],[0,0.4,0]);
    for(let i=0;i<10;i++){const p=pop(t,a+0.2+i*0.1);if(p>0)toiletShape(W*(0.08+(i%5)*0.21)+(i>4?80:0),H*(i<5?0.3:0.78),0.7*p)}bigWord('LET\'S PRETEND',W*0.5,H*0.12,100,t,a+0.1,'#fff')}],
  // one modern flush ~6 liters
  [12.5,(t,a,b)=>{const B=bathGuy(t,seg(t,a+0.2,a+0.4),'happy');B.shot([-0.2,1.9,3.0],[-0.8,1.1,-1.3]);for(let i=0;i<6;i++){const p=pop(t,a+0.6+i*0.2);if(p>0)drop2D(W*(0.56+i*0.07),H*0.3,1.0*p)}bigWord('≈ 6 LITERS',W*0.72,H*0.5,120,t,a+1.0,CYAN)}],
  // times eight billion
  [13.75,(t,a,b)=>{clear3d();setBG('neon');const [sx,sy]=shake(t,a+0.2,12,0.4);bigWord('× 8,200,000,000',W*0.5+sx,H*0.48+sy,150,t,a+0.05,YEL);for(let i=0;i<8;i++){const an=i/8*PI*2+t;toiletShape(W/2+Math.cos(an)*780,H*0.5+Math.sin(an)*380,0.5)}}],
  // around fifty billion liters all at once
  [16.75,(t,a,b)=>{PLN.people(0,t,'still');PLN.guyTop(0.2);guy.pose(P(t,'shocked',{...SHOCK(t)}));PLN.pl.rotation.y=t*0.15;const k=easeOut(seg(t,a,b));PLN.shot(mix([1,6+2,9],[0,3,32],k),mix([0,6+1,0],[0,0,0],k),SPACEB);stars2D();
    const n=Math.round(lerp(0,50000000000,easeOut(seg(t,a+0.2,a+1.8))));numPanel(W/2,H*0.16,n.toLocaleString('en-US')+' L','ALL AT ONCE',CYAN,980)}],
  // about twenty thousand Olympic pools
  [19.15,(t,a,b)=>{clear3d();setBG('blue');poolGrid(W*0.5,H*0.6,seg(t,a,a+1.6),t);bigWord('≈ 20,000',W*0.38,H*0.14,130,t,a+0.3,CYAN);bigWord('OLYMPIC POOLS',W*0.5,H*0.27,90,t,a+0.9,'#fff')}],
  // cities have actually seen mini versions
  [21.65,(t,a,b)=>{CW.crowd(false);putGuy(CW.S,0,0,0,0);guy.pose(P(t,'excited',{reachR:[-0.45,2.3,0.35],curlR:0.6}));const k=ease(seg(t,a,b));CW.shot(mix([0,30,30],[1.5,3.5,8],k),mix([0,0,-20],[0,1.6,0],k),36);stamp('IT REALLY HAPPENED',W*0.5,H*0.18,90,YEL,t,a+0.3,-0.06)}],
  // during big Olympic hockey finals in Canada
  [24.2,(t,a,b)=>{const R=scene('room');putGuy(R.S,0,0,1.5,PI);guy.pose(P(t,'excited',{...SIT,armL:[2.4,0.3+0.3*Math.sin(t*9)],armR:[2.4,-0.3],bendL:0.4,bendR:0.4,curlL:1,curlR:1}));
    tvDraw(R,(c,w,h)=>{c.fillStyle='#EAF6FF';c.fillRect(0,0,w,h);c.strokeStyle='#D33';c.lineWidth=8;c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke();c.strokeStyle='#36C';c.beginPath();c.moveTo(w*0.3,0);c.lineTo(w*0.3,h);c.moveTo(w*0.7,0);c.lineTo(w*0.7,h);c.stroke();c.fillStyle='#111';c.beginPath();c.arc(w/2+180*Math.sin(t*3),h/2+80*Math.cos(t*2.3),12,0,7);c.fill();
      for(let i=0;i<4;i++){c.fillStyle=i%2?'#D33':'#fff';c.beginPath();c.arc(w/2+200*Math.sin(t*1.7+i*1.6),h/2+100*Math.sin(t*2.1+i),18,0,7);c.fill();c.strokeStyle='#111';c.lineWidth=3;c.stroke()}});
    R.shot([1.2,1.6,-1.0],[0.3,1.2,1.5]);rink2D(W*0.24,H*0.5,520,280,t);txt('ON TV',W*0.24,H*0.27,44,{fill:YEL,sw:9});pill('OLYMPIC HOCKEY FINAL · CANADA',W*0.5,H*0.12,54,'#D33','#fff',t,a,b)}],
  // water use dropped during play, spiked at every intermission
  [28.6,(t,a,b)=>{clear3d();setBG('teal');hockeyChart(W*0.5,H*0.53,1300,560,seg(t,a,a+3.8),t);if(t>a+2.0)comic('SPIKE!',W*0.78,H*0.25,90,t,a+2.0,{life:0.8,fill:PINK})}],
  // everyone ran to the bathroom at the same time
  [31.1,(t,a,b)=>{BLN.wiggle(t*1.5);putGuy(BLN.S,0.2,0,0,PI*0.9);guy.pose(P(t,'panic',{reachL:guy.bellyPoint(0.4,-0.6,1,0,0.06),reachR:guy.bellyPoint(-0.4,-0.6,1,0,0.06),curlL:0.6,curlR:0.6,jump:0.05*Math.abs(Math.sin(t*10))}));const k=ease(seg(t,a,b));BLN.shot(mix([1.5,2.6,5.6],[3,9,10],k),[-0.6,1.3,-8]);
    bigWord('SAME TIME!',W*0.5,H*0.16,130,t,a+0.1,YEL)}],
  // pipes and plants built for normal peaks
  [33.95,(t,a,b)=>{clear3d();setBG('blue');pipe2D(W*0.36,H*0.6,900,t,0);plant2D(W*0.78,H*0.62,1.1,0,t);bigWord('BUILT FOR NORMAL PEAKS',W*0.5,H*0.18,90,t,a+0.1,'#fff')}],
  // not a whole planet
  [35.0,(t,a,b)=>{clear3d();setBG(SPACEB);stars2D();earth2D(W*0.5,H*0.55,230,t*0.5);for(let i=0;i<12;i++){const an=i/12*PI*2+t*0.6;toiletShape(W/2+Math.cos(an)*340,H*0.55+Math.sin(an)*340,0.45*pop(t,a+i*0.04))}bigWord('NOT A WHOLE PLANET',W*0.5,H*0.12,100,t,a+0.1,'#FF4A4A')}],
  // so, gurgle
  [36.45,(t,a,b)=>{const B=bathGuy(t,1,'confused',{headPitch:0.25});B.water.material.color.set(0x8A7A40);B.shot([-0.4,1.9,2.8],[-0.9,1.0,-1.4]);const [sx,sy]=shake(t,a+0.6,10,0.6);comic('GURGLE...',W*0.32+sx,H*0.35+sy,110,t,a+0.6,{life:0.9,fill:'#8BD15A'})}],
  // backup
  [37.35,(t,a,b)=>{clear3d();setBG('red');pipe2D(W*0.4,H*0.65,1000,t,1);plant2D(W*0.8,H*0.66,0.9,1,t);bigWord('BACKUP!',W*0.5,H*0.16,150,t,a+0.05,ORG)}],
  // splash
  [37.95,(t,a,b)=>{const B=bathGuy(t,1,'panic',{...SHOCK(t)});B.water.material.color.set(0x5CC8FF);B.shot([-0.3,1.9,3.0],[-0.8,1.1,-1.4]);splash2D(t,a);comic('SPLASH!',W*0.6,H*0.3,140,t,a+0.05,{life:0.6,fill:CYAN})}],
  // let's not
  [TT,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0,-1.55,0,0);setBG('teal');guy.pose(P(t,'angry',{reachR:[-0.4,2.0+0.08*Math.sin(t*16),0.4],curlR:0.8,armL:[0.3,0.2],bendL:1.6,curlL:1,reachL:guy.bellyPoint(0.5,0.1,1,0,0.06)}));S.shot([0,0.5,4.4],[0,0.5,0]);bigWord('LET\'S NOT.',W*0.5,H*0.16,150,t,a+0.05,'#fff');flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudE(tg);cap16(tg)};
