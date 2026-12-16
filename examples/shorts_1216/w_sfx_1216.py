import sys;sys.path.insert(0,'.')
from sfxlib import *
# Dec 16 1 AM run: hippo / sword / food
def bass(d=0.5,f=55):x=tt(d);return np.sin(2*np.pi*f*x)*env(d,0.003,6)
def stomp():a=bass(0.35,48);b=lp(nz(0.2),6)*env(0.2,0.002,25)*0.5;a[:len(b)]+=b;return a
def crowd(d=1.5):x=tt(d);return lp(nz(d),3)*0.8*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.4)
def tick():x=tt(0.05);return np.sin(2*np.pi*2400*x)*env(0.05,0.0005,80)
def splash(d=0.9):x=tt(d);return (lp(nz(d),20)*0.9+lp(nz(d),4)*0.6)*env(d,0.01,4)
def huff(d=0.35):x=tt(d);return lp(nz(d),8)*np.sin(np.pi*x/d)**2*0.8
def clang():x=tt(0.9);return sum(np.sin(2*np.pi*f*x)*a for f,a in((1250,1),(2730,0.6),(3960,0.4),(5300,0.25)))*env(0.9,0.001,7)*0.5
def crack():a=bass(0.3,70)*0.5;b=lp(nz(0.25),30)*env(0.25,0.001,22);a[:len(b)]+=b;return a
def grind(d=1.0):x=tt(d);return lp(nz(d),35)*(0.6+0.4*np.sin(2*np.pi*30*x))*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.1)
def gulp():return bloop(0.6)*0.8
def gurgle(d=0.8):x=tt(d);return np.sin(2*np.pi*np.cumsum(120+60*np.sin(2*np.pi*7*x))/SR)*np.sin(np.pi*x/d)**2*0.6
w=sys.argv[1]
if w=='hippo':
    T=16.2;m=Mix(T,2161)
    for c in [1.94,3.1,4.27,6.9,9.24,12.35,15.7]:m.put(whoosh(0.45),c-0.08,0.28)
    for k in np.arange(0,3.1,0.36):m.put(stomp(),k,0.06)
    m.put(growl(0.8),0.15,0.07);m.put(recordscratch(),1.94,0.08);m.put(gulp(),2.4,0.05)
    m.put(stomp(),3.15,0.12);m.put(vineboom(),3.35,0.22)
    for k in np.arange(3.3,4.0,0.06):m.put(tick(),k,0.025)
    m.put(ding(1318,0.5),4.0,0.04);m.put(crowd(2.6),4.27,0.03)
    for k in np.arange(4.3,6.9,0.3):m.put(stomp(),k,0.035)
    m.put(whoosh(0.4),5.45,0.35);m.put(boing(),5.55,0.04)
    m.put(bruhnote(),7.05,0.06);m.put(huff(),7.9,0.08);m.put(huff(),8.5,0.08)
    m.put(splash(),9.75,0.12);m.put(dundun(),9.5,0.06);m.put(growl(0.9),10.4,0.07)
    for k in np.arange(9.5,10.6,0.07):m.put(tick(),k,0.02)
    m.put(pop(700),11.1,0.05);m.put(ding(784,0.4),12.45,0.04);m.put(bonk(),12.95,0.05)
    m.put(boing(),14.1,0.05);m.put(ding(1568,0.6),14.6,0.05);m.put(shimmer(0.8),14.65,0.04)
    for k in np.arange(14.9,15.7,0.4):m.put(stomp(),k,0.06)
    for k in np.arange(15.7,16.2,0.36):m.put(stomp(),k,0.06)
    m.save('w_hippo/sfx.wav')
if w=='sword':
    T=15.7;m=Mix(T,2162)
    for c in [3.9,4.75,6.7,8.55,10.3,13.15,15.28]:m.put(whoosh(0.45),c-0.08,0.25)
    m.put(wind(3.5),0,0.05);m.put(shimmer(0.8),0.05,0.05);m.put(ding(1760,0.6),0.1,0.03)
    m.put(whoosh(0.4),3.5,0.45);m.put(clang(),3.92,0.2);m.put(recordscratch(),4.0,0.07)
    m.put(pop(700),4.85,0.05);m.put(dundun(),5.0,0.05);m.put(ding(1318,0.5),5.65,0.04)
    m.put(pop(800),6.8,0.05);m.put(slide(300,900,0.6),6.9,0.04);m.put(vineboom(),7.7,0.22)
    m.put(crack(),8.95,0.12);m.put(sadtrombone(),9.2,0.07)
    m.put(grind(4.9),10.35,0.05);m.put(ding(1568,0.5),11.0,0.04);m.put(shimmer(0.8),11.05,0.04)
    for k in np.arange(13.2,15.2,0.12):m.put(tick(),k,0.025)
    m.put(bruhnote(),13.6,0.06);m.put(ding(784,0.5),15.0,0.03)
    m.put(wind(0.42),15.28,0.05);m.put(shimmer(0.4),15.35,0.04)
    m.save('w_sword/sfx.wav')
if w=='food':
    T=17.1;m=Mix(T,2163)
    for c in [2.42,4.4,7.6,9.2,11.33,15.58,16.7]:m.put(whoosh(0.45),c-0.08,0.25)
    m.put(gurgle(0.9),0.2,0.08);m.put(gurgle(0.8),1.0,0.07);m.put(squish(0.4),1.6,0.05)
    for k in [2.65,3.1,3.5]:m.put(bloop(0.7),k,0.06)
    m.put(recordscratch(),3.62,0.07);m.put(sadtrombone(),3.75,0.07);m.put(bonk(),3.85,0.05)
    m.put(pop(800),4.5,0.05);m.put(ding(1318,0.5),4.6,0.04)
    for k in [5.0,6.4]:m.put(bloop(1.4),k,0.05)
    m.put(pop(800),7.7,0.05);m.put(slidewhistle(False,0.6),7.9,0.04);m.put(shimmer(0.8),9.3,0.04)
    m.put(munch(),10.0,0.08);m.put(munch(),10.2,0.08);m.put(munch(),10.45,0.07);m.put(ding(1568,0.4),10.9,0.04)
    m.put(dundun(),11.4,0.06)
    for k in [12.08,13.03,14.18]:m.put(pop(600),k,0.06)
    m.put(vineboom(),13.05,0.22)
    m.put(airhorn(),15.62,0.05);m.put(ding(1046,0.6),16.1,0.04)
    m.put(gurgle(0.4),16.7,0.07)
    m.save('w_food/sfx.wav')
