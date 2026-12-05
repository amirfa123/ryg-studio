#!/bin/bash
# usage: after.sh <chapter-that-must-finish> <chapters to render...>
cd /home/claude/ryg-studio; w=$1; shift
until grep -q "^$w done" w_sport/progress.txt 2>/dev/null; do sleep 5; done
bash w_sport/render.sh "$@"
