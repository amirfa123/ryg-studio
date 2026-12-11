import sys;sys.path.insert(0,'.')
from sfxlib import *
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def splash():x=tt(0.7);return lp(nz(0.7),5)*env(0.7,0.002,6)
def plop():x=tt(0.25);f=900-600*x/0.25;return np.sin(2*np.pi*np.cumsum(f)/SR)*env(0.25,0.002,14)*0.7
def drip():x=tt(0.12);f=1500+1500*x/0.12;return np.sin(2*np.pi*np.cumsum(f)/SR)*env(0.12,0.001,30)*0.5
def tap():x=tt(0.08);return lp(nz(0.08),20)*env(0.08,0.0005,60)
def rice():x=tt(0.6);return lp(nz(0.6),2)*env(0.6,0.01,5)*(0.5+0.5*(np.random.rand(len(x))>0.9))
def hum(d):x=tt(d);return (np.sign(np.sin(2*np.pi*110*x))*0.3+lp(nz(d),4)*0.7)*np.minimum(1,x/0.05)*np.minimum(1,(d-x)/0.05)
def fan(d):x=tt(d);return lp(nz(d),3)*(0.7+0.3*np.sin(2*np.pi*12*x))*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.1)
def click():x=tt(0.06);return lp(nz(0.06),30)*env(0.06,0.0005,90)
def crick(d):
    x=tt(d);o=np.zeros_like(x)
    for k in range(int(d*2)):
        t0=0.1+k*0.5
        m=(x>t0)&(x<t0+0.18);o[m]+=np.sin(2*np.pi*4200*(x[m]-t0))*(np.sin(2*np.pi*40*(x[m]-t0))>0)*0.3
    return o
def scream(d):x=tt(d);f=520+80*np.sin(2*np.pi*6*x)+40*x;return (np.sin(2*np.pi*np.cumsum(f)/SR)*0.5+lp(nz(d),6)*0.5)*np.minimum(1,x/0.08)*np.minimum(1,(d-x)/0.1)
def crowd(d):x=tt(d);return lp(nz(d),2)*(0.6+0.4*np.sin(2*np.pi*1.3*x))*np.minimum(1,x/0.2)*np.minimum(1,(d-x)/0.2)
def jingle(d=0.6):
    x=tt(d);o=np.zeros_like(x)
    for k in range(5):
        t0=k*0.1;m=x>t0;o[m]+=np.sin(2*np.pi*(2600+300*(k%2))*(x[m]-t0))*np.exp(-(x[m]-t0)*18)*0.3
    return o
w=sys.argv[1]
if w=='phone':
    T=17.15;m=Mix(T,21111);C=[2.7,5.7,7.9,11.65,13.4,15.45]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    for k in np.arange(0.2,1.2,0.18):m.put(tap(),k,0.05)
    m.put(slidewhistle(False),1.3,0.08);m.put(plop(),1.8,0.18);m.put(splash(),1.82,0.12);m.put(recordscratch(),2.2,0.1)
    m.put(rice(),2.9,0.12);m.put(pop(700),3.5,0.08);m.put(hum(1.2),4.3,0.07);m.put(pop(760),4.55,0.08);m.put(bonk(),5.0,0.18);m.put(sadtrombone(),5.2,0.08)
    m.put(dundun(),5.75,0.12);m.put(pop(650),5.95,0.08);m.put(pop(700),6.45,0.08);m.put(vineboom(),7.0,0.2)
    m.put(click(),8.45,0.15);m.put(pop(800),8.5,0.07)
    for k in np.arange(9.4,11.5,0.26):m.put(tap(),k,0.08);m.put(drip(),k+0.1,0.06)
    m.put(pop(840),9.45,0.07);m.put(fan(1.7),11.7,0.06);m.put(pop(880),11.8,0.07);m.put(shimmer(0.6),12.0,0.04)
    for k in np.arange(13.5,14.9,0.12):m.put(tick(),k,0.04)
    m.put(pop(920),12.9,0.07);m.put(ding(1568,0.6),14.85,0.06);m.put(chaching(),14.9,0.07);m.put(airhorn(0.6),15.0,0.06);m.put(shimmer(0.7),15.45,0.04)
    m.save('w_phone/sfx.wav')
if w=='scream':
    T=20.2;m=Mix(T,21112);C=[4.25,6.62,9.83,13.32,15.8,18.55]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(scream(2.6),1.45,0.1);m.put(airhorn(0.7),1.45,0.07);m.put(dundun(),3.7,0.1)
    m.put(click(),4.9,0.1);m.put(pop(700),5.0,0.07);m.put(recordscratch(),5.8,0.12);m.put(bruhnote(),6.0,0.1)
    for i in range(10):m.put(pop(700+i*40),6.95+i*0.05,0.05)
    m.put(boing(),8.0,0.07);m.put(vineboom(),8.75,0.2)
    m.put(scream(1.5),9.9,0.06);m.put(slide(900,250,1.6),10.4,0.05);m.put(shimmer(0.8),11.5,0.04);m.put(pop(650),11.4,0.07)
    m.put(crowd(2.4),13.35,0.12);m.put(airhorn(0.8),13.4,0.08);m.put(ooh(),14.4,0.07);m.put(honk(),15.0,0.06)
    m.put(crick(2.6),15.9,0.05);m.put(sadtrombone(),17.4,0.07);m.put(pop(700),17.3,0.07)
    m.put(shimmer(0.7),18.6,0.04)
    m.save('w_scream/sfx.wav')
if w=='gifts':
    T=18.35;m=Mix(T,21113);C=[4.6,7.53,10.27,13.32,16.75]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(jingle(),0.3,0.06);m.put(jingle(),2.4,0.05);m.put(pop(700),4.75,0.07)
    for k in np.arange(5.3,6.9,0.1):m.put(tick(),k,0.035)
    m.put(vineboom(),6.9,0.2);m.put(boing(),7.0,0.06)
    for k in np.arange(7.6,10.2,0.17):m.put(tap(),k,0.05)
    m.put(slidewhistle(True),8.0,0.06);m.put(ding(1318,0.5),10.1,0.05)
    for k in np.arange(10.4,13.2,0.11):m.put(tap(),k+0.03*np.sin(k*7),0.06)
    m.put(airhorn(0.8),10.7,0.08);m.put(chaching(),12.1,0.08);m.put(dundun(),12.9,0.08)
    m.put(slide(1400,500,0.3),13.6,0.05);m.put(recordscratch(),14.0,0.1);m.put(wind(2.5),13.4,0.12)
    for k in np.arange(14.5,15.9,0.08):m.put(tick(),k,0.03)
    m.put(ooh(),15.95,0.07);m.put(jingle(),16.4,0.05);m.put(shimmer(0.7),16.8,0.04)
    m.save('w_gifts/sfx.wav')
