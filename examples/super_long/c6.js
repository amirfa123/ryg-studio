// ===== Chapter 6: super healing (global 169.187 - 193.509) =====
const T0=169.187,TT=24.322;
function skinCut(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=8;rr(-320,-120,640,240,60);g.fill();g.stroke();const w=lerp(260,0,k);if(w>2){g.strokeStyle='#C2263A';g.lineWidth=lerp(26,4,k);g.lineCap='round';g.beginPath();g.moveTo(-w/2,0);g.quadraticCurveTo(0,-20,w/2,0);g.stroke()}else{for(let i=0;i<5;i++)sparkle(Math.cos(t*3+i)*120,Math.sin(t*3+i*2)*60,1,0.9)}g.restore()}
function blocks2D(x,y,n,t){for(let i=0;i<n;i++){const bx=x+(i%4)*70-105,by=y-Math.floor(i/4)*50;g.fillStyle=['#FF8FB1','#FF6A5A','#FFB13D'][i%3];g.strokeStyle='#111';g.lineWidth=5;rr(bx,by,64,44,8);g.fill();g.stroke()}}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();guy.outfit({});
  runShots(t,[
  [2.04,(t,a,b)=>{capeOn(t,0.2);SG(t,a,b,0,'lime',P(t,'happy'));supIntro(t,6)}],
  // 2.04 part six: super healing
  [4.14,(t,a,b)=>{capeOn(t,0.2);SG(t,a,b,1,'lime',CHEER(t,{expr:'happy'}));powDisc(6,W*0.3,H*0.5,2.6*pop(t,a));for(let i=0;i<6;i++)sparkle(W*0.3+Math.cos(t*2+i)*260,H*0.5+Math.sin(t*2+i)*200,1.2,0.9);pill('POWER #6: SUPER HEALING',W*0.5,H*0.1,56,SCOL[6],'#fff',t,a,b)}],
  // 4.14 a cut? gone in seconds
  [5.88,(t,a,b)=>{clear3d();setBG('mint');skinCut(W*0.5,H*0.5,1.6,easeOut(seg(t,a+0.5,a+1.3)),t);if(t>a+1.3)comic('GONE!',W*0.5,H*0.2,140,t,a+1.3,{life:0.8,fill:GREEN});else bigWord('A CUT?',W*0.5,H*0.16,120,t,a+0.05,'#fff')}],
  // 5.88 healing means your cells copy themselves super fast
  [9.11,(t,a,b)=>{clear3d();setBG('lab');const n=Math.floor(lerp(1,60,easeIn2(seg(t,a+0.3,b))));cellsDiv(W*0.5,H*0.55,1.4,t,n);bigWord('CELLS COPY FAST',W*0.42,H*0.12,110,t,a+0.1,PINK);txt('×'+n,W*0.85,H*0.5,100,{fill:'#111',stroke:'#fff',sw:16})}],
  // 9.11 and cells copying out of control?
  [10.9,(t,a,b)=>{clear3d();setBG('red');const [sx,sy]=shake(t,a,10,1.5);cellsDiv(W*0.4+sx,H*0.55+sy,1.6,t*2,90,'#E23B3B');warnSign(W*0.8,H*0.55,0.9,t);bigWord('OUT OF CONTROL?',W*0.42,H*0.12,110,t,a+0.1,YEL)}],
  // 10.90 that's basically what cancer is
  [12.65,(t,a,b)=>{capeOn(t,0.05);SG(t,a,b,0,'dark',P(t,'scared',{armL:[0.9,0.6],armR:[0.9,-0.6],bendL:1.9,bendR:1.9}),zoomPunch(t,a+1.0,0.06));stamp("THAT'S CANCER",W*0.5,H*0.16,100,RED,t,a+0.9,-0.05)}],
  // 12.65 healing also needs fuel
  [14.35,(t,a,b)=>{clear3d();setBG('orange');fuel2D(W*0.5,H*0.55,1.4,lerp(1,0.15,seg(t,a,b)),t);bigWord('HEALING NEEDS FUEL',W*0.42,H*0.12,100,t,a+0.1,'#fff')}],
  // 14.35 rebuilding takes energy and building blocks from food
  [17.73,(t,a,b)=>{clear3d();setBG('comic');pizza2D(W*0.16,H*0.45,1.0);burger2D(W*0.16,H*0.72,0.8);arrowSm(W*0.28,H*0.58,W*0.42,H*0.58,ORG);const k=seg(t,a+0.8,b-0.3);blocks2D(W*0.6,H*0.75,Math.floor(k*16),t);txt('ENERGY',W*0.84,H*0.38,56,{fill:'#fff',sw:12});powIcon(1,W*0.84,H*0.58,1.0,YEL);bigWord('FOOD → BUILDING BLOCKS',W*0.42,H*0.12,92,t,a+0.1,'#fff')}],
  // 17.73 heal a huge wound in seconds, and you'd be starving instantly
  [21.49,(t,a,b)=>{capeOn(t,0.1);SG(t,a,b,1,'orange',SAD(t,{expr:'sad',armL:[0.6,0.3],armR:[0.6,-0.3],bendL:1.6,bendR:1.6}));stomach2D(W*0.3,H*0.52,1.4,t,1);comic('GRRRWL',W*0.3,H*0.2,90,t,a+1.0,{life:1.2,fill:ORG,rot:-0.1});if(t>a+2.4)bigWord('STARVING!',W*0.32,H*0.84,110,t,a+2.4,RED)}],
  // 21.49 your fridge?
  [22.43,(t,a,b)=>{const K=scene('kitchen');K.frDoor.rotation.y=-lerp(0,1.9,easeOut(seg(t,a+0.1,a+0.6)));putGuy(K.S,1.9,0,-0.4,0.9);capeOn(t,0.1);guy.pose(P(t,'thinking',{reachR:[-0.2,1.6,0.6],curlR:0.6}));K.shot([-1.5,2.2,4.5],[2.5,1.3,-2.2]);bigWord('YOUR FRIDGE?',W*0.35,H*0.14,110,t,a+0.05,'#fff')}],
  // 22.43 empty.
  [22.95,(t,a,b)=>{clear3d();setBG('blue');fridge2D(W*0.5,H*0.52,1.3,1,1,t);stamp('EMPTY',W*0.5,H*0.5,140,RED,t,a+0.05,-0.1)}],
  // 22.95 every single time
  [TT,(t,a,b)=>{capeOn(t,0.05);SG(t,a,b,0,'blue',SAD(t,{expr:'sad'}));comic('EVERY. SINGLE. TIME.',W*0.5,H*0.16,90,t,a+0.05,{life:1.5,fill:YEL});whip(t,b-0.22)}],
  ]);
  supEnd(tg)};
function easeIn2(k){return k*k}
