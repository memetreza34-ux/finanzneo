# finanz.lehre komplett analysiert (14.11.2026)

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Arman wollte, dass ich finanz.lehre auf Instagram komplett durchgehe, die 3 stärksten Videos von A bis Z auseinandernehme, eines 1:1 nachbaue und daraus ein eigenes Design ableite.

## Kanal
- Instagram @finanz.lehre: 58 Beiträge, 44.800 Follower, Untertitel „Jeden Tag Börsennews“.
- Die 30 neuesten Reels haben 26.000 bis 418.000 Aufrufe (Median ≈ 50.000). Gepostet wird täglich.
- Zwei Formate: **Börsennews** (Monolog, eine Eule) und **Erklär-Dialog** (graue Schüler-Eule fragt, braune Lehrer-Eule antwortet).

## Die 3 analysierten Reels (je Sekunde ein Bild + Whisper-Transkript)

| Reel | Aufrufe | Länge | Format | Tempo | harte Schnitte |
|---|---|---|---|---|---|
| Lohnt sich das neue Altersvorsorgedepot? (08.11.) | 418.000 | 116 s | Erklär-Dialog | 184 Wörter/Min | 12 |
| Folgen der US-Wahlen kurz erklärt (04.11.) | 307.000 | 85 s | Börsennews | 152 Wörter/Min | 2 |
| Kleiner Techcrash. Was ist passiert? (05.11.) | 177.000 | 71 s | Börsennews | 171 Wörter/Min | 2 |

## So schreibt er das Skript
1. **Hook = die Nachricht oder die Frage, sofort.** „Trump verliert die Midterms haushoch. Das sind die Auswirkungen auf die Börse, kurz erklärt.“ / „Der Abverkauf bei KI-Aktien wird langsam ungemütlich. Was passiert hier gerade?“ / „Lohnt sich eigentlich das neue Altersvorsorgedepot?“
2. **Fakten mit Zahlen, Satz für Satz:** jeder Satz hat genau eine Zahl oder einen Namen, der sofort im Bild erscheint (−5,79 %, 27 %, 54 : 44, 5 Bio. $).
3. **Wendepunkt als Frage:** „Doch was bedeutet das langfristig für die Börse?“, „Heißt das, es wird weniger in KI investiert? Eher nicht.“ Im Dialog-Format fragt die Schüler-Eule: „Wo ist der Haken?“, „Und wenn ich vorher sterbe?“
4. **Historie/Statistik als Einordnung:** „Seit 1950 … in allen 19 Fällen höher“, „Fear & Greed 27 … drei Jahre später jedes Mal im Plus“.
5. **Abschwächung + eigene Einschätzung:** „Natürlich garantieren historische Entwicklungen keine …“, „Meine Einschätzung? …“, „Das ist keine Anlageberatung.“
6. **CTA:** „Folge Finanzlehre für mehr Börsennews.“ Dazu erscheint eine Profil-Karte mit „+ FOLGEN“, die zu „GEFOLGT“ umspringt.

## So sieht es aus
- **Fläche:** helles Studio-Grau (#F2F2F4), unten leicht rosa-grauer „Boden“, auf dem die Figur steht.
- **Kopfzeile (Börsennews):** links „BÖRSENNEWS“, rechts das Datum in Gold, darunter eine dicke schwarze Linie mit Goldkante. Sie bleibt das ganze Video.
- **Obere Hälfte = Infografik**, die sich mit jedem Satz ändert:
  - echte Firmenlogos im Raster mit **roten bzw. grünen Wert-Schildern** („−6,37 %“)
  - **goldene Riesenzahl** in schmaler fetter Schrift („−1.650 MRD. $“), darüber eine kleine schwarze Zeile
  - **weiße Chart-Karten** mit dünnem Rahmen (Linien- und Balkencharts, Häkchen-Raster „1950 … 2022“)
  - Tachometer (Fear & Greed), 3D-Karten (Texas, USA-Wahlkarte), 3D-Kongress-Sitzverteilung, Gebäude-Fassaden als Kulisse
  - flache Cartoon-Icons mit dicker schwarzer Kontur (Lupe, Buch, Daumen, Glaskugel, Kran mit Stopp-Schild)
  - Fotos echter Personen als Karte mit Namenszeile
- **Mitte:** ein Wort im Takt der Sprache. In den News gelb mit schwarzer Kontur (klein, ≈ 60 px), im Dialog schwarz, kursiv und schmal (≈ 90 px).
- **Untere Hälfte:** die Eule (Moderator) mit wechselnden Gesten. Bei großen Grafiken wird sie klein oder verschwindet.
- **Bewegung:** Elemente ploppen mit leichtem Überschwingen auf, Zahlen zählen hoch, Charts zeichnen sich, Kamera zoomt in Kulissen. Ungefähr **jede Sekunde neue Info**, aber kaum harte Schnitte: Es ist eine Bühne, auf der Dinge kommen und gehen.
- **Dialog-Format:** Schaubild-Karten mit weichem Pastell-Schimmer (Balken „Du zahlst / Staat“, Zeitstrahl „Sparen → 65 → in Raten → 85“). Sie bauen sich auf, und Zustände wechseln mit Häkchen bzw. Kreuz.

## Warum es funktioniert
1. **Tagesaktuell + sofort konkret:** Datum im Kopf, die Nachricht im ersten Satz.
2. **Jede Zahl wird sichtbar.** Was gesagt wird, steht im selben Moment als Zahl, Logo oder Schild im Bild.
3. **Ruhige Bühne statt Diashow:** Kopfzeile, Figur und Wort bleiben, nur die Infografik wechselt.
4. **Wiedererkennung durch die Figur:** Das ist der einzige Teil, den wir nicht übernehmen (kein Maskottchen).

## Nachbau + eigenes Design
`reels/2026-11-16_bis_2026-11-22/reel-04_nachbau-boersennews/BoersenNews.tsx` (verworfen, nicht mehr im Repo), eigenes Skript (Nvidia-CEO-Rücktritt) im Börsennews-Aufbau:
- `BoersenNewsNachbau`: Technik 1:1 (helles Studio, Kopfzeile BÖRSENNEWS + Gold, Wert-Schilder, goldene Riesenzahl, Chart-Karten, Namenskarten, gelbes Wort, Moderator-Zone als Platzhalter).
- `BoersenNewsFinanzNeo`: **eigenes Design.** Gleiches Gerüst, aber Kopfzeile „FINANZNEO · BÖRSENNEWS“ mit FinanzNeo-Grün statt Gold, keine Figur, dafür ist die Infografik größer und mittig, das Wort schwarz und kursiv groß, Quellen klein unten.

Bewusst nicht übernommen: die Eulen, seine Texte und seine Kulissen-Grafiken. Echte Firmenlogos und Personenfotos sind im Nachbau durch Wortmarke bzw. Initialen ersetzt. Für echte Logos und Fotos müssen Nutzungsrechte bzw. die Logo-Richtlinien geprüft werden.
