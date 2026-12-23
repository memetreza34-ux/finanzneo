"""Welt-Check für FinanzNeo: Was wiederholt sich im Bild, über mehrere Wochen? (seit 21.12.2026, erweitert in Phase 18, 23.12.2026)
Aufruf: python3 scripts/kanal/welt_woche.py reels/<wochenordner> [--wochen 4] [--bilder tafel.jpg]   |   ... youtube [--bilder tafel.jpg]
Liest den Code der Videos: Ort, Zeit, Figur, Motive, Bildmittel, Szenenwechsel, Klänge. Beim Wochenordner zählen die drei Wochen davor mit.
--bilder legt Anfang, Mitte und Schluss der fertigen Filme (export/*.mp4) nebeneinander. Das zeigt, was im Code nicht steht: Aufbau, Farbe, Licht, Perspektive.
Nur ein Überblick: Wiederholung ist ein Hinweis ⚠, nie ein Fehler (Arman, Phase 09E). Exit 0."""
import glob, os, re, subprocess, sys, tempfile
from collections import Counter
from concurrent.futures import ThreadPoolExecutor

# Gerüst und Technik: überall gleich oder bedeutungslos für den Vergleich
TECHNIK = {'React', 'AbsoluteFill', 'Sequence', 'Audio', 'Img', 'Auf', 'Beleg', 'Quelle', 'Zeichen', 'Klang', 'Tonspur', 'Untertitel', 'Stil', 'Text', 'Zeit', 'NZ', 'V2', 'Finale', 'Cover', 'Wort', 'Timing', 'Kapitel', 'Record', 'Partial', 'Array', 'Pick', 'Bogen', 'Props'}
# Was eine Szene prägt. Taucht eines davon in fast jedem Video auf, ist es die nächste Schablone
MITTEL = {'Szene (rein von rechts, raus nach links)': r'<Szene\b', 'Linie als Boden': r'<Linie\b', 'großes Wort oben': r'<Zahl\b', 'Kapiteltitel': r'<Titel\b|<Kapitel\b', 'Liniendiagramm': r'<LinienChart\b|<Chart\b', 'Kamerafahrt': r'\b(kamera|fahrt)\(', 'Reißschwenk': r'<Schwenk\b', 'Querschnitt': r'<Querschnitt\b', 'Lichtkegel': r'<Lichtkegel\b', 'Papier entfaltet sich': r'<Papier\b', 'Form wird Form': r'\bverwandle\(', 'durch eine Öffnung': r'<Uebergang\b', 'Blick von oben': r'\bvonOben\(', '3D-Objekt': r'<Objekt3D\b', 'Flugbahn': r'<Flugbahn\b', 'Gesicht auf Gegenstand': r'<Antlitz\b|<Gesicht\b|<Augen\b'}


def lesen(reel):
    code = ''.join(open(p, encoding='utf-8').read() for p in sorted(glob.glob(os.path.join(reel, '*.tsx'))))
    welten = re.findall(r'<Welt\b[^>]*?ort="(\w+)"(?:[^>]*?zeit="(\w+)")?(?:[^>]*?wetter="(\w+)")?', code)
    if not welten and re.search(r'<Grund\b', code):
        welten = [('', 'nacht', 'klar')]  # alter Grund: eigener Ort, aber immer derselbe Nachthimmel
    figuren = list(dict.fromkeys(re.findall(r'FIGUREN\.(\w+)', code)))
    motive = set(re.findall(r'<([A-ZÄÖÜ][\wäöüß]+)\b[^<>]*?/?>', re.sub(r'React\.\w+<[^>]*>', '', code))) - TECHNIK - {'Szene', 'Linie', 'Zahl', 'Titel', 'Grund', 'Welt', 'Mensch', 'LinienChart', 'Chart'}
    return {'name': re.sub(r'^\d{4}-\d\d-\d\d_', '', os.path.basename(reel)), 'pfad': reel, 'orte': [w[0] for w in welten], 'zeiten': [w[1] or 'tag' for w in welten], 'figuren': figuren, 'neu': bool(re.search(r'<Welt\b', code)),
            'motive': motive, 'mittel': {k for k, m in MITTEL.items() if re.search(m, code)}, 'klaenge': set(re.findall(r'<Klang\b[^>]*?\bn="(\w+)"', code)), 'code': bool(code)}


def woche(ordner):
    """Wochenordner mit reel-*, sonst ein Ordner voller Langvideos."""
    pfade = sorted(glob.glob(os.path.join(ordner, 'reel-*'))) or sorted(glob.glob(os.path.join(ordner, '20*')))
    return [x for x in (lesen(p) for p in pfade if os.path.isdir(p)) if x['code']]


def tafel(videos, ziel):
    """Ein Video je Spalte: Anfang, Mitte, Schluss. Fehlt ein Film, fehlt die Spalte."""
    filme = [(v['name'], f[0]) for v in videos if (f := sorted(x for x in glob.glob(os.path.join(v['pfad'], 'export', '*.mp4')) if not os.path.basename(x).startswith('._')))]
    if not filme:
        print('\n⚠ Keine fertigen Filme gefunden. MP4s liegen nur auf der Arbeits-SSD, also den Wochenordner dort angeben.')
        return
    def dauer(film):
        return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', film], capture_output=True, text=True, check=True).stdout)

    def bild(auftrag):
        film, sek, datei = auftrag
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-threads', '1', '-ss', f'{sek:.2f}', '-i', film, '-frames:v', '1', '-vf', f'scale={mass}:force_original_aspect_ratio=decrease,pad={mass}:(ow-iw)/2:(oh-ih)/2', datei], check=True)
    laengen = [dauer(f) for _, f in filme]
    lang = max(laengen) > 100  # Langvideos brauchen mehr als drei Stellen
    mass, zeilen = ('400:226', 7) if lang else ('240:426', 3)
    with tempfile.TemporaryDirectory() as t, ThreadPoolExecutor(4) as pool:
        list(pool.map(bild, [(film, min(1.2, d / 4) + z / (zeilen - 1) * max(0, d - 3.7), os.path.join(t, f'{z * len(filme) + i:03}.png')) for i, ((_, film), d) in enumerate(zip(filme, laengen)) for z in range(zeilen)]))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(t, '%03d.png'), '-vf', f'tile={len(filme)}x{zeilen}', '-frames:v', '1', ziel], check=True)
    print(f"\nBILDTAFEL {ziel}\n  Spalten: {', '.join(n for n, _ in filme)}\n  Zeilen: vom Anfang bis zum Schluss. Frage: Würde man die Videos ohne Text auseinanderhalten?")


def wert(args, name):
    if name not in args:
        return args, None
    i = args.index(name)
    if i + 1 >= len(args):
        sys.exit(f'{name} braucht einen Wert.')
    return args[:i] + args[i + 2:], args[i + 1]


def main(args):
    args, bilder = wert(args, '--bilder')
    args, wochen = wert(args, '--wochen')
    if len(args) != 1 or not os.path.isdir(args[0]):
        sys.exit('Aufruf: python3 scripts/kanal/welt_woche.py reels/<wochenordner> [--wochen 4] [--bilder tafel.jpg]')
    ordner = os.path.abspath(args[0])
    w = woche(ordner)
    alle = [o for o in sorted(glob.glob(os.path.join(os.path.dirname(ordner), '20*_bis_20*'))) if o < ordner and woche(o)]
    anzahl = int(wochen or 4) - 1
    davor = [r for o in (alle[-anzahl:] if anzahl > 0 else []) for r in woche(o)]
    gesamt = davor + w
    print(f'Welt-Check: {len(w)} Videos in {os.path.basename(ordner)}{f", dazu {len(davor)} aus den Wochen davor" if davor else ""}\n')
    for r in w:
        print(f"  {r['name'][:34]:<34} Ort {'/'.join(o or 'eigen' for o in r['orte']) or 'frei':<18} Zeit {'/'.join(r['zeiten']) or '–':<12} Figur {', '.join(r['figuren']) or '–'}{'' if r['neu'] or not r['orte'] else '  (alter Grund)'}")
    haupt_ort = Counter(r['orte'][0] for r in w if r['orte'] and r['orte'][0])
    haupt_zeit = Counter(r['zeiten'][0] for r in w if r['zeiten'])
    haupt_fig = Counter(r['figuren'][0] for r in w if r['figuren'])
    print('\nHINWEISE')
    for name, zaehl, grenze in [('Ort', haupt_ort, 1), ('Tageszeit', haupt_zeit, 2), ('Hauptfigur', haupt_fig, 1)]:
        zu = {k: v for k, v in zaehl.items() if v > grenze}
        print(f"  {'⚠' if zu else '·'} {name}{' wiederholt sich: ' + ', '.join(f'{k} {v}×' for k, v in zu.items()) if zu else ' ohne auffällige Wiederholung'}")
    wieder = sorted({r['orte'][0] for r in w if r['orte'] and r['orte'][0]} & {o for r in davor for o in r['orte'] if o})
    if wieder:
        print(f"  ⚠ fertiger Ort schon in den Wochen davor: {', '.join(wieder)}")

    def liste(feld, ab):
        z = Counter(x for r in gesamt for x in r[feld])
        return [(k, v) for k, v in sorted(z.items(), key=lambda x: (-x[1], x[0])) if v >= ab]
    n = len(gesamt)
    print(f'\nBILDMITTEL in {n} Videos (⚠ = in mehr als zwei Dritteln)')
    for k, v in liste('mittel', 1):
        print(f"  {'⚠' if n > 3 and v > n * 2 / 3 else '·'} {k}: {v}")
    motive = liste('motive', 3)
    print(f"\nWIEDERKEHRENDE MOTIVE (gleicher Name im Code, ab 3 Videos)\n  {', '.join(f'{k} {v}×' for k, v in motive[:14]) or '–'}")
    klaenge = liste('klaenge', 1)
    print(f"\nKLÄNGE\n  {', '.join(f'{k} {v}×' for k, v in klaenge) or '–'}")
    if bilder:
        tafel(gesamt, os.path.abspath(bilder))
    print('\nAbsicht oder Gewohnheit? Wiedererkennung ist erwünscht, wenn sie dem Zuschauer hilft. Eine eigene, frei gezeichnete Welt ist immer möglich.')


if __name__ == '__main__':
    main(sys.argv[1:])
