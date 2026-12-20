"""FinanzNeo-Musik: eigene Musik pro Short, komplett selbst erzeugt (keine Lizenzfragen).
Jede Stimmung klingt anders, damit nicht jeder Short dieselbe Unterlage hat.
Aufruf: python musik.py <ziel.wav> --stimmung spannung|ruhig|hell [--sekunden 80] [--pausen 41.2,58] [--seed 1]
  spannung: Moll, 100 BPM, pulsierender Bass, Arpeggio, Riser vor dem Haken (Börse, Krise, Risiko)
  ruhig:    Dur, 92 BPM, weiches E-Piano, wenig Schlagzeug (Alltag, Spartipps)
  hell:     Dur, 112 BPM, Pluck-Melodie, Klatscher (gute Nachricht, Geld zurück)"""
import wave, argparse
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
ap = argparse.ArgumentParser(); ap.add_argument('ziel'); ap.add_argument('--stimmung', default='spannung')
ap.add_argument('--sekunden', type=float, default=80); ap.add_argument('--seed', type=int, default=1)
ap.add_argument('--pausen', default='', help='Sekunden, an denen die Musik nach einer kurzen Pause wieder voll einsetzt, z. B. 41.2,58')
a = ap.parse_args(); rng = np.random.default_rng(a.seed)

STIL = {
    'spannung': dict(bpm=100, akkorde=[[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], kick='vier', arp=True, bass='achtel', klatsch=False, pad=0.10),
    'ruhig': dict(bpm=92, akkorde=[[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]], kick='halb', arp=False, bass='lang', klatsch=False, pad=0.14),
    'hell': dict(bpm=112, akkorde=[[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], kick='vier', arp=True, bass='achtel', klatsch=True, pad=0.08),
}[a.stimmung]

N = int(SR * a.sekunden); L = np.zeros((N, 2)); beat = 60 / STIL['bpm']; takt = 4 * beat
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
tt = lambda d: np.arange(int(SR * d)) / SR
def tp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x, axis=0)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x, axis=0)
def leg(x, s, pan=0.5, g=1.0):
    s = int(s); e = min(N, s + len(x))
    if s >= N or e <= s: return
    L[s:e, 0] += x[:e - s] * g * (1 - pan) * 2 ** 0.5 * 0.7; L[s:e, 1] += x[:e - s] * g * pan * 2 ** 0.5 * 0.7

def saege(f, d, verstimmt=0.0):
    t = tt(d); x = 0
    for v in (-verstimmt, 0, verstimmt):
        ph = (f * (1 + v) * t) % 1; x = x + (2 * ph - 1)
    return x / 3
def pluck(f, d):
    t = tt(d); return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 18) + 0.2 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t * 25)) * np.exp(-t * 7) * np.minimum(1, t / 0.003)
def kick():
    t = tt(0.32); return np.sin(2 * np.pi * np.cumsum(45 + 110 * np.exp(-t * 32)) / SR) * np.exp(-t * 11) + rng.standard_normal(len(t)) * np.exp(-t * 300) * 0.15
def hat(d=0.05): return hp(rng.standard_normal(int(SR * d)), 7000) * np.exp(-tt(d) * 70)
def klatsch():
    d = 0.18; n = hp(tp(rng.standard_normal(int(SR * d)), 3500), 900); e = np.exp(-tt(d) * 30)
    for k in (0.0, 0.011, 0.022): m = len(e) - int(SR * k); e[int(SR * k):] += np.exp(-np.arange(m) / SR * 120) * 0.6  # Länge exakt, sonst Rundungsfehler bei „hell“ (20.12.2026)
    return n * e

takte = int(np.ceil(a.sekunden / takt)); pump = np.ones(N)
einsatz = [round(float(x) / takt) for x in a.pausen.split(',') if x.strip()]
pausen = {e - k for e in einsatz for k in (1, 2)} if einsatz else {b for b in range(takte) if b % 16 in (12, 13)}
riser = {e - 1 for e in einsatz} if einsatz else {b for b in range(takte) if b % 16 == 13}
for b in range(takte):
    p0 = b * takt; ch = STIL['akkorde'][b % 4]
    teil = 'intro' if b < 2 else ('pause' if b in pausen else 'voll')
    # Fläche: verstimmte Sägezähne, weich gefiltert
    for j, m in enumerate(ch + [ch[0] + 12]):
        x = tp(saege(mtof(m), takt + 0.3, 0.004), 1400 if teil != 'intro' else 800)
        x *= np.minimum(1, tt(takt + 0.3) / 0.25) * np.minimum(1, (takt + 0.3 - tt(takt + 0.3)) / 0.3)
        leg(x, p0 * SR, 0.3 + 0.13 * j, STIL['pad'])
    # Bass
    if teil == 'voll':
        if STIL['bass'] == 'achtel':
            for k in range(8):
                d = beat / 2 * 0.9; x = tp(saege(mtof(ch[0] - 24), d), 380) * np.exp(-tt(d) * 4) * np.minimum(1, tt(d) / 0.004)
                leg(x, (p0 + k * beat / 2) * SR, 0.5, 0.55 if k % 2 == 0 else 0.4)
        else:
            x = np.sin(2 * np.pi * mtof(ch[0] - 24) * tt(takt)) * np.exp(-tt(takt) * 0.8) * np.minimum(1, tt(takt) / 0.01); leg(x, p0 * SR, 0.5, 0.45)
    # Arpeggio in Sechzehnteln
    if STIL['arp'] and teil != 'pause':
        folge = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 24]
        for k in range(16):
            leg(pluck(mtof(folge[k % 4]), beat), (p0 + k * beat / 4) * SR, 0.25 + 0.5 * (k % 2), 0.09 if teil == 'voll' else 0.06)
    # Schlagzeug
    if teil == 'voll':
        for k in range(4):
            s = (p0 + k * beat) * SR
            if STIL['kick'] == 'vier' or k in (0, 2):
                leg(kick(), s, 0.5, 0.6); w = int(SR * beat * 0.6); si = int(s)
                if si < N: pump[si:min(N, si + w)] = np.minimum(pump[si:min(N, si + w)], 0.35 + 0.65 * np.linspace(0, 1, min(N, si + w) - si) ** 0.6)
            leg(hat(), s + beat / 2 * SR, 0.65, 0.12)
            if STIL['klatsch'] and k in (1, 3): leg(klatsch(), s, 0.45, 0.22)
    # Riser vor dem Wiedereinstieg nach der Pause
    if b in riser:
        d = takt; n = rng.standard_normal(int(SR * d)); r = hp(n, 2000) * (tt(d) / d) ** 2.5
        leg(r, p0 * SR, 0.5, 0.25)

L *= 0.55 + 0.45 * pump[:, None]  # Kick drückt die Fläche kurz weg (Pumpen)
L = tp(L, 9000); L[:int(SR * 0.4)] *= np.linspace(0, 1, int(SR * 0.4))[:, None]; L[-SR * 2:] *= np.linspace(1, 0, SR * 2)[:, None]
L = np.tanh(L / np.max(np.abs(L)) * 1.3); L = L / np.max(np.abs(L)) * 0.8
with wave.open(a.ziel, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((L * 32767).astype('<i2').tobytes())
print(f'✓ {a.ziel} · {a.stimmung} · {a.sekunden:.0f} s')
