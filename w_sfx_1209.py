import sys;sys.path.insert(0,'.')
from sfxlib import *
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def crowd(d):x=tt(d);return lp(nz(d),3)*0.5*(0.7+0.3*np.sin(2*np.pi*1.3*x))*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.3)
def hum(d,f=60):x=tt(d);return (np.sin(2*np.pi*f*x)+0.4*np.sin(2*np.pi*2*f*x))*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.1)*0.5
def zap():x=tt(0.35);return lp(nz(0.35),40)*np.sign(np.sin(2*np.pi*90*x))*env(0.35,0.002,9)
def splash():x=tt(0.8);return lp(nz(0.8),4)*env(0.8,0.005,5)*1.4
def step():x=tt(0.12);return lp(nz(0.12),8)*env(0.12,0.002,40)
def crunch():x=tt(0.25);return lp(nz(0.25),25)*env(0.25,0.001,18)
w=sys.argv[1]
if w=='wallet':
    T=18.15;m=Mix(T,9101);C=[2.75,4.0,5.7,8.85,11.6,16.45]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(dundun(),0.2,0.13);m.put(pop(700),1.0,0.12)
    m.put(chaching(),2.9,0.12);[m.put(pop(800+i*90),3.0+i*0.15,0.06) for i in range(5)]
    m.put(recordscratch(),3.4,0.14);m.put(bonk(),3.45,0.12);m.put(sadtrombone(),3.55,0.1)
    for k in np.arange(4.0,5.6,0.25):m.put(step(),k,0.15)
    m.put(slidewhistle(False),4.85,0.1);m.put(bruhnote(),4.9,0.12)
    m.put(pop(650),6.0,0.12);m.put(slide(400,1000,0.3),6.5,0.08);m.put(ding(1318,0.5),7.3,0.07);m.put(pop(900),7.6,0.1)
    m.put(pop(600),9.3,0.12);m.put(ding(1568,0.6),9.95,0.06);m.put(ding(1046,0.6),10.35,0.07);m.put(shimmer(0.8),10.4,0.08)
    for k in np.arange(11.7,12.5,0.06):m.put(tick(),k,0.03)
    for i in range(5):m.put(pop(300+i*40),11.9+i*0.12,0.1)
    m.put(slide(300,900,0.6),12.7,0.07);m.put(slide(300,1100,0.6),13.3,0.07)
    m.put(vineboom(),14.2,0.26);m.put(ooh(),14.4,0.1);m.put(airhorn(),14.8,0.1)
    m.save('w_wallet/sfx.wav')
if w=='fortnite':
    T=18.75;m=Mix(T,9102);C=[2.4,5.0,8.85,10.3,12.55,15.35,17.2]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(crowd(2.4),0,0.12);m.put(zap(),0.8,0.12);m.put(pop(700),1.0,0.1)
    m.put(crowd(2.6),2.4,0.18);[m.put(tick(),k,0.03) for k in np.arange(2.5,4.2,0.05)];m.put(airhorn(),4.1,0.12)
    m.put(hum(3.8),5.0,0.08);m.put(pop(650),6.2,0.12);m.put(slide(200,900,1.4),6.4,0.07);m.put(ding(1318,0.5),7.9,0.07)
    for i in range(12):m.put(pop(500+(i%6)*100),8.9+i*0.1,0.08)
    m.put(vineboom(),9.0,0.24)
    m.put(zap(),10.4,0.14);m.put(zap(),10.9,0.12);m.put(hum(2.2,50),10.3,0.12);m.put(slide(300,1400,1.3),10.4,0.07);m.put(dundun(),11.6,0.13)
    for i in range(4):m.put(thud(),12.95+i*0.45,0.18);m.put(pop(500+i*120),12.97+i*0.45,0.08)
    m.put(wind(2.5),12.6,0.15);m.put(ooh(),14.6,0.1)
    m.put(crowd(1.9),15.35,0.22);m.put(airhorn(),15.5,0.11);m.put(chaching(),16.3,0.09)
    m.save('w_fortnite/sfx.wav')
if w=='frostbite':
    T=19.05;m=Mix(T,9103);C=[3.4,7.1,9.6,12.2,13.3,15.75,17.3]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(wind(3.4),0,0.12);m.put(teeth(1.6,18),0.3,0.08);m.put(dundun(),0.4,0.12)
    m.put(wind(3.7),3.4,0.07);m.put(squish(0.6),4.6,0.13);m.put(stretch(0.8),5.2,0.08);[m.put(pop(300),5.6+i*0.25,0.06) for i in range(4)]
    m.put(ding(784,0.4),5.8,0.05)
    for i in range(8):m.put(crunch(),7.5+i*0.22,0.1)
    m.put(shimmer(1.2),7.4,0.1);m.put(vineboom(),8.5,0.24)
    m.put(wind(2.6),9.6,0.1);m.put(pop(700),10.05,0.1);m.put(pop(800),10.6,0.1);m.put(pop(900),11.4,0.1);m.put(bruhnote(),11.5,0.11)
    for k in np.arange(12.2,12.7,0.06):m.put(squish(0.12),k,0.06)
    m.put(recordscratch(),12.6,0.14);m.put(bonk(),12.7,0.12)
    m.put(splash(),13.6,0.25);m.put(bloop(1.0),14.0,0.1);m.put(ding(1318,0.5),14.1,0.06);m.put(sadtrombone(),14.9,0.09)
    m.put(ding(1046,0.6),15.0,0.04)
    for k in np.arange(15.8,17.2,0.27):m.put(step(),k,0.14)
    m.put(pop(650),15.9,0.1);m.put(airhorn(),16.35,0.09);m.put(wind(1.7),17.3,0.1)
    m.save('w_frostbite/sfx.wav')
