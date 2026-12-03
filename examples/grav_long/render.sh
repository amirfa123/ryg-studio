#!/bin/bash
cd /home/claude/ryg-studio
declare -A N=([c0]=618 [c1]=895 [c2]=910 [c3]=1047 [c4]=913 [c5]=1055 [c6]=844 [c7]=963)
for c in "$@"; do
  [ -f w_grav/$c.mp4 ] && continue
  python3 w_grav/build16.py w_grav $c.html w_grav/lib.js w_grav/lib2.js w_grav/lib4.js w_grav/libA.js w_grav/libD.js w_grav/libH.js w_grav/libS.js w_grav/libC.js w_grav/libG.js w_grav/$c.js
  VW=1920 VH=1080 node cap16.js w_grav/$c.html video w_grav/$c.tmp.mp4 ${N[$c]} > w_grav/log_$c.txt 2>&1 && mv w_grav/$c.tmp.mp4 w_grav/$c.mp4
  echo "$c done $(date +%T)" >> w_grav/progress.txt
done
