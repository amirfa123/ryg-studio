import sys;sys.path.insert(0,'.')
from sfxlib import *
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def tick():x=tt(0.05);return np.sin(2*np.pi*2400*x)*env(0.05,0.001,80)
def click():x=tt(0.06);return nz(0.06)*env(0.06,0.0005,90)
def snore(d=1.2):x=tt(d);return lp(nz(d),3)*(0.5+0.5*np.sin(2*np.pi*0.9*x))**2*0.8
def step():return lp(nz(0.12),4)*env(0.12,0.003,30)*0.9
def paper(d=0.4):return lp(nz(d),20)*np.sin(np.pi*tt(d)/d)**2*0.8
def marker(d=1.0):x=tt(d);return lp(nz(d),12)*(0.5+0.5*np.sign(np.sin(2*np.pi*6*x)))*0.5
def zap(d=0.6):x=tt(d);return np.sin(2*np.pi*np.cumsum(900+400*np.sin(2*np.pi*30*x))/SR)*0.3*env(d,0.01,3)
def stampsnd():
    a=thud()*0.8;b=pop(300)*0.4;a[:len(b)]+=b;return a
def rumble(d):x=tt(d);return lp(nz(d),3)*1.2*np.minimum(1,x/0.4)
def drain(d):x=tt(d);return (lp(nz(d),8)*(0.6+0.4*np.sin(2*np.pi*3*x))+np.sin(2*np.pi*np.cumsum(300-200*x/d)/SR)*0.2)*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.4)
def drip():return bloop(1.6)*0.6
def splash():return lp(nz(0.8),25)*env(0.8,0.005,4)*1.0
def plane(d):x=tt(d);return lp(nz(d),10)*np.sin(np.pi*x/d)*0.9
w=sys.argv[1]
if w=='cheat':
    T=20.95;m=Mix(T,1301)
    m.put(pop(700),0.2,0.15);m.put(tick(),0.6,0.12);m.put(tick(),1.1,0.12);m.put(bruhnote(),1.2,0.12)
    m.put(whoosh(0.5),2.2,0.45);m.put(paper(0.6),2.4,0.35);m.put(pop(760),2.3,0.15);m.put(boing(),2.8,0.1)
    m.put(recordscratch(),3.55,0.15);m.put(stampsnd(),3.72,0.4);m.put(vineboom(),3.75,0.3)
    m.put(whoosh(0.5),4.4,0.45);m.put(marker(1.1),4.8,0.25);m.put(pop(720),4.5,0.15)
    m.put(zap(0.7),6.0,0.12);m.put(stampsnd(),6.08,0.4);m.put(dundun(),6.1,0.2)
    m.put(whoosh(0.5),6.85,0.45)
    for k in range(5):m.put(ding(1318),7.2+k*0.22,0.08)
    m.put(sadtrombone(),8.0,0.13)
    m.put(whoosh(0.5),8.85,0.45)
    for k in range(4):m.put(step(),8.95+k*0.3,0.25)
    m.put(airhorn(0.5),9.8,0.07)
    m.put(whoosh(0.5),10.6,0.45);m.put(pop(760),10.65,0.15);m.put(whoosh(0.3),11.5,0.3);m.put(ding(1568),11.8,0.12);m.put(bonk(),12.25,0.15);m.put(ding(1318),12.4,0.1)
    m.put(whoosh(0.5),13.4,0.45);m.put(pop(760),13.45,0.15);m.put(marker(1.6),13.6,0.18);m.put(pop(800),14.0,0.15);m.put(ooh(),15.2,0.1)
    m.put(whoosh(0.5),16.5,0.45);m.put(pop(760),16.55,0.15);m.put(snore(1.4),17.0,0.2);m.put(snore(1.4),18.4,0.16);m.put(shimmer(0.8),18.6,0.1);m.put(ding(1568),18.8,0.12)
    m.put(whoosh(0.5),19.4,0.45)
    m.save('w_cheat/sfx.wav')
if w=='stack':
    T=20.33;m=Mix(T,1302)
    m.put(pop(700),0.2,0.15);m.put(click(),1.0,0.3);m.put(click(),1.5,0.3);m.put(bruhnote(),2.4,0.12)
    m.put(whoosh(0.5),4.75,0.45)
    for k in range(14):m.put(click(),4.9+k*0.16,0.25)
    m.put(chaching(),6.5,0.13);m.put(airhorn(0.6),6.6,0.08)
    m.put(whoosh(0.5),7.9,0.45);m.put(thud(),8.0,0.2);m.put(ding(1318),8.85,0.12);m.put(pop(760),8.8,0.15)
    m.put(whoosh(0.5),10.62,0.45);m.put(rumble(3.0),10.8,0.2);m.put(slidewhistle(True,1.2),11.0,0.12);m.put(plane(1.5),12.2,0.3)
    m.put(whoosh(0.5),13.62,0.45);m.put(wind(1.4),13.7,0.25);m.put(boing(),13.95,0.1);m.put(pop(760),14.3,0.15)
    m.put(whoosh(0.6),15.0,0.45);m.put(shimmer(0.8),15.9,0.1);m.put(wind(2.4),15.1,0.2)
    m.put(whoosh(0.5),17.45,0.45);m.put(vineboom(),17.6,0.3);m.put(ooh(),18.0,0.1)
    m.put(whoosh(0.5),18.75,0.45);m.put(slidewhistle(False,0.9),18.8,0.12)
    m.save('w_stack/sfx.wav')
if w=='ocean':
    T=20.4;m=Mix(T,1303)
    m.put(wind(3.2),0,0.12);m.put(pop(700),0.2,0.15);m.put(splash(),1.6,0.2)
    m.put(whoosh(0.5),3.28,0.45);m.put(drain(2.8),3.4,0.35);m.put(pop(760),3.6,0.15);m.put(recordscratch(),3.3,0.12)
    for k in range(5):m.put(drip(),4.8+k*0.28,0.12)
    m.put(vineboom(),5.48,0.3)
    m.put(whoosh(0.5),6.28,0.45)
    for k in range(9):m.put(step(),6.6+k*0.3,0.22)
    m.put(dundun(),8.45,0.2);m.put(pop(760),8.4,0.15)
    m.put(whoosh(0.5),10.0,0.45);m.put(pop(700),10.3,0.15);m.put(pop(800),10.9,0.15);m.put(airhorn(0.5),11.6,0.08);m.put(ooh(),11.7,0.1)
    m.put(whoosh(0.5),12.58,0.45);m.put(wind(2.6),12.6,0.15)
    for k in range(4):m.put(drip(),13.0+k*0.35,0.12)
    m.put(sadtrombone(),14.6,0.13)
    m.put(whoosh(0.5),15.25,0.45);m.put(pop(760),15.3,0.15);m.put(bubble:=bloop(0.8),16.2,0.1);m.put(dundun(),17.0,0.18);m.put(bonk(),17.9,0.12)
    m.put(whoosh(0.5),18.75,0.45);m.put(splash(),18.9,0.3)
    m.save('w_ocean/sfx.wav')
