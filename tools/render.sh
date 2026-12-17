#!/bin/sh
# tools/render.sh [--4k] : build the page, draw every frame in Chrome, add the sound -> dist/finish-the-wing[-4k].mp4
set -e; cd "$(dirname "$0")/.."; N=finish-the-wing; [ "$1" = "--4k" ] && N=finish-the-wing-4k
FF=${FFMPEG:-$(command -v ffmpeg || python3 -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())")}
node build.mjs; node tools/encode.mjs dist/v.h264 $1
"$FF" -nostdin -y -v error -r 24 -i dist/v.h264 -i audio/mix.m4a -map 0:v -map 1:a -c:v copy -bsf:v "setts=ts=N/(24*TB)" -c:a copy -t 60 -movflags +faststart "dist/$N.mp4"; rm dist/v.h264; ls -l dist
