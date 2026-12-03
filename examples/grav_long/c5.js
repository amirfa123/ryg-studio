// ===== Chapter 5: Ten G (global 146.083 - 181.237) =====
const T0=146.083,TT=35.154;
function stg(x,y,ry,pose,cam,look,bgk,z=1){const St=scene('stage');putGuy(St.S,x,y,0,ry);guy.pose(pose);shotZ(St,cam,look,z);setBG(bgk);return St}
const DARKRED='radial-gradient(circle at 50% 45%,#7A0E1E,#14020A 75%)';
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({shades:1,bandana:1});
  runShots(t,[
  [3.3,(t,a,b)=>{if(t<1.5){stg(0,-1.1,0,P(t,'scared',{...SHOCK(t)}),[0,0.6,7],[0,0.5,0],DARKRED);chIntro(t,5,'10 G','TEN G','#FF4A4A')}
    else{clear3d();setBG('#111');const [sx,sy]=shake(t,1.5,12,0.4);if(t<2.0)bigWord('BUT WAIT...',W/2+sx,H*0.45+sy,170,t,1.52,'#FF4A4A');else{dial2D(W*0.5,H*0.42,250*zoomPunch(t,2.0,0.12),lerp(2,10,ease(seg(t,2.0,2.6))),t,{wob:t>2.6});comic('10 G?!',W*0.8,H*0.25,120,t,2.6,{life:0.8,rot:0.1,fill:'#FF4A4A'})}}}],
  [5.2,(t,a,b)=>{const k=seg(t,a,b);stg(1.6,-1.1,-0.4,P(t,'smug',{armR:[2.0,-0.3],bendR:1.6,curlR:0.2,headPitch:-0.1}),[0.4,0.5,7.5],[0.6,0.4,0],'linear-gradient(#2F6FD8,#9BDCFF)');for(let i=0;i<2;i++)cloud(W*(1.2-k*1.4)+i*500,H*(0.3+i*0.35),0.9,0.9);
    jet2D(lerp(-200,W*0.45,easeOut(k)),H*0.32,1.3);speedLines(t,0.3);pill('FIGHTER PILOT TERRITORY',W*0.36,H*0.12,58,'#FF4A4A','#fff',t,a+0.1,b)}],
  [8.3,(t,a,b)=>{clear3d();setBG('night');gMeter(W*0.22,H*0.52,520,lerp(1,9,ease(seg(t,a,b-0.4))),10,t);gsuit2D(W*0.6,H*0.6,1.15,0,t);pill('G-SUIT',W*0.6,H*0.12,64,'#5A6A3A','#fff',t,a+0.2,b);if(t>7.6)bigWord('~9 G',W*0.85,H*0.3,120,t,7.6,YEL)}],
  [9.8,(t,a,b)=>{clear3d();setBG('red');stopwatch(W*0.34,H*0.48,180,Math.min(3,(t-a)*2));bigWord('ONLY SECONDS',W*0.7,H*0.45,110,t,a+0.1,'#fff')}],
  [13.6,(t,a,b)=>{clear3d();setBG('night');const sq=0.5+0.5*Math.sin((t-a)*3);gsuit2D(W*0.36,H*0.6,1.15,sq,t);blood2D(W*0.72,H*0.62,1.05,9,0.1*(1-sq),t);pill('KEEP BLOOD IN THE HEAD',W*0.5,H*0.1,54,'#FF4A4A','#fff',t,a+0.2,b)}],
  [15.5,(t,a,b)=>{const [sx,sy]=shake(t,a,0.05,2);stg(0,-1.1,0,{...heavyPose(t,1.0),...guy.life(t),expr:'panic',mouth:'teeth'},[sx,0.5+sy,7.2],[0,0.2,0],DARKRED,zoomPunch(t,a,0.1));bigWord('10 G STANDING',W*0.5,H*0.14,120,t,a+0.05,'#FF4A4A')}],
  [17.2,(t,a,b)=>{clear3d();setBG('night');blood2D(W*0.4,H*0.6,1.25,10,ease(seg(t,a,b))*0.85,t);arrow(W*0.62,H*0.3,W*0.62,H*0.75,'#FF4A4A',22);bigWord('POOLS IN LEGS',W*0.8,H*0.5,80,t,a+0.3,'#FF4A4A')}],
  [18.7,(t,a,b)=>{stg(0,-1.1,0,{...heavyPose(t,0.9),...guy.life(t),expr:'scared'},[0,0.5,6.5],[0,0.4,0],DARKRED);grayOut(seg(t,a,a+0.8));pill('GRAY',W*0.5,H*0.14,80,'#888','#fff',t,a+0.1,b)}],
  [19.5,(t,a,b)=>{stg(0,-1.1,0,{...heavyPose(t,0.9),...guy.life(t),expr:'scared'},[0,0.5,6.5],[0,0.4,0],DARKRED);grayOut(1);tunnel(lerp(0.4,0.8,seg(t,a,b)));pill('TUNNEL',W*0.5,H*0.2,80,'#444','#fff',t,a+0.05,b)}],
  [20.2,(t,a,b)=>{clear3d();setBG('#000');g.fillStyle='#000';g.fillRect(0,0,W,H);txt('BLACK',W*0.5,H*0.45,140,{fill:'#333',stroke:0})}],
  [21.4,(t,a,b)=>{const k=ease(seg(t,a,a+0.7));const St=scene('stage');putGuy(St.S,0,-1.1,0,PI/2);holder.rotation.order='YXZ';holder.rotation.set(-k*1.45,PI/2,0);guy.pose(P(t,'sleepy',{blink:false,armL:[0.4,0.6],armR:[0.4,-0.6]}));shotZ(St,[0,0.0,7.5],[0,-0.6,0]);setBG(DARKRED);
    tunnel(lerp(0.9,0,seg(t,a,a+0.4)));stamp('PASSED OUT',W*0.5,H*0.2,90,'#FF4A4A',t,a+0.5,-0.08);zzz(W*0.6,H*0.55,t,a+0.6,1.0)}],
  [23.5,(t,a,b)=>{const St=scene('stage');lieGuy(St.S,0,-1.2,-0.9,0);guy.pose(P(t,'determined',{armL:[0.2,0.25],armR:[0.2,-0.25]}));shotZ(St,[5.5,0.4,-0.9],[0,-1.0,-0.9]);setBG('teal');check(W*0.78,H*0.3,1.4*pop(t,a+0.3));bigWord('LIE FLAT!',W*0.5,H*0.16,140,t,a+0.1,YEL)}],
  [26.9,(t,a,b)=>{clear3d();setBG('night');blood2D(W*0.27,H*0.58,1.0,10,0.6,t);txt('STANDING',W*0.27,H*0.1,56,{fill:'#FF4A4A',sw:10});g.strokeStyle='#FF4A4A';g.lineWidth=8;g.beginPath();g.moveTo(W*0.4,H*0.25);g.lineTo(W*0.4,H*0.86);g.stroke();txt('TALL',W*0.45,H*0.55,40,{fill:'#FF4A4A',sw:8,align:'left'});
    g.save();g.translate(W*0.72,H*0.6);g.rotate(-PI/2);blood2D(0,0,1.0,10,0,t);g.restore();txt('LYING DOWN',W*0.72,H*0.32,56,{fill:'#5BE37A',sw:10});if(t>25)check(W*0.72,H*0.82,1.0*pop(t,25))}],
  [29.2,(t,a,b)=>{clear3d();setBG(SPACEBG);const z=lerp(1.6,1,ease(seg(t,a,a+1.2)));earth2D(W*0.5,H*0.52,230*z,t*0.3);bigWord('MEANWHILE...',W*0.5,H*0.13,120,t,a+0.05,'#fff')}],
  [30.3,(t,a,b)=>{clear3d();setBG(SPACEBG);pancakeP(W*0.5,H*0.55,230,ease(seg(t,a,b)),t);comic('SLUMP',W*0.82,H*0.25,100,t,a+0.2,{life:1.0,rot:0.1,fill:YEL})}],
  [33.1,(t,a,b)=>{clear3d();setBG(SPACEBG);pancakeP(W*0.5,H*0.55,230,1,t);pill('THICK AIR BLANKET',W*0.5,H*0.12,64,'#7FD3FF','#111',t,a+0.1,b);arrow(W*0.78,H*0.3,W*0.62,H*0.4,'#7FD3FF',16)}],
  [TT,(t,a,b)=>{clear3d();setBG('pink');const [sx,sy]=shake(t,a,10,0.5);earth2D(W*0.3+sx,H*0.55+sy,170,t*0.4);pancake2D(W*0.7,H*0.6,1.5*pop(t,a+0.4,0.4));txt('=',W*0.5,H*0.55,140,{fill:'#fff',sw:16});bigWord('PANCAKE PLANET',W*0.5,H*0.16,120,t,a+0.1,YEL);if(t>34.4)pill('NEXT: UPSIDE DOWN',W*0.8,H*0.84,54,'#B07CFF','#fff',t,34.4,b)}],
  ]);
  vignette();hud(tg);cap16(tg)};
