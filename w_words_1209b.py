import json,sys
D={
'faint':"""What 0 .24|should .32 .4|you .48 .56|do .64 .8|if .88 1.04|someone 1.16 1.28|faints 1.44 1.84|right 1.96 2.08|in 2.16 2.24|front 2.32 2.4|of 2.48 2.56|you? 2.64 3.12|Don't 3.2 3.44|shake 3.52 3.76|them 3.84 3.92|or 4 4.08|yank 4.16 4.4|them 4.48 4.56|up! 4.68 5.36|One: 5.44 6.16|lay 6.24 6.4|them 6.52 6.64|flat 6.8 6.96|on 7.04 7.12|their 7.2 7.28|back. 7.44 8.16|Two: 8.32 8.96|raise 9.08 9.2|their 9.28 9.44|legs 9.56 9.68|about 9.8 9.92|a 10 10.08|foot 10.16 10.48|and 10.56 10.64|loosen 10.72 11.12|tight 11.24 11.36|clothes. 11.48 12.32|Not 12.4 12.48|awake 12.56 12.8|in 12.84 12.88|a 12.92 12.96|minute? 13.04 13.6|Call 13.72 13.84|911! 13.92 15.2|Which 15.32 15.44|makes 15.52 15.68|you 15.76 15.92|wonder... 16.053 16.64""",
'flash':"""What 0 .16|would .24 .32|happen .4 .72|if .84 .96|everyone 1.04 1.44|on 1.56 1.68|Earth 1.84 2|pointed 2.12 2.32|a 2.4 2.48|flashlight 2.64 3.04|at 3.08 3.12|the 3.2 3.28|Moon? 3.44 4.08|Absolutely 4.44 4.8|nothing! 4.88 5.84|By 5.88 5.92|the 6 6.08|time 6.2 6.32|the 6.36 6.4|light 6.48 6.64|gets 6.72 6.96|there, 7.2 7.48|each 7.52 7.68|beam 7.76 8|is 8.12 8.24|wider 8.32 8.64|than 8.72 8.8|Earth 8.88 9.04|itself, 9.16 9.92|so 10 10.08|almost 10.28 10.48|all 10.56 10.64|of 10.72 10.8|it 10.88 10.96|misses. 11.04 11.947|Even 12.053 12.16|scientists' 12.32 12.8|lasers 12.92 13.28|only 13.36 13.52|catch 13.6 13.92|one 14.04 14.16|photon 14.24 14.72|back 14.84 14.96|every 15.04 15.36|few 15.48 15.6|seconds! 16.08 16.64|Which 16.72 16.8|makes 16.92 17.04|you 17.12 17.2|wonder... 17.24 18""",
}
SP=1.06
for k,s in D.items():
    ws=[]
    for it in s.split('|'):
        w,a,b=it.rsplit(' ',2);ws.append({"text":w,"type":"word","start":round(float(a)/SP,3),"end":round(float(b)/SP,3)})
    json.dump({"words":ws},open(f'w_{k}/words_raw.json','w'))
    print(k,[(x['text'],x['start']) for x in ws if x['text'][0].isupper() or x['text'][0].isdigit()], ws[-1]['end'])
