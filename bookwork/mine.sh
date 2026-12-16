#!/bin/bash
# usage: ./mine.sh fw/c21.py fw/c22.py ...   -> rebuilds (with a lock) and prints missing words found in the given files
flock /tmp/bk.lock python3 build.py >/dev/null
for w in $(cat missing.txt); do grep -qF -- "$w" "$@" && echo "$w"; done | sort -u
