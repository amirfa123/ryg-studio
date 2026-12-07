// ===== Chapter 1: everyone jumps (global 22.713 - 56.338) =====
const T0=22.713,TT=33.625;
const OUT1=()=>guy.outfit({headphones:1});
const crouchP=(k,t,o={})=>({...guy.life(t),legL:[0.6*k,1.1*k,0],legR:[0.6*k,1.1*k,0],sitY:-0.18*k,armL:[0.3+0.5*k,-0.6*k],armR:[0.3+0.5*k,-0.6*k],bendL:0.8,bendR:0.8,...o});
const jumpP=(h,t,o={})=>({...guy.life(t),armL:[2.6,0.3],armR:[2.6,-0.3],bendL:0.2,bendR:0.2,curlL:0,curlR:0,legL:[0.4*h,0.8*h,0],legR:[0.2*h,0.5*h,0],jump:0.6*h,expr:'excited',...o});
function countBeat(t,a,n,col){const PL=PLN;PL.people(0,t,'still');PL.guyTop(0.3);guy.pose(crouchP(0.3+0.12*(4-n),t,{expr:'determined'}));PL.shot([0.8,6+1.6,lerp(5.2,4.4,seg(t,a,a+0.6))],[0,6+1.3,0],SKYD);
  const k=seg(t,a,a+0.25);g.save();g.translate(W*0.78,H*0.48);g.scale(lerp(2.5,1,easeOut(k)),lerp(2.5,1,easeOut(k)));txt(String(n),0,0,380,{fill:col,sw:60});g.restore();const [sx,sy]=shake(t,a,8,0.3)}
window.render=function(tl){const t=tl,tg=t+T0;ebase();OUT1();
  runShots(t,[
  [2.0,(t,a,b)=>{PLN.people(0,t,'still');PLN.guyTop(0.3);guy.pose(P(t,'excited'));PLN.pl.rotation.y=t*0.3;PLN.shot([0,8,22],[0,4,0]);stars2D();eIntro(t,1,'JUMPS',ACOL[0],0)}],
  // part one: everyone jumps
  [3.9,(t,a,b)=>{PLN.people(0,t,'still');PLN.guyTop(0.3);guy.pose(crouchP(0.25,t,{expr:'excited'}));const k=ease(seg(t,a,b));const an=lerp(-0.6,0.3,k);PLN.shot([Math.sin(an)*7,6+lerp(3,1.8,k),Math.cos(an)*7],[0,6+1.2,0],SKYD);
    pill('PART 1: EVERYONE JUMPS',W*0.5,H*0.12,60,ACOL[0],'#111',t,a,b)}],
  // 3.92 eight point two billion people
  [5.9,(t,a,b)=>{CW.crowd(true,t,'still');putGuy(CW.S,0,0.6,0.6,0);guy.pose(crouchP(0.3,t,{expr:'happy'}));const k=ease(seg(t,a,b));CW.shot(mix([0,40,24],[0,14,16],k),[0,0,-22],38);
    const n=Math.round(lerp(0,8200000000,easeOut(seg(t,a+0.1,a+1.3))));numPanel(W/2,H*0.2,n.toLocaleString('en-US'),'JUMPERS READY',YEL,900)}],
  [6.5,(t,a,b)=>countBeat(t,a,3,'#FF4A4A')],
  [7.25,(t,a,b)=>countBeat(t,a,2,ORG)],
  [7.88,(t,a,b)=>countBeat(t,a,1,YEL)],
  // 7.89 JUMP!
  [9.5,(t,a,b)=>{const h=Math.sin(PI*clamp((t-a)/1.6));PLN.people(h,t,'lift');PLN.guyTop(0.3);guy.pose(jumpP(h,t));PLN.pl.rotation.y=(t-a)*0.08;const k=easeOut(seg(t,a,b));PLN.shot(mix([0.6,6+2,8],[0,4,36],k),mix([0,6+1,0],[0,1,0],k),SPACEB);stars2D();
    bigWord('JUMP!',W*0.5,H*0.2,220,t,a,YEL);comic('BOING!',W*0.8,H*0.6,90,t,a+0.3,{life:0.8,fill:PINK});flash(t,a,0.15)}],
  // 8.40 together we weigh hundreds of billions of kilos
  [11.4,(t,a,b)=>{clear3d();setBG('blue');crowdBlob(W*0.3,H*0.56,560,300,t,140,0.4);weight2D(W*0.72,H*0.55,1.5*pop(t,a+0.2),'??? KG');bigWord('HUNDREDS OF',W*0.5,H*0.14,90,t,a+0.6,'#fff');bigWord('BILLIONS OF KG',W*0.5,H*0.27,110,t,a+1.4,YEL)}],
  // 11.48 sounds huge
  [12.5,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0,-1.55,0,0);setBG('gold');guy.pose(P(t,'smug',{armL:[1.5,1.2],armR:[1.5,-1.2],bendL:1.9,bendR:1.9,curlL:1,curlR:1}));S.shot([0,0.4,lerp(5.6,4.6,seg(t,a,b))],[0,0.4,0],zoomPunch(t,a,0.08));comic('HUGE!',W*0.75,H*0.35,140,t,a+0.1,{life:1.0,fill:YEL,rot:0.1});sparkle(W*0.25,H*0.3,1.2,1)}],
  // 12.54 but Earth weighs six trillion trillion kilos
  [15.9,(t,a,b)=>{clear3d();setBG(SPACEB);stars2D();const [sx,sy]=shake(t,a+2.7,12,0.4);earth2D(W*0.3+sx,H*0.55+sy,lerp(120,300,easeOut(seg(t,a,a+0.8))),t*0.3);
    const digits=Math.floor(lerp(0,24,easeOut(seg(t,a+0.8,a+2.7))));const s=bigDigits('6',digits);const fs=Math.min(90,1050/(s.length*0.62));txt(s,W*0.68,H*0.5,fs,{fill:CYAN,sw:fs*0.15});txt('KG',W*0.66,H*0.62,70,{fill:'#fff',sw:14});
    bigWord('6 TRILLION TRILLION KG',W*0.62,H*0.2,84,t,a+1.2,YEL)}],
  // 15.96 ten trillion times more than all of us
  [19.1,(t,a,b)=>{clear3d();setBG('teal');seesaw(W*0.5,H*0.72,0.95,seg(t,a,a+1.0),t);bigWord('10,000,000,000,000 ×',W*0.42,H*0.2,92,t,a+0.6,YEL);comic('BONK',W*0.2,H*0.4,90,t,a+1.0,{life:0.6,fill:'#fff'})}],
  // 19.13 so when we push off, Earth gets pushed back
  [21.7,(t,a,b)=>{const h=Math.min(1,(t-a)*2.5);PLN.people(h*0.8,t,'lift');PLN.guyTop(0.3);guy.pose(jumpP(h*0.8,t,{expr:'happy'}));PLN.pl.position.y=-0.15*h;const k=ease(seg(t,a,b));PLN.shot(mix([4,6+2,10],[6,3,16],k),[0,5,0],SPACEB);stars2D();
    arrow(W*0.2,H*0.25,W*0.2,H*0.08,YEL,22);txt('WE GO UP',W*0.2,H*0.32,40,{fill:YEL,sw:9});if(t>a+1.2){arrow(W*0.8,H*0.62,W*0.8,H*0.86,'#FF4A4A',22);txt('EARTH GOES DOWN',W*0.8,H*0.56,40,{fill:'#FF8A8A',sw:9})}}],
  // 21.77 less than a thousandth of the width of an atom
  [24.1,(t,a,b)=>{clear3d();setBG('neon');atomZoom(W*0.5,H*0.48,lerp(120,330,easeOut(seg(t,a,a+0.6))),t,seg(t,a+1.0,a+1.4));bigWord('< 1/1000 OF AN ATOM',W*0.4,H*0.12,84,t,a+1.0,'#FF8A8A')}],
  // 24.17 then we land, it moves right back
  [26.4,(t,a,b)=>{const h=Math.max(0,1-(t-a)*1.4);PLN.people(h*0.8,t,'lift');PLN.guyTop(0.3);guy.pose(h>0.05?jumpP(h*0.8,t,{expr:'happy'}):crouchP(0.4,t,{expr:'relieved'}));PLN.pl.position.y=-0.15*h;PLN.shot([2.5,6+2.2,8.5],[0,6+0.8,0],SKYD);
    if(h<0.05)comic('LAND!',W*0.7,H*0.35,100,t,a+0.72,{life:0.8,fill:'#fff'});if(t>a+0.9){arrow(W*0.85,H*0.75,W*0.85,H*0.55,'#5BE37A',20);txt('BACK!',W*0.85,H*0.82,40,{fill:'#5BE37A',sw:9})}}],
  // 26.47 zero change
  [27.5,(t,a,b)=>{clear3d();setBG(SPACEB);stars2D();earth2D(W*0.5,H*0.55,250,t*0.3);stamp('ZERO CHANGE',W*0.5,H*0.5,140,'#FF4A4A',t,a+0.05)}],
  // 27.53 the ground just goes thud
  [29.15,(t,a,b)=>{const hp=Math.max(0,1-(t-a)*1.8);CW.crowd(true,t,'lift',hp*0.6);putGuy(CW.S,0,hp*0.6,0.6,0);guy.pose(hp>0.05?jumpP(hp,t):crouchP(0.45,t,{expr:'smug'}));const [sx,sy]=shake(t,a+1.1,0.25,0.5);CW.shot([1.4+sx,2.2+sy,6.5],[0,1.4,0],34);
    if(t>a+1.1){comic('THUD.',W*0.5,H*0.25,170,t,a+1.15,{life:0.8,fill:'#fff'})}}],
  // 29.19 but wait
  [29.9,(t,a,b)=>{clear3d();setBG('#111');const [sx,sy]=shake(t,a,14,0.4);bigWord('BUT WAIT...',W/2+sx,H*0.48+sy,190,t,a+0.02,'#FF4A4A')}],
  // 29.9 jumping was the quiet one
  [31.4,(t,a,b)=>{const S=scene('stage');putGuy(S.S,0.9,-1.55,0,-0.3);setBG('blue');guy.pose(P(t,'smug',{reachR:[-0.06,1.72,0.5],curlR:0.8,armL:[0.4,0.3],bendL:1.0,mouth:'o',mouthSize:0.4}));S.shot([0,0.4,5],[0.5,0.4,0]);actIcon(0,W*0.24,H*0.5,1.8*pop(t,a),t);bigWord('THE QUIET ONE',W*0.28,H*0.18,90,t,a+0.3,'#BFE6FF');comic('shhh',W*0.62,H*0.3,70,t,a+0.6,{life:0.8,fill:'#fff'})}],
  // 31.44 next, everyone opens their mouth
  [TT,(t,a,b)=>{const s=SPE('soccer',NIGHTSKY,t,0.4+seg(t,a,b));const k=seg(t,a+0.5,b);G(s,0,-4,0,P(t,k>0?'shocked':'neutral',{mouth:'o',mouthSize:lerp(0.3,1.3,k),wide:k>0.5}));shotZ(s,[0,1.8,lerp(-1.2,-2.2,seg(t,a,b))],[0,1.95,-4]);bigWord('NEXT...',W*0.2,H*0.2,110,t,a+0.1,ACOL[1]);if(k>0.6)soundRings(W*0.5,H*0.4,t,0.6);flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudE(tg);cap16(tg)};
