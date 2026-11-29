import sys;sys.path.insert(0,'.')
from sfxlib import *
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def thud():x=tt(0.4);return np.sin(2*np.pi*np.cumsum(90*np.exp(-x*6)+40)/SR)*env(0.4,0.002,9)*1.2+lp(nz(0.4),25)*env(0.4,0.002,20)
def step():return lp(nz(0.08),12)*env(0.08,0.001,50)*0.9
def heartbeat():return thud()*0.6
def yawnS():x=tt(1.0);f=260-120*x;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*x)*0.25+lp(nz(1.0),20)*np.sin(np.pi*x)*0.3
def snore(d=1.2):x=tt(d);return lp(nz(d),8)*(0.5+0.5*np.sin(2*np.pi*0.9*x)**2)*np.sin(np.pi*x/d)*0.9
def glitch(d=0.4):x=tt(d);return np.sign(np.sin(2*np.pi*(200+800*(np.floor(x*30)%3))*x))*0.25*np.sin(np.pi*x/d)
def creak(d=0.8):x=tt(d);f=120+40*np.sin(2*np.pi*3*x);return np.sin(2*np.pi*np.cumsum(f)/SR)*(0.4+0.4*(np.sin(2*np.pi*23*x)>0))*np.sin(np.pi*x/d)*0.4
def drone(d):x=tt(d);return (np.sin(2*np.pi*55*x)+0.6*np.sin(2*np.pi*58.3*x)+0.3*np.sin(2*np.pi*110.5*x))*np.minimum(1,x/0.5)*np.minimum(1,(d-x)/0.5)*0.35
def rumble(d=1.0):x=tt(d);return lp(nz(d),60)*np.sin(np.pi*x/d)*3*(0.6+0.4*np.sin(2*np.pi*8*x))
def click():return lp(nz(0.04),2)*env(0.04,0.0005,80)*0.9
def powerdown():x=tt(0.9);return np.sin(2*np.pi*np.cumsum(np.linspace(900,60,len(x)))/SR)*env(0.9,0.005,2)*0.5
def charge(d=2.0):x=tt(d);return np.sin(2*np.pi*np.cumsum(300+500*x/d)/SR)*0.25*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.1)
def sneeze():a=np.concatenate([lp(nz(0.25),30)*np.linspace(0,1,int(0.25*SR))*0.4,lp(nz(0.3),3)*env(0.3,0.002,12)*1.2]);return a
def splashS():return lp(nz(0.6),6)*env(0.6,0.01,5)*1.0
def rain(d):x=tt(d);return lp(nz(d),2)*0.25*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.3)
def gong():x=tt(1.6);return (np.sin(2*np.pi*110*x)+0.5*np.sin(2*np.pi*163*x)+0.3*np.sin(2*np.pi*247*x))*env(1.6,0.003,2.5)*0.5
S=[0.0,22.092,49.161,81.488,112.11,144.376,169.295,200.623,221.168]
m=Mix(242.0,29)
def P(c,t,snd,gn):m.put(snd,S[c]+t,gn)
def Wh(c,t,gn=0.4):P(c,t,whoosh(0.5),gn)
def cut(c,t,gn=0.35):P(c,t-0.05,whoosh(0.3),gn);P(c,t,pop(900),0.2)
def slam(c):P(c,0.0,whoosh(0.5),0.45);P(c,0.08,thud(),0.45);P(c,0.15,sting(),0.3);Wh(c,0.95,0.4);P(c,1.0,pop(700),0.3)
# C0 intro
P(0,0.05,dundun(),0.35);P(0,0.1,tick(),0.3);[P(0,0.3+i*0.5,tick(),0.15) for i in range(4)];P(0,1.5,ding(1318),0.3);P(0,1.55,boing(),0.25)
cut(0,2.2);P(0,2.45,bonk(),0.35);cut(0,3.3);[P(0,3.35+i*0.4,slide(800,300,0.2),0.2) for i in range(2)];P(0,4.0,recordscratch(),0.3)
P(0,5.0,vineboom(),0.45);cut(0,5.4);[P(0,5.9+i*0.21,pop(500+i*60),0.25) for i in range(11)];P(0,8.0,airhorn(),0.3)
cut(0,8.5);P(0,8.6,thud(),0.35);P(0,9.4,thud(),0.4);P(0,10.9,click(),0.4);P(0,11.0,ding(660),0.25);P(0,11.2,bruhnote(),0.3)
cut(0,12.4);P(0,12.55,airhorn(),0.3);cut(0,13.4);[P(0,13.5+i*0.25,tick(),0.2) for i in range(16)];P(0,15.6,ding(1046),0.25)
cut(0,17.6);P(0,17.7,pop(600),0.3);P(0,18.4,ding(1568),0.3);cut(0,19.4);P(0,19.6,glitch(0.6),0.35);P(0,19.75,vineboom(),0.4)
cut(0,20.5);P(0,20.8,slide(300,1200,0.4),0.25);P(0,21.4,airhorn(),0.3)
# C1 hour 16
slam(1);cut(1,2.2);P(1,2.4,shimmer(),0.25);cut(1,3.2);P(1,3.3,ding(1318),0.25);P(1,4.05,yawnS(),0.5);P(1,4.1,recordscratch(),0.25)
P(1,4.7,whoosh(0.6),0.45);P(1,4.8,bloop(0.8),0.3);[P(1,5.6+i*0.08,bloop(1+0.03*i),0.12) for i in range(22)];P(1,6.7,pop(800),0.35)
cut(1,7.5);[P(1,7.6+i*0.125,tick(),0.2) for i in range(18)];P(1,8.2,slide(300,900,0.8),0.2)
cut(1,10.0);P(1,10.3,thud(),0.5);P(1,10.35,bonk(),0.3);P(1,10.7,dundun(),0.3)
cut(1,11.7);[P(1,11.8+i*0.45,ding(880+i*110),0.25) for i in range(4)]
cut(1,13.7);P(1,14.2,slide(500,350,0.4),0.3);P(1,14.3,pop(500),0.2)
cut(1,15.0);P(1,15.3,pop(900),0.3);P(1,15.6,pop(950),0.3);[P(1,t,thud(),0.25) for t in (16.2,16.5,16.8,17.1)];P(1,17.2,bonk(),0.3)
cut(1,18.0);P(1,18.5,bruhnote(),0.35);cut(1,19.1);P(1,19.15,whoosh(0.4),0.4);P(1,19.5,thud(),0.35)
cut(1,20.1);P(1,20.7,ding(523),0.3);P(1,22.0,click(),0.4);P(1,22.6,sadtrombone(),0.25)
cut(1,25.0);P(1,25.1,recordscratch(),0.3);P(1,25.5,boing(),0.25)
# C2 hour 24
slam(2);P(2,1.2,yawnS(),0.4);cut(2,2.2);P(2,2.3,chaching(),0.3);P(2,2.35,airhorn(),0.25);[P(2,2.4+i*0.07,pop(1200+i*40),0.1) for i in range(12)]
cut(2,4.3);P(2,4.4,ding(784),0.25);cut(2,5.8);P(2,6.0,charge(3.5),0.4);P(2,9.6,ding(1318),0.3);P(2,9.65,vineboom(),0.35)
cut(2,10.1);P(2,10.3,honk(),0.35);P(2,10.6,bonk(),0.3)
cut(2,11.9);P(2,12.0,rumble(1.3),0.45);P(2,12.5,growl(0.9),0.35) if 'growl' in dir() else None
cut(2,13.5);P(2,14.6,slide(300,1200,1.0),0.25);cut(2,15.9);P(2,16.0,creak(0.6),0.35)
P(2,17.1,pop(700),0.35);P(2,17.9,pop(850),0.35);P(2,18.9,pop(1000),0.35);P(2,19.0,chaching(),0.2)
P(2,19.6,recordscratch(),0.4);cut(2,20.3);P(2,20.5,shimmer(),0.3);P(2,21.5,ding(1568),0.2)
cut(2,22.7);P(2,22.8,airhorn(),0.3);P(2,23.0,boing(),0.25);cut(2,24.0);P(2,24.2,slide(400,900,4.0),0.12);[P(2,24.2+i*0.5,tick(),0.15) for i in range(9)]
P(2,28.9,dundun(),0.4);cut(2,29.7);P(2,29.8,heartbeat(),0.35);P(2,30.7,heartbeat(),0.35);P(2,31.6,heartbeat(),0.35)
# C3 hour 36
slam(3);cut(3,2.3);P(3,2.4,sadtrombone(),0.3);P(3,3.2,boing(),0.3);P(3,4.02,vineboom(),0.4)
cut(3,4.6);[P(3,4.8+i*0.6,slide(600,1400,0.5),0.12) for i in range(8)];P(3,6.3,ding(1046),0.3);P(3,8.9,pop(900),0.35)
cut(3,10.0);P(3,10.1,slide(300,1000,2),0.2);P(3,12.0,ding(1568),0.3);P(3,12.1,ooh(),0.35)
cut(3,13.2);P(3,14.0,slide(300,1500,0.7),0.25);P(3,14.7,vineboom(),0.4)
cut(3,15.3);P(3,15.5,recordscratch(),0.3);P(3,16.85,thud(),0.5);P(3,16.9,airhorn(),0.3);P(3,17.0,gong(),0.35)
cut(3,17.3);[P(3,17.4+i*0.25,tick(),0.15) for i in range(4)];P(3,18.45,sadtrombone(),0.35);P(3,18.5,rain(0.8),0.4)
cut(3,19.3);P(3,19.4,glitch(1.2),0.35);cut(3,21.0);P(3,21.2,charge(2.4),0.25);P(3,23.7,bonk(),0.35);P(3,23.75,glitch(0.4),0.3)
cut(3,24.9);P(3,25.0,whoosh(0.4),0.3);[P(3,26.0+i*0.12,slide(900,300,0.15),0.12) for i in range(6)];P(3,26.4,bruhnote(),0.3)
cut(3,27.1);[P(3,27.3+i*0.12,bloop(0.7),0.2) for i in range(7)];P(3,28.2,glitch(0.3),0.25);P(3,29.5,sneeze(),0.45)
# C4 hour 48
slam(4);[P(4,0.1+i*0.55,step(),0.3) for i in range(4)];cut(4,2.1);P(4,2.3,pop(700),0.3);P(4,2.6,pop(800),0.3)
cut(4,3.6);P(4,4.3,snore(1.0),0.4);P(4,5.3,recordscratch(),0.35);P(4,5.6,snore(0.4),0.3);P(4,6.0,bonk(),0.3)
P(4,6.4,vineboom(),0.4);P(4,7.0,whoosh(0.3),0.3)
cut(4,7.8);P(4,9.3,powerdown(),0.4);[P(4,9.3+i*0.66,tick(),0.3) for i in range(3)];P(4,10.3,ding(1046),0.25)
cut(4,11.6);P(4,11.7,boing(),0.25);P(4,12.0,pop(1100),0.2)
cut(4,12.9);P(4,13.0,honk(),0.3);P(4,13.4,dundun(),0.35);P(4,14.6,ding(440),0.25)
cut(4,15.6);P(4,15.8,glitch(0.8),0.25);P(4,16.4,sadtrombone(),0.25)
cut(4,17.5);P(4,18.6,slide(300,900,2.4),0.2);P(4,20.6,ding(1318),0.3);P(4,20.65,ooh(),0.3)
cut(4,22.0);P(4,22.1,splashS(),0.35);P(4,22.5,lp(nz(3),5)*0.25,0.6);P(4,24.0,shimmer(),0.3)
cut(4,25.9);[P(4,26.3+i*0.2,thud(),0.15) for i in range(10)];P(4,27.4,bruhnote(),0.3)
cut(4,28.6);[P(4,28.7+i*0.12,pop(300+i*30),0.15) for i in range(12)];P(4,29.5,sadtrombone(),0.25)
# C5 hour 72
slam(5);P(5,0.2,drone(24.5),0.4);cut(5,2.2);P(5,2.3,thud(),0.4);cut(5,3.3);P(5,3.5,creak(1.0),0.35);P(5,4.3,dundun(),0.3)
cut(5,5.0);[P(5,5.1+i*0.22,whoosh(0.2),0.15) for i in range(12)];cut(5,9.4);P(5,9.6,ooh(),0.3)
cut(5,11.1);[P(5,11.2+i*0.63,lp(nz(0.6),30)*np.sin(np.pi*tt(0.6)/0.6)*1.5,0.4) for i in range(3)]
cut(5,12.9);P(5,13.0,lp(nz(1.5),2)*0.2*np.sin(np.pi*tt(1.5)/1.5),0.5);P(5,13.2,glitch(1.0),0.15)
cut(5,14.6);P(5,14.8,creak(0.8),0.35);P(5,15.3,recordscratch(),0.35);P(5,15.35,vineboom(),0.35)
cut(5,16.2);P(5,16.4,slide(300,180,1.2),0.3);cut(5,17.7);[P(5,17.8+i*0.17,pop(400+((i*7)%5)*150),0.2) for i in range(8)]
cut(5,19.2);P(5,19.3,dundun(),0.3);[P(5,19.6+i*0.4,bonk(),0.2) for i in range(4)];P(5,20.5,airhorn(),0.25)
P(5,21.3,recordscratch(),0.35);P(5,21.35,vineboom(),0.4);cut(5,22.6);P(5,22.8,slide(300,600,0.8),0.25);P(5,23.6,thud(),0.4)
# C6 day 11
slam(6);cut(6,1.9);P(6,2.6,thud(),0.4);P(6,2.0,lp(nz(2.2),40)*0.6,0.5)
cut(6,4.2);P(6,4.3,ding(784),0.25);[P(6,5.6+i*0.1,tick(),0.15) for i in range(24)];P(6,8.0,chaching(),0.3)
cut(6,8.3);P(6,8.4,ooh(),0.35);cut(6,9.8);[P(6,9.9+i*0.11,pop(500+i*50),0.2) for i in range(11)];P(6,11.0,airhorn(),0.3)
cut(6,11.6);P(6,11.7,pop(700),0.3);P(6,12.1,pop(800),0.3);P(6,12.6,ding(1046),0.25)
cut(6,13.5);[P(6,t,bonk(),0.35) for t in (14.5,15.9,17.6,18.6)];P(6,19.0,glitch(0.4),0.2)
cut(6,20.1);P(6,20.2,thud(),0.35);P(6,20.4,snore(1.3),0.45);cut(6,21.8);P(6,21.9,slide(400,1200,1.3),0.2);[P(6,21.9+i*0.1,tick(),0.15) for i in range(13)]
cut(6,23.4);P(6,23.6,yawnS(),0.4);P(6,24.2,ding(1318),0.3);P(6,24.25,shimmer(),0.3);P(6,25.1,chaching(),0.2)
P(6,26.15,recordscratch(),0.35);P(6,26.2,dundun(),0.3);cut(6,27.1);P(6,28.4,click(),0.45);P(6,28.45,thud(),0.35);P(6,29.6,thud(),0.4);P(6,30.5,sadtrombone(),0.2)
# C7 kill
slam(7);[P(7,1.0+i*0.45,heartbeat(),0.35) for i in range(5)];cut(7,3.4);[P(7,3.6+i*0.4,pop(1600+i*30),0.12) for i in range(9)];P(7,7.4,sadtrombone(),0.3)
cut(7,8.8);P(7,9.9,thud(),0.4);P(7,10.2,bruhnote(),0.3);cut(7,11.3);P(7,11.6,yawnS(),0.4)
cut(7,12.9);P(7,13.0,charge(1.0),0.3);P(7,14.0,gong(),0.4);P(7,14.05,vineboom(),0.3)
cut(7,15.1);[P(7,15.2+i*0.42,powerdown(),0.15) for i in range(5)];cut(7,17.6);P(7,18.5,click(),0.5);P(7,18.55,powerdown(),0.45);P(7,19.0,thud(),0.3)
cut(7,19.8);P(7,19.85,snore(0.7),0.4)
# C8 fix
slam(8);P(8,1.1,yawnS(),0.35);P(8,1.3,shimmer(),0.3);cut(8,2.2);P(8,2.4,whoosh(0.4),0.3);P(8,3.6,thud(),0.35);P(8,3.7,ding(1318),0.3)
cut(8,4.5);P(8,4.6,snore(1.4),0.3);P(8,5.0,charge(2.3),0.3);P(8,7.3,ding(1568),0.3)
cut(8,7.7);[P(8,8.0+i*0.15,tick(),0.15) for i in range(12)];P(8,8.6,airhorn(),0.25)
cut(8,10.0);[P(8,10.2+i*0.18,pop(800+i*120),0.3) for i in range(5)];P(8,11.2,shimmer(),0.3)
cut(8,11.8);P(8,12.0,bonk(),0.35);cut(8,12.8);P(8,13.2,bonk(),0.35);cut(8,14.1);P(8,14.7,airhorn(),0.3);P(8,14.75,ding(1046),0.3)
cut(8,15.1);[P(8,15.2+i*0.25,step(),0.3) for i in range(6)];P(8,16.7,thud(),0.3);P(8,17.0,ding(784),0.25)
P(8,17.95,bruhnote(),0.3);P(8,18.4,click(),0.4);P(8,18.5,vineboom(),0.4);P(8,19.3,ooh(),0.3)
m.save('w_sleep/sfx.wav')
print('ok')
