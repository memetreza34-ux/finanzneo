# Remotion-Spezifikation visual-04

MOTION_STANDARD: finanzneo-youtube-motion-v3

- Kapitel: Kapitel 1 — Was dein Konto wirklich kostet
- Sprechtext-Bezug: Toms Konto: 10,90 € im Monat mal zwölf ergibt 130,80 € im Jahr.
- Inhaltlicher Brief (Phase 1 Content): Toms Kontopreis „10,90 € im Monat“ steht groß. Bei „aufs Jahr“ legen sich zwölf gleiche Monatskacheln zu 10,90 € nebeneinander (Januar bis Dezember). Bei „mal zwölf“ schieben sie sich zu einem Jahresbalken zusammen, der Wert zählt exakt auf „130,80 € im Jahr“. Ergebnis mindestens 15 Frames stehen lassen. Kleiner Hinweis: „Beispiel“.

## Motion (finanzneo-motion-director)

- Viewer Change: Toms Kontokarte steht groß in der Mitte. Bei „zehn Euro neunzig“ rückt sie nach oben links, darunter steht groß „10,90 € im Monat“ und eine erste Monatskachel „Jan“ mit 10,90 €. Bei „aufs Jahr“ legen sich elf weitere gleiche Kacheln bis „Dez“ daneben. Bei „mal zwölf“ erscheint „× 12“; die Kacheln werden von links nach rechts kräftig rot und schließen ihre Lücken, über der Füllkante zählt die Summe in exakten Schritten (10,90 €, 21,80 €, … 130,80 €). Bei „hundertdreißig“ ist es ein einziger Jahresbalken mit „130,80 € im Jahr“.
- Absicht: Der kleine Monatspreis soll sichtbar zum Jahrespreis werden: zwölf gleiche Stücke, die zusammen einen langen Balken ergeben. So versteht man ohne Rechnen, warum 10,90 € im Monat 130,80 € im Jahr sind.
- Technik: Eine €-Skala für Kacheln und Balken: 130,80 € = 1.600 px, ein Monat (10,90 €) = 133,3 px. Jede Kachel hat ihren festen Platz auf der Skala; anfangs trennt sie eine 14-px-Lücke, beim Verschmelzen schließt sie die Lücke, wechselt von hellem zu kräftigem Rot und ihre Ecken werden innen gerade. Die Welle läuft von Jan bis Dez zwischen „mal zwölf“ und „hundertdreißig“; über der Füllkante steht die laufende Summe, immer exakt n × 10,90 € (keine Zwischenwerte). Danach verschwinden die Kachelwerte und „130,80 € im Jahr“ (132 px) steht im Balken; die Monatsnamen bleiben als Skala darunter. Kontokarte (Bridge „Konto“) gleitet von groß-mittig nach oben links.
- Signatur: Kamera still · Layout Kontokarte und Monatspreis oben links, zwölf Monatskacheln über die volle Inhaltsbreite darunter, Monatsnamen als Skala · Transformation zwölf getrennte Monatskacheln schließen sich von links nach rechts zu einem Jahresbalken, die Summe läuft an der Füllkante mit
- Beat-Cues: „Fangen wir mit Toms Konto“ · „zehn Euro neunzig“ · „aufs Jahr“ · „mal zwölf“ · „hundertdreißig“
- Sichtbare Zustände:
  1. Toms Konto
  2. 10,90 € im Monat, erste Monatskachel
  3. Zwölf Monatskacheln Jan bis Dez
  4. × 12: Kacheln verschmelzen, Summe zählt mit
  5. 130,80 € im Jahr

