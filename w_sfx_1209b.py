import sys;sys.path.insert(0,'.')
from sfxlib import *
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def click():x=tt(0.06);return lp(nz(0.06),30)*env(0.06,0.0005,90)
def ring(d=1.0):x=tt(d);return (np.sin(2*np.pi*1400*x)+np.sin(2*np.pi*1750*x))*0.3*(np.sin(2*np.pi*18*x)>0)*np.minimum(1,(d-x)/0.05)
def laser():x=tt(0.4);return np.sin(2*np.pi*(1800-3000*x)*x)*env(0.4,0.002,8)
def glug():x=tt(0.18);return np.sin(2*np.pi*(180+300*x)*x)*env(0.18,0.005,20)
def hum(d,f=60):x=tt(d);return (np.sin(2*np.pi*f*x)+0.4*np.sin(2*np.pi*2*f*x))*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.1)*0.5
w=sys.argv[1]
if w=='faint':
    T=16.1;m=Mix(T,9111);C=[3.0,5.1,7.8,11.65,14.4]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(dundun(),0.15,0.12);m.put(slidewhistle(False),0.6,0.1);m.put(thud(),1.15,0.35);m.put(recordscratch(),1.4,0.12)
    for k in np.arange(3.15,4.1,0.12):m.put(pop(300+int(k*40)%200),k,0.07)
    m.put(stretch(0.4),4.15,0.08);m.put(bonk(),4.85,0.14);m.put(sadtrombone(),4.95,0.1)
    m.put(pop(650),5.3,0.12);m.put(slide(400,900,0.3),5.8,0.06);m.put(ding(1318,0.5),6.35,0.07);m.put(pop(800),6.4,0.1)
    m.put(pop(600),8.0,0.12);m.put(slide(300,800,0.6),8.2,0.07);m.put(ding(1046,0.5),8.8,0.07);m.put(pop(900),9.1,0.08)
    m.put(slide(500,300,0.4),10.0,0.06);m.put(boing(),10.3,0.1);m.put(ding(1568,0.6),10.9,0.06)
    for k in np.arange(11.7,12.9,0.1):m.put(tick(),k,0.03)
    m.put(vineboom(),12.95,0.26);m.put(ring(0.9),13.3,0.06);m.put(airhorn(),13.9,0.08)
    m.put(shimmer(0.8),14.5,0.06)
    m.save('w_faint/sfx.wav')
if w=='flash':
    T=17.4;m=Mix(T,9112);C=[4.15,5.5,9.4,11.3,15.7]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(wind(4.0),0,0.06);m.put(click(),1.0,0.25);m.put(shimmer(0.8),1.1,0.07)
    for i in range(10):m.put(click(),1.9+i*0.09,0.14)
    m.put(ooh(),2.2,0.08)
    m.put(bruhnote(),4.25,0.14);m.put(sadtrombone(),4.5,0.1)
    m.put(slide(200,900,2.0),5.7,0.06);m.put(pop(600),5.9,0.1);m.put(vineboom(),8.0,0.26);m.put(ding(1318,0.5),8.5,0.06)
    m.put(slidewhistle(False),9.6,0.1);m.put(pop(500),10.2,0.08)
    m.put(laser(),11.5,0.14);m.put(hum(1.5,80),11.5,0.07);m.put(dundun(),13.3,0.13);m.put(ding(1568,0.6),13.6,0.07);m.put(ding(1568,0.6),15.0,0.07);m.put(airhorn(),14.6,0.07)
    m.put(shimmer(0.8),15.8,0.06)
    m.save('w_flash/sfx.wav')
if w=='starve':
    T=16.35;m=Mix(T,9113);C=[3.9,6.7,9.6,12.4,14.75]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(growl(1.2),1.0,0.1);m.put(recordscratch(),1.0,0.1);m.put(pop(700),0.3,0.08)
    m.put(slide(900,200,2.0),4.2,0.07);m.put(sadtrombone(),5.8,0.1);m.put(pop(650),4.4,0.1)
    m.put(poof(),7.0,0.1);m.put(pop(600),7.3,0.08);m.put(dundun(),8.85,0.13);m.put(pop(500),8.7,0.08)
    m.put(glug(),9.9,0.12);m.put(glug(),10.15,0.12);m.put(glug(),10.4,0.12)
    for k in np.arange(10.0,12.0,0.08):m.put(tick(),k,0.025)
    m.put(chaching(),12.0,0.08)
    m.put(vineboom(),13.3,0.26);m.put(bonk(),12.75,0.1);m.put(airhorn(),14.2,0.07)
    m.put(shimmer(0.8),14.85,0.06)
    m.save('w_starve/sfx.wav')
