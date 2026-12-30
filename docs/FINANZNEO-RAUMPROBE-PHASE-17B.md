# FinanzNeo: Raumprobe (Phase 17B)

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Stand 30.12.2026. Vier Motive, je A (bisher), B (besseres 2D) und C (Raum mit three.js), dazu sieben stumme Bewegungsproben. Nichts installiert, keine Credits, keine Produktion geändert. Alles liegt in `sandbox/raum-17b/` und ist kein Standard. **Die Bilder beurteilt Arman, das Folgende ist meine Einschätzung.**

## Kurzfassung

- **Der größte Gewinn ist nicht 3D, sondern die genauere Zeichnung.** B ist bei drei von vier Motiven meine erste Wahl oder gleichauf.
- **Raum lohnt sich, wenn der Raum selbst etwas erklärt.** Bei FlowTex erkennt man in der Fahrt, dass 117 Maschinen nur Aufsteller sind. Das kann 2D nicht so zeigen.
- **Für Zahlen bringt 3D nichts.** Beim Kredit verdeckt es die Achse und zeigt nicht mehr als die flache Fassung.
- **Die Figurenszene A beim Automaten bleibt stärker**, wenn es um das Gefühl geht. B erklärt dafür den Ablauf.
- Technisch läuft alles mit dem, was schon installiert ist.

## Vergleich

| Motiv | A bisher | B besseres 2D | C Raum | Meine Wahl |
|---|---|---|---|---|
| **FlowTex**, 129 in den Büchern, 12 da | Buchseite, sofort zählbar, aber klein und still | Halle mit Fluchtpunkt, zwölf genaue Maschinen, sehr klar | Fahrt von einer Maschine in die Halle, Licht und Schatten echt | **C für die Fahrt, B als Standbild.** A bleibt gut, wenn genau gezählt werden soll |
| **Geldautomat**, 1,95 bis 6 Euro | Figur und Automat streiten um den Schein, stärkste Geschichte | Aufgeschnitten: Kassette, Weg, Ausgabe, Kasse des Betreibers | Gleicher Aufbau mit echter Klappe und Walzen, Schein innen oft verdeckt | **B für den Ablauf, A für das Gefühl** |
| **Fraport**, 10,6 % vom Umsatz | Landebahn von oben mit Kennzahlentafel | Abendstimmung, Terminal, startendes Flugzeug, Strecken klar lesbar | Starker Anfang auf Bahnhöhe, Schlussbild kühler und kleinteiliger | **B.** Aus C lohnt nur der Anfang. A behält als Einziges die Originaltabelle |
| **Kredit**, 177.600 Euro Zinsen | Saubere Säulen | Dieselben Säulen wandern in „geliehen“ und „Zinsen dazu“ | Säulen, Haus und Münzen im Raum | **B, deutlich.** C bringt keinen Mehrwert |

Tafeln: `docs/bilder/phase-17b/` (1 bis 4 Motive, 5 Effekte, 6 Handygröße).

## Bewertung nach den sieben Punkten

| Punkt | B besseres 2D | C Raum |
|---|---|---|
| Gestaltung | Passt nahtlos zur bisherigen Bildwelt, Kontur und Farben gleich | Eigener gezeichneter Look mit Kontur, wirkt aber etwas grauer und weicher als unser 2D |
| Verständlichkeit | Schrift und Mechanik bleiben gerade und lesbar | Gut bei Größe, Menge, Tiefe. Schlechter bei Schrift und Zahlen |
| Eigenständigkeit | Eigene Zeichnungen | Eigene Modelle aus Einzelteilen, nichts übernommen |
| Stabilität | Keine Fehler | Beim gleichzeitigen Rendern zweier Clips meldete der Browser zweimal „Target closed“, beide Dateien wurden trotzdem fertig. Nacheinander kein Fehler |
| Renderzeit, 7 bis 7,5 s Clip in 720p | 2,6 bis 6,7 s | 12 bis 18 s, also etwa das Drei- bis Fünffache |
| Wiederverwendung | Bohrgerät, Flugzeug, Automat als Zeichnung | Bühne, Licht und Bauteile für jedes Thema. Jedes neue Modell bleibt Handarbeit |
| Mehrwert | Hoch, sofort nutzbar | Hoch bei Hallen, Maschinen, Orten. Bei Diagrammen keiner |

- **Speicher:** höchstens rund 2,9 GB für alle Browserprozesse zusammen, gemessen über die ganze Reihe und nicht je Clip getrennt.
- **Dateigröße:** 0,4 bis 9,3 MB je Clip.
- **Bildfolge geprüft:** keine Aussetzer und kein Flackern in der mittleren Helligkeit. Kredit B und Fraport C stehen dazwischen kurz still, dort soll man lesen.
- **Nicht geprüft:** ganze Länge, 1080p-Clips, Wirkung bei Zuschauern, Zusammenspiel mit Stimme.

## Was technisch entstanden ist

| Baustein | Wofür |
|---|---|
| `buehne.tsx` | Kamera, Tuschekontur, weiche Schatten in Ecken, Tiefenschärfe, Leuchten. Nur mit three.js, ohne neues Paket |
| `teile.tsx` | Gerundete Kästen, Walzen, Drehkörper, Schläuche, gezeichnete Flächen und unsere SVG-Zeichnungen im Raum |
| `maschine.tsx`, `automat.tsx`, `fraport.tsx` | Bohrgerät, Automat, Flugzeug und Flughafen als Modelle |
| `*-b.tsx`, `kredit.tsx` | Die 2D-Fassungen und der Kredit |

2D und Raum sind bereits gemischt: Die Aufsteller in der Halle sind unsere SVG-Zeichnung, Schrift und Zahlen liegen flach darüber.

**Aus `claude-animated-shorts` und Anatomy** stammt nur die Idee: Kontur aus Tiefe und Kanten, gezeichnete Flächen im Raum, Gegenstände aus vielen richtigen Teilen. Kein Code, keine Figuren, keine Bilder.

## Vorhandene Remotion-Effekte

Papier, Korn und Leuchten laufen über `HtmlInCanvas` auf unseren SVG-Szenen, rund eine Sekunde je Standbild.

- **Korn** gibt großen Flächen etwas Struktur. Dezent brauchbar.
- **Papier** ist in schwacher Stärke kaum zu sehen und dämpft die Farben.
- **Leuchten** macht Schrift unscharf. Nur für einzelne Lichter, nie über das ganze Bild.
- Tiefenunschärfe, Lichtlecks, Umblättern und die übrigen Effekte habe ich nicht erprobt.

## Zahlen in den Proben

- **FlowTex:** 129 und 12 für 1991 nach Heck 2006, zitiert nach Joswowitz 2024. Die Halle ist ein Sinnbild, so standen die Maschinen nie. Alle 129 Plätze sind gebaut, die hintersten verschwinden im Dunst.
- **Automat:** Stiftung Warentest, 08.04.2024, Girocard. Der Weg des Scheins ist vereinfacht, echte Geräte sind anders aufgebaut.
- **Fraport:** Kennzahlen 2025. Im Schlussbild von C steht die Kamera parallel zur Bahn, die Teilstrecken bleiben maßstäblich.
- **Kredit:** eigenes Rechenbeispiel. 300.000 Euro, 3,5 % Zins, 2 % Anfangstilgung, 1.375 Euro im Monat. Ergebnis 348 Raten und 177.593 Euro Zinsen, zweifach gerechnet. Gilt nur, wenn der Zins 29 Jahre gleich bleibt.

## Archivsuche: Konzept, nichts gebaut

**Ziel:** Ein echtes Foto finden und den Nachweis gleich mitnehmen, statt ihn später zu suchen.

1. **Suchen** in Openverse und Wikimedia Commons, mit wenigen genauen Begriffen und Wiederholung bei Überlastung.
2. **Vorfiltern:** nur gemeinfrei, CC0 und CC BY. CC BY-SA, NC und ND bleiben draußen. Unsere Prüfung ließe CC BY-SA zu, die Suche wäre bewusst strenger.
3. **Zeigen:** kleine Vorschau mit Urheber, Lizenz, Jahr und Link. Noch kein Download.
4. **Ein Mensch wählt** und öffnet die Originalseite. Die Angabe der Suchmaschine reicht nicht als Nachweis.
5. **Erst dann laden** und den Eintrag im Format „Medienrechte“ aus `docs/FAKTEN.md` anlegen. `scripts/kanal/medien.mjs` prüft ihn wie bisher.

**Die Lizenz deckt nicht alles:** Persönlichkeitsrechte, Marken, Kunstwerke im Bild und Hausrecht bleiben eine eigene Frage. Stockfotos von Menschen nie neben Betrug oder Schulden zeigen. Bundesarchiv ist ungeklärt.

**Aufwand:** ein kleines Skript ohne neues Paket. Sinnvoll, sobald ein Thema wirklich ein Archivbild braucht.

## Earshot

| Frage | Ergebnis |
|---|---|
| Lizenz | Code unter MIT. Erzeugte Klänge laut [README](https://github.com/Leonxlnx/earshot) frei nutzbar, auch kommerziell und ohne Namensnennung |
| Herkunft | 309 Klänge aus 692 Aufnahmen gelernt, laut Projekt alle CC0 oder gemeinfrei, mit Liste je Aufnahme. Die Liste habe ich nur zum Teil gelesen, einzelne Quellen nicht nachverfolgt |
| Passende Klänge | Papier, Münzen, alte Kasse, Schalter, Schublade, Luftzug, Flugzeug |
| Klang, gemessen | Zehn Klänge auf der [Projektseite](https://leonxlnx.github.io/earshot-site/) im Browser: keiner übersteuert, neun klingen sauber aus, „slide/paper“ endet etwas abrupt |
| Klang, gehört | **Offen.** Ich kann nicht hören. Messwerte sagen nicht, ob etwas echt klingt |
| Installation | Python-Paket, rund 350 MB. Das Paket gleichen Namens auf PyPI gehört jemand anderem |

**Mehrwert:** Er träfe eine echte Lücke, denn wir haben sieben Klänge für alles. **Empfehlung:** noch nicht installieren. Erst hört Arman auf der Projektseite „coins/floor“, „cash_register/open“, „paper/rip“ und „switch/industrial“ an. Klingen sie echt, frage ich vor der Installation noch einmal.

Natural Earth und Blender-Skills bleiben optional. Es wurden keine weiteren Pakete geprüft oder installiert.

## Vorschlag für danach

- **B als Weg zu mehr Qualität:** genauere Gegenstände, Licht und Tiefe in 2D, ohne Pflicht und ohne feste Vorlage.
- **C als Werkzeug für einzelne Einstellungen**, wenn Größe, Menge oder Ort die Aussage tragen. Nicht für ganze Videos.
- **Kein 3D für Diagramme.**
- Vor einer Übernahme nach `src/v2/`: Farben von C näher an unser 2D bringen, einen Clip in voller Auflösung und Länge prüfen.

Wiederholen: `node sandbox/raum-17b/bilder.mjs flowtex-c:0,224 flowtex-c:clip`, Tafeln mit `sandbox/raum-17b/tafeln.sh`. Clips liegen nur auf der SSD unter `renders/raum-17b/clips/`.
