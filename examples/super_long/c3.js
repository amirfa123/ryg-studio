// ===== Chapter 3: shrinking (global 85.018 - 111.805) =====
const T0=85.018,TT=26.787;
let CK=null;function tinyKitchen(t,s,pose,camK=0){const K=scene('kitchen');if(!CK){CK=new THREE.Group();K.S.add(CK);part(CK,new THREE.CylinderGeometry(0.16,0.16,0.04,24),toon(0xC98A4A),[0.3,0.02,0.72]);for(let i=0;i<6;i++)part(CK,SPH,toon(0x4A2A14),[0.3+Math.cos(i)*0.09,0.045,0.72+Math.sin(i*1.7)*0.09],[0.025,0.012,0.025]);part(CK,new THREE.BoxGeometry(0.09,0.09,0.09),toon(0xFFFFFF),[-0.25,0.045,0.75],[1,1,1],[0,0.5,0],0.01)}CK.visible=s<0.6;K.frDoor.rotation.y=0;putGuy(K.S,0,0,0.6,0.15,s);capeOn(t,0.2);guy.pose(pose);const cy=lerp(1.25,0.1+1.6*s,camK),cz=lerp(3.9,0.6+2.6*s,camK);K.shot([0.25,cy,0.6+cz],[0,lerp(1.0,0.05,camK),0.6]);return K}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();guy.outfit({});
  runShots(t,[
  [2.03,(t,a,b)=>{capeOn(t,0.2);SG(t,a,b,0,'lime',P(t,'confused'));supIntro(t,3)}],
  // 2.03 part three: shrinking to the size of an ant
  [4.78,(t,a,b)=>{const k=easeOut(seg(t,a+0.3,a+2.3)),s=lerp(1,0.12,k);tinyKitchen(t,s,SHOCK(t,{expr:'shocked'}),k*0.6);pill('POWER #3: SHRINKING',W*0.5,H*0.1,56,SCOL[3],'#111',t,a,b);if(k>0.9)comic('ANT SIZE!',W*0.75,H*0.3,90,t,a+2.3,{life:0.8,fill:GREEN})}],
  // 4.78 small bodies lose heat crazy fast
  [7.43,(t,a,b)=>{clear3d();setBG('frost');g.fillStyle='#FF8A3D';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(W*0.27,H*0.55,200,0,7);g.fill();g.stroke();g.beginPath();g.arc(W*0.68,H*0.55,50,0,7);g.fill();g.stroke();
    heatLoss(W*0.27+200,H*0.55,0.8,t,0.6);heatLoss(W*0.68+50,H*0.55,0.6,t*2.2,1);heatLoss(W*0.68-60,H*0.45,0.5,t*2.6+0.3,1);txt('BIG',W*0.27,H*0.55,80,{fill:'#fff',sw:12});txt('SMALL',W*0.68,H*0.82,60,{fill:'#fff',sw:12});bigWord('LOSES HEAT FAST',W*0.45,H*0.13,100,t,a+0.6,RED)}],
  // 7.43 the tiniest mammal on earth, the etruscan shrew
  [10.51,(t,a,b)=>{clear3d();setBG('grass');shrew2D(lerp(W*0.15,W*0.55,easeOut(seg(t,a,a+1.4))),H*0.68,1.6,t);pill('ETRUSCAN SHREW',W*0.5,H*0.86,56,ORG,'#fff',t,a+1.6,b);bigWord('TINIEST MAMMAL',W*0.42,H*0.14,110,t,a+0.1,'#fff')}],
  // 10.51 weighs under two grams
  [12.07,(t,a,b)=>{clear3d();setBG('blue');scale2D(W*0.5,H*0.72,3.2,'');shrew2D(W*0.48,H*0.55,0.9,t);const v=lerp(0,1.8,easeOut(seg(t,a+0.2,a+1.0)));txt(v.toFixed(1)+' g',W*0.5,H*0.79,90,{fill:'#7FE8FF',stroke:0});bigWord('UNDER 2 GRAMS',W*0.45,H*0.14,110,t,a+0.1,YEL)}],
  // 12.07 its heart can beat about 1,500 times a minute
  [14.94,(t,a,b)=>{clear3d();setBG('red');const bpm=lerp(60,1500,easeOut(seg(t,a+0.2,a+2.2)));heartBeat(W*0.28,H*0.52,3.0,t,bpm);ecg2D(W*0.68,H*0.5,620,260,1,t*bpm/90);txt(Math.round(bpm).toLocaleString('en-US')+' BPM',W*0.68,H*0.78,90,{fill:'#fff',sw:16});bigWord('HEART SPEED',W*0.42,H*0.12,100,t,a+0.05,PINK)}],
  // 14.94 it eats up to twice its own body weight every day
  [18.39,(t,a,b)=>{clear3d();setBG('comic');shrew2D(W*0.25,H*0.6,1.2,t);const n=Math.floor(lerp(0,8,seg(t,a+0.6,a+2.6)));const F=[donut2D,pizza2D,chips2D];for(let i=0;i<n;i++){const fx=W*(0.55+(i%4)*0.1),fy=H*(0.72-Math.floor(i/4)*0.25);F[i%3](fx,fy-30*pop(t,a+0.6+i*0.25)+30,0.7)}
    txt('=',W*0.43,H*0.6,140,{fill:'#fff',sw:18});bigWord('2× ITS WEIGHT / DAY',W*0.42,H*0.13,100,t,a+0.1,'#fff')}],
  // 18.39 and it's still always close to freezing
  [20.64,(t,a,b)=>{clear3d();setBG('ice');snow2D(t,60,0.5,1);shrew2D(W*0.34+6*Math.sin(t*50),H*0.62,1.3,t);thermoBig(W*0.75,H*0.6,0.9,lerp(20,2,easeOut(seg(t,a,b))),-10,40);frostEdge(easeOut(seg(t,a,b)),t);bigWord('ALWAYS NEAR FREEZING',W*0.42,H*0.13,96,t,a+0.1,CYAN)}],
  // 20.64 that's you now
  [21.48,(t,a,b)=>{tinyKitchen(t,0.12,P(t,'scared',{armL:[0.9,0.6],armR:[0.9,-0.6],bendL:1.9,bendR:1.9}),0.6);bigWord("THAT'S YOU NOW",W*0.42,H*0.13,110,t,a+0.05,'#fff')}],
  // 21.48 tiny.
  [22.14,(t,a,b)=>{tinyKitchen(t,0.12,P(t,'sad',{armL:[0.2,0],armR:[0.2,0]}),lerp(0.6,0.45,seg(t,a,b)));comic('TINY.',W*0.5,H*0.2,160,t,a,{life:0.7,fill:GREEN})}],
  // 22.14 cold.
  [22.73,(t,a,b)=>{tinyKitchen(t,0.12,shiverPose(t,{expr:'sad'}),0.7);frostEdge(0.9,t);comic('COLD.',W*0.5,H*0.2,160,t,a,{life:0.6,fill:CYAN})}],
  // 22.73 eating nonstop
  [24.08,(t,a,b)=>{clear3d();setBG('orange');for(let i=0;i<6;i++){const p=((t-a)*1.4+i/6)%1;chips2D(lerp(W*1.1,W*0.55,p),H*(0.3+(i%3)*0.2),0.6)}stomach2D(W*0.35,H*0.55,1.4,t,1);bigWord('EATING NONSTOP',W*0.42,H*0.13,110,t,a+0.05,'#fff')}],
  // 24.08 and one raindrop is almost as big as you are
  [TT,(t,a,b)=>{capeOn(t,0.2);SG(t,a,b,1,'sky',P(t,'shocked',{headPitch:-0.35,armL:[1.4,0.7],armR:[1.4,-0.7],bendL:1.6,bendR:1.6,mouth:'o',mouthSize:1}));const k=seg(t,a+0.4,b-0.3);
    raindrop2D(W*0.62,lerp(-H*0.3,H*0.32,k*k),3.4);if(t>b-0.35){flash(t,b-0.35,0.3);comic('SPLASH!',W*0.6,H*0.4,140,t,b-0.33,{life:0.4,fill:CYAN})}bigWord('RAINDROP = YOUR SIZE',W*0.36,H*0.13,96,t,a+0.1,'#fff');whip(t,b-0.12,0.12)}],
  ]);
  supEnd(tg)};
