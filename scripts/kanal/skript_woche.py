"""Wochen-Check für FinanzNeo-Shorts: Klingen die Skripte einer Woche alle gleich? (seit 21.12.2026)
Aufruf: python3 scripts/kanal/skript_woche.py reels/<wochenordner>   oder   ... <script1.txt> <script2.txt> ...
Ergänzt skript_pruefen.py (ein Skript) um den Blick auf alle 7 nebeneinander. Regeln: docs/FINANZNEO-SKRIPT-UND-STIMME.md,
Abschnitt „Abwechslung“; Erzählformen: docs/STORYTELLING.md. Gibt nur einen Bericht aus, Exit 1 bei ✗."""
import glob, os, re, sys

FORMELN = {  # Satzbausteine, die höchstens zweimal pro Woche vorkommen sollen
    'Jetzt kommt der Haken': r'jetzt kommt der haken',
    '„Also:“ am Schluss': r'(^|\n)\s*also[:,]',
    '„Nimm …“ als Beispiel-Start': r'(^|[.!?]\s+)nimm ',
    '„Aber was … ?“ im Hook': r'(^|[.!?]\s+)aber (was|wie|wann|ab wann|lohnt)\b[^.?!]*\?',
    '„Folge finanzneo für mehr.“': r'folge finanzneo für mehr',
    '„Aber was hat es damit auf sich?“': r'was hat es damit auf sich',
    '„Merk dir“': r'merk dir',
    '„Du bist jetzt/heute …“ als Rolle': r'(^|[.!?]\s+)(du bist (jetzt|heute)|heute bist du|stell dir vor)\b',
    '„Für dich … Für die/den …“ als Schluss': r'für dich [^.?!]*[.?!]\s+für (die|den|das) [^.?!]*[.?!]\s*$',
    '„(Genau) dafür gibt es eine Regel“': r'dafür gibt es eine (klare |einfache )?regel',
    '„Abzocke? Nicht ganz.“': r'abzocke\?',
    '„Das heißt …“': r'(^|[.!?]\s+)das heißt',
}
KANALSATZ = r'was hat es damit auf sich'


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


def lesen(pfad):
    roh = open(pfad, encoding='utf-8').read()
    kopf = lambda k: (re.search(rf'^#\s*(?:{k}):\s*(.+)$', roh, flags=re.M) or [None, ''])[1].strip()
    text = re.sub(r'^\s*#.*$', '', roh, flags=re.M).strip()
    flach = re.sub(r'\s+', ' ', text)
    saetze = [s for s in re.split(r'(?<=[.!?])\s+', flach) if re.search(r'\w', s)]
    return {'name': pfad.split('/reel-')[-1].split('/')[0][:26] if '/reel-' in pfad else os.path.basename(pfad), 'regel': kopf('Kernaussage|Regel'), 'thema': kopf('Thema'), 'text': text, 'saetze': saetze}


def stamm(s):
    return {re.sub(r'(en|er|es|e|n|s|st|t)$', '', x.lower()) for x in re.findall(r'[A-Za-zÄÖÜäöüß]{5,}', s)} - STOP


def main(args):
    pfade = []
    for a in args:
        pfade += sorted(glob.glob(os.path.join(a, 'reel-*/_stimme/1-script/script.txt'))) if os.path.isdir(a) else [a]
    if len(pfade) < 2:
        sys.exit('Mindestens zwei Skripte oder ein Wochenordner nötig.')
    sk = [lesen(p) for p in pfade]
    fehler = 0
    print(f'Wochen-Check: {len(sk)} Skripte\n\nFORMELN (je höchstens 2× pro Woche)')
    for name, muster in FORMELN.items():
        wer = [s['name'] for s in sk if re.search(muster, s['text'].lower())]
        ok = len(wer) <= 2
        fehler += not ok
        print(f"  {'✓' if ok else '✗'} {name}: {len(wer)}×{'  (' + ', '.join(wer) + ')' if wer and not ok else ''}")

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

    pos = [next((i for i, x in enumerate(s['saetze']) if s['regel'] and len(stamm(s['regel']) & stamm(x)) >= 0.7 * len(stamm(s['regel']))), -1) for s in sk]
    gleich = max(pos.count(p) for p in set(pos) if p >= 0) if any(p >= 0 for p in pos) else 0
    ok = gleich <= max(2, len(sk) // 2)
    fehler += not ok
    print(f"\nBAUPLAN\n  {'✓' if ok else '✗'} Kernaussage steht nicht in jedem Skript an derselben Stelle (gleiche Stelle: {gleich} von {len(sk)})")
    print(f"\n{'Keine wiederholten Bausteine gefunden. Ob die Geschichten verschieden sind, entscheidet das Lesen.' if not fehler else f'{fehler} ✗: Die Woche klingt nach Schablone. Umschreiben oder bewusst begründen.'}")
    sys.exit(1 if fehler else 0)


if __name__ == '__main__':
    main(sys.argv[1:])
