#!/bin/bash
cd /home/claude/ryg-studio
declare -A N=([c0]=663 [c1]=813 [c2]=970 [c3]=919 [c4]=968 [c5]=748 [c6]=940 [c7]=617 [c8]=623)
for c in "$@"; do
  [ -f w_sleep/$c.mp4 ] && continue
  python3 w_sleep/build16.py w_sleep $c.html w_sleep/lib.js w_sleep/lib2.js w_sleep/lib4.js w_sleep/libA.js w_sleep/libD.js w_sleep/libH.js w_sleep/libS.js w_sleep/$c.js
  VW=1920 VH=1080 node cap16.js w_sleep/$c.html video w_sleep/$c.tmp.mp4 ${N[$c]} > w_sleep/log_$c.txt 2>&1 && mv w_sleep/$c.tmp.mp4 w_sleep/$c.mp4
  echo "$c done $(date +%T)" >> w_sleep/progress.txt
done
