// ===== Chapter 7: the final ranking (global 231.198 - 263.172) =====
const T0=231.198,TT=31.974;
const OUT7=()=>guy.outfit({crown:1,chain:1});
function W2L(px,pz,ry,wx,wy,wz){const dx=wx-px,dz=wz-pz,c=Math.cos(ry),s=Math.sin(ry);return [dx*c-dz*s,wy,dx*s+dz*c]}
const RT=[4.5,6.3,8.6,11.6,14.2,20.0];
function board(t,hi=-1,kt=RT[5],z=1){clear3d();setBG('neon');g.save();g.translate(W/2,H*0.52);g.scale(z,z);g.translate(-W/2,-H*0.52);rankBoard(W*0.5,H*0.52,t,[RT[0],RT[1],RT[2],RT[3],RT[4],kt],hi);g.restore()}
function kGuy7(t,on,expr,o={}){const K=kitchenKettle();kettleOn(K,on);putGuy(K.S,0.55,0,-1.85,-1.0);const rl=W2L(0.55,-1.85,-1.0,-0.13,1.3,-2.7);guy.pose(P(t,expr,{reachR:rl,curlR:0.7,armL:[0.5,0.3],bendL:1.0,...o}));return K}
window.render=function(tl){const t=tl,tg=t+T0;ebase();OUT7();
  runShots(t,[
  [2.0,(t,a,b)=>{board(t,-1,99,1);eIntro(t,7,'AT ONCE',YEL,-1)}],
  // so, the final ranking
  [3.65,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0.9,-1.55,0,-0.3);setBG('gold');guy.pose(P(t,'smug',{reachR:[-0.5,2.0,0.4],curlR:0,armL:[0.4,0.3],bendL:1.0}));S.shot([0,0.4,5],[0.5,0.4,0],zoomPunch(t,a,0.06));bigWord('FINAL RANKING',W*0.33,H*0.4,120,t,a+0.1,YEL);for(let i=0;i<6;i++)actIcon(i,W*(0.1+i*0.09),H*0.62,0.55*pop(t,a+0.3+i*0.08),t)}],
  // jumping: Earth doesn't care
  [RT[0],(t,a,b)=>{PLN.people(1,t,'hop');PLN.guyTop(0.3);guy.pose(P(t,'happy',{jump:0.3*Math.abs(Math.sin(t*7)),armL:[2.6,0.3],armR:[2.6,-0.3],bendL:0.2,bendR:0.2}));PLN.shot([1,6+2.5,9],[0,6+1,0],SKYD);stamp("EARTH DOESN'T CARE",W*0.5,H*0.2,80,'#fff',t,a+0.1)}],
  [RT[1],(t,a,b)=>board(t,-1,99,1.02-0.02*seg(t,a,b))],
  // screaming: loud neighbors
  [RT[1]+0.95,(t,a,b)=>{CW.crowd(true,t,'scream');putGuy(CW.S,0,0,0.4,0);guy.pose(P(t,'scared',{reachL:[0.42,1.72,0.2],reachR:[-0.42,1.72,0.2],curlL:0.3,curlR:0.3}));CW.shot([0.6,1.9,4.6],[0,1.5,0],32);comic('AAAH!',W*0.25,H*0.3,90,t,a+0.1,{life:0.8,fill:PINK})}],
  [RT[2],(t,a,b)=>board(t,-1,99,1.02-0.02*seg(t,a,b))],
  // running east: < a billionth of a second
  [RT[2]+1.15,(t,a,b)=>{CW.crowd(true,t,'run',1.6);const k=seg(t,a,b);putGuy(CW.S,lerp(-1,1.5,k),0,-1.2,PI/2);guy.pose({...run(t),...guy.life(t),expr:'determined'});CW.shot([lerp(-2,0.5,k),2.4,6.2],[lerp(-1,1.5,k),1.2,-2]);speedLines(t,0.4)}],
  [RT[3],(t,a,b)=>board(t,-1,99,1.02-0.02*seg(t,a,b))],
  // squeezing: one city or one weird cube
  [RT[3]+1.25,(t,a,b)=>{CW.crowd(false);CW.cube.visible=true;putGuy(CW.S,0,0,0,0);guy.pose(P(t,'shocked',{headPitch:-0.35}));CW.shot([40,70,200],[0,110,-185],40);comic('WEIRD CUBE',W*0.3,H*0.3,90,t,a+0.1,{life:1.0,fill:PURP})}],
  [RT[4],(t,a,b)=>board(t,-1,99,1.02-0.02*seg(t,a,b))],
  // flushing: the sewers lose
  [RT[4]+0.85,(t,a,b)=>{clear3d();setBG('red');pipe2D(W*0.4,H*0.62,1000,t,1);plant2D(W*0.8,H*0.64,0.9,1,t);comic('SEWERS LOSE',W*0.5,H*0.2,110,t,a+0.05,{life:1.0,fill:CYAN})}],
  [15.2,(t,a,b)=>board(t,-1,99,1.0)],
  // and the most dangerous thing... at once?
  [17.0,(t,a,b)=>{board(t,-1,99,lerp(1,1.08,seg(t,a,b)));g.save();g.globalAlpha=0.9;g.fillStyle='rgba(255,59,59,0.35)';rr(W*0.5-600,H*0.52-250+5*100-44,1200,88,20);g.fill();g.restore();txt('#1 MOST DANGEROUS = ???',W*0.5,H*0.52+250,48,{fill:'#FF4A4A',sw:10})}],
  [18.6,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0,-1.55,0,0);setBG('red');guy.pose(P(t,'scared',{reachR:[-0.08,1.6,0.52],curlR:1,armL:[0.4,0.3],bendL:1.2,jump:0.02*Math.sin(t*30)}));S.shot([0,0.6,lerp(4.6,3.4,seg(t,a,b))],[0,0.6,0]);bigWord('MOST DANGEROUS?',W*0.5,H*0.14,110,t,a+0.1,'#FF4A4A');comic('gulp',W*0.75,H*0.5,70,t,a+0.9,{life:0.6,fill:'#fff'})}],
  // make tea.
  [19.4,(t,a,b)=>{const K=kGuy7(t,true,'excited');K.shot([-1.2,1.7,-0.9],[-0.2,1.3,-2.6],);steam(W*0.5,H*0.32,t,1.8);const [sx,sy]=shake(t,a,14,0.5);stamp('MAKE TEA.',W*0.5+sx,H*0.7+sy,170,ORG,t,a+0.02);flash(t,a,0.15)}],
  // it's not the big stuff
  [20.85,(t,a,b)=>{board(t,5,RT[5]-1,0.9);bigWord('NOT THE BIG STUFF',W*0.5,70,64,t,a+0.1,'#fff')}],
  // it's the tiny everyday things, all at the same moment
  [23.0,(t,a,b)=>{clear3d();setBG('teal');const ic=[3,2,0,1,4,5];for(let i=0;i<6;i++){const p=pop(t,a+i*0.15);if(p>0)actIcon(ic[i],W*(0.14+i*0.144),H*0.52+14*Math.sin(t*5+i),0.9*p,t)}bigWord('TINY EVERYDAY THINGS',W*0.5,H*0.2,100,t,a+0.2,YEL);bigWord('× 8 BILLION',W*0.5,H*0.8,110,t,a+1.0,'#fff')}],
  [24.4,(t,a,b)=>{PLN.people(0.6,t,'hop');PLN.guyTop(0.2);guy.pose(P(t,'happy',{armL:[2.5,0.4],armR:[2.5,-0.4],bendL:0.4,bendR:0.4,jump:0.2*Math.abs(Math.sin(t*7))}));PLN.pl.rotation.y=t*0.2;PLN.shot([0,8,24],[0,3,0],SPACEB);stars2D();stopwatch(W*0.84,H*0.3,100,(t-a)*12);bigWord('SAME MOMENT',W*0.4,H*0.14,120,t,a+0.1,CYAN)}],
  // so next time you plug in a kettle
  [26.3,(t,a,b)=>{const on=t>a+1.2;const K=kGuy7(t,on,on?'happy':'neutral');K.shot(mix([-2.2,2.0,2.0],[-1.7,1.8,1.0],ease(seg(t,a,b))),[-0.1,1.3,-2.3]);if(on){steam(W*0.56,H*0.38,t,1.3);comic('click',W*0.32,H*0.5,70,t,a+1.2,{life:0.6,fill:ORG})}}],
  // remember
  [27.0,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0,-1.55,0,0);setBG('neon');guy.pose(P(t,'smug',{reachR:[-0.3,1.5,0.8],curlR:0.6,armL:[0.4,0.3],bendL:1.0}));S.shot([0,0.6,3.6],[0,0.6,0],zoomPunch(t,a,0.1));bigWord('REMEMBER...',W*0.5,H*0.14,120,t,a+0.05,'#fff')}],
  // you're part of the most powerful team on Earth
  [29.6,(t,a,b)=>{PLN.people(0.8,t,'hop');PLN.guyTop(0.25);guy.pose(P(t,'excited',{armL:[2.6,0.3],armR:[2.6,-0.3],bendL:0.2,bendR:0.2,curlL:1,curlR:1,jump:0.25*Math.abs(Math.sin(t*6))}));const k=easeOut(seg(t,a,b));PLN.shot(mix([0.6,6+1.9,6.0],[0.4,6+5,18],k),mix([0,7.0,0],[0,6.4,0],k),SKYD);
    bigWord('THE MOST POWERFUL',W*0.5,H*0.12,90,t,a+0.6,'#fff');bigWord('TEAM ON EARTH',W*0.5,H*0.25,130,t,a+1.3,YEL);confetti(t,a+1.3)}],
  // outro
  [TT,(t,a,b)=>{PLN.people(0.8,t,'hop');PLN.guyTop(0.25);guy.pose(P(t,'happy',{armL:[2.6,0.3],armR:[2.6,-0.3],bendL:0.2,bendR:0.2,curlL:0,curlR:0,jump:0.2*Math.abs(Math.sin(t*6))}));PLN.pl.rotation.y=(t-a)*0.15;const k=easeOut(seg(t,a,b));PLN.shot(mix([0.4,6+5,18],[0,4,40],k),mix([0,6.4,0],[0,0.5,0],k),SPACEB);stars2D();
    const s=pop(t,a+0.3);g.save();g.translate(W/2,H*0.16);g.scale(s,s);numPanel(0,0,'8,200,000,000','OF US. ONE TEAM.',YEL,860);g.restore();teaCup2D(W*0.86,H*0.72,0.9*pop(t,a+0.8),t)}],
  ]);
  vignette();hudE(tg);cap16(tg)};
