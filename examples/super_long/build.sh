#!/bin/bash
# usage: w_sup/build.sh cN -> builds w_sup/cN.html
cd /home/claude/ryg-studio
L="w_sup/lib.js w_sup/lib2.js w_sup/lib4.js w_sup/libA.js w_sup/libD.js w_sup/libH.js w_sup/libS.js w_sup/libC.js w_sup/libG.js w_sup/libSp.js w_sup/libE.js w_sup/libM.js w_sup/libN.js w_sup/libSup.js"
python3 w_sup/build16.py w_sup $1.html $L w_sup/$1.js
