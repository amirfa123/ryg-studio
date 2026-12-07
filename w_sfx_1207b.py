import sys;sys.path.insert(0,'.')
from sfxlib import *
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def crunch():return lp(nz(0.18),3)*env(0.18,0.002,18)*1.2
def crack():x=tt(0.25);return (nz(0.25)*0.9+np.sin(2*np.pi*180*x)*0.5)*env(0.25,0.0005,22)
def brush():x=tt(0.5);return lp(nz(0.5),2)*(0.5+0.5*np.sin(2*np.pi*12*x))*np.sin(np.pi*x/0.5)
def beep():x=tt(0.12);return np.sin(2*np.pi*1500*x)*env(0.12,0.002,20)*0.7
def kick():x=tt(0.3);return np.sin(2*np.pi*np.cumsum(55+120*np.exp(-x*30))/SR)*env(0.3,0.001,10)*1.4
def count(T0,T1,step,g,m):
    for k in np.arange(T0,T1,step):m.put(tick(),k,g)
w=sys.argv[1]
if w=='snow':
    T=17.85;m=Mix(T,7201);C=[3.45,5.6,7.0,11.0,12.9,13.9,15.9]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(wind(T),0,0.08)
    m.put(pop(760),0.3,0.1);m.put(ding(1318,0.5),1.0,0.05)
    for k in (3.9,4.3,4.7,5.1):m.put(crunch(),k,0.12)
    m.put(recordscratch(),4.45,0.15);m.put(sadtrombone(),4.95,0.13)
    m.put(pop(760),5.65,0.12);m.put(bonk(),6.1,0.1);m.put(ding(1568,0.5),6.2,0.06)
    m.put(pop(700),7.05,0.1);m.put(dundun(),7.4,0.14);m.put(brush(),8.0,0.25);m.put(brush(),8.45,0.22);m.put(shimmer(0.6),8.7,0.08);m.put(vineboom(),9.15,0.28)
    m.put(pop(760),11.05,0.12);m.put(bloop(0.8),11.4,0.1);count(11.3,12.6,0.12,0.05,m);m.put(ding(1318,0.6),12.6,0.06)
    m.put(slide(500,300,0.4),13.0,0.1);m.put(pop(800),13.05,0.1)
    m.put(pop(760),13.95,0.12);m.put(honk(),14.6,0.12);m.put(airhorn(),15.0,0.13);m.put(ooh(),15.1,0.1)
    m.save('w_snow/sfx.wav')
if w=='song':
    T=18.95;m=Mix(T,7202);C=[3.6,6.88,9.4,11.4,12.85,15.0,17.25]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(pop(760),0.3,0.1);m.put(pop(900),1.0,0.1)
    for k in np.arange(3.9,6.8,0.8):m.put(bloop(1.2),k,0.1)
    m.put(pop(700),4.6,0.1);m.put(slidewhistle(True),5.6,0.1)
    count(7.2,9.3,0.18,0.05,m);m.put(slide(300,900,1.8),7.4,0.07)
    m.put(shimmer(0.8),9.6,0.12);m.put(ding(1568,0.6),9.9,0.07);m.put(vineboom(),10.1,0.28)
    for k in np.arange(11.42,12.8,0.238):m.put(kick(),k,0.3)
    m.put(airhorn(),11.45,0.14);m.put(ooh(),11.6,0.1)
    m.put(pop(760),12.9,0.12);m.put(bruhnote(),13.4,0.1);m.put(ding(1318,0.5),13.8,0.06);m.put(ding(1568,0.5),14.2,0.06)
    for i in range(6):m.put(pop(500+i*90),15.2+i*0.25,0.1)
    m.put(chaching(),16.8,0.1)
    m.save('w_song/sfx.wav')
if w=='giant':
    T=19.7;m=Mix(T,7203);C=[4.45,6.62,9.3,12.6,15.25,17.95]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    for k in (0.4,1.5,2.6,3.7):m.put(thud(),k,0.12)
    m.put(pop(760),0.3,0.1);m.put(dundun(),1.2,0.13)
    m.put(stretch(1.6),4.8,0.12);m.put(slidewhistle(True,1.2),4.9,0.1);m.put(boing(),6.3,0.1);m.put(pop(760),5.4,0.1)
    count(6.9,8.4,0.08,0.05,m);m.put(beep(),8.45,0.1);m.put(chaching(),8.5,0.1);m.put(thud(),6.85,0.2)
    m.put(pop(700),9.4,0.1);m.put(slide(200,900,0.8),9.45,0.07);m.put(pop(800),10.6,0.1);m.put(slide(200,500,0.5),10.6,0.07);m.put(recordscratch(),11.5,0.14)
    m.put(thud(),12.65,0.25);m.put(crack(),13.2,0.16);m.put(vineboom(),13.25,0.2);m.put(thud(),13.8,0.2);m.put(sadtrombone(),14.1,0.12)
    m.put(pop(760),15.3,0.12);m.put(ding(1318,0.6),15.8,0.07);m.put(bruhnote(),16.6,0.1);m.put(bonk(),16.65,0.08)
    m.save('w_giant/sfx.wav')
