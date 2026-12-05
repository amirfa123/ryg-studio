// ===== Chapter 4: American football (global 115.482 - 149.642) =====
const T0=115.482,TT=34.16;
const HOLDFB={reachL:[0.32,1.22,0.62],reachR:[-0.32,1.22,0.62],curlL:0.8,curlR:0.8};
function lineman(s,i,x,z,ry=PI){const p=s.pro(3+i,i%2?0x2A2A35:0x3A3A48,{helmet:0xC2233A,pads:1});p.root.position.set(x,0,z);p.root.rotation.y=ry;return p}
function chair2D(x,y,s,k){g.save();g.translate(x,y);g.scale(s,s);g.lineCap='round';g.lineWidth=16;const f=clamp(k);
  g.strokeStyle='#111';const back=lerp(-1.2,-0.15,f),seatA=lerp(0,-1.2,f);const sx=Math.cos(seatA)*160,sy=Math.sin(seatA)*160;const bx=Math.cos(back)*200,by=Math.sin(back)*200;
  for(const [c,w] of [['#111',22],['#3FF0FF',12]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(0,0);g.lineTo(sx,sy);g.moveTo(0,0);g.lineTo(-bx*0.2+Math.cos(back+PI)*0,0);g.moveTo(0,0);g.lineTo(Math.cos(back+PI)*-200*-1,Math.sin(back+PI)*200);g.moveTo(0,0);g.lineTo(lerp(-120,-20,f),lerp(170,20,f));g.moveTo(sx,sy);g.lineTo(sx+lerp(20,10,f),sy+lerp(170,20,f));g.stroke()}
  g.fillStyle='rgba(255,138,61,0.85)';g.beginPath();g.moveTo(0,0);g.lineTo(sx,sy);g.lineTo(sx+Math.cos(back+PI)*10,sy-10);g.closePath();g.fill();g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({snapforward:1,capColor:0x2E6FD0});
  runShots(t,[
  [2.02,(t,a,b)=>{const s=SP('gridiron',GRASS,t,0.7);const k=ease(seg(t,0,b));for(let i=0;i<3;i++){const p=lineman(s,i,(i-1)*1.8,-7);p.pose({lL:-0.8,lR:-0.4,kL:1.4,kR:1.0,dy:-0.35,lean:0.9,aRx:-0.9,aLx:-0.3})}shotZ(s,[lerp(12,7,k),lerp(9,4,k),lerp(4,2,k)],[0,1,-6]);spIntro(t,4,'FOOTBALL','#8A4A22',3)}],
  // round four: american football
  [4.16,(t,a,b)=>{const s=SP('gridiron',GRASS,t,0.5);G(s,0,0,PI*0.85,P(t,'happy',HOLDFB));s.ball('football',[0.15,1.25,-0.62],1.2);shotZ(s,[2.0,1.8,-4.8],[0,1.5,0]);pill('ROUND 4',W*0.5,H*0.12,64,'#8A4A22','#fff',t,a,b)}],
  // 4.16 now it gets scary
  [5.38,(t,a,b)=>{const s=SP('gridiron',NIGHTSKY,t,0.2);G(s,0,0,PI,P(t,'scared',{...HOLDFB,headYaw:0.3*Math.sin(t*6)}));s.ball('football',[0,1.25,-0.62],1.2);for(let i=0;i<3;i++){const p=lineman(s,i,(i-1)*1.8,-5,0);p.pose({aLx:-0.3,aRx:-0.3,lean:0.15})}shotZ(s,[1.0,1.4,2.8],[0,1.7,-3]);
    tint('#000',0.35+0.25*(Math.sin(t*23)>0.6?1:0));bigWord('SCARY',W*0.5,H*0.2,170,t,a+0.1,'#FF4A4A')}],
  // 5.38 130+ kg and still sprint
  [7.6,(t,a,b)=>{const s=SP('gridiron',GRASS,t,0.5);const p=lineman(s,0,0,-2.5,0.4);p.pose({aLx:-0.2,aLz:0.7,aRx:-0.2,aRz:-0.7,eL:-1.8,eR:-1.8});const k=ease(seg(t,a,b));shotZ(s,[lerp(3,2,k),0.8,lerp(-6,-7,k)],[0,1.9,-2.5]);
    weightPanel(W*0.78,H*0.4,lerp(0,130,easeOut(seg(t,a,a+1.0))),'KG+','PRO LINEMAN','#FF4A4A')}],
  [9.65,(t,a,b)=>{const s=SP('gridiron',GRASS,t,0.8);const p=lineman(s,0,0,0,PI);const k=seg(t,a,b);p.root.position.z=lerp(10,-14,k);p.run(t,15);shotZ(s,[-7,1.8,lerp(4,-10,k)],[0,1.6,lerp(10,-14,k)]);speedLines(t,0.8);bigWord('AND STILL SPRINT',W*0.5,H*0.18,100,t,a+0.1,YEL)}],
  // 9.65 sensors inside helmets
  [12.87,(t,a,b)=>{clear3d();setBG('blue');helmet2D(W*0.36,H*0.55,1.6*zoomPunch(t,a,0.08),t,0.5+0.5*Math.sin(t*6));pill('SENSORS INSIDE',W*0.36,H*0.15,64,'#3FF0FF','#111',t,a+0.2,b);for(let i=0;i<4;i++){const p=((t-a)*0.9+i/4)%1;g.save();g.globalAlpha=1-p;g.strokeStyle='#3FF0FF';g.lineWidth=6;g.beginPath();g.arc(W*0.36,H*0.5,100+p*320,0,7);g.stroke();g.restore()}
    txt('MEASURING...',W*0.76,H*0.5,64,{fill:'#fff',sw:12});bar(W*0.62,H*0.58,W*0.28,50,seg(t,a+0.3,b),'#3FF0FF')}],
  // 12.87 most hits 20-30 g
  [14.4,(t,a,b)=>{const s=SP('gridiron',GRASS,t,0.7);const k=seg(t,a,b);const A=lineman(s,0,-0.2,lerp(-3.5,-0.9,Math.min(1,k*1.6)),0),B=lineman(s,1,0.2,lerp(3.5,0.9,Math.min(1,k*1.6)),PI);if(k<0.62){A.run(t,8);B.run(t+0.3,8)}else{A.pose({lean:-0.3,aLx:-1.4,aRx:-1.4});B.pose({lean:-0.4,aLx:-1.6,aRx:-1.2,dy:-0.05})}
    shotZ(s,[6,1.6,0.5],[0,1.6,0],zoomPunch(t,a+0.95,0.15));tint('rgba(255,210,120,1)',0.1);replayTag(t);if(k>0.62)comic('CRUNCH',W*0.5,H*0.3,120,t,a+0.95,{life:0.6,fill:YEL})}],
  [16.07,(t,a,b)=>{clear3d();setBG('neon');const v=lerp(0,25,easeOut(seg(t,a,a+0.8)))+2*Math.sin(t*20)*seg(t,a,a+0.8);gauge(W*0.36,H*0.6,260,v,120,'HEAD G-FORCE',25);bigWord('20–30 g',W*0.74,H*0.45,150,t,a+0.5,YEL);txt('A TYPICAL HIT',W*0.74,H*0.62,50,{fill:'#BFE6FF',sw:10})}],
  // 16.07 biggest ones top 100 g
  [18.44,(t,a,b)=>{clear3d();setBG('red');const [sx,sy]=shake(t,a+0.8,14,0.5);const v=lerp(25,104,easeOut(seg(t,a,a+0.9)));gauge(W*0.36+sx,H*0.6+sy,260,v,120,'HEAD G-FORCE',100);if(t>a+0.8){stamp('100+ g',W*0.74,H*0.45,150,'#FFD23F',t,a+0.8);flash(t,a+0.8,0.15)}}],
  // 18.44 car crash territory for your brain
  [21.22,(t,a,b)=>{clear3d();setBG('teal');const k=seg(t,a,a+0.9);const cx=lerp(W*0.05,W*0.42,ease(k));g.fillStyle='#8A8FA0';g.fillRect(W*0.46,H*0.3,60,H*0.42);car2D(cx,H*0.62,k>=1?0.08:0,2.2,'#FF3D7F');if(k>=1){comic('CRASH!',W*0.36,H*0.3,110,t,a+0.9,{life:0.7,fill:YEL});flash(t,a+0.9,0.12)}
    brain2D(W*0.76,H*0.5,0.9,{t,shake:k>=1?12:0});if(t>a+1.4)pill('FOR YOUR BRAIN',W*0.76,H*0.8,56,'#FF6A8A','#fff',t,a+1.4,b)}],
  // 21.22 pros have training, neck muscles, pads, helmets
  [24.84,(t,a,b)=>{const s=SP('gridiron',GRASS,t,0.5);const p=lineman(s,0,1.2,-1.0,PI*0.85);p.pose({aLx:-0.2,aLz:0.9,aRx:-0.2,aRz:-0.9,eL:-1.9,eR:-1.9});shotZ(s,[-1.8,1.9,-6.5],[0.9,1.9,-1]);
    checklist(W*0.24,H*0.28,['TRAINING','NECK MUSCLES','PADS','HELMET'],t,a+0.2,0.75)}],
  // 24.84 concussions are still a real problem
  [27.47,(t,a,b)=>{clear3d();setBG('red');brain2D(W*0.34,H*0.5,1.1,{t,shake:6});warnSign(W*0.68,H*0.46,0.9,t);pill('CONCUSSIONS: STILL A REAL PROBLEM',W*0.5,H*0.86,52,'#fff','#C2233A',t,a+0.3,b)}],
  // 27.47 a normal guy with no training?
  [29.4,(t,a,b)=>{const s=SP('gridiron',NIGHTSKY,t,0.9);G(s,0,0,PI,P(t,'scared',{...HOLDFB,...SHOCK(t)}));s.ball('football',[0,1.25,-0.62],1.2);const k=seg(t,a,b);const p=lineman(s,0,0.2,lerp(-14,-3.5,k),0);p.run(t,14);
    shotZ(s,[1.2,1.6,2.6],[0,1.6,-4]);bigWord('NO TRAINING?',W*0.5,H*0.16,110,t,a+0.1,'#fff');speedLines(t,0.4)}],
  // 29.40 fold like a lawn chair
  [30.85,(t,a,b)=>{const s=SP('gridiron',GRASS,t,1.0);const k=ease(seg(t,a,a+0.5));const p=lineman(s,0,0.2,lerp(-2.6,-1.5,k),0);p.pose({lean:0.45,aLx:-1.7,aRx:-1.7,eL:-0.2,eR:-0.2,lL:-0.5,lR:0.4});
    G(s,0,lerp(0,1.6,k),PI,P(t,'panic',{reachL:[0.5,2.2,0.4],reachR:[-0.5,2.2,0.4],curlL:0,curlR:0,legL:[0.9,0.3,0],legR:[0.6,0.2,0]}),0.25*k);holder.rotation.x=-1.45*k;s.ball('football',[1.2,lerp(1.3,3.5,k),-0.2],1.2,t*12);
    shotZ(s,[5,1.6,0.4],[0,1,0.4],zoomPunch(t,a+0.3,0.18));if(t>a+0.3){comic('FOLD',W*0.32,H*0.28,130,t,a+0.3,{life:1.0,fill:YEL});flash(t,a+0.3,0.12)}if(t>a+0.5)pill('LAWN CHAIR MODE',W*0.74,H*0.78,56,'#3FF0FF','#111',t,a+0.5,b)}],
  // 30.85 ouch
  [31.52,(t,a,b)=>{const s=SP('gridiron',GRASS,t,0.4);G(s,0,1.6,PI,P(t,'sad',{blink:true,legL:[0.3,0.2,0],legR:[0.2,0.2,0]}),0.25);holder.rotation.x=-1.45;shotZ(s,[0.01,7.5,2.6],[0,0,2.6]);for(let i=0;i<5;i++){const a2=t*4+i*1.26;sparkle(W*0.64+Math.cos(a2)*150,H*0.42+Math.sin(a2)*40,0.9,1)}bigWord('OUCH.',W*0.5,H*0.16,150,t,a,'#FF6A6A')}],
  // 31.52 next round nobody tackles me / 33.47 probably
  [33.47,(t,a,b)=>{const s=SP('gridiron',GRASS,t,0.3);G(s,0,1.4,PI,P(t,'relieved',{legL:[1.45,1.45,0],legR:[1.45,1.45,0],sitY:-0.55,armL:[0.4,0.3],armR:[0.4,-0.3]}));shotZ(s,[0.5,1.4,-2.2],[0,1.1,1.4]);pill('NEXT ROUND: NO TACKLES',W*0.5,H*0.14,60,'#5BE37A','#111',t,a+0.1,b)}],
  [TT,(t,a,b)=>{const s=SP('gridiron',GRASS,t,0.3);G(s,0,1.4,PI,P(t,'scared',{legL:[1.45,1.45,0],legR:[1.45,1.45,0],sitY:-0.55,look:-1,headYaw:-0.5}));const p=lineman(s,0,-1.7,3.4,PI+0.4);p.pose({aLx:-0.2,aLz:0.9,aRx:-0.2,aRz:-0.9,eL:-1.9,eR:-1.9});shotZ(s,[0.9,1.5,-3.4],[-1.0,1.6,1],zoomPunch(t,a,0.1));comic('...PROBABLY',W*0.62,H*0.25,100,t,a+0.1,{life:1.5,fill:'#fff'})}],
  ]);
  vignette();hudSp(tg);cap16(tg)};
