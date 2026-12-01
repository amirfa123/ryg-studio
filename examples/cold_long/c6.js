// ===== Chapter 6: -89.2°C Vostok + the 300 Club (global 173.01 - 202.03) =====
const T0=173.01,TT=29.02;
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({beanie:1,shades:1});
  runShots(t,[
  [2.8,(t,a,b)=>{const S=scene('polar');putGuy(S.S,-2.2,0,3,0.4);guy.pose(COLDF(t));const k=ease(seg(t,a,b));const ang=lerp(-0.6,0.3,k);S.shot([Math.sin(ang)*14,lerp(5,3,k),Math.cos(ang)*14],[0,1.5,-2],t,0.4,1.0);
    chSlam(t,0,1.0,'−89.2°C','PART 6','#B07CFF');chCard(t,1.0,2.75,'PART 6','THE COLDEST PLACE','#B07CFF')}],
  [6.3,(t,a,b)=>{clear3d();setBG('aurora');snow2D(t,40,0.5);mapCard(W*0.36,H*0.45,1.15,'VOSTOK',t>3.4?'−89.2°C':'...','#B07CFF',t,pop(t,a+0.05));pill('ANTARCTICA',W*0.36,H*0.82,60,'#fff','#111',t,4.0,b);calendar2D(W*0.8,H*0.5,0.9*pop(t,4.9),'1983',0,0,'YEAR')}],
  [9.3,(t,a,b)=>{const S=scene('polar');putGuy(S.S,0.8,0,2.5,-0.3);guy.pose(P(t,'shocked',{...SHOCK(t),expr:'shocked'}));const k=ease(seg(t,a,b));S.shot([lerp(3,5,k),1.6,lerp(10,9,k)],[1,2.2,-4],t,0.3,0.8);if(t>6.6)stamp('WORLD RECORD',W*0.3,H*0.2,80,'#FF4A4A',t,6.6);thermoBig(W*0.86,H*0.6,0.8,-89.2,-90,40,false)}],
  [13.2,(t,a,b)=>{clear3d();setBG('ice');const fr=seg(t,a+0.5,b-1);lungs2D(W*0.36,H*0.55,4.0*(1+0.03*Math.sin(t*3)));tint('#9FE3FF',0);for(let i=0;i<10;i++){const kk=clamp(fr*1.5-i*0.08);if(kk>0)flake(W*0.36+(hash(i)-0.5)*300,H*0.5+(hash(i*3)-0.5)*300,0.35*kk,t+i,'#E8F7FF')}
    pill('AIR HURTS YOUR LUNGS',W*0.72,H*0.3,58,CYAN,'#111',t,a+0.2,b);if(t>11.4){mask2D(W*0.72,H*0.6,1.6*pop(t,11.4));pill('MASKS ON',W*0.72,H*0.82,58,'#fff','#111',t,11.6,b)}}],
  [15.7,(t,a,b)=>{const S=scene('polar');putGuy(S.S,0,0,3,0);guy.pose(COLDF(t*1.4,{expr:'panic'}));const [sx,sy]=shake(t,a,0.06,2.5);S.shot([sx,1.5+sy,lerp(10.5,9.5,seg(t,a,b))],[0,1.2,3],t,0.6,1.5);stopwatch(W*0.82,H*0.35,110,lerp(0,300,seg(t,a,b)));pill('NO GEAR = MINUTES',W*0.3,H*0.15,62,'#FF4A4A','#fff',t,a+0.1,b)}],
  [19.3,(t,a,b)=>{const S=scene('polar');const x=lerp(4,1.4,seg(t,a,b));putGuy(S.S,x,0,1.2,-PI/2);guy.pose({...walk(t,5),...guy.life(t),expr:'happy'});const k=ease(seg(t,a,b));S.shot([lerp(2,0.5,k),1.5,lerp(9,7.5,k)],[0.5,1.3,0],t,0.3,0.6);if(t>18.2){panel(W/2,H*0.16,780,150,'rgba(10,12,30,0.92)',YEL,30);txt('THE 300 CLUB',W/2,H*0.165,90,{fill:YEL,sw:16})}else pill('SOUTH POLE SCIENTISTS',W/2,H*0.15,60,'#fff','#111',t,a+0.2,18.2)}],
  [21.8,(t,a,b)=>{const S=scene('polar');guy.outfit({beanie:1});putGuy(S.S,-6.4,0,-1.9,0.3);guy.pose(P(t,'happy',{mouth:'grin'}));S.shot([lerp(-3.6,-4.2,seg(t,a,b)),1.5,3.5],[-6.6,1.4,-2.6],t,0.2,0.4);tint('#FF7A2A',0.18);sweat(W*0.52,H*0.25,1.3,t);thermoBig(W*0.85,H*0.6,0.8,93,-75,100,false);bigWord('+200°F',W*0.85,H*0.18,90,t,20.6,'#FF4A4A')}],
  [25.6,(t,a,b)=>{const S=scene('polar');guy.outfit({beanie:1});const k2=seg(t,a,b);const x=lerp(-6.0,-0.5,k2);putGuy(S.S,x,0,lerp(-1.7,3.5,k2),Math.atan2(5.5,5.2));guy.pose(run(t,{...guy.life(t),expr:t<23.1?'excited':'panic',mouth:'o'}));const k=ease(k2);S.shot([lerp(-2,4,k),1.6,9],[x,1.2,0],t,0.6,1.5);
    if(t>22.7)bigWord('−100°F',W*0.78,H*0.2,110,t,22.8,CYAN);if(t>24.4)pill('ONLY BOOTS!',W*0.25,H*0.2,60,YEL,'#111',t,24.4,b);comic('AAAH!',W*0.5,H*0.32,110,t,22.3,{life:0.8,fill:'#fff'})}],
  [27.6,(t,a,b)=>{clear3d();setBG('neon');swing2D(W/2,H*0.62,1.0,ease(seg(t,a+0.1,27.1)),t)}],
  [TT,(t,a,b)=>{const St=scene('stage');guy.outfit({beanie:1,shades:1});setBG('red');putGuy(St.S,0,-1.1,0,0);guy.pose(P(t,'angry',{armR:[2.0,-0.2],bendR:0.8+0.4*Math.sin(t*14),curlR:0.6,mouth:'teeth'}));St.shot([0,0.7,6.5],[0,0.5,0]);stamp("DON'T TRY THIS",W*0.5,H*0.2,100,'#FF4A4A',t,a+0.05)}],
  ]);
  vignette();hud(tg);cap16(tg)};
