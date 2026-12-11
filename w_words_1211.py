import json,sys
D={
'ice':"""What 0 .16|should .24 .4|you .44 .48|do .64 .8|if .88 .96|you 1.04 1.12|start 1.24 1.36|slipping 1.44 1.76|on 1.84 1.92|ice? 2 2.68|Don't 2.96 3.12|walk 3.2 3.36|normally, 3.44 4.16|big 4.24 4.4|steps 4.48 4.88|send 5 5.12|you 5.24 5.36|flying! 5.4 6|Walk 6.48 6.72|like 6.8 6.88|a 6.92 6.96|penguin: 7.04 7.92|short, 8.08 8.4|flat 8.48 8.72|steps, 8.8 9.44|feet 9.48 9.68|pointed 9.8 10|out, 10.08 10.56|arms 10.72 10.88|out, 10.96 11.36|hands 11.52 11.68|out 11.72 11.76|of 11.84 11.88|your 11.92 12|pockets. 12.08 12.8|Falling 13.04 13.36|anyway? 13.44 14.08|Tuck 14.32 14.48|your 14.56 14.64|chin, 14.72 15.2|bend 15.28 15.44|your 15.52 15.6|knees, 15.68 16.08|and 16.16 16.24|land 16.32 16.56|on 16.6 16.64|your 16.72 16.88|side, 16.96 17.52|not 17.6 17.76|your 17.84 17.92|wrists. 18 18.68|Which 18.96 19.12|makes 19.2 19.36|you 19.44 19.6|wonder... 19.76 20.4""",
'rewind':"""Is 0 .16|it .24 .32|possible .56 .8|to .88 .96|rewind 1.04 1.52|time, 1.6 2.24|like 2.32 2.4|in 2.44 2.48|Fortnite's 2.56 3|finale? 3.04 3.52|Almost 4 4.4|every 4.48 4.72|law 4.8 4.96|of 5.04 5.12|physics 5.32 5.52|works 5.6 5.84|backwards... 5.92 6.96|except 7.16 7.36|one: 7.44 8.16|entropy. 8.44 9|Eggs 9.28 9.52|scramble, 9.6 10.32|but 10.4 10.48|they 10.6 10.72|never 10.8 11.04|unscramble. 11.12 12.24|But 12.32 12.4|time 12.52 12.64|travel 12.72 13.04|into 13.16 13.28|the 13.36 13.44|future 13.68 13.92|is 14 14.08|real! 14.24 14.96|GPS 15.28 15.84|satellite 15.92 16.24|clocks 16.32 16.64|run 16.72 16.8|about 16.88 17.2|38 17.28 17.68|microseconds 17.76 18.4|a 18.48 18.56|day 18.72 18.88|fast, 18.96 19.6|so 19.68 19.92|we 19.96 20|have 20.08 20.16|to 20.24 20.32|correct 20.48 20.64|them. 20.72 21.28|Which 21.36 21.44|makes 21.52 21.68|you 21.76 21.84|wonder... 21.973 22.56""",
}
for k,s in D.items():
    ws=[]
    for it in s.split('|'):
        w,a,b=it.rsplit(' ',2);ws.append({"text":w,"type":"word","start":round(float(a)/1.06,3),"end":round(float(b)/1.06,3)})
    json.dump({"words":ws},open(f'w_{k}/words_raw.json','w'))
    print(k,[(x['text'],x['start']) for x in ws if x['text'][0].isupper() or x['text'][0].isdigit()], ws[-1]['end'])
