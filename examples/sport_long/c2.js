// ===== Chapter 2: tennis (global 55.897 - 87.018) =====
const T0=55.897,TT=31.121;
function server(s,k){const p=s.pro(1,0xFFFFFF,{racket:1,skin:0xE8C9A0,pants:0x2A2A35});p.root.position.set(0.8,0,-24.2);p.root.rotation.y=0;proServe(p,k);return p}
// serve ball: k 0..1 from contact to passing the baseline (bounce at 0.62)
function serveBall(s,k,side=-1){if(k<=0||k>=1.15)return;const B=[0.8,3.4,-23.6],C=[side*1.6,0.1,-6.0],E=[side*2.6,1.3,2.5];const p=k<0.62?B.map((v,i)=>lerp(v,C[i],k/0.62)):C.map((v,i)=>lerp(v,E[i],(k-0.62)/0.38));s.ball('tennis',p,1.4,k*30)}
const RK=(s,a,expr,o={},x=0.3)=>G(s,x,0.6,PI,P(0,expr,{...racketPose(a),legL:[0.1,0.3,0,0.1],legR:[0.1,0.3,0,-0.1],...o}));
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({bandana:1});
  runShots(t,[
  [2.02,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.6);const k=ease(seg(t,0,b));shotZ(s,[lerp(16,9,k),lerp(16,9,k),lerp(6,3,k)],[0,0,-11.9]);spIntro(t,2,'TENNIS','#B8D82A',1)}],
  // round two: tennis
  [3.48,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.5);const k=seg(t,a,b);G(s,lerp(3.5,0.3,k),0.6,PI*0.6,{...walk(t,8),...guy.life(t),expr:'happy',...racketPose(0)});shotZ(s,[2.5,1.7,6.5],[1.2,1.4,0]);pill('ROUND 2',W*0.5,H*0.12,64,'#D8F23A','#111',t,a,b)}],
  // 3.48 pro serve 200+ km/h
  [5.0,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.5);RK(s,0,'determined');server(s,seg(t,a,a+1.0));serveBall(s,seg(t,a+0.5,a+1.1));shotZ(s,[1.6,3.3,4.8],[0.5,1.6,-20],1.6);pill('PRO SERVE',W*0.5,H*0.12,60,'#fff','#111',t,a,b)}],
  [6.41,(t,a,b)=>{clear3d();setBG('blue');const k=easeOut(seg(t,a,a+0.9));radar(W*0.35,H*0.48,lerp(0,200,k),'KM/H','PRO SERVE',t,'#D8F23A');sportIcon(1,W*0.72,H*0.45,2.2*zoomPunch(t,a+0.9,0.15));bigWord('200+',W*0.72,H*0.78,90,t,a+0.95,'#fff');speedLines(t,0.5)}],
  // 6.41 fastest ever ~263
  [8.3,(t,a,b)=>{clear3d();setBG('red');const k=easeOut(seg(t,a,a+1.2));const [sx,sy]=shake(t,a+1.2,12,0.4);radar(W*0.35+sx,H*0.48+sy,lerp(200,263,k),'KM/H','FASTEST SERVE EVER',t,'#FF6A6A');if(k>=1)stamp('RECORD',W*0.73,H*0.45,110,'#FFD23F',t,a+1.2)}],
  [10.15,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.5);const k=seg(t,a,b);const z=lerp(-20,-2,k);s.ball('tennis',[0.4,lerp(2.0,1.1,k),z],1.8,t*30);shotZ(s,[-1.0,0.6,z+3],[0.4,1.3,z]);tint('rgba(220,255,120,1)',0.1);replayTag(t);bigWord('263 KM/H',W*0.5,H*0.2,140,t,a+0.1,'#D8F23A');speedLines(t,0.6)}],
  // 10.15 highway speed twice over
  [12.24,(t,a,b)=>{clear3d();setBG('neon');const k=seg(t,a,b);g.fillStyle='#2A2A35';g.fillRect(0,H*0.38,W,H*0.42);g.fillStyle='#FFD23F';for(let i=0;i<12;i++)g.fillRect(((i*220-k*1600)%(W+220)+W+220)%(W+220)-220,H*0.59,120,14);
    car2D(W*lerp(0.15,0.35,k),H*0.5,0,2.6,'#3FF0FF');txt('HIGHWAY ~130',W*lerp(0.15,0.35,k),H*0.36,34,{fill:'#BFE6FF',sw:8});if(t>a+0.8){sportIcon(1,W*lerp(0.2,0.92,seg(t,a+0.8,b)),H*0.7,0.8);streak(W*lerp(0.2,0.92,seg(t,a+0.8,b))-300,H*0.7,W*lerp(0.2,0.92,seg(t,a+0.8,b))-30,H*0.7,'#D8F23A',20)}bigWord('×2',W*0.78,H*0.22,180,t,a+0.9,YEL)}],
  // 12.24 crosses the court in ~0.5 s (overhead)
  [15.16,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.4);RK(s,0,'shocked');server(s,1);const ph=((t-a)%1.0);serveBall(s,ph/0.55);shotZ(s,[0.01,34,-11.9],[0,0,-11.9]);stopwatch(W*0.84,H*0.3,90,ph*60);bigWord('≈0.5 s',W*0.84,H*0.62,100,t,a+0.2,YEL);pill('BASELINE TO BASELINE',W*0.5,H*0.12,56,'#fff','#111',t,a,b)}],
  // 15.16 pros don't just watch the ball
  [16.95,(t,a,b)=>{clear3d();setBG('teal');eyeIcon(W*0.35,H*0.48,2.6);arrow(W*0.47,H*0.48,W*0.6,H*0.48,'#fff',20);sportIcon(1,W*0.7,H*0.48,1.6);if(t>a+0.6)cross(W*0.7,H*0.48,2.6*pop(t,a+0.6));bigWord('NOT JUST THE BALL',W*0.5,H*0.2,100,t,a+0.1,'#fff')}],
  // 16.95 watch the server's body and guess
  [19.59,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.4);const p=server(s,lerp(0.1,0.55,seg(t,a,b)));shotZ(s,[-1.5,2.6,-16],[0.8,2.4,-24]);const [hx,hy]=scr(s,[0.8,2.6,-24.2]);
    g.save();g.strokeStyle='#3FF0FF';g.lineWidth=8;g.setLineDash([16,10]);g.beginPath();g.arc(hx,hy,150+10*Math.sin(t*8),0,7);g.stroke();g.restore();if(t>a+1.0){arrow(W*0.5,H*0.78,W*0.25,H*0.78,'#FF4A4A',22);arrow(W*0.5,H*0.78,W*0.75,H*0.78,'#5BE37A',22);txt('GUESS!',W*0.5,H*0.68,60,{fill:YEL,sw:12})}pill("READ THE SERVER'S BODY",W*0.5,H*0.12,56,'#3FF0FF','#111',t,a,b)}],
  // 19.59 yellow blur, then a pop (POV)
  [21.6,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.4);server(s,seg(t,a,a+0.9));shotZ(s,[0.3,2.0,0.8],[0.6,1.8,-20]);if(t>a+0.8&&t<a+1.15){const k=seg(t,a+0.8,a+1.15);streak(W*0.52-k*900,H*0.4+k*500,W*0.52-k*900+400*(1-k)+60,H*0.4+k*500-200*(1-k),'#E6FF3A',80)}bigWord('BLUR?',W*0.78,H*0.25,110,t,a+0.9,'#E6FF3A')}],
  [22.67,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.5);RK(s,0,'shocked',{blink:true});shotZ(s,[0.4,2.0,-2.4],[0.3,1.9,0.6],zoomPunch(t,a,0.12));comic('POP!',W*0.3,H*0.3,140,t,a,{life:0.9,fill:YEL});flash(t,a,0.12)}],
  // 22.67 by the time I swing the point is over
  [25.41,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.5);const sw=seg(t,a+1.2,a+1.8);RK(s,sw,sw>0.3?'confused':'determined');server(s,1);serveBall(s,seg(t,a,a+0.6),1);shotZ(s,[-5,1.6,2.2],[0.2,1.3,-1]);if(sw>0.3)comic('TOO LATE',W*0.6,H*0.25,100,t,a+1.5,{life:1.0,fill:'#FF6A6A'})}],
  // 25.41 ace ace ace
  [25.69,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.8);RK(s,0,'shocked');serveBall(s,0.75+seg(t,a,b)*0.4,-1);shotZ(s,[2.5,1.5,4.5],[0,1.3,0],zoomPunch(t,a,0.1));stamp('ACE!',W*0.3,H*0.3,140,'#D8F23A',t,a)}],
  [26.33,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.8);RK(s,0,'scared',{yaw:0.6});serveBall(s,0.75+seg(t,a,b)*0.4,1);shotZ(s,[-2.5,1.6,4.5],[0,1.3,0],zoomPunch(t,a,0.1));stamp('ACE!',W*0.7,H*0.3,150,'#D8F23A',t,a,0.1)}],
  [27.13,(t,a,b)=>{const s=SP('tennis',GRASS,t,1.0);RK(s,0.2,'panic',{yaw:(t-a)*8});serveBall(s,0.75+seg(t,a,b)*0.4,-0.2);shotZ(s,[0,2.4,5.5],[0,1.3,0],zoomPunch(t,a,0.12));stamp('ACE!!',W*0.5,H*0.25,170,'#D8F23A',t,a,0)}],
  // 27.13 game over before I blinked
  [29.08,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.3);RK(s,0,'sleepy');shotZ(s,[0.3,2.0,-2.2],[0.3,1.9,0.6]);eyelids(Math.sin(PI*seg(t,a+0.6,b-0.2))*0.9);bigWord('GAME OVER',W*0.5,H*0.2,140,t,a+0.15,'#FF4A4A')}],
  // 29.08 the crowd goes ooh
  [TT,(t,a,b)=>{const s=SP('tennis',GRASS,t,1.2);RK(s,0,'sad',{headPitch:0.35});const k=seg(t,a,b);shotZ(s,[lerp(-8,-5,k),3.0,6.5],[0,1.6,-2]);comic('OOOOH',W*0.5,H*0.25,150,t,a+0.6,{life:1.5,fill:'#fff'});tear(W*0.62,H*0.48,1,t)}],
  ]);
  vignette();hudSp(tg);cap16(tg)};
