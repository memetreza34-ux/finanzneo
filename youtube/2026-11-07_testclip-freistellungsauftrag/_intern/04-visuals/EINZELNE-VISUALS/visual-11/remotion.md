# Remotion-Spezifikation visual-11

MOTION_STANDARD: finanzneo-youtube-motion-v3

- Kapitel: Kapitel 2 — So holst du es dir
- Sprechtext: „Schau dir Lena an. Ohne Auftrag gehen von fünfhundert Euro rund hundertdreißig weg. Mit Auftrag bleiben ihr die vollen fünfhundert. Das sind rund hundertdreißig Euro mehr im Jahr, nur durch ein Formular.“
- Inhaltlicher Brief (Phase 1 Content): Zwei große Balken aus je 500 € Zinsen untereinander, Beschriftung „Ohne Auftrag“ und „Mit Auftrag“. Beim Wort „hundertdreißig“ schrumpft der obere Balken wertgenau auf 368,13 €, der abgeschnittene Teil mit der Beschriftung „Steuerabzug“ (131,87 €, gerundet „rund 130 €“) färbt sich rot und fällt ab. Beim Wort „vollen“ leuchtet der untere Balken grün und bleibt bei „500 €“. Bei „Formular“ erscheint daneben die Differenz „+130 €“. Ergebnis mindestens 15 Frames stehen lassen. Kleiner Hinweis: „Beispiel, ohne Kirchensteuer“.

- Startet bei: „Schau dir Lena an“ · Stufen bei: „Schau dir Lena an“ · „Ohne Auftrag“ · „hundertdreißig“ · „Mit Auftrag“ · „vollen“ · „hundertdreißig“ (das zweite) · „Formular“
- Bridge-Objekt: Freistellungsauftrag. Das Wort steht von Frame 0 an neben „Mit Auftrag“, im selben gelben Marker (`rgba(255, 210, 70, 0.72)`) wie der Textmarker im Gesetzestext von visual-10, wo genau dieser Begriff vorkommt.
- Viewer Change: Zwei gleich lange Balken mit je 500 € werden zu einem geschnittenen Balken (368,13 € plus Lücke „Steuerabzug, rund 130 €“) und einem vollen grünen Balken (500 €). Das Stück, das oben fehlt, ist unten dunkelgrün markiert und als „rund +130 € mehr im Jahr“ benannt.
- Animation Intent: Der Vergleich soll ohne Rechnen verständlich werden. Beide Balken starten gleich lang, und das Stück, das oben als Steuer abfällt, ist exakt das Stück, das unten bleibt. So sieht man, dass allein das Formular den Unterschied macht.
- Mechanik: tax-slice-cut-falls-off-compare-kept-bar
- Technik-ID: two-equal-interest-bars-red-slice-drops-leaving-labelled-gap-green-bar-keeps-it
- Composition Family: cut-bar-comparison
- Motion Signature Camera: still
- Motion Signature Layout: zwei Balken über die volle Inhaltsbreite untereinander auf einer €-Skala, Ergebnis im markierten Stück des unteren Balkens
- Motion Signature Transformation: rotes Stück fällt aus dem oberen Balken und hinterlässt eine Lücke, das gleich breite Stück wird unten markiert

## Konzepte

- Concept A: Waterfall (500 € − 125 € − 6,87 € = 368,13 €) neben einer vollen 500-€-Säule. Korrekt, zeigt aber Abgeltungsteuer und Soli getrennt, obwohl der Satz nur „rund hundertdreißig“ sagt, und verlangt Rechnen.
- Concept B: Zwei waagrechte Balken auf einer €-Skala. Das rote Stück fällt ab und hinterlässt eine beschriftete Lücke, unten wird dasselbe Stück markiert.
- Concept C: Zwei Geldtöpfe, aus einem läuft eine Scheibe zum Finanzamt. Anschaulich, aber das Finanzamt ist bereits Thema von visual-04, und senkrechte Töpfe lassen weniger Platz für die Beschriftung.
- Chosen Concept: B. Es entspricht dem Brief, ist stumm verständlich, und die Gleichheit „oben fehlt = unten bleibt“ ist direkt als Länge sichtbar.

Das Stück fällt hinter dem unteren Balken aus dem Bild, statt zwischen den Zeilen liegen zu bleiben. Läge es im Zwischenraum, stünde es direkt über dem Balken „Mit Auftrag“ und sähe aus wie ein Teil davon. Die Beschriftung bleibt deshalb in der Lücke der oberen Zeile stehen.

Abweichung vom Brief: „+130 €“ steht nicht neben dem Balken, sondern im markierten Stück. So kann der Balken die volle Inhaltsbreite nutzen, und die Zahl steht genau unter der Lücke. Über „+130 €“ steht „rund“, darunter „mehr im Jahr“, weil der genaue Wert 131,87 € ist und der Sprechtext es so sagt. Die Beats „Ohne Auftrag“, „Mit Auftrag“ und das zweite „hundertdreißig“ sind ergänzt, damit zwischen „vollen“ und „Formular“ (acht Wörter) ein sichtbarer Schritt liegt.

## Keyframes

Bezug: geschätzte Dauer 406 Frames.

- Keyframe 10 % (Frame 41): beide Balken neutral bei 500 €, „Freistellungsauftrag“ im Marker.
- Keyframe 35 % (Frame 142): Schnittlinie zeichnet sich bei 368,13 €, das Stück färbt sich rot.
- Keyframe 65 % (Frame 264): oberer Balken 368,13 € mit Lücke, unterer Balken grün bei 500 €.
- Keyframe 90 % (Frame 365): Schnittlinie läuft bis unten, das Stück ist dunkelgrün markiert, das Ergebnis steht noch aus.
- Letzter Frame (405): „rund +130 €“ im markierten Stück, darunter „mehr im Jahr“, Haken am Formular.

## Timing

- Code: `animation.tsx`, Export `YouTubeVisual11Animation`, Prop `beats` (Frames ab Visual-Start, aus `beatCues`).
- Schätz-Beats als Fallback (142 Wörter/Min. = 12,68 Frames pro Wort, 32 Wörter): [0, 51, 139, 165, 228, 292, 393], Dauer 406 Frames. Nach dem echten Voiceover liefert `timeline.json` die Beats, der Code bleibt unverändert.
- Abfolge nach dem ersten „hundertdreißig“ (Frame T): Linie T bis T+8, Rot T+2 bis T+10, Zählen T+6 bis T+26, Fallen T+12 bis T+34.
- Abstände: Grün startet frühestens nach dem Fallen, die Markierung nach dem Grün (18 Frames), das Ergebnis nach der Markierung (14 Frames).
- Hold: Das Ergebnis braucht 10 Frames und steht danach mindestens 15 Frames. „Formular“ ist das letzte Wort; liegt es zu spät, zieht der Code das Ergebnis vor (`Dauer − 8 Überblenden − 10 − 15`). Mit den Schätz-Beats startet es deshalb bei Frame 381 statt 393. Die sichtbare Dauer liest der Code aus `useVideoConfig` (Sequence des Visuals).
- Regeln: helles 2D über `DatenBuehne`, Fläche aus dem Video (weiß, Regel V3), keine Szenenüberschrift, keine Untertitel. Inhalt 1.600 px breit (83 %), vertikal etwa y 150 bis 910. Kleinster Text 34 px (Hinweis), Labels mindestens 40 px, Hero 112 px.

## Hinweise / Annahmen

- Zahlen und Skala: siehe `data-notes.md`. Der Soli wird nach § 4 SolzG auf volle Cent abgerundet (6,87 €).
- Zustände: 500 € und 500 € → Schnitt und rotes Stück → Lücke und 368,13 € → grüner Balken 500 € → markiertes Stück → rund +130 € mehr im Jahr.
- SFX-Cues: sehr leiser Schnitt-Klick bei „hundertdreißig“, kurzes leises Fallgeräusch ab „hundertdreißig“ + 12 Frames, optional heller Bestätigungston bei „Formular“. Nichts, was mit der Stimme konkurriert.

## QA (Phase 1, Claude Code Opus 5.5, 07.11.2026)

- Gerendert über `out/testclip-v11-qa/entry.tsx` (nicht versioniert), Fläche weiß, Sequence wie in `YouTubeVideo` (Dauer + 8 Frames), Schätz-Beats.
- Stills geprüft: Frames 5, 142, 164, 180, 264, 365, 405 in `out/testclip-v11-qa/final/` (dort auch 41, 300, 380, 391). Handy-Größe (480 px breit) Frame 405 in `out/testclip-v11-qa/final-handy/`.
- Nachtrag Rundung (§ 4 SolzG, 368,13 € statt 368,12 €): Danach wurde nur Frame 405 neu gerendert und angesehen (`out/testclip-v11-qa/final-rundung/`). Die übrigen Stills zeigen noch den alten Wert und die um 0,03 px andere Schnittkante.
- Hold: Frame 391 und 405 sind bytegleich, das Ergebnis steht also mindestens 15 Frames still.
- Andere `beats`: Testkomposition mit anderen Beats (Dauer 470, „Formular“ bei 430), Frames 425 und 445 in `out/testclip-v11-qa/final-beats/`. Das Ergebnis folgt dem Beat, der Vorzieh-Schutz greift nicht.
- Geprüft: Werte und Längen, keine Überlappung oder Anschnitte, kein vorzeitiges Ergebnis, das fallende Stück scheint nicht durch den zurückgenommenen Balken, lesbar auf Weiß und in Handy-Größe.
- Nicht geprüft: Vollclip-Wiedergabe (nur Stills, 8 GB RAM), echtes Voiceover-Timing, Schnitt neben dem echten Beleg-Visual im laufenden Video.
