"""FinanzNeo-Klangbaukasten: erzeugt Geräusche und eine ruhige Musik-Unterlage komplett selbst (keine Lizenzfragen).
Aufruf: python klangbaukasten.py <zielordner> [--musik-sekunden 50] [--seed 1]"""
import sys, wave, argparse
import numpy as np

SR = 48000
ap = argparse.ArgumentParser(); ap.add_argument('ziel'); ap.add_argument('--musik-sekunden', type=float, default=50); ap.add_argument('--seed', type=int, default=1)
a = ap.parse_args(); rng = np.random.default_rng(a.seed)

def save(name, x, peak=0.89):
    x = np.asarray(x, dtype=np.float64); m = np.max(np.abs(x)) or 1; x = x / m * peak
    st = np.stack([x, x], 1) if x.ndim == 1 else x
    with wave.open(f'{a.ziel}/{name}.wav', 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())

t = lambda d: np.arange(int(SR * d)) / SR
def env(d, att, rel_pow=3):
    n = int(SR * d); e = np.ones(n); k = max(1, int(SR * att)); e[:k] = np.linspace(0, 1, k)
    e[k:] = np.linspace(1, 0, n - k) ** rel_pow; return e
def onepole(x, cut):  # einfacher Tiefpass, cut darf Array sein
    cut = np.broadcast_to(cut, x.shape); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)):
        al = 1 - np.exp(-2 * np.pi * cut[i] / SR); s += al * (x[i] - s); y[i] = s
    return y

# Whoosh: Rauschen, Filter fährt hoch und runter
d = 0.45; n = rng.standard_normal(int(SR * d)); sweep = 300 + 5000 * np.sin(np.pi * t(d) / d) ** 2
w = onepole(n, sweep) - onepole(n, sweep * 0.25); save('whoosh', w * np.sin(np.pi * t(d) / d) ** 1.5)
# Pop: Sinus mit fallender Tonhöhe
d = 0.09; f = 900 * np.exp(-t(d) * 35) + 250; save('pop', np.sin(2 * np.pi * np.cumsum(f) / SR) * env(d, 0.002, 2))
# Schnipp (Schere): zwei helle Klicks
d = 0.16; x = np.zeros(int(SR * d))
for s0 in (0.0, 0.07):
    k = int(SR * s0); m = int(SR * 0.025); x[k:k + m] += (onepole(rng.standard_normal(m), 9000) - onepole(rng.standard_normal(m), 2500)) * np.linspace(1, 0, m) ** 4
save('schnipp', x)
# Stempel/Thud: tiefer Schlag + Klick
d = 0.35; x = np.sin(2 * np.pi * (55 + 60 * np.exp(-t(d) * 25)) * t(d)) * env(d, 0.001, 4)
x[:600] += rng.standard_normal(600) * np.linspace(0.6, 0, 600); save('stempel', x)
# Ding (Kasse/Erfolg): Glocke aus Teiltönen
d = 0.9; x = sum(amp * np.sin(2 * np.pi * fr * t(d)) * np.exp(-t(d) * dec) for fr, amp, dec in [(1568, 1, 4), (2352, .5, 6), (3136, .3, 8), (3920, .15, 10)])
save('ding', x * env(d, 0.003, 1), 0.7)
# Fehler/Minus: zwei tiefe Brummtöne
d = 0.5; x = np.sign(np.sin(2 * np.pi * 150 * t(d))) * 0.3 + np.sin(2 * np.pi * 150 * t(d)); x = onepole(x, 1200)
x *= (np.where(t(d) < 0.2, 1, 0) + np.where(t(d) > 0.26, 1, 0)) * env(d, 0.005, 1); save('minus', x, 0.6)
# Tick: kurzer Zähler-Klick
d = 0.03; save('tick', np.sin(2 * np.pi * 2400 * t(d)) * env(d, 0.0005, 6), 0.5)

# Musik-Unterlage: ruhiger Lo-Fi-Loop, 96 BPM, Akkorde I–vi–IV–V in C-Dur, E-Piano + leise Kick/Hihat
bpm = 96; beat = 60 / bpm; L = a.musik_sekunden; N = int(SR * L); mix = np.zeros((N, 2))
chords = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]]
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
def ep(f, d):
    tt = t(d); return (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt * 3) + 0.1 * np.sin(2 * np.pi * 3 * f * tt) * np.exp(-tt * 6)) * np.exp(-tt * 1.2) * np.minimum(1, tt / 0.01)
bar = 4 * beat; i = 0; pos = 0.0
while pos < L:
    ch = chords[i % 4]
    for hit, dur in [(0, 2.2 * beat), (2.5 * beat, 1.4 * beat)]:
        s = int(SR * (pos + hit))
        for j, m in enumerate(ch):
            x = ep(mtof(m), dur) * 0.16; pan = 0.35 + 0.1 * j; e = min(N, s + len(x)); 
            if s < N: mix[s:e, 0] += x[:e - s] * (1 - pan); mix[s:e, 1] += x[:e - s] * pan
        b = ep(mtof(ch[0] - 24), dur) * 0.35; e = min(N, s + len(b))
        if s < N: mix[s:e] += b[:e - s, None]
    for k in range(4):  # Kick auf 1 und 3, Hihat auf Achteln
        s = int(SR * (pos + k * beat))
        if k in (0, 2) and s < N:
            kk = np.sin(2 * np.pi * (50 + 80 * np.exp(-t(0.25) * 30)) * t(0.25)) * np.exp(-t(0.25) * 14) * 0.45; e = min(N, s + len(kk)); mix[s:e] += kk[:e - s, None]
        for h in (0, 0.5):
            s2 = int(SR * (pos + (k + h) * beat)); m = int(SR * 0.04)
            if s2 + m < N:
                hh = (rng.standard_normal(m) - onepole(rng.standard_normal(m), 6000)) * np.exp(-np.arange(m) / SR * 90) * (0.05 if h else 0.035)
                mix[s2:s2 + m] += hh[:, None]
    pos += bar; i += 1
fade = int(SR * 2); mix[:int(SR * 0.5)] *= np.linspace(0, 1, int(SR * 0.5))[:, None]; mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
mix = onepole(mix[:, 0], 7000)[:, None] * [1, 0] + onepole(mix[:, 1], 7000)[:, None] * [0, 1]
save('musik', mix, 0.8)
print('fertig')
