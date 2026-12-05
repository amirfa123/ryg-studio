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
m=Mix(J['end']+0.5,57)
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
# crowd beds (low, constant-ish)
for c,a,b,g in [(0,6.3,14.9,0.16),(0,22.3,24.3,0.3),(1,0,3.4,0.2),(2,0,3.5,0.2),(2,29.0,31.1,0.35),(3,0,3.6,0.2),(4,0,4.1,0.2),(5,0,3.6,0.2),(5,7.6,9.4,0.3),(6,0,4.5,0.2),(6,21.0,22.6,0.35),(7,0,2.1,0.2),(7,33.8,35.6,0.35)]:P(c,a,crowd(b-a),g)
# C0
P(0,0.1,dundun(),0.3);P(0,0.5,vineboom(),0.3);P(0,2.35,airhorn(0.6),0.25);P(0,4.62,bonk(),0.35);P(0,5.35,boing(),0.3);P(0,5.65,ooh(),0.2)
zip_(0,7.0);P(0,7.33,thud(),0.35);P(0,7.95,pop(1100),0.4);zip_(0,8.0);P(0,8.9,thud(),0.35);zip_(0,9.0);P(0,9.4,splashS(),0.25)
P(0,9.84,rumble(1.1),0.3);P(0,10.85,crack(),0.45);P(0,11.6,thud(),0.4);P(0,11.75,airhorn(0.5),0.2);zip_(0,12.3);zip_(0,13.6)
for i in range(6):P(0,14.86+i*0.08,pop(600+i*120),0.25)
P(0,15.4,ding(),0.25);P(0,16.0,bruhnote(),0.3);P(0,17.01,vineboom(),0.35);for_=[P(0,17.5+i*0.3,whoosh(0.25),0.25) for i in range(4)]
P(0,19.05,crack(),0.3);P(0,20.9,sadtrombone(),0.28);P(0,22.45,airhorn(0.8),0.28)
# C1 baseball
zip_(1,4.0);P(1,4.6,thud(),0.4);P(1,6.0,ding(),0.25);P(1,7.6,sting(),0.3);P(1,7.85,vineboom(),0.35);P(1,8.6,whoosh(1.2),0.3)
ticks(1,10.3,12.1);[zip_(1,12.25+i*0.8,0.3) for i in range(2)];P(1,14.3,recordscratch(),0.3);P(1,15.71,heartbeat(4,0.45),0.3);P(1,17.8,boing(),0.25)
P(1,19.3,shimmer(),0.25);zip_(1,21.5);P(1,21.9,thud(),0.4);P(1,22.45,vineboom(),0.28);zip_(1,23.55);P(1,23.97,thud(),0.45);P(1,24.25,whoosh(0.35),0.45)
P(1,25.05,bonk(),0.35);P(1,25.96,bonk(),0.35);P(1,26.82,sadtrombone(),0.3);P(1,27.0,ooh(),0.25);P(1,27.7,dundun(),0.3);P(1,28.6,slidewhistle(True),0.25);P(1,29.9,whoosh(0.8),0.4)
# C2 tennis
P(2,3.98,pop(1300),0.45);zip_(2,4.05);P(2,4.35,pop(500),0.2);P(2,5.6,ding(),0.25);P(2,7.6,vineboom(),0.35);P(2,8.4,whoosh(1.2),0.3);P(2,10.4,honk(),0.3);zip_(2,11.0)
[P(2,12.24+i*1.0,pop(1300),0.3) for i in range(3)];P(2,15.76,bonk(),0.3);P(2,17.1,shimmer(),0.25);zip_(2,20.4,0.45);P(2,21.6,pop(900),0.5);P(2,21.65,recordscratch(),0.2)
P(2,23.9,whoosh(0.35),0.4);P(2,24.3,sadtrombone(),0.2);[P(2,x,bonk(),0.35) for x in (25.41,25.69,26.33)];P(2,27.13,dundun(),0.28);P(2,29.2,ooh(),0.45)
# C3 soccer
[P(3,3.7+i*0.35,pop(900),0.2) for i in range(3)];P(3,5.45,thud(),0.4);zip_(3,5.5);P(3,5.9,splashS(),0.25);P(3,7.5,ding(),0.25);P(3,8.2,slidewhistle(True,1.2),0.2);P(3,10.18,vineboom(),0.35)
ticks(3,11.2,13.3,0.15);P(3,13.7,thud(),0.4);zip_(3,13.8);P(3,14.35,splashS(),0.25);ticks(3,14.9,16.6);P(3,17.4,ding(),0.25);P(3,19.7,boing(),0.25);P(3,21.14,heartbeat(4,0.5),0.3)
P(3,23.8,whoosh(0.5),0.45);P(3,24.05,thud(),0.4);P(3,24.3,thud(),0.35);P(3,24.68,splashS(),0.3);P(3,24.7,sadtrombone(),0.3);P(3,25.6,bruhnote(),0.3);P(3,26.3,dundun(),0.3);P(3,27.0,rumble(1.4),0.3);steps(3,27.0,28.4,0.18,0.15)
# C4 football
P(4,4.2,dundun(),0.3);P(4,4.3,heartbeat(2,0.5),0.3);P(4,6.4,thud(),0.35);P(4,6.6,ding(),0.25);steps(4,7.6,9.6,0.12,0.15);[P(4,9.8+i*0.5,beep(),0.18) for i in range(5)]
P(4,13.82,crack(),0.45);P(4,13.85,thud(),0.4);P(4,14.0,ooh(),0.3);P(4,15.1,ding(),0.25);[P(4,16.2+i*0.25,beep(),0.2) for i in range(3)];P(4,16.9,vineboom(),0.35)
P(4,19.3,crack(),0.45);P(4,19.32,thud(),0.4);P(4,19.5,honk(),0.2);[P(4,21.45+i*0.75,ding(1300),0.2) for i in range(4)];P(4,25.0,beep(),0.25);P(4,25.3,beep(),0.25)
P(4,27.5,rumble(1.9),0.3);steps(4,27.5,29.4,0.15,0.17);P(4,29.7,crack(),0.5);P(4,29.72,thud(),0.45);P(4,29.8,bonk(),0.3);P(4,30.0,ooh(),0.35);P(4,30.9,shimmer(),0.25);P(4,31.6,slidewhistle(False),0.2);P(4,33.5,recordscratch(),0.3)
# C5 basketball
for i in range(4):P(5,2.04+i*0.5236,thud(),0.2)
P(5,3.7,slidewhistle(True),0.25);P(5,5.5,vineboom(),0.3);zip_(5,7.3);P(5,7.77,thud(),0.45);P(5,7.8,airhorn(0.6),0.25);P(5,9.6,ding(),0.25);P(5,13.4,slidewhistle(True,0.9),0.22);P(5,16.1,ding(),0.25)
[P(5,17.75+i*1.1,boing(),0.2) for i in range(2)];P(5,19.45,sadtrombone(),0.25);P(5,21.8,dundun(),0.2);P(5,24.0,boing(),0.3);P(5,24.45,pop(1000),0.3);P(5,25.0,bruhnote(),0.3);P(5,25.85,poof(),0.3);P(5,25.9,ding(),0.25);P(5,27.15,thud(),0.45);P(5,27.2,airhorn(0.6),0.25)
# C6 sprint
P(6,2.3,heartbeat(4,0.5),0.3);P(6,4.6,shimmer(),0.25);ticks(6,6.6,8.3,0.1);P(6,8.35,ding(),0.25);P(6,8.4,vineboom(),0.35);steps(6,9.4,13.1,0.11,0.13);P(6,9.4,whoosh(1.0),0.3);P(6,13.4,honk(),0.3);zip_(6,14.0)
steps(6,15.2,18.4,0.16,0.14);ticks(6,18.5,20.9,0.12,0.1);P(6,21.0,airhorn(0.8),0.25);P(6,22.7,sadtrombone(),0.3);P(6,24.3,pop(500),0.2);P(6,25.85,bonk(),0.35)
# C7 verdict
P(7,0.0,dundun(),0.3);P(7,2.2,vineboom(),0.3)
for i,x in enumerate([3.36,4.64,5.97,7.52,8.54,10.33]):P(7,x+0.15,bonk(),0.32);P(7,x,whoosh(0.3),0.25)
P(7,12.8,sadtrombone(),0.3);P(7,13.95,recordscratch(),0.3);P(7,15.5,shimmer(),0.25);ticks(7,17.4,18.8,0.12);P(7,18.8,ding(),0.25);ticks(7,21.1,23.8,0.08,0.08);P(7,23.95,shimmer(),0.3);P(7,25.6,whoosh(0.8),0.3)
P(7,27.5,slidewhistle(True,1.0),0.22);P(7,30.6,boing(),0.25);P(7,32.7,rumble(1.6),0.3);P(7,34.3,crack(),0.5);P(7,34.32,thud(),0.4);P(7,34.35,airhorn(0.9),0.28);P(7,34.5,ding(),0.25)
m.save('sfx.wav');print('sfx ok')
