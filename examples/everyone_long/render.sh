#!/bin/bash
cd /home/claude/ryg-studio
declare -A N=([c0]=681 [c1]=1009 [c2]=1094 [c3]=1160 [c4]=1159 [c5]=932 [c6]=901 [c7]=959)
for c in "$@"; do
  [ -f w_all/$c.mp4 ] && continue
  python3 w_all/build16.py w_all $c.html w_all/lib.js w_all/lib2.js w_all/lib4.js w_all/libA.js w_all/libD.js w_all/libH.js w_all/libS.js w_all/libC.js w_all/libG.js w_all/libSp.js w_all/libE.js w_all/$c.js
  VW=1920 VH=1080 node cap16.js w_all/$c.html video w_all/$c.tmp.mp4 ${N[$c]} > w_all/log_$c.txt 2>&1 && mv w_all/$c.tmp.mp4 w_all/$c.mp4
  echo "$c done $(date +%T)" >> w_all/progress.txt
done
