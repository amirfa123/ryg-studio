// ===== Chapter 6: Gravity flips upside down -1 G (global 181.237 - 209.364) =====
const T0=181.237,TT=28.127;
function stg(x,y,ry,pose,cam,look,bgk,z=1){const St=scene('stage');putGuy(St.S,x,y,0,ry);guy.pose(pose);shotZ(St,cam,look,z);setBG(bgk);return St}
const SKYUP='linear-gradient(#BFE6FF 0%,#5EA8F0 50%,#2F6FD8 100%)';
function bed2D(x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='#8A5A3A';g.strokeStyle='#111';g.lineWidth=6;rr(-120,-10,240,40,8);g.fill();g.stroke();g.fillStyle='#F4F4F8';rr(-115,-40,230,34,10);g.fill();g.stroke();g.fillStyle='#7FD3FF';rr(-60,-46,170,40,10);g.fill();g.stroke();g.fillStyle='#fff';rr(-110,-56,50,24,10);g.fill();g.stroke();g.restore()}
function lake2D(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(60,150,255,0.9)';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();for(let i=0;i<=24;i++){const a=i/24*PI*2,r=110+12*Math.sin(a*5+t*4);g.lineTo(Math.cos(a)*r*1.4,Math.sin(a)*r*0.7)}g.closePath();g.fill();g.stroke();
  g.fillStyle='#FF8A3D';g.beginPath();g.ellipse(20+10*Math.sin(t*3),0,26,12,0,0,7);g.fill();g.stroke();g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({beanie:1,capColor:0xB07CFF});
  runShots(t,[
  [2.4,(t,a,b)=>{if(t<1.6){stg(0,-1.1,0,P(t,'confused',{}),[0,0.6,7],[0,0.5,0],SKYUP);chIntro(t,6,'-1 G','UPSIDE DOWN','#B07CFF')}
    else{clear3d();setBG('#2A0E5A');dial2D(W*0.5,H*0.42,250*zoomPunch(t,1.6,0.1),lerp(1,-1,ease(seg(t,1.7,2.3))),t);comic('LAST LEVEL',W*0.8,H*0.2,90,t,1.65,{life:0.8,rot:0.1,fill:'#B07CFF'})}}],
  [4.3,(t,a,b)=>{const k=ease(seg(t,a+0.3,b));const C=scene('city');C.mood('day');C.cop.c.visible=false;C.car.c.position.set(2.6,0.4+k*3,1.6);C.car.c.rotation.set(k*0.6,0,k*0.4);putGuy(C.S,-0.5,0.18+k*2.2,-3.2,0.35);holder.rotation.z=k*PI;guy.pose(P(t,'panic',{armL:[1.8,0.5],armR:[1.8,-0.5],curlL:0,curlR:0}));shotZ(C,[-1.0,0.8,6],[-0.5,1.8+k*1.2,-3.2]);upArrows(t,0.6);bigWord('FLIP!',W*0.78,H*0.2,140,t,a+0.1,'#B07CFF')}],
  [6.6,(t,a,b)=>{clear3d();setBG(SKYUP);upArrows(t,0.5);const rise=(t0,sp)=>H*0.85-(t-t0)*sp;
    car2D(W*0.18,rise(a,320),Math.sin(t)*0.4,1.6);phone2D(W*0.36,rise(a+0.3,380),0.8,t*3);ball2D(W*0.56,rise(a+0.1,400),1.2,t*4);dog2D(W*0.76,rise(a+0.5,300),0.3*Math.sin(t*2),1.2);
    bigWord('FALLS UP',W*0.5,H*0.16,150,t,a+0.1,'#fff')}],
  [7.2,(t,a,b)=>{stg(0,lerp(-1.6,0.6,seg(t,a,b)),0,P(t,'shocked',{armL:[2.4,0.4],armR:[2.4,-0.4],curlL:0,curlR:0}),[0,0.4,7.5],[0,0.4,0],SKYUP);holder.rotation.z=PI;upArrows(t,0.5);pill('YOU',W*0.75,H*0.3,80,YEL,'#111',t,a+0.02,b)}],
  [8.0,(t,a,b)=>{clear3d();setBG(SKYUP);upArrows(t,0.5);bed2D(W*0.5,lerp(H*0.9,H*0.35,seg(t,a,b)),1.8,0.2*Math.sin(t*3));pill('YOUR BED',W*0.5,H*0.14,80,'#7FD3FF','#111',t,a+0.02,b)}],
  [8.8,(t,a,b)=>{clear3d();setBG(SKYUP);upArrows(t,0.5);cat2D(W*0.5,lerp(H*0.9,H*0.4,seg(t,a,b)),1.6,1);pill('YOUR CAT',W*0.5,H*0.14,80,'#F29A38','#111',t,a+0.02,b);comic('MRROW!',W*0.75,H*0.3,90,t,a+0.2,{life:0.6,fill:'#fff'})}],
  [10.0,(t,a,b)=>{clear3d();setBG(SKYUP);upArrows(t,0.5);lake2D(W*0.5,lerp(H*0.95,H*0.4,seg(t,a,b)),1.6,t);pill('THE LAKE',W*0.5,H*0.14,80,'#3C96FF','#fff',t,a+0.02,b)}],
  [15.3,(t,a,b)=>{const v=Math.min(200,(t-a)*55);stg(-1.0,0.2+0.1*Math.sin(t*9),0,P(t,'panic',{...SKYDIVE(t)}),[0,0.4,8],[-0.4,0.4,0],SKYUP);holder.rotation.set(PI-0.3,0,PI);speedLines(t,0.8,true);
    for(let i=0;i<3;i++)cloud(W*(0.15+i*0.3),(H*1.2-((t*500+i*400)%(H*1.6))),0.9,0.85);speedo(W*0.75,H*0.52,190,v,250,'KM/H','SPEED');if(t>13.4)bigWord('~200 KM/H',W*0.75,H*0.15,110,t,13.4,YEL);else pill('~12 SECONDS',W*0.75,H*0.15,60,'#fff','#111',t,a+0.2,13.4)}],
  [18.7,(t,a,b)=>{const k=seg(t,a,b);const alt=lerp(3000,9000,k);stg(-1.0,0.2,0,P(t,'scared',{...SKYDIVE(t),mouth:'o',mouthSize:1.3}),[0,0.4,8],[-0.4,0.4,0],`linear-gradient(rgb(${lerp(191,20,k)|0},${lerp(230,40,k)|0},${lerp(255,110,k)|0}),rgb(${lerp(47,8,k)|0},${lerp(111,12,k)|0},${lerp(216,50,k)|0}))`);holder.rotation.set(PI-0.3,0,PI);speedLines(t,0.6,true);
    altim(W*0.72,H*0.3,alt);if(alt>8000){lungs2D(W*0.72,H*0.55,0.9);cross(W*0.72,H*0.55,1.1*pop(t,a+(b-a)*5/6));pill('TOO THIN TO BREATHE',W*0.72,H*0.76,52,'#FF4A4A','#fff',t,a+(b-a)*5/6,b)}}],
  [21.0,(t,a,b)=>{clear3d();setBG('linear-gradient(#0B1E5A,#2F6FD8)');for(let i=0;i<70;i++){const x=hash(i*3)*W,y=H*1.1-((hash(i*7)*H+(t-a)*(300+hash(i)*400))%(H*1.3));g.fillStyle='rgba(200,235,255,0.9)';g.beginPath();g.arc(x,y,6+hash(i*5)*6,0,7);g.fill()}person2D(W*0.5,H*0.5-20*Math.sin(t*3),4,YEL);pill('THE AIR FALLS WITH YOU',W*0.5,H*0.13,64,'#7FD3FF','#111',t,a+0.1,b)}],
  [23.6,(t,a,b)=>{clear3d();setBG(SPACEBG);const k=ease(seg(t,a,b));atmo2D(W*0.5,H*0.52,210,k,t);for(let i=0;i<18;i++){const an=hash(i*9)*7,d=230+k*(260+hash(i)*200);drop2D(W*0.5+Math.cos(an)*d,H*0.52+Math.sin(an)*d*0.8,0.7)}pill('BYE AIR. BYE OCEANS.',W*0.5,H*0.12,64,'#3C96FF','#fff',t,a+0.2,b)}],
  [25.5,(t,a,b)=>{const St=scene('stage');putGuy(St.S,0.4,1.5,0,0);holder.rotation.z=PI;guy.pose(P(t,'panic',{reachL:[0.55,2.35,0.15],reachR:[-0.55,2.35,0.15],curlL:1,curlR:1}));shotZ(St,[0,0.2,7.5],[0,0.2,0]);setBG(SKYUP);
    g.fillStyle='#3A3A48';g.strokeStyle='#111';g.lineWidth=6;const ry=H*0.7;for(const px of [W*0.4,W*0.71]){g.fillRect(px-18,ry,36,H);g.strokeRect(px-18,ry,36,H)}rr(W*0.38,ry-16,W*0.35,32,14);g.fill();g.stroke();upArrows(t,0.5);comic('HOLD ON!',W*0.78,H*0.25,120,t,a+0.1,{life:1.2,rot:0.1,fill:YEL});if(t>25.0)bigWord('ANYTHING!',W*0.22,H*0.3,110,t,25.0,'#FF4A4A')}],
  [TT,(t,a,b)=>{clear3d();setBG('radial-gradient(circle,#3A0A20,#06010A 75%)');skull2D(W*0.5,H*0.52,4.5*pop(t,a,0.4));stamp('NOBODY SURVIVES',W*0.5,H*0.2,100,'#FF4A4A',t,a+0.5,-0.06);if(t>27.4)pill('NEXT: THE SECRET LEVEL',W*0.78,H*0.84,54,'#5BE37A','#111',t,27.4,b)}],
  ]);
  vignette();hud(tg);cap16(tg)};
