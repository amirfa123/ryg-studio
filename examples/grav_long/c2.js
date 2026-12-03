// ===== Chapter 2: Moon gravity 0.17 G (global 50.429 - 80.766) =====
const T0=50.429,TT=30.337;
function stg(x,y,ry,pose,cam,look,bgk,z=1){const St=scene('stage');putGuy(St.S,x,y,0,ry);guy.pose(pose);shotZ(St,cam,look,z);setBG(bgk);return St}
function moonGuy(x,h,ry,pose,cam,look,z=1){return stg(x,-1.1+h,ry,pose,cam||[0,0.6,8.5],look||[0,0.5,0],MOONBG,z)}
window.render=function(tl){const t=tl,tg=t+T0;base();guy.outfit({snapforward:1,capColor:0xEDEDF2});
  runShots(t,[
  [2.6,(t,a,b)=>{if(t<1.6){moonGuy(0,0.8+0.2*Math.sin(t*2),0,P(t,'happy',{armL:[1.2,0.5],armR:[1.2,-0.5]}));chIntro(t,2,'0.17 G','THE MOON','#C9C9CF')}
    else{clear3d();setBG(SPACEBG);dial2D(W*0.5,H*0.42,240*zoomPunch(t,1.6,0.08),lerp(0.38,0.17,ease(seg(t,1.7,2.3))),t);comic('CRANK!',W*0.78,H*0.25,100,t,1.7,{life:0.8,rot:0.1,fill:YEL})}}],
  [3.6,(t,a,b)=>{const k=ease(seg(t,a,b));moonGuy(0.5,0,-0.3,P(t,'excited',{armL:[2.3,0.3],armR:[0.4,0]}),[lerp(-1,0,k),0.7,8],[0.3,0.5,0]);earth2D(W*0.2,H*0.18,80,t*0.2);pill('MOON GRAVITY',W*0.66,H*0.13,70,'#E4E4EA','#111',t,a+0.05,b)}],
  [5.3,(t,a,b)=>{clear3d();setBG(SPACEBG);planet2D(W*0.32,H*0.48,260*pop(t,a,0.4),'moon',t*0.1);bigWord('17%',W*0.72,H*0.42,250,t,a+0.15,'#fff');pill('OF EARTH',W*0.72,H*0.66,60,'#C9C9CF','#111',t,a+0.4,b)}],
  [7.1,(t,a,b)=>{clear3d();setBG('blue');const k=ease(seg(t,5.6,6.5));weightPanel(W*0.5,H*0.42,lerp(70,12,k),'KG','YOU ON THE MOON','#E4E4EA');scale2D(W*0.5,H*0.72,2.2*zoomPunch(t,6.5,0.1),Math.round(lerp(70,12,k))+' KG');if(t>6.5)comic('FEATHER!',W*0.82,H*0.2,100,t,6.5,{life:0.6,rot:0.1,fill:YEL})}],
  [8.8,(t,a,b)=>{const ph=seg(t,a+0.1,b),h=3.4*Math.sin(PI*ph);moonGuy(0,h,0.2,P(t,'excited',{armL:[2.6,0.4],armR:[2.6,-0.4],curlL:0,curlR:0,legL:[0.6,0.9,0],legR:[0.3,0.6,0]}),[0,0.9+h*0.4,lerp(9,12,ph)],[0,0.6+h*0.6,0]);bigWord('×6 HIGHER',W*0.5,H*0.14,130,t,a+0.1,YEL)}],
  [11.8,(t,a,b)=>{const drop=seg(t,9.4,b);moonGuy(-0.6,0,0.3,P(t,drop>0?'shocked':'happy',{reachR:[-0.45,1.3,0.5],curlR:drop>0?0:0.8,headPitch:0.3}),[0.4,0.6,7.2],[0,0.5,0]);
    const py=lerp(H*0.47,H*0.86,drop*drop*0.95+drop*0.05);phone2D(W*0.55,py,1.0,drop*1.8);if(drop>0)pill('SLOW MOTION',W*0.78,H*0.2,64,'#C9C9CF','#111',t,9.5,b);if(t<9.4)pill('DROP YOUR PHONE',W*0.3,H*0.14,60,'#fff','#111',t,a,9.4)}],
  [15.2,(t,a,b)=>{clear3d();setBG('night');const k=t-12.2;for(const [cx,lab,tt,col] of [[W*0.28,'EARTH',0.5,'#4FB8FF'],[W*0.72,'MOON',1.23,'#E4E4EA']]){panel(cx,H*0.5,700,720,'rgba(10,12,30,0.9)',col,30);txt(lab,cx,H*0.2,62,{fill:col,sw:10});
      const f=clamp(k/tt);phone2D(cx-150,lerp(H*0.3,H*0.76,f*f),0.9,f*2);g.fillStyle='#555';g.fillRect(cx-280,H*0.8,560,10);stopwatch(cx+150,H*0.48,110,Math.min(Math.max(k,0),tt))}
    if(t>13.8)comic('OVER 2×!',W*0.72,H*0.9,70,t,13.8,{life:1.3,fill:YEL})}],
  [17.5,(t,a,b)=>{const ph=(t*1.4)%1,h=0.8*Math.sin(PI*ph);const x=lerp(-2.5,2.5,seg(t,a,b));moonGuy(x,h,PI/2,P(t,'happy',{legL:[0.4,0.6,0],legR:[0.4,0.6,0],armL:[0.8,0.2],armR:[0.8,-0.2]}),[0,0.8,9],[x*0.6,0.6,0]);pill('NO WALKING',W*0.5,H*0.13,64,'#FF4A4A','#fff',t,a+0.1,b);if(h<0.06)comic('BOING',W*0.5+x*90,H*0.62,70,t,t-0.01,{life:0.3,fill:YEL})}],
  [19.2,(t,a,b)=>{const ph=(t*1.4)%1,h=1.0*Math.sin(PI*ph);moonGuy(0.9,h,-0.3,P(t,'excited',{legL:[0.4,0.6,0],legR:[0.4,0.6,0],armL:[1.2,0.4],armR:[1.2,-0.4],bendL:1.4,bendR:1.4}),[0,0.7,8.5],[0,0.6,0]);
    const ph2=((t+0.35)*1.4)%1;roo2D(W*0.28,H*0.66-260*Math.sin(PI*ph2),1.6,t);pill('LIKE KANGAROOS',W*0.5,H*0.12,64,'#C98A50','#fff',t,a+0.1,b)}],
  [20.1,(t,a,b)=>{stg(0,-1.1,0,{...CHEER(t),...guy.life(t),expr:'happy'},[0,0.6,7.5],[0,0.6,0],'gold');pill('FUN FOR A WEEK',W*0.5,H*0.13,70,'#5BE37A','#111',t,a+0.05,b);confetti(t,a,40)}],
  [22.8,(t,a,b)=>{clear3d();setBG('red');bigWord('BUT...',W*0.5,H*0.18,140,t,a+0.02,'#fff');bone2D(W*0.5,H*0.55,2.0*zoomPunch(t,a,0.06),seg(t,a+0.3,b),t);if(t>21.9)comic('CRUMBLE',W*0.8,H*0.8,90,t,21.9,{life:0.8,fill:YEL})}],
  [28.1,(t,a,b)=>{clear3d();setBG('blue');const m=Math.min(6,Math.floor(seg(t,a,b-0.3)*7));calendar2D(W*0.24,H*0.5,1.2,m,((t-a)*7/(b-a-0.3))%1,0,'MONTH');
    const bm=100-1.25*m;panel(W*0.67,H*0.47,820,560,'rgba(10,12,30,0.9)','#F4EEDC',30);bone2D(W*0.67,H*0.36,1.6,m/10,t);txt('BONE MASS',W*0.67,H*0.56,44,{fill:'#BFC6D8',stroke:0});txt(bm.toFixed(1)+'%',W*0.67,H*0.66,90,{fill:m>3?'#FF4A4A':'#fff',stroke:0});
    pill('-1% TO -1.5% EVERY MONTH',W*0.5,H*0.12,60,'#FF4A4A','#fff',t,a+0.2,b);if(t>23.3)pill('IN SPACE',W*0.24,H*0.82,50,'#fff','#111',t,23.3,b)}],
  [TT,(t,a,b)=>{const rep=0.5+0.5*Math.sin(t*5);moonGuy(0,0,0,{...heavyPose(t,rep*0.8),...guy.life(t),expr:'determined',mouth:'teeth'},[0.6,0.6,7],[0,0.5,0]);
    comic('A LOT!',W*0.78,H*0.62,110,t,29.4,{life:0.9,rot:0.1,fill:YEL});pill('WORK OUT',W*0.2,H*0.14,64,'#5BE37A','#111',t,a+0.1,b);txt('SQUATS: '+(1+Math.floor((t-a)*5/(2*PI))),W*0.22,H*0.3,56,{fill:'#fff',sw:10})}],
  ]);
  vignette();hud(tg);cap16(tg)};
