import sys;sys.path.insert(0,'.')
from sfxlib import *
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def click():x=tt(0.06);return lp(nz(0.06),30)*env(0.06,0.0005,90)
def zap():x=tt(0.35);return (np.sign(np.sin(2*np.pi*(120+40*np.sin(2*np.pi*30*x))*x))*0.5+lp(nz(0.35),3)*0.5)*env(0.35,0.002,9)
def hum(d,f=60):x=tt(d);return (np.sin(2*np.pi*f*x)+0.4*np.sin(2*np.pi*2*f*x))*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.1)*0.5
def beep(f=1200,d=0.12):x=tt(d);return np.sin(2*np.pi*f*x)*np.minimum(1,(d-x)/0.02)*0.5
def moo():x=tt(0.9);f=140-30*x;return (np.sin(2*np.pi*np.cumsum(f)/SR)+0.5*np.sin(2*np.pi*2*np.cumsum(f)/SR))*env(0.9,0.08,3)*0.6
def squeaky():x=tt(0.8);f=1400+500*np.sin(2*np.pi*9*x);return np.sin(2*np.pi*np.cumsum(f)/SR)*env(0.8,0.01,3)*0.35
def creak():x=tt(0.6);return np.sin(2*np.pi*np.cumsum(220+80*np.sin(2*np.pi*3*x))/SR)*lp(nz(0.6),40)*env(0.6,0.05,4)*2
w=sys.argv[1]
if w=='power':
    T=22.1;m=Mix(T,20101);C=[3.3,7.0,9.3,12.25,16.85,20.4]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(wind(3.2),0,0.08);m.put(hum(0.85,60),0,0.06);m.put(zap(),0.88,0.16);m.put(pop(500),0.95,0.08);m.put(dundun(),1.1,0.1)
    m.put(chatter(0.8),1.9,0.08);m.put(click(),3.35,0.2);m.put(ding(1318,0.5),3.9,0.05)
    m.put(recordscratch(),4.85,0.12);m.put(pop(600),5.5,0.09);m.put(hum(1.4,45),5.6,0.07);m.put(sadtrombone(),6.3,0.1)
    m.put(vineboom(),8.4,0.22);
    m.put(click(),9.4,0.25);m.put(shimmer(0.6),9.5,0.06);m.put(poof(),11.6,0.07);m.put(pop(700),11.0,0.08)
    m.put(slide(400,700,0.3),12.4,0.05);m.put(honk(),13.3,0.12);m.put(pop(650),14.3,0.08)
    for k in np.arange(14.6,16.7,0.15):m.put(tick(),k,0.03)
    m.put(ding(1568,0.6),16.6,0.05);m.put(click(),17.8,0.2);m.put(zap(),18.1,0.06);m.put(shimmer(0.8),18.8,0.05)
    m.save('w_power/sfx.wav')
if w=='voice':
    T=18.85;m=Mix(T,20102);C=[3.25,7.3,10.85,13.45,15.5,17.3]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(squeaky(),0.3,0.08);m.put(recordscratch(),1.2,0.12);m.put(pop(700),1.3,0.08)
    m.put(pop(600),3.45,0.09);m.put(shimmer(0.7),5.8,0.05);m.put(slide(500,900,0.4),6.0,0.05);m.put(ding(1318,0.5),6.1,0.05)
    m.put(pop(650),7.4,0.09)
    for k in np.arange(7.8,10.6,0.111):m.put(thud(),k,0.025)
    m.put(bruhnote(),9.9,0.12)
    m.put(beep(900,0.15),11.0,0.12);m.put(pop(700),11.85,0.08);m.put(pop(600),12.6,0.08)
    m.put(squeaky(),13.6,0.14);m.put(sadtrombone(),14.4,0.1)
    m.put(vineboom(),15.55,0.22);m.put(pop(800),15.9,0.07);m.put(pop(900),16.2,0.07);m.put(pop(1000),16.5,0.07)
    m.put(shimmer(0.8),17.4,0.05)
    m.save('w_voice/sfx.wav')
if w=='weigh':
    T=21.2;m=Mix(T,20103);C=[4.25,7.0,9.7,12.9,15.1,19.65]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(wind(4.0),0,0.05);m.put(creak(),0.6,0.12);m.put(pop(700),1.5,0.08);m.put(boing(),2.4,0.08)
    for k in np.arange(4.4,6.6,0.09):m.put(tick(),k,0.025)
    m.put(chaching(),6.6,0.1);
    m.put(slide(300,1400,1.8),7.2,0.05);m.put(vineboom(),9.1,0.22)
    for i in range(3):m.put(thud(),9.85+i*0.7+0.4,0.07);m.put(moo(),10.4+i*0.7,0.09)
    m.put(creak(),11.0,0.12);
    m.put(sadtrombone(),13.0,0.11);
    m.put(pop(650),15.2,0.08);m.put(dundun(),16.5,0.11);m.put(creak(),16.6,0.1);m.put(ding(1568,0.6),17.8,0.05)
    m.put(shimmer(0.8),19.7,0.05)
    m.save('w_weigh/sfx.wav')
