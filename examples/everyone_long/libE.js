// ===== libE: "What if all 8 billion people did the same thing at once?" (long-form 2026-12-07) =====
const ESTARTS=[0.0,22.713,56.338,92.799,131.469,170.107,201.167,231.198],EEND=263.172;
const ACT=['JUMP','SCREAM','FLUSH','KETTLE','RUN EAST','SQUEEZE'];
const ACOL=['#FFD23F','#FF3DA6','#3FA8FF','#FF8A3D','#5BE37A','#B07CFF'];
const ORG='#FF8A3D',PURP='#B07CFF',BLU='#3FA8FF';
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const SKYD='linear-gradient(#3E9BFF 0%,#8FD2FF 55%,#E6F7FF 100%)',SPACEB='radial-gradient(circle at 50% 50%,#1A1F55,#05061A 75%)';
const PEEPC=[0xFF5E8A,0x3FA8FF,0x5BE37A,0xFFB13D,0xB59CFF,0xFF7A2B,0x2FD0C0,0xF2F2F2],SKINS=[0xF1C27D,0xC68C5A,0x8D5524,0xFFDBAC,0xE0AC69];

// ---------- 2D: action icons ----------
function personDot(x,y,s,col='#FF5E8A',skin='#F1C27D'){g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=4*s;rr(x-14*s,y-10*s,28*s,40*s,14*s);g.fill();g.stroke();g.fillStyle=skin;g.beginPath();g.arc(x,y-24*s,13*s,0,7);g.fill();g.stroke()}
function actIcon(k,x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=ACOL[k];g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,0,70,0,7);g.fill();g.stroke();
  g.lineWidth=6;
  if(k===0){const h=8*Math.abs(Math.sin(t*6));personDot(0,10-h,1.3,'#3FA8FF');g.strokeStyle='#111';g.lineWidth=7;for(const dx of [-38,38]){g.beginPath();g.moveTo(dx,30);g.lineTo(dx,-20);g.stroke();g.beginPath();g.moveTo(dx-12,-8);g.lineTo(dx,-22);g.lineTo(dx+12,-8);g.stroke()}}
  else if(k===1){g.fillStyle='#fff';g.beginPath();g.arc(-12,0,34,0,7);g.fill();g.stroke();g.fillStyle='#7A1E2E';g.beginPath();g.ellipse(-12,8,16,20,0,0,7);g.fill();g.stroke();g.strokeStyle='#111';g.lineWidth=6;for(let i=0;i<3;i++){g.beginPath();g.arc(-12,4,48+i*14+4*Math.sin(t*8),-0.6,0.6);g.stroke()}}
  else if(k===2){toiletShape(0,4,0.55)}
  else if(k===3){kettleShape(0,8,0.5,t)}
  else if(k===4){personDot(-16,14,1.1,'#FF5E8A');g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-4,-40);g.lineTo(44,-40);g.stroke();g.fillStyle='#111';g.beginPath();g.moveTo(52,-40);g.lineTo(34,-54);g.lineTo(34,-26);g.fill();txt('E',30,20,40,{fill:'#111',stroke:0})}
  else{g.fillStyle='#FFE14D';g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.moveTo(-34,-14);g.lineTo(6,-34);g.lineTo(40,-18);g.lineTo(0,2);g.closePath();g.fill();g.stroke();g.fillStyle='#E0B800';g.beginPath();g.moveTo(-34,-14);g.lineTo(0,2);g.lineTo(0,44);g.lineTo(-34,28);g.closePath();g.fill();g.stroke();g.fillStyle='#C99A00';g.beginPath();g.moveTo(0,2);g.lineTo(40,-18);g.lineTo(40,26);g.lineTo(0,44);g.closePath();g.fill();g.stroke()}
  g.restore()}
function toiletShape(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#F4F6FA';g.strokeStyle='#111';g.lineWidth=10;rr(-30,-110,90,70,12);g.fill();g.stroke();g.beginPath();g.moveTo(-80,-30);g.lineTo(60,-30);g.quadraticCurveTo(60,40,10,60);g.lineTo(10,90);g.lineTo(-40,90);g.lineTo(-40,60);g.quadraticCurveTo(-80,40,-80,-30);g.closePath();g.fill();g.stroke();g.fillStyle='#9AA3B5';g.fillRect(40,-100,26,10);g.restore()}
function kettleShape(x,y,s,t=0,on=0){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#E6E9F0';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(-60,60);g.lineTo(-50,-50);g.quadraticCurveTo(0,-80,50,-50);g.lineTo(60,60);g.closePath();g.fill();g.stroke();
  g.beginPath();g.moveTo(-55,-10);g.lineTo(-100,-50);g.lineTo(-92,-62);g.lineTo(-50,-36);g.fill();g.stroke();g.lineWidth=12;g.beginPath();g.moveTo(50,-40);g.quadraticCurveTo(110,-30,58,40);g.stroke();g.fillStyle='#333';rr(-70,58,140,22,8);g.fill();
  g.fillStyle=on?'#FF3B3B':'#552222';g.beginPath();g.arc(0,30,10,0,7);g.fill();g.restore()}
// ---------- HUD: 8.2 BILLION AT ONCE + 6 part pips ----------
function hudE(tg,show=1){if(!show||tg<ESTARTS[1]-0.1||tg>ESTARTS[7])return;let cur=0;for(let i=1;i<7;i++)if(tg>=ESTARTS[i])cur=i;
  const x=W-180,y=50;g.save();g.fillStyle='rgba(8,10,30,0.8)';rr(x-150,y-34,300,112,26);g.fill();g.strokeStyle=ACOL[cur-1];g.lineWidth=4;g.stroke();
  txt('8.2 BILLION AT ONCE',x,y-8,24,{fill:YEL,stroke:0});
  for(let i=0;i<6;i++){const px=x-112+i*45,py=y+40,on=i+1===cur,done=i+1<cur;g.save();g.globalAlpha=on||done?1:0.35;actIcon(i,px,py,0.2*(on?1.15+0.06*Math.sin(tg*6):1),tg);g.restore();if(done)check(px+10,py+9,0.3)}g.restore()}
function rink2D(x,y,w,h,t){g.save();g.fillStyle='#15151C';g.strokeStyle='#111';g.lineWidth=10;rr(x-w/2-20,y-h/2-20,w+40,h+40,16);g.fill();g.stroke();g.fillStyle='#EAF6FF';rr(x-w/2,y-h/2,w,h,40);g.fill();g.strokeStyle='#D33';g.lineWidth=6;g.beginPath();g.moveTo(x,y-h/2);g.lineTo(x,y+h/2);g.stroke();g.strokeStyle='#36C';g.beginPath();g.moveTo(x-w*0.2,y-h/2);g.lineTo(x-w*0.2,y+h/2);g.moveTo(x+w*0.2,y-h/2);g.lineTo(x+w*0.2,y+h/2);g.stroke();
  for(let i=0;i<6;i++){g.fillStyle=i%2?'#D33':'#fff';g.strokeStyle='#111';g.lineWidth=3;g.beginPath();g.arc(x+w*0.38*Math.sin(t*1.7+i*1.6),y+h*0.35*Math.sin(t*2.1+i),12,0,7);g.fill();g.stroke()}g.fillStyle='#111';g.beginPath();g.arc(x+w*0.4*Math.sin(t*3),y+h*0.3*Math.cos(t*2.3),7,0,7);g.fill();g.restore()}
// chapter intro: slam + card (first 2.0 s of every part page)
function eIntro(t,n,title,col,ic){chSlam(t,0,0.95,title,n===7?'THE FINAL RANKING':'PART '+n,col);if(t>0.05&&t<0.95&&ic>=0){const k=easeOut(seg(t,0.05,0.3));g.save();g.globalAlpha=1-seg(t,0.8,0.95);actIcon(ic,W*0.1,H*0.12,lerp(0.3,1.25,k),t);actIcon(ic,W*0.9,H*0.12,lerp(0.3,1.25,k),t);g.restore()}
  chCard(t,0.9,2.0,n===7?'THE VERDICT':'PART '+n+' OF 6','EVERYONE '+title,col)}
function eNum(s,x,y,size,col,t,t0,sub){if(t<t0)return;const k=easeOut(seg(t,t0,t0+0.2));g.save();g.translate(x,y);g.scale(lerp(1.8,1,k),lerp(1.8,1,k));g.globalAlpha=k;txt(s,0,0,size,{fill:col,sw:size*0.2});if(sub)txt(sub,0,size*0.75,size*0.36,{fill:'#fff',sw:size*0.08});g.restore()}
function numPanel(x,y,str,label,col,w=760){panel(x,y,w,190,'rgba(10,12,25,0.9)',col,34);txt(str,x,y-18,92,{fill:col,stroke:0});txt(label,x,y+56,34,{fill:'#fff',stroke:0})}
function stars2D(){g.save();for(let i=0;i<140;i++){g.fillStyle=`rgba(255,255,255,${0.4+0.6*hash(i*3.3)})`;g.beginPath();g.arc(hash(i*7.1)*W,hash(i*5.3)*H,1+hash(i)*2.5,0,7);g.fill()}g.restore()}
function crowdBlob(x,y,w,h,t,n=120,hop=0){for(let i=0;i<n;i++){const px=x+(hash(i*1.7)-0.5)*w,py=y+(hash(i*2.3)-0.5)*h,j=hop*Math.max(0,Math.sin(t*9+i))*10;personDot(px,py-j,0.55,'#'+PEEPC[i%8].toString(16).padStart(6,'0'),'#'+SKINS[i%5].toString(16).padStart(6,'0'))}}
// ---------- 2D: chapter 1 ----------
function seesaw(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);const a=lerp(0,0.32,ease(k));g.fillStyle='#8A93A8';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-50,120);g.lineTo(50,120);g.lineTo(0,20);g.closePath();g.fill();g.stroke();
  g.rotate(a);g.fillStyle='#C9A27A';rr(-520,0,1040,36,10);g.fill();g.stroke();
  // humanity pile (left, light)
  g.save();g.translate(-400,-10);for(let i=0;i<40;i++){personDot((hash(i*3.1)-0.5)*170,-(i%6)*20-hash(i)*10,0.55,'#'+PEEPC[i%8].toString(16).padStart(6,'0'))}g.restore();txt('ALL OF US',-400,-170,42,{fill:'#fff',sw:10});
  g.restore();g.save();g.translate(x,y);g.scale(s,s);g.rotate(a);earth2D(400,-170,170,t*0.3);g.restore();
  g.save();g.translate(x,y);g.scale(s,s);txt('EARTH',400*Math.cos(a)+0,-360+400*Math.sin(a),48,{fill:'#7FD3FF',sw:10});g.restore()}
function atomZoom(x,y,R,t,k){g.save();g.translate(x,y);g.strokeStyle='#7FD3FF';g.lineWidth=7;for(let q=0;q<3;q++){g.save();g.rotate(q*PI/3);g.beginPath();g.ellipse(0,0,R,R*0.35,0,0,7);g.stroke();g.restore()}
  g.fillStyle='#FF6A8A';g.beginPath();g.arc(0,0,R*0.14,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=5;g.stroke();for(let q=0;q<3;q++){const a=t*3+q*2.1;const ex=Math.cos(a)*R,ey=Math.sin(a)*R*0.35;const c=Math.cos(q*PI/3),s=Math.sin(q*PI/3);g.fillStyle='#FFE14D';g.beginPath();g.arc(ex*c-ey*s,ex*s+ey*c,R*0.06,0,7);g.fill()}
  // ruler: atom width vs earth's push (tiny red tick)
  const y0=R*0.75;g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(-R,y0);g.lineTo(R,y0);g.stroke();for(const sx of [-R,R]){g.beginPath();g.moveTo(sx,y0-16);g.lineTo(sx,y0+16);g.stroke()}
  txt('1 ATOM WIDE',0,y0+44,34,{fill:'#fff',sw:8});if(k>0){g.fillStyle='#FF4A4A';g.fillRect(-R,y0-30,Math.max(2,2*R/1000),60);arrow(-R+160,y0-110,-R+10,y0-36,'#FF4A4A',14);txtA('EARTH MOVES THIS MUCH',-R+330,y0-140,32,k,{fill:'#FF8A8A',sw:8})}g.restore()}
function rulerHeight(x,y,h,lab,col){g.save();g.strokeStyle=col;g.lineWidth=6;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h);g.stroke();g.beginPath();g.moveTo(x-16,y);g.lineTo(x+16,y);g.moveTo(x-16,y-h);g.lineTo(x+16,y-h);g.stroke();txt(lab,x+20,y-h/2,34,{fill:col,sw:8,align:'left'});g.restore()}
// ---------- 2D: chapter 2 (sound) ----------
function dbMeter(x,y,R,v,t,label='DECIBELS'){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,30,0.92)';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,0,R,PI,0);g.closePath();g.fill();g.stroke();
  const zones=[[0,60,'#5BE37A'],[60,90,'#FFD23F'],[90,120,'#FF8A3D'],[120,140,'#FF3B3B']];for(const [a,b,c] of zones){g.strokeStyle=c;g.lineWidth=R*0.12;g.beginPath();g.arc(0,0,R*0.82,PI+PI*a/140,PI+PI*b/140);g.stroke()}
  for(let i=0;i<=140;i+=20){const an=PI+PI*i/140;txt(String(i),Math.cos(an)*R*0.6,Math.sin(an)*R*0.6,R*0.09,{fill:'#fff',stroke:0})}
  const an=PI+PI*clamp(v/140)+0.02*Math.sin(t*40)*(v>100?1:0);g.strokeStyle='#fff';g.lineWidth=R*0.05;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(an)*R*0.85,Math.sin(an)*R*0.85);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,0,R*0.07,0,7);g.fill();
  txt(Math.round(v)+' dB',0,R*0.22,R*0.2,{fill:YEL,sw:R*0.03});txt(label,0,R*0.42,R*0.1,{fill:'#BFC6D8',stroke:0});g.restore()}
function soundRings(x,y,t,a=1,col='255,255,255',sp=1){g.save();for(let i=0;i<6;i++){const p=((t*0.9*sp+i/6)%1);g.globalAlpha=a*(1-p);g.strokeStyle=`rgba(${col},1)`;g.lineWidth=12*(1-p)+2;g.beginPath();g.arc(x,y,40+p*520,0,7);g.stroke()}g.restore()}
function loudBars(x,y,k,t){g.save();panel(x,y,1200,420,'rgba(10,12,30,0.9)','#fff',30);
  const rows=[['1 SCREAM',1,1],['10 SCREAMS',10,2]];rows.forEach(([lab,n,loud],i)=>{const yy=y-90+i*170;txt(lab,x-420,yy,46,{fill:'#fff',sw:10});for(let q=0;q<n;q++)personDot(x-240+q*36,yy+14,0.6,'#FF5E8A');
    const bw=300*loud*clamp(k*1.4-i*0.4);g.fillStyle=i?'#FF3DA6':YEL;rr(x+140,yy-30,Math.max(10,bw),60,30);g.fill();g.strokeStyle='#111';g.lineWidth=5;g.stroke();if(bw>40)txt(i?'2× LOUD':'1×',x+150+bw+70,yy,40,{fill:'#fff',sw:8})});g.restore()}
function globeSound(x,y,R,t,k){g.save();earth2D(x,y,R,t*0.2);personDot(x,y-R-26,1.2,'#3FA8FF');
  const far=[x,y+R+20];txt('OTHER SIDE',x,y+R+80,38,{fill:'#FF8A8A',sw:8});g.strokeStyle='#FF3DA6';g.lineWidth=10;g.setLineDash([24,18]);g.beginPath();g.arc(x,y,R+40,PI*0.5,PI*0.5+PI*k*0.98,false);g.stroke();g.setLineDash([]);
  const an=PI*0.5+PI*k*0.98;g.globalAlpha=1-0.85*k;g.fillStyle='#FF3DA6';g.beginPath();g.arc(x+Math.cos(an)*(R+40),y+Math.sin(an)*(R+40),24,0,7);g.fill();g.restore()}
// ---------- 2D: chapter 3 (water) ----------
function poolGrid(x,y,k,t){const n=Math.floor(lerp(0,60,clamp(k)));g.save();for(let i=0;i<n;i++){const cx=x-540+(i%12)*90,cy=y-160+Math.floor(i/12)*72;g.fillStyle='#3FA8FF';g.strokeStyle='#111';g.lineWidth=5;rr(cx-36,cy-24,72,48,8);g.fill();g.stroke();g.strokeStyle='rgba(255,255,255,0.8)';g.lineWidth=3;for(let l=1;l<4;l++){g.beginPath();g.moveTo(cx-30,cy-24+l*12);g.lineTo(cx+30,cy-24+l*12);g.stroke()}}g.restore()}
function hockeyChart(x,y,w,h,k,t){g.save();panel(x,y,w+80,h+140,'rgba(250,248,240,0.96)','#111',26);const x0=x-w/2,y0=y+h/2-10;
  txt('CITY WATER USE DURING THE BIG GAME',x,y-h/2-20,34,{fill:'#111',stroke:0});txt('(SIMPLIFIED)',x+w/2-80,y+h/2+40,22,{fill:'#666',stroke:0});
  const per=[[0,0.22,'PLAY'],[0.22,0.33,'BREAK'],[0.33,0.55,'PLAY'],[0.55,0.66,'BREAK'],[0.66,0.88,'PLAY'],[0.88,1,'']];for(const [a,b,l] of per){if(l==='BREAK'){g.fillStyle='rgba(63,168,255,0.18)';g.fillRect(x0+a*w,y-h/2+20,(b-a)*w,h-30)}txt(l,x0+(a+b)/2*w,y+h/2+12,22,{fill:l==='BREAK'?'#1F6FD0':'#555',stroke:0})}
  const f=u=>{let v=0.5;for(const c of [0.275,0.605,0.93]){v+=0.42*Math.exp(-Math.pow((u-c)/0.025,2))}if((u>0.03&&u<0.22)||(u>0.36&&u<0.55)||(u>0.69&&u<0.88))v-=0.18;return v};
  g.strokeStyle='#1F6FD0';g.lineWidth=7;g.lineJoin='round';g.beginPath();const kk=clamp(k);for(let i=0;i<=200*kk;i++){const u=i/200;const px=x0+u*w,py=y0-f(u)*(h*0.8)+3*Math.sin(u*90);i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke();
  if(kk>0.3){const px=x0+0.275*w,py=y0-f(0.275)*h*0.8;txt('FLUSH!',px,py-36,30,{fill:'#FF3DA6',sw:7})}g.restore()}
function pipe2D(x,y,w,t,burst){g.save();g.fillStyle='#8A93A8';g.strokeStyle='#111';g.lineWidth=8;rr(x-w/2,y-40,w,80,20);g.fill();g.stroke();for(let i=1;i<5;i++){g.fillStyle='#6B7385';g.fillRect(x-w/2+i*w/5-10,y-48,20,96)}
  const flow=(t*4)%1;g.fillStyle='rgba(63,168,255,0.9)';for(let i=0;i<8;i++){const px=x-w/2+((i/8+flow*(1+burst*3))%1)*w;g.beginPath();g.arc(px,y,12,0,7);g.fill()}
  if(burst>0){for(let i=0;i<24;i++){const a=-PI/2+(hash(i)-0.5)*1.6,d=((t*2+hash(i*3))%1)*260*burst;g.fillStyle='#3FA8FF';g.beginPath();g.arc(x+Math.cos(a)*d,y-40+Math.sin(a)*d+d*d*0.003,10,0,7);g.fill()}txt('BURST!',x,y-200,80,{fill:'#3FA8FF',sw:16})}g.restore()}
function plant2D(x,y,s,over,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#A9B4C8';g.strokeStyle='#111';g.lineWidth=8;rr(-200,-120,400,160,16);g.fill();g.stroke();for(const cx of [-110,0,110]){g.fillStyle='#3FA8FF';g.beginPath();g.ellipse(cx,-120,46,16,0,0,7);g.fill();g.stroke()}
  txt('TREATMENT PLANT',0,-40,30,{fill:'#111',stroke:0});if(over>0){g.fillStyle='rgba(120,90,40,0.85)';for(let i=0;i<14;i++){const a=-PI/2+(hash(i)-0.5)*2,d=((t*1.5+hash(i*2))%1)*180*over;g.beginPath();g.arc(Math.cos(a)*d,-130+Math.sin(a)*d+d*d*0.004,12,0,7);g.fill()}}g.restore()}
// ---------- 2D: chapter 4 (power) ----------
function tv2D(x,y,s,t,shoot=0){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#15151C';g.strokeStyle='#111';g.lineWidth=10;rr(-260,-160,520,300,20);g.fill();g.stroke();g.fillStyle='#3E9B4A';rr(-240,-140,480,260,10);g.fill();g.fillStyle='#fff';g.fillRect(-90,-110,180,8);g.fillRect(-90,-110,8,90);g.fillRect(82,-110,8,90);
  const k=clamp(shoot);g.beginPath();g.arc(lerp(0,60,k),lerp(90,-70,k),14,0,7);g.fill();if(k>=1)txt('GOAL!',0,30,70,{fill:YEL,sw:12});g.fillStyle='#333';g.fillRect(-60,140,120,30);g.restore()}
function plug2Dk(x,y,s,k){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#F4F4F8';g.strokeStyle='#111';g.lineWidth=8;rr(-70,-90,140,180,20);g.fill();g.stroke();g.fillStyle='#111';g.fillRect(-30,-40,12,36);g.fillRect(18,-40,12,36);g.fillRect(-8,20,16,24);
  const off=lerp(200,0,ease(clamp(k)));g.fillStyle='#22232C';rr(-50,-60-off-30,100,90,14);g.fill();g.stroke();g.strokeStyle='#22232C';g.lineWidth=18;g.beginPath();g.moveTo(0,-60-off-30);g.lineTo(0,-200-off);g.stroke();if(k>=1){g.fillStyle=YEL;for(let i=0;i<6;i++){const a=i/6*PI*2;g.beginPath();g.moveTo(Math.cos(a)*90,Math.sin(a)*90);g.lineTo(Math.cos(a)*130,Math.sin(a)*130);g.lineWidth=8;g.strokeStyle=YEL;g.stroke()}}g.restore()}
function reactor2D(x,y,s,t,on=1){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#D9DDE6';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(-80,120);g.quadraticCurveTo(-40,0,-60,-100);g.lineTo(60,-100);g.quadraticCurveTo(40,0,80,120);g.closePath();g.fill();g.stroke();
  if(on)for(let i=0;i<5;i++){const p=((t*0.6+i/5)%1);g.globalAlpha=(1-p)*0.9;g.fillStyle='#fff';g.beginPath();g.arc((hash(i)-0.5)*60+p*30,-110-p*160,30+p*40,0,7);g.fill()}g.restore()}
function powerBars(x,y,k,t,k2){if(k2===undefined)k2=k;g.save();panel(x,y,1300,460,'rgba(10,12,30,0.92)','#fff',30);const rows=[['ALL POWER PLANTS',3.5,'#5BE37A','≈3.5 TW'],['8 BILLION KETTLES',20,'#FF3B3B','≈20 TW']];
  rows.forEach(([lab,v,col,vs],i)=>{const yy=y-90+i*180;txt(lab,x-600,yy,44,{align:'left',sw:10});const bw=760*v/20*clamp(i?k2:k);g.fillStyle=col;rr(x-150,yy-34,Math.max(10,bw),68,34);g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke();if(bw>30)txt(vs,x-150+Math.max(bw,10)+20,yy,46,{align:'left',fill:'#fff',sw:10})});g.restore()}
function breaker2D(x,y,s,trip,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#5A6275';g.strokeStyle='#111';g.lineWidth=8;rr(-150,-200,300,400,20);g.fill();g.stroke();for(let i=0;i<3;i++){const yy=-110+i*110;g.fillStyle='#2A2E3A';rr(-90,yy-40,180,80,12);g.fill();g.stroke();
  const k=clamp(trip*3-i);g.fillStyle=k>0.5?'#FF3B3B':'#5BE37A';rr(-30,yy-30+lerp(0,30,k),60,30,8);g.fill();g.stroke();if(k>0&&k<1){g.fillStyle=YEL;for(let q=0;q<5;q++){g.beginPath();g.arc(70+hash(q+i*7)*60,yy+(hash(q*3)-0.5)*60,6,0,7);g.fill()}}}g.restore()}
function freqDial(x,y,R,hz,t){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,30,0.92)';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();
  txt(hz.toFixed(1),0,-10,R*0.42,{fill:hz<49.5?'#FF3B3B':'#5BE37A',stroke:0});txt('Hz',0,R*0.36,R*0.18,{fill:'#fff',stroke:0});txt('GRID FREQUENCY',0,R+40,32,{fill:'#BFC6D8',sw:6});g.restore()}
// ---------- 2D: chapter 5 (spin) ----------
function spinEarth(x,y,R,t,k,runK){g.save();earth2D(x,y,R,t*0.5);g.strokeStyle='#5BE37A';g.lineWidth=14;g.beginPath();g.arc(x,y,R+50,-PI*0.85,-PI*0.15);g.stroke();const ea=-PI*0.15;g.fillStyle='#5BE37A';g.save();g.translate(x+Math.cos(ea)*(R+50),y+Math.sin(ea)*(R+50));g.rotate(ea+PI/2);g.beginPath();g.moveTo(0,-34);g.lineTo(26,10);g.lineTo(-26,10);g.closePath();g.fill();g.restore();txt('EARTH SPINS EAST',x,y-R-90,40,{fill:'#5BE37A',sw:9});
  if(runK>0){for(let i=0;i<7;i++){const a=-PI*0.5+(i-3)*0.16;const px=x+Math.cos(a)*(R+8),py=y+Math.sin(a)*(R+8);personDot(px,py-8+3*Math.sin(t*12+i),0.5,'#FF5E8A')}
    arrow(x-R*0.4,y+R+70,x+R*0.4,y+R+70,'#FF5E8A',18);txtA('WE RUN EAST →',x,y+R+130,36,runK,{fill:'#FF8AB0',sw:8});arrow(x+R*0.4,y+R*0.55,x-R*0.4,y+R*0.55,'#FFD23F',14);txtA('← GROUND PUSHED BACK',x,y+R*0.38,30,runK,{fill:YEL,sw:7})}g.restore()}
function dayCounter(x,y,k,t){panel(x,y,1080,230,'rgba(10,12,30,0.92)',YEL,30);txt('LENGTH OF A DAY',x,y-70,36,{fill:'#BFC6D8',stroke:0});const d=Math.floor(clamp(k)*9);let s='24 h + 0.';for(let i=0;i<9;i++)s+=(i<d?'0':'_');s+=(k>=1?'1':'')+' s';txt(s,x,y+16,72,{fill:YEL,stroke:0})}
function vsTiny(x,y,k,t){g.save();panel(x,y,1300,440,'rgba(10,12,30,0.92)','#fff',30);const rows=[['ALL OF US RUNNING','< 0.000000001 s','#FF5E8A',0.004],['2011 JAPAN QUAKE','0.0000018 s','#FFD23F',1]];
  rows.forEach(([lab,vs,col,v],i)=>{const yy=y-80+i*170;txt(lab,x-600,yy-36,40,{align:'left',sw:9});const bw=Math.max(8,1100*v*clamp(k*1.3-i*0.35));g.fillStyle=col;rr(x-600,yy+4,bw,50,25);g.fill();g.strokeStyle='#111';g.lineWidth=5;g.stroke();txt(vs,x+560,yy-36,40,{align:'right',fill:col,sw:9})});g.restore()}
function scoreE(x,y,s,t,t0){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#14161F';g.strokeStyle='#111';g.lineWidth=10;rr(-420,-130,840,260,24);g.fill();g.stroke();earth2D(-270,-10,70,t*0.4);txt('1',-110,0,140,{fill:'#5BE37A',stroke:0});txt('–',0,0,100,{fill:'#fff',stroke:0});txt('0',110,0,140,{fill:'#FF4A4A',stroke:0});crowdBlob(290,10,140,90,t,14);txt('EARTH',-270,90,30,{fill:'#7FD3FF',stroke:0});txt('HUMANITY',290,90,30,{fill:'#FF8AB0',stroke:0});g.restore()}
// ---------- 2D: chapter 6 (squeeze) ----------
function crowdSq(x,y,s,lab,sub){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FF7A2B';g.strokeStyle='#111';g.lineWidth=10;g.fillRect(-140,-140,280,280);g.strokeRect(-140,-140,280,280);for(let i=0;i<14;i++)for(let j=0;j<14;j++){g.fillStyle=['#FFE0B0','#8D5524','#F1C27D','#C68C5A'][(i*3+j)%4];g.beginPath();g.arc(-130+i*20,-130+j*20,6,0,7);g.fill()}
  txt(lab,0,-20,44,{fill:'#fff',sw:10});txt(sub,0,40,52,{fill:YEL,sw:11});g.restore()}
function cityBlob(x,y,s,col,lab,sub){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=10;g.beginPath();for(let k=0;k<=40;k++){const a=k/40*PI*2,r2=150*(1+0.12*Math.sin(a*3+1)+0.07*Math.sin(a*5));g.lineTo(Math.cos(a)*r2*1.05,Math.sin(a)*r2)}g.closePath();g.fill();g.stroke();txt(lab,0,-20,40,{fill:'#fff',sw:10});txt(sub,0,40,50,{fill:YEL,sw:11});g.restore()}
function cubeVsTower(x,y,s,k,t){g.save();g.translate(x,y);g.scale(s,s);const H0=440;g.strokeStyle='rgba(255,255,255,0.3)';g.lineWidth=4;g.beginPath();g.moveTo(-700,0);g.lineTo(700,0);g.stroke();
  // generic super-tall tower (tapered, original)
  const th=H0*828/790*clamp(k*1.5);g.fillStyle='#9FB4D8';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(170,0);g.lineTo(290,0);g.lineTo(255,-th*0.6);g.lineTo(240,-th*0.88);g.lineTo(232,-th);g.lineTo(228,-th*0.88);g.lineTo(205,-th*0.6);g.closePath();g.fill();g.stroke();
  for(let i=1;i<12;i++){const yy=-th*i/13;g.strokeStyle='rgba(20,30,60,0.35)';g.lineWidth=3;g.beginPath();g.moveTo(178+i*2.5,yy);g.lineTo(282-i*2.5,yy);g.stroke()}if(k>0.3)txt('TALLEST BUILDING ≈ 828 m',232,-th-40,30,{fill:'#BFE6FF',sw:7});
  // the cube of humanity
  const ch=H0*clamp(k*1.5-0.3);if(ch>2){const cw=ch;g.fillStyle='#FFD23F';g.strokeStyle='#111';g.lineWidth=8;g.fillRect(-420,-ch,cw,ch);g.strokeRect(-420,-ch,cw,ch);g.fillStyle='#E0B800';g.beginPath();g.moveTo(-420,-ch);g.lineTo(-420+cw*0.3,-ch-cw*0.22);g.lineTo(-420+cw*1.3,-ch-cw*0.22);g.lineTo(-420+cw,-ch);g.closePath();g.fill();g.stroke();
    g.fillStyle='#C99A00';g.beginPath();g.moveTo(-420+cw,-ch);g.lineTo(-420+cw*1.3,-ch-cw*0.22);g.lineTo(-420+cw*1.3,-cw*0.22);g.lineTo(-420+cw,0);g.closePath();g.fill();g.stroke();
    g.save();g.beginPath();g.rect(-420,-ch,cw,ch);g.clip();for(let i=0;i<120;i++){g.fillStyle=['#FF5E8A','#3FA8FF','#5BE37A','#FFB13D'][i%4];g.beginPath();g.arc(-420+hash(i*1.3)*cw,-hash(i*2.7)*ch,7,0,7);g.fill()}g.restore();
    if(k>0.6)txt('ALL 8.2 BILLION OF US',-420+cw/2,-ch-cw*0.22-46,34,{fill:YEL,sw:8})}
  if(k>0.8)rulerHeight(-460,0,ch,'< 800 m','#fff');g.restore()}
function stink(x,y,s,t){g.save();g.strokeStyle='#8BD15A';g.lineWidth=8*s;g.lineCap='round';for(let i=0;i<3;i++){g.beginPath();for(let q=0;q<=20;q++){const yy=y-q*6*s,xx=x+(i-1)*40*s+12*s*Math.sin(q*0.6+t*6+i);q?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}g.restore()}
// ---------- 2D: verdict ----------
function rankBoard(x,y,t,t0s,hi=-1){g.save();panel(x,y,1240,800,'rgba(10,12,30,0.92)',YEL,34);txt('DANGER RANKING',x,y-340,52,{fill:YEL,stroke:0});
  const rows=[[0,'JUMP','EARTH DOESN\'T CARE',1],[1,'SCREAM','LOUD NEIGHBORS',1],[4,'RUN EAST','< 1 BILLIONTH OF A s',1],[5,'SQUEEZE','ONE CITY / ONE CUBE',2],[2,'FLUSH','SEWERS LOSE',4],[3,'KETTLE','PLANET BLACKOUT',5]];
  rows.forEach(([ic,lab,res,lvl],i)=>{const t0=t0s[i];if(t<t0)return;const k=easeOut(seg(t,t0,t0+0.25));const yy=y-250+i*100;g.save();g.globalAlpha=k;g.translate(lerp(-200,0,k),0);if(i===hi){g.fillStyle='rgba(255,59,59,0.35)';rr(x-600,yy-44,1200,88,20);g.fill()}
    actIcon(ic,x-530,yy,0.5,t);txt(lab,x-460,yy,44,{align:'left',sw:9});txt(res,x+20,yy,28,{align:'left',fill:'#BFC6D8',sw:6});for(let q=0;q<5;q++){g.fillStyle=q<lvl?(lvl>=5?'#FF3B3B':lvl>=4?ORG:'#5BE37A'):'rgba(255,255,255,0.18)';g.beginPath();g.arc(x+20-q*0+q*0,yy,0,0,7);g.fill();rr(x+450+q*28,yy-18,20,36,6);g.fill()}g.restore()});g.restore()}
function teaCup2D(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=10;g.beginPath();g.moveTo(-90,-50);g.lineTo(90,-50);g.quadraticCurveTo(80,70,0,80);g.quadraticCurveTo(-80,70,-90,-50);g.fill();g.stroke();g.lineWidth=12;g.beginPath();g.arc(100,0,34,-1.2,1.2);g.stroke();g.fillStyle='#A0612A';g.beginPath();g.ellipse(0,-50,86,16,0,0,7);g.fill();g.restore();steam(x,y-60*s,t,s)}

// ---------- 3D: planet of people ----------
const PLN=(()=>{const o={S:new THREE.Scene()};lights(o.S);o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,400);const RP=6;o.RP=RP;const pl=new THREE.Group();o.S.add(pl);o.pl=pl;
  part(pl,new THREE.SphereGeometry(RP,64,48),toon(0x5CCB6A),[0,0,0],[1,1,1],[0,0,0],0.03);
  for(let i=0;i<9;i++){const th=hash(i*4.1)*PI*2,ph=0.5+hash(i*7.7)*2.2;const n=V3(Math.sin(ph)*Math.cos(th),Math.cos(ph),Math.sin(ph)*Math.sin(th));const m=part(pl,new THREE.CircleGeometry(0.8+hash(i)*0.9,28),toon(0x3FA8FF),n.clone().multiplyScalar(RP+0.012).toArray(),[1,1,1],[0,0,0],0);m.lookAt(n.clone().multiplyScalar(20))}
  for(let i=0;i<14;i++){const th=hash(i*9.3)*PI*2,ph=0.3+hash(i*2.9)*2.5;const n=V3(Math.sin(ph)*Math.cos(th),Math.cos(ph),Math.sin(ph)*Math.sin(th));const tr=new THREE.Group();pl.add(tr);tr.position.copy(n.clone().multiplyScalar(RP));tr.quaternion.setFromUnitVectors(V3(0,1,0),n);part(tr,cap(0.06,0.4),toon(0x8A5A32),[0,0.25,0]);part(tr,SPH,toon(0x2E9E5B),[0,0.6,0],[0.3,0.36,0.3],[0,0,0],0.01)}
  const NP=2600;const pb=new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.09,0.12,4,10),toon(0xffffff),NP),ph2=new THREE.InstancedMesh(new THREE.SphereGeometry(0.085,12,10),toon(0xffffff),NP);pl.add(pb);pl.add(ph2);const PN=[];const c=new THREE.Color();
  {let k=0;for(let i=0;i<NP*1.2&&k<NP;i++){const y=1-2*(i+0.5)/(NP*1.2),r2=Math.sqrt(1-y*y),th=i*2.39996;const n=V3(r2*Math.cos(th),y,r2*Math.sin(th));if(n.y>0.93&&Math.abs(n.x)<0.25)continue;PN.push({n,ph:hash(i*1.7)});pb.setColorAt(k,c.set(PEEPC[k%8]));ph2.setColorAt(k,c.set(SKINS[k%5]));k++}}
  const m=new THREE.Matrix4(),q=new THREE.Quaternion(),s1=V3(1,1,1),U=V3(0,1,0);
  o.people=(h,t,mode='hop')=>{for(let i=0;i<PN.length;i++){const {n,ph}=PN[i];q.setFromUnitVectors(U,n);let hh=h*(0.85+0.3*ph);if(mode==='hop')hh=h*Math.max(0,Math.sin(t*7+ph*20))*0.4;else if(mode==='lift')hh=h*(0.85+0.3*ph)+0.01*Math.sin(t*6+ph*20);
    m.compose(n.clone().multiplyScalar(RP+0.18+hh),q,s1);pb.setMatrixAt(i,m);m.compose(n.clone().multiplyScalar(RP+0.4+hh),q,s1);ph2.setMatrixAt(i,m)}pb.instanceMatrix.needsUpdate=ph2.instanceMatrix.needsUpdate=true};
  o.guyTop=(ry=0.25)=>{o.S.add(holder);holder.position.set(0,RP,0);holder.rotation.set(0,ry,0);holder.scale.setScalar(1)};
  o.shot=(p,l,bgk=SPACEB)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(o.S,o.cam)};SC.pln=o;return o})();
// ---------- 3D: crowd world (city + plaza + 11,000 people) ----------
const CW=(()=>{const S=new THREE.Scene();lights(S);const o={S};
  part(S,new THREE.PlaneGeometry(700,700),toon(0x6CC24A),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.CircleGeometry(4.2,40),toon(0xE9DCC2),[0,0.01,0],[1,1,1],[-PI/2,0,0],0);
  part(S,new THREE.PlaneGeometry(4,80),toon(0x4A4A5A),[0,0.008,-44],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(120,4),toon(0x4A4A5A),[0,0.008,-6.5],[1,1,1],[-PI/2,0,0],0);
  const pal=[0xFF8FB1,0x7FE0D6,0xFFD27F,0xB59CFF,0xFFB38A,0x8FD0FF];o.city=new THREE.Group();S.add(o.city);let i=0;o.bld=[];
  for(let gx=-5;gx<=5;gx++)for(let gz=1;gz<=6;gz++){if(Math.abs(gx)<1)continue;const w=3+hash(i*3.3)*1.6,h=4+hash(i*7.7)*12*(1-Math.abs(gx)/8),d=3+hash(i*5.1)*1.4;const tx=winTex(i);tx.repeat.set(Math.max(1,Math.round(w/2.2)),Math.max(1,Math.round(h/3.2)));
    o.bld.push(part(o.city,new THREE.BoxGeometry(w,h,d),tmat(pal[i%6],tx),[gx*6,h/2,-8.5-gz*6.2],[1,1,1],[0,0,0],0.02));i++}
  for(let k=0;k<10;k++){const x=(k%2?1:-1)*(5+k*0.4),z=-1.5-k*0.9;const tr=new THREE.Group();tr.position.set(x,0,z);o.city.add(tr);part(tr,cap(0.12,0.9),toon(0x8A5A32),[0,0.55,0]);part(tr,SPH,toon(0x2E9E5B),[0,1.45,0],[0.7,0.8,0.7],[0,0,0],0.01)}
  const sx=0.6,NX=110,NZ=100,N=NX*NZ;o.N=N;const bodyG=new THREE.CapsuleGeometry(0.2,0.6,4,8);bodyG.translate(0,0.6,0);const headG=new THREE.SphereGeometry(0.17,10,8);headG.translate(0,1.32,0);
  o.cb=new THREE.InstancedMesh(bodyG,toon(0xffffff),N);o.ch=new THREE.InstancedMesh(headG,toon(0xffffff),N);S.add(o.cb,o.ch);const m=new THREE.Matrix4(),c=new THREE.Color();o.base=[];
  for(let a=0;a<NX;a++)for(let b=0;b<NZ;b++){const k=a*NZ+b;const x=(a-NX/2)*sx+(hash(k*1.3)-0.5)*0.12,z=-2.2-b*sx+(hash(k*2.9)-0.5)*0.12;o.base.push([x,z,hash(k*4.4)]);m.makeTranslation(x,0,z);o.cb.setMatrixAt(k,m);o.ch.setMatrixAt(k,m);o.cb.setColorAt(k,c.set(PEEPC[Math.floor(hash(k*7.1)*8)]));o.ch.setColorAt(k,c.set(SKINS[Math.floor(hash(k*3.7)*5)]))}
  const WX=NX*sx,X0=-NX/2*sx;
  o.crowd=(on,t=0,mode='still',amt=1)=>{o.cb.visible=o.ch.visible=on;if(!on)return;for(let k=0;k<N;k++){let [x,z,p]=o.base[k];let y=0;
      if(mode==='hop')y=amt*Math.max(0,Math.sin(t*9+p*20))*0.6;else if(mode==='scream')y=0.05*Math.abs(Math.sin(t*14+p*30));else if(mode==='run'){x=X0+((x-X0+t*amt*3)%WX+WX)%WX;y=0.08*Math.abs(Math.sin(t*12+p*20))}else if(mode==='lift')y=amt*(0.8+0.4*p);
      m.makeTranslation(x,y,z);o.cb.setMatrixAt(k,m);o.ch.setMatrixAt(k,m)}o.cb.instanceMatrix.needsUpdate=o.ch.instanceMatrix.needsUpdate=true};
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,900);o.shot=(p,l,fov=32,bgk=SKYD)=>{o.cam.fov=fov;o.cam.updateProjectionMatrix();o.cam.position.set(...p);o.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(S,o.cam)};SC.cw=o;return o})();
// ---------- 3D: bathroom (toilet) + bathroom line ----------
BUILD.bath=()=>{const S=new THREE.Scene();lights(S);const o={S};
  const ft=canvasTex(256,256);{const cx=ft.ctx;for(let i=0;i<8;i++)for(let j=0;j<8;j++){cx.fillStyle=(i+j)%2?'#EAF4FF':'#7FC8FF';cx.fillRect(i*32,j*32,32,32)}ft.tx.wrapS=ft.tx.wrapT=THREE.RepeatWrapping;ft.tx.repeat.set(10,10)}
  part(S,new THREE.PlaneGeometry(30,30),tmat(0xffffff,ft.tx),[0,0,0],[1,1,1],[-PI/2,0,0],0);const wt=canvasTex(256,256);{const cx=wt.ctx;cx.fillStyle='#BFE6E0';cx.fillRect(0,0,256,256);cx.strokeStyle='#9FCFC8';cx.lineWidth=4;for(let i=0;i<=8;i++){cx.beginPath();cx.moveTo(i*32,0);cx.lineTo(i*32,256);cx.moveTo(0,i*32);cx.lineTo(256,i*32);cx.stroke()}wt.tx.wrapS=wt.tx.wrapT=THREE.RepeatWrapping;wt.tx.repeat.set(8,3)}
  part(S,new THREE.PlaneGeometry(30,10),tmat(0xffffff,wt.tx),[0,5,-2.2],[1,1,1],[0,0,0],0);part(S,new THREE.PlaneGeometry(14,10),toon(0xA8DCD4),[-5,5,3],[1,1,1],[0,PI/2,0],0);
  const T=new THREE.Group();T.position.set(-1.3,0,-1.55);S.add(T);o.toilet=T;const wh=toon(0xF7F9FC);
  part(T,new THREE.CylinderGeometry(0.22,0.28,0.4,20),wh,[0,0.2,0.05],[1,1,1],[0,0,0],0.02);part(T,new THREE.CylinderGeometry(0.42,0.3,0.32,28),wh,[0,0.5,0.15],[1,1,1.25],[0,0,0],0.02);
  part(T,new THREE.TorusGeometry(0.36,0.06,10,28),toon(0xFFFFFF),[0,0.67,0.15],[1,1.25,1],[PI/2,0,0],0.015);o.water=part(T,new THREE.CircleGeometry(0.3,24),toon(0x5CC8FF),[0,0.6,0.15],[1,1.25,1],[-PI/2,0,0],0);
  part(T,new THREE.BoxGeometry(0.82,0.62,0.28),wh,[0,0.98,-0.32],[1,1,1],[0,0,0],0.02);part(T,new THREE.BoxGeometry(0.88,0.06,0.32),wh,[0,1.31,-0.32],[1,1,1],[0,0,0],0.015);
  o.handle=new THREE.Group();o.handle.position.set(0.3,1.18,-0.17);T.add(o.handle);part(o.handle,new THREE.BoxGeometry(0.16,0.04,0.05),toon(0xB8C0CC),[0.08,0,0],[1,1,1],[0,0,0],0.008);
  part(T,new THREE.BoxGeometry(0.72,0.05,0.5),toon(0xFFFFFF),[0,0.92,-0.13],[1,1,1],[1.35,0,0],0.012);
  // mirror + sink-ish shelf + plant (dressing)
  part(S,new THREE.BoxGeometry(1.4,1.0,0.06),toon(0xDDEFFF),[1.4,2.4,-2.15],[1,1,1],[0,0,0],0.02);part(S,new THREE.BoxGeometry(1.2,0.12,0.5),toon(0xF4F4F8),[1.4,1.2,-1.95],[1,1,1],[0,0,0],0.015);
  const pt=new THREE.Group();pt.position.set(3.4,0,-1.7);S.add(pt);part(pt,new THREE.CylinderGeometry(0.22,0.18,0.4,16),toon(0xFF8A3D),[0,0.2,0]);part(pt,SPH,toon(0x2E9E5B),[0,0.7,0],[0.35,0.45,0.35],[0,0,0],0.01);
  o.cam=new THREE.PerspectiveCamera(30,W/H,0.1,100);o.shot=(p,l)=>{o.cam.position.set(...p);o.cam.lookAt(...l);r.setClearColor(0,0);r.render(S,o.cam)};return o};
const BLN=(()=>{const S=new THREE.Scene();lights(S);const o={S};part(S,new THREE.PlaneGeometry(400,400),toon(0x7ACB52),[0,0,0],[1,1,1],[-PI/2,0,0],0);part(S,new THREE.PlaneGeometry(2.2,400),toon(0xD9C49A),[0.2,0.006,-198],[1,1,1],[-PI/2,0,0],0);
  const N=420;const bodyG=new THREE.CapsuleGeometry(0.2,0.6,4,8);bodyG.translate(0,0.6,0);const headG=new THREE.SphereGeometry(0.17,10,8);headG.translate(0,1.32,0);o.b=new THREE.InstancedMesh(bodyG,toon(0xffffff),N);o.h=new THREE.InstancedMesh(headG,toon(0xffffff),N);S.add(o.b,o.h);
  const m=new THREE.Matrix4(),c=new THREE.Color();o.L=[];for(let k=0;k<N;k++){const z=-1.4-k*0.62,x=0.2+0.35*Math.sin(k*0.07)+(hash(k)-0.5)*0.1;o.L.push([x,z,hash(k*2.2)]);m.makeTranslation(x,0,z);o.b.setMatrixAt(k,m);o.h.setMatrixAt(k,m);o.b.setColorAt(k,c.set(PEEPC[k%7]));o.h.setColorAt(k,c.set(SKINS[Math.floor(hash(k*3.1)*5)]))}
  o.wiggle=(t)=>{for(let k=0;k<N;k++){const [x,z,p]=o.L[k];m.makeTranslation(x+0.04*Math.sin(t*5+p*30),0.05*Math.abs(Math.sin(t*7+p*9)),z);o.b.setMatrixAt(k,m);o.h.setMatrixAt(k,m)}o.b.instanceMatrix.needsUpdate=o.h.instanceMatrix.needsUpdate=true};
  const sg=new THREE.Group();sg.position.set(-1.0,0,-3.2);S.add(sg);part(sg,cap(0.06,2.2),toon(0x8A5A32),[0,1.1,0]);const st=canvasTex(512,160);{const c2=st.ctx;c2.fillStyle='#2F7BFF';c2.fillRect(0,0,512,160);c2.strokeStyle='#fff';c2.lineWidth=10;c2.strokeRect(8,8,496,144);c2.fillStyle='#fff';c2.font='900 64px Inter';c2.textAlign='center';c2.textBaseline='middle';c2.fillText('RESTROOM',230,82);c2.beginPath();c2.moveTo(430,50);c2.lineTo(490,80);c2.lineTo(430,110);c2.fill();st.tx.needsUpdate=true}
  part(sg,new THREE.BoxGeometry(1.6,0.5,0.06),toon(0x2F7BFF),[0,2.0,0],[1,1,1],[0,0,0],0);part(sg,new THREE.PlaneGeometry(1.56,0.48),new THREE.MeshBasicMaterial({map:st.tx}),[0,2.0,0.035],[1,1,1],[0,0,0],0);sg.rotation.y=0.35;
  o.cam=new THREE.PerspectiveCamera(32,W/H,0.1,500);o.shot=(p,l,bgk=SKYD)=>{o.cam.position.set(...p);o.cam.lookAt(...l);setBG(bgk);r.setClearColor(0,0);r.render(S,o.cam)};SC.bln=o;return o})();
// ---------- kettle prop in the kitchen ----------
function kitchenKettle(){const K=scene('kitchen');if(!K.kettle){const kt=new THREE.Group();kt.position.set(-0.3,1.03,-2.7);K.S.add(kt);K.kettle=kt;
    part(kt,new THREE.CylinderGeometry(0.2,0.2,0.05,24),toon(0x2A2A35),[0,0.025,0]);part(kt,new THREE.CylinderGeometry(0.15,0.19,0.36,24),toon(0xE84A5F),[0,0.23,0],[1,1,1],[0,0,0],0.015);part(kt,new THREE.CylinderGeometry(0.09,0.15,0.06,24),toon(0xC93A4E),[0,0.44,0]);
    part(kt,new THREE.CylinderGeometry(0.02,0.05,0.2,10),toon(0xE84A5F),[-0.2,0.32,0],[1,1,1],[0,0,0.9],0.01);part(kt,new THREE.TorusGeometry(0.1,0.025,8,16,PI),toon(0x2A2A35),[0.17,0.27,0],[1,1,1],[0,0,-PI/2],0.01);
    K.kLight=part(kt,SPH,basic(0x552222),[0,0.08,0.17],[0.025,0.025,0.01],[0,0,0],0);
    const sk=new THREE.Group();sk.position.set(1.0,1.5,-3.38);K.S.add(sk);part(sk,new THREE.BoxGeometry(0.3,0.3,0.04),toon(0xF4F4F8),[0,0,0],[1,1,1],[0,0,0],0.01);part(sk,new THREE.BoxGeometry(0.04,0.08,0.03),basic(0x111111),[-0.05,0.03,0.03]);part(sk,new THREE.BoxGeometry(0.04,0.08,0.03),basic(0x111111),[0.05,0.03,0.03])}
  K.kettle.visible=true;return K}
function kettleOn(K,on){K.kLight.material.color.set(on?0xFF2A2A:0x552222)}
function ebase(){base();PLN.pl.position.set(0,0,0);PLN.pl.rotation.set(0,0,0)}
function SPE(mode,sky,t,hype,msg='8 BILLION'){const s=SP(mode,sky,t,hype);if(s._msg!==msg){s._msg=msg;s.screen(c=>{c.textAlign='center';c.font='900 130px Inter';c.fillStyle='#FFD23F';c.fillText(msg,512,240);c.font='900 80px Inter';c.fillStyle='#FF3DA6';c.fillText('AT ONCE!',512,370);c.strokeStyle='#3FF0FF';c.lineWidth=14;c.strokeRect(20,20,984,472)})}return s}
function bigDigits(lead,zeros){let s=lead+'0'.repeat(zeros);return s.replace(/\B(?=(\d{3})+(?!\d))/g,',')}
// giant cube of all humanity in the crowd world (hidden unless shown)
(()=>{const ct=canvasTex(512,512);const c=ct.ctx;c.fillStyle='#F2C230';c.fillRect(0,0,512,512);for(let i=0;i<2600;i++){c.fillStyle=['#FF5E8A','#3FA8FF','#5BE37A','#FFB13D','#B59CFF','#FF7A2B','#2FD0C0','#F2F2F2'][i%8];c.beginPath();c.arc(hash(i*1.31)*512,hash(i*2.77)*512,3+hash(i)*2,0,7);c.fill()}
  ct.tx.wrapS=ct.tx.wrapT=THREE.RepeatWrapping;ct.tx.repeat.set(3,3);const L=250;CW.cube=part(CW.S,new THREE.BoxGeometry(L,L,L),tmat(0xffffff,ct.tx),[0,L/2,-L/2-60],[1,1,1],[0,0,0],0.004);CW.cube.visible=false})();
const _eb=ebase;ebase=function(){_eb();CW.cube.visible=false};
