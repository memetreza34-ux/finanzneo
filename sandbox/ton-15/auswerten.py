"""Alle Shorts neu messen und zusammenfassen: Effektdichte, Abstand zum Wort, Verdeckung, Handy-Hörbarkeit. Nur lesen."""
import glob, json, sys, subprocess, re
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt
sys.argv = sys.argv[:1]; R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'sandbox/ton-15')); import messen as M
W = Path('/Volumes/FinanzNeo-Arbeit/tmp/p15'); H = Path('/Volumes/FinanzNeo-Arbeit/FinanzNeo-Claud'); SR = M.SR
K = {p.stem: M.lade(p) for p in (R / 'public/kanal/klang').glob('*.wav') if p.stem != 'musik'}
handy = butter(3, 300, 'high', fs=SR, output='sos'); bp = butter(4, [1000, 4000], 'band', fs=SR, output='sos')
print('Handy-Lautsprecher (unter 300 Hz fast nichts): Verlust in dB'); print({k: round(M.db(sosfilt(handy, v)) - M.db(v), 1) for k, v in K.items()}, {p.parent.name: round(M.db(sosfilt(handy, M.lade(p)[:SR * 30])) - M.db(M.lade(p)[:SR * 30]), 1) for p in sorted((R / 'public/reels').glob('*/musik.wav'))[:3]})
def einer(d):
    mp = list((H / d.relative_to(R) / 'export').glob('*.mp4')) if (H / d.relative_to(R) / 'export').exists() else []
    if not mp or not (d / 'timing.json').exists(): return
    o = next((x for f in d.glob('Short*.tsx') for x in re.findall(r'reels/[a-z0-9-]+', f.read_text()) if '2026' not in x), None); v0 = M.lade(R / 'public' / o / 'voiceover.wav'); mix = M.lade(W / 'mix' / f'{mp[0].stem}.wav')
    rest, v, _ = M.trenne(mix, v0); C = M.finde(rest, K); w = json.load(open(d / 'timing.json'))['worte']; S = np.array([x['s'] for x in w])
    hv, hr = sosfilt(bp, v), sosfilt(bp, rest); auf = [float(np.min(np.abs(S - t))) < .1 for t, *_ in C]; f = lambda x, t: M.db(x[int(t * SR):int((t + .25) * SR)])
    ueber = [n for t, n, _ in C if f(hv, t) > -45 and f(hr, t) > f(hv, t) - 6]; T = [t for t, *_ in C]
    return d.parent.name[:10], mp[0].stem[:26], len(C), len(C) / (len(mix) / SR) * 60, 100 * np.mean(auf), 100 * len(ueber) / max(1, len(C)), max(ueber, key=ueber.count) if ueber else '', max(np.diff([0] + T + [len(mix) / SR])), {k: sum(c[1] == k for c in C) for k in K}
with ThreadPoolExecutor(5) as p: Z = [z for z in p.map(einer, sorted(R.glob('reels/2026-1[12]*/reel-*'))) if z]
print('Woche | Short | Effekte | je Minute | auf Wortanfang % | verdeckt Mitlaute % (am häufigsten) | längste Strecke ohne Effekt s')
for z in Z: print(z[0], z[1].ljust(27), z[2], f'{z[3]:.0f}/min  {z[4]:.0f} %  {z[5]:.0f} % ({z[6]})  {z[7]:.1f} s', z[8])
