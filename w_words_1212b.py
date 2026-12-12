import json
D={
'nose':"Why 0 .24|does .32 .4|your .48 .56|nose .72 1.04|run 1.16 1.28|when 1.32 1.36|it's 1.44 1.6|cold? 1.84 2.36|Your 2.64 2.8|nose 2.88 3.2|is 3.28 3.36|a 3.44 3.52|heater 3.56 3.92|and 4 4.08|humidifier, 4.2 5.12|warming 5.16 5.52|every 5.6 5.84|breath 5.92 6.24|to 6.28 6.32|about 6.4 6.64|96 6.8 7.36|degrees. 7.64 8.4|Cold, 8.6 8.96|dry 9.12 9.28|air 9.36 9.68|makes 9.8 9.92|it 10 10.08|pump 10.16 10.32|out 10.4 10.56|extra 10.72 10.88|mucus. 10.96 11.92|Then 12.08 12.24|warm, 12.56 13.04|wet 13.12 13.28|air 13.36 13.6|hits 13.68 13.84|your 13.92 14.08|cold 14.2 14.32|nose 14.4 14.64|tip... 14.72 15.28|and 15.36 15.44|condenses, 15.56 16.4|like 16.48 16.56|a 16.64 16.72|foggy 16.76 17.04|window. 17.24 18|Which 18.08 18.16|makes 18.24 18.4|you 18.48 18.56|wonder... 18.64 19.36",
'narwhal':"What 0 .16|would .24 .32|happen .4 .72|if .76 .8|you .88 .96|had 1 1.04|a 1.12 1.2|tooth 1.28 1.52|like 1.6 1.68|a 1.72 1.76|narwhal? 1.92 2.96|That 3.08 3.2|\"unicorn 3.28 3.84|horn\" 3.92 4.32|is 4.44 4.56|actually 4.64 5.04|a 5.12 5.2|tooth, 5.28 5.92|growing 6.027 6.24|out 6.32 6.4|through 6.48 6.56|its 6.64 6.72|lip, 6.88 7.28|up 7.36 7.44|to 7.56 7.68|9 7.8 7.92|feet 8.08 8.24|long! 8.32 9.12|It's 9.16 9.36|packed 9.48 9.6|with 9.68 9.92|millions 10 10.4|of 10.48 10.56|tiny 10.64 10.96|channels 11.2 11.44|that 11.52 11.6|sense 11.68 11.92|the 12 12.08|water. 12.24 12.88|On 13 13.12|you, 13.2 13.68|every 13.84 14|ice 14.08 14.24|cream 14.32 14.48|would 14.6 14.72|feel 14.8 14.88|like 14.92 14.96|a 15.04 15.2|brain 15.36 15.52|freeze 15.6 15.92|for 15.96 16|your 16.08 16.24|face! 16.32 17.12|Which 17.24 17.36|makes 17.48 17.6|you 17.68 17.76|wonder... 17.84 18.56",
}
for k,s in D.items():
    ws=[]
    for it in s.split('|'):
        w,a,b=it.rsplit(' ',2);ws.append({"text":w,"type":"word","start":round(float(a)/1.06,3),"end":round(float(b)/1.06,3)})
    json.dump({"words":ws},open(f'w_{k}/words_raw.json','w'))
    print(k,' '.join(f"{x['text']}@{x['start']}" for x in ws), ws[-1]['end'])
