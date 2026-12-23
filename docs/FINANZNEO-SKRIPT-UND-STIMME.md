# FinanzNeo: Skript und Stimme

Teil 1 gilt für Shorts und Langvideos, Teil 2 für die Stimme der Shorts (Langvideo-Stimme: `docs/LANGVIDEO-STIL.md`). Welche Geschichte, welcher Einstieg, welcher Schluss: `docs/STORYTELLING.md`. Alte Videos werden nicht umgebaut.

# Teil 1: Skript

Neu gefasst am 22.12.2026 (Phase 04). Beispiele, Textproben und Messwerte: `docs/SKRIPT-WERKSTATT-2026-12-22.md`.

## In acht Schritten zum Skript

1. **Thema:** ein Satz, was der Zuschauer danach selbst erklären kann.
2. **Recherche:** Quellen lesen, Belege nach `docs/FAKTEN.md`.
3. **Perspektive:** Form aus `docs/STORYTELLING.md` und eine Schreibmethode von unten. Zwei Anfänge schreiben, den nehmen, bei dem der dritte Satz leichter fällt.
4. **Einstieg:** `docs/STORYTELLING.md`, „Der Einstieg“.
5. **Erklärung:** Text in einem Zug schreiben, dann den Kopf ausfüllen.
6. **Zwei oder drei Bildstellen:** Wo versteht der Zuschauer etwas? Dort festlegen, was die Stimme sagt und was das Bild übernimmt. Danach streichen, was doppelt ist.
7. **Überarbeiten:** laut vorlesen, nur hören, Voraussetzungen von Hand mit der Kernaussage vergleichen, Prüfer (`short.mjs skript`, beim Langvideo `skript_pruefen.py`), Wochenvergleich.
8. **Freigabe:** Arman bekommt den Text und höchstens drei offene Punkte. Er füllt nichts aus.

## Kopf

| Zeile | Inhalt |
|---|---|
| `# Thema:` | das Wort, um das es geht. Es fällt in den ersten drei Sätzen und später noch einmal (Arman, 06.12.2026) |
| `# Faden:` | Frage und Antwort in einem Satz. Was ihn nicht weiterbringt, fliegt raus |
| `# Kernaussage:` | wer, ab wann, wie viel, **unter welcher Voraussetzung**. Prüffassung, kein Sprechtext |

Die Stimme sagt die Kernaussage mit eigenen Worten, auch verteilt. **Keine entscheidende Voraussetzung darf dabei verloren gehen.** Der Prüfer listet sie einzeln auf. Er kennt nur, was in der Kernaussage steht: Fehlt sie schon dort, merkt er nichts. Er versteht auch keinen Sinn: Steht in der Kernaussage „wenn du in Berlin wohnst“ und im Text „in Hamburg“, bleibt er grün. Beim Ausfüllen fragen: Für wen gilt das nicht?

**Vor der Stimme, immer von Hand:** Kernaussage und gesprochenen Text nebeneinander lesen und Person, Ort, Produkt, Zeitraum, Grenze und Bedingung Stück für Stück vergleichen.

In `quellen.md` steht `- Skript: Kernaussage; <Stück des gesprochenen Satzes>`.

> **Kernaussage:** Der Arbeitnehmer-Pauschbetrag von 1.230 € gilt automatisch, die Homeoffice-Pauschale wirkt erst, wenn alle Werbungskosten zusammen darüber liegen.
> **Gesprochen:** „Das Finanzamt vergleicht die beiden Zahlen und nimmt die größere. Die hattest du schon.“ … „Erst wenn Fahrten, Laptop und Homeoffice zusammen drüberkommen, sparst du Steuern.“

## Schreibmethode wählen

| Lage | Methode |
|---|---|
| Eine Handlung lässt sich zeigen (Geld wandert, etwas wächst, etwas wird entfernt) | Bild zuerst planen, dann den Text dazu |
| Jemand trifft eine nachvollziehbare, aber falsche oder schwere Entscheidung | Geschichte zuerst |
| Mehrere Erklärungen stimmen teilweise | Frage und Untersuchung |
| Das Ergebnis selbst ist erstaunlich | Ergebnis zuerst, dann der Weg dorthin |
| Kleiner Begriff, Frist, Übersicht | direkt erklären, kurz |

## So klingt es

Kompetent, ruhig, freundlich, neugierig. Wie jemand, der es verstanden hat und Zeit hat.

- **Ein Gedanke führt zum nächsten** (Arman, 29.11.2026). Übergänge kommen aus dem Inhalt. Wer jeden zweiten Satz mit „Aber“, „Also“ oder „Deshalb“ verbindet, verdeckt eine fehlende Verbindung.
- **Satzlänge wechselt.** Meist 8 bis 16 Wörter. Länger ist in Ordnung, wenn der Satz der Reihe nach erzählt und das Verb nicht wartet. Sehr kurze Sätze nur, wo der Gedanke endet.
- **Die Stimme sagt die Sache** (Arman, 06.12.2026). „Dein Fitnessstudio-Vertrag“, nicht „deine Sporttasche“. Ein Vergleich ergänzt den klaren Satz.
- **Fragen nur, wenn sie wirklich offen sind.** Einschränkungen einfach sagen, nicht ansagen („Jetzt kommt der Haken“).
- **Du**, wenn der Zuschauer gemeint ist, sonst darf die Sache oder eine andere Person der Satzanfang sein. Nie „Verbraucher“, möglichst kein „man“.
- **Verben statt Hauptwörter**, keine Jugendsprache, keine Dramatisierung.
- **Zahlen** erst, wenn klar ist, wozu. Mehrere sind gut, wenn sie eine Rechnung bilden.

## So wird es verstanden

| Aufgabe | Was hilft |
|---|---|
| Begriff | erst der Vorgang, dann der Name: „Drei Euro gehen an jede Aktie. Das ist die Dividende.“ |
| Ursache und Wirkung | jeder Schritt braucht den vorigen; einmal prüfen, ob es auch ohne die Ursache passiert wäre |
| Abstraktes | ein Gegenstand, der sich verändert, statt eines Symbols |
| Rechnung | runde Beispielwerte, laut als Beispiel; Ergebnis im selben Atemzug deuten |
| Vergleich | gleiche Größe, gleicher Zeitraum; ein Unterschied auf einmal. Oft entscheidet der Verlauf, nicht der erste Betrag |
| Vereinfachung | der Mechanismus muss stimmen; sagen, was fehlt, wenn es das Ergebnis ändert |
| Ausnahme | sprechen, wenn jemand sonst falsch handelt; sonst ins Bild oder weglassen |

Beim Gegenlesen hilft: Was wusste er vorher? Was ist neu? Warum kommt jetzt der nächste Satz? Was kann das Bild besser? Was könnte er falsch verstehen?

## Ton und Humor

Der Ton folgt der Geschichte, nicht der Themenwelt, und darf im Video wechseln.

| Ton | Trägt, wenn | Vorsicht |
|---|---|---|
| ruhig, analytisch | Rechnung, Kennzahl, Begriff | wird zum Lexikon |
| neugierig, überraschend | Bekanntes geht nicht auf | Überraschung nicht erfinden |
| Alltag, persönlich | Zuschauer kennt die Lage | nicht jedes Mal „Du stehst …“ |
| dokumentarisch, investigativ | Belege und Daten tragen den Fall | keine Absicht unterstellen |
| gespannt | es gibt eine echte Entscheidung oder Frist | kein Druck |
| humorvoll, experimentell | Mechanismus übersteht den Spaß | nie die einzige Einschränkung im Witz verstecken |

Humor entsteht aus der Sache: ein Gegenstand, der wiederkommt, eine ehrliche Folge, eine falsche Erwartung, eine unerwartet vernünftige Entscheidung. Höchstens dort, wo der Satz auch ohne Lachen etwas erklärt. **Keine Scherze** über Überschuldete, Betrogene, Trauernde oder Menschen, die ihre Arbeit verlieren.

## Abwechslung

Einmal ist eine Wendung gut, in jedem Video ist sie eine Schablone. In der Woche vom 21.12. stand „Jetzt kommt der Haken“ in 7 von 7 Skripten. Neue Kandidaten: der trockene Nachsatz am Ende, die Beispielperson mit Denkfehler, „Du bist jetzt …“. `python3 scripts/kanal/skript_woche.py reels/<wochenordner>` stellt Einstiege und Schlüsse untereinander. Er zählt die drei Wochen davor mit und findet gleiche Wortfolgen selbst, auch bei Langvideos (`… skript_woche.py youtube`). Freiwillig: `# Handlung:` im Skriptkopf, ein Satz dazu, was sich vom ersten bis zum letzten Bild verändert. Alles nur Hinweise: Eine bewusste Reihe darf sich wiederholen. Ideen für andere Handlungen: `docs/FINANZNEO-VIELFALT-PHASE-18.md`, Abschnitt 4. Ein Folge-Satz und der Satz „Aber was hat es damit auf sich?“ sind keine Pflicht.

## Was der Prüfer kann

| Stopp | Hinweis | sieht er nicht |
|---|---|---|
| Kopf unvollständig, Thema zu spät, Floskel; im Short außerdem unter 90 oder über 240 Wörter | Voraussetzung nicht wiedergefunden, Satz ab 23 Wörtern (über 30 deutlicher), mehr als 8 Zahlen (über 12 deutlicher), Stakkato, gleiche Satzanfänge, Fachwort, Füllwörter | ob es stimmt, ob es packt, ob es komisch ist |

Fakten prüft `fakten.mjs`, Wiederholungen `skript_woche.py`, die Geschichte ein Mensch. Es gibt keine Gesamtnote. Ein Hinweis darf mit Grund stehen bleiben.

## Beispiele

Zum Hören des Tons, von Arman freigegeben: `reel-03_girokonto-zinsen`, `reel-05_umtausch-laden`, `reel-08_pfand-25-8` (Woche 23.11.), `reel-02_paket-weg`.

**Hooks der Woche, alt und neu:**

| Short | alt | neu |
|---|---|---|
| Inflation | Die Inflation lag im November bei zwei Komma sechs Prozent. | Die Inflation liegt bei zwei Komma sechs Prozent. Dein Heizöl kostet trotzdem fast siebzig Prozent mehr. |
| Dispozins | Der Dispozins liegt bei den Banken im Schnitt bei rund elf Prozent. | Tausend Euro Minus kosten dich im Jahr rund hundertzehn Euro Dispozins. |
| Bargeld | Ab Juli 2027 gilt in der ganzen EU eine Bargeld-Obergrenze. | Zwölftausend Euro bar für ein Auto? Ab Juli 2027 sagt der Händler nein, der Nachbar nicht. |
| Zinseszins | Warum wächst dein Geld mit den Jahren immer schneller? | Dieselben zehntausend Euro bringen im ersten Jahr zweihundertfünfzig Euro Zinsen und im dreißigsten über fünfhundert. |
| Gutschein | Ein Gutschein ist eins der beliebtesten Geschenke unterm Weihnachtsbaum. | Auf dem Gutschein steht ein Jahr. Gelten muss er oft drei. |
| Widerruf | Für online gekaufte Geschenke hast du ein Widerrufsrecht. | Du schickst ein Online-Geschenk einfach zurück? Nach dem Widerrufsrecht ist das noch gar kein Widerruf. |
| Homeoffice | Die Homeoffice-Pauschale bringt dir sechs Euro pro Tag in der Steuererklärung. | Hundert Tage Homeoffice bringen dir oft keinen Cent Steuern zurück. |

Beispiele für mehr Zug im ersten Satz, keine Formeln.

# Teil 2: Stimme

Die Kanalstimme bleibt dieselbe (`youtube/_kanal/stimme/`), **normale Lage um 118 Hz, keine Tonhöhen-Verschiebung**. Geändert sind die **Führung** und der **Klang**. Langvideos laufen unverändert mit `youtube:stimme`.

**Seit 29.11.2026 „flüssig“** (Armans Hörprobe A/B: „B als Standard“). Vorher schnitt das Werkzeug jede eigene Pause der Stimme auf genau 0,2 s, mit harten 6-ms-Schnitten und digitaler Stille dazwischen. Das klang gehackt und gleich getaktet. Jetzt werden lange Pausen nur gestaucht (0,3 s → 0,27 s, 0,5 s → 0,38 s, höchstens 0,42 s), Übergänge sind weich (25 ms) und Pausen sind mit leisem Raumklang gefüllt. Die alte Führung gibt es nur noch mit `--hart`.

**Seit 07.12.2026 „natürlich“, 175 Wörter/Min** (Armans Hörprobe beim Steuer-Short: „Nummer 1“). Die gestauchten Pausen klangen gehetzt: Gemessen lagen die Pausen im Mittel bei 0,18 s, bei der Original-Google-Stimme bei 0,73 s, und die längste Pause bei 0,43 s statt 1,0 s. Jetzt bleiben die eigenen Pausen der Stimme erhalten (bis 0,45 s, Abschnitte 0,65 s, `||` 0,55 s), und das Zieltempo liegt bei 175 statt 185 Wörtern/Min. Arman fand 165 zu langsam. Die Führung vom 29.11. gibt es noch mit `--fluessig`. Getestete Alternativen waren VoxCPM2 und Chatterbox (Umgebung `/Volumes/FinanzNeo-Arbeit/tts2/`). Arman blieb beim bisherigen Nachbau.

**Nachbesserung am selben Tag** (Arman: „die Stimme hängt irgendwie“). Gemessen: Die KI-Stimme stockt manchmal mitten im Satz („Online … schickst“, 0,27 s). Jetzt gilt: Pausen mitten im Satz (ohne Satzzeichen davor) werden auf 0,05 s gekürzt, Satzpausen höchstens 0,36 s, `|` wird ignoriert. Bei der Take-Auswahl kostet jeder Stocker Punkte, Abschnitte mit Stocker bekommen Nachlege-Takes. Empfehlung: `--takes 5`.

## Regie im Skript
| Zeichen | Wirkung |
|---|---|
| Leerzeile | neuer Sinnabschnitt: eigener Atem, 0,38 s Pause |
| Zeilenumbruch | neuer Bildtakt, keine Pause |
| `\|` | **wird seit 29.11.2026 ignoriert**: Pausen mitten im Satz klangen nach Stocken. Nicht mehr schreiben |
| `\|\|` | Pause vor der Pointe (0,6 s), höchstens viermal pro Short |

Ein Abschnitt hat 2–4 Sätze. **Nie einen einzelnen Satz zum Abschnitt machen.** Fragen und Antworten gehören in denselben Abschnitt, sonst fehlt die Spannung dazwischen.

## Werkzeug
```bash
HF_HOME=~/finanzneo-tts/hf HF_HUB_OFFLINE=1 ~/finanzneo-tts/.venv/bin/python scripts/kanal/stimme.py <reel>/_stimme --takes 3
```
Spricht jeden Abschnitt am Stück in drei Takes, prüft den Text mit Whisper, wählt nach Messwerten (Text, Melodie, Tempo, gleiche Stimmlage um 118 Hz), legt bei schwachen Abschnitten selbst zwei Takes nach, setzt die Regie-Pausen, lässt die eigenen Pausen der Stimme stehen (seit 07.12.2026; mit `--fluessig` werden sie gestaucht), füllt Pausen mit Raumklang, bringt das Ganze mit einem einzigen Faktor (höchstens 1,16) auf 175 Wörter/Min (seit 07.12.2026, vorher 185), legt die Klangkette darüber und schreibt `voiceover.wav` und `timing.json`. Es ersetzt die alten Einzelschritte (stimme, atempo, Whisper, zeiten, pausen). Einen Take von Hand wählen: `--take 3:1`. Alte, harte Führung: `--hart`.

## Messen
```bash
~/finanzneo-tts/.venv/bin/python scripts/kanal/stimme_messen.py <voiceover.wav> <timing.json>
```

| Wert | Ziel |
|---|---|
| gleicher Fall-Bogen | unter 65 % der Sätze |
| Umfang | 12–18 Halbtöne |
| Streuung der Satzenden | über 2 Halbtöne |
| Pausen-Streuung | über 0,15 s (flüssig liegt bei 0,16) |
| Klarheit 2–5 kHz | −15 bis −10 dB |
| Wärme 80–250 Hz | −7 bis −3,5 dB |

Die Ziele sind aus der Referenzstimme und dem freigegebenen Short abgeleitet. Das letzte Wort hat das Ohr: einmal ganz anhören, bevor gerendert wird.

## Ausgangspunkt der Messwerte (25.11.2026)

Bei beiden ersten Shorts hatten 79 % und 95 % der Sätze denselben Melodiebogen, weil jeder Satz einzeln erzeugt wurde. Mit der neuen Führung fiel der Wert beim Testtext von 89 % auf 66 %, die Pausen-Streuung stieg von 0,07 auf 0,21 s, die Klarheit von −15,3 auf −13,0 dB. Freigegeben per Hörprobe („Nr. 2, normal“); eine tiefere und eine hellere Fassung sind verworfen.

## Klang
- **Stimme (seit 29.11.2026 weicher):** Rumpeln weg (70 Hz), 220 Hz −1,5 dB, 3 kHz +1,8 dB, Höhen +0,8 dB, De-Esser, Kompressor 2:1 mit langsamem Ansprechen (18 ms / 220 ms), −16 LUFS / −1,5 dBTP. Die alte, härtere Kette (3,2 kHz +3,2 dB, Kompressor 2,4:1) nur mit `--hart`.
- **Musik weicht aus:** `musikPegel()` aus `src/shorts/ton.ts`: 0,045 unter Sprache, 0,13 in Pausen und am Ende. Bisher lief sie überall gleich laut mit 0,07.
- **Geräusche:** nur auf Bild-Ereignisse. Tick 0,16–0,22 · Pop/Whoosh 0,22–0,30 · Ding 0,30–0,40 · Stempel 0,45–0,50. Vor einer Pointe 0,3 s lang gar kein Geräusch.
