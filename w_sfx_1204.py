import sys;sys.path.insert(0,'.')
from sfxlib import *
def engine(d,f0=70,f1=140,g=1.0):x=tt(d);f=np.linspace(f0,f1,len(x));ph=2*np.pi*np.cumsum(f)/SR;y=(2*((ph/(2*np.pi))%1)-1)*0.5+np.sin(2*ph)*0.3;return lp(y,8)*np.minimum(1,x/0.15)*np.minimum(1,(d-x)/0.2)*0.6*g
def water(d):x=tt(d);return lp(nz(d),6)*(0.7+0.3*np.sin(2*np.pi*13*x))*np.minimum(1,x/0.15)*np.minimum(1,(d-x)/0.2)*0.8
def rumble(d):x=tt(d);return lp(nz(d),220)*6*np.minimum(1,x/0.4)*np.minimum(1,(d-x)/0.4)
def crunch():return lp(nz(0.15),8)*env(0.15,0.002,25)*0.8
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def glass():
    d=0.9;x=tt(d);y=nz(d)*env(d,0.001,9)*0.5
    for i in range(7):f=2500+i*730;y=y+np.sin(2*np.pi*f*x+i)*env(d,0.001,6+i)*0.18
    return y
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def jingle():
    d=0.5;x=tt(d);y=0
    for i in range(5):y=y+np.sin(2*np.pi*(3200+i*410)*x)*env(d,0.001,10+i*3)*np.where((x*40+i)%2<1,1.0,0.5)*0.2
    return y
def heartb():x=tt(0.3);return np.sin(2*np.pi*55*x)*env(0.3,0.003,14)*1.2
def squeak():x=tt(0.18);return np.sin(2*np.pi*(1800+600*np.sin(2*np.pi*14*x))*x)*env(0.18,0.003,12)*0.4
def crowd(d):x=tt(d);return lp(nz(d),30)*(0.8+0.2*np.sin(2*np.pi*0.5*x))*np.minimum(1,x/0.4)*np.minimum(1,(d-x)/0.4)*1.4
def whirr(d):x=tt(d);return (np.sin(2*np.pi*(120+40*x/d)*x)*0.4+lp(nz(d),20)*0.4)*np.minimum(1,x/0.2)*np.minimum(1,(d-x)/0.2)
w=sys.argv[1]
if w=='hurr':
    T=21.1;m=Mix(T,1601);C=[3.92,6.57,9.13,13.2,16.72,19.55]
    m.put(wind(9.1),0,0.16);m.put(wind(3.6),13.2,0.14);m.put(wind(1.2),16.72,0.1);m.put(wind(1.55),19.55,0.15)
    m.put(rumble(2.5),0.3,0.15);m.put(pop(700),0.2,0.15);m.put(whoosh(0.8),1.4,0.4)
    for c in C:m.put(whoosh(0.5),c-0.08,0.45)
    m.put(slide(500,900,0.5),4.05,0.12);m.put(slide(500,900,0.5),4.5,0.12);m.put(pop(760),4.9,0.12)
    m.put(whoosh(0.4),5.32,0.35);m.put(glass(),5.67,0.32);m.put(crunch(),5.67,0.3);m.put(vineboom(),5.7,0.28);m.put(sadtrombone(),5.95,0.13)
    m.put(engine(2.5,60,120),6.6,0.25);m.put(pop(760),6.62,0.12);m.put(honk(),7.2,0.1)
    m.put(pop(760),9.18,0.12);m.put(pop(800),10.15,0.12);m.put(ding(1318,0.5),11.75,0.08);m.put(rumble(2.0),10.6,0.1)
    m.put(water(3.5),13.2,0.15);m.put(pop(760),13.25,0.12);m.put(bonk(),14.6,0.12);m.put(pop(800),15.4,0.12);m.put(dundun(),15.6,0.14)
    m.put(shimmer(0.8),16.8,0.14);m.put(ding(1568,0.5),17.3,0.08);m.put(recordscratch(),18.4,0.15)
    for k in range(10):m.put(squeak(),18.75+k*0.08,0.05) if k%3==0 else None
    m.put(rumble(1.5),19.6,0.2)
    m.save('w_hurr/sfx.wav')
if w=='numb':
    T=20.55;m=Mix(T,1602);C=[2.64,5.36,10.0,14.15,16.57,18.9]
    m.put(wind(T),0,0.12);m.put(pop(700),0.2,0.15);m.put(chatter(1.2),1.0,0.22)
    for c in C:m.put(whoosh(0.5),c-0.08,0.45)
    m.put(pop(760),2.74,0.12);m.put(vineboom(),4.0,0.26)
    for k in range(4):m.put(heartb(),3.2+k*0.55,0.3)
    m.put(pop(760),5.46,0.12);m.put(squish(0.6),5.95,0.25);m.put(slide(900,300,0.8),6.0,0.12);m.put(pop(800),8.2,0.12)
    m.put(jingle(),10.3,0.2);m.put(jingle(),11.0,0.18);m.put(pop(760),10.1,0.12)
    m.put(jingle(),12.12,0.24);m.put(bonk(),12.18,0.12);m.put(bruhnote(),12.6,0.14);m.put(boing(),12.95,0.1)
    m.put(pop(760),14.2,0.12);m.put(shimmer(0.8),14.9,0.14);m.put(ooh(),15.05,0.1)
    m.put(pop(760),16.67,0.12);m.put(ding(1318,0.5),17.3,0.08);m.put(airhorn(0.7),17.5,0.11);m.put(pop(800),17.47,0.12)
    m.put(chatter(1.0),19.4,0.18)
    m.save('w_numb/sfx.wav')
if w=='rim':
    T=20.1;m=Mix(T,1603);C=[3.70,8.0,10.23,14.75,18.49]
    m.put(crowd(T),0,0.18);m.put(whirr(2.6),0.4,0.3);m.put(ding(1318,0.5),1.0,0.08);m.put(pop(800),1.0,0.12);m.put(whirr(1.5),18.6,0.25)
    for c in C:m.put(whoosh(0.5),c-0.08,0.45)
    m.put(pop(760),3.9,0.12);m.put(squeak(),4.7,0.12);m.put(squeak(),4.9,0.12);m.put(whoosh(0.4),5.0,0.35);m.put(thud(),6.0,0.25);m.put(sadtrombone(),5.85,0.13)
    for k in range(9):m.put(tick(),8.1+k*0.1,0.18)
    for k in range(3):m.put(boing(),8.0+k/1.4,0.12)
    m.put(airhorn(0.7),9.2,0.11);m.put(ooh(),9.4,0.1)
    m.put(whoosh(0.5),11.1,0.35);m.put(slide(400,1100,1.0),11.2,0.1);m.put(bonk(),12.9,0.14);m.put(ding(660,0.6),12.92,0.1);m.put(thud(),13.6,0.2)
    m.put(dundun(),13.0,0.14);m.put(pop(760),12.85,0.12)
    m.put(recordscratch(),14.75,0.15);m.put(pop(760),15.0,0.12);m.put(ooh(),16.2,0.1)
    m.save('w_rim/sfx.wav')
