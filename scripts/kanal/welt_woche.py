"""Welt-Check für FinanzNeo-Shorts: Hat jede Woche genug Abwechslung bei Ort, Tageszeit und Figur? (seit 21.12.2026)
Aufruf: python3 scripts/kanal/welt_woche.py reels/<wochenordner>
Liest aus jedem reel-*/Short.tsx (und Zeichnungen.tsx): <Welt ort="…" zeit="…" wetter="…"> und FIGUREN.<name>. Altes <Grund> zählt als „nacht“ (eigener Ort, gleicher Himmel).
Regeln (docs/FINANZNEO-SHORTS-STIL.md, „Welten und Bewegung“): kein Ort doppelt in der Woche, jede Tageszeit höchstens 2×,
keine Hauptfigur doppelt (Hauptfigur = erste Figur im Short). Ort aus der Vorwoche = Hinweis. Exit 1 bei ✗."""
import glob, os, re, sys
from collections import Counter

ORTE = ['stadt', 'huegel', 'strand', 'park', 'bahnhof', 'berge', 'kueche', 'buero', 'wohnzimmer', 'supermarkt']
ZEITEN = ['morgen', 'tag', 'abend', 'nacht']
FIGUREN = ['lena', 'max', 'aylin', 'ben', 'hilde', 'tom', 'yusuf', 'mia', 'karl', 'sophie']


def lesen(reel):
    code = ''.join(open(p, encoding='utf-8').read() for p in glob.glob(os.path.join(reel, '*.tsx')))
    welten = re.findall(r'<Welt\b[^>]*?ort="(\w+)"(?:[^>]*?zeit="(\w+)")?(?:[^>]*?wetter="(\w+)")?', code)
    if not welten and re.search(r'<Grund\b', code):
        welten = [('', 'nacht', 'klar')]  # alter Grund: eigener Ort, aber immer derselbe Nachthimmel
    figuren = list(dict.fromkeys(re.findall(r'FIGUREN\.(\w+)', code)))
    return {'name': os.path.basename(reel), 'orte': [w[0] for w in welten], 'zeiten': [w[1] or 'tag' for w in welten], 'figuren': figuren, 'neu': bool(re.search(r'<Welt\b', code))}


def woche(ordner):
    return [lesen(r) for r in sorted(glob.glob(os.path.join(ordner, 'reel-*'))) if os.path.isdir(r)]


def main(args):
    if len(args) != 1 or not os.path.isdir(args[0]):
        sys.exit('Aufruf: python3 scripts/kanal/welt_woche.py reels/<wochenordner>')
    ordner = args[0].rstrip('/')
    w = woche(ordner)
    alle = sorted(glob.glob(os.path.join(os.path.dirname(ordner), '20*')))
    vor = alle[alle.index(ordner) - 1] if ordner in alle and alle.index(ordner) > 0 else None
    vorher = {o for r in woche(vor) for o in r['orte']} if vor else set()
    fehler = 0
    print(f'Welt-Check: {len(w)} Shorts in {os.path.basename(ordner)}\n')
    for r in w:
        print(f"  {r['name'][:34]:<34} Ort {'/'.join(o or 'eigen' for o in r['orte']) or '–':<18} Zeit {'/'.join(r['zeiten']) or '–':<12} Figur {', '.join(r['figuren']) or '–'}{'' if r['neu'] else '  (alter Grund)'}")
    haupt_ort = Counter(r['orte'][0] for r in w if r['orte'] and r['orte'][0])
    haupt_zeit = Counter(r['zeiten'][0] for r in w if r['zeiten'])
    haupt_fig = Counter(r['figuren'][0] for r in w if r['figuren'])
    print('\nREGELN')
    for name, zaehl, grenze in [('Ort', haupt_ort, 1), ('Tageszeit', haupt_zeit, 2), ('Hauptfigur', haupt_fig, 1)]:
        zu = {k: v for k, v in zaehl.items() if v > grenze}
        fehler += bool(zu)
        print(f"  {'✗' if zu else '✓'} {name} höchstens {grenze}× pro Woche{': ' + ', '.join(f'{k} {v}×' for k, v in zu.items()) if zu else ''}")
    ohne = [r['name'] for r in w if not r['figuren']]
    print(f"  {'⚠' if len(ohne) > len(w) // 2 else '✓'} Menschen im Bild: {len(w) - len(ohne)} von {len(w)} Shorts")
    wieder = sorted({r['orte'][0] for r in w if r['orte'] and r['orte'][0]} & vorher - {''})
    if wieder:
        print(f"  ⚠ schon in der Vorwoche: {', '.join(wieder)}")
    frei_o = [o for o in ORTE if o not in haupt_ort and o not in vorher]
    frei_f = [f for f in FIGUREN if f not in haupt_fig]
    print(f"\nNOCH FREI\n  Orte: {', '.join(frei_o) or '–'}\n  Zeiten: {', '.join(z for z in ZEITEN if haupt_zeit[z] < 2)}\n  Figuren: {', '.join(frei_f)}")
    print(f"\n{'Abwechslungsreich.' if not fehler else f'{fehler} ✗: zu oft dieselbe Welt. Ort, Zeit oder Figur tauschen.'}")
    sys.exit(1 if fehler else 0)


if __name__ == '__main__':
    main(sys.argv[1:])
