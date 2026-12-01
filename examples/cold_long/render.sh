#!/bin/bash
cd /home/claude/ryg-studio
declare -A N=([c0]=632 [c1]=1129 [c2]=925 [c3]=900 [c4]=803 [c5]=801 [c6]=871 [c7]=887 [c8]=752)
for c in "$@"; do
  [ -f w_cold/$c.mp4 ] && continue
  python3 w_cold/build16.py w_cold $c.html w_cold/lib.js w_cold/lib2.js w_cold/lib4.js w_cold/libA.js w_cold/libD.js w_cold/libH.js w_cold/libS.js w_cold/libC.js w_cold/$c.js
  VW=1920 VH=1080 node cap16.js w_cold/$c.html video w_cold/$c.tmp.mp4 ${N[$c]} > w_cold/log_$c.txt 2>&1 && mv w_cold/$c.tmp.mp4 w_cold/$c.mp4
  echo "$c done $(date +%T)" >> w_cold/progress.txt
done
