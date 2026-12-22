"""Findet Voraussetzungen der Kernaussage (nur wenn, erst ab, höchstens, Fristen, Beträge) und sucht sie im gesprochenen Text.
Benutzt von skript_pruefen.py. Vergleicht Wörter, versteht keinen Sinn: ⚠ heißt „nachsehen“, ✓ heißt nicht „richtig“."""
import re

EINER = {'null': 0, 'ein': 1, 'eins': 1, 'eine': 1, 'einen': 1, 'einem': 1, 'einer': 1, 'zwei': 2, 'drei': 3, 'vier': 4, 'fünf': 5, 'sechs': 6, 'sieben': 7, 'acht': 8, 'neun': 9, 'zehn': 10, 'elf': 11, 'zwölf': 12, 'dreizehn': 13, 'vierzehn': 14, 'fünfzehn': 15, 'sechzehn': 16, 'siebzehn': 17, 'achtzehn': 18, 'neunzehn': 19}
ZEHNER = {'zwanzig': 20, 'dreißig': 30, 'vierzig': 40, 'fünfzig': 50, 'sechzig': 60, 'siebzig': 70, 'achtzig': 80, 'neunzig': 90}
# Gruppen gleichbedeutender Einschränkungen. Eine reicht, der Wortlaut ist frei.
GRUPPEN = [
    ('Bedingung', r'\b(nur|erst|wenn|falls|sofern|solange|vorausgesetzt|sobald|außer|ohne)\b'),
    ('Obergrenze', r'\b(höchstens|maximal|bis zu|nicht mehr als|mehr als [^.?!]{1,30} (nicht|geht nicht)|obergrenze|höchstbetrag|höchstgrenze)\b'),
    ('Untergrenze', r'\b(mindestens|wenigstens|frühestens|nicht weniger als|nicht vor|erst nach)\b'),
    ('Zeitpunkt', r'\b(ab|seit|bis) (dem|der|den|zum|zur|ende|anfang|sofort)\b|\bspätestens\b'),
    ('Einschränkung', r'\b(meist\w*|oft|häufig|manch\w*|viele|in der regel|normalerweise|im schnitt|durchschnitt\w*|rund|etwa|ungefähr|theoretisch|rechnerisch|geplant|soll|voraussichtlich)\b'),
]
STOPP = {'nicht', 'nur', 'erst', 'wenn', 'falls', 'sofern', 'solange', 'höchstens', 'mindestens', 'frühestens', 'maximal', 'eine', 'einen', 'einem', 'einer', 'deine', 'deinen', 'deinem', 'haben', 'werden', 'wird', 'kann', 'kannst', 'musst', 'dürfen', 'diese', 'dieser', 'alle', 'euro', 'prozent', 'jahr', 'jahre', 'zusammen', 'damit', 'dann', 'dafür', 'über', 'unter', 'nach', 'schnitt', 'rund', 'sind', 'auch', 'sich', 'meist', 'liegen', 'gilt', 'gelten'}


def zahl(wort):
    """„zwölfhundertdreißig“ oder „1.230“ → 1230, sonst None."""
    x = wort.lower().strip('.,;:!?„“"()€%')
    if re.fullmatch(r'\d{1,3}(\.\d{3})+|\d+', x): return int(x.replace('.', ''))
    if re.fullmatch(r'\d+,\d+', x): return float(x.replace(',', '.'))
    if x in EINER: return EINER[x]
    if x in ZEHNER: return ZEHNER[x]
    for teil, wert in (('tausend', 1000), ('hundert', 100)):
        if teil in x:
            vor, nach = x.split(teil, 1)
            a, b = (1 if not vor else zahl(vor)), (0 if not nach else zahl(nach[3:] if nach.startswith('und') else nach))
            return None if a is None or b is None else a * wert + b
    m = re.fullmatch(r'(ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun)und(\w+)', x)
    return EINER[m[1]] + ZEHNER[m[2]] if m and m[2] in ZEHNER else None


def zahlen(text):
    # „ein/eine“ ist fast immer Artikel und zählt nicht
    aus = {z for x in re.findall(r'[\wäöüß.,]+', text) if not re.fullmatch(r'eins?|eine[nmr]?', x.lower().strip('.,')) and (z := zahl(x)) is not None}
    # Gleiche Dauer in anderer Einheit: zwei Wochen = 14 Tage, Vierteljahr = 3 Monate
    for x in re.findall(r'([\wäöüß]+) wochen', text.lower()):
        if (z := zahl(x)) is not None: aus.add(z * 7)
    # Gesprochene Beträge: „zehn Euro fünfzig“ = 10,50 und „zwei Komma sechs“ = 2,6
    for a, b in re.findall(r'([\wäöüß]+) euro ([\wäöüß]+)', text.lower()):
        x, y = zahl(a), zahl(b)
        if x is not None and y is not None and 0 < y < 100: aus.add(round(x + y / 100, 2))
    for a, b, c in re.findall(r'([\wäöüß]+) komma ([\wäöüß]+)(?: ([\wäöüß]+))?', text.lower()):
        x, y, z = zahl(a), zahl(b), zahl(c) if c else None
        if x is not None and y is not None:
            aus.add(float(f'{x}.{y}'))
            if z is not None and z < 10: aus.add(float(f'{x}.{y}{z}'))
    if 'vierteljahr' in text.lower(): aus.add(3)
    if re.search(r'halbe[sn]? jahr', text.lower()): aus.add(6)
    return aus


stamm = lambda t: {x.lower()[:5] for x in re.findall(r'[A-Za-zÄÖÜäöüß]{4,}', t) if x.lower() not in STOPP and zahl(x) is None}


def teile(kern):
    """Teilsätze mit Einschränkung oder Zahl. Komma vor Nebensatz trennt, Dezimalkomma nicht."""
    for t in re.split(r'(?<=[.;:!?])\s+|,\s+(?!\d|wenn\b|falls\b|sofern\b|solange\b|sobald\b|außer\b)', kern):
        t = t.strip(' .;:')
        arten = [(n, m) for n, m in GRUPPEN if re.search(m, t.lower())]
        if t and (arten or zahlen(t)): yield t, arten


def pruefe_voraussetzungen(kern, saetze):
    aus = []
    alle = zahlen(' '.join(saetze))
    fenster = [' '.join(saetze[i:i + 2]) for i in range(len(saetze))]
    for t, arten in teile(kern):
        fehlt = [f'{z:g}' for z in sorted(zahlen(t) - alle)]
        if fehlt:
            aus.append(('⚠', t, f'Zahl nicht gesprochen: {", ".join(fehlt)}')); continue
        if not arten:
            aus.append(('✓', t, 'Zahl wird gesprochen')); continue
        s, z = stamm(t), zahlen(t)
        # Nah dran heißt: gemeinsame Zahl oder genug gemeinsame Inhaltswörter im selben Fenster von zwei Sätzen
        genug = 2 if len(s) >= 3 else 1
        nah = [f for f in fenster if (z & zahlen(f)) or len(s & stamm(f)) >= genug]
        offen = [n for n, m in arten if not any(re.search(m, f.lower()) for f in nah)]
        if not nah: aus.append(('⚠', t, 'kommt im Text nicht erkennbar vor'))
        elif offen: aus.append(('⚠', t, f'{" und ".join(offen)} fehlt an der passenden Stelle'))
        else: aus.append(('✓', t, 'Einschränkung in der Nähe gefunden'))
    return aus
