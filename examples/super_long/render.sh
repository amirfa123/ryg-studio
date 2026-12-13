#!/bin/bash
cd /home/claude/ryg-studio
J=w_sup/timing.json
for c in "$@"; do
  [ -f w_sup/$c.mp4 ] && continue
  i=${c#c}
  N=$(python3 -c "import json;S=json.load(open('$J'));s=S['starts']+[S['end']];print(round((s[$i+1]-s[$i])*30))")
  w_sup/build.sh $c
  VW=1920 VH=1080 node cap16.js w_sup/$c.html video w_sup/$c.tmp.mp4 $N > w_sup/log_$c.txt 2>&1 && mv w_sup/$c.tmp.mp4 w_sup/$c.mp4
  echo "$c done $(date +%T) rc=$?" >> w_sup/progress.txt
done
