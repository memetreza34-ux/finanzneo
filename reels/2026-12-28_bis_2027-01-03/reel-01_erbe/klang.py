# Klänge und Musik für „Das Erbe, das keiner will“. Alles hier gerechnet, keine fremden Aufnahmen.
# Aufruf: python klang.py <zielordner> <sekunden> <dunkelAb> <lichtAb>   → *.wav (48 kHz)
import sys, wave
import numpy as np
from pathlib import Path
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; R = np.random.default_rng(16)
ziel, DAUER, DUNKEL, LICHT = Path(sys.argv[1]), float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]); ziel.mkdir(parents=True, exist_ok=True)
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
def schlag(f0, holz, s=0.6):  # Holz auf Rahmen: Bauch + Brett + Schnappschloss, auch auf dem Handy hörbar
    x = klopf(f0, s, 13, 1.2) * 0.9 + sum(klopf(f, s, d) * a for f, d, a in [(holz, 26, .55), (holz * 1.73, 34, .4), (holz * 2.9, 48, .28)]); r = rausch(s) * np.exp(-t(s) * 55); x += band(r, 300, 3800) * 0.8
    for ab, v in [(0.035, .35), (0.062, .22)]: lege(x, klopf(2300, .05, 90) + klopf(3710, .05, 110) * .6, ab, v)
    return hall(x, 1.0, 0.32)
for i, (f, h) in enumerate([(74, 310), (88, 392), (60, 236), (97, 455)]): schreib(f'tuer{i + 1}', schlag(f, h), 0.85)
# Tresortür: schwer, Metall
x = klopf(48, 1.6, 5, 1.4) + sum(klopf(f, 1.6, d) * a for f, d, a in [(163, 7, .5), (287, 8, .35), (611, 9, .25), (1240, 12, .16)]) + band(rausch(1.6), 200, 2500) * np.exp(-t(1.6) * 40); schreib('tresor', hall(x, 1.6, 0.4), 0.85)
# Rolltisch: Rollen über Fliesen, Fugen klackern
s = 2.0; huelle = np.sin(np.pi * np.clip(t(s) / s, 0, 1)) ** 0.6; x = band(rausch(s), 140, 900) * 0.5 * (1 + 0.35 * np.sin(2 * np.pi * 13 * t(s)))
for a in np.arange(0.12, 1.8, 0.21): lege(x, band(rausch(.06), 500, 2600) * np.exp(-t(.06) * 90), a, 1.5); lege(x, band(rausch(.06), 500, 2600) * np.exp(-t(.06) * 90), a + .055, 1.0)
q = np.sin(2 * np.pi * (1180 * t(s) + 60 * np.sin(2 * np.pi * 3.1 * t(s)) / 3.1)) * np.clip(np.sin(2 * np.pi * 1.6 * t(s)), 0, 1) ** 6 * .12; schreib('rollen', hall((x + q) * huelle, .5, .15), 0.6)
# Tapetenbahn: Papier rollt ab
s = 1.9; g = np.clip(rausch(s), -2.5, 2.5) * (np.repeat(R.random(int(s * 160) + 1), SR // 160)[:int(s * SR)] ** 3); x = band(g, 900, 7500) * np.sin(np.pi * t(s) / s) ** .5; schreib('tapete', hall(x, .4, .12), 0.5)
s = .6; g = rausch(s) * (np.repeat(R.random(int(s * 160) + 1), SR // 160)[:int(s * SR)] ** 2); schreib('tapete-kurz', hall(band(g, 1000, 8000) * np.sin(np.pi * t(s) / s), .3, .12), 0.5)
# Zettel klatscht an, Stempel, Schildklappe, Kalenderblatt
schreib('zettel', hall(band(rausch(.18), 700, 6000) * np.exp(-t(.18) * 45) + klopf(420, .18, 60) * .4, .3, .2), .7)
schreib('klappe', hall(klopf(620, .2, 60) * .7 + klopf(1430, .2, 75) * .5 + band(rausch(.2), 1500, 6000) * np.exp(-t(.2) * 90), .3, .2), .7)
x = band(rausch(.22), 1500, 9000) * np.sin(np.pi * t(.22) / .22) ** 1.5; schreib('blatt', hall(x, .25, .1), .5)
# Lichtschalter und Röhre
x = np.zeros(int(.3 * SR)); [lege(x, klopf(f, .05, d) + band(rausch(.05), 1200, 7000) * np.exp(-t(.05) * 160), a, v) for a, v, f, d in [(0, 1, 900, 90), (.045, .6, 640, 80)]]; schreib('schalter', hall(x, 1.2, .35), .8)
s = 1.4; br = np.sign(np.sin(2 * np.pi * 100 * t(s))) * .3 + np.sin(2 * np.pi * 200 * t(s)); tor = np.zeros(int(s * SR))
for a, b in [(0, .07), (.2, .27), (.42, 1.4)]: tor[int(a * SR):int(b * SR)] = 1
x = band(br, 180, 3000) * tief(tor, 200) * np.exp(-np.maximum(t(s) - .5, 0) * 4) * .5; [lege(x, klopf(3100, .08, 60) + klopf(4700, .08, 80) * .5, a, .5) for a in (0, .2, .42)]; schreib('roehre', hall(x, .8, .25), .55)
# Stift: gestrichelte Tür, sechs kurze Striche je Sekunde
s = 1.15; x = np.zeros(int(s * SR)); [lege(x, band(rausch(.024), 2500, 8000) * np.hanning(int(.024 * SR)), a, .5 + .3 * R.random()) for a in np.arange(0, 1.1, .034)]; schreib('striche', x, .35)
# Geldscheine
for i in range(3): x = band(rausch(.16), 1400 + i * 260, 8000) * np.exp(-t(.16) * 28) * np.minimum(1, t(.16) * 160) + klopf(240 + i * 25, .16, 45) * .5; schreib(f'schein{i + 1}', hall(x, .2, .12), .6)
# Band reißt
s = .55; g = rausch(s) * (R.random(int(s * SR)) > .93) * 3 + rausch(s) * .3; x = band(g, 700, 9000) * np.minimum(1, t(s) * 30) * np.exp(-np.maximum(t(s) - .3, 0) * 22); schreib('riss', hall(x, .4, .15), .75)
# Lager: 1.080 Lampen gehen an, dumpfe Weite
s = 3.2; x = np.zeros(int(s * SR)); [lege(x, klopf(500 + 900 * R.random(), .05, 90), a ** .75 * s * .92, .25 + .4 * R.random()) for a in np.linspace(0.02, 1, 90)]; x += tief(rausch(s), 160) * np.sin(np.pi * t(s) / s) * 1.2; schreib('halle', hall(x, 2.0, .45), .6)
# Aquarium: Blasen und Pumpe, läuft leise durch
s = 12.0; x = np.sin(2 * np.pi * 100 * t(s)) * .05 + band(rausch(s), 250, 700) * .025
a = 0.05
while a < s - .2:
    f = 480 + 620 * R.random(); d = .035 + .05 * R.random(); q = t(d); lege(x, np.sin(2 * np.pi * (f * q + f * 5 * q ** 2)) * np.sin(np.pi * q / d) ** 1.2, a, .12 + .3 * R.random() ** 2); a += .05 + R.exponential(.13)
e = int(.4 * SR); x[:e] = x[:e] * np.linspace(0, 1, e) + x[-e:] * np.linspace(1, 0, e); schreib('aquarium', x[:-e], .5)
for i, f in enumerate([340, 300, 270]): q = t(.13); schreib(f'blub{i + 1}', np.sin(2 * np.pi * (f * q + f * 9 * q ** 2)) * np.sin(np.pi * q / .13) ** 1.4, .6)
# Türkette, Schritte
s = .5; x = np.zeros(int(s * SR)); [lege(x, klopf(2600 + 1900 * R.random(), .07, 70), a, .3 + .5 * R.random()) for a in np.sort(R.random(11) * .32)]; schreib('kette', hall(x, .3, .15), .5)
x = klopf(120, .3, 35, .8) + band(rausch(.3), 300, 2200) * np.exp(-t(.3) * 60) * .6; schreib('schritt', hall(x, 1.3, .5), .6)

# ── Musik: gezupfter Bass, Pizzicato, kleine Glocke. Schleichendes d-Moll, 104 Schläge. Setzt im dunklen Flur ganz aus
B = 60 / 104; hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def zupf(m, s=.5, hell=.5):
    f = hz(m); n = int(SR / f); y = tief(rausch(n / SR + .001)[:n], 1500 + 5000 * hell); y -= y.mean(); aus = np.zeros(int(s * SR)); p = np.zeros(n); p[:] = y
    for i in range(0, len(aus), n): k = min(n, len(aus) - i); aus[i:i + k] = p[:k]; p = (p * (.5 + .16 * hell) + np.roll(p, 1) * (.5 - .16 * hell)) * (.985 if m < 55 else .972)
    return aus * np.exp(-t(s)[:len(aus)] * 3) / (np.abs(aus).max() + 1e-9)
def glocke(m, s=1.3): f = hz(m); return sum(np.sin(2 * np.pi * f * k * t(s)) * a * np.exp(-t(s) * d) for k, a, d in [(1, 1, 4), (3.93, .35, 9), (9.2, .1, 18)])
AKK = [(38, [62, 65, 69]), (38, [62, 65, 69]), (34, [62, 65, 70]), (33, [61, 64, 69]), (38, [62, 65, 69]), (43, [62, 67, 70]), (33, [61, 64, 67]), (38, [62, 65, 69])]
L = np.zeros(int((DAUER + 3) * SR)); RR = np.zeros_like(L); hf = band(rausch(.05), 5000, 12000) * np.exp(-t(.05) * 120); schl = klopf(95, .2, 22, 1)
def bau(von, bis, versatz, voll):
    i = 0; a = von
    while a < bis - .2:
        takt, sch = divmod(i, 8); bass, ak = AKK[(takt + versatz) % 8]; v = .9 + .1 * R.random(); a2 = a + (.028 if sch % 2 else 0)
        if sch in (0, 4) or (sch == 7 and takt % 2): z = zupf(bass + (7 if sch == 4 else 0), .7, .25); lege(L, z, a2, .62 * v); lege(RR, z, a2, .62 * v)
        if sch in (2, 6): [(lege(L, zupf(m, .3), a2, .17 * v), lege(RR, zupf(m, .3), a2 + .004, .22 * v)) for m in ak]
        mel = {0: 74, 1: None, 2: 77, 3: 76, 4: 74, 5: None, 6: 69, 7: None} if takt % 4 == 0 else {0: None, 3: 81, 4: 79, 6: 77} if takt % 4 == 2 else {}
        if mel.get(sch) and voll: m = mel[sch]; m = m if (m % 12) not in (5, 0) or bass != 33 else m - 1; g = zupf(m, .45, .8); lege(L, g, a2, .3 * v); lege(RR, g, a2, .24 * v)
        if voll and takt % 4 == 3 and sch == 4: g = glocke(ak[1] + 24); lege(L, g, a2, .06); lege(RR, g, a2, .09)
        if sch % 2 and voll: lege(L, hf, a2, .035); lege(RR, hf, a2, .05)
        if sch in (0, 4): lege(L, schl, a2, .3); lege(RR, schl, a2, .3)
        i += 1; a = von + i * B / 2
bau(1.2, 6.9, 0, False); bau(7.3, DUNKEL, 0, True); bau(LICHT, DAUER - 3.6, 4, True)
g = glocke(74, 2.4); lege(L, zupf(38, 1.4, .25), DAUER - 2.0, .7); lege(RR, zupf(38, 1.4, .25), DAUER - 2.0, .7); lege(L, g, DAUER - 2.0, .1); lege(RR, g, DAUER - 2.0, .13)
m = np.stack([hall(L, .8, .16)[:int(DAUER * SR)], hall(RR, .8, .16)[:int(DAUER * SR)]], 1); schreib('musik', np.tanh(m * 1.1), .8); print('fertig', len(list(ziel.glob('*.wav'))))
