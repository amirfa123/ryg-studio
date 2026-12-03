// ===== Chapter 1: Mars gravity 0.38 G (global 20.589 - 50.429) =====
const T0=20.589,TT=29.84;
const MARSSKY='linear-gradient(#C9683A 0%,#E8955E 45%,#F6C79A 100%)';
function mars(x,ry,pose,cam,look,z=1){const R=scene('rocky');R.boulder.visible=false;putGuy(R.S,x,0,0,ry);guy.pose(pose);shotZ(R,cam,look,z);setBG(MARSSKY);return R}
function stg(x,y,ry,pose,cam,look,bgk,z=1){const St=scene('stage');putGuy(St.S,x,y,0,ry);guy.pose(pose);shotZ(St,cam,look,z);setBG(bgk);return St}
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({shades:1,snapback:1,capColor:0xFF6A1F});
  runShots(t,[
  [3.3,(t,a,b)=>{const x=lerp(-2.5,0,seg(t,0,3.3));const k=ease(seg(t,a,b));mars(x,PI/2,{...walk(t,5),...guy.life(t),expr:'happy'},[lerp(5,3,k),1.6,lerp(7,6,k)],[x,1.2,0]);
    planet2D(W*0.14,H*0.2,100,'mars',t*0.2);chIntro(t,1,'0.38 G','MARS','#FF8A3D');pill('FIRST STOP: MARS',W*0.5,H*0.12,70,'#FF8A3D','#111',t,1.65,b)}],
  [4.5,(t,a,b)=>{clear3d();setBG('repeating-conic-gradient(from 0deg at 50% 50%,#E0703A 0deg 12deg,#B4502A 12deg 24deg)');dial2D(W*0.33,H*0.45,230*zoomPunch(t,a,0.08),lerp(1,0.38,ease(seg(t,a,a+0.6))),t);bigWord('38%',W*0.72,H*0.45,260,t,a+0.1,YEL);pill('OF EARTH',W*0.72,H*0.7,60,'#fff','#111',t,a+0.4,b)}],
  [5.9,(t,a,b)=>{const ph=(t*1.6)%1;stg(0,-1.1+0.5*Math.sin(PI*ph),0.2,P(t,'excited',{armL:[2.2,0.4],armR:[2.2,-0.4],curlL:0,curlR:0}),[0,0.6,7.6],[0,0.5,0],MARSBG);pill('YOU WEIGH LESS THAN HALF',W*0.5,H*0.13,64,'#FF8A3D','#111',t,a+0.05,b);comic('BOING',W*0.8,H*0.35,90,t,a+0.3,{life:0.7,fill:YEL})}],
  [9.3,(t,a,b)=>{clear3d();setBG('red');const k=ease(seg(t,7.6,8.6));scale2D(W*0.3,H*0.62,2.4,'70 KG');txt('EARTH',W*0.3,H*0.3,60,{fill:'#fff',sw:10});scale2D(W*0.7,H*0.62,2.4*zoomPunch(t,8.5,0.1),Math.round(lerp(70,27,k))+' KG');txt('MARS',W*0.7,H*0.3,60,{fill:'#FF8A3D',sw:10});
    person2D(W*0.3,H*0.5,3,YEL);person2D(W*0.7,H*0.5,3,YEL);arrow(W*0.42,H*0.62,W*0.58,H*0.62,'#fff',18);if(t>8.5)comic('-61%!',W*0.86,H*0.25,110,t,8.5,{life:0.8,rot:0.1,fill:YEL})}],
  [11.8,(t,a,b)=>{const ph=seg(t,a+0.2,b-0.2),h=2.6*Math.sin(PI*ph);const R=mars(0,0.3,P(t,h>0.3?'excited':'determined',h>0.3?{armL:[2.6,0.3],armR:[2.6,-0.3],curlL:0,curlR:0,legL:[0.7,1.0,0],legR:[0.5,0.9,0]}:{...heavyPose(t,0.4)}),[2.5,1.7+h*0.35,9.5],[0,1.1+h*0.45,0]);holder.position.y=h;
    if(t>10.5)bigWord('×2.6 HIGHER',W*0.5,H*0.15,120,t,10.5,YEL);if(h<0.05&&t>a+0.5)comic('THUD',W*0.6,H*0.8,80,t,b-0.35,{life:0.4,fill:'#fff'})}],
  [13.7,(t,a,b)=>{const ph=seg(t,a,13.1);const h=2.4*Math.sin(PI*Math.min(ph,1));stg(-0.8,-1.1+h,0,P(t,'excited',{reachR:[-0.3,2.4,0.4],curlR:0.2,armL:[1.2,0.4],legL:[0.6,0.9,0],legR:[0.4,0.7,0]}),[0,1.2,9.5],[0,1.0,0],MARSBG);
    hoop2D(W*0.66,H*0.3,1.3);const bx=lerp(W*0.5,W*0.62,ph),by=lerp(H*0.45,H*0.27,ph)+(ph>0.85?(ph-0.85)*900:0);ball2D(bx,by,1.2,t*6);comic('SLAM DUNK!',W*0.82,H*0.62,100,t,12.9,{life:0.8,rot:0.1,fill:YEL});pill('REGULAR PEOPLE',W*0.25,H*0.13,60,'#fff','#111',t,a+0.1,b)}],
  [15.4,(t,a,b)=>{const k=ease(seg(t,a,b));mars(-1.5,0.9,P(t,'shocked',{headPitch:-0.4,armL:[0.6,0.6],bendL:1.6}),[lerp(-4,-6,k),lerp(1.4,3.5,k),lerp(7,10,k)],[-1.5,lerp(1.4,9,k),lerp(0,-40,k)]);bigWord('HUGE',W*0.5,H*0.2,190,t,14.4,YEL)}],
  [19.6,(t,a,b)=>{clear3d();setBG(MARSBG);mountCmp(W*0.5,H*0.74,1.1,seg(t,a,a+3.0),t);if(t>17.4)bigWord('×2.5',W*0.88,H*0.2,140,t,17.4,YEL)}],
  [22.6,(t,a,b)=>{clear3d();setBG('blue');const k=seg(t,a,b);for(const [cx,lab,max,col] of [[W*0.3,'EARTH',5,'#4CC26A'],[W*0.7,'MARS',11,'#E0703A']]){txt(lab,cx,H*0.8,56,{fill:'#fff',sw:10});const n=Math.min(max,Math.floor(k*14));
      for(let i=0;i<n;i++){const w=lerp(260,60,i/12);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=5;const fall=(lab==='EARTH'&&k*14>max+0.5&&i>=max-1)?(k*14-max)*60:0;rr(cx-w/2+fall,H*0.74-(i+1)*48+fall*0.6,w,44,10);g.fill();g.stroke()}
      if(lab==='EARTH'&&k*14>max+0.5)comic('CRUMBLE',cx,H*0.3,80,t,a+(max+0.5)/14*(b-a),{life:0.9,fill:'#FF4A4A'})}pill('ROCK PILES HIGHER',W*0.5,H*0.1,64,YEL,'#111',t,a+0.1,b)}],
  [23.8,(t,a,b)=>{stg(0.3,-1.1,-0.2,P(t,'smug',{armL:[0.9,0.9],armR:[0.9,-0.9],bendL:2.2,bendR:2.2,headRoll:0.1}),[0,0.6,7],[0.2,0.5,0],MARSBG);sparkle(W*0.4,H*0.3,1.2,1);sparkle(W*0.62,H*0.25,0.9,1);pill('SOUNDS PERFECT?',W*0.5,H*0.13,70,'#5BE37A','#111',t,a+0.05,b)}],
  [24.4,(t,a,b)=>{clear3d();setBG('#111');const [sx,sy]=shake(t,a,14,0.4);bigWord('BUT WAIT...',W/2+sx,H*0.48+sy,190,t,a+0.02,'#FF4A4A')}],
  [26.4,(t,a,b)=>{stg(0,-1.1,0,{...TIRED(t),...guy.life(t),expr:'sleepy'},[0.4,0.7,6.8],[0,0.5,0],MARSBG);zzz(W*0.58,H*0.3,t,a,1.2);heart(W*0.22,H*0.45,0.9*(1+0.04*Math.sin(t*3)),'#FF6A8A');txt('LAZY',W*0.22,H*0.62,70,{fill:'#fff',sw:12});pill('HEART + MUSCLES',W*0.22,H*0.2,56,'#FF4A4A','#fff',t,a+0.1,b)}],
  [28.0,(t,a,b)=>{clear3d();setBG('pink');const k=ease(seg(t,a,b-0.3));muscle2D(W*0.4,H*0.72,lerp(1.1,0.75,k),lerp(1,0,k));arrow(W*0.62,H*0.4,W*0.62,H*0.62,'#FF4A4A',20);bigWord('LESS MUSCLE',W*0.72,H*0.3,100,t,a+0.6,'#FF4A4A')}],
  [TT,(t,a,b)=>{const k=ease(seg(t,a,b));mars(0,0,P(t,'scared',{...SHOCK(t)}),[0,1.6,lerp(6,4.2,k)],[0,1.4,0],zoomPunch(t,28.8,0.06));pill('IT GETS WORSE...',W*0.5,H*0.14,70,'#FF4A4A','#fff',t,a+0.6,b);if(t>29.2)pill('NEXT: THE MOON',W*0.78,H*0.82,54,'#C9C9CF','#111',t,29.2,b)}],
  ]);
  vignette();hud(tg);cap16(tg)};
