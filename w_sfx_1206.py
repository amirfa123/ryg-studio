import sys;sys.path.insert(0,'.')
from sfxlib import *
def thud():x=tt(0.4);return (lp(nz(0.4),6)*1.2+np.sin(2*np.pi*70*x))*env(0.4,0.001,14)
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def heartbeat():x=tt(0.5);return np.sin(2*np.pi*55*x)*(np.exp(-x*30)+0.7*np.exp(-np.maximum(0,x-0.18)*30)*(x>0.18))
def step():x=tt(0.08);return lp(nz(0.08),4)*np.exp(-x*50)
def sandstep():x=tt(0.1);return lp(nz(0.1),2)*np.exp(-x*35)*0.7
def splash(d=0.35):x=tt(d);return lp(nz(d),3)*np.exp(-x*9)*np.minimum(1,x/0.005)
def pourn(d):x=tt(d);return lp(nz(d),2)*(0.7+0.3*np.sin(2*np.pi*9*x))*np.minimum(1,x/0.05)*np.minimum(1,(d-x)/0.08)*0.6
def lap(d):x=tt(d);return lp(nz(d),30)*(0.5+0.5*np.sin(2*np.pi*0.6*x))*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.3)
def breath(d,inh=True):x=tt(d);e=np.sin(np.pi*x/d);return lp(nz(d),3 if inh else 2)*e*0.6
def creak(d=0.45):x=tt(d);f=260+80*np.sin(2*np.pi*3*x);return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.12*np.sin(np.pi*x/d)
def chirp(f=2600):x=tt(0.09);return np.sin(2*np.pi*np.cumsum(np.linspace(f,f*1.35,len(x)))/SR)*np.sin(np.pi*x/0.09)*0.5
def zap(d=0.45):x=tt(d);return (np.sign(np.sin(2*np.pi*90*x))*0.4+nz(d)*0.5)*np.exp(-x*5)*(0.6+0.4*np.sign(np.sin(2*np.pi*23*x)))
def buzzer(d=0.4):x=tt(d);return np.sign(np.sin(2*np.pi*140*x))*0.35*np.minimum(1,(d-x)/0.05)
def pew(f=1800):x=tt(0.18);return np.sin(2*np.pi*np.cumsum(np.linspace(f,f*0.35,len(x)))/SR)*np.exp(-x*12)*0.5
def hiss(d):x=tt(d);return hp(nz(d),0.5)*0.25*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.1) if 'hp' in globals() else lp(nz(d),1)*0.2*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.1)
def crowd(d):x=tt(d);return lp(nz(d),12)*0.8*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.3)
def kickthump():x=tt(0.25);return (np.sin(2*np.pi*120*x*np.exp(-x*6))*1.2+lp(nz(0.25),3))*env(0.25,0.001,22)
def rain(d):x=tt(d);return lp(nz(d),2)*0.35*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.3)
def clank():x=tt(0.6);return (np.sin(2*np.pi*620*x)+0.6*np.sin(2*np.pi*1460*x)+0.3*np.sin(2*np.pi*2290*x))*env(0.6,0.001,7)*0.6
def whistle(d=0.6):x=tt(d);return np.sin(2*np.pi*(2900+120*np.sign(np.sin(2*np.pi*28*x)))*x)*0.4*np.minimum(1,x/0.02)*np.minimum(1,(d-x)/0.05)
w=sys.argv[1]
if w=='splash':
    T=19.6;m=Mix(T,3401);C=[4.75,7.1,10.45,12.0,16.0,17.9]
    for k in (0.4,0.9,1.3,18.3,18.8,19.2):m.put(chirp(2500),k,0.07)
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(creak(),1.55,0.25);m.put(pourn(1.0),1.85,0.28);m.put(splash(0.6),2.15,0.42);m.put(vineboom(),2.2,0.3)
    m.put(teeth(1.2),3.15,0.18)
    for k in np.arange(2.9,4.7,0.45):m.put(bloop(),k,0.04)
    m.put(shimmer(1.0),4.85,0.1);m.put(pop(760),4.85,0.1);m.put(poof(),5.9,0.3);m.put(sadtrombone(),6.45,0.14);m.put(thud(),6.5,0.18)
    m.put(pop(760),7.3,0.1);m.put(breath(0.55,True),7.68,0.5);m.put(dundun(),7.75,0.15)
    k=8.6;i=0
    while k<10.4:m.put(breath(0.2,i%2==0),k,0.32);k+=0.24;i+=1
    m.put(pop(800),8.55,0.12);m.put(pop(760),8.7,0.1)
    m.put(pop(760),10.5,0.12)
    for k in np.arange(10.55,11.95,0.5):m.put(heartbeat(),k,0.2)
    m.put(wind(4.0),12.0,0.14);m.put(pop(760),12.05,0.12);m.put(thud(),13.65,0.2);m.put(pop(800),13.65,0.1)
    for k in np.arange(13.95,14.6,0.17):m.put(step(),k,0.2)
    m.put(pop(760),14.65,0.12)
    for k in np.arange(14.8,15.95,0.22):m.put(bloop(1.3),k,0.07)
    m.put(pop(760),16.05,0.12);m.put(pop(800),16.2,0.1)
    for k in np.arange(16.1,17.7,0.27):m.put(tick(),k,0.1)
    m.put(slidewhistle(False,0.7),16.95,0.12);m.put(ding(1318,0.6),17.65,0.08)
    m.save('w_splash/sfx.wav')
if w=='jelly':
    T=17.6;m=Mix(T,3402);C=[5.3,6.5,10.15,12.1,14.0,15.95]
    m.put(lap(5.4),0,0.22);m.put(lap(1.7),15.9,0.22);m.put(lap(T),0,0.07)
    for k in (0.5,1.0,16.4,16.9):m.put(chirp(2300),k,0.06)
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    m.put(bloop(0.8),1.2,0.08);m.put(bloop(0.8),1.9,0.08)
    m.put(zap(),2.58,0.35);m.put(vineboom(),2.62,0.3);m.put(splash(0.4),2.7,0.18);m.put(splash(0.3),3.05,0.15)
    m.put(recordscratch(),5.32,0.15);m.put(pop(760),5.4,0.1);m.put(bonk(),5.75,0.16)
    for k in np.arange(6.55,7.5,0.21):m.put(sandstep(),k,0.22)
    m.put(pourn(0.7),7.8,0.25);m.put(buzzer(0.4),8.4,0.12);m.put(pop(760),8.75,0.12)
    for i,k in enumerate(np.arange(8.95,9.9,0.16)):m.put(pew(1700+i*120),k,0.12)
    m.put(pop(760),10.2,0.12)
    for k in np.arange(10.2,11.0,0.16):m.put(splash(0.15),k,0.14)
    m.put(pop(760),11.0,0.12);m.put(pourn(0.9),11.15,0.25);m.put(ding(1318,0.5),11.35,0.07)
    m.put(pop(760),12.15,0.12);m.put(pop(800),12.2,0.1);m.put(squish(0.4),12.9,0.25);m.put(slidewhistle(True,0.6),13.45,0.13)
    m.put(pop(760),14.05,0.12);m.put(splash(0.3),14.05,0.12);m.put(pop(800),14.1,0.1);m.put(pop(760),14.3,0.1);m.put(pop(800),14.6,0.1);m.put(shimmer(0.9),14.85,0.08)
    m.save('w_jelly/sfx.wav')
if w=='kick':
    T=18.75;m=Mix(T,3403);import json;C=json.load(open('w_kick/cuts.json'))
    m.put(rain(T),0,0.16);m.put(crowd(T),0,0.07)
    for c in C:m.put(whoosh(0.5),c-0.08,0.3)
    for k,(nm,g) in json.load(open('w_kick/ev.json')).items():
        k=float(k)
        if nm=='kick':m.put(kickthump(),k,0.4)
        elif nm=='clank':m.put(clank(),k,0.22)
        elif nm=='crowdooh':m.put(ooh(),k,g)
        elif nm=='pop':m.put(pop(760),k,0.12)
        elif nm=='ding':m.put(ding(1318,0.5),k,0.07)
        elif nm=='step':m.put(step(),k,0.2)
        elif nm=='slip':m.put(slide(700,200,0.5),k,0.12)
        elif nm=='thud':m.put(thud(),k,0.25)
        elif nm=='whistle':m.put(whistle(),k,0.08)
        elif nm=='windgust':m.put(wind(1.6),k,0.25)
        elif nm=='vineboom':m.put(vineboom(),k,0.3)
        elif nm=='sadtrombone':m.put(sadtrombone(),k,0.14)
        elif nm=='recordscratch':m.put(recordscratch(),k,0.15)
        elif nm=='boing':m.put(boing(),k,0.13)
        elif nm=='squish':m.put(squish(0.4),k,0.22)
        elif nm=='splash':m.put(splash(0.3),k,0.15)
    m.save('w_kick/sfx.wav')
