"""Skript-Prüfer für FinanzNeo (Short und Langvideo). Regeln: docs/FINANZNEO-SKRIPT-UND-STIMME.md
Aufruf: python3 scripts/kanal/skript_pruefen.py <script.txt> [--lang]   (Exit 1 nur bei ✗ unter MUSS)
Langvideo wird am Pfad youtube/ erkannt oder mit --lang gesetzt. Dort gelten keine Short-Längen und keine Zahlengrenze.
Seit Phase 04/09A: Satzlänge (ab 23, deutlicher über 30 Wörter) und Zahlen (ab 9, deutlicher über 12) sind nur Hinweise. Eigener Block für Voraussetzungen aus der Kernaussage.
Prüft nur Handwerk. Seit 22.12.2026 stoppt nur MUSS, und die Kernaussage (früher „Regel“) muss im Kopf stehen, aber nicht wortgleich gesprochen werden. Fragen, Wendewörter, Zahlen im Hook und Spiegelschluss werden nicht mehr verlangt: Das ist Dramaturgie, siehe docs/STORYTELLING.md. Ob die Idee stark ist und die Fakten stimmen, prüft der Mensch bzw. quellen.md.
Phase 21A (31.12.2026): Gemessen an 21 eigenen und 19 fremden Skripten sagt dieser Prüfer NICHTS über die Güte. Die Woche, die Arman nicht mochte, hatte höchstens einen Hinweis je Skript, freigegebene Texte bis zu vier. Deshalb folgt danach immer redaktion.mjs."""
import os, re, sys, statistics as st
sys.dont_write_bytecode = True  # kein __pycache__ im Repo
from voraussetzungen import pruefe_voraussetzungen

pfad = next(a for a in sys.argv[1:] if not a.startswith('--'))
# Der nächste Ordner nach oben entscheidet, wie in redaktion.mjs
LANG = '--lang' in sys.argv or ([x for x in os.path.abspath(pfad).split(os.sep) if x in ('youtube', 'reels')] or [''])[-1] == 'youtube'
roh = open(pfad, encoding='utf-8').read()
ALT = not re.search(r'^#\s*Kernaussage:', roh, flags=re.M | re.I)
faden = (re.search(r'^#\s*Faden:\s*(.+)$', roh, flags=re.M | re.I) or [None, ''])[1].strip()
thema = (re.search(r'^#\s*Thema:\s*(.+)$', roh, flags=re.M | re.I) or [None, ''])[1].strip()
regel = (re.search(r'^#\s*(?:Kernaussage|Regel):\s*(.+)$', roh, flags=re.M | re.I) or [None, ''])[1].strip()
text = re.sub(r'\|+', ' ', roh)
text = re.sub(r'^\s*(#.*|\[.*?\])\s*$', '', text, flags=re.M)      # Kommentare und Regie-Zeilen
text = re.sub(r'\[[^\]]*\]', ' ', text)
abschnitte = [a for a in re.split(r'\n\s*\n', text.strip()) if a.strip()]
flach = re.sub(r'\s+', ' ', text).strip()
saetze = [s.strip() for s in re.split(r'(?<=[.!?])\s+', flach) if re.search(r'\w', s)]
w = lambda s: re.findall(r"[A-Za-zÄÖÜäöüß0-9€%,.-]*[A-Za-zÄÖÜäöüß0-9€%]", s)
woerter = w(flach); n = len(woerter); laengen = [len(w(s)) for s in saetze]
klein = [x.lower().strip('.,') for x in woerter]
ZAHLWORT = r'^(zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|.*(zehn|zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig|hundert|tausend)|million\w*|milliard\w*|billion\w*)$'
DU = {'du', 'dir', 'dich', 'dein', 'deine', 'deinem', 'deinen', 'deiner', 'deins'}
JARGON = ['marge', 'quartal', 'liquidität', 'rendite', 'volatil', 'thesaurier', 'portfolio', 'diversifi', 'emittent', 'basispunkt', 'bonität', 'spread', 'allokation', 'fazilität', 'nominal', 'inflationsbereinig', 'vorabpauschale', 'dividendenrendite', 'annuität']
FUELL = ['eigentlich', 'grundsätzlich', 'quasi', 'sozusagen', 'im grunde', 'letztendlich', 'gewissermaßen', 'des weiteren', 'darüber hinaus']
LEERLAUF = [r'jetzt kommt der haken', r'was hat es damit auf sich', r'die antwort (liegt|heißt|lautet)', r'dafür gibt es eine (klare |einfache )?regel', r'klingt perfekt\?', r'abzocke\?', r'aber warum ist das so\?', r'das ist der (eigentliche|wahre) trick', r'und genau hier', r'doch dann kam alles anders', r'was viele nicht wissen']  # aus eigenen Skripten und typischen KI-Texten gesammelt
VERBOTEN = [r'in diesem video', r'heute zeige ich', r'wusstest du', r'hallo und', r'willkommen zu', r'bleib dran', r'das erfährst du', r'es ist wichtig zu', r'zusammenfassend', r'die antwort wird dich']
if not laengen: sys.exit('✗ script.txt enthält noch keinen gesprochenen Satz. Zeilen mit # werden nicht gesprochen')
muss, rat = [], []
ok = lambda b, t, ziel: ziel.append(('✓' if b else '✗', t))

ok(8 <= len(w(faden)) <= (60 if LANG else 35), f'Faden-Satz oben im Skript (# Faden: Frage und Antwort in einem Satz) ({len(w(faden))} Wörter)', muss)
# Präzise und direkt (06.12.2026): Thema wird gesagt, nicht nur gezeigt
# 21A: Umschreibungen mit Schrägstrich („Dispozins / Minus“) zählen, sonst erzwingt die Regel Lexikonsätze. Drei Buchstaben reichen für SAP, ETF, bar
tw = [x.lower() for x in re.findall(r'[A-Za-zÄÖÜäöüß]{3,}', thema) if x.lower() not in ('der', 'die', 'das', 'und', 'für', 'mit', 'von', 'vom', 'bei', 'dem', 'den', 'ein', 'eine', 'dein', 'deine')]
nennt = lambda s: any(t[:max(5, len(t) - 2)] in s.lower() for t in tw)
ok(bool(tw) and nennt(' '.join(saetze[:3])), f'Thema genannt: „{thema or "# Thema: fehlt"}“ fällt in den ersten 3 Sätzen', muss)
ok(bool(tw) and sum(nennt(s) for s in saetze) >= 2, f'Thema mindestens 2× gesagt ({sum(nennt(s) for s in saetze) if tw else 0}×)', muss)
rw = {x.lower()[:5] for x in re.findall(r'[A-Za-zÄÖÜäöüß]{5,}', regel)} - {'nicht', 'nach', 'immer', 'diese', 'deine', 'werde', 'wurde', 'haben', 'einem', 'einen', 'einer'}
gesagt = {x.lower()[:5] for x in re.findall(r'[A-Za-zÄÖÜäöüß]{5,}', flach)}
ok(len(rw) >= 4, f'Kernaussage im Kopf (# Kernaussage: wer, ab wann, wie viel, unter welcher Bedingung) ({len(rw)} Inhaltswörter)', muss)
# Bis 21A höchstens 12: Das trieb zu verschlüsselten Kurzsätzen. Fremde Shorts beginnen mit 5 bis 18 Wörtern
ok(laengen[0] <= 20, f'erster Satz in einem Atem sprechbar, bis etwa 20 Wörter ({laengen[0]})', rat)
# 21C: In zwei von sieben Shorts standen Datum und Umstände vor dem, was neugierig macht. „Ab Juli“ ist ausgenommen: Dort ist das Datum die Nachricht
umstand = re.match(r'(im|am|seit|vor|in den|in der|nach)\b', saetze[0].lower()) and re.search(r'januar|februar|märz|april|mai\b|juni|juli|august|september|oktober|november|dezember|\d{4}|neunzehnhundert|zweitausend|jahrhundert|jahren?\b', ' '.join(saetze[0].lower().split()[:7]))
ok(not umstand, 'erster Satz beginnt mit der Sache, nicht mit Datum und Umständen. Braucht man das Datum, um hinzuhören? Sonst passt es in den zweiten oder dritten Satz', rat)
# 21C, freiwillig: Wo fällt der Fund, den man weitererzählen würde? Nur ein Blick, keine Vorgabe
fund = (re.search(r'^#\s*Fund:\s*(.+)$', roh, flags=re.M | re.I) or [None, ''])[1].strip()
if fund and not fund.startswith('('):
    stf = {x.lower()[:5] for x in re.findall(r'[A-Za-zÄÖÜäöüß]{5,}', fund)}; da, wo = set(), None
    for i, s in enumerate(saetze):
        da |= {x.lower()[:5] for x in re.findall(r'[A-Za-zÄÖÜäöüß]{5,}', s)} & stf
        if len(da) >= 0.7 * len(stf): wo = i; break
    sek = sum(laengen[:wo + 1]) / 175 * 60 if wo is not None else 0
    ok(wo is not None and (wo <= 2 or LANG), f'Der Fund („{fund[:60]}“) ist ' + (f'nach Satz {wo + 1} heraus, etwa Sekunde {sek:.0f}. Muss man so lange warten, oder trägt der Anfang auch ohne ihn?' if wo is not None else 'mit diesen Wörtern nicht wiedergefunden. Steht er im Text?'), rat)
frage = re.match(r'[^?]+\?', faden)
if frage:
    fs = {x.lower()[:5] for x in re.findall(r'[A-Za-zÄÖÜäöüß]{4,}', frage[0])} - {'nicht', 'warum', 'woher', 'wohin', 'wovon', 'wofür', 'womit', 'eigen', 'diese', 'eine', 'einen', 'einem', 'einer', 'wenn', 'dass', 'wird', 'habe', 'haben', 'sind', 'kann'}
    vorn = {x.lower()[:5] for x in w(' '.join(saetze[:4]))}
    ok(not fs or len(fs & vorn) >= 0.5 * len(fs), f'Frage aus dem Faden ist am Anfang zu hören: „{frage[0].strip()}“ Steht sie nur im Kopf, kennt sie der Zuschauer nicht', rat)
ok(not any(re.search(v, flach.lower()) for v in VERBOTEN), 'keine Ankündigungs- oder Floskelsätze', muss)
# Seit Phase 21B richtet sich die Länge nach dem Thema. Stopp nur, wo es kein Short mehr ist: unter 40 Wörtern oder über 180 s
if not LANG:
    ok(40 <= n <= 520, f'Länge als Short möglich, 40 bis 520 Wörter ({n})', muss)
    ok(90 <= n <= 240, f'übliche Länge 90–240 Wörter, etwa 30 bis 80 s ({n}). Kürzer oder länger nur, wenn das Thema es trägt', rat)
laengster = f'längster {max(laengen)}: „{saetze[laengen.index(max(laengen))][:50]}…“'
ok(max(laengen) <= 22, f'Sätze ab 23 Wörtern laut lesen{", über 30 meist teilen" if max(laengen) > 30 else ""}: Kommt man ohne Stolpern durch? ({laengster})', rat)
fremd = [j for j in JARGON if j in flach.lower()]
ok(not fremd, f'Fachwort sofort in Alltagswörtern erklärt? ({", ".join(fremd) or "keins gefunden"})', rat)
EINHEIT = r'^(euro|cent|prozent\w*|mal|jahr\w*|monat\w*|woche\w*|tag\w*|stunde\w*|minute\w*|million\w*|milliarde\w*|komma|uhr|kilo\w*|liter)$'
zaehlt = lambda i: not re.match(r'^(zwei|drei|vier)$', klein[i]) or (i + 1 < len(klein) and re.match(EINHEIT, klein[i + 1]))  # „zwei Packungen“ belastet nicht wie „zwei Prozent“
zahlen = sorted({x for i, x in enumerate(klein) if (re.search(r'\d', x) or re.match(ZAHLWORT, x) or x == 'null') and zaehlt(i)})
if not LANG:
    ok(len(zahlen) <= 8, f'mehr als 8 Zahlen nur, wenn sie eine gemeinsame Rechnung bilden ({len(zahlen)}: {", ".join(zahlen)}){" – über 12, bitte kürzen oder begründen" if len(zahlen) > 12 else ""}', rat)

BILDWORT = r'\b(kette|glied|rente|elefant|heiligenschein|zauber|magie|falle)\b'
bw = re.findall(BILDWORT, flach.lower())
ok(len(bw) <= max(2, n / 150), f'kaum Bildsprache in der Stimme, Bilder zeigt das Bild ({len(bw)}: {", ".join(bw[:5])})', rat)
schnitt = n / len(saetze)
ok(8 <= schnitt <= 17, f'fließend: im Schnitt 8–17 Wörter pro Satz ({schnitt:.1f})', rat)
kurz = sum(1 for l in laengen if l <= 4)
ok(kurz <= max(5, 0.12 * len(saetze)), f'Kurzsätze bis 4 Wörter nur als Pointe ({kurz} von {len(saetze)})', rat)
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
du_anf = sum(a in DU for a in anf)
ok(du_anf <= 0.3 * len(saetze), f'nicht jeder Satz beginnt mit dem Zuschauer ({du_anf} von {len(saetze)} mit du/dein)', rat)
binde = sum(a.strip(',:') in {'aber', 'also', 'und', 'doch', 'denn', 'deshalb'} for a in anf)
ok(binde <= 0.3 * len(saetze), f'Übergänge aus dem Inhalt statt aus Bindewörtern ({binde} von {len(saetze)} Sätzen beginnen mit aber/also/und/doch/denn/deshalb)', rat)
gegen = len(re.findall(r'\bnicht\b[^.?!]{1,60}\bsondern\b', flach.lower()))
ok(gegen <= 1, f'höchstens ein „nicht …, sondern …“ ({gegen})', rat)
zs = [s for s in saetze if sum(bool(re.search(r'\d|' + ZAHLWORT, x.lower())) for x in w(s)) >= 3]
ok(len(zs) <= (1 if not LANG else 0.05 * len(saetze)), f'höchstens zwei Zahlen pro Satz ({len(zs)} überladen{": „" + zs[0][:45] + "…“" if zs else ""})', rat)
ung = [x for x in woerter if re.search(r'(ung|ungen|heit|keit|ierung|tion|tionen)$', x.lower())]
ok(len(ung) <= n * 0.035, f'wenig Hauptwort-Deutsch ({len(ung)}: {", ".join(ung[:5])})', rat)
pas = re.findall(r'\b(?:wird|werden|wurde|wurden|worden)\b[^.?!]{0,40}\b(?:ge\w+t|ge\w+en|\w+iert|er\w+t|ver\w+t)\b', flach.lower())
ok(len(pas) <= max(1, n / 200), f'kaum Passiv ({len(pas)})', rat)
lang = [x for x in woerter if len(x) >= 19 and not (tw and nennt(x)) and not re.match(ZAHLWORT, x.lower())]  # Thema-Wort und Jahreszahlen sind erlaubt
ok(not lang, f'keine Zungenbrecher ab 19 Buchstaben ({", ".join(lang) or "keine"})', rat)
fu = [f for f in FUELL if any(f in s.lower() and not (f == 'eigentlich' and s.endswith('?')) for s in saetze)]  # „Was passiert eigentlich mit …?“ ist normale Sprache
leer = [m for m in LEERLAUF if re.search(m, flach.lower())]
ok(not leer, f'kein Satz, der nur den nächsten ankündigt ({", ".join(re.sub(chr(92) + "W+", " ", m).strip() for m in leer) or "keiner"})', rat)
ok(not fu, f'keine Füllwörter ({", ".join(fu) or "keine"})', rat)
inhalt = lambda s: {re.sub(r'(en|er|es|e|n|s|st|t)$', '', x.lower().strip('.,')) for x in w(s) if len(x) > 4}
if not LANG: ok(4 <= len(abschnitte) <= 9, f'4–9 Sinnabschnitte, durch Leerzeilen getrennt ({len(abschnitte)})', rat)
# Roter Faden: Faden-Wörter, die sich durchziehen. Ob ein Übergang trägt, hört nur ein Mensch.
NICHT = {'deshalb', 'nicht', 'eine', 'einen', 'einem', 'einer', 'diese', 'dieser', 'immer', 'schon', 'wieder', 'deine', 'deinem', 'deinen', 'weißt', 'heute', 'damit', 'darum', 'warum', 'woher', 'wovon', 'genau', 'gibt', 'haben', 'werden', 'aber', 'denn', 'sondern'}
stamm = lambda s: {x for x in inhalt(s) if x not in NICHT and len(x) > 3}
fw = stamm(faden)
traeger = sum(1 for a in abschnitte if stamm(a) & fw)
ok(bool(fw) and traeger >= (0.3 if LANG else 0.6) * len(abschnitte), f'Faden zieht sich durch: Faden-Wörter in den Abschnitten ({traeger}/{len(abschnitte)})', rat)
bild = len(re.findall(r'\b(wie ein|wie eine|stell dir|als ob|als würde|wie bei)\b|\bwie [A-ZÄÖÜ]\w+', flach))
ok(bild <= max(2, n / 150), f'Vergleiche sparsam, nur zusätzlich zum klaren Satz ({bild})', rat)

TEMPO = 160 if LANG else 175  # wie in docs/FINANZNEO-SKRIPT-UND-STIMME.md und docs/LANGVIDEO-STIL.md
print(f"Skript-Prüfung ({'Langvideo' if LANG else 'Short'}{', ohne Kopf (altes Skript, bleibt unverändert)' if not (faden or thema or regel) else ', Kopf im alten Format' if ALT else ''}): {n} Wörter · {len(saetze)} Sätze · etwa {n / TEMPO * 60:.0f} s bei {TEMPO} Wörtern/Min\n\nMUSS"); [print(' ', z, t) for z, t in muss]
print('\nHINWEISE (Denkanstöße, dürfen mit Grund stehen bleiben)'); [print(' ', '✓' if z == '✓' else '⚠', t) for z, t in rat]
voraus = pruefe_voraussetzungen(regel, saetze)
if voraus:
    print('\nVORAUSSETZUNGEN (stehen in der Kernaussage; sinngemäß ist erlaubt, weglassen nicht)')
    for z, teil, grund in voraus: print(' ', z, f'„{teil}“ → {grund}')
fehlend = sum(z == '⚠' for z, _, _ in voraus)
if fehlend: print(f'  → {fehlend} Voraussetzung(en) nicht wiedergefunden. Im Text nachsehen: Glaubt der Zuschauer sonst etwas Falsches? Dann ergänzen.')
if regel: print('  Immer von Hand vergleichen: Ort, Person, Produkt, Zeitraum. Berlin statt Hamburg fällt hier nicht auf.')
offen, denk = sum(z != '✓' for z, _ in muss), sum(z != '✓' for z, _ in rat)
print(f"\n{'✓ kein MUSS offen' if not offen else f'✗ {offen} MUSS offen'} · {denk} Hinweise. Das ist keine Freigabe: Ob man es versteht und gern hört, zeigt erst das Gegenlesen (short.mjs probelesen, dann redaktion).")
sys.exit(1 if offen else 0)
