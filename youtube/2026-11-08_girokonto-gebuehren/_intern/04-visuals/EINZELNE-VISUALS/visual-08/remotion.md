# Remotion-Spezifikation visual-08

MOTION_STANDARD: finanzneo-youtube-motion-v3

- Kapitel: Kapitel 1 — Was dein Konto wirklich kostet
- Sprechtext-Bezug: Spanne der Kontopreise von 0 € bis 780 € im Jahr, Grenze für günstig 60 €, Tom liegt bei 130,80 €.
- Inhaltlicher Brief (Phase 1 Content): Eine waagerechte €-Skala für Kontokosten pro Jahr. Bei „null Euro“ erscheint links ein grüner Punkt „0 €“, bei „siebenhundertachtzig“ wächst die Skala nach rechts bis „780 €“ (rot). Bei „Gehalt“ und „Miete“ zeigen zwei kleine Symbole über der Skala: dieselbe Leistung. Bei „zwölf Konten“ stapeln sich genau zwölf kleine grüne Punkte bei 0 €. Bei „sechzig Euro“ zieht sich eine grüne Linie „günstig bis 60 €“, bei „dreißig Euro“ eine zweite „junge Leute bis 30 €“. Bei „mehr als doppelt“ springt Toms Marker auf 130,80 € und eine Klammer zeigt den Abstand zu 60 €. Wertgenau skaliert. Quelle klein: „Stiftung Warentest, Stand 31.08.2026“.

## Motion (finanzneo-motion-director)

- Viewer Change: Tom (dieselbe Figur wie in den Bildern) steht groß mit „130,80 € im Jahr – Tom: genau im Schnitt“. Bei „null Euro“ rückt Tom klein nach oben rechts, links erscheint ein grüner Punkt „0 €“. Bei „siebenhundertachtzig“ wächst eine dicke €-Skala wertgenau bis zum roten Punkt „780 €“, mit Strichen bei 200, 400 und 600 €. Bei „Gehalt“ und „Miete“ erscheinen ein Geldschein „Gehalt rein“ und ein Haus „Miete raus“, darunter „dieselbe Leistung“. Bei „zwölf Konten“ fallen genau zwölf grüne Punkte auf 0 €: „12 Konten wirklich kostenlos“. Bei „sechzig Euro“ färbt sich die Skala bis 60 € grün und eine Linie führt zu „günstig bis 60 €“, bei „dreißig Euro“ bis 30 € dunkelgrün mit „junge Leute bis 30 €“. Bei „mehr als doppelt“ springt Tom auf 130,80 €; eine rote Klammer zeigt den Abstand zu 60 € („+70,80 €“), daneben „Tom: 130,80 € – mehr als 2 × 60 €“.
- Absicht: Der Durchschnitt soll aufgebrochen werden: Erst sieht man, wie riesig die Spanne von 0 € bis 780 € für dieselbe Leistung ist, dann wo „günstig“ endet – und dass Tom deutlich dahinter liegt, mehr als doppelt so teuer wie ein günstiges Konto.
- Technik: Eine waagerechte €-Skala: 780 € = 1.480 px (1 € = 1,897 px); 30 € = 57 px, 60 € = 114 px, 130,80 € = 248 px. Die Skala wächst in 30 Frames von 0 € bis 780 €, die Striche 200/400/600 € erscheinen, wenn die Kante sie erreicht. Zwölf Punkte (2 × 6) fallen gestaffelt auf 0 €. Die Grenzen 60 € und 30 € sind wertgenaue grüne Abschnitte auf der Skala mit Fallinie nach unten zum Label. Tom ist eine Figur mit drei Plätzen (groß mittig → klein geparkt oben rechts → Marker bei 130,80 € mit Stiel und Spitze); die Klammer läuft wertgenau von 60 € bis 130,80 € (+70,80 €). Gehalt/Miete treten ab „zwölf Konten“ zurück. Quelle: Stiftung Warentest, Stand 31.08.2026; Tom als Beispiel markiert.
- Signatur: Kamera still · Layout eine dicke €-Skala über die volle Inhaltsbreite in der Bildmitte, 0 € links, 780 € rechts; Punkte und Tom darüber, Grenz-Labels darunter, Gehalt/Miete oben rechts · Transformation Skala wächst von 0 € bis 780 €, Grenzen färben den kleinen günstigen Anfang grün, Tom springt aus der Ecke auf 130,80 € hinter die Grenze
- Beat-Cues: „Aber der Durchschnitt verdeckt“ · „null Euro“ · „siebenhundertachtzig“ · „Gehalt“ · „Miete“ · „zwölf Konten“ · „sechzig Euro“ · „dreißig Euro“ · „mehr als doppelt“
- Sichtbare Zustände:
  1. Tom: 130,80 € im Jahr, genau im Schnitt
  2. Günstigstes Konto: 0 €
  3. Teuerstes Konto: 780 € im Jahr
  4. Gehalt rein
  5. Miete raus – dieselbe Leistung
  6. Nur 12 Konten wirklich kostenlos
  7. Günstig bis 60 €
  8. Junge Leute bis 30 €
  9. Tom bei 130,80 €: mehr als doppelt so viel wie günstig

