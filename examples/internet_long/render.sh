#!/bin/bash
cd /home/claude/ryg-studio
declare -A N=([c0]=554 [c1]=1228 [c2]=844 [c3]=959 [c4]=1022 [c5]=876 [c6]=774 [c7]=974 [c8]=832)
for c in "$@"; do
  [ -f w_net/$c.mp4 ] && continue
  python3 w_net/build16.py w_net $c.html w_net/lib.js w_net/lib2.js w_net/lib4.js w_net/libA.js w_net/libD.js w_net/libH.js w_net/libS.js w_net/libC.js w_net/libG.js w_net/libSp.js w_net/libE.js w_net/libM.js w_net/libN.js w_net/$c.js
  VW=1920 VH=1080 node cap16.js w_net/$c.html video w_net/$c.tmp.mp4 ${N[$c]} > w_net/log_$c.txt 2>&1 && mv w_net/$c.tmp.mp4 w_net/$c.mp4
  echo "$c done $(date +%T)" >> w_net/progress.txt
done
