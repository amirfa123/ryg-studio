// ===== Chapter 4: everyone plugs in a kettle (global 131.469 - 170.107) =====
const T0=131.469,TT=38.638;
const OUT4=()=>guy.outfit({chefhat:1});
function W2L(px,pz,ry,wx,wy,wz){const dx=wx-px,dz=wz-pz,c=Math.cos(ry),s=Math.sin(ry);return [dx*c-dz*s,wy,dx*s+dz*c]}
function kGuy(t,on,expr,o={}){const K=kitchenKettle();kettleOn(K,on);putGuy(K.S,0.55,0,-1.85,-1.0);const rl=W2L(0.55,-1.85,-1.0,-0.13,1.3,-2.7);guy.pose(P(t,expr,{reachR:rl,curlR:0.7,armL:[0.5,0.3],bendL:1.0,...o}));return K}
function demandChart(x,y,w,h,k,t){g.save();panel(x,y,w+80,h+150,'rgba(250,248,240,0.96)','#111',26);const x0=x-w/2,y0=y+h/2-10;txt('BRITAIN\'S POWER DEMAND',x,y-h/2-24,36,{fill:'#111',stroke:0});
  const f=u=>0.3+0.05*Math.sin(u*20)+(u>0.55?0.55*(1-Math.exp(-(u-0.55)*30))*Math.exp(-(u-0.55)*3):0);g.strokeStyle='#E8742A';g.lineWidth=8;g.lineJoin='round';g.beginPath();for(let i=0;i<=200*clamp(k);i++){const u=i/200,px=x0+u*w,py=y0-f(u)*h;i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke();
  g.setLineDash([14,10]);g.strokeStyle='#888';g.lineWidth=4;g.beginPath();g.moveTo(x0+0.55*w,y-h/2+10);g.lineTo(x0+0.55*w,y0);g.stroke();g.setLineDash([]);txt('FINAL WHISTLE',x0+0.55*w,y0+34,24,{fill:'#555',stroke:0});
  if(k>0.7)txt('+2,800 MW',x0+0.75*w,y-h/2+40,54,{fill:'#E8742A',sw:8});g.restore()}
window.render=function(tl){const t=tl,tg=t+T0;ebase();OUT4();
  runShots(t,[
  [2.0,(t,a,b)=>{kGuy(t,false,'neutral');scene('kitchen').shot([-0.5,2.6,4.2],[-0.1,1.3,-2.3]);eIntro(t,4,'PLUGS IN A KETTLE',ACOL[3],3)}],
  // part four
  [4.35,(t,a,b)=>{const on=t>a+1.2;const K=kGuy(t,on,on?'excited':'determined');K.shot(mix([-2.4,2.0,2.2],[-1.8,1.8,1.2],ease(seg(t,a,b))),[-0.1,1.3,-2.3]);if(on)steam(W*0.56,H*0.38,t,1.4);pill('PART 4: EVERYONE PLUGS IN A KETTLE',W*0.5,H*0.12,56,ACOL[3],'#111',t,a,b);if(on)comic('CLICK!',W*0.3,H*0.5,90,t,a+1.2,{life:0.7,fill:ORG})}],
  // in Britain this actually happens
  [6.35,(t,a,b)=>{clear3d();setBG('red');teaCup2D(W*0.28,H*0.58,2.0*pop(t,a),t);bigWord('IN BRITAIN',W*0.66,H*0.36,130,t,a+0.1,'#fff');stamp('IT REALLY HAPPENS',W*0.66,H*0.62,70,YEL,t,a+0.9)}],
  // after a big TV moment
  [7.95,(t,a,b)=>{const R=scene('room');putGuy(R.S,0,0,1.5,PI);guy.pose(P(t,'excited',{...SIT,armL:[2.4,0.3+0.3*Math.sin(t*9)],armR:[2.4,-0.3],bendL:0.4,bendR:0.4,curlL:1,curlR:1}));R.shot([1.2,1.6,-1.0],[0.3,1.2,1.5]);
    tv2D(W*0.24,H*0.48,1.1,t,seg(t,a+0.4,a+1.0));txt('BIG TV MOMENT',W*0.24,H*0.18,56,{fill:YEL,sw:11})}],
  // millions make tea at once
  [10.1,(t,a,b)=>{CW.crowd(false);putGuy(CW.S,0,0,0,0);guy.pose(P(t,'happy'));CW.shot([0,9,20],[0,6,-20],36);for(let i=0;i<18;i++){const p=pop(t,a+i*0.08);if(p<=0)continue;const x=W*(0.08+(i%6)*0.17),y=H*(0.3+Math.floor(i/6)*0.2);kettleShape(x,y,0.45*p,t,1);steam(x,y-40,t+i,0.6)}bigWord('MILLIONS OF KETTLES',W*0.45,H*0.8,90,t,a+0.6,ORG)}],
  // 1990 World Cup penalty shootout
  [13.3,(t,a,b)=>{const s=SPE('soccer',NIGHTSKY,t,1,'1990');G(s,0,-0.6,PI,P(t,'scared',glovesAt([0.75,1.3,0.45],[-0.75,1.3,0.45])));props.gloves.visible=true;const p=s.pro(2,0x2E6FD0,{});p.root.position.set(-0.6,0,-12.2);const k0=a+0.8;proKick(p,seg(t,k0,k0+0.6));const bk=seg(t,k0+0.5,k0+0.95);s.ball('soccer',[lerp(0,2.4,bk),lerp(0.2,1.6,bk),lerp(-11,0.6,bk)]);
    s.goalNet.position.z=bk>=1?1.6+0.4*Math.max(0,1-(t-k0-0.95)*3):1.6;shotZ(s,[-3.5,1.4,-16],[0,1.2,-3]);pill('1990 · WORLD CUP PENALTY SHOOTOUT',W*0.5,H*0.12,54,'#2E6FD0','#fff',t,a,b);if(bk>=1)comic('GOAL!',W*0.7,H*0.35,110,t,k0+0.95,{life:0.8,fill:YEL})}],
  // power demand jumped by 2,800 MW in minutes
  [17.3,(t,a,b)=>{clear3d();setBG('blue');demandChart(W*0.5,H*0.52,1300,520,seg(t,a,a+2.6),t);if(t>a+2.4)bigWord('IN MINUTES!',W*0.5,H*0.9-40,80,t,a+3.1,YEL)}],
  // like a few big nuclear reactors switching on
  [20.2,(t,a,b)=>{clear3d();setBG('linear-gradient(#5BB8FF,#CFEFFF)');for(let i=0;i<3;i++){const p=pop(t,a+0.3+i*0.35);if(p>0)reactor2D(W*(0.25+i*0.25),H*0.62,1.6*p,t,1)}bigWord('≈ A FEW NUCLEAR REACTORS',W*0.5,H*0.16,84,t,a+0.1,'#fff')}],
  // one kettle pulls about 2.5 kW
  [22.85,(t,a,b)=>{const K=kGuy(t,true,'happy');K.shot([-1.2,1.7,-0.9],[-0.2,1.3,-2.6]);steam(W*0.5,H*0.32,t,1.6);numPanel(W*0.74,H*0.74,'≈ 2.5 kW','ONE KETTLE',ORG,560)}],
  // times eight billion
  [24.1,(t,a,b)=>{clear3d();setBG('neon');const [sx,sy]=shake(t,a+0.2,12,0.4);bigWord('× 8,200,000,000',W*0.5+sx,H*0.48+sy,150,t,a+0.05,YEL);for(let i=0;i<8;i++){const an=i/8*PI*2+t;kettleShape(W/2+Math.cos(an)*780,H*0.5+Math.sin(an)*380,0.5,t,1)}}],
  // around twenty terawatts
  [25.9,(t,a,b)=>{PLN.people(0.02,t,'lift');PLN.guyTop(0.2);guy.pose(P(t,'shocked',{...SHOCK(t)}));PLN.pl.rotation.y=t*0.2;PLN.shot([0,4,30],[0,0,0],SPACEB);stars2D();for(let i=0;i<14;i++){const an=i/14*PI*2+t*0.4;kettleShape(W/2+Math.cos(an)*480,H*0.55+Math.sin(an)*400,0.4,t,1)}
    numPanel(W/2,H*0.14,'≈ 20 TERAWATTS','8 BILLION KETTLES',ORG,820)}],
  // all the power plants on Earth make about 3.5 TW on average
  [30.9,(t,a,b)=>{clear3d();setBG('blue');powerBars(W*0.5,H*0.52,seg(t,a,a+1.4),t,0);for(let i=0;i<4;i++)reactor2D(W*(0.15+i*0.24),H*0.88,0.5,t,1);bigWord('ALL POWER PLANTS ON EARTH',W*0.46,H*0.14,76,t,a+0.1,'#5BE37A')}],
  // so we'd ask for over five times more power
  [34.95,(t,a,b)=>{clear3d();setBG('red');const k=seg(t,a,a+1.2);const [sx,sy]=shake(t,a+1.2,14,0.6);powerBars(W*0.5+sx,H*0.55+sy,1,t,k);bigWord('OVER 5× TOO MUCH!',W*0.46,H*0.14,110,t,a+1.2,'#FF3B3B')}],
  // frequency drops
  [36.15,(t,a,b)=>{clear3d();setBG('#160810');const hz=lerp(50,47.2,easeOut(seg(t,a,b)));freqDial(W*0.5,H*0.5,230,hz,t);bigWord('FREQUENCY DROPS',W*0.5,H*0.12,100,t,a+0.05,'#FF8A3D');arrow(W*0.78,H*0.3,W*0.78,H*0.65,'#FF3B3B',24)}],
  // breakers trip
  [37.15,(t,a,b)=>{clear3d();setBG('#111');breaker2D(W*0.5,H*0.52,1.5,seg(t,a,a+0.8),t);bigWord('TRIP!',W*0.78,H*0.4,140,t,a+0.3,'#FF3B3B');comic('CLACK',W*0.25,H*0.4,90,t,a+0.3,{life:0.6,fill:'#fff'})}],
  // lights out
  [37.9,(t,a,b)=>{const C=scene('city');putGuy(C.S,-0.5,0,1.2,0.1);setBG('night');guy.pose(P(t,'scared',{...SHOCK(t)}));C.shot([0.1,2.0,5.0],[-0.4,1.8,0]);const fl=(t*13%1)<0.3&&t<a+0.35;tint('rgba(0,0,10,1)',fl?0.3:0.82);bigWord('LIGHTS OUT',W*0.5,H*0.2,150,t,a+0.1,'#fff')}],
  // everywhere
  [TT,(t,a,b)=>{PLN.people(0,t,'still');PLN.guyTop(0.2);guy.pose(P(t,'sad'));PLN.shot([0,5,26],[0,0,0],'#02030A');tint('rgba(0,0,15,1)',0.7);const [sx,sy]=shake(t,a,10,0.4);bigWord('EVERYWHERE.',W*0.5+sx,H*0.5+sy,170,t,a+0.05,'#FF3B3B');flash(t,b-0.1,0.1)}],
  ]);
  vignette();hudE(tg);cap16(tg)};
