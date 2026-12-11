import sys;sys.path.insert(0,'.')
from sfxlib import *
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def step():x=tt(0.12);return lp(nz(0.12),12)*env(0.12,0.001,30)
def crunch():x=tt(0.18);return lp(nz(0.18),3)*env(0.18,0.001,22)*(0.6+0.4*np.sign(np.sin(2*np.pi*60*x)))
def squeak():x=tt(0.25);f=1800+600*x;return np.sin(2*np.pi*np.cumsum(f)/SR)*env(0.25,0.005,10)*0.4
def zap():x=tt(0.35);return (np.sign(np.sin(2*np.pi*(120+40*np.sin(2*np.pi*30*x))*x))*0.5+lp(nz(0.35),3)*0.5)*env(0.35,0.002,9)
def rewind(d=0.8):x=tt(d);f=2400-1600*x/d+300*np.sin(2*np.pi*14*x);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,x/0.05)*np.minimum(1,(d-x)/0.05)*0.3
def click():x=tt(0.06);return lp(nz(0.06),30)*env(0.06,0.0005,90)
def clack():x=tt(0.15);return (np.sin(2*np.pi*2600*x)+0.5*lp(nz(0.15),40))*env(0.15,0.0005,40)*0.6
def splat():x=tt(0.3);return lp(nz(0.3),8)*env(0.3,0.001,14)
def beep(f=1200,d=0.12):x=tt(d);return np.sin(2*np.pi*f*x)*np.minimum(1,(d-x)/0.02)*0.5
def birds(d):
    x=tt(d);o=np.zeros_like(x)
    for k in range(int(d*3)):
        t0=(k*0.37)%max(d-0.2,0.1);m=(x>t0)&(x<t0+0.12);o[m]+=np.sin(2*np.pi*(3200+800*np.sin(2*np.pi*30*(x[m]-t0)))*(x[m]-t0))*0.25
    return o
def sniff():x=tt(0.25);return lp(nz(0.25),40)*env(0.25,0.08,6)*0.4
w=sys.argv[1]
if w=='ice':
    T=19.65;m=Mix(T,21101);C=[2.79,6.11,8.9,12.3,15.35,17.89]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(wind(4),0,0.08);m.put(squeak(),0.7,0.1);m.put(squeak(),1.6,0.1);m.put(slidewhistle(True),0.9,0.08)
    for k in np.arange(2.85,4.5,0.39):m.put(crunch(),k,0.12)
    m.put(squeak(),4.5,0.14);m.put(recordscratch(),4.55,0.13);m.put(bonk(),5.0,0.2);m.put(thud(),5.0,0.15);m.put(sadtrombone(),5.4,0.1)
    m.put(pop(700),6.3,0.09);m.put(boing(),6.6,0.07)
    for k in np.arange(6.4,12.2,0.224):m.put(step(),k,0.07)
    m.put(pop(650),7.7,0.08);m.put(pop(650),9.0,0.08);m.put(pop(700),10.2,0.08);m.put(pop(750),10.95,0.08);m.put(ding(1318,0.5),11.3,0.05)
    m.put(squeak(),12.4,0.14);m.put(dundun(),12.6,0.1);m.put(slide(900,300,1.4),12.9,0.05);m.put(pop(650),13.5,0.08);m.put(pop(700),14.4,0.08)
    m.put(thud(),15.4,0.15);m.put(poof(),15.45,0.08);m.put(vineboom(),16.5,0.2);m.put(ding(1568,0.6),17.0,0.05)
    m.put(shimmer(0.8),17.9,0.05)
    m.save('w_ice/sfx.wav')
if w=='rewind':
    T=21.7;m=Mix(T,21102);C=[3.77,8.7,11.6,14.38,17.9,20.15]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(rewind(1.4),0.3,0.08);m.put(click(),0.2,0.15);m.put(zap(),1.4,0.08);m.put(rewind(1.0),2.2,0.07)
    m.put(clack(),3.77+0.8,0.12);m.put(clack(),3.77+2.4,0.12);m.put(rewind(1.4),5.4,0.07);m.put(pop(700),3.9,0.08)
    m.put(dundun(),7.4,0.12);m.put(vineboom(),7.9,0.2)
    m.put(slide(1200,400,0.4),8.9,0.06);m.put(splat(),9.35,0.15);m.put(click(),10.1,0.15);m.put(rewind(0.9),10.15,0.08);m.put(bruhnote(),10.9,0.12)
    m.put(recordscratch(),11.65,0.13);m.put(shimmer(0.8),12.0,0.05);m.put(airhorn(),13.7,0.09)
    m.put(slide(400,1400,0.5),14.4,0.05)
    for k in np.arange(15.0,17.8,0.5):m.put(tick(),k,0.04)
    m.put(chaching(),16.4,0.08);m.put(beep(900,0.15),18.1,0.1);m.put(beep(900,0.15),18.4,0.1);m.put(ding(1568,0.6),19.25,0.06);m.put(pop(800),19.3,0.08)
    m.put(rewind(1.0),20.4,0.06)
    m.save('w_rewind/sfx.wav')
if w=='sneeze':
    T=18.2;m=Mix(T,21103);C=[3.02,7.58,11.25,13.85,14.85,16.6]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(birds(2.5),0,0.05);m.put(sniff(),0.9,0.1);m.put(sniff(),1.8,0.1);m.put(sniff(),2.4,0.1)
    m.put(pop(700),3.5,0.08);m.put(boing(),4.0,0.07);m.put(ding(1318,0.5),5.4,0.05)
    for i in range(3):m.put(pop(800+i*120),5.95+i*0.25,0.07)
    m.put(zap(),7.7,0.06);m.put(shimmer(0.7),8.2,0.05);m.put(slide(500,900,0.4),9.9,0.05);m.put(pop(650),10.0,0.08)
    m.put(recordscratch(),11.3,0.12);m.put(bruhnote(),12.3,0.1);m.put(sniff(),13.4,0.12)
    m.put(vineboom(),13.95,0.22);m.put(poof(),14.0,0.1);m.put(ooh(),14.3,0.07)
    for i in range(5):m.put(pop(700+i*90),15.2+i*0.15,0.07)
    m.put(chaching(),15.9,0.06);m.put(shimmer(0.8),16.6,0.05);m.put(birds(1.5),16.7,0.04)
    m.save('w_sneeze/sfx.wav')
