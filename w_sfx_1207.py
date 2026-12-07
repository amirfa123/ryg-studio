import sys;sys.path.insert(0,'.')
from sfxlib import *
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def slap():x=tt(0.12);return lp(nz(0.12),2)*env(0.12,0.0008,40)*1.3
def crowd(d):x=tt(d);return lp(nz(d),3)*0.5*(0.7+0.3*np.sin(2*np.pi*1.3*x))*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.3)
def cough():x=tt(0.25);return lp(nz(0.25),4)*env(0.25,0.003,16)*1.1
def ring():x=tt(0.9);return (np.sin(2*np.pi*440*x)+np.sin(2*np.pi*480*x))*0.25*(np.sin(2*np.pi*20*x)>0)*np.minimum(1,(0.9-x)/0.05)
def count(T0,T1,step=0.1,g=0.05,m=None):
    for k in np.arange(T0,T1,step):m.put(tick(),k,g)
w=sys.argv[1]
if w=='city':
    T=19.2;m=Mix(T,7101);C=[3.95,6.8,9.25,12.1,14.4,17.6]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(pop(760),0.3,0.1);m.put(ding(1318,0.5),1.3,0.06)
    m.put(slide(300,1200,0.6),4.0,0.12);count(4.3,5.9,0.08,0.05,m);m.put(airhorn(),5.95,0.13);m.put(ooh(),6.0,0.12)
    for i in range(4):m.put(pop(500+i*120),6.95+i*0.22,0.12)
    m.put(squish(0.5),8.1,0.22);m.put(boing(),8.5,0.1)
    m.put(crowd(2.9),9.25,0.25);m.put(slide(200,900,1.4),9.5,0.1);m.put(pop(800),9.85,0.12);m.put(chaching(),11.2,0.12)
    m.put(pop(700),12.15,0.12);m.put(pop(760),12.55,0.12);m.put(vineboom(),13.1,0.3);m.put(ding(1568,0.6),13.12,0.08);m.put(shimmer(0.7),13.2,0.1)
    m.put(recordscratch(),14.42,0.15);m.put(dundun(),15.3,0.15);m.put(sadtrombone(),16.5,0.13);m.put(pop(760),16.4,0.1)
    m.save('w_city/sfx.wav')
if w=='choke':
    T=18.4;m=Mix(T,7102);C=[2.45,3.62,6.6,8.92,12.42,13.95,15.7,16.7]
    for c in C:m.put(whoosh(0.5),c-0.08,0.28)
    for k in (0.3,0.9,1.5,2.1):m.put(cough(),k,0.1)
    m.put(pop(760),0.6,0.1)
    m.put(bloop(1),2.6,0.12);m.put(recordscratch(),2.95,0.15);m.put(bonk(),3.0,0.14)
    m.put(pop(760),3.7,0.1);m.put(slide(600,900,0.5),4.0,0.08);m.put(sadtrombone(),5.35,0.13);m.put(bonk(),5.4,0.12)
    for k in (6.7,7.55,8.4):m.put(cough(),k,0.22)
    m.put(ding(1318,0.5),6.75,0.06)
    m.put(dundun(),9.0,0.15);m.put(ring(),10.5,0.14);m.put(ring(),11.5,0.12);m.put(pop(760),10.5,0.12)
    for i in range(5):m.put(slap(),12.42+i*0.29,0.3)
    for i in range(3):m.put(thud(),13.95+0.62*i,0.15);m.put(pop(760),14.1,0.1)
    m.put(pop(900),16.05,0.18);m.put(vineboom(),16.1,0.28);m.put(airhorn(),16.25,0.1);m.put(ooh(),16.3,0.1)
    m.save('w_choke/sfx.wav')
if w=='wemby':
    T=float(sys.argv[2]);CC=[float(x) for x in sys.argv[3].split(',')];m=Mix(T,7103)
    for c in CC:m.put(whoosh(0.5),c-0.08,0.3)
    exec(open('w_wemby/sfx_extra.py').read())
    m.save('w_wemby/sfx.wav')
