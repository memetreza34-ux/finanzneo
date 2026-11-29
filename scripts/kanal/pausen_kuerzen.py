"""Kürzt Sprechpausen im Voiceover anhand der Wortzeiten (timing.json) und verschiebt die Zeiten mit.
Aufruf: pausen_kuerzen.py voiceover.wav timing.json ziel.wav ziel-timing.json [max_in_zeile=0.28] [max_zwischen_zeilen=0.38]"""
import sys, json, wave
import numpy as np
src, tj, dst, dtj = sys.argv[1:5]
mz = float(sys.argv[5]) if len(sys.argv) > 5 else 0.28
mzz = float(sys.argv[6]) if len(sys.argv) > 6 else 0.38
with wave.open(src) as w:
    sr, ch, sw = w.getframerate(), w.getnchannels(), w.getsampwidth(); raw = w.readframes(w.getnframes())
dt = {2: '<i2', 4: '<i4'}[sw]
x = np.frombuffer(raw, dtype=dt).reshape(-1, ch).astype(np.float64)
d = json.load(open(tj)); W = d['worte']
schnitte = []  # (start, ende) in Sekunden, die entfernt werden
for a, b in zip(W, W[1:]):
    gap = b['s'] - a['e']; erlaubt = mzz if b['zeile'] != a['zeile'] else mz
    if gap > erlaubt + 0.05:
        mitte = a['e'] + gap / 2; weg = gap - erlaubt
        schnitte.append((mitte - weg / 2, mitte + weg / 2))
teile, pos, fade = [], 0, int(sr * 0.012)
for s, e in schnitte:
    i, j = int(s * sr), int(e * sr); teile.append(x[pos:i]); pos = j
teile.append(x[pos:])
out = teile[0]
for t in teile[1:]:  # kurze Überblendung gegen Knackser
    f = np.linspace(0, 1, fade)[:, None]
    out = np.concatenate([out[:-fade], out[-fade:] * (1 - f) + t[:fade] * f, t[fade:]])
def neu(tm):
    # jede Überblendung verkürzt den Ton zusätzlich um fade Samples
    return tm - sum(min(e, max(s, tm)) - s + (fade / sr if tm >= e else 0) for s, e in schnitte)
for w_ in W: w_['s'] = round(neu(w_['s']), 3); w_['e'] = round(neu(w_['e']), 3)
d['zeilen'] = [{'s': min(w_['s'] for w_ in W if w_['zeile'] == i), 'e': max(w_['e'] for w_ in W if w_['zeile'] == i)} for i in range(len(d['zeilen']))]
d['ende'] = max(w_['e'] for w_ in W)
with wave.open(dst, 'wb') as w:
    w.setnchannels(ch); w.setsampwidth(sw); w.setframerate(sr); w.writeframes(np.clip(out, -2**(8*sw-1), 2**(8*sw-1)-1).astype(dt).tobytes())
json.dump(d, open(dtj, 'w'), ensure_ascii=False, indent=1)
print(f'{len(schnitte)} Pausen gekürzt, {sum(e-s for s,e in schnitte):.2f} s gespart, neue Länge {len(out)/sr:.2f} s')
