// ===== Chapter 1: how do you kill the internet (global 18.48 - 59.429) =====
const T0=18.48,TT=40.949;
const OUT1=()=>guy.outfit({hardhat:1});
function bolt2D(x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='#FFF27A';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(10,-90);g.lineTo(-40,10);g.lineTo(0,10);g.lineTo(-20,90);g.lineTo(45,-15);g.lineTo(5,-15);g.lineTo(30,-90);g.closePath();g.fill();g.stroke();g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;t0g=t;mbase();OUT1();
  runShots(t,[
  [2.0,(t,a,b)=>{stageGuy(0,0,'ocean',P(t,'determined',{armL:[0.5,0.3],bendL:1.2}),[0,0.35,5.2],[0,0.3,0]);nIntro(t,1)}],
  // 2.06 part one: how do you kill the internet?
  [4.35,(t,a,b)=>{const S=stageGuy(1.2,-0.35,'ocean',P(t,'thinking',{reachR:[-0.12,1.95,0.32],curlR:0.6,armL:[0.35,0.2],bendL:0.9,headRoll:0.1*Math.sin(t*2)}),[0,0.4,lerp(5.4,4.7,seg(t,a,b))],[0.4,0.3,0]);
    pill('PART 1: HOW TO BREAK IT',W*0.5,H*0.09,56,NCOL[1],'#111',t,a,b);earth2D(W*0.28,H*0.52,lerp(10,170,pop(t,a+0.1,0.4)),t*0.6);wifi2D(W*0.28,H*0.2,0.7*pop(t,a+0.5),3,CYAN,0,t);qmarks(W*0.4,H*0.35,t,a+0.9,2,YEL)}],
  // 4.35 runs through cables on the ocean floor
  [7.16,(t,a,b)=>{clear3d();setBG('ocean');seaScene(t);const k=seg(t,a,b);g.save();g.translate(W*0.5,H*0.5);g.scale(1+0.08*k,1+0.08*k);g.translate(-W*0.5,-H*0.5);g.restore();
    for(let i=0;i<5;i++){const fx=((t*120+i*420)%(W+200))-100;g.fillStyle='#FFB13D';g.beginPath();g.ellipse(fx,H*(0.45+0.07*i),30,14,0,0,7);g.fill();g.beginPath();g.moveTo(fx-26,H*(0.45+0.07*i));g.lineTo(fx-50,H*(0.45+0.07*i)-14);g.lineTo(fx-50,H*(0.45+0.07*i)+14);g.fill()}
    bigWord('THE OCEAN FLOOR',W*0.5,H*0.14,110,t,a+1.3,'#fff');arrow(W*0.62,H*0.62,W*0.55,H*0.77,YEL,20);txt('INTERNET CABLE',W*0.7,H*0.58,44,{fill:YEL,sw:10})}],
  // 7.16 about 99% of the world's internet traffic
  [10.63,(t,a,b)=>{clear3d();setBG('space');const k=easeOut(seg(t,a,a+2.5));worldNet(W*0.5,H*0.56,1300,600,k,t);const p=Math.round(lerp(0,99,easeOut(seg(t,a+0.4,a+1.6))));
    txt(p+'%',W*0.5,H*0.14,150,{fill:YEL,sw:24});if(p>=99)comic('OF ALL INTERNET TRAFFIC',W*0.5,H*0.26,52,t,a+1.7,{life:2,fill:'#fff',rot:0.08})}],
  // 10.63 hundreds of cables, many about as thick as a garden hose
  [13.93,(t,a,b)=>{const S=stageGuy(1.3,-0.35,'teal',P(t,'shocked',{armL:[1.3,0.7],armR:[1.3,-0.7],bendL:1.5,bendR:1.5,mouth:'o',mouthSize:0.7}),[0,0.4,lerp(5.0,4.6,seg(t,a,b))],[0.4,0.3,0],zoomPunch(t,a+2.4,0.08));
    cableCut(W*0.25,H*0.5,190*pop(t,a+0.05),t);if(t>a+2.4){hose2D(W*0.46,H*0.75,0.9*pop(t,a+2.4));txt('= GARDEN HOSE',W*0.46,H*0.62,56,{fill:'#7CFF6B',sw:12})}bigWord('HUNDREDS',W*0.26,H*0.13,110,t,a+0.05,'#fff')}],
  // 13.93 and they break all the time
  [15.76,(t,a,b)=>{clear3d();setBG('ocean');const c=t>a+0.5?1:0;seaScene(t,{cut:c});const [sx,sy]=shake(t,a+0.5,12,0.4);stamp('SNAP!',W*0.5+sx,H*0.45+sy,140,RED,t,a+0.5);bigWord('THEY BREAK',W*0.5,H*0.14,110,t,a+0.05,'#fff')}],
  // 15.76 more than 150 times a year
  [17.96,(t,a,b)=>{clear3d();setBG('blue');const n=Math.round(lerp(0,150,easeOut(seg(t,a+0.1,a+1.6))));numPanel(W*0.5,H*0.42,n+'+','CABLE BREAKS EVERY YEAR',CYAN,880);
    for(let i=0;i<Math.floor(n/15);i++)comic('SNAP',W*(0.62+0.3*hash(i*3.1)),H*(0.68+0.18*hash(i*5.7)),36,t,a+0.15*i,{life:0.6,fill:YEL,rot:hash(i)-0.5})}],
  // 17.96 sharks? 18.60 nope
  [19.08,(t,a,b)=>{clear3d();setBG('ocean');seaScene(t);const k=seg(t,a,a+0.6);shark2D(lerp(W*0.15,W*0.42,k),H*0.66,1.4,t);if(t>a+0.64){cross(W*0.42,H*0.66,3.4*pop(t,a+0.64));stamp('NOPE',W*0.72,H*0.3,140,RED,t,a+0.64)}else bigWord('SHARKS?',W*0.5,H*0.16,130,t,a,'#fff')}],
  // 19.08 mostly ships dragging anchors and fishing gear
  [21.56,(t,a,b)=>{clear3d();setBG('ocean');const k=seg(t,a,b);seaScene(t,{ship:lerp(W*0.85,W*0.45,k),anchor:k});bigWord('ANCHORS!',W*0.28,H*0.14,110,t,a+0.9,YEL);if(t>a+1.6)comic('FISHING NETS TOO',W*0.28,H*0.27,50,t,a+1.6,{life:1.5,fill:'#fff'})}],
  // 21.56 but to kill everything at once, you'd need something way bigger
  [25.01,(t,a,b)=>{guy.outfit({hardhat:1});const k=ease(seg(t,a,b));const S=stageGuy(0,0,'space',P(t,'determined',{armL:[1.3,1.0],armR:[1.3,-1.0],bendL:1.2,bendR:1.2,curlL:0,curlR:0}),[0,0.35,lerp(4.6,7.6,k)],[0,0.3,0]);stars2D();
    bigWord('EVERYTHING',W*0.5,H*0.12,110,t,a+0.1,'#fff');bigWord('AT ONCE?',W*0.5,H*0.24,90,t,a+0.6,CYAN);if(t>a+2.3)bigWord('WAY BIGGER',W*0.5,H*0.8,110,t,a+2.3,ORG)}],
  // 25.01 like the sun
  [25.92,(t,a,b)=>{clear3d();setBG('space');stars2D();const [sx,sy]=shake(t,a+0.1,14,0.5);sun2D(W*0.5+sx,H*0.52+sy,lerp(60,250,easeOut(seg(t,a,a+0.4))),t);bigWord('THE SUN',W*0.5,H*0.12,130,t,a+0.15,YEL)}],
  // 25.92 in 1859 a giant solar storm hit earth
  [29.32,(t,a,b)=>{clear3d();setBG('space');stars2D();sun2D(W*0.15,H*0.5,200,t);earth2D(W*0.84,H*0.55,130,t*0.3);flareWave(W*0.25,H*0.5,W*0.78,H*0.55,t,seg(t,a+0.8,a+2.8));bigWord('1859',W*0.5,H*0.15,160,t,a+0.1,ORG);
    if(t>a+2.8){const [sx,sy]=shake(t,a+2.8,10,0.4);comic('WHAM!',W*0.84+sx,H*0.3+sy,90,t,a+2.8,{life:0.6,fill:RED})}}],
  // 29.32 telegraph machines threw sparks
  [31.67,(t,a,b)=>{clear3d();setBG('gold');tint('#000',0);telegraph2D(W*0.5,H*0.58,1.6,t,seg(t,a+0.3,a+0.6));bigWord('TELEGRAPH',W*0.5,H*0.13,110,t,a+0.05,'#fff');comic('SPARKS!',W*0.78,H*0.35,90,t,a+0.6,{life:1.4,fill:YEL,rot:0.1})}],
  // 31.67 operators got shocked
  [33.11,(t,a,b)=>{guy.outfit({});const S=stageGuy(0,0,'gold',SHOCK(t,{expr:'shocked',jump:0.08*Math.abs(Math.sin(t*22))}),[0,0.35,4.8],[0,0.3,0],zoomPunch(t,a,0.1));for(let i=0;i<4;i++)bolt2D(W*(0.32+0.12*i)+10*Math.sin(t*40+i),H*(0.22+0.1*(i%2)),0.8,0.3*Math.sin(t*30+i));comic('ZAP!',W*0.22,H*0.3,110,t,a+0.05,{life:1.2,fill:CYAN});
    if(Math.sin(t*35)>0.6)tint('#fff',0.25)}],
  // 33.11 paper caught fire
  [34.15,(t,a,b)=>{clear3d();setBG('red');telegraph2D(W*0.5,H*0.6,1.6,t,1);flame2D(W*0.33,H*0.38,1.3*pop(t,a),t);flame2D(W*0.25,H*0.42,0.9*pop(t,a+0.2),t);comic('FWOOSH!',W*0.72,H*0.25,100,t,a+0.05,{life:1.0,fill:ORG})}],
  // 34.15 northern lights showed up as far south as Cuba
  [36.85,(t,a,b)=>{clear3d();setBG('night');stars2D();aurora2D(t,1,0.02);const S=stageGuy(1.3,-0.4,BGS.night,P(t,'excited',{armR:[2.3,-0.4],bendR:0.2,curlR:0,headPitch:-0.3}),[0,0.4,5.2],[0.4,0.3,0]);
    palm2D(W*0.2,H*0.86,1.1,t);pin2D(W*0.35,H*0.62,1.0*pop(t,a+1.0),RED);if(t>a+1.0)txt('CUBA',W*0.35,H*0.7,60,{fill:'#fff',sw:12});bigWord('NORTHERN LIGHTS',W*0.42,H*0.13,96,t,a+0.05,'#7CFF6B')}],
  // 36.85 so say a storm like that knocks everything out
  [39.68,(t,a,b)=>{clear3d();setBG('space');const d=t>a+1.3?1:0;worldNet(W*0.5,H*0.55,1300,600,1,t,d);if(d){tint('#000',0.25);stamp('OFFLINE',W*0.5,H*0.55,160,RED,t,a+1.3)}bigWord('KNOCKED OUT',W*0.5,H*0.12,110,t,a+0.05,'#fff')}],
  // 39.68 what happens in minute one?
  [TT,(t,a,b)=>{guy.outfit({});const S=stageGuy(1.2,-0.35,'red',SHRUG(t,{expr:'confused'}),[0,0.4,lerp(5.2,4.6,seg(t,a,b))],[0.4,0.3,0]);stopwatch(W*0.27,H*0.5,150*pop(t,a),Math.min(60,(t-a)*40));bigWord('MINUTE ONE?',W*0.3,H*0.14,110,t,a+0.05,YEL);whip(t,b-0.22)}],
  ]);
  vignette();hudN(tg);cap16(tg)};
function palm2D(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=8;g.fillStyle='#6B4A2A';g.beginPath();g.moveTo(-14,0);g.quadraticCurveTo(10,-150,30,-300);g.lineTo(50,-300);g.quadraticCurveTo(30,-150,14,0);g.closePath();g.fill();g.stroke();
  g.fillStyle='#1E5A3A';for(let i=0;i<6;i++){g.save();g.translate(40,-300);g.rotate(i*PI/3+0.1*Math.sin(t*2+i));g.beginPath();g.ellipse(80,0,90,22,0.3,0,7);g.fill();g.stroke();g.restore()}g.restore()}
