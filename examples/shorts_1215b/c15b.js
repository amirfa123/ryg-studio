// ===== shared helpers for the Dec 15 shorts (10 AM run; copy of c15.js + mist/people helpers) =====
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
function sideP(p,l){if(location.hash!='#side')return p;const dx=p[0]-l[0],dz=p[2]-l[2];return [l[0]+dz,p[1],l[2]-dx]}
// soft mist cloud: n spheres; k=0..1 growth, dir = travel vector
function makeMist(sc,n=14,col=0xE6FFEE){const gr=new THREE.Group();sc.add(gr);const mat=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.5,depthWrite:false});gr.userData.mat=mat;gr.userData.b=[];
  for(let i=0;i<n;i++){const m=new THREE.Mesh(SPH,mat);gr.add(m);gr.userData.b.push(m)}gr.visible=false;return gr}
function mistAt(gr,o,dir,k,spread=0.5,size=0.45,alpha=0.55){gr.visible=k>0&&k<1;if(!gr.visible)return;gr.userData.mat.opacity=alpha*(1-k*k);const n=gr.userData.b.length;
  gr.userData.b.forEach((m,i)=>{const f=easeOut(k)*(0.25+0.75*hash(i*3.1));const sp=spread*f;m.position.set(o[0]+dir[0]*f+(hash(i*5.3)-0.5)*sp,o[1]+dir[1]*f+(hash(i*7.7)-0.5)*sp*0.7,o[2]+dir[2]*f+(hash(i*9.1)-0.5)*sp);m.scale.setScalar(0.04+size*f*(0.6+0.6*hash(i)))})}
// instanced tiny people (original: capsule body + round yellow head)
const PCOL=[0xFF6A5A,0x3FA8FF,0x5BE37A,0xB59CFF,0xFF8A3D,0x1FA3A0,0xFF3DA6,0xF4F4F8];
function makePeople(sc,N,s=1){const bG=new THREE.CapsuleGeometry(0.2*s,0.5*s,4,8);bG.translate(0,0.45*s,0);const hG=new THREE.SphereGeometry(0.19*s,12,10);hG.translate(0,1.05*s,0);
  const b=new THREE.InstancedMesh(bG,toon(0xffffff),N),h=new THREE.InstancedMesh(hG,toon(0xFFD23F),N);const c=new THREE.Color();for(let k=0;k<N;k++)b.setColorAt(k,c.set(PCOL[Math.floor(hash(k*7.1)*8)]));sc.add(b,h);
  const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),one=V(1,1,1);
  return {b,h,N,set(k,x,y,z,ry=0,tilt=0){e.set(tilt,ry,0);q.setFromEuler(e);m.compose(V(x,y,z),q,one);b.setMatrixAt(k,m);h.setMatrixAt(k,m)},done(){b.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=true},vis(v){b.visible=h.visible=v}}}
