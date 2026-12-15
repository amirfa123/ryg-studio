import json,subprocess
SP={'head':1.08,'hornet':1.05,'luffy':1.03}
D={
'head':"What 0 .24|should .32 .4|you .48 .56|do .64 .8|if .88 .96|you 1.04 1.12|hit 1.2 1.28|your 1.36 1.44|head 1.56 1.68|hard 1.76 2.08|playing 2.24 2.4|sports? 2.48 3.44|Don't 3.52 3.68|just 3.76 3.92|shake 4.04 4.16|it 4.2 4.24|off! 4.4 5.36|One: 5.44 6.16|stop 6.24 6.48|playing. 6.56 7.44|When 7.52 7.6|in 7.68 7.76|doubt, 7.8 8.32|sit 8.4 8.56|it 8.6 8.64|out. 8.72 9.52|Two: 9.68 10.24|tell 10.32 10.48|your 10.56 10.72|coach 10.92 11.12|or 11.2 11.28|a 11.333 11.387|parent. 11.44 12.4|Three: 12.48 13.28|see 13.36 13.44|a 13.52 13.6|doctor 13.8 14|before 14.16 14.32|you 14.4 14.48|play 14.56 14.64|again. 14.84 15.44|Feeling 15.48 15.84|fine 16.04 16.24|doesn't 16.32 16.64|mean 16.76 16.88|you 17 17.12|ARE 17.2 17.44|fine. 17.52 18.08",
'hornet':"Is 0 .12|there .16 .304|a .32 .4|real .48 .74|bug .8 1.04|as 1.12 1.24|scary 1.28 1.6|as 1.68 1.8|the 1.84 1.907|Hunger 1.92 2.24|Games 2.32 2.56|tracker 2.64 2.96|jackers? 3.04 3.76|Meet 4 4.16|the 4.24 4.32|northern 4.48 4.88|giant 4.96 5.28|hornet. 5.36 5.84|Two 6.16 6.32|inches 6.4 6.72|long! 6.88 7.52|Its 7.68 7.92|stinger 8 8.32|punches 8.4 8.72|right 8.96 9.12|through 9.2 9.36|beekeeper 9.48 9.84|suits. 9.92 10.48|A 10.64 10.72|small 10.8 11.04|gang 11.12 11.44|can 11.52 11.6|wipe 11.68 11.84|out 11.92 12|a 12.08 12.16|whole 12.24 12.48|beehive 12.56 13.04|in 13.08 13.12|hours. 13.28 14.04|And 14.24 14.32|it 14.36 14.4|can 14.48 14.56|sting 14.64 14.88|again... 15.12 15.84|and 15.92 16|again. 16.08 16.96",
'luffy':"Could 0 .16|a .2 .24|real .4 .56|person .64 .96|stretch 1.04 1.44|like 1.52 1.6|Luffy 1.76 2.08|from 2.2 2.32|One 2.4 2.48|Piece? 2.56 3.2|Nope! 3.44 4.08|Your 4.2 4.32|bones 4.48 4.64|don't 4.68 4.8|stretch 4.88 5.12|at 5.2 5.28|all. 5.44 5.88|The 6.16 6.2|world's 6.24 6.56|stretchiest 6.64 7.2|skin? 7.4 7.84|Just 8.08 8.32|six 8.4 8.64|inches 8.72 9.04|of 9.08 9.12|stomach 9.2 9.52|skin, 9.6 10.08|from 10.16 10.24|a 10.32 10.4|rare 10.44 10.64|condition. 10.72 11.68|So 11.8 11.92|your 12.08 12.32|mightiest 12.4 12.72|rubber 12.8 13.04|punch... 13.08 13.84|still 14.04 14.24|only 14.32 14.56|reaches 14.6 14.88|arm's 14.96 15.28|length. 15.36 15.92",
}
for k,s in D.items():
    ws=[]
    for it in s.split('|'):
        w,a,b=it.rsplit(' ',2);ws.append({"text":w,"type":"word","start":round(float(a)/SP[k],3),"end":round(float(b)/SP[k],3)})
    json.dump({"words":ws},open(f'w_{k}/words_raw.json','w'))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'w_{k}/vo_raw.mp3','-af',f'atempo={SP[k]}','-c:a','libmp3lame','-b:a','192k',f'w_{k}/vo.mp3'])
    d=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'w_{k}/vo.mp3'],capture_output=True,text=True).stdout.strip()
    print(k,d,' '.join(f"{x['text']}@{x['start']}" for x in ws))
