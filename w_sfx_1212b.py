import sys;sys.path.insert(0,'.')
from sfxlib import *
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def tap():x=tt(0.08);return lp(nz(0.08),20)*env(0.08,0.0005,60)
def bounce():x=tt(0.25);return (np.sin(2*np.pi*90*x)*1.0+lp(nz(0.25),8)*0.5)*env(0.25,0.001,22)
def crack():x=tt(0.15);return lp(nz(0.15),30)*env(0.15,0.0005,40)*1.2
def rip(d=0.6):x=tt(d);return lp(nz(d),25)*(0.6+0.4*np.sin(2*np.pi*30*x))*np.minimum(1,x/0.02)*np.minimum(1,(d-x)/0.05)
def sniff():x=tt(0.35);return lp(nz(0.35),18)*np.sin(np.pi*x/0.35)**2
def breath(d=0.9):x=tt(d);return lp(nz(d),6)*np.sin(np.pi*x/d)**2
def splash():x=tt(0.6);return lp(nz(0.6),20)*env(0.6,0.01,7)
def zapf(d=0.8):x=tt(d);f=900+600*np.sign(np.sin(2*np.pi*23*x));return (np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.3+lp(nz(d),40)*0.6)*np.minimum(1,x/0.01)*np.minimum(1,(d-x)/0.1)
def squeak(f=1400):x=tt(0.12);return np.sin(2*np.pi*np.cumsum(f*(1+0.3*np.sin(2*np.pi*20*x)))/SR)*env(0.12,0.003,20)*0.6
w=sys.argv[1]
if w=='ankle':
    T=16.3;m=Mix(T,21211);C=[2.45,4.9,6.2,9.4,11.65,14.4]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    for k in np.arange(0.0,2.45,0.6):m.put(tap(),k+0.3,0.08)
    m.put(crack(),0.15,0.12);m.put(boing(),0.9,0.07)
    for k in np.arange(2.6,4.9,0.42):m.put(bounce(),k,0.1);m.put(squeak(),k+0.2,0.05)
    m.put(recordscratch(),3.6,0.12);m.put(sadtrombone(),4.2,0.07)
    for i in range(4):m.put(pop(700+i*90),5.02+i*0.22,0.09)
    m.put(airhorn(0.6),5.1,0.06);m.put(thud(),6.25,0.08)
    m.put(slide(900,500,0.4),6.95,0.05);m.put(thud(),7.2,0.1);m.put(ding(1318,0.5),8.5,0.05);m.put(shimmer(0.8),7.3,0.04)
    m.put(rip(0.9),9.5,0.07);m.put(rip(0.7),10.0,0.06);m.put(slidewhistle(True,0.6),10.45,0.06);m.put(boing(),11.05,0.06)
    m.put(dundun(),11.75,0.1);m.put(bonk(),12.3,0.09);m.put(ding(1046,0.6),13.15,0.06);m.put(vineboom(),13.6,0.28)
    m.put(crack(),14.5,0.1)
    for k in np.arange(14.4,16.3,0.6):m.put(tap(),k+0.3,0.08)
    m.save('w_ankle/sfx.wav')
if w=='nose':
    T=18.65;m=Mix(T,21212);C=[2.45,4.85,8.05,11.35,14.45,17.0]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(wind(18.6),0,0.05)
    m.put(sniff(),0.9,0.12);m.put(sniff(),2.1,0.1);m.put(dundun(),1.3,0.07)
    m.put(pop(800),2.55,0.08);m.put(ding(1318,0.6),3.4,0.05);m.put(bloop(),4.2,0.06)
    m.put(breath(1.2),5.0,0.1);m.put(breath(1.2),6.6,0.1);m.put(slide(300,1200,1.8),5.4,0.04);m.put(vineboom(),7.45,0.25);m.put(ding(1568,0.5),7.5,0.05)
    for k in np.arange(8.3,10.6,0.35):m.put(squish(0.25),k,0.08)
    m.put(bruhnote(),9.1,0.09);m.put(sniff(),10.2,0.1);m.put(honk(),10.5,0.07)
    m.put(breath(1.0),11.7,0.1);m.put(breath(1.0),12.6,0.1);m.put(recordscratch(),13.0,0.1);m.put(bloop(),13.7,0.07);m.put(boing(),14.0,0.05)
    m.put(breath(1.0),14.5,0.12);m.put(breath(0.8),14.95,0.1);m.put(squeak(1800),15.7,0.07);m.put(squeak(1600),16.0,0.07);m.put(shimmer(0.8),16.3,0.05);m.put(ooh(),16.5,0.06)
    m.put(sniff(),17.9,0.1)
    m.save('w_nose/sfx.wav')
if w=='narwhal':
    T=17.9;m=Mix(T,21213);C=[2.85,5.6,6.9,8.6,12.2,16.2]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(wind(17.9),0,0.04)
    m.put(vineboom(),0.3,0.28);m.put(ooh(),1.1,0.06)
    m.put(splash(),3.0,0.08);m.put(splash(),4.2,0.06);m.put(recordscratch(),3.7,0.1);m.put(ding(1318,0.6),4.2,0.06)
    m.put(slide(200,900,1.0),5.75,0.06);m.put(dundun(),6.0,0.08)
    m.put(slidewhistle(True,0.8),7.05,0.06);m.put(airhorn(0.6),7.9,0.06)
    m.put(splash(),9.0,0.07);m.put(shimmer(0.9),9.6,0.05)
    for k in np.arange(9.6,12.0,0.3):m.put(pop(900+int(k*40)%400),k,0.04)
    m.put(ding(1568,0.5),10.7,0.05);m.put(bloop(),11.2,0.06)
    for k in np.arange(12.3,13.7,0.4):m.put(tap(),k,0.06)
    m.put(bonk(),13.7,0.09);m.put(zapf(1.4),13.75,0.06);m.put(vineboom(),13.9,0.25);m.put(sadtrombone(),15.0,0.06)
    m.put(vineboom(),16.4,0.15)
    m.save('w_narwhal/sfx.wav')
