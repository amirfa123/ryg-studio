import sys;sys.path.insert(0,'.')
from sfxlib import *
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def jet(d):x=tt(d);return (lp(nz(d),3)*0.8+lp(nz(d),20)*0.5)*np.minimum(1,x/0.15)*np.minimum(1,(d-x)/0.15)
def splash():x=tt(0.8);return lp(nz(0.8),4)*env(0.8,0.005,5)*1.4
def crowd(d):x=tt(d);return lp(nz(d),3)*0.5*(0.7+0.3*np.sin(2*np.pi*1.3*x))*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.3)
def can():x=tt(0.25);return (lp(nz(0.25),30)*0.6)*env(0.25,0.002,14)+np.sin(2*np.pi*900*x)*env(0.25,0.001,40)*0.3
def heart():x=tt(0.3);return np.sin(2*np.pi*55*x)*env(0.3,0.003,18)*1.2
w=sys.argv[1]
if w=='study':
    T=19.9;m=Mix(T,8101);C=[3.5,4.9,7.05,10.15,13.9,18.2]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(dundun(),0.15,0.14);m.put(pop(760),0.95,0.1)
    for i in range(6):m.put(can(),3.6+i*0.2,0.18)
    for k in np.arange(3.6,4.85,0.12):m.put(tick(),k,0.05)
    m.put(sadtrombone(),4.4,0.13)
    m.put(squish(0.6),5.0,0.15);m.put(squish(0.6),5.7,0.15);m.put(recordscratch(),6.3,0.15);m.put(bonk(),6.45,0.13)
    m.put(ding(1318,0.5),7.1,0.07)
    for i in range(3):m.put(pop(700+i*120),7.9+i*0.6,0.12)
    m.put(whoosh(0.4),9.4,0.25);m.put(vineboom(),9.75,0.28)
    for i in range(4):m.put(slide(500,900,0.2),10.2+i*0.9,0.06);m.put(ding(1568,0.4),10.7+i*0.9,0.06)
    m.put(chaching(),12.6,0.12);m.put(airhorn(),13.3,0.1)
    m.put(slidewhistle(False),13.95,0.1);m.put(shimmer(0.8),16.0,0.1);m.put(ding(1318,0.6),17.5,0.08);m.put(ooh(),17.55,0.1)
    m.save('w_study/sfx.wav')
if w=='jetsuit':
    T=17.9;m=Mix(T,8102);C=[3.0,4.8,8.7,10.85,13.95,16.35]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(jet(3.0),0,0.06);m.put(jet(1.85),3.0,0.14);m.put(airhorn(),3.35,0.12);m.put(ooh(),3.6,0.1)
    for i in range(5):m.put(pop(620+i*110),5.3+i*0.42,0.13)
    m.put(jet(3.9),4.8,0.05);m.put(jet(2.15),8.7,0.14);m.put(chaching(),9.6,0.1);m.put(vineboom(),10.1,0.25)
    m.put(jet(3.1),10.85,0.14);m.put(slide(300,1400,2.0),11.0,0.08);m.put(wind(3.0),10.9,0.12);m.put(ding(1568,0.6),13.1,0.07)
    m.put(jet(1.1),13.95,0.14)
    for i in range(4):m.put(pop(300),15.05+i*0.08,0.12)
    m.put(slidewhistle(False),15.3,0.12);m.put(splash(),15.75,0.3);m.put(sadtrombone(),15.95,0.13)
    m.save('w_jetsuit/sfx.wav')
if w=='clutch':
    T=19.15;m=Mix(T,8103);C=[3.1,6.85,10.95,12.8,15.35,17.55]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(crowd(3.1),0,0.18)
    for i in range(6):m.put(heart(),0.3+i*0.45,0.25)
    m.put(dundun(),0.5,0.13)
    m.put(wind(2.5),4.1,0.25);m.put(slidewhistle(False),4.1,0.1);m.put(boing(),6.6,0.14);m.put(thud(),6.55,0.2)
    for k in np.arange(7.05,8.3,0.1):m.put(tick(),k,0.05)
    m.put(ding(1318,0.5),8.3,0.06);for_=None
    for k in np.arange(7.85,9.45,0.1):m.put(tick(),k,0.05)
    m.put(recordscratch(),9.5,0.15);m.put(vineboom(),9.6,0.26)
    for k in np.arange(11.0,12.7,0.05):m.put(tick(),k,0.03)
    m.put(bruhnote(),11.9,0.12)
    m.put(sting(),12.85,0.12)
    for i in range(14):m.put(pop(600+(i%5)*120),13.2+i*0.13,0.09)
    m.put(thud(),15.75,0.22);m.put(crowd(1.8),16.3,0.3);m.put(airhorn(),16.4,0.12);m.put(ooh(),16.5,0.1)
    m.save('w_clutch/sfx.wav')
