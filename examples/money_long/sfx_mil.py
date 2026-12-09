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
m=Mix(J['end']+0.5,91)
def P(c,t,snd,gn):m.put(snd,S[c]+t,gn)
def slam(c):P(c,0.0,whoosh(0.5),0.45);P(c,0.08,thud(),0.45);P(c,0.15,sting(),0.3);P(c,1.9,whoosh(0.4),0.35);P(c,2.0,pop(700),0.3)
for c in range(9):
    src=open(f'c{c}.js').read();ends=[float(x) for x in re.findall(r'^\s*\[([0-9.]+),\(t,a,b\)',src,flags=re.M)]
    for e in ends:
        if c>0 and e<2.1: continue
        P(c,e-0.06,whoosh(0.3),0.3);P(c,e,pop(800+int(e*37)%400),0.16)
for c in range(1,9): slam(c)
def snip():return tick()*0.8
E={0:[(0.1,shimmer(),0.35),(3.85,chaching(),0.4),(4.0,shimmer(),0.3),(5.35,airhorn(),0.35),(6.9,ding(),0.25),(7.85,ding(1174),0.25),(8.9,ding(1318),0.25),(9.97,vineboom(),0.4),(10.45,ooh(),0.3),(10.5,pop(900),0.3),(12.41,recordscratch(),0.45),(14.5,slide(300,1500,1.4),0.3),(16.0,bruhnote(),0.4),(16.9,dundun(),0.3)],
1:[(2.4,bloop(1.4),0.3),(2.7,bloop(1.8),0.3),(5.52,bonk(),0.35),(8.41,vineboom(),0.45),(8.5,chaching(),0.3),(11.32,ding(),0.3),(12.42,whoosh(0.6),0.35),(14.7,pop(900),0.35),(15.78,pop(700),0.35),(16.74,snip(),0.4),(16.9,snip(),0.4),(17.63,chaching(),0.4),(21.86,slide(400,1200,1.5),0.3),(24.45,whoosh(0.6),0.4),(24.6,shimmer(),0.3),(25.73,ding(),0.35),(26.43,dundun(),0.4),(27.4,boing(),0.3)],
2:[(0.3,glitch(1.4),0.15),(2.4,glitch(1.0),0.2),(5.17,chaching(),0.4),(5.3,whoosh(0.8),0.3),(8.63,ding(),0.3),(11.0,tick(),0.4),(11.5,tick(),0.4),(12.0,tick(),0.4),(12.5,tick(),0.4),(13.0,tick(),0.4),(14.4,whoosh(0.5),0.3),(14.95,pop(1200),0.35),(16.9,thud(),0.5),(17.5,ooh(),0.3),(20.6,pop(700),0.25),(21.1,pop(800),0.25),(21.6,vineboom(),0.35),(22.6,slidewhistle(True,1.6),0.35),(25.35,airhorn(),0.4),(26.63,bruhnote(),0.35),(27.4,shimmer(),0.35),(29.3,bloop(),0.3)],
3:[(3.67,whoosh(0.8),0.35),(5.01,chaching(),0.35),(5.81,honk(),0.35),(6.61,glitch(0.5),0.2),(7.8,munch(),0.5),(8.1,munch(),0.5),(8.4,munch(),0.5),(9.1,pop(600),0.25),(9.4,pop(800),0.25),(9.7,pop(1000),0.25),(10.0,pop(700),0.25),(11.3,boing(),0.35),(12.3,honk(),0.35),(14.49,chaching(),0.4),(15.16,recordscratch(),0.45),(18.14,chaching(),0.35),(20.03,bonk(),0.35),(21.67,pop(800),0.3),(23.19,honk(),0.3),(24.2,slide(1200,300,1.2),0.3),(26.0,thud(),0.45),(27.05,whoosh(0.4),0.35),(29.6,dundun(),0.4)],
4:[(3.35,thud(),0.5),(3.4,poof(),0.4),(4.28,whoosh(0.8),0.3),(6.88,slidewhistle(True,0.9),0.35),(8.6,ding(),0.3),(9.28,vineboom(),0.35),(10.28,vineboom(),0.4),(11.36,airhorn(),0.4),(12.52,recordscratch(),0.35),(13.83,dundun(),0.35),(16.0,tick(),0.35),(16.75,tick(),0.35),(17.5,tick(),0.35),(18.25,tick(),0.35),(18.6,whoosh(0.8),0.3),(20.2,whoosh(0.8),0.3),(21.65,shimmer(),0.35),(25.6,sadtrombone(),0.4),(27.30,dundun(),0.4),(28.9,chaching(),0.3)],
5:[(0.2,gong(),0.35),(2.1,chaching(),0.35),(4.13,bonk(),0.4),(4.79,slide(1500,300,1.2),0.3),(6.23,gong(),0.35),(8.6,bloop(0.8),0.3),(9.3,bloop(0.9),0.3),(10.47,chaching(),0.4),(11.1,shimmer(),0.35),(13.13,ooh(),0.3),(14.03,dundun(),0.35),(16.75,sadtrombone(),0.35),(19.2,thud(),0.45),(19.25,bruhnote(),0.3),(21.3,slide(300,900,1.8),0.3),(23.31,pop(700),0.35),(24.27,pop(900),0.35),(25.01,vineboom(),0.35),(27.0,airhorn(),0.4),(27.2,chaching(),0.3)],
6:[(0.3,ding(),0.3),(4.09,boing(),0.3),(5.4,slide(300,1300,1.3),0.3),(9.0,ding(),0.3),(9.85,chaching(),0.35),(11.17,sadtrombone(),0.4),(13.4,vineboom(),0.35),(15.9,bonk(),0.4),(16.72,recordscratch(),0.45),(19.0,airhorn(),0.4),(21.5,chaching(),0.4),(22.36,ding(1318),0.35),(24.6,sadtrombone(),0.35),(25.8,bloop(),0.3),(28.27,vineboom(),0.4)],
7:[(0.3,shimmer(),0.35),(4.36,ding(),0.3),(5.24,chaching(),0.35),(7.3,pop(700),0.25),(7.8,pop(900),0.25),(9.3,ding(1318),0.35),(12.85,airhorn(),0.4),(14.52,boing(),0.35),(15.72,honk(),0.3),(16.64,ding(880),0.3),(17.3,thud(),0.3),(18.3,pop(600),0.25),(18.7,pop(800),0.25),(19.25,ding(),0.3),(19.6,ding(1174),0.3),(20.37,pop(700),0.25),(20.6,pop(900),0.25),(20.9,ding(1318),0.3),(23.63,shimmer(),0.35),(24.8,whoosh(0.5),0.35),(26.3,shimmer(),0.35),(26.6,ooh(),0.3)],
8:[(0.2,gong(),0.35),(2.45,bonk(),0.45),(3.4,chaching(),0.3),(4.95,sadtrombone(),0.4),(6.21,airhorn(),0.35),(7.45,thud(),0.4),(8.33,slide(300,1500,1.4),0.3),(10.26,dundun(),0.4),(12.04,airhorn(),0.4),(12.1,chaching(),0.35),(13.6,shimmer(),0.4),(16.54,ding(),0.35),(18.21,vineboom(),0.45),(18.9,ooh(),0.3),(19.8,chaching(),0.35),(20.3,shimmer(),0.3)]}
for c,L in E.items():
    for t,snd,gn in L:P(c,t,snd,gn)
m.save('sfx.wav');print('sfx ok')
