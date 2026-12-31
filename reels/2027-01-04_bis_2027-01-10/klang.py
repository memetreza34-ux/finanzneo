# Klänge und Musik der Woche 04.–10.01.2027. Alles hier gerechnet, keine fremden Aufnahmen.
# Aufruf: python klang.py <nr 1–7> <zielordner public/reels>   → <ziel>/<slug>/*.wav (48 kHz)
# Jeder Short hat eigene Geräusche, eigene Besetzung, eigene Tonart, eigenes Tempo. Stellen im Film kommen aus timing.json.
import json, re, sys, wave
import numpy as np
from pathlib import Path
from scipy.signal import butter, fftconvolve, lfilter, sosfilt
SR = 48000; NR = int(sys.argv[1]); R = np.random.default_rng(2700 + NR)
HIER = next(Path(__file__).parent.glob(f'reel-0{NR}_*')); ZIEL = Path(sys.argv[2]) / HIER.name.split('_', 1)[1]; ZIEL.mkdir(parents=True, exist_ok=True)
W = json.loads((HIER / 'timing.json').read_text())['worte']; ENDE = W[-1]['e']; DAUER = ENDE + 1.7
rein = lambda x: re.sub(r'[^a-zäöüß0-9]', '', x.lower())
def T(z, w=''): return next(x['s'] for x in W if x['zeile'] == z and rein(x['w']).startswith(w))
t = lambda s: np.arange(int(s * SR)) / SR
def fil(x, f, art, o=2): return sosfilt(butter(o, f, art, fs=SR, output='sos'), x)
band = lambda x, lo, hi: fil(x, [lo, min(hi, 23000)], 'band'); tief = lambda x, f: fil(x, f, 'low'); hoch = lambda x, f: fil(x, f, 'high')
rausch = lambda s: R.standard_normal(int(s * SR)); leer = lambda s: np.zeros(int(s * SR)); bogen = lambda s, p=1.0: np.sin(np.pi * t(s) / s) ** p
def lege(z, x, ab, v=1.0):
    i = int(ab * SR); n = min(len(x), len(z) - i)
    if n > 0 and i >= 0: z[i:i + n] += x[:n] * v
    return z
def hall(x, s=0.6, a=0.2, farbe=3500):
    h = tief(rausch(s), farbe) * np.exp(-t(s) * 6.2 / s); h /= np.sqrt((h ** 2).sum()); y = np.concatenate([x, np.zeros(int(s * SR))]); return y + a * fftconvolve(y, h)[:len(y)]
def schreib(n, x, spitze=0.7):
    x = np.asarray(x, float); st = x if x.ndim == 2 else np.stack([x, x], 1); e = min(len(st) // 4, int(0.012 * SR)); st = st - st.mean(0); st[-e:] *= np.linspace(1, 0, e)[:, None]; st = st / np.abs(st).max() * spitze
    with wave.open(str(ZIEL / f'{n}.wav'), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
class Ton(np.ndarray):
    '''Kurze Klänge verschiedener Länge lassen sich addieren, der kürzere wird mit Stille aufgefüllt'''
    def __add__(self, o):
        a, b = np.asarray(self), np.asarray(o)
        if b.ndim and len(a) != len(b): n = max(len(a), len(b)); a, b = np.pad(a, (0, n - len(a))), np.pad(b, (0, n - len(b)))
        return (a + b).view(Ton)
    __radd__ = __add__
def klopf(f, s, d, h=0.0): x = t(s); return (np.sin(2 * np.pi * (f * x - h * f * np.exp(-x * 40) / 40)) * np.exp(-x * d)).view(Ton)
def gleit(a, b, s, form=np.sin): return form(2 * np.pi * np.cumsum(np.geomspace(a, b, int(s * SR))) / SR)
glas = lambda f, s, d: sum(np.sin(2 * np.pi * f * k * t(s)) * v * np.exp(-t(s) * d * (1 + i * .9)) for i, (k, v) in enumerate([(1, 1), (2.76, .3), (5.4, .12)])).view(Ton)
klick = lambda lo=1500, hi=7000, s=.05, d=130: (band(rausch(s), lo, hi) * np.exp(-t(s) * d)).view(Ton)
def viele(s, n, bau, dichte=lambda a: 1.0):
    z = leer(s)
    for a in np.sort(R.random(n)): lege(z, bau(), a * (s - .15), (.2 + .6 * R.random()) * dichte(a))
    return z
def luft(s, lo, hi, p=1.5): return band(rausch(s), lo, hi) * bogen(s, p)
muenze = lambda: glas(2300 + 1900 * R.random(), .22, 24) + klopf(500, .22, 90) * .4
papier = lambda s=.5: band(rausch(s) * np.repeat(R.random(int(s * 130) + 1), SR // 130 + 1)[:int(s * SR)] ** 2, 700, 7500) * bogen(s)
stimme = lambda: band(gleit(170 + 150 * R.random(), 140 + 140 * R.random(), .16, lambda x: np.sign(np.sin(x))), 300, 1500) * bogen(.16)

def geraeusche():
    if NR == 1:
        s = 2.6; x = band(np.sign(gleit(48, 92, s)) * .6 + rausch(s) * .25, 60, 900) * np.minimum(1, t(s) * 5) * np.minimum(1, (s - t(s)) * 4); [lege(x, klopf(240, .1, 50) + klick(), a, .5) for a in np.arange(.1, 2.5, .3)]; schreib('hub', hall(x, .8, .25))
        s = 2.2; x = leer(s); [lege(x, klopf(620, .06, 80) + klick(900, 5000), a, .7) for a in np.cumsum(np.linspace(.11, .05, 27))[:26]]; schreib('kurbel', hall(x, .5, .2), .5)
        x = leer(.5); [lege(x, klopf(310, .1, 55) + klick(700, 6000), a, v) for a, v in [(0, .4), (.05, .5), (.1, .6), (.17, 1)]]; schreib('tafel', hall(x, .4, .2), .55)
        s = 1.6; f = np.interp(t(s), [0, .25, .8, s], [32, 62, 54, 78]); ph = np.cumsum(f) / SR; x = tief(sum(np.sin(2 * np.pi * ph * k) / k for k in (1, 2, 3, 4.02, 5)) + rausch(s) * .25, 700) * np.minimum(1, t(s) * 12) * np.minimum(1, (s - t(s)) * 1.8); schreib('motor', hall(x, .5, .2), .6)
        s = 1.3; x = luft(s, 180, 1300, .5) * .5; [lege(x, klopf(150, .1, 40) + klick(500, 3000), a, .5) for a in np.arange(.08, 1.05, .085)]; lege(x, klopf(80, .3, 14), 1.0, 1.2); schreib('tor', hall(x, .7, .25), .6)
        schreib('schein', papier(.45), .4); schreib('plane', hall(band(rausch(.8), 200, 2600) * bogen(.8, .7) * (1 + .6 * np.sin(2 * np.pi * 21 * t(.8))), .6, .25), .5)
        schreib('menge', hall(tief(viele(2.6, 150, stimme, lambda a: np.sin(np.pi * a) ** .5), 1800), .8, .35), .45)
        x = gleit(900, 70, 1.0) * bogen(1.0, .5) * .4 + luft(1.0, 200, 2500) * .4; x = np.concatenate([x, leer(.5)]); lege(x, klopf(58, .5, 9, .6) + band(rausch(.5), 80, 1800) * np.exp(-t(.5) * 12) * .5, .72, 1.4); schreib('fall', hall(x, .9, .3))
        x = gleit(180, 760, 2.2) * np.linspace(0, 1, int(2.2 * SR)) ** 2 * .4 + band(rausch(2.2), 700, 5000) * np.linspace(0, 1, int(2.2 * SR)) ** 3 * .5; schreib('steigt', x, .4)
    if NR == 2:
        schreib('brief', hall(papier(.6), .3, .12), .5); schreib('fluester', hall(luft(.7, 1500, 7000), .5, .3), .3)
        s = 1.9; x = band(np.sign(np.sin(2 * np.pi * 84 * t(s))) * .5 + rausch(s) * .5, 180, 3800) * np.minimum(1, t(s) * 9) * np.minimum(1, (s - t(s)) * 5) * (1 + .5 * np.sin(2 * np.pi * 26 * t(s))); schreib('wolf', hall(x, .3, .12), .5)
        x = gleit(320, 900, 1.5) * bogen(1.5, .8) * .3 + luft(1.5, 300, 2600) * .5; schreib('hinauf', hall(x, .6, .25), .45); x = sum(gleit(f, f * .7, 1.7) for f in (98, 104, 147, 155)) * np.minimum(1, t(1.7) * 3) * np.minimum(1, (1.7 - t(1.7)) * 2); schreib('schreck', hall(tief(x, 1200), 1.0, .35), .6)
        x = gleit(700, 230, .8) * bogen(.8) * .4 + luft(.8, 300, 3000) * .5; schreib('zurueck', hall(x, .4, .2), .45)
        s = 1.8; x = band(np.sign(gleit(130, 160, s)), 120, 1200) * .3 * np.minimum(1, t(s) * 6) * np.minimum(1, (s - t(s)) * 6); [lege(x, glas(900 + 300 * R.random(), .1, 60) + klick(), a, .25) for a in np.arange(.1, 1.7, .11)]; schreib('kran', hall(x, .6, .2), .45)
        x = leer(.6); lege(x, klopf(95, .4, 16, .7) + klopf(420, .3, 40) * .5 + klick(400, 3500), 0); schreib('klotz', hall(x, .4, .2), .65)
        x = leer(.22); lege(x, klick(900, 5000, .04, 170) + klopf(700, .06, 90) * .6, 0); lege(x, klick(1500, 7000, .03, 200), .07, .5); schreib('taste', x, .4)
        s = 1.4; x = leer(s); [lege(x, band(rausch(.12), 1800, 6500) * bogen(.12), a, .3 + .5 * R.random()) for a in np.arange(0, 1.25, .115)]; schreib('stift', x, .3)
        x = leer(1.0); [lege(x, klopf(170, .2, 24) + klick(300, 2400), a, .8) for a in (0, .32, .64)]; lege(x, gleit(400, 160, .9) * bogen(.9) * .25, 0); schreib('stuetze', hall(x, .5, .25), .55)
        x = leer(1.5); [lege(x, glas(f, 1.0, 5), a, .5) for a, f in [(0, 1047), (.09, 1319), (.18, 1568), (.3, 2093)]]; schreib('gut', hall(x, .8, .3), .45)
    if NR == 3:
        kug = lambda: klopf(700 + 700 * R.random(), .07, 70) + klick(1500, 6000, .05, 150) * .5
        schreib('trommel', hall(viele(3.2, 190, kug, lambda a: np.sin(np.pi * a) ** .4), .4, .2), .4)
        s = .75; x = tief(rausch(s), 900) * bogen(s, .6) * np.linspace(.4, 1, int(s * SR)) * .5; x = np.concatenate([x, leer(.3)]); lege(x, klopf(360, .15, 38) + klopf(900, .15, 60) * .5 + klick(), .68, 1.3); schreib('kugel', hall(x, .4, .2), .6)
        kl = lambda: band(rausch(.05), 800, 3800) * np.exp(-t(.05) * 85); schreib('jubel', hall(viele(2.4, 420, kl, lambda a: (1 - a) ** .5) + viele(2.4, 60, stimme, lambda a: np.sin(np.pi * a)) * .5, .7, .3), .42)
        x = leer(1.4); [lege(x, glas(1500 + i * 35, .25, 22) * .6 + klopf(500, .1, 80) * .3, i * .038, .35 + i * .012) for i in range(32)]; schreib('turm', hall(x, .4, .18), .42)
        x = leer(2.4); [lege(x, klick(1200, 6000, .04, 150) + klopf(1100, .05, 110) * .4, a, .3 + .5 * R.random()) for a in 2.3 * np.linspace(0, 1, 60) ** .55]; schreib('lichter', hall(x, .5, .25), .4)
        x = leer(.5); lege(x, band(rausch(.14), 1500, 6500) * bogen(.14), 0); lege(x, band(rausch(.14), 1500, 6500) * bogen(.14), .17, .9); schreib('kreuz', x, .4)
        x = leer(1.1); lege(x, klopf(140, .9, 7) + glas(410, .9, 7) * .6 + glas(655, .9, 9) * .3, 0); schreib('topf', hall(x, .6, .25), .6)
        x = viele(1.3, 34, muenze, lambda a: np.sin(np.pi * a) ** .5); schreib('muenzen', hall(x, .5, .2), .4)
        x = leer(3.4); [lege(x, klopf(1300, .04, 120) + klick(1800, 7000, .03, 180), a, .7) for a in 3.2 * np.linspace(0, 1, 46) ** 1.45]; schreib('rad', hall(x, .3, .15), .45)
        x = gleit(300, 180, .5) * bogen(.5) * .2 + band(rausch(.5), 200, 1200) * bogen(.5) * .3; lege(x, klopf(190, .2, 25), .3, .8); schreib('waage', hall(x, .5, .25), .4)
        x = leer(3.0); [lege(x, glas(1800 + 3000 * R.random(), .6, 9), a * 2.3, .1 + .25 * a) for a in R.random(70)]; schreib('meer', hall(x, 1.2, .45), .3)
        x = tief(np.sign(np.sin(2 * np.pi * 117 * t(.55))) + np.sign(np.sin(2 * np.pi * 124 * t(.55))), 1500) * np.minimum(1, t(.55) * 60) * np.minimum(1, (.55 - t(.55)) * 20); schreib('niete', hall(x, .3, .15), .35)
        schreib('kerze', hall(luft(.9, 500, 3000, 2), .4, .2), .3)
    if NR == 4:
        x = leer(4.0); [lege(x, klopf(2300 if i % 2 else 1850, .04, 130) + klick(2500, 9000, .02, 260), i * .4, .7) for i in range(10)]; schreib('ticken', hall(x, .4, .25), .35)
        x = leer(1.6); lege(x, glas(1240, 1.5, 4) + glas(1870, 1.5, 6) * .4 + klopf(300, .1, 60), 0); schreib('glas', hall(x, .7, .25), .45)
        schreib('schein', papier(.4), .4); schreib('karte', hall(papier(.3), .2, .1), .4)
        x = leer(1.1); [lege(x, klopf(480, .05, 80) + klick(900, 6000), a, .7) for a in np.arange(0, .32, .045)]; lege(x, glas(2350, .7, 5), .36, .7); schreib('kasse', hall(x, .4, .2), .5)
        x = leer(.3); lege(x, band(rausch(.12), 700, 6000) * bogen(.12) + 0, 0, .7); lege(x, klopf(520, .08, 70), .1, .6); schreib('blatt', x, .35)
        x = leer(.9); lege(x, klopf(135, .4, 18, .5) + klopf(330, .3, 30) * .7 + klick(500, 4000), 0); lege(x, klopf(135, .3, 24), .2, .35); schreib('hammer', hall(x, .8, .35), .7)
        s = .8; x = gleit(230, 300, s, lambda q: np.sin(q) + .4 * np.sin(2.01 * q)) * bogen(s) * .15 + luft(s, 200, 900) * .3; x = np.concatenate([x, leer(.3)]); lege(x, klopf(95, .3, 18) + klick(300, 2500), .75, 1.0); schreib('tuer', hall(x, .6, .25), .5)
        schreib('lupe', hall(gleit(500, 1100, .7) * bogen(.7, 2) * .12 + luft(.7, 800, 4000, 2) * .4, .5, .3), .3)
        x = leer(2.0); [lege(x, klopf(1500, .03, 140) + klick(2500, 8000, .02, 250), a, .5) for a in np.arange(0, 1.9, .1)]; schreib('werk', hall(x, .3, .2), .3)
        x = leer(1.3); [lege(x, glas(f, .9, 5), a, .45) for a, f in [(0, 880), (.14, 1109), (.28, 1319)]]; schreib('ladenglocke', hall(x, .6, .25), .4); schreib('wind', hall(luft(2.4, 250, 1100, 1.2), .8, .3), .3)
    if NR == 5:
        s = 4.6; schreib('strom', hall(viele(s, 210, muenze, lambda a: np.sin(np.pi * a) ** .35), .6, .25), .4)
        x = leer(.5); lege(x, klopf(260, .1, 45) + klick(700, 5000), 0, .6); lege(x, klopf(170, .25, 26) + klopf(1150, .1, 70) * .5 + klick(900, 7000), .07, 1); schreib('schalter', hall(x, .35, .2), .65)
        x = leer(1.3); [lege(x, klopf(900 + 90 * R.random(), .04, 110) + klick(1800, 7000, .03, 190), a + .02 * R.random(), .6) for a in np.arange(0, 1.2, .092)]; schreib('tippen', x, .35)
        s = .75; x = luft(s, 250, 2200, .8) * .5 + gleit(180, 260, s) * bogen(s) * .12; x = np.concatenate([x, leer(.3)]); lege(x, glas(1568, .3, 9), .55, .35); schreib('tuer', hall(x, .6, .25), .5)
        s = 1.2; x = band(rausch(s), 200, 1700) * bogen(s, .5) * (.6 + .4 * np.sin(2 * np.pi * 14 * t(s))) * .6; lege(x, klopf(90, .3, 20), .95, .7); schreib('karton', hall(x, .4, .15), .5)
        x = leer(.9); lege(x, klopf(105, .5, 13, .6) + klopf(290, .3, 28) * .6 + klick(400, 4000), 0); schreib('hammer', hall(x, 1.0, .4), .75)
        s = 2.8; schreib('schritte', hall(viele(s, 170, lambda: klopf(260 + 260 * R.random(), .05, 85) + klick(700, 3500, .04, 150) * .4, lambda a: np.sin(np.pi * a) ** .4), .5, .25), .4)
        s = .9; x = gleit(1500, 500, s) * np.sin(2 * np.pi * 31 * t(s)) * bogen(s) * .15; x = np.concatenate([x, leer(.6)]); [lege(x, klopf(210, .2, 24) + glas(620, .2, 18) * .5 + klick(400, 4000), a, v) for a, v in [(.86, 1), (1.06, .5), (1.17, .3)]]; schreib('schild', hall(x, .6, .25), .6)
        schreib('blatt', papier(.4), .4); schreib('wind', hall(luft(2.6, 300, 1300, 1.2), .8, .3), .3); x = leer(.9); [lege(x, glas(f, .5, 9), a, .5) for a, f in [(0, 988), (.1, 1480)]]; schreib('zahl', hall(x, .5, .25), .4)
    if NR == 6:
        s = 5.0; kn = lambda: klick(1500 + 1500 * R.random(), 9000, .03, 220) + klopf(800 + 900 * R.random(), .02, 200) * .4; schreib('knistern', viele(s, 120, kn, lambda a: 1) + tief(rausch(s), 260) * .06 * bogen(s, .2), .35)
        s = .9; schreib('schaben', hall(band(rausch(s), 900, 5200) * bogen(s, .7) * (.7 + .3 * np.sin(2 * np.pi * 9 * t(s))), .3, .15), .35)
        x = leer(2.0); [lege(x, glas(900 * 2 ** (i / 7), .7, 6), i * .09, .15 + .03 * i) for i in range(15)]; schreib('funken', hall(x, 1.0, .4), .32)
        x = leer(.5); lege(x, klopf(120, .3, 22, .5) + klick(300, 2600), 0); schreib('stempel', hall(x, .4, .2), .6); schreib('schein', papier(.45), .42)
        s = .8; x = band(rausch(s), 500, 2800) * bogen(s) * .5; lege(x, klopf(450, .1, 60), .7, .6); schreib('lineal', hall(x, .3, .15), .38)
        s = .75; x = band(rausch(s) * np.repeat(R.random(int(s * 260) + 2), SR // 260 + 1)[:int(s * SR)] ** 1.5, 900, 9000) * np.linspace(.4, 1, int(s * SR)); schreib('riss', hall(x, .3, .12), .55)
        x = tief(np.sign(np.sin(2 * np.pi * 139 * t(.4))), 1100) * np.exp(-t(.4) * 5); schreib('falsch', hall(x, .3, .15), .32)
        x = viele(3.2, 46, lambda: klick(1200, 6000, .05, 110) + klopf(850, .04, 110) * .4); schreib('schnipsel', x, .32)
        x = leer(.9); lege(x, papier(.5), 0, .7); lege(x, klopf(85, .4, 14, .5) + klick(200, 1800), .42, 1.1); schreib('paket', hall(x, .4, .2), .6)
        s = .8; schreib('zisch', hall(hoch(rausch(s), 3200) * np.exp(-t(s) * 4) * np.minimum(1, t(s) * 30), .3, .15), .28)
        x = leer(1.2); lege(x, klopf(62, .7, 8, .9) + glas(1450, .7, 9) * .3 + band(rausch(.7), 100, 2200) * np.exp(-t(.7) * 14) * .6, 0); schreib('wumm', hall(x, .8, .3), .75)
        s = 2.4; x = leer(s); [lege(x, band(rausch(.13), 1700, 6500) * bogen(.13), a, .3 + .5 * R.random()) for a in np.arange(0, 2.25, .12)]; schreib('stift', x, .3)
        s = 2.2; f = 62 + 8 * np.sin(t(s) * 2); ph = np.cumsum(f) / SR; x = tief(sum(np.sin(2 * np.pi * ph * k) / k for k in (1, 2, 3, 4.03)) + rausch(s) * .2, 600) * bogen(s, .5); schreib('laster', hall(x, .4, .15), .45)
        x = gleit(700, 170, .9) * bogen(.9, .6) * .3; x = np.concatenate([x, leer(.4)]); lege(x, klopf(75, .3, 14), .88, 1); schreib('loch', hall(x, .7, .3), .5)
        x = leer(2.6); [lege(x, klopf(1900, .03, 140) + klick(2500, 8000, .02, 240), a + .05 * R.random(), .5) for a in np.arange(0, 2.5, .34)]; schreib('pinzette', hall(x, .4, .25), .32)
        x = leer(1.2); lege(x, klick(1800, 9000, .05, 90), 0, .9); lege(x, klick(1800, 9000, .05, 90), .14, .9); lege(x, band(rausch(.9), 300, 2200) * np.exp(-t(.9) * 4) * np.minimum(1, t(.9) * 20), .2, .5); schreib('feuerzeug', hall(x, .3, .12), .45)
        x = leer(.8); lege(x, klopf(340, .2, 30), 0, .7); lege(x, klopf(260, .2, 30), .14, .5); schreib('kippt', hall(x, .4, .2), .45); x = leer(1.6); lege(x, klopf(300, .1, 50) + klick(600, 4000), 0, .7); [lege(x, glas(f, 1.0, 4.5), .12 + a, .4) for a, f in [(0, 784), (.12, 988), (.24, 1175)]]; schreib('dose', hall(x, .7, .3), .45)
        x = leer(.4); lege(x, band(rausch(.1), 700, 6000) * bogen(.1), 0, .6); lege(x, klopf(480, .08, 70), .09, .6); schreib('blatt', x, .35)
    if NR == 7:
        x = leer(3.0)
        for a in (0, .5, 1.4, 1.62, 2.3): lege(x, gleit(3100 + 500 * R.random(), 4100, .09) * bogen(.09), a, .4); lege(x, gleit(4200, 3300, .1) * bogen(.1), a + .11, .3)
        schreib('voegel', hall(x, .8, .4), .2)
        s = 2.4; x = band(rausch(s), 900, 3600) * bogen(s, .4) * .16 * (1 + .6 * np.sin(2 * np.pi * 7 * t(s))); [lege(x, glas(1900 + 200 * R.random(), .2, 22), a, .25) for a in np.arange(0, 2.3, .23)]; schreib('rollt', hall(x, .3, .15), .38)
        x = leer(.8); [lege(x, glas(f, .5, 9), a, .6) for a, f in [(0, 2637), (.08, 3520)]]; schreib('muenze', hall(x, .4, .2), .42)
        x = leer(1.0); lege(x, gleit(560, 380, .35, lambda q: np.sin(q) + .3 * np.sin(2 * q)) * bogen(.35), 0, .5); lege(x, gleit(470, 260, .55, lambda q: np.sin(q) + .3 * np.sin(2 * q)) * bogen(.55), .38, .5); schreib('traurig', hall(x, .4, .2), .3)
        x = leer(1.5); [lege(x, klopf(300 if i % 2 else 380, .07, 60) + klick(600, 4000), i * .11, .6) for i in range(13)]; schreib('raeder', hall(x, .4, .2), .42)
        s = 3.6; x = band(rausch(s), 350, 2600) * .3 * bogen(s, .35); [lege(x, gleit(300 + 500 * R.random(), 900 + 600 * R.random(), .06) * bogen(.06), a * 3.4, .12) for a in R.random(90)]; schreib('wasser', hall(x, .5, .2), .3)
        s = .7; x = gleit(700, 950, s) * bogen(s) * (1 + np.sin(2 * np.pi * 27 * t(s))) * .1 + luft(s, 600, 2600) * .2; x = np.concatenate([x, leer(.2)]); lege(x, klopf(160, .2, 26), .66, .8); schreib('ventil', hall(x, .5, .2), .42)
        x = leer(.5); lege(x, gleit(520, 1500, .07) * np.exp(-t(.07) * 25), 0); schreib('tropfen', hall(x, .6, .5), .4)
        x = leer(3.0); [lege(x, glas(1400 + i * 22, .16, 34) + klopf(420, .06, 90) * .4, i * .037, .3 + .3 * R.random()) for i in range(75)]; schreib('fuellen', hall(x, .4, .15), .4)
        x = leer(.4); lege(x, band(rausch(.13), 700, 6000) * bogen(.13), 0, .8); lege(x, klopf(420, .08, 70), .11, .5); schreib('blatt', x, .35)
        x = leer(1.4); [lege(x, glas(f, .9, 6), a, .45) for a, f in [(0, 1397), (.08, 1760), (.16, 2093), (.26, 2794)]]; schreib('stern', hall(x, .8, .35), .4)
        x = leer(.7); lege(x, gleit(420, 190, .4) * bogen(.4) * .5, 0); lege(x, klopf(110, .3, 20), .38, .9); schreib('runter', hall(x, .4, .2), .48)
        x = leer(2.2); [lege(x, glas(1200 + 2200 * R.random(), .5, 9), a * 1.9, .2 + .2 * a) for a in np.linspace(0, 1, 30)]; schreib('sterne', hall(x, 1.0, .4), .32)
        s = 3.0; schreib('zeit', hall(band(rausch(s), 300, 2400) * bogen(s) * (1 + .7 * np.sin(2 * np.pi * 2.7 * t(s))), .7, .3), .35)
        x = leer(2.6); [lege(x, klopf(420 if i % 2 else 360, .08, 60) + klick(700, 3500, .04, 130) * .5, i * .29 + .03 * R.random(), .6) for i in range(9)]; schreib('tapsen', hall(x, .3, .15), .4)

# ── Instrumente ──
hz = lambda m: 440 * 2 ** ((m - 69) / 12); C = {}
def merk(f):
    def g(*a):
        k = (f.__name__,) + a
        if k not in C: C[k] = f(*a)
        return C[k]
    return g
@merk
def saite(m, s=1.2, hell=.5, d=.996):
    N = SR / hz(m) - .5; n0 = int(N); fr = N - n0; x = leer(s); x[:n0] = tief(R.standard_normal(n0), 1200 + 9000 * hell); a = np.zeros(n0 + 3); a[0] = 1; a[n0] = -d * .5 * (1 - fr); a[n0 + 1] = -d * .5; a[n0 + 2] = -d * .5 * fr
    y = lfilter([1], a, x); return y / np.abs(y).max() * np.minimum(1, (s - t(s)) * 12)
@merk
def marimba(m, s=.6): f = hz(m); return (np.sin(2 * np.pi * f * t(s)) + .3 * np.sin(8 * np.pi * f * t(s)) * np.exp(-t(s) * 22) + .06 * np.sin(19.8 * np.pi * f * t(s)) * np.exp(-t(s) * 45)) * np.exp(-t(s) * 7) * np.minimum(1, t(s) * 500)
@merk
def celesta(m, s=1.6): return glas(hz(m), s, 3.2) * np.minimum(1, t(s) * 400)
@merk
def orgel(m, s=.4): f = hz(m); return sum(np.sin(2 * np.pi * f * k * t(s) * (1 + .0008 * np.sin(2 * np.pi * 6.3 * t(s)))) * v for k, v in [(1, 1), (2, .7), (3, .45), (4, .25), (.5, .5)]) * np.minimum(1, t(s) * 120) * np.minimum(1, (s - t(s)) * 40) * .45
@merk
def balg(m, s=.5): f = hz(m); return tief(sum(np.sign(np.sin(2 * np.pi * f * q * t(s) + q)) for q in (.9965, 1, 1.004)), 2600) * np.minimum(1, t(s) * 25) * np.minimum(1, (s - t(s)) * 14) * .2
@merk
def saege(m, s=.3, auf=1800, d=6.0): f = hz(m); x = sum(2 * ((f * q * t(s)) % 1) - 1 for q in (.996, 1.004)); return tief(x, auf) * np.exp(-t(s) * d) * np.minimum(1, t(s) * 300) * .4
@merk
def flaeche(m, s=4.0, auf=900): f = hz(m); x = sum(2 * ((f * q * t(s) + q * 7) % 1) - 1 for q in (.993, 1, 1.008)); return tief(x, auf) * np.minimum(1, t(s) * 1.6) * np.minimum(1, (s - t(s)) * 1.6) * .16
@merk
def pfiff(m, s=.5): f = hz(m); return (np.sin(2 * np.pi * f * t(s) + .5 * np.sin(2 * np.pi * 5.6 * t(s)) * np.minimum(1, t(s) * 4)) + .04 * band(rausch(s), f * .8, f * 1.3)) * np.minimum(1, t(s) * 30) * np.minimum(1, (s - t(s)) * 12)
@merk
def bass(m, s=.5, d=4.5): f = hz(m); return np.tanh((np.sin(2 * np.pi * f * t(s)) + .5 * np.sin(4 * np.pi * f * t(s)) + .2 * np.sin(6 * np.pi * f * t(s))) * 1.2) * np.exp(-t(s) * d) * np.minimum(1, t(s) * 200)
KICK = klopf(52, .3, 14, 1.4); BESEN = band(rausch(.16), 1800, 8500) * np.exp(-t(.16) * 26); HUT = hoch(rausch(.05), 7000) * np.exp(-t(.05) * 90); KLATSCH = band(rausch(.12), 900, 5000) * np.exp(-t(.12) * 38); SCHUETTEL = hoch(rausch(.09), 5000) * bogen(.09); HOLZ = klopf(880, .08, 60) + klopf(1320, .08, 80) * .4; SCHNIPS = klopf(1750, .06, 75) + klick(1500, 6000, .05, 100) * .5
L, Q = leer(DAUER + 4), leer(DAUER + 4)
def sp(x, a, v, pan=0.0): lege(L, x, a, v * (1 - pan * .6)); lege(Q, x, a + (.004 if pan else 0), v * (1 + pan * .6))

def musik():
    """Jedes Stück hat Abschnitte: (Beginn, Dichte 0–3). Die Dichte folgt dem Film, nicht einem festen Aufbau."""
    if NR == 1:  # Nachtfahrt, d-Moll, 100: Analogbass, Arpeggio, Kick. Bricht mit dem Kurs ab
        B, teile = 60 / 100, [(0, 1), (T(1), 2), (T(2), 1), (T(4), 2), (T(5), 1), (T(8), 3), (T(10), 1), (T(10, 'stürzte'), 0), (T(11), 1), (T(11, 'mussten'), 2)]; AK = [(38, [62, 65, 69, 72]), (34, [62, 65, 70, 74]), (41, [60, 65, 69, 72]), (36, [60, 64, 67, 74])]; n = 4
        def takt(k, i, a, q, d):
            g, ak = AK[(k // 2) % 4]
            if i == 0 and k % 2 == 0: [sp(flaeche(m, 5.0, 700 + 250 * d), a, .5, p) for m, p in zip(ak[:3], (-.5, 0, .5))]
            if d >= 1: sp(saege(g + (12 if q % 8 == 6 else 0), .24, 500 + 280 * d), a, .55)
            if d >= 2 or (d == 1 and q % 2 == 0): sp(saege(ak[(q * 3 + k) % 4] + 12, .3, 2600, 9), a, .13, .6 if q % 2 else -.6)
            if d >= 2 and q % 4 == 0: sp(KICK, a, .75)
            if d >= 3 and q % 8 == 4: sp(KLATSCH, a, .3)
            if d >= 2 and q % 4 == 2: sp(HUT, a, .14, .3)
        raster = 4
    if NR == 2:  # Büro-Schmunzler, C-Dur, 116: gezupfte Saiten, Marimba, Schnipsen
        B, teile = 60 / 116, [(0, 1), (T(1), 2), (T(2), 1), (T(3), 0), (T(4), 2), (T(5), 2), (T(7), 3), (T(8), 2), (T(9), 0), (T(9, 'ganz'), 1), (T(10), 2), (T(11), 3)]; AK = [(36, [60, 64, 67]), (45, [60, 64, 69]), (41, [60, 65, 69]), (43, [59, 65, 67])]; n = 4; MEL = [{0: 76, 3: 79, 6: 76}, {2: 72, 4: 74, 5: 76}, {0: 77, 2: 76, 4: 74, 7: 72}, {1: 74, 4: 71}]
        def takt(k, i, a, q, d):
            g, ak = AK[k % 4]
            if q in (0, 4): sp(saite(g + (7 if q else 0), .5, .25), a, .55)
            if q in (2, 6) and d: [sp(saite(m, .3, .5), a, .2, p) for m, p in zip(ak, (-.4, 0, .4))]
            if d >= 2 and q in MEL[(k + k // 4) % 4]: sp(marimba(MEL[(k + k // 4) % 4][q]), a, .36, .25)
            if d >= 3 and q in MEL[k % 4]: sp(marimba(MEL[k % 4][q] + 12), a, .12, -.4)
            if d >= 1 and q in (2, 6): sp(SCHNIPS, a, .16, -.3)
            if d >= 3 and q % 2: sp(SCHUETTEL, a, .1, .4)
        raster = 2
    if NR == 3:  # Samstagabend-Show, G-Dur, 108, Bossa: Heimorgel, Rassel, Holzblock
        B, teile = 60 / 108, [(0, 3), (T(1), 1), (T(1, 'denn'), 2), (T(2), 0), (T(3), 2), (T(4), 1), (T(5), 2), (T(5, 'mehr'), 1), (T(6), 2), (T(7), 0), (T(8), 1), (T(8, 'müsstest'), 2)]; AK = [(43, [59, 62, 66, 69]), (40, [59, 62, 67, 71]), (45, [60, 64, 67, 71]), (38, [60, 64, 66, 69])]; n = 4; MEL = [{0: 78, 3: 74, 5: 71, 6: 74}, {2: 76, 5: 79}, {0: 76, 2: 72, 3: 76, 6: 79}, {1: 78, 4: 81, 7: 78}]
        def takt(k, i, a, q, d):
            g, ak = AK[k % 4]
            if q in (0, 3, 4, 7): sp(bass(g - (12 if g > 42 else 0) + (7 if q in (3, 4) else 0)), a, .5)
            if d and q in ((0, 3, 6) if k % 2 else (1, 4, 7)): [sp(orgel(m, .2), a, .1, p) for m, p in zip(ak, (-.5, -.2, .2, .5))]
            if d >= 2 and q in MEL[k % 4]: sp(orgel(MEL[k % 4][q], .42), a, .2, .2)
            sp(SCHUETTEL, a, .16 if q % 2 == 0 else .09, .4)
            if d >= 1 and q in (0, 3, 6): sp(HOLZ, a, .14, -.4)
            if d >= 3 and q in (2, 6): sp(BESEN, a, .14)
        raster = 2
    if NR == 4:  # Altstadt-Walzer, a-Moll, 138, Dreivierteltakt: Akkordeon, Zupfbass, Spieluhr
        B, teile = 60 / 138, [(0, 2), (T(1), 1), (T(2), 2), (T(3), 1), (T(4), 2), (T(5), 1), (T(6), 1), (T(6, 'hundertvierzehn'), 2), (T(7), 0), (T(8), 1), (T(9), 2), (T(10), 1)]; AK = [(45, [57, 60, 64]), (45, [57, 60, 64]), (38, [57, 62, 65]), (40, [56, 59, 62]), (41, [57, 60, 65]), (43, [55, 59, 62]), (36, [55, 60, 64]), (40, [56, 59, 64])]; n = 3; MEL = [[(0, 76, 2)], [(0, 72, 1), (1, 74, 1), (2, 76, 1)], [(0, 77, 2), (2, 74, 1)], [(0, 71, 3)], [(0, 72, 1), (1, 76, 1), (2, 81, 1)], [(0, 79, 2), (2, 77, 1)], [(0, 76, 2), (2, 72, 1)], [(0, 71, 1), (1, 68, 1), (2, 71, 1)]]
        def takt(k, i, a, q, d):
            g, ak = AK[k % 8]
            if q == 0: sp(saite(g - (12 if g > 42 else 0), .8, .2), a, .75)
            if q and d: [sp(balg(m, .2), a, .3, p) for m, p in zip(ak, (-.4, 0, .4))]
            if d >= 2: [sp(balg(m, .95 * B * l), a, .5, .15) for b, m, l in MEL[k % 8] if b == q]
            if d == 1 and k % 2 == 0: [sp(celesta(m + 12), a, .13, -.4) for b, m, l in MEL[k % 8] if b == q]
            if d == 0 and q == 0: sp(celesta(ak[k % 3] + 24), a, .15, .4)
            if q and d >= 2: sp(BESEN, a, .07, .3)
        raster = 1
    if NR == 5:  # Technik-Puls, Es-Dur lydisch, 122: Glasplinken, runder Bass, trockener Beat
        B, teile = 60 / 122, [(0, 1), (T(0, 'und'), 2), (T(1), 2), (T(2), 1), (T(3), 1), (T(3, 'tag'), 2), (T(4), 3), (T(5), 1), (T(6), 2), (T(7), 0), (T(8), 1), (T(8, 'zahlen'), 2), (T(9), 1), (T(9, 'dass'), 2)]; AK = [(39, [63, 67, 70, 74]), (41, [65, 69, 72, 75]), (36, [63, 67, 70, 72]), (44, [63, 67, 68, 74])]; n = 4; MU = [0, 3, 6, 8, 11, 14]
        def takt(k, i, a, q, d):
            g, ak = AK[(k // 2) % 4]
            if q in (0, 6, 10) and d: sp(bass(g - (12 if g > 42 else 0), .32, 7), a, .6)
            if q in MU: j = MU.index(q); sp(celesta(ak[(j + k) % 4] + 12, .7), a, .2 if d else .13, .5 if j % 2 else -.5)
            if d >= 2 and q in (4, 12): sp(SCHNIPS, a, .22)
            if d >= 2 and q in (0, 8): sp(KICK, a, .6)
            if d >= 3 and q % 2 == 0: sp(HUT, a, .12, .3)
            if d >= 3 and q in (2, 7, 10, 15): sp(saite(ak[(q + k) % 4] + 12, .3, .8), a, .15, .2)
            if q == 0 and k % 2 == 0: [sp(flaeche(m, 4.0, 650), a, .3, p) for m, p in zip(ak[:3], (-.6, 0, .6))]
        raster = 4
    if NR == 6:  # Spurensuche, e-Moll nach G-Dur, 92: gestopfte Saiten, Celesta, tiefe Fläche. Am Morgen hell
        B, hell = 60 / 92, T(12); teile = [(0, 0), (T(1), 1), (T(2), 2), (T(4), 1), (T(5), 0), (T(6), 1), (T(7), 2), (T(7, 'münzen'), 1), (T(8), 2), (T(9), 2), (T(10), 1), (T(11), 0), (T(11, 'unfall'), 1), (T(12), 3)]; n = 4
        MO, DU = [(40, [59, 64, 67]), (36, [60, 64, 67]), (45, [60, 64, 69]), (47, [59, 63, 66])], [(43, [59, 62, 67]), (38, [57, 62, 66]), (36, [60, 64, 67]), (38, [60, 62, 66])]; MEL = [{0: 83, 3: 79, 6: 76}, {2: 79, 5: 76}, {0: 81, 4: 76, 7: 72}, {1: 78, 4: 75}]
        def takt(k, i, a, q, d):
            du = a >= hell - .2; g, ak = (DU if du else MO)[k % 4]
            if q == 0: [sp(flaeche(m - 12, 3.6, 480 if not du else 900), a, .42, p) for m, p in zip(ak, (-.5, 0, .5))]; sp(saite(g, 1.4, .15), a, .6)
            if d and q in (3, 5, 6): sp(saite(ak[(q + k) % 3], .28, .3, .97), a, .3, (-.4, .4)[q % 2])
            if d >= 2 and q in (1, 2, 4, 7): sp(saite(ak[(q * 2) % 3] + 12, .24, .35, .97), a, .16, (.5, -.5)[q % 2])
            if q in MEL[k % 4] and (d != 1 or k % 2): sp(celesta(MEL[k % 4][q] + (-1 if not du and False else 0) if not du else ak[q % 3] + 24), a, .17, .3)
            if d >= 2 and q in (2, 6): sp(HOLZ, a, .07, -.3)
        raster = 2
    if NR == 7:  # Frühlingsstraße, F-Dur, 104: Ukulele, Pfeifen, Stampfen und Klatschen
        B, teile = 60 / 104, [(0, 3), (T(0, 'nicht'), 1), (T(1), 3), (T(2), 2), (T(3), 1), (T(3, 'leer'), 0), (T(4), 2), (T(5), 2), (T(6), 1), (T(7), 2), (T(8), 1), (T(9), 1), (T(9, 'bezahlt'), 2), (T(9, 'manche'), 3)]; AK = [(41, [60, 65, 69, 72]), (36, [60, 64, 67, 72]), (38, [62, 65, 69, 74]), (34, [62, 65, 70, 74])]; n = 4; MEL = [[(0, 81, 2), (2, 79, 1), (3, 77, 3), (6, 81, 2)], [(0, 79, 3), (4, 76, 2), (6, 79, 2)], [(0, 77, 2), (2, 81, 2), (4, 86, 3)], [(0, 84, 2), (2, 82, 2), (4, 79, 2), (6, 77, 2)]]
        def takt(k, i, a, q, d):
            g, ak = AK[k % 4]
            if q in (0, 2, 3, 5, 6, 7) and (d or q in (0, 3)): [sp(saite(m, .45, .75), a + j * .011, (.17 if q in (0, 3, 6) else .1), -.25) for j, m in enumerate(ak if q % 2 == 0 else ak[::-1])]
            if q in (0, 4) and d: sp(bass(g + (7 if q else 0), .5), a, .45)
            if d >= 3: [sp(pfiff(m, .92 * B / 2 * l), a, .15, .25) for b, m, l in MEL[k % 4] if b == q]
            if d >= 2 and q in (2, 6): sp(KLATSCH, a, .18, .2)
            if d >= 2 and q in (0, 4): sp(KICK, a, .4)
            if d == 2 and k % 2 and q in (1, 5): sp(marimba(ak[q % 4] + 12), a, .2, .4)
        raster = 2
    schluss = DAUER - 1.75; k = 0; a0 = .05
    while a0 < schluss - .1:
        for q in range(n * raster):
            a = a0 + q * B / raster + (.03 * B if q % 2 and NR in (2, 3, 7) else 0)
            if a >= schluss - .05: break
            takt(k, 0 if q == 0 else 1, a, q, [d for ab, d in teile if ab - .12 <= a][-1] if a > teile[0][0] else teile[0][1])
        a0 += n * B; k += 1
    F = {1: (saege, [38, 50, 57, 62, 65]), 2: (saite, [36, 48, 60, 64, 67, 72]), 3: (orgel, [43, 55, 59, 62, 66, 71]), 4: (saite, [33, 45, 57, 60, 64, 69]), 5: (celesta, [51, 63, 67, 70, 74, 79]), 6: (saite, [43, 55, 59, 62, 67, 71]), 7: (saite, [41, 53, 60, 65, 69, 77])}[NR]
    for j, m in enumerate(F[1]): sp(F[0](m, 1.7), schluss + j * (.02 if NR != 3 else 0), .34 if NR != 3 else .16, (j % 3 - 1) * .4)
    r, an = {1: (1.6, .25), 2: (.6, .14), 3: (.9, .18), 4: (1.0, .2), 5: (1.1, .2), 6: (1.8, .3), 7: (.6, .13)}[NR]; N = int(DAUER * SR)
    m = np.stack([hall(L, r, an)[:N], hall(Q, r, an)[:N]], 1); m = hoch(m[:, 0], 32), hoch(m[:, 1], 32); m = np.stack(m, 1); m *= .1 / np.sqrt((m ** 2).mean()); m = np.tanh(m * 1.3) / 1.3; schreib('musik', m, float(min(.95, np.abs(m).max())))
geraeusche(); musik()
for p in sorted(ZIEL.glob('*.wav')):
    with wave.open(str(p)) as w: d = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768; assert np.isfinite(d).all() and np.abs(d).max() > .05, p.name
print(NR, ZIEL.name, len(list(ZIEL.glob('*.wav'))), f'{DAUER:.1f} s')
