"""Sprachfluss-Messung (Phase 21C): Wo klingt eine Aufnahme zusammengesetzt? Liest nur, ändert nichts. Regeln: docs/FINANZNEO-SKRIPT-UND-STIMME.md
Aufruf (TTS-Umgebung):  ~/finanzneo-tts/.venv/bin/python scripts/kanal/sprachfluss.py <projekt> … [--json datei] [--kurz] [--film]
--film misst am fertigen MP4 zusätzlich, wo Musik und Geräusche die Stimme zudecken.
Gemessen wird am fertigen Ton zusammen mit timing.json:
- Sprechtempo ohne Pausen in Silben/s, je Abschnitt (Wörter/Min täuscht: „zweihunderteinundzwanzig“ ist ein Wort)
- Pausen nach Ort: Abschnittsgrenze, Satzende, Komma, mitten im Satz
- Sprung von Tonhöhe, Lautstärke, Tempo und Klangfarbe an Abschnittsgrenzen, verglichen mit Satzgrenzen innerhalb eines Takes.
  Nur der Überschuss ist verdächtig: Auch ein Mensch setzt nach einem Punkt neu an."""
import importlib.util, json, re, subprocess, sys
from pathlib import Path
import numpy as np
HIER = Path(__file__).resolve().parent
_s = importlib.util.spec_from_file_location('stimme_messen', HIER / 'stimme_messen.py'); MESS = importlib.util.module_from_spec(_s); _s.loader.exec_module(MESS)
SR = MESS.SR
ENDE = re.compile(r'[.!?:;…][“”"\')]*$'); KOMMA = re.compile(r'[,–][“”"\')]*$')

def silben(w):
    """Gesprochene Silben, grob über Vokalgruppen. Für Vergleiche zwischen Abschnitten genau genug."""
    return max(1, len(re.findall(r'ie|ei|ai|au|eu|äu|aa|ee|oo|[aeiouyäöü]', w.lower())))

def pausen(x, worte, mind=0.09):
    """→ [(von, bis, index des Wortes davor, Art)], Art: satz, komma, mitte. Whisper trifft Wortgrenzen auf etwa 0,1 s, deshalb zählt ein Satzzeichen in der Nähe."""
    L = len(x) / SR; aus = []
    for a, b in MESS.stille(x, mind=mind):
        if a < .05 or b > L - .05: continue
        m = (a + b) / 2
        def weit(i): g0, g1 = worte[i]['e'], worte[i + 1]['s']; return max(0, a - max(g0, g1), min(g0, g1) - b) + .001 * abs(m - (g0 + g1) / 2)
        kand = sorted(range(len(worte) - 1), key=weit)[:3]; i = kand[0]
        for k in kand:
            if weit(k) < .16 and ENDE.search(worte[k]['w']): i = k; break
        else:
            for k in kand:
                if weit(k) < .12 and KOMMA.search(worte[k]['w']): i = k; break
        w = worte[i]['w']; aus.append((a, b, i, 'satz' if ENDE.search(w) else 'komma' if KOMMA.search(w) else 'mitte'))
    return aus

def farbe(x):
    """Klangfarbe: Pegel in 12 Bändern, ohne Gesamtlautstärke"""
    X = np.abs(np.fft.rfft(x * np.hanning(len(x)))) ** 2; f = np.fft.rfftfreq(len(x), 1 / SR); g = np.geomspace(150, 7000, 13)
    v = np.array([10 * np.log10(X[(f >= a) & (f < b)].sum() + 1e-9) for a, b in zip(g, g[1:])]); return v - v.mean()

def stueck(x, a, b):
    y = x[int(a * SR):int(b * SR)]
    if len(y) < .25 * SR: return None
    f = MESS.grundton(y); u = MESS.ht(f[f > 0]); p = MESS.pegel(y); p = p[p > -38]
    if len(u) < 8 or not len(p): return None
    return dict(ton=float(np.median(u)), laut=float(10 * np.log10(np.mean(10 ** (p / 10)))), farbe=farbe(y))

def saetze_von(worte, grenzen):
    """Wortbereiche je Satz; eine Abschnittsgrenze endet immer auch den Satz"""
    aus, von = [], 0
    for i, w in enumerate(worte):
        if ENDE.search(w['w']) or i in grenzen or i == len(worte) - 1: aus.append((von, i)); von = i + 1
    return aus

def tempo(x, worte, v, b, P):
    a, e = worte[v]['s'], worte[b]['e']; still = sum(min(q, e) - max(p, a) for p, q, _, _ in P if q > a and p < e)
    return sum(silben(worte[i]['w']) for i in range(v, b + 1)) / max(.2, e - a - still)

def messen(x, worte, abschnitt_ende):
    """abschnitt_ende: Indizes der letzten Wörter je Sprechabschnitt (ohne den letzten)"""
    P = pausen(x, worte); G = set(abschnitt_ende); S = saetze_von(worte, G)
    M = [(v, b, tempo(x, worte, v, b, P), stueck(x, worte[v]['s'], worte[b]['e'])) for v, b in S]
    spr = {'grenze': [], 'innen': []}
    for (v0, b0, t0, m0), (v1, b1, t1, m1) in zip(M, M[1:]):
        if not m0 or not m1: continue
        spr['grenze' if b0 in G else 'innen'].append(dict(zeit=round(worte[v1]['s'], 2), nach=worte[b0]['w'], vor=worte[v1]['w'], ton=m1['ton'] - m0['ton'], laut=m1['laut'] - m0['laut'], tempo=100 * (t1 / t0 - 1), farbe=float(np.sqrt(np.mean((m1['farbe'] - m0['farbe']) ** 2)))))
    rand = [-1, *sorted(G), len(worte) - 1]; ab = []
    for v, b in zip(rand, rand[1:]):
        t = tempo(x, worte, v + 1, b, P); m = stueck(x, worte[v + 1]['s'], worte[b]['e']); ab.append(dict(von=round(worte[v + 1]['s'], 2), tempo=round(t, 2), ton=round(m['ton'], 2), laut=round(m['laut'], 1)))
    art = lambda q: [round(e - a, 2) for a, e, i, k in P if (k == q if q != 'grenze' else i in G) and (q == 'grenze' or i not in G)]
    return dict(laenge=round(len(x) / SR, 1), wpm=round(len(worte) / (len(x) / SR) * 60), abschnitte=ab, pausen={k: art(k) for k in ('grenze', 'satz', 'komma', 'mitte')},
                mitte=[dict(zeit=round(a, 2), dauer=round(e - a, 2), nach=worte[i]['w'], vor=worte[i + 1]['w']) for a, e, i, k in P if k == 'mitte' and i not in G and e - a >= .12], spruenge=spr)

def grenzen_aus_skript(skript, worte):
    """Abschnittsgrenzen = Leerzeilen im Skript"""
    n, aus = 0, []
    for block in re.split(r'\n\s*\n', Path(skript).read_text(encoding='utf-8').strip()):
        k = sum(1 for z in block.splitlines() if z.strip() and not z.strip().startswith('#') and not re.fullmatch(r'\[.*\]', z.strip()) for t in z.split() if not re.fullmatch(r'\|+', t))
        if k: n += k; aus.append(n - 1)
    if n != len(worte): sys.exit(f'✗ Skript ({n} Wörter) und timing.json ({len(worte)}) passen nicht zusammen: {skript}')
    return aus[:-1]

def zusammen(E):
    """Kennzahlen, mit denen sich zwei Fassungen vergleichen lassen"""
    med = lambda v: float(np.median(v)) if len(v) else 0.0
    T = [a['tempo'] for a in E['abschnitte']]; P = E['pausen']; g, n = E['spruenge']['grenze'], E['spruenge']['innen']; L = E['laenge']
    return {'Länge s': L, 'Wörter/Min mit Pausen': E['wpm'], 'Tempo Mittel Silben/s': np.mean(T), 'Tempo schnellster/langsamster Abschnitt': max(T) / min(T),
            'Tonhöhe Spanne Abschnitte Ht': np.ptp([a['ton'] for a in E['abschnitte']]), 'Lautstärke Spanne Abschnitte dB': np.ptp([a['laut'] for a in E['abschnitte']]),
            'Pause Abschnitt Mitte s': med(P['grenze']), 'Pause Satzende Mitte s': med(P['satz']), 'Pause Komma Mitte s': med(P['komma']), 'Pausen mitten im Satz ab 0,12 s': len(E['mitte']), 'Anteil Pausen %': 100 * sum(map(sum, P.values())) / L,
            'Sprung Ton Grenze Ht': med([abs(q['ton']) for q in g]), 'Sprung Ton innen Ht': med([abs(q['ton']) for q in n]), 'Sprung Laut Grenze dB': med([abs(q['laut']) for q in g]), 'Sprung Laut innen dB': med([abs(q['laut']) for q in n]),
            'Sprung Tempo Grenze %': med([abs(q['tempo']) for q in g]), 'Sprung Tempo innen %': med([abs(q['tempo']) for q in n]), 'Sprung Farbe Grenze dB': med([q['farbe'] for q in g]), 'Sprung Farbe innen dB': med([q['farbe'] for q in n])}

def verdeckung(film, stimme):
    """Wie weit liegt die Stimme über Musik und Geräuschen? Zieht die bekannte Stimme aus dem fertigen Filmton ab, der Rest ist alles andere. → Abstand in dB und die Stellen, an denen Wörter zugedeckt werden"""
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(film), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True)
    if r.returncode: sys.exit('✗ ' + r.stderr.decode()[-200:])
    y = np.frombuffer(r.stdout, np.float32).astype(float); N = min(len(y), len(stimme)); y, v = y[:N], stimme[:N]; g = np.dot(y, v) / np.dot(v, v); H = SR // 20
    db = lambda q: 10 * np.log10((q[:N // H * H].reshape(-1, H) ** 2).mean(1) + 1e-10)
    s, rest = db(g * v), db(y - g * v); spricht = s > np.percentile(s, 80) - 16; d = s - rest; zu = spricht & (d < 6); stellen = []
    for i in np.where(zu)[0]:
        if stellen and i * .05 - stellen[-1][1] < .3: stellen[-1][1] = round(i * .05 + .05, 2)
        else: stellen.append([round(i * .05, 2), round(i * .05 + .05, 2)])
    return dict(abstand=round(float(np.median(d[spricht])), 1), zugedeckt=round(100 * float(zu.sum() / max(1, spricht.sum())), 1), stellen=[q for q in stellen if q[1] - q[0] >= .1])

def projekt(p):
    p = Path(p).resolve(); Z = json.load(open(p / 'timing.json'))
    return messen(MESS.lade(str(p / '_stimme/voiceover.wav')), Z['worte'], Z['sprechgrenzen'] if 'sprechgrenzen' in Z else grenzen_aus_skript(p / '_stimme/1-script/script.txt', Z['worte']))

def tabelle(namen, K):
    print(f"{'':42s}" + ''.join(f'{n[-13:]:>15s}' for n in namen))
    for k in K[0]: print(f'{k:42s}' + ''.join(f'{q[k]:>15.2f}' for q in K))

if __name__ == '__main__':
    arg = sys.argv[1:]
    if '--json' in arg and (arg[-1] == '--json' or arg[arg.index('--json') + 1].startswith('--')): sys.exit('✗ --json braucht einen Dateinamen: --json werte.json')
    mit_film = '--film' in arg; ziel = arg.pop(arg.index('--json') + 1) if '--json' in arg else None; kurz = '--kurz' in arg; arg = [a for a in arg if not a.startswith('--')]
    if not arg: sys.exit('Aufruf: sprachfluss.py <projekt> … [--json datei] [--kurz] [--film]')
    E = {Path(a).resolve().name: projekt(a) for a in arg}
    tabelle(list(E), [zusammen(e) for e in E.values()])
    for a in arg if mit_film else []:
        for f in sorted((Path(a) / 'export').glob('*.mp4')):
            v = verdeckung(f, MESS.lade(str(Path(a) / '_stimme/voiceover.wav'))); E[Path(a).resolve().name]['film'] = v
            print(f"{f.name}: Stimme {v['abstand']} dB über Musik und Geräuschen, {v['zugedeckt']} % der Sprechzeit zugedeckt (unter 6 dB): " + ', '.join(f'{x:.1f}–{y:.1f} s' for x, y in v['stellen']))
    if not kurz:
        for n, e in E.items():
            print(f"\n{n}\n  Abschnitte: " + ' · '.join(f"{a['von']:.1f}s {a['tempo']:.1f}/s {a['ton']:+.1f}Ht {a['laut']:.0f}dB" for a in e['abschnitte'])); print('  Grenzpausen:', e['pausen']['grenze'])
            for m in e['mitte']: print(f"  {m['zeit']:6.2f}s  {m['dauer']:.2f}s Pause mitten im Satz: {m['nach']} ▮ {m['vor']}")
            for q in e['spruenge']['grenze']: print(f"  {q['zeit']:6.2f}s  Abschnittswechsel {q['nach']} → {q['vor']}: Ton {q['ton']:+.1f} Ht, Laut {q['laut']:+.1f} dB, Tempo {q['tempo']:+.0f} %, Farbe {q['farbe']:.1f} dB")
    if ziel: Path(ziel).write_text(json.dumps(E, ensure_ascii=False, indent=1))
