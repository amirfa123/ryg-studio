const T0=0,TT=1;
window.render=function(t){mbase();guy.outfit({});capeOn(0.3,0.35);const S=scene('stage');putGuy(S.S,0.75,-1.55,0,-0.3);setBG('repeating-conic-gradient(from 0deg at 70% 45%,rgba(255,255,255,0.14) 0deg 10deg,rgba(255,255,255,0) 10deg 20deg),radial-gradient(circle at 70% 45%,#FF6B6B 0%,#C21E3A 45%,#3A0610 100%)');
  guy.pose({...guy.life(0),blink:false,expr:'shocked',mouth:'o',mouthSize:1.4,wide:true,armL:[1.3,0.8],armR:[1.3,-0.8],bendL:1.8,bendR:1.8,curlL:0.1,curlR:0.1});
  S.shot([0.2,0.55,3.0],[0.45,0.35,0]);
  emblem(W*0.88,H*0.72,1.25,YEL,0.15);cross(W*0.88,H*0.72,3.2);
  g.save();g.translate(W*0.27,H*0.22);g.rotate(-0.06);txt('EVERY',0,0,140,{fill:'#fff',sw:32});g.restore();
  g.save();g.translate(W*0.27,H*0.47);g.rotate(-0.06);txt('SUPERPOWER',0,0,118,{fill:YEL,sw:30});g.restore();
  g.save();g.translate(W*0.27,H*0.76);g.rotate(-0.06);g.fillStyle='#FFD23F';rr(-450,-95,900,190,44);g.fill();g.strokeStyle='#111';g.lineWidth=16;g.stroke();txt('WRECKS YOU?!',0,8,104,{fill:'#111',stroke:0});g.restore();
};
