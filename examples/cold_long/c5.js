// ===== Chapter 5: -40, people live here (global 146.313 - 173.01) =====
const T0=146.313,TT=26.697;
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({beanie:1,headphones:1});
  runShots(t,[
  [1.9,(t,a,b)=>{const S=scene('snow');putGuy(S.S,0.5,0,1.5,0.2);guy.pose(COLDF(t));const k=ease(seg(t,a,b));S.shot([lerp(-3,0,k),lerp(3,1.8,k),8],[0.5,1.2,1.5],'night',t,0.5);
    chSlam(t,0,1.0,'−40°','PART 5','#9A6BFF');chCard(t,1.0,1.9,'PART 5','WHERE °C = °F','#9A6BFF')}],
  [5.7,(t,a,b)=>{clear3d();setBG('neon');cfEqual(W/2,H*0.55,1.0,ease(seg(t,a+0.2,5.0)),t);if(t>5.0)bigWord('SAME NUMBER!',W/2,H*0.13,90,t,5.0,YEL)}],
  [9.3,(t,a,b)=>{const S=scene('snow');putGuy(S.S,1.2,0,2.2,0.35);const throwK=seg(t,6.6,7.0);guy.pose(P(t,throwK>0?'excited':'determined',{armR:[lerp(0.9,3.0,throwK),-0.3],bendR:lerp(1.6,0.2,throwK),curlR:lerp(1,0,throwK),armL:[0.5,0.2],bendL:0.6}));
    const k=ease(seg(t,a,b));S.shot([lerp(-1.5,-0.6,k),lerp(1.0,0.8,k),lerp(8.5,7.8,k)],[1.4,2.1,1.6],'night',t,0.3,0);holder.updateMatrixWorld(true);const [hx,hy]=proj(holder.localToWorld(new THREE.Vector3(-0.55,lerp(1.2,2.45,throwK),lerp(0.45,0.1,throwK))),S.cam);
    if(t<7.0){g.save();g.translate(hx,hy);g.scale(0.8,0.8);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;rr(-40,-50,80,100,10);g.fill();g.stroke();g.restore();steam(hx,hy-40,t,0.5)}
    cupThrow(hx,hy,0.8,seg(t,7.0,7.6));burst2D(hx+60,hy-240,1.6,seg(t,7.4,9.2));if(t>7.5)bigWord('POOF!',W*0.72,H*0.22,150,t,7.5,'#fff',0.08);pill('THROW HOT WATER',W*0.3,H*0.13,58,HOT,'#fff',t,a+0.1,7.4)}],
  [11.5,(t,a,b)=>{clear3d();setBG('red');warnSign(W*0.3,H*0.5,1.3*pop(t,a),t);steam(W*0.62,H*0.5,t,1.6,'rgba(255,200,180,0.9)');pill('PEOPLE GET BURNED',W*0.66,H*0.72,64,'#FF4A4A','#fff',t,a+0.5,b);bigWord('CAREFUL!',W*0.66,H*0.3,130,t,a+0.1,YEL)}],
  [13.0,(t,a,b)=>{const S=scene('snow');putGuy(S.S,0,0,0,0);guy.pose(P(t,'shocked',{mouth:'o',mouthSize:0.5}));shotZ(S,[0,1.6,lerp(3.3,2.9,seg(t,a,b))],[0,1.5,0],1,'night');const [mx,my]=proj(new THREE.Vector3(0,1.55,0.45),S.cam);for(let i=0;i<14;i++){const kk=seg(t,a+i*0.04,a+0.4+i*0.04);g.fillStyle='#fff';g.globalAlpha=kk;g.beginPath();g.arc(mx+(hash(i)-0.5)*260,my+(hash(i*3)-0.5)*50,5+hash(i*7)*6,0,7);g.fill();g.globalAlpha=1}pill('NOSE HAIRS: FROZEN',W/2,H*0.14,62,CYAN,'#111',t,a+0.1,b)}],
  [14.8,(t,a,b)=>{clear3d();setBG('ice');eyeOpen2D(W*0.4,H*0.5,2.2,clamp(seg(t,a+0.3,a+1.0))*0.8,t);for(let i=0;i<8;i++)flake(W*0.25+i*60,H*0.36,0.25,t+i,'#E8F7FF');bigWord('STUCK!',W*0.78,H*0.5,140,t,13.9,'#fff',-0.08)}],
  [16.4,(t,a,b)=>{const St=scene('stage');setBG('blue');putGuy(St.S,0,-1.1,0,0);guy.pose(SHOCK(t,{expr:'shocked'}));shotZ(St,[0,0.7,6.6],[0,0.5,0],zoomPunch(t,15.7,0.1));bigWord('PEOPLE LIVE HERE?!',W/2,H*0.18,100,t,15.6,YEL)}],
  [20.6,(t,a,b)=>{clear3d();setBG('aurora');snow2D(t,60);mapCard(W*0.38,H*0.5,1.2,'OYMYAKON',t>19.2?'−68°C':'???',CYAN,t,pop(t,a+0.1));pill('SIBERIA, RUSSIA',W*0.38,H*0.15,58,'#fff','#111',t,a+0.6,b);thermoBig(W*0.82,H*0.62,0.9,Math.round(lerp(-40,-68,ease(seg(t,18.5,19.8)))),-90,40,false)}],
  [23.7,(t,a,b)=>{const S=scene('snow');props.pack.visible=true;const x=lerp(-3,0.5,seg(t,a,b));putGuy(S.S,x,0,0.5,PI/2);guy.pose({...walk(t,5),...guy.life(t),expr:'happy'});const k=ease(seg(t,a,b));S.shot([lerp(-1,2,k),1.6,6.5],[x,1.1,0.5],'dusk',t,0.6);school2D(W*0.8,H*0.36,0.6*pop(t,a+0.3),true,t);pill('SCHOOL STAYS OPEN TO ~−50°C',W*0.38,H*0.13,58,YEL,'#111',t,a+0.5,b)}],
  [TT,(t,a,b)=>{clear3d();setBG('night');const k=ease(seg(t,a,b));earth2D(W/2,H*lerp(0.5,0.0,k)+H*0.1,lerp(220,560,k),t*0.3);bigWord('BUT WAIT...',W/2,H*0.2,120,t,a+0.02,'#fff');if(t>24.9)pill('NOT EVEN CLOSE',W/2,H*0.8,70,'#FF4A4A','#fff',t,24.9,TT+1)}],
  ]);
  vignette();hud(tg);cap16(tg)};
