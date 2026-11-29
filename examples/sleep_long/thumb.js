const T0=0,TT=1;
window.render=function(t){g.clearRect(0,0,W,H);hideProps();hideFX();holder.visible=true;holder.rotation.order='XYZ';guy.outfit({headphones:1});
  setBG('repeating-conic-gradient(from 0deg at 70% 45%,rgba(255,255,255,0.13) 0deg 10deg,rgba(255,255,255,0) 10deg 20deg),radial-gradient(circle at 70% 45%,#FFE14D 0%,#FF8A1F 40%,#C21E3A 100%)');
  const St=scene('stage');putGuy(St.S,0.85,-1.62,0,-0.25);guy.pose({...idle(0.5),reachL:[0.42,1.72,0.32],reachR:[-0.42,1.72,0.32],curlL:0.3,curlR:0.3,mouth:'o',mouthSize:1.0,wide:true,brow:0.04,blink:false,jump:0});St.shot([0,0.15,2.6],[0.35,0.12,0]);
  // text
  g.save();g.translate(W*0.27,H*0.33);g.rotate(-0.06);txt('11 DAYS',0,0,250,{fill:'#FFE14D',sw:44});g.restore();
  g.save();g.translate(W*0.27,H*0.62);g.rotate(-0.06);g.fillStyle='#111';rr(-400,-110,800,220,40);g.fill();txt('NO SLEEP',0,8,170,{fill:'#fff',sw:0,stroke:0});g.restore();
  g.save();g.translate(W*0.15,H*0.86);g.scale(0.9,0.9);g.fillStyle='rgba(10,12,30,0.9)';rr(-150,-60,300,120,60);g.fill();g.restore();txt('264 HRS',W*0.15,H*0.86,62,{fill:'#FF4A4A',sw:10});
  };
