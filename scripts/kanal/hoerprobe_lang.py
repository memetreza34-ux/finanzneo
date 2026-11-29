"""Hörproben für die Langvideo-Stimme: derselbe Text mit mehreren Modellen.
Aufruf: HF_HOME=~/finanzneo-tts/hf HF_HUB_OFFLINE=1 ~/finanzneo-tts/.venv/bin/python scripts/kanal/hoerprobe_lang.py <variante> [--ref datei.wav --ref-text "…"]
Varianten: chatterbox, qwen-stil, qwen-eigen (Klon aus eigener Aufnahme), chatterbox-eigen"""
import argparse, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
REPO = Path(__file__).resolve().parents[2]; AUS = REPO / 'out/hoerprobe-lang'; AUS.mkdir(parents=True, exist_ok=True)
REF = REPO / 'youtube/_kanal/stimme/referenz-alte-stimme.wav'
# Hörprobe: Anfang vom Girokonto-Video, in Sinnabschnitten (je Abschnitt am Stück erzeugt)
TEXT = ['Deine Bank hat dir einen Brief geschrieben. Du hast ihn nie beantwortet. Und genau deshalb schuldet sie dir vielleicht hundertachtundachtzig Euro. Der erste Teil davon verfällt an Silvester.',
        'Aber was hat es damit auf sich?',
        'Sagen wir, du zahlst zehn Euro neunzig im Monat. Klingt harmlos. Aber aufs Jahr sind das hundertdreißig Euro achtzig.',
        'Ist das viel? Stiftung Warentest hat über siebenhundertfünfzig Kontomodelle verglichen. Im Schnitt zahlt die Modellkundin knapp hundertdreißig Euro im Jahr. Du liegst also genau in der Mitte. Klingt doch in Ordnung, oder?']
STIL = ('Ein deutscher Sprecher Mitte dreißig mit warmer, ruhiger, eher tiefer Stimme. Er erklärt locker und freundlich wie im Gespräch mit einem guten Freund, '
        'natürliche Betonung, entspannt, kein Werbesprecher, kein Nachrichtensprecher.')
KLANG = 'highpass=f=70,equalizer=f=220:t=q:w=1.1:g=-1.5,equalizer=f=3200:t=q:w=0.9:g=2,deesser=i=0.3,acompressor=threshold=-20dB:ratio=2:attack=10:release=160:makeup=1.4,loudnorm=I=-16:TP=-1.5:LRA=11'

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('variante'); ap.add_argument('--ref', default=str(REF)); ap.add_argument('--ref-text', default=None); ap.add_argument('--seed', type=int, default=7)
    ap.add_argument('--exaggeration', type=float, default=0.55); a = ap.parse_args()
    import mlx.core as mx
    from mlx_audio.tts.utils import load_model
    mx.random.seed(a.seed); teile = []
    if a.variante.startswith('chatterbox'):
        m = load_model('mlx-community/chatterbox-multilingual-v3')
        for t in TEXT:
            r = list(m.generate(text=t, ref_audio=a.ref, lang_code='de', exaggeration=a.exaggeration, cfg_weight=0.4, temperature=0.8, verbose=False))
            teile.append(np.concatenate([np.array(x.audio) for x in r])); sr = m.sample_rate
    elif a.variante == 'qwen-stil':
        m = load_model('mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit')
        for t in TEXT:
            r = list(m.generate(text=t, instruct=STIL, lang_code='german', temperature=0.8, verbose=False))
            teile.append(np.concatenate([np.array(x.audio) for x in r])); sr = m.sample_rate
    elif a.variante == 'qwen-eigen':
        m = load_model('mlx-community/Qwen3-TTS-12Hz-1.7B-Base-bf16')
        if not a.ref_text: sys.exit('--ref-text fehlt (wörtlicher Text der eigenen Aufnahme)')
        for t in TEXT:
            r = list(m.generate(text=t, ref_audio=a.ref, ref_text=a.ref_text, lang_code='german', temperature=0.8, verbose=False))
            teile.append(np.concatenate([np.array(x.audio) for x in r])); sr = m.sample_rate
    else: sys.exit('unbekannte Variante')
    stille = lambda d: np.zeros(int(d * sr))
    roh = np.concatenate(sum([[x.astype(np.float32), stille(0.55)] for x in teile], [])[:-1])
    tmp = AUS / f'_{a.variante}.wav'; sf.write(tmp, roh, sr)
    ziel = AUS / f'{a.variante}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-af', KLANG, '-ar', '48000', '-ac', '1', str(ziel)], check=True); tmp.unlink()
    print('✓', ziel, f'{len(roh) / sr:.1f} s')

if __name__ == '__main__': main()
