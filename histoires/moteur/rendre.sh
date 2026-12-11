#!/bin/bash
# Usage : rendre.sh dossier_video [...]  — rend chaque histoire en MP4 (vidéo + bande son)
ICI="$(cd "$(dirname "$0")" && pwd)"; RENDUS="$ICI/../rendus"; TMP="${TMPDIR_RENDU:-/tmp}"; mkdir -p "$RENDUS"
for d in "$@"; do
  n=$(basename "$d"); out="$RENDUS/$n.mp4"; [ -f "$out" ] && { echo "déjà : $n"; continue; }
  muet="$TMP/${n}_muet.mp4"
  npx -y hyperframes@0.9.25 render "$d" -o "$muet" -f 30 -w ${WORKERS:-2} --quiet > "$TMP/${n}.log" 2>&1 || { echo "ÉCHEC rendu $n"; continue; }
  ffmpeg -y -v error -i "$muet" -i "$d/bande_son.wav" -map 0:v -map 1:a -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart "$out" && rm -f "$muet" && echo "OK $n $(du -h "$out" | cut -f1)"
done
