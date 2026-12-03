// ===== Chapter 0: intro — the gravity dial (global 0 - 20.589) =====
const T0=0,TT=20.589;
function stageGuy(x,y,ry,pose,cam,look,bgk,z=1){const St=scene('stage');putGuy(St.S,x,y,0,ry);guy.pose(pose);shotZ(St,cam,look,z);setBG(bgk);return St}
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({snapback:1,capColor:0x2E86DE});
  runShots(t,[
  [2.6,(t,a,b)=>{const k=ease(seg(t,a,b));stageGuy(0.9,-1.15,-0.35,P(t,t<1.4?'confused':'shocked',{reachL:[0.3,2.2,0.3],headPitch:-0.35,lookY:0.5}),[lerp(0,0.4,k),0.5,lerp(8,6.3,k)],[0.6,0.3,0],'repeating-conic-gradient(from 0deg at 62% 45%,rgba(255,255,255,0.12) 0deg 10deg,rgba(255,255,255,0) 10deg 20deg),radial-gradient(circle at 62% 45%,#FFE680,#FFB020 45%,#E05A00 100%)');
    earth2D(W*0.27,H*0.55,210*pop(t,0.1,0.4),t*0.6);const sq=0.5*Math.sin(t*3);arrow(W*0.27,H*0.55-250,W*0.27,H*0.55-330,'#fff',16);
    if(t<1.5)bigWord('WHAT IF',W*0.27,H*0.12,120,t,0.15,'#fff');else bigWord('GRAVITY CHANGED?',W*0.42,H*0.12,120,t,1.5,YEL)}],
  [3.3,(t,a,b)=>{stageGuy(0,-1.1,0,P(t,'smug',{...SHRUG(t)}),[0,0.6,6.6],[0,0.4,0],'blue');pill('NOT A LITTLE.',W*0.5,H*0.18,80,'#fff','#111',t,a+0.05,b)}],
  [4.1,(t,a,b)=>{const [sx,sy]=shake(t,a,0.12,0.6);stageGuy(0,-1.1,0,P(t,'excited',{armL:[2.6,0.4],armR:[2.6,-0.4],bendL:0.4,bendR:0.4,curlL:0,curlR:0,jump:0.1*Math.abs(Math.sin(t*12))}),[sx,0.6+sy,5.6],[0,0.4,0],'red',zoomPunch(t,a,0.1));bigWord('A LOT.',W*0.5,H*0.2,200,t,a+0.05,YEL)}],
  [7.0,(t,a,b)=>{const crank=t>6.2;stageGuy(-1.2,-1.15,0.5,P(t,crank?'determined':'thinking',{reachR:[-0.55,1.25,0.55],curlR:1,headPitch:0.05}),[0.2,0.5,7.2],[0.2,0.3,0],'teal');
    const v=crank?lerp(1,0.38,ease(seg(t,6.2,6.9))):1;dial2D(W*0.66,H*0.5,240*pop(t,a,0.35),v,t,{wob:!crank});pill('THE GRAVITY DIAL',W*0.66,H*0.13,64,YEL,'#111',t,a+0.2,b);comic('CRANK!',W*0.86,H*0.8,110,t,6.25,{life:0.75,rot:0.12,fill:'#FF4A4A'})}],
  [8.0,(t,a,b)=>{const St=scene('stage');const h=1.6*Math.sin(PI*seg(t,a,b));putGuy(St.S,0,-1.1+h,0,0.2);guy.pose(P(t,'excited',{legL:[0.6,0.8,0],legR:[0.2,0.6,0],armL:[2.4,0.3],armR:[2.4,-0.3],curlL:0,curlR:0}));shotZ(St,[0,1.2,9],[0,0.9,0],zoomPunch(t,a,0.08));setBG(MARSBG);
    planet2D(W*0.18,H*0.25,120,'mars',t*0.3);bigWord('MARS',W*0.78,H*0.22,150,t,a,'#FF8A3D')}],
  [9.0,(t,a,b)=>{const St=scene('stage');const h=1.0+0.25*Math.sin(t*2);putGuy(St.S,0,-1.1+h,0,-0.2);holder.rotation.z=0.2*Math.sin(t*1.5);guy.pose(P(t,'happy',{armL:[1.3,0.5],armR:[1.3,-0.5],legL:[0.3,0.5,0],legR:[-0.1,0.3,0]}));shotZ(St,[0,1.0,9],[0,0.8,0]);setBG(MOONBG);
    planet2D(W*0.82,H*0.22,110,'moon',0);bigWord('MOON',W*0.22,H*0.22,150,t,a,'#E4E4EA')}],
  [9.8,(t,a,b)=>{const St=scene('stage');putGuy(St.S,0,0.9+0.15*Math.sin(t*3),0,t*1.2);holder.rotation.x=t*0.9;holder.rotation.order='YXZ';guy.pose(P(t,'shocked',{armL:[1.6,0.8],armR:[1.6,-0.8],legL:[0.4,0.3,0.2],legR:[-0.3,0.3,-0.2]}));shotZ(St,[0,0.8,9],[0,0.9,0]);setBG(SPACEBG);bigWord('ZERO',W*0.5,H*0.18,170,t,a,'#3FF0FF')}],
  [10.2,(t,a,b)=>{stageGuy(0,-1.1,0,{...heavyPose(t,0.9),...guy.life(t),expr:'angry',mouth:'teeth'},[0,0.4,7.8],[0,0.0,0],'red',zoomPunch(t,a,0.1));bigWord('DOUBLE',W*0.5,H*0.18,170,t,a,'#FFD23F')}],
  [11.3,(t,a,b)=>{const St=scene('stage');lieGuy(St.S,0,-1.2,0,0);guy.pose(P(t,'panic',{armL:[0.2,0.2],armR:[0.2,-0.2]}));const [sx,sy]=shake(t,a,0.08,1.1);shotZ(St,[5.5+sx,0.2+sy,-0.9],[0,-1.0,-0.9]);setBG('radial-gradient(circle,#5A0A14,#100005 75%)');bigWord('×10',W*0.5,H*0.18,190,t,a+0.1,'#FF4A4A')}],
  [12.6,(t,a,b)=>{const St=scene('stage');putGuy(St.S,0,lerp(-0.4,1.6,seg(t,a,b)),0,0);holder.rotation.z=PI;guy.pose(P(t,'scared',{...SKYDIVE(t)}));shotZ(St,[0,0.6,8.5],[0,0.6,0]);setBG('linear-gradient(#BFE6FF,#5EA8F0 50%,#2F6FD8)');upArrows(t,0.8);bigWord('UPSIDE DOWN',W*0.5,H*0.18,130,t,11.4,'#B07CFF')}],
  [14.5,(t,a,b)=>{const St=scene('stage');const ph=seg(t,a,b)*3%1;putGuy(St.S,0,-1.1+0.9*Math.sin(PI*ph),0,0);guy.pose(P(t,'excited',{armL:[2.5,0.5],armR:[2.5,-0.5],curlL:0,curlR:0}));shotZ(St,[0,0.6,7.5],[0,0.6,0]);setBG('gold');confetti(t,a+0.1,70);stamp('AMAZING',W*0.5,H*0.18,110,'#5BE37A',t,13.6,-0.08)}],
  [16.4,(t,a,b)=>{clear3d();setBG('pink');const k=ease(seg(t,a,a+1.0));pancake2D(W*0.5,H*0.58,lerp(0.4,1.6,k));if(t>15.8){comic('SPLAT!',W*0.78,H*0.3,140,t,15.8,{life:0.6,rot:0.1,fill:YEL})}pill('FLAT AS A PANCAKE',W*0.5,H*0.14,70,'#FF3DA6','#fff',t,a+0.1,b)}],
  [19.5,(t,a,b)=>{const look=Math.sin(t*2.2);const k=ease(seg(t,a,b));stageGuy(-1.0,-1.1,0.3,P(t,t<18?'confused':'shocked',{headYaw:0.6*look}),[lerp(-0.6,-0.2,k),0.5,lerp(7.6,6.4,k)],[-0.4,0.3,0],'radial-gradient(circle at 30% 40%,#5A2E9A,#120826 75%)');
    earth2D(W*0.7,H*0.55,200,t*0.4);qmarks(W*0.7,H*0.2,t,a+0.3,3);pill('SECRET LEVEL',W*0.25,H*0.14,70,'#B07CFF','#fff',t,17.4,b);if(t>18.7)bigWord('RIGHT NOW',W*0.7,H*0.78,110,t,18.7,'#FF4A4A')}],
  [TT,(t,a,b)=>{clear3d();setBG('repeating-conic-gradient(from 0deg at 50% 50%,#2E86DE 0deg 12deg,#1A3FA8 12deg 24deg)');const sp=ease(seg(t,a,b));dial2D(W*0.5,H*0.42,250*zoomPunch(t,a,0.1),lerp(1,10,sp)*(1+0*t),t,{wob:true});comic("LET'S GO!",W*0.82,H*0.2,100,t,a+0.1,{life:1.0,rot:0.1,fill:YEL})}],
  ]);
  vignette();hud(tg);cap16(tg)};
