import sys;sys.path.insert(0,'.')
from sfxlib import *
def engine(d,f0=70,f1=140,g=1.0):x=tt(d);f=np.linspace(f0,f1,len(x));ph=2*np.pi*np.cumsum(f)/SR;y=(2*((ph/(2*np.pi))%1)-1)*0.5+np.sin(2*ph)*0.3;return lp(y,8)*np.minimum(1,x/0.15)*np.minimum(1,(d-x)/0.2)*0.6*g
def splashS(d=0.8):x=tt(d);return lp(nz(d),4)*env(d,0.005,5)*1.1
def water(d):x=tt(d);return lp(nz(d),6)*(0.7+0.3*np.sin(2*np.pi*13*x))*np.minimum(1,x/0.15)*np.minimum(1,(d-x)/0.2)*0.8
def beep(f=1760,d=0.12):x=tt(d);return np.sign(np.sin(2*np.pi*f*x))*0.25*np.minimum(1,(d-x)/0.01)
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def ring(d=0.9):x=tt(d);return (np.sin(2*np.pi*1200*x)+np.sin(2*np.pi*1500*x))*0.25*(np.sin(2*np.pi*20*x)>0)*np.minimum(1,(d-x)/0.05)
def rumble(d):x=tt(d);return lp(nz(d),220)*6*np.minimum(1,x/0.4)*np.minimum(1,(d-x)/0.4)
def crunch():return lp(nz(0.15),8)*env(0.15,0.002,25)*0.8
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def step():return lp(nz(0.12),4)*env(0.12,0.003,30)*0.9
def squeal(d):x=tt(d);return np.sin(2*np.pi*(2300+80*np.sin(2*np.pi*9*x))*x)*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.3)*0.35
def bell():x=tt(0.25);return (np.sin(2*np.pi*1568*x)+0.5*np.sin(2*np.pi*3136*x))*env(0.25,0.002,14)*0.5
w=sys.argv[1]
if w=='pole':
    T=19.15;m=Mix(T,1501)
    m.put(wind(T),0,0.12)
    m.put(pop(700),0.2,0.15);m.put(pop(760),1.05,0.12);m.put(ding(1568,0.4),1.2,0.06)
    m.put(whoosh(0.5),2.62,0.45);m.put(squish(0.4),2.66,0.25);m.put(vineboom(),2.75,0.3)
    for k in range(4):m.put(whoosh(0.25),3.0+k*0.22,0.2)
    m.put(whoosh(0.5),4.0,0.45);m.put(pop(760),4.22,0.12);m.put(slide(300,1200,1.3),4.4,0.13);m.put(shimmer(0.6),5.6,0.12);m.put(pop(800),5.2,0.12)
    m.put(whoosh(0.5),6.62,0.45);m.put(pop(760),6.72,0.12)
    for k in range(10):m.put(ding(2093+k*60,0.2),7.0+k*0.16,0.05)
    m.put(pop(800),8.22,0.12);m.put(dundun(),8.5,0.15)
    m.put(whoosh(0.5),9.72,0.45);m.put(stretch(0.5),9.97,0.2);m.put(bonk(),10.25,0.14);m.put(recordscratch(),10.42,0.14)
    m.put(whoosh(0.5),12.12,0.45);m.put(pop(760),12.17,0.12);m.put(water(1.9),12.45,0.28);m.put(pop(800),13.02,0.12);m.put(pop(760),13.72,0.12)
    m.put(whoosh(0.5),14.86,0.45);m.put(pop(760),14.91,0.12);m.put(wind(1.7),14.95,0.22)
    m.put(boing(),16.6,0.14);m.put(airhorn(0.7),16.66,0.12);m.put(pop(800),16.7,0.12)
    m.put(whoosh(0.5),17.36,0.45)
    m.save('w_pole/sfx.wav')
if w=='train':
    T=18.7;m=Mix(T,1502)
    for k in range(9):m.put(bell(),0.05+k*0.5,0.12)
    m.put(pop(700),0.2,0.15)
    m.put(engine(0.5,40,90),1.6,0.6);m.put(engine(0.5,40,80),2.2,0.6);m.put(bruhnote(),2.95,0.14);m.put(honk(),3.7,0.12)
    m.put(whoosh(0.5),4.66,0.45);m.put(rumble(3.0),4.66,0.3);m.put(squeal(1.8),5.1,0.25);m.put(pop(760),4.76,0.12)
    for k in range(12):m.put(tick(),5.1+k*0.15,0.2)
    m.put(dundun(),6.95,0.15);m.put(pop(800),6.9,0.12)
    m.put(whoosh(0.5),7.64,0.45);m.put(pop(760),7.69,0.12);m.put(boing(),7.85,0.12);m.put(thud(),8.45,0.3);m.put(pop(800),8.24,0.1)
    m.put(whoosh(0.5),9.4,0.45);m.put(pop(760),9.45,0.12);m.put(rumble(3.5),9.4,0.35);m.put(honk(),10.6,0.12)
    for k in range(16):m.put(step(),9.6+k*0.18,0.2)
    m.put(pop(760),11.9,0.12)
    m.put(crunch(),12.9,0.5);m.put(thud(),12.9,0.45);m.put(vineboom(),12.92,0.3)
    for k in range(5):m.put(crunch(),13.05+k*0.14,0.25)
    m.put(whoosh(0.5),14.42,0.45);m.put(pop(760),14.47,0.12);m.put(pop(800),15.02,0.12)
    for k in range(6):m.put(beep(1200+80*k,0.08),15.2+k*0.1,0.08)
    m.put(ring(0.9),15.82,0.12)
    m.put(whoosh(0.5),16.88,0.45)
    for k in range(4):m.put(bell(),16.95+k*0.5,0.12)
    m.save('w_train/sfx.wav')
if w=='rip':
    T=18.85;m=Mix(T,1503)
    m.put(water(T),0,0.14)
    m.put(pop(700),0.2,0.15)
    m.put(whoosh(0.5),1.97,0.45)
    for k in range(6):m.put(splashS(0.4),2.0+k*0.24,0.22)
    m.put(recordscratch(),2.22,0.14);m.put(sadtrombone(),2.6,0.13)
    m.put(whoosh(0.5),3.42,0.45);m.put(whoosh(1.0),3.72,0.4);m.put(pop(760),4.02,0.12);m.put(slide(300,1200,1.6),4.22,0.13);m.put(ding(1318,0.5),5.9,0.08);m.put(pop(800),6.22,0.12);m.put(ooh(),6.3,0.14)
    m.put(whoosh(0.5),8.18,0.45);m.put(pop(760),8.23,0.12);m.put(shimmer(0.8),8.78,0.16)
    m.put(whoosh(0.5),9.94,0.45);m.put(pop(760),9.99,0.12)
    for k in range(9):m.put(splashS(0.3),10.1+k*0.45,0.16)
    m.put(ding(1568,0.5),12.34,0.08);m.put(pop(800),12.34,0.12)
    m.put(whoosh(0.5),14.12,0.45);m.put(pop(760),14.17,0.12);m.put(pop(800),15.32,0.12);m.put(boing(),16.12,0.12)
    m.put(whoosh(0.5),17.16,0.45)
    m.save('w_rip/sfx.wav')
