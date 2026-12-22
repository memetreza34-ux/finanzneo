"""Wochen-Check für FinanzNeo-Shorts: Klingen die Skripte einer Woche alle gleich? (seit 21.12.2026)
Aufruf: python3 scripts/kanal/skript_woche.py reels/<wochenordner>   oder   ... <script1.txt> <script2.txt> ...
Ergänzt skript_pruefen.py (ein Skript) um den Blick auf alle 7 nebeneinander. Regeln: docs/FINANZNEO-SKRIPT-UND-STIMME.md,
Abschnitt „Abwechslung statt Schablone“. Gibt nur einen Bericht aus, Exit 1 bei ✗."""
import glob, os, re, sys

FORMELN = {  # Satzbausteine, die höchstens zweimal pro Woche vorkommen sollen
    'Jetzt kommt der Haken': r'jetzt kommt der haken',
    '„Also:“ am Schluss': r'(^|\n)\s*also[:,]',
    '„Nimm …“ als Beispiel-Start': r'(^|[.!?]\s+)nimm ',
    '„Aber was … ?“ im Hook': r'(^|[.!?]\s+)aber (was|wie|wann|ab wann|lohnt)\b[^.?!]*\?',
    '„Folge finanzneo für mehr.“': r'folge finanzneo für mehr',
    '„Das heißt …“': r'(^|[.!?]\s+)das heißt',
}
STOP = {'nicht', 'diese', 'einen', 'einem', 'einer', 'deine', 'deinen', 'deinem', 'deiner', 'haben', 'werden', 'wird', 'kannst', 'musst', 'dafür', 'aber', 'also', 'noch', 'schon', 'immer', 'wenn', 'dann', 'denn', 'oder', 'sind', 'auch', 'heißt'}


def lesen(pfad):
    roh = open(pfad, encoding='utf-8').read()
    kopf = lambda k: (re.search(rf'^#\s*{k}:\s*(.+)$', roh, flags=re.M) or [None, ''])[1].strip()
    text = re.sub(r'^\s*#.*$', '', roh, flags=re.M).strip()
    flach = re.sub(r'\s+', ' ', text)
    saetze = [s for s in re.split(r'(?<=[.!?])\s+', flach) if re.search(r'\w', s)]
    return {'name': pfad.split('/reel-')[-1].split('/')[0][:26] if '/reel-' in pfad else os.path.basename(pfad), 'regel': kopf('Regel'), 'thema': kopf('Thema'), 'text': text, 'saetze': saetze}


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

    print('\nJEDES SKRIPT')
    for s in sk:
        hook = ' '.join(s['saetze'][:2])
        rs = [i for i, x in enumerate(s['saetze']) if s['regel'] and stamm(s['regel']) and len(stamm(s['regel']) & stamm(x)) >= 0.7 * len(stamm(s['regel']))]
        doppelt = len(stamm(hook) & stamm(s['regel'])) / max(1, len(stamm(s['regel']))) if s['regel'] else 0
        rl = len(s['regel'].split())
        haken = next((i for i, x in enumerate(s['saetze']) if re.search(r'haken|aber erst|nur wenn|reicht nicht|trotzdem', x.lower())), None)
        teile = [f"Regel {rl} W{' ✗ (>16, teilen)' if rl > 16 else ''}",
                 f"Hook≈Regel {doppelt:.0%}{' ✗ (sagt dasselbe zweimal)' if doppelt >= 0.6 else ''}",
                 'Wendung bei ' + ('-' if haken is None else f"{100 * haken // len(s['saetze'])} %")]
        fehler += (rl > 16) + (doppelt >= 0.6)
        print(f"  {s['name']:<26} Satz 1: „{s['saetze'][0][:48]}…“\n  {'':<26} " + ' · '.join(teile) + (f" · Regel als Satz {rs[0] + 1}" if rs else ''))

    pos = [next((i for i, x in enumerate(s['saetze']) if s['regel'] and len(stamm(s['regel']) & stamm(x)) >= 0.7 * len(stamm(s['regel']))), -1) for s in sk]
    gleich = max(pos.count(p) for p in set(pos) if p >= 0) if any(p >= 0 for p in pos) else 0
    ok = gleich <= max(2, len(sk) // 2)
    fehler += not ok
    print(f"\nBAUPLAN\n  {'✓' if ok else '✗'} Regel steht nicht in jedem Skript an derselben Stelle (gleiche Stelle: {gleich} von {len(sk)})")
    anf = [re.findall(r'\w+', s['saetze'][0].lower())[:2] for s in sk]
    art = ['Frage' if s['saetze'][0].endswith('?') else 'Aussage' for s in sk]
    form_ok = len(sk) < 4 or art.count('Aussage') <= len(sk) - 2  # bei 2–3 Skripten sagt die Mischung noch nichts
    print(f"  {'✓' if form_ok else '✗'} Hooks wechseln die Form: {art.count('Frage')} Fragen, {art.count('Aussage')} Aussagen")
    fehler += not form_ok
    print(f"\n{'Abwechslungsreich.' if not fehler else f'{fehler} ✗: Die Woche klingt nach Schablone. Umschreiben oder bewusst begründen.'}")
    sys.exit(1 if fehler else 0)


if __name__ == '__main__':
    main(sys.argv[1:])
