// ===== Sleep long-form library (16:9): "What happens if you stop sleeping?" =====
guy.outfit({headphones:1});
const STARTS=[0.0,22.092,49.161,81.488,112.11,144.376,169.295,200.623,221.168],TEND=241.921;
const YEL='#FFD23F',NAVY='#0E1440',WHITE='#FFFFFF';
// ---------- generic helpers ----------
function zoomPunch(t,t0,amt=0.06,d=0.35){const k=seg(t,t0,t0+d);return 1+amt*Math.sin(PI*k)}
function shotZ(sc,p,l,z=1,bgk){// camera with zoom-punch via fov
  sc.cam.fov=30/z;sc.cam.updateProjectionMatrix();sc.shot(p,l,bgk)}
function whip(t,t0,d=0.22){// whip-pan streak transition overlay
  if(t<t0||t>t0+d)return;const k=(t-t0)/d;g.save();g.globalAlpha=Math.sin(PI*k)*0.9;for(let i=0;i<14;i++){const y=hash(i*3.7)*H,h=20+hash(i*5.1)*70;g.fillStyle=i%2?'rgba(255,255,255,0.8)':'rgba(63,240,255,0.6)';g.fillRect(lerp(-W,W,k)+hash(i)*300-150,y,W*0.9,h)}g.restore()}
function tint(c,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,W,H);g.restore()}
function sepia(a){if(a<=0)return;g.save();g.globalCompositeOperation='multiply';g.globalAlpha=a;g.fillStyle='#E0B880';g.fillRect(0,0,W,H);g.restore();g.save();g.globalAlpha=a*0.5;for(let i=0;i<40;i++){g.fillStyle='rgba(60,40,20,0.25)';g.fillRect(hash(i*9.1+Math.floor(performance.now()/1e9))*W,0,2,H)}g.restore()}
function eyelids(k){// k 0 open .. 1 closed (black bars from top/bottom)
  if(k<=0)return;const h=H/2*clamp(k);g.save();g.fillStyle='#000';g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,h);g.quadraticCurveTo(W/2,h+120*k,0,h);g.closePath();g.fill();g.beginPath();g.moveTo(0,H);g.lineTo(W,H);g.lineTo(W,H-h);g.quadraticCurveTo(W/2,H-h-120*k,0,H-h);g.closePath();g.fill();g.restore()}
function zzz(x,y,t,t0,s=1,col='#BFE6FF'){for(let i=0;i<3;i++){const p=((t-t0)*0.7+i/3)%1;txtA('Z',x+p*90*s+i*10,y-p*160*s,(50+i*18)*s*(0.6+0.6*p),(t>=t0?1:0)*Math.sin(PI*p),{fill:col,sw:10*s})}}
function steam(x,y,t,s=1,col='rgba(255,255,255,0.8)'){g.save();for(let i=0;i<4;i++){const p=((t*0.8+i/4)%1);g.globalAlpha=Math.sin(PI*p)*0.8;g.fillStyle=col;g.beginPath();g.arc(x+Math.sin(t*3+i*2)*20*s+(i-1.5)*24*s,y-p*140*s,(16+p*26)*s,0,7);g.fill()}g.restore()}
function angerMark(x,y,s,t){g.save();g.translate(x,y);g.scale(s*(1+0.15*Math.sin(t*20)),s*(1+0.15*Math.sin(t*20)));g.strokeStyle='#FF2A2A';g.lineWidth=14;g.lineCap='round';for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);g.beginPath();g.moveTo(14,30);g.quadraticCurveTo(14,14,30,14);g.stroke();g.restore()}g.restore()}
function tear(x,y,s,t){for(let i=0;i<2;i++){const p=((t*1.4+i*0.5)%1);g.save();g.globalAlpha=1-p;g.fillStyle='#7FD3FF';g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.ellipse(x,y+p*160*s,10*s,16*s,0,0,7);g.fill();g.stroke();g.restore()}}
function confetti(t,t0,n=60){const d=t-t0;if(d<0||d>2.2)return;for(let i=0;i<n;i++){const x=W/2+(hash(i)-0.5)*W*1.2*Math.min(1,d*2),y=H*0.35-(hash(i*3)*700)*Math.min(1,d*2.5)+d*d*420;g.save();g.translate(x,y);g.rotate(d*8+i);g.fillStyle=['#FFD23F','#FF3DA6','#3FF0FF','#5BE37A'][i%4];g.fillRect(-10,-5,20,10);g.restore()}}
function bigWord(s,x,y,size,t,t0,col=YEL,rot=0){// slam-in kinetic word
  if(t<t0)return;const k=seg(t,t0,t0+0.18),sc=lerp(2.4,1,easeOut(k))*(1+0.03*Math.sin((t-t0)*9));g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.globalAlpha=clamp(k*2);txt(s,0,0,size,{fill:col,sw:size*0.2});g.restore()}
function counterNum(v,dec=0){return dec?v.toFixed(dec):Math.round(v).toLocaleString('en-US')}
// ---------- persistent HUD: hours awake + chapter progress ----------
const HOURS=[[0,0],[2,2],[20,16],[22.09,16],[45,17],[49.16,24],[81.49,36],[112.11,48],[144.38,72],[169.3,72],[176,264],[200.62,264],[221.17,264]];
function hoursAt(tg){for(let i=1;i<HOURS.length;i++)if(tg<HOURS[i][0]){const [a,ha]=HOURS[i-1],[b,hb]=HOURS[i];return lerp(ha,hb,ease(seg(tg,a,b)))}return 264}
function hud(tg,show=1){if(!show)return;if(tg>221.17)return;const h=hoursAt(tg);const x=W-250,y=74;g.save();g.fillStyle='rgba(10,12,30,0.78)';rr(x-190,y-46,380,92,46);g.fill();g.strokeStyle=h>=48?'#FF4A4A':h>=24?'#FFD23F':'#3FF0FF';g.lineWidth=5;g.stroke();g.restore();
  txt('HOURS AWAKE',x-60,y-14,22,{stroke:0,fill:'#BFE6FF'});txt(String(Math.floor(h)).padStart(3,'0'),x+110,y+4,58,{fill:h>=48?'#FF4A4A':YEL,sw:10});
  // eye icon blinking slower as hours rise
  const blink=(Math.sin(tg*2.2)>0.96)?0.1:1;g.save();g.translate(x-120,y+16);g.scale(0.42,0.42*blink);eyeIcon(0,0,1);g.restore();
  // chapter progress pips
  for(let i=1;i<9;i++){const px=x-150+i*36,py=y+64,on=tg>=STARTS[i];g.fillStyle=on?YEL:'rgba(255,255,255,0.3)';g.beginPath();g.arc(px,py,9,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=3;g.stroke()}}
// chapter card (flashy): number + title, slides in, punch
function chCard(t,t0,t1,label,title,col='#FF3DA6'){if(t<t0||t>t1)return;const a=easeOut(seg(t,t0,t0+0.3)),b=ease(seg(t,t1-0.28,t1));const x=lerp(-W,0,a)+lerp(0,W,b);
  g.save();g.translate(x,0);g.fillStyle='rgba(12,10,30,0.88)';g.beginPath();g.moveTo(0,60);g.lineTo(W*0.8,60);g.lineTo(W*0.76,270);g.lineTo(0,270);g.closePath();g.fill();g.fillStyle=col;g.fillRect(0,270,W*0.76,12);
  txt(label,96,112,44,{align:'left',fill:'#3FF0FF',sw:10});txt(title,96,200,92,{align:'left',sw:18,fill:'#fff'});g.restore()}
// full-screen chapter slam (used in the 1 s gap)
function chSlam(t,t0,d,big,sub,col){if(t<t0||t>t0+d)return;const k=seg(t,t0,t0+d);g.save();g.globalAlpha=1-seg(t,t0+d-0.15,t0+d);g.fillStyle=col;g.beginPath();const sk=lerp(-W*0.4,0,easeOut(seg(t,t0,t0+0.2)));g.moveTo(sk,H*0.3);g.lineTo(W+sk,H*0.22);g.lineTo(W+sk,H*0.74);g.lineTo(sk,H*0.8);g.closePath();g.fill();g.restore();
  const a=1-seg(t,t0+d-0.15,t0+d);txtA(sub,W/2,H*0.36,54,a*pop(t,t0+0.05),{fill:'#111',stroke:0});const s=lerp(1.8,1,easeOut(seg(t,t0,t0+0.22)));g.save();g.translate(W/2,H*0.55);g.scale(s,s);txtA(big,0,0,170,a,{fill:'#fff',sw:28});g.restore()}
// ---------- 2D science icons ----------
function brain2D(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);if(o.shake){g.translate(o.shake*Math.sin(o.t*60),o.shake*Math.cos(o.t*47))}
  const P=new Path2D('M-170,40 C-200,-40 -150,-130 -60,-140 C-20,-180 70,-170 100,-130 C170,-130 210,-60 190,10 C215,60 180,120 120,118 C90,150 30,150 10,120 C-30,140 -100,130 -120,95 C-160,95 -180,70 -170,40 Z');
  g.fillStyle=o.col||'#FF9EC4';g.strokeStyle='#111';g.lineWidth=10;g.fill(P);g.stroke(P);
  g.strokeStyle='rgba(150,40,90,0.75)';g.lineWidth=7;g.lineCap='round';for(const d of ['M-120,-60 C-90,-90 -60,-50 -30,-80','M-10,-110 C10,-80 40,-120 70,-90','M100,-80 C130,-50 110,-20 150,-10','M-140,20 C-100,0 -80,40 -40,20','M-10,-20 C20,10 50,-30 90,0','M30,60 C60,40 90,80 130,60','M-90,80 C-60,60 -30,95 0,80']){g.stroke(new Path2D(d))}
  // stem
  g.fillStyle=o.col2||'#F27AA8';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(30,118);g.quadraticCurveTo(40,190,60,230);g.lineTo(100,230);g.quadraticCurveTo(85,170,100,118);g.fill();g.stroke();
  if(o.amyg){const k=o.amyg;g.fillStyle=`rgba(255,40,40,${0.6+0.4*Math.sin((o.t||0)*14)})`;g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(40,70,24*(1+0.5*k),0,7);g.fill();g.stroke();if(k>0.5){g.strokeStyle='rgba(255,60,60,0.5)';g.lineWidth=8;for(let i=0;i<3;i++){const r=(40+((o.t||0)*120+i*40)%120);g.beginPath();g.arc(40,70,r,0,7);g.stroke()}}}
  if(o.hippo){g.fillStyle=o.hippoBad?'#8A8A8A':'#5BE37A';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.ellipse(-10,60,44,18,0.3,0,7);g.fill();g.stroke()}
  if(o.glitch){for(let i=0;i<6;i++){const yy=-150+hash(i*7+Math.floor((o.t||0)*12))*280;g.fillStyle=i%2?'rgba(63,240,255,0.7)':'rgba(255,61,166,0.7)';g.fillRect(-210+hash(i+Math.floor((o.t||0)*9))*60,yy,420*o.glitch,10+hash(i*3)*14)}}
  if(o.trash){const n=Math.floor(o.trash*26);for(let i=0;i<n;i++){const px=-150+hash(i*2.3)*320,py=-110+hash(i*4.1)*200;g.fillStyle=['#8A6A3A','#6E5A3A','#9A8A5A'][i%3];g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.arc(px,py,10+hash(i)*10,0,7);g.fill();g.stroke()}}
  if(o.off){g.fillStyle=`rgba(0,0,0,${0.55*o.off})`;g.fill(P)}
  g.restore()}
// adenosine "sleep pressure" jar/meter
function pressureMeter(x,y,f,t,label='SLEEP PRESSURE'){const w=120,h=380;g.save();g.fillStyle='rgba(10,12,30,0.8)';rr(x-w/2-12,y-h-12,w+24,h+24,30);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.stroke();
  const gr=g.createLinearGradient(0,y,0,y-h);gr.addColorStop(0,'#5BE37A');gr.addColorStop(0.6,'#FFD23F');gr.addColorStop(1,'#FF4A4A');g.fillStyle=gr;const ff=clamp(f);rr(x-w/2,y-h*ff,w,h*ff,20);g.fill();
  for(let i=0;i<Math.floor(ff*16);i++){g.fillStyle='rgba(255,255,255,0.5)';g.beginPath();g.arc(x-36+hash(i*3)*72,y-12-hash(i*5)*h*ff*0.95+3*Math.sin(t*4+i),9,0,7);g.fill()}
  g.restore();txt(label,x,y-h-50,30,{sw:8});txt(Math.round(ff*100)+'%',x,y+46,46,{fill:ff>0.7?'#FF4A4A':YEL,sw:10})}
// receptor diagram: n sockets; occ[i]: 0 empty, 1 adenosine, 2 caffeine
function receptors(x,y,s,occ,t,drop={}){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFB3D1';g.strokeStyle='#111';g.lineWidth=8;rr(-420,30,840,140,40);g.fill();g.stroke();txt('BRAIN CELL',0,120,40,{fill:'#8A1E52',stroke:0});
  occ.forEach((o,i)=>{const px=-300+i*200;g.fillStyle='#C2337A';g.beginPath();g.moveTo(px-60,30);g.lineTo(px-60,-20);g.lineTo(px-30,-20);g.lineTo(px-30,10);g.lineTo(px+30,10);g.lineTo(px+30,-20);g.lineTo(px+60,-20);g.lineTo(px+60,30);g.closePath();g.fill();g.stroke();
    const dy=drop[i]!==undefined?drop[i]:0;if(o===1){g.fillStyle='#7FD3FF';g.beginPath();g.arc(px,-14-dy,26,0,7);g.fill();g.stroke();txt('A',px,-12-dy,28,{stroke:0,fill:'#0E3A5A'})}
    if(o===2){g.save();g.translate(px,-14-dy);g.fillStyle='#7A4A22';g.beginPath();g.ellipse(0,0,30,22,0,0,7);g.fill();g.stroke();g.strokeStyle='#3A2210';g.lineWidth=5;g.beginPath();g.moveTo(-18,0);g.quadraticCurveTo(0,-10,18,0);g.stroke();g.restore()}});g.restore()}
function coffeeCup(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFFFFF';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-60,-60);g.lineTo(60,-60);g.lineTo(45,70);g.lineTo(-45,70);g.closePath();g.fill();g.stroke();g.fillStyle='#FF3DA6';g.fillRect(-55,-10,110,30);g.strokeRect(-55,-10,110,30);g.beginPath();g.arc(70,0,26,-PI/2,PI/2);g.lineWidth=12;g.stroke();g.fillStyle='#6B3A1E';g.beginPath();g.ellipse(0,-60,60,14,0,0,7);g.fill();g.lineWidth=8;g.stroke();g.restore();steam(x,y-80*s,t,s)}
function canIcon(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#3FF0FF';g.strokeStyle='#111';g.lineWidth=8;rr(-40,-80,80,160,16);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.moveTo(-10,-40);g.lineTo(14,-40);g.lineTo(-2,0);g.lineTo(16,0);g.lineTo(-14,50);g.lineTo(-2,10);g.lineTo(-18,10);g.closePath();g.fill();g.restore()}
// gauge 0..max (BAC)
function gauge(x,y,R,v,max,label,mark){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,30,0.9)';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,0,R,PI,0);g.closePath();g.fill();g.stroke();
  for(let i=0;i<=10;i++){const a=PI+PI*i/10;g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(Math.cos(a)*R*0.8,Math.sin(a)*R*0.8);g.lineTo(Math.cos(a)*R*0.92,Math.sin(a)*R*0.92);g.stroke()}
  if(mark!==undefined){const a=PI+PI*mark/max;g.strokeStyle='#FF4A4A';g.lineWidth=12;g.beginPath();g.moveTo(Math.cos(a)*R*0.6,Math.sin(a)*R*0.6);g.lineTo(Math.cos(a)*R*0.98,Math.sin(a)*R*0.98);g.stroke()}
  const a=PI+PI*clamp(v/max);g.strokeStyle=YEL;g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R*0.78,Math.sin(a)*R*0.78);g.stroke();g.fillStyle='#111';g.beginPath();g.arc(0,0,16,0,7);g.fill();g.restore();
  txt(label,x,y+56,40,{sw:10})}
// stomach + hormone
function stomach2D(x,y,s,t,angry=0){g.save();g.translate(x,y);g.scale(s,s);g.rotate(0.05*Math.sin(t*8)*angry);g.fillStyle='#FF8FB1';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(-40,-120);g.quadraticCurveTo(-30,-60,-80,-20);g.quadraticCurveTo(-140,60,-40,110);g.quadraticCurveTo(80,150,120,40);g.quadraticCurveTo(140,-20,80,-30);g.quadraticCurveTo(10,-30,10,-120);g.closePath();g.fill();g.stroke();
  // face
  g.fillStyle='#111';for(const sx of [-30,30]){g.beginPath();g.arc(sx+10,20,10,0,7);g.fill()}g.strokeStyle='#111';g.lineWidth=8;if(angry){g.beginPath();g.moveTo(-36,-2);g.lineTo(-4,10);g.moveTo(56,-2);g.lineTo(24,10);g.stroke();g.beginPath();g.ellipse(10,60,26,16+8*Math.abs(Math.sin(t*10)),0,0,7);g.fillStyle='#7A1030';g.fill();g.stroke()}else{g.beginPath();g.arc(10,45,20,0.2,PI-0.2);g.stroke()}g.restore()}
function chips2D(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFB01F';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-60,-80);g.lineTo(60,-80);g.lineTo(70,80);g.lineTo(-70,80);g.closePath();g.fill();g.stroke();g.fillStyle='#FF4A4A';g.beginPath();g.arc(0,0,40,0,7);g.fill();g.stroke();txt('CHIPS',0,2,26,{stroke:0});g.restore()}
function pizza2D(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFD27F';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(0,90);g.lineTo(-75,-70);g.quadraticCurveTo(0,-100,75,-70);g.closePath();g.fill();g.stroke();g.fillStyle='#D8452B';for(const [px,py] of [[0,-40],[-25,0],[20,10],[0,50]]){g.beginPath();g.arc(px,py,14,0,7);g.fill()}g.fillStyle='#C98A3A';g.beginPath();g.moveTo(-75,-70);g.quadraticCurveTo(0,-100,75,-70);g.lineTo(70,-85);g.quadraticCurveTo(0,-118,-70,-85);g.closePath();g.fill();g.stroke();g.restore()}
function donut2D(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#E8A33D';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,0,70,0,7);g.fill();g.stroke();g.fillStyle='#FF8FB1';g.beginPath();for(let i=0;i<=24;i++){const a=i/24*PI*2,r=60+6*Math.sin(i*3);g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();g.fillStyle=NAVY;g.beginPath();g.arc(0,0,24,0,7);g.fill();g.stroke();for(let i=0;i<10;i++){g.fillStyle=['#3FF0FF','#FFD23F','#fff'][i%3];g.save();g.rotate(i*0.7);g.fillRect(36,-3,14,6);g.restore()}g.restore()}
function sun2D(x,y,R,t){g.save();g.translate(x,y);g.rotate(t*0.4);g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=8;for(let i=0;i<12;i++){g.save();g.rotate(i*PI/6);g.beginPath();g.moveTo(R+10,-14);g.lineTo(R+48,0);g.lineTo(R+10,14);g.closePath();g.fill();g.stroke();g.restore()}g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();g.restore()}
function moon2D(x,y,R){g.save();g.fillStyle='#FFF4C2';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(x,y,R,0.6,PI*2-0.6+0.0001,false);g.arc(x+R*0.45,y-R*0.15,R*0.8,PI*2-0.9,0.9,true);g.closePath();g.fill();g.stroke();g.restore()}
// alertness wave chart (body clock)
function alertChart(x,y,w,h,t,k,trap=0){panel(x,y,w+60,h+120,'rgba(10,12,30,0.9)','#3FF0FF',28);g.save();g.beginPath();g.rect(x-w/2,y-h/2,w*k,h);g.clip();g.strokeStyle=YEL;g.lineWidth=12;g.lineJoin='round';g.beginPath();for(let i=0;i<=80;i++){const u=i/80;const v=0.55*Math.cos((u-0.75)*PI*2)*0.5+0.5-u*0.5;g.lineTo(x-w/2+u*w,y+h/2-v*h)}g.stroke();
  g.strokeStyle='#FF4A4A';g.setLineDash([22,16]);g.lineWidth=8;g.beginPath();g.moveTo(x-w/2,y+h/2-0.2*h);g.lineTo(x+w/2,y-h/2+0.1*h);g.stroke();g.setLineDash([]);g.restore();
  txt('ALERTNESS',x-w/2+130,y-h/2-28,30,{fill:YEL,sw:8});txt('SLEEP PRESSURE',x+w/2-170,y-h/2-28,30,{fill:'#FF4A4A',sw:8});txt('NIGHT',x-w/2+70,y+h/2+36,28,{stroke:0});txt('MORNING',x+w*0.25,y+h/2+36,28,{stroke:0,fill:YEL})}
// bar compare (amygdala)
function barCompare(x,y,v1,v2,k,l1,l2){const bw=180,hmax=420;panel(x,y-150,620,620,'rgba(10,12,30,0.9)','#FF3DA6',30);
  const h1=hmax*0.6*clamp(k*2),h2=hmax*clamp(k*2-0.6)*1.0;g.fillStyle='#5BE37A';g.strokeStyle='#111';g.lineWidth=8;rr(x-150-bw/2,y+90-h1,bw,h1,16);g.fill();g.stroke();g.fillStyle='#FF4A4A';rr(x+150-bw/2,y+90-h2,bw,h2,16);g.fill();g.stroke();
  txt(l1,x-150,y+130,34,{sw:8});txt(l2,x+150,y+130,34,{sw:8});if(k>0.85)txtA('+60%',x+150,y+60-hmax-20,80,pop(k*10,8.5),{fill:'#FF4A4A',sw:16})}
// save icon / progress
function saveBar(x,y,f,fail,t){panel(x,y,640,220,'rgba(10,12,30,0.92)',fail?'#FF4A4A':'#3FF0FF',26);txt(fail?'SAVE FAILED':'SAVING MEMORY...',x,y-50,46,{fill:fail?'#FF4A4A':'#fff',sw:10});bar(x-260,y+10,520,50,fail?f*(0.9+0.1*Math.sin(t*30)):f,fail?'#FF4A4A':'#5BE37A')}
function book2D(x,y,s,t,fall=0){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#F4F0E6';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(0,-110);g.quadraticCurveTo(-100,-130,-220,-110);g.lineTo(-220,110);g.quadraticCurveTo(-100,90,0,110);g.quadraticCurveTo(100,90,220,110);g.lineTo(220,-110);g.quadraticCurveTo(100,-130,0,-110);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(0,-110);g.lineTo(0,110);g.stroke();
  for(let i=0;i<7;i++)for(const sd of [-1,1]){const yy=-70+i*24+(sd>0?fall*(i*30+hash(i)*80):0);g.globalAlpha=sd>0?clamp(1-fall*1.2+0.2):1;g.fillStyle='#555';g.fillRect(sd>0?20:-200,yy,170-hash(i*sd+5)*50,8);g.globalAlpha=1}g.restore()}
function shield2D(x,y,s,crack){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#4FB8FF';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(0,-110);g.lineTo(90,-80);g.quadraticCurveTo(90,40,0,110);g.quadraticCurveTo(-90,40,-90,-80);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(-14,-50,28,90);g.fillRect(-45,-19,90,28);
  if(crack>0){g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(-10,-110);g.lineTo(10,-60*crack);g.lineTo(-20,-10*crack);g.lineTo(15,40*crack);g.lineTo(-5,100*crack);g.stroke()}g.restore()}
function germ(x,y,s,t,col='#5BE37A'){g.save();g.translate(x,y);g.scale(s,s);g.rotate(t*1.5);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=6;for(let i=0;i<8;i++){g.save();g.rotate(i*PI/4);g.beginPath();g.moveTo(30,0);g.lineTo(50,0);g.stroke();g.beginPath();g.arc(54,0,8,0,7);g.fill();g.stroke();g.restore()}g.beginPath();g.arc(0,0,34,0,7);g.fill();g.stroke();g.rotate(-t*1.5);g.fillStyle='#111';g.beginPath();g.arc(-10,-5,6,0,7);g.arc(10,-5,6,0,7);g.fill();g.lineWidth=5;g.beginPath();g.arc(0,8,10,PI+0.3,-0.3);g.stroke();g.restore()}
// brain cells + glymphatic flow; open 0..1 (gaps +60%), wash 0..1, trash 0..1
function cells2D(x,y,s,t,open,wash,trash){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(10,12,30,0.92)';g.strokeStyle='#3FF0FF';g.lineWidth=8;rr(-460,-260,920,520,30);g.fill();g.stroke();g.beginPath();g.rect(-450,-250,900,500);g.clip();
  const sp=150*(1+0.6*open);const cs=62;for(let i=-4;i<=4;i++)for(let j=-2;j<=2;j++){const cx=i*sp*0.62+(j%2?sp*0.31:0),cy=j*sp*0.62;g.fillStyle='#FF9EC4';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(cx,cy,cs,0,7);g.fill();g.stroke();g.fillStyle='#C2337A';g.beginPath();g.arc(cx,cy,16,0,7);g.fill()}
  // trash bits (brown) and fluid (blue streaks)
  const nT=Math.floor(60*trash);for(let i=0;i<nT;i++){let px=-440+hash(i*1.7)*880,py=-240+hash(i*3.3)*480;px+=wash*900*(0.5+hash(i));if(px>450)continue;g.fillStyle='#8A6A3A';g.strokeStyle='#111';g.lineWidth=3;g.beginPath();g.arc(px,py,7+hash(i)*5,0,7);g.fill();g.stroke()}
  if(wash>0){for(let i=0;i<50;i++){const px=((hash(i*2.1)*900+t*500*(0.8+hash(i)))%960)-480,py=-240+hash(i*5.7)*480;g.strokeStyle=`rgba(79,184,255,${0.8*clamp(wash*2)})`;g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(px,py);g.lineTo(px-50,py);g.stroke()}}
  g.restore()}
function rat2D(x,y,s,t,grey=0){g.save();g.translate(x,y);g.scale(s,s);const c=grey?'#9A9AA6':'#C9C3D8';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(-70,10);g.quadraticCurveTo(-140,20+10*Math.sin(t*6),-160,-20);g.stroke();g.fillStyle=c;g.beginPath();g.ellipse(0,0,80,48,0,0,7);g.fill();g.stroke();g.beginPath();g.ellipse(70,-10,44,34,-0.2,0,7);g.fill();g.stroke();g.fillStyle='#FFB3C6';g.beginPath();g.arc(55,-46,20,0,7);g.fill();g.stroke();g.beginPath();g.arc(112,-4,8,0,7);g.fill();g.stroke();
  g.fillStyle='#111';if(grey){g.lineWidth=5;g.beginPath();g.moveTo(74,-22);g.lineTo(88,-10);g.moveTo(88,-22);g.lineTo(74,-10);g.stroke()}else{g.beginPath();g.arc(82,-16,6,0,7);g.fill()}g.restore()}
function plug2D(x,y,s,pull,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#E9EBF0';g.strokeStyle='#111';g.lineWidth=8;rr(-90,-120,180,240,24);g.fill();g.stroke();g.fillStyle='#111';g.fillRect(-36,-40,14,40);g.fillRect(22,-40,14,40);
  const px=pull*260;g.strokeStyle='#22222C';g.lineWidth=22;g.beginPath();g.moveTo(px+80,0);g.quadraticCurveTo(px+260,40,px+420,-20);g.stroke();g.fillStyle='#22222C';rr(px-60+0,-60,140,120,20);g.fill();g.stroke();g.fillStyle='#BFC3CC';if(pull>0.05){g.fillRect(px-80,-40,26,12);g.fillRect(px-80,20,26,12)}
  if(pull>0.02&&pull<0.4){g.strokeStyle='#FFE14D';g.lineWidth=7;for(let i=0;i<6;i++){const a=i*1.05+t*20;g.beginPath();g.moveTo(px-70,0);g.lineTo(px-70+Math.cos(a)*70,Math.sin(a)*70);g.stroke()}}g.restore()}
function battery2D(x,y,s,f,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(10,12,30,0.9)';g.strokeStyle='#111';g.lineWidth=12;rr(-200,-90,380,180,26);g.fill();g.stroke();g.fillStyle='#111';rr(185,-40,36,80,10);g.fill();const c=f>0.6?'#5BE37A':f>0.3?'#FFD23F':'#FF4A4A';g.fillStyle=c;rr(-180,-70,340*clamp(f),140,16);g.fill();g.restore();txt(Math.round(f*100)+'%',x-10*s,y+4*s,80*s,{sw:14*s})}
function controller2D(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#22222C';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(-200,-60);g.quadraticCurveTo(0,-90,200,-60);g.quadraticCurveTo(280,90,200,110);g.quadraticCurveTo(140,120,100,50);g.lineTo(-100,50);g.quadraticCurveTo(-140,120,-200,110);g.quadraticCurveTo(-280,90,-200,-60);g.closePath();g.fill();g.stroke();g.fillStyle='#BFC3CC';g.fillRect(-160,-20,70,22);g.fillRect(-136,-44,22,70);for(const [bx,by,c] of [[130,-30,'#3FF0FF'],[165,0,'#FF3DA6'],[95,0,'#5BE37A'],[130,30,'#FFD23F']]){g.fillStyle=c;g.beginPath();g.arc(bx,by,16,0,7);g.fill();g.stroke()}g.restore()}
function calendar2D(x,y,s,day,flip=0,sep=0,hdr='DAY'){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;rr(-150,-150,300,320,24);g.fill();g.stroke();g.fillStyle=sep?'#8A5A2E':'#FF4A4A';rr(-150,-150,300,90,24);g.fill();g.stroke();g.fillStyle='#111';for(const sx of [-80,80])g.fillRect(sx-8,-175,16,50);txt(hdr,0,-104,46,{fill:'#fff',stroke:0});
  g.save();g.scale(1,1-0.8*Math.sin(PI*flip));txt(String(day),0,60,170,{fill:'#111',stroke:0});g.restore();g.restore()}
function recordBook(x,y,s,locked,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#C2337A';g.strokeStyle='#111';g.lineWidth=10;rr(-170,-220,340,440,20);g.fill();g.stroke();g.fillStyle='#FFD23F';rr(-130,-170,260,90,14);g.fill();g.stroke();txt('RECORD',0,-138,40,{fill:'#111',stroke:0});txt('BOOK',0,-96,28,{fill:'#111',stroke:0});g.restore();if(locked>0)lockIcon(x,y+40*s,1.3*s*pop(locked*10,0))}
function eyeOpen2D(x,y,s,lid,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(-160,0);g.quadraticCurveTo(0,-140,160,0);g.quadraticCurveTo(0,140,-160,0);g.fill();g.stroke();g.save();g.clip();g.fillStyle='#2E86DE';g.beginPath();g.arc(10*Math.sin(t*2),0,58,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(10*Math.sin(t*2),0,26,0,7);g.fill();
  g.fillStyle='rgba(255,60,60,0.6)';g.lineWidth=4;g.strokeStyle='rgba(220,40,40,0.8)';for(let i=0;i<6;i++){const a=i*1.1;g.beginPath();g.moveTo(Math.cos(a)*160,Math.sin(a)*70);g.lineTo(Math.cos(a)*90,Math.sin(a)*40+10*Math.sin(i));g.stroke()}
  g.fillStyle='#FFCC2E';g.fillRect(-170,-100,340,100*clamp(lid)+(lid>0?20:0));g.restore();g.restore()}
function mathBoss(x,y,t,hp,q='7 + 5 = ?'){panel(x,y,700,300,'rgba(30,6,20,0.92)','#FF4A4A',28);txt('BOSS: SIMPLE MATH',x,y-100,40,{fill:'#FF4A4A',sw:10});txt(q,x+6*Math.sin(t*20)*0,y+5,110,{fill:'#fff',sw:16});hpBar(x-300,y+90,600,hp,'BRAIN HP')}
// shadow person (2D) and crawling floor patterns
function shadowFig(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.filter='blur(3px)';silhouette(x,y,s,'rgba(5,5,15,0.9)');g.restore()}
function crawl(t,a,x0=0,y0=H*0.62,w=W,h=H*0.38){if(a<=0)return;g.save();g.globalAlpha=a;g.strokeStyle='rgba(180,120,255,0.75)';g.lineWidth=6;for(let i=0;i<26;i++){const cx=x0+hash(i*3.1)*w,cy=y0+hash(i*7.7)*h,ph=t*2+i;g.beginPath();for(let k=0;k<12;k++){const u=k/11;g.lineTo(cx+u*120+Math.sin(ph+u*6)*14,cy+Math.cos(ph*1.3+u*5)*18)}g.stroke()}g.restore()}
// ---------- 3D: bedroom ----------
BUILD.bed=()=>{const S=new THREE.Scene();const L=[];{const h=new THREE.HemisphereLight(0xffffff,0x8899aa,1.5),d=new THREE.DirectionalLight(0xffffff,2.2);d.position.set(-2,4,5);S.add(h,d);L.push(h,d)}const o={S,L};
  part(S,new THREE.PlaneGeometry(30,30),toon(0x9A6A44),[0,0,0],[1,1,1],[-PI/2,0,0],0);for(let i=-12;i<12;i++)part(S,new THREE.PlaneGeometry(0.04,30),toon(0x7E5434),[i*0.7,0.004,0],[1,1,1],[-PI/2,0,0],0);
  o.wall=part(S,new THREE.PlaneGeometry(30,10),toon(0x34407A),[0,5,-3.4],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(14,10),toon(0x2B3566),[-6,5,3],[1,1,1],[0,PI/2,0],0);part(S,new THREE.PlaneGeometry(14,10),toon(0x2B3566),[6.5,5,3],[1,1,1],[0,-PI/2,0],0);
  part(S,new THREE.BoxGeometry(30,0.25,0.06),toon(0xEDE2CC),[0,0.12,-3.37],[1,1,1],[0,0,0],0);
  part(S,new THREE.CircleGeometry(1.8,40),toon(0xFF8FB1),[0.6,0.01,-0.4],[1.5,1,1],[-PI/2,0,0],0);part(S,new THREE.RingGeometry(1.2,1.4,40),toon(0xFFD27F),[0.6,0.012,-0.4],[1.5,1,1],[-PI/2,0,0],0);
  // bed (x -3.5..-1.7, z -3.3..-0.7)
  const bed=new THREE.Group();bed.position.set(-2.6,0,-2.0);S.add(bed);o.bedG=bed;part(bed,new THREE.BoxGeometry(1.9,0.4,2.7),toon(0x8C5E36),[0,0.25,0],[1,1,1],[0,0,0],0.02);part(bed,new THREE.BoxGeometry(1.8,0.25,2.6),toon(0xF4F4F8),[0,0.55,0],[1,1,1],[0,0,0],0.03);
  part(bed,new THREE.BoxGeometry(2.0,1.5,0.15),toon(0x8C5E36),[0,0.75,-1.35],[1,1,1],[0,0,0],0.03);part(bed,SPH,toon(0xFFFFFF),[0,0.75,-1.0],[0.7,0.14,0.32],[0,0,0],0.01);
  o.cover=part(bed,SPH,toon(0x2FB5A8),[0,1.05,0.78],[0.9,0.36,0.6],[0,0,0],0.04);o.cover.visible=false;o.blanket=part(bed,new THREE.BoxGeometry(1.86,0.12,1.7),toon(0x2FB5A8),[0,0.72,0.42],[1,1,1],[0,0,0],0.04);part(bed,new THREE.BoxGeometry(1.88,0.02,0.2),toon(0xFFD27F),[0,0.79,-0.38],[1,1,1],[0,0,0],0);
  // nightstand + lamp + clock
  const ns=new THREE.Group();ns.position.set(-1.05,0,-3.0);S.add(ns);part(ns,new THREE.BoxGeometry(0.7,0.65,0.55),toon(0xB07A4A),[0,0.33,0],[1,1,1],[0,0,0],0.015);part(ns,new THREE.BoxGeometry(0.5,0.04,0.02),toon(0x5A3B24),[0,0.45,0.28],[1,1,1],[0,0,0],0);
  part(ns,cap(0.03,0.45),toon(0x2A2A35),[-0.18,0.9,0]);o.lampM=basic(0xFFE7A0,{side:THREE.DoubleSide});part(ns,new THREE.CylinderGeometry(0.13,0.22,0.25,20,1,true),o.lampM,[-0.18,1.18,0],[1,1,1],[0,0,0],0);
  const ck=canvasTex(256,128);o.clockT=ck;part(ns,new THREE.BoxGeometry(0.34,0.18,0.14),toon(0x22222C),[0.14,0.75,0.05],[1,1,1],[0,0,0],0.008);part(ns,new THREE.PlaneGeometry(0.3,0.14),new THREE.MeshBasicMaterial({map:ck.tx}),[0.14,0.75,0.125],[1,1,1],[0,0,0],0);
  o.phone=part(ns,new THREE.BoxGeometry(0.1,0.02,0.18),toon(0x111118),[0.15,0.66,-0.1],[1,1,1],[0,0.3,0],0.004);
  // window
  const wt=canvasTex(512,360);o.winT=wt;part(S,new THREE.PlaneGeometry(2.2,1.55),new THREE.MeshBasicMaterial({map:wt.tx}),[1.3,2.5,-3.38],[1,1,1],[0,0,0],0);
  part(S,new THREE.BoxGeometry(2.4,0.1,0.15),toon(0xEDE2CC),[1.3,1.68,-3.3],[1,1,1],[0,0,0],0.01);part(S,new THREE.BoxGeometry(0.08,1.6,0.1),toon(0xEDE2CC),[1.3,2.5,-3.33],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(2.3,0.08,0.1),toon(0xEDE2CC),[1.3,2.5,-3.33],[1,1,1],[0,0,0],0);
  for(const s of [-1,1])part(S,new THREE.BoxGeometry(0.5,2.1,0.08),toon(0xFF6A88),[1.3+s*1.35,2.4,-3.28],[1,1,1],[0,0,0],0.02);
  // poster (original planet)
  const pt=canvasTex(256,360);{const c=pt.ctx;c.fillStyle='#120A3A';c.fillRect(0,0,256,360);for(let i=0;i<40;i++){c.fillStyle='#fff';c.fillRect(hash(i)*256,hash(i*3)*360,2,2)}c.fillStyle='#FF8A1F';c.beginPath();c.arc(128,170,70,0,7);c.fill();c.strokeStyle='#FFD23F';c.lineWidth=10;c.beginPath();c.ellipse(128,170,115,26,-0.3,0,7);c.stroke();c.fillStyle='#3FF0FF';c.font='900 34px Inter';c.textAlign='center';c.fillText('SPACE',128,320)}part(S,new THREE.PlaneGeometry(0.9,1.26),new THREE.MeshBasicMaterial({map:pt.tx}),[-0.25,2.5,-3.38],[1,1,1],[0,0,0],0);
  // desk + monitor + chair (desk at x=4)
  const dk=new THREE.Group();dk.position.set(4.0,0,-2.75);S.add(dk);part(dk,new THREE.BoxGeometry(2.0,0.08,0.9),toon(0xEDE2CC),[0,1.0,0],[1,1,1],[0,0,0],0.01);for(const x of [-0.92,0.92])part(dk,new THREE.BoxGeometry(0.08,1.0,0.85),toon(0xD7CBB3),[x,0.5,0],[1,1,1],[0,0,0],0.006);
  part(dk,new THREE.BoxGeometry(1.25,0.75,0.06),toon(0x15151C),[0,1.62,-0.2],[1,1,1],[0,0,0],0.01);const ms=canvasTex(400,240);o.monT=ms;part(dk,new THREE.PlaneGeometry(1.15,0.66),new THREE.MeshBasicMaterial({map:ms.tx}),[0,1.62,-0.165],[1,1,1],[0,0,0],0);part(dk,new THREE.BoxGeometry(0.1,0.3,0.1),toon(0x15151C),[0,1.18,-0.2]);
  part(dk,new THREE.BoxGeometry(0.7,0.03,0.22),toon(0x22222C),[0,1.05,0.15],[1,1,1],[0,0,0],0.004);o.deskCan=part(dk,new THREE.CylinderGeometry(0.05,0.05,0.18,14),toon(0x3FF0FF),[0.7,1.13,0.1],[1,1,1],[0,0,0],0.004);
  const ch=new THREE.Group();ch.position.set(4.0,0,-1.7);S.add(ch);o.chair=ch;part(ch,new THREE.BoxGeometry(0.75,0.12,0.7),toon(0xFF3DA6),[0,0.62,0],[1,1,1],[0,0,0],0.02);part(ch,new THREE.BoxGeometry(0.75,0.45,0.12),toon(0xFF3DA6),[0,0.88,0.38],[1,1,1],[0,0,0],0.02);part(ch,cap(0.05,0.5),toon(0x2A2A35),[0,0.32,0]);part(ch,new THREE.CylinderGeometry(0.35,0.35,0.05,5),toon(0x2A2A35),[0,0.05,0],[1,1,1],[0,0,0],0.006);
  // doorway (left back) + shadow figures
  part(S,new THREE.PlaneGeometry(1.2,2.4),toon(0x0A0A14),[-4.8,1.2,-3.38],[1,1,1],[0,0,0],0);part(S,new THREE.BoxGeometry(1.4,0.1,0.12),toon(0xEDE2CC),[-4.8,2.45,-3.32],[1,1,1],[0,0,0],0);for(const s of [-1,1])part(S,new THREE.BoxGeometry(0.1,2.5,0.12),toon(0xEDE2CC),[-4.8+s*0.65,1.22,-3.32],[1,1,1],[0,0,0],0);
  o.shadows=new THREE.Group();S.add(o.shadows);const SM=new THREE.MeshBasicMaterial({color:0x05050C,transparent:true,opacity:0.85});for(const [x,z,sc] of [[-4.8,-3.2,1],[4.6,-0.4,1.1],[-5.4,1.2,0.95]]){const f=new THREE.Group();f.position.set(x,0,z);f.scale.setScalar(sc);o.shadows.add(f);part(f,cap(0.32,1.1),SM,[0,0.95,0]);part(f,SPH,SM,[0,1.95,0],[0.28,0.32,0.28],[0,0,0],0)}o.shadows.visible=false;
  // mess (pizza boxes, cans, paper balls, clothes)
  o.mess=new THREE.Group();S.add(o.mess);o.messItems=[];for(let i=0;i<34;i++){const it=new THREE.Group();const x=-1.4+hash(i*2.3)*5.6,z=-2.6+hash(i*4.7)*3.4;it.position.set(x,0,z);it.rotation.y=hash(i)*6;o.mess.add(it);const k=i%4;
    if(k===0){part(it,new THREE.BoxGeometry(0.5,0.06,0.5),toon(0xE8C9A0),[0,0.03+(i%3)*0.06,0],[1,1,1],[0,0,0],0.004)}else if(k===1){part(it,new THREE.CylinderGeometry(0.05,0.05,0.16,12),toon([0x3FF0FF,0xFF3DA6,0x5BE37A][i%3]),[0,0.05,0],[1,1,1],[PI/2,0,0],0.003)}else if(k===2){part(it,SPH,toon(0xF4F4F8),[0,0.08,0],[0.09,0.08,0.09],[i,i,0],0.004)}else{part(it,SPH,toon([0xFF8A1F,0x7A3DB8,0x2E86DE][i%3]),[0,0.04,0],[0.35,0.05,0.25],[0,0,0],0.004)}o.messItems.push(it)}
  o.setMess=k=>{o.messItems.forEach((it,i)=>it.visible=i<Math.floor(k*o.messItems.length))};o.setMess(0);
  o.sky=k=>{const c=wt.ctx;const gr=c.createLinearGradient(0,0,0,360);const top=k<0.5?['#070A26','#1A1450']:['#FF8A5B','#FFD27F'],bot=k<0.5?['#2A1A5A','#3A2370']:['#FFB36B','#FFF2C2'];const kk=k<0.5?0:1;gr.addColorStop(0,k<0.5?'#070A26':'#4FB8FF');gr.addColorStop(1,k<0.5?'#3A2370':'#FFD9A0');c.fillStyle=gr;c.fillRect(0,0,512,360);
    if(k<0.5){c.fillStyle='#FFF4C2';c.beginPath();c.arc(400,80,40,0,7);c.fill();c.fillStyle='#070A26';c.beginPath();c.arc(420,70,36,0,7);c.fill();for(let i=0;i<40;i++){c.fillStyle='#fff';c.fillRect(hash(i)*512,hash(i*7)*220,3,3)}}else{c.fillStyle='#FFE14D';c.beginPath();c.arc(150,300-k*120,60,0,7);c.fill()}
    for(let i=0;i<10;i++){const w=40+hash(i)*40,h=60+hash(i*3)*140,x=i*54-10;c.fillStyle=k<0.5?'#1E1A40':'#7A5A8A';c.fillRect(x,360-h,w,h);if(k<0.5)for(let y=360-h+10;y<350;y+=18)for(let xx=x+6;xx<x+w-8;xx+=13)if(hash(xx*y)<0.35){c.fillStyle='#FFE680';c.fillRect(xx,y,6,8)}}wt.tx.needsUpdate=true};o.sky(0);
  o.clock=(s)=>{const c=ck.ctx;c.fillStyle='#08080C';c.fillRect(0,0,256,128);c.fillStyle='#FF3030';c.font='900 78px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText(s,128,68);ck.tx.needsUpdate=true};o.clock('3:00');
  o.mon=(fn)=>{const c=ms.ctx;c.save();fn(c,400,240);c.restore();ms.tx.needsUpdate=true};o.mon(c=>{c.fillStyle='#0E1440';c.fillRect(0,0,400,240)});
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,200);
  o.mood=m=>{const f=m==='night'?0.45:m==='creepy'?0.3:m==='dim'?0.7:1;L[0].intensity=1.5*f;L[1].intensity=2.2*f;L[0].color.set(m==='creepy'?0xB89CFF:0xffffff)};
  o.shot=(p,l,bgk='#0A0C22')=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG(bgk);r.render(o.S,o.cam)};return o};
// wiggle wall (breathing) helper
function bedReset(B){B.mood('day');B.setMess(0);B.shadows.visible=false;B.wall.scale.set(1,1,1);B.wall.position.z=-3.4;B.blanket.visible=true;B.cover.visible=false;B.cover.position.set(0,1.05,0.78);B.sky(0);B.cam.fov=30;B.cam.updateProjectionMatrix()}
// ---------- 3D: kitchen ----------
BUILD.kitchen=()=>{const S=new THREE.Scene();lights(S);const o={S};
  const ft=canvasTex(256,256);{const c=ft.ctx;for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle=(i+j)%2?'#F4F4F8':'#FF8FB1';c.fillRect(i*32,j*32,32,32)}ft.tx.wrapS=ft.tx.wrapT=THREE.RepeatWrapping;ft.tx.repeat.set(8,8)}
  part(S,new THREE.PlaneGeometry(30,30),tmat(0xffffff,ft.tx),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(30,10),toon(0x7FE0D6),[0,5,-3.4],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(14,10),toon(0x5CC8BE),[-6,5,3],[1,1,1],[0,PI/2,0],0);
  // counter
  part(S,new THREE.BoxGeometry(6,0.95,0.9),toon(0xF4EBD9),[-1.2,0.48,-2.9],[1,1,1],[0,0,0],0.015);part(S,new THREE.BoxGeometry(6.1,0.08,1.0),toon(0x3A3F4C),[-1.2,0.99,-2.88],[1,1,1],[0,0,0],0.01);for(let i=0;i<6;i++)part(S,new THREE.BoxGeometry(0.9,0.75,0.02),toon(0xE6D7B8),[-3.7+i*1.0,0.5,-2.44],[1,1,1],[0,0,0],0.006);
  for(let i=0;i<5;i++)part(S,new THREE.BoxGeometry(1.0,0.8,0.5),toon(0xF4EBD9),[-3.6+i*1.1,2.9,-3.15],[1,1,1],[0,0,0],0.012);
  // fridge with door
  const fr=new THREE.Group();fr.position.set(3.0,0,-2.85);S.add(fr);part(fr,new THREE.BoxGeometry(1.3,2.6,0.9),toon(0xDDE3EC),[0,1.3,0],[1,1,1],[0,0,0],0.03);o.frLight=part(fr,new THREE.BoxGeometry(1.15,2.4,0.05),basic(0xFFF6D0),[0,1.3,0.43],[1,1,1],[0,0,0],0);
  for(let k=0;k<3;k++)part(fr,new THREE.BoxGeometry(1.1,0.03,0.6),basic(0xEAF4FF),[0,0.6+k*0.6,0.2],[1,1,1],[0,0,0],0);
  part(fr,new THREE.CylinderGeometry(0.2,0.2,0.3,16),toon(0xFF4A4A),[-0.3,0.78,0.25]);part(fr,new THREE.BoxGeometry(0.4,0.25,0.3),toon(0xFFD27F),[0.25,1.38,0.25],[1,1,1],[0,0,0],0.01);part(fr,new THREE.CylinderGeometry(0.1,0.1,0.35,12),toon(0xF4F4F8),[0.3,0.8,0.25]);
  const door=new THREE.Group();door.position.set(-0.65,0,0.46);fr.add(door);o.frDoor=door;part(door,new THREE.BoxGeometry(1.3,2.6,0.1),toon(0xCFD6E2),[0.65,1.3,0],[1,1,1],[0,0,0],0.02);part(door,new THREE.BoxGeometry(0.06,0.9,0.08),toon(0x8A8F99),[1.15,1.5,0.08]);
  // snacks on counter
  o.snacks=new THREE.Group();S.add(o.snacks);const sn=o.snacks;
  const bag=new THREE.Group();bag.position.set(-2.6,1.03,-2.8);sn.add(bag);part(bag,new THREE.BoxGeometry(0.45,0.6,0.18),toon(0xFFB01F),[0,0.3,0],[1,1,1],[0,0,0.05],0.03);part(bag,SPH,toon(0xFF4A4A),[0,0.32,0.1],[0.12,0.12,0.02],[0,0,0],0);
  const pbox=new THREE.Group();pbox.position.set(-1.3,1.03,-2.8);sn.add(pbox);part(pbox,new THREE.BoxGeometry(0.8,0.1,0.8),toon(0xE8C9A0),[0,0.05,0],[1,1,1],[0,0,0],0.008);o.pizzaLid=new THREE.Group();o.pizzaLid.position.set(0,0.1,-0.4);pbox.add(o.pizzaLid);part(o.pizzaLid,new THREE.BoxGeometry(0.8,0.02,0.8),toon(0xE8C9A0),[0,0,0.4],[1,1,1],[0,0,0],0.006);
  part(pbox,new THREE.CylinderGeometry(0.34,0.34,0.03,24),toon(0xFFB347),[0,0.11,0]);for(let i=0;i<7;i++)part(pbox,new THREE.CylinderGeometry(0.05,0.05,0.02,10),toon(0xD8452B),[Math.cos(i)*0.2,0.13,Math.sin(i*1.3)*0.2]);
  const dn=new THREE.Group();dn.position.set(-0.2,1.03,-2.75);sn.add(dn);part(dn,new THREE.TorusGeometry(0.12,0.06,10,20),toon(0xFF8FB1),[0,0.06,0],[1,1,1],[PI/2,0,0],0.004);part(dn,new THREE.TorusGeometry(0.12,0.06,10,20),toon(0xE8A33D),[0.3,0.06,0.1],[1,1,1],[PI/2,0,0],0.004);
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#BFF6F0,#7FE0D6)');r.render(o.S,o.cam)};return o};
// ---------- 3D: science fair hall (1963, original) ----------
BUILD.fair=()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(40,30),toon(0xC9A27A),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(40,12),toon(0xE6D7B8),[0,6,-5],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(40,1.2),toon(0x8A5A2E),[0,0.6,-4.98],[1,1,1],[0,0,0],0);
  const bt=canvasTex(1024,160);{const c=bt.ctx;c.fillStyle='#8E1B2E';c.fillRect(0,0,1024,160);c.fillStyle='#FFF2C2';c.font='900 96px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText('SCIENCE FAIR',512,84)}part(S,new THREE.PlaneGeometry(7,1.1),new THREE.MeshBasicMaterial({map:bt.tx}),[0,4.6,-4.95],[1,1,1],[0,0,0],0);
  const mkBoard=(x,z,title,col)=>{const gp=new THREE.Group();gp.position.set(x,0,z);S.add(gp);part(gp,new THREE.BoxGeometry(2.0,0.08,0.9),toon(0xF4F4F8),[0,0.95,0],[1,1,1],[0,0,0],0.01);for(const xx of [-0.9,0.9])part(gp,cap(0.04,0.9),toon(0x888899),[xx,0.47,0]);
    const tx=canvasTex(512,300);const c=tx.ctx;c.fillStyle='#FFF8E8';c.fillRect(0,0,512,300);c.fillStyle=col;c.fillRect(0,0,512,70);c.fillStyle='#fff';c.font='900 44px Inter';c.textAlign='center';c.fillText(title,256,50);c.strokeStyle='#333';c.lineWidth=6;c.beginPath();for(let i=0;i<8;i++)c.lineTo(60+i*55,260-hash(i+x)*150);c.stroke();
    part(gp,new THREE.PlaneGeometry(1.0,0.9),new THREE.MeshBasicMaterial({map:tx.tx}),[0,1.45,-0.3],[1,1,1],[0,0,0],0);for(const s of [-1,1])part(gp,new THREE.PlaneGeometry(0.5,0.9),new THREE.MeshBasicMaterial({color:0xFFF8E8}),[s*0.72,1.45,-0.2],[1,1,1],[0,-s*0.5,0],0);return gp};
  o.main=mkBoard(0,-2.4,'HOW LONG?','#8E1B2E');mkBoard(-4.2,-3.2,'VOLCANO','#2E6E9A');mkBoard(4.2,-3.2,'PLANTS','#3E8F4A');mkBoard(-7.5,-3.6,'MAGNETS','#7A3DB8');mkBoard(7.5,-3.6,'RADIO','#B8860B');
  const cal=canvasTex(256,256);o.calT=cal;part(o.main,new THREE.PlaneGeometry(0.45,0.45),new THREE.MeshBasicMaterial({map:cal.tx}),[0.55,1.25,0.1],[1,1,1],[-0.4,0,0],0);
  o.cal=(n)=>{const c=cal.ctx;c.fillStyle='#fff';c.fillRect(0,0,256,256);c.fillStyle='#8E1B2E';c.fillRect(0,0,256,70);c.fillStyle='#fff';c.font='900 44px Inter';c.textAlign='center';c.fillText('DAY',128,50);c.fillStyle='#111';c.font='900 140px Inter';c.fillText(String(n),128,205);cal.tx.needsUpdate=true};o.cal(1);
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG('linear-gradient(#5A3A1E,#A87A4A)');r.render(o.S,o.cam)};return o};
// ---------- poses ----------
const YAWN=(t,o={})=>({...idle(t),armL:[2.7,0.2],armR:[2.7,-0.2],bendL:0.6,bendR:0.6,mouth:'o',mouthSize:1.0,headPitch:-0.25,blink:true,...o});
const TIRED=(t,o={})=>({...idle(t),headPitch:0.28+0.06*Math.sin(t*1.3),headRoll:0.1*Math.sin(t*0.9),brow:-0.03,mouth:'o',mouthSize:0.35,armL:[0.15,0],armR:[0.15,0],look:0,lookY:-0.3,...o});
const SHOCK=(t,o={})=>({...idle(t),armL:[1.2,0.7],armR:[1.2,-0.7],bendL:1.6,bendR:1.6,mouth:'o',mouthSize:0.9,wide:true,jump:0.04*Math.abs(Math.sin(t*10)),...o});
const CHEER=(t,o={})=>({...idle(t),armL:[2.7,0.3],armR:[2.7,-0.3],mouth:'grin',jump:0.12*Math.abs(Math.sin(t*7)),...o});
const ANGRY=(t,o={})=>({...idle(t),armL:[0.7,0.5],armR:[0.7,-0.5],bendL:2.0,bendR:2.0,curlL:1,curlR:1,brow:-0.05,mouth:'teeth',teethGap:0.4+0.4*Math.abs(Math.sin(t*12)),jump:0.03*Math.abs(Math.sin(t*14)),...o});
const SAD=(t,o={})=>({...idle(t),headPitch:0.35,armL:[0.1,0],armR:[0.1,0],brow:0.03,mouth:'o',mouthSize:0.5,...o});
const POINT=(t,o={})=>({...idle(t),armR:[1.5,-0.1],bendR:0.1,mouth:'grin',...o});
const SHRUG=(t,o={})=>({...idle(t),armL:[0.9,0.6],armR:[0.9,-0.6],bendL:1.9,bendR:1.9,mouth:'o',mouthSize:0.4,headRoll:0.15,...o});
const BEDSIT={...SIT,sitY:-0.24};
const DESK=(t,o={})=>({...idle(t),...SIT,reachL:[0.22,1.12,0.6],reachR:[-0.22,1.12,0.6],headPitch:0.05,...o});
function guyBed(B,t,o={},cover=1){B.cover.visible=!!cover;lieGuy(B.S,-2.6,0.8,-0.75,0);guy.pose({...idle(t),armL:[0.2,0],armR:[0.2,0],jump:0,...o})}
mkProp('phone',p=>{part(p,new THREE.BoxGeometry(0.16,0.3,0.03),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.006);part(p,new THREE.PlaneGeometry(0.13,0.25),basic(0x7FD3FF),[0,0,-0.017],[1,1,1],[0,PI,0],0)});
