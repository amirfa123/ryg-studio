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
E={0:[(0.1,shimmer(),0.3),(2.85,recordscratch(),0.45),(3.0,glitch(0.5),0.25),(3.6,bonk(),0.35),(4.6,dundun(),0.3),(5.5,pop(900),0.3),(6.5,pop(700),0.3),(7.4,pop(1000),0.3),(5.9,bruhnote(),0.25),(8.1,tick(),0.35),(8.3,tick(),0.35),(8.5,tick(),0.35),(8.7,tick(),0.35),(8.9,ding(),0.3),(9.5,slide(300,1500,1.2),0.3),(11.5,vineboom(),0.45),(11.6,glitch(0.6),0.2),(13.3,dundun(),0.35),(14.7,shimmer(),0.35),(16.3,ooh(),0.25),(17.8,bonk(),0.45),(18.0,glitch(0.3),0.2)],
1:[(4.4,bubbles(2.5),0.25),(7.3,chaching(),0.3),(8.5,ding(),0.3),(10.7,pop(800),0.3),(13.0,boing(),0.3),(14.4,crack(),0.5),(14.45,thud(),0.4),(15.9,tick(),0.3),(16.4,tick(),0.3),(16.9,tick(),0.3),(17.2,tick(),0.3),(18.0,dundun(),0.3),(18.62,recordscratch(),0.45),(19.6,thud(),0.35),(20.2,crack(),0.4),(22.0,slide(1200,300,1.4),0.3),(25.1,vineboom(),0.45),(26.0,whoosh(1.2),0.4),(28.6,thud(),0.45),(29.4,glitch(0.6),0.25),(29.9,crack(),0.35),(31.7,glitch(0.4),0.3),(31.75,bonk(),0.35),(33.2,fire(1.0),0.45),(34.3,shimmer(1.2),0.35),(35.4,ooh(),0.25),(37.2,glitch(0.8),0.3),(38.15,thud(),0.45),(39.8,tick(),0.35),(40.2,tick(),0.35)],
2:[(2.3,glitch(1.0),0.15),(3.7,ooh(),0.25),(7.05,tick(),0.45),(7.82,tick(),0.45),(8.64,tick(),0.45),(9.0,pop(500),0.3),(9.45,ding(),0.3),(9.9,bonk(),0.35),(11.47,bruhnote(),0.4),(11.75,glitch(0.5),0.3),(12.25,recordscratch(),0.4),(13.9,sadtrombone(),0.45),(15.0,pop(900),0.25),(15.3,pop(1100),0.25),(15.6,pop(800),0.25),(16.3,bruhnote(),0.35),(17.1,ding(1318),0.3),(18.8,boing(),0.3),(19.8,pop(1000),0.3),(21.2,dundun(),0.4),(23.2,pop(700),0.25),(24.6,glitch(0.4),0.25),(25.0,thud(),0.35),(26.5,boing(),0.3)],
3:[(1.9,chaching(),0.3),(3.3,whoosh(0.4),0.3),(3.9,beep(),0.4),(4.12,flat(0.5),0.4),(4.15,vineboom(),0.4),(6.4,glitch(0.4),0.25),(7.8,pop(600),0.25),(8.6,flat(0.3),0.3),(9.0,pop(700),0.2),(9.15,pop(800),0.2),(9.3,pop(900),0.2),(9.45,pop(1000),0.2),(11.6,chaching(),0.45),(11.8,shimmer(),0.3),(13.7,whoosh(0.8),0.35),(15.4,flat(0.4),0.35),(15.6,sadtrombone(),0.35),(17.3,slide(1500,300,1.0),0.3),(21.1,pop(700),0.3),(21.7,pop(850),0.3),(22.6,pop(1000),0.3),(23.2,poof(),0.45),(24.0,tick(),0.3),(24.4,tick(),0.3),(27.5,flat(0.3),0.35),(28.3,flat(0.3),0.35),(27.5,recordscratch(),0.35),(29.7,dundun(),0.3),(30.7,vineboom(),0.45)],
4:[(2.4,whoosh(1.0),0.35),(3.8,ding(),0.25),(6.6,beep(),0.3),(7.0,beep(),0.3),(7.8,flat(0.4),0.35),(7.85,bonk(),0.35),(8.3,glitch(1.5),0.3),(9.9,vineboom(),0.4),(11.3,flat(0.2),0.25),(11.7,flat(0.2),0.25),(12.1,flat(0.2),0.25),(12.6,sadtrombone(),0.35),(14.6,ding(),0.3),(17.0,dundun(),0.4),(17.4,thud(),0.4),(18.4,bruhnote(),0.35),(19.44,recordscratch(),0.5),(20.6,airhorn(),0.35),(20.9,ding(1318),0.3),(22.2,shimmer(),0.35),(24.5,ding(),0.3),(27.4,flat(0.4),0.3),(28.8,sadtrombone(),0.4),(31.3,ding(),0.3),(32.9,squish(0.6),0.45),(33.2,bonk(),0.3)],
5:[(2.3,gong(),0.3),(3.9,pop(800),0.3),(5.0,gasp(),0.35),(6.3,shimmer(),0.3),(6.6,pop(700),0.25),(6.95,pop(800),0.25),(7.3,pop(900),0.25),(7.65,pop(1000),0.25),(9.8,bubbles(1.3),0.25),(11.5,tick(),0.3),(12.0,tick(),0.3),(12.5,tick(),0.3),(14.2,dundun(),0.4),(15.1,slide(300,1500,0.8),0.3),(16.5,boing(),0.3),(17.15,bonk(),0.35),(17.9,sadtrombone(),0.4),(18.85,vineboom(),0.4),(20.05,dundun(),0.4),(21.2,tick(),0.3),(21.7,tick(),0.3),(22.2,tick(),0.3),(22.7,tick(),0.3),(23.9,whoosh(0.3),0.3),(24.4,whoosh(0.3),0.3),(24.9,whoosh(0.3),0.3),(25.66,recordscratch(),0.45),(26.4,shimmer(),0.35),(27.0,ooh(),0.25)],
6:[(2.3,shimmer(),0.35),(4.0,airhorn(),0.35),(4.2,ooh(),0.3),(5.4,pop(900),0.3),(5.9,pop(1100),0.3),(6.5,pop(800),0.3),(7.1,poof(),0.35),(7.6,bloop(1.2),0.3),(8.0,bloop(1.5),0.3),(11.8,ding(1046),0.3),(12.6,whoosh(0.4),0.25),(13.2,bloop(0.7),0.25),(14.7,bruhnote(),0.2),(16.6,shimmer(),0.3),(18.3,glitch(0.4),0.2),(18.8,ding(880),0.3),(21.0,boing(),0.3),(22.2,airhorn(),0.4),(22.3,ooh(),0.3),(23.2,vineboom(),0.35),(24.3,boing(),0.3)],
7:[(2.2,thud(),0.35),(3.0,pop(900),0.3),(3.8,whoosh(1.2),0.35),(4.2,bubbles(1.5),0.25),(6.8,thud(),0.4),(7.7,thud(),0.4),(9.3,ding(1318),0.35),(9.9,shimmer(),0.35),(11.3,ding(1568),0.25),(13.2,beep(),0.3),(13.8,beep(),0.3),(14.4,beep(),0.3),(15.0,ding(),0.35),(16.0,ding(880),0.3),(16.4,ding(1046),0.3),(16.8,ding(1318),0.3),(17.4,airhorn(),0.35),(20.3,gong(),0.3),(22.5,beep(),0.25),(25.2,tick(),0.5),(26.45,tick(),0.5),(27.5,glitch(0.8),0.35),(27.55,crack(),0.45),(28.3,sadtrombone(),0.3),(29.4,dundun(),0.35),(31.97,vineboom(),0.5),(32.1,ooh(),0.3)],
8:[(0.2,gong(),0.3),(2.6,thud(),0.45),(2.65,bonk(),0.3),(3.4,glitch(0.6),0.25),(5.1,dundun(),0.4),(6.35,flat(0.3),0.3),(7.4,flat(0.3),0.3),(8.4,flat(0.3),0.3),(9.0,tick(),0.3),(9.5,tick(),0.3),(10.0,tick(),0.3),(10.5,tick(),0.3),(11.5,shimmer(),0.35),(13.4,ding(),0.25),(14.2,ding(1174),0.25),(14.9,ding(1318),0.25),(15.6,ding(1568),0.25),(16.85,airhorn(),0.4),(16.9,chaching(),0.3),(18.1,tick(),0.35),(18.55,tick(),0.35),(19.0,tick(),0.35),(19.45,tick(),0.35),(19.9,tick(),0.35),(20.3,bruhnote(),0.4),(21.2,vineboom(),0.4),(23.0,thud(),0.35),(23.3,pop(700),0.3),(24.3,tick(),0.25),(25.3,tick(),0.25),(26.3,tick(),0.25),(27.0,ding(1046),0.3)]}
for c,L in E.items():
    for t,snd,gn in L:P(c,t,snd,gn)
m.save('sfx.wav');print('sfx ok')
