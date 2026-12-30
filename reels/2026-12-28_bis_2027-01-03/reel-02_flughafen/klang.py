# Klänge und Musik für „Flughafen ohne Läden“. Alles hier gerechnet, keine fremden Aufnahmen.
# Aufruf: python klang.py <zielordner> <sekunden> <stilleAb> <stilleBis>   → *.wav (48 kHz)
import sys, wave
import numpy as np
from pathlib import Path
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; R = np.random.default_rng(6)
ziel, DAUER, STILL, WIEDER = Path(sys.argv[1]), float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]); ziel.mkdir(parents=True, exist_ok=True)
t = lambda s: np.arange(int(s * SR)) / SR
def band(x, lo, hi, o=2): return sosfilt(butter(o, [lo, min(hi, 23000)], 'band', fs=SR, output='sos'), x)
def tief(x, hi, o=2): return sosfilt(butter(o, hi, 'low', fs=SR, output='sos'), x)
def hoch(x, lo, o=2): return sosfilt(butter(o, lo, 'high', fs=SR, output='sos'), x)
rausch = lambda s: R.standard_normal(int(s * SR))
def lege(z, x, ab, v=1.0):
    i = int(ab * SR); n = min(len(x), len(z) - i)
    if n > 0 and i >= 0: z[i:i + n] += x[:n] * v
def hall(x, s=0.9, anteil=0.25, farbe=3500):
    h = tief(rausch(s), farbe) * np.exp(-t(s) * 6.2 / s); h /= np.sqrt((h ** 2).sum()); y = np.concatenate([x, np.zeros(int(s * SR))]); return y + anteil * fftconvolve(y, h)[:len(y)]
def schreib(n, x, spitze=0.8):
    x = np.asarray(x, float); st = x if x.ndim == 2 else np.stack([x, x], 1); e = min(len(st) // 4, int(0.012 * SR)); st = st - st.mean(0); st[-e:] *= np.linspace(1, 0, e)[:, None]; st = st / np.abs(st).max() * spitze
    with wave.open(str(ziel / f'{n}.wav'), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
def klopf(f, s, d, h=0.0): x = t(s); return np.sin(2 * np.pi * (f * x - h * f * np.exp(-x * 40) / 40)) * np.exp(-x * d)
leer = lambda s: np.zeros(int(s * SR))
glas = lambda f, s, d: sum(np.sin(2 * np.pi * f * k * t(s)) * v * np.exp(-t(s) * d * (1 + i * .9)) for i, (k, v) in enumerate([(1, 1), (2.76, .3), (5.4, .12)]))
# Gong der Durchsage: drei weiche Töne abwärts, eigene Folge
x = leer(3.2); [lege(x, (np.sin(2 * np.pi * f * t(1.9)) + .25 * np.sin(4 * np.pi * f * t(1.9))) * np.exp(-t(1.9) * 2.4) * np.minimum(1, t(1.9) * 120), a, .6) for a, f in [(0, 784), (.42, 587), (.84, 659)]]; schreib('gong', hall(x, 1.8, .4), .6)
# Teil lösen: Holzstift aus dem Loch, dann Luft
x = leer(1.3); lege(x, band(rausch(.16), 300, 2400) * np.linspace(.2, 1, int(.16 * SR)), 0, .5); lege(x, klopf(210, .2, 32, -.9) + klopf(560, .2, 45) * .5, .15, 1.2); lege(x, klopf(330, .2, 40, -.6), .19, .6); q = band(rausch(1.0), 350, 1800) * np.sin(np.pi * t(1.0)) ** 2; lege(x, q, .26, .28); schreib('zieh', hall(x, .4, .18), .75)
# Teil einstecken: satter Klack mit zwei Stiften
for i, (f, h) in enumerate([(150, 620), (120, 480), (105, 700)]): x = leer(.5); [lege(x, klopf(f, .3, 26, .7) + klopf(h, .3, 40) * .6 + klopf(h * 2.3, .3, 70) * .25 + band(rausch(.3), 800, 5000) * np.exp(-t(.3) * 140) * .5, a, v) for a, v in [(0, 1), (.045, .5)]]; schreib(f'steck{i + 1}', hall(x, .4, .18), .85)
# Kleines Auto fällt und klappert aus
x = leer(1.2); [lege(x, klopf(900 + 500 * R.random(), .1, 60) + klopf(2300 + 900 * R.random(), .1, 80) * .6 + band(rausch(.1), 1500, 7000) * np.exp(-t(.1) * 120) * .6, a, v) for a, v in [(0, 1), (.13, .6), (.21, .45), (.27, .3), (.31, .2)]]; schreib('auto', hall(x, .3, .15), .6)
# Triebwerk: anschwellendes Rauschen mit Pfeifton, zieht vorbei
s = 5.2; u = t(s) / s; h = np.interp(u, [0, .45, .72, .86, 1], [.06, .4, 1, .6, 0]); p = np.cumsum(np.interp(u, [0, .65, .85, 1], [620, 1500, 1350, 900])) / SR
x = (tief(rausch(s), 700) * 2.2 + band(rausch(s), 700, 4200) * .8 + np.sin(2 * np.pi * p) * .06 + np.sin(2 * np.pi * p * 1.5) * .03) * h; schreib('start', hall(x, 1.0, .2), .7)
# Buchseite
s = .9; g = rausch(s) * (np.repeat(R.random(int(s * 120) + 1), SR // 120)[:int(s * SR)] ** 2); x = band(g, 500, 7000) * np.sin(np.pi * t(s) / s) ** 1.4; lege(x, klopf(130, .2, 30) + band(rausch(.2), 300, 2500) * np.exp(-t(.2) * 50) * .5, .68, .7); schreib('seite', hall(x, .4, .15), .6)
# 100 Messingklötze setzen auf
x = leer(3.1); [lege(x, glas(1500 + 900 * (i / 100) + 120 * R.random(), .12, 45) * .5 + klopf(420 + 60 * R.random(), .12, 60) * .7, .2 + i * .024, .35 + .3 * R.random()) for i in range(100)]; schreib('kloetze', hall(x, .5, .18), .55)
x = leer(1.6); [lege(x, glas(1300 + 700 * R.random(), .2, 28) + klopf(300, .2, 40), a, .3 + .5 * R.random()) for a in np.sort(R.random(16) ** 1.5) * .5]; lege(x, band(rausch(1.1), 250, 1400) * np.sin(np.pi * t(1.1) / 1.1) ** 2, .2, .5); schreib('heben', hall(x, .5, .2), .65)
# Zettel gleitet aufs Papier
x = band(rausch(.32), 900, 7000) * np.sin(np.pi * t(.32) / .32) ** 2; lege(x, band(rausch(.08), 400, 3000) * np.exp(-t(.08) * 60), .22, 1); schreib('zettel', hall(x, .25, .1), .45)
# Münzen
for n, f in [('m2', 2350), ('m1', 2720), ('m20', 3150), ('m5', 3650), ('m2c', 4200)]: x = leer(.7); [lege(x, glas(f, .4, 14) + glas(f * 1.41, .4, 20) * .5 + klopf(500, .4, 90) * .5, a, v) for a, v in [(0, 1), (.16, .4), (.25, .2), (.31, .1)]]; schreib(n, hall(x, .4, .15), .55)
# Viele kleine Sockel auf der Matte
s = 3.2; x = leer(s); [lege(x, klopf(420 + 700 * R.random(), .05, 90) + band(rausch(.05), 900, 5000) * np.exp(-t(.05) * 150) * .4, a * (s - .1), (.15 + .5 * R.random()) * np.sin(np.pi * a) ** .6) for a in R.random(420)]; schreib('menge', hall(x, .7, .3), .6)
# Schranke
s = .9; x = band(np.sign(np.sin(2 * np.pi * 92 * t(s))) * .5 + rausch(s) * .1, 150, 1800) * np.sin(np.pi * np.clip(t(s) / .7, 0, 1)) ** .5 * .4; lege(x, klopf(520, .15, 50) + klopf(1300, .15, 70) * .5, .58, .9); schreib('schranke', hall(x, .5, .2), .5)
# Schiebetür auf und zu
for n, r in [('tuerauf', 1), ('tuerzu', -1)]: s = .85; x = band(rausch(s), 300, 3200) * np.sin(np.pi * t(s) / s) ** 1.3 * .5 + np.sin(2 * np.pi * np.cumsum(np.linspace(150, 210, int(s * SR))[::r]) / SR) * np.sin(np.pi * t(s) / s) * .12; lege(x, klopf(140, .2, 28) + klopf(700, .2, 55) * .4, .62, .9); schreib(n, hall(x, .8, .3), .55)
# Leerer Laden: Kühlregal und Lichtband
s = 8.0; x = np.sin(2 * np.pi * 100 * t(s)) * .12 + np.sin(2 * np.pi * 200 * t(s)) * .1 + np.sin(2 * np.pi * 300 * t(s)) * .05 + band(rausch(s), 200, 900) * .05; e = int(.4 * SR); x[:e] = x[:e] * np.linspace(0, 1, e) + x[-e:] * np.linspace(1, 0, e); schreib('summen', x[:-e], .5)
# Rollkoffer, Bremsen, Tresenklingel
s = 1.2; x = band(rausch(s), 250, 2600) * .35 * np.sin(np.pi * np.clip(t(s) / s, 0, 1)) ** .4; [lege(x, klopf(260, .05, 70) + band(rausch(.05), 800, 4000) * np.exp(-t(.05) * 130), a, .7) for a in np.arange(.03, 1.1, .085)]; schreib('koffer', hall(x, .5, .22), .6)
s = .26; schreib('brems', hall(np.sin(2 * np.pi * np.cumsum(np.linspace(1250, 900, int(s * SR)) * (1 + .03 * np.sin(2 * np.pi * 38 * t(s)))) / SR) * np.sin(np.pi * t(s) / s), .4, .2), .3)
schreib('klingel', hall(glas(2093, 1.8, 3.2) + glas(2101, 1.8, 3.4) * .6 + klopf(900, 1.8, 90) * .4, .9, .25), .6)

# ── Musik: Wartehallen-Lounge. Vibrafon, Kontrabass, Besen. F-Dur, 116 Schläge, leicht geschaukelt
B = 60 / 116; hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def vibra(m, s=1.5): f = hz(m); return (np.sin(2 * np.pi * f * t(s)) + .22 * np.sin(8 * np.pi * f * t(s)) * np.exp(-t(s) * 9)) * np.exp(-t(s) * 2.6) * (1 + .16 * np.sin(2 * np.pi * 5.2 * t(s))) * np.minimum(1, t(s) * 300)
def bass(m, s=.55): f = hz(m); return np.tanh((np.sin(2 * np.pi * f * t(s)) + .5 * np.sin(4 * np.pi * f * t(s)) + .22 * np.sin(6 * np.pi * f * t(s))) * 1.2) * np.exp(-t(s) * 4.2) * np.minimum(1, t(s) * 200)
AK = [(41, [69, 72, 76]), (38, [65, 69, 72]), (43, [65, 70, 74]), (36, [64, 70, 74]), (45, [67, 72, 76]), (38, [66, 72, 76]), (43, [65, 70, 74]), (36, [64, 70, 74])]
MEL = [[(0, 81), (3, 79), (4, 76)], [(1, 77), (3, 76), (6, 72)], [(0, 74), (2, 77), (5, 81)], [(1, 79), (4, 76)], [(0, 76), (3, 79), (6, 84)], [(1, 81), (4, 78)], [(0, 77), (3, 74), (5, 77)], [(2, 76), (4, 79)]]
L = leer(DAUER + 3); RR = leer(DAUER + 3); bes = band(rausch(.09), 3500, 11000) * np.exp(-t(.09) * 45); snr = band(rausch(.16), 1800, 8000) * np.exp(-t(.16) * 26)
def bau(von, bis, start, melodie):
    i = 0
    while von + i * B / 2 < bis - .15:
        takt, sch = divmod(i, 8); g, ak = AK[(takt + start) % 8]; a = von + i * B / 2 + (.045 if sch % 2 else 0); v = .92 + .08 * R.random()
        if sch in (0, 3, 4, 7): z = bass(g + (7 if sch in (3, 4) else 0) - (12 if g > 43 else 0)); lege(L, z, a, .5 * v); lege(RR, z, a, .5 * v)
        if sch in (1, 4, 6): [(lege(L, vibra(m, .5) * np.exp(-t(.5) * 5), a, .1 * v), lege(RR, vibra(m, .5) * np.exp(-t(.5) * 5), a, .13 * v)) for m in ak]
        if melodie(a): [(lege(L, vibra(m), a, .24 * v), lege(RR, vibra(m), a + .006, .18 * v)) for q, m in MEL[(takt + start) % 8] if q == sch]
        lege(L, bes, a, .05 if sch % 2 else .09); lege(RR, bes, a, .08 if sch % 2 else .06)
        if sch in (2, 6): lege(L, snr, a, .08); lege(RR, snr, a, .1)
        i += 1
bau(1.6, STILL, 0, lambda a: True); bau(WIEDER, DAUER - 1.9, 0, lambda a: True)
for m in (53, 65, 69, 72, 76, 79): lege(L, vibra(m, 2.6), DAUER - 1.85 + (m - 53) * .004, .16); lege(RR, vibra(m, 2.6), DAUER - 1.85 + (m - 53) * .005, .16)
m = np.stack([hall(L, 1.0, .18)[:int(DAUER * SR)], hall(RR, 1.0, .18)[:int(DAUER * SR)]], 1); schreib('musik', np.tanh(m * 1.1), .8); print('fertig', len(list(ziel.glob('*.wav'))))
