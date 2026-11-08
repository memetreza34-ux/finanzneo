# Remotion-Spezifikation visual-25

MOTION_STANDARD: finanzneo-youtube-motion-v3

- Kapitel: Kapitel 2 — Ohne dein Ja kein neuer Preis
- Sprechtext-Bezug: Toms Entgelte: 6,90 € vereinbart, 4 € ohne Zustimmung; mal zwölf ergibt 48 € im Jahr.
- Inhaltlicher Brief (Phase 1 Content): Toms Balken „10,90 € im Monat“ (Entgelte). Bei „gehört gar nicht der Bank“ teilt er sich wertgenau in 6,90 € (grau, „vereinbart“) und 4,00 € (rot, „nie zugestimmt“). Bei „vier Euro mehr“ hebt sich das rote Stück leicht ab. Bei „mal zwölf“ vervielfältigt sich das rote Stück zu zwölf Stücken und stapelt sich zu „48 € im Jahr“. Ergebnis mindestens 15 Frames stehen lassen. Hinweis: „Beispiel“.

- Sprechtext: „Jetzt kommt der Teil, den kaum jemand kennt: Ein Teil von Toms Gebühren gehört gar nicht der Bank. Tom hat der Erhöhung von zweitausendneunzehn nie aktiv zugestimmt. Das heißt: Die vier Euro mehr im Monat hat seine Bank ohne Grundlage kassiert. Vier Euro mal zwölf. Das sind achtundvierzig Euro im Jahr.“
- Startet bei: „Jetzt kommt der Teil“ · beatCues: „Jetzt kommt der Teil“ · „gehört gar nicht“ · „nie aktiv zugestimmt“ · „vier Euro mehr“ · „Vier Euro mal“ · „achtundvierzig“
- Bridge-Objekt: Entgelte. Zeile „Toms Entgelte im Monat“ über dem Balken mit derselben Zahl 10,90 € wie die Folie „Grundpreis im Monat“ (visual-14); das Rot des 4-€-Stücks läuft in visual-30 als Monatskästchen weiter.
- Viewer Change / Mechanik / Technik: siehe `motion-felder.json`.

## Konzepte

- Concept A: Ein Balken 10,90 € wird bei 6,90 € geteilt, das rote 4-€-Stück wird zwölfmal kopiert und schließt sich zu einem Jahresbalken 48 €.
- Concept B: Zwölf Kalenderblätter mit je einer roten 4-€-Münze, die in einen Topf fallen. Anschaulich, aber Münzen sind keine wertgenaue Länge, und der Monatspreis 10,90 € als Ganzes fehlt.
- Concept C: Kreisdiagramm 10,90 € mit rotem Segment 4 € (36,7 %), danach Zähler bis 48 €. Der Anteil ist gut sichtbar, aber die Multiplikation mal zwölf bleibt eine reine Zahl ohne Form.
- Chosen Concept: A. Teilung und Vervielfachung sind beides Längen auf einer €-Skala; das rote Stück bleibt dasselbe Objekt vom ersten bis zum letzten Beat.

Abweichungen vom Brief: Die Beschriftungen „vereinbart“ / „nie zugestimmt“ kommen beim Satz „nie aktiv zugestimmt“ statt schon bei „gehört gar nicht“, damit beide Sätze einen eigenen sichtbaren Schritt haben. Die Vervielfachung startet bei „Vier Euro mal“ (ein Wort früher als „mal zwölf“), weil Skalenwechsel und zwölf Kopien rund 58 Frames brauchen und bis „achtundvierzig“ fertig sein müssen. 48 € auf der großen Skala wären 6.720 px breit; deshalb gleitet die ganze Zeile vor dem Kopieren auf 1 € = 32 px, alle Längen bleiben dabei im selben Verhältnis.

## Keyframes

Bezug: geschätzte Dauer 582 Frames (160 Wörter/Min.).

- 10 % (Frame 58): grauer Balken „10,90 €“, darüber „Toms Entgelte im Monat“.
- 35 % (Frame 204): Schnitt bei 6,90 €, rechtes Stück rot „4,00 €“.
- 65 % (Frame 378): „vereinbart“ / „nie zugestimmt“, das rote Stück leicht abgehoben.
- 90 % (Frame 524): kleine Skala, „× 12“, zwölf rote 4-€-Kacheln Jan bis Dez in einer Reihe mit Lücken.
- Ergebnis ab Frame 551: geschlossener roter Jahresbalken „48 € im Jahr“, 31 Frames still bis zum Überblenden.

## Timing

- Code: `animation.tsx`, Export `YouTubeVisual25Animation`, Prop `beats` (Frames ab Visual-Start).
- Schätz-Beats als Fallback: [0, 146, 270, 338, 461, 529] (11,25 Frames pro Wort).
- Nach „gehört gar nicht“ (T): Linie T bis T+10, Rot T+4 bis T+14, Wertewechsel T+8 bis T+18. Jeder spätere Schritt wartet, bis der vorherige fertig ist.
- „Vier Euro mal“ (Z): Skalenwechsel Z bis Z+20, „× 12“ ab Z+16, Kopien ab Z+16 im 2-Frame-Takt, je 20 Frames (fertig Z+58).
- „achtundvierzig“: Lücken schließen sich in 14 Frames, Ergebnis 12 Frames später fertig; liegt das Wort zu spät, zieht der Code das Ergebnis vor (Dauer − 8 − 14 − 12 − 15), damit es mindestens 15 Frames steht.
- Regeln: helles 2D über `DatenBuehne`, Fläche aus dem Video (weiß), keine Szenenüberschrift. Kleinster Text 34 px (Monatsnamen, „Beispiel“), Labels 44–48 px, Hero 112/120 px.

## Hinweise / Annahmen

- Zahlen: Tom ist ein Rechenbeispiel (visual-index.json → story): 6,90 € vereinbart, 2019 auf 10,90 € erhöht, nie zugestimmt. 10,90 − 6,90 = 4,00 €; 4 € × 12 = 48 €. Code prüft beides.
- SFX-Cues: leiser Schnitt-Klick bei „gehört gar nicht“, zwölf sehr leise Tick-Laute beim Kopieren (ab „Vier Euro mal“ + 16), weicher Abschlusston bei „achtundvierzig“.

## QA (Phase 1, Claude Code Opus 5.5, 08.11.2026)

- Gerendert mit Scratch-Entry (Fläche weiß, Sequence = Dauer + 8 wie in `YouTubeVideo`), Schätz-Beats, angesehen: Frames 20, 175, 300, 360, 470, 476, 485, 500, 535, 589; andere Beats (Dauer 500): Frame 484. Handy-Größe (480 px) des Endbilds geprüft.
- Korrigiert nach Sichtung: Kopien flogen diagonal über „nie zugestimmt“ (jetzt erst nach unten, dann seitlich), Text auf fliegenden Kacheln überlagerte sich (erscheint jetzt erst bei Landung), „nie zugestimmt“ wanderte beim Skalenwechsel über das rote Stück (jetzt kurz ausgeblendet).
- Hold: Frames 551 und 581 bytegleich.
- Nicht geprüft: Vollclip-Wiedergabe, echtes Voiceover-Timing, Schnitt neben den Nachbar-Visuals im laufenden Video.
