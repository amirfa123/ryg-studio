// ===== Chapter 0: intro (global 0 - 22.713) =====
const T0=0,TT=22.713;
const OUT0=()=>guy.outfit({snapforward:1,capColor:0xFF7A2B});
function W2L(px,pz,ry,wx,wy,wz){const dx=wx-px,dz=wz-pz,c=Math.cos(ry),s=Math.sin(ry);return [dx*c-dz*s,wy,dx*s+dz*c]}
window.render=function(tl){const t=tl,tg=t+T0;ebase();OUT0();
  runShots(t,[
  // 0-2.2 planet full of people
  [2.2,(t,a,b)=>{PLN.people(0.02,t,'lift');PLN.guyTop(0.25);guy.pose(P(t,'excited',{armL:[2.5,0.4],armR:[2.5,-0.4],bendL:0.4,bendR:0.4,curlL:0,curlR:0,jump:0.05*Math.abs(Math.sin(t*5))}));PLN.pl.rotation.y=0;
    const k=ease(seg(t,0,b));PLN.shot(mix([0.6,6+1.9,6.0],[0.4,6+4.6,16],k),mix([0,7.0,0],[0,7.4,0],k));
    bigWord('WHAT IF ALL',W*0.5,H*0.11,96,t,0.1,'#fff');bigWord('8 BILLION',W*0.5,H*0.24,170,t,0.9,YEL)}],
  // 2.2-4.4 crowd aerial + counter
  [4.4,(t,a,b)=>{CW.crowd(true,t,'scream');putGuy(CW.S,0,0.6,0.6,0);guy.pose(P(t,'happy',{armL:[2.6,0.3+0.3*Math.sin(t*8)],armR:[2.6,-0.3],bendL:0.3,bendR:0.3,curlL:0,curlR:0}));
    const k=ease(seg(t,a,b));CW.shot(mix([1.5,3.0,7.5],[0,48,26],k),mix([0,1.8,0],[0,0,-26],k),lerp(32,40,k));
    const n=Math.round(lerp(0,8200000000,easeOut(seg(t,a+0.2,a+1.6))));numPanel(W/2,H*0.2,n.toLocaleString('en-US'),'PEOPLE ON EARTH',YEL,900)}],
  // 4.4-6.45 same thing, same time
  [6.45,(t,a,b)=>{CW.crowd(true,t,'still');putGuy(CW.S,0,0,0,0.2);guy.pose(P(t,t<5.2?'thinking':'shocked',t<5.2?{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.35,0.2],bendL:0.9}:{...SHOCK(t)}));
    shotZ(CW,[1.6,2.0,5.2],[0,1.6,0],zoomPunch(t,5.2,0.1));bigWord('SAME THING',W*0.27,H*0.3,110,t,a+0.05,'#fff',-0.05);bigWord('SAME TIME',W*0.73,H*0.3,110,t,a+0.85,CYAN,0.05);stopwatch(W*0.82,H*0.72,90,(t-a)*12)}],
  // 6.45 JUMP
  [7.7,(t,a,b)=>{PLN.people(1,t,'hop');PLN.guyTop(0.25);const h=Math.max(0,Math.sin((t-a)*6));guy.pose(P(t,'excited',{armL:[2.6,0.3],armR:[2.6,-0.3],bendL:0.2,bendR:0.2,curlL:0,curlR:0,legL:[0.4*h,0.8*h,0],legR:[0.2*h,0.5*h,0],jump:0.5*h}));PLN.pl.rotation.y=t*0.1;
    PLN.shot([1.5,6+2.2,7.5],[0,6+1.2,0],SKYD);actIcon(0,W*0.12,H*0.2,1.2*pop(t,a),t);bigWord('JUMP!',W*0.3,H*0.2,140,t,a+0.05,ACOL[0])}],
  // 7.7 SCREAM
  [9.1,(t,a,b)=>{const s=SPE('soccer',NIGHTSKY,t,1);G(s,0,-4,0.15,P(t,'angry',{mouth:'o',mouthSize:1.2,wide:true,armL:[1.0,0.9],armR:[1.0,-0.9],bendL:1.5,bendR:1.5,curlL:1,curlR:1,headPitch:-0.15,jump:0.02*Math.sin(t*40)}));
    shotZ(s,[0.9,2.0,0.6],[0,1.5,-4],zoomPunch(t,a,0.1));soundRings(W*0.5,H*0.42,t,0.8);actIcon(1,W*0.12,H*0.2,1.2*pop(t,a),t);bigWord('SCREAM!',W*0.32,H*0.2,140,t,a+0.05,ACOL[1])}],
  // 9.1 FLUSH
  [10.35,(t,a,b)=>{const B=scene('bath');putGuy(B.S,0.05,0,-0.85,-0.55);const rl=W2L(0.05,-0.85,-0.55,-1.0,1.18,-1.72);const k=seg(t,a+0.3,a+0.5);B.handle.rotation.z=-0.5*k;guy.pose(P(t,k>0?'happy':'determined',{reachR:[rl[0],rl[1]-0.06*k,rl[2]],curlR:0.6,armL:[0.4,0.3],bendL:1.0}));
    B.water.rotation.z=t*8;B.shot([-1.0,1.8,2.7],[-0.6,1.0,-1.3]);if(k>0)comic('WHOOSH',W*0.3,H*0.55,90,t,a+0.5,{life:0.7,fill:CYAN});actIcon(2,W*0.12,H*0.2,1.2*pop(t,a),t);bigWord('FLUSH!',W*0.32,H*0.2,140,t,a+0.05,ACOL[2])}],
  // 10.35 KETTLE
  [11.6,(t,a,b)=>{const K=kitchenKettle();kettleOn(K,t>a+0.4);putGuy(K.S,0.55,0,-1.85,-1.0);const rl=W2L(0.55,-1.85,-1.0,-0.13,1.3,-2.7);guy.pose(P(t,'excited',{reachR:rl,curlR:0.7,armL:[2.2,0.3],bendL:0.6,curlL:0}));
    K.shot([-1.9,1.9,1.4],[-0.1,1.3,-2.3]);if(t>a+0.4)steam(W*0.55,H*0.4,t,1.4);actIcon(3,W*0.12,H*0.2,1.2*pop(t,a),t);bigWord('KETTLE ON!',W*0.36,H*0.2,130,t,a+0.05,ACOL[3])}],
  // 11.6 RUN
  [13.5,(t,a,b)=>{CW.crowd(true,t,'run',1.6);putGuy(CW.S,lerp(-1,3,seg(t,a,b)),0,-1.2,PI/2);guy.pose({...run(t),...guy.life(t),expr:'determined'});const k=seg(t,a,b);
    CW.shot([lerp(-2,2,k),2.6,6.5],[lerp(-1,3,k),1.2,-2]);speedLines(t,0.5);actIcon(4,W*0.12,H*0.2,1.2*pop(t,a),t);bigWord('RUN!',W*0.3,H*0.2,140,t,a+0.05,ACOL[4]);arrow(W*0.55,H*0.2,W*0.85,H*0.2,ACOL[4],24)}],
  // 13.5 SQUEEZE
  [15.7,(t,a,b)=>{CW.crowd(true,t,'still');putGuy(CW.S,0,0.6,0.6,0);guy.pose(P(t,'scared',{armL:[0.2,0.1],armR:[0.2,-0.1],bendL:1.6,bendR:1.6,curlL:1,curlR:1}));const k=ease(seg(t,a,b));
    CW.shot(mix([0,30,20],[0,4.0,6.5],k),mix([0,0,-12],[0,1.6,0],k),36);actIcon(5,W*0.12,H*0.2,1.2*pop(t,a),t);bigWord('SQUEEZE!',W*0.36,H*0.2,140,t,a+0.05,ACOL[5]);comic('SQUISH',W*0.72,H*0.62,90,t,a+1.4,{life:0.8,fill:PINK})}],
  // 15.7 some do almost nothing
  [17.6,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0.9,-1.4,0,-0.25);setBG('teal');guy.pose(SHRUG(t,{...guy.life(t),expr:'smug'}));S.shot([0,0.2,4.5],[0.6,0.1,0]);
    for(let i=0;i<6;i++){const p=pop(t,a+i*0.08);if(p<=0)continue;const cx=W*(0.12+(i%3)*0.16),cy=H*(0.36+Math.floor(i/3)*0.32);actIcon(i,cx,cy+6*Math.sin(t*4+i),1.05*p,t);if(i!==3&&i!==2&&t>a+0.9){g.save();g.globalAlpha=0.55;g.fillStyle='#222';g.beginPath();g.arc(cx,cy,74,0,7);g.fill();g.restore();txt('MEH',cx,cy,44,{fill:'#BFC6D8',sw:8})}}
    bigWord('ALMOST NOTHING',W*0.36,H*0.12,80,t,a+0.6,'#fff')}],
  // 17.6 one could black out the planet
  [19.8,(t,a,b)=>{const C=scene('city');putGuy(C.S,-0.5,0,1.2,0.1);setBG('night');guy.pose(P(t,'panic',{...SHOCK(t)}));C.shot([0.1,2.0,5.0],[-0.4,1.8,0]);const off=t>a+0.9;
    if(off){const fl=(t*13%1)<0.2&&t<a+1.3;tint('rgba(0,0,10,1)',fl?0.3:0.72)}const [sx,sy]=shake(t,a+0.9,16,0.5);bigWord('BLACKOUT',W*0.5+sx,H*0.2+sy,170,t,a+0.9,'#FF3B3B');if(!off)bigWord('ONE OF THEM...',W*0.5,H*0.2,100,t,a+0.05,'#fff');if(off)earth2D(W*0.84,H*0.68,120,t*0.3)}],
  // 19.8 let's go one by one
  [TT,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0,-1.55,0,0);setBG('neon');guy.pose(P(t,'determined',{reachR:[-0.45,2.3,0.35],curlR:0.6,armL:[0.4,0.2],bendL:1.1,jump:0.05*Math.abs(Math.sin(t*5))}));S.shot([0,0.3,5.2],[0,0.4,0],zoomPunch(t,a,0.06));
    const order=[0,1,2,3,4,5];order.forEach((ic,i)=>{const p=pop(t,a+0.2+i*0.25);if(p<=0)return;const an=(i/6)*PI*2+t*0.6,cx=W/2+Math.cos(an)*560,cy=H*0.52+Math.sin(an)*300;actIcon(ic,cx,cy,0.9*p,t);txt('?',cx+50,cy-50,60,{fill:YEL,sw:10})});
    bigWord('ONE BY ONE',W*0.5,H*0.14,110,t,a+0.1,YEL);flash(t,b-0.1,0.1)}],
  ]);
  vignette();cap16(tg)};
