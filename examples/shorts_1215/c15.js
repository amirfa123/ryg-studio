// ===== shared helpers for the Dec 15 shorts (1 AM run) =====
const YEL='#FFD23F',CYAN='#3FF0FF',PINK='#FF3DA6',GRN='#5BE37A',RED='#FF4A4A',ORG='#FF8A3D',PUR='#B59CFF',BLU='#5AA8FF';
const P=(t,o)=>guy.pose({...guy.life(t),...o});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function L(x,y,z){holder.updateMatrixWorld(true);const v=guy.up.worldToLocal(V(x,y,z));return [v.x,v.y,v.z]}
function handW(k='R'){holder.updateMatrixWorld(true);return guy.arms[k].userData.hd.localToWorld(V(0,-0.06,0))}
function headW(dy=0,dz=0){holder.updateMatrixWorld(true);return guy.head.localToWorld(V(0,dy,dz))}
function stars(x,y,t,n=5,R=90){for(let i=0;i<n;i++){const a=t*3+i/n*PI*2;const px=x+Math.cos(a)*R,py=y+Math.sin(a)*R*0.45;g.save();g.translate(px,py);g.rotate(t*4+i);g.fillStyle=YEL;g.strokeStyle='#111';g.lineWidth=5;g.beginPath();for(let k=0;k<10;k++){const rr2=k%2?10:24;g.lineTo(Math.cos(k*PI/5)*rr2,Math.sin(k*PI/5)*rr2)}g.closePath();g.fill();g.stroke();g.restore()}}
function step(n,a,b,t,t0,t1,col){if(t<t0||t>t1)return;const k=easeOut(seg(t,t0,t0+0.25))*(1-seg(t,t1-0.15,t1)),s=0.85+0.15*backOut(seg(t,t0,t0+0.3));g.save();g.globalAlpha=k;g.translate(W/2,300);g.scale(s,s);
  panel(0,0,960,230,'rgba(10,12,25,0.92)',col,40);g.fillStyle=col;g.beginPath();g.arc(-380,0,72,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=8;g.stroke();txt(String(n),-380,4,96,{fill:'#111',stroke:0});
  txt(a,90,-48,Math.min(56,1300/a.length),{fill:'#fff',sw:0,stroke:0});txt(b,90,38,Math.min(60,1150/b.length),{fill:col,sw:0,stroke:0});g.restore()}
function bigX(x,y,s,t,t0){if(t<t0)return;const k=pop(t,t0,0.25);g.save();g.translate(x,y);g.scale(k*s,k*s);g.rotate(-0.08);cross(0,0,4.2);g.restore()}
function shake(t,t0,d=0.3,a=0.08){if(t<t0||t>t0+d)return [0,0];const k=1-(t-t0)/d;return [Math.sin(t*90)*a*k,Math.cos(t*77)*a*k]}
function placeAt(o,sc,p,show=true){if(o.parent!==sc)sc.add(o);o.position.copy(p);o.visible=show}
function sweat(x,y,t){g.save();for(let i=0;i<3;i++){const ph=(t*1.6+i/3)%1;g.globalAlpha=1-ph;g.fillStyle='#7FD7FF';g.strokeStyle='#111';g.lineWidth=4;const px=x+(i-1)*60,py=y+ph*90;g.beginPath();g.moveTo(px,py-22);g.quadraticCurveTo(px+16,py,px,py+10);g.quadraticCurveTo(px-16,py,px,py-22);g.fill();g.stroke()}g.restore()}
function counter(x,y,label,val,col,size=120){txt(val,x,y,size,{fill:col,sw:size*0.18});if(label)txt(label,x,y-size*0.85,size*0.36,{fill:'#fff',sw:size*0.08})}
function chatBubble(x,y,s,str,mine=true,col){g.save();g.translate(x,y);g.scale(s,s);g.font='800 36px Inter';const w=Math.min(480,g.measureText(str).width+56);g.fillStyle=col||(mine?'#2F8BFF':'#E6E8EE');g.strokeStyle='#111';g.lineWidth=5;rr(mine?-w:0,-36,w,72,34);g.fill();g.stroke();
  g.fillStyle=mine?'#fff':'#111';g.textAlign=mine?'right':'left';g.textBaseline='middle';g.fillText(str,mine?-30:30,2);g.restore()}
function lightning(x,y,len,t,seed){g.save();g.strokeStyle='#E8F4FF';g.lineWidth=10;g.shadowColor='#9FD4FF';g.shadowBlur=30;g.lineJoin='round';g.beginPath();let px=x,py=y;g.moveTo(px,py);for(let i=0;i<7;i++){px+=(hash(seed*13+i)-0.5)*120;py+=len/7;g.lineTo(px,py)}g.stroke();g.restore()}
// original hammer (not any film design): plain hex-ish steel head with a bronze band, leather-wrapped handle, wrist strap
