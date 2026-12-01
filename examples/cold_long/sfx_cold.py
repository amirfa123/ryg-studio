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
for c in range(9):
    src=open(f'c{c}.js').read();ends=[float(x) for x in re.findall(r'^\s*\[([0-9.]+),\(t,a,b\)',src,flags=re.M)]
    for e in ends[:-0 or None]:
        if c>0 and e<1.1: continue
        P(c,e-0.06,whoosh(0.3),0.3);P(c,e,pop(800+int(e*37)%400),0.16)
for c in range(1,9): slam(c)
# wind beds (low)
for c,a,b,g in [(0,0,2.8,0.22),(1,26.6,28.1,0.2),(3,0,7.1,0.2),(4,0,7.1,0.28),(4,20,21.9,0.2),(6,0,2.8,0.2),(6,13.2,15.7,0.25),(8,3.6,6.0,0.18)]:P(c,a,wind(b-a),g)
# C0
P(0,0.1,dundun(),0.3);P(0,1.2,chatter(1.2),0.25);P(0,2.85,recordscratch(),0.25);P(0,3.15,bonk(),0.3);P(0,5.6,whoosh(0.4),0.4);P(0,6.3,poof(),0.45);P(0,6.35,shimmer(),0.3);P(0,6.45,vineboom(),0.35)
[P(0,8.2+i*0.6,ding(1046-i*120),0.18) for i in range(5)];P(0,12.2,shimmer(),0.3);P(0,12.7,ding(1568),0.25);P(0,13.8,boing(),0.3);P(0,14.7,slidewhistle(False),0.25)
P(0,15.6,dundun(),0.25);P(0,19.0,sting(),0.25);P(0,20.5,airhorn(),0.28)
# C1
P(1,3.1,ding(1318),0.2);P(1,5.4,gong(),0.2);P(1,7.3,bonk(),0.3);P(1,7.35,airhorn(0.6),0.22);P(1,9.0,chatter(1.0),0.3);P(1,11.0,slide(300,1200,0.3),0.25)
P(1,14.4,poof(),0.35);P(1,14.5,boing(),0.25);P(1,16.5,bruhnote(),0.3);P(1,19.6,squish(0.6),0.35);P(1,21.5,slide(900,300,0.6),0.2);P(1,25.7,recordscratch(),0.25)
P(1,26.7,chatter(1.4),0.35);[P(1,28.6+i*0.8,pop(500+i*120),0.25) for i in range(5)];P(1,32.0,vineboom(),0.35)
P(1,32.85,recordscratch(),0.3);P(1,33.6,powerdown() if 'powerdown' in dir() else slide(800,100,1.2),0.25);P(1,35.4,dundun(),0.3)
# C2
P(2,2.5,crack(),0.5);P(2,2.7,splashS(),0.5);P(2,3.0,bubbles(1.5),0.3);P(2,5.65,gasp(),0.5);P(2,5.7,vineboom(),0.35);P(2,8.5,dundun(),0.25)
P(2,10.8,bubbles(1.4),0.35);P(2,11.6,bonk(),0.25);P(2,13.5,pop(600),0.35);P(2,14.0,pop(750),0.35);P(2,14.4,pop(900),0.35);P(2,14.6,ding(1318),0.25)
[P(2,17.6+i*0.5,tick(),0.18) for i in range(9)];P(2,21.2,airhorn(0.6),0.22);[P(2,22.3+i*0.3,tick(),0.15) for i in range(7)];P(2,26.4,dundun(),0.3)
P(2,27.5,splashS(),0.3);P(2,28.4,slide(400,900,0.5),0.25);P(2,30.0,slidewhistle(True),0.25)
# C3
P(3,5.0,sting(),0.25);P(3,6.3,bonk(),0.35);P(3,6.4,slidewhistle(False),0.2);P(3,7.3,bruhnote(),0.25);P(3,9.9,powerdown() if 'powerdown' in dir() else slide(700,120,0.8),0.25)
P(3,11.2,airhorn(0.5),0.2);P(3,12.0,recordscratch(),0.3);P(3,12.4,sadtrombone(),0.3);[P(3,13.5+i*0.35,thud(),0.2) for i in range(3)];P(3,15.2,glitch(0.6),0.25)
P(3,18.4,fire(2.0),0.35);P(3,19.6,whoosh(0.4),0.35);P(3,20.0,boing(),0.25);P(3,21.0,glitch(0.5),0.3);P(3,23.2,squish(0.8),0.3);P(3,26.4,glitch(1.2),0.35)
P(3,27.75,recordscratch(),0.3)
# C4
P(4,5.9,ding(1568),0.25);P(4,7.3,dundun(),0.25);[P(4,7.6+i*0.3,tick(),0.15) for i in range(15)];P(4,12.5,recordscratch(),0.2);[P(4,12.7+i*0.15,tick(),0.18) for i in range(14)];P(4,14.4,vineboom(),0.35)
P(4,15.2,shimmer(),0.3);P(4,17.9,pop(600),0.35);P(4,18.7,thud(),0.3);P(4,19.5,bonk(),0.3);P(4,20.2,ooh(),0.2);P(4,23.6,squish(0.4),0.3);P(4,24.3,vineboom(),0.35);P(4,24.8,honk(),0.3);P(4,25.6,splashS(),0.25)
# C5
P(5,5.0,ding(1318),0.3);P(5,5.05,shimmer(),0.25);P(5,7.0,whoosh(0.4),0.4);P(5,7.5,poof(),0.5);P(5,7.55,vineboom(),0.35);P(5,9.4,sting(),0.25)
P(5,11.6,shimmer(),0.2);P(5,13.9,bonk(),0.25);P(5,15.0,ooh(),0.25);P(5,15.6,recordscratch(),0.25);P(5,19.2,vineboom(),0.35);P(5,21.0,ding(880),0.2);P(5,21.6,chaching(),0.15)
P(5,23.7,recordscratch(),0.3);P(5,24.9,dundun(),0.3)
# C6
P(6,3.4,vineboom(),0.35);P(6,4.9,thud(),0.3);P(6,6.6,thud(),0.35);P(6,6.65,airhorn(0.7),0.22);P(6,11.4,pop(500),0.3);[P(6,13.3+i*0.3,tick(),0.15) for i in range(8)]
P(6,18.3,airhorn(),0.25);P(6,19.4,fire(2.2),0.25);P(6,21.9,whoosh(0.5),0.4);P(6,22.3,ooh(),0.25);[P(6,22.0+i*0.25,pop(300),0.12) for i in range(14)];P(6,26.4,vineboom(),0.35);P(6,27.7,bonk(),0.3);P(6,27.8,honk(),0.25)
# C7
P(7,3.8,dundun(),0.25);P(7,7.2,crack(),0.4);P(7,7.4,splashS(),0.3);P(7,9.4,bubbles(2.0),0.25);[P(7,9.5+i*0.25,tick(),0.15) for i in range(8)]
P(7,11.6,flat(1.0),0.25);P(7,15.2,vineboom(),0.35);P(7,16.7,ding(660),0.2);[P(7,18.5+i*0.4,beep(),0.12) for i in range(6)];P(7,21.3,beep(),0.25);P(7,21.7,beep(),0.25);P(7,21.8,airhorn(),0.28);P(7,21.9,ooh(),0.25)
P(7,22.7,shimmer(),0.25);P(7,27.0,thud(),0.3);P(7,28.3,vineboom(),0.35)
# C8
P(8,2.7,ding(1318),0.3);P(8,3.7,splashS(),0.2);[P(8,6.0+i*0.3,pop(500+i*150),0.3) for i in range(3)];[P(8,7.3+i*0.65,ding(880+i*110),0.22) for i in range(4)]
P(8,12.1,recordscratch(),0.25);P(8,12.15,vineboom(),0.35);P(8,13.3,chaching(),0.2);[P(8,13.8+i*0.65,pop(700),0.3) for i in range(3)];P(8,16.1,bonk(),0.25)
P(8,17.9,sting(),0.2);P(8,19.2,ding(1046),0.25);P(8,22.8,airhorn(),0.28);P(8,23.2,shimmer(),0.3)
m.save('sfx.wav');print('sfx ok')
