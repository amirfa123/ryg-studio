import sys;sys.path.insert(0,'.')
from sfxlib import *
def water(d):x=tt(d);return lp(nz(d),6)*(0.7+0.3*np.sin(2*np.pi*1.3*x))*np.minimum(1,x/0.15)*np.minimum(1,(d-x)/0.2)*0.8
def splashy(d):x=tt(d);return lp(nz(d),3)*(0.5+0.5*np.abs(np.sin(2*np.pi*4.5*x)))*np.minimum(1,x/0.05)*np.minimum(1,(d-x)/0.2)
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def beep():x=tt(0.14);return np.sign(np.sin(2*np.pi*3100*x))*0.3*np.minimum(1,x/0.005)*np.minimum(1,(0.14-x)/0.01)
def crackle(d,seed=3):
    r=np.random.RandomState(seed);x=tt(d);y=lp(nz(d),20)*0.5
    for k in range(int(d*14)):
        i=r.randint(0,len(x)-800);y[i:i+800]+=lp(r.randn(800),3)*np.exp(-np.arange(800)/120)*r.uniform(0.4,1.2)
    return y*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.3)
def hiss(d):x=tt(d);return nz(d)*0.4*np.minimum(1,x/0.05)*np.exp(-2.5*x)
def flip():return lp(nz(0.08),6)*env(0.08,0.002,40)*0.8
def shuffle():return lp(nz(0.18),8)*env(0.18,0.02,14)*0.8
def siren(d):x=tt(d);f=760+260*np.sin(2*np.pi*0.9*x);ph=2*np.pi*np.cumsum(f)/SR;return lp(np.sign(np.sin(ph))*0.3+np.sin(ph)*0.3,4)*np.minimum(1,x/0.4)*np.minimum(1,(d-x)/0.3)
def rumble(d):x=tt(d);return lp(nz(d),220)*6*np.minimum(1,x/0.4)*np.minimum(1,(d-x)/0.4)
def boom():x=tt(1.6);return (lp(nz(1.6),60)*5+np.sin(2*np.pi*np.cumsum(55*np.exp(-x*2)+28)/SR))*env(1.6,0.004,2.6)
def crowd(d):x=tt(d);return lp(nz(d),30)*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.3)*1.2
w=sys.argv[1]
if w=='shark':
    T=19.25;m=Mix(T,2101);C=[3.12,7.18,9.75,11.98,15.38,17.62]
    m.put(water(T),0,0.08);m.put(pop(700),0.2,0.15);m.put(sting(),1.6,0.2)
    for c in C:m.put(whoosh(0.5),c-0.08,0.45)
    m.put(recordscratch(),3.12,0.16);m.put(pop(760),4.0,0.12);m.put(slide(300,1200,2.2),4.1,0.08);m.put(whoosh(0.7),5.55,0.5);m.put(water(1.0),5.6,0.2)
    m.put(pop(760),7.55,0.12);m.put(water(2.2),7.5,0.12);m.put(ding(1318,0.5),8.3,0.08);m.put(vineboom(),8.55,0.26)
    m.put(splashy(2.1),9.8,0.2);m.put(pop(760),10.05,0.12);m.put(sadtrombone(),10.65,0.13)
    m.put(pop(760),12.03,0.12);m.put(shimmer(0.8),12.6,0.1);m.put(pop(800),13.18,0.12)
    m.put(pop(760),15.43,0.12);m.put(whoosh(0.4),15.75,0.35);m.put(bonk(),16.1,0.2);m.put(thud(),16.1,0.5);m.put(ding(1568,0.4),16.9,0.07)
    m.save('w_shark/sfx.wav')
if w=='fire':
    T=17.85;m=Mix(T,2102);C=[1.98,3.36,5.15,7.08,9.25,11.35,14.25,16.0]
    m.put(crackle(11.35),0,0.16);m.put(crackle(1.85,5),16.0,0.16)
    k=0.0
    while k<11.3:m.put(beep(),k,0.035);k+=1/3
    k=16.0
    while k<T-0.15:m.put(beep(),k,0.035);k+=1/3
    for c in C:m.put(whoosh(0.5),c-0.08,0.45)
    m.put(recordscratch(),2.0,0.15);m.put(pop(760),2.33,0.12);m.put(sadtrombone(),2.7,0.12)
    m.put(pop(760),3.46,0.12);k=3.5
    while k<5.1:m.put(tick(),k,0.2);k+=0.25
    m.put(pop(800),3.96,0.12)
    m.put(pop(760),5.2,0.12);m.put(pop(800),5.75,0.12)
    for i in range(4):m.put(shuffle(),5.35+i*0.45,0.25)
    m.put(pop(760),7.13,0.12);m.put(thud(),8.3,0.12);m.put(ding(1318,0.5),8.45,0.07)
    m.put(hiss(1.0),9.3,0.2);m.put(vineboom(),9.4,0.26);m.put(pop(760),10.15,0.12);m.put(slide(400,1100,0.6),10.35,0.1);m.put(ding(1568,0.5),11.0,0.08)
    m.put(pop(760),11.4,0.12);m.put(thud(),12.85,0.35);m.put(siren(3.6),12.3,0.07)
    for i in range(6):m.put(shuffle(),13.0+i*0.22,0.2)
    m.put(pop(760),14.4,0.12);m.put(ding(1318,0.5),14.75,0.08)
    m.save('w_fire/sfx.wav')
if w=='volc':
    T=19.85;m=Mix(T,2103);C=[4.03,7.25,9.33,11.33,13.55,18.3]
    m.put(rumble(4.0),0,0.22);m.put(boom(),1.15,0.5);m.put(whoosh(0.6),2.2,0.3);m.put(rumble(1.55),18.3,0.22)
    for c in C:m.put(whoosh(0.5),c-0.08,0.45)
    r=np.random.RandomState(4)
    for i in range(22):m.put(pop(500+r.randint(0,700)),4.35+i*0.105,0.06)
    m.put(pop(760),4.28,0.12);m.put(vineboom(),6.6,0.26)
    m.put(wind(2.1),7.25,0.18);m.put(pop(760),7.75,0.12);m.put(bruhnote(),8.35,0.15)
    for i in range(5):m.put(flip(),9.65+i*0.22,0.35)
    m.put(sadtrombone(),10.5,0.13);m.put(pop(760),9.5,0.12);m.put(pop(800),9.95,0.1)
    m.put(wind(2.2),11.33,0.16);m.put(pop(760),11.48,0.12);m.put(slide(900,300,1.0),11.9,0.08);m.put(chatter(1.0),12.5,0.22);m.put(pop(800),12.35,0.1)
    m.put(wind(4.7),13.55,0.14);m.put(pop(760),13.75,0.12);m.put(recordscratch(),14.12,0.15);m.put(ding(1318,0.5),14.85,0.08);m.put(ding(1568,0.5),16.35,0.08)
    m.save('w_volc/sfx.wav')
