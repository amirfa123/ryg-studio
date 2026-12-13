// ===== Chapter 2: invisibility (global 56.779 - 85.018) =====
const T0=56.779,TT=28.239;
const FLK=(t,a)=>Math.sin((t-a)*30)>0.3;
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();guy.outfit({});
  runShots(t,[
  [2.04,(t,a,b)=>{capeOn(t,0.2);holder.visible=FLK(t,a);SG(t,a,b,0,'purple',P(t,'smug'));supIntro(t,2)}],
  // 2.04 part two: invisibility
  [3.87,(t,a,b)=>{capeOn(t,0.2);holder.visible=t<a+0.6||FLK(t,a);SG(t,a,b,1,'purple',P(t,'excited',{armL:[1.2,0.5],armR:[1.2,-0.5],bendL:1.6,bendR:1.6}));powDisc(2,W*0.3,H*0.5,2.6*pop(t,a));pill('POWER #2: INVISIBILITY',W*0.5,H*0.1,56,SCOL[2],'#fff',t,a,b)}],
  // 3.87 sounds perfect, right? sneak anywhere.
  [6.09,(t,a,b)=>{const C=scene('city');C.mood('night');const x=lerp(-2,1.5,seg(t,a,b));putGuy(C.S,x,0,2.6,PI/2);capeOn(t,0.15);guy.pose(walk(t,4,{expr:'smug',armL:[0.9,0.3],armR:[0.9,-0.3],bendL:1.8,bendR:1.8,curlL:0.2,curlR:0.2,jump:0}));holder.visible=FLK(t,a)||t<a+0.4;C.shot([x+2.5,1.6,9],[x,1.0,2.4]);
    bigWord('SNEAK ANYWHERE',W*0.42,H*0.14,110,t,a+1.0,PURP);comic('PERFECT!',W*0.8,H*0.32,80,t,a+0.2,{life:0.9,fill:GREEN,rot:0.1})}],
  // 6.09 here's the problem
  [6.97,(t,a,b)=>{capeOn(t,0.1);SG(t,a,b,0,'red',P(t,'confused',{armR:[1.0,-0.5],bendR:1.6,curlR:0.6,headRoll:0.15}),zoomPunch(t,a+0.1,0.08));stamp('PROBLEM',W*0.5,H*0.16,120,RED,t,a+0.1)}],
  // 6.97 you see because your eyes catch light
  [9.18,(t,a,b)=>{clear3d();setBG('dark');eyeDiagram(W*0.52,H*0.54,1.25*pop(t,a,0.4),t-a,0);bigWord('EYES CATCH LIGHT',W*0.5,H*0.12,100,t,a+0.3,YEL);sun2D(W*0.08,H*0.54,60,t)}],
  // 9.18 if light passes through you, it passes through your eyes too
  [13.17,(t,a,b)=>{clear3d();setBG('dark');eyeDiagram(W*0.52,H*0.54,1.25,t-a,1);sun2D(W*0.08,H*0.54,60,t);bigWord('LIGHT GOES RIGHT THROUGH',W*0.45,H*0.12,84,t,a+0.1,'#fff');pill('INVISIBLE EYE',W*0.52,H*0.88,48,PURP,'#fff',t,a+0.6,b)}],
  // 13.17 nothing gets caught
  [14.27,(t,a,b)=>{clear3d();setBG('dark');eyeDiagram(W*0.52,H*0.54,1.25,t-a+0.3,1);cross(W*0.52+190,H*0.54,2.6*pop(t,a+0.1));bigWord('NOTHING CAUGHT',W*0.5,H*0.12,110,t,a,RED)}],
  // 14.27 so you'd be totally blind
  [16.16,(t,a,b)=>{capeOn(t,0.1);SG(t,a,b,0,'dark',P(t,'scared',{reachL:[0.35,1.5,0.9],reachR:[-0.35,1.5,0.9],curlL:0.1,curlR:0.1,headYaw:0.4*Math.sin(t*3),jump:0}));const R=lerp(W,260,easeOut(seg(t,a,a+0.8)));g.save();g.fillStyle='#000';g.beginPath();g.rect(0,0,W,H);g.moveTo(W/2+R,H*0.45);g.arc(W/2,H*0.45,R,0,7,true);g.fill('evenodd');g.restore();bigWord('TOTALLY BLIND',W*0.5,H*0.86,120,t,a+0.6,'#fff')}],
  // 16.16 scientists who build real invisibility cloaks say a perfect cloak means darkness inside
  [21.17,(t,a,b)=>{clear3d();setBG('cosmos');cloakDiag(W*0.5,H*0.54,1.2,t-a,easeOut(seg(t,a+0.2,a+1.2)));pill('REAL CLOAK LABS',W*0.2,H*0.12,48,CYAN,'#111',t,a+0.1,b);if(t>a+2.4){bigWord('INSIDE: DARKNESS',W*0.56,H*0.12,90,t,a+2.4,'#fff');arrow(W*0.72,H*0.3,W*0.53,H*0.48,YEL,18)}}],
  // 21.17 and it gets worse
  [22.23,(t,a,b)=>{capeOn(t,0.2);SG(t,a,b,0,'red',SHOCK(t,{expr:'panic'}),zoomPunch(t,a+0.05,0.1));bigWord('IT GETS WORSE',W*0.5,H*0.14,130,t,a+0.05,ORG)}],
  // 22.23 your lunch isn't invisible
  [23.73,(t,a,b)=>{clear3d();setBG('comic');sandwich2Dc(W*0.5,H*0.52,2.4*pop(t,a),0.08*Math.sin(t*3),0);bigWord('LUNCH: NOT INVISIBLE',W*0.5,H*0.13,100,t,a+0.1,'#fff')}],
  // 23.73 so everyone sees a half-chewed sandwich floating down the hallway
  [27.25,(t,a,b)=>{clear3d();lockers2D(t);const k=seg(t,a,b);for(let i=0;i<4;i++){const px=W*(0.12+i*0.25),py=H*0.83;personDot(px,py,4,['#FF5E8A','#5BE37A','#B07CFF','#FF8A3D'][i]);if(t>a+0.6+i*0.3)comic('!',px,py-210,110,t,a+0.6+i*0.3,{life:4,fill:RED})}
    sandwich2Dc(lerp(W*0.05,W*0.95,k),H*0.42+30*Math.sin(t*3),1.4,0.15*Math.sin(t*2),1);bigWord('FLOATING SANDWICH',W*0.45,H*0.1,100,t,a+0.6,RED)}],
  // 27.25 super sneaky
  [TT,(t,a,b)=>{capeOn(t,0.15);holder.visible=FLK(t,a)||t>a+0.4;SG(t,a,b,0,'purple',P(t,'smug',{armL:[0.6,0.4],bendL:1.6,armR:[0.6,-0.4],bendR:1.6}));comic('SUPER SNEAKY.',W*0.5,H*0.16,110,t,a+0.05,{life:1.5,fill:YEL});whip(t,b-0.22)}],
  ]);
  supEnd(tg)};
