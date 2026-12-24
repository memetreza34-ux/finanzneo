#!/bin/zsh
# Vergleichstafeln aus den Clips: obere Reihe A (Kamera steht), untere Reihe B (mit Kamera), gleiche Zeitpunkte
Z=/Volumes/FinanzNeo-Arbeit/renders/kamera-14; D=${0:A:h}/../../docs/bilder/phase-14; W=/Volumes/FinanzNeo-Arbeit/tmp/p14; mkdir -p $D $W
tafel() { n=$1; b=$2; shift 2; for v in -a ""; do i=0; a=(); f=""; for t in $@; do a+=(-ss $t -i $Z/clips/$n$v.mp4); f+="[$i:v]trim=end_frame=1,scale=$b:-2,setsar=1,pad=iw+8:ih+8:4:4:white[v$i];"; ((i++)); done; for ((j=0;j<i;j++)); do f+="[v$j]"; done; ffmpeg -y -loglevel error $a -filter_complex "${f}hstack=$i" -frames:v 1 $W/$n$v.png; done
  ffmpeg -y -loglevel error -i $W/$n-a.png -i $W/$n.png -filter_complex "[0][1]vstack" -q:v 4 $D/$n.jpg; }
tafel stadt 330 0.5 2.8 3.3 4.4 7.6 & tafel einlage 330 0.5 1.4 2 3.8 7.6 & tafel kredit 330 0.8 2.2 3.3 4.6 8.6 & tafel recht 470 0.3 2.2 5 6.43 8 10.5 & tafel cumex 470 1 3.3 5 6 6.4 8.6 & tafel strom 470 1.5 2.6 3.6 3.93 4.03 7.6 & wait; ls -la $D
