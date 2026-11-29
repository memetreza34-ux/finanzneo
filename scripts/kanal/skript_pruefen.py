"""Skript-Prüfer für FinanzNeo-Shorts. Regeln: docs/FINANZNEO-SKRIPT-UND-STIMME.md
Aufruf: python3 scripts/kanal/skript_pruefen.py <script.txt>   (Exit 1, wenn ein Muss fehlt)
Prüft das Handwerk. Ob die Idee stark ist und die Fakten stimmen, prüft der Mensch bzw. quellen.md."""
import re, sys, statistics as st

text = re.sub(r'\|+', ' ', open(sys.argv[1], encoding='utf-8').read())
text = re.sub(r'^\s*(#.*|\[.*?\])\s*$', '', text, flags=re.M)      # Kommentare und Regie-Zeilen
text = re.sub(r'\[[^\]]*\]', ' ', text)
abschnitte = [a for a in re.split(r'\n\s*\n', text.strip()) if a.strip()]
flach = re.sub(r'\s+', ' ', text).strip()
saetze = [s.strip() for s in re.split(r'(?<=[.!?:])\s+', flach) if re.search(r'\w', s)]
w = lambda s: re.findall(r"[A-Za-zÄÖÜäöüß0-9€%,.-]*[A-Za-zÄÖÜäöüß0-9€%]", s)
woerter = w(flach); n = len(woerter); laengen = [len(w(s)) for s in saetze]
klein = [x.lower().strip('.,') for x in woerter]
ZAHL = r'\d|null|ein(?:e|en)? (?:prozent|cent|euro)|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig|hundert|tausend|million|milliard|billion'
ZAHLWORT = r'^(zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|.*(zehn|zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig|hundert|tausend)|million\w*|milliard\w*|billion\w*)$'
DU = {'du', 'dir', 'dich', 'dein', 'deine', 'deinem', 'deinen', 'deiner', 'deins'}
JARGON = ['marge', 'quartal', 'liquidität', 'rendite', 'volatil', 'thesaurier', 'portfolio', 'diversifi', 'emittent', 'basispunkt', 'bonität', 'spread', 'allokation', 'fazilität', 'nominal', 'inflationsbereinig', 'vorabpauschale', 'dividendenrendite', 'annuität']
FUELL = ['eigentlich', 'grundsätzlich', 'quasi', 'sozusagen', 'im grunde', 'letztendlich', 'tatsächlich', 'in der regel', 'gewissermaßen', 'des weiteren', 'darüber hinaus']
VERBOTEN = [r'in diesem video', r'heute zeige ich', r'wusstest du', r'hallo und', r'willkommen zu', r'bleib dran', r'das erfährst du', r'es ist wichtig zu', r'zusammenfassend', r'die antwort wird dich']
DREHUNG = r'\b(aber|nur:|doch|trotzdem|dafür|deshalb|also|denn|statt|und danach|jetzt kommt|das problem|der haken)\b'
muss, rat = [], []
ok = lambda b, t, ziel: ziel.append(('✓' if b else '✗', t))

hook = ' '.join(saetze[:2]).lower()
ok(laengen[0] <= 9, f'erster Satz höchstens 9 Wörter ({laengen[0]})', muss)
ok(bool(set(re.findall(r'\w+', hook)) & DU), 'Zuschauer steckt in den ersten zwei Sätzen (du/dein …)', muss)
ok(bool(re.search(ZAHL, hook)) or '?' in hook, 'Hook hat eine Zahl oder eine Frage', muss)
ok(not any(re.search(v, flach.lower()) for v in VERBOTEN), 'keine Ankündigungs- oder Floskelsätze', muss)
ok(90 <= n <= 185, f'90–185 Wörter ({n})', muss)
ok(max(laengen) <= 17, f'kein Satz über 17 Wörter (längster {max(laengen)}: „{saetze[laengen.index(max(laengen))][:50]}…“)', muss)
ok(flach.count('?') >= 2, f'mindestens 2 Fragen ({flach.count("?")})', muss)
fremd = [j for j in JARGON if j in flach.lower()]
ok(not fremd, f'kein Fachwort ohne Alltagswort ({", ".join(fremd) or "keins"})', muss)

kurz = sum(1 for l in laengen if l <= 4)
ok(kurz >= 4, f'mindestens 4 Mini-Sätze bis 4 Wörter ({kurz})', rat)
ok(st.pstdev(laengen) >= 3.2, f'Satzlängen wechseln (Streuung {st.pstdev(laengen):.1f}, Ziel ≥ 3,2)', rat)
lauf = best = 1
for a, b in zip(laengen, laengen[1:]):
    lauf = lauf + 1 if abs(a - b) <= 1 else 1; best = max(best, lauf)
ok(best <= 4, f'höchstens 4 fast gleich lange Sätze hintereinander ({best})', rat)
anf = [w(s)[0].lower() for s in saetze]; dopp = sum(a == b for a, b in zip(anf, anf[1:]))
ok(dopp <= 1, f'Satzanfänge wechseln ({dopp}× gleich hintereinander)', rat)
du = sum(1 for x in klein if x in DU)
ok(du >= n / 28, f'Du-Ansprache etwa alle 28 Wörter ({du} bei {n})', rat)
dreh = len(re.findall(DREHUNG, flach.lower()))
ok(dreh >= 4, f'mindestens 4 Wendungen (aber, nur, deshalb, und danach …) ({dreh})', rat)
zs = [s for s in saetze if sum(bool(re.search(r'\d|' + ZAHLWORT, x.lower())) for x in w(s)) >= 3]
ok(len(zs) <= 1, f'höchstens eine Zahl pro Satz ({len(zs)} überladen{": „" + zs[0][:45] + "…“" if zs else ""})', rat)
ung = [x for x in woerter if re.search(r'(ung|ungen|heit|keit|ierung|tion|tionen)$', x.lower())]
ok(len(ung) <= n * 0.035, f'wenig Hauptwort-Deutsch ({len(ung)}: {", ".join(ung[:5])})', rat)
pas = re.findall(r'\b(?:wird|werden|wurde|wurden|worden)\b[^.?!]{0,40}\b(?:ge\w+t|ge\w+en|\w+iert|er\w+t|ver\w+t)\b', flach.lower())
ok(len(pas) <= 1, f'kaum Passiv ({len(pas)})', rat)
lang = [x for x in woerter if len(x) >= 19]
ok(not lang, f'keine Zungenbrecher ab 19 Buchstaben ({", ".join(lang) or "keine"})', rat)
fu = [f for f in FUELL if f in flach.lower()]
ok(not fu, f'keine Füllwörter ({", ".join(fu) or "keine"})', rat)
inhalt = lambda s: {re.sub(r'(en|er|es|e|n|s|st|t)$', '', x.lower().strip('.,')) for x in w(s) if len(x) > 4}
ende, start = inhalt(' '.join(saetze[-3:])), inhalt(' '.join(saetze[:5]))
ok(bool(ende & start), f'Schluss greift den Anfang auf ({", ".join(sorted(ende & start)) or "kein gemeinsames Wort"})', rat)
ok(5 <= len(abschnitte) <= 11, f'5–11 Sinnabschnitte, durch Leerzeilen getrennt ({len(abschnitte)})', rat)
bild = len(re.findall(r'\b(wie ein|wie eine|stell dir|als ob|als würde|wie bei)\b|\bwie [A-ZÄÖÜ]\w+', flach))
ok(bild >= 1, f'mindestens ein Vergleich aus dem Alltag ({bild})', rat)

p = sum(1 for z, _ in muss if z == '✓') * 2 + sum(1 for z, _ in rat if z == '✓'); ges = len(muss) * 2 + len(rat)
print(f'Skript-Prüfung: {n} Wörter · {len(saetze)} Sätze · etwa {n / 185 * 60:.0f} s bei 185 Wörtern/Min mit Pausen\n\nMUSS'); [print(' ', z, t) for z, t in muss]
print('\nSOLL'); [print(' ', z, t) for z, t in rat]
print(f'\n{p}/{ges} Punkte ({100 * p / ges:.0f} %) · freigabereif ab 85 % und ohne ✗ bei MUSS')
sys.exit(0 if all(z == '✓' for z, _ in muss) and p / ges >= 0.85 else 1)
