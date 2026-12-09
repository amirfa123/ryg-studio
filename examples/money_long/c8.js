// ===== Chapter 8: verdict + outro (global 224.716 - 246.487) =====
const T0=224.716,TT=21.771;
const OUT8=()=>guy.outfit({crown:1,chain:1,shades:1});
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT8();
  runShots(t,[
  [2.05,(t,a,b)=>{PLN.people(0.2,t,'hop');PLN.guyTop(0.25);guy.pose(P(t,'determined'));PLN.pl.rotation.y=t*0.4;PLN.shot([0,8,20],[0,4,0]);stars2D();mIntro(t,8,'$1M FOR ALL?',MCOL[8])}],
  // so, the verdict
  [3.25,(t,a,b)=>{const S=stageGuy(1.2,-0.3,'red',P(t,'determined',{armR:[1.6,-0.4],bendR:1.2,curlR:1,armL:[0.4,0.3],bendL:1.0}),[0,0.4,lerp(5.2,4.6,seg(t,a,b))],[0.4,0.3,0]);hammer2D(W*0.28,H*0.48,1.8,-0.6+0.6*easeOut(seg(t,a+0.4,a+0.6)));if(t>a+0.6)comic('BONK!',W*0.3,H*0.75,90,t,a+0.6,{life:0.6,fill:'#fff'});bigWord('THE VERDICT',W*0.3,H*0.14,110,t,a+0.05,YEL)}],
  // if everyone gets a million
  [4.85,(t,a,b)=>{CW.crowd(true,t,'hop',1);putGuy(CW.S,0,0.6,0.6,0);guy.pose(CHEER(t,{...guy.life(t),expr:'excited'}));const k=ease(seg(t,a,b));CW.shot(mix([1.2,2.6,7],[0,20,18],k),mix([0,1.8,0],[0,0,-10],k),36);billRain(t,a,40,1.6);bigWord('EVERYONE: $1M',W*0.5,H*0.14,110,t,a+0.05,GREEN)}],
  // nobody gets rich
  [6.15,(t,a,b)=>{CW.crowd(true,t,'still');putGuy(CW.S,0,0.6,0.6,0);guy.pose(P(t,'sad',SAD(t)));CW.shot([0,20,18],[0,0,-10],36);tint('rgba(40,40,50,1)',0.5);stamp('NOBODY RICH',W*0.5,H*0.4,140,'#FF4A4A',t,a+0.05)}],
  // prices explode
  [7.4,(t,a,b)=>{clear3d();setBG('red');for(let i=0;i<9;i++){const p=((t-a)*0.9+i/9)%1;priceTag(W*(0.06+i*0.11),H*(1.05-p*1.15),0.8+p*0.4,'$'+Math.round(10*Math.pow(4,p*6)).toLocaleString('en-US'),[YEL,ORG,PINK][i%3],-0.1)}bigWord('PRICES EXPLODE',W*0.5,H*0.45,140,t,a+0.02,'#fff')}],
  // shelves empty
  [8.3,(t,a,b)=>{const S=scene('shop');S.stock(0);putGuy(S.S,0,0,0.6,0);guy.pose(P(t,'panic',SHOCK(t)));S.shot([0.8,1.8,lerp(5.6,5.0,seg(t,a,b))],[0,1.4,-1.5]);stamp('EMPTY',W*0.5,H*0.2,140,'#FF4A4A',t,a+0.05)}],
  // and your sandwich costs a fortune
  [10.2,(t,a,b)=>{const S=stageGuy(1.3,-0.35,'orange',P(t,'angry',ANGRY(t)),[0,0.4,5.0],[0.4,0.3,0]);sandwich2D(W*0.28,H*0.58,1.4);const v=Math.round(lerp(10,1000000,easeOut(seg(t,a,a+1.4))));priceTag(W*0.3,H*0.22,1.2,moneyStr(v),RED,-0.06);comic('A FORTUNE',W*0.62,H*0.14,80,t,a+1.4,{life:0.8})}],
  // but if only you get a million?
  [12.0,(t,a,b)=>{const S=stageGuy(0,0,'#05040C',P(t,'excited',{armL:[1.3,0.6],armR:[1.3,-0.6],bendL:1.6,bendR:1.6,curlL:1,curlR:1}),[0,0.35,lerp(5.4,4.4,seg(t,a,b))],[0,0.3,0]);g.save();const sp=g.createRadialGradient(W/2,H*0.55,50,W/2,H*0.55,520);sp.addColorStop(0,'rgba(255,240,160,0)');sp.addColorStop(1,'rgba(0,0,0,0.75)');g.fillStyle=sp;g.fillRect(0,0,W,H);g.restore();bigWord('ONLY YOU?',W*0.5,H*0.13,140,t,a+0.2,YEL)}],
  // now that's the dream
  [13.4,(t,a,b)=>{const k=easeOut(seg(t,a,a+0.8));showCash(k,-1.4,-1.55,-0.9,1.2);const S=stageGuy(0.9,-0.25,'gold',CHEER(t,{...guy.life(t),expr:'excited'}),[0,0.5,lerp(6.0,5.4,seg(t,a,b))],[-0.2,0.2,0]);billRain(t,a,40,1.6);bigWord('THE DREAM',W*0.68,H*0.16,130,t,a+0.05,'#fff');confetti(t,a+0.1,70)}],
  // so if a genie ever offers you a million dollars
  [16.5,(t,a,b)=>{const S=stageGuy(1.3,-0.35,'purple',P(t,'excited',{armR:[1.4,-0.6],bendR:0.4,curlR:0,armL:[1.0,0.5],bendL:1.5}),[0,0.4,5.0],[0.4,0.3,0]);lamp2D(W*0.27,H*0.68,1.4,t,easeOut(seg(t,a+0.4,a+1.6)));for(let i=0;i<6;i++)sparkle(W*0.27+Math.cos(t*2+i)*220,H*0.4+Math.sin(t*2+i)*140,0.8,0.5+0.5*Math.sin(t*6+i));bigWord('A GENIE?!',W*0.3,H*0.12,110,t,a+0.1,CYAN);if(t>a+1.8)stack2D(W*0.5,H*0.3,0.9*pop(t,a+1.8),6)}],
  // add one tiny rule
  [18.15,(t,a,b)=>{clear3d();setBG('purple');const p=pop(t,a);g.save();g.translate(W*0.5,H*0.48);g.scale(p,p);g.rotate(-0.03);g.fillStyle='#F4E7C8';g.strokeStyle='#111';g.lineWidth=10;rr(-420,-230,840,460,24);g.fill();g.stroke();txt('WISH RULES',0,-150,54,{fill:'#5A4632',stroke:0});txt('RULE #1:',0,-40,90,{fill:'#8E1B2E',stroke:0});g.restore();lamp2D(W*0.12,H*0.78,0.6,t,0.4)}],
  // nobody else gets one
  [19.65,(t,a,b)=>{clear3d();setBG('purple');g.save();g.translate(W*0.5,H*0.48);g.rotate(-0.03);g.fillStyle='#F4E7C8';g.strokeStyle='#111';g.lineWidth=10;rr(-420,-230,840,460,24);g.fill();g.stroke();txt('WISH RULES',0,-150,54,{fill:'#5A4632',stroke:0});txt('RULE #1:',0,-40,90,{fill:'#8E1B2E',stroke:0});g.restore();
    stamp('NOBODY ELSE',W*0.5,H*0.62,110,'#FF3DA6',t,a+0.05,-0.06);stamp('GETS ONE!',W*0.5,H*0.78,90,'#FF3DA6',t,a+0.6,0.04);comic('BOOM',W*0.84,H*0.25,90,t,a+0.6,{life:0.8,fill:YEL})}],
  // outro
  [TT,(t,a,b)=>{showCash(1,-1.4,-1.55,-0.9,1.2);const S=stageGuy(0.9,-0.25,'money',P(t,'smug',{armL:[1.5,1.2],armR:[1.5,-1.2],bendL:1.9,bendR:1.9,curlL:1,curlR:1,jump:0.03*Math.abs(Math.sin(t*4))}),[0,0.5,lerp(5.8,6.4,seg(t,a,b))],[-0.2,0.25,0]);
    const p=pop(t,a+0.1);g.save();g.translate(W*0.7,H*0.2);g.scale(p,p);panel(0,0,900,200,'rgba(8,20,12,0.92)',GREEN,34);txt('$1M FOR EVERYONE',0,-36,64,{fill:'#fff',stroke:0});txt('= NOBODY RICHER',0,44,64,{fill:GREEN,stroke:0});g.restore();billRain(t,a,20,2.5)}],
  ]);
  vignette();hudM(tg);cap16(tg)};
