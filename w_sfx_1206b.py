import sys;sys.path.insert(0,'.')
from sfxlib import *
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def buzz(d,f=520):x=tt(d);ff=f+40*np.sin(2*np.pi*7*x);return np.sign(np.sin(2*np.pi*np.cumsum(ff)/SR))*0.12*np.minimum(1,x/0.08)*np.minimum(1,(d-x)/0.12)*(0.7+0.3*np.sin(2*np.pi*3*x))
def slap():x=tt(0.12);return lp(nz(0.12),2)*env(0.12,0.0008,40)*1.3
def slurp(d=0.6):x=tt(d);return lp(nz(d),8)*(0.5+0.5*np.sin(2*np.pi*14*x))*np.sin(np.pi*x/d)*1.2
def spray(d):x=tt(d);return nz(d)*0.25*np.minimum(1,x/0.03)*np.minimum(1,(d-x)/0.05)
def phonedin():return ding(1568,0.35)+np.pad(ding(2093,0.35),(int(0.09*SR),0))[:int(0.35*SR)]
def tap():x=tt(0.04);return np.sin(2*np.pi*1500*x)*env(0.04,0.0005,150)*0.5
def ring():x=tt(0.9);return (np.sin(2*np.pi*440*x)+np.sin(2*np.pi*480*x))*0.25*(np.sin(2*np.pi*20*x)>0)*np.minimum(1,(0.9-x)/0.05)
def typing(d):
    out=np.zeros(int(SR*d))
    for k in np.arange(0,d-0.05,0.07):
        s=int(k*SR);c=tap();out[s:s+len(c)]+=c[:len(out)-s]
    return out
def rumble(d):x=tt(d);return lp(nz(d),60)*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.3)*2
def zzt(d=0.5):x=tt(d);return (np.sign(np.sin(2*np.pi*110*x))*0.4+nz(d)*0.4)*np.exp(-x*4)*(0.5+0.5*np.sign(np.sin(2*np.pi*31*x)))
def spin(d):x=tt(d);return np.sin(2*np.pi*np.cumsum(600+300*np.sin(2*np.pi*9*x))/SR)*0.25*np.minimum(1,x/0.05)*np.minimum(1,(d-x)/0.1)
w=sys.argv[1]
if w=='mosq':
    T=18.25;m=Mix(T,3501);C=[5.2,7.62,11.98,14.25,16.55]
    m.put(buzz(5.2),0,0.22);m.put(buzz(1.7,600),16.55,0.22)
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(slap(),1.9,0.3);m.put(slap(),3.1,0.32);m.put(bonk(),3.15,0.14);m.put(slap(),4.3,0.28)
    m.put(pop(760),5.3,0.12);m.put(buzz(0.9,700),5.4,0.15);m.put(slurp(0.9),5.9,0.3);m.put(bloop(0.7),6.9,0.1)
    m.put(buzz(4.3,480),7.65,0.18);m.put(buzz(3.0,560),8.6,0.16);m.put(buzz(2.0,650),9.6,0.14)
    for k in np.arange(7.9,11.0,0.12):m.put(tick(),k,0.06)
    m.put(vineboom(),11.05,0.3);m.put(airhorn(),11.15,0.12);m.put(pop(800),11.1,0.12)
    m.put(pop(760),12.05,0.12);m.put(thud(),12.4,0.12)
    for i,k in enumerate((12.3,12.55,12.8)):m.put(pop(500+i*120),k,0.1)
    m.put(squish(0.4),13.3,0.2)
    m.put(spray(1.6),14.5,0.22);m.put(pop(760),14.3,0.12);m.put(bonk(),15.05,0.15);m.put(boing(),15.65,0.12);m.put(pop(800),15.25,0.12)
    m.put(slap(),17.3,0.25)
    m.save('w_mosq/sfx.wav')
if w=='scam':
    T=20.95;m=Mix(T,3502);C=[3.0,7.05,10.2,13.52,15.88,19.3]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(phonedin(),0.9,0.15);m.put(pop(760),0.3,0.1)
    m.put(pop(760),3.1,0.1);m.put(tap(),4.3,0.3);m.put(tap(),4.45,0.3);m.put(chaching(),4.5,0.14)
    for k in np.arange(4.6,5.6,0.14):m.put(whoosh(0.2),k,0.12)
    m.put(sadtrombone(),5.0,0.14);m.put(vineboom(),5.9,0.3);m.put(thud(),5.92,0.15)
    m.put(recordscratch(),7.05,0.15);m.put(pop(760),8.1,0.12);m.put(tap(),8.6,0.3);m.put(thud(),8.65,0.12);m.put(pop(700),9.0,0.1)
    m.put(ring(),10.3,0.16);m.put(ring(),11.4,0.14);m.put(pop(760),10.25,0.12);m.put(shimmer(0.8),11.7,0.12);m.put(ding(1318,0.5),12.4,0.08)
    m.put(pop(760),13.57,0.12);m.put(typing(1.6),13.9,0.25);m.put(ding(1568,0.5),15.45,0.09);m.put(pop(800),15.45,0.1)
    m.put(pop(760),15.95,0.12);m.put(pop(760),17.5,0.1);m.put(typing(1.2),17.7,0.2);m.put(ding(1046.5,0.6),19.0,0.08)
    m.put(phonedin(),20.6,0.12)
    m.save('w_scam/sfx.wav')
if w=='core':
    T=17.5;m=Mix(T,3503);C=[2.9,4.85,7.3,8.45,11.25,12.9,15.84]
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(rumble(2.9),0,0.12);m.put(rumble(1.7),15.84,0.12);m.put(pop(760),1.2,0.08)
    m.put(rumble(1.9),2.9,0.15);m.put(slide(900,200,1.2),3.4,0.12);m.put(poof(),4.1,0.2)
    m.put(shimmer(0.6),4.9,0.1);m.put(zzt(),6.05,0.3);m.put(vineboom(),6.15,0.3);m.put(sadtrombone(),6.5,0.12)
    m.put(spin(1.1),7.35,0.25);m.put(boing(),7.6,0.1);m.put(recordscratch(),7.32,0.12)
    m.put(wind(2.8),8.5,0.28)
    for k in np.arange(8.9,11.0,0.5):m.put(whoosh(0.35),k,0.2)
    m.put(thud(),11.3,0.15);m.put(pop(760),11.7,0.12)
    m.put(ding(1318,0.6),12.95,0.08);m.put(boing(),13.1,0.14);m.put(thud(),13.65,0.15);m.put(pop(800),13.8,0.12);m.put(shimmer(0.8),14.2,0.1)
    m.save('w_core/sfx.wav')
