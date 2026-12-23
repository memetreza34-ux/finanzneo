# FinanzNeo V2: bisherige Bildwelt weiterentwickelt, Phase 09C2, 23.12.2026

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Entwurf ohne Freigabe: sechs Standbilder und zwei stumme Bewegungsproben. Produktionen, `src/shorts/` und Stilregeln sind unverändert. Die Urteile stammen von Claude, der die Bilder auch gebaut hat.

## 1. Bilder

| Tafel | Inhalt |
|---|---|
| ![Vergleich](bilder/phase-09c2/tafel-vergleich.jpg) | Zwei alte Szenen und ihre V2-Fassung, gleiche Aussage, gleiche Quelle |
| ![Übersicht](bilder/phase-09c2/tafel-uebersicht.jpg) | Alle sechs neuen Standbilder |
| ![Handy](bilder/phase-09c2/tafel-handy.jpg) | Verkleinert mit nachgestellter App-Oberfläche |
| ![C1](bilder/phase-09c2/C1-automat-bildfolge.jpg) | Bewegungsprobe C1, 4,6 s: Lena und der Automat |
| ![C2](bilder/phase-09c2/C2-pizza-bildfolge.jpg) | Bewegungsprobe C2, 4,9 s: Pizza wird zur Kostenrechnung |

Einzelbilder: [1](bilder/phase-09c2/S1-supermarkt.jpg) · [2](bilder/phase-09c2/S2-automat.jpg) · [3](bilder/phase-09c2/S3-aktie.jpg) · [4](bilder/phase-09c2/S4-tresor.jpg) · [5](bilder/phase-09c2/S5-pizza.jpg) · [6](bilder/phase-09c2/S6-bank-lang.jpg). Volle Größe und MP4s: `/Volumes/FinanzNeo-Arbeit/renders/design-09c2/`. Code: `sandbox/design-09c2/`.

## 2. Was die alten Shorts zeigen

Angesehen wurden Girokonto, Umtausch, Streichpreis, Geld abheben, Paket und ETF/Nvidia mit je 14 Bildern über die ganze Länge, dazu ein Einzelbild aus Inflation. Für Inflation ist im Repo keine ausdrückliche Freigabe gefunden worden.

**Trägt und bleibt:** dicke dunkle Kontur, zwei Schattentöne, Gegenstände mit Gefühl, trockener Humor, Neon-Grün, lesbare Untertitel und Quellen. Am stärksten sind Pulli, Elefant, Automat, Bankkarte, der zerbrochene Nvidia-Chip und der ETF-Korb.

**Wiederholt sich zu oft:**
- immer dieselbe Bühne: Neon-Linie als Boden, Kamera frontal, gleiche Entfernung
- dunkelgrüne Nacht als Hintergrund in allen sechs
- drei Textebenen gleichzeitig: Titel, große Zahl, Untertitel
- Motive werden ausgetauscht, statt sich zu verwandeln; fast jede Szene fährt rechts hinein und links hinaus
- kleine Figuren im unteren Drittel, darüber Leere
- Euro-Münzen als Füllmittel

**Einengende Regeln in `docs/FINANZNEO-SHORTS-STIL.md`:** feste Zonen für Titel, Zahl und Bühne; Linie immer als Boden; genau ein Motiv; feste Ein- und Ausfahrt; zweizeiliger Titel mit grünem Balken. Sinnvoll bleiben die feste Lage von Untertitel und Quelle und die Belegpflicht. Geändert wurde an den Regeln nichts.

## 3. Vorhandene Möglichkeiten im Repo

| Baustein | Kann | Einsatz in fertigen Shorts |
|---|---|---|
| `kern.tsx` | Szene rein/raus, Aufwachsen, Beleg mit Marker, Linienchart, Zahl, Titel, Untertitel | überall, trägt fast alles |
| `motive.tsx` | rund 150 gezeichnete Motive aus allen Shorts | je Short neue, kaum Wiederverwendung |
| `welt.tsx` | 10 Orte × 4 Tageszeiten × 3 Wetter | in keinem fertigen Short |
| `figuren.tsx` | 10 Menschen, Hund, 9 Posen, 5 Münder | in keinem fertigen Short |
| `bewegung.tsx` | Kamerafahrt, Reißschwenk, Springtext, Flugbahn, Funken, Wegflug, Konfetti, 3D-Objekte | in keinem fertigen Short |
| einzelne Shorts | Schrumpfen, Schmelzen, Bauplan, Waage, Kette, Taxameter | jeweils einmal |

Die Menschen aus `figuren.tsx` eignen sich für Totalen. Für Nahaufnahmen fehlen Augenweiß, Lider, Brauen, Nase und Finger. Die Welten liefern Kulissen, aber keine Perspektive.

## 4. Was V2 ergänzt

Neu gezeichnet in `sandbox/design-09c2/v2.tsx`:

1. **Licht aus einer Richtung:** `Form` schattiert jede Fläche automatisch.
2. **Gesichter:** Lider oben und unten, Blickrichtung, einzeln bewegliche Brauen, sieben Münder. Gilt für Menschen und Gegenstände.
3. **Hände:** offen, greifend, zeigend, ziehend, mit Fingern und Manschette.
4. **Neon-Linie handelt mit:** Füllstand im Wagen, Leuchtstreifen, Verbindung zur Aktie, Schnitt durch die Pizza, Weg der Zinsen. Sie ist nicht mehr immer der Boden.
5. **Zahlen gehören zum Ort:** Ladenschild, Bildschirm, Klemmbrett, Kassenbon, Fähnchen.
6. **Freie Perspektive:** Gang mit Fluchtpunkt, Anschnitt, Froschblick, Blick von innen, Vogelperspektive, Querschnitt.
7. Fest bleiben nur Untertitel, Quelle und Zeichen.

Keine Münze als Held. Kleine Münzen gibt es nur in Bild 6, dort sind sie der gezählte Zins.

## 5. Die sechs Bilder

| Bild | Aussage | Warum so | Beleg |
|---|---|---|---|
| 1 Supermarkt | Hunderter von 2020 kauft heute 79 € | Schein bleibt gleich groß, Regalpreis steigt, Wagen ist zu 79 % gefüllt | wie Original; Preisschild ist Beispiel |
| 2 Automat | Gebühr 1,95 bis 6 € | eine Hand gibt, die andere fordert | wie Original |
| 3 Aktie | ein Anteil von 1.000 | genau 1.000 Fenster gezeichnet, eines leuchtet | Modell |
| 4 Wirecard | 1,9 Mrd. € fehlen | Blick aus dem leeren Tresor | [bpb](https://www.bpb.de/kurz-knapp/hintergrund-aktuell/562462/der-wirecard-skandal-und-die-bafin/); Sinnbild, es ging um Treuhandkonten |
| 5 Pizza | von 20 € bleiben 1,30 € | Stückgröße entspricht dem Betrag | Beispielrechnung; 7 % auf Speisen seit 1.1.2026, Getränke 19 % ([IHK Dresden](https://www.ihk.de/dresden/servicenavigation/presse-publikationen/meldungen/dauerhafte-steuersenkung-auf-speisen-seit-1-januar-in-kraft-6929266)) |
| 6 Bank (16:9) | Bank lebt vom Zinsunterschied | Querschnitt, Rohr wird von 4 € zu 1 € dünner | Modellrechnung |

Punkte aus dem Review: Budget bleibt konstant und Stückpreis steigt (Bild 1). Die Alt/Neu-Tafel vergleicht dieselbe Aussage mit fertigem Untertitel und Quelle. Nur freie Schrift (Inter, OFL). Dividende und Strom wurden nicht wieder verwendet, ihre Korrekturen bleiben offen. „Schlicht“ bleibt eigener Maßstab für Langvideos. Farbfeld, Druckwerkstatt und Modelltisch brachten in keiner der sechs Szenen einen Vorteil und wurden weggelassen.

## 6. Bewegung

- **C1:** Schein kommt heraus, die Automatenhand reicht ihn, Lena greift zu und freut sich, dann kommt die zweite Hand. Ihr Blick wandert, das Lachen kippt. Die Gebühr steht von Anfang an auf dem Schirm.
- **C2:** Neon-Schnitte teilen die Pizza, vier Hände ziehen ihren Anteil weg, der Bon zählt von 20 € auf 1,30 € herunter.

Beim Prüfen der Bildfolgen gefunden und behoben: verrutschte Pizzastücke am Anfang, Schein hing vor dem Start heraus, Gebühr erschien erst nach der Auszahlung, Untertitel verriet das Ende, Untertitel lag in Bild 3 und 5 unter der Symbolleiste.

## 7. Sinnvolle neue Bausteine (Liste, nichts eingebaut)

1. Gesicht mit Lidern, Brauen und Blick für alle Figuren
2. Hände und Arme, die wirklich greifen
3. automatische Schattierung und Lichtstimmung je Ort
4. Fluchtpunkt-Helfer für Gang, Hochhaus, Tresor
5. Teilen und Wegziehen mit echten Anteilen
6. Querschnitt: Wand öffnet sich
7. Pegel und Füllstand in Gegenständen
8. Zahlen auf Schildern, Schirmen und Bons, die mitzählen
9. Übergang über einen Gegenstand: hineinfahren, umklappen, verdecken
10. Dokument, das sich entfaltet und auf die Stelle fährt

9 und 10 sind Vorschläge und in dieser Phase nicht erprobt.

## 8. Prüfung am Handy und Aufwand

- Große Aussagen sind bei 300 Punkten Breite lesbar. Die Quelle ist es dort kaum, im Original ebenso wenig.
- Symbolleiste rechts: Untertitel sollte höchstens etwa 860 px breit sein. Die Simulation ist vereinfacht, keine echte App-Aufnahme.
- Gemessen: Standbild 1 bis 7 s, einmal 16 s beim ersten Aufruf; Clip 5 bis 10 s. Kein 3D, keine Bild-KI, keine Kosten.
- Der Aufwand liegt im Zeichnen: 57 bis 114 Zeilen je Szene, dazu der gemeinsame Baukasten. Ein ganzer Short mit 10 bis 14 solchen Szenen ist nicht erprobt. Realistisch sind wenige große Orte je Short, in denen die Kamera wandert.

## 9. Einschätzung

Die bisherige Welt ist entwicklungsfähig genug, ein neuer Grundstil ist nicht nötig. Der größte Gewinn kommt aus Nähe, Handlung und Ort, nicht aus Effekten.

**Schwächen:**
- Bild 6 ist das schwächste: ordentlich, aber flacher als die Shorts und näher an einem Kinderbuch. Für lange Videos fehlt noch der Beweis.
- Gesichter ähneln sich im Aufbau, alle Köpfe haben dieselbe Grundform. Es fehlen Alter und Körperformen.
- Bild 1 und 5 sind dicht. Bei schnellen Schnitten braucht das Auge länger.
- In C1 passiert in der letzten Sekunde wenig.
- Lena dreht sich nicht wirklich, der Kopf ist eine verschobene Frontansicht.
- Die V2-Bilder ersetzen die ruhige große Zahl. Ob das auf einen Blick besser ist, muss ein unabhängiger Betrachter sagen.
- Bild 4 zeigt einen realen Fall. Vor einer Produktion ist der heutige Stand der Strafverfahren zu prüfen.

## 10. Empfehlung

1. Arman und ChatGPT urteilen zuerst über Tafel „Vergleich“ und C1.
2. Bei Zustimmung in 09D nur entscheiden, was fest ist (Kontur, Licht, Gesicht, Untertitelzone) und was frei bleibt (Ort, Perspektive, Zahl).
3. In 09E Gesicht, Hände und Schattierung als neue Bausteine neben die alten legen, alte Shorts bleiben unberührt.
4. Phase 08: Bildplan je Short mit mindestens drei verschiedenen Entfernungen als Test.
5. Langvideo getrennt bewerten: „schlicht“ gegen V2 bei gleicher Aussage.
