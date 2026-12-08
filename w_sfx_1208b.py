import sys;sys.path.insert(0,'.')
from sfxlib import *
def step():x=tt(0.12);return lp(nz(0.12),8)*env(0.12,0.002,40)*0.8
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def splash():x=tt(0.9);return lp(nz(0.9),4)*env(0.9,0.005,5)*1.4
def beep(f=1400,d=0.18):x=tt(d);return np.sin(2*np.pi*f*x)*env(d,0.005,10)*0.6
def bell():x=tt(0.9);return (np.sin(2*np.pi*1760*x)+0.6*np.sin(2*np.pi*2637*x))*env(0.9,0.002,6)*0.5
def surf(d):x=tt(d);return lp(nz(d),2)*0.6*(0.6+0.4*np.sin(2*np.pi*0.25*x))*np.minimum(1,x/0.4)*np.minimum(1,(d-x)/0.4)
w=sys.argv[1]
if w=='follow':
    T=17.3;m=Mix(T,8201);C=[2.55,6.45,9.0,10.45,12.4,15.6]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    for k in np.arange(0.1,2.5,0.48):m.put(step(),k,0.2);m.put(step(),k+0.24,0.12)
    m.put(dundun(),0.3,0.14);m.put(sting(),1.2,0.1)
    for k in np.arange(2.6,5.1,0.26):m.put(step(),k,0.25)
    m.put(pop(700),3.8,0.12);m.put(recordscratch(),5.12,0.15);m.put(vineboom(),5.3,0.26);m.put(bonk(),5.25,0.1)
    for k in np.arange(6.55,8.1,0.36):m.put(step(),k,0.18)
    m.put(pop(800),6.5,0.1);m.put(dundun(),8.2,0.12)
    for k in np.arange(9.05,10.3,0.3):m.put(step(),k,0.18)
    m.put(pop(900),9.05,0.1);m.put(bell(),10.5,0.12);m.put(pop(650),10.75,0.1);m.put(ding(1318,0.6),11.95,0.08);m.put(ooh(),12.0,0.08)
    for i in range(3):m.put(beep(1400),12.85+i*0.32,0.07)
    m.put(slide(500,900,0.4),13.8,0.06);m.put(slide(900,500,0.4),14.2,0.06);m.put(slide(500,900,0.4),14.6,0.06);m.put(slide(900,500,0.4),15.0,0.06)
    m.put(airhorn(),13.1,0.08)
    for k in np.arange(15.7,17.3,0.48):m.put(step(),k,0.2);m.put(step(),k+0.24,0.12)
    m.save('w_follow/sfx.wav')
if w=='ocean':
    T=16.7;m=Mix(T,8202);C=[3.98,6.28,8.28,11.5,12.62,15.05]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(surf(3.9),0,0.18);m.put(surf(2.3),3.98,0.18);m.put(surf(3.2),8.28,0.15);m.put(surf(1.1),11.5,0.15);m.put(surf(2.4),12.62,0.12);m.put(surf(1.65),15.05,0.18)
    m.put(airhorn(),2.0,0.1)
    for k in np.arange(4.0,4.35,0.1):m.put(step(),k,0.25)
    m.put(slidewhistle(True),4.35,0.12);m.put(splash(),5.23,0.28);m.put(ooh(),5.5,0.1);m.put(chaching(),5.6,0.1)
    m.put(shimmer(0.8),6.4,0.1);m.put(boing(),6.9,0.12);m.put(pop(700),7.1,0.12);m.put(ding(1046,0.6),7.2,0.07)
    m.put(pop(600),8.8,0.12);m.put(slide(300,900,0.4),9.2,0.08);m.put(ding(1568,0.4),10.3,0.08);m.put(bruhnote(),10.75,0.12)
    m.put(recordscratch(),11.5,0.15)
    for i in range(6):m.put(bloop(0.8+i*0.1),11.7+i*0.15,0.06)
    m.put(chaching(),13.6,0.08);m.put(sadtrombone(),14.1,0.13)
    m.save('w_ocean/sfx.wav')
if w=='reindeer':
    def crunch():x=tt(0.15);return lp(nz(0.15),12)*env(0.15,0.003,30)*0.7
    def click():x=tt(0.06);return np.sin(2*np.pi*2500*x)*env(0.06,0.0005,90)*0.6
    T=17.2;m=Mix(T,8203);C=[2.98,6.32,8.42,10.8,13.24,15.55]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(wind(2.95),0,0.1);m.put(click(),0.1,0.12);m.put(shimmer(0.8),0.4,0.1);m.put(dundun(),0.9,0.13)
    m.put(wind(3.3),2.98,0.13)
    for k in np.arange(3.0,6.2,0.55):m.put(crunch(),k,0.12)
    m.put(ooh(),3.4,0.06);m.put(slide(800,300,0.6),4.6,0.08);m.put(bruhnote(),5.6,0.12)
    m.put(stretch(1.2),6.7,0.1);m.put(boing(),7.6,0.12);m.put(pop(700),6.4,0.12)
    m.put(squish(0.6),8.9,0.15);m.put(squish(0.6),9.5,0.15);m.put(pop(900),9.9,0.1)
    m.put(shimmer(0.8),11.4,0.12);m.put(vineboom(),12.05,0.26);m.put(ding(1568,0.5),11.2,0.07)
    m.put(wind(2.3),13.24,0.15);m.put(slide(400,1200,0.8),13.5,0.08);m.put(ding(1318,0.6),14.4,0.08);m.put(munch(),14.7,0.12);m.put(airhorn(),14.75,0.08)
    m.put(wind(1.65),15.55,0.15);m.put(click(),15.7,0.1)
    m.save('w_reindeer/sfx.wav')
