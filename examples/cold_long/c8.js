// ===== Chapter 8: how to beat the cold (global 231.611 - 256.661) =====
const T0=231.611,TT=25.05;
function icon3(x,y,i,a){if(a<=0)return;g.save();g.translate(x,y);g.scale(a,a);panel(0,0,220,220,'rgba(10,12,30,0.9)',['#FF8A1F','#4FB8FF','#5BE37A'][i],30);if(i===0){pizza2D(0,0,0.8)}else if(i===1){drop2D(0,10,1.4)}else{g.strokeStyle='#5BE37A';g.lineWidth=14;g.lineCap='round';for(let k=0;k<3;k++){g.beginPath();g.moveTo(-70,-40+k*40);g.lineTo(60-k*20,-40+k*40);g.stroke()}}g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;base();
  runShots(t,[
  [2.7,(t,a,b)=>{const S=scene('snow');putGuy(S.S,-4,0,-4,0.2);guy.pose({...idle(t),...guy.life(t),expr:'determined',armL:[0.6,0.4],bendL:2.0,curlL:1,armR:[0.6,-0.4],bendR:2.0,curlR:1});const k=ease(seg(t,a,b));S.shot([lerp(0,-2,k),1.8,lerp(4,2,k)],[-5,1.6,-6],'dusk',t,0.5);
    chSlam(t,0,1.0,'HOW TO WIN','PART 8','#FFD23F');chCard(t,1.0,2.6,'PART 8','BEAT THE COLD','#FFD23F')}],
  [3.6,(t,a,b)=>{clear3d();setBG('teal');check(W*0.3,H*0.5,4*pop(t,a+0.05));bigWord('STAY DRY',W*0.62,H*0.5,150,t,a+0.1,'#5BE37A')}],
  [6.0,(t,a,b)=>{const S=scene('snow');putGuy(S.S,0,0,0,0);guy.pose(COLDF(t,{expr:'sad'}));S.shot([0.4,1.5,lerp(5,4.4,seg(t,a,b))],[0,1.2,0],'storm',t,1,0.8);sweat(W*0.5,H*0.2,1.6,t);drop2D(W*0.2,H*0.4,2*pop(t,a+0.1));pill('WET = COLD, FAST',W*0.75,H*0.18,64,'#4FB8FF','#111',t,a+0.2,b)}],
  [7.1,(t,a,b)=>{clear3d();setBG('blue');layers2D(W/2,H*0.5,1.3,(t-a)*3.2,t);pill('LAYERS',W/2,H*0.12,70,YEL,'#111',t,a+0.05,b)}],
  [10.0,(t,a,b)=>{clear3d();setBG('neon');g.save();g.translate(W*0.22,H*0.2);g.scale(1.6,1.6);checklist(0,0,['HANDS','FEET','EARS','FACE'],t,7.3,0.65);g.restore();pill('COVER UP',W*0.5,H*0.08,56,YEL,'#111',t,a+0.1,b)}],
  [12.6,(t,a,b)=>{const St=scene('stage');setBG('blue');guy.outfit({beanie:1});putGuy(St.S,1.6,-1.1,0,-0.3);guy.pose(P(t,t<12.1?'thinking':'smug',{armR:[2.6,-0.2],bendR:1.6,curlR:0.4}));St.shot([0,0.7,8],[0,0.5,0]);pill('MOST HEAT LOST THROUGH YOUR HEAD?',W*0.4,H*0.15,52,'#fff','#111',t,a+0.1,b);if(t>12.1)stamp('MYTH',W*0.3,H*0.5,170,'#FF4A4A',t,12.1)}],
  [13.8,(t,a,b)=>{clear3d();setBG('blue');pie2D(W*0.4,H*0.45,220*pop(t,a),clamp(seg(t,a+0.1,a+0.6))*0.1,t);pill('ABOUT 10%',W*0.72,H*0.45,80,'#FF4A4A','#fff',t,a+0.3,b)}],
  [17.1,(t,a,b)=>{const S=scene('snow');const x=lerp(-2.5,1.5,seg(t,a,b));putGuy(S.S,x,0,0.5,PI/2);guy.pose(run(t*0.7,{...guy.life(t),expr:'happy',mouth:'grin'}));const k=ease(seg(t,a,b));S.shot([lerp(-1,1.5,k),1.4,7],[x,1.1,0.5],'day',t,0.4);[0,1,2].forEach(i=>icon3(W*(0.2+i*0.17),H*0.2,i,pop(t,[13.8,14.5,15.1][i])));if(t>16.0){pill("DON'T GET SWEATY",W*0.78,H*0.42,56,'#FF4A4A','#fff',t,16.0,b);cross(W*0.78,H*0.25,1.3*pop(t,16.1))}}],
  [20.6,(t,a,b)=>{clear3d();setBG('warm');bodyHeat(W*0.36,H*0.52,1.2,0,t);heart(W*0.36,H*0.42,0.7*(1+0.12*Math.sin(t*8)));bigWord('HEAT MACHINE',W*0.7,H*0.35,100,t,17.9,YEL);if(t>19.2)bigWord('37°C',W*0.7,H*0.6,160,t,19.2,'#FF6A3D')}],
  [22.8,(t,a,b)=>{const S=scene('snow');putGuy(S.S,-5.5,0,-4.6,0.25);guy.pose(P(t,'happy',{armR:[2.6,-0.5],bendR:0.5+0.3*Math.sin(t*8),curlR:0}));const k=ease(seg(t,a,b));S.shot([lerp(-3.5,-2,k),lerp(1.8,2.6,k),lerp(1,4,k)],[-5.6,1.6,-6],'dusk',t,0.6);pill('RESPECT THE COLD',W*0.7,H*0.15,64,CYAN,'#111',t,a+0.1,b)}],
  [TT,(t,a,b)=>{const S=scene('snow');guy.outfit({beanie:1,headphones:1});putGuy(S.S,0,0,0,0);guy.pose({...CHEER(t),...guy.life(t),expr:'excited'});S.shot([0,1.3,lerp(8,7,seg(t,a,b))],[0,1.45,0],'day',t,0.7);bigWord('PUT ON A JACKET!',W/2,H*0.14,110,t,a+0.3,YEL);confetti(t,a+0.4)}],
  ]);
  vignette();hud(tg);cap16(tg)};
