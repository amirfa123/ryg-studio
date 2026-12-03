import sys;sys.path.insert(0,'.')
from sfxlib import *
def rotor(d,rate=9.0,g=1.0):x=tt(d);return lp(nz(d),10)*(0.35+0.65*(np.sin(2*np.pi*rate*x)>0.3))*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.15)*g
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def splashS(d=0.9):return lp(nz(d),4)*env(d,0.005,4)*1.1
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def clank():x=tt(0.5);return (np.sin(2*np.pi*520*x)+0.6*np.sin(2*np.pi*1310*x)+0.3*np.sin(2*np.pi*2210*x))*env(0.5,0.001,9)*0.5
def buzz(d):x=tt(d);f=210+12*np.sin(2*np.pi*3*x);ph=2*np.pi*np.cumsum(f)/SR;return (2*((ph/(2*np.pi))%1)-1)*0.25*(0.6+0.4*np.sin(2*np.pi*0.7*x))*np.minimum(1,x/0.2)*np.minimum(1,(d-x)/0.2)
def chirp():x=tt(0.25);return np.sin(2*np.pi*(2600+1400*x/0.25)*x)*env(0.25,0.005,10)*0.4
def croak():x=tt(0.35);return np.sign(np.sin(2*np.pi*95*x))*0.3*env(0.35,0.01,6)
def rustle(d):x=tt(d);n0=nz(d);return (n0-lp(n0,6))*0.35*(0.5+0.5*np.abs(np.sin(2*np.pi*5*x)))*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.2)
w=sys.argv[1]
if w=='heli':
    T=16.6;m=Mix(T,2031)
    m.put(rotor(4.55),0,0.32);m.put(rotor(1.6),15.0,0.32)
    m.put(pop(700),0.2,0.15);m.put(boing(),1.5,0.1);m.put(dundun(),3.0,0.14)
    m.put(whoosh(0.5),4.55,0.45);m.put(pop(760),4.65,0.12)
    for k in range(20):m.put(tick(),4.9+k*0.15,0.18)
    m.put(stretch(0.8),6.6,0.18);m.put(pop(800),5.95,0.12);m.put(bruhnote(),7.3,0.13)
    m.put(whoosh(0.5),7.95,0.45);m.put(rotor(4.67,14),7.95,0.34);m.put(wind(4.67),7.95,0.28);m.put(recordscratch(),8.0,0.13)
    m.put(whoosh(0.8),8.5,0.4);m.put(slide(300,1200,1.4),8.1,0.12);m.put(pop(760),9.7,0.12);m.put(vineboom(),10.8,0.28);m.put(pop(800),10.8,0.12)
    m.put(rotor(0.7,14),12.62,0.3);m.put(wind(2.38),12.62,0.25);m.put(slidewhistle(False,0.8),12.7,0.16);m.put(pop(760),13.2,0.12)
    m.put(splashS(),13.98,0.5);m.put(sadtrombone(),14.15,0.13)
    m.put(whoosh(0.5),15.0,0.45)
    m.save('w_heli/sfx.wav')
if w=='shield':
    T=16.8;m=Mix(T,2032)
    m.put(pop(700),0.2,0.15);m.put(shimmer(0.8),1.7,0.14);m.put(airhorn(0.6),1.75,0.1)
    m.put(whoosh(0.5),3.85,0.45);m.put(pop(760),3.95,0.12);m.put(whoosh(0.3),4.65,0.3);m.put(thud(),5.0,0.4);m.put(clank(),5.0,0.2);m.put(ding(1318,0.5),5.6,0.08);m.put(pop(800),5.85,0.12)
    m.put(whoosh(0.5),7.5,0.45);m.put(pop(760),8.1,0.12);m.put(thud(),8.4,0.4);m.put(clank(),8.4,0.18);m.put(vineboom(),8.45,0.26)
    m.put(whoosh(0.5),9.75,0.45);m.put(whoosh(0.5),10.3,0.25);m.put(bonk(),11.3,0.18);m.put(pop(760),11.45,0.12);m.put(ooh(),11.9,0.12)
    m.put(whoosh(0.8),13.4,0.45);m.put(boing(),13.5,0.1);m.put(recordscratch(),14.3,0.14);m.put(ding(1568,0.4),14.4,0.08)
    m.put(whoosh(0.5),15.15,0.45)
    m.save('w_shield/sfx.wav')
if w=='bugs':
    T=17.5;m=Mix(T,2033)
    m.put(buzz(4.3),0,0.22);m.put(buzz(1.7),15.8,0.22);m.put(pop(700),0.2,0.15);m.put(whoosh(0.3),2.7,0.3);m.put(bonk(),2.75,0.1)
    m.put(whoosh(0.5),3.95,0.45);m.put(poof(),4.3,0.25)
    for k in range(5):m.put(pop(900+k*80),4.3+k*0.05,0.08)
    m.put(airhorn(0.7),4.9,0.12);m.put(boing(),5.2,0.1);m.put(ding(1568,0.4),5.5,0.06)
    m.put(whoosh(0.5),6.55,0.45);m.put(pop(760),6.7,0.12)
    for k in range(4):m.put(pop(800+k*60),6.75+k*0.18,0.1)
    m.put(recordscratch(),7.7,0.13)
    for k in range(3):m.put(bonk(),7.75+k*0.2,0.07)
    m.put(slidewhistle(False,0.7),8.4,0.12);m.put(dundun(),9.3,0.14)
    m.put(whoosh(0.5),10.55,0.45);m.put(chirp(),10.75,0.2);m.put(croak(),11.15,0.25);m.put(sadtrombone(),11.4,0.12)
    m.put(whoosh(0.5),12.5,0.45);m.put(rustle(2.6),12.7,0.3);m.put(vineboom(),14.0,0.26);m.put(bruhnote(),15.2,0.12)
    m.put(whoosh(0.5),15.8,0.45)
    m.save('w_bugs/sfx.wav')
