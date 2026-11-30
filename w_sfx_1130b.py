import sys;sys.path.insert(0,'.')
from sfxlib import *
def engine(d,f=60):x=tt(d);return (np.sign(np.sin(2*np.pi*f*x))*0.25+lp(nz(d),5)*0.5)*0.6
def screech(d=0.8):x=tt(d);return (np.sin(2*np.pi*(2200+300*np.sin(x*40))*x)*0.35+nz(d)*0.3)*env(d,0.02,3)
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def tick():x=tt(0.05);return np.sin(2*np.pi*2400*x)*env(0.05,0.001,80)
def clunk():x=tt(0.25);return (lp(nz(0.25),4)*0.9+np.sin(2*np.pi*140*x)*0.6)*env(0.25,0.001,20)
def ratchet(d=1.2):
    y=np.zeros(int(SR*d))
    for k in range(int(d*14)):
        i=int(k/14*SR);c=clunk()[:2000]*0.5;y[i:i+len(c)]+=c[:len(y)-i]
    return y
def beep():x=tt(0.15);return np.sign(np.sin(2*np.pi*1800*x))*0.3*env(0.15,0.002,6)
def siren(d):x=tt(d);return np.sin(2*np.pi*np.cumsum(700+300*np.sign(np.sin(2*np.pi*1.5*x)))/SR)*0.35
def click():x=tt(0.06);return nz(0.06)*env(0.06,0.0005,90)
def snore(d=1.2):x=tt(d);return lp(nz(d),3)*(0.5+0.5*np.sin(2*np.pi*0.9*x))**2*0.8
def bang():x=tt(0.15);return (nz(0.15)*0.6+np.sin(2*np.pi*500*x)*0.4)*env(0.15,0.0005,30)
def step():return lp(nz(0.12),4)*env(0.12,0.003,30)*0.9
def whirr(d):x=tt(d);return (np.sin(2*np.pi*(320+30*np.sin(x*6))*x)*0.3+lp(nz(d),8)*0.3)
w=sys.argv[1]
if w=='brake':
    T=17.05;m=Mix(T,1201)
    m.put(engine(3.6),0,0.12);m.put(pop(700),0.2,0.15);m.put(recordscratch(),1.5,0.16);m.put(pop(760),1.3,0.15);m.put(pop(720),2.3,0.15)
    for k in range(4):m.put(clunk(),1.4+k*0.35,0.12)
    m.put(whoosh(0.5),3.6,0.45);m.put(engine(2.5),3.6,0.1);m.put(slidewhistle(True,0.5),4.15,0.12);m.put(thud(),5.0,0.4);m.put(bonk(),5.05,0.18)
    m.put(sadtrombone(),5.5,0.14);m.put(pop(760),5.5,0.15)
    m.put(whoosh(0.5),6.1,0.45);m.put(engine(2.9),6.1,0.1)
    for k in range(5):m.put(tick(),6.2+k*0.45,0.12)
    for k in range(5):m.put(clunk(),7.4+k*0.3,0.14)
    m.put(whoosh(0.5),8.95,0.45);m.put(clunk(),9.4,0.35);m.put(clunk(),9.9,0.3);m.put(slide(500,250,1.2),9.0,0.07)
    m.put(whoosh(0.5),10.7,0.45);m.put(ratchet(1.3),10.9,0.3);m.put(screech(1.5),11.0,0.08)
    m.put(whoosh(0.5),12.45,0.45);m.put(chatter(1.2),12.6,0.05);m.put(ding(1318),13.75,0.14);m.put(pop(760),13.75,0.15);m.put(airhorn(0.5),14.75,0.08);m.put(ooh(),14.8,0.1)
    m.put(whoosh(0.5),15.3,0.45);m.put(engine(1.7),15.3,0.12)
    m.save('w_brake/sfx.wav')
if w=='mall':
    T=18.95;m=Mix(T,1202)
    m.put(pop(700),0.2,0.15);m.put(clunk(),1.6,0.25);m.put(dundun(),1.9,0.2)
    m.put(whoosh(0.5),3.15,0.45);m.put(click(),3.5,0.4);m.put(slide(800,200,0.6),3.6,0.08);m.put(pop(720),3.4,0.15);m.put(pop(720),4.05,0.15)
    for k in range(4):m.put(step(),4.0+k*0.3,0.25)
    m.put(whoosh(0.5),5.1,0.45);m.put(airhorn(0.6),5.7,0.08);m.put(boing(),5.9,0.12);m.put(munch(),6.5,0.14);m.put(pop(760),5.3,0.15)
    m.put(whoosh(0.5),7.5,0.45);m.put(pop(720),7.6,0.15)
    for k in range(3):m.put(step(),7.6+k*0.35,0.18)
    m.put(recordscratch(),8.45,0.15);m.put(beep(),8.6,0.25);m.put(beep(),8.85,0.25);m.put(beep(),9.1,0.25)
    m.put(whoosh(0.5),9.6,0.45);m.put(vineboom(),9.65,0.3);m.put(siren(2.0),9.7,0.12)
    for k in range(8):m.put(step(),9.7+k*0.24,0.22)
    m.put(whoosh(0.5),11.6,0.45);m.put(click(),12.0,0.4);m.put(dundun(),13.3,0.22);m.put(pop(720),12.0,0.15)
    m.put(whoosh(0.5),13.75,0.45);m.put(snore(1.4),14.4,0.2);m.put(snore(1.4),16.0,0.18);m.put(ding(1318),15.65,0.13);m.put(pop(760),15.65,0.15);m.put(sadtrombone(),16.3,0.12)
    m.put(whoosh(0.5),17.35,0.45)
    m.save('w_mall/sfx.wav')
if w=='build':
    T=18.65;m=Mix(T,1203)
    m.put(pop(700),0.2,0.15);m.put(bruhnote(),1.2,0.14);m.put(pop(760),2.3,0.15);m.put(wind(3.0),0,0.08)
    m.put(whoosh(0.5),3.4,0.45);m.put(shimmer(0.6),3.5,0.08)
    for k,tw in enumerate([0.6,1.1,1.6,2.1]):m.put(pop(600+k*120),3.4+tw,0.25);m.put(thud(),3.45+tw,0.18)
    m.put(chaching(),5.7,0.12)
    m.put(whoosh(0.5),6.68,0.45)
    for k in range(14):m.put(bang(),7.0+k*0.21,0.16)
    for k in range(20):m.put(tick(),7.0+k*0.13,0.06)
    m.put(pop(760),8.3,0.15);m.put(ding(1318),9.0,0.12)
    m.put(whoosh(0.5),9.65,0.45);m.put(ooh(),10.0,0.14);m.put(chatter(1.4),9.8,0.06);m.put(pop(760),9.7,0.15)
    m.put(whoosh(0.5),11.62,0.45);m.put(whirr(2.4),11.7,0.15);m.put(pop(760),12.0,0.15);m.put(snore(1.0),13.0,0.12)
    m.put(whoosh(0.5),14.05,0.45);m.put(vineboom(),15.0,0.3);m.put(pop(760),14.95,0.15)
    for k in range(4):m.put(clunk(),14.7+k*0.45,0.2)
    m.put(thud(),16.1,0.35);m.put(boing(),16.25,0.1)
    m.put(whoosh(0.5),17.0,0.45);m.put(wind(1.6),17.0,0.08)
    m.save('w_build/sfx.wav')
