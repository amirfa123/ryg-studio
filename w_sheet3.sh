#!/bin/bash
# usage: w_sheet3.sh w_slug "t1,...,t12"  -> 2-row contact sheet (6 per row) at $d/sheet.jpg
d=$1; ts=$2
cat w_lib.js $d/body.js > $d/full.js && python3 build.py $d $d/full.js || exit 1
rm -f $d/st_*.jpg
node cap.js $d/video.html stills "$ts" $d/st 2>&1 | grep -iv "^$" | grep -i "error\|exception" | head -10
python3 - "$d" "$ts" <<'P'
import sys,glob
from PIL import Image
d,ts=sys.argv[1],sys.argv[2].split(',')
ims=[]
for t in ts:
    s=t if '.' in t else t
    f=f'{d}/st_{s}.jpg'
    try:ims.append(Image.open(f).resize((300,533)))
    except Exception:
        try: ims.append(Image.open(f'{d}/st_{float(t):g}.jpg').resize((300,533)))
        except Exception: ims.append(Image.new('RGB',(300,533),'red'))
n=6;rows=(len(ims)+n-1)//n
S=Image.new('RGB',(300*n,533*rows),'black')
for i,im in enumerate(ims):S.paste(im,((i%n)*300,(i//n)*533))
S.save(f'{d}/sheet.jpg',quality=85)
P
