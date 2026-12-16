import json,subprocess
SP={'food':1.05,'sword':1.0,'hippo':1.03}
D={
'food':"What 0 .16|should .24 .32|you .4 .48|do .56 .72|if .8 .88|you .96 1.04|get 1.12 1.2|food 1.28 1.52|poisoning? 1.6 2.48|Don't 2.56 2.8|chug 2.84 3.04|a 3.12 3.16|whole 3.2 3.44|bottle! 3.52 4.56|One: 4.64 5.36|tiny 5.52 5.68|sips 5.84 6|of 6.08 6.16|water, 6.24 6.88|often. 6.96 7.84|Two: 8 8.64|rest, 8.88 9.36|then 9.44 9.6|bland 9.68 10.08|food, 10.16 10.64|like 10.76 10.88|toast. 11.08 11.84|Three: 11.92 12.64|high 12.72 12.88|fever, 12.96 13.6|bloody 13.68 13.92|poop, 14 14.48|or 14.6 14.72|can't 14.88 15.04|keep 15.12 15.28|water 15.36 15.6|down? 15.76 16.32|Get 16.4 16.48|to 16.56 16.64|a 16.68 16.72|doctor. 16.8 17.52",
'sword':"Could 0 .16|a .24 .32|sword .48 .64|really .8 1.04|slice 1.2 1.44|a 1.52 1.6|boulder, 1.68 2.32|like 2.4 2.48|in 2.56 2.64|Demon 2.72 2.96|Slayer? 3.04 3.84|Nope! 3.92 4.32|Granite 4.8 5.12|is 5.2 5.44|packed 5.6 5.76|with 5.84 5.92|quartz, 6 6.64|which 6.72 6.8|is 6.88 6.96|harder 7.08 7.28|than 7.36 7.44|most 7.56 7.68|steel. 7.88 8.48|Your 8.56 8.64|blade 8.8 8.96|just 9.04 9.28|chips. 9.36 10.24|Real 10.32 10.56|quarries 10.6 11.04|cut 11.12 11.2|it 11.24 11.28|with 11.4 11.52|diamond-studded 11.72 12.32|wire... 12.4 13.12|and 13.2 13.28|even 13.44 13.6|that 13.72 13.84|takes 13.92 14.08|over 14.16 14.32|an 14.4 14.48|hour. 14.56 15.28",
'hippo':"Could 0 .16|you .24 .32|outrun .4 .72|a .8 .84|hippo? .88 1.76|Probably 2 2.24|not! 2.4 2.96|This 3.2 3.36|three-ton 3.44 3.92|tank 4 4.32|charges 4.4 4.8|at 4.84 4.88|about 4.96 5.2|19 5.36 5.76|miles 5.92 6.16|an 6.24 6.32|hour. 6.48 7.04|That's 7.12 7.28|faster 7.32 7.6|than 7.68 7.84|most 7.96 8.08|people 8.16 8.32|can 8.4 8.48|sprint. 8.64 9.28|Hippos 9.52 9.92|cause 10.04 10.16|around 10.24 10.56|500 10.64 11.12|deaths 11.28 11.6|a 11.64 11.68|year. 11.84 12.4|Golden 12.72 13.04|rule: 13.12 13.84|never 13.92 14.16|get 14.24 14.4|between 14.56 14.72|a 14.76 14.8|hippo 14.88 15.28|and 15.36 15.44|the 15.48 15.52|water. 15.6 16.24",
}
for k,s in D.items():
    ws=[]
    for it in s.split('|'):
        w,a,b=it.rsplit(' ',2);ws.append({"text":w,"type":"word","start":round(float(a)/SP[k],3),"end":round(float(b)/SP[k],3)})
    json.dump({"words":ws},open(f'w_{k}/words_raw.json','w'))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'w_{k}/vo_raw.mp3','-af',f'atempo={SP[k]}','-c:a','libmp3lame','-b:a','192k',f'w_{k}/vo.mp3'])
    d=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'w_{k}/vo.mp3'],capture_output=True,text=True).stdout.strip()
    print(k,d,' '.join(f"{x['text']}@{x['start']}" for x in ws))
