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
m=Mix(J['end']+0.5,77)
def P(c,t,snd,gn):m.put(snd,S[c]+t,gn)
def slam(c):P(c,0.0,whoosh(0.5),0.45);P(c,0.08,thud(),0.45);P(c,0.15,sting(),0.3);P(c,1.9,whoosh(0.4),0.35);P(c,2.0,pop(700),0.3)
for c in range(9):
    src=open(f'c{c}.js').read();ends=[float(x) for x in re.findall(r'^\s*\[([0-9.]+),\(t,a,b\)',src,flags=re.M)]
    for e in ends:
        if c>0 and e<2.1: continue
        P(c,e-0.06,whoosh(0.3),0.3);P(c,e,pop(800+int(e*37)%400),0.16)
for c in range(1,9): slam(c)
def snip():return tick()*0.8
def beat(bpm_t0,t1,rate,c,gn=0.25):
    x=bpm_t0
    while x<t1:P(c,x,tick(),gn);x+=rate
def boomS():x=tt(1.2);return (lp(nz(1.2),3)*env(1.2,0.002,3)*1.4+np.sin(2*np.pi*np.cumsum(60*np.exp(-x*2)+30)/SR)*env(1.2,0.002,3))
def zap():x=tt(0.4);return np.sin(2*np.pi*np.cumsum(1800*np.exp(-x*8)+200)/SR)*env(0.4,0.002,6)*0.6
def heartb():x=tt(0.2);return np.sin(2*np.pi*55*x)*env(0.2,0.002,25)*1.2
def rattle(d=0.8):x=tt(d);return lp(nz(d),3)*(0.5+0.5*np.sign(np.sin(2*np.pi*22*x)))*np.sin(np.pi*x/d)*0.6
E={0:[(0.1,shimmer(),0.3),(0.5,airhorn(),0.3),(1.63,whoosh(0.4),0.4),(1.7,zap(),0.3),(2.5,poof(),0.35),(2.55,slide(1200,400,0.5),0.25),(3.6,stretch(1.0),0.35),(4.4,thud(),0.4),(5.7,sadtrombone(),0.35),(6.3,dundun(),0.3)]+[(6.5+i*0.12,pop(600+i*80),0.25) for i in range(7)]+[(7.9+i*0.22,bonk(),0.18) for i in range(7)]+[(9.7,vineboom(),0.45),(10.6,ding(),0.3)]+[(11.5+i*0.23,pop(800+i*60),0.2) for i in range(7)]+[(14.6,shimmer(),0.3),(17.06,recordscratch(),0.4),(17.1,bruhnote(),0.25)],
1:[(2.1,whoosh(0.8),0.4),(3.9,ding(),0.25),(5.6,tick(),0.3),(6.6,slide(300,1500,2.0),0.25),(8.6,ding(1318),0.35),(9.2,beep(),0.3)]+[(9.3+i*0.35,tick(),0.3) for i in range(7)]+[(12.0,wind(3.5),0.25),(13.8,chaching(),0.25),(14.0,ding(),0.3),(16.0,wind(1.5),0.3),(17.6,pop(700),0.3),(19.5,slide(300,1500,1.5),0.3),(21.2,vineboom(),0.4),(22.0,whoosh(1.2),0.45),(22.5,slide(400,2000,3.0),0.25),(26.2,boomS(),0.5),(26.25,crack(),0.3),(29.4,rattle(0.6),0.4),(29.7,crack(),0.3),(30.0,crack(),0.3),(30.3,crack(),0.3),(30.6,crack(),0.3),(31.4,bubbles(0.5),0.2)]+[(31.8+i*0.35,squish(0.2),0.3) for i in range(5)]+[(32.2,bonk(),0.3),(33.6,slide(1500,300,1.2),0.35),(34.5,fire(1.2),0.4),(35.8,sadtrombone(),0.45),(36.7,recordscratch(),0.5),(37.5,dundun(),0.35)],
2:[(0.3,shimmer(),0.2),(2.4,poof(),0.3),(4.0,slidewhistle(True),0.25),(4.9,ooh(),0.2),(6.1,recordscratch(),0.45),(7.0,shimmer(),0.3),(8.4,ding(),0.35),(9.3,whoosh(0.8),0.3),(11.1,whoosh(0.8),0.3),(13.2,bonk(),0.35),(14.3,dundun(),0.4),(15.2,gasp(),0.35),(16.3,beep(),0.25),(17.2,shimmer(),0.3),(18.7,vineboom(),0.4),(21.2,dundun(),0.4),(22.3,boing(),0.35),(23.8,munch(),0.4),(24.2,munch(),0.4)]+[(24.4+i*0.6,ooh(),0.2) for i in range(2)]+[(26.0,honk(),0.3),(27.3,bruhnote(),0.4),(27.4,poof(),0.3)],
3:[(2.2,slidewhistle(False,1.6),0.35),(4.4,boing(),0.3),(5.0,wind(2.3),0.3),(7.6,pop(900),0.3),(8.4,squish(0.4),0.25),(9.8,ding(),0.3),(10.6,thud(),0.25),(11.4,ding(1318),0.3)]+[(12.1+i*0.12,heartb(),0.25) for i in range(23)]+[(15.6+i*0.25,munch(),0.35) for i in range(10)]+[(18.4,wind(2.2),0.3),(19.5,crack(),0.2),(20.7,dundun(),0.35),(21.5,pop(1200),0.4),(22.15,wind(0.6),0.35),(22.8,munch(),0.4),(23.1,munch(),0.4),(23.4,munch(),0.4),(23.7,munch(),0.4),(24.5,slide(1500,300,2.0),0.3),(26.4,splashS(),0.5),(26.45,thud(),0.4)],
4:[(2.1,stretch(1.8),0.4),(2.4,thud(),0.35),(4.1,slide(300,1200,1.2),0.3),(5.8,airhorn(),0.35),(6.9,dundun(),0.3)]+[(8.2+i*0.03,tick(),0.15) for i in range(80)]+[(10.9,ding(1318),0.35),(12.0,chaching(),0.25)]+[(13.0+i*0.034,pop(500+(i%7)*90),0.08) for i in range(100)]+[(16.5,vineboom(),0.45),(18.3,slide(300,1200,0.8),0.3),(20.0,slide(300,600,0.6),0.3),(21.0,dundun(),0.4),(22.3,thud(),0.5),(22.8,thud(),0.5),(23.11,crack(),0.6),(23.15,bonk(),0.3),(24.0,ding(),0.3),(25.4,bubbles(3.5),0.3),(27.5,ooh(),0.2)],
5:[(0.5,airhorn(),0.3),(2.3,boing(),0.3),(4.0,stretch(0.9),0.35),(4.9,ding(),0.25),(5.6,thud(),0.45),(6.5,chaching(),0.2),(8.3,bonk(),0.3),(9.0,pop(800),0.3),(9.2,pop(900),0.3)]+[(10.3+i*0.1,whoosh(0.15),0.15) for i in range(7)]+[(11.5,slide(300,1500,2.0),0.25),(13.35,crack(),0.6),(13.4,squish(0.6),0.5),(13.5,thud(),0.4),(16.0,rattle(1.5),0.3),(17.4,crack(),0.4),(18.0,thud(),0.45),(18.5,thud(),0.45),(19.2,sadtrombone(),0.35),(20.3,boing(),0.3),(21.3,boing(),0.3),(22.3,ding(),0.3),(24.0,squish(0.8),0.3),(25.0,bonk(),0.3),(26.3,whoosh(1.2),0.5),(26.4,slidewhistle(True,1.0),0.35),(27.2,ooh(),0.25)],
6:[(2.3,shimmer(1.2),0.35),(4.2,squish(0.3),0.3),(5.0,shimmer(),0.35),(5.4,ding(1568),0.3)]+[(6.0+i*0.15,bloop(1.0+i*0.05),0.15) for i in range(18)]+[(9.2,dundun(),0.4),(9.5,beep(),0.3),(10.0,beep(),0.3),(11.8,vineboom(),0.35),(12.8,slide(1200,300,1.4),0.3),(14.5,chaching(),0.2)]+[(15.3+i*0.12,pop(700+i*40),0.2) for i in range(16)]+[(18.8,growl(1.2),0.4),(20.0,growl(0.9),0.35),(21.6,squish(0.4),0.25),(22.0,ding(880),0.25),(22.45,thud(),0.45),(22.5,bruhnote(),0.35),(23.1,sadtrombone(),0.4)],
7:[(2.2,zap(),0.3),(3.0,shimmer(1.0),0.3),(4.0,whoosh(0.8),0.35),(4.3,zap(),0.35)]+[(5.2+i*0.45,beep(),0.22) for i in range(5)]+[(7.5,glitch(0.6),0.25),(8.4,pop(800),0.3),(9.5,ding(),0.25),(11.3,whoosh(1.0),0.3),(12.0,zap(),0.3)]+[(13.3+i*0.07,tick(),0.15) for i in range(30)]+[(15.5,chaching(),0.2),(15.6,vineboom(),0.45),(17.5,slide(300,1500,2.0),0.25),(19.9,airhorn(),0.3),(20.0,ooh(),0.25),(21.3,sadtrombone(),0.35),(22.1,dundun(),0.45),(24.1,zap(),0.3),(24.3,shimmer(),0.3),(25.4,recordscratch(),0.35)],
8:[(2.2,dundun(),0.35)]+[(2.6+i*0.4,tick(),0.3) for i in range(5)]+[(4.6,sadtrombone(),0.45),(4.55,thud(),0.4),(6.3,airhorn(),0.45),(6.35,ding(1318),0.3),(6.8,recordscratch(),0.45),(8.0,shimmer(),0.35),(8.5,ding(),0.3),(9.6,vineboom(),0.45),(10.6,whoosh(0.8),0.3),(11.0,bubbles(1.5),0.25),(12.6,ding(1568),0.25),(14.2,wind(3.0),0.2),(15.5,bonk(),0.25),(17.9,boing(),0.3),(18.5,honk(),0.25),(21.0,slide(300,1200,1.0),0.3),(22.5,sadtrombone(),0.3),(24.0,dundun(),0.35),(25.8,airhorn(),0.45),(26.0,ooh(),0.3)]+[(26.8+i*0.3,ding(1046+i*200),0.25) for i in range(4)]+[(29.1,poof(),0.45),(29.2,boing(),0.25),(30.0,bubbles(1.5),0.3),(31.0,shimmer(),0.35),(31.8,bruhnote(),0.45),(32.1,squish(0.5),0.3),(32.9,airhorn(),0.4),(33.0,ooh(),0.3),(33.2,chaching(),0.25),(34.5,ding(1568),0.25)]}
for c,L in E.items():
    for t,snd,gn in L:P(c,t,snd,gn)
m.save('sfx.wav');print('sfx ok')
