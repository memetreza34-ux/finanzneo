# Remotion-Spezifikation visual-51

MOTION_STANDARD: finanzneo-youtube-motion-v3

- Kapitel: Kapitel 3 — Auch die Bank darf Nein sagen
- Sprechtext-Bezug: Tom wechselt: 130,80 € im Jahr gespart, in zehn Jahren 1.308 €, plus 184 € zurück, zusammen fast 1.500 €.
- Inhaltlicher Brief (Phase 1 Content): Toms Jahresbalken „130,80 €“ aus Kapitel 1. Bei „null Euro“ wird er zu einer leeren Kontur „0 €“, das gesparte Stück wird grün. Bei „zehn Jahren“ stapeln sich zehn grüne Jahresstücke zu einer Säule, der Wert zählt exakt auf „1.308 €“. Bei „hundertvierundachtzig“ legt sich ein zweiter grüner Block „184 € zurück“ obendrauf. Bei „fast eintausendfünfhundert“ erscheint die Summe „1.492 €“ mit „fast 1.500 €“. Ergebnis 15 Frames stehen lassen. Hinweis: „Beispiel“.

## Motion Director (Claude Code Opus 5.5, 08.11.2026)

- **Viewer Change:** 130,80 € gehen jedes Jahr an die Bank → Tom vergleicht, neues Konto erscheint → 0 € → Tom wechselt → das Jahresstück wird grün und bleibt bei Tom → zehn gleiche Stücke = 1.308 € → + 184 € zurück = 1.492 € → „fast 1.500 €“.
- **Konzept A (gewählt): Umgeleitetes Jahresstück wird Säule.** Dasselbe Stück, das zur Bank floss, wird die Einheit der Säule; zehn Stücke + Block auf einer €-Skala (1.492 € = 720 px), Zähler links.
- **Konzept B (verworfen): Zwei Linien über zehn Jahre** (altes Konto steigt, neues bleibt bei 0). Zeigt Differenz, aber nicht die 184 € als eigenes Stück und wirkt wie ein Kurs-Chart.
- **Konzept C (verworfen): Spardose füllt sich mit Münzen.** Münzen würden falsche Mengen andeuten; der Brief verlangt Säule mit exakten Jahresstücken.
- **Keyframes (Preview 810 Frames):** 10 % = altes Konto rot, Pfeil zur Bank · 35 % = Tom im neuen Konto, kurz vor/bei „null Euro“ · 65 % = zehn Stücke + 184 € liegen, Zähler läuft auf 1.492 € · 90 % = Ergebnis „1.492 €“ + „fast 1.500 €“.
- **beatCues (bitte in den Index übernehmen):** „Schauen wir“, „vergleicht“, „nichts kostet“, „wechselt“, „null Euro“, „zehn Jahren“, „hundertvierundachtzig“, „fast eintausendfünfhundert“. Preview-Schätzung: 0, 98, 188, 230, 362, 426, 580, 678.
- **Rechnung (im Code geprüft):** 10,90 € × 12 = 130,80 €; × 10 = 1.308 €; 4 € × 46 = 184 €; Summe 1.492 €. Höhen: 130,80 € = 63,1 px, 184 € = 88,8 px. Zähler zeigt nach jedem gelandeten Stück exakt n × 130,80 €, Unterzeile „in n Jahren“.
- **Annahmen:** Tom ist ein Rechenbeispiel (story.reason), deshalb Hinweis „Beispiel“. Keine Kontoführung beim neuen Konto (0 €) laut Skript; keine Zinsen/Anlage der Ersparnis gerechnet.
- **Bridge:** „zurück“ im Block „184 € zurück“ nimmt „zurückfordern“ von visual-50 auf; Bank-Icon wie auf den Folien.
- **SFX (optional):** weiches „Swoosh“ beim Umlenken des Stücks, kurze „Tock“-Folge beim Stapeln (9×, leise), tieferes „Thud“ beim 184-€-Block, heller Akzent bei „fast 1.500 €“.
