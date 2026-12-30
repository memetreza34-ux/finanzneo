"""Pausen fürs Bild: setzt nach einem Wort zusätzliche Ruhe in die fertige Stimme und schiebt die Wortzeiten mit.
Aufruf: python pausen.py <reel-ordner> <slug>. Quelle bleibt _stimme/voiceover.wav; erneut aufrufbar. Liste: <reel>/_stimme/pausen.json, pausen je [Zeile, Wort oder "" für Zeilenende, Sekunden], Zeile -1 = Vorlauf; verteilen je [Zeile, erstes Wort, letztes Wort, Silben]."""
import json, re, shutil, sys
from pathlib import Path
import numpy as np, soundfile as sf
o, slug = Path(sys.argv[1]).resolve(), sys.argv[2]; repo = o.parents[2]; roh = o / '_stimme/timing-gesprochen.json'
if not json.loads((o / 'timing.json').read_text()).get('pausen'): shutil.copy(o / 'timing.json', roh)
z = json.loads(roh.read_text()); x, sr = sf.read(o / '_stimme/voiceover.wav'); W = z['worte']; norm = lambda w: re.sub(r'\W', '', w.lower())
fenster = int(.05 * sr); leise = min((x[i:i + fenster] for i in range(0, len(x) - fenster, fenster)), key=lambda q: (q ** 2).mean() or 9); pegel = float(np.sqrt((leise ** 2).mean()))
raum = lambda d: np.convolve(np.random.default_rng(7).normal(0, 1, int(d * sr) + 8), np.ones(8) / 8, 'same')[:int(d * sr)] * pegel * 2.8
schnitt = []; plan = json.loads((o / '_stimme/pausen.json').read_text())
for zeile, von, bis, v in plan['verteilen']:   # Zahlen schreibt Whisper als Ziffern: Zeit nach Silben neu verteilen
    a = next(i for i, w in enumerate(W) if w['zeile'] == zeile and norm(w['w']) == von); b = a + len(v); s0, s1 = W[a]['s'], W[b - 1]['e']; assert norm(W[b - 1]['w']) == bis
    ges, t = sum(v), s0; d = s1 - s0
    for i, q in zip(range(a, b), v): W[i]['s'], W[i]['e'] = t, t + d * q / ges; t += d * q / ges
for zeile, wort, d in plan['pausen']:
    if zeile < 0: schnitt.append((0.0, d, -1)); continue
    k = [i for i, w in enumerate(W) if w['zeile'] == zeile and (not wort or norm(w['w']) == norm(wort))][-1]
    lo, hi = W[k]['e'] - .06, (W[k + 1]['s'] + .03 if k + 1 < len(W) else len(x) / sr); n = int(.012 * sr)
    g = np.arange(lo, max(hi, lo + .02), .004); schnitt.append((float(min(g, key=lambda t: (x[max(0, int(t * sr) - n):int(t * sr) + n] ** 2).mean())), d, k))
teile, p, f = [], 0, int(.015 * sr)
for t, d, k in sorted(schnitt):
    c = int(t * sr); a = x[p:c].copy(); n = min(f, len(a)); a[len(a) - n:] *= np.linspace(1, 0, n) if n else 1; teile += [a, raum(d)]; x[c:c + f] *= np.linspace(0, 1, f); p = c
teile.append(x[p:]); y = np.concatenate(teile)
for i, w in enumerate(W): v = sum(d for _, d, k in schnitt if k < i); w['s'], w['e'] = round(w['s'] + v, 3), round(w['e'] + v, 3)
n = W[-1]['zeile'] + 1; z.update(zeilen=[dict(s=min(w['s'] for w in W if w['zeile'] == q), e=max(w['e'] for w in W if w['zeile'] == q)) for q in range(n)], ende=W[-1]['e'], pausen=True)
(o / 'timing.json').write_text(json.dumps(z, ensure_ascii=False, indent=1)); sf.write(repo / f'public/reels/{slug}/voiceover.wav', y, sr, subtype='PCM_16')
print(slug, 'Ende', z['ende'], 'Ton', round(len(y) / sr, 2), 'Zeilen', [round(q['s'], 1) for q in z['zeilen']])
