# FinanzNeo — Fahrplan Qualitätsoffensive

Fortschrittsliste der gemeinsamen Verbesserung (Start 22.12.2026). **Keine Regelquelle:** Was gilt, steht in `PRODUKTION.md` und den Quellen der Formate. Ergebnisse einer Phase werden dort eingearbeitet, hier steht nur, was wann und warum geändert wurde.

**Rollen:** ChatGPT leitet kreativ und prüft extern, Claude Code setzt um und prüft gegen, Arman entscheidet.
**Bis zum Abschluss aller Phasen:** keine Shorts, Langvideos, Renderläufe, Voiceovers, Flow-Bilder oder kostenpflichtigen Dienste. Die erste Testproduktion (Phase 21) braucht Armans ausdrückliche Freigabe.
**Status:** `OFFEN` → `IN ARBEIT` → `UMGESETZT – EXTERNE PRÜFUNG AUSSTEHEND` → `ABGENOMMEN` (nur nach Prüfung durch ChatGPT).

## Phase 01 — Repository und Regelbereinigung

**Status: ABGENOMMEN**

22.12.2026 · ChatGPT hat den Stand `5b767377` anhand des Dateivergleichs und ausgewählter Diffs, Regeln und Tests geprüft. Testlauf laut Claude, nicht unabhängig wiederholt. Kreative Wirkung offen. Wochenvielfalt als Hinweis behandeln. Die drei alten Bild-Timelines beschreiben das Altsystem.

**Festgestellte Probleme**
- Vier Produktionssysteme nebeneinander, mehrere Dateien nannten sich gleichzeitig höchste Quelle. Der als aktiv markierte Standard zeigte auf eine Bildwelt, deren Datei es nicht mehr gibt.
- Der Skript-Prüfer maß Form statt Wirkung: freigegebenes Vorbild 70 %, abgelehnte Woche 96–98 %. Drei von sieben selbst empfohlenen Hooks scheiterten an MUSS-Regeln.
- `short.mjs bau` legte in jeden Abschnitt dieselbe Münze vor dieselbe Nachtstadt, obwohl seit 21.12.2026 wechselnde Orte gelten.
- `reel:create` und `youtube:create` erzeugten ohne Warnung abgelöste Looks.
- Vier Prüfungen waren schon vorher rot (Compositions, Konsistenz, Reel-Regeln, Lint). Die CI läuft nur bei Pull Requests und `main`, deshalb fiel es nicht auf.

**Umgesetzte Lösungen**
- Eine Rangfolge und drei Regelarten (zwingend, Marke, kreativ) in `PRODUKTION.md`; `CLAUDE.md` von 417 auf rund 30 Zeilen gekürzt, die Technik des Altsystems unverändert in die Standards von `reels/` und `youtube/` verschoben.
- Formate-Register mit Prüfung: tote Verweise, fehlende Kennzeichnung, nicht eingeordnete Dokumente und eine zweite Rangfolge sind harte Fehler. Altdokumente tragen ein Banner.
- Alte Gerüste nur noch mit `--altsystem`.
- Neues Short-Gerüst ohne Beispielmotive: Ort und Zeit werden bewusst gewählt, pro Abschnitt steht die Frage nach der sichtbaren Veränderung.
- Skript-Prüfer ohne Prozent-Hürde; Hook-Form, „du“, Fragezeichen und Fachwort sind Hinweise. Szenenzahl ist kein Pflichtwert mehr. Der Wochenvergleich läuft bei `stimme` und `pruefen` automatisch mit.
- Die vier roten Prüfungen an der Ursache repariert.

**Betroffene Dateien:** `PRODUKTION.md`, `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `START-HIER.md`, `README.md`, `config/finanzneo-production-standard.json`, `scripts/validate-*.mjs` (3 geändert, 1 neu), `scripts/altsystem.mjs`, `scripts/kanal/` (`short.mjs`, `geruest.mjs`, `skript_pruefen.py`, `skript_woche.py`), aktive Shorts-Dokumente, Banner in Altdokumenten, drei neue Tests.

**Prüfergebnisse:** 180 von 180 Tests grün (vorher 170, zehn neue), Lint, Typecheck und alle 14 Validatoren grün, Remotion-Bundle gebaut. Gerüst mit einer Wegwerf-Kopie durchlaufen und typgeprüft. Nicht geprüft: kreative Wirkung, kein Video gerendert.

**Offene Fragen**
- Langvideo „schlicht“ hat weder Gerüst noch Schluss-Prüfung. Vorschlag: Phase 16 und 19.
- Welche der Wochen-Regeln (Ort, Tageszeit, Figur) soll Arman als fest behalten, welche als Ziel?
- Rund 30 alte offene Pull Requests und sieben Preview-Workflows an einem alten Branch: aufräumen nur mit Armans Freigabe.

**Commit:** `5d253209`, `0543bba6`, `f45d58c8` auf `improvement/finanzneo-quality-v4`

## Phase 02 — Kanalidentität und Positionierung

**Status: ABGENOMMEN**

22.12.2026 · Redaktionelle Prüfung durch ChatGPT zu `362eb379`. Positionierung als Arbeitsgrundlage empfohlen. Öffentlicher Slogan bleibt Armans Entscheidung. Blickwinkel und durchlaufender Betrag sind optional. Keine feste Servicequote. Nächster Schritt ist Phase 03 – Themenfindung und Recherche, ohne Produktion.

**Festgestellte Probleme**
- Der Kanal hatte einen Themenumfang, aber keinen Satz, wofür er steht. „Finanzen einfach erklärt“ passt auf jeden Finanzkanal.
- Einordnung der Skripte durch Claude: Von zehn freigegebenen Videos zeigen sechs klar die Sicht hinter dem Vorgang, drei teilweise, eines nicht („8 Änderungen“). In der Woche 21.–27.12., deren Skripte Arman nicht gefielen, ist es eines teilweise (Dispo), sechs erklären nur die Regel. Das ist ein Hinweis, kein Beweis: kleine Zahl, eigene Einordnung, und die Woche hatte zugleich das Schablonen-Problem.
- Short und Langvideo teilten keine festgehaltenen Merkmale.

**Umgesetzte Lösungen**
- `docs/CONTENT-SCOPE.md` Teil 1: Versprechen „Die andere Seite deines Geldes“, sechs Blicke, Zielgruppe, sechs Themenwelten mit 30 Ideen, Persönlichkeit, fünf gemeinsame Merkmale, Freiheiten, Grenzen. Das Versprechen ist bestätigt, der Rest als Vorschlag gekennzeichnet. Teil 2 (freier Themenumfang) unverändert.
- Verweise in `PRODUKTION.md`, `docs/SHORTS-ANLEITUNG.md`, `docs/LANGVIDEO-STIL.md`.

**Test an drei Themen**

| | Null-Prozent-Finanzierung | Alles wird Abo | Kostenlose Dienste |
|---|---|---|---|
| Blick | Gegenüber | Zeit | Rollentausch (Gegenüber) |
| Erzählform | Suche nach einem fehlenden Posten | zwei Lebensläufe desselben Produkts | du betreibst die App und musst sie am Leben halten |
| Bild | Kassenzettel, dessen Rückseite eine zweite Rechnung ist | gekauft bleibt stehen, gemietet füllt und leert sich | Kostenlinie steigt, Einnahmen müssen sie einholen |
| Schluss | Prüfblick auf den eigenen Vertrag | eigener Kipppunkt in Monaten | Verständnis, welche Einnahme zu welchem Dienst passt |

Der erste Entwurf zu „Kostenlose Dienste“ fragte wieder „Wer zahlt?“ und war damit dieselbe Geschichte wie Null Prozent. Er wurde verworfen, daraus entstand der Hinweis gegen die neue Schablone.

**Prüfergebnisse:** 180 von 180 Tests, Lint, Typecheck und alle 14 Validatoren grün; Dateiverweise geprüft. Nicht geprüft: ob Zuschauer das Versprechen verstehen oder mögen.

**Offene Fragen**
- Das Versprechen hat Arman am 22.12.2026 bestätigt („Ja, passt“). Offen sind Persönlichkeit, Themenwelten und gemeinsame Merkmale; sie gelten als Arbeitsgrundlage, bis Arman sie bestätigt.
- Das alte Langvideo-Gerüst schreibt noch „Zielgruppe: Finanzanfänger“ (`scripts/scaffold-finanzneo-youtube.mjs`, geschützt, nur Altsystem). Bewusst nicht geändert.

**Commit:** `54236650` auf `improvement/finanzneo-quality-v4`

## Phase 03 — Themenfindung und Recherche

**Status: ABGENOMMEN**

22.12.2026 · ChatGPT hat den Themenprozess zu `44d21b7a` geprüft. 30 Ideen, fünf Vorrecherchen. Keine Faktenfreigabe, Tests laut Claude. Nächster Schritt 07 – Belege je Kernaussage für beide Formate prüfen. T06 auf Fraport eingrenzen, T12 behalten. Offene lokale Nr. 20 beim späteren Zusammenführen zuordnen. Keine Produktion.

**Festgestellte Probleme**
- Es gab keinen Weg zum Thema, nur einen Absatz in der Shorts-Anleitung und drei lose Ideenlisten. Themen begannen meist bei einer neuen Regel, nicht bei einer Frage.
- Einordnung der 26 Registereinträge durch Claude: Regeln, Rechte und Staat 11, Bank und Kredit 7, Wirtschaft 3, Anlegen 3, Kaufen 2, **Firmen und Geschäftsmodelle 0**.
- Ob ein Thema ein Bild hat, wurde erst nach dem Skript gefragt.
- `short.mjs` suchte den Namen des Shorts in der ganzen Registerdatei. Mit einem Ideenvorrat in derselben Datei hätte die Prüfung fälschlich bestanden.

**Umgesetzte Lösungen**
- `THEMEN-REGISTER.md`: acht Fundwege, Themenprüfung in Worten, Bildprobe vor dem Skript, Formatwahl, Vorrecherche mit Kennzeichen, 30 neue Ideen, fünf Karten mit gelesenen Quellen. Die 30 Ideen aus Phase 02 sind als Kurzideen dorthin umgezogen.
- `docs/CONTENT-SCOPE.md`: Blick und durchlaufender Betrag sind nicht mehr als Pflicht formuliert, Servicestücke 20 bis 30 % als Orientierung ohne Quote.
- `scripts/kanal/themen.mjs`: Verteilung, Hinweis auf ähnliche Titel, Formprüfung. Bewertet keine Themen. Vier Tests. `short.mjs` prüft nur noch die Registertabelle und zeigt beim Anlegen ähnliche Titel.
- Verweise in `docs/SHORTS-ANLEITUNG.md` und `docs/LANGVIDEO-STIL.md`.

**Prüfergebnisse:** 184 von 184 Tests, Lint, Typecheck und alle 14 Einzelprüfungen grün. Alle 24 vorhandenen Shorts werden von der neuen Registerprüfung gleich beurteilt wie vorher.

**Offene Fragen und Risiken**
- Keine Zuschauerdaten. Ob die Ideen interessieren, ist eine redaktionelle Annahme.
- 25 der 30 Ideen sind nicht recherchiert.
- Der Titelvergleich findet nur gemeinsame Wörter, keine gleichen Gedanken.
- Zahlen von Fraport, Strommarkt und Fiskalerbschaften müssen vor einer Produktion neu geprüft werden.

**Commit:** `4e3dff50` auf `improvement/finanzneo-quality-v4`

## Phase 07 — Faktenprüfung und Quellen

**Status: ABGENOMMEN (07 und 07a)**

22.12.2026 · ChatGPT hat auf Stand `64cedc16` alle 24 Tests in `tests/fakten-vergleich.test.ts` und neun eigene Gegenproben mit Node 24 bestanden. Gesamtsuite laut Claude. Keine inhaltliche Quellen- oder Filmfreigabe. Nächster Schritt 05 – Storytelling für beide Formate anhand vorhandener Referenzen und kontrastierender Textskizzen, ohne Medienproduktion.

**07a, Korrektur nach dem Review `b716bf7b` (22.12.2026).** Beide gemeldeten Fehler und die Lücke im Zitatvergleich sind bestätigt und behoben:
- Das Vorzeichen ging schon beim Lesen verloren, `vergleiche()` rechnete zusätzlich mit Beträgen. Jetzt zählt es in Skript, Bild, Zitat, Rechnung und Posting-Texten.
- Die Gleichheitsprüfung lief vor „über“, „unter“ und „knapp“. Jetzt wird geprüft, ob alles, was der Beleg zulässt, auch die Aussage zulässt. Das ist nicht umkehrbar.
- Der Zitatvergleich in beide Richtungen ist entfernt.
- Die Sichtprüfung erfasst alle importierten Szenen, Bauteile, Daten und genannten Grafiken (`scripts/kanal/sichtstand.mjs`).
- Zusätzlich gefunden: Zähler zeigte gerundet etwas anderes als geprüft, Zahlenbereiche verloren ein Ende, Prozent von negativen Ausgangswerten, Monatslaufzeit mit Jahreszins, 2,55 galt als 2,5.
- Nachweis: `tests/fakten-vergleich.test.ts`, 23 Testgruppen, alle an der alten Version fehlgeschlagen. Dazu kam ein Test aus der Probe mit einem echten Short. Gesamt 234 von 234 Tests, Lint, Typecheck und alle 14 Einzelprüfungen grün, Urteil über 22 alte Shorts unverändert.

Vorgaben aus dem Review: Der wörtliche Regelsatz darf in Phase 05 gelockert werden. T06 bleibt bei Fraport. Die 42 % bei T14 nur als offenes, belegtes Rechenbeispiel, Zins und Gebühr getrennt. Keine Produktion.

**Festgestellte Probleme**
- `short.mjs pruefen` zählte nur Links und Tabellenzeilen. Falsche Zahl, falsches Jahr, falsche Quelle oder andere Zahl im Bild fielen nicht auf.
- Langvideos hatten gar keine Faktenprüfung, nur eine Textregel.
- Die Prüfung kam nach dem Rendern, also nach Stimme und Bild.
- Eigene Karten aus Phase 03 waren an vier Stellen ungenau: T21 (Vergütung fällt weg heißt nicht, dass abgeschaltet wird; kleine Anlagen erst mit Smart Meter), T06 (Segment „Ausland“ enthält Dienste in Frankfurt; „bereinigt“ nicht erklärt), T16 (Ausschlagen geht nur in einer Frist), T14 (Rechnung aufs Jahr fehlte, „keine Rolle“ war Verbandsaussage).

**Umgesetzte Lösungen**
- `docs/FAKTEN.md`: Belegform, zehn Aussagetypen, Quellenwahl, Fehler und Hinweise, Sichtprüfung, Grenzen. Eine zuständige Quelle reicht, keine pauschale Zwei-Quellen-Pflicht.
- `scripts/kanal/fakten.mjs` und `zahlen.mjs`: gleichen Belege mit Skript, großen Zahlen, Titeln und Posting-Texten ab, lesen deutsche Zahlen auch als Wort, rechnen nach. `--links` sucht die Zahl auf der verlinkten Seite.
- Eingebaut vor der Stimme (`stimme.py`, Shorts und Langvideos) und in `short.mjs skript` und `pruefen`. Langvideos: Aufruf im Ablauf von `docs/LANGVIDEO-STIL.md`.
- `recherche/`: Belege der fünf Favoriten im selben Format, `short.mjs neu … --idee T14` übernimmt sie.

**Prüfergebnisse:** 210 von 210 Tests (26 neu, darunter alle 13 Negativfälle mit künstlichen Daten), Lint, Typecheck und alle 14 Einzelprüfungen grün. Probe mit einem alten Short in einer Kopie: keine Fehlalarme bei harten Fehlern, dafür ein bisher unbemerkter Satz ohne Beleg. Alte Videos bleiben unverändert und werden weiter nach der alten Regel beurteilt.

**Offene Fragen und Risiken**
- Ein Fehler, der in Wert, Zitat und Skript gleich ist, bleibt unbemerkt. `geprüft` und die Sichtprüfung sind Selbstauskünfte des Agenten.
- Größenverhältnisse, Brüche in Worten, Datendateien und PDF-Inhalte sind Handarbeit.
- Bei Langvideos stoppt nur die Stimme automatisch, der letzte Lauf vor der Abgabe ist eine Regel im Ablauf.
- Das Format ist an künstlichen Daten und einem alten Short erprobt, noch nicht an einer neuen Produktion.

**Commit:** `ae8e65fd` auf `improvement/finanzneo-quality-v4`

## Phase 05 — Storytelling und Dramaturgie

**Status: ABGENOMMEN – redaktionelle Arbeitsgrundlage**

22.12.2026 · ChatGPT hat Werkstatt und ausgewählte Änderungen in `51d87285` geprüft. Tests laut Claude, keine Sichtung fertiger Filme. Arman findet die alten Videos grundsätzlich gut und will gezielt verbessern. Freigegebene Originale als gleichwertige Vergleichsvarianten erhalten. In Phase 06 am selben Thema Original, behutsame Änderung und neuen Ansatz vergleichen. Bei Gleichstand Original behalten. Fokus auf erste verständliche Bildhandlung und eingelöstes Versprechen. Keine Produktion.

22.12.2026 · Zu beurteilen sind die Texte: `docs/STORYTELLING-WERKSTATT-2026-12-22.md`, Teil 4 (15 Konzepte) und Teil 5 (vier Abschnitte in je drei neuen Fassungen).

**Festgestellte Probleme**
- Zuerst stand die Regel fest, dann wurde eine Geschichte darum gebaut. Bei den freigegebenen Shorts war zuerst die Lage da.
- Das eigene Regelwerk hat die Schablone vorgegeben: vier Bögen, Regelsatz wortgleich, Wendepunkte ansagen, Spiegelschluss.
- Bild, Schrift und Stimme sagen oft dasselbe, statt sich zu ergänzen.
- Langvideos sind meist nummerierte Listen. Das freigegebene Girokonto-Video vertagt in Kapitel 1 sein eigenes Versprechen.

**Umgesetzte Lösungen**
- `docs/STORYTELLING.md`: neun Erzählformen (aus 18 Vorschlägen zusammengelegt), Schlüsse für Shorts, sechs Baupläne für Langvideos, Spannung ohne Clickbait, Sprache und Bild planen. Auswahlhilfe, keine Pflicht.
- `docs/FINANZNEO-SKRIPT-UND-STIMME.md`, Teil 1 neu gefasst, überholte Vorgaben gelöscht. Teil 2 (Stimme) bis auf einen Halbsatz unverändert.
- `# Kernaussage:` ersetzt `# Regel:`. Sie muss im Kopf stehen und belegt sein, gesprochen wird frei. Alte Skripte bleiben gültig.
- `skript_pruefen.py` verlangt keine Frage, kein Wendewort, keine Zahl im Hook und keinen Spiegelschluss mehr. `skript_woche.py` stellt Anfänge und Schlüsse untereinander. `fakten.mjs` fragt nach, welcher Satz die Kernaussage sagt.

**Prüfergebnisse:** 237 von 237 Tests (3 neu), Lint, Typecheck und alle 14 Einzelprüfungen grün. Skript-Prüfer über 35 alte Skripte: 10 ohne MUSS-Fehler, vorher wie nachher. Das prüft nur die Technik, nicht die Qualität der Texte.

**Offene Fragen und Risiken**
- Kein Vorbild wurde mit Ton oder in Bewegung gesehen, nur Untertitel und Vorschaubilder.
- Zehn von 15 Konzeptanfängen haben denselben Takt aus drei Sätzen. „Du bist dran“ ist die wahrscheinlichste nächste Schablone.
- Sagt eine frei gesprochene Kernaussage eine Bedingung nicht mit, gibt es nur einen Hinweis. Das muss ein Mensch lesen.
- Ob die Texte besser wirken, kann erst Arman und später die Testproduktion zeigen.

**Commit:** siehe `git log` auf `improvement/finanzneo-quality-v4`

## Phase 06 — Hooks, Einstiege und Zuschauerbindung

**Status: ABGENOMMEN – redaktionelle Grundlage**

22.12.2026 · ChatGPT prüfte zu `a38fa1ae` die Einstiege und ausgewählte Änderungen. Keine Tests wiederholt, erster Frame und Wirkung noch offen. T21 Kraftwerk als Modellfall, Dispo C mit Zeitvergleich, Kanalfrage optional, Kapitelnummer beim Girokonto nur zeigen. Phase 04 – Skriptsystem mit Originalvergleich und Prüfung der Übergänge, Bedingungen und ersten Bildhandlung. Keine Medienproduktion.

22.12.2026 · Zu beurteilen sind die Texte in `docs/HOOK-WERKSTATT-2026-12-22.md`: sieben Vergleiche (Original, behutsam, Experiment) und 20 Hooks.

**Festgestellte Probleme**
- 15 von 20 fertigen Shorts zeigen im ersten Bild nur Titel und Hintergrund. Ursache war die Startzeit im Gerüst und das Hineinwachsen der Motive.
- „Aber was hat es damit auf sich?“ steht in 10 von 19 Shorts und wiederholt oft die schon gestellte Frage.
- In der Woche vom 21.12. kommt zuerst eine Auskunft, die Frage wird angehängt. Bei den freigegebenen Shorts steckt sie in der Lage.
- Das Girokonto-Langvideo verlässt den Brief nach dem Einstieg.

**Umgesetzte Lösungen**
- `docs/STORYTELLING.md`, „Der Einstieg“: fünf Fragen, Short und Langvideo getrennt, Ausstiegsstellen. Hilfe, keine Pflicht.
- `scripts/kanal/geruest.mjs`: Die erste Szene steht ab Bild 0 und fragt nach dem zentralen Gegenstand. Nur neue Shorts, `kern.tsx` unverändert.
- `scripts/kanal/skript_woche.py`: stellt Einstiege mit Blickwinkel, Frage und Wörtern je Satz untereinander. Nur Hinweise, lehnt nichts ab.
- `PRODUKTION.md`: Freigegebene Originale sind der Maßstab, Vergleich A/B/C.
- `docs/LANGVIDEO-STIL.md`: Kapitelnummern werden nur bei echten Listen gesprochen.
- Plan für spätere Zuschauerdaten in der Werkstatt, ohne Zielwerte.

**Ergebnis der Vergleiche:** Vier Originaltexte bleiben (Umtausch, Girokonto, Tanken, Girokonto-Langvideo). Behutsam gewinnt bei Geld abheben und knapp bei Pfand, das Experiment nur beim Dispo.

**Prüfergebnisse:** 239 von 239 Tests (2 neu), Lint, Typecheck und alle 14 Einzelprüfungen grün, Themenregister ohne Fehler. Das prüft die Technik, nicht die Qualität der Hooks.

**Offene Fragen und Risiken**
- Ton, Musik und Schnitt der Vorbilder wurden nicht geprüft. Vorschaubilder zeigen etwa ein Bild pro Sekunde.
- Kein neuer Text wurde gesprochen, keine Bildidee gebaut. Alle Aussagen über Bindung sind Vermutungen.
- Vergleiche und Urteile stammen von derselben Stelle. Arman und ChatGPT sollten unabhängig entscheiden.
- Bei fünf Themen sind einzelne Fakten offen, sie stehen je Hook unter „Grenze“.

**Commit:** siehe `git log` auf `improvement/finanzneo-quality-v4`

## Phase 04 — Skriptsystem

**Status: ABGENOMMEN – redaktioneller Ablauf, keine Produktionsfreigabe**

23.12.2026 · Review zu `add95935`. Isolierte Probe von voraussetzungen.py erkennt fehlende Bedingung, aber Berlin → Hamburg bei gleichem Satzbau bleibt im Modul grün. Vor Stimme Bedingungen inhaltlich vergleichen. 30 Wörter und 12 Zahlen als Warnungen empfohlen. L2 zuerst. Phase 09 startet mit kostenfreien lokalen Designvergleichen, keine Video- oder Tonproduktion.

22.12.2026 · Zu beurteilen sind die Texte in `docs/SKRIPT-WERKSTATT-2026-12-22.md`: 16 Textproben, acht Humorpaare, zwei Longform-Konzepte mit Übergängen und vier Vergleiche mit freigegebenen Videos.

**Festgestellte Probleme**
- Die Grenzen von 22 Wörtern und acht Zahlen trennen freigegebene und ungeliebte Skripte nicht.
- Der Prüfer belohnte zwei Gewohnheiten, die künstlich klingen: ein „du“ alle 40 Wörter und „Aber/Also“ am Abschnittsanfang.
- Eine verlorene Voraussetzung ging in einer Liste fehlender Wortstämme unter.
- Langvideo-Skripte wurden an Short-Längen gemessen, der Ablauf dafür nannte keine Skriptprüfung.
- Einstieg und Ablauf standen mehrfach, dazu ein überholter Messblock und der Hinweis auf das abgeschaffte `|`.

**Umgesetzte Lösungen**
- `docs/FINANZNEO-SKRIPT-UND-STIMME.md`, Teil 1 neu: acht Schritte, Methodenwahl, Erklärhilfen, Tonalität, Humor. Die Shorts-Anleitung und der Langvideo-Ablauf verweisen nur noch darauf.
- `scripts/kanal/skript_pruefen.py`: Stopp erst über 30 Wörtern und über 12 Zahlen, darunter Hinweise. Eigener Modus für Langvideos, alte Formate werden benannt, Tempo 175 bzw. 160 Wörter je Minute.
- `scripts/kanal/voraussetzungen.py` (neu): listet Bedingungen, Grenzen, Fristen und Zahlen der Kernaussage einzeln und zeigt, was im Text nicht wiederzufinden ist. Hinweis, kein Stopp.
- `scripts/kanal/skript_woche.py`: zwei weitere Formeln.

**Prüfergebnisse:** 246 von 246 Tests (7 neu), Lint, Typecheck und alle 14 Einzelprüfungen grün, Themenregister ohne Fehler. 35 alte Skripte laufen weiter durch den Prüfer, wie vorher 10 ohne MUSS-Fehler. Das prüft die Technik, nicht die Qualität der Texte.

**Offene Fragen und Risiken**
- Kein Text wurde gehört. Urteile stammen von derselben Stelle wie die Texte.
- Die Prüfung der Voraussetzungen vergleicht Wörter. Fehlt eine Bedingung schon in der Kernaussage, bleibt sie unsichtbar, und ein ✓ beweist nichts.
- Fakten vor einer Produktion: Neustartkosten eines Kraftwerks, FlowTex-Strafurteil, amtliche Quelle zum Dividendenabschlag, Verbraucherseite bei negativen Strompreisen.
- Nachtrag 23.12.2026: 30 Wörter und 12 Zahlen stoppen nicht mehr. Die Stimme spricht ganze Absätze, eine technische Grenze je Satz gibt es nicht. Der Handvergleich der Voraussetzungen (Berlin/Hamburg) steht jetzt im Ablauf und in der Ausgabe des Prüfers.

**Commit:** siehe `git log` auf `improvement/finanzneo-quality-v4`

## Phase 09 — Designsystem und Markenidentität

| Teil | Inhalt | Status |
|---|---|---|
| 09A | Bestandsaufnahme und Referenzanalyse | **ABGENOMMEN – Analyse, keine Stilfreigabe** |
| 09B | Designrichtungen ausarbeiten | **ABGENOMMEN – Entwürfe, keine Stilfreigabe** |
| 09C | kostenlose lokale Design- und kurze stumme Bewegungsproben | **GEPRÜFT – Nachschärfung vor Stilfreigabe erforderlich** |
| 09C2 | bisherige Mix-2D-Bildwelt gezielt ausbauen (Armans Richtungsentscheidung) | **ABGENOMMEN – V2 als kreative Grundlage für Shorts; Longform offen** (`docs/FINANZNEO-V2-PHASE-09C2.md`) |
| 09D | Flexible V2-Designidentität für Shorts; Longform separat vergleichen | **KREATIVES KONZEPT ABGENOMMEN – Longform-Nutzung und geschützte Änderungen nach Armans Freigabe** (`docs/FINANZNEO-DESIGNIDENTITAET-PHASE-09D.md`) |
| 09E | Umsetzung im Designsystem | **ABGENOMMEN – Integration mit dokumentierten Grenzen** (`docs/FINANZNEO-V2-INTEGRATION-PHASE-09E.md`) |

### 09A, 23.12.2026
Zu beurteilen ist `docs/DESIGN-REFERENZEN-PHASE-09A.md`. Am Designsystem wurde nichts geändert.

**Festgestellt**
- Die Shorts bewegen sich genug, wirken aber gleich: feste Bühne, Halbtotale, drei Textebenen, Austausch statt Verwandlung.
- Die stärksten Vorbilder führen einen Gegenstand durch das ganze Video.
- Die nötige Technik ist weitgehend installiert und kaum benutzt. Neue Programme sind nicht nötig.

**Review ChatGPT, 23.12.2026 (Stand `d33e50c6`)**
- Dokument und Skriptkorrektur stichprobenartig geprüft. Referenzvideos und 247 Tests nicht unabhängig vollständig wiederholt. Analyse abgenommen, Stilwahl bleibt offen.
- 09B: sechs Richtungen ausarbeiten und auf konkrete vergleichbare Szenen anwenden. Lebendes Diagramm und Leitgegenstand als mögliche Prinzipien über mehrere Welten verstehen; maximal zwei Welten, ein Leitgegenstand, feste Farben oder zwei Stilwechsel sind keine Pflicht. Alte Shorts und das Langvideo „schlicht“ als separate Ausgangsmaßstäbe erhalten.
- Vergleichsthemen für die erste Runde: Inflation und negative Strompreise. Zusätzlich zwei kurze Entwürfe für die Eignung bei Aktien/Dividende und Finanzskandal (nur belegte Sachverhalte). Bei der späteren Auswahl Short und Longform getrennt beurteilen.
- Eigene Fotos, gemeinfreie oder passend lizenzierte Bilder erlaubt. KI-Bilder bei nachgewiesenem Nutzen als Option in Phase 12, keine Generierung jetzt.
- Zusätzliche Referenzkandidaten: [Caitlin Cadieux, Vox/Netflix Money, Explained](https://www.caitcadieux.com/projects/vox-money-explained), [Rogier Klomp, Animating Economics](https://klomp.tv/animating-economics), [Mauricio Motion, Next Best Dollar](https://www.mauriciomotion.com/work/money-guide). Projektseiten gefunden, Bewegung und Ton noch nicht unabhängig beurteilt.
- 09B bleibt Planung ohne Produktion. Für 09C sind nach dem entsprechenden Auftrag einzelne kostenlose lokale Standbilder und kleine stumme 3–5-s-Bewegungsproben der aussichtsreichsten Varianten sinnvoll. Diese technischen Designproben sind keine Shorts, fertigen Videos, Sprachaufnahmen oder kostenpflichtigen Generierungen. Die allgemeine Produktionssperre bleibt bestehen.

**Offene Risiken**
- Referenzen nur in stummen Ausschnitten gesehen; Instagram, TikTok und Behance nicht untersucht.
- Standbilder in 09C können Verwandlungen nicht zeigen.
- Ob 3D hier gut genug aussieht, ist unbewiesen.

### 09B und 09C, 23.12.2026
Zu beurteilen sind die Bilder in `docs/DESIGN-RICHTUNGEN-PHASE-09BC.md`. Am Designsystem und an Produktionen wurde nichts geändert, ein Stil ist nicht entschieden.

**Umgesetzt**
- 16 Einzelbilder: je sechs zu Inflation und negativen Strompreisen, je zwei zu Dividende und FlowTex.
- Vier stumme Bewegungsproben (4,3 bis 5 s) und fünf Vergleichstafeln, darunter alt gegen neu.
- Entwurfscode getrennt in `sandbox/design-09bc/`, Originale auf der SSD.

**Vorläufiges Ergebnis**
- Tragfähig: Farbfeld, Modelltisch, Druckwerkstatt. Beleg ist ein Baustein. Hybrid und Freie Bühne überzeugen nicht als eigene Welt.
- Die alten Figuren bleiben bei Gefühl, Humor und Wiedererkennung überlegen.

**Offene Risiken**
- Untertitel, Logo und Bedienleisten sind nicht getestet, ebenso wenig die Wirkung am Handy.
- Drei Welten könnten wie drei Kanäle wirken.
- Die schmale Schrift der Entwürfe ist eine Systemschrift und braucht einen freien Ersatz.

### Review ChatGPT zu 09B/C, 23.12.2026 (Stand `4b690b56`)

Alle fünf Vergleichstafeln A, B, C1, C2 und D im Repository visuell geprüft. Die vier MP4s auf der SSD, Ton und Tests nicht unabhängig geprüft. Entwurfsphase 09B abgenommen, 09C noch keine Stilfreigabe.

- Druckwerkstatt (A2, FlowTex) hat die stärkste eigenständige redaktionelle Bildsprache; Raster, ausgeschnittene Bilder und Leerstellen tragen hier die Information. Gefahr: stets dieselben Papierkanten und Collage-Raster.
- Farbfeld (B5) erklärt den Entscheidungswechsel am besten, wirkt in A5 und Dividende aber noch wie eine Infografik/Folie. Als Daten- und Erklärungssprache sehr sinnvoll, als vorgeschriebener Grundlook noch nicht überzeugend.
- Modelltisch (A3, B3) bringt Raum und Material, ist teils noch Spielzeug-/Diorama-Optik. 3D nur, wenn Tiefe/Kamera/Mechanik die Erkenntnis tragen. P3 laut Bericht eher Mogelpackung; für Inflation muss der Stückpreis sichtbar steigen und das Budget konstant bleiben.
- Dividende: Aussage „Die Dividende kommt aus der Aktie selbst“ und geometrische Kuchenmetapher vor jeder weiteren Nutzung fachlich prüfen und korrigieren; Ausschüttung, modellhafter Kursabschlag am Ex-Tag und späterer Zahlungseingang trennen. Kleingedrucktes links auf Tafel D am Rand abgeschnitten. Bei Stromkosten sechs Stunden im Beispiel exakt Gleichstand, Abschalten erst darüber günstiger, nicht „ab“ sechs; Modellannahmen klar kenntlich machen.
- Alte Shorts haben starke Wiedererkennung und Figuren, die neuen Entwürfe füllen den Raum besser. Alte Langform ist als ruhiger Erklärmodus weiter nutzbar. Die Alt/Neu-Tafeln sind kein kontrollierter Vergleich (andere Aussagen und fehlende finale Untertitel bei Neu).
- Noch kein Farbfeld-Standard, keine feste Themen-Welt-Zuordnung, kein verpflichtender Figurenstil und keine festgelegte Anzahl von Welten. Gemeinsame Schrift, Hierarchie, Quellen- und Zahlenkonventionen, dezentes Branding und kohärente Regie testen; Farbsemantik nicht allein über Farbe vermitteln.

**Auftragsempfehlung 09C2:** maximal sechs produktionsnahe Standbilder (vier Short, zwei Long, inklusive altem Maßstab bzw. direktem Vergleich), zwei stumme 3–5-s-Proben nur wenn nötig. Gleiche Aussage im Vergleich, echte Caption/Quelle bzw. Modellhinweis/Logo und Plattform-UI-Simulation mit verkleinerter Handyansicht, freie Schrift samt Lizenz. Teste Druckwerkstatt und Modelltisch plus Farbfeld als Datenebene; alte Figuren optional dort, wo sie erklären. Einzelbilder/Kontaktbogen und tatsächliche Renderzeit dokumentieren, keine vollständigen Videos, keine TTS, keine Credits. 09D erst nach unabhängiger visueller Prüfung und Armans Entscheidung, bestehende Produktionen/Regeln nicht ändern. Kein Merge; Feature-Branch beibehalten.

### Armans Richtungsentscheidung, 23.12.2026 (nach Sichtung der Tafeln)

**Vorrang vor der vorherigen 09C2-Empfehlung:** Arman bevorzugt ausdrücklich die bisherige FinanzNeo-Bildwelt. Die sechs neuen Richtungen gefallen ihm als Ersatz nicht ausreichend. Sie haben interessante Einzelideen, sollen aber nicht als Grundstil weiterverfolgt werden. Die bisherige Mix-2D-Welt soll deutlich hochwertiger, vielfältiger und weniger monoton werden. Figuren/Gesichter sind möglich, aber keine Pflicht.

- Erhalte die erkennbare Zeichensprache, Persönlichkeit und Humor der freigegebenen Shorts; löse die feste Bühne, wiederkehrende Nachtstadt, immer gleiche Halbtotale, Gegenstände und Übergänge als Standard. Die alte Welt ist Ausgangspunkt, nicht unveränderliche Schablone.
- Mehr individuell gezeichnete Orte, Gegenstände, Hände, Figuren, Gesichtsausdrücke, Perspektiven, Lichtstimmungen, räumliche Ebenen, grafische Effekte, kreative Ein-/Ausgänge, Formverwandlungen, Bewegungsregie und sinnvolle Daten-/Dokumentanimationen. Nicht mehr Bewegung um ihrer selbst willen.
- Alle Finanzthemen abdecken; Orte, Handlung und Darstellung aus der konkreten Aussage auswählen, nicht aus einem festen Themen-Welt-Schema. 3D, Farbfeld, Druckwerkstatt und Belege als optionale Mittel in der bisherigen Sprache, sofern integriert und erklärungsstark.
- 09C2 neu: vorhandene freigegebene Szenen und ungenutzte Bausteine im Repo prüfen; zwei konkrete alte Short-Szenen mit gleicher Aussage als Vorher/Nachher verbessern, weitere unterschiedliche Themen und eine Longform-Übertragung getrennt testen (insgesamt maximal sechs neue Stills und zwei lokale stumme 3–5-s-Proben). Produktionsnahe Typografie, Quellen, Caption und Handy-Safe-Zones prüfen. Alte Longform „schlicht“ separat als Maßstab erhalten. Fachliche Korrekturpunkte aus früherem Review bleiben bestehen.
- Keine vollständige Produktion, keine TTS, keine Credits, kein Merge oder Umbau aktiver Produktionen. 09D/09E erst nach Sichtung und Entscheidung. Keine neuen Regeln allein wegen der Entwürfe.

### 09C2, 23.12.2026

Status: UMGESETZT – EXTERNE PRÜFUNG AUSSTEHEND. Zu beurteilen sind die Bilder in `docs/FINANZNEO-V2-PHASE-09C2.md`. Produktionen, `src/shorts/` und Stilregeln sind unverändert, nichts ist freigegeben.

- **Analyse:** sechs alte Shorts angesehen. Zeichenstil, Humor und Figuren tragen. Monoton sind Bühne, Kameraentfernung, Nachtgrün, drei Textebenen und die Ein- und Ausfahrt. Welten, Menschen und Bewegungsbausteine vom 21.12. stecken in keinem fertigen Short.
- **Gebaut:** zwei alte Szenen mit gleicher Aussage neu (Inflation, Geldautomat), drei neue Themen (Aktie, Wirecard, Pizza-Kalkulation), ein Langvideo-Bild (Bank im Querschnitt), zwei stumme Proben mit 4,6 s und 4,9 s.
- **Einschätzung:** Die alte Welt ist entwicklungsfähig genug. Das Langvideo-Bild ist das schwächste.
- **Offen:** unabhängiger Blick, ganzer Short in dieser Dichte, Langvideo gegen „schlicht“ bei gleicher Aussage, Korrekturen zu Dividende und Strom.

### Review 09C2 und Armans Urteil, 23.12.2026 (Stand `df9f7fb2`)

**Arman:** Diese Richtung ist deutlich besser und bisher seine bevorzugte. **ChatGPT:** V2 als kreative Grundlage der Shorts abgenommen, keine Freigabe sämtlicher Details, aktiver Produktion oder Longform. Die drei vom Nutzer gezeigten Tafeln und beide im Repo verfügbaren Bewegungs-Kontaktbögen visuell geprüft; die MP4s, Ton und 247 Tests nicht unabhängig geprüft.

- Der Supermarkt und die Regengasse lösen die alte leere Bühne auf; die Figur handelt statt nur neben einem Text zu stehen. Der Hochhausblick und die Pizza von oben zeigen echte visuelle Vielfalt bei wiedererkennbarer Illustration. Weiter so.
- Pizza: besonders gute Verbindung von Gegenstand und Daten. Beim Abziehen der Stücke, den wechselnden Untertiteln und dem Zähler muss die Zuordnung zeitlich eindeutig sein; Teilbeträge und Zwischensummen auch bei Zwischenframes nachvollziehbar darstellen. Modellrechnung, Rundung, Kostenannahmen und Umsatzsteuerbehandlung klar machen; Rest nicht als Nettogewinn ausgeben.
- Automat: laut Bildfolge Gebühr bereits vorher sichtbar, später hervorgehoben. Die Geste als Metapher für Gebühr ist verständlich; vor Produktion Datum/Quelle der Gebührenspanne sowie tatsächlichen Ablauf prüfen. Kein pauschales Versprechen aktueller Gebühren. Inflation: Preisindex und Bezugszeitpunkt zur Angabe 79 € angeben, Warenkorb und Einzelpreis klar als Modell.
- Wirecard-Tresor ist ein Sinnbild für fehlende Gelder auf Treuhandkonten, keine Darstellung eines tatsächlichen Tresorfunds. Vor Veröffentlichung Abschnitt und aktuelles Verfahren prüfen.
- Handy-Tafel ist simuliert. Quellen klein, einige Bildelemente nahe der rechten UI-Leiste; Smartphone-Ansicht und Quellenzugänglichkeit weiter verbessern. Nicht jede Szene braucht gleichzeitig Beschriftung, große Zahl und Untertitel.
- Longform-Bank ist noch zu sehr Kinderbuch/Übersichtstafel. Vergleich mit „schlicht“ bei exakt derselben Aussage und zwei bis drei zeitlich aufeinanderfolgenden Erklärzuständen; Longform selbst nicht freigegeben.

**Nächster Auftrag 09D:** kurze flexible Gestaltungsgrundlage statt einer neuen starren Style Bible. Armans ausdrückliches Ziel: eine eigene erweiterbare Welt für *alle* Finanzthemen, jede Szene nach Inhalt individuell. Keine Pflicht für Neon, Kontur, Gesichtsgrundform, Lichtart, Perspektive, Anzahl von Orten/Entfernungen oder bestimmte Animationen; Wiedererkennung und funktionale Lesbarkeit, Quellen, Lizenzierung und korrekte Darstellung sind wichtig. Alte harte Stilprüfungen identifizieren und Änderungen für 09E planen, nicht stillschweigend Produktionsschutz aufheben. Gleiche Aussage Longform als kontrollierter kostenloser Test (maximal drei neue 16:9-Stills und optional eine stumme 3–5-s-Probe). Keine vollständigen Videos, keine TTS, keine Credits, keine Änderung alter Produktionen, kein Merge. 09E erst nach Review. Danach Phase 08 mit einem inhaltsgetriebenen Bild-/Bewegungsplan statt festem Kamerawechsel- oder Szenenquotensystem.

### 09D, 23.12.2026

Status: UMGESETZT – EXTERNE PRÜFUNG AUSSTEHEND. Alles steht in `docs/FINANZNEO-DESIGNIDENTITAET-PHASE-09D.md`. Aktive Regeln, Prüfer, `src/` und Produktionen sind unverändert.

- **Identität:** kurze Grundlage ohne Pflichtmerkmale, technische Anforderungen und kreative Empfehlungen getrennt.
- **Alte Regeln:** Liste mit Vorschlag je Stelle, auch für harte Prüfungen in `short.mjs`, `geruest.mjs` und `welt_woche.py`.
- **Langvideo:** drei zusammenhängende Bilder mit echten Bundesbank-Zahlen, Vergleich mit „schlicht“ bei gleicher Aussage, eine stumme Probe von 5 s. Empfehlung: „schlicht“ behalten, V2-Szenen an den Verständnisstellen.
- **Plan für 09E:** vorhandene Bausteine erweitern, keine neue Sammlung, alte Shorts pixelgleich.
- **Offen:** Langvideo-Richtung, Fotos als Beleg, KI-Bilder, Freigabe für Zeilen in geschützten Dateien.

### Review ChatGPT zu 09D, 23.12.2026 (Stand `f2ae9a4e`)

Designidentität, Integrationsplan, vom Nutzer gezeigte Vergleichstafel und M1-Kontaktbogen geprüft. MP4, Bundesbank-Originaldaten und 247 Tests nicht unabhängig vollständig geprüft. Flexible Identität als Konzept abgenommen; Longform-V2 plus schlichte Erklärgrafiken empfohlen, Armans konkrete Entscheidung steht noch aus.

- L2 ist die stärkste neue Idee: Daten sind der Raum, nicht Dekoration. Die drei Bilder sind ein Fortschritt gegenüber dem Kinderbuch-Entwurf. L1 und L3 sind nützlich, keine Pflichtstile. Lichtstimmungen, Lesbarkeit und ruhige, klare Datenbilder flexibel einsetzen; nicht in jedem Video zwischen schlicht/V2 wechseln.
- Fachliches vor Produktion: Vergleich von Durchschnittszinsen unterschiedlicher Laufzeiten/Produkte klar als solcher beschriften, nicht als persönliche Vertragskonditionen oder Gewinnspanne. Headline „Von diesem Abstand lebt die Bank“ ist ohne sichtbare Einordnung zu stark: Zinsüberschuss und tatsächliche Marge nicht mit diesem ausgewählten Abstand gleichsetzen. L3 Nenner „operative Erträge“, gerundete Branchenaggregate und Zeitraum nennen; „64 € aus Zinsen“ als Zinsüberschuss präzisieren, Rest vor Steuern. Keine suggerierte direkte Ableitung aus L2. Quellen und Einschränkungen gehören lesbar zur Aussage; Originaltabelle und Serienmetadaten vor Produktion gegenprüfen.
- M1: Die Endzahl 3,7 ist im Kontaktbogen vorhanden, die Bewegungsfolge ist plausibel. Figur und Messlinie stehen nicht immer am selben x; visuell eindeutige Zuordnung zum selben Monatswert prüfen. Lesbare Kurvenlegende und Zeit-/Wertbezug auch während der Fahrt erhalten. Aus Kontaktbogen kein Urteil über tatsächliche Bewegungsflüssigkeit.
- 09E empfohlen in kleinen überprüfbaren Commits. Vor Beginn baseline aus demselben Renderumfeld und Schutzstatus erfassen. Pixelgleiche Alt-Frames aus mindestens drei repräsentativen Shorts nachweisen (mehrere Zeitpunkte); bei echter Nichtdeterministik Abweichungen offen ausweisen statt Toleranzen willkürlich zu erhöhen. Alte Longform-Layouts und Altsystem unverändert halten.
- Technische Qualitäts-/Fakten-/Quellen-/Rechte-/Readiness-/Schreibschutzprüfungen nicht abschwächen. Kreative Helfer optional; kein hartes Pflichtlayout, keine Pflichtmotive/Quoten. Quellen auch für freie Szenen maschinenprüfbar und einer Aussage zugeordnet; Foto-/Cliprechte bei Zulassung als zwingender Nachweis, nicht als bloßer Hinweis. Tests für freie Szenen sowie gezielt fehlerhafte Quellen, Rechte, Formate, Platzhalter und Altbestand.
- Vor Änderungen an geschützten Regeln, Validatoren, Scaffoldern und Tests die begrenzte ausdrückliche Nutzerfreigabe einholen; `AGENTS.md`/`CLAUDE.md` nur betroffene Stil-/Routingzeilen, niemals die Schutzregeln. Fotos/Archivmaterial (nur rechtlich nutzbar und belegt) als Option empfohlen; bis Nutzerentscheidung bisherige Einschränkungen beibehalten. KI-Bilder als Option erst bei späterem Bedarf (Phase 12); keine Generation jetzt.
- Kein vollständiges Video, keine TTS, keine Credits, kein Merge. Erforderliche lokale technische Vorschauen in Sandbox; keine neuen fertigen Szenen in der Bibliothek. 09E-Review vor Phase 08.

### 09E, 23.12.2026

Status: UMGESETZT – EXTERNE PRÜFUNG AUSSTEHEND. Bericht mit allen Regeländerungen und Gründen: `docs/FINANZNEO-V2-INTEGRATION-PHASE-09E.md`.

- **Entscheidungen Arman:** V2 ist Grundlage für Shorts und wird für Langvideos weiterentwickelt, „schlicht“ und das klassische Mix 2D bleiben wählbar. Fotos und Archivbilder mit Mehrwert und Rechtenachweis, KI-Bilder erst Phase 12.
- **Werkzeuge:** `src/v2/` (Flächen und Licht, Gesichter, Hände, Körper, Räume, Daten als Form), Übersicht `docs/V2-WERKZEUGE.md`. Keine neuen Pakete, keine fertigen Szenen.
- **Prüfer:** freies Gerüst als Standard. Gestaltung ist Hinweis. Quellen je Aussage, Medienrechte, Lesbarkeit und Platzhalter sind Fehler, mit Gegenproben.
- **Altbestand:** 28 von 28 Bildern pixelgleich (`scripts/kanal/altbestand.mjs`).
- **Offen:** Hände und Drehung des Kopfes, Gerüst und Schluss-Tor für Langvideos, Ertragslage am Original prüfen, ganzer V2-Short ungemessen.

### Review ChatGPT zu 09E, 23.12.2026 (Stand `03e97fc3`)

V2-Werkzeuge und freie Gestaltung grundsätzlich abgenommen. Bildvergleich auf Nutzer-Screenshot und Kontaktbögen K1/K4: deutlich mehr Spielraum; Werkzeugproben sind keine fertigen Szenen. Pixelgleichheit 28/28 und 295 Tests laut Claude, nicht unabhängig wiederholt. Drei Longform-Stellen nicht prüfbar. Kein kompletter V2-Produktionsnachweis.

**09E1 – gezielte, unabhängig nachgestellte Fehler, vor Phase 08:**
- `medien.mjs`: `pruefeMedien({dateien:['beleg-fremdfoto.jpg']})` gibt keine Fehler aus, nur Hinweis. Beleg-Dateinamen dürfen Rechte-/Herkunftsnachweis nicht ersetzen. Zwei verschiedene Pfade mit demselben Basename (`a/foto.jpg`, `b/foto.jpg`) werden aktuell mit einem einzigen Eintrag akzeptiert. Beide Gegenproben mit unverändertem Modul lokal in Node nachgestellt. Reale Asset-Identität/Pfade (ggf. Hash) sowie Beleg-Zuordnung eindeutig prüfen, bestehende Altproduktionen nicht rückwirkend umschreiben. Keine Lizenzfreigabe allein aus einem Dateinamen.
- `szenen.mjs`: Eine statische Quelle mit `links={5000}` passiert die Prüfung; ebenso Untertitel und korrekt zugeordnete Quelle ausschließlich in einem `false && ...`-Zweig. Beide Fälle mit unveränderten Modulen lokal nachgestellt. Codeprüfung darf nicht als Nachweis sichtbarer Ausgabe gelten. Eindeutige statische Fehler abfangen, reale Captions/Quellen, zeitliche Zuordnung, Kontrast, App-Flächen, Überdeckungen und berechnete Layouts per verpflichtendem Sichtreview des gerenderten Stands absichern; keine universelle JSX-Regex-„KI-Bildprüfung“ bauen. Auch keine leere Wortliste als echten Untertitel ausgeben.
- `docs/LANGVIDEO-STIL.md` erzwingt „Eine Form trägt das ganze Video“ entgegen Armans Wunsch nach freien Kombinationen und Review 09D. Stilwechsel weder Pflicht noch Verbot, nach Aussage und Kohärenz entscheiden. Widerspruch in `START-HIER.md` mit begrenzter ausdrücklicher Nutzerfreigabe beheben; Schreibschutz unverändert. Weitere unnötige Pflichtregeln (z. B. Emoji-Fehler im Bildcode) auf sachlichen Grund prüfen, nicht pauschal neue Verbote.
- 09E1 als kleiner Korrekturcommit mit Regressionen für bestätigte Fälle und positive freie Fälle, alte Render-/Validator-Ergebnisse erhalten. Keine Änderung fertiger Produktionen, kein Merge, keine TTS/Credits. Geschützte Änderungen nur mit ausdrücklicher begrenzter Freigabe.
- Phase 08 danach: an einem Short und einem Longform-Konzept zeigen, wie aus Skript/Quelle eine zusammenhängende Bild- und Bewegungsregie wird. Drei Welten je Thema und eine figurenlose Variante sind optionale Ideen, keine Quoten. Kein weiterer allgemeiner Bausteinkatalog; vorhandene Werkzeuge als Mittel nutzen. Langvideo-Gerüst/Schlussprüfung als offenen Punkt für 16/19 führen.

### 09E1, 23.12.2026

Status: UMGESETZT – EXTERNE PRÜFUNG AUSSTEHEND. Alle gemeldeten Fälle wurden zuerst mit unverändertem Code nachgestellt, dann als Test festgehalten, dann behoben.

| Fall | Vorher | Jetzt |
|---|---|---|
| `beleg-fremdfoto.jpg` ohne Nachweis | akzeptiert | Fehler. Ausschnitte brauchen einen Eintrag mit Quelle (`Q1`), passender Fundstelle und geprüfter Aussage |
| `a/foto.jpg` und `b/foto.jpg`, ein Eintrag | akzeptiert | Fehler. Ein Medium ist sein Pfad, nicht sein Name |
| Quelle mit `links={5000}` | akzeptiert | Fehler, auch bei zu schmalem Kasten, durchsichtiger Farbe, stehender Zeit, nach dem Filmende |
| Quelle und Untertitel hinter `false && …` | akzeptiert | Fehler, auch über Konstanten, `? :`, `if`, `display: none` und nie benutzte Szenen |
| leere Wortliste als Untertitel | akzeptiert | Fehler |

- **Sichtprüfung am Film (Pflicht für neue Shorts und Langvideos):** Je Aussage steht in `quellen.md`, wann ihre Quelle zu sehen ist (`Im Bild`). `fakten.mjs --sicht` holt die Bilder aus der fertigen MP4, `--gesehen` bestätigt genau diese MP4 und diese Zeiten. Neuer Render, geänderter Code oder geänderte Zeit: neu ansehen. Ablauf in `docs/FAKTEN.md`. Weit entfernte Quelle und Aussage geben einen Hinweis.
- **Kreativ:** Darstellungsformen dürfen in Shorts und Langvideos wechseln, ohne Pflicht und ohne Verbot (`docs/LANGVIDEO-STIL.md`, `START-HIER.md`, Agentenregel). Emojis sind Geschmack und deshalb nur noch ein Hinweis. Drei Welten je Thema und eine Fassung ohne Figur sind keine Vorgabe.
- **Altbestand:** `src/` ist unverändert, ältere Produktionen behalten ihre alten Prüfregeln. Pixelvergleich: 27 von 28 Bildern sofort gleich, eines (ETF-Short, Bild 1078) schwankt beim Rendern zwischen zwei Varianten, bei nachweislich unverändertem Bildcode. In 35 Läufen kam viermal die abweichende Variante. Gegenprobe: Ein einzelner veränderter Bildpunkt wird weiter als Fehler gemeldet. `altbestand.mjs` rendert ein abweichendes Bild jetzt bis zu fünfmal neu, zählt nur exakte Gleichheit und meldet jede Schwankung. Die Ursache im Renderer ist nicht geklärt.
- **Grenzen:** Kontrast, Überdeckung und berechnete Lagen erkennt nur, wer hinsieht. Das Werkzeug weiß nicht, ob jemand wirklich hingesehen hat und ob ein Rechte-Eintrag wahr ist. Der Ablauf am Film lief bisher nur mit einem künstlichen Testbild, noch nicht mit einem echten V2-Short.
- **Offen für 16/19:** Gerüst und gesammelte Schlussprüfung für Langvideos.

### Review ChatGPT zu 09E1, 23.12.2026 (Stand `45bc68c3`)

**09E/09E1 abgenommen für Weiterarbeit an Phase 08, keine Produktionsfreigabe.** GitHub-Compare gegen `03e97fc3`: nur Regeln, Prüfer, Tests und Dokumentation; kein Bildcode/Produktionsasset verändert. Die beiden früheren Medien-Gegenproben mit aktuellem Originalmodul in Node wiederholt: fehlender Nachweis bei `beleg-fremdfoto.jpg` und mehrdeutiger Dateiname werden jetzt abgewiesen, eindeutiger Nachweis akzeptiert. Mit Original-`film.mjs` bestätigt: Änderung des Filmhashes oder der Quellenzeiten ändert die Filmmarke. Bildcode-Korrekturen gelesen (AST statt Tag-Regex), nicht lokal ausgeführt, da TypeScript-Abhängigkeit fehlt. 324 Tests und 28 Renderbilder nicht unabhängig vollständig wiederholt.

- Langvideo-Stil und `START-HIER.md` korrigiert: Darstellungsformen frei kombinierbar.
- Renderwiederholung ist Diagnose, kein Beweis, dass jede Abweichung rendererbedingt ist. Ersten abweichenden Stand/Wiederholungen für spätere QA erhalten; bei künftig geänderter Bildlogik nicht automatisch anhand eines passenden Wiederholungsrenders abnehmen. Ursache der Schwankung bleibt offen.
- Sichtprüfung am echten V2-Film, Quellen-/Rechtewahrheit und vollständige Longform-Schlussprüfung offen. Zu Phase 19 auch prüfen, ob eine Änderung des Inhalts von `quellen.md` (nicht nur der Zeiten) die Sichtfreigabe invalidieren sollte. Keine neue Korrekturschleife für diese bekannte Grenze jetzt.
- Phase 08 als nächstes: ein konkretes Short-Konzept und ein Longform-Konzept aus dem recherchierten Themen-/Skriptbestand auswählen; Quellenlücken offen markieren. Aus gesprochenen Sinnabschnitten eine zusammenhängende visuelle Handlung entwickeln (Aussage, Vorher/Nachher, sichtbare Mechanik, Schnitt/Kamera, Text/Beleg, geplante Tonereignisse, keine TTS). Für Longform Kapitelbogen plus eine vertiefte Beispielsequenz. Kleine, kostenlose Standbildfolgen mit bestehenden V2-Mitteln, kein vollständiger Film, keine Credits. Kein Zwang zu drei Welten, Figuren, Kamerawechseln, Anzahl von Szenen oder Effekten. Zeit-/Aufwandsabschätzung und Wiederholungsrisiken dokumentieren. Keine neuen großen Bibliotheken; konkrete fehlende Werkzeuge für 10/11/13/14 sammeln.

### 08, 23.12.2026
Zu beurteilen ist `docs/FINANZNEO-VISUELLE-REGIE-PHASE-08.md` mit zwei Standbildfolgen (`docs/bilder/phase-08/`, Code `sandbox/regie-08/`). Kein Video, keine Stimme, keine Credits, keine alte Produktion geändert.

- **Befund:** Die Shorts sind nicht zu ruhig, sie verändern zu wenig. 16 von 16 haben denselben Bildaufbau und denselben Szenenwechsel, in keinem fährt eine Kamera. Von 237 großen Wort-Einblendungen werden 166 (70 %) auch gesprochen. Die Langvideos sind zu über 90 % weiße Fläche mit Schlagwort und Symbol.
- **Short-Konzept T16 „Das Erbe, das keiner will“:** Schlüsselbund mit Schuldenband wandert durch ein Familienfoto, acht Bilder. Vier Gesetzesbelege in `recherche/T16.md` ergänzt.
- **Langvideo-Konzept T21 „Warum schaltet keiner ab?“:** fünf Stationen eines Preises, Sequenz „Das Dach“ in sechs Bildern.
- **Offen:** Stummtest mit einem fremden Zuschauer, bundesweite Fachquelle zur Haftung des Staates, Neustartkosten, echter Preisverlauf, Aufwand einer ganzen Animation.

### Review ChatGPT zu 08, 23.12.2026 (Stand `fab1d108`)

**Regiekonzept abgenommen, keine Produktionsfreigabe.** Beide Standbildfolgen und die gesprochenen Entwürfe geprüft; GitHub-Compare gegen `0159522` bestätigt Änderungen nur in Sandbox, Dokumentation, Themenrecherche und Dokumentenregister. 324 Tests und Bewegungsmessungen laut Claude, nicht unabhängig wiederholt. Keine Audio-/Bewegungsprüfung am fertigen Film.

- **T16:** Familienfoto, Schlüssel, Schuldenband, Suche per Taschenlampe und Fisch als Rückbezug sind eine starke individuelle Idee. Die ähnlichen Einstellungen A2–A4 sind als sichtbare Erbfolge begründet, aber nur so lange halten wie nötig. Reihenfolge/Verwandtschaft nachvollziehbar darstellen, Band in A4 entwirren, A7 schrittweise auflösen, Arme und Hände verbessern. Quellen lesbar in die tatsächliche Szene einplanen, nicht erst beim Export. Fiskuserbschaft und Ausschlagung anhand BGB §§ 1936, 1942, 1944, 1953 geprüft: letzten Wohnsitz/gewöhnlichen Aufenthalt und Ausnahme Bund, fehlende weitere Erbberechtigte, konkreten Stammbaum und Fristbeginn beachten. Pauschales „Steuerzahler: Nein“ und automatische Begrenzung auf den Nachlass nicht freigeben, bis Haftungsmechanismus belastbar belegt und korrekt erklärt ist. Fisch als fiktiver Fall, kein zwingender Ausgang.
- **T21:** Echte Daten als Einstieg, Preis-/Stromsignal, zwei vergleichbare Dächer und ruhige Gegenüberstellung sind deutlich stärker als Folien. Das Kesselhaus zeigt bisher nur eine Haltung, noch keinen wirtschaftlichen Grund. § 51 EEG anhand amtlicher Norm geprüft: konkrete Anlage, Anwendbarkeit/Übergangsrecht, Vergütungsform und Eigenverbrauch/Netzbezug sauber unterscheiden. „Kein Geld“ nicht mit „kein Nutzen“ gleichsetzen. Echten Tagesverlauf, Neustartkosten und Verbraucher-/Speicherperspektive vor Produktionsfreigabe belegen. 573 Stunden und Quellenangaben nicht vollständig unabhängig nachgerechnet. Beispielpreise nicht als Messwerte zeigen; die gezeichnete Verbindung Dach/Kesselhaus darf keine physische oder vertragliche Kausalität behaupten.
- **Regie:** Veränderung statt beliebiger Bewegung; Texte, Wiederholung, Tempo und ruhige Einstellungen bewusst einsetzen. Keine Pflicht für einen wandernden Gegenstand, eine Kamerafahrt, ein rotes Band, identische Schlussbilder, Figuren oder eine bestimmte Anzahl Bilder. V2 ist flexible eigene Zeichen-/Animationssprache für alle Finanzthemen, keine neue feste Bühne. Beide Konzepte zeigen verwandte Handlungsform; Phase 18 untersucht das ebenso wie die bisherigen Standardmotive.
- **Nächster Auftrag Phase 18:** gezielter Vergleich mehrerer Wochen/Bestandsvideos und Workshop-Konzepte, Shorts und Langvideos getrennt mit gemeinsamem Blick auf Wiedererkennung. Wiederholung bei Hook, dramaturgischem Aufbau, Erklärmechanik, Leitobjekt, Perspektive, Komposition, Schnitt, Typografie, Ort, Farbe, Figur, Ton und Schluss anhand realer Beispiele prüfen. Bewusste Reihen/Wiedererkennung von unbeabsichtigter Schablone unterscheiden. Bestehende Wochenvergleiche nutzen/klein ergänzen, keine neuen Pflichtquoten, kreativen Sperren oder Qualitätspunktzahlen. Mehrere alternative Handlungsformen an unterschiedlichen Finanzthemen skizzieren; keine verpflichtende Variantenanzahl pro Video. Priorisierte Vorschläge für Phase 10 passend zu realem Bedarf, keine riesige Komponentenbibliothek. Keine vollständigen Videos, TTS, Credits, Merge oder Änderungen an bestehenden Produktionen. T16 als möglicher Pilot für Phase 21 vorgemerkt, Entscheidung bei Arman.

### 18, 23.12.2026
Zu beurteilen ist `docs/FINANZNEO-VIELFALT-PHASE-18.md`. Kein Video, keine Stimme, keine Credits, keine alte Produktion und keine geschützte Datei geändert.

- **Befund:** 18 von 19 Shorts teilen Bildaufbau und Szenenwechsel, 17 das Geräusch am Schnitt, 10 „Jetzt kommt der Haken“. 11 von 27 Registerthemen sind Regeln und Rechte, keines erklärt eine Firma. Das prägt die Dramaturgie mit.
- **Drohende V2-Schablonen:** wandernder Gegenstand, Haus im Querschnitt, ratloser Mann mit Krawatte, Zahl auf Zettel, trockener Nachsatz.
- **Alternativen:** zehn Skizzen an echten Themen, davon ein Langvideo. Ideen, keine Pflichtformate, Fakten überwiegend offen.
- **Werkzeuge:** `skript_woche.py` und `welt_woche.py` vergleichen über vier Wochen, finden Wortfolgen und Bildmittel selbst, lesen Langvideos und stoppen nie. Bildtafel mit `--bilder`.
- **Vorschlag für Phase 10, Reihenfolge:** Menge, Verbindung, dann lebende Rechnung und Zustandswechsel, danach Gewicht und ehrlicher Maßstab. Abnahmeprobe: zwei Szenen aus verschiedenen Themenfeldern, denen man das gemeinsame Werkzeug nicht ansieht. Kein Schmuck, keine fertigen Bilder.
- **Vorgemerkt aus dem Review zu 08:** Fakten T16 (Haftung, Ausnahme Bund, Fristbeginn) und T21 (Neustartkosten, Tagesverlauf, Speicher), dazu Arme und Hände, Band in A4, Bild A7. Vor jeder Produktion klären.
- **Offen:** Armans Urteil zu den Skizzen, Aufwand je Short, Zuschauerdaten.
- **Weiter in einem neuen Chat:** diesen Abschnitt und Abschnitt 6 des Berichts lesen. Phase 10 beginnt erst nach externer Prüfung und Auftrag.

### Review ChatGPT zu 18, 23.12.2026 (Stand `75785962`)

**Phase 18 abgenommen für Weiterarbeit an Phase 10.** Compare gegen `c537c9d0`: nur Dokumentation, konfiguriertes Dokumentenregister, Wochenvergleich/Short-Gerüst und Tests; keine bestehende Produktion verändert. Analyse und beide Bildtafeln anhand Nutzerscreenshots beurteilt, vollständige Zählungen und 326 Tests nicht unabhängig wiederholt. Mit unverändertem `skript_woche.py` lokal bestätigt: neue Wortfolge in drei Skripten über zwei Wochen wird gefunden. Werkzeuge sind heuristische Hinweise, keine Bedeutungs-/Qualitätsprüfung.

- Die zehn neuen Erzählideen sind als Möglichkeiten sinnvoll. Wiederverwendung technischer Werkzeuge, Zeichenstil, Figuren, Orte oder guter Motive erlaubt, wenn sie inhaltlich passen; keine Pflicht zu neuer Handlung oder neuem Ende je Video. Themenmix ausweiten (Unternehmen, Wirtschaft, Anlagen usw.), ohne Quote. Keine Zuschauerwirkungsbehauptung aus Bildtafeln. Münzwurf-Modell sauber als Zufallsmodell und Erwartungswert behandeln, keine Aussage über tatsächliche Fondsleistung aus dem Modell ableiten. Alle offenen Quellen vor Produktion klären.
- **Kleiner bestätigter Randfall:** Ein aktuelles Skript nur mit Kopfzeilen (z. B. frisch angelegter Entwurf) lässt `skript_woche.py` beim Schluss mit IndexError abbrechen, obwohl andere Skripte vorhanden sind. Mit originalem Modul lokal nachgestellt. Bei nächster Änderung kurz korrigieren: solche Entwürfe überspringen, verständlich melden, bei zu wenigen auswertbaren Skripten regulär als Hinweis enden, Regression mit leerem Entwurf und gültigen Skripten. Reale Eingabefehler dürfen weiterhin sichtbar sein. `short.mjs` stoppt deshalb nicht; kein eigener Korrekturzyklus nötig. `welt_woche.py` scannt nur direkt liegende TSX und statische Namen; getrennte/nestende Szenen und dynamische Props können fehlen. Diese Grenze benennen, keine komplexe Semantikanalyse bauen.
- **Phase 10:** Bestehenden V2-/Motion-Code erst inventarisieren, nützliche Primitive erweitern statt duplizieren. Priorität Menge/Verbindung, danach lebende Rechnung/Zustandswechsel. Gewicht und Maßstab nach Bedarf und nachgewiesener Qualität; kein Zwang alle sechs abzuhaken. Daten/logische Zustände getrennt von frei gestaltbarem Aussehen; Geldsummen, Anteile, Objekt-Identität, Richtung/Einheiten und Skala bleiben korrekt. Framebasierte deterministische Bewegung ohne Laufzeit-Zufall, stabile Zwischenzustände, negative/Null-/Grenzwerte und Layouts testen. Keine voreingestellte Welt, Figuren, Neon, Farbpalette oder Kamerabewegung, keine feste Grafik je Thema. Pro fertiggestelltem Werkzeug kleine Kontrollbildfolge, sinnvoll in zwei verschiedenen Themen/Szenen demonstrieren (Proben kombinierbar, keine vollständigen Videos). Mobile Lesbarkeit und Longform-Anwendbarkeit prüfen. Kleine Sandbox, keine aktiven Compositions/Altproduktionen ändern, keine TTS, Credits, neue Pakete ohne belegten Bedarf oder Merge. Weiter mit 11 nach Review. Figurenspiel in 11, komplexe Daten/Belege in 13, Schnitt/Kamera in 14 und Ton in 15 belassen. Phase 21 bleibt ausdrücklich freigabepflichtig.

### 10, 23.12.2026

Zu beurteilen ist `docs/FINANZNEO-MOTION-PHASE-10.md` mit den Tafeln in `docs/bilder/phase-10/`. Kein Video, keine Stimme, keine Credits, keine alte Produktion und keine geschützte Datei geändert.

- Vier Werkzeuge unter `src/v2/`: Menge, Verbindung, Lebende Rechnung, Zustandswechsel. Sie liefern Orte, Beträge und Zustände, kein Aussehen. Bedienung in `docs/V2-WERKZEUGE.md`.
- Sieben stumme Bildproben mit sieben Themen in sieben Welten, vier hochkant und drei quer, dazu ein technisches Prüfblatt.
- 20 neue Tests, darunter: kein Cent geht verloren, die Summe der Teile stimmt, jedes Ding behält seine Nummer, gleiche Zeit gibt das gleiche Bild.
- Der Fehler aus Phase 18 ist behoben: Leere Entwürfe werden im Wochenvergleich übersprungen und genannt.
- Verschoben: Stapeln, Kippen und Zusammendrücken. Keine Probe brauchte sie.

### Review ChatGPT zu 10, 23.12.2026 (Stand `8291c8e2`)

**Phase 10 technisch abgenommen für Weiterarbeit an Phase 11; keine Stil- oder Produktionsfreigabe für die sieben Proben.** GitHub-Compare gegen `74973512`: neue V2-Werkzeuge, Sandbox, Dokumentation, Tests und kleine Erweiterung an `Uebergang` (bisheriger Zweig ohne `randAussen` unverändert); keine fertigen Produktionen geändert. Code und Testfälle zu Menge, Verbindung, Rechnung und Wandel gelesen. Mit originalem `skript_woche.py` erneut lokal geprüft: leerer Entwurf plus zwei gültige Skripte → Entwurf gemeldet, Vergleich läuft, Exit 0. 347 Tests, Renderwiederholung und Bewegung nicht unabhängig wiederholt; Bilder anhand Nutzerscreenshots beurteilt.

- **Armans Klarstellung zur Bildidentität:** Die Phase-09C2-Welt ist nach wie vor die bevorzugte Grundlage für V2 (Supermarkt, Automat, Hochhaus, Tresor, Pizza), für Longform auch die weiterentwickelten 09D-Szenen. Die in Phase 10 gezeigten stark vereinfachten Hunde-, Haus- und Plakatlooks sind technische Proben, keine neuen Kanallooks. Keine weitere Stilfindung, kein Austausch der bestehenden V2-Zeichensprache. Unterschiedliche Orte, Perspektiven, Figuren, Gegenstände und Licht innerhalb der gemeinsamen visuellen Identität. Konkrete Darstellungsform weiterhin frei; schlichte/abstrakte Grafik darf gezielt ergänzen, nicht als neues Standarddesign. Keine zurückkehrende feste Bühne oder obligatorischer Look je Szene.
- Vier Werkzeuge bleiben gerade deshalb wertvoll, weil sie Bewegungs-/Rechenzustände vom Aussehen trennen. Die Werkzeuge mit den tatsächlich bevorzugten V2-Bildern nutzen. Vor Produktion: Zahlen in Bewegungsphasen eindeutig lesbar (Ziffernrollen teils kein gültiger Stand); bei Münzwurfmodell Erwartungen und einen Durchlauf trennen, nächste Runde/Simulation kann auch gleich enden, Zufall im Modell belegt nichts über tatsächliche Fondsleistung. Quellen/Beispielkennzeichnung wie bisher. Kontostände/Werttreue bei Verwendung prüfen; keine pauschale Behauptung, dass alle denkbaren Inputs abgedeckt sind.
- **Phase 11:** Individuelle Animation und Metapher anhand weniger Ausschnitte aus der bevorzugten V2-Welt; bestehende 09C2/08-Motive als optische Referenz, nicht zwingend jedes Video remake. Besonders Schlüsselübergabe aus T16 (Hand/Griff, Blick, Schulter, Schwerpunkt, Fußkontakt, Band), Geldautomat oder Pizza (Gegenstände sinnhaft handeln, Reaktion, Kontakt) sind geeignete Proben. Neue Bewegungsbausteine nur bei realem Bedarf. Zweite sachlich andere Anwendung, gern in 16:9, um Übertragbarkeit zu zeigen. Anfang/Mitte/Ende und Kontakt-/Übergabeframes zeigen, Lesbarkeit und Kontinuität prüfen. Optionaler Stummtest der Metapher mit unvoreingenommener Person, sonst als offen dokumentieren. Keine Pflicht für Figuren oder Emotion/realistische Physik in jeder Szene. Keine komplette Produktion/TTS/Credits, kein Merge. Phase 13 nach Prüfung; Kamera/Schnitt bleibt 14, Ton 15. T16/T21-Faktenlücken bleiben vor Produktion zu schließen.

## Phase 11: Figuren und Handlungen in der V2-Welt

**ABGENOMMEN – optionale technische Werkzeuge, keine Produktionsfreigabe.** (Review 24.12.2026). Bericht: `docs/FINANZNEO-FIGUREN-PHASE-11.md`, Bildfolgen: `docs/bilder/phase-11/`.

- Bildwelt aus 09C2 beibehalten, kein Stilwechsel. Verbessert sind Körper, Griff, Gewicht und Reaktion.
- Neu: `src/v2/leib.tsx` und `src/v2/spiel.ts`, 11 Tests. `Figur` und bestehende Produktionen unverändert, keine neuen Pakete.
- Drei stumme Proben: Schlüssel mit Schuldenband, Geldautomat, Ratenkauf (quer).
- Offen: Stummtest mit unbeteiligter Person, reichere Kleidung, Sitzen und Profil.

### Review ChatGPT zu Phase 11 (24.12.2026, Stand `9f9a60c9`)

- GitHub-Vergleich gegen `2872282d`: zwei Commits, neue Körper-/Zeitwerkzeuge, 11 Testfälle, Sandbox und Dokumentation; keine bestehenden Videos und kein alter Figurenbaustein geändert. Bericht, Werkzeugcode und Tests gelesen. 358 Tests laut Claude grün; nicht unabhängig ausgeführt. Bildfolgen nur anhand der verkleinerten Nutzerscreenshots beurteilt, keine Echtzeit- oder Stummtest-Abnahme.
- **Armans Klarstellung:** FinanzNeo bleibt in der bevorzugten, weiterentwickelten Bildwelt aus 09C2/09D. Figuren, Gesichter, vermenschlichte Objekte, Hände, Mimik, Neon-Grün und Kontur sind Ausdrucksmöglichkeiten, keine Pflichtelemente. Ein vollständiges Video darf ohne Figuren und Gesichter auskommen. Keine feste Bühne, keine Pflichtquote, keine Pflicht zu verschiedenen Stilen. Thema, Erzählung und Erklärwert bestimmen Ort, Gegenstände, Perspektive, Bewegung und Darstellung. Die Vielfalt betrifft die Inszenierung innerhalb der eigenen Bildsprache, nicht beliebige Stilwechsel.
- Körper-/Handwerkzeuge bei Bedarf einsetzen; keine weitere Figurenphase oder zusätzliche Figurenproben allein um der Technik willen. Vor Verwendung in einer echten Produktion: Beträge durchgehend lesbar halten, den Nein-Moment korrekt synchronisieren, Kleidung und Konturen bei Nahaufnahme prüfen. Bekannte Grenzen (Sitzen, Profil, Echtzeitwirkung) bleiben dokumentiert. Die Erbschafts-Faktenlücken bleiben offen.
- **Phase 13:** Datenvisualisierung und Dokumentanimation, vorhandene Werkzeuge zuerst nutzen. Echte Belege, Daten und verständliche Verwandlungen in der FinanzNeo-Welt; Figuren und Hände nur wenn hilfreich. Kurze lokale Proben in Hoch- und Querformat, keine vollständigen Videos, keine TTS/Credits. Achsen, Einheiten, Zeitraum, Bezugsgröße, Prozent vs. Prozentpunkte, Rundung, fehlende Werte und Zwischenstände prüfen; Zahlen und sichtbare Maße aus derselben Rechnung. Belegrechte, erkennbare Modellrechnungen, lesbare Quellen und App-Sicherheitsflächen erhalten. Keine neue Diagrammschablone oder weitere Stilwelt als Pflicht. Kamera/Schnitt bleibt 14, Ton 15. Nur Arbeitsbranch, kein Merge.

## Phase 13: Daten und Dokumente

Status: **ABGENOMMEN (Arman); technische Nachbesserungen laut Code-Review zu Phase 14 umgesetzt. Produktionsprüfungen offen.** Bericht: `docs/FINANZNEO-DATEN-PHASE-13.md`, Bildfolgen: `docs/bilder/phase-13/`.

- Bildwelt aus 09C2/09D beibehalten, keine Figuren in den Proben, keine neue Pflichtregel.
- Neu: `src/v2/daten.ts` und `src/v2/dokument.tsx`, 13 Tests. Bestehende Diagramme, Belege und Produktionen unverändert, keine neuen Pakete.
- Sechs stumme Proben: Aktie, Steuerfrist, Unternehmen, ETF, Inflation, Wirecard. Drei hoch, drei quer.
- Gefunden: Ein gespeicherter Nvidia-Kurs (07.12.2026) ist kein Schlusskurs. Details im Bericht.

### Review ChatGPT zu Phase 13 (24.12.2026, Stand `2e002a5a`)

- Arman findet die Proben insgesamt ziemlich gut. Der Kontrast zwischen der gestalteten Platinen-Szene und der bewusst schlichten Inflationsgrafik ist erwünscht: freie Inszenierung in der eigenen FinanzNeo-Bildsprache, nicht sechs Pflichtstile. Figuren bleiben optional.
- GitHub-Vergleich gegen `03d70476`: zwei Commits, zusätzliche Daten-/Dokumentwerkzeuge und Tests, Sandbox und Doku; keine alten Produktionen geändert. Bericht, Werkzeugcode, Tests und ausgewählte Szenen gelesen. 371 grüne Tests laut Claude, nicht unabhängig ausgeführt. Sichturteil anhand des geteilten Screenshots, keine Echtzeitabnahme aller sechs Clips.
- Kleine technische Nachbesserungen vor bzw. zu Beginn von 14: `veraenderung(100, 0).noetig` liefert bisher irreführend 0; bei Totalverlust ist kein endlicher prozentualer Anstieg definiert (explizit nicht berechenbar, Test und Verwendung prüfen). `index()` darf Datenlücken nicht verlieren; Basis-100-Vergleich verschiedener Währungen ist nur Vergleich der jeweiligen lokalen Kursentwicklung, keine währungsbereinigte Anlegerrendite. Bei der animierten Kurslinie ist `spitze` interpoliert, `stand` dagegen der letzte echte Messwert; Marker, Datum und beschrifteter Kurs dürfen keinen erfundenen Schlusskurs suggerieren. Für die Schlusskursmarkierung denselben Messpunkt nutzen oder die Animation klar unterscheiden. Zitatabgleich gegen übergebenen Text ist keine automatische Prüfung des Originals oder des Kontexts.
- Nvidia-Fund: Claude meldet einen abweichenden Schlusskurs am 07.12.2026. Vor nächster Produktion ORIGINALDATEN, Skript, Bildcode und fertige MP4 prüfen; ggf. separate Korrekturentscheidung von Arman einholen. Kein stilles Umschreiben alter freigegebener Videos, Daten oder Belege. Wirecard-Originalmitteilungen, Quellenrechte und mobile Lesbarkeit bleiben offen; keine Produktionsfreigabe.
- **Phase 14 – Schnitt, Übergänge, Kamera:** Vorhandene Kamera-/Übergangswerkzeuge und `zwischenlage` prüfen und gezielt ergänzen. Kurze lokale Ausschnitte in bevorzugter Welt: z. B. Zahlen/Chart als ruhige Einstellung, Dokumentdetail mit Ausschnittsfahrt, räumliche Szene mit Perspektivwechsel oder motiviertem Match Cut/hartem Schnitt. Bewegungsgrund ist Verständnis; keine Pflicht zu Kamera, Effekt, Figuren, Mindestzahl an Schnitten oder einheitlichem Übergang. Bildinhalt, Werte, Untertitel, Quellen, App-Sicherheitsflächen und räumliche Kontinuität über Einstellungsgrenzen prüfen. Wirklich in Echtzeit ansehen, soweit möglich; andernfalls offen benennen. Vorher/Nachher zeigen. Keine vollständige Produktion, TTS, Credits oder Merge. Nur Arbeitsbranch; Phase 15 nach Review.

## Phase 14: Schnitt, Übergänge und Kameraführung

Status: **ABGENOMMEN für Weiterarbeit – Arman gefällt die Richtung; kleine technische Nachbesserung und Produktionsprüfungen offen.** Bericht: `docs/FINANZNEO-KAMERA-PHASE-14.md`, Bildfolgen: `docs/bilder/phase-14/`.

- Neu: `src/v2/kamera.ts` (anhalten, durchfahren, Tiefe, folgen, harte Schnitte, Match Cut, Lesezeit). Vorhandene Werkzeuge unverändert.
- Sechs stumme Proben, drei hoch und drei quer, jede auch mit stehender Kamera zum Vergleich. Keine Pflicht zu Fahrt oder Effekt.
- Nachbesserungen aus dem Phase-13-Review erledigt und getestet.
- Nvidia-Fund geprüft: Aussage und genannte Zahlen des Shorts stimmen, nur der letzte Kurvenpunkt ohne Beschriftung liegt etwa 7 Pixel zu tief. Nichts geändert, Entscheidung liegt bei Arman.
- Offen: Echtzeit-Eindruck, Stummtest, Handytest, Cum-Ex-Urteil im Original. Phase 15 erst nach externer Prüfung.

### Review ChatGPT zu Phase 14 (24.12.2026, Stand `bd86b657`)

- Arman: „sieht gut aus“. GitHub-Compare gegen `ec95bb52` zeigt drei Commits, zusätzliche Kamera-Werkzeuge, Sandbox, Dokumentation und Tests sowie Korrekturen der V2-Datenwerkzeuge; keine Änderungen an alten Produktionen. Bericht, Kamera-Code und Tests sowie Phase-13-Korrekturen gelesen. 380 grüne Tests laut Claude, nicht unabhängig ausgeführt. Die Clips nicht selbst abgespielt.
- Phase-13-Korrekturen im Code und ihren Gegenproben bestätigt: Totalverlust, Index mit Lücken, lokaler Währungsbezug, Messpunkt statt interpoliertem Schlusskurs. Kein erneuter Ausbau nötig.
- Kleine Nachbesserung: `leseruhe` in `src/v2/kamera.ts` transformiert lediglich die linke obere Ecke und addiert ungedrehte Breite/Höhe. Bei Drehung kann die errechnete Box fälschlich innerhalb der App-Sicherheitsfläche liegen. Alle vier Ecken transformieren und Bewegung aller Ecken berücksichtigen; falsche Freigabe mit Test ausschließen oder Drehungen explizit als nicht automatisch prüfbar markieren. Beispiel: Bildmitte [50,50], Blick x=0,y=0,z=1,dreh=180, Text x=40,y=40,b=20,h=10; echte Ecke x=-10, berechnete Box bisher x=10…30. Lesedauer bleibt Hilfswert, keine automatische Sichtfreigabe.
- Nvidia: laut Bericht falscher unbeschrifteter Kurvenpunkt, obwohl Quellenzeile Schlusskurse verspricht. Nicht verharmlosen, nicht still ändern. Fehler als offen festhalten; bei Wiederverwendung oder Neu-Render zuerst Quelle, Daten und Bild korrigieren. Umgang mit bereits veröffentlichtem MP4 entscheidet Arman; keine Änderung ohne Freigabe. Cum-Ex-Original und andere offene Sach-/Rechtefragen vor Produktion prüfen.
- **Phase 15 – Stimme, Musik, Sounddesign:** Bestehende freigegebene Stimme und Audio-Bibliothek erhalten. Zuerst tatsächlich anhören bzw. verfügbare Dateien analysieren; Rechte und Nutzung, Lautheit, Sprachverständlichkeit, Pausen, Dynamik, Synchronisation und Wiederholungen prüfen. Klang darf Bildhandlungen unterstützen, muss aber nicht jeden Schnitt markieren. Musik, Effekte, Atmos und Stille je nach Inhalt, keine Zwangsformel. Sachliche, ernste Themen nicht durch Effekte trivialisieren. Vergleich weniger kurzer lokaler Ausschnitte mit identischem Bild und vorhandenem autorisiertem Ton: Original, zurückhaltend, ggf. stärker, mit dokumentiertem Pegel und realer Hörprüfung soweit möglich. Fehlende Hörprüfung offen benennen. Keine fremden geschützten Tracks beschaffen; ausschließlich vorhandenes freigegebenes Material, keine neue TTS, keine Credits, keine ganze Produktion und kein Merge. Bei fehlendem Material stumm lassen und Bedarf dokumentieren. Phase 16 erst nach Review.

## Phase 15: Stimme, Musik und Sounddesign

Status: **TECHNISCH ABGENOMMEN für Phase 16; Originalstimme A von Arman bestätigt, übrige Hörurteile und Produktionsprüfungen offen.** Bericht: `docs/FINANZNEO-TON-PHASE-15.md`, Klangbilder: `docs/bilder/phase-15/`.

- Nachbesserung aus Phase 14 erledigt: `leseruhe` rechnet mit allen vier Ecken, Beispiel aus dem Review als Test.
- 19 Shorts und 2 Langvideos gemessen. Lautheit in Ordnung; eintönig sind drei Musikstücke, sieben Klänge und der immer gleich fallende Satzbogen.
- Neu: `src/v2/ton.ts`. Stimme, Klangbibliothek und alte Videos unverändert.
- Fünf Vergleichsproben mit gleichem Bild, nur aus vorhandenem Material.
- Offen: Claude kann nicht hören, Arman muss urteilen. Stimme entschieden: A Original bleibt (24.12.2026). Rechte der Stimmvorlage und der `whisper`-Befehl sind zu klären. Phase 16 erst nach externer Prüfung.

### Review ChatGPT zu Phase 15 (24.12.2026, Stand `a5f7945a`)

- GitHub-Compare gegen `90f238f4`: vier Commits, zusätzliche Ton-Helfer, Sandbox, Tests und Dokumentation; im Produktions-Stimmcode nur Kommentar/Erklärung korrigiert, keine alten Videos verändert. Bericht, Ton-Helfer, Mischskript und Tests gelesen. Tests nicht selbst ausgeführt, Tonproben liegen lokal auf SSD und wurden von ChatGPT nicht gehört. Die vier Eckpunkte in `leseruhe` sind im Code korrigiert.
- Arman hat Stimme A (Original) gewählt. Dieselbe Stimme und Klangkette bleiben unverändert Standard. Für Paket und Cum-Ex sind B anhand der Beschreibung sinnvolle erste Hörkandidaten (gezielte Handlungsklänge und Stille, keine Überladung); das ist keine Hörentscheidung oder Freigabe. Alle übrigen Klangvarianten bleiben optional bis zu Armans Urteil. Musik und Effekte nicht für jedes Video vorschreiben.
- Kleine technische Nachbesserung: `luecke(0,[{s:0.1,e:0.5}],0.3)` kann bisher -0.2 s liefern, weil die erste Lücke bei -Infinity beginnt. Keine negative Einsatzzeit zulassen; falls kein gültiges Intervall in der Nähe existiert, null liefern. Test ergänzen. `tonblick` misst nur den Spitzenzeitpunkt gegen Sprache, nicht tatsächliche Überlappungsdauer; Kennzahl nicht als Beweis für störungsfreie Sprache verwenden. Peak nach finalem Kodieren statt ausschließlich im Vormix prüfen (Phase 19).
- Vor nächster echter Produktion: Whisper-Start prüfen und beheben, Nutzungsbedingungen und Herkunft der Stimmvorlage (Google-KI-Stimme) sowie Musik-/Klangrechte dokumentieren; keine pauschale Rechtefreigabe aus der Herkunft ableiten. Kein Wechsel der Stimme ohne Arman. Falls Rechte nicht geklärt werden können, Produktion mit betroffener Stimme nicht freigeben. Neue Medien nur bei Bedarf aus eigenem/freigegebenem Bestand; keine Credits oder neuen Aufnahmen in dieser Phase.
- **Phase 16 – Longform-Dramaturgie:** Bestehende Langvideos und die sechs Baupläne in STORYTELLING sowie die Konzepte zu negativen Strompreisen aus 04/08 lesen. Ziel 5–10 Minuten als Orientierungswert, Länge nach Inhalt. Entwickle wenige unterschiedliche, konkret ausgearbeitete Themenkonzepte (z. B. Unternehmen/Wirtschaft, Finanzmechanismus, belegter Fall), mit Kernaussage, Zuschauerfrage, Kapitelübergängen, Erklärfortschritt, Quellenlücken, Bildregie, Tempo und Tonplanung. Zeige für zwei ausgewählte Konzepte einen ausgearbeiteten Einstieg und eine zusammenhängende Text-/Storyboard-Sequenz; keine vollständige Produktion und keine TTS. Prüfe, wann ein Kapitel die Frage weiterentwickelt, statt Listen oder wiederholte Hooks zu erzwingen. Erhalte freigegebene Stimme und eigene Bildsprache; schlichte Grafiken und Figuren jeweils optional. Keine neue Handlungs-, Satzlängen- oder Kapitelpflicht. Keine Video-/Audio-Generierung, Credits oder Merge; nur Arbeitsbranch. Phase 17 nach Review.

## Phase 16: Longform-Dramaturgie

Status: **KONZEPTIONELL FREIGEGEBEN (Arman, 30.12.2026).** Fakten und Rechte sind damit nicht freigegeben, siehe Liste unten. Bericht: `docs/FINANZNEO-LONGFORM-PHASE-16.md`, Storyboards: `docs/bilder/phase-16/`.

- Nachbesserung aus Phase 15 erledigt: `luecke` liefert nie eine Zeit vor dem Filmanfang, Test ergänzt; Grenze von `tonblick` im Kommentar genannt.
- Fertige Langvideos und fünf ältere Skripte ausgewertet. Hauptschwäche: Der Einstieg verspricht etwas, danach wird vertagt oder aufgezählt.
- Drei Konzepte: SAP und die 37 Milliarden (T31), FlowTex (T32), Fitnessstudio (T33). Die ersten beiden mit Aufbau, Einstiegstext und Storyboard.
- Storyboards sind Standbilder. Kein Video, keine Stimme, keine Credits. Keine neue Regel für Kapitel, Satzlänge oder Form.

### Offene Fakten- und Rechteprüfungen aus Phase 16

Vor einer echten Produktion des jeweiligen Themas zu klären. Bis dahin sind die Zahlen Arbeitsstand.

- [x] **T31 SAP:** Kurse und Handelsvolumen mit der Deutschen Börse abgeglichen (01.01.2027, stimmen überein).
- [x] **T31 SAP:** Quartalsmitteilung im Original gelesen: 25 % ohne Wechselkurse. 26 % war die Erwartung, nur aus Medien.
- [x] **T31 SAP:** aktuelle Kreditquelle gelesen (comdirect, Januar 2027). Mitarbeiteraktien weggelassen, keine aktuelle Quelle.
- [ ] **T32 FlowTex:** Strafurteil des LG Mannheim beschaffen. Schaden (3 bis 4,9 Mrd. DM) und Strafe (11 bis 12 Jahre) sind in den Quellen uneinheitlich.
- [ ] **T32 FlowTex:** Buch von Heck direkt prüfen. Persönlichkeitsrechte klären, Szenen als „nachgestellt“ kennzeichnen.
- [ ] **T33 Fitnessstudio:** deutsche Besuchszahlen und Kosten eines Studios belegen.
- [ ] **Alle:** Rechte an Stimmvorlage (Google-KI-Stimme), Musik und Klängen dokumentieren.
- [ ] **Alle:** `whisper`-Start beheben, er läuft bisher nur über `python3.14`.

## Phase 17: Titel und Thumbnails

Status: **GESTALTERISCH FREIGEGEBEN (30.12.2026).** SAP B und FlowTex B bevorzugt, beide keine feste Vorlage. Bericht: `docs/FINANZNEO-TITELBILD-PHASE-17.md`, Tafeln: `docs/bilder/phase-17/`.

- 19 Short-Cover, 7 Thumbnails und die Titel ausgewertet. 18 von 19 Covern haben denselben Aufbau, Ursache war die Vorgabe im Gerüst.
- Fehler behoben: Die Vorgabe für den Covertext lag auf der Schnittkante des Instagram-Profils (6 alte Cover angeschnitten, 9 knapp). Gilt für neue Shorts, alte bleiben unverändert.
- Neu ist nur `scripts/kanal/schaufenster.mjs`: zeigt Bild und Titel in echter Größe neben den letzten eigenen. Keine Prüfung, keine Sperre.
- Proben: SAP und FlowTex je A/B/C mit Titel, drei Short-Cover gegen das Original. Nur Standbilder.
- Offen: Wirkung bei Zuschauern.

## Phase 17A: Externe Skills, MCPs und Werkzeuge

Status: **INHALTLICH FREIGEGEBEN (30.12.2026).** Bericht: `docs/FINANZNEO-WERKZEUGE-PHASE-17A.md`.

- Alle Kandidaten geprüft, dazu rund 25 weitere. „agents-video-editing-skills“ gibt es unter diesem Namen nicht. Nichts installiert.
- Größter möglicher Sprung: gezeichnete Figuren und Gegenstände im echten 3D-Raum mit three.js, das schon installiert ist. In unserer Bildwelt noch nicht erprobt.
- Die iart-ai-Pakete liefern Denkfragen, kein neues Können. Installierte Remotion-Pakete sind kaum genutzt.
- Lücken: Raum, natürliche Geräusche, Karten, Archivsuche mit Rechtenachweis, Prüfung auf Schnittfehler.
- Folge: Die Raumtechnik wird in Phase 17B erprobt, vor Phase 19.

## Phase 17B: Raumprobe

Status: **VISUELL FREIGEGEBEN (30.12.2026).** Bericht: `docs/FINANZNEO-RAUMPROBE-PHASE-17B.md`, Tafeln: `docs/bilder/phase-17b/`.

- FlowTex, Geldautomat, Fraport und Kredit je als A bisher, B besseres 2D und C Raum mit three.js. Sieben stumme Clips.
- Einschätzung: Genauere 2D-Zeichnung bringt am meisten. Raum lohnt bei FlowTex, bei Diagrammen nicht.
- Alles in `sandbox/raum-17b/`, nichts als Standard übernommen, nichts installiert.
- Archivsuche als Konzept beschrieben. Earshot: Lizenz passt laut Projekt, Hörurteil fehlt.
- Freigabe: Besonders überzeugend sind FlowTex C, Geldautomat B, Fraport B und Kredit B. Die Techniken sind zusätzliche Möglichkeiten, keine Schablonen. Das Thema entscheidet.

## Phase 19: Qualitätskontrolle

Status: **ABGENOMMEN (30.12.2026), samt Nachbesserung, auf Grundlage des Berichts.** Regeln und Grenzen: `docs/QUALITAETSKONTROLLE.md`.

- **Befund:** Die vorhandenen Tests prüfen vor allem Regeln, Code und Texte, viele davon das Altsystem. Am fertigen Film wurden nur Format, Länge, Lautheit und längeres Schwarz gemessen. Für Langvideos gab es keine gesammelte Schlussprüfung.
- **Neu:** `abnahme.mjs` für beide Formate, Tonrechte-Verzeichnis, `fehlerproben.mjs`, Archivsuche ohne Download.
- **Nachweis:** Von 27 eingebauten Fehlern fand die alte Dateiprüfung 8. Die neue findet alle 27, nach Nachbesserung an diesen Fällen. Das beweist nicht, dass sie jeden anderen Fehler findet.
- **Bestand:** 18 fertige Shorts gemessen. Gegen die im Film benutzte Aufnahme kein Synchronfehler bei 16; zwei ältere haben im Ordner eine andere Aufnahme.
- **Fund:** Mehrere alte Shorts zeigen Zahlen, die weder im Skript noch in `quellen.md` stehen (z. B. Dispozins 12,46 %). Nichts geändert.
- **Behoben:** `whisper` startet wieder. Die Sichtprüfung verfällt jetzt, wenn sich `quellen.md` inhaltlich ändert. 25 bis 80 s ist bei Shorts nur noch ein Hinweis, hart ist erst 180 s.
- **Nachtrag nach der Prüfung durch ChatGPT:** Die Prüfung konnte vorher irreführend bestehen: ohne Texterkennung, ohne Sprachaufnahme und mit offenen Rechten endete sie mit Erfolg. Jetzt gilt nur vollständig geprüft, fehlerfrei und geklärt als bestanden. `short.mjs render` und `pruefen` gelten auch für Langvideos. Ein neuer Film heißt `NOCH-NICHT-FREI_…`, bis alles besteht. Nachgestellt an einer gekürzten Kopie des Langvideos `aenderungen-2027`: 12 gestörte Fälle blieben gesperrt, die saubere Kopie kam durch. Einen echten Langvideo-Render gab es dabei nicht, er war durch die vorhandene MP4 ersetzt.
- **Offen:** Rechte der Stimmvorlage (sperren jetzt jeden neuen Film), Hörurteil, Überlagerungen und Kontrast, Nvidia-Kurvenpunkt, Fakten T31 bis T33.

## Phase 20: Gesamtsystemprüfung

Status: **TECHNISCH FREIGEGEBEN (30.12.2026).** Bericht und Produktionsplan: `docs/FINANZNEO-GESAMTPRUEFUNG-PHASE-20.md`.

- **Ablauf:** Anlegen, Skript, Gerüst, Musik, Raumszene und Schlussprüfung in einer Kopie durchgespielt. Fünf Lücken in Anleitungen und Register geschlossen, einen Absturz bei leerem Skript behoben. Kein neues Werkzeug.
- **Fund:** Der bisherige Produktionsordner steht auf einem alten Branch ohne alle Verbesserungen. Phase 21 deshalb ab `improvement/finanzneo-quality-v4`.
- **Hörprüfung:** 0,80 bis unter 0,92 sperrt bei beiden Formaten, bis ein Mensch genau diese Aufnahme gehört hat.
- **Stimmrechte:** Google-Bedingungen gelesen, keine ausdrückliche Erlaubnis für die Nachbildung. Bleibt offen. Eine persönliche Zustimmung gilt nicht mehr als Nachweis.
- **Vorbereitet:** Shorts T16, T06, T12 mit fertigem Text in `docs/phase-21/`. Langvideos T31, T32 mit Aufbau, Einstieg und Titelbild, ganzer Sprechtext fehlt noch.

## Phase 21: Erste Testproduktion

Status: **Short 1 von 5: Testfassung ohne Stimme von Arman freigegeben (30.12.2026).** Fertig zur Veröffentlichung erst mit Stimme und geklärten Rechten. **Short 2 „Flughafen ohne Läden“ (T06): Testfassung umgesetzt, Bewertung ausstehend**. **Beide seit 30.12.2026 auf Armans Anweisung mit der bisherigen Kanalstimme eingesprochen; Hörurteil und Stimmrechte offen, Veröffentlichung weiter gesperrt**, Protokoll in `reels/2026-12-28_bis_2027-01-03/reel-02_flughafen/PROTOKOLL.md`. Protokoll: `reels/2026-12-28_bis_2027-01-03/reel-01_erbe/PROTOKOLL.md`.

- **Film:** „Das Erbe, das keiner will“ (T16), Bild, Musik, Geräusche, Untertitel, Titelbild und Texte fertig. Zuerst ohne Stimme mit geschätzten Wortzeiten, seit dem Nachtrag im Protokoll mit Stimme.
- **Nicht begonnen:** die übrigen vier Testvideos.

## Phase 21A: Skriptsystem

Status: **UMGESETZT – EXTERNE PRÜFUNG AUSSTEHEND** (31.12.2026). Bericht und Textproben: `docs/FINANZNEO-SKRIPTSYSTEM-PHASE-21A.md`. Bis zur gemeinsamen Prüfung bleibt die Produktion pausiert.

- **Ursache:** Niemand las den Text vor der Stimme, und auf jede Kritik folgte das andere Extrem.
- **Umgesetzt:** Schreibanleitung neu, `redaktion.mjs` mit Textfreigabe als Sperre vor der Stimme (Short und Langvideo), Prüfer entschärft, abgelehnte Musterbeispiele ersetzt.
- **Offen:** Armans Urteil zu den Textproben. Das Probelesen durch Fremde folgte in Phase 21B.

## Phase 21B: Skriptproben

Status: **UMGESETZT, NACH EXTERNER PRÜFUNG KORRIGIERT – ABNAHME AUSSTEHEND** (31.12.2026). Alle Texte und Antworten: `docs/FINANZNEO-SKRIPTPROBEN-PHASE-21B.md`. Produktion bleibt pausiert.

- **Umfang:** sieben Kurztexte und ein Langvideo-Skript, nur intern.
- **Befund:** Der Prüfer ließ einen schweren Fachfehler und ein Muster im Gedankengang durch, fremde Leser fanden beides.
- **Umgesetzt:** `fachlesen` als Pflichtschritt, Messung der Denkform, Regeln für Einschränkungen und eigenständige Korrektur.
- **Abschlusskorrektur (31.12.2026, nach Prüfung durch ChatGPT):** Fragen zu Einstieg, wörtlichem Sinn, Informationsdichte und Langvideo-Gerüst; drei Regeln für Gesetz, Studie und Beispielrechnung; ein gemeinsames Tor vor allen Stimmwegen (`sprechfreigabe.py`), `--trotzdem` und `--ohne-fakten` abgeschafft.
- **Offen:** Wirkung bei Zuschauern, Klang der Texte mit Stimme.

## Bearbeitungsreihenfolge

Die Nummern bleiben als feste Namen. Bearbeitet wird seit 22.12.2026 in dieser Reihenfolge (Vorschlag Claude, von ChatGPT übernommen):

**02 → 03 → 07 → 05 → 06 → 04 → 09 → 08 → 18 → 10 → 11 → 13 → 14 → 15 → 16 → 17 → 17A → 17B → 19 → 20 → 21 → 21A → 21B → 21C → 22**

- Fakten (07), Dramaturgie (05) und Hooks (06) kommen vor dem Skriptsystem (04), das sie zusammenfasst.
- Designidentität (09) vor visueller Regie (08), Wiederholungen vermeiden (18) vor dem Ausbau der Bibliothek (10).
- KI-Bilder (12) nur bei tatsächlichem Bedarf, ohne festen Platz.
- Nach 08, 11 und 14 je eine kostenlose lokale Standbild-Reihe, kein Video.
- Übernommen für spätere Phasen: Bildplan vor dem Code (08), Urteilssammlung von Arman (19), Stummtest (08, 19), Blindvergleich von Varianten (09, 19).

## Restliche Phasen

Alle `OFFEN`; Phase 09 steht oben. Die Spalte „Schon bekannt“ sammelt Befunde aus Phase 01, keine Entscheidungen. Lösungen, Prüfergebnisse und Commit werden beim Bearbeiten als eigener Abschnitt wie oben ergänzt.

| Phase | Thema | Schon bekannt | Wichtigste Dateien |
|---|---|---|---|
| 08 | Visuelle Regie und Storyboard: **ABGENOMMEN – Regiekonzept, keine Produktionsfreigabe** (`docs/FINANZNEO-VISUELLE-REGIE-PHASE-08.md`) | zwischen Skript und Code fehlt ein geprüfter Bildplan; das Gerüst fragt bisher nur danach; Aufteilung in gesprochen, Bild, Bewegung, Geräusch, entfällt steht für sechs Themen in der Skript-Werkstatt, Abschnitt 5 | `scripts/kanal/geruest.mjs` |
| 10 | Motion-Graphics-Bibliothek: **ABGENOMMEN – technische Werkzeuge, Proben keine Stilfreigabe** (`docs/FINANZNEO-MOTION-PHASE-10.md`) | vier Werkzeuge, noch in keinem ganzen Video erprobt; Stapeln und Kippen fehlen | `src/v2/menge.tsx`, `verbindung.tsx`, `rechnung.tsx`, `wandel.tsx` |
| 11 | Individuelle Animationen und Metaphern: **ABGENOMMEN – optionale Werkzeuge, keine Produktionsfreigabe** (`docs/FINANZNEO-FIGUREN-PHASE-11.md`) | Körper und Übergaben gelöst; Stummtest fehlt, Kleidung noch schlicht | `src/v2/leib.tsx`, `src/v2/spiel.ts` |
| 12 | KI-Bildwelt und Google-Flow-Prompts | beide aktiven Stile verzichten auf KI-Bilder; zuerst klären, ob und wo sie gebraucht werden | `PRODUKTION.md` |
| 13 | Datenvisualisierung und Dokumentanimation: **ABGENOMMEN für Weiterarbeit – Nachbesserungen vor Produktion** (`docs/FINANZNEO-DATEN-PHASE-13.md`) | Achsen, Lücken und Prozentpunkte rechnen jetzt Werkzeuge; Stummtest fehlt | `src/v2/daten.ts`, `src/v2/dokument.tsx` |
| 14 | Schnitt, Übergänge und Kameraführung: **ABGENOMMEN für Weiterarbeit, keine Produktionsfreigabe** (`docs/FINANZNEO-KAMERA-PHASE-14.md`) | Fertige Videos haben fast keinen Schnitt und immer denselben Ausschnitt; Echtzeit-Eindruck offen | `src/v2/kamera.ts`, `src/shorts/kern.tsx` |
| 15 | Stimme, Musik und Sounddesign: **ABGENOMMEN für Weiterarbeit – übrige Hörurteile offen** (`docs/FINANZNEO-TON-PHASE-15.md`) | drei Musikstücke und sieben Klänge für alles; echte Geräusche fehlen; Rechte der Stimmvorlage offen | `src/v2/ton.ts`, `scripts/kanal/stimme.py` |
| 16 | Longform-Dramaturgie: **KONZEPTIONELL FREIGEGEBEN** (`docs/FINANZNEO-LONGFORM-PHASE-16.md`) | zwei Konzepte als Text und Standbilder ausgearbeitet, noch kein ganzes Video im V2-Look | `docs/LANGVIDEO-STIL.md`, `docs/STORYTELLING.md` |
| 17 | Titel und Thumbnails: **GESTALTERISCH FREIGEGEBEN** (`docs/FINANZNEO-TITELBILD-PHASE-17.md`) | Wirkung bei Zuschauern nicht gemessen, alte Cover unverändert | `scripts/kanal/schaufenster.mjs` |
| 17A | Externe Skills, MCPs und Werkzeuge: **INHALTLICH FREIGEGEBEN** (`docs/FINANZNEO-WERKZEUGE-PHASE-17A.md`) | nichts installiert | – |
| 17B | Raumprobe: **VISUELL FREIGEGEBEN (30.12.2026)** (`docs/FINANZNEO-RAUMPROBE-PHASE-17B.md`) | in voller Länge und mit Stimme nicht erprobt | `sandbox/raum-17b/` |
| 18 | Vermeidung von Wiederholungen: **ABGENOMMEN – Hinweise, keine kreative Sperre** (`docs/FINANZNEO-VIELFALT-PHASE-18.md`) | Wochenvergleich über mehrere Wochen vorhanden; Handlung, Licht und Perspektive beurteilt ein Mensch an der Bildtafel | `scripts/kanal/skript_woche.py`, `welt_woche.py` |
| 19 | Qualitätskontrolle: **ABGENOMMEN (30.12.2026)** (`docs/QUALITAETSKONTROLLE.md`) | CI läuft nicht auf Arbeitsbranches | `.github/workflows/validate.yml` |
| 20 | Gesamtsystemprüfung: **TECHNISCH FREIGEGEBEN (30.12.2026)** (`docs/FINANZNEO-GESAMTPRUEFUNG-PHASE-20.md`) | Stimmrechte offen, Produktionsordner veraltet | alle |
| 21 | Erste gemeinsame Testproduktion: Short 1 „Das Erbe, das keiner will“ als Fassung ohne Stimme **VON ARMAN FREIGEGEBEN (30.12.2026)**, Stimme offen (`reels/2026-12-28_bis_2027-01-03/reel-01_erbe/PROTOKOLL.md`), die anderen vier erst danach | Stimmrechte offen | – |
| 21A | Skriptsystem: **UMGESETZT – EXTERNE PRÜFUNG AUSSTEHEND** (`docs/FINANZNEO-SKRIPTSYSTEM-PHASE-21A.md`) | Wirkung bei Zuschauern unbekannt | `scripts/kanal/redaktion.mjs`, `docs/FINANZNEO-SKRIPT-UND-STIMME.md` |
| 21B | Skriptproben und Systemprüfung: **KORRIGIERT – ABNAHME AUSSTEHEND** (`docs/FINANZNEO-SKRIPTPROBEN-PHASE-21B.md`) | gelesen, nicht gehört; Leser waren Agenten | `scripts/kanal/skript_woche.py`, `redaktion.mjs` |
| 21C | Ursachenanalyse der sieben Shorts: **UMGESETZT – EXTERNE PRÜFUNG AUSSTEHEND** (`docs/FINANZNEO-URSACHEN-PHASE-21C.md`) | Stimmführung „erzählend“ nach Hörproben als Standard bestätigt (ChatGPT, 01.01.2027); die Feinabstimmung danach (Rauschen, Atem, Zahlenreihen, Mimik, Hände) ist noch nicht angehört und nur als Standbild geprüft | `scripts/kanal/stimme.py`, `src/v2/leib.tsx`, `src/shorts/untertitel.tsx` |
| 22 | Abschließende Analyse und Optimierung | – | `VERBESSERUNGEN.md` |
