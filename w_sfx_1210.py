import sys;sys.path.insert(0,'.')
from sfxlib import *
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def click():x=tt(0.06);return lp(nz(0.06),30)*env(0.06,0.0005,90)
def ring(d=1.0):x=tt(d);return (np.sin(2*np.pi*1400*x)+np.sin(2*np.pi*1750*x))*0.3*(np.sin(2*np.pi*18*x)>0)*np.minimum(1,(d-x)/0.05)
def glug():x=tt(0.18);return np.sin(2*np.pi*(180+300*x)*x)*env(0.18,0.005,20)
def drip():x=tt(0.12);return np.sin(2*np.pi*(900-2500*x)*x)*env(0.12,0.002,30)
def laser():x=tt(0.4);return np.sin(2*np.pi*(1800-3000*x)*x)*env(0.4,0.002,8)
def hum(d,f=60):x=tt(d);return (np.sin(2*np.pi*f*x)+0.4*np.sin(2*np.pi*2*f*x))*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.1)*0.5
def siren(d=1.2):x=tt(d);f=700+250*np.sin(2*np.pi*2.5*x);return np.sin(2*np.pi*np.cumsum(f)/SR)*0.35*np.minimum(1,(d-x)/0.1)
w=sys.argv[1]
if w=='nose':
    T=20.25;m=Mix(T,10101);C=[2.45,5.5,8.3,12.25,15.45,18.6]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    for k in [0.6,1.3,2.0]:m.put(drip(),k,0.14)
    m.put(pop(700),0.9,0.1);m.put(recordscratch(),2.55,0.12);m.put(slide(500,250,0.5),2.6,0.06)
    m.put(pop(600),3.5,0.1);m.put(glug(),4.2,0.14);m.put(glug(),4.45,0.14);m.put(sadtrombone(),4.95,0.11)
    m.put(pop(650),5.65,0.1);m.put(slide(400,800,0.4),5.9,0.06);m.put(ding(1318,0.5),7.5,0.07)
    m.put(pop(600),8.4,0.1);m.put(honk(),8.65,0.12);m.put(squish(0.3),9.1,0.08);m.put(pop(900),9.3,0.07)
    for k in [11.3,11.9]:m.put(wind(0.5),k,0.08)
    for k in np.arange(12.6,15.3,0.15):m.put(tick(),k,0.03)
    m.put(ding(1568,0.6),15.3,0.06);m.put(dundun(),14.85,0.1)
    m.put(bonk(),15.95,0.12);m.put(bonk(),16.25,0.12);m.put(vineboom(),17.3,0.24);m.put(pop(700),17.7,0.08)
    m.put(thud(),17.5,0.1);m.put(shimmer(0.8),18.7,0.06)
    m.save('w_nose/sfx.wav')
if w=='dune':
    T=18.05;m=Mix(T,10102);C=[3.55,8.2,12.3,14.25,16.4]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(wind(3.5),0,0.07);m.put(pop(700),1.3,0.1);m.put(dundun(),0.2,0.1)
    m.put(slide(300,1200,1.1),3.7,0.07);m.put(pop(600),3.7,0.08)
    for k in np.arange(4.4,8.0,0.45):m.put(drip(),k,0.1)
    m.put(pop(650),5.0,0.1)
    for k in [5.3,5.6,5.9,6.3]:m.put(glug(),k,0.12)
    m.put(chaching(),6.0,0.07);m.put(ding(1318,0.5),6.0,0.05)
    m.put(slide(900,300,1.8),8.6,0.07);m.put(pop(600),8.35,0.08);m.put(siren(1.2),11.2,0.09);m.put(vineboom(),11.2,0.22)
    for k in np.arange(12.4,14.2,0.4):m.put(thud(),k,0.05)
    m.put(bonk(),12.8,0.11);m.put(bruhnote(),13.5,0.12)
    for k in np.arange(14.45,15.6,0.1):m.put(tick(),k,0.03)
    m.put(sadtrombone(),15.1,0.1);m.put(shimmer(0.8),16.5,0.06)
    m.save('w_dune/sfx.wav')
if w=='tard':
    T=19.65;m=Mix(T,10103);C=[3.3,6.05,9.2,12.5,16.1,18.05]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(wind(3.2),0,0.05);m.put(pop(700),1.2,0.1);m.put(bloop(),1.9,0.08)
    m.put(shimmer(0.7),3.35,0.07);m.put(ooh(),3.9,0.09);m.put(pop(800),4.45,0.09);m.put(ding(1318,0.5),4.6,0.05)
    m.put(slidewhistle(False),6.7,0.1);m.put(poof(),7.5,0.08);m.put(vineboom(),8.4,0.24)
    m.put(click(),9.65,0.25);m.put(laser(),9.95,0.13);m.put(hum(2.4,80),9.95,0.07);m.put(dundun(),10.25,0.12);m.put(pop(600),10.2,0.08)
    m.put(slide(600,1300,0.5),12.7,0.05);m.put(pop(650),12.8,0.08);m.put(ding(1568,0.6),13.9,0.06)
    for k in np.arange(16.2,17.8,0.08):m.put(tick(),k,0.025)
    m.put(airhorn(),17.85,0.08);m.put(shimmer(0.8),18.15,0.06)
    m.save('w_tard/sfx.wav')
