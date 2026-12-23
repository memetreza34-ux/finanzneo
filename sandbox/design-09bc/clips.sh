#!/bin/zsh
# Stumme Bewegungsproben rendern: ./clips.sh P1-verwandlung …   (P3 braucht vorher: blender … modelle.py -- fahrt)
cd "${0:A:h}/../.."; export TMPDIR=/Volumes/FinanzNeo-Arbeit/tmp
Z=/Volumes/FinanzNeo-Arbeit/renders/design-09bc; B=$Z/_bundle
npx remotion bundle sandbox/design-09bc/index.tsx --public-dir sandbox/design-09bc/public --out-dir $B --log error || exit 1
for o in 3d/fahrt stills alt; do [ -d $Z/$o ] && ln -sfn $Z/$o $B/public/${o:t}; done
for i in $@; do s=$(date +%s); npx remotion render $B $i $Z/motion/$i.mp4 --muted --crf 16 --concurrency 2 --log error && echo "$i $(( $(date +%s)-s )) s"; done
