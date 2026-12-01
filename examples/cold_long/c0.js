// ===== Chapter 0: intro (global 0 - 21.061) =====
const T0=0,TT=21.061;
window.render=function(tl){const t=tl,tg=t+T0;base();
  runShots(t,[
  [2.8,(t,a,b)=>{const S=scene('snow');putGuy(S.S,0,0,0,0.15);guy.pose(COLDF(t));const k=ease(seg(t,a,b));const [sx,sy]=shake(t,0.05,0.08,2.6);S.shot([lerp(-1.5,0.4,k)+sx,lerp(2.4,1.6,k)+sy,lerp(9,5.6,k)],[0,1.2,0],'storm',t,1,1.2);wind2D(t,0.5);
    titleBlock(easeOut(seg(t,0.05,0.4))*(1-seg(t,2.55,2.8)),'HOW COLD CAN A HUMAN','ACTUALLY SURVIVE?',120);comic('BRRR!',W*0.78,H*0.55,110,t,1.2,{life:1.2,rot:0.12,fill:CYAN})}],
  [3.7,(t,a,b)=>{clear3d();setBG('warm');thermoBig(W*0.4,H*0.62,1.0*zoomPunch(t,a,0.1),Math.round(lerp(20,10,seg(t,a,b))),-20,40);bigWord('NOT "CHILLY"',W*0.68,H*0.4,100,t,a+0.05,YEL);cross(W*0.68,H*0.62,2.0*pop(t,a+0.35))}],
  [7.8,(t,a,b)=>{const S=scene('snow');guy.outfit({beanie:1,shades:1});putGuy(S.S,1.2,0,2.2,0.35);const throwK=seg(t,5.2,5.6);guy.pose(P(t,throwK>0?'excited':'smug',{armR:[lerp(0.9,3.0,throwK),-0.3],bendR:lerp(1.6,0.2,throwK),curlR:lerp(1,0,throwK),armL:[0.5,0.2],bendL:0.6}));
    const k=ease(seg(t,a,b));S.shot([lerp(4.2,4.9,k),lerp(0.9,0.7,k),lerp(8.8,8.0,k)],[1.4,2.0,1.6],'night',t,0.4,0);holder.updateMatrixWorld(true);const [hx,hy]=proj(holder.localToWorld(new THREE.Vector3(-0.55,lerp(1.2,2.45,throwK),lerp(0.45,0.1,throwK))),S.cam);
    if(t<5.6){g.save();g.translate(hx,hy);g.scale(0.8,0.8);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-40,-50,80,100,10);g.fill();g.stroke();g.restore();steam(hx,hy-40,t,0.5)}
    cupThrow(hx,hy,0.8,seg(t,5.6,6.4));burst2D(hx+60,hy-260,1.4,seg(t,6.3,7.8));pill('BOILING WATER',W*0.72,H*0.2,62,HOT,'#fff',t,a+0.1,6.3);if(t>6.4)bigWord('INSTANT SNOW!',W*0.7,H*0.2,100,t,6.45,'#fff');if(t>6.3)frostEdge(seg(t,6.3,7.0)*0.6,t)}],
  [11.8,(t,a,b)=>{clear3d();setBG('ice');const k=ease(seg(t,a+0.3,b-0.2));const c=Math.round(lerp(20,-89,k));thermoBig(W*0.3,H*0.62,1.05,c);snow2D(t,40);
    const steps=[[10,'+10°'],[0,'0°'],[-20,'−20°'],[-40,'−40°'],[-89,'−89°']];steps.forEach((s,i)=>{const on=c<=s[0]+0.5;const y=H*0.2+i*150;g.save();g.globalAlpha=on?1:0.3;panel(W*0.72,y,420,110,on?'rgba(10,30,60,0.95)':'rgba(10,20,40,0.6)',on?CYAN:'#555',30);txt('STEP '+(i+1),W*0.72-110,y+3,40,{fill:on?YEL:'#999',sw:8});txt(s[1],W*0.72+100,y+3,64,{fill:on?CYAN:'#999',sw:12});g.restore()});
    pill('STEP BY STEP',W*0.3,H*0.12,60,YEL,'#111',t,a+0.1,b-0.1)}],
  [13.7,(t,a,b)=>{clear3d();setBG('pink');brain2D(W*0.4,H*0.48,1.3*zoomPunch(t,a+0.4,0.1),{t});for(let i=0;i<6;i++)sparkle(W*0.4+Math.cos(i+t*2)*300,H*0.45+Math.sin(i*1.7+t*2)*200,1,0.8);bigWord('GENIUS',W*0.75,H*0.5,140,t,a+0.9,YEL,-0.08)}],
  [15.4,(t,a,b)=>{const St=scene('stage');setBG('neon');putGuy(St.S,0,-1.1,0,0.2*Math.sin(t*3));guy.pose(P(t,'confused',{headRoll:0.2*Math.sin(t*4),armR:[2.2,-0.4],bendR:1.6,curlR:0.5}));const k=ease(seg(t,a,b));St.shot([lerp(-1,1,k),0.7,7.5],[0,0.5,0]);qmarks(W*0.62,H*0.3,t,a+0.1,3,'#FF3DA6');bigWord('SUPER WEIRD',W*0.5,H*0.8,110,t,a+1.0,'#FF3DA6',0.05)}],
  [20.4,(t,a,b)=>{clear3d();setBG('blue');const k=seg(t,a,b);thermoBig(W*0.32,H*0.62,1.0,lerp(37,13.7,ease(seg(t,a+1,a+3.5))),0,40,false);txt('???°C',W*0.32+120,H*0.35,90,{fill:CYAN,sw:16,align:'left'});
    hosp2D(W*0.72,H*0.42,1.4*pop(t,a+0.3));pill('A REAL SURVIVOR',W*0.72,H*0.68,62,'#5BE37A','#111',t,a+0.6,b);if(t>a+3.6)stamp('IMPOSSIBLE?',W*0.6,H*0.2,90,'#FF4A4A',t,a+3.6);heart(W*0.85,H*0.32,0.5*(1+0.15*Math.sin(t*9)))}],
  [TT,(t,a,b)=>{const S=scene('snow');putGuy(S.S,0,0,0,0);guy.pose({...CHEER(t),...guy.life(t),expr:'excited'});S.shot([0,1.4,lerp(6.5,5.2,seg(t,a,b))],[0,1.2,0],'day',t,0.6);comic("LET'S GO!",W/2,H*0.2,140,t,a+0.05,{life:0.7,fill:YEL})}],
  ]);
  vignette();hud(tg);cap16(tg)};
