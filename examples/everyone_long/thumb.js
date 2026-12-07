const T0=0,TT=1;
window.render=function(t){ebase();guy.outfit({snapforward:1,capColor:0xFF7A2B});
  PLN.people(0.5,0.3,'lift');PLN.guyTop(-0.3);PLN.pl.rotation.y=0.4;
  guy.pose({...guy.life(0),blink:false,expr:'shocked',mouth:'o',mouthSize:1.3,wide:true,brow:0.05,reachL:[0.62,1.62,0.3],reachR:[-0.62,1.62,0.3],curlL:0.2,curlR:0.2});
  PLN.shot([-1.25,6+1.6,4.0],[-1.15,6+1.45,0],'repeating-conic-gradient(from 0deg at 70% 45%,rgba(255,255,255,0.18) 0deg 10deg,rgba(255,255,255,0) 10deg 20deg),radial-gradient(circle at 70% 45%,#FFE14D 0%,#FF7A2B 45%,#B0124A 100%)');
  g.save();g.translate(W*0.27,H*0.3);g.rotate(-0.06);txt('8 BILLION',0,0,190,{fill:'#FFFFFF',sw:40,stroke:'#1A0A2A'});g.restore();
  g.save();g.translate(W*0.27,H*0.62);g.rotate(-0.06);g.fillStyle='#3FF0FF';rr(-400,-125,800,250,44);g.fill();g.strokeStyle='#111';g.lineWidth=16;g.stroke();txt('AT ONCE?!',0,8,140,{fill:'#111',stroke:0});g.restore();
  for(const [k,x,y,s] of [[3,0.08,0.86,1.25],[2,0.22,0.89,1.1],[0,0.36,0.86,1.2],[1,0.5,0.9,1.0]])actIcon(k,W*x,H*y,s,0);
  };
