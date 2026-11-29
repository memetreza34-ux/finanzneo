"""Sprech-Zeugnis: misst Stimmlage, Melodie, Pausen und Klang einer Aufnahme. Regeln: docs/FINANZNEO-SKRIPT-UND-STIMME.md
Aufruf (TTS-Umgebung): ~/finanzneo-tts/.venv/bin/python scripts/kanal/stimme_messen.py <audio.wav> [timing.json] …
timing.json (mit Feld zeilen) ist optional; ohne sie werden Sätze an Pausen ab 0,25 s getrennt."""
import json, sys
from math import gcd
import numpy as np, soundfile as sf
from scipy.signal import butter, resample_poly, sosfiltfilt

SR = 16000
def lade(f):
    x, s = sf.read(f); x = x.mean(1) if x.ndim > 1 else x
    g = gcd(s, SR); return resample_poly(x, SR // g, s // g)
def grundton(x, hop=160, fl=640, lo=65, hi=320):
    x = sosfiltfilt(butter(4, 900, fs=SR, output='sos'), x); out = []
    for i in range(0, max(1, len(x) - fl), hop):
        w = x[i:i + fl]
        if len(w) < fl or np.sqrt((w ** 2).mean()) < 0.012: out.append(0); continue
        w = (w - w.mean()) * np.hanning(fl); r = np.fft.irfft(np.abs(np.fft.rfft(w, 2 * fl)) ** 2)[:fl]; r /= r[0] + 1e-9
        a, b = SR // hi, SR // lo; k = a + int(np.argmax(r[a:b])); out.append(SR / k if r[k] > 0.35 else 0)
    f = np.array(out, float); v = f > 0
    if v.sum() > 10:
        m = np.median(f[v]); f[(f > m * 1.75) | (f < m * 0.57)] = 0
    return f
ht = lambda f: 12 * np.log2(np.maximum(f, 1) / 100)
def pegel(x, n=160):
    return 20 * np.log10(np.sqrt((x[:len(x) // n * n].reshape(-1, n) ** 2).mean(1)) + 1e-6)
def stille(x, schwelle=-38, mind=0.1):
    q = pegel(x) < schwelle; S = []; i = 0
    while i < len(q):
        j = i
        while j < len(q) and q[j]: j += 1
        if j > i:
            if (j - i) * .01 >= mind: S.append((i * .01, j * .01))
            i = j
        else: i += 1
    return S
def saetze(x, timing=None):
    if timing: return [(z['s'], z['e']) for z in json.load(open(timing))['zeilen']]
    S = [s for s in stille(x) if s[1] - s[0] >= 0.25]; L = len(x) / SR; gr = [0] + [v for s in S for v in s] + [L]
    return [(a, b) for a, b in zip(gr[::2], gr[1::2]) if b - a > 0.5]
def zeugnis(datei, timing=None):
    x = lade(datei); F = grundton(x); v = F[F > 0]; s = ht(v); db = pegel(x); sp = db > -38
    P = [b - a for a, b in stille(x) if a > 0.05 and b < len(x) / SR - 0.05]
    an, en, um = [], [], []
    for a, b in saetze(x, timing):
        f = grundton(x[int(a * SR):int(b * SR)]); u = f[f > 0]
        if len(u) < 12: continue
        u = ht(u); k = max(3, len(u) // 4); an.append(u[:k].mean()); en.append(u[-k:].mean()); um.append(np.percentile(u, 95) - np.percentile(u, 5))
    fall = np.mean([e < a - 1 for a, e in zip(an, en)]) if an else 0
    X = np.abs(np.fft.rfft(x * np.hanning(len(x)))) ** 2; fr = np.fft.rfftfreq(len(x), 1 / SR); ges = X[(fr >= 80) & (fr < 8000)].sum()
    band = lambda a, b: 10 * np.log10(X[(fr >= a) & (fr < b)].sum() / ges)
    return {'Länge s': len(x) / SR, 'Stimmlage Hz': np.median(v), 'Umfang Halbtöne': np.percentile(s, 95) - np.percentile(s, 5), 'Melodie-Streuung': s.std(),
            'Sätze gesamt': len(an), 'gleicher Fall-Bogen %': 100 * fall, 'Satzende-Streuung': np.std(en) if en else 0, 'Satzanfang-Streuung': np.std(an) if an else 0,
            'Pausen': len(P), 'Pause Mitte s': np.median(P) if P else 0, 'Pausen-Streuung s': np.std(P) if P else 0, 'längste Pause s': max(P) if P else 0,
            'Wärme 80–250 dB': band(80, 250), 'Klarheit 2–5k dB': band(2000, 5000), 'Luft 5–8k dB': band(5000, 8000), 'Dynamik dB': np.percentile(db[sp], 95) - np.percentile(db[sp], 25)}
# Zielbereiche: aus der Referenzstimme und dem freigegebenen Girokonto-Short abgeleitet, noch nicht per Hörtest bestätigt
ZIEL = {'Umfang Halbtöne': (12, 18), 'gleicher Fall-Bogen %': (0, 65), 'Satzende-Streuung': (2.0, 9), 'Pausen-Streuung s': (0.15, 0.6), 'längste Pause s': (0.6, 1.3), 'Klarheit 2–5k dB': (-15, -10), 'Wärme 80–250 dB': (-7, -3.5)}
if __name__ == '__main__':
    arg = sys.argv[1:]; liste = []
    for a in arg:
        if a.endswith('.json') and liste: liste[-1][1] = a
        else: liste.append([a, None])
    Zs = [zeugnis(*l) for l in liste]
    print(f"{'':26s}" + ''.join(f'{"/".join(l[0].split("/")[-2:])[-22:]:>24s}' for l in liste) + '   Ziel')
    for k in Zs[0]:
        z = ZIEL.get(k); zeile = ''
        for q in Zs: ok = '' if not z else ('✓' if z[0] <= q[k] <= z[1] else '✗'); zeile += f'{q[k]:>22.2f} {ok or " "}'
        print(f'{k:26s}{zeile}   {"" if not z else f"{z[0]} bis {z[1]}"}')
