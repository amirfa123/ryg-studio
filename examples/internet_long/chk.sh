#!/bin/bash
# usage: w_net/chk.sh cN  -> syntax + duplicate-declaration check of the built page script
cd /home/claude/ryg-studio
python3 w_net/build16.py w_net $1.html w_net/lib.js w_net/lib2.js w_net/lib4.js w_net/libA.js w_net/libD.js w_net/libH.js w_net/libS.js w_net/libC.js w_net/libG.js w_net/libSp.js w_net/libE.js w_net/libM.js w_net/libN.js w_net/$1.js || exit 1
python3 - w_net/$1.html <<'PY'
import sys,re
s=open(sys.argv[1]).read();m=re.findall(r'<script type="module">(.*?)</script>',s,re.S) or re.findall(r'<script[^>]*>(.*?)</script>',s,re.S)
js=max(m,key=len);js=re.sub(r'^\s*import .*?;\s*$','',js,flags=re.M)
open('/tmp/claude-0/chk.mjs','w').write(js)
PY
node --check /tmp/claude-0/chk.mjs && echo "OK $1"
