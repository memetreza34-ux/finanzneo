#!/bin/zsh
# Alle Storyboard-Bilder rendern und je Konzept als Tafel ablegen: blatt.sh [a1 b3 …]
cd "${0:h}/../.." || exit 1; Z=/Volumes/FinanzNeo-Arbeit/renders/lang-16; w=($@); (( $#w )) || w=(a1 a2 a3 a4 a5 a6 a7 a8 b1 b2 b3 b4 b5 b6)
node sandbox/lang-16/bilder.mjs ${w/%/:0} || exit 1
for x in "a 2x4" "b 2x3"; do ffmpeg -v error -y -pattern_type glob -i "$Z/stills/${x% *}?-000.png" -vf "scale=960:-1,tile=${x#* }:padding=8:color=0xECF3EE" -frames:v 1 -q:v 4 $Z/${x% *}.jpg; done
