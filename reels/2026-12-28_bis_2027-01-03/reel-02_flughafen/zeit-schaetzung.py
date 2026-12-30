"""Platzhalter für die Sprechzeiten, solange es keine Stimme gibt. Schätzt je Wort eine Dauer aus Silben und setzt die Regiepausen.
Schreibt timing.json mit "geschaetzt": true. `short.mjs stimme flughafen` überschreibt sie später mit den echten Zeiten.
Aufruf: python3 zeit-schaetzung.py"""
import json, pathlib, re
hier = pathlib.Path(__file__).parent; PAUSE = {'|': .1, '||': 1.15}
worte, zeilen, t, nr, leer = [], [], 0.3, 0, False
for roh in (hier / '_stimme/1-script/script.txt').read_text().splitlines():
    if roh.startswith('#'): continue
    if not roh.strip():
        leer = bool(worte); continue
    if worte: t += .62 if leer else .16
    leer = False; ab = t
    for w in roh.split():
        if w in PAUSE: t += PAUSE[w]; continue
        silben = max(1, len(re.findall(r'(?:au|äu|eu|ei|ie|[aeiouäöüy])', w.lower())))
        d = .085 + .148 * silben + .006 * len(w); worte.append({'w': w, 's': round(t, 3), 'e': round(t + d, 3), 'zeile': nr}); t += d
        t += .4 if w[-1] in '.?!' else .17 if w[-1] == ',' else 0
    zeilen.append({'s': round(ab, 3), 'e': worte[-1]['e']}); nr += 1
(hier / 'timing.json').write_text(json.dumps({'geschaetzt': True, 'worte': worte, 'zeilen': zeilen, 'ende': worte[-1]['e']}, ensure_ascii=False, indent=1))
for i, z in enumerate(zeilen): print(i, z['s'], z['e'], ' '.join(w['w'] for w in worte if w['zeile'] == i))
print(len(worte), 'Wörter', round(len(worte) / worte[-1]['e'] * 60), 'W/min inkl. Pausen')
