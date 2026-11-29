#!/bin/bash
# usage: w_tighten.sh in.mp3 out.mp3  — removes dead air in a voiceover: every pause longer than 0.3 s is cut down to ~0.15 s.
# Run this BEFORE transcription so word timings match the tightened audio.
ffmpeg -y -loglevel error -i "$1" -af "silenceremove=start_periods=1:start_threshold=-40dB:stop_periods=-1:stop_duration=0.3:stop_silence=0.15:stop_threshold=-40dB" "$2"
for f in "$1" "$2"; do echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")s"; done
