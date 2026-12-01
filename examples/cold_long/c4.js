// ===== Chapter 4: -20°C plus wind, frostbite (global 119.53 - 146.313) =====
const T0=119.53,TT=26.783;
window.render=function(tl){const t=tl,tg=t+T0;base();
  runShots(t,[
  [2.7,(t,a,b)=>{const S=scene('snow');const x=lerp(1.5,-0.2,seg(t,0,2.7));putGuy(S.S,x,0,0,-PI/2+0.3);guy.pose({...walk(t,3),...guy.life(t),expr:'determined',headPitch:0.25,armL:[0.9,0.3],bendL:1.6,armR:[0.9,-0.3],bendR:1.6});const k=ease(seg(t,a,b));S.shot([lerp(3,1,k),1.6,6.5],[x,1.1,0],'storm',t,1,2.5);wind2D(t,0.9,24);
    chSlam(t,0,1.0,'−20°C','PART 4','#B07CFF');chCard(t,1.0,2.6,'PART 4','PLUS WIND','#B07CFF')}],
  [5.4,(t,a,b)=>{const S=scene('snow');putGuy(S.S,0,0,0,0.3);guy.pose(COLDF(t));S.shot([lerp(0.5,-0.5,seg(t,a,b)),1.5,4.6],[0,1.2,0],'storm',t,1,2.5);wind2D(t,0.7);const [px,py]=proj(new THREE.Vector3(0.3,1.2,0),S.cam);heatLoss(px,py,1.2,t);pill('WIND STEALS HEAT',W*0.3,H*0.15,64,'#FF6A3D','#fff',t,a+0.2,b)}],
  [7.1,(t,a,b)=>{clear3d();setBG('blue');weatherApp(W*0.5,H*0.5,1.1*pop(t,a),-20,t>6.0?-28:-20,t);wind2D(t,0.4);if(t>5.9)comic('FEELS LIKE?!',W*0.78,H*0.3,90,t,5.9,{life:1.1,fill:CYAN})}],
  [12.4,(t,a,b)=>{clear3d();setBG('ice');const k=seg(t,a+0.4,b-0.3);panel(W*0.3,H*0.5,560,640,'rgba(8,16,36,0.9)',CYAN,30);txt('WIND CHILL',W*0.3,H*0.22,44,{fill:'#BFE6FF',sw:8});txt('−28°C',W*0.3,H*0.36,120,{fill:CYAN,sw:18});txt('−18°F',W*0.3,H*0.47,54,{sw:10});
    stopwatch(W*0.3,H*0.64,110,lerp(0,1800,k));finger2D(W*0.72,H*0.55,1.3,t>11.0?1:0,t);if(t>10.3)pill('FROSTBITE IN ~30 MIN',W*0.72,H*0.22,60,'#FF4A4A','#fff',t,10.3,b)}],
  [15.0,(t,a,b)=>{clear3d();setBG('red');const k=seg(t,a+0.3,b-0.2);panel(W*0.3,H*0.5,560,640,'rgba(30,6,10,0.9)','#FF4A4A',30);txt('WIND CHILL',W*0.3,H*0.22,44,{fill:'#FFB3B3',sw:8});txt('−45°C',W*0.3,H*0.36,120,{fill:'#B07CFF',sw:18});txt('−49°F',W*0.3,H*0.47,54,{sw:10});
    stopwatch(W*0.3,H*0.64,110,lerp(0,300,k));bigWord('~5 MIN!',W*0.72,H*0.45,170,t,14.4,'#FF4A4A',-0.06);wind2D(t,0.5)}],
  [17.0,(t,a,b)=>{clear3d();setBG('ice');crystals2D(W/2,H*0.52,1.6,ease(seg(t,a+0.1,b-0.2)),t);pill('ICE CRYSTALS IN YOUR SKIN',W/2,H*0.12,62,CYAN,'#111',t,a+0.1,b)}],
  [20.0,(t,a,b)=>{clear3d();setBG('blue');const st=t>19.5?3:t>18.7?2:t>17.9?1:0;finger2D(W*0.3,H*0.55,1.4*zoomPunch(t,[17.9,18.7,19.5][Math.max(0,st-1)]||99,0.1),st,t);[['WHITE',17.9,'#fff'],['HARD',18.7,'#D8E4EE'],['NUMB',19.5,'#9AB8D0']].forEach((w,i)=>{if(t>w[1])bigWord(w[0],W*0.68,H*(0.28+i*0.22),110,t,w[1],w[2])})}],
  [21.9,(t,a,b)=>{const S=scene('snow');putGuy(S.S,0,0,0,0);guy.pose(P(t,'happy',{armR:[1.6,-0.6],bendR:1.4,curlR:0,mouth:'grin'}));S.shot([0.4,1.6,lerp(5,4.2,seg(t,a,b))],[0,1.3,0],'storm',t,1,1.5);frostEdge(0.4+0.4*seg(t,a,b),t);comic('I FEEL FINE!',W*0.7,H*0.3,100,t,a+0.1,{life:1.6,fill:'#fff'});pill('YOU CAN\'T FEEL IT',W*0.3,H*0.15,58,'#FF4A4A','#fff',t,20.6,b)}],
  [24.3,(t,a,b)=>{clear3d();setBG('ice');tongue2D(W*0.48,H*0.5,1.2,ease(seg(t,22.6,23.6)),t);frostEdge(0.5,t);pill('TONGUE + FROZEN POLE',W/2,H*0.12,62,'#FF6A8A','#fff',t,a+0.2,b)}],
  [24.8,(t,a,b)=>{clear3d();setBG('ice');tongue2D(W*0.48,H*0.5,1.2,1,t);stamp('REAL.',W*0.5,H*0.5,160,'#FF4A4A',t,a+0.02)}],
  [25.5,(t,a,b)=>{clear3d();setBG('red');tongue2D(W*0.48,H*0.5,1.2,1,t);bigWord("DON'T PULL!",W/2,H*0.2,130,t,a+0.02,'#fff');cross(W*0.2,H*0.7,2*pop(t,a+0.1))}],
  [TT,(t,a,b)=>{clear3d();setBG('blue');tongue2D(W*0.4,H*0.55,1.0,1,t);jug2D(W*0.7,H*0.3,1.0,ease(seg(t,a,a+0.4)),t);pill('WARM WATER (NOT HOT)',W/2,H*0.13,58,'#4FB8FF','#111',t,a+0.1,TT+1)}],
  ]);
  vignette();hud(tg);cap16(tg)};
