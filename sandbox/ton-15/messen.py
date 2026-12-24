"""Tonmessung fertiger Videos (nur lesen): zieht die bekannte Stimme aus der fertigen Mischung und misst den Rest (Musik und Effekte).
Aufruf (TTS-Umgebung): python messen.py <mischung.wav> <voiceover.wav> <timing.json> <klangordner>   → eine JSON-Zeile"""
import json, sys, importlib.util
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import resample_poly, fftconvolve, butter, sosfilt
from math import gcd
R = Path(__file__).resolve().parents[2]
s = importlib.util.spec_from_file_location('m', R / 'scripts/kanal/stimme_messen.py'); M = importlib.util.module_from_spec(s); s.loader.exec_module(M)
SR = 48000
def lade(f):
    x, r = sf.read(f, always_2d=True); g = gcd(r, SR); return resample_poly(x.mean(1), SR // g, r // g) if r != SR else x.mean(1)
db = lambda x: 20 * np.log10(np.sqrt(np.mean(np.square(x))) + 1e-9)
def trenne(mix, v):
    """Stimme zeitlich und im Pegel anpassen und abziehen. Rückgabe: Rest, angepasste Stimme, Versatz in Proben"""
    a, b = mix[SR:SR * 21], v[SR:SR * 21]; n = min(len(a), len(b)); k = np.fft.irfft(np.fft.rfft(a[:n], 2 * n) * np.conj(np.fft.rfft(b[:n], 2 * n))); d = int(np.argmax(np.concatenate([k[-4800:], k[:4800]])) - 4800)
    v = np.roll(np.pad(v, (0, max(0, len(mix) - len(v))))[:len(mix)], d); g = float(np.dot(mix, v) / np.dot(v, v)); return mix - g * v, g * v, d
def finde(rest, klaenge):
    """Effekte über Vergleich mit den bekannten Klangdateien wiederfinden (Muster ohne Bass, damit die Musik nicht stört)"""
    hp = butter(2, 120, 'high', fs=SR, output='sos'); y = sosfilt(hp, rest); out = []
    for name, k in klaenge.items():
        k = sosfilt(hp, k)[:int(SR * .35)]; e = np.sqrt(np.sum(k ** 2)); c = fftconvolve(y, k[::-1] / e, 'valid'); lok = np.sqrt(np.maximum(fftconvolve(y ** 2, np.ones(len(k)), 'valid'), 1e-9)); q = c / lok
        q[c / e < .15] = 0; leer = int((.12 if name in ('tick', 'pop') else .3) * SR)   # leiser als jeder Einsatz im Code = Zufallstreffer; Nachhall desselben Klangs nicht doppelt zählen
        while q.max() > .55: i = int(np.argmax(q)); out.append((round(i / SR, 2), name, round(float(c[i] / e), 2))); q[max(0, i - leer):i + leer] = 0
    return sorted(out)
if __name__ == '__main__':
    mix, v0 = lade(sys.argv[1]), lade(sys.argv[2]); T = json.load(open(sys.argv[3])); W = T['worte']; K = {p.stem: lade(p) for p in Path(sys.argv[4]).glob('*.wav') if p.stem != 'musik'}
    rest, v, d = trenne(mix, v0); n = len(mix); spr = np.zeros(n, bool)
    for i, w in enumerate(W):
        e = W[i + 1]['s'] if i + 1 < len(W) and W[i + 1]['s'] - w['e'] < .35 else w['e']; spr[int(w['s'] * SR):int(e * SR)] = True
    L = [W[i + 1]['s'] - W[i]['e'] for i in range(len(W) - 1)]; f = finde(rest, K); still = np.ones(n, bool)
    for t, *_ in f: still[int(t * SR):int((t + .9) * SR)] = False
    fr = 2400; m = n // fr; bl = lambda x: 20 * np.log10(np.sqrt((x[:m * fr].reshape(m, fr) ** 2).mean(1)) + 1e-6); vb, rb = bl(v), bl(rest); akt = vb > -38
    # Verdeckung: wo ist im Bereich der Mitlaute (1 bis 4 kHz) der Rest weniger als 10 dB unter der Stimme
    bp = butter(4, [1000, 4000], 'band', fs=SR, output='sos'); hv, hr = bl(sosfilt(bp, v)), bl(sosfilt(bp, rest)); lauthell = hv > -40
    z = M.zeugnis(sys.argv[2], sys.argv[3])
    print(json.dumps(dict(name=Path(sys.argv[1]).stem, sek=round(n / SR, 1), wpm=round(len(W) / (W[-1]['e'] - W[0]['s']) * 60), versatz_ms=round(d / 48, 1), stimme_db=round(db(v[spr]), 1), musik_unter_db=round(db(rest[spr & still]), 1), musik_frei_db=round(db(rest[~spr & still]), 1) if (~spr & still).sum() > 9600 else None,
        abstand=round(db(v[spr]) - db(rest[spr & still]), 1), verdeckt_pct=round(100 * float(np.mean((hv - hr)[lauthell] < 10)), 1), effekte=len(f), je_min=round(len(f) / (n / SR) * 60), arten={k: sum(1 for x in f if x[1] == k) for k in K}, erste=[x[1] for x in f[:6]], liste=f,
        pausen=dict(ab035=sum(l >= .35 for l in L), ab07=sum(l >= .7 for l in L), laengste=round(max(L), 2)), stimme={k: round(float(x), 2) for k, x in z.items()}), ensure_ascii=False))
