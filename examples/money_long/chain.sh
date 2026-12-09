#!/bin/bash
# usage: chain.sh <pid> c3 c5 ...  -> waits for that pid to exit, then renders the chapters
cd /home/claude/ryg-studio
while kill -0 "$1" 2>/dev/null; do sleep 15; done
shift; ./w_mil/render.sh "$@"
