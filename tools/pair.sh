#!/bin/zsh
# tools/pair.sh name t1,t2,... [cols] [w] : big stills side by side
cd "$(dirname $0)/.."; setopt nonomatch; mkdir -p qa; rm -f qa/$1_*.jpg; node tools/cap.mjs dist/finish-the-wing.html qa/$1 $2 1920 1080 && python3 tools/sheet.py qa/$1 ${3:-2} ${4:-960} qa/$1-sheet.jpg; rm -f qa/$1_*.jpg
