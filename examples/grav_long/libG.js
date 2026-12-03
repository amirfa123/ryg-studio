// ===== libG: gravity long-form (2026-12-03) =====
// gravity value over global time (chapter starts from timing.json; ramps during chapter cards)
const GST=[0.0,20.589,50.429,80.766,115.658,146.083,181.237,209.364],GEND=241.478;
const GVAL=[1,0.38,0.17,0,2,10,-1,1];
function gAt(tg){let v=1;for(let i=1;i<GST.length;i++){if(tg>=GST[i]){const k=ease(seg(tg,GST[i]+0.15,GST[i]+1.3));v=lerp(GVAL[i-1],GVAL[i],k)}}if(tg<GST[1]){const M=[[7.0,0.38],[8.0,0.17],[9.0,0],[9.8,2],[10.2,10],[11.3,-1],[12.6,1]];for(const [mt,mv] of M)if(tg>=mt)v=mv}if(tg>=GST[3]+28.3&&tg<GST[4])v=lerp(0,1,ease(seg(tg,GST[3]+28.3,GST[3]+28.9)));return v}
const DMARK=[[-1,'-1G'],[0,'0'],[0.17,'MOON'],[0.38,'MARS'],[1,'1G'],[2,'2G'],[10,'10G']];
function gAng(v){const n=DMARK.length;if(v<=DMARK[0][0])return -2.36;for(let i=1;i<n;i++)if(v<=DMARK[i][0]){const f=(v-DMARK[i-1][0])/(DMARK[i][0]-DMARK[i-1][0]);return -2.36+4.72*((i-1+f)/(n-1))}return 2.36}
function gCol(v){return v<0?'#B07CFF':v<0.1?'#3FF0FF':v<0.5?'#FF8A3D':v<1.5?'#5BE37A':v<5?'#FFD23F':'#FF4A4A'}
function gStr(v){return Math.abs(v)<0.005?'0':(Math.abs(v)<1?v.toFixed(2):(Math.abs(v-Math.round(v))<0.05?String(Math.round(v)):v.toFixed(1)))}
// big chunky dial
function dial2D(x,y,R,v,t,o={}){g.save();g.translate(x,y);const wob=o.wob?0.04*Math.sin(t*40):0;
  g.fillStyle='#22222C';g.strokeStyle='#111';g.lineWidth=R*0.08;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();
  g.fillStyle='#F4F4F8';g.beginPath();g.arc(0,0,R*0.86,0,7);g.fill();
  const n=DMARK.length;for(let i=0;i<n;i++){const a=-2.36+4.72*i/(n-1)-PI/2;const col=gCol(DMARK[i][0]);g.strokeStyle=col;g.lineWidth=R*0.09;g.beginPath();g.arc(0,0,R*0.74,a-0.18,a+0.18);g.stroke();
    g.save();g.translate(Math.cos(a)*R*0.5,Math.sin(a)*R*0.5);txt(DMARK[i][1],0,0,R*(DMARK[i][1].length>3?0.1:0.13),{fill:'#111',stroke:0});g.restore()}
  const a=gAng(v)+wob;g.save();g.rotate(a);g.fillStyle='#FF2A4A';g.strokeStyle='#111';g.lineWidth=R*0.03;g.beginPath();g.moveTo(-R*0.07,0);g.lineTo(0,-R*0.8);g.lineTo(R*0.07,0);g.closePath();g.fill();g.stroke();g.restore();
  g.fillStyle='#111';g.beginPath();g.arc(0,0,R*0.12,0,7);g.fill();
  if(o.label!==false){g.fillStyle=gCol(v);g.strokeStyle='#111';g.lineWidth=R*0.04;rr(-R*0.55,R*1.02,R*1.1,R*0.4,R*0.13);g.fill();g.stroke();txt(gStr(v)+' G',0,R*1.22,R*0.28,{fill:'#111',stroke:0})}
  g.restore()}
// HUD: top-right gravity readout + chapter pips
function hud(tg,show=1){if(!show||tg>GST[7]+0.5&&tg<GST[7]+1.5)return;const v=gAt(tg);const x=W-235,y=70;
  g.save();g.fillStyle='rgba(10,12,30,0.8)';rr(x-195,y-46,390,92,46);g.fill();g.strokeStyle=gCol(v);g.lineWidth=5;g.stroke();g.restore();
  dial2D(x-140,y,36,v,tg,{label:false});txt('GRAVITY',x-10,y-20,24,{fill:'#BFC6D8',stroke:0});txt(gStr(v)+' G',x+40,y+14,52,{fill:gCol(v),stroke:0});
  for(let i=1;i<8;i++){const px=x-130+i*34,py=y+64,on=tg>=GST[i];g.fillStyle=on?YEL:'rgba(255,255,255,0.3)';g.beginPath();g.arc(px,py,9,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=3;g.stroke()}}
// chapter intro (card during the 1.5 s gap) + G number slam
function chIntro(t,n,big,title,col){chSlam(t,0,0.75,big,'LEVEL '+n,col);chCard(t,0.7,1.6,'LEVEL '+n,title,col)}
// stars bg css
const STARBG='radial-gradient(2px 2px at 12% 18%,#fff,transparent),radial-gradient(2px 2px at 32% 9%,#fff,transparent),radial-gradient(3px 3px at 52% 26%,#fff,transparent),radial-gradient(2px 2px at 71% 14%,#fff,transparent),radial-gradient(2px 2px at 86% 31%,#fff,transparent),radial-gradient(2px 2px at 22% 40%,#fff,transparent),radial-gradient(3px 3px at 92% 8%,#fff,transparent),radial-gradient(2px 2px at 64% 44%,#fff,transparent),radial-gradient(2px 2px at 6% 52%,#fff,transparent),radial-gradient(2px 2px at 44% 50%,#cfe,transparent)';
const MOONBG=STARBG+',linear-gradient(#03040C 0%,#0B0D24 64%,#9A9AA4 64%,#6A6A74 100%)';
const MARSBG='linear-gradient(#F2A15E 0%,#E47A3E 45%,#B8502A 64%,#C9643A 64%,#8E3A1E 100%)';
const SPACEBG=STARBG+',radial-gradient(circle at 50% 50%,#1A1450,#05061A 75%)';
// planets
function planet2D(x,y,R,kind,rot=0){if(kind==='earth'){earth2D(x,y,R,rot);return}g.save();g.translate(x,y);const C=kind==='mars'?['#E0703A','#B4502A','#F29A5E']:['#C9C9CF','#9A9AA4','#E4E4EA'];
  g.fillStyle=C[0];g.strokeStyle='#111';g.lineWidth=R*0.06;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.save();g.clip();
  for(let i=0;i<9;i++){const a=hash(i*3)*7+rot,d=hash(i*5)*R*0.8;g.fillStyle=i%2?C[1]:C[2];g.beginPath();g.arc(Math.cos(a)*d,Math.sin(a)*d*0.8,R*(0.08+hash(i*7)*0.14),0,7);g.fill()}
  g.fillStyle='rgba(0,0,0,0.25)';g.beginPath();g.arc(R*0.35,R*0.3,R*1.0,0,7);g.fill();g.restore();g.beginPath();g.arc(0,0,R,0,7);g.stroke();g.restore()}
// mountain comparison: Everest 8.8 km vs Olympus Mons 21.9 km
function mountCmp(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(10,12,30,0.88)';rr(-460,-560,920,640,30);g.fill();g.strokeStyle='#FF8A3D';g.lineWidth=6;g.stroke();
  const h1=8.8*20*Math.min(1,k*2),h2=21.9*20*ease(seg(k,0.3,1));g.lineJoin='round';
  g.fillStyle='#8FA3B8';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(-400,40);g.lineTo(-250,40-h1);g.lineTo(-100,40);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.moveTo(-250,40-h1);g.lineTo(-250-h1*0.25,40-h1*0.75);g.lineTo(-250+h1*0.25,40-h1*0.75);g.closePath();if(h1>40)g.fill();
  g.fillStyle='#D9733E';g.beginPath();g.moveTo(-60,40);g.quadraticCurveTo(170,40-h2*1.15,400,40);g.closePath();g.fill();g.stroke();
  txt('EVEREST',-250,75,32,{fill:'#fff',sw:7});txt('8.8 km',-250,30-h1-30,36,{fill:'#BFE6FF',sw:7});
  txt('OLYMPUS MONS',170,75,32,{fill:'#fff',sw:7});if(k>0.5)txt('~22 km',170,40-h2*0.6-60,44,{fill:YEL,sw:8});g.restore()}
// bone with holes
function bone2D(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#F4EEDC';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();
  rr(-150,-28,300,56,20);g.fill();g.stroke();for(const [bx,by] of [[-160,-32],[-160,32],[160,-32],[160,32]]){g.beginPath();g.arc(bx,by,40,0,7);g.fill();g.stroke()}g.fillStyle='#F4EEDC';rr(-150,-26,300,52,18);g.fill();
  const n=Math.floor(k*26);for(let i=0;i<n;i++){g.fillStyle='rgba(120,90,60,0.75)';g.beginPath();g.ellipse(-140+hash(i*3)*280,-18+hash(i*7)*36,6+hash(i)*7,4+hash(i*5)*4,0,0,7);g.fill()}g.restore()}
// Earth curve diagram: you go straight, ground curves away
function curve2D(x,y,w,k,t){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,30,0.9)';rr(-w/2,-260,w,520,30);g.fill();g.strokeStyle='#3FF0FF';g.lineWidth=6;g.stroke();
  g.save();g.beginPath();rr(-w/2,-260,w,520,30);g.clip();const Rr=w*1.25;g.fillStyle='#4CC26A';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,Rr-40,Rr,0,7);g.fill();g.stroke();
  const a=lerp(-0.3,0.32,k);g.strokeStyle='rgba(255,255,255,0.6)';g.setLineDash([18,14]);g.lineWidth=5;g.beginPath();g.moveTo(-w*0.45,-40);g.lineTo(w*0.45,-40);g.stroke();g.setLineDash([]);
  const px=lerp(-w*0.32,w*0.36,k),gy=Rr-40-Math.sqrt(Rr*Rr-px*px);person2D(px,-40-4,1.5,YEL);
  if(k>0.3){g.strokeStyle='#FF4A4A';g.lineWidth=6;g.beginPath();g.moveTo(px,-32);g.lineTo(px,gy);g.stroke();txt('40 cm',px+90,(gy-32)/2-10,40,{fill:'#FF4A4A',sw:8})}
  g.restore();txt('STRAIGHT LINE',-w*0.25,-150,36,{fill:'#fff',sw:8});arrow(-w*0.1,170,-w*0.38,120,'#FFD23F',14);txt('EARTH CURVES',-w*0.12,200,34,{fill:YEL,sw:8});g.restore()}
// atmosphere puffing off
function atmo2D(x,y,R,k,t){g.save();const hr=R*(1.12+k*0.9);const gr=g.createRadialGradient(x,y,R,x,y,hr);gr.addColorStop(0,`rgba(120,200,255,${0.7-k*0.3})`);gr.addColorStop(1,'rgba(120,200,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,hr,0,7);g.fill();
  for(let i=0;i<40;i++){const a=hash(i*3)*7,d=R*1.05+((hash(i*7)+t*0.4*k)%1)*R*1.2*k;g.fillStyle='rgba(190,230,255,0.85)';g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,5,0,7);g.fill()}g.restore();earth2D(x,y,R,t*0.2)}
// dog
function dog2D(x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='#C68A4E';g.strokeStyle='#111';g.lineWidth=6;g.lineJoin='round';
  for(const lx of [-34,-14,18,36]){rr(lx-6,10,12,34,5);g.fill();g.stroke()}g.beginPath();g.ellipse(0,0,52,28,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-50,-6);g.lineTo(-74,-30);g.stroke();
  g.beginPath();g.arc(56,-22,24,0,7);g.fill();g.stroke();g.fillStyle='#7A4E2A';g.beginPath();g.ellipse(44,-38,8,16,-0.4,0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(64,-26,4,0,7);g.arc(80,-18,5,0,7);g.fill();g.restore()}
// body silhouette with blood column. g=gravity, drain 0..1 (blood to legs)
function blood2D(x,y,s,gv,drain,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(255,255,255,0.12)';g.strokeStyle='#fff';g.lineWidth=6;
  g.beginPath();g.arc(0,-250,55,0,7);g.fill();g.stroke();rr(-70,-185,140,210,50);g.fill();g.stroke();rr(-62,20,50,200,22);g.fill();g.stroke();rr(12,20,50,200,22);g.fill();g.stroke();
  const top=lerp(-290,120,drain);g.save();g.beginPath();g.arc(0,-250,55,0,7);rr(-70,-185,140,210,50);rr(-62,20,50,200,22);rr(12,20,50,200,22);g.clip();g.fillStyle='rgba(230,40,60,0.75)';g.fillRect(-90,top,180,600);g.restore();
  const hb=1+0.12*Math.abs(Math.sin(t*(4+gv*0.8)));heart(0,-110,0.7*hb,'#FF2A4A');if(drain<0.5){arrow(95,-60,95,-230,'#FFD23F',14)}g.restore()}
// tree bending under gravity
function tree2D(x,y,s,bend,col='#4CC26A'){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#6B4226';g.lineWidth=26;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(bend*40,-120,bend*160,-220+bend*60);g.stroke();
  g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(bend*160,-250+bend*70,80,0,7);g.fill();g.stroke();g.restore()}
// stairs w/ guy dot
function stairs2D(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#E9D2A8';g.strokeStyle='#111';g.lineWidth=6;for(let i=0;i<8;i++){g.fillRect(-320+i*80,-i*50,80+ (7-i)*0+ (8-i)*0,i*50+50);g.strokeRect(-320+i*80,-i*50,80,i*50+50)}
  const st=k*7,i=Math.floor(st),f=st-i;person2D(-280+i*80+f*80,-i*50-(f>0.5?50:0)-30+(Math.sin(t*20)*2),2.2,YEL);txt('×2 WEIGHT',0,-480,56,{fill:'#FF4A4A',sw:10});g.restore()}
// pancake planet: mountains slump + thin squished atmosphere
function pancakeP(x,y,R,k,t){g.save();const hr=R*lerp(1.25,1.06,k);g.fillStyle=`rgba(120,200,255,${lerp(0.35,0.9,k)})`;g.beginPath();g.arc(x,y,hr,0,7);g.fill();g.restore();earth2D(x,y,R,t*0.15);
  g.save();g.translate(x,y);for(let i=0;i<8;i++){const a=-PI/2+(i-3.5)*0.28,h=R*lerp(0.22,0.04,k);g.save();g.rotate(a+PI/2);g.fillStyle='#8A6A4A';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.moveTo(-26,-R+6);g.lineTo(0,-R-h);g.lineTo(26,-R+6);g.closePath();g.fill();g.stroke();g.restore()}g.restore()}
// bulging Earth (equator vs pole)
function bulge2D(x,y,R,k,t){g.save();g.translate(x,y);g.scale(1+0.14*k,1-0.08*k);earth2D(0,0,R,t*0.3);g.restore();g.save();g.strokeStyle='#FFD23F';g.lineWidth=6;g.setLineDash([16,12]);g.beginPath();g.ellipse(x,y,R*(1+0.14*k),R*0.12,0,0,7);g.stroke();g.setLineDash([]);g.restore();
  arrow(x+R*1.5,y,x+R*1.2,y,'#FFD23F',14);arrow(x-R*1.5,y,x-R*1.2,y,'#FFD23F',14);txt('EQUATOR',x,y+R*1.12,40,{fill:YEL,sw:8});txt('NORTH POLE',x,y-R*1.12,40,{fill:'#BFE6FF',sw:8})}
// numeric weight panel with rolling number
function weightPanel(x,y,v,unit,label,col){panel(x,y,520,200,'rgba(10,12,30,0.9)',col,30);txt(label,x,y-60,34,{fill:'#BFC6D8',stroke:0});txt(counterNum(v)+' '+unit,x,y+20,96,{fill:col,stroke:0})}
// G-force meter (vertical)
function gMeter(x,y,h,v,max,t){panel(x,y,170,h+120,'rgba(10,12,30,0.9)','#FF4A4A',30);const f=clamp(v/max);g.save();const grd=g.createLinearGradient(0,y+h/2,0,y-h/2);grd.addColorStop(0,'#5BE37A');grd.addColorStop(0.5,'#FFD23F');grd.addColorStop(1,'#FF2A4A');g.fillStyle='#22222C';rr(x-40,y-h/2,80,h,20);g.fill();g.fillStyle=grd;rr(x-40,y+h/2-h*f,80,h*f,20);g.fill();g.restore();txt(gStr(v)+'G',x,y-h/2-36,48,{fill:'#fff',sw:8})}
// eye vision effects
function grayOut(a){if(a<=0)return;g.fillStyle=`rgba(120,120,120,${0.6*a})`;g.fillRect(0,0,W,H)}
// upside-down arrow motif
function upArrows(t,a=1,col='rgba(255,255,255,0.5)'){g.save();g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=8;for(let i=0;i<14;i++){const x=hash(i*3)*W,y=H-((hash(i*7)*H+t*700)%(H+200));g.beginPath();g.moveTo(x,y);g.lineTo(x,y-90);g.moveTo(x-20,y-60);g.lineTo(x,y-90);g.lineTo(x+20,y-60);g.stroke()}g.restore()}
// speed lines down (falling)
function speedLines(t,a=1,up=false){g.save();g.globalAlpha=a;g.strokeStyle='rgba(255,255,255,0.55)';g.lineWidth=5;for(let i=0;i<30;i++){const x=hash(i*11)*W;let y=(hash(i*5)*H+t*1600)%(H+300)-150;if(up)y=H-y;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+(up?-1:1)*120);g.stroke()}g.restore()}
// phone 2D (falling)
function phone2D(x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='#22222C';g.strokeStyle='#111';g.lineWidth=6;rr(-34,-64,68,128,14);g.fill();g.stroke();g.fillStyle='#3FC8FF';rr(-26,-52,52,100,8);g.fill();g.restore()}
// hoop 2D
function hoop2D(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=7;rr(40,-160,30,220,6);g.fill();g.stroke();g.strokeStyle='#FF6A1F';g.lineWidth=10;g.beginPath();g.ellipse(-30,0,70,14,0,0,7);g.stroke();
  g.strokeStyle='rgba(255,255,255,0.9)';g.lineWidth=4;for(let i=0;i<6;i++){const xx=-95+i*26;g.beginPath();g.moveTo(xx,6);g.lineTo(-30+(xx+30)*0.6,80);g.stroke()}g.restore()}
// ball 2D
function ball2D(x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.fillStyle='#FF7A1F';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.arc(0,0,30*s,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-30*s,0);g.lineTo(30*s,0);g.moveTo(0,-30*s);g.lineTo(0,30*s);g.stroke();g.restore()}
// kangaroo silhouette
function roo2D(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#C98A50';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.ellipse(0,0,40,60,0.3,0,7);g.fill();g.stroke();g.beginPath();g.ellipse(26,-70,18,26,0.4,0,7);g.fill();g.stroke();
  g.beginPath();g.ellipse(18,-100,6,16,0.2,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-30,40);g.quadraticCurveTo(-90,70,-120,40);g.lineWidth=12;g.stroke();g.lineWidth=6;rr(-10,50,50,14,6);g.fill();g.stroke();g.restore()}
// two figures: you + second you on back (2G)
function doubleMe(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);person2D(0,0,4,YEL);person2D(0,-150,4,'rgba(255,210,63,0.55)');txt('+1 YOU',130,-170,40,{fill:'#fff',sw:8});g.restore()}
// pilot G-suit squeeze diagram
function gsuit2D(x,y,s,sq,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#5A6A3A';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(0,-250,55,0,7);g.fillStyle='#FFCC2E';g.fill();g.stroke();g.fillStyle='#5A6A3A';rr(-70,-185,140,210,50);g.fill();g.stroke();
  const w=lerp(50,40,sq);rr(-12-w,20,w,200,22);g.fill();g.stroke();rr(12,20,w,200,22);g.fill();g.stroke();
  if(sq>0.1){for(const [ax,ay,d] of [[-140,120,1],[140,120,-1],[-150,-60,1],[150,-60,-1]]){arrow(ax,ay,ax+d*60*sq,ay,'#FFD23F',12)}txt('SQUEEZE!',0,-350,48,{fill:YEL,sw:8})}g.restore()}
// big × / ✓ style verdict tags reused: check()/cross() from lib
