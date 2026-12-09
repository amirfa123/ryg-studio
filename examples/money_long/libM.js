// ===== libM: "everyone gets $1 million" long-form (2026-12-09) =====
const MSTARTS=[0.0,17.936,46.928,77.442,107.729,138.185,166.963,196.229,224.716],MEND=246.487;
const MCOL=['#FFD23F','#5BE37A','#3FF0FF','#FF8A3D','#FF4A4A','#FFC23F','#FF3DA6','#7CFF6B','#FFD23F'];
const CASHG='#57C26A',CASHD='#2E7D3E';
BGS.cash='radial-gradient(circle at 50% 45%,#2FA85A,#073A1C 78%)';BGS.money='repeating-linear-gradient(135deg,rgba(255,255,255,0.06) 0 40px,rgba(255,255,255,0) 40px 80px),radial-gradient(circle at 50% 45%,#39C26B,#0B3D22 80%)';
BGS.desert='linear-gradient(#FFB45E 0%,#FFD38A 55%,#F6E3B0 100%)';BGS.purple='radial-gradient(circle at 50% 45%,#7A3FD0,#1A0A3A 78%)';BGS.orange='radial-gradient(circle at 50% 45%,#FF8A3D,#5A1A00 80%)';
// ---- HUD: top-right "$1M x 8.2B" + part pips ----
function hudM(tg){if(tg<MSTARTS[1]+1.9||tg>MSTARTS[8])return;let cur=1;for(let i=1;i<8;i++)if(tg>=MSTARTS[i])cur=i;const x=W-235,y=64;
  g.save();g.fillStyle='rgba(8,14,10,0.82)';rr(x-195,y-42,390,118,26);g.fill();g.strokeStyle=CASHG;g.lineWidth=5;g.stroke();
  txt('$1M × 8.2B',x,y-6,40,{fill:'#9DFFB0',stroke:0});for(let i=1;i<=7;i++){const px=x-150+(i-1)*50;g.fillStyle=i<cur?'#5BE37A':i===cur?MCOL[i]:'rgba(255,255,255,0.18)';g.beginPath();g.arc(px,y+44,i===cur?15:11,0,7);g.fill();if(i===cur){g.strokeStyle='#111';g.lineWidth=4;g.stroke()}}g.restore()}
// chapter slam: 2 s card over a 3D/2D backdrop
function mIntro(t,n,title,col){chSlam(t,0,1.98,title,n===8?'THE VERDICT':'PART '+n,col);if(t<1.98){const k=easeOut(seg(t,0.1,0.4));g.save();g.globalAlpha=1-seg(t,1.8,1.98);bill2D(W*0.1,H*0.13,lerp(0.2,0.9,k),-0.2+0.1*Math.sin(t*6));bill2D(W*0.9,H*0.13,lerp(0.2,0.9,k),0.2-0.1*Math.sin(t*6));g.restore()}}
// ---- 2D money props (original designs) ----
function bill2D(x,y,s,rot=0,val='100'){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='#BFE8B8';g.strokeStyle='#123A1E';g.lineWidth=7;rr(-130,-60,260,120,12);g.fill();g.stroke();
  g.strokeStyle='#4E9A5C';g.lineWidth=4;rr(-114,-46,228,92,8);g.stroke();g.fillStyle='#7CC38A';g.beginPath();g.ellipse(0,0,38,40,0,0,7);g.fill();g.strokeStyle='#2E7D3E';g.lineWidth=4;g.stroke();
  txt('$',0,2,52,{fill:'#1E5A2C',stroke:0});txt(val,-84,-26,26,{fill:'#1E5A2C',stroke:0});txt(val,84,28,26,{fill:'#1E5A2C',stroke:0});g.restore()}
function stack2D(x,y,s,n=6,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);for(let i=0;i<n;i++){g.fillStyle=i%2?'#9AD69A':'#B5E4AE';g.strokeStyle='#123A1E';g.lineWidth=5;rr(-120,40-i*14,240,22,6);g.fill();g.stroke()}
  g.fillStyle='#FFD23F';g.fillRect(-26,40-(n-1)*14-2,52,(n)*14+10);g.strokeStyle='#111';g.lineWidth=4;g.strokeRect(-26,40-(n-1)*14-2,52,(n)*14+10);g.restore()}
function billRain(t,t0,n=40,d=3,spread=1){const k=t-t0;if(k<0||k>d)return;for(let i=0;i<n;i++){const x=(hash(i*3.7)*1.2-0.1)*W*spread+W*(1-spread)/2,sp=260+hash(i*1.3)*260,y=-120+((k*sp+hash(i*9.1)*H*1.1)%(H+240));bill2D(x+Math.sin(k*3+i)*40,y,0.45+hash(i)*0.3,Math.sin(k*4+i*2)*0.8)}}
function priceTag(x,y,s,str,col='#FFD23F',rot=-0.08){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.font='900 64px Inter';const w=Math.max(200,g.measureText(str).width+90);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-w/2,-50);g.lineTo(w/2-40,-50);g.lineTo(w/2,0);g.lineTo(w/2-40,50);g.lineTo(-w/2,50);g.closePath();g.fill();g.stroke();
  g.fillStyle='#fff';g.beginPath();g.arc(w/2-38,0,10,0,7);g.fill();g.stroke();txt(str,-20,4,64,{fill:'#111',stroke:0});g.restore()}
function burger2D(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=8;g.fillStyle='#E8A33D';g.beginPath();g.arc(0,-10,95,PI,0);g.closePath();g.fill();g.stroke();g.fillStyle='#FFF2C2';for(let i=0;i<7;i++){g.beginPath();g.ellipse(-60+i*20,-60+(i%2)*14,6,3,0.5,0,7);g.fill()}
  g.fillStyle='#5BC26A';g.beginPath();for(let i=0;i<=10;i++)g.lineTo(-105+i*21,i%2?12:0);g.lineTo(105,20);g.lineTo(-105,20);g.closePath();g.fill();g.stroke();g.fillStyle='#FFD23F';g.fillRect(-100,18,200,14);g.strokeRect(-100,18,200,14);
  g.fillStyle='#6B3A22';rr(-100,32,200,30,14);g.fill();g.stroke();g.fillStyle='#E8A33D';rr(-95,62,190,34,16);g.fill();g.stroke();g.restore()}
function sandwich2D(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=8;g.fillStyle='#F2D199';g.beginPath();g.moveTo(-120,40);g.lineTo(0,-90);g.lineTo(120,40);g.closePath();g.fill();g.stroke();
  g.fillStyle='#5BC26A';g.fillRect(-118,40,236,14);g.fillStyle='#FF6B6B';g.fillRect(-118,54,236,14);g.fillStyle='#FFD23F';g.fillRect(-118,68,236,12);g.strokeRect(-118,40,236,40);g.fillStyle='#F2D199';rr(-122,80,244,30,8);g.fill();g.stroke();g.restore()}
function printer2D(x,y,s,t,on=1){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#3A4258';g.strokeStyle='#111';g.lineWidth=9;rr(-170,-110,340,200,24);g.fill();g.stroke();g.fillStyle='#262C3C';rr(-130,60,260,30,8);g.fill();
  g.fillStyle=on?'#5BE37A':'#555';g.beginPath();g.arc(120,-70,14,0,7);g.fill();g.fillStyle='#FFD23F';rr(-140,-80,160,50,10);g.fill();txt('$$$',-60,-54,34,{fill:'#111',stroke:0});
  for(let i=0;i<3;i++){const gx=-60+i*60;g.save();g.translate(gx,-10);g.rotate(on?t*6+i:0);g.strokeStyle='#8A93AA';g.lineWidth=8;g.beginPath();g.arc(0,0,20,0,7);g.stroke();g.beginPath();g.moveTo(-20,0);g.lineTo(20,0);g.stroke();g.restore()}
  g.restore();if(on)for(let i=0;i<5;i++){const p=((t*1.8+i/5)%1);bill2D(x+s*(-40+p*20),y+s*(90+p*260),s*0.55,0.2+p*0.6)}}
function pyramid2D(x,y,s,col='#E9C46A',lab){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-150,100);g.lineTo(0,-100);g.lineTo(150,100);g.closePath();g.fill();g.stroke();
  g.fillStyle='rgba(0,0,0,0.15)';g.beginPath();g.moveTo(0,-100);g.lineTo(150,100);g.lineTo(40,100);g.closePath();g.fill();if(lab)txt(lab,0,50,40,{fill:'#111',stroke:0});g.restore()}
function cashPyramid2D(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=CASHG;g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-150,100);g.lineTo(0,-100);g.lineTo(150,100);g.closePath();g.fill();g.stroke();
  g.save();g.clip();g.strokeStyle='rgba(20,60,30,0.5)';g.lineWidth=4;for(let i=-100;i<100;i+=18){g.beginPath();g.moveTo(-160,i);g.lineTo(160,i);g.stroke()}g.restore();txt('$',0,40,70,{fill:'#E8FFE8',sw:10});g.restore()}
function moonTower(x,yb,ytop,k,t){// a stack of cash from Earth up to the Moon
  const hgt=(yb-ytop)*k;earth2D(x,yb+90,120,t*0.2);g.save();g.fillStyle=CASHG;g.strokeStyle='#111';g.lineWidth=6;rr(x-26,yb-hgt-30,52,hgt+30,6);g.fill();g.stroke();g.strokeStyle='rgba(10,50,20,0.45)';g.lineWidth=3;for(let yy=yb-30;yy>yb-hgt-30;yy-=14){g.beginPath();g.moveTo(x-24,yy);g.lineTo(x+24,yy);g.stroke()}g.restore();
  g.save();g.fillStyle='#E8E8F0';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(x,ytop-70,70,0,7);g.fill();g.stroke();g.fillStyle='#C5C5D2';for(const [a,b,r] of [[-20,-80,14],[22,-58,10],[-6,-46,8]]){g.beginPath();g.arc(x+a,ytop+b+10,r,0,7);g.fill()}g.restore()}
function note2D(x,y,s,big,sub,rot=0,col='#E7D7FF'){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#2A1A4A';g.lineWidth=8;rr(-300,-130,600,260,16);g.fill();g.stroke();g.strokeStyle='#7A5AC0';g.lineWidth=4;rr(-280,-112,560,224,10);g.stroke();
  g.fillStyle='#B79CFF';g.beginPath();g.arc(-215,0,55,0,7);g.fill();txt('$',-215,4,56,{fill:'#4A2A8A',stroke:0});txt(big,50,-20,40,{fill:'#3A1A7A',stroke:0});txt(sub,50,46,24,{fill:'#3A1A7A',stroke:0});g.restore()}
function goldBar2D(x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='#FFC93C';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(-80,30);g.lineTo(-56,-24);g.lineTo(56,-24);g.lineTo(80,30);g.closePath();g.fill();g.stroke();g.fillStyle='#FFE58A';g.beginPath();g.moveTo(-56,-24);g.lineTo(56,-24);g.lineTo(46,-6);g.lineTo(-46,-6);g.closePath();g.fill();g.restore()}
function coin2D(x,y,s,rot=0){g.save();g.translate(x,y);g.scale(s*Math.max(0.15,Math.abs(Math.cos(rot))),s);g.fillStyle='#FFC93C';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.arc(0,0,40,0,7);g.fill();g.stroke();g.strokeStyle='#C99A1E';g.lineWidth=4;g.beginPath();g.arc(0,0,28,0,7);g.stroke();g.restore()}
function coinRain(t,t0,n=30,d=2.5){const k=t-t0;if(k<0||k>d)return;for(let i=0;i<n;i++){const x=hash(i*5.1)*W,y=-80+((k*(420+hash(i)*300)+hash(i*2.2)*H)%(H+160));coin2D(x,y,0.6+hash(i*7)*0.5,k*6+i)}}
function camel2D(x,y,s,t,bag=1){g.save();g.translate(x,y);g.scale(s,s);const st=Math.sin(t*6);g.strokeStyle='#111';g.lineWidth=7;g.fillStyle='#D9A05B';
  for(const [lx,ph] of [[-50,0],[-30,PI],[40,PI],[60,0]]){g.save();g.translate(lx,30);g.rotate(0.25*Math.sin(t*6+ph));g.fillRect(-7,0,14,80);g.strokeRect(-7,0,14,80);g.restore()}
  g.beginPath();g.ellipse(0,10,85,40,0,0,7);g.fill();g.stroke();g.beginPath();g.ellipse(-10,-30,34,30,0,PI,0);g.fill();g.stroke();g.beginPath();g.moveTo(70,0);g.quadraticCurveTo(110,-40,105,-80);g.lineTo(125,-80);g.quadraticCurveTo(135,-30,85,15);g.closePath();g.fill();g.stroke();
  g.beginPath();g.ellipse(120,-86,24,14,0.2,0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(126,-90,3,0,7);g.fill();
  if(bag){for(const bx of [-40,30]){g.fillStyle='#FFC93C';g.beginPath();g.arc(bx,-2+st*2,22,0,7);g.fill();g.stroke();txt('$',bx,0+st*2,22,{fill:'#7A5200',stroke:0})}}g.restore()}
function crown2D(x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='#FFC93C';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-80,40);g.lineTo(-90,-40);g.lineTo(-40,0);g.lineTo(0,-60);g.lineTo(40,0);g.lineTo(90,-40);g.lineTo(80,40);g.closePath();g.fill();g.stroke();
  for(const [cx,c] of [[-40,'#FF3DA6'],[0,'#3FF0FF'],[40,'#5BE37A']]){g.fillStyle=c;g.beginPath();g.arc(cx,22,10,0,7);g.fill();g.stroke()}g.restore()}
function lineChart(x,y,w,h,k,pts,col='#FFC93C',labs){panel(x+w/2,y+h/2,w+80,h+110,'rgba(10,12,30,0.9)',col,28);g.save();g.strokeStyle='rgba(255,255,255,0.25)';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h);g.lineTo(x+w,y+h);g.stroke();
  const n=pts.length,m=Math.max(1,Math.floor(k*(n-1)*100)/100);g.strokeStyle=col;g.lineWidth=12;g.lineCap='round';g.lineJoin='round';g.beginPath();for(let i=0;i<=Math.floor(m);i++){const px=x+w*i/(n-1),py=y+h*(1-pts[i]);i?g.lineTo(px,py):g.moveTo(px,py)}
  const f=m-Math.floor(m),i0=Math.floor(m);if(i0<n-1&&f>0){const px=x+w*(i0+f)/(n-1),py=y+h*(1-lerp(pts[i0],pts[i0+1],f));g.lineTo(px,py)}g.stroke();
  if(labs)labs.forEach(([i,s])=>txt(s,x+w*i/(n-1),y+h+38,30,{fill:'#fff',stroke:0}));g.restore()}
function cow2D(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=7;g.fillStyle='#fff';for(const [lx,ph] of [[-55,0],[-30,PI],[35,PI],[60,0]]){g.save();g.translate(lx,30);g.rotate(0.15*Math.sin(t*5+ph));g.fillRect(-9,0,18,60);g.strokeRect(-9,0,18,60);g.restore()}
  g.beginPath();g.ellipse(0,10,90,48,0,0,7);g.fill();g.stroke();g.fillStyle='#222';g.beginPath();g.ellipse(-30,0,22,16,0.3,0,7);g.fill();g.beginPath();g.ellipse(30,22,18,13,-0.3,0,7);g.fill();
  g.fillStyle='#fff';g.beginPath();g.ellipse(100,-20,34,30,0,0,7);g.fill();g.stroke();g.fillStyle='#FFB3C6';g.beginPath();g.ellipse(118,-8,18,12,0,0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(96,-30,4,0,7);g.fill();
  g.fillStyle='#E8D8B0';g.beginPath();g.moveTo(84,-46);g.lineTo(74,-70);g.lineTo(92,-50);g.fill();g.stroke();g.restore()}
function hammer2D(x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='#A0652A';g.strokeStyle='#111';g.lineWidth=6;rr(-10,-20,20,140,6);g.fill();g.stroke();g.fillStyle='#8A93AA';rr(-55,-50,110,40,8);g.fill();g.stroke();g.restore()}
function shop2D(x,y,s,open=1,t=0){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=8;g.fillStyle='#FFE9C2';g.fillRect(-140,-60,280,160);g.strokeRect(-140,-60,280,160);
  for(let i=0;i<7;i++){g.fillStyle=i%2?'#FF4A4A':'#fff';g.beginPath();g.moveTo(-150+i*43,-60);g.lineTo(-150+(i+1)*43,-60);g.lineTo(-150+(i+1)*43,-30+6*Math.sin(t*4+i));g.lineTo(-150+i*43,-30+6*Math.sin(t*4+i));g.closePath();g.fill();g.stroke()}
  g.fillStyle='#7FD3FF';g.fillRect(-110,0,120,70);g.strokeRect(-110,0,120,70);g.fillStyle='#A0652A';g.fillRect(40,-4,70,104);g.strokeRect(40,-4,70,104);
  if(open){g.fillStyle='#5BE37A';rr(-90,-110,180,46,12);g.fill();g.stroke();txt('OPEN',0,-86,34,{fill:'#111',stroke:0})}g.restore()}
function ticket2D(x,y,s,rot=0,lab='$'){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(-150,-60);g.lineTo(150,-60);g.lineTo(150,-20);g.arc(150,0,20,-PI/2,PI/2,true);g.lineTo(150,60);g.lineTo(-150,60);g.lineTo(-150,20);g.arc(-150,0,20,PI/2,-PI/2,true);g.closePath();g.fill();g.stroke();
  g.setLineDash([10,10]);g.beginPath();g.moveTo(80,-56);g.lineTo(80,56);g.stroke();g.setLineDash([]);txt(lab,-30,4,56,{fill:'#111',stroke:0});txt('ADMIT 1',112,0,18,{fill:'#111',stroke:0});g.restore()}
function chest2D(x,y,s,open=1,t=0){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#111';g.lineWidth=8;if(open){for(let i=0;i<10;i++){const a=-PI/2+(hash(i)-0.5)*1.6;g.save();g.globalAlpha=0.5+0.5*Math.sin(t*5+i);g.strokeStyle='#FFF2A0';g.lineWidth=10;g.beginPath();g.moveTo(0,-30);g.lineTo(Math.cos(a)*220,-30+Math.sin(a)*220);g.stroke();g.restore()}
  g.fillStyle='#FFC93C';g.beginPath();g.ellipse(0,-30,110,40,0,PI,0);g.fill();g.stroke();for(const [cx,c] of [[-40,'#FF3DA6'],[10,'#3FF0FF'],[50,'#5BE37A']]){g.fillStyle=c;g.beginPath();g.arc(cx,-46,14,0,7);g.fill();g.stroke()}}
  g.fillStyle='#A0652A';rr(-130,-30,260,130,14);g.fill();g.stroke();g.fillStyle='#FFC93C';g.fillRect(-130,10,260,16);g.strokeRect(-130,10,260,16);rr(-20,0,40,44,6);g.fill();g.stroke();
  g.fillStyle='#8A5A2E';if(!open){g.beginPath();g.ellipse(0,-30,130,46,0,PI,0);g.fill();g.stroke()}g.restore()}
function lamp2D(x,y,s,t,smoke=0){g.save();g.translate(x,y);g.scale(s,s);if(smoke>0){for(let i=0;i<8;i++){const p=(i/8);g.save();g.globalAlpha=smoke*(0.85-p*0.5);g.fillStyle=i%2?'#7FD3FF':'#B79CFF';g.beginPath();g.arc(110+Math.sin(t*3+i)*30*p,-40-p*260*smoke,30+p*50,0,7);g.fill();g.restore()}}
  g.fillStyle='#FFC93C';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.ellipse(0,0,110,46,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(90,-10);g.quadraticCurveTo(140,-20,150,-50);g.lineTo(130,-46);g.quadraticCurveTo(120,-20,90,10);g.closePath();g.fill();g.stroke();
  g.beginPath();g.moveTo(-100,-6);g.quadraticCurveTo(-170,-30,-150,30);g.quadraticCurveTo(-140,10,-100,14);g.stroke();g.fillStyle='#FFE58A';g.beginPath();g.ellipse(0,-44,40,14,0,0,7);g.fill();g.stroke();rr(-30,40,60,20,6);g.fill();g.stroke();g.restore()}
function debtBar(x,y,k,lab,col){panel(x,y,640,170,'rgba(10,12,30,0.9)',col,28);txt(lab,x,y-42,38,{fill:'#fff',stroke:0});bar(x-280,y+10,560,48,k,col)}
function timer15(x,y,R,t){clockFace?clockFace(x,y,R,(t*90)%12,0):0}
function bigMoney(str,x,y,size,t,t0,col='#5BE37A'){bigWord(str,x,y,size,t,t0,col)}
function digitRoll(v,x,y,size,col){txt(v,x,y,size,{fill:col,sw:size*0.16})}
// ---- 3D: cash brick pile + store with shelves ----
function cashPile(){const s=scene('stage');if(!s.cash){const gr=new THREE.Group();gr.visible=false;s.S.add(gr);s.cash=gr;s.bricks=[];const M=toon(0x6FCB7A),B=toon(0xF4F1E0);
  for(let lv=0;lv<7;lv++){const n=7-lv;for(let i=0;i<n;i++)for(let j=0;j<Math.max(1,n-2);j++){const b=new THREE.Group();b.position.set((i-(n-1)/2)*0.52,0.07+lv*0.14,(j-(Math.max(1,n-2)-1)/2)*0.28);part(b,new THREE.BoxGeometry(0.5,0.13,0.26),M,[0,0,0],[1,1,1],[0,0,0],0.008);part(b,new THREE.BoxGeometry(0.1,0.135,0.265),B,[0,0,0],[1,1,1],[0,0,0],0);gr.add(b);s.bricks.push(b)}}}return s}
function showCash(k,x=0,y=-1.55,z=-0.8,sc=1){const s=cashPile();s.cash.visible=true;s.cash.position.set(x,y,z);s.cash.scale.setScalar(sc);const n=Math.round(s.bricks.length*clamp(k));s.bricks.forEach((b,i)=>b.visible=i<n);return s}
function hideCash(){const s=SC.stage;if(s&&s.cash)s.cash.visible=false}
BUILD.shop=()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(40,40),toon(0xE9E3F2),[0,0,0],[1,1,1],[-PI/2,0,0],0);
  for(let i=-10;i<10;i++)part(S,new THREE.PlaneGeometry(0.05,40),basic(0xCFC6DE),[i*1.0,0.003,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(40,8),toon(0xFFD9A0),[0,4,-3.6],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(40,0.5),toon(0xFF6B6B),[0,3.2,-3.58],[1,1,1],[0,0,0],0);
  const pal=[0xFF4A4A,0x3FA8FF,0xFFD23F,0x5BE37A,0xFF8A3D,0xB07CFF,0xFF3DA6,0x3FF0FF];o.items=[];o.units=[];
  for(const ux of [-3.2,0,3.2]){const u=new THREE.Group();u.position.set(ux,0,-3.0);S.add(u);o.units.push(u);part(u,new THREE.BoxGeometry(2.8,2.6,0.08),toon(0xF4F4F8),[0,1.3,-0.3],[1,1,1],[0,0,0],0.008);
    for(const sx of [-1.4,1.4])part(u,new THREE.BoxGeometry(0.08,2.6,0.7),toon(0xC9CDD6),[sx,1.3,0],[1,1,1],[0,0,0],0.008);
    for(let sh=0;sh<4;sh++){const y=0.25+sh*0.65;part(u,new THREE.BoxGeometry(2.8,0.06,0.7),toon(0xC9CDD6),[0,y,0],[1,1,1],[0,0,0],0.006);
      for(let i=0;i<6;i++){const k=o.items.length;const h=0.3+hash(k*1.7)*0.18,w=0.32;const b=new THREE.Group();b.position.set(-1.12+i*0.45,y+0.03,0.02);u.add(b);const sp=hash(k*2.3)<0.35;
        if(sp)part(b,new THREE.CylinderGeometry(0.13,0.13,h,16),toon(pal[k%8]),[0,h/2,0],[1,1,1],[0,0,0],0.006);else part(b,new THREE.BoxGeometry(w,h,0.3),toon(pal[(k*3)%8]),[0,h/2,0],[1,1,1],[0,0,0],0.006);
        part(b,new THREE.BoxGeometry(w*0.7,0.08,0.01),toon(0xffffff),[0,h*0.55,sp?0.135:0.155],[1,1,1],[0,0,0],0);o.items.push(b)}}}
  const ct=new THREE.Group();ct.position.set(2.6,0,0.6);S.add(ct);part(ct,new THREE.BoxGeometry(1.6,1.0,0.7),toon(0x3A4258),[0,0.5,0],[1,1,1],[0,0,0],0.01);part(ct,new THREE.BoxGeometry(1.7,0.06,0.8),toon(0xF4F4F8),[0,1.02,0],[1,1,1],[0,0,0],0.006);
  part(ct,new THREE.BoxGeometry(0.4,0.3,0.3),toon(0x22222C),[0.3,1.2,0],[1,1,1],[0,0,0],0.006);o.counter=ct;
  o.stock=(f)=>{o.items.forEach((b,i)=>b.visible=hash(i*4.7+1)<f)};
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,100);o.shot=(p,l,bgk='linear-gradient(#FFE7C2,#FFD08A)')=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(o.S,o.cam)};return o};
function mbase(){ebase();hideCash()}
let t0g=0;function stageGuy(x,ry,bgk,pose,cam,look,zp=1){const S=scene('stage');putGuy(S.S,x,-1.55,0,ry);setBG(bgk);guy.pose({...guy.life(t0g),...pose});shotZ(S,cam,look,zp);return S}
function mcard(x,y,s,lab,col,draw,t,t0){const p=pop(t,t0);if(p<=0)return;g.save();g.translate(x,y+8*Math.sin(t*4+x));g.scale(s*p,s*p);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;rr(-150,-190,300,380,30);g.fill();g.stroke();g.fillStyle=col;rr(-150,-190,300,90,30);g.fill();g.stroke();txt(lab,0,-145,lab.length>9?30:40,{fill:'#111',stroke:0});draw();g.restore();
  if(t>t0+0.35){g.save();g.translate(x+90*s,y+130*s);g.rotate(-0.15);const k=easeOut(seg(t,t0+0.35,t0+0.55));g.scale(lerp(2,1,k)*s,lerp(2,1,k)*s);g.globalAlpha=k;g.fillStyle=CASHG;g.strokeStyle='#111';g.lineWidth=8;rr(-110,-44,220,88,16);g.fill();g.stroke();txt('$1M',0,4,60,{fill:'#fff',sw:10});g.restore()}}
