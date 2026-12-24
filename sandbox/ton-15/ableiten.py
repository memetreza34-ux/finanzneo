"""Leitet neue Klänge NUR aus den sieben Bestandsklängen ab (anderes Tempo, Filter, Schichten). Kein neues Tonmaterial, keine Aufnahme, kein Dienst.
Aufruf (TTS-Umgebung): python ableiten.py <zielordner>"""
import sys
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import butter, resample, sosfilt
SR = 48000; R = Path(__file__).resolve().parents[2]; Z = Path(sys.argv[1]); Z.mkdir(parents=True, exist_ok=True)
B = {p.stem: sf.read(p, always_2d=True)[0].mean(1) for p in (R / 'public/kanal/klang').glob('*.wav') if p.stem != 'musik'}
tempo = lambda x, r: resample(np.pad(x, 480), int((len(x) + 960) / r))[int(480 / r):]           # höher und kürzer (r > 1) oder tiefer und länger (r < 1)
f = lambda x, hz, art: sosfilt(butter(2, hz, art, fs=SR, output='sos'), x)
def schicht(d, *t):
    y = np.zeros(int(d * SR))
    for ab, x, v in t: i = int(ab * SR); n = min(len(x), len(y) - i); y[i:i + n] += x[:n] * v
    n = int(.03 * SR); y[-n:] *= np.linspace(1, 0, n); return y
def flaeche(korn, d, dicht, saat=3):
    """gleichmäßiges Geräusch aus vielen überlappenden Körnern desselben Klangs, nahtlos wiederholbar"""
    z = np.random.default_rng(saat); n = int(d * SR); y = np.zeros(n)
    for _ in range(int(d * dicht)): k = tempo(korn, z.uniform(.7, 1.3)); i = z.integers(n); idx = (i + np.arange(len(k))) % n; y[idx] += k * z.choice([-1, 1])
    return y
rausch = flaeche(B['whoosh'], 6, 60)
brumm = B['minus'][int(.02 * SR):int(.18 * SR)]; per = SR // 150; eins = brumm[per * 8:per * 9]; brumm = np.tile(eins - eins.mean(), 150 * 6)
X = {
    'muenze': schicht(.5, (0, tempo(B['ding'], 1.9), .7), (.055, tempo(B['ding'], 2.35), .45), (0, tempo(B['tick'], 1.4), .4)),
    'taste': schicht(.14, (0, f(tempo(B['tick'], .55), 2600, 'low'), 1), (0, tempo(B['pop'], .7), .5)),
    'papier': schicht(.34, (0, f(tempo(B['whoosh'], 1.7), 1800, 'high'), .8), (.07, tempo(B['schnipp'], .8), .22), (.16, tempo(B['schnipp'], 1.3), .12)),
    'schein': schicht(.4, (0, f(tempo(B['whoosh'], 1.25), 1200, 'high'), .7)),
    'tuer': schicht(.9, (0, f(tempo(B['whoosh'], .55), 900, 'low'), 1.4), (.02, tempo(B['stempel'], 1.6), .35)),
    'tresor': schicht(1.1, (0, tempo(B['stempel'], .8), 1), (0, tempo(B['ding'], .31), .28), (0, f(tempo(B['ding'], .47), 900, 'high'), .14), (.13, tempo(B['tick'], .4), .3)),
    'schalter': schicht(.22, (0, tempo(B['tick'], .7), .7), (0, tempo(B['stempel'], 2.2), .5)),
    'wagen': f(f(rausch, 260, 'low'), 70, 'high'),
    'raum': f(f(rausch, 700, 'low'), 90, 'high'),
    'brummen': f(brumm, 420, 'low') + .25 * f(rausch, 500, 'low') / np.std(rausch) * np.std(brumm),
}
for n, x in X.items(): x = x / np.max(np.abs(x)) * .8; sf.write(Z / f'{n}.wav', x.astype(np.float32), SR, subtype='PCM_16')
h = butter(3, 300, 'high', fs=SR, output='sos'); d = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
print({n: (round(len(x) / SR, 2), 'Spitze ms', round(int(np.argmax(np.abs(x))) / 48), 'Handy dB', round(float(d(sosfilt(h, x)) - d(x)), 1)) for n, x in X.items()})
