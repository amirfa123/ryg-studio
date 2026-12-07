// ===== Chapter 6: everyone squeezes into one spot (global 201.167 - 231.198) =====
const T0=201.167,TT=30.031;
const OUT6=()=>guy.outfit({hardhat:1});
const TUCK=(t,o={})=>({...guy.life(t),armL:[0.25,0.15],armR:[0.25,-0.15],bendL:1.9,bendR:1.9,curlL:1,curlR:1,...o});
function sqm2D(x,y,s,t,k){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(255,210,63,0.15)';g.strokeStyle=YEL;g.lineWidth=8;g.setLineDash([22,14]);g.fillRect(-200,-200,400,400);g.strokeRect(-200,-200,400,400);g.setLineDash([]);
  const P4=[[-90,-60],[90,-60],[-90,110],[90,110]];P4.forEach(([px,py],i)=>{const kk=easeOut(clamp(k*4-i));const sx=px+(i%2?600:-600)*(1-kk);personDot(sx,py,2.2,'#'+PEEPC[i].toString(16).padStart(6,'0'),'#'+SKINS[i].toString(16).padStart(6,'0'))});
  txt('1 m',0,240,48,{fill:YEL,sw:10});txt('1 m',-250,0,48,{fill:YEL,sw:10});g.restore()}
function walls2D(t,k){const w=lerp(0,W*0.3,k)+10*Math.sin(t*20)*k;g.save();g.fillStyle='#5A6275';g.strokeStyle='#111';g.lineWidth=10;g.fillRect(-20,0,w+20,H);g.strokeRect(-20,-10,w+20,H+20);g.fillRect(W-w,0,w+20,H);g.strokeRect(W-w,-10,w+20,H+20);
  arrow(w+20,H*0.5,w+160,H*0.5,'#FF4A4A',22);arrow(W-w-20,H*0.5,W-w-160,H*0.5,'#FF4A4A',22);g.restore()}
function cubeForm(x,y,k,t){g.save();const n=180;for(let i=0;i<n;i++){const tx=x-170+hash(i*1.3)*340,ty=y-170+hash(i*2.7)*340;const sx=hash(i*4.1)*W,sy=hash(i*5.9)*H;const kk=easeOut(clamp(k*1.6-hash(i*7)*0.6));const px=lerp(sx,tx,kk),py=lerp(sy,ty,kk);g.fillStyle='#'+PEEPC[i%8].toString(16).padStart(6,'0');g.beginPath();g.arc(px,py,lerp(14,9,kk),0,7);g.fill()}
  if(k>0.8){g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(x-180,y-180,360,360)}g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;ebase();OUT6();
  runShots(t,[
  [2.0,(t,a,b)=>{CW.crowd(true,t,'scream');putGuy(CW.S,0,0.6,0.6,0);guy.pose(TUCK(t,{expr:'scared'}));CW.shot([0,40,24],[0,0,-22],38);eIntro(t,6,'SQUEEZES',ACOL[5],5)}],
  // part six: everyone squeezes into one spot
  [4.4,(t,a,b)=>{CW.crowd(true,t,'scream');putGuy(CW.S,0,0,0.3,0);guy.pose(TUCK(t,{expr:'scared',headYaw:0.3*Math.sin(t*4)}));const k=ease(seg(t,a,b));CW.shot(mix([0.8,2.0,5.2],[0.4,1.9,3.6],k),[0,1.5,0]);pill('PART 6: EVERYONE SQUEEZES',W*0.5,H*0.12,60,ACOL[5],'#fff',t,a,b);comic('SQUISH!',W*0.78,H*0.4,100,t,a+1.2,{life:0.9,fill:PINK})}],
  // standing shoulder to shoulder (4 per m²)
  [6.85,(t,a,b)=>{clear3d();setBG('neon');sqm2D(W*0.36,H*0.52,1.0,t,seg(t,a,a+1.6));bigWord('4 PEOPLE',W*0.74,H*0.42,130,t,a+1.0,YEL);bigWord('PER m²',W*0.74,H*0.6,100,t,a+1.4,'#fff')}],
  // all eight billion fit in about 2,000 km²
  [10.85,(t,a,b)=>{CW.crowd(true,t,'still');putGuy(CW.S,0,0.6,0.6,0);guy.pose(P(t,'excited',{armL:[2.5,0.4],armR:[2.5,-0.4],bendL:0.4,bendR:0.4,curlL:0,curlR:0}));const k=ease(seg(t,a,b));CW.shot(mix([1.5,3.0,7.5],[0,60,32],k),mix([0,1.8,0],[0,0,-30],k),lerp(32,40,k));
    const s=pop(t,a+1.4);if(s>0){g.save();g.translate(W/2,H*0.18);g.scale(s,s);numPanel(0,0,'≈ 2,000 km²','ALL 8.2 BILLION OF US',ORG,800);g.restore()}}],
  // roughly one big city like Jacksonville, Florida
  [14.05,(t,a,b)=>{clear3d();setBG('teal');const p1=pop(t,a+0.05),p2=pop(t,a+0.6);crowdSq(W*0.28,H*0.55,1.3*p1,'8.2 BILLION','≈ 2,000 km²');cityBlob(W*0.72,H*0.55,1.15*p2,'#2F9E6E','JACKSONVILLE','≈ 2,265 km²');txt('VS',W*0.5,H*0.55,70,{fill:'#fff',sw:16});
    bigWord('ONE BIG CITY',W*0.5,H*0.14,110,t,a+0.2,CYAN);if(t>a+2.4){check(W*0.5,H*0.85-30,2*pop(t,a+2.4))}}],
  // now squish harder
  [15.7,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0,-1.55,0,0);setBG('red');guy.pose(P(t,'determined',{reachL:[0.75,1.45,0.45],reachR:[-0.75,1.45,0.45],curlL:0,curlR:0,jump:0.02*Math.sin(t*20)}));S.shot([0,0.4,4.6],[0,0.4,0]);walls2D(t,easeOut(seg(t,a,a+1.0)));bigWord('SQUISH HARDER!',W*0.5,H*0.14,110,t,a+0.1,YEL)}],
  // packed into one giant cube
  [18.65,(t,a,b)=>{clear3d();setBG('neon');cubeForm(W*0.5,H*0.52,seg(t,a,a+2.4),t);bigWord('ONE GIANT CUBE',W*0.5,H*0.12,110,t,a+0.3,PURP)}],
  // with no gaps at all
  [20.1,(t,a,b)=>{clear3d();setBG('neon');cubeForm(W*0.5,H*0.52,1,t);const [sx,sy]=shake(t,a+0.2,10,0.4);stamp('NO GAPS!',W*0.5+sx,H*0.52+sy,150,'#FF3DA6',t,a+0.2);stink(W*0.8,H*0.4,1.2,t)}],
  // less than 800 m on each side
  [23.4,(t,a,b)=>{clear3d();setBG('linear-gradient(#5BB8FF,#CFEFFF)');cubeVsTower(W*0.5,H*0.84,1.0,lerp(0.2,0.75,seg(t,a,a+2.2)),t);bigWord('< 800 m PER SIDE',W*0.5,H*0.12,110,t,a+1.4,'#FF3DA6')}],
  // shorter than the world's tallest building
  [25.5,(t,a,b)=>{clear3d();setBG('linear-gradient(#5BB8FF,#CFEFFF)');cubeVsTower(W*0.5,H*0.84,1.0,1,t);bigWord('SHORTER THAN',W*0.5,H*0.12,100,t,a+0.1,'#fff');sparkle(W*0.62,H*0.1,1.0,1)}],
  // all of humanity
  [26.85,(t,a,b)=>{CW.crowd(false);CW.cube.visible=true;putGuy(CW.S,0,0,0,0);guy.pose(P(t,'shocked',{...SHOCK(t),headPitch:-0.35}));const k=ease(seg(t,a,b));CW.shot(mix([120,90,260],[170,140,340],k),[0,110,-185],50);bigWord('ALL OF HUMANITY',W*0.5,H*0.14,120,t,a+0.1,YEL)}],
  // one block
  [27.65,(t,a,b)=>{CW.crowd(false);CW.cube.visible=true;putGuy(CW.S,0,0,0,PI*0.1);guy.pose(P(t,'shocked',{headPitch:-0.4,armL:[0.6,0.5],armR:[0.6,-0.5],bendL:1.2,bendR:1.2}));CW.shot([1.6,0.8,4.2],[-0.4,2.6,-6],50);comic('ONE BLOCK.',W*0.3,H*0.3,120,t,a+0.05,{life:1.0,fill:'#fff'})}],
  // kind of amazing
  [28.7,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0,-1.55,0,0);setBG('gold');guy.pose(P(t,'excited',{armL:[2.5,0.4],armR:[2.5,-0.4],bendL:0.4,bendR:0.4,curlL:0,curlR:0,jump:0.08*Math.abs(Math.sin(t*7))}));S.shot([0,0.4,4.8],[0,0.4,0]);confetti(t,a);sparkle(W*0.2,H*0.3,1.5,1);sparkle(W*0.8,H*0.25,1.2,1);bigWord('AMAZING',W*0.5,H*0.14,130,t,a+0.05,YEL)}],
  // and kind of gross
  [TT,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0,-1.55,0,0);setBG('radial-gradient(circle at 50% 45%,#5E7A2A,#1A2408 75%)');guy.pose(P(t,'angry',{mouth:'teeth',teethGap:0.4,reachR:[-0.06,1.68,0.5],curlR:0.9,armL:[0.4,0.3],bendL:1.0,headPitch:0.1}));S.shot([0,0.4,4.6],[0,0.4,0]);stink(W*0.3,H*0.5,1.6,t);stink(W*0.72,H*0.45,1.4,t+1);bigWord('...AND GROSS',W*0.5,H*0.14,130,t,a+0.05,'#8BD15A');flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudE(tg);cap16(tg)};
