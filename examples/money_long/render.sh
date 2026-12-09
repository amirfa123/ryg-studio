#!/bin/bash
cd /home/claude/ryg-studio
declare -A N=([c0]=538 [c1]=870 [c2]=915 [c3]=909 [c4]=914 [c5]=863 [c6]=878 [c7]=854 [c8]=654)
for c in "$@"; do
  [ -f w_mil/$c.mp4 ] && continue
  python3 w_mil/build16.py w_mil $c.html w_mil/lib.js w_mil/lib2.js w_mil/lib4.js w_mil/libA.js w_mil/libD.js w_mil/libH.js w_mil/libS.js w_mil/libC.js w_mil/libG.js w_mil/libSp.js w_mil/libE.js w_mil/libM.js w_mil/$c.js
  VW=1920 VH=1080 node cap16.js w_mil/$c.html video w_mil/$c.tmp.mp4 ${N[$c]} > w_mil/log_$c.txt 2>&1 && mv w_mil/$c.tmp.mp4 w_mil/$c.mp4
  echo "$c done $(date +%T)" >> w_mil/progress.txt
done
