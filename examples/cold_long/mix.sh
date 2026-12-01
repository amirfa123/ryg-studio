#!/bin/bash
cd /home/claude/ryg-studio/w_cold
rm -f list.txt; for i in 0 1 2 3 4 5 6 7 8; do echo "file 'c$i.mp4'" >> list.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -c copy video.mp4
END=$(python3 -c "import json;print(json.load(open('timing.json'))['end'])")
ffmpeg -y -loglevel error -i video.mp4 -i vo_final.wav -i sfx.wav -i music.wav -filter_complex "[1:a]aresample=44100,volume=1.0[v];[2:a]aresample=44100,volume=0.35[s];[3:a]aresample=44100,volume=0.12[m];[v][s][m]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.95[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t $END -movflags +faststart final.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 video.mp4 final.mp4
for f in vo_final.wav; do ffmpeg -i $f -af volumedetect -f null - 2>&1 | grep mean_volume; done
ffmpeg -i sfx.wav -af "volume=0.35,volumedetect" -f null - 2>&1 | grep mean_volume
ffmpeg -i music.wav -af "volume=0.12,volumedetect" -f null - 2>&1 | grep mean_volume
