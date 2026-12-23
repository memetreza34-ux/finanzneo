# Phase 09E: V2 technisch eingebaut (23.12.2026)

> **Korrigiert in 09E1 (23.12.2026):** Rechte je Datei, Sichtprüfung am Film, freie Stilwechsel. Stand: Fahrplan, Abschnitt „09E1“.

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Auftrag: V2 wird eine freie, erweiterbare Bildwelt für alle Finanzthemen. Werkzeuge statt Schablonen, alte Videos bleiben unverändert. Keine Videos, keine Stimme, keine Credits.

## 1. Geänderte Regeln und Gründe

| Vorher | Jetzt | Grund | Wo |
|---|---|---|---|
| Mix 2D ist für jeden Short verbindlich | V2 frei ist Grundlage, Mix 2D wählbar | Armans Entscheidung, 09C2/09D | Shorts-Stil, PRODUKTION, AGENTS, CLAUDE |
| Neon-Linie als Boden in jeder Welt | nur im klassischen Design | legt jede Szene auf dieselbe Bühne fest | Shorts-Stil, Anleitung |
| feste Zonen, ein Motiv und eine Zahl pro Moment | frei, solange nichts Lesbares überlappt | verhindert eigene Bildaufteilungen | Shorts-Stil, Checkliste |
| Kontur 6 px, zwei Schattentöne, Augen Pflicht | frei, auch ohne Kontur und Gesicht | machte alle Motive verwandt | Anleitung |
| höchstens 2–3 Welten, ein 3D-Objekt | Empfehlung | Anzahl sagt nichts über Verständlichkeit | Shorts-Stil |
| Ort 1×, Zeit 2×, Figur 1× pro Woche, sonst ✗ | Überblick mit ⚠, Exit 0 | zählt nur fertige Orte, freie Welten kannte er nicht | `welt_woche.py` |
| Beleg-Ausschnitt und `Zeichnungen.tsx` Pflicht | Hinweis | Gestaltung. Die Quelle selbst bleibt Pflicht und wird genauer geprüft | `short.mjs`, `szenen.mjs` |
| Chart und zwei eigene Animationen Pflicht | frei | nicht jede Aussage ist ein Diagramm | Shorts-Stil, Anleitung |
| Grün, Rot, Amber fest belegt | Bedeutung gilt innerhalb eines Videos | starre Farben erzwangen denselben Look | CONTENT-SCOPE, Shorts-Stil |
| `bau` verlangt `--ort` | ohne Angabe freies Gerüst | Auswahl aus 10 Orten war die erste Festlegung | `geruest.mjs` |
| keine Fotos | mit Mehrwert und Rechtenachweis, sonst Stopp | Armans Entscheidung | `medien.mjs`, FAKTEN |
| Langvideo nur schlicht, Figuren verboten | V2 oder schlicht, eine Form je Video | Armans Entscheidung („eine Form je Video“ in 09E1 gestrichen) | LANGVIDEO-STIL, AGENTS, CLAUDE, GEMINI |
| Thumbnail dunkel, 3–4 Wörter | ein starkes Motiv, klein lesbar | Form frei, Lesbarkeit fest | LANGVIDEO-STIL |

In `AGENTS.md` und `CLAUDE.md` sind nur Stil- und Wegweiserzeilen geändert, die Schutzregeln nicht.

**Strenger geworden:** Jede geprüfte Aussage neuer Shorts braucht im Bild eine Quelle mit `beleg="A1"`. Vorher reichten zwei beliebige Quellenangaben. Erkannt werden auch erfundene, verworfene und offene Aussagen, zu kleine oder verdeckte Quellen und Quellen unter 1,5 Sekunden. Fehlende Untertitel sind jetzt ein Fehler.

## 2. Neue und erweiterte Bausteine

Übersicht: `docs/V2-WERKZEUGE.md`. Neu ist `src/v2/` mit fünf Dateien, ohne neue Pakete. Erweitert sind `Untertitel` und `Quelle` in `src/shorts/kern.tsx` (Lage, Größe, Farbe; ohne Angabe wie bisher). Neue Prüfer: `szenen.mjs`, `medien.mjs`, `altbestand.mjs`.

Bewusst nicht gebaut: neue Diagramm-Sammlung (es gibt über zehn), fertige Orte, fertige Personen.

## 3. Vorhandenes, das jetzt besser nutzbar ist

- `Beleg`, `LinienChart`, `Zahl`, `Klang`, Funken und 3D funktionieren in freien Szenen ohne Welt und Linie.
- Untertitel und Quelle passen sich hellen Welten an.
- Der Faktenprüfer prüft Fotos auch bei Langvideos (`fakten.mjs --bild`).
- Alle eigenen Dateien eines Shorts werden geprüft, nicht mehr nur `Short.tsx` und `Zeichnungen.tsx`.

## 4. Sichtbare Proben

| Bild | Zeigt |
|---|---|
| ![](bilder/phase-09e/K1-gesichter.jpg) | elf Köpfe und ein Gegenstand mit Gesicht: Kind bis 88 Jahre, frontal, gedreht, Profil, ohne Kontur |
| ![](bilder/phase-09e/K2-haende.jpg) | acht Hände, mit und ohne Gegenstand |
| ![](bilder/phase-09e/K3-koerper.jpg) | fünf Körperbauten, Gang, Ducken, Sitzen, Tragen, Einwerfen |
| ![](bilder/phase-09e/K4-raeume.jpg) | Räume, Lageplan, Querschnitt, Füllstände, Verwandlung, Papier, Übergang, Kamera, Licht |
| ![](bilder/phase-09e/K5-abstand.jpg) | Korrektur aus 09D: Figur, Linie, Kurven und Zahl lesen denselben Monat ab |
| ![](bilder/phase-09e/F1-frei.jpg) | freie Testszene: keine Neonlinie, keine Kontur, keine Figur, kein Diagramm |

Die freie Szene gibt es auch als stumme Bewegungsprobe (5 s, nur auf der SSD). Beispiele liegen in `sandbox/design-09e/`, nicht in der Bibliothek. Die Werte im Brot und in den Gefäßen sind Beispielwerte. Der Eisblock rechnet 100 € ÷ 1,02 hoch 10 = 82,03 €.

## 5. Fachliche Korrekturen aus 09D

- Zinsen mit verschiedenen Laufzeiten heißen „Abstand“, sichtbar mit „keine Gewinnspanne“. Regel in `docs/FAKTEN.md`.
- `ablesen()` rastet auf echte Monatswerte ein. Ein Test prüft Figur, Kurve und Zahl an sechs Zeitpunkten gegen die echten Bundesbank-Werte.
- Beide Werte und ihre Namen stehen in jedem Bild, nicht erst am Ende.
- Beim Ansehen der freien Szene lief die Zahl dem Jahr voraus („98 € nach 0 Jahren“). Jahr, Zahl und Eishöhe hängen jetzt am selben Wert.
- Noch offen vor einer Produktion: Originalbericht zur Ertragslage, Beschreibung der Zinsreihen, der Satz „Von diesem Abstand lebt die Bank“ nur mit Einordnung.

## 6. Prüfergebnisse

- 295 von 295 Tests bestanden, davon 48 neu: 9 für die Werkzeuge, 37 Gegenproben für freie Szenen, Quellen und Rechte, 2 für das freie Gerüst.
- Typprüfung (Projekt und Proben), Lint, 12 Prüfläufe des Repos, Reel-Regression, Setup- und Themenprüfung ohne Fehler.
- Gegenproben: freie Szene ohne Linie, Figur, Ort und Beleg geht durch. 14 Fehlerarten im Bildcode und 17 bei Medienrechten werden erkannt.
- Alle älteren Shorts bekommen in der neuen Bildprüfung dasselbe Urteil wie nach der alten Regel.

**Schutz alter Videos:** 28 Bilder vor der ersten und nach der letzten Änderung, gleicher Rechner, gleiche Einstellungen: vier Shorts mit je fünf Zeitpunkten, ein Cover, zwei Übersichten, drei schlichte und zwei weitere Langvideo-Stellen. **28 von 28 pixelgleich, ohne Toleranz.** Offen gesagt: Mit der üblichen Grafikeinstellung liefert Remotion schon ohne jede Änderung bei 5 bis 7 von 28 Bildern winzige Unterschiede. Der Vergleich läuft deshalb mit Software-Grafik (`swiftshader`). Nachtrag 09E1: Auch damit wich ein Bild gelegentlich ab, obwohl der Code gleich war. Ein abweichendes Bild wird deshalb neu gerendert und zählt nur bei exakter Gleichheit. Drei weitere Langvideo-Stellen waren nicht prüfbar, weil ihre Bilder nicht im Repo liegen.

## 7. Ehrliche Schwächen

- Hände sind brauchbar, die Faust und der Griff um kleine Dinge sind noch grob.
- Köpfe gibt es frontal bis leicht gedreht und im Profil. Eine echte Drehung dazwischen fehlt.
- Arme wirken in ruhigen Posen noch steif, Kleidung wirft keine Falten.
- Verwandlungen sehr verschiedener Formen sehen in der Mitte unruhig aus.
- Kontur und Schattenseite sind Startwerte. Wer nichts einstellt, bekommt wieder ähnliche Bilder. Kein Prüfer kann Eigenständigkeit messen.
- Die Prüfer lesen feste Werte im Code. Berechnete Lagen und Größen muss jemand ansehen, ebenso Maßstäbe im Bild.
- Der Rechtenachweis prüft Vollständigkeit, nicht Wahrheit.
- Langvideos haben weiter kein eigenes Gerüst und kein Schluss-Tor.
- Kein ganzer V2-Short und kein V2-Langvideo gebaut, der Aufwand ist ungemessen.

## 8. Empfehlungen für Phase 08

1. Ein Storyboard beginnt mit der Aussage und der sichtbaren Veränderung, nicht mit einem Werkzeug aus der Liste.
2. Ort, Figur und Darstellungsform aus der Geschichte entwickeln. Mehrere Skizzen oder eine Fassung ohne Figur sind möglich, keine Vorgabe (geändert in 09E1).
3. Bei Datenbildern vor dem Zeichnen festlegen: Größe, Bezug, Zeitraum, was sichtbar daneben steht.
4. Licht, Kontur und Farbe als erste Entscheidung im Storyboard festhalten, damit die Startwerte nicht zum neuen Einheitslook werden.
5. Prüfen, ob ein Foto oder Archivbild mehr zeigt als eine Zeichnung, und die Rechte vor dem Storyboard klären.
6. Quellenplatz und Untertitel in jeder Skizze mitzeichnen.
