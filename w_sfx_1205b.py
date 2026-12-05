import sys;sys.path.insert(0,'.')
from sfxlib import *
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def heartbeat():x=tt(0.5);return np.sin(2*np.pi*55*x)*(np.exp(-x*30)+0.7*np.exp(-np.maximum(0,x-0.18)*30)*(x>0.18))
def siren(d):x=tt(d);f=750+180*np.sin(2*np.pi*1.6*x);return np.sin(2*np.pi*np.cumsum(f)/SR)*0.5*np.minimum(1,x/0.2)*np.minimum(1,(d-x)/0.2)
def step():x=tt(0.08);return lp(nz(0.08),4)*np.exp(-x*50)
def splash(d=0.35):x=tt(d);return lp(nz(d),3)*np.exp(-x*9)*np.minimum(1,x/0.005)
def lap(d):x=tt(d);return lp(nz(d),30)*(0.5+0.5*np.sin(2*np.pi*0.6*x))*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.3)
def crack():
    x=tt(0.35);y=np.zeros_like(x);r=np.random.RandomState(4)
    for k in range(9):
        i=r.randint(0,len(x)-600);y[i:i+600]+=r.randn(600)*np.exp(-np.arange(600)/80)
    return y*0.8
def breath(d,inh=True):x=tt(d);e=np.sin(np.pi*x/d);return lp(nz(d),3 if inh else 2)*e*0.6
def chirp(f=2600):x=tt(0.09);return np.sin(2*np.pi*np.cumsum(np.linspace(f,f*1.35,len(x)))/SR)*np.sin(np.pi*x/0.09)*0.5
def bell(d):x=tt(d);return np.sign(np.sin(2*np.pi*22*x))*0.15*np.sin(2*np.pi*1400*x)+0.2*np.sin(2*np.pi*2100*x)*(np.sin(2*np.pi*22*x)>0)
def rumble(d):x=tt(d);return lp(nz(d),220)*6*np.minimum(1,x/0.4)*np.minimum(1,(d-x)/0.4)
w=sys.argv[1]
if w=='heart':
    T=19.9;m=Mix(T,3301);C=[3.70,6.55,9.40,12.10,15.70,18.30]
    for k in np.arange(0,3.6,0.5):m.put(heartbeat(),k,0.14)
    for k in np.arange(18.3,T-0.3,0.5):m.put(heartbeat(),k,0.14)
    m.put(siren(3.6),0,0.04);m.put(siren(1.6),18.3,0.04)
    for c in C:m.put(whoosh(0.5),c-0.08,0.32)
    m.put(siren(2.85),3.7,0.13)
    for k in np.arange(3.75,6.5,0.13):m.put(step(),k,0.2)
    m.put(pop(760),4.6,0.12);m.put(airhorn(0.8),4.7,0.12);m.put(pop(800),5.3,0.1)
    m.put(thud(),6.6,0.3);m.put(shimmer(1.0),6.8,0.08)
    k=6.9;iv=0.6
    while k<9.35:m.put(heartbeat(),k,0.16);k+=iv;iv=max(0.42,iv-0.04)
    m.put(pop(760),8.15,0.12);m.put(ding(1318,0.5),8.6,0.06)
    m.put(pop(760),9.45,0.12);m.put(boing(),9.8,0.12);m.put(pop(800),10.35,0.12)
    for k in (10.8,11.2,11.6,11.95):m.put(bloop(),k,0.1)
    m.put(pop(760),12.2,0.12);m.put(ding(1046,0.5),12.5,0.05)
    m.put(recordscratch(),14.25,0.15);m.put(bell(0.8),14.9,0.12);m.put(vineboom(),14.95,0.3)
    m.put(boing(),15.8,0.15);m.put(pop(760),15.9,0.12);m.put(ding(1568,0.4),16.1,0.06);m.put(pop(760),17.0,0.12);m.put(honk(),17.3,0.12)
    m.save('w_heart/sfx.wav')
if w=='ice':
    T=18.5;m=Mix(T,3302);C=[2.98,4.75,8.72,11.85,14.42,16.91]
    m.put(wind(T),0,0.1);m.put(lap(3.0),0,0.25);m.put(lap(1.6),16.9,0.25)
    m.put(crack(),0.85,0.3);m.put(splash(0.5),1.0,0.2)
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    for k in np.arange(3.0,4.7,0.19):m.put(splash(0.25),k,0.22)
    m.put(sadtrombone(),3.55,0.13);m.put(pop(760),3.25,0.1)
    m.put(breath(0.6,True),5.05,0.3);m.put(vineboom(),5.1,0.26)
    for k in np.arange(5.1,8.6,0.5):m.put(tick(),k,0.1)
    m.put(pop(760),5.4,0.1);m.put(breath(1.3,True),6.4,0.2);m.put(breath(1.9,False),7.7,0.18);m.put(pop(800),6.45,0.1)
    m.put(pop(760),9.05,0.12);m.put(slide(300,900,0.6),9.55,0.08);m.put(ding(1318,0.5),10.2,0.07);m.put(pop(800),10.15,0.1)
    m.put(pop(760),11.95,0.12)
    for k in np.arange(12.0,14.4,0.33):m.put(splash(0.22),k,0.2)
    m.put(slide(500,200,0.9),14.45,0.07);m.put(pop(760),14.5,0.12)
    for k in np.arange(15.55,16.85,0.33):m.put(thud(),k,0.14)
    m.put(pop(760),15.55,0.12);m.put(airhorn(0.8),16.0,0.11);m.put(ding(1568,0.5),16.4,0.07)
    m.save('w_ice/sfx.wav')
if w=='tree':
    T=19.6;m=Mix(T,3303);C=[3.40,6.72,10.30,14.53,15.85,18.00]
    for k in (0.3,0.8,1.9,2.6,3.1,18.3,18.9,19.3):m.put(chirp(2400+hash(k)*900 if False else 2600),k,0.08)
    for k in np.arange(0,3.4,0.63):m.put(step(),k,0.12)
    for k in np.arange(18.0,T,0.63):m.put(step(),k,0.12)
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    for i,k in enumerate(np.arange(3.8,6.2,0.17)):m.put(poof(),k,0.09)
    m.put(slidewhistle(False,0.8),4.6,0.12);m.put(vineboom(),5.75,0.28)
    m.put(pop(760),6.85,0.12)
    for k in (7.2,7.5,8.1,8.9):m.put(chirp(2200),k,0.09)
    m.put(pop(800),8.35,0.12);m.put(sadtrombone(),9.2,0.13)
    m.put(wind(4.2),10.3,0.12);m.put(pop(760),10.4,0.12);m.put(ding(1046,0.5),11.6,0.06);m.put(pop(760),12.35,0.12)
    m.put(squish(0.6),14.6,0.25);m.put(splash(0.4),14.95,0.15);m.put(pop(760),14.6,0.1)
    for k in np.arange(15.9,17.5,0.2):m.put(poof(),k,0.05)
    m.put(pop(760),16.0,0.12);m.put(dundun(),16.9,0.14);m.put(rumble(2.0),15.9,0.12)
    m.save('w_tree/sfx.wav')
