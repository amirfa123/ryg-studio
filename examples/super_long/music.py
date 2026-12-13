import subprocess,json
S=json.load(open('timing.json'));st=S['starts']+[S['end']]
TR=['11_Bright_Bounce','10_Funny_Strut','6_Curious_Tiptoe','3_Quirky_Pizzicato','5_Space_Mystery','2_Bouncy_Marimba','8_Wonder_Bounce','9_Curious_Bop','11_Bright_Bounce']
inp=[];fl=''
for i,tr in enumerate(TR):
    a=max(0,st[i]-0.3);b=st[i+1]+0.3;d=b-a
    inp+=['-stream_loop','-1','-i',f'../assets/music_original/{tr}.mp3']
    fl+=f'[{i}:a]aresample=44100,loudnorm=I=-20:TP=-2:LRA=11,atrim=0:{d:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.5,afade=t=out:st={d-0.6:.3f}:d=0.6,adelay={int(a*1000)}:all=1[m{i}];'
fl+=''.join(f'[m{i}]' for i in range(len(TR)))+f'amix=inputs={len(TR)}:normalize=0:duration=longest,atrim=0:{S["end"]}[o]'
subprocess.run(['ffmpeg','-y','-loglevel','error']+inp+['-filter_complex',fl,'-map','[o]','-ac','2','music.wav'],check=True)
print('music ok')
