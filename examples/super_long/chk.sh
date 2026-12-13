#!/bin/bash
cd /home/claude/ryg-studio
w_sup/build.sh $1 || exit 1
python3 - w_sup/$1.html <<'PY'
import sys,re
s=open(sys.argv[1]).read();m=re.findall(r'<script[^>]*>(.*?)</script>',s,re.S)
js=max(m,key=len);js=re.sub(r'^\s*import .*?;\s*$','',js,flags=re.M)
open('/tmp/claude-0/chk.mjs','w').write(js)
PY
node --check /tmp/claude-0/chk.mjs && echo "OK $1"
