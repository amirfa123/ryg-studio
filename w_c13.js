// ===== shared helpers for the Dec 13 shorts =====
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
function zp(t,t0,d=0.25,a=0.12){const u=seg(t,t0,t0+d);return 1-a*Math.sin(PI*u)}
