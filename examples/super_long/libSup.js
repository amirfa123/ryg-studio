// ===== libSup: "Every superpower would wreck you" long-form (2026-12-13) =====
const SSTARTS=[0.0,17.741,56.779,85.018,111.805,141.394,169.187,193.509,220.242,256.118],SEND=256.118;
const SCOL=['#FFD23F','#FF4A4A','#B07CFF','#5BE37A','#3FA8FF','#FF8A3D','#FF3DA6','#3FF0FF','#FFD23F'];
const STIT=['','SUPER SPEED','INVISIBILITY','SHRINKING','GOING GIANT','SUPER STRENGTH','SUPER HEALING','TELEPORTATION','FINAL SCORE'];
BGS.hero='repeating-conic-gradient(from 0deg at 50% 50%,rgba(255,255,255,0.10) 0deg 8deg,rgba(255,255,255,0) 8deg 16deg),radial-gradient(circle at 50% 50%,#FF5A3D,#7A0E22 75%)';
BGS.comic='radial-gradient(circle,rgba(0,0,0,0.12) 2px,rgba(0,0,0,0) 3px) 0 0/26px 26px,radial-gradient(circle at 50% 45%,#FFE36B,#FF9F1C 80%)';
BGS.lab='linear-gradient(#DDF6FF 0%,#9FD8F0 100%)';BGS.dark='radial-gradient(circle at 50% 45%,#22243A,#05060C 80%)';
BGS.road='linear-gradient(#7FD3FF 0%,#CDEFFF 60%,#6C6A7A 61%,#3E3C4A 100%)';BGS.icy='linear-gradient(#BFE9FF 0%,#E8F7FF 60%,#CDEBFA 61%,#9FD4F0 100%)';
BGS.deep='linear-gradient(#2FA3E0 0%,#0B4F8C 55%,#03213F 100%)';BGS.grass='linear-gradient(#8FD3FF 0%,#D2F1FF 58%,#7ACB5A 59%,#4E9E3E 100%)';
BGS.cosmos='radial-gradient(circle at 70% 30%,#4A2A8C,#0B0626 70%)';BGS.lime='radial-gradient(circle at 50% 45%,#8BE36B,#1E5A20 80%)';
// ---------- icons ----------
function powDisc(k,x,y,s){g.save();g.fillStyle=SCOL[k];g.strokeStyle='#111';g.lineWidth=10*s;g.beginPath();g.arc(x,y,80*s,0,7);g.fill();g.stroke();g.restore();powIcon(k,x,y,s,'#fff')}
function powIcon(k,x,y,s,col='#fff'){g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.lineCap='round';g.strokeStyle='#111';g.lineWidth=8;g.fillStyle=col;
  if(k===1){g.beginPath();g.moveTo(14,-60);g.lineTo(-30,8);g.lineTo(2,8);g.lineTo(-14,60);g.lineTo(34,-12);g.lineTo(2,-12);g.lineTo(22,-60);g.closePath();g.fill();g.stroke()}
  else if(k===2){g.setLineDash([14,10]);g.beginPath();g.moveTo(-55,0);g.quadraticCurveTo(0,-45,55,0);g.quadraticCurveTo(0,45,-55,0);g.stroke();g.setLineDash([]);g.beginPath();g.arc(0,0,16,0,7);g.stroke()}
  else if(k===3){for(const a of [0,PI/2,PI,PI*1.5]){g.save();g.rotate(a);g.beginPath();g.moveTo(55,0);g.lineTo(18,0);g.moveTo(30,-12);g.lineTo(18,0);g.lineTo(30,12);g.stroke();g.restore()}g.beginPath();g.arc(0,0,10,0,7);g.fill();g.stroke()}
  else if(k===4){for(const a of [0,PI/2,PI,PI*1.5]){g.save();g.rotate(a+PI/4);g.beginPath();g.moveTo(14,0);g.lineTo(55,0);g.moveTo(43,-12);g.lineTo(55,0);g.lineTo(43,12);g.stroke();g.restore()}}
  else if(k===5){rr(-46,-30,92,62,18);g.fill();g.stroke();for(let i=0;i<4;i++){g.beginPath();g.moveTo(-30+i*20,-30);g.lineTo(-30+i*20,-6);g.stroke()}rr(-60,-6,30,40,12);g.fill();g.stroke()}
  else if(k===6){rr(-18,-55,36,110,8);g.fill();g.stroke();rr(-55,-18,110,36,8);g.fill();g.stroke()}
  else if(k===7){for(let i=0;i<3;i++){g.beginPath();g.ellipse(0,0,55-i*16,30-i*9,0.3,0,7);g.stroke()}g.beginPath();g.arc(0,0,8,0,7);g.fill()}
  else{g.beginPath();g.moveTo(0,-55);for(let i=1;i<10;i++){const a=-PI/2+i*PI/5,R=i%2?24:55;g.lineTo(Math.cos(a)*R,Math.sin(a)*R)}g.closePath();g.fill();g.stroke()}
  g.restore()}
// cape emblem (original)
function emblem(x,y,s,col='#FFD23F',rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(0,-90);g.lineTo(80,-40);g.lineTo(60,60);g.lineTo(0,95);g.lineTo(-60,60);g.lineTo(-80,-40);g.closePath();g.fill();g.stroke();
  g.fillStyle='#E23B3B';g.beginPath();g.arc(0,5,38,0,7);g.fill();g.stroke();txt('?',0,8,60,{fill:'#fff',sw:10});g.restore()}
// ---------- HUD: top-right "POWERS vs SCIENCE" scoreboard ----------
function hudSup(tg){if(tg<SSTARTS[1]+1.9||tg>SSTARTS[8]+1.9)return;let cur=1;for(let i=1;i<8;i++)if(tg>=SSTARTS[i])cur=i;const sci=cur-1+(tg>SSTARTS[cur+1]-3?1:0);const x=W-230,y=62;
  g.save();g.translate(W-12,8);g.scale(0.72,0.72);g.translate(-W+12,-8);g.fillStyle='rgba(10,10,18,0.84)';rr(x-200,y-42,400,124,26);g.fill();g.strokeStyle=SCOL[cur];g.lineWidth=5;g.stroke();
  txt('POWERS 0',x-95,y-6,30,{fill:'#FFB3B3',stroke:0});txt('SCIENCE '+Math.min(7,sci),x+95,y-6,30,{fill:'#BFFFC8',stroke:0});
  for(let i=1;i<=7;i++){const px=x-150+(i-1)*50;g.fillStyle=i<cur?'#555B66':i===cur?SCOL[i]:'rgba(255,255,255,0.18)';g.beginPath();g.arc(px,y+46,i===cur?17:13,0,7);g.fill();if(i===cur){g.strokeStyle='#111';g.lineWidth=4;g.stroke()}powIcon(i,px,y+46,i===cur?0.22:0.17,i<cur?'#888':'#fff');if(i<cur)cross(px,y+46,0.4)}g.restore()}
function supIntro(t,n){chSlam(t,0,1.98,STIT[n],n===8?'THE VERDICT':'POWER #'+n,SCOL[n]);if(t<1.98){const k=backOut(seg(t,0.1,0.45));g.save();g.globalAlpha=1-seg(t,1.8,1.98);powIcon(n,W*0.06,H*0.5,1.5*k,'#fff');powIcon(n,W*0.94,H*0.5,1.5*k,'#fff');g.restore()}}
// ---------- 2D props ----------
function speedLinesH(t,a=1,col='rgba(255,255,255,0.7)'){g.save();g.globalAlpha=a;g.strokeStyle=col;g.lineCap='round';for(let i=0;i<26;i++){const y=hash(i*3.1)*H,len=150+hash(i)*350,x=W-((t*2600+hash(i*7)*W*2)%(W*2+len));g.lineWidth=4+hash(i*5)*8;g.beginPath();g.moveTo(x,y);g.lineTo(x+len,y);g.stroke()}g.restore()}
function airPush(x,y,s,n,t,col='#BFE6FF'){// arrows pushing left against runner
  g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<n;i++){const yy=(i-(n-1)/2)*46,off=((t*300+i*57)%120);g.globalAlpha=0.9;arrowSm(-off+150,yy,-off+40,yy,col)}g.restore()}
function arrowSm(x0,y0,x1,y1,c){g.save();g.strokeStyle='#111';g.lineWidth=18;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle=c;g.lineWidth=9;g.stroke();const a=Math.atan2(y1-y0,x1-x0);g.translate(x1,y1);g.rotate(a);g.fillStyle=c;g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.moveTo(10,0);g.lineTo(-18,-16);g.lineTo(-18,16);g.closePath();g.fill();g.stroke();g.restore()}
function boomCone(x,y,s,t,k){// sonic boom shock cone behind a dot
  g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<4;i++){const R=60+i*90+((t*400)%90);g.strokeStyle=`rgba(255,255,255,${0.8-i*0.18})`;g.lineWidth=10;g.beginPath();g.moveTo(0,0);g.lineTo(-R*1.6,-R);g.moveTo(0,0);g.lineTo(-R*1.6,R);g.stroke()}g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(0,0,26,0,7);g.fill();g.stroke();g.restore()}
function window2D(x,y,s,crack,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#F4EBD9';g.strokeStyle='#111';g.lineWidth=8;rr(-110,-140,220,280,12);g.fill();g.stroke();g.fillStyle='#9FD8F0';rr(-92,-122,184,244,6);g.fill();g.stroke();g.beginPath();g.moveTo(0,-122);g.lineTo(0,122);g.moveTo(-92,0);g.lineTo(92,0);g.lineWidth=10;g.stroke();
  if(crack>0){g.strokeStyle='#fff';g.lineWidth=4;for(let i=0;i<9;i++){const a=i*0.7+0.3;g.beginPath();g.moveTo(30,-40);let px=30,py=-40;for(let j=0;j<3;j++){px+=Math.cos(a+j*0.3)*40*crack;py+=Math.sin(a+j*0.3)*40*crack;g.lineTo(px,py)}g.stroke()}}g.restore()}
function shoe2D(x,y,s,burn,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FF8A3D';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-90,-40);g.quadraticCurveTo(-60,-70,-10,-60);g.lineTo(40,-20);g.quadraticCurveTo(100,-10,100,20);g.lineTo(-100,20);g.closePath();g.fill();g.stroke();
  const sole=lerp(26,4,burn);g.fillStyle='#F4F4F8';rr(-104,20,208,sole,8);g.fill();g.stroke();if(burn>0.05){for(let i=0;i<6;i++){const sx=-80+i*32,sy=30-((t*120+i*40)%110);g.fillStyle=`rgba(90,90,100,${0.5*(1-((t*120+i*40)%110)/110)})`;g.beginPath();g.arc(sx,sy,14+((t*120+i*40)%110)*0.2,0,7);g.fill()}flame2D(0,40,0.6*burn,t)}g.restore()}
function bug2D(x,y,s,t,splat=0){g.save();g.translate(x,y);g.scale(s,s);if(splat){g.fillStyle='#9BE36B';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();for(let i=0;i<12;i++){const a=i/12*PI*2,R=i%2?50:26;g.lineTo(Math.cos(a)*R,Math.sin(a)*R)}g.closePath();g.fill();g.stroke()}else{g.fillStyle='#2A2A35';g.beginPath();g.ellipse(0,0,24,16,0,0,7);g.fill();g.fillStyle='rgba(220,240,255,0.8)';g.strokeStyle='#111';g.lineWidth=3;for(const sx of [-1,1]){g.save();g.rotate(sx*(0.5+0.4*Math.sin(t*60)));g.beginPath();g.ellipse(0,-22,10,22,0,0,7);g.fill();g.stroke();g.restore()}}g.restore()}
function eyeDiagram(x,y,s,t,through){// side view: eye ball + light rays; through=1 -> rays pass, retina dark
  g.save();g.translate(x,y);g.scale(s,s);const cyc=(t*1.2)%1;
  g.fillStyle=through?'rgba(255,255,255,0.25)':'#fff';g.strokeStyle=through?'rgba(255,255,255,0.7)':'#111';g.lineWidth=10;if(through)g.setLineDash([18,12]);g.beginPath();g.arc(0,0,170,0,7);g.fill();g.stroke();g.setLineDash([]);
  g.fillStyle=through?'rgba(63,168,255,0.3)':'#3FA8FF';g.beginPath();g.ellipse(-160,0,26,70,0,0,7);g.fill();g.fillStyle=through?'rgba(0,0,0,0.2)':'#111';g.beginPath();g.ellipse(-168,0,14,34,0,0,7);g.fill();
  g.strokeStyle=through?'rgba(255,90,90,0.35)':'#FF5A5A';g.lineWidth=22;g.beginPath();g.arc(0,0,155,-0.9,0.9);g.stroke();txt('RETINA',190,-150,34,{fill:through?'#999':'#FF8A8A',sw:8});
  for(let i=-1;i<=1;i++){const y0=i*60;g.strokeStyle='#FFE14D';g.lineWidth=10;g.lineCap='round';const xe=through?560:150;const yE=through?y0:i*20,pk=Math.min(1,cyc*1.4);const x0=-520,xs=lerp(x0,xe,pk);g.beginPath();g.moveTo(x0,y0);if(xs<-170)g.lineTo(xs,y0);else{g.lineTo(-170,y0);g.lineTo(lerp(-170,xe,(xs+170)/(xe+170)),lerp(y0,yE,(xs+170)/(xe+170)))}g.stroke()}
  if(!through&&cyc>0.6){g.fillStyle='rgba(255,230,80,0.7)';g.beginPath();g.arc(150,0,40,0,7);g.fill();comic('CAUGHT!',300,140,46,cyc,0.6,{life:0.4,fill:GREEN})}
  g.restore()}
function sandwich2Dc(x,y,s,rot=0,bite=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=7;g.fillStyle='#F2C77A';g.beginPath();g.moveTo(-100,0);g.quadraticCurveTo(0,-30,100,0);g.lineTo(100,18);g.lineTo(-100,18);g.closePath();g.fill();g.stroke();
  g.fillStyle='#5BE37A';rr(-104,18,208,12,6);g.fill();g.stroke();g.fillStyle='#FF6A5A';rr(-96,30,192,14,6);g.fill();g.stroke();g.fillStyle='#FFD23F';rr(-100,44,200,12,4);g.fill();g.stroke();g.fillStyle='#F2C77A';rr(-100,56,200,24,10);g.fill();g.stroke();
  if(bite){g.globalCompositeOperation='destination-out';for(let i=0;i<3;i++){g.beginPath();g.arc(100,10+i*28,24,0,7);g.fill()}g.globalCompositeOperation='source-over'}g.restore()}
function shrew2D(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);const b=Math.sin(t*20)*3;g.fillStyle='#8A6A55';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.ellipse(0,b,90,52,0,0,7);g.fill();g.stroke();
  g.beginPath();g.moveTo(70,-20+b);g.quadraticCurveTo(170,0+b,178,18+b);g.quadraticCurveTo(140,40+b,70,30+b);g.closePath();g.fill();g.stroke();g.fillStyle='#FF9FB1';g.beginPath();g.arc(178,16+b,9,0,7);g.fill();g.stroke();
  g.fillStyle='#111';g.beginPath();g.arc(118,0+b,7,0,7);g.fill();g.fillStyle='#C9A08A';g.beginPath();g.ellipse(78,-40+b,22,26,0,0,7);g.fill();g.stroke();
  g.strokeStyle='#111';g.lineWidth=3;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(170,14+b);g.lineTo(215,8+i*14+b);g.stroke()}
  g.strokeStyle='#8A6A55';g.lineWidth=10;g.beginPath();g.moveTo(-85,10+b);g.quadraticCurveTo(-150,30,-180,-10+10*Math.sin(t*6));g.stroke();
  for(const fx of [-50,40]){g.fillStyle='#FF9FB1';g.beginPath();g.ellipse(fx,50,14,8,0,0,7);g.fill()}g.restore()}
function heartBeat(x,y,s,t,bpm){const ph=(t*bpm/60)%1,k=1+0.18*Math.max(0,1-ph*5);heart(x,y,s*k,'#FF3D7F')}
function raindrop2D(x,y,s,col='rgba(63,168,255,0.85)'){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(0,-120);g.quadraticCurveTo(90,10,70,50);g.arc(0,40,72,0.15,PI-0.15);g.quadraticCurveTo(-90,10,0,-120);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,0.7)';g.beginPath();g.ellipse(-30,20,12,26,0.3,0,7);g.fill();g.restore()}
function boneSq(x,y,side,label,col='#F4EBD9'){g.save();g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=6;g.fillRect(x-side/2,y-side/2,side,side);g.strokeRect(x-side/2,y-side/2,side,side);g.restore();if(label)txt(label,x,y+side/2+40,40,{fill:'#fff',sw:10})}
function cubeGrid(x,y,n,cs,k,col='#FF8A3D'){// draws n x n x n cubes as isometric stack, revealed by k
  const tot=n*n*n,show=Math.floor(tot*k);let c=0;g.save();for(let z=0;z<n;z++)for(let yy=0;yy<n;yy++)for(let xx=0;xx<n;xx++){if(c++>=show)break;const px=x+(xx-yy)*cs*0.87,py=y+(xx+yy)*cs*0.5-z*cs;g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=2;g.beginPath();g.moveTo(px,py);g.lineTo(px+cs*0.87,py+cs*0.5);g.lineTo(px,py+cs);g.lineTo(px-cs*0.87,py+cs*0.5);g.closePath();g.fill();g.stroke()}g.restore()}
function whale2D(x,y,s,t){g.save();g.translate(x,y+10*Math.sin(t*1.5));g.scale(s,s);g.fillStyle='#4A78B8';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-300,0);g.quadraticCurveTo(-200,-90,120,-70);g.quadraticCurveTo(300,-50,320,10);g.quadraticCurveTo(250,70,-100,60);g.quadraticCurveTo(-260,50,-300,0);g.closePath();g.fill();g.stroke();
  g.fillStyle='#BFD6F0';g.beginPath();g.moveTo(-60,55);g.quadraticCurveTo(120,70,300,20);g.quadraticCurveTo(200,60,-60,55);g.fill();g.save();g.translate(-300,0);g.rotate(0.25*Math.sin(t*2));g.fillStyle='#4A78B8';g.beginPath();g.moveTo(0,0);g.lineTo(-90,-70);g.quadraticCurveTo(-60,0,-90,70);g.closePath();g.fill();g.stroke();g.restore();
  g.fillStyle='#111';g.beginPath();g.arc(230,0,9,0,7);g.fill();g.fillStyle='#4A78B8';g.beginPath();g.ellipse(40,55,70,20,0.5,0,7);g.fill();g.stroke();g.restore()}
function bus2D(x,y,s,crush=0,t=0){g.save();g.translate(x,y);g.scale(s,s);const sq=crush;g.fillStyle='#FFC93C';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-260,-90+sq*20);g.lineTo(-60,-90+sq*70);g.lineTo(0,-90+sq*110);g.lineTo(60,-90+sq*70);g.lineTo(260,-90+sq*20);g.lineTo(260,60-sq*20);g.lineTo(60,60-sq*60);g.lineTo(0,60-sq*90);g.lineTo(-60,60-sq*60);g.lineTo(-260,60-sq*20);g.closePath();g.fill();g.stroke();
  g.fillStyle='#7FD3FF';for(let i=0;i<6;i++){const wx=-235+i*80,dy=(Math.abs(wx+20)<100?sq*60:sq*15);rr(wx,-70+dy,60,50,8);g.fill();g.stroke()}
  g.fillStyle='#222';for(const wx of [-180,180]){g.beginPath();g.arc(wx,66-sq*15,34,0,7);g.fill()}g.fillStyle='#E23B3B';rr(-260,10,520,10,3);g.fill();g.restore()}
function truck2D(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=8;g.fillStyle='#3FA8FF';rr(-260,-130,340,170,10);g.fill();g.stroke();g.fillStyle='#E23B3B';rr(80,-90,130,130,16);g.fill();g.stroke();g.fillStyle='#BFE6FF';rr(120,-75,70,50,8);g.fill();g.stroke();g.fillStyle='#222';for(const wx of [-190,-110,140]){g.beginPath();g.arc(wx,50,36,0,7);g.fill()}g.restore()}
function cellsDiv(x,y,s,t,n,col='#FF8FB1'){// n cells dividing
  g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<n;i++){const a=i*2.39,R=Math.sqrt(i)*46,cx=Math.cos(a)*R,cy=Math.sin(a)*R,ph=(t*2+i*0.37)%1,sp=ph>0.7?(ph-0.7)/0.3*14:0;for(const sx of sp?[-1,1]:[0]){g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.arc(cx+sx*sp,cy,22,0,7);g.fill();g.stroke();g.fillStyle='#B0306A';g.beginPath();g.arc(cx+sx*sp,cy,7,0,7);g.fill()}}g.restore()}
function fridge2D(x,y,s,open,empty,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#E9EEF5';g.strokeStyle='#111';g.lineWidth=8;rr(-130,-230,260,460,24);g.fill();g.stroke();g.fillStyle=open?'#FFF8D6':'#E9EEF5';rr(-112,-212,224,424,14);g.fill();
  if(open){g.strokeStyle='#C9D3E0';g.lineWidth=5;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-112,-90+i*110);g.lineTo(112,-90+i*110);g.stroke()}if(!empty){g.fillStyle='#FF4A4A';rr(-80,-170,60,70,8);g.fill();g.fillStyle='#5BE37A';rr(10,-60,80,40,8);g.fill();g.fillStyle='#FFD27F';rr(-60,40,100,50,8);g.fill()}else{g.strokeStyle='#bbb';g.lineWidth=3;for(let i=0;i<3;i++){const wx=-40+i*40+10*Math.sin(t*3+i);g.beginPath();g.arc(wx,140,8,0,7);g.stroke()}}
    g.fillStyle='#CFD6E2';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(130,-230);g.lineTo(230,-260);g.lineTo(230,260);g.lineTo(130,230);g.closePath();g.fill();g.stroke()}else{g.fillStyle='#8A8F99';rr(80,-100,16,140,8);g.fill()}g.restore()}
function dataBar(x,y,w,k,lab,col='#3FF0FF'){bar(x-w/2,y,w,54,k,col);txt(lab,x,y-36,36,{fill:'#fff',sw:9})}
function scanner2D(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#2A2D3A';g.strokeStyle='#111';g.lineWidth=8;rr(-180,150,360,60,16);g.fill();g.stroke();rr(-180,-230,360,50,16);g.fill();g.stroke();const sy=-170+((t*300)%320);g.fillStyle='rgba(63,240,255,0.35)';g.fillRect(-170,sy-10,340,20);g.strokeStyle='#3FF0FF';g.lineWidth=6;g.beginPath();g.moveTo(-170,sy);g.lineTo(170,sy);g.stroke();g.restore()}
function portal2D(x,y,R,t,col='#B07CFF'){g.save();g.translate(x,y);for(let i=0;i<6;i++){g.strokeStyle=i%2?col:'#3FF0FF';g.lineWidth=14;g.beginPath();g.ellipse(0,0,R*(1-i*0.14),R*0.45*(1-i*0.14),0,t*3+i,t*3+i+4.5);g.stroke()}g.restore()}
function pizza2Dc(x,y,s,cold,t){pizza2D(x,y,s);if(cold){g.save();g.globalAlpha=0.6;flake(x-40*s,y-30*s,0.8*s);flake(x+50*s,y+10*s,0.6*s);g.restore()}else steam(x,y-90*s,t,s)}
function horse2Dr(x,y,s,t){horse2D(x,y,s)}
function runner2D(x,y,s,t,col='#F1C27D'){g.save();g.translate(x,y);g.scale(s,s);g.rotate(0.12);const p=Math.sin(t*12),q=Math.cos(t*12);g.lineCap='round';g.lineJoin='round';
  const limb=(pts,c,w=24)=>{g.strokeStyle='#111';g.lineWidth=w+12;g.beginPath();g.moveTo(...pts[0]);for(const q2 of pts.slice(1))g.lineTo(...q2);g.stroke();g.strokeStyle=c;g.lineWidth=w;g.stroke()};
  limb([[0,30],[-40*p+10,85],[-55*p-15,140]],'#1F7A7A');limb([[0,-40],[30*p,-5],[30*p+30,-25]],'#E0A86A',18);
  g.fillStyle='#2AA6A6';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.ellipse(0,-5,40,52,0,0,7);g.fill();g.stroke();g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(-6,-45);g.lineTo(-6,35);g.stroke();
  limb([[0,30],[40*p+10,85],[55*p-15,140]],'#2AA6A6');limb([[0,-40],[-30*p,-5],[-30*p+30,-25]],col,18);
  g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.arc(12,-88,32,0,7);g.fill();g.stroke();g.fillStyle='#FF4A4A';g.fillRect(-20,-104,64,12);g.strokeRect(-20,-104,64,12);g.fillStyle='#111';g.beginPath();g.arc(30,-86,5,0,7);g.fill();g.restore()}
function sweatBig(x,y,s,t){for(let i=0;i<5;i++){const ph=(t*1.3+i*0.2)%1;g.save();g.globalAlpha=1-ph;raindrop2D(x+(i-2)*40*s,y+ph*120*s,0.22*s,'#BFE9FF');g.restore()}}
function universeBar(x,y,w,k,t){// age of universe vs teleport time
  txt('AGE OF THE UNIVERSE',x-w/2,y-46,34,{fill:'#fff',sw:8,align:'left'});g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=5;rr(x-w/2,y-20,Math.max(8,w*0.003),40,6);g.fill();g.stroke();
  txt('YOUR TELEPORT',x-w/2,y+76,34,{fill:'#fff',sw:8,align:'left'});g.fillStyle='#FF3DA6';rr(x-w/2,y+102,Math.max(8,w*k),40,6);g.fill();g.stroke()}

// ---------- cape (original red cape, parented to the torso) ----------
mkProp('cape',p=>{const pv=new THREE.Group();pv.position.set(0,1.47,0);p.add(pv);p.userData.pv=pv;const M=new THREE.MeshToonMaterial({color:0xE23B3B,side:THREE.DoubleSide,gradientMap:GM});
  const m=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.74,1.05,28,1,true,PI-1.0,2.0),M);m.position.set(0,-0.525,0);pv.add(m);
});
function capeOn(t,flap=0.15){const p=props.cape;p.visible=true;p.position.set(0,0,0);p.userData.pv.rotation.x=flap+0.06*Math.sin(t*(6+flap*20))}
function SG(t,a,b,side,bgk,pose,zp=1){const k=ease(seg(t,a,b));if(side>0)return stageGuy(1.2,-0.35,bgk,pose,[0,0.4,lerp(5.2,4.5,k)],[0.4,0.3,0],zp);if(side<0)return stageGuy(-1.2,0.35,bgk,pose,[0,0.4,lerp(5.2,4.5,k)],[-0.4,0.3,0],zp);return stageGuy(0,0,bgk,pose,[0,0.35,lerp(5.6,4.6,k)],[0,0.3,0],zp)}
function cloakDiag(x,y,s,t,k){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(255,255,255,0.08)';g.strokeStyle='#3FF0FF';g.lineWidth=8;g.setLineDash([16,12]);g.beginPath();g.arc(0,0,170,0,7);g.fill();g.stroke();g.setLineDash([]);
  g.fillStyle='#05060C';g.beginPath();g.arc(0,0,120,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,34,20,0,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(4,0,10,0,7);g.fill();
  g.lineCap='round';for(let i=-3;i<=3;i++){const y0=i*55;g.strokeStyle='#FFE14D';g.lineWidth=8;g.beginPath();const pk=Math.min(1,((t*0.9)%1)*1.3)*k;const pts=[];for(let j=0;j<=60;j++){const u=j/60,xx=lerp(-520,520,u);const d=Math.max(0,1-Math.abs(xx)/260);const yy=y0+Math.sign(y0||1)*Math.max(0,(190-Math.abs(y0))*Math.sin(PI*Math.min(1,Math.max(0,(xx+260)/520))))*(Math.abs(xx)<260?1:0);pts.push([xx,Math.abs(y0)<200?yy:y0])}
    const n=Math.floor(pts.length*pk);if(n>1){g.moveTo(...pts[0]);for(let j=1;j<n;j++)g.lineTo(...pts[j]);g.stroke()}}g.restore()}
function lockers2D(t){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#E9E3F2');gr.addColorStop(1,'#C9BFDA');g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle='#B7AA8F';g.fillRect(0,H*0.78,W,H*0.22);
  for(let i=0;i<14;i++){const x=i*150-((t*40)%150);g.fillStyle=i%2?'#3FA8FF':'#2E86DE';g.strokeStyle='#111';g.lineWidth=5;g.fillRect(x,H*0.18,140,H*0.6);g.strokeRect(x,H*0.18,140,H*0.6);g.fillStyle='rgba(0,0,0,0.3)';for(let k=0;k<4;k++)g.fillRect(x+30,H*0.22+k*16,80,6);g.fillStyle='#ddd';g.fillRect(x+110,H*0.45,10,40)}}
function roadCut(x,y,w,sink,t){g.save();g.fillStyle='#3E3C4A';g.fillRect(x-w/2,y,w,90);g.fillStyle='#7A6A55';g.fillRect(x-w/2,y+90,w,260);g.strokeStyle='#111';g.lineWidth=6;g.strokeRect(x-w/2,y,w,350);g.fillStyle='#FFD23F';for(let i=0;i<6;i++)g.fillRect(x-w/2+40+i*w/6,y+40,w/12,10);
  if(sink>0){g.fillStyle='#1E1C24';g.beginPath();g.moveTo(x-90,y);g.lineTo(x-70,y+sink*1.1);g.lineTo(x+70,y+sink*1.1);g.lineTo(x+90,y);g.fill();g.strokeStyle='#111';g.lineWidth=5;for(let i=0;i<6;i++){g.beginPath();g.moveTo(x+(i<3?-90:90),y+i%3*10);g.lineTo(x+(i<3?-1:1)*(140+i*12),y+30+i*18);g.stroke()}}g.restore()}
function scoreDuo(x,y,s,a,b,ka,kb,t){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,1100,420,'rgba(10,10,18,0.92)','#FFD23F',40);txt('SUPERPOWERS',-270,-130,52,{fill:'#FFB3B3',stroke:0});txt('SCIENCE',270,-130,52,{fill:'#BFFFC8',stroke:0});g.fillStyle='#FFD23F';g.fillRect(-4,-170,8,330);
  if(ka>0){g.save();g.translate(-270,40);g.scale(backOut(clamp(ka)),backOut(clamp(ka)));txt(String(a),0,0,240,{fill:'#FF4A4A',sw:26});g.restore()}if(kb>0){g.save();g.translate(270,40);g.scale(backOut(clamp(kb)),backOut(clamp(kb)));txt(String(b),0,0,240,{fill:'#5BE37A',sw:26});g.restore()}g.restore()}
function supEnd(tg){vignette();hudSup(tg);cap16(tg)}
