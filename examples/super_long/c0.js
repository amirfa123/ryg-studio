// ===== Chapter 0: intro (global 0 - 17.741) =====
const T0=0,TT=17.741;
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();guy.outfit({});
  runShots(t,[
  // 0 what's the best superpower?
  [1.6,(t,a,b)=>{capeOn(t,0.25);const S=SG(t,a,b,0,'hero',CHEER(t,{expr:'excited'}));emblem(W*0.17,H*0.5,1.3*pop(t,0.05),YEL,0.1*Math.sin(t*3));emblem(W*0.83,H*0.5,1.3*pop(t,0.2),CYAN,-0.1*Math.sin(t*3));bigWord('BEST SUPERPOWER?',W*0.5,H*0.13,120,t,0.1,'#fff')}],
  // 1.63 super speed?
  [2.5,(t,a,b)=>{clear3d();setBG('blue');speedLinesH(t,1);for(let i=0;i<3;i++)runner2D(lerp(-300,W+300,((t-a)*1.3+i*0.33)%1),H*0.62+i*50,2.2-i*0.4,t,YEL);powIcon(1,W*0.5,H*0.42,2.6*pop(t,a),YEL);bigWord('SUPER SPEED?',W*0.5,H*0.14,120,t,a+0.02,YEL)}],
  // 2.50 invisibility?
  [3.52,(t,a,b)=>{capeOn(t,0.15);holder.visible=Math.sin((t-a)*34)>-0.2||t<a+0.2;const S=SG(t,a,b,1,'purple',P(t,'smug',{armL:[0.6,0.4],bendL:1.6,armR:[0.6,-0.4],bendR:1.6}));powDisc(2,W*0.3,H*0.52,2.4*pop(t,a));bigWord('INVISIBILITY?',W*0.32,H*0.14,120,t,a+0.02,PURP)}],
  // 3.52 growing as tall as a building?
  [5.11,(t,a,b)=>{const C=scene('city');C.mood('day');const k=easeOut(seg(t,a,a+1.0));putGuy(C.S,2,0,1.8,0.25,lerp(1,6.5,k));capeOn(t,0.2);guy.pose(P(t,'excited',{armL:[2.5,0.4],armR:[2.5,-0.4],bendL:0.5,bendR:0.5,curlL:1,curlR:1}));C.shot([2+lerp(0,-3,seg(t,a,b)),2.0,24],[2,lerp(1.5,8,k),0]);bigWord('GIANT?',W*0.2,H*0.18,140,t,a+0.3,ORG)}],
  // 5.11 here's the bad news
  [6.26,(t,a,b)=>{capeOn(t,0.08);const S=SG(t,a,b,0,'red',SAD(t,{expr:'sad'}),zoomPunch(t,a+0.6,0.08));stamp('BAD NEWS',W*0.5,H*0.18,110,RED,t,a+0.6,-0.08)}],
  // 6.26 real science says almost every superpower would totally wreck you
  [10.34,(t,a,b)=>{clear3d();setBG('lab');txt('SCIENCE SAYS...',W*0.5,H*0.14,96,{fill:'#111',stroke:'#fff',sw:16});for(let i=1;i<=7;i++){const x=W*(0.1+(i-1)*0.133),y=H*0.5+14*Math.sin(t*3+i);g.save();g.translate(x,y);const p=pop(t,a+0.1+i*0.12);g.scale(p,p);g.fillStyle=SCOL[i];g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,0,95,0,7);g.fill();g.stroke();powIcon(i,0,0,1.2,'#fff');g.restore();if(t>a+1.6+i*0.22)cross(x,y,2.1*pop(t,a+1.6+i*0.22))}
    if(t>a+3.4)stamp('WRECKED!',W*0.5,H*0.82,120,RED,t,a+3.44,0.06)}],
  // 10.34 so let's test them. seven powers, one by one.
  [13.41,(t,a,b)=>{guy.outfit({hardhat:1});const S=SG(t,a,b,-1,'mint',P(t,'determined',{armR:[1.4,-0.3],bendR:1.2,curlR:0.6,armL:[0.4,0.3],bendL:1.0}));const n=Math.min(7,Math.floor(lerp(0,8,seg(t,a+1.1,a+2.7))));
    panel(W*0.68,H*0.52,760,560,'rgba(10,12,25,0.88)',YEL,40);txt('THE TEST LIST',W*0.68,H*0.31,56,{fill:YEL,stroke:0});for(let i=1;i<=7;i++){const yy=H*0.36+i*52;if(i<=n){powDisc(i,W*0.46,yy,0.28);txt(STIT[i],W*0.5,yy,44,{fill:'#fff',stroke:0,align:'left'})}}bigWord('LET\'S TEST THEM',W*0.5,H*0.1,90,t,a+0.1,'#fff')}],
  // 13.41 and stay to the end, because you already have a real superpower. seriously.
  [TT,(t,a,b)=>{capeOn(t,0.2);const S=SG(t,a,b,0,'comic',POINT(t,{expr:'happy',armR:[1.5,0.2],bendR:0.1,curlR:0.3}),zoomPunch(t,a+3.65,0.1));pill('STAY TO THE END',W*0.2,H*0.82,50,PINK,'#fff',t,a+0.1,b);
    emblem(W*0.82,H*0.5,1.5*pop(t,a+1.2),YEL,t*1.5);bigWord('YOU ALREADY HAVE ONE',W*0.5,H*0.13,100,t,a+1.2,'#fff');comic('SERIOUSLY.',W*0.8,H*0.82,80,t,a+3.65,{life:0.8,fill:YEL,rot:-0.06});whip(t,b-0.22)}],
  ]);
  supEnd(tg)};
