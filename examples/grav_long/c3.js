// ===== Chapter 3: Zero gravity for 5 seconds (global 80.766 - 115.658) =====
const T0=80.766,TT=34.892;
function stg(x,y,ry,pose,cam,look,bgk,z=1){const St=scene('stage');putGuy(St.S,x,y,0,ry);guy.pose(pose);shotZ(St,cam,look,z);setBG(bgk);return St}
// city: guy on sidewalk at x=1, floating offset fy; car floating cy
function city(fy,cy,pose,cam,look,mood='day',z=1){const C=scene('city');C.mood(mood);C.cop.c.visible=false;C.car.c.position.set(2.6,cy,1.6);C.car.c.rotation.set(cy*0.25,0,cy*0.15);putGuy(C.S,-0.5,0.18+fy,-3.2,0.35);guy.pose(pose);shotZ(C,[cam[0]-1.5,cam[1],cam[2]],[look[0]-1.5,look[1],look[2]],z);return C}
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({headphones:1});
  runShots(t,[
  [2.9,(t,a,b)=>{if(t<1.6){city(0,0,P(t,'neutral',{}),[2.5,1.9,6.5],[1,1.4,-3]);chIntro(t,3,'0 G','ZERO GRAVITY','#3FF0FF')}
    else{stg(0,-1.1,0,P(t,'scared',{...SHOCK(t)}),[0,0.6,6.6],[0,0.5,0],SPACEBG,zoomPunch(t,1.6,0.08));pill('THE SCARY ONE',W*0.5,H*0.14,70,'#FF4A4A','#fff',t,1.65,b)}}],
  [4.0,(t,a,b)=>{clear3d();setBG(SPACEBG);dial2D(W*0.36,H*0.42,230*zoomPunch(t,a,0.1),lerp(0.17,0,ease(seg(t,a,a+0.5))),t);bigWord('0 G',W*0.72,H*0.45,260,t,a+0.2,'#3FF0FF')}],
  [5.3,(t,a,b)=>{clear3d();setBG('night');const n=5-Math.floor(seg(t,a,b)*5);countdown2D(W*0.5,H*0.45,Math.max(1,n),1,1.6*zoomPunch(t,a+Math.floor(seg(t,a,b)*5)*(b-a)/5,0.12));pill('JUST 5 SECONDS',W*0.5,H*0.14,70,'#3FF0FF','#111',t,a+0.05,b)}],
  [6.3,(t,a,b)=>{clear3d();setBG('#2A0E5A');const [sx,sy]=shake(t,a,10,0.4);bigWord('THE TWIST',W/2+sx,H*0.46+sy,200,t,a+0.02,'#B07CFF')}],
  [8.0,(t,a,b)=>{city(0,0,P(t,t<7.2?'excited':'confused',t<7.2?{armL:[2.6,0.3],armR:[2.6,-0.3],curlL:0,curlR:0}:{...SHRUG(t)}),[2.2,1.8,6.0],[1,1.5,-3.2]);
    const rk=seg(t,a,7.2);if(rk<1){g.save();g.translate(W*0.2,lerp(H*0.8,H*0.15,rk));g.fillStyle='#F4F4F8';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(0,-90);g.quadraticCurveTo(40,-40,36,60);g.lineTo(-36,60);g.quadraticCurveTo(-40,-40,0,-90);g.fill();g.stroke();g.fillStyle='#FF8A1F';g.beginPath();g.moveTo(-24,62);g.lineTo(0,130+20*Math.sin(t*40));g.lineTo(24,62);g.fill();g.restore()}
    if(t>7.2){cross(W*0.2,H*0.4,1.6*pop(t,7.2));pill('NO ROCKET RIDE',W*0.2,H*0.62,56,'#FF4A4A','#fff',t,7.25,b)}}],
  [12.6,(t,a,b)=>{clear3d();setBG('blue');curve2D(W*0.5,H*0.47,1250,ease(seg(t,a+0.4,b-0.2)),t);earth2D(W*0.88,H*0.2,70,t*2);comic('SPIN',W*0.88,H*0.36,50,t,a+0.3,{life:3,fill:'#fff'})}],
  [16.6,(t,a,b)=>{const k=ease(seg(t,13.4,16.2));const C=city(0.4*k,0,P(t,'shocked',{armL:[1.4,0.6],armR:[1.4,-0.6],legL:[0.2,0.3,0],legR:[-0.1,0.3,0]}),[0.0,1.4,4.6],[1,1.2,-3.2]);
    const v1=new THREE.Vector3(),v0=new THREE.Vector3();guy.root.getWorldPosition(v1);const p1=proj(new THREE.Vector3(0.05,0.18+0.4*k,-3.0),C.cam),p0=proj(new THREE.Vector3(0.05,0.18,-3.0),C.cam);
    g.strokeStyle='#FF4A4A';g.lineWidth=8;g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1]);g.stroke();for(const p of [p0,p1]){g.beginPath();g.moveTo(p[0]-24,p[1]);g.lineTo(p[0]+24,p[1]);g.stroke()}
    if(t>15.3)bigWord('40 CM',W*0.75,H*0.35,150,t,15.3,'#FF4A4A');pill('5 SECONDS AT THE EQUATOR',W*0.4,H*0.12,58,'#3FF0FF','#111',t,a+0.1,b)}],
  [17.1,(t,a,b)=>{city(0.4,0,P(t,'confused',{...SHRUG(t)}),[2.0,1.9,5.0],[1,1.8,-3.2]);bigWord("THAT'S IT?",W*0.5,H*0.18,140,t,a+0.02,'#fff')}],
  [19.8,(t,a,b)=>{const k=ease(seg(t,a,b));city(0.4+0.05*Math.sin(t*2),0.4*k,P(t,'happy',{armL:[1.3,0.5],armR:[1.3,-0.5]}),[3.0,lerp(2.8,2.2,k),lerp(10.5,9.0,k)],[2.5,1.0,-1]);pill('EVERYTHING FLOATS',W*0.5,H*0.12,70,'#3FF0FF','#111',t,a+0.05,b)}],
  [22.4,(t,a,b)=>{clear3d();setBG('linear-gradient(#2F6FD8,#9BDCFF)');const fl=(i)=>Math.sin(t*1.6+i)*18;
    if(t>a)car2D(W*0.2,H*0.42+fl(0),0.2*Math.sin(t+1),2.0*pop(t,a,0.3));if(t>20.5)dog2D(W*0.42,H*0.55+fl(1),0.3*Math.sin(t*1.3),1.6*pop(t,20.5,0.3));
    if(t>21.0){for(let i=0;i<5;i++)drop2D(W*(0.58+i*0.035),H*(0.42+0.08*Math.sin(i*2))+fl(i+2),1.0*pop(t,21.0+i*0.05,0.3))}if(t>21.8){for(let i=0;i<6;i++){g.strokeStyle='rgba(255,255,255,0.9)';g.lineWidth=8;g.beginPath();g.arc(W*0.85+Math.sin(t*2+i)*30,H*(0.3+i*0.08),40,0.2+t*2,2.6+t*2);g.stroke()}}
    for(const [lab,x,tt] of [['CARS',0.2,a],['DOGS',0.42,20.5],['OCEANS',0.64,21.0],['AIR',0.85,21.8]])if(t>tt)txt(lab,W*x,H*0.78,58*pop(t,tt,0.25),{fill:YEL,sw:10})}],
  [24.1,(t,a,b)=>{clear3d();setBG('red');warnSign(W*0.3,H*0.48,1.4*pop(t,a,0.3),t);bigWord('REAL PROBLEM',W*0.66,H*0.45,120,t,a+0.3,'#fff')}],
  [28.1,(t,a,b)=>{clear3d();setBG(SPACEBG);atmo2D(W*0.5,H*0.5,220,ease(seg(t,a,b)),t);pill('ATMOSPHERE PUFFING AWAY',W*0.5,H*0.12,64,'#7FD3FF','#111',t,a+0.2,b);if(t>26.6)comic('PFFFT',W*0.82,H*0.3,100,t,26.6,{life:1.0,rot:0.12,fill:'#fff'})}],
  [29.8,(t,a,b)=>{clear3d();setBG('green'==='x'?'':'teal');dial2D(W*0.5,H*0.42,250*zoomPunch(t,28.9,0.12),lerp(0,1,ease(seg(t,28.6,29.0))),t);comic('SNAP!',W*0.8,H*0.25,130,t,28.9,{life:0.9,rot:0.1,fill:YEL})}],
  [31.7,(t,a,b)=>{const k=seg(t,a,30.9),fy=0.4*(1-k*k);const [sx,sy]=shake(t,30.9,0.08,0.5);city(fy,0.4*(1-k*k),P(t,k<1?'scared':'shocked',{armL:[1.6,0.5],armR:[1.6,-0.5]}),[0.0+sx,1.2+sy,4.0],[1,0.9,-3.2]);if(t>30.9)comic('THUD',W*0.5,H*0.8,90,t,30.9,{life:0.6,fill:'#fff'})}],
  [32.4,(t,a,b)=>{city(0,0,P(t,'confused',{headRoll:0.15*Math.sin(t*10)}),[1.6,1.9,3.0],[1,1.7,-3.2],'day',zoomPunch(t,a,0.1));for(let i=0;i<5;i++){const an=t*5+i*1.26;txt('★',W*0.5+Math.cos(an)*110,H*0.22+Math.sin(an)*30,46,{fill:YEL,sw:6})}bigWord('BONK!',W*0.78,H*0.3,150,t,a+0.02,YEL)}],
  [33.3,(t,a,b)=>{city(0,0,{...POINT(t),...guy.life(t),expr:'relieved',armR:[1.5,-0.3],bendR:0.6,curlR:1},[2.0,1.8,4.8],[1,1.4,-3.2]);check(W*0.75,H*0.35,1.6*pop(t,a));pill('MOSTLY FINE',W*0.75,H*0.6,64,'#5BE37A','#111',t,a+0.05,b)}],
  [TT,(t,a,b)=>{const sn=t>33.9;city(0,0,P(t,sn?'shocked':'confused',{headPitch:sn?0.5:-0.2,mouth:sn?'o':'smile',mouthSize:1.2}),[2.0,1.8,4.8],[1,1.4,-3.2],'day',sn?zoomPunch(t,33.9,0.1):1);comic('ACHOO!',W*0.66,H*0.3,130,t,33.95,{life:1.0,rot:-0.1,fill:'#5BE37A'});if(sn)pill('NEXT: DOUBLE G',W*0.8,H*0.82,54,'#FFD23F','#111',t,34.1,b)}],
  ]);
  vignette();hud(tg);cap16(tg)};
