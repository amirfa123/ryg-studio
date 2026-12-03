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
m=Mix(J['end']+0.5,41)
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
# wind/air beds (low)
for c,a,b,g in [(3,24.1,28.1,0.25),(6,10.0,21.0,0.28),(6,21.0,23.6,0.2),(2,8.8,11.8,0.12)]:P(c,a,wind(b-a),g)
# C0 intro
P(0,0.1,dundun(),0.3);P(0,2.6,recordscratch(),0.2);P(0,3.35,vineboom(),0.35);P(0,4.3,ding(880),0.2);[P(0,5.2+i*0.12,tick(),0.15) for i in range(8)];P(0,6.25,slide(300,1100,0.4),0.3);P(0,6.3,bonk(),0.25)
P(0,7.0,boing(),0.3);P(0,8.0,slidewhistle(False),0.22);P(0,9.0,shimmer(),0.3);P(0,9.8,thud(),0.4);P(0,10.2,vineboom(),0.3);P(0,11.3,slidewhistle(True),0.25)
P(0,12.7,airhorn(0.6),0.22);[P(0,12.8+i*0.55,boing(),0.15) for i in range(3)];P(0,14.6,whoosh(0.4),0.3);P(0,15.8,squish(0.5),0.4);P(0,16.5,dundun(),0.25);P(0,17.5,bruhnote(),0.2);P(0,18.7,sting(),0.25);P(0,19.6,slide(400,1500,0.8),0.25);P(0,20.1,airhorn(0.6),0.22)
# C1 Mars
P(1,1.7,thud(),0.25);P(1,3.4,vineboom(),0.3);[P(1,4.6+i*0.62,boing(),0.18) for i in range(2)];P(1,6.0,ding(1046),0.2);P(1,7.6,slide(900,300,0.9),0.2);P(1,8.5,chaching(),0.2);P(1,8.55,pop(900),0.3)
P(1,9.5,slide(300,1300,0.6),0.25);P(1,10.6,airhorn(0.5),0.2);P(1,11.6,thud(),0.35);P(1,12.0,whoosh(0.4),0.35);P(1,12.9,vineboom(),0.3);P(1,13.0,ooh(),0.22);P(1,14.4,dundun(),0.25)
P(1,15.6,rumble(1.2),0.3);P(1,17.4,vineboom(),0.3);[P(1,19.7+i*0.2,pop(400+i*40),0.18) for i in range(11)];P(1,21.3,crack(),0.4);P(1,22.7,shimmer(),0.3);P(1,23.8,recordscratch(),0.35)
P(1,24.5,bruhnote(),0.25);P(1,26.5,sadtrombone(),0.25);P(1,28.8,dundun(),0.3)
# C2 Moon
P(2,1.7,slide(1100,300,0.6),0.25);P(2,2.7,shimmer(),0.25);P(2,3.7,vineboom(),0.3);P(2,5.6,slide(900,300,0.9),0.2);P(2,6.5,pop(1000),0.3);P(2,7.2,slidewhistle(True,1.0),0.25);P(2,8.4,boing(),0.2)
P(2,9.5,slide(1200,500,2.0),0.15);P(2,11.6,bonk(),0.18);P(2,12.4,ding(880),0.2);P(2,12.9,thud(),0.3);P(2,13.6,thud(),0.3);P(2,13.8,ding(1318),0.2)
[P(2,15.3+i*0.71,boing(),0.2) for i in range(6)];P(2,19.3,airhorn(0.5),0.2);P(2,20.1,recordscratch(),0.3);P(2,21.9,crack(),0.35);[P(2,22.9+i*0.75,tick(),0.18) for i in range(7)];P(2,26.0,sadtrombone(),0.22)
[P(2,28.2+i*1.25,thud(),0.2) for i in range(2)];P(2,29.4,vineboom(),0.3)
# C3 Zero
P(3,1.7,dundun(),0.3);P(3,2.95,vineboom(),0.35);[P(3,4.0+i*0.26,beep(),0.18) for i in range(5)];P(3,5.35,recordscratch(),0.3);P(3,6.4,whoosh(0.6),0.35);P(3,7.2,bruhnote(),0.25)
P(3,8.4,slide(300,500,3.5),0.1);P(3,13.4,slidewhistle(True,1.5),0.25);P(3,15.3,vineboom(),0.3);P(3,16.6,bruhnote(),0.25);P(3,17.2,shimmer(),0.25);P(3,19.8,honk(),0.25);P(3,20.6,boing(),0.25)
P(3,21.0,bubbles(1.0),0.3);P(3,21.9,whoosh(0.5),0.35);P(3,22.5,sting(),0.3);P(3,26.6,poof(),0.35);P(3,28.85,slide(1300,300,0.25),0.3);P(3,28.9,thud(),0.35);P(3,30.9,thud(),0.4)
P(3,31.7,bonk(),0.4);P(3,32.4,ding(1046),0.2);P(3,33.95,poof(),0.35);P(3,34.0,ooh(),0.2)
# C4 Double
P(4,1.6,recordscratch(),0.2);[P(4,1.7+i*0.1,tick(),0.15) for i in range(8)];P(4,2.2,slide(500,150,0.7),0.3);P(4,3.5,thud(),0.45);P(4,3.55,vineboom(),0.3);[P(4,5.2+i*1.05,thud(),0.25) for i in range(3)]
P(4,8.9,slide(300,900,1.2),0.2);P(4,10.2,creak(0.8),0.35);[P(4,10.9+i*0.24,thud(),0.15) for i in range(7)];P(4,12.6,heartbeat_(6,0.55),0.4);P(4,13.5,vineboom(),0.3)
P(4,16.5,slidewhistle(False),0.25);P(4,17.6,thud(),0.45);P(4,19.8,vineboom(),0.3);P(4,21.1,jet(1.8),0.3);P(4,22.9,creak(1.2),0.4);P(4,24.2,creak(1.0),0.4);P(4,26.0,crack(),0.45);P(4,27.2,ding(1318),0.2);P(4,28.6,sadtrombone(),0.2)
# C5 Ten G
P(5,1.5,recordscratch(),0.3);P(5,2.0,slide(400,1500,0.6),0.3);P(5,2.6,airhorn(0.6),0.22);P(5,3.3,jet(1.9),0.4);P(5,5.3,slide(200,900,2.8),0.15);P(5,7.6,vineboom(),0.3);[P(5,8.4+i*0.5,tick(),0.2) for i in range(3)]
[P(5,9.9+i*1.05,squish(0.5),0.3) for i in range(4)];P(5,13.6,rumble(1.9),0.35);P(5,13.65,vineboom(),0.3);P(5,15.5,heartbeat_(3,0.55),0.4);P(5,15.6,slide(600,150,1.2),0.2)
P(5,17.2,sting(),0.2);P(5,18.7,slide(500,200,0.8),0.2);P(5,19.5,flat(0.7),0.2);P(5,20.3,thud(),0.4);P(5,21.5,ding(1046),0.2);P(5,23.6,heartbeat_(4,0.7),0.3);P(5,27.0,whoosh(0.6),0.35)
P(5,29.3,rumble(1.0),0.3);P(5,30.4,squish(0.8),0.35);P(5,33.2,squish(0.5),0.4);P(5,33.3,vineboom(),0.3)
# C6 Upside down
P(6,1.7,slide(1200,200,0.6),0.3);P(6,2.4,recordscratch(),0.3);P(6,2.6,slidewhistle(True,1.2),0.28);P(6,4.4,whoosh(0.5),0.35);[P(6,4.6+i*0.4,slidewhistle(True,0.4),0.12) for i in range(4)]
P(6,6.7,ooh(),0.22);P(6,7.3,boing(),0.2);P(6,8.1,honk(),0.2);P(6,8.9,bubbles(1.0),0.3);[P(6,10.0+i*0.5,tick(),0.15) for i in range(7)];P(6,13.4,airhorn(0.6),0.22)
P(6,15.4,dundun(),0.25);P(6,18.0,gasp(),0.35);P(6,21.1,whoosh(0.8),0.3);P(6,23.6,recordscratch(),0.25);P(6,25.0,sting(),0.3);P(6,25.6,gong(),0.3);P(6,26.0,sadtrombone(),0.25)
# C7 Secret
P(7,1.6,ding(1318),0.2);P(7,1.8,chatter(0.6),0.15);P(7,3.2,vineboom(),0.3);[P(7,3.4+i*0.15,tick(),0.12) for i in range(10)];P(7,5.6,pop(800),0.3);P(7,6.0,pop(900),0.3);P(7,7.8,boing(),0.25)
P(7,9.2,ding(1046),0.2);P(7,10.2,chaching(),0.22);P(7,11.1,wind(1.8),0.15);P(7,13.1,slide(300,800,2.0),0.12);P(7,14.0,ding(1568),0.2);P(7,15.8,bruhnote(),0.25);P(7,17.7,jet(1.3),0.2)
P(7,19.2,ooh(),0.22);P(7,19.3,shimmer(),0.25);P(7,20.7,ding(1318),0.25);P(7,21.4,shimmer(),0.25);P(7,23.3,shimmer(),0.2);[P(7,25.6+i*0.5,boing(),0.15) for i in range(3)];P(7,27.6,airhorn(0.5),0.2)
P(7,28.55,vineboom(),0.32);P(7,29.2,airhorn(),0.25);P(7,29.25,ooh(),0.22);P(7,30.1,bonk(),0.2);P(7,31.3,ding(1568),0.25)
m.save('sfx.wav');print('sfx ok')
