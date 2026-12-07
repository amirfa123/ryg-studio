#!/bin/bash
cd /home/claude/ryg-studio
for c in "$@"; do
  python3 w_all/build16.py w_all ${c}h.html w_all/lib.js w_all/lib2.js w_all/lib4.js w_all/libA.js w_all/libD.js w_all/libH.js w_all/libS.js w_all/libC.js w_all/libG.js w_all/libSp.js w_all/libE.js w_all/$c.js
  VW=1920 VH=1080 node cap16.js w_all/${c}h.html video w_all/${c}_head.mp4 36 > /dev/null 2>&1
  echo "$c head" >> w_all/heads.txt
done
