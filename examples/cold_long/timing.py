import json,subprocess
d=json.load(open('words_orig.json'));W=[w for w in (d['words'] if isinstance(d,dict) else d) if w.get('type','word')=='word']
cuts=json.load(open('cuts.json'))
def remap(t):
    off=0
    for a,r in cuts:
        if t>=a+r: off+=r
        elif t>a: off+=t-a
    return t-off
# chapter first words (orig start, text)
CHS=[('How',0.0),('Plus',23.76),('Zero',67.52),('Now',101.84),('Minus',135.68),('Minus',165.52),('Minus',194.32),('So',225.28)]
now=[w for w in W if w['text']=='So' and w['start']>255][0];CHS.append(('So',now['start']))
idx=[]
for txt,st in CHS:
    i=[k for k,w in enumerate(W) if w['text']==txt and abs(w['start']-st)<0.05];assert len(i)==1,(txt,st,i);idx.append(i[0])
GAP=1.0
T=[(remap(w['start']),remap(w['end'])) for w in W]
# insertion points in tightened audio: midpoint between prev word end and chapter word start
ins=[]
for c,i in enumerate(idx[1:],1):ins.append(round((T[i-1][1]+T[i][0])/2,3))
out=[];
for k,w in enumerate(W):
    n=sum(1 for p in ins if T[k][0]>p)
    out.append({'text':w['text'],'type':'word','start':round(T[k][0]+n*GAP,3),'end':round(T[k][1]+n*GAP,3)})
json.dump({'words':out},open('words_raw.json','w'))
starts=[0.0]+[round(p+(c)*GAP,3) for c,p in enumerate(ins)]  # chapter page start = insertion point (gap shown as chapter card)
end=out[-1]['end']+0.9
# audio
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','vo.wav'],capture_output=True,text=True).stdout)
segs=[0]+ins+[dur];fl='';parts=[]
for k in range(len(segs)-1):
    fl+=f'[0:a]atrim={segs[k]}:{segs[k+1]},asetpts=PTS-STARTPTS[s{k}];';parts.append(f'[s{k}]')
    if k<len(ins):fl+=f'anullsrc=r=44100:cl=mono,atrim=0:{GAP}[z{k}];';parts.append(f'[z{k}]')
fl+=''.join(parts)+f'concat=n={len(parts)}:v=0:a=1,apad=pad_dur=1[o]'
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','vo.wav','-filter_complex',fl,'-map','[o]','-ac','1','-ar','44100','-t',str(end),'vo_final.wav'],check=True)
json.dump({'starts':starts,'end':round(end,3)},open('timing.json','w'),indent=1)
print(starts,end)
