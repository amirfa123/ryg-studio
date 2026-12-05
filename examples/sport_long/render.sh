#!/bin/bash
cd /home/claude/ryg-studio
declare -A N=([c0]=729 [c1]=948 [c2]=934 [c3]=853 [c4]=1025 [c5]=826 [c6]=800 [c7]=1068)
for c in "$@"; do
  [ -f w_sport/$c.mp4 ] && continue
  python3 w_sport/build16.py w_sport $c.html w_sport/lib.js w_sport/lib2.js w_sport/lib4.js w_sport/libA.js w_sport/libD.js w_sport/libH.js w_sport/libS.js w_sport/libC.js w_sport/libG.js w_sport/libSp.js w_sport/$c.js
  VW=1920 VH=1080 node cap16.js w_sport/$c.html video w_sport/$c.tmp.mp4 ${N[$c]} > w_sport/log_$c.txt 2>&1 && mv w_sport/$c.tmp.mp4 w_sport/$c.mp4
  echo "$c done $(date +%T)" >> w_sport/progress.txt
done
