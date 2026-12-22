"""Skript-Prüfer für FinanzNeo-Shorts. Regeln: docs/FINANZNEO-SKRIPT-UND-STIMME.md
Aufruf: python3 scripts/kanal/skript_pruefen.py <script.txt>   (Exit 1 nur bei ✗ unter MUSS)
Prüft Handwerk und roten Faden (seit 29.11.2026: fließend statt Stakkato; seit 06.12.2026: Thema und Regel werden direkt gesagt, nach Vorbild-Messung). Seit 22.12.2026 stoppt nur noch MUSS; Form-Fragen (Hook, du, Fachwort) sind Hinweise, weil die Punktzahl gegen Armans Urteil lief. Ob die Idee stark ist und die Fakten stimmen, prüft der Mensch bzw. quellen.md."""
import re, sys, statistics as st

roh = open(sys.argv[1], encoding='utf-8').read()
faden = (re.search(r'^#\s*Faden:\s*(.+)$', roh, flags=re.M | re.I) or [None, ''])[1].strip()
thema = (re.search(r'^#\s*Thema:\s*(.+)$', roh, flags=re.M | re.I) or [None, ''])[1].strip()
regel = (re.search(r'^#\s*Regel:\s*(.+)$', roh, flags=re.M | re.I) or [None, ''])[1].strip()
text = re.sub(r'\|+', ' ', roh)
text = re.sub(r'^\s*(#.*|\[.*?\])\s*$', '', text, flags=re.M)      # Kommentare und Regie-Zeilen
text = re.sub(r'\[[^\]]*\]', ' ', text)
abschnitte = [a for a in re.split(r'\n\s*\n', text.strip()) if a.strip()]
flach = re.sub(r'\s+', ' ', text).strip()
saetze = [s.strip() for s in re.split(r'(?<=[.!?])\s+', flach) if re.search(r'\w', s)]
w = lambda s: re.findall(r"[A-Za-zÄÖÜäöüß0-9€%,.-]*[A-Za-zÄÖÜäöüß0-9€%]", s)
woerter = w(flach); n = len(woerter); laengen = [len(w(s)) for s in saetze]
klein = [x.lower().strip('.,') for x in woerter]
ZAHL = r'\d|null|ein(?:e|en)? (?:prozent|cent|euro)|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig|hundert|tausend|million|milliard|billion'
ZAHLWORT = r'^(zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|.*(zehn|zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig|hundert|tausend)|million\w*|milliard\w*|billion\w*)$'
DU = {'du', 'dir', 'dich', 'dein', 'deine', 'deinem', 'deinen', 'deiner', 'deins'}
JARGON = ['marge', 'quartal', 'liquidität', 'rendite', 'volatil', 'thesaurier', 'portfolio', 'diversifi', 'emittent', 'basispunkt', 'bonität', 'spread', 'allokation', 'fazilität', 'nominal', 'inflationsbereinig', 'vorabpauschale', 'dividendenrendite', 'annuität']
FUELL = ['eigentlich', 'grundsätzlich', 'quasi', 'sozusagen', 'im grunde', 'letztendlich', 'tatsächlich', 'in der regel', 'gewissermaßen', 'des weiteren', 'darüber hinaus']
VERBOTEN = [r'in diesem video', r'heute zeige ich', r'wusstest du', r'hallo und', r'willkommen zu', r'bleib dran', r'das erfährst du', r'es ist wichtig zu', r'zusammenfassend', r'die antwort wird dich']
DREHUNG = r'\b(aber|nur:|doch|trotzdem|dafür|deshalb|also|denn|statt|und danach|das problem)\b'  # „Jetzt kommt der Haken“ zählt nicht: Formel, siehe skript_woche.py
muss, rat = [], []
ok = lambda b, t, ziel: ziel.append(('✓' if b else '✗', t))

hook = ' '.join(saetze[:2]).lower()
ok(8 <= len(w(faden)) <= 35, f'Faden-Satz oben im Skript (# Faden: Frage und Antwort in einem Satz) ({len(w(faden))} Wörter)', muss)
# Präzise und direkt (06.12.2026): Thema wird gesagt, nicht nur gezeigt
tw = [x.lower() for x in re.findall(r'[A-Za-zÄÖÜäöüß]{4,}', thema) if not x.startswith('(')]
nennt = lambda s: any(t[:max(5, len(t) - 2)] in s.lower() for t in tw)
ok(bool(tw) and nennt(' '.join(saetze[:3])), f'Thema genannt: „{thema or "# Thema: fehlt"}“ fällt in den ersten 3 Sätzen', muss)
ok(bool(tw) and sum(nennt(s) for s in saetze) >= 2, f'Thema mindestens 2× gesagt ({sum(nennt(s) for s in saetze) if tw else 0}×)', muss)
rw = {x.lower()[:5] for x in re.findall(r'[A-Za-zÄÖÜäöüß]{5,}', regel)} - {'nicht', 'nach', 'immer', 'diese', 'deine', 'werde', 'wurde', 'haben', 'einem', 'einen', 'einer'}
gesagt = {x.lower()[:5] for x in re.findall(r'[A-Za-zÄÖÜäöüß]{5,}', flach)}
ok(len(rw) >= 4 and len(rw & gesagt) >= 0.75 * len(rw), f'Regel wörtlich gesagt: Wörter aus „# Regel:“ fallen in der Stimme ({len(rw & gesagt)}/{len(rw)}{"; fehlt: " + ", ".join(sorted(rw - gesagt)[:4]) if rw - gesagt else ""})', muss)
ok(laengen[0] <= 12, f'erster Satz höchstens 12 Wörter ({laengen[0]})', rat)
ok(bool(set(re.findall(r'\w+', hook)) & DU), 'Zuschauer steckt in den ersten zwei Sätzen (du/dein …) oder ein Mensch handelt', rat)
ok(bool(re.search(ZAHL, hook)) or '?' in hook, 'Hook hat eine Zahl oder eine Frage', rat)
ok(not any(re.search(v, flach.lower()) for v in VERBOTEN), 'keine Ankündigungs- oder Floskelsätze', muss)
ok(90 <= n <= 240, f'90–240 Wörter, also höchstens etwa 80 s ({n})', muss)  # seit 06.12.2026 bis 80 s (Arman)
ok(max(laengen) <= 22, f'kein Satz über 22 Wörter (längster {max(laengen)}: „{saetze[laengen.index(max(laengen))][:50]}…“)', muss)
ok(flach.count('?') >= 1, f'mindestens eine Frage ({flach.count("?")})', rat)
fremd = [j for j in JARGON if j in flach.lower()]
ok(not fremd, f'Fachwort sofort in Alltagswörtern erklärt? ({", ".join(fremd) or "keins gefunden"})', rat)
zahlen = sorted({x for x in klein if re.search(r'\d', x) or re.match(ZAHLWORT, x) or x == 'null'})
ok(len(zahlen) <= 8, f'höchstens 8 verschiedene Zahlen, alle aus der einen Kette ({len(zahlen)}: {", ".join(zahlen)})', muss)

ok(bool(tw) and nennt(saetze[0] + ' ' + (saetze[1] if len(saetze) > 1 else '')), 'Thema schon im Hook (Satz 1–2), wie bei allen Vorbildern', rat)
BILDWORT = r'\b(kette|glied|rente|elefant|heiligenschein|zauber|magie|falle)\b'
bw = re.findall(BILDWORT, flach.lower())
ok(len(bw) <= 2, f'kaum Bildsprache in der Stimme, Bilder zeigt das Bild ({len(bw)}: {", ".join(bw[:5])})', rat)
schnitt = n / len(saetze)
ok(8 <= schnitt <= 14, f'fließend: im Schnitt 8–14 Wörter pro Satz ({schnitt:.1f})', rat)
kurz = sum(1 for l in laengen if l <= 4)
ok(kurz <= 5, f'Kurzsätze bis 4 Wörter nur als Pointe, höchstens 5 ({kurz})', rat)
k3 = max((len(m) for m in re.findall(r'k+', ''.join('k' if l <= 4 else '.' for l in laengen))), default=0)
ok(k3 <= 2, f'nie 3 Kurzsätze hintereinander (längste Folge {k3})', rat)
ok(st.pstdev(laengen) >= 3, f'Satzlängen wechseln (Streuung {st.pstdev(laengen):.1f}, Ziel ≥ 3)', rat)
lauf = best = 1
for a, b in zip(laengen, laengen[1:]):
    lauf = lauf + 1 if abs(a - b) <= 1 else 1; best = max(best, lauf)
ok(best <= 4, f'höchstens 4 fast gleich lange Sätze hintereinander ({best})', rat)
anf = [w(s)[0].lower() for s in saetze]; dopp = sum(a == b for a, b in zip(anf, anf[1:]))
ok(dopp <= 1, f'Satzanfänge wechseln ({dopp}× gleich hintereinander)', rat)
du = sum(1 for x in klein if x in DU)
ok(du >= n / 40, f'Du-Ansprache etwa alle 40 Wörter ({du} bei {n})', rat)
dreh = len(re.findall(DREHUNG, flach.lower()))
ok(dreh >= 3, f'mindestens 3 Wendungen (aber, nur, deshalb, denn …) ({dreh})', rat)
zs = [s for s in saetze if sum(bool(re.search(r'\d|' + ZAHLWORT, x.lower())) for x in w(s)) >= 3]
ok(len(zs) <= 1, f'höchstens eine Zahl pro Satz ({len(zs)} überladen{": „" + zs[0][:45] + "…“" if zs else ""})', rat)
ung = [x for x in woerter if re.search(r'(ung|ungen|heit|keit|ierung|tion|tionen)$', x.lower())]
ok(len(ung) <= n * 0.035, f'wenig Hauptwort-Deutsch ({len(ung)}: {", ".join(ung[:5])})', rat)
pas = re.findall(r'\b(?:wird|werden|wurde|wurden|worden)\b[^.?!]{0,40}\b(?:ge\w+t|ge\w+en|\w+iert|er\w+t|ver\w+t)\b', flach.lower())
ok(len(pas) <= 1, f'kaum Passiv ({len(pas)})', rat)
lang = [x for x in woerter if len(x) >= 19 and not (tw and nennt(x)) and not re.match(ZAHLWORT, x.lower())]  # Thema-Wort und Jahreszahlen sind erlaubt
ok(not lang, f'keine Zungenbrecher ab 19 Buchstaben ({", ".join(lang) or "keine"})', rat)
fu = [f for f in FUELL if f in flach.lower()]
ok(not fu, f'keine Füllwörter ({", ".join(fu) or "keine"})', rat)
inhalt = lambda s: {re.sub(r'(en|er|es|e|n|s|st|t)$', '', x.lower().strip('.,')) for x in w(s) if len(x) > 4}
ende, start = inhalt(' '.join(saetze[-3:])), inhalt(' '.join(saetze[:5]))
ok(bool(ende & start), f'Schluss greift den Anfang auf ({", ".join(sorted(ende & start)) or "kein gemeinsames Wort"})', rat)
ok(4 <= len(abschnitte) <= 9, f'4–9 Sinnabschnitte, durch Leerzeilen getrennt ({len(abschnitte)})', rat)
# Roter Faden: Staffelstab zwischen Abschnitten und Faden-Wörter, die sich durchziehen
NICHT = {'deshalb', 'nicht', 'eine', 'einen', 'einem', 'einer', 'diese', 'dieser', 'immer', 'schon', 'wieder', 'deine', 'deinem', 'deinen', 'weißt', 'heute', 'damit', 'darum', 'warum', 'woher', 'wovon', 'genau', 'gibt', 'haben', 'werden', 'aber', 'denn', 'sondern'}
stamm = lambda s: {x for x in inhalt(s) if x not in NICHT and len(x) > 3}
BRUECKE = r'^(und|aber|nur|doch|denn|deshalb|also|genau|dafür|dann|das|dabei|darum|trotzdem|so|sonst|wenn|weil|jetzt|heißt|statt)\b'
ueb, gut = [], 0
for vor, nach in zip(abschnitte, abschnitte[1:]):
    if re.search(r'was hat es damit auf sich', vor.lower()): continue
    vs = [x for x in re.split(r'(?<=[.!?:])\s+', re.sub(r'\s+', ' ', vor).strip()) if x]
    a = re.sub(r'\s+', ' ', nach).strip()
    if re.search(BRUECKE, a.lower()) or (stamm(vs[-1]) & stamm(' '.join(a.split()[:12]))): gut += 1
    else: ueb.append(a[:28])
ges_ueb = gut + len(ueb)
ok(ges_ueb == 0 or gut / ges_ueb >= 0.75, f'Staffelstab: Abschnitte knüpfen an den vorigen an ({gut}/{ges_ueb}{"; fängt neu an: „" + ueb[0] + "…“" if ueb else ""})', rat)
fw = stamm(faden)
traeger = sum(1 for a in abschnitte if stamm(a) & fw)
ok(bool(fw) and traeger >= 0.6 * len(abschnitte), f'Faden zieht sich durch: Faden-Wörter in den Abschnitten ({traeger}/{len(abschnitte)})', rat)
bild = len(re.findall(r'\b(wie ein|wie eine|stell dir|als ob|als würde|wie bei)\b|\bwie [A-ZÄÖÜ]\w+', flach))
ok(bild <= 2, f'Vergleiche sparsam, nur zusätzlich zum klaren Satz ({bild}, höchstens 2)', rat)

print(f'Skript-Prüfung: {n} Wörter · {len(saetze)} Sätze · etwa {n / 185 * 60:.0f} s bei 185 Wörtern/Min mit Pausen\n\nMUSS'); [print(' ', z, t) for z, t in muss]
print('\nHINWEISE (Denkanstöße, dürfen mit Grund stehen bleiben)'); [print(' ', '✓' if z == '✓' else '⚠', t) for z, t in rat]
offen, denk = sum(z != '✓' for z, _ in muss), sum(z != '✓' for z, _ in rat)
print(f"\n{'✓ kein MUSS offen' if not offen else f'✗ {offen} MUSS offen'} · {denk} Hinweise. Das sagt nichts darüber, ob die Geschichte packt: Nur-hören-Test machen.")
sys.exit(1 if offen else 0)
