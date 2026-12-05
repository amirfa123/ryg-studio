// ===== Chapter 1: baseball (global 24.315 - 55.897) =====
const T0=24.315,TT=31.582;
const BAT=(s,a,expr,o={})=>G(s,-1.0,0,PI/2,P(0,expr,{...batPose(a),legL:[0.15,0.25,0,0.12],legR:[-0.1,0.25,0,-0.12],...o}));
function pitch(s,k0,t,dur=0.5){const p=s.pro(0,0xE23B3B,{cap:0xE23B3B,glove:1});p.root.position.set(0,0.25,-18.4);p.root.rotation.y=0;proThrow(p,seg(t,k0,k0+0.7));const bk=seg(t,k0+0.62,k0+0.62+dur);
  if(bk>0&&bk<1)s.ball('baseball',[lerp(0.2,0,bk),lerp(2.5,1.05,bk),lerp(-17.4,1.25,bk)],1.3);return bk}
const TVCAM=[2.6,4.8,-31],TVLOOK=[-0.5,1.3,0];
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({snapback:1,capColor:0xE23B3B});
  runShots(t,[
  // card
  [2.06,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.7);const k=ease(seg(t,0,b));shotZ(s,[lerp(-14,-6,k),lerp(14,7,k),lerp(10,6,k)],[0,0,-8]);spIntro(t,1,'BASEBALL','#E23B3B',0)}],
  // round one: baseball - walk to the plate
  [3.41,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.5);const k=seg(t,a,b);G(s,lerp(-4,-1.0,k),lerp(2,0,k),PI*0.35,{...walk(t,8),...guy.life(t),expr:'determined',...batPose(0)});shotZ(s,[-3,1.6,5.5],[-1.8,1.3,0]);pill('ROUND 1',W*0.5,H*0.12,64,'#E23B3B','#fff',t,a,b)}],
  // 3.41 pro fastball ~100 mph
  [5.0,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.5);BAT(s,0,'determined');const bk=pitch(s,a,t);shotZ(s,TVCAM,TVLOOK,2.3);if(bk>0)comic('ZIP',W*0.6,H*0.45,80,t,a+0.75,{life:0.4,fill:'#fff'})}],
  [6.75,(t,a,b)=>{clear3d();setBG('blue');const k=easeOut(seg(t,a,a+1.0));radar(W*0.35,H*0.48,lerp(0,100,k),'MPH','PRO FASTBALL',t);sportIcon(0,W*0.72,H*0.45,2.2*zoomPunch(t,a+1.0,0.15));speedLines(t,0.4);if(k>=1)bigWord('≈160 KM/H',W*0.72,H*0.78,70,t,a+1.05,'#fff')}],
  // 6.75 fastest ever ~105
  [8.5,(t,a,b)=>{clear3d();setBG('red');const k=easeOut(seg(t,a,a+1.1));const [sx,sy]=shake(t,a+1.1,12,0.4);radar(W*0.35+sx,H*0.48+sy,lerp(100,105,k),'MPH','FASTEST EVER CLOCKED',t,'#FF6A6A');if(k>=1)stamp('RECORD',W*0.73,H*0.45,110,'#FFD23F',t,a+1.1)}],
  [10.11,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.5);const k=seg(t,a,b);const z=lerp(-14,-3,k);s.ball('baseball',[0.1,lerp(2.2,1.4,k),z],1.6,t*30);s.catcher.root.visible=false;shotZ(s,[1.2,1.8,z+2.6],[0.1,1.6,z]);
    tint('rgba(255,210,120,1)',0.12);replayTag(t);bigWord('105 MPH',W*0.5,H*0.2,140,t,a+0.1,YEL);speedLines(t,0.5)}],
  // 10.11 hand to plate 0.4 s
  [12.2,(t,a,b)=>{clear3d();setBG('neon');const k=seg(t,a+0.2,a+1.4);panel(W*0.5,H*0.48,1400,300);const x0=W*0.5-560,x1=W*0.5+560;g.strokeStyle='#fff';g.lineWidth=8;g.setLineDash([20,14]);g.beginPath();g.moveTo(x0,H*0.5);g.lineTo(x1,H*0.5);g.stroke();g.setLineDash([]);
    txt('PITCHER',x0,H*0.38,36,{fill:'#FF8A8A',sw:8});txt('HOME PLATE',x1,H*0.38,36,{fill:'#BFE6FF',sw:8});txt('18.4 m',W*0.5,H*0.62,44,{fill:'#fff',sw:8});sportIcon(0,lerp(x0,x1,ease(k)),H*0.5,0.9);if(k>0)streak(lerp(x0,x1,ease(k))-260,H*0.5,lerp(x0,x1,ease(k))-30,H*0.5,'#fff',20);
    stopwatch(W*0.5,H*0.2,90,(t-a)*20);bigWord((0.4*k).toFixed(2)+' s',W*0.82,H*0.22,90,t,a,YEL)}],
  [13.78,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.5);BAT(s,0,'shocked');const ph=((t-a)%0.8)/0.8;const bk=clamp(ph/0.5);s.ball('baseball',[lerp(0.2,0,bk),lerp(2.5,1.05,bk),lerp(-17.4,1.25,bk)],1.4);const p=s.pro(0,0xE23B3B,{cap:0xE23B3B,glove:1});p.root.position.set(0,0.25,-18.4);proThrow(p,1);
    shotZ(s,[17,3.2,-8.5],[0,1.4,-8.5],0.62);bigWord('0.4 SECONDS',W*0.5,H*0.18,130,t,a+0.05,YEL)}],
  // 13.78 batter doesn't get all of that
  [15.71,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.4);BAT(s,0,'confused',{headYaw:-0.4+0.2*Math.sin(t*3)});s.catcher.root.visible=false;shotZ(s,[1.2,2.2,-2.2],[-1.0,2.0,0],zoomPunch(t,a,0.08));bigWord('NOT EVEN!',W*0.72,H*0.24,120,t,a+0.6,'#FF6A6A')}],
  // 15.71 decide in 1/4 second
  [17.6,(t,a,b)=>{clear3d();setBG('blue');timeBar(W*0.5,H*0.5,1100,seg(t,a,a+1.4),0.4,0.25,'0.4 s TOTAL','DECIDE: 0.25 s',t);brain2D(W*0.14,H*0.22,0.55,{t,shake:4});bigWord('SWING OR NOT?',W*0.55,H*0.2,90,t,a+0.9,'#fff')}],
  [19.15,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.4);BAT(s,0,'thinking',{look:Math.sin(t*14)*0.8});s.catcher.root.visible=false;shotZ(s,[0.6,2.05,-1.6],[-1.0,2.0,0]);comic('HURRY!',W*0.75,H*0.3,100,t,a+0.2,{life:1.0,fill:YEL});sweat(W*0.4,H*0.3,1,t)}],
  // 19.15 pros read the pitcher's hand
  [20.8,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.4);const p=s.pro(0,0xE23B3B,{cap:0xE23B3B,glove:1});p.root.position.set(0,0.25,-18.4);proThrow(p,lerp(0.25,0.55,seg(t,a,b)));shotZ(s,[-2.5,2.6,-13],[0,2.6,-18.4]);
    eyeIcon(W*0.18,H*0.25,1.3);arrow(W*0.27,H*0.27,W*0.45,H*0.32,'#3FF0FF',18);pill('READ THE HAND',W*0.5,H*0.12,64,'#3FF0FF','#111',t,a+0.05,b)}],
  [22.42,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.4);const p=s.pro(0,0xE23B3B,{cap:0xE23B3B,glove:1});p.root.position.set(0,0.25,-18.4);proThrow(p,seg(t,a,a+0.8));const bk=seg(t,a+0.62,a+1.12);if(bk>0&&bk<1)s.ball('baseball',[lerp(0.2,0,bk),lerp(2.5,1.05,bk),lerp(-17.4,1.25,bk)],1.3);
    BAT(s,clamp(seg(t,a+0.6,a+0.95)),'determined');shotZ(s,TVCAM,TVLOOK,2.3);bigWord('BEFORE IT LEAVES',W*0.5,H*0.2,90,t,a+0.1,'#fff')}],
  // 22.42 me? / swing after it's in the glove
  [23.3,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.4);BAT(s,0,'smug');s.catcher.root.visible=false;shotZ(s,[0.8,2.1,-2.4],[-1.0,2.0,0],zoomPunch(t,a,0.1));bigWord('ME?',W*0.72,H*0.3,170,t,a+0.05,YEL)}],
  [25.05,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.4);const bk=pitch(s,a-0.4,t,0.45);const sw=seg(t,a+0.95,a+1.35);BAT(s,sw,sw>0.2?'shocked':'determined');shotZ(s,[-5.5,1.6,3.2],[-0.6,1.2,0]);
    if(bk>=1)comic('THUMP',W*0.62,H*0.62,70,t,a+0.67,{life:0.5,fill:'#fff'});if(sw>0.3)comic('WHIFF',W*0.3,H*0.3,100,t,a+1.1,{life:0.6,fill:YEL})}],
  // 25.05 strike one / two / three
  [25.96,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.6);BAT(s,1,'sad');s.catcher.root.visible=false;shotZ(s,[2.5,1.4,4.0],[-0.8,1.4,0],zoomPunch(t,a,0.08));stamp('STRIKE 1',W*0.5,H*0.25,130,'#FF4A4A',t,a)}],
  [26.82,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.7);BAT(s,1,'confused',{yaw:(t-a)*7});s.catcher.root.visible=false;shotZ(s,[-3,2.5,-4],[-1,1.3,0],zoomPunch(t,a,0.08));stamp('STRIKE 2',W*0.5,H*0.25,130,'#FF4A4A',t,a)}],
  [27.7,(t,a,b)=>{const s=SP('diamond',GRASS,t,0.9);BAT(s,1,'sad',{yaw:(t-a)*9,headPitch:0.3});shotZ(s,[0,6,3],[-1,1,0],zoomPunch(t,a,0.1));stamp('STRIKE 3',W*0.5,H*0.25,140,'#FF4A4A',t,a);if(t>a+0.3)stamp("YOU'RE OUT",W*0.5,H*0.75,90,'#fff',t,a+0.3,0.08)}],
  // 27.7 but wait
  [28.45,(t,a,b)=>{clear3d();setBG('#111');const [sx,sy]=shake(t,a,14,0.4);bigWord('BUT WAIT...',W/2+sx,H*0.48+sy,190,t,a+0.02,'#FF4A4A')}],
  // 28.45 baseball was the slow one
  [29.86,(t,a,b)=>{clear3d();setBG('blue');const k=seg(t,a,a+1.2);vsBars(W*0.5,H*0.52,[['BASEBALL',169,'#F6F3EA',null,'169 km/h'],['TENNIS SERVE',263,'#D8F23A',null,'263 km/h']],k,263,t);bigWord('THE SLOW ONE?!',W*0.5,H*0.16,100,t,a+0.15,YEL)}],
  [TT,(t,a,b)=>{const s=SP('tennis',GRASS,t,0.6);const k=seg(t,a,b);s.ball('tennis',[0.2,lerp(1.2,1.6,k),lerp(-22,-1,k)],1.5,t*20);shotZ(s,[0.8,1.7,lerp(-17,1,k)],[0.2,1.5,lerp(-22,-1,k)]);speedLines(t,0.8);bigWord('EVEN FASTER',W*0.5,H*0.2,140,t,a+0.2,'#D8F23A');flash(t,b-0.12,0.12)}],
  ]);
  vignette();hudSp(tg);cap16(tg)};
