// ===== Chapter 5: basketball (global 149.642 - 177.168) =====
const T0=149.642,TT=27.526;
const UP2={reachL:[0.32,2.55,0.25],reachR:[-0.32,2.55,0.25],curlL:0,curlR:0};
function dunker(s,k,x=0.35){const p=s.pro(4,0xFF8A3D,{});p.root.position.set(x,0.95*Math.sin(PI*clamp(k)),0.95);p.root.rotation.y=PI;proDunk(p,k);return p}
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({headphones:1});
  runShots(t,[
  [2.02,(t,a,b)=>{const s=SP('court',NIGHTSKY,t,0.8);const k=ease(seg(t,0,b));shotZ(s,[lerp(-9,-5,k),lerp(7,4,k),lerp(12,8,k)],[0,2,0]);spIntro(t,5,'BASKETBALL','#FF8A3D',4)}],
  // round five: basketball - dribbling
  [3.61,(t,a,b)=>{const s=SP('court',NIGHTSKY,t,0.5);const d=Math.abs(Math.sin(t*6));G(s,0,2.4,0,P(t,'happy',{reachR:[-0.35,0.75+0.5*d,0.75],curlR:0.2}));s.ball('basket',[-0.35,0.2+0.75*d,3.3],1,t);shotZ(s,[1.6,1.6,7.4],[0,1.3,2.4]);pill('ROUND 5',W*0.5,H*0.12,64,'#FF8A3D','#111',t,a,b)}],
  // 3.61 the rim is ten feet
  [5.42,(t,a,b)=>{const s=SP('court',NIGHTSKY,t,0.4);G(s,0,1.4,PI,P(t,'shocked',{headPitch:-0.45}));const k=ease(seg(t,a,b));shotZ(s,[1.6,lerp(1.0,1.6,k),4.8],[0,lerp(1.4,3.0,k),0]);const [rx,ry]=scr(s,[0,3.05,-0.12]),[fx,fy]=scr(s,[0,0,-0.12]);
    g.save();g.strokeStyle=YEL;g.lineWidth=8;g.setLineDash([16,10]);g.beginPath();g.moveTo(rx+160,ry);g.lineTo(fx+160,fy);g.stroke();g.restore();bigWord('10 FT',W*0.24,H*0.55,150,t,a+0.4,YEL)}],
  // 5.42 about three meters
  [6.77,(t,a,b)=>{clear3d();setBG('blue');hoop2D(W*0.3,H*0.42,1.4);bigWord('3.05 m',W*0.66,H*0.45,190,t,a+0.05,YEL)}],
  // 6.77 to dunk, hand well above it (pro dunk)
  [9.41,(t,a,b)=>{const s=SP('court',NIGHTSKY,t,0.9);const k=seg(t,a,a+1.6);dunker(s,k);const bk=seg(t,a+0.9,a+1.25);s.ball('basket',[0.2,lerp(3.45,2.5,bk),-0.12]);s.hoopNet.rotation.y=bk>0&&bk<1?Math.sin(t*40)*0.25:0;
    shotZ(s,[3.2,2.6,6],[0,2.7,0]);if(bk>0.4){comic('SLAM!',W*0.72,H*0.3,120,t,a+1.0,{life:0.8,fill:YEL});flash(t,a+1.0,0.1)}pill('HAND ABOVE THE RIM',W*0.5,H*0.12,60,'#fff','#111',t,a+0.1,b)}],
  // 9.41 average guy reaches 2.3 m standing flat
  [13.25,(t,a,b)=>{const s=SP('court',NIGHTSKY,t,0.3);G(s,0,0.6,PI*0.68,P(t,'determined',{...UP2}));shotZ(s,[4.6,1.8,3.6],[0,1.9,0.4]);dunkRuler(W*0.78,H*0.74,0.85,seg(t,a,b)*0.95,0,t);pill('STANDING REACH',W*0.35,H*0.12,60,YEL,'#111',t,a+0.1,b)}],
  // 13.25 need to jump ~85 cm
  [16.07,(t,a,b)=>{clear3d();setBG('neon');dunkRuler(W*0.32,H*0.7,0.95,0.5+seg(t,a,a+1.6)*0.5,0.85,t);bigWord('JUMP 85 cm',W*0.7,H*0.4,120,t,a+0.9,'#5BE37A');txt('TO REACH THE RIM',W*0.7,H*0.56,50,{fill:'#fff',sw:10})}],
  // 16.07 that's 33 inches
  [17.7,(t,a,b)=>{clear3d();setBG('blue');const [sx,sy]=shake(t,a+0.1,10,0.3);bigWord('33 INCHES',W*0.5+sx,H*0.45+sy,200,t,a+0.05,YEL);g.save();g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=8;rr(W*0.2,H*0.66,W*0.6,70,10);g.fill();g.stroke();for(let i=0;i<=33;i++){const x=W*0.2+W*0.6*i/33;g.beginPath();g.moveTo(x,H*0.66);g.lineTo(x,H*0.66+(i%4?24:44));g.stroke()}g.restore()}],
  // 17.70 most untrained people jump 40-50 cm
  [19.4,(t,a,b)=>{const s=SP('court',NIGHTSKY,t,0.4);const ph=((t-a)%1.1)/1.1,h=0.42*Math.sin(PI*Math.min(1,ph*1.3));G(s,0,0.6,PI*0.68,P(t,h>0.1?'excited':'determined',{...UP2,legL:[0.3,0.5,0],legR:[0.3,0.5,0]}),h);shotZ(s,[4.6,1.8,3.6],[0,2.0,0.4]);bigWord('40–50 cm',W*0.3,H*0.2,110,t,a+0.2,'#3FF0FF')}],
  [21.19,(t,a,b)=>{clear3d();setBG('neon');dunkRuler(W*0.32,H*0.7,0.95,1,0.45,t);const k=seg(t,a,a+0.8);if(k>0.5){g.save();g.strokeStyle='#FF4A4A';g.lineWidth=10;g.setLineDash([12,10]);const y1=H*0.88+0.85*(-230)*0+0;g.restore()}bigWord('NOT ENOUGH',W*0.7,H*0.4,120,t,a+0.4,'#FF4A4A');txt('GAP: ~40 cm',W*0.7,H*0.56,60,{fill:'#fff',sw:12})}],
  // 21.19 pros jump that high AND they're way taller
  [23.66,(t,a,b)=>{const s=SP('court',NIGHTSKY,t,0.4);const p=s.pro(4,0xFF8A3D,{});p.root.position.set(-1.1,0,1.6);p.root.rotation.y=0.15;p.root.scale.setScalar(1.7);p.pose({aLx:-0.2,aLz:0.6,aRx:-0.2,aRz:-0.6,eL:-1.8,eR:-1.8});G(s,0.7,1.6,-0.25,P(t,'shocked',{headPitch:-0.45,headYaw:-0.4,look:-0.6}));
    shotZ(s,[0.2,2.2,10.5],[-0.2,2.3,1.6]);bigWord('WAY TALLER',W*0.76,H*0.42,110,t,a+0.6,YEL);const [hx,hy]=scr(s,[-1.1,3.6,1.6]),[gx,gy]=scr(s,[0.7,2.15,1.6]);g.save();g.strokeStyle='#fff';g.lineWidth=5;g.setLineDash([10,8]);g.beginPath();g.moveTo(hx-120,hy);g.lineTo(gx+200,hy);g.moveTo(gx-120,gy);g.lineTo(gx+200,gy);g.stroke();g.restore()}],
  // 23.66 me? / I touch the net
  [24.94,(t,a,b)=>{const s=SP('court',NIGHTSKY,t,0.6);const k=seg(t,a+0.2,b),h=0.5*Math.sin(PI*k);G(s,0,0.42,PI*0.62,P(t,k>0.3&&k<0.8?'excited':'determined',{reachL:[0.05,2.6,0.4],reachR:[-0.25,2.5,0.3],curlL:0,curlR:0.3,legL:[0.4,0.7,0],legR:[0.3,0.6,0]}),h);
    shotZ(s,[3.9,2.4,-0.6],[0,2.4,0.3]);if(k>0.45&&k<0.6){comic('TAP',W*0.62,H*0.25,90,t,a+0.75,{life:0.4,fill:YEL})}bigWord('ME?',W*0.2,H*0.25,140,t,a,YEL)}],
  // 24.94 on a good day
  [25.71,(t,a,b)=>{const s=SP('court',NIGHTSKY,t,0.3);G(s,0,0.6,0,P(t,'smug',{armL:[0.9,0.9],armR:[0.9,-0.9],bendL:2.2,bendR:2.2}));shotZ(s,[0.6,2.1,4.0],[0,1.9,0.6],zoomPunch(t,a,0.08));comic('ON A GOOD DAY',W*0.5,H*0.2,90,t,a+0.05,{life:0.8,fill:'#fff'})}],
  // 25.71 time for a ladder
  [26.63,(t,a,b)=>{const s=SP('court',NIGHTSKY,t,0.6);s.ladder.visible=true;s.ladder.position.set(0,0,0.75);s.ladder.scale.setScalar(pop(t,a,0.35));G(s,0.9,1.0,0.3,P(t,'excited',{reachR:[-0.4,1.2,0.6],curlR:0.2}));holdAt('basketH',[-0.4,1.25,0.75]);shotZ(s,[3.5,2.2,4.6],[0.2,1.8,0.5]);stamp('LADDER!',W*0.3,H*0.2,120,YEL,t,a+0.15)}],
  // 26.63 that counts, right?
  [TT,(t,a,b)=>{const s=SP('court',NIGHTSKY,t,1.2);s.ladder.visible=true;s.ladder.position.set(0,0,0.75);const k=seg(t,a,a+0.5);G(s,0,1.05,PI*0.7,P(t,k>=1?'smug':'excited',{reachR:[-0.05,lerp(2.1,2.35,k),lerp(0.4,0.95,k)],reachL:[0.35,1.5,0.4],curlR:0.2,curlL:1}),1.05);
    if(k<1)holdAt('basketH',[-0.05,lerp(2.15,2.4,k),lerp(0.45,1.0,k)]);else s.ball('basket',[0,lerp(2.9,2.3,seg(t,a+0.5,a+0.8)),-0.12]);s.hoopNet.rotation.y=k>=1?Math.sin(t*40)*0.2*(1-seg(t,a+0.5,b)):0;shotZ(s,[4.3,3.0,-0.5],[0,2.6,0.6]);if(k>=1){comic('COUNTS?',W*0.72,H*0.25,100,t,a+0.5,{life:0.9,fill:YEL});confetti(t,a+0.5,40)}flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudSp(tg);cap16(tg)};
