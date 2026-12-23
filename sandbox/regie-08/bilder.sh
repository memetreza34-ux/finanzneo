#!/bin/zsh
# Standbilder rendern: ./bilder.sh A1 B1 …
cd "${0:A:h}/../.."; export TMPDIR=/Volumes/FinanzNeo-Arbeit/tmp
Z=/Volumes/FinanzNeo-Arbeit/renders/regie-08; B=$Z/_bundle; art=still; [[ $1 == clip ]] && { art=clip; shift; }
mkdir -p sandbox/regie-08/public
npx remotion bundle sandbox/regie-08/index.tsx --public-dir sandbox/regie-08/public --out-dir $B --log error || exit 1
mkdir -p $Z/{stills,tafeln,motion}; for o in stills; do ln -sfn $Z/$o $B/public/$o; done
ln -sfn $PWD/public/fonts $B/public/fonts
for i in $@; do s=$(date +%s); o=stills; [[ $i == tafel* ]] && o=tafeln
  if [[ $art == clip ]]; then npx remotion render $B $i $Z/motion/$i.mp4 --muted --crf 16 --concurrency 2 --log error; else npx remotion still $B $i $Z/$o/$i.png --log error; fi && echo "$i $(( $(date +%s)-s )) s"; done
