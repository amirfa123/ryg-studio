#!/bin/bash
# usage: watch.sh in.mp4 out.jpg  (frame every 3 s, 4 cols)
f=$1;o=$2
ffmpeg -y -loglevel error -i $f -vf "fps=1/3,scale=480:270,tile=4x3" -frames:v 1 $o
