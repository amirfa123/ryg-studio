import sys,re,json;sys.path.insert(0,'..')
from sfxlib import *
def tick():x=tt(0.05);return np.sin(2*np.pi*2000*x)*env(0.05,0.0005,120)*0.6
def thud():x=tt(0.4);return np.sin(2*np.pi*np.cumsum(90*np.exp(-x*6)+40)/SR)*env(0.4,0.002,9)*1.2+lp(nz(0.4),25)*env(0.4,0.002,20)
def crack():return lp(nz(0.25),2)*env(0.25,0.0005,30)*1.2+lp(nz(0.25),4)*env(0.25,0.001,12)*0.5
def splashS():return lp(nz(0.7),6)*env(0.7,0.01,5)*1.0
def glitch(d=0.4):x=tt(d);return np.sign(np.sin(2*np.pi*(200+800*(np.floor(x*30)%3))*x))*0.25*np.sin(np.pi*x/d)
def gasp():x=tt(0.5);return lp(nz(0.5),15)*np.sin(np.pi*x/0.5)*0.9
def beep():x=tt(0.15);return np.sin(2*np.pi*1000*x)*np.minimum(1,(0.15-x)/0.01)*0.5
def flat(d=1.0):x=tt(d);return np.sin(2*np.pi*1000*x)*np.minimum(1,(d-x)/0.05)*0.4
def fire(d=1.0):x=tt(d);return lp(nz(d),8)*(0.6+0.4*np.sin(2*np.pi*11*x))*np.sin(np.pi*x/d)*0.8
def bubbles(d=1.0):
    o=np.zeros(int(SR*d))
    for i in range(int(d*8)):
        b=bloop(1.4+0.4*np.random.rand())*0.5;s=int(np.random.rand()*(len(o)-len(b)));o[s:s+len(b)]+=b
    return o
def gong():x=tt(1.6);return (np.sin(2*np.pi*110*x)+0.5*np.sin(2*np.pi*163*x)+0.3*np.sin(2*np.pi*247*x))*env(1.6,0.003,2.5)*0.5
J=json.load(open('timing.json'));S=J['starts']
m=Mix(J['end']+0.5,71)
def P(c,t,snd,gn):m.put(snd,S[c]+t,gn)
def slam(c):P(c,0.0,whoosh(0.5),0.45);P(c,0.08,thud(),0.45);P(c,0.15,sting(),0.3);P(c,0.95,whoosh(0.4),0.35);P(c,1.0,pop(700),0.3)
# automatic cut whoosh+pop at every shot boundary
for c in range(8):
    src=open(f'c{c}.js').read();ends=[float(x) for x in re.findall(r'^\s*\[([0-9.]+),\(t,a,b\)',src,flags=re.M)]
    for e in ends[:-0 or None]:
        if c>0 and e<1.1: continue
        P(c,e-0.06,whoosh(0.3),0.3);P(c,e,pop(800+int(e*37)%400),0.16)
for c in range(1,8): slam(c)

def rumble(d=1.0):x=tt(d);return lp(nz(d),60)*np.minimum(1,x/0.1)*np.minimum(1,(d-x)/0.2)*2.2
def creak(d=0.8):x=tt(d);return np.sin(2*np.pi*np.cumsum(120+60*np.sin(2*np.pi*3*x))/SR)*np.sin(np.pi*x/d)*0.4*(0.5+0.5*np.sign(np.sin(2*np.pi*35*x)))
def jet(d=1.5):x=tt(d);return lp(nz(d),12)*np.sin(np.pi*x/d)*1.1
def heartbeat(n=4,gap=0.5):
    o=np.zeros(int(SR*(n*gap+0.3)))
    for i in range(n):
        for dt in (0,0.14):
            b=thud()*0.6;s=int((i*gap+dt)*SR);o[s:s+len(b)]+=b[:len(o)-s]
    return o
def heartbeat_(*a,**k):return heartbeat(*a,**k)

def crowd(d=2.0):x=tt(d);n=lp(nz(d),5)*0.6+lp(nz(d),12)*0.4;return n*np.minimum(1,x/0.3)*np.minimum(1,(d-x)/0.5)*(0.8+0.2*np.sin(2*np.pi*1.3*x))*1.2
def steps(c,a,b,dt=0.22,gn=0.18):
    t=a
    while t<b:P(c,t,thud(),gn);t+=dt
def ticks(c,a,b,dt=0.1,gn=0.12):
    t=a
    while t<b:P(c,t,tick(),gn);t+=dt
def zip_(c,t,gn=0.4):P(c,t,whoosh(0.25),gn)

def scream(d=1.2):x=tt(d);f=700+150*np.sin(2*np.pi*6*x);return (np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.25+lp(nz(d),3)*0.6)*np.minimum(1,x/0.05)*np.minimum(1,(d-x)/0.3)*0.7
def flushS():
    x=tt(1.4);o=lp(nz(1.4),4)*np.sin(np.pi*x/1.4)*(0.7+0.3*np.sin(2*np.pi*5*x))*1.1;b=bubbles(1.0);o[:len(b)]+=b[:len(o)]*0.6;return o
def click():x=tt(0.06);return lp(nz(0.06),1)*env(0.06,0.0005,80)*1.2
def powerdown(d=1.0):return slide(1400,80,d)*1.6
def drumroll(d=2.0):
    o=np.zeros(int(SR*d));t=0
    while t<d-0.1:
        b=thud()*0.35*(0.5+t/d);s=int(t*SR);o[s:s+len(b)]+=b[:len(o)-s];t+=0.06
    return o
def boil(d=1.5):return fire(d)*0.6
# crowd beds
for c,a,b,g in [(0,7.7,9.1,0.25),(1,32.0,33.6,0.2),(2,2.0,8.8,0.2),(2,29.8,31.5,0.25),(3,21.7,24.2,0.2),(4,11.3,13.3,0.3),(7,4.5,6.4,0.2)]:P(c,a,crowd(b-a),g)
# C0 intro
P(0,0.1,shimmer(),0.25);P(0,0.9,vineboom(),0.3);ticks(0,2.4,3.6,0.08,0.08);P(0,3.6,ding(),0.22);P(0,5.2,recordscratch(),0.25)
P(0,6.5,boing(),0.3);P(0,7.75,scream(1.2),0.25);P(0,9.25,flushS(),0.3);P(0,10.75,click(),0.4);P(0,10.9,boil(0.7),0.25);steps(0,11.65,13.4,0.16,0.14)
P(0,13.6,squish(0.9),0.35);P(0,16.6,bruhnote(),0.3);P(0,18.5,powerdown(0.8),0.3);P(0,18.5,vineboom(),0.3);P(0,19.85,dundun(),0.25)
for i in range(6):P(0,20.0+i*0.25,pop(600+i*120),0.25)
# C1 jump
for x in (5.95,6.53,7.25):P(1,x,beep(),0.3)
P(1,7.89,airhorn(0.7),0.25);P(1,7.95,boing(),0.3);P(1,8.2,whoosh(1.0),0.3);P(1,10.0,thud(),0.3);P(1,11.6,vineboom(),0.3);P(1,12.55,rumble(1.4),0.3);ticks(1,13.4,15.2,0.08,0.08)
P(1,16.9,bonk(),0.35);P(1,17.0,slidewhistle(False),0.2);P(1,19.4,whoosh(0.6),0.3);P(1,21.8,shimmer(),0.3);P(1,22.9,pop(1400),0.25);P(1,24.5,thud(),0.4);P(1,26.5,recordscratch(),0.25);P(1,26.55,thud(),0.35)
P(1,28.25,thud(),0.5);P(1,28.3,bonk(),0.25);P(1,29.2,dundun(),0.3);P(1,30.4,poof(),0.25);P(1,32.6,ooh(),0.25)
# C2 scream
P(2,4.95,scream(2.0),0.3);P(2,5.0,ooh(),0.25);P(2,5.8,slide(200,1400,2.2),0.18);P(2,8.1,ding(),0.25);P(2,8.8,jet(1.6),0.3);P(2,11.7,vineboom(),0.3)
P(2,12.0,scream(1.4),0.25);P(2,13.3,rumble(1.4),0.3);P(2,13.7,crack(),0.4);P(2,14.87,honk(),0.3);P(2,15.4,bruhnote(),0.2);P(2,16.8,recordscratch(),0.25);P(2,17.7,bonk(),0.3)
P(2,18.5,scream(0.5),0.15);P(2,19.2,scream(0.7),0.2);P(2,21.4,whoosh(1.0),0.25);ticks(2,23.6,27.0,0.2,0.08);P(2,27.4,slidewhistle(False,1.2),0.2);P(2,29.8,scream(1.4),0.15)
P(2,31.5,ding(),0.25);P(2,32.9,bonk(),0.3);P(2,34.3,dundun(),0.3)
# C3 flush
P(3,3.4,flushS(),0.35);P(3,4.05,ding(),0.3);P(3,6.6,bonk(),0.3);P(3,8.4,shimmer(),0.25);P(3,10.6,flushS(),0.3);[P(3,11.1+i*0.2,bloop(1.2),0.2) for i in range(6)]
P(3,12.55,vineboom(),0.3);ticks(3,13.9,15.6,0.07,0.08);P(3,15.9,splashS(),0.3);P(3,17.3,shimmer(),0.25);P(3,19.2,ding(),0.25);P(3,21.8,ooh(),0.2)
P(3,26.3,slide(300,1500,0.4),0.25);P(3,27.6,slide(300,1500,0.4),0.25);steps(3,28.7,31.0,0.14,0.14);P(3,32.3,ding(800),0.2);P(3,34.0,dundun(),0.25)
P(3,35.0,bubbles(1.2),0.4);P(3,36.5,crack(),0.4);P(3,36.52,thud(),0.4);P(3,37.4,splashS(),0.45);P(3,38.0,bruhnote(),0.3)
# C4 kettle
P(4,3.45,click(),0.45);P(4,3.6,boil(0.8),0.3);P(4,4.4,ding(),0.25);P(4,6.9,ooh(),0.2);P(4,7.4,airhorn(0.5),0.2);[P(4,8.0+i*0.15,click(),0.18) for i in range(12)]
P(4,12.1,thud(),0.4);P(4,12.6,airhorn(0.7),0.25);P(4,13.4,slide(300,1500,2.0),0.15);P(4,15.9,vineboom(),0.3);[P(4,17.6+i*0.35,pop(500+i*150),0.3) for i in range(3)]
P(4,20.3,boil(1.6),0.3);P(4,21.4,ding(1300),0.22);P(4,22.85,vineboom(),0.3);P(4,24.15,dundun(),0.3);P(4,26.0,shimmer(),0.25);P(4,29.0,slide(400,900,0.5),0.2)
P(4,31.0,slide(300,1800,1.2),0.2);P(4,32.3,airhorn(0.9),0.28);P(4,35.0,powerdown(1.0),0.3);P(4,36.2,crack(),0.4);P(4,36.25,bonk(),0.3);P(4,37.2,powerdown(0.6),0.35);P(4,37.25,thud(),0.45);P(4,37.95,dundun(),0.3)
# C5 run east
steps(5,2.1,4.3,0.13,0.14);P(5,4.4,whoosh(0.8),0.3);steps(5,5.8,7.6,0.13,0.13);P(5,7.8,slide(900,200,0.6),0.2);P(5,9.4,ding(),0.2);P(5,10.6,recordscratch(),0.2);P(5,11.4,vineboom(),0.3)
ticks(5,12.0,13.5,0.09,0.09);P(5,13.6,bruhnote(),0.25);P(5,14.0,rumble(1.8),0.3);P(5,16.7,ding(),0.25);P(5,20.3,slide(300,1500,0.8),0.2);P(5,23.1,thud(),0.4);P(5,23.3,poof(),0.25)
P(5,24.5,ding(),0.25);P(5,26.05,bonk(),0.3);P(5,27.15,sadtrombone(),0.3);P(5,28.6,dundun(),0.3)
# C6 squeeze
P(6,2.9,squish(1.0),0.35);[P(6,5.4+i*0.35,pop(700+i*100),0.3) for i in range(4)]
P(6,8.7,vineboom(),0.3);P(6,11.0,pop(900),0.3);P(6,11.4,pop(700),0.3);P(6,13.3,ding(),0.25);P(6,14.1,creak(1.4),0.35);P(6,14.4,squish(1.2),0.3)
P(6,15.8,whoosh(1.4),0.3);P(6,18.7,crack(),0.35);P(6,18.75,squish(0.5),0.3);P(6,20.9,shimmer(),0.25);P(6,22.0,slide(200,900,1.0),0.2);P(6,23.5,boing(),0.25)
P(6,25.5,vineboom(),0.35);P(6,25.6,ooh(),0.25);P(6,26.9,bonk(),0.3);P(6,27.7,shimmer(),0.3);P(6,27.75,airhorn(0.5),0.2);P(6,28.75,bruhnote(),0.3)
# C7 verdict
P(7,0.0,dundun(),0.3);P(7,2.1,vineboom(),0.3)
for x in [4.5,6.3,8.6,11.6,14.2]:P(7,x,pop(900),0.3);P(7,x+0.05,ding(1200,0.4),0.15)
P(7,3.7,boing(),0.25);P(7,7.6,whoosh(0.6),0.25);P(7,10.4,squish(0.6),0.3);P(7,13.4,splashS(),0.35);P(7,15.3,drumroll(3.2),0.3)
P(7,18.64,airhorn(0.9),0.28);P(7,18.66,vineboom(),0.35);P(7,18.7,boil(1.0),0.2);P(7,20.0,pop(900),0.3);P(7,20.05,dundun(),0.25);[P(7,20.9+i*0.15,pop(600+i*120),0.25) for i in range(6)]
ticks(7,23.1,24.4,0.1,0.08);P(7,25.6,click(),0.4);P(7,25.8,boil(0.8),0.25);P(7,26.4,shimmer(),0.25);P(7,27.2,ooh(),0.3);P(7,28.2,airhorn(0.8),0.25);[P(7,28.5+i*0.18,ding(880*1.25**i,0.5),0.15) for i in range(5)]
P(7,30.2,shimmer(),0.25)
m.save('sfx.wav');print('sfx ok')
