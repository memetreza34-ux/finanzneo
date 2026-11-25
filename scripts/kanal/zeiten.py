"""Skript + Whisper-JSON -> timing.json {worte:[{w,s,e,zeile}], zeilen:[{s,e}], ende}. Wörter kommen aus dem Skript, Zeiten aus Whisper."""
import json, sys, re, difflib
skript, whisper, ziel = sys.argv[1:4]
zeilen = [z.strip() for z in open(skript, encoding='utf-8') if z.strip()]
sw = [(w, i) for i, z in enumerate(zeilen) for w in z.split()]
ww = [w for seg in json.load(open(whisper))['segments'] for w in seg['words']]
norm = lambda x: re.sub(r'[^a-zäöüß0-9]', '', x.lower())
a, b = [norm(w) for w, _ in sw], [norm(w['word']) for w in ww]
out = [None] * len(sw)
for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
    if tag == 'equal' or (i2 - i1 == j2 - j1):
        for k in range(i2 - i1): out[i1 + k] = (ww[j1 + k]['start'], ww[j1 + k]['end'])
    elif j2 > j1:  # ungleich viele: Zeitraum gleichmäßig auf die Skriptwörter verteilen
        s0, e0 = ww[j1]['start'], ww[j2 - 1]['end']
        for k in range(i2 - i1):
            out[i1 + k] = (s0 + (e0 - s0) * k / (i2 - i1), s0 + (e0 - s0) * (k + 1) / (i2 - i1))
for k in range(len(out)):  # Lücken füllen
    if out[k] is None:
        p = out[k - 1] if k else (0, 0); out[k] = (p[1], p[1] + 0.2)
worte = [{'w': w, 's': round(out[k][0], 3), 'e': round(out[k][1], 3), 'zeile': z} for k, (w, z) in enumerate(sw)]
zl = [{'s': min(x['s'] for x in worte if x['zeile'] == i), 'e': max(x['e'] for x in worte if x['zeile'] == i)} for i in range(len(zeilen))]
json.dump({'worte': worte, 'zeilen': zl, 'ende': max(x['e'] for x in worte)}, open(ziel, 'w'), ensure_ascii=False, indent=1)
print(f'{len(worte)} Wörter, {len(zeilen)} Zeilen, Ende {zl[-1]["e"]:.2f} s; Whisper-Wörter {len(ww)}')
