import json,subprocess
SP={'test':1.08,'stitch':1.08,'tall':1.03}
D={
'test':"What 0 .16|should .24 .4|you .44 .48|do .64 .8|if .88 .96|you 1.04 1.12|bomb 1.2 1.44|a 1.52 1.56|big 1.6 1.76|test? 1.84 2.56|Don't 2.8 2.96|hide 3.12 3.28|it 3.36 3.44|under 3.52 3.6|the 3.68 3.76|mattress! 3.84 4.48|One: 5.04 5.84|breathe. 5.88 6.88|One 6.96 7.12|test 7.2 7.52|rarely 7.68 8.08|sinks 8.16 8.4|your 8.48 8.56|whole 8.64 8.8|grade. 8.88 9.84|Two: 10 10.64|ask 10.76 10.88|your 10.96 11.04|teacher 11.12 11.36|what 11.44 11.6|you 11.64 11.68|missed. 11.76 12.72|Three: 12.88 13.52|quiz 13.64 13.76|yourself 13.84 14.4|instead 14.56 14.72|of 14.8 14.88|rereading. 14.92 15.84|Science 15.92 16.24|says 16.32 16.48|it 16.56 16.72|sticks 16.8 17.2|way 17.32 17.44|better. 17.52 18.08",
'stitch':"Why 0 .24|do .28 .32|you .36 .4|get .48 .56|a .6 .64|stitch .8 1.04|in 1.12 1.16|your 1.2 1.28|side 1.36 1.6|when 1.68 1.76|you 1.8 1.84|run? 1.92 2.52|Seventy 2.8 3.12|percent 3.2 3.44|of 3.52 3.6|runners 3.68 4|get 4.08 4.16|one 4.24 4.48|every 4.56 4.8|year. 4.96 5.52|Best 5.76 5.92|guess: 6 6.8|the 6.88 6.96|lining 7.12 7.28|inside 7.44 7.6|your 7.68 7.76|belly 7.84 8.08|gets 8.16 8.4|irritated, 8.48 9.2|rubbing 9.28 9.6|with 9.68 9.84|every 9.92 10.16|step. 10.24 10.88|Big 11.12 11.28|meal 11.36 11.52|before? 11.6 12.28|Way 12.56 12.8|worse. 12.88 13.56|Fix 13.84 14.08|it: 14.16 14.72|slow 14.8 15.04|down, 15.12 15.76|breathe 15.84 16.16|deep, 16.32 16.88|press 17.04 17.2|the 17.24 17.28|spot. 17.36 18",
'tall':"What 0 .16|would .24 .32|happen .4 .64|if .72 .8|you .88 .96|woke 1.04 1.12|up 1.2 1.44|seven 1.56 1.68|foot 1.84 2.08|four, 2.16 2.64|like 2.72 2.8|Wembanyama? 2.88 4|Bonk! 4.12 4.48|Doorways 4.96 5.36|are 5.44 5.52|only 5.68 5.84|six 5.92 6.08|foot 6.16 6.4|eight. 6.48 7.12|Your 7.24 7.36|feet 7.4 7.6|hang 7.68 7.76|off 7.84 7.92|the 8 8.08|bed. 8.16 8.88|You'd 8.92 9.04|need 9.16 9.28|size 9.44 9.6|twenty 9.68 10|shoes, 10.08 10.8|and 10.92 11.04|airplane 11.16 11.52|seats? 11.6 12.32|A 12.36 12.4|nightmare. 12.64 13.68|But 13.72 13.76|hey... 13.84 14.48|the 14.56 14.64|top 14.8 14.96|shelf 15.12 15.28|is 15.36 15.68|finally 15.88 16.08|yours. 16.16 16.96",
}
for k,s in D.items():
    ws=[]
    for it in s.split('|'):
        w,a,b=it.rsplit(' ',2);ws.append({"text":w,"type":"word","start":round(float(a)/SP[k],3),"end":round(float(b)/SP[k],3)})
    json.dump({"words":ws},open(f'w_{k}/words_raw.json','w'))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'w_{k}/vo_raw.mp3','-af',f'atempo={SP[k]}','-c:a','libmp3lame','-b:a','192k',f'w_{k}/vo.mp3'])
    d=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'w_{k}/vo.mp3'],capture_output=True,text=True).stdout.strip()
    print(k,d,' '.join(f"{x['text']}@{x['start']}" for x in ws))
