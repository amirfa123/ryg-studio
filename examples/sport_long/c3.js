// ===== Chapter 3: soccer (global 87.018 - 115.482) =====
const T0=87.018,TT=28.464;
const KEEP=(s,expr,o={},x=0)=>G(s,x,-0.7,PI,P(0,expr,{...glovesAt([0.78,1.35,0.45],[-0.78,1.35,0.45]),legL:[0.1,0.35,0,0.18],legR:[0.1,0.35,0,-0.18],jump:-0.06,...o}));
function shooter(s,k){const p=s.pro(2,0x2E6FD0,{});p.root.position.set(-0.7,0,-12.4);p.root.rotation.y=0.05;proKick(p,k);return p}
function shotBall(s,k,tx=2.6,ty=1.7){if(k<=0)return;const kk=Math.min(k,1);s.ball('soccer',[lerp(0,tx,kk),lerp(0.2,ty,kk),lerp(-11,0.9,kk)],1.0,k*20);s.goalNet.position.z=1.6+(k>=1?0.5*Math.max(0,1-(k-1)*4):0)}
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({snapback:1,capColor:0x2E9E5B});
  runShots(t,[
  [2.02,(t,a,b)=>{const s=SP('soccer',GRASS,t,0.6);const k=ease(seg(t,0,b));shotZ(s,[lerp(-10,-4,k),lerp(10,5,k),lerp(8,5,k)],[0,1,-6]);spIntro(t,3,'SOCCER','#2E6FD0',2)}],
  // round three: soccer / you're the goalkeeper
  [3.62,(t,a,b)=>{const s=SP('soccer',GRASS,t,0.5);const k=seg(t,a,b);G(s,lerp(-3,0,k),-0.7,PI*0.8,{...walk(t,8),...guy.life(t),expr:'happy',...glovesAt([0.75,1.2,0.45],[-0.75,1.2,0.45])});shotZ(s,[1.5,1.7,-7],[0,1.4,-1]);pill('ROUND 3',W*0.5,H*0.12,64,'#2E6FD0','#fff',t,a,b)}],
  [4.76,(t,a,b)=>{const s=SP('soccer',GRASS,t,0.5);const c=Math.abs(Math.sin(t*9));KEEP(s,'excited',glovesAt([0.2+0.3*c,1.45,0.6],[-0.2-0.3*c,1.45,0.6]));glovesAt([0.2+0.3*c,1.45,0.6],[-0.2-0.3*c,1.45,0.6]);shotZ(s,[0.4,1.8,-5],[0,1.6,-0.7],zoomPunch(t,a,0.08));bigWord('YOU = KEEPER',W*0.5,H*0.18,110,t,a+0.1,YEL);if(c>0.95)comic('CLAP',W*0.75,H*0.5,60,t,t-0.01,{life:0.2,fill:'#fff'})}],
  // 4.76 pro shots 100+ km/h
  [6.6,(t,a,b)=>{const s=SP('soccer',GRASS,t,0.6);KEEP(s,'determined');shooter(s,seg(t,a,a+0.8));shotBall(s,seg(t,a+0.7,a+1.15));shotZ(s,[-3.6,1.6,-17],[0,1.2,-4]);if(t>a+1.15)comic('BANG',W*0.7,H*0.35,90,t,a+1.15,{life:0.5,fill:YEL})}],
  [8.1,(t,a,b)=>{clear3d();setBG('blue');const k=easeOut(seg(t,a,a+0.9));radar(W*0.35,H*0.48,lerp(0,100,k),'KM/H','PRO SHOT',t,'#7FD3FF');sportIcon(2,W*0.72,H*0.45,2.2*zoomPunch(t,a+0.9,0.15));bigWord('100+',W*0.72,H*0.78,90,t,a+0.95,'#fff');speedLines(t,0.5)}],
  // 8.10 hardest shot ever? 9.78 about 210
  [9.78,(t,a,b)=>{clear3d();setBG('red');const k=easeOut(seg(t,a,a+1.5));radar(W*0.35,H*0.48,lerp(100,190,k),'KM/H','HARDEST SHOT EVER?',t,'#FF6A6A');qmarks(W*0.75,H*0.4,t,a,3,YEL)}],
  [11.16,(t,a,b)=>{clear3d();setBG('red');const k=easeOut(seg(t,a,a+0.4));const [sx,sy]=shake(t,a+0.4,12,0.4);radar(W*0.35+sx,H*0.48+sy,lerp(190,210,k),'KM/H','HARDEST SHOT EVER',t,'#FF6A6A');stamp('RECORD',W*0.73,H*0.45,110,'#FFD23F',t,a+0.4)}],
  // 11.16 from the spot, 11 m, under half a second
  [13.4,(t,a,b)=>{const s=SP('soccer',GRASS,t,0.4);KEEP(s,'scared');shotZ(s,[15,7.5,-5.5],[0,0.5,-5.5]);const [x0,y0]=scr(s,[0,0.05,-11]),[x1,y1]=scr(s,[0,0.05,0]);const k=ease(seg(t,a,a+1.0));
    g.save();g.strokeStyle=YEL;g.lineWidth=10;g.setLineDash([22,14]);g.beginPath();g.moveTo(x0,y0);g.lineTo(lerp(x0,x1,k),lerp(y0,y1,k));g.stroke();g.restore();if(k>0.6)txt('11 m',(x0+x1)/2,(y0+y1)/2-60,70,{fill:YEL,sw:14});s.ball('soccer',[0,0.2,-11]);pill('PENALTY SPOT',W*0.5,H*0.12,60,'#fff','#111',t,a,b)}],
  [14.9,(t,a,b)=>{const s=SP('soccer',GRASS,t,0.6);KEEP(s,'shocked');shooter(s,seg(t,a,a+0.6));shotBall(s,seg(t,a+0.5,a+0.92),-2.3,0.9);shotZ(s,[0.3,1.7,-14.5],[0,1.2,-2],1.2);speedLines(t,0.4)}],
  [16.73,(t,a,b)=>{clear3d();setBG('neon');const k=seg(t,a,a+1.2);stopwatch(W*0.3,H*0.5,170,k*24);bigWord('< 0.5 s',W*0.68,H*0.45,180,t,a+0.6,YEL);if(k>=1)comic('ALREADY IN',W*0.68,H*0.72,70,t,a+1.25,{life:0.6,fill:'#fff'})}],
  // 16.73 goal is 7.3 m wide
  [19.56,(t,a,b)=>{const s=SP('soccer',GRASS,t,0.4);KEEP(s,'confused',{headYaw:0.6*Math.sin(t*2)});const k=ease(seg(t,a,b));shotZ(s,[0,1.4,lerp(-9,-12,k)],[0,1.3,0]);const [lx,ly]=scr(s,[-3.66,2.9,0]),[rx,ry]=scr(s,[3.66,2.9,0]);const e=ease(seg(t,a+0.3,a+1.0));
    arrow((lx+rx)/2,ly,lerp((lx+rx)/2,lx,e),ly,YEL,16);arrow((lx+rx)/2,ry,lerp((lx+rx)/2,rx,e),ry,YEL,16);if(e>0.8)bigWord('7.32 m',W*0.5,ly-90,110,t,a+1.0,YEL)}],
  // 19.56 can't cover it
  [21.14,(t,a,b)=>{clear3d();setBG('teal');goal2D(W*0.5,H*0.45,1.25,seg(t,a,b-0.2),t);bigWord("CAN'T COVER IT",W*0.5,H*0.12,100,t,a+0.6,'#FF6A6A')}],
  // 21.14 keepers guess and dive early
  [23.73,(t,a,b)=>{const s=SP('soccer',GRASS,t,0.5);const lean=Math.sin(t*3)*0.25;KEEP(s,'thinking',{look:Math.sin(t*3)*0.8});holder.rotation.z=lean*0.3;shotZ(s,[0.6,1.9,-5.5],[0,1.5,-0.7]);
    arrow(W*0.42,H*0.3,W*0.18,H*0.3,'#FF4A4A',22);arrow(W*0.58,H*0.3,W*0.82,H*0.3,'#5BE37A',22);txt('LEFT?',W*0.18,H*0.2,56,{fill:'#FF8A8A',sw:10});txt('RIGHT?',W*0.82,H*0.2,56,{fill:'#7FF09A',sw:10});pill('GUESS + DIVE EARLY',W*0.5,H*0.1,56,YEL,'#111',t,a+0.9,b)}],
  // 23.73 so I dive / 24.57 wrong way
  [25.56,(t,a,b)=>{const s=SP('soccer',GRASS,t,0.7);const dk=ease(seg(t,a,a+0.55));G(s,lerp(0,-1.7,dk),-0.7,PI,P(t,dk>0.3?'panic':'determined',{reachL:[0.35,2.55,0.3],reachR:[-0.35,2.55,0.3],curlL:0.2,curlR:0.2,legL:[0.4,0.6,0],legR:[-0.2,0.3,0]}),0.55*Math.sin(PI*dk)+dk*0.35);holder.rotation.z=-1.35*dk;props.gloves.visible=false;
    shooter(s,seg(t,a,a+0.6));shotBall(s,seg(t,a+0.55,a+0.95),2.5,1.6);shotZ(s,[0,2.2,-12.5],[0,1.2,0],zoomPunch(t,a+0.95,0.1));if(t>a+0.95)stamp('WRONG WAY',W*0.5,H*0.22,120,'#FF4A4A',t,a+0.95)}],
  // 25.56 of course
  [26.3,(t,a,b)=>{const s=SP('soccer',GRASS,t,0.9);G(s,-1.7,-0.7,PI,P(t,'sad',{reachL:[0.35,2.55,0.3],reachR:[-0.35,2.55,0.3]}),0.35);holder.rotation.z=-1.35;s.ball('soccer',[2.5,0.25,1.4]);shotZ(s,[-0.6,1.7,-6.0],[-1.6,0.5,-0.7],zoomPunch(t,a,0.08));comic('OF COURSE',W*0.62,H*0.3,90,t,a,{life:0.8,fill:'#fff'})}],
  // 26.30 but wait
  [27.02,(t,a,b)=>{clear3d();setBG('#111');const [sx,sy]=shake(t,a,14,0.4);bigWord('BUT WAIT...',W/2+sx,H*0.48+sy,190,t,a+0.02,'#FF4A4A')}],
  // 27.02 the next sport hits back
  [TT,(t,a,b)=>{const s=SP('gridiron',GRASS,t,0.8);const p=s.pro(3,0x2A2A35,{helmet:0xC2233A,pads:1});const k=seg(t,a,b);p.root.position.set(0,0,lerp(-10,-2,k));p.run(t,14);shotZ(s,[0.3,1.4,3.5],[0,1.7,-5],zoomPunch(t,b-0.25,0.2));tint('#8E1B2E',0.3);bigWord('HITS BACK',W*0.5,H*0.2,150,t,a+0.15,'#FF4A4A');flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudSp(tg);cap16(tg)};
