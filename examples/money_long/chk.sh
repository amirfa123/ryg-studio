#!/bin/bash
# usage: w_mil/chk.sh cN  -> syntax + duplicate-declaration check of the built page script
cd /home/claude/ryg-studio
python3 w_mil/build16.py w_mil $1.html w_mil/lib.js w_mil/lib2.js w_mil/lib4.js w_mil/libA.js w_mil/libD.js w_mil/libH.js w_mil/libS.js w_mil/libC.js w_mil/libG.js w_mil/libSp.js w_mil/libE.js w_mil/libM.js w_mil/$1.js || exit 1
python3 - w_mil/$1.html <<'PY'
import sys,re
s=open(sys.argv[1]).read();m=re.findall(r'<script type="module">(.*?)</script>',s,re.S) or re.findall(r'<script[^>]*>(.*?)</script>',s,re.S)
js=max(m,key=len);js=re.sub(r'^\s*import .*?;\s*$','',js,flags=re.M)
open('/tmp/claude-0/chk.mjs','w').write(js)
PY
node --check /tmp/claude-0/chk.mjs && echo "OK $1"
