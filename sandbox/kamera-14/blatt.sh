#!/bin/zsh
# Kontrollbilder nebeneinander: blatt.sh <name> <höhe> bild1 bild2 …
cd /Volumes/FinanzNeo-Arbeit/renders/kamera-14/stills || exit 1; mkdir -p ../tafeln; out=$1; h=$2; shift 2; n=$#; a=(); s=""
for f in $@; do a+=(-i $f.png); done; for ((i=0;i<n;i++)); do s+="[$i]scale=-2:$h,setsar=1[v$i];"; done; for ((i=0;i<n;i++)); do s+="[v$i]"; done
ffmpeg -y -loglevel error $a -filter_complex "${s}hstack=inputs=$n" -frames:v 1 ../tafeln/$out.png
