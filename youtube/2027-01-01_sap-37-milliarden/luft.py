# Gibt der Stimme an Wendepunkten mehr Ruhe. Das Sprechtempo bleibt, nur der Schnitt atmet. Original bleibt unter _stimme/
# Aufruf nach jeder neuen Aufnahme: timing.json nach _stimme/timing-roh.json kopieren, dann python luft.py <ziel.wav>
import json, re, sys, wave
import numpy as np
from pathlib import Path
H = Path(__file__).parent; Z = json.loads((H / '_stimme/timing-roh.json').read_text()); W = Z['worte']
# (Zeile, Wort, Sekunden mehr nach diesem Wort)
MEHR = [(1, 'tag', .12), (1, 'niemand', .38), (2, 'hin', .45), (3, 'gemeldet', .2), (4, 'dazu', .4), (5, 'verlieren', .25), (6, 'ist', .42), (6, 'wert', .38)]
with wave.open(str(H / '_stimme/voiceover.wav')) as w: SR, K = w.getframerate(), w.getnchannels(); x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float).reshape(-1, K)
rein = lambda s: re.sub(r'[^a-zäöüß]', '', s.lower()); stellen = []
for z, wort, d in MEHR:
    i = max(k for k, a in enumerate(W[:-1]) if a['zeile'] == z and rein(a['w']) == wort and W[k + 1]['s'] - a['e'] > .15)
    a, b = W[i]['e'], W[i + 1]['s']; n = int(.04 * SR); f = [(np.abs(x[j:j + n]).mean(), j + n // 2) for j in range(int(a * SR), int(b * SR) - n, n // 4)]; stellen.append((min(f)[1], d, i))
stellen.sort(); teile, vor, f = [], 0, int(.02 * SR); r = np.linspace(1, 0, f)[:, None]
for s, d, _ in stellen: t = x[vor:s].copy(); t[-f:] *= r; (vor and t.__setitem__(slice(0, f), t[:f] * r[::-1])); teile += [t, np.zeros((int(d * SR), K))]; vor = s
t = x[vor:].copy(); t[:f] *= r[::-1]; teile.append(t); y = np.concatenate(teile)
mehr = lambda s: sum(int(d * SR) / SR for p, d, _ in stellen if p / SR <= s)
for a in W: m = mehr(a['s']); a['s'] = round(a['s'] + m, 3); a['e'] = round(a['e'] + m, 3)
for q in Z['zeilen']: a, b = mehr(q['s']), mehr(q['e'] - .05); q['s'] = round(q['s'] + a, 3); q['e'] = round(q['e'] + b, 3)
if 'ende' in Z: Z['ende'] = round(Z['ende'] + mehr(1e9), 3)
(H / 'timing.json').write_text(json.dumps(Z, ensure_ascii=False, indent=1))
with wave.open(sys.argv[1], 'wb') as w: w.setnchannels(K); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.clip(y, -32767, 32767).astype('<i2').tobytes())
print([(W[i]['w'], round(W[i + 1]['s'] - W[i]['e'], 2)) for _, _, i in stellen], f'{len(y) / SR:.1f} s')
