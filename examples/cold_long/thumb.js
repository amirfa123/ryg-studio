const T0=0,TT=1;
window.render=function(t){base();guy.outfit({beanie:1});
  setBG('repeating-conic-gradient(from 0deg at 70% 45%,rgba(255,255,255,0.14) 0deg 10deg,rgba(255,255,255,0) 10deg 20deg),radial-gradient(circle at 70% 45%,#E8FBFF 0%,#3FC8FF 38%,#1A3FA8 100%)');
  const St=scene('stage');putGuy(St.S,0.85,-1.62,0,-0.25);guy.pose({...idle(0.5),reachL:[0.42,1.72,0.32],reachR:[-0.42,1.72,0.32],curlL:0.3,curlR:0.3,expr:'panic',mouth:'teeth',teethGap:0.9,wide:true,brow:0.04,blink:false,jump:0});St.shot([0,0.15,2.6],[0.35,0.12,0]);
  for(let i=0;i<22;i++){const fx=W*(0.5+hash(i*3)*0.5),fy=H*hash(i*7);if(fx>W*0.52&&fx<W*0.9&&fy>H*0.08&&fy<H*0.7)continue;flake(fx,fy,0.3+hash(i)*0.4,i,'#fff')}frostEdge(0.75,0);
  g.save();g.translate(W*0.27,H*0.34);g.rotate(-0.06);txt('−89°C',0,0,260,{fill:'#FFFFFF',sw:46,stroke:'#0A1A4A'});g.restore();
  g.save();g.translate(W*0.27,H*0.64);g.rotate(-0.06);g.fillStyle='#FF2A4A';rr(-420,-115,840,230,40);g.fill();g.strokeStyle='#111';g.lineWidth=12;g.stroke();txt('SURVIVE?',0,8,180,{fill:'#fff',sw:0,stroke:0});g.restore();
  };
