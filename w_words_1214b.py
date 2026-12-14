import json,subprocess
# Dec 14 10 AM run: word timings from the speech generation's own word list, scaled by the atempo factor
SP={'elevator':1.05,'dunes':1.0,'nosleep':1.0}
D={
'elevator':"What 0 .24|should .32 .4|you .48 .64|do .76 .88|if .96 1.04|you 1.08 1.12|get 1.2 1.28|stuck 1.36 1.6|in 1.64 1.68|an 1.76 1.84|elevator? 1.88 2.88|Don't 2.96 3.2|pry 3.28 3.44|the 3.52 3.6|doors 3.8 4|or 4.08 4.16|climb 4.24 4.48|out 4.56 4.64|the 4.68 4.72|roof 4.8 5.04|hatch! 5.08 5.88|One: 6.32 6.88|hit 6.96 7.04|the 7.12 7.36|alarm 7.6 7.68|or 7.76 7.88|call 8 8.08|button. 8.32 8.96|Two: 9.2 9.76|breathe. 9.92 10.8|It 10.88 10.96|has 11.12 11.2|air 11.28 11.36|vents 11.68 11.76|and 11.84 11.88|safety 11.92 12.32|brakes. 12.4 13.36|Three: 13.52 14.08|wait 14.24 14.32|for 14.4 14.48|help, 14.72 14.96|and 15.04 15.16|call 15.28 15.36|911 15.6 16.12|in 16.16 16.24|an 16.32 16.64|emergency. 16.96 17.68|Which 17.76 17.92|makes 18 18.16|you 18.32 18.48|wonder... 18.64 18.96",
'dunes':"Why 0 .2|do .24 .3|some .32 .66|sand .72 1.06|dunes 1.12 1.48|sing, 1.52 1.92|like 2.24 2.45|in 2.48 2.54|Dune? 2.56 3.04|When 3.68 3.84|dry 3.92 4.16|sand 4.24 4.56|avalanches 4.64 5.28|down 5.36 5.44|a 5.52 5.6|dune, 5.68 6.4|billions 6.48 6.88|of 6.96 7.04|grains 7.12 7.52|slide 7.6 7.92|in 8.04 8.16|sync, 8.32 8.72|and 8.76 8.8|the 8.88 9.04|dune 9.08 9.36|acts 9.44 9.68|like 9.72 9.76|a 9.84 10|giant 10.08 10.4|speaker. 10.48 11.44|It 11.52 11.6|hums 11.68 11.92|a 12 12.08|deep 12.16 12.4|note 12.48 12.72|around 12.88 13.04|a 13.12 13.2|hundred 13.24 13.6|hertz, 13.733 14.24|and 14.28 14.32|you 14.4 14.48|can 14.56 14.64|hear 14.72 14.8|it 14.88 14.96|for 15.08 15.2|miles! 15.28 16.32|Which 16.44 16.56|makes 16.64 16.8|you 16.88 16.96|wonder... 17.04 17.76",
'nosleep':"What 0 .16|would .24 .32|happen .4 .72|if .8 .96|you 1 1.04|never 1.2 1.44|had 1.52 1.68|to 1.72 1.76|sleep 1.84 2.08|again? 2.16 2.72|You'd 2.96 3.12|gain 3.2 3.36|almost 3.44 3.76|three 3.84 4.08|thousand 4.32 4.72|hours 4.8 5.12|a 5.2 5.32|year! 5.44 6.04|But 6.32 6.4|sleep 6.48 6.88|is 6.96 7.04|when 7.12 7.2|your 7.28 7.36|brain 7.52 7.68|saves 7.76 8|memories 8.08 8.56|and 8.64 8.72|takes 8.84 8.96|out 9.04 9.12|the 9.2 9.28|trash. 9.52 10.04|The 10.32 10.4|record 10.6 10.8|is 10.88 10.96|eleven 11.12 11.44|days 11.52 11.76|awake, 11.84 12.4|and 12.44 12.48|he 12.56 12.64|started 12.8 12.96|hallucinating 13.08 13.76|and 13.8 13.84|forgetting 13.92 14.4|things. 14.48 15.04|Which 15.28 15.44|makes 15.52 15.68|you 15.76 15.84|wonder... 15.92 16.64",
}
for k,s in D.items():
    ws=[]
    for it in s.split('|'):
        w,a,b=it.rsplit(' ',2);ws.append({"text":w,"type":"word","start":round(float(a)/SP[k],3),"end":round(float(b)/SP[k],3)})
    json.dump({"words":ws},open(f'w_{k}/words_raw.json','w'))
    af=f'atempo={SP[k]}' if SP[k]!=1.0 else 'anull'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'w_{k}/vo_raw.mp3','-af',af,'-c:a','libmp3lame','-b:a','192k',f'w_{k}/vo.mp3'])
    d=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'w_{k}/vo.mp3'],capture_output=True,text=True).stdout.strip()
    print(k,d,' '.join(f"{x['text']}@{x['start']}" for x in ws))
