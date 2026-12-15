import json,subprocess
# Dec 15 10 AM run: word timings straight from the speech generations' own word lists
SP={'sneeze':1.05,'winter':1.04,'concert':1.06}
D={
'sneeze':"What 0 .16|would .24 .32|happen .4 .72|if .84 .96|everyone 1.04 1.44|on 1.52 1.6|Earth 1.68 1.92|sneezed 2 2.48|at 2.52 2.56|the 2.64 2.72|same 2.8 3.04|time? 3.24 3.92|Eight 4.04 4.16|billion 4.4 4.8|achoos! 5 6|Each 6.08 6.24|sneeze 6.32 6.64|cloud 6.8 6.96|can 7.04 7.12|drift 7.2 7.52|eight 7.6 7.68|meters, 7.84 8.48|so 8.6 8.72|every 8.8 9.12|crowd 9.2 9.52|gets 9.64 9.76|misted. 9.893 10.56|But 10.64 10.72|saying 10.8 11.12|\"bless 11.36 11.68|you\" 11.76 12|to 12.08 12.16|everyone, 12.24 12.96|one 13.04 13.2|per 13.28 13.44|second? 13.52 14.32|That 14.4 14.48|takes 14.6 14.72|over 14.88 15.04|two 15.16 15.28|hundred 15.36 15.52|fifty 15.76 16.08|years. 16.24 17.04",
'winter':"Why 0 .16|do .24 .28|you .32 .4|get .48 .56|sick .72 .96|more 1.04 1.2|in 1.24 1.28|winter? 1.44 1.84|Not 2.4 2.56|because 2.68 2.8|of 2.88 2.92|the 2.96 3.04|cold 3.12 3.28|itself. 3.36 4.24|Everyone's 4.48 4.96|packed 5.12 5.28|inside, 5.56 6|sharing 6.08 6.32|the 6.4 6.56|same 6.72 6.88|air. 6.96 7.76|Dry 7.92 8.08|winter 8.16 8.48|air 8.56 8.72|helps 8.8 9.04|flu 9.12 9.28|viruses 9.36 9.84|survive 9.96 10.32|longer. 10.4 11.28|And 11.36 11.44|a 11.493 11.547|chilly 11.6 11.92|nose? 12 12.88|Its 13 13.12|germ-fighting 13.2 13.76|defenses 13.84 14.4|drop 14.48 14.72|by 14.8 14.88|about 15.08 15.28|forty 15.4 15.56|percent. 15.6 16.4",
'concert':"What 0 .24|should .32 .4|you .48 .56|do .64 .8|if .88 .96|you 1.04 1.12|lose 1.2 1.36|your 1.44 1.52|friends 1.6 1.92|at 1.96 2|a 2.08 2.16|huge 2.24 2.56|concert? 2.64 3.2|Don't 3.68 3.92|wander 3.96 4.24|around 4.32 4.64|screaming 4.72 5.2|their 5.28 5.36|names. 5.44 6.4|One: 6.88 7.36|pick 7.44 7.52|a 7.56 7.6|meet-up 7.76 8.08|spot 8.24 8.32|before 8.64 8.68|the 8.72 8.8|show. 9.12 9.84|Two: 10 10.72|text, 10.96 11.28|don't 11.36 11.52|call. 11.84 12.4|Texts 12.56 12.8|squeeze 13.28 13.36|through 13.52 13.6|jammed 13.76 14|networks. 14.4 15.28|Three: 15.44 16|go 16.08 16.12|to 16.16 16.24|the 16.28 16.32|spot, 16.72 16.92|and 16.96 17.12|stay 17.28 17.44|put. 17.68 18",
}
for k,s in D.items():
    ws=[]
    for it in s.split('|'):
        w,a,b=it.rsplit(' ',2);ws.append({"text":w,"type":"word","start":round(float(a)/SP[k],3),"end":round(float(b)/SP[k],3)})
    json.dump({"words":ws},open(f'w_{k}/words_raw.json','w'))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'w_{k}/vo_raw.mp3','-af',f'atempo={SP[k]}','-c:a','libmp3lame','-b:a','192k',f'w_{k}/vo.mp3'])
    d=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'w_{k}/vo.mp3'],capture_output=True,text=True).stdout.strip()
    print(k,d,' '.join(f"{x['text']}@{x['start']}" for x in ws))
