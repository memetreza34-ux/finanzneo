# Klänge und Musik des SAP-Langvideos, Anfangssequenz. Alles gerechnet, keine fremden Aufnahmen.
# Aufruf: python youtube/2027-01-01_sap-37-milliarden/klang.py <zielordner>   → <ziel>/*.wav (48 kHz). Stellen kommen aus timing.json
import json, re, sys, wave
import numpy as np
from pathlib import Path
from scipy.signal import butter, fftconvolve, lfilter, sosfilt
SR = 48000; R = np.random.default_rng(37); HIER = Path(__file__).parent; ZIEL = Path(sys.argv[1]); ZIEL.mkdir(parents=True, exist_ok=True)
W = json.loads((HIER / 'timing.json').read_text())['worte']; ENDE = W[-1]['e']; DAUER = ENDE + 2.3
rein = lambda x: re.sub(r'[^a-zäöüß0-9]', '', x.lower())
def T(z, w='', nr=0): return [x['s'] for x in W if x['zeile'] == z and (not w or rein(x['w']) == w)][nr]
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
    s = 6.5; x = tief(rausch(s), 210) * (1 + .3 * np.sin(2 * np.pi * .9 * t(s))) * 1.6 + band(rausch(s), 300, 1400) * .06
    for a in np.arange(.25, s - .3, 1.05): [lege(x, klopf(130, .12, 38) + klick(300, 1800, .05, 90) * .6, a + d, v) for d, v in ((0, .5), (.13, .4))]
    schreib('bahn', hall(x, .5, .2), .5); schreib('stoff', hall(band(rausch(.5), 400, 3200) * bogen(.5, 2) * (.6 + .4 * np.repeat(R.random(60), SR // 120)[:int(.5 * SR)]), .2, .1), .4)
    schreib('schein', papier(.42), .4); schreib('tasche', hall(band(rausch(.28), 300, 2400) * bogen(.28) + np.asarray(klopf(160, .28, 30)) * .5, .2, .1), .45)
    x = leer(1.5); [lege(x, klopf(1500 - i * 34, .03, 130) + klick(1500, 7000, .03, 200), a, .55) for i, a in enumerate(np.linspace(0, .85, 22))]; schreib('zaehlwerk', hall(x, .4, .2), .42)
    s = 3.4; x = leer(s); n = 73
    for i in range(n): a = 2.9 * (i / n) ** 1.05; lege(x, klopf(980 * .987 ** i, .05, 80) + klick(900, 5200, .03, 190) * .7, a, .22 + .2 * R.random())
    lege(x, gleit(210, 52, 3.1) * bogen(3.1, .6) * .3, 0); lege(x, klopf(44, .9, 5, .5), 2.45, .9); schreib('lichter', hall(x, 1.3, .4), .6)
    s = 7.0; schreib('nacht', hall(luft(s, 180, 700, .5) * (1 + .5 * np.sin(2 * np.pi * .31 * t(s))) + tief(rausch(s), 90) * .5 * bogen(s, .3), .8, .3), .32); schreib('laub', hall(viele(1.8, 26, lambda: klick(1800, 7500, .05, 90)) * .6 + luft(1.8, 900, 4500, 2) * .25, .5, .25), .26)
    x = leer(.5); lege(x, klopf(120, .3, 22, .5) + klopf(300, .2, 40) * .4 + klick(300, 2600), 0); schreib('stempel', hall(x, .35, .18), .6)
    s = 1.5; x = band(rausch(s), 1200, 5200) * bogen(s, .4) * (.7 + .3 * np.sin(2 * np.pi * 6 * t(s))) * .5 + gleit(1900, 2250, s) * bogen(s, .5) * .03; schreib('marker', hall(x, .25, .1), .3); schreib('blatt', hall(papier(.38), .3, .12), .4); schreib('tasse', hall(glas(1650, .5, 14) * .5 + klopf(330, .5, 50), .3, .15), .35)
    s = 6.0; x = tief(viele(s, 300, stimme, lambda a: np.sin(np.pi * a) ** .25), 1100); [lege(x, glas(f, 1.2, 4) * .5, a) for a, f in ((.5, 784), (.78, 988), (1.06, 1175))]; schreib('halle', hall(x, 1.6, .7), .4)
    schreib('zaehlen', papier(.17), .36)
    def piep(): f = 2600 + 1800 * R.random(); return band(gleit(f, f * (1.25 if R.random() > .5 else .8), .09) * bogen(.09), 1800, 8000)
    s = 16.0; x = luft(s, 200, 900, .2) * .05
    for _ in range(15): a = R.random() * (s - 1.2); [lege(x, piep(), a + j * .13, .25 + .3 * R.random()) for j in range(R.integers(2, 6))]
    schreib('hof', hall(x, 1.0, .45), .3)
    x = leer(.7); [lege(x, glas(2600 + 2400 * R.random(), .3, 18), a, .3 + .4 * R.random()) for a in np.sort(R.random(9)) * .35]; schreib('schluessel', hall(x, .3, .15), .36)
    s = .9; x = gleit(190, 420, s, lambda q: np.sin(q) + .3 * np.sin(2.01 * q)) * bogen(s) * .2 + luft(s, 250, 1800) * .5; x = np.concatenate([x, leer(.4)]); lege(x, klopf(105, .35, 16, .5) + klopf(260, .3, 28) * .5 + klick(300, 3200), .82); schreib('aufklappen', hall(x, .6, .25), .6)
    for i in range(10):  # zehn Schilder, jedes klingt anders: Holzgröße, Kettenklirren, Nachschwingen
        g = 205 * 2 ** (i / 13) * (.97 + .06 * R.random()); x = leer(.55); lege(x, klopf(g, .2, 26 + 2 * i, .2) + klopf(g * 2.71, .12, 55) * .45 + klick(700, 5200, .04, 120) * .7, .05); lege(x, klopf(g * 1.02, .15, 34), .05 + .12 + .02 * R.random(), .3); [lege(x, glas(3000 + 1600 * R.random(), .15, 26), .03 + .2 * R.random(), .12) for _ in range(3)]; schreib(f'schild{i}', hall(x, .35, .16), .55)
    x = leer(1.7); [lege(x, band(rausch(.07), 1700, 7200) * bogen(.07) + np.asarray(klopf(900, .07, 90)) * .25, a, .35 + .5 * R.random()) for a in np.concatenate([np.arange(.03, .42, .066), np.arange(.48, .84, .066), np.arange(1.0, 1.5, .066)])]; schreib('kreide', hall(x, .25, .12), .32)
    x = leer(1.0); [lege(x, glas(f, .8, 6), a, .5) for a, f in ((0, 1175), (.11, 1568))]; schreib('verkauft', hall(x, .5, .22), .38)
    s = 1.7; x = luft(s, 300, 1500, 2) * .35; [lege(x, piep(), 1.0 + j * .14, .5) for j in range(4)]; schreib('tagwechsel', hall(x, .8, .35), .36)
    x = leer(.9); lege(x, klopf(85, .5, 12, .5) + klopf(190, .3, 26) * .5, 0); lege(x, gleit(330, 190, .6) * bogen(.6) * .2, .05); schreib('runter', hall(x, .5, .2), .5)
    bl = lambda: gleit(190 + 260 * R.random(), 420 + 500 * R.random(), .05) * bogen(.05)
    s = 9.0; x = tief(viele(s, 420, bl), 1500) + band(rausch(s), 900, 4200) * .035 * bogen(s, .2); [lege(x, glas(1900 + 900 * R.random(), .3, 16) * .6 + klopf(420, .1, 60), a, .22) for a in (.7, 1.9, 3.4, 5.1, 6.6)]; schreib('kueche', hall(x, .4, .2), .42)
    s = .95; x = band(rausch(s) * (.5 + .5 * np.sign(np.sin(2 * np.pi * np.cumsum(np.linspace(24, 46, int(s * SR))) / SR))), 700, 4200) * np.linspace(.3, 1, int(s * SR)) * np.minimum(1, (s - t(s)) * 30); x = np.concatenate([x, leer(.2)]); lege(x, klopf(620, .06, 70) + klick(900, 4000), s - .01, .8); schreib('schluerfen', hall(x, .2, .08), .38)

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
    '''Drei Auftritte statt Dauerteppich. 1: tiefer Ton unter dem Kurssturz, reißt vor „niemand“ ab. 2: Haustürtanz, F-Dur, gezupfter Bass und Marimba. 3: dasselbe Thema im Puppenhaus, wächst mit jedem Preis, kippt beim Umklappen nach Moll.'''
    a0, a1 = T(1), T(1, 'niemand')
    for m, v, p in ((38, .5, 0), (45, .3, -.5), (50, .26, .5), (53, .2, .3)): sp(flaeche(m, a1 - a0 - .25, 620) * np.linspace(.4, 1, int((a1 - a0 - .25) * SR)), a0, v, p)
    for i, a in enumerate(np.arange(T(1, 'rund'), T(1, 'und') - .1, .47)): sp(bass(38 - (i % 4 == 3) * 2, .42, 6), a, .42)
    B = 60 / 104
    DUR, MOLL = [(41, (57, 60, 65)), (46, (58, 62, 65)), (36, (58, 60, 64)), (41, (57, 60, 65))], [(38, (57, 62, 65)), (43, (58, 62, 67)), (45, (57, 61, 64)), (38, (57, 62, 65))]
    TH = [{0: 72, 1.5: 77, 2: 76, 3: 74}, {0: 74, 1: 70, 2.5: 72, 3: 74}, {0: 72, 1.5: 70, 2: 67, 3: 64}, {0: 65, 2: 69, 3: 72}]; THM = [{0: 74, 1.5: 77, 2: 76, 3: 74}, {0: 70, 1.5: 74, 3: 67}, {0: 69, 1: 73, 2.5: 76}, {0: 74, 2: 69, 3: 62}]
    def stueck(von, bis, dichte, moll=1e9):
        k = 0
        while von + k * 4 * B < bis - .1:
            z0 = von + k * 4 * B; mo = z0 > moll - 2 * B; (g, ak), th = (MOLL if mo else DUR)[k % 4], (THM if mo else TH)[k % 4]
            for q in np.arange(0, 4, .5):
                a = z0 + q * B + (.018 * B if q % 1 else 0); d = dichte(a)
                if a > bis - .1: break
                if q in (0, 2): sp(saite(g + (7 if q else 0) - (12 if g > 43 else 0), .7, .22), a, .62)
                if q in (1, 3) and d: [sp(saite(m, .22, .5, .97), a + j * .006, .17, (-.4, 0, .4)[j]) for j, m in enumerate(ak)]
                if q in th and d >= 1: sp(marimba(th[q], .55), a, .26, .2)
                if d >= 2 and q % 1 == .5: sp(SCHUETTEL, a, .05, .5)
                if d >= 2 and q in (1, 3): sp(BESEN, a, .07, -.3)
                if d >= 3 and q in th: sp(celesta(th[q] + 12, 1.1), a, .09, -.5)
                if q == 2.5 and k % 2 and d: sp(HOLZ, a, .1, .5)
            k += 1
        return von + k * 4 * B
    stueck(T(4, 'stell') - .1, T(5) - .1, lambda a: 1 if a < T(4, 'zieht') else 2 if a < T(4, 'dabei') else 0)
    e = T(6, 'weniger') + .35
    stueck(T(6) - .05, e, lambda a: 1 if a < T(6, 'eine') else 0 if a < T(6, 'also') else 3 if a < T(6, 'nächsten') - .5 else 1 if a < T(6, 'jetzt') else 2, T(6, 'neunzigtausend'))
    for j, m in enumerate((38, 50, 57, 62)): sp(saite(m, 1.6, .3), e + j * .02, .3, (j % 3 - 1) * .4)
    for j, (b, m) in enumerate(((0, 65), (.5, 69), (1, 72), (2, 77), (2.02, 81))): sp(marimba(m, .8), ENDE + .35 + b * B * .8, .26, (j % 3 - 1) * .3)
    sp(saite(41, 1.5, .25), ENDE + .35 + 1.6 * B, .5)
    N = int(DAUER * SR); m = np.stack([hoch(hall(L, .8, .16)[:N], 32), hoch(hall(Q, .8, .16)[:N], 32)], 1); m *= .1 / np.sqrt((m[np.abs(m).max(1) > .01] ** 2).mean()); schreib('musik', np.tanh(m * 1.3) / 1.3, .9)
geraeusche(); musik()
for p in sorted(ZIEL.glob('*.wav')):
    with wave.open(str(p)) as w: d = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768; assert np.isfinite(d).all() and np.abs(d).max() > .05, p.name
print(len(list(ZIEL.glob('*.wav'))), 'Dateien', f'{DAUER:.1f} s')
