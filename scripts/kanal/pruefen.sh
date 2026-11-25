#!/bin/zsh
# FinanzNeo-Endkontrolle für Shorts: pruefen.sh <video.mp4> <ausgabeordner>
# Prüft Format, Lautheit, Stille, schwarze Bilder, Standbild-Anteil und baut Kontaktbögen zum Ansehen.
V=$1; O=$2; mkdir -p $O
echo "== Format"; ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate:format=duration -of compact=p=0 "$V"
echo "== Lautheit (Ziel −16 LUFS ±1, Peak ≤ −1 dBTP)"; ffmpeg -nostats -i "$V" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
echo "== Stille > 0,7 s"; ffmpeg -nostats -i "$V" -af silencedetect=n=-40dB:d=0.7 -f null - 2>&1 | grep -c silence_start
echo "== Schwarze Bilder"; ffmpeg -nostats -i "$V" -vf blackdetect=d=0.1:pix_th=0.1 -an -f null - 2>&1 | grep -c black_start
echo "== Standbild-Anteil (halbe Sekunden ohne sichtbare Änderung; Vorbilder: < 15 %)"
ffmpeg -v error -i "$V" -vf "fps=2,scale=270:480,format=gray" -f rawvideo - | python3 -c "
import sys
d=sys.stdin.buffer.read(); n=270*480; fr=[d[i:i+n] for i in range(0,len(d)-n+1,n)]
still=sum(1 for a,b in zip(fr,fr[1:]) if sum(abs(x-y) for x,y in zip(a[::97],b[::97]))/len(a[::97])<1.2)
print(f'{still} von {len(fr)-1} ({100*still/max(1,len(fr)-1):.0f} %) ohne sichtbare Änderung')"
echo "== Kontaktbögen"
ffmpeg -v error -y -i "$V" -vf "fps=2,scale=216:384,tile=6x4" -frames:v 99 "$O/bogen-%02d.png"
ls $O
