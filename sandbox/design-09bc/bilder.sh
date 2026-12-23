#!/bin/zsh
# Standbilder rendern: ./bilder.sh A1-kuehlschrank A2-collage …
cd "${0:A:h}/../.."; export TMPDIR=/Volumes/FinanzNeo-Arbeit/tmp
Z=/Volumes/FinanzNeo-Arbeit/renders/design-09bc; B=$Z/_bundle
npx remotion bundle sandbox/design-09bc/index.tsx --public-dir sandbox/design-09bc/public --out-dir $B --log error || exit 1
for o in 3d/fahrt stills alt; do [ -d $Z/$o ] && ln -sfn $Z/$o $B/public/${o:t}; done
for i in $@; do s=$(date +%s); o=stills; [[ $i == tafel* ]] && o=tafeln; npx remotion still $B $i $Z/$o/$i.png --log error && echo "$i $(( $(date +%s)-s )) s"; done
