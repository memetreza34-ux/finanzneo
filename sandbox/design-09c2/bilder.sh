#!/bin/zsh
# Standbilder rendern: ./bilder.sh S1-supermarkt …   Bewegungsproben: ./bilder.sh clip C1-automat …
cd "${0:A:h}/../.."; export TMPDIR=/Volumes/FinanzNeo-Arbeit/tmp
Z=/Volumes/FinanzNeo-Arbeit/renders/design-09c2; B=$Z/_bundle; art=still; [[ $1 == clip ]] && { art=clip; shift; }
mkdir -p sandbox/design-09c2/public
npx remotion bundle sandbox/design-09c2/index.tsx --public-dir sandbox/design-09c2/public --out-dir $B --log error || exit 1
for o in stills alt; do ln -sfn $Z/$o $B/public/$o; done
ln -sfn $PWD/public/fonts $B/public/fonts
for i in $@; do s=$(date +%s); o=stills; [[ $i == tafel* ]] && o=tafeln
  if [[ $art == clip ]]; then npx remotion render $B $i $Z/motion/$i.mp4 --muted --crf 16 --concurrency 2 --log error; else npx remotion still $B $i $Z/$o/$i.png --log error; fi && echo "$i $(( $(date +%s)-s )) s"; done
