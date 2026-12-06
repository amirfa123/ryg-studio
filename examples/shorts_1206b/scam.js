// ===== What should you do if you get scammed online? (useful scenario) =====
const TT=20.95;
const CU={c1:3.0,c2:7.05,c3:10.2,c4:13.52,c5:15.88,c6:19.3};
guy.outfit({headphones:1});
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);const pr=(cam,x,y,z)=>proj(V(x,y,z),cam);
const RM=scene('room'),CT=scene('city'),ST=scene('stage');
mkProp('phone',p=>{part(p,new THREE.BoxGeometry(0.09,0.17,0.014),toon(0x1B1B26),[0,0,0],[1,1,1],[0,0,0],0.006);part(p,new THREE.PlaneGeometry(0.075,0.15),basic(0x3FF0FF),[0,0,0.008],[1,1,1],[0,0,0],0)});
const PH_CHEST=[-0.12,1.32,0.5],PH_EAR=[-0.3,1.8,0.12];
function holdPhone(where){const pp=props.phone;pp.visible=true;if(where==='ear'){pp.position.set(PH_EAR[0]-0.02,PH_EAR[1]+0.04,PH_EAR[2]);pp.rotation.set(0,-PI/2,0.15)}else{pp.position.set(PH_CHEST[0],PH_CHEST[1]+0.05,PH_CHEST[2]);pp.rotation.set(-0.6,0,0)}}
// ---------- 2D ----------
function phoneUI(x,y,s,t,mode,k=0){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#15151C';g.strokeStyle='#111';g.lineWidth=10;rr(-190,-330,380,660,50);g.fill();g.stroke();
  const gr=g.createLinearGradient(0,-300,0,300);gr.addColorStop(0,'#2A1F5A');gr.addColorStop(1,'#0E2A4A');g.fillStyle=gr;rr(-168,-300,336,600,30);g.fill();g.fillStyle='#000';rr(-50,-318,100,16,8);g.fill();
  if(mode==='win'){g.fillStyle='#FFD23F';rr(-150,-230,300,220,24);g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke();txt('YOU WON!',0,-180,50,{fill:'#E8323C',sw:9});txt('FREE GAME',0,-110,38,{fill:'#111',stroke:0});txt('CASH',0,-60,46,{fill:'#111',stroke:0});
    const b=0.92+0.08*Math.sin(t*10);g.save();g.translate(0,90);g.scale(b,b);g.fillStyle=GRN;rr(-130,-50,260,100,50);g.fill();g.stroke();txt('CLAIM',0,2,48,{fill:'#111',stroke:0});g.restore();
    txt('★ ★ ★ ★ ★',0,210,40,{fill:YEL,sw:6})}
  if(mode==='pay'){txt('REFUND',0,-240,52,{fill:'#fff',sw:8});txt('LOCKED 🔒'.replace('🔒',''),0,-180,40,{fill:RED,sw:8});lockIcon(0,-60,0.9,0);
    g.fillStyle='#fff';rr(-140,40,280,70,16);g.fill();txt('PAY $50 TO UNLOCK',0,76,26,{fill:'#111',stroke:0});const pr2=k>0.5;g.fillStyle=pr2?'#9A2A2A':RED;rr(-120,150,240,90,45);g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke();txt('PAY NOW',0,196,42,{fill:'#fff',sw:6})}
  if(mode==='chat'){for(let i=0;i<4;i++){const me=i%2;g.fillStyle=me?'#3FA9F5':'#3A3A4A';rr(me?-20:-150,-250+i*110,170,80,22);g.fill()}txt('???',-65,-210,34,{fill:'#fff',stroke:0});txt('pay pls',-65,-0,30,{fill:'#fff',stroke:0});txt('hurry!!',-65,-100+210,30,{fill:'#fff',stroke:0});
    g.fillStyle=RED;rr(-130,200,260,80,40);g.fill();g.strokeStyle='#111';g.lineWidth=6;g.stroke();txt('BLOCK',0,242,42,{fill:'#fff',sw:6})}
  g.restore()}
function bill(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='#7BD88F';g.strokeStyle='#1F6B33';g.lineWidth=6;rr(-70,-36,140,72,8);g.fill();g.stroke();g.beginPath();g.arc(0,0,22,0,7);g.stroke();txt('$',0,2,36,{fill:'#1F6B33',stroke:0});g.restore()}
function card(x,y,s,t,frz){g.save();g.translate(x,y);g.scale(s,s);g.rotate(-0.08);const gr=g.createLinearGradient(-200,-120,200,120);gr.addColorStop(0,'#3FA9F5');gr.addColorStop(1,'#7A3FF5');g.fillStyle=gr;g.strokeStyle='#111';g.lineWidth=9;rr(-200,-125,400,250,26);g.fill();g.stroke();
  g.fillStyle='#FFD23F';rr(-160,-60,70,52,10);g.fill();g.stroke();txt('•••• •••• •••• 4821',0,50,34,{fill:'#fff',sw:6});
  if(frz>0){g.globalAlpha=frz;g.fillStyle='rgba(200,240,255,0.75)';rr(-200,-125,400,250,26);g.fill();g.globalAlpha=1;g.save();g.rotate(t*0.6);g.strokeStyle='#fff';g.lineWidth=12;g.lineCap='round';for(let i=0;i<6;i++){g.rotate(PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-80*frz);g.moveTo(0,-50*frz);g.lineTo(-18,-66*frz);g.moveTo(0,-50*frz);g.lineTo(18,-66*frz);g.stroke()}g.restore()}g.restore()}
function pwBar(x,y,s,k){g.save();g.translate(x,y);g.scale(s,s);panel(0,0,820,360,'rgba(10,12,25,0.92)',CYAN,36);txt('NEW PASSWORD',0,-120,46,{fill:CYAN,sw:9});
  g.fillStyle='#fff';rr(-360,-70,720,90,18);g.fill();const n=Math.floor(lerp(4,16,k));txt('•'.repeat(n),0,-22,56,{fill:'#111',stroke:0});
  const col=k<0.35?RED:k<0.7?'#FF9A3D':GRN;bar(-360,60,720,64,lerp(0.2,1,k),col,k<0.35?'WEAK':k<0.7?'OK':'STRONG');g.restore()}
function adult(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);silhouette(0,0,1.3,'#8E7BFF');g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=7;rr(-170,-260,340,110,30);g.fill();g.stroke();g.beginPath();g.moveTo(-20,-152);g.lineTo(0,-115);g.lineTo(20,-152);g.fill();txt('GOOD CALL!',0,-205,40,{fill:'#111',stroke:0});g.restore()}
function form(x,y,s,k){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=9;rr(-170,-220,340,440,24);g.fill();g.stroke();txt('REPORT',0,-165,44,{fill:'#E8323C',stroke:0});txt('FRAUD',0,-118,44,{fill:'#E8323C',stroke:0});
  for(let i=0;i<4;i++){g.fillStyle='#DDE3EC';rr(-130,-70+i*62,260,36,10);g.fill();if(k>(i+1)*0.2){g.fillStyle='#3A3A4A';rr(-120,-60+i*62,lerp(60,200,hash(i)),16,8);g.fill()}}
  if(k>0.9)check(90,170,1.4);g.restore();txt('TO THE FTC',x,y+260*s,54*s,{fill:YEL,sw:11})}
function stamp(s,x,y,size,col,t,t0){if(t<t0)return;const k=seg(t,t0,t0+0.18);const sc=lerp(2.2,1,easeOut(k));g.save();g.translate(x,y);g.rotate(-0.16);g.scale(sc,sc);g.globalAlpha=k;g.font=`900 ${size}px Inter`;const w=g.measureText(s).width+60;g.strokeStyle=col;g.lineWidth=14;rr(-w/2,-size*0.75,w,size*1.5,18);g.stroke();txt(s,0,4,size,{fill:col,stroke:'#fff',sw:10});g.restore()}
function stepTag(n,label,col,t,t0,t1){pill(n+'  '+label,W/2,280,62,col,'#111',t,t0,t1)}
// ---------- opening: night room, phone pings ----------
const G0=[2.7,0,0.5];
const O0=[3.9,2.25,9.2],OL=[2.6,1.55,0];
function openShot(tt){putGuy(RM.S,...G0,-0.08);holdPhone('chest');
  P(tt,{expr:tt<1.4?'excited':'happy',mouth:'grin',reachR:PH_CHEST,poleR:[-1,-0.4,0],curlR:0.7,armL:[0.45+0.2*Math.sin(tt*5),0.4],bendL:1.2,curlL:0.2,headPitch:0.32,jump:0.03*Math.abs(Math.sin(tt*6))});
  clockDraw(RM,11,47);tvDraw(RM,(c,w,h)=>{c.fillStyle='#10122A';c.fillRect(0,0,w,h);c.fillStyle='#3FF0FF';c.font='900 60px Inter';c.textAlign='center';c.fillText('LOADING...',w/2,h/2)});
  RM.shot(mix(O0,[3.6,2.15,8.4],ease(seg(tt,0,CU.c1))),OL);
  const s=0.62;phoneUI(W*0.26,880+8*Math.sin(tt*2),s*pop(tt,0.25),tt,'win')}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0,0.3))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('WHAT SHOULD YOU DO IF YOU',W/2,200,56,{sw:12});txt('GET SCAMMED',W/2,305,120,{fill:RED,sw:24});txt('ONLINE?',W/2,420,96,{fill:YEL,sw:20});g.restore();
    comic('DING!',W*0.74,640,104,t,0.9,{life:0.8,rot:0.12,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;putGuy(RM.S,...G0,0.25);holdPhone('chest');const paid=u>1.4;
    P(t,{expr:!paid?'determined':u<2.6?'shocked':'sad',wide:paid&&u<2.6,mouth:!paid?'smile':'o',mouthSize:0.8,reachR:PH_CHEST,poleR:[-1,-0.4,0],curlR:0.7,reachL:paid?null:[0.05,1.36,0.52],armL:paid?[0.6,0.5]:undefined,bendL:paid?1.4:undefined,curlL:paid?0.3:0,headPitch:paid?0.05:0.3});
    RM.shot(mix([0.9,2.3,9.4],[1.2,2.25,8.6],ease(seg(u,0,4))),[3.3,1.45,0.3]);flash(t,CU.c1,0.15);
    phoneUI(W*0.76,800,0.6*pop(t,CU.c1+0.05),t,'pay',seg(u,1.3,1.5));
    if(paid){for(let i=0;i<7;i++){const p=seg(u,1.45+i*0.12,2.6+i*0.12);if(p>0&&p<1)bill(W*0.72+p*(300+hash(i)*200),800-p*(500+hash(i*3)*300),0.9,p*6+i)}}
    txt("DON'T PAY MORE!",W/2,260,96,{fill:RED,sw:20});stamp('SCAM #2',W*0.5,1150,96,YEL,t,CU.c1+2.9);comic('BYE BYE $50',W*0.3,640,64,t,CU.c1+1.6,{life:1.1,rot:-0.1,fill:GRN})}
  else if(t<CU.c3){const u=t-CU.c2;putGuy(RM.S,...G0,-0.45);holdPhone('chest');const blk=u>1.3;
    P(t,{expr:u<1.0?'thinking':blk?'smug':'determined',mouth:blk?'grin':'smile',reachR:PH_CHEST,poleR:[-1,-0.4,0],curlR:0.7,reachL:blk?[0.55,1.85,0.55]:[0.05,1.36,0.52],poleL:[1,-0.4,0],curlL:blk?0:0.2,headPitch:blk?0:0.25,headYaw:blk?-0.25:0});
    RM.shot(mix([5.4,2.4,9.6],[5.0,2.35,8.8],ease(seg(u,0,3))),[2.2,1.5,0.3]);flash(t,CU.c2,0.15);
    txtA('INSTEAD...',W/2,280,90,1-seg(u,0.9,1.1),{fill:'#fff',sw:18});stepTag('1','STOP REPLYING',GRN,t,CU.c2+1.05,CU.c3);
    phoneUI(W*0.27,860,0.62*pop(t,CU.c2+0.1),t,'chat');stamp('BLOCKED',W*0.27,880,72,RED,t,CU.c2+1.6);comic('BYE!',W*0.76,620,100,t,CU.c2+1.4,{life:0.8,rot:0.1,fill:YEL})}
  else if(t<CU.c4){const u=t-CU.c3;CT.mood('day');putGuy(CT.S,-14.6,0.18,-3.9,0.12);holdPhone('ear');
    P(t,{expr:u<1.4?'determined':'relieved',mouth:'o',mouthSize:0.5+0.3*Math.abs(Math.sin(t*9)),reachR:PH_EAR,poleR:[-1,-0.6,-0.2],curlR:0.8,armL:[0.5+0.15*Math.sin(t*3),0.5],bendL:1.3+0.3*Math.sin(t*3),curlL:0.1,headRoll:0.1});
    CT.shot(mix([-11.6,2.5,8.6],[-12.0,2.4,7.6],ease(seg(u,0,3.3))),[-14.5,1.75,-4.6]);flash(t,CU.c3,0.15);
    stepTag('2','CALL YOUR BANK',CYAN,t,CU.c3+0.05,CU.c4);card(W*0.5,1130,0.62*pop(t,CU.c3+0.4),t,ease(seg(u,1.4,2.2)));if(u>2.2)txtA('FREEZE IT!',W/2,1290,72,pop(t,CU.c3+2.2),{fill:CYAN,sw:14});comic('RING RING',W*0.25,560,70,t,CU.c3+0.3,{life:1.0,rot:-0.1,fill:YEL})}
  else if(t<CU.c5){const u=t-CU.c4;putGuy(ST.S,0,0,0,0.3);holdPhone('chest');setBG(BGS.teal);
    P(t,{expr:u<1.0?'thinking':'excited',mouth:u<1.0?'o':'grin',mouthSize:0.5,reachR:PH_CHEST,poleR:[-1,-0.4,0],curlR:0.7,reachL:[0.05,1.36,0.52],curlL:0.2+0.3*Math.abs(Math.sin(t*14)),headPitch:0.28});
    ST.shot(mix([1.6,2.2,10.4],[1.2,2.1,9.4],ease(seg(u,0,2.4))),[0,1.75,0]);flash(t,CU.c4,0.15);
    stepTag('3','CHANGE PASSWORDS',PINK,t,CU.c4+0.05,CU.c5);pwBar(W/2,520,0.8*pop(t,CU.c4+0.1),ease(seg(u,0.3,1.9)));
    if(u>1.9){const s=pop(t,CU.c4+1.9);g.save();g.translate(W*0.82,850);g.scale(s,s);lockIcon(0,0,1.1,0);g.restore()}comic('CLICK',W*0.8,990,80,t,CU.c4+1.95,{life:0.6,rot:0.1,fill:YEL})}
  else if(t<CU.c6){const u=t-CU.c5;putGuy(RM.S,-4.0,0,-0.6,0.25);
    P(t,{expr:u<1.6?'neutral':'happy',mouth:u<1.6?'o':'grin',mouthSize:0.4+0.4*Math.abs(Math.sin(t*8)),armL:[0.7,0.6+0.2*Math.sin(t*4)],armR:[0.9,-0.5],bendL:1.4,bendR:1.5+0.3*Math.sin(t*4),curlL:0,curlR:0.1,headYaw:0.2});
    RM.shot(mix([-5.4,2.4,8.8],[-5.0,2.3,8.0],ease(seg(u,0,3.4))),[-3.7,1.55,-0.5]);flash(t,CU.c5,0.15);
    stepTag('4','TELL AN ADULT + REPORT',YEL,t,CU.c5+0.05,CU.c6);adult(W*0.8,760,0.58*pop(t,CU.c5+0.2),t);if(u>1.6)form(W*0.8,1110,0.55*pop(t,CU.c5+1.6),seg(u,1.8,3.2));
    comic('NICE!',W*0.75,1210,90,t,CU.c5+2.9,{life:0.5,rot:0.1,fill:GRN})}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
