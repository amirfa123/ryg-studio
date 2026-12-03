const T0=0,TT=1;
window.render=function(t){base();guy.outfit({snapback:1,capColor:0xFF2A4A});
  setBG('repeating-conic-gradient(from 0deg at 68% 48%,rgba(255,255,255,0.16) 0deg 10deg,rgba(255,255,255,0) 10deg 20deg),radial-gradient(circle at 68% 48%,#FFE680 0%,#FF8A1F 40%,#C2121F 100%)');
  const St=scene('stage');putGuy(St.S,0.8,-1.62,0,-0.25);guy.pose({...idle(0.5),reachL:[0.42,1.72,0.32],reachR:[-0.42,1.72,0.32],curlL:0.3,curlR:0.3,expr:'panic',mouth:'teeth',teethGap:0.9,wide:true,brow:0.04,blink:false,jump:0});St.shot([0,0.15,2.6],[0.35,0.12,0]);
  dial2D(W*0.86,H*0.74,170,10,0,{label:false});
  g.save();g.translate(W*0.26,H*0.3);g.rotate(-0.06);txt('GRAVITY',0,0,190,{fill:'#FFFFFF',sw:40,stroke:'#1A0A2A'});g.restore();
  g.save();g.translate(W*0.26,H*0.64);g.rotate(-0.06);g.fillStyle='#FF2A4A';rr(-330,-130,660,260,44);g.fill();g.strokeStyle='#111';g.lineWidth=14;g.stroke();txt('×10?!',0,10,220,{fill:'#FFE14D',sw:0,stroke:0});g.restore();
  };
