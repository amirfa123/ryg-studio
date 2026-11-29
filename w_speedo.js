function speedo(x,y,R,v,max,label,col){g.save();g.translate(x,y);g.fillStyle='rgba(10,12,25,0.85)';g.strokeStyle=col;g.lineWidth=10;g.beginPath();g.arc(0,0,R,PI,0);g.closePath();g.fill();g.stroke();
  for(let i=0;i<=8;i++){const a=PI+i/8*PI;g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(Math.cos(a)*R*0.82,Math.sin(a)*R*0.82);g.lineTo(Math.cos(a)*R*0.95,Math.sin(a)*R*0.95);g.stroke()}
  const a=PI+clamp(v/max)*PI;g.strokeStyle=col;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R*0.8,Math.sin(a)*R*0.8);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,0,14,0,7);g.fill();g.restore();
  txt(Math.round(v)+' km/h',x,y+55,52,{fill:col,sw:11});if(label)txt(label,x,y-R-40,44,{fill:'#fff',sw:10})}
