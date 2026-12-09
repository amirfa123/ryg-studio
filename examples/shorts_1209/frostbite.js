// ===== What actually happens to your body when you get frostbite? (body/everyday, winter) =====
const TT=19.05;
const CU={c1:3.4,c2:7.1,c3:9.6,c4:12.2,c5:13.3,c6:15.75,c7:17.3};
guy.outfit({beanie:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#9B6BFF',BLU='#3FA8FF',ICE='#BFF4FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
// ---------- snowy forest set ----------
const SN=(()=>{const S=new THREE.Scene();lights(S);S.fog=new THREE.Fog(0xCFE6F5,16,48);const o={S};
  part(S,new THREE.PlaneGeometry(200,200),toon(0xF4F8FF),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=0;i<26;i++){const x=(hash(i*2.3)-0.5)*36,z=-4-hash(i*5.7)*22;if(Math.abs(x)<2.2&&z>-6)continue;const tr=new THREE.Group();tr.position.set(x,0,z);const s=0.8+hash(i*9)*0.9;tr.scale.setScalar(s);S.add(tr);
    part(tr,cap(0.14,0.8),toon(0x6B4426),[0,0.5,0]);for(let k=0;k<3;k++){part(tr,new THREE.ConeGeometry(1.2-k*0.3,1.4,10),toon(0x2E7D5B),[0,1.3+k*0.75,0],[1,1,1],[0,0,0],0.012);part(tr,new THREE.ConeGeometry(1.0-k*0.28,0.5,10),toon(0xFFFFFF),[0,1.75+k*0.75,0],[1,1,1],[0,0,0],0)}}
  for(let i=0;i<14;i++)part(S,SPH,toon(0xFFFFFF),[(hash(i*4.1)-0.5)*20,0,-1-hash(i*3.3)*10],[1.0+hash(i)*1.5,0.45,0.8+hash(i*2)],[0,0,0],0.012);
  // little thermometer post
  const th=new THREE.Group();th.position.set(-1.6,0,-1.2);S.add(th);o.th=th;part(th,new THREE.BoxGeometry(0.12,1.6,0.12),toon(0x8C5E36),[0,0.8,0],[1,1,1],[0,0,0],0.008);part(th,new THREE.BoxGeometry(0.34,0.9,0.06),toon(0xFFFFFF),[0,1.75,0.06],[1,1,1],[0,0,0],0.01);part(th,cap(0.035,0.6),basic(0x3FA8FF),[0,1.75,0.1]);part(th,SPH,basic(0x3FA8FF),[0,1.4,0.1],[0.08,0.08,0.05],[0,0,0],0);
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,120);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#9FD3F5,#DCEFFB 60%,#F6FBFF)');r.render(o.S,o.cam)};return o})();
function snow(t,n=70,sp=1){for(let i=0;i<n;i++){const k=((t*0.12*sp*(0.6+hash(i))+hash(i*7))%1);const x=(hash(i*3.1)*W+Math.sin(t*1.5+i)*30);g.fillStyle='rgba(255,255,255,0.9)';g.beginPath();g.arc(x,k*H,3+hash(i*5)*7,0,7);g.fill()}}
// basin on a table (stage)
const BASIN=stageProp('basin',gr=>{part(gr,new THREE.BoxGeometry(1.8,0.1,1.0),toon(0xEDE2CC),[0,0.95,0],[1,1,1],[0,0,0],0.012);for(const [x,z] of [[-0.8,-0.4],[0.8,-0.4],[-0.8,0.4],[0.8,0.4]])part(gr,cap(0.05,0.85),toon(0x8C8C9C),[x,0.48,z]);
  part(gr,new THREE.CylinderGeometry(0.5,0.38,0.32,28,1,true),new THREE.MeshToonMaterial({color:0x3FA8FF,gradientMap:GM,side:THREE.DoubleSide}),[0,1.16,0],[1,1,1],[0,0,0],0.012);part(gr,new THREE.CircleGeometry(0.47,28),new THREE.MeshBasicMaterial({color:0x9FE3FF,transparent:true,opacity:0.85}),[0,1.26,0],[1,1,1],[-PI/2,0,0],0)});
// ---------- 2D ----------
function handDiag(x,y,s,f,t){g.save();g.translate(x,y);g.scale(s,s);
  // simple hand silhouette
  g.fillStyle='#FFE08A';g.strokeStyle='#111';g.lineWidth=12;g.lineJoin='round';g.beginPath();rr(-170,-20,300,280,90);g.fill();g.stroke();
  const fx=[-140,-70,0,70];fx.forEach((xx,i)=>{g.beginPath();rr(xx-28,-250+(i%3)*20,62,270,31);g.fill();g.stroke()});g.beginPath();g.save();g.translate(150,90);g.rotate(-0.7);rr(-30,-140,62,190,31);g.fill();g.stroke();g.restore();
  g.fillStyle='#FFE08A';rr(-160,-10,280,60,20);g.fill();
  // vessels
  const wv=lerp(22,6,f);g.strokeStyle='#E23B3B';g.lineCap='round';fx.forEach((xx,i)=>{g.lineWidth=wv;g.beginPath();g.moveTo(xx+3,-210+(i%3)*20);g.lineTo(xx+3,40);g.quadraticCurveTo(xx+3,180,-10,330);g.stroke()});
  // blood dots flowing out toward the arm
  for(let i=0;i<10;i++){const k=(t*0.9+i/10)%1;const yy=lerp(-150,360,k*(0.4+0.6*f))+(f*k*200);g.fillStyle='#B0122B';g.beginPath();g.arc(lerp(fx[i%4]+3,-10,k),Math.min(yy,420),wv*0.6+3,0,7);g.fill()}
  g.restore()}
function heartIcon(x,y,s,beat){g.save();g.translate(x,y);g.scale(s*(1+0.08*beat),s*(1+0.08*beat));heart(0,0,1.0,'#FF3D7F');g.restore()}
function crystals(x,y,R,f,t){g.save();g.translate(x,y);g.beginPath();g.arc(0,0,R,0,7);g.clip();g.fillStyle=`rgb(${Math.round(lerp(255,236,f))},${Math.round(lerp(170,240,f))},${Math.round(lerp(170,250,f))})`;g.fillRect(-R,-R,2*R,2*R);
  for(let i=0;i<22;i++){const cx=((i%5)-2)*150+(Math.floor(i/5)%2)*75,cy=(Math.floor(i/5)-2)*130;g.fillStyle=`rgba(${Math.round(lerp(255,250,f))},${Math.round(lerp(120,235,f))},${Math.round(lerp(140,240,f))},1)`;g.strokeStyle='#B04A6A';g.lineWidth=6;g.beginPath();g.ellipse(cx,cy,62*(1-0.25*f),52*(1-0.25*f),0.3,0,7);g.fill();g.stroke();g.fillStyle='#8E2A4A';g.beginPath();g.arc(cx,cy,12,0,7);g.fill()}
  // ice shards growing in the gaps
  g.strokeStyle='#fff';g.lineCap='round';for(let i=0;i<16;i++){const cx=(hash(i*3)-0.5)*1.6*R,cy=(hash(i*7)-0.5)*1.6*R,L=90*clamp(f*1.6-hash(i)*0.6);if(L<=0)continue;g.save();g.translate(cx,cy);g.rotate(hash(i*9)*3);for(let k=0;k<3;k++){g.rotate(PI/3);g.lineWidth=14;g.strokeStyle='#1E6E99';g.beginPath();g.moveTo(-L,0);g.lineTo(L,0);g.stroke();g.lineWidth=7;g.strokeStyle=ICE;g.beginPath();g.moveTo(-L,0);g.lineTo(L,0);g.stroke()}g.restore()}
  g.restore();g.strokeStyle='#111';g.lineWidth=16;g.beginPath();g.arc(x,y,R,0,7);g.stroke();g.strokeStyle=CYAN;g.lineWidth=8;g.stroke()}
function fingerSwatch(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,420,520,'rgba(10,12,25,0.9)',ICE,40);
  const c=`rgb(${Math.round(lerp(255,245,f))},${Math.round(lerp(208,248,f))},${Math.round(lerp(120,250,f))})`;g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=10;g.beginPath();rr(-70,-210,140,330,70);g.fill();g.stroke();
  if(f>0.4){g.globalAlpha=clamp((f-0.4)*2);g.fillStyle='rgba(255,255,255,0.8)';g.beginPath();g.ellipse(-25,-120,18,50,0,0,7);g.fill();g.globalAlpha=1}
  g.fillStyle='#F6E9D8';g.beginPath();rr(-45,-195,90,70,24);g.fill();g.restore()}
function thermo(x,y,s,warm,lab,col,ok,a){if(a<=0)return;g.save();g.globalAlpha=Math.min(1,a);g.translate(x,y);g.scale(s,s);panel(0,0,300,520,'rgba(255,248,232,0.97)','#111',36);
  g.fillStyle='#DDD';rr(-26,-200,52,300,26);g.fill();g.fillStyle=col;rr(-26,100-300*warm,52,300*warm,26);g.fill();g.beginPath();g.arc(0,130,52,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,130,52,0,7);g.stroke();rr(-26,-200,52,300,26);g.stroke();
  txt(lab,0,215,54,{fill:col,sw:10});g.restore();if(ok)check(x+110*s,y-200*s,0.9,GRN);else cross(x+110*s,y-200*s,0.9)}
function clinic(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#F4F8FF';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(-200,-80);g.lineTo(0,-200);g.lineTo(200,-80);g.lineTo(200,180);g.lineTo(-200,180);g.closePath();g.fill();g.stroke();
  g.fillStyle=BLU;rr(-55,-150+40,110,110,16);g.fill();g.fillStyle='#fff';rr(-14,-100,28,90,6);g.fill();rr(-45,-69,90,28,6);g.fill();g.fillStyle='#7FC8FF';rr(-60,60,120,120,10);g.fill();g.stroke();g.restore()}
function bigX(x,y,s,t,t0){if(t<t0)return;const k=pop(t,t0,0.25);g.save();g.translate(x,y);g.scale(k*s,k*s);g.rotate(-0.08);cross(0,0,4.2);g.restore()}
// ---------- staging ----------
const shiver=t=>0.012*Math.sin(t*38);
function openShot(tt){putGuy(SN.S,0,0,0,0.25);P(tt,{expr:tt<1.6?'scared':'panic',mouth:'teeth',teethGap:Math.abs(Math.sin(tt*30)),armL:[0.7,0.9],armR:[0.7,0.9],bendL:2.1,bendR:2.1,curlL:0.9,curlR:0.9,jump:shiver(tt),headRoll:0.04*Math.sin(tt*21)});
  SN.shot(mix([1.6,2.2,6.8],[1.3,2.0,5.9],ease(seg(tt,0,CU.c1))),[0,1.45,0]);snow(tt,70,1.4)}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);BASIN.visible=false;
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT HAPPENS WHEN',W/2,200,74,{sw:16});txt('YOU GET',W/2,300,90,{fill:'#fff',sw:18});txt('FROSTBITE?!',W/2,430,140,{fill:CYAN,sw:28});g.restore();
    comic('BRRR!',W*0.78,800,100,t,1.0,{life:1.2,rot:0.12,fill:'#fff'})}
  else if(t<CU.c2){const v=t-CU.c1;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#2E7FB8,#0B2340 80%)');putGuy(S.S,1.1,0,0.5,-0.35);
    P(t,{expr:v<1.5?'confused':'scared',armL:[0.7,0.9],armR:[0.7,0.9],bendL:2.1,bendR:2.1,curlL:0.9,curlR:0.9,jump:shiver(t),headYaw:0.35});S.shot([0,1.9,8.2],[0.4,1.9,0]);flash(t,CU.c1,0.15);
    pill('BLOOD VESSELS CLAMP SHUT',W/2,330,54,RED,'#fff',t,CU.c1,CU.c2);handDiag(W*0.32,720,0.95*pop(t,CU.c1+0.1),ease(seg(v,0.9,2.0)),t);
    if(v>2.1){arrow(W*0.32,1110,W*0.62,1190,RED);heartIcon(W*0.76,1220,1.4*pop(t,CU.c1+2.2),Math.max(0,Math.sin(t*9)));txtA('KEEP THE CORE WARM',W*0.5,1290,48,seg(v,2.3,2.5),{fill:'#fff',sw:12})}
    comic('SQUEEZE!',W*0.72,560,80,t,CU.c1+1.2,{life:0.8,rot:0.08,fill:YEL})}
  else if(t<CU.c3){const v=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 40%,#9BE6FF,#2A5A8C 80%)');putGuy(S.S,-0.55,0,0.4,0.35);
    P(t,{expr:'shocked',mouth:'o',armR:[1.3,0.5],bendR:0.35,curlR:0.15,armL:[0.6,0.3],bendL:1.9,curlL:1,headYaw:-0.3,jump:shiver(t)});S.shot([0,1.8,8.6],[-0.05,1.9,0]);flash(t,CU.c2,0.15);
    pill('ICE CRYSTALS FORM IN YOUR SKIN',W/2,330,48,CYAN,'#111',t,CU.c2,CU.c3);crystals(W*0.6,700,300*pop(t,CU.c2+0.05),ease(seg(v,0.3,2.3)),t);txtA('SKIN ×1000',W*0.6,1040,50,seg(v,0.4,0.6),{fill:'#fff',sw:12});
    comic('CRACK!',W*0.8,500,80,t,CU.c2+1.4,{life:0.8,rot:-0.1,fill:'#fff'})}
  else if(t<CU.c4){const v=t-CU.c3;putGuy(SN.S,0.2,0,1.0,-0.2);
    P(t,{expr:v<1.2?'scared':'sad',reachR:[0.08,1.55,0.78],poleR:[1,-0.4,0],curlR:0.15,armL:[0.6,0.4],bendL:1.9,curlL:1,headPitch:0.1,headYaw:0.25,jump:shiver(t)});
    SN.shot(mix([-1.5,2.5,7.6],[-1.2,2.4,6.8],ease(seg(v,0,2.6))),[0.2,1.35,0.8]);snow(t,40,0.6);flash(t,CU.c3,0.15);
    fingerSwatch(W*0.82,640,0.6*pop(t,CU.c3+0.1),ease(seg(v,0.2,1.2)));
    const L=[['WHITE',10.04],['WAXY',10.6],['NUMB',11.4]];L.forEach(([w,ts],i)=>{if(t>ts){const k=pop(t,ts,0.25);g.save();g.translate(W*0.3,230+i*120);g.scale(k,k);txt(w,0,0,80,{fill:i==2?CYAN:'#fff',sw:16});g.restore();check(W*0.53,230+i*120,0.6*k,GRN)}})}
  else if(t<CU.c5){const v=t-CU.c4;const S=scene('stage');setBG('red');putGuy(S.S,0,0,0,0);const rb=Math.sin(v*24);
    P(t,{expr:'determined',mouth:'teeth',reachL:[-0.06+0.07*rb,1.25,0.55],reachR:[0.06-0.07*rb,1.28,0.55],poleL:[-1,-0.5,0],poleR:[1,-0.5,0],curlL:0.05,curlR:0.05,headPitch:0.2});
    S.shot([0,1.8,6.6],[0,1.5,0]);flash(t,CU.c4,0.15);comic('RUB RUB RUB',W*0.3,600,80,t,CU.c4,{life:0.55,rot:-0.06,fill:YEL});bigX(W*0.75,560,0.75,t,CU.c4+0.45);txtA('NEVER RUB IT!',W/2,330,100,seg(t,CU.c4+0.5,CU.c4+0.65),{fill:RED,sw:18});
    txtA('(IT DAMAGES THE SKIN)',W/2,430,44,seg(t,CU.c4+0.6,CU.c4+0.75),{fill:'#fff',sw:10})}
  else if(t<CU.c6){const v=t-CU.c5;const S=scene('stage');setBG('teal');BASIN.visible=true;BASIN.position.set(0,0,0.85);BASIN.rotation.y=0;putGuy(S.S,0,0,0,0);
    const dip=ease(seg(v,0.2,0.8));P(t,{expr:v<1.0?'thinking':'relieved',reachL:[-0.18,lerp(1.25,1.14,dip),lerp(0.5,0.82,dip)],reachR:[0.18,lerp(1.25,1.14,dip),lerp(0.5,0.82,dip)],poleL:[-1,-0.5,0],poleR:[1,-0.5,0],curlL:0.3,curlR:0.3,headPitch:0.35});
    S.shot([0,2.6,6.8],[0,1.4,0]);flash(t,CU.c5,0.15);pill('SOAK IN WARM WATER',W/2,330,58,GRN,'#111',t,CU.c5,CU.c6);
    for(let i=0;i<4;i++){const k=(t*0.6+i/4)%1;txtA('~',W*(0.38+0.08*i),lerp(1000,820,k),70,Math.sin(k*PI)*0.8,{fill:'#fff',sw:8})}
    thermo(W*0.16,760,0.75,0.55,'WARM',GRN,true,pop(t,CU.c5+0.8));thermo(W*0.84,760,0.75,0.95,'HOT',RED,false,pop(t,CU.c5+1.6));
    txtA('~30 MIN',W/2,1200,64,seg(v,1.9,2.1),{fill:YEL,sw:14})}
  else if(t<CU.c7){const v=t-CU.c6;const S=scene('stage');setBG('blue');putGuy(S.S,-0.6,0,0,0.6);
    P(t,{...walk(t,8),expr:'determined',mouth:'smile',headYaw:-0.2});S.shot([0,1.9,7.8],[0.2,1.6,0]);flash(t,CU.c6,0.15);
    clinic(W*0.68,640,0.95*pop(t,CU.c6+0.1));pill('GET MEDICAL HELP',W/2,330,62,BLU,'#fff',t,CU.c6,CU.c7);phoneIcon(W*0.22,560,0.9*pop(t,CU.c6+0.5));comic('GO!',W*0.25,1180,90,t,CU.c6+0.6,{life:0.8,rot:-0.1,fill:YEL})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c7,0.15)}
  vignette();captions(t)};
