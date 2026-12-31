"""Platzhalter für die Sprechzeiten, solange die Stimme gesperrt ist (Rechte offen). Schätzt je Wort eine Dauer aus Silben und
eicht den ganzen Text auf das Tempo der Kanalstimme (175 Wörter/min). Schreibt timing.json mit "geschaetzt": true.
`short.mjs stimme <slug>` überschreibt sie später mit den echten Zeiten. Aufruf: python3 zeit-schaetzung.py <reel-ordner> …"""
import json, pathlib, re, sys
TEMPO = 175
for name in sys.argv[1:]:
    hier = pathlib.Path(__file__).parent / name; worte, zeilen, t, nr, leer = [], [], 0.0, 0, False
    for roh in (hier / '_stimme/1-script/script.txt').read_text().splitlines():
        if roh.startswith('#'): continue
        if not roh.strip(): leer = bool(worte); continue
        if worte: t += .5 if leer else .16
        leer = False; ab = t
        for w in roh.split():
            silben = max(1, len(re.findall(r'(?:au|äu|eu|ei|ie|[aeiouäöüy])', w.lower())))
            d = .085 + .148 * silben + .006 * len(w); worte.append({'w': w, 's': t, 'e': t + d, 'zeile': nr}); t += d
            t += .34 if w[-1] in '.?!“' else .15 if w[-1] == ',' else 0
        zeilen.append({'s': ab, 'e': worte[-1]['e']}); nr += 1
    k = (len(worte) / TEMPO * 60) / worte[-1]['e']
    for x in worte + zeilen: x['s'] = round(.3 + x['s'] * k, 3); x['e'] = round(.3 + x['e'] * k, 3)
    (hier / 'timing.json').write_text(json.dumps({'geschaetzt': True, 'worte': worte, 'zeilen': zeilen, 'ende': worte[-1]['e']}, ensure_ascii=False, indent=1))
    print(name, len(worte), 'Wörter', worte[-1]['e'], 's')
    for i, z in enumerate(zeilen): print(' ', i, z['s'], z['e'], ' '.join(w['w'] for w in worte if w['zeile'] == i))
