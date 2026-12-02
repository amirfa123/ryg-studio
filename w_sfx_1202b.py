import sys;sys.path.insert(0,'.')
from sfxlib import *
def engine(d,f0=70,f1=140,g=1.0):x=tt(d);f=np.linspace(f0,f1,len(x));ph=2*np.pi*np.cumsum(f)/SR;y=(2*((ph/(2*np.pi))%1)-1)*0.5+np.sin(2*ph)*0.3;return lp(y,8)*np.minimum(1,x/0.15)*np.minimum(1,(d-x)/0.2)*0.6*g
def splashS(d=0.8):x=tt(d);return lp(nz(d),4)*env(d,0.005,5)*1.1
def spray(d):x=tt(d);return lp(nz(d),3)*(0.5+0.5*np.sin(2*np.pi*7*x))*np.minimum(1,x/0.2)*np.minimum(1,(d-x)/0.2)*0.4
def beep(f=1760,d=0.12):x=tt(d);return np.sign(np.sin(2*np.pi*f*x))*0.25*np.minimum(1,(d-x)/0.01)
def buzz(d=0.35):x=tt(d);return np.sign(np.sin(2*np.pi*140*x))*0.35*np.minimum(1,(d-x)/0.02)
def sizzle(d):x=tt(d);return (lp(nz(d),2)-lp(nz(d),12))*(0.6+0.4*np.sin(2*np.pi*9*x))*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.2)*1.2
def water(d):x=tt(d);return lp(nz(d),6)*(0.7+0.3*np.sin(2*np.pi*13*x))*np.minimum(1,x/0.15)*np.minimum(1,(d-x)/0.2)*0.8
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def ring(d=0.9):x=tt(d);return (np.sin(2*np.pi*1200*x)+np.sin(2*np.pi*1500*x))*0.25*(np.sin(2*np.pi*20*x)>0)*np.minimum(1,(d-x)/0.05)
def rumble(d):x=tt(d);return lp(nz(d),220)*6*np.minimum(1,x/0.4)*np.minimum(1,(d-x)/0.4)
def crunch():return lp(nz(0.15),8)*env(0.15,0.002,25)*0.8
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
w=sys.argv[1]
if w=='jetski':
    T=17.85;m=Mix(T,1411)
    m.put(engine(3.85,60,66),0.0,0.18);m.put(pop(700),0.5,0.14);m.put(honk(),2.2,0.12)
    m.put(whoosh(0.5),3.85,0.45);m.put(engine(3.0,70,180),3.85,0.3);m.put(spray(3.0),3.9,0.15)
    m.put(vineboom(),6.35,0.25)
    m.put(whoosh(0.5),6.81,0.45);m.put(engine(1.6,175,180),6.81,0.28);m.put(pop(760),6.95,0.12);m.put(ding(1318),7.4,0.1)
    m.put(recordscratch(),8.41,0.14);m.put(engine(2.26,180,182),8.41,0.26)
    for k in range(4):m.put(beep(1500,0.1),9.0+k*0.18,0.1)
    m.put(bonk(),9.35,0.12)
    m.put(whoosh(0.5),10.67,0.45);m.put(engine(0.6,150,200),10.67,0.28);m.put(slidewhistle(True,0.7),11.2,0.1);m.put(airhorn(),11.4,0.1)
    m.put(splashS(),12.42,0.4);m.put(boing(),12.5,0.12)
    m.put(whoosh(0.5),13.26,0.45);m.put(water(2.9),13.3,0.15);m.put(ding(1568),14.2,0.1);m.put(ding(1760),15.3,0.1);m.put(pop(800),14.16,0.12);m.put(pop(840),15.26,0.12)
    m.put(whoosh(0.5),16.19,0.4);m.put(engine(1.66,60,66),16.19,0.18)
    m.save('w_jetski/sfx.wav')
if w=='burn':
    T=20.4;m=Mix(T,1412)
    m.put(sizzle(2.89),0.0,0.25);m.put(pop(700),0.4,0.14);m.put(recordscratch(),1.15,0.12);m.put(bonk(),1.2,0.12);m.put(slidewhistle(True,0.5),1.3,0.08)
    m.put(whoosh(0.5),2.89,0.45)
    for k,tk in enumerate([0,1.26,2.22]):m.put(pop(760),2.89+tk,0.12);m.put(buzz(),2.89+tk+0.45,0.12)
    m.put(sadtrombone(),5.0,0.1)
    m.put(whoosh(0.5),5.96,0.45);m.put(water(3.5),6.0,0.2);m.put(pop(760),6.05,0.12)
    for k in range(14):m.put(tick(),6.6+k*0.2,0.2)
    m.put(ding(1318),9.2,0.1)
    m.put(whoosh(0.5),9.47,0.45);m.put(pop(760),9.55,0.12);m.put(slide(400,1200,0.4),10.0,0.1);m.put(boing(),10.9,0.1)
    m.put(whoosh(0.5),12.34,0.45);m.put(pop(760),12.4,0.12)
    for k in range(8):m.put(lp(nz(0.18),3)*env(0.18,0.01,10)*0.4,12.8+k*0.33,0.15)
    m.put(ding(1568),13.65,0.12);m.put(shimmer(0.8),13.7,0.08)
    m.put(whoosh(0.5),16.25,0.45);m.put(vineboom(),16.4,0.25);m.put(ring(0.9),17.1,0.12);m.put(dundun(),17.36,0.1)
    m.put(whoosh(0.5),18.74,0.4);m.put(sizzle(1.66),18.74,0.25)
    m.save('w_burn/sfx.wav')
if w=='worm':
    T=19.8;m=Mix(T,1413)
    m.put(wind(3.3),0.0,0.08);m.put(rumble(3.3),0.0,0.1);m.put(pop(700),0.4,0.14);m.put(dundun(),1.2,0.12)
    m.put(whoosh(0.5),3.33,0.45);m.put(rumble(3.0),3.35,0.15);m.put(vineboom(),3.9,0.25)
    for k in range(10):m.put(tick(),4.2+k*0.2,0.15)
    m.put(whoosh(0.5),6.67,0.45)
    for k in range(13):m.put(pop(600+k*40),6.9+k*0.09,0.1)
    m.put(ooh(),8.1,0.1)
    m.put(whoosh(0.5),9.07,0.45);m.put(pop(760),9.2,0.12)
    for k in range(8):m.put(pop(500+k*60),10.5+k*0.08,0.1)
    m.put(thud(),11.9,0.3);m.put(chaching(),12.0,0.08)
    m.put(whoosh(0.5),13.3,0.45);m.put(stretch(1.0),13.5,0.12);m.put(crunch(),14.4,0.3);m.put(thud(),14.45,0.3);m.put(sadtrombone(),14.6,0.1)
    m.put(whoosh(0.5),15.1,0.45);m.put(recordscratch(),15.12,0.12);m.put(squish(0.5),15.6,0.15);m.put(boing(),16.3,0.1);m.put(ding(1318),17.0,0.1)
    m.put(whoosh(0.5),18.0,0.4);m.put(wind(1.8),18.0,0.08);m.put(rumble(1.8),18.0,0.1)
    m.save('w_worm/sfx.wav')
