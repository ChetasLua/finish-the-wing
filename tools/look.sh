#!/bin/zsh
# tools/look.sh name start end step [cols] [width]
cd "$(dirname $0)/.."; setopt nonomatch; mkdir -p qa; rm -f qa/$1_*.jpg; T=$(python3 -c "import sys;a,b,s=map(float,sys.argv[1:]);n=int((b-a)/s+1e-6)+1;print(','.join(f'{a+i*s:.3f}' for i in range(n)))" $2 $3 $4)
node tools/cap.mjs dist/finish-the-wing.html qa/$1 $T 960 540 && python3 tools/sheet.py qa/$1 ${5:-5} ${6:-400} qa/$1-sheet.jpg && rm -f qa/$1_*.jpg
