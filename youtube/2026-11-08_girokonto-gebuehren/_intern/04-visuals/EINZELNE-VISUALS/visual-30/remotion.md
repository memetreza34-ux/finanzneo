# Remotion-Spezifikation visual-30

MOTION_STANDARD: finanzneo-youtube-motion-v3

- Kapitel: Kapitel 2 — Ohne dein Ja kein neuer Preis
- Sprechtext-Bezug: Zeitstrahl 2019 bis 2026: verjährt bis 2022, ab Januar 2023 46 Monate mal 4 € ergibt 184 €; 2023 verjährt an Silvester.
- Inhaltlicher Brief (Phase 1 Content): Zeitstrahl mit Monatskästchen von 2019 bis Oktober 2026, jedes Kästchen ein rotes 4-€-Stück. 2019 bis 2022 werden grau und durchgestrichen („verjährt“). Bei „sechsundvierzig Monate“ zählen die Kästchen ab Januar 2023 hoch bis 46, sie werden grün. Bei „hundertvierundachtzig“ fließen sie zu „184 € zurückfordern“ zusammen. Bei „dringend“ leuchtet der Block 2023 (48 €) orange, ein Datum „31.12.2026“ erscheint; bei „für immer“ zeigt eine Zange, dass dieser Block sonst grau wird. Ergebnis 15 Frames stehen lassen. Hinweis: „Beispiel, vereinfacht“.

- Sprechtext: „Für Tom heißt das: Von Januar zweitausenddreiundzwanzig bis heute sind das sechsundvierzig Monate. Sechsundvierzig mal vier Euro. Das sind hundertvierundachtzig Euro, die Tom zurückfordern kann. Und jetzt wird es dringend. Die Gebühren aus zweitausenddreiundzwanzig verjähren am einunddreißigsten Dezember. Wer bis Silvester nichts tut, verliert dieses Geld für immer.“
- Startet bei: „Für Tom heißt das“ · beatCues: „Für Tom heißt das“ · „Von Januar“ · „sechsundvierzig Monate“ · „Sechsundvierzig mal“ · „hundertvierundachtzig“ · „dringend“ · „einunddreißigsten“ · „für immer“
- Bridge-Objekt: 2023. Die Jahreszahl 2023 ist die Grenze aus dem Beleg davor (visual-29, Marker „1. Januar 2023“); ab hier wird grün gezählt, und der Block 2023 ist am Ende das orange Stück. Die Kästchen haben dasselbe Rot wie das 4-€-Stück in visual-25.
- Viewer Change / Mechanik / Technik: siehe `motion-felder.json`.

## Konzepte

- Concept A: 94 einzelne Monatskästchen in einer langen Zeile. Genau, aber jedes Kästchen nur ca. 14 px breit, am Handy nicht lesbar.
- Concept B: Monatskästchen in acht Jahresblöcken (3 × 4), alte Jahre grau und durchgestrichen, offene Monate zählen grün und fliegen in einen Balken aus 46 Stücken; Stück 2023 orange mit Frist.
- Concept C: Abreißkalender mit Sanduhr bis 31.12. Gut für Dringlichkeit, zeigt aber weder 46 Monate noch 184 € als Menge.
- Chosen Concept: B. Ein Kästchen ist immer ein Monat und 4 €; Gruppierung nach Jahren hält die Kästchen groß (54,7 px) und macht die Verjährung pro Jahr sichtbar.

Abweichungen vom Brief: Die „Zange“ ist als graue Schraffur über dem Block 2023 umgesetzt (Vorschau, wie der Block nach Silvester aussähe), zusammen mit „sonst für immer weg“; eine Zange als Werkzeug wäre ohne Erklärwert. Das Datum „31.12.2026“ erscheint beim gesprochenen „einunddreißigsten“ statt schon bei „dringend“. Die 46 Kästchen bleiben im Zeitstrahl stehen; zum Balken fliegen Kopien, damit der Zeitstrahl lesbar bleibt.

## Keyframes

Bezug: geschätzte Dauer 552 Frames (160 Wörter/Min.).

- 10 % (Frame 55): 94 rote Kästchen, 2019 bis 2021 werden gerade grau.
- 35 % (Frame 193): 2019–2022 grau, durchgestrichen, „verjährt“; 46 Kästchen grün, Jahressummen, „46 Monate × 4 € =“.
- 65 % (Frame 359): Balken „184 € zurückfordern“, Block 2023 und sein Stück „48 €“ orange.
- 90 % (Frame 497): dazu „verjährt am 31.12.2026“.
- Ergebnis ab Frame 530: graue Schraffur über 2023, „sonst für immer weg“, 22 Frames still bis zum Überblenden.

## Timing

- Code: `animation.tsx`, Export `YouTubeVisual30Animation`, Prop `beats` (Frames ab Visual-Start).
- Schätz-Beats als Fallback: [0, 45, 124, 146, 214, 326, 405, 518] (11,25 Frames pro Wort).
- Grau ab „Von Januar“ Block für Block im 5-Frame-Takt, Strich +14 bis +30. Grün im 0,65-Frame-Takt (46 Kästchen in ca. 37 Frames). Flug startet frühestens, wenn alle grün sind; Kopien im 0,6-Frame-Takt, je 18 Frames.
- „dringend“, „einunddreißigsten“ und „für immer“ werden bei zu knapper Dauer vorgezogen (letzter Schritt spätestens Dauer − 8 − 12 − 15), damit das Ergebnis mindestens 15 Frames steht.
- Regeln: helles 2D über `DatenBuehne`, Fläche aus dem Video (weiß, Karte `useFlaeche().karte`). Kleinster Text 34 px (Jahressummen, Hinweis), Labels 40–52 px, Jahreszahlen 42 px, Hero „184 €“ 100 px.

## Hinweise / Annahmen

- Zahlen: Tom zahlt seit Januar 2019 4 € pro Monat ohne Zustimmung (visual-index.json → story). Stand Oktober 2026 (Video vom 08.11.2026). Rückwirkend ab 1. Januar 2023 (Verbraucherzentrale Hamburg, visual-29): 36 + 10 = 46 Monate × 4 € = 184 €; 2023 = 12 × 4 € = 48 €, verjährt mit Ablauf des 31.12.2026 (Regelverjährung drei Jahre ab Jahresende 2023). Code prüft 94 / 46 / 184 / 48.
- „Beispiel, vereinfacht“: Monatsgenaue Abbuchung, keine Zinsen, kein Teilmonat.
- SFX-Cues: leises Wisch-Geräusch beim Grauwerden (ab „Von Januar“), schnelle leise Ticks beim Grünzählen, weiches Einrasten beim Balken („hundertvierundachtzig“), dumpfer kurzer Warnton bei „dringend“.

## QA (Phase 1, Claude Code Opus 5.5, 08.11.2026)

- Gerendert mit Scratch-Entry (Fläche weiß, Sequence = Dauer + 8), Schätz-Beats, angesehen: Frames 20, 60, 140, 200, 240, 360, 420, 551; andere Beats (Dauer 480): Frames 460, 487. Handy-Größe (480 px) des Endbilds geprüft.
- Korrigiert nach Sichtung: Kopien verformten sich schon im Flug zu einem unruhigen Keil (jetzt Flug als Kästchen, Strecken erst am Ziel), Schraffur im Balken machte „48 €“ schwer lesbar (Schraffur nur noch im Zeitstrahl), Orange war vom Ausgangs-Rot schwer zu unterscheiden (Rahmen um den Block 2023), Jahressumme 2023 stieß an den Rahmen (tiefer gesetzt).
- Hold: Frames 531 und 551 bytegleich.
- Nicht geprüft: Vollclip-Wiedergabe, echtes Voiceover-Timing, Schnitt neben dem echten Beleg visual-29.
