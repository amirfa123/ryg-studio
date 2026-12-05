const T0=0,TT=1;
window.render=function(t){base();guy.outfit({snapback:1,capColor:0xFF2A4A});
  setBG('repeating-conic-gradient(from 0deg at 68% 48%,rgba(255,255,255,0.16) 0deg 10deg,rgba(255,255,255,0) 10deg 20deg),radial-gradient(circle at 68% 48%,#7FF0FF 0%,#1F8FFF 42%,#1A1270 100%)');
  const St=scene('stage');holder.visible=true;putGuy(St.S,0.8,-1.62,0,-0.25);guy.pose({...idle(0.5),reachL:[0.42,1.72,0.32],reachR:[-0.42,1.72,0.32],curlL:0.3,curlR:0.3,expr:'panic',mouth:'teeth',teethGap:0.9,wide:true,brow:0.04,blink:false,jump:0});St.shot([0,0.15,2.6],[0.35,0.12,0]);
  for(const [k,x,y,s,dx,dy] of [[0,0.47,0.2,1.6,-1,0.3],[2,0.92,0.2,1.7,1,0.4],[4,0.93,0.8,1.8,1,-0.3],[3,0.5,0.86,1.6,-1,-0.4]]){streak(W*x+dx*260,H*y+dy*260,W*x+dx*60,H*y+dy*60,'#fff',40);sportIcon(k,W*x,H*y,s)}
  g.save();g.translate(W*0.24,H*0.3);g.rotate(-0.06);txt('ME vs',0,-10,150,{fill:'#FFFFFF',sw:36,stroke:'#1A0A2A'});txt('PROS',0,150,200,{fill:'#FFE14D',sw:40,stroke:'#1A0A2A'});g.restore();
  g.save();g.translate(W*0.24,H*0.76);g.rotate(-0.06);g.fillStyle='#FF2A4A';rr(-300,-120,600,240,44);g.fill();g.strokeStyle='#111';g.lineWidth=14;g.stroke();txt('0–6?!',0,10,200,{fill:'#FFFFFF',sw:0,stroke:0});g.restore();
  };
