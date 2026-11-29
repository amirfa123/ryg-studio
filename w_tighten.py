#!/usr/bin/env python3
"""usage: w_tighten.py in.mp3 out.wav [cuts.json]
Cuts every pause longer than 0.3 s down to 0.15 s (keeps 0.075 s each side), trims lead/tail silence.
Writes cuts.json (list of [orig_time, removed_seconds]) so word timings from a transcript of the ORIGINAL
can be mapped exactly onto the tightened audio with remap(t)."""
import sys,subprocess,re,json
src,dst=sys.argv[1],sys.argv[2];cj=sys.argv[3] if len(sys.argv)>3 else dst.rsplit('.',1)[0]+'_cuts.json'
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src],capture_output=True,text=True).stdout)
log=subprocess.run(['ffmpeg','-i',src,'-af','silencedetect=noise=-40dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
S=[float(x) for x in re.findall(r'silence_start: ([0-9.]+)',log)];E=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',log)]
if len(E)<len(S):E.append(dur)
keep=[];cuts=[];pos=0.0
for s,e in zip(S,E):
    if s<=0.01:pos=max(0,e-0.05);cuts.append([0.0,pos]);continue   # lead
    if e>=dur-0.01:keep.append((pos,s+0.15));pos=None;break          # tail
    a,b=s+0.075,e-0.075
    if b>a:keep.append((pos,a));cuts.append([a,b-a]);pos=b
if pos is not None:keep.append((pos,dur))
fl=''.join(f'[0:a]atrim={a:.4f}:{b:.4f},asetpts=PTS-STARTPTS[s{i}];' for i,(a,b) in enumerate(keep))+''.join(f'[s{i}]' for i in range(len(keep)))+f'concat=n={len(keep)}:v=0:a=1[o]'
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-filter_complex',fl,'-map','[o]','-ar','44100',dst],check=True)
json.dump(cuts,open(cj,'w'))
out=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',dst],capture_output=True,text=True).stdout)
print(f'{src} {dur:.2f}s -> {dst} {out:.2f}s, {len(cuts)} pauses cut, {sum(c[1] for c in cuts):.2f}s removed')
