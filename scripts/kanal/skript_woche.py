"""Wochen-Check für FinanzNeo-Shorts: Klingen die Skripte einer Woche alle gleich? (seit 21.12.2026)
Aufruf: python3 scripts/kanal/skript_woche.py reels/<wochenordner> [--wochen 4]   |   ... youtube   |   ... <script1.txt> <script2.txt> ...
Ergänzt skript_pruefen.py (ein Skript) um den Blick auf alle 7 nebeneinander. Regeln: docs/FINANZNEO-SKRIPT-UND-STIMME.md,
Abschnitt „Abwechslung“; Erzählformen: docs/STORYTELLING.md. Seit Phase 18 (23.12.2026) nur noch Hinweise, nie ein Stopp: Exit 0.
Bei einem Wochenordner zählen die drei Wochen davor mit. Wiederkehrende Wortfolgen findet er selbst, auch solche, an die noch niemand gedacht hat."""
import glob, os, re, sys

FORMELN = {  # bekannte Satzbausteine; ab dem dritten Mal lohnt ein zweiter Blick
    'Jetzt kommt der Haken': r'jetzt kommt der haken',
    '„Also:“ am Schluss': r'(^|\n)\s*also[:,]',
    '„Nimm …“ als Beispiel-Start': r'(^|[.!?]\s+)nimm ',
    '„Aber was … ?“ im Hook': r'(^|[.!?]\s+)aber (was|wie|wann|ab wann|lohnt)\b[^.?!]*\?',
    '„Folge finanzneo für mehr.“': r'folge finanzneo für mehr',
    '„Aber was hat es damit auf sich?“': r'was hat es damit auf sich',
    '„Was … eigentlich …?“ als Frage': r'\beigentlich\b[^.?!]*\?',  # erste neue Masche, in den Textproben von Phase 21A gefunden
    '„Merk dir“': r'merk dir',
    '„Du bist jetzt/heute …“ als Rolle': r'(^|[.!?]\s+)(du bist (jetzt|heute)|heute bist du|stell dir vor)\b',
    '„Für dich … Für die/den …“ als Schluss': r'für dich [^.?!]*[.?!]\s+für (die|den|das) [^.?!]*[.?!]\s*$',
    '„(Genau) dafür gibt es eine Regel“': r'dafür gibt es eine (klare |einfache )?regel',
    '„Abzocke? Nicht ganz.“': r'abzocke\?',
    '„Das heißt …“': r'(^|[.!?]\s+)das heißt',
}
KANALSATZ = r'was hat es damit auf sich'
GEWOLLT = ('folge finanzneo für mehr', 'willkommen zurück bei finanzneo')  # Wiedererkennung, keine Monotonie


def einstieg(saetze):
    """Beschreibt den Einstieg (erster Satz bis höchstens 25 Wörter). Zum Lesen, keine Note."""
    teil, n = [], 0
    for x in saetze:
        w = len(x.split())
        if teil and n + w > 25:
            break
        teil.append(x)
        n += w
    text = ' '.join(teil).lower()
    if re.search(r'\b(du|dir|dich|dein\w*)\b', text):
        wer = 'du'
    elif re.search(r'\b(wir|uns|unser\w*|ich)\b', text):
        wer = 'wir/ich'
    else:
        wer = 'Sache oder andere'
    return {'text': re.sub(r'\s*\|+', '', ' '.join(teil)), 'takt': [len(x.split()) for x in teil], 'wer': wer, 'frage': any(x.endswith('?') and not re.search(KANALSATZ, x.lower()) for x in teil), 'wort': re.sub(r'\W', '', saetze[0].split()[0]).lower()}


STOP = {'nicht', 'diese', 'einen', 'einem', 'einer', 'deine', 'deinen', 'deinem', 'deiner', 'haben', 'werden', 'wird', 'kannst', 'musst', 'dafür', 'aber', 'also', 'noch', 'schon', 'immer', 'wenn', 'dann', 'denn', 'oder', 'sind', 'auch', 'heißt'}


WENDE = r'\b(trotzdem|aber|dabei|obwohl|dennoch|doch nicht|nur nicht)\b'
FAZIT = r'\balso\b'


def kurve(saetze):
    """Denkform statt Wortlaut (Phase 21B): Beginnt es mit einem Widerspruch, endet es mit einem Also-Fazit?
    Gleiche Formen fallen im Wortlaut nicht auf. In der ungeliebten Woche vom 21.12. trafen alle drei Formen zu, in den Textproben endeten 5 von 7 mit „also“, ohne dass ein Werkzeug es merkte."""
    return {'Widerspruch am Anfang („… aber / trotzdem …“)': bool(re.search(WENDE, ' '.join(saetze[:3]).lower())),
            'Fazit mit „also“ am Schluss': bool(re.search(FAZIT, ' '.join(saetze[-3:]).lower())),
            'Frage am Anfang': any(x.rstrip('“"').endswith('?') and not re.search(KANALSATZ, x.lower()) for x in saetze[:3])}


def name(pfad):
    ordner = re.findall(r'(?:reel-|youtube/)([^/]+)/', pfad)
    return re.sub(r'^\d{4}-\d\d-\d\d_', '', ordner[-1] if ordner else os.path.basename(pfad))[:26]


def skripte(ordner):
    """Fertige Skripte eines Wochenordners, sonst eines Ordners voller Langvideos. Abgelegte Muster (_alt…) zählen nicht."""
    return sorted(glob.glob(os.path.join(ordner, 'reel-*/_stimme/1-script/script.txt'))) or sorted(glob.glob(os.path.join(ordner, '20*/1-script/script.txt')) + glob.glob(os.path.join(ordner, '20*/_stimme/1-script/script.txt')))


def fruehere(ordner, wochen):
    ordner = os.path.abspath(ordner)
    alle = [o for o in sorted(glob.glob(os.path.join(os.path.dirname(ordner), '20*_bis_20*'))) if skripte(o)]
    return [p for o in [o for o in alle if o < ordner][max(0, len([o for o in alle if o < ordner]) - wochen + 1):] for p in skripte(o)] if wochen > 1 else []


def wortfolgen(sk, ab=3, laenge=4):
    """Gleiche Wortfolgen ab vier Wörtern in mindestens drei Skripten. Kürzere Stücke einer längeren Folge fallen weg."""
    funde = {}
    for i, s in enumerate(sk):
        for satz in s['saetze']:
            w = re.findall(r'[a-zäöüß]+', satz.lower())
            for n in range(laenge, 9):
                for k in range(len(w) - n + 1):
                    funde.setdefault(' '.join(w[k:k + n]), set()).add(i)
    funde = {f: wer for f, wer in funde.items() if len(wer) >= ab and not any(f in g or g in f for g in GEWOLLT)}
    lang = [f for f in funde if not any(f != g and f in g and len(funde[g]) >= len(funde[f]) for g in funde)]
    fertig = []
    for f in sorted(lang, key=lambda x: (-len(funde[x]), -len(x))):  # überlappende Stücke derselben Formel nur einmal zeigen
        if not any(len(set(f.split()) & set(g.split())) >= 3 for g in fertig):
            fertig.append(f)
    return [(f, len(funde[f])) for f in fertig]


def lesen(pfad):
    roh = open(pfad, encoding='utf-8').read()
    kopf = lambda k: (re.search(rf'^#\s*(?:{k}):\s*(.+)$', roh, flags=re.M) or [None, ''])[1].strip()
    text = re.sub(r'^\s*#.*$', '', roh, flags=re.M).strip()
    flach = re.sub(r'\s+', ' ', text)
    saetze = [s for s in re.split(r'(?<=[.!?])\s+', flach) if re.search(r'\w', s)]
    return {'name': name(pfad), 'handlung': re.sub(r'^\(freiwillig.*', '', kopf('Handlung')), 'regel': kopf('Kernaussage|Regel'), 'thema': kopf('Thema'), 'text': text, 'saetze': saetze}


def stamm(s):
    return {re.sub(r'(en|er|es|e|n|s|st|t)$', '', x.lower()) for x in re.findall(r'[A-Za-zÄÖÜäöüß]{5,}', s)} - STOP


def main(args):
    wochen = 4
    if '--wochen' in args:
        i = args.index('--wochen')
        wochen, args = int(args[i + 1]), args[:i] + args[i + 2:]
    pfade, davor = [], []
    for a in args:
        pfade += skripte(a) if os.path.isdir(a) else [a]
    if len(args) == 1 and os.path.isdir(args[0]):
        davor = [k for k in map(lesen, fruehere(args[0], wochen)) if k['saetze']]
    sk = [lesen(p) for p in pfade]
    leer, sk = [k['name'] for k in sk if not k['saetze']], [k for k in sk if k['saetze']]
    if leer:
        print(f"· Übersprungen, noch ohne gesprochenen Text: {', '.join(leer)}")
    if not pfade:
        sys.exit('Mindestens zwei Skripte oder ein Wochenordner nötig.')
    if not sk or len(sk) + len(davor) < 2:
        print('· Noch zu wenige fertige Skripte für einen Vergleich.')
        return
    fehler = 0
    print(f'Wochen-Check: {len(sk)} Skripte\n\nFORMELN (bekannte Bausteine; ⚠ ab dem dritten Mal)')
    for formel, muster in FORMELN.items():
        wer = [s['name'] for s in sk if re.search(muster, s['text'].lower())]
        gewollt = any(re.search(muster, g) for g in GEWOLLT)
        ok = len(wer) <= 2 or gewollt
        fehler += not ok
        frueher = sum(bool(re.search(muster, s['text'].lower())) for s in davor)
        if wer or frueher:
            print(f"  {'·' if ok else '⚠'} {formel}: {len(wer)} von {len(sk)}{f', davor {frueher} von {len(davor)}' if davor else ''}{'  (' + ', '.join(wer) + ')' if not ok and len(wer) < len(sk) else ''}{'  (gewollt: Kanalsatz, keine Pflicht)' if gewollt else ''}")

    alle = davor + sk
    folgen = wortfolgen(alle)
    print(f"\nGLEICHE WORTFOLGEN in {len(alle)} Skripten (selbst gefunden, ab 3 Skripten)")
    for f, n in folgen[:10]:
        print(f"  · {n}× „{f}“")
    if not folgen:
        print('  · keine')
    if any(s['handlung'] for s in alle):
        print('\nHANDLUNGEN (Kopfzeile „# Handlung:“, untereinander lesen: Ist es dieselbe Geschichte mit anderem Gegenstand?)')
        for s in alle:
            print(f"  {s['name']:<26} {s['handlung'] or '–'}")

    print('\nSCHLÜSSE (untereinander lesen: Klingen sie gleich?)')
    for s in sk:
        haken = next((i for i, x in enumerate(s['saetze']) if re.search(r'haken|aber erst|nur wenn|reicht nicht|trotzdem', x.lower())), None)
        letzter = next((x for x in reversed(s['saetze']) if not x.lower().startswith('folge ')), s['saetze'][-1])
        wo = '-' if haken is None else f"{100 * haken // len(s['saetze'])} %"
        print(f"  {s['name']:<26} Schluss: „{letzter[:90]}“\n  {'':<26} Wendung bei {wo}")

    ein = [einstieg(s['saetze']) for s in sk]
    print('\nEINSTIEGE (nur Hinweise, keine Bewertung)')
    for s, e in zip(sk, ein):
        print(f"  {s['name']:<26} „{e['text']}“\n  {'':<26} Blick: {e['wer']} · {'mit' if e['frage'] else 'ohne'} Frage · Wörter je Satz: {' / '.join(map(str, e['takt']))}")
    for was, werte in (('gleicher Blick', [e['wer'] for e in ein]), ('gleiches erstes Wort', [e['wort'] for e in ein]), ('gleiche Satzzahl', [f"{len(e['takt'])} Sätze" for e in ein]), ('Frage im Einstieg', ['mit Frage' if e['frage'] else 'ohne Frage' for e in ein])):
        wert = max(sorted(set(werte)), key=werte.count)
        if wert != 'ohne Frage' and werte.count(wert) > max(2, 0.8 * len(sk)):  # „du“ ist normal, erst fast alle gleich ist auffällig
            print(f"  · {was}: {werte.count(wert)} von {len(sk)} „{wert}“. Absicht?")

    print('\nDENKFORM (gleicher Gedankengang in anderen Worten; ⚠ ab zwei Dritteln)')
    formen = [kurve(s['saetze']) for s in sk]
    for form in formen[0]:
        wer = [s['name'] for s, f in zip(sk, formen) if f[form]]
        ok = len(sk) < 4 or len(wer) * 3 < len(sk) * 2
        fehler += not ok
        print(f"  {'·' if ok else '⚠'} {form}: {len(wer)} von {len(sk)}{'  (' + ', '.join(wer) + ')' if not ok and len(wer) < len(sk) else ''}")

    pos = [next((i for i, x in enumerate(s['saetze']) if s['regel'] and len(stamm(s['regel']) & stamm(x)) >= 0.7 * len(stamm(s['regel']))), -1) for s in sk]
    gleich = max(pos.count(p) for p in set(pos) if p >= 0) if any(p >= 0 for p in pos) else 0
    ok = gleich <= max(2, len(sk) // 2)
    fehler += not ok
    print(f"\nBAUPLAN\n  {'·' if ok else '⚠'} Kernaussage an derselben Satzstelle: {gleich} von {len(sk)}")
    print(f"\n{'Keine wiederholten Bausteine gefunden. Ob die Geschichten verschieden sind, entscheidet das Lesen.' if not fehler else f'{fehler} ⚠: Absicht oder Gewohnheit? Eine bewusste Reihe darf sich wiederholen, ein gutes Skript bleibt gut.'}")


if __name__ == '__main__':
    main(sys.argv[1:])
