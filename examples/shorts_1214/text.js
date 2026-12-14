// ===== What should you do if you text the wrong person? (useful scenario / social) =====
const TT=21.05;
const CU={c1:2.62,c2:5.38,c2b:8.29,c3:10.25,c3b:13.38,c4:15.13,c4b:17.31,c5:18.33,c6:19.49};
guy.outfit({snapforward:1,capColor:0x5B3FD0});
const R=scene('room');
mkProp('phone',p=>{part(p,new THREE.BoxGeometry(0.16,0.3,0.025),toon(0x22222C),[0,0,0],[1,1,1],[0,0,0],0.006);part(p,new THREE.PlaneGeometry(0.135,0.26),basic(0x8FE3FF),[0,0,0.014],[1,1,1],[0,0,0],0)});
// ---------- 2D phone UI ----------
function phoneUI(x,y,s,who,msgs,o={}){g.save();g.translate(x,y);g.scale(s,s);g.rotate(o.rot||0);
  g.fillStyle='#1B1B24';g.strokeStyle='#111';g.lineWidth=12;rr(-280,-470,560,940,60);g.fill();g.stroke();g.fillStyle='#F7F8FB';rr(-252,-440,504,880,40);g.fill();
  g.fillStyle='#EDEFF5';rr(-252,-440,504,120,40);g.fill();g.fillRect(-252,-370,504,50);g.fillStyle='#B59CFF';g.beginPath();g.arc(0,-380,34,0,7);g.fill();txt(who[0],0,-378,36,{fill:'#fff',stroke:0});txt(who,0,-330,26,{fill:'#111',stroke:0});
  g.save();g.beginPath();rr(-252,-310,504,750,0);g.clip();let yy=390-(o.extraBottom||0);for(let i=msgs.length-1;i>=0;i--){const m=msgs[i];const k=m.k===undefined?1:m.k;if(k<=0)continue;
    g.save();g.globalAlpha=Math.min(1,k*1.5);const sc=0.6+0.4*backOut(clamp(k));g.translate(m.me?230:-230,yy);g.scale(sc,sc);chatBubble(0,0,1,m.s,m.me,m.col);g.restore();
    if(m.note){txt(m.note,m.me?140:-140,yy+50,22,{fill:'#8A8FA0',stroke:0,align:m.me?'center':'center'})}yy-=m.note?130:95}g.restore();
  if(o.after)o.after();g.restore()}
function wallText(x,y,k){g.save();g.fillStyle='#2F8BFF';g.strokeStyle='#111';g.lineWidth=5;const h=lerp(60,560,clamp(k));rr(x-230,y-h,460,h,30);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,0.85)';for(let i=0;i<Math.floor(h/34)-1;i++){g.fillRect(x-200,y-h+24+i*34,360-((i*53)%90),12)}g.restore()}
function timerRing(x,y,s,f,label){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.arc(0,0,90,0,7);g.fill();g.stroke();g.strokeStyle=f>0.25?GRN:RED;g.lineWidth=18;g.beginPath();g.arc(0,0,70,-PI/2,-PI/2+PI*2*clamp(f));g.stroke();txt(label,0,4,46,{fill:'#111',stroke:0});g.restore()}
function personDot(x,y,s,col,skin){g.fillStyle=col;g.strokeStyle='#111';g.lineWidth=4*s;rr(x-14*s,y-10*s,28*s,40*s,14*s);g.fill();g.stroke();g.fillStyle=skin;g.beginPath();g.arc(x,y-24*s,13*s,0,7);g.fill();g.stroke();g.fillStyle='#22222C';g.fillRect(x+6*s,y-6*s,10*s,16*s)}
// ---------- staging ----------
function holdPhoneUp(t,o={}){props.phone.visible=true;props.phone.position.set(-0.2,1.5,0.62);props.phone.rotation.set(-0.6,0.3,0.1);P(t,{reachR:[-0.22,1.4,0.62],poleR:[-1,-0.6,-0.2],curlR:0.75,...o})}
function typing(t,fast=1,o={}){props.phone.visible=true;props.phone.position.set(0,1.3,0.6);props.phone.rotation.set(-0.95,0,0);const tp=0.02*Math.sin(t*28*fast);P(t,{reachL:[0.09,1.27+tp,0.62],reachR:[-0.09,1.27-tp,0.62],poleL:[1,-0.5,0],poleR:[-1,-0.5,0],curlL:0.55,curlR:0.55,headPitch:0.3,lookY:-0.7,...o})}
const OC0=[3.4,2.1,-2.6],OC1=[3.1,2.05,-2.2],OL=[1.6,1.75,0.5];
function openShot(tt){putGuy(R.S,1.1,0,0.5,PI-0.45);holdPhoneUp(tt,{expr:tt<0.8?'shocked':'panic',wide:true,armL:[1.6+0.15*Math.sin(tt*9),0.6],bendL:1.6,curlL:0.1,headPitch:0.05,jump:0.015*Math.sin(tt*14)});
  R.cam.fov=50;R.cam.updateProjectionMatrix();R.shot(mix(OC0,OC1,ease(seg(tt,0,CU.c1))),OL);
  phoneUI(W*0.3,860,0.72,'MOM',[{s:'dinner at 7!',me:false},{s:'ugh mom is SO annoying',me:true,note:'Delivered'}],{rot:0.06})}
window.render=function(t){g.clearRect(0,0,W,H);hideProps();guy.root.rotation.set(0,0,0);holder.rotation.set(0,0,0);
  if(t<CU.c1){openShot(t);
    const a=easeOut(seg(t,0.15,0.45))*(1-seg(t,CU.c1-0.25,CU.c1));g.save();g.globalAlpha=a;txt('YOU JUST TEXTED',W/2,200,80,{sw:16});txt('THE WRONG',W/2,310,116,{fill:'#fff',sw:22});txt('PERSON?!',W/2,450,140,{fill:PINK,sw:26});g.restore();
    comic('NOOO',W*0.75,1150,96,t,0.9,{life:1.2,rot:-0.1,fill:YEL})}
  else if(t<CU.c2){const u=t-CU.c1;const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#C2334A,#3A0710 78%)');putGuy(S.S,-0.6,0,0,0.35);typing(t,1.6,{expr:'panic',wide:true,jump:0.02*Math.sin(t*20)});
    const[sx,sy]=shake(t,t,0.2,0.0);S.shot(mix([0.2,1.3,9.6],[0.1,1.4,8.6],ease(seg(u,0,2.8))),[0.25,2.2,0]);flash(t,CU.c1,0.15);
    const spam=['WAIT','not you!!','i mean','ur not annoying','pls ignore','HELLO??','delete that','im sorry','ok bye','jk','...','im moving out'];const n=Math.floor(lerp(0,12,seg(u,0.15,2.4)));
    const ms=[{s:'ugh mom is SO annoying',me:true}];for(let i=0;i<n;i++)ms.push({s:spam[i],me:true,k:clamp((u-0.15-i*0.19)*5)});
    phoneUI(W*0.68,800,0.78,'MOM',ms,{rot:-0.05});
    g.save();const k=pop(t,CU.c1+0.4,0.3);g.translate(W*0.24,560);g.scale(k,k);g.rotate(-0.1);panel(0,0,330,200,'rgba(10,12,25,0.92)',RED,30);txt(String(n),0,-20,110,{fill:RED,sw:14});txt('MESSAGES',0,62,34,{fill:'#fff',stroke:0});g.restore();
    pill("DON'T PANIC-TEXT!",W/2,200,74,RED,'#fff',t,CU.c1+0.05,CU.c2);if(u>2.4)bigX(W*0.7,760,0.7,t,CU.c1+2.4);comic('TAP TAP TAP',W*0.28,820,58,t,CU.c1+0.5,{life:1.6,rot:0.08,fill:YEL})}
  else if(t<CU.c3){const u=t-CU.c2;const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#0F8A8A,#062A35 78%)');putGuy(S.S,-0.7,0,0,0.4);
    const press=u>1.0&&u<2.6;typing(t,0.4,{expr:u<2.9?'determined':'relieved',reachL:press?[0.03,1.33,0.66]:[0.09,1.27,0.62],curlL:press?0.2:0.55,mouth:u>2.9?'grin':'smile'});
    S.shot(mix([0.1,1.3,9.4],[0.0,1.4,8.8],ease(seg(u,0,4.9))),[0.2,2.2,0]);flash(t,CU.c2,0.15);
    step(1,'UNSEND IT FAST','iMESSAGE GIVES YOU 2 MINUTES',t,CU.c2,CU.c3,CYAN);
    const gone=seg(u,2.6,3.0);const ms=[{s:'dinner at 7!',me:false}];if(gone<1)ms.push({s:'ugh mom is SO annoying',me:true,k:1-gone});else ms.push({s:'You unsent a message',me:true,col:'#E6E8EE'});
    phoneUI(W*0.68,840,0.78,'MOM',ms,{after:()=>{if(u>1.0&&u<2.6){g.save();g.fillStyle='rgba(0,0,0,0.35)';g.fillRect(-252,-310,504,750);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=5;rr(-40,140,280,150,24);g.fill();g.stroke();txt('Reply',100,180,30,{fill:'#111',stroke:0});g.fillStyle=pop(t,CU.c2+1.6,0.2)>0.5?'#FFE0E0':'#fff';rr(-36,222,272,64,16);g.fill();txt('Undo Send',100,256,32,{fill:RED,stroke:0});g.restore()}
      if(u>2.6&&u<3.6)comic('POOF!',0,330,80,t,CU.c2+2.6,{life:0.9,fill:YEL})}});
    timerRing(W*0.25,700,0.9,1-seg(t,CU.c2b,CU.c3)*0.15,u<2.9?'2:00':'1:41');if(u>2.9)check(W*0.25,860,1.2*pop(t,CU.c2+2.9))}
  else if(t<CU.c4){const u=t-CU.c3;putGuy(R.S,0,0.12,1.75,PI);props.phone.visible=true;props.phone.position.set(0,1.05,0.62);props.phone.rotation.set(-0.9,0,0);const tp=0.02*Math.sin(t*14)*(u<2.6?1:0);
    guy.pose({...guy.life(t),...SIT,expr:u<3.2?'thinking':'happy',mouth:u<3.2?'o':'grin',mouthSize:0.4,reachL:[0.1,1.02+tp,0.6],reachR:[-0.1,1.02-tp,0.6],poleL:[1,-0.5,0],poleR:[-1,-0.5,0],curlL:0.55,curlR:0.55,headPitch:u<3.2?0.3:0.05,lookY:u<3.2?-0.7:0});
    R.cam.fov=48;R.cam.updateProjectionMatrix();R.shot(mix([3.0,2.7,-1.9],[2.7,2.6,-1.5],ease(seg(u,0,4.9))),[0.72,1.15,1.6]);flash(t,CU.c3,0.15);
    step(2,'SEND ONE SHORT, HONEST LINE','"SORRY, WRONG CHAT!"',t,CU.c3,CU.c4,GRN);
    const ms=[{s:'You unsent a message',me:true,col:'#E6E8EE'}];if(u>2.9)ms.push({s:'sorry, wrong chat!',me:true,k:clamp((u-2.9)*3)});if(u>3.9)ms.push({s:'lol ok. dinner at 7',me:false,k:clamp((u-3.9)*3)});
    phoneUI(W*0.3,800,0.7,'MOM',ms,{rot:-0.04});if(u>4.2)heart(W*0.5,480,0.9*pop(t,CU.c3+4.2));comic('ONE LINE.',W*0.72,1150,72,t,CU.c3+3.0,{life:1.2,rot:-0.08,fill:YEL})}
  else if(t<CU.c5){const u=t-CU.c4;const S=scene('stage');const late=t>=CU.c4b;setBG(late?'radial-gradient(circle at 50% 45%,#7A4FE0,#1C0B45 78%)':'radial-gradient(circle at 50% 45%,#D08A1C,#3A2200 78%)');
    if(!late){putGuy(S.S,-0.55,0,0,0.35);typing(t,1.2,{expr:'confused'});phoneUI(W*0.68,840,0.78,'MOM',[{s:'sorry, wrong chat!',me:true}],{extraBottom:0,after:()=>{if(u>0.3)wallText(230-230+0,400,seg(u,0.3,1.6));}});
      if(u>1.6){bigX(W*0.7,700,0.75,t,CU.c4+1.6);txt('TOO MUCH!',W*0.7,1000,70,{fill:RED,sw:14})}}
    else{const v=t-CU.c4b;const k=ease(seg(v,0,0.4));putGuy(S.S,-0.55+0.9*ease(seg(v,0.3,1.0)),0,0,0.35+0.9*ease(seg(v,0.3,1.0)));
      if(v<0.35){props.phone.visible=true;props.phone.position.set(0.35,1.0,0.35);props.phone.rotation.set(0,0,0.3)}
      P(t,v<0.3?{expr:'relieved',armR:[0.4,-0.1],bendR:1.0,reachL:[0.38,1.0,0.32],curlL:0.7}:{...walk(t,8),expr:'happy',mouth:'grin'});comic('LET IT GO',W*0.68,700,90,t,CU.c4b+0.2,{life:1.0,rot:0.08,fill:CYAN})}
    S.shot(mix([0.2,1.3,9.4],[0.1,1.4,8.8],ease(seg(u,0,3.2))),[0.25,2.2,0]);flash(t,CU.c4,0.15);flash(t,CU.c4b,0.12);
    step(3,"DON'T OVER-EXPLAIN",'THEN LET IT GO',t,CU.c4,CU.c5,PINK)}
  else if(t<CU.c6){const u=t-CU.c5;const S=scene('stage');setBG('radial-gradient(circle at 50% 45%,#2D6BD8,#0A1B45 78%)');putGuy(S.S,0,0,0.6,0);P(t,{expr:'happy',mouth:'grin',armL:[0.6+0.2*Math.sin(t*10),0.3],bendL:1.2,armR:[0.6+0.2*Math.sin(t*10+1),-0.3],bendR:1.2,jump:0.05*Math.abs(Math.sin(t*10)),headRoll:0.15*Math.sin(t*5)});
    S.shot([0,1.6,9.0],[0,2.0,0]);flash(t,CU.c5,0.15);
    const cols=['#FF5E8A','#3FA8FF','#5BE37A','#FFB13D','#B59CFF','#FF7A2B'],sk=['#F1C27D','#C68C5A','#8D5524','#FFDBAC'];for(let i=0;i<26;i++){const px=60+(i%9)*120+(Math.floor(i/9)%2)*60,py=560+Math.floor(i/9)*110+10*Math.sin(t*6+i);if(Math.abs(px-W/2)<170&&py>600)continue;personDot(px,py,1.6,cols[i%6],sk[i%4]);if(i%3===0&&u>0.1+0.03*i)txt('OOPS',px,py-70,28,{fill:'#fff',sw:7})}
    pill("EVERYONE'S DONE IT",W/2,260,76,YEL,'#111',t,CU.c5+0.05,CU.c6)}
  else{const tt=t-TT;openShot(tt);flash(t,CU.c6,0.15)}
  vignette();captions(t)};
