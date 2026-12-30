#!/bin/zsh
# Vergleichstafeln A/B/C aus den Standbildern
S=/Volumes/FinanzNeo-Arbeit/renders/raum-17b/stills; Z=${0:A:h}/../../docs/bilder/phase-17b; F=/System/Library/Fonts/Supplemental/Arial\ Bold.ttf; mkdir -p $Z
tafel() { # name breite spalten titel=bild …
  n=$1; b=$2; c=$3; shift 3; a=(); f=""; p=""; v=""; i=0
  for x in $@; do t=${x%%=*}; a+=(-i "$S/${x#*=}.png"); f+="[$i]scale=$b:-2,pad=iw+16:ih+64:8:56:color=0x10181C,drawtext=fontfile='$F':text='$t':x=12:y=14:fontsize=30:fontcolor=white[v$i];"; v+="[v$i]"; q=0; for ((k=0;k<i%c;k++)); do q+="+w0"; done; r=0; for ((k=0;k<i/c;k++)); do r+="+h0"; done; p+="${p:+|}${q}_${r}"; ((i++)); done
  ffmpeg -y -v error $a -filter_complex "${f}${v}xstack=inputs=${i}:layout=${p}:fill=0x10181C" -frames:v 1 -update 1 -q:v 3 $Z/$n.jpg; }
tafel 1-flowtex 900 2 "A bisher=flowtex-a-000" "B besseres 2D=flowtex-b-215" "C Raum, Anfang=flowtex-c-000" "C Raum, Schluss=flowtex-c-224" &
tafel 2-automat 560 3 "A bisher=automat-a-000" "B besseres 2D=automat-b-205" "C Raum=automat-c-205" &
tafel 3-fraport 900 2 "A bisher=fraport-a-220" "B besseres 2D=fraport-b-220" "C Raum, Anfang=fraport-c-012" "C Raum, Schluss=fraport-c-220" &
tafel 4-kredit 440 4 "A bisher=kredit-a-000" "B besseres 2D=kredit-b-110" "B Verwandlung=kredit-b-220" "C Raum=kredit-c-190" &
tafel 5-effekte 440 4 "Automat ohne=automat-b-205" "Automat mit Korn=effekt-korn-205" "Kredit ohne=kredit-b-220" "Kredit mit Glow=effekt-glow-220" &
tafel 6-handy 360 4 "A=flowtex-a-000" "B=flowtex-b-215" "C=flowtex-c-224" "C=fraport-c-220" "A=fraport-a-220" "B=fraport-b-220" & wait
