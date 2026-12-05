import sys;sys.path.insert(0,'.')
from sfxlib import *
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def flip():return lp(nz(0.08),6)*env(0.08,0.002,40)*0.8
def shuffle():return lp(nz(0.18),8)*env(0.18,0.02,14)*0.8
def crackle(d,seed=3):
    r=np.random.RandomState(seed);x=tt(d);y=lp(nz(d),20)*0.5
    for k in range(int(d*14)):
        i=r.randint(0,len(x)-800);y[i:i+800]+=lp(r.randn(800),3)*np.exp(-np.arange(800)/120)*r.uniform(0.4,1.2)
    return y*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.3)
def rumble(d):x=tt(d);return lp(nz(d),220)*6*np.minimum(1,x/0.4)*np.minimum(1,(d-x)/0.4)
def thunder():x=tt(2.2);return (lp(nz(2.2),90)*5*(1+0.6*np.sin(2*np.pi*3*x))+lp(nz(2.2),8)*np.exp(-x*12)*1.5)*env(2.2,0.003,1.8)
def zap(d=0.35):x=tt(d);return (np.sign(np.sin(2*np.pi*120*x))*0.4+nz(d)*0.6)*np.exp(-x*6)*np.minimum(1,x/0.003)
def rainbed(d):x=tt(d);return (nz(d)*0.25+lp(nz(d),4)*0.5)*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.3)
def heartbeat():x=tt(0.5);return np.sin(2*np.pi*55*x)*(np.exp(-x*30)+0.7*np.exp(-np.maximum(0,x-0.18)*30)*(x>0.18))
def breath(d,inh=True):x=tt(d);e=np.sin(np.pi*x/d);return lp(nz(d),3 if inh else 2)*e*0.6
def clap(seed=1):
    r=np.random.RandomState(seed);y=np.zeros(int(SR*1.2))
    for k in range(40):
        i=r.randint(0,len(y)-1500);y[i:i+1500]+=lp(r.randn(1500),2)*np.exp(-np.arange(1500)/150)*r.uniform(0.3,1)
    return y*0.6
def clop():x=tt(0.09);return (lp(nz(0.09),3)*0.8+np.sin(2*np.pi*300*x)*0.5)*np.exp(-x*60)
def hooves(m,t0,t1,sp=1.0,g=0.22):
    per=2*np.pi/(11*sp);k=t0
    while k<t1-0.1:
        for o in (0,0.07,0.21,0.28):
            if k+o<t1-0.05:m.put(clop(),k+o,g)
        k+=per
w=sys.argv[1]
if w=='nerv':
    T=19.05;m=Mix(T,2201);C=[3.47,5.40,7.09,10.49,13.32,14.83,17.51]
    for k in np.arange(0,3.4,0.55):m.put(heartbeat(),k,0.12)
    for k in np.arange(17.6,T-0.4,0.55):m.put(heartbeat(),k,0.12)
    m.put(bloop(),0.75,0.15)
    for c in C:m.put(whoosh(0.5),c-0.08,0.32)
    m.put(recordscratch(),3.5,0.16);m.put(pop(760),3.58,0.12);m.put(bonk(),4.18,0.2);m.put(sadtrombone(),4.4,0.13)
    for k in np.arange(3.6,5.3,0.42):m.put(heartbeat(),k,0.1)
    m.put(pop(760),5.45,0.12);m.put(airhorn(0.8),5.95,0.13);m.put(shimmer(1.2),6.0,0.12)
    m.put(pop(760),7.5,0.12);m.put(slide(300,1100,1.2),7.7,0.08);m.put(ding(1318,0.5),8.9,0.08);m.put(ooh(),9.0,0.18);m.put(clap(),9.5,0.15)
    m.put(pop(760),10.54,0.12);m.put(pop(800),10.9,0.1);m.put(breath(1.8,True),10.9,0.16);m.put(breath(2.6,False),12.7,0.16);m.put(ding(1046,0.6),12.0,0.06)
    m.put(pop(760),13.37,0.12);m.put(chatter(1.1),13.65,0.2)
    m.put(pop(760),14.98,0.12);m.put(slide(1100,500,0.6),15.2,0.08);m.put(vineboom(),16.3,0.36);m.put(ding(1568,0.4),16.6,0.07)
    m.save('w_nerv/sfx.wav')
if w=='bolt':
    T=20.95;m=Mix(T,2202);C=[4.53,7.21,10.08,12.87,16.18,19.32]
    m.put(rainbed(4.6),0,0.2);m.put(rainbed(3.4),12.87,0.2);m.put(rainbed(3.2),16.18,0.12);m.put(rainbed(1.63),19.32,0.2)
    m.put(thunder(),1.2,0.4);m.put(thunder(),3.6,0.35);m.put(zap(),1.2,0.12);m.put(zap(),3.6,0.1)
    for c in C:m.put(whoosh(0.5),c-0.08,0.32)
    m.put(zap(0.4),4.78,0.25);m.put(thunder(),4.78,0.45);m.put(slide(300,1400,1.8),5.15,0.08);m.put(pop(760),5.05,0.12);m.put(ding(1568,0.5),6.95,0.07)
    m.put(pop(760),7.36,0.12);m.put(pop(800),7.75,0.1);m.put(vineboom(),8.51,0.26)
    m.put(pop(760),10.18,0.12)
    for i in range(9):m.put(pop(600+i*60),10.5+i*0.13,0.07)
    m.put(slidewhistle(False,0.6),11.4,0.12);m.put(ding(1318,0.5),11.7,0.07)
    m.put(recordscratch(),12.9,0.15);m.put(pop(760),12.97,0.12);m.put(bonk(),13.1,0.18);m.put(pop(800),13.27,0.12)
    for k in np.arange(13.5,15.4,0.27):m.put(shuffle(),k,0.22)
    m.put(pop(800),14.94,0.12);m.put(ding(1318,0.5),15.1,0.07)
    m.put(zap(0.4),16.38,0.25);m.put(thunder(),16.38,0.42);m.put(zap(0.25),17.78,0.18)
    for k in np.arange(16.6,19.2,0.5):m.put(zap(0.15),k,0.04)
    m.put(bonk(),17.4,0.16);m.put(pop(760),17.45,0.12);m.put(ding(1568,0.5),18.2,0.08)
    m.save('w_bolt/sfx.wav')
if w=='horse':
    T=18.7;m=Mix(T,2203);C=[5.13,7.81,10.34,12.68,15.09,16.98]
    m.put(wind(10.3),0,0.12);m.put(wind(1.72),16.98,0.12)
    hooves(m,0,10.34);hooves(m,12.68,13.28,0.6);hooves(m,14.0,15.09,1.2);hooves(m,15.09,16.98,1.5,0.25);hooves(m,16.98,T)
    for c in C:m.put(whoosh(0.5),c-0.08,0.32)
    m.put(slidewhistle(True,0.6),2.4,0.12)
    m.put(pop(760),5.18,0.12);m.put(slide(300,900,2.0),5.45,0.07);m.put(recordscratch(),6.5,0.15)
    m.put(pop(760),7.91,0.12)
    for k in np.arange(8.0,9.8,0.12):m.put(tick(),k,0.12)
    m.put(ding(1318,0.5),9.85,0.08)
    m.put(crackle(2.4,5),10.34,0.2)
    for k in np.arange(10.7,11.75,0.09):m.put(flip(),k,0.25)
    m.put(sadtrombone(),11.8,0.13)
    m.put(pop(760),12.88,0.12);m.put(boing(),13.3,0.16);m.put(thud(),13.95,0.3)
    m.put(pop(760),15.14,0.12)
    for k in np.arange(15.2,16.05,0.08):m.put(flip(),k,0.2)
    m.put(airhorn(0.8),16.1,0.12)
    m.save('w_horse/sfx.wav')
