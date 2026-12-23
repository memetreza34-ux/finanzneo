# Design-Referenzen, Phase 09A, 23.12.2026

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Bestandsaufnahme und Vorauswahl. Hier wird kein Stil entschieden und nichts am Designsystem geändert. Vorschläge zu Regeln in Abschnitt 10 gelten erst, wenn Arman sie annimmt.

## 1. Wie untersucht wurde

| Zeichen | Bedeutung |
|---|---|
| **A** | Original geöffnet, an zwei bis vier Stellen dichte Bildfolgen (alle 0,25 bis 0,5 s) angesehen. Nicht von Anfang bis Ende gesehen |
| **B** | 18 bis 24 Einzelbilder über das ganze Video verteilt, keine Aussage über Bewegung |
| **C** | nur Vorschaubild |
| **D** | nur frühere Analyse im Repo |
| **E** | nicht erreicht |

**Alles ohne Ton.** Zum Sound steht hier deshalb kein Urteil. Aufrufe sind Stand 23.12.2026 und sagen nichts darüber, ob die Gestaltung der Grund war. Es wurden keine fremden Videos geladen. Vorschaubilder liegen nur lokal, nicht im Repo.

## 2. Unsere Videos

Angesehen: 6 Shorts der Mix-2D-Reihe und Vorläufer, 2 weitere Shorts (Paket, Inflation), 8 Muster und Effektproben, 5 Langvideos. Dichte Bildfolgen von Geld abheben, ETF/Nvidia und Supermarkt.

### Was gut ist und bleiben sollte
| Eigenschaft | Beispiel |
|---|---|
| Ein Gegenstand spielt die Erklärung vor | Einkaufskorb füllt sich mit 1.249 Firmen und kippt; Waage zeigt, wer im ETF Gewicht hat |
| Metapher mit sichtbarer Pointe | Abo-Falle: kleiner Preiszettel wirft einen riesigen Jahresschatten |
| Der Ort erklärt selbst | Supermarkt: Laufweg von oben, Einkaufswagen früher und heute, Nahaufnahme in den leeren Korb |
| Große, sofort lesbare Zahl | alle Mix-2D-Shorts |
| Farben mit fester Bedeutung | Grün Gewinn, Rot Verlust |
| Echte Belege mit Quelle | Gesetzestext im Paket-Short |
| Eigene, einheitliche Zeichnung | Bank, Automat, Portemonnaie, Sparschwein |

### Was schwach wirkt
| Problem | Beispiel | Art |
|---|---|---|
| Immer dieselbe Bühne | Titelkasten, Zahl, Motiv auf der Linie, Wort, Logo. Ohne Text sind Geld abheben, Paket und Inflation kaum zu unterscheiden | Schablone |
| Motiv zu klein | Bühne von 610 bis 1340, also 38 % der Höhe. Das untere Fünftel ist fast leer | Komposition |
| Immer Halbtotale, frontal | keine Nahaufnahme, keine Aufsicht, nichts im Vordergrund | Komposition |
| Dreifacher Text | Titel, Riesenwort und Untertitel gleichzeitig; „fremd“ steht groß und klein zugleich da | Hierarchie |
| Szenen werden ausgetauscht, nicht verwandelt | Geld abheben bei 8,8, 13,2 und 18 s: alles fährt weg, kurz leere Straße, neues Motiv | Bewegung |
| Gegenstände mit Gesicht als Gewohnheit | Automat, Karte, Heizöltank, Strom, Geldschein, Paket, Shop | Repetitiv |
| Kein Licht, kaum Tiefe | Motive ohne Schlagschatten vor blassen Häusern | Zeichenstil |
| Beleg abgeschnitten oder winzig | § 475 BGB endet mitten im Satz | Handwerk |
| Menschen steif | Muster vom 21.12. | Handwerk |
| Langvideo „schlicht“ wie Folien | Emoji neben Linien-Icon auf Weiß, viel Leere, kaum Geschehen | Bildmaterial |
| Lange Standbilder | siehe Messung | Bewegung |

**Gemessener Stillstand** (ffmpeg `freezedetect`, 0,5 s, 360 px Breite): Abo-Falle-Vorschau 169 von 226 s, Supermarkt 61 von 398 s, Paket 12 von 69 s, Geld abheben 5 von 56 s, ETF 5 von 72 s, Inflation 3 von 74 s, Umtausch 0,5 von 59 s. Zwei Lehren: Die Shorts bewegen sich genug, wirken aber trotzdem gleich. Und das Supermarkt-Video erklärt mit wenig Bewegung mehr als mancher Short. **Mehr Bewegung ist also nicht die Lösung.**

**Verworfene Richtungen:** Arsenal (kleine Teile auf leerem Schwarz), Mindestlohn (eine Tabelle), KI-Bilder (stimmungsvoll, aber wie Agenturmaterial), WARUM-Format mit Papierfigur, schlicht als Short. Wichtig für Abschnitt 9: „Papier“ war schon einmal Teil einer Ablehnung.

## 3. Referenzen auf einen Blick

| Referenz | Ev. | Was sie zeigt | Taugt für uns |
|---|---|---|---|
| [Jonathan Jarvis, Crisis of Credit](https://www.youtube.com/watch?v=bx_LWm6_6tA) | A | feste Bildzeichen, ein wachsender Raum, Geld läuft durch Schalen | sehr |
| [John Naboye, Inflation, Explained](https://vimeo.com/525918429) | A | eine Münze rollt durch das ganze Video, Papier und Rasterdruck | sehr |
| [Hoog, exklusivster Club](https://www.youtube.com/watch?v=rAbe9QJD7LA) | A | ein Modellhaus auf dunklem Tisch, klappt auf | sehr |
| [Exploded Works, Electricity](https://www.youtube.com/watch?v=dV5WhAYSmkQ) | A | Schnittmodelle von Kraftwerk und Generator | sehr, für Technik |
| [How Money Works, Layoffs](https://www.youtube.com/watch?v=2zsPXbWKMwE) | A | Collage auf grüner Schneidematte, Schlagzeilen fallen ins Bild | sehr |
| [Ray Dalio, Economic Machine](https://www.youtube.com/watch?v=PHe0bXAIuk0) | A | Linie wird Kurve, ein Zahnrad wird zur ganzen Wirtschaft | sehr |
| [Kurzgesagt, Grundeinkommen](https://www.youtube.com/watch?v=kl39KHS07Xc) | A | Zimmer schiebt sich um die sitzende Figur; Apfel wird Orange | Prinzipien |
| [fern, iPhone Battery](https://www.youtube.com/watch?v=grBaH7LMnEY) | A | 3D, Realbild und Beleg in gleichem Licht | Lichtführung |
| [Branch Education, Tap to Pay](https://www.youtube.com/watch?v=N_6k_jd5pnA) | A | eine Fahrt vom Café ins Kartenterminal und in den Chip | Prinzip |
| [Big Data Factor, Wealth](https://www.youtube.com/watch?v=c7sr46hxVM4) | A | Geldstapel in echter Größe, Kamera umkreist | einzelne Szene |
| [Bloomberg, European Debt Crisis](https://www.youtube.com/watch?v=kbcvdKwmCtg) (Zweitupload) | A | eine Karte, deren Verbindungen von Blau nach Rot kippen | gut |
| [Ordinary Folk, Reel II](https://www.youtube.com/watch?v=SJ4u5pPMtKs) und [Google Montage](https://www.youtube.com/watch?v=7Q4tHIp8UoI) | A | Form wird Form, kein harter Neubeginn | Prinzip |
| [FT, Pensions](https://www.youtube.com/watch?v=jJp5Kb74T2c) | A | Überschrift ist die Aussage, Farbe ersetzt die Legende; Grafik steht 3 s ruhig | sehr, für Charts |
| [PolyMatter, 4,488 Banks](https://www.youtube.com/watch?v=Jz5L3X453Jw) | A, nur Anfang; Rest B | Luftbild, Ort, dann Webseite; eine Farbfläche für die Rechnung | gut |
| [Bloomberg Originals, Diamonds](https://www.youtube.com/watch?v=YcCJWjSHEwM) | A | gefilmte Nahaufnahmen; Diagramme aus Blöcken (B) | Diagrammidee |
| [Zack D. Films, Everest](https://www.youtube.com/watch?v=ubVMxzXaCcY) | A | alle 1 bis 2 s neue Einstellungsgröße, immer eine Handlung | Rhythmus |
| [FinanzKopf, Raststätte](https://www.youtube.com/watch?v=jl3v4ULVC48) | A | Handlung am Drehkreuz, volle Szene, Figur schaut und greift | Handlung |
| [Finanzbär, Kaufen oder mieten](https://www.youtube.com/watch?v=PkqX2-bug-o) | A | eine Kurve wächst 20 s lang, mehr nicht | Mut zur Einfachheit |
| [Wendover, Airport Lounge](https://www.youtube.com/watch?v=HDfFSvCD8j0) | B | ein Plan als wiederkehrender Ort | gut |
| [TED-Ed, Blasen](https://www.youtube.com/watch?v=I5ZR0jMlxX0), [Dollar](https://www.youtube.com/watch?v=XNu5ppFZbHo) | B | wenig Farbe, ein Leitgegenstand | gut |
| [Open University, 60 Second Adventures](https://www.youtube.com/watch?v=ulyVXa-u4wE) | B | ein Raum, trockener Witz | Humor |
| [Ellen MacArthur, Circular Economy](https://www.youtube.com/watch?v=zCRKvDyyHmI) | B | Weltkugel als Uhr | Metapher |
| [CME, Power Market](https://www.youtube.com/watch?v=dYvEG3uQzsQ) | B | Strommarkt als Anzeige und zwei Säulen, sonst Icon-Baukasten | nur Idee |
| [Cleo Abram, Internet Cable](https://www.youtube.com/watch?v=IiccMHqXxVo) | B | Kabel im Querschnitt, dann Karte | gut |
| [Doughnut Economics](https://www.youtube.com/watch?v=Mkg2XMTWV4g), [explainity](https://www.youtube.com/watch?v=vTZ7yOvl40I) | B | echte Hände, Papier; bei explainity wirkt es alt | vorsichtig |
| [Johnny Harris](https://www.youtube.com/watch?v=axRhjqd-rus), [Vox](https://www.youtube.com/watch?v=VRtwUd0jwZA) | B | Papiergrund für alle Grafiken, sonst Moderator | Papiergrund |
| [Business Casual, J.P. Morgan](https://www.youtube.com/watch?v=5jjdErDkDZE) | B | Archivfotos in Ebenen, eine Akzentfarbe | gut, für Geschichte |
| [Money & Macro](https://www.youtube.com/watch?v=ZVb7ImStCNE) | B | Bernstein auf Schwarz, Geldtopf mit Leitungen | nahe an unserem Problem |
| [Half as Interesting](https://www.youtube.com/watch?v=lixwB5gYDbA) | B | eine Volltonfarbe trägt alles, Humor | Farbe |
| [Simplicissimus, Marsalek](https://www.youtube.com/watch?v=4d-ogNnXMYE) | B | Ermittlungstafel mit Faden | Idee, Klischee-Gefahr |
| [Crayon Capital](https://www.youtube.com/watch?v=LuEcoqizj0o), [Casual Economics](https://www.youtube.com/watch?v=Iwz0fhJWN9Q), [Casual Finance](https://www.youtube.com/watch?v=TRupV4DhlxE), [Sketchinance](https://www.youtube.com/watch?v=n4iwpbVwfbI) | B | Strich- und Cartoonwelten | nein, verwechselbar |
| [Economics Explained](https://www.youtube.com/watch?v=T0RtxzsT9j8), [WSJ](https://www.youtube.com/watch?v=c0gE0DNfrsI), [ColdFusion](https://www.youtube.com/watch?v=x30_deipx-w), [Modern MBA](https://www.youtube.com/watch?v=PU1zr8ka-0s), [MagnatesMedia](https://www.youtube.com/watch?v=dsDcQmJHwQc), [Company Man](https://www.youtube.com/watch?v=dL49ohWlfiQ) | B | Archiv- und Agenturmaterial | wenig, Bildrechte |
| [Finanzfluss (2017)](https://www.youtube.com/watch?v=HmF5TZxSlkY), [Finanztip](https://www.youtube.com/watch?v=ZjeU_6Bm5G0), [Plain Bagel](https://www.youtube.com/watch?v=6ZrgRjdJs3o), [The Economist](https://www.youtube.com/watch?v=LKDKReGdDeo) | B | Moderator trägt das Bild | nein, wir haben keinen |
| [Swedish Investor](https://www.youtube.com/watch?v=37HErhv0PDw), [Infographics Show](https://www.youtube.com/watch?v=wHv8W7v-IjE), [Whyze](https://www.youtube.com/watch?v=y-RGEos-lus), [simpleclub](https://www.youtube.com/watch?v=xue1LqyywRI) | B | Icon- und Folienbilder | Warnbeispiele |
| [Finanzbär lang](https://www.youtube.com/watch?v=c1SXEvhuosQ), [WirtschaftsWissen](https://www.youtube.com/watch?v=ZZHufuibeqU) | B | Folien; Archiv mit Papierkarten | wenig |
| [Klartext Studio, Wirecard 3D](https://www.youtube.com/watch?v=CrOQ6KAdVXY) | B | einfache Computerfiguren im Dunkeln, leblos | wichtigstes Warnbeispiel |
| Studio-Reels: [Giant Ant 2014](https://www.youtube.com/watch?v=BzfyX3aTSho), [Buck, Titelfilm](https://www.youtube.com/watch?v=PscWXi9t_Hg), [Buff](https://www.youtube.com/watch?v=gQldOO6KiU8) | B | Handschrift, Farbmut | Anregung |
| finanz.lehre, Hood Informatik, Pinguin, Monkey Economics | D | siehe `docs/VORBILD-ANALYSE-SHORTS-2026-11-21.md`, `docs/FACELESS-ANALYSE-2026-11-23.md` | bekannt |

**Neu entdeckt:** Exploded Works, John Naboye, Big Data Factor, Crayon Capital, Casual Economics, Sketchinance, Klartext Studio, Buff.

**Nicht zuverlässig untersucht:** Instagram, TikTok und Behance (nicht geöffnet). „neo“ (Kanal nicht eindeutig gefunden). „Quants“ auf Vimeo (C). Aktuelle Arbeiten von Giant Ant und Buck. Finanzfluss nur mit einem Video von 2017. Sound überall.

## 4. Die stärksten Referenzen genauer

### Jonathan Jarvis, „The Crisis of Credit Visualized“ (670 s, hochgeladen 2011) · A
- **Stellen:** 1:00–1:08, 3:10–3:14, 5:00–5:05, 7:20–7:25
- **Look:** Grün und Creme, weiche Vignette, schmale Versalien, flache Bildzeichen ohne Gesicht.
- **Bewegung:** 1:00 fährt die Kamera an Häusern vorbei zur Wall Street, ein Schild nach dem anderen klappt auf, bis beide Seiten verbunden sind. 5:02 fällt ein Strahl Geld in drei gestapelte Schalen und läuft über. 7:22 kippt die Familie nach unten weg, eine andere kommt auf denselben Platz, das Schild „Prime“ wird zu „Sub-Prime“. **Nur das ändert sich, worum es geht.**
- **Erklärt durch:** gleichbleibende Zeichen und einen Raum, in dem alles seinen Platz behält.
- **Schwächen:** eintöniges Grün, kleine Figuren, teils klischeehafte Darstellung der zweiten Familie.
- **Für uns:** „Gleicher Platz, eine Sache ausgetauscht“ bei Vergleichen. Schalen für ETF-Gewichtung, Kredit oder Steuer. Aufwand gering bis mittel, SVG reicht.

### John Naboye, „Inflation, Explained“ (63 s, 2021, 187 Aufrufe) · A
- **Stellen:** 0:00–0:05, 0:15–0:20, 0:40–0:45
- **Look:** Schwarz, Papierweiß, Gold, dazu Ziegelrot und Hellblau. Rasterdruck-Fotos, raue Kanten, schmale Plakatschrift. Gegenstände: Münze, Dose, Milchkanne.
- **Bewegung:** Die Münze beginnt als Nahaufnahme, wird ganz sichtbar und rollt weiter. Bei 0:17 werden Angebot und Nachfrage zu zwei Säulen, der Balken darüber kippt und die Münze rollt hinunter. **Das Diagramm ist zugleich die Rampe.**
- **Erklärt durch:** einen Gegenstand, der alle Szenen verbindet.
- **Schwächen:** kaum echte Daten. Die Bildteile kamen laut Beschreibung von einem anderen Gestalter.
- **Für uns:** stärkster Einzelfund. Zeigt mit einfachen Mitteln, wie Finanzthemen erwachsen und eigen aussehen können. Aufwand mittel: Bildteile einmal sauber anlegen, Bewegung in Remotion.

### Hoog, „What's Inside the World's Most Exclusive Club?“ (783 s, 4,6 Mio.) · A
- **Stellen:** 0:00–0:04, 0:20–0:24, 5:00, 10:00
- **Look:** ein Modellgebäude auf rauem dunklem Boden, eine Lichtquelle, Orange nur im Inneren, Rot nur für Markierungen.
- **Bewegung:** Die Kamera fährt von der Fassade zurück, bis man das ganze Modell sieht. Bei 0:23 fällt die Vorderwand nach vorn, innen leuchtet es warm.
- **Erklärt durch:** ein Modell, das immer wiederkehrt und sich an anderer Stelle öffnet.
- **Schwächen:** sehr dunkel, auf dem Handy grenzwertig.
- **Für uns:** Bank, Fabrik, Flughafen, Haus als aufklappbares Modell. **Ein Modell pro Video**, viele Einstellungen. Aufwand mittel bis hoch.

### Exploded Works, „How Electricity Actually Works“ (1.821 s, 675.000) · A
- **Stellen:** 0:00–0:05, 1:00–1:05, 4:00
- **Look:** freundliches 3D, Tageslicht, Blau und Orange, offene Wände, viele kleine Gegenstände.
- **Bewegung:** Bei 0:03 Schnitt vom Kraftwerk zur Küche und zurück: Ursache und Alltag. Bei 1:01 steht vor dem Riesengenerator ein kleines Tischmodell mit Magnet und Spule. Der Magnet fährt hinein, die Spule leuchtet.
- **Erklärt durch:** das Große neben dem kleinen Modell, das man versteht.
- **Schwächen:** überladene Bilder, dadurch schwer lesbar im Hochformat.
- **Für uns:** Vorbild für Strompreise. Weniger Gegenstände, mehr Licht. Aufwand hoch.

### How Money Works, „It Turns Out Layoffs Have Consequences“ (1.159 s, 2,9 Mio.) · A
- **Stellen:** 0:00–0:04, 1:02–1:06, 3:20, 6:40
- **Look:** Fotos ausgeschnitten, Schlagzeilen als Papier, grüne Schneidematte als Schreibtisch, Figur mit Logo statt Kopf.
- **Bewegung:** Bei 0:02 fällt eine Schlagzeile schräg ins Foto und liegt. Bei 3:20 legt sich Karte über Karte. Bei 6:40 ist die Matte zugleich Diagrammraster, Männchen und Zahl wachsen gemeinsam.
- **Schwächen:** viel Pressematerial, fremde Marken.
- **Für uns:** ein fester Arbeitstisch als Ort für aktuelle Meldungen. Nur mit eigenen, freien oder amtlichen Bildern. Aufwand gering bis mittel.

### Ray Dalio, „How The Economic Machine Works“ (1.860 s, 157 Mio.) · A
- **Stellen:** 0:30–0:34, 2:30–2:34, 7:00–7:04, 13:20–13:24
- **Bewegung:** Eine Hand zieht eine Linie, die später zur Konjunkturkurve wird. Bei 2:31 zoomt die Kamera aus einem Zahnrad „Steel“, bis hunderte Räder „The Economy“ bilden. Bei 13:21 wächst der Zentralbank ein Arm, der einen Hebel greift.
- **Für uns:** Zoom vom Einzelfall zum Ganzen, Einrichtungen, die handeln. Schwäche: ein Bildtempo aus einer anderen Zeit, blasse Flächen. Aufwand gering.

### FT, „How pensions ate everything“ (784 s) · A
- **Stelle:** 3:00–3:03. Die Fläche steht ruhig, die Überschrift nennt das Ergebnis, die Beschriftung hat die Farbe der Fläche.
- **Für uns:** jede Datenfolie bekommt einen Aussagesatz statt eines Themas, keine Legende. Aufwand sehr gering, sofort wirksam.

### Weitere Prinzipien in einem Satz
- **Kurzgesagt** (0:03, 0:40, 2:02): Die Hauptfigur bleibt sitzen, das Büro schiebt sich um sie herum. Ein grüner Apfel wird beim Greifen zur Orange. Der nächste Raum schiebt den alten zur Seite.
- **Ordinary Folk** (0:00–0:05): Dreieck, Netz, Kugel, Welle, Tunnel, Sonnenaufgang in fünf Sekunden ohne Schnittgefühl.
- **Branch Education** (0:00–0:05): eine einzige Fahrt vom ganzen Café bis zur Karte. Der Zuschauer weiß immer, wo er ist.
- **Zack D. Films** (0:00–0:19): etwa zwölf Einstellungen, jede zeigt eine Handlung, der Gegenstand (Gipfel) bleibt der rote Faden.
- **FinanzKopf** (0:05–0:17): Aussteigen, laufen, hängen bleiben, bezahlen, Bon nehmen. Unser Paket-Short erzählt Ähnliches, zeigt aber nur Zustände.
- **Finanzbär** (0:05–0:19): Eine Kurve genügt, wenn die Frage gut ist.
- **Bloomberg/Schuldenkrise** (0:20): Verbindungen färben sich Land für Land rot. Ansteckung ohne ein Wort.

## 5. Was die Vorbilder gemeinsam haben

1. **Ein Gegenstand oder Ort bleibt**, während sich die Bedeutung ändert. Bei uns wechselt meist das Motiv.
2. **Das Bild ist voll.** Bei uns ist es eine kleine Bühne mit Text darum.
3. **Die Einstellung wechselt:** nah, halb, weit, von oben.
4. **Entweder Text oder Bild führt.** Selten beides.
5. **Wenige Farben je Video**, aber andere von Video zu Video.
6. **Licht und Schatten** legen fest, wohin man schaut.
7. **Ruhe an der richtigen Stelle.** Charts stehen, bis man sie gelesen hat.

Keiner dieser Punkte verlangt neue Software. Vier von sieben verlangen nur andere Regeln.

## 6. Bildwelten A bis L

| Bildwelt | Stärke | Schwäche für uns | Urteil |
|---|---|---|---|
| A Mix-2D weiterentwickelt | vorhanden, freigegeben, billig | nur mit neuer Bildaufteilung spürbar besser | behalten als Vergleich |
| B Minimalistisches Motion Design | elegant, gut für Verwandlungen | leer, wenn die Idee schwach ist (Arsenal) | als Bewegungsart, nicht als Welt |
| C Flache Illustration | freundlich, voll | Kurzgesagt-Niveau braucht ein Team, sonst Baukasten | aufgehen in A |
| D Isometrisch | gut für Orte und Abläufe | wirkt schnell wie Firmenwerbung | als Einstellung, nicht als Stil |
| E 2,5D | Tiefe mit vorhandenen Zeichnungen | hilft nichts bei schlechter Komposition | sofort nutzbar in A und I |
| F Stilisiertes 3D | räumlich, wiederverwendbar | leblos ohne gutes Licht | echte Option |
| G Realistisches 3D | beeindruckt | zu teuer, Fehler fallen stark auf | nur einzelne Szene |
| H Investigative Doku | Glaubwürdigkeit, Spannung | Bildrechte, düster, Klischees | für wahre Fälle |
| I Editorial, Collage, Druck | eigenständig, erwachsen, machbar | Rechte, „Papier“ war vorbelastet | echte Option |
| J Datenvisualisierung | unser Kern: Zahlen | braucht gute Daten | in jedem Video möglich |
| K Handgezeichnet | menschlich | zweiter Kanal, viele Finanzkanäle, Sketchinance | nein als Welt |
| L Hybrid | passt sich dem Thema an | wird ohne Regeln beliebig | nur mit klaren Konstanten |

„Interaktiv“ gibt es im Video nicht. Gemeint sein kann nur eine Grafik, die sich verändert.

## 7. Fünfzehn Themen

Buchstaben: siehe Richtungen in Abschnitt 9 (1 Bühne frei, 2 Druckwerkstatt, 3 Modelltisch, 4 Akte, 5 Lebendes Diagramm).

| Thema | Short | Langvideo | Der eine Gegenstand |
|---|---|---|---|
| Aktie | 3 oder 1: Firma wird in gleiche Scheiben geteilt | 3 + 5 | Bäckerei |
| Dividende | 5: Gewinn teilt sich in zwei Rohre, Kurs sinkt um denselben Betrag | 5 | Kasse |
| Neues Geld | 1 oder 5: Zahl entsteht auf beiden Seiten der Bank | 5 + 3 | Kontobuch |
| Negative Strompreise | 3: Kraftwerk, Leitung, Haus | 3 + 5 | Netzfrequenz-Anzeige |
| Fraport | 3: Flughafen von oben, Geldflüsse | 3 + 5 + Beleg | Flughafenmodell |
| FlowTex | 4: eine Maschine mit vielen Nummernschildern | 4 + 3 | Bohrmaschine |
| ETF | 5: Korb wird Diagramm (haben wir) | 5 + 1 | Korb |
| Inflation | 2: Münze oder derselbe Einkauf zu zwei Zeiten | 2 + 5 | Einkaufskorb |
| Kredit | 5: Restschuld schrumpft, Zinsteil zuerst | 5 + 1 | Ratenbalken |
| Steuer | 5: Einkommen läuft durch Schalen, jede hat ihren Satz | 5 | Schalen |
| Börsencrash | 2 oder 5 | 4 + 5 | Kurslinie als Boden |
| Kostenlose Apps | 1: hinter dem Bildschirm | 3 + 1 | Handy als Raum |
| Versicherung | 1: viele zahlen in einen Topf, einer braucht ihn | 5 + 1 | Topf |
| Immobilienblase | 3 oder 2 | 3 + 5 + 4 | dasselbe Haus, drei Preise |
| Aktuelle Meldung | 2: Meldung liegt auf dem Tisch, ein Beleg, eine Zahl | selten nötig | Dokument |

**Antwort auf die Frage nach einer Welt:** Keine deckt alles gut ab. Zu viele wären aber für eine Person nicht zu pflegen. Mein Vorschlag zum Prüfen: **zwei Oberflächen und eine gemeinsame Erklärsprache** (5). Welche zwei, entscheidet 09D nach echten Vergleichen.

## 8. Bewegung und Technik

### Bewegungsprinzipien
| Prinzip | Passt | Stand bei uns |
|---|---|---|
| Verwandlung (Form wird Form) | sehr, größte Wirkung | `@remotion/paths` installiert; `interpolatePath` in 0 Produktionen |
| Ein Gegenstand läuft durch alle Szenen | sehr | fehlt, braucht keine neue Technik |
| Gleicher Platz, eine Sache ausgetauscht | sehr | fehlt |
| Kamerafahrt mit Größenwechsel | sehr | `kamera()` in wenigen Dateien, neue Bausteine vom 21.12. kaum benutzt |
| Querschnitt, Aufklappen | sehr | fehlt als Baustein, in 2D und 3D möglich |
| Geldfluss auf Wegen | sehr | `evolvePath` in 1 Produktionsdatei |
| Diagramm als Gegenstand | sehr | nur ansatzweise (ETF-Korb) |
| Bildgleicher Schnitt (Match Cut) | gut | fehlt |
| Objektverfolgung | gut | fehlt |
| Dokument mit Marker | gut | vorhanden (`Beleg`), Ausschnitt oft zu klein |
| Zeitraffer | gut, bei Krediten und Inflation | selten |
| Perspektivwechsel | gut | fehlt |
| Bewegte Schrift | sparsam | vorhanden, zu viel |
| Physik | sparsam, nur wenn Gewicht etwas bedeutet | Waage, Korb |
| Explosion | nur Aufbau zeigen, nie als Effekt | fehlt |
| Figuren gehen und greifen | nur wenn wirklich nötig | schwach |

Bausteine in `src/bausteine/` und `src/finance-motion/`: In der Importsuche über `reels/`, `youtube/`, `src/reels/` und `src/langvideo/` am 23.12. kein Treffer für `finance-motion` und die sieben geprüften großen Baustein-Dateien. **Mehr Bausteine sind also nicht die Lösung.** `Objekt3D`, `Springtext`, `Flugbahn` und `Mensch` haben dort ebenfalls keinen Treffer.

### Werkzeuge
| Werkzeug | Vorhanden | Lizenz | Eignung |
|---|---|---|---|
| Remotion 4.0.550, SVG, React | ja | [frei für Einzelpersonen und Firmen bis 3 Leute](https://www.remotion.dev/docs/license/faq) | Kern für alles |
| Three.js und React Three Fiber über `@remotion/three` | ja | MIT | einfache Modelle direkt im Video; Zeit immer über [`useCurrentFrame()`](https://www.remotion.dev/docs/three), lokal [`gl: angle`](https://www.remotion.dev/docs/webgl) |
| Blender 5.2.2 | ja | [Programm GPL, eigene Werke gehören dir](https://www.blender.org/support/faq/) | bestes Licht; Bildfolge rendern, Text in Remotion darüber |
| Manim 0.22.1 | ja | MIT | nur für Formeln; eigener Look passt nicht, doppelte Arbeit |
| Lottie | ja | Player MIT, jede Datei eigene Lizenz | fertige Dateien wirken fremd |
| Recharts, d3-shape, d3-interpolate | ja, D3 über Recharts | MIT, ISC | Rechnen mit D3, Zeichnen mit eigenem SVG |
| Canvas 2D | ja, im Browser | – | viele Teilchen, Rasterdruck |
| GSAP | nein | [kostenlos, mit Webflow-Bedingungen](https://gsap.com/community/standard-license/) | bringt hier nichts, Remotion steuert die Zeit |
| Rive | nein | [Player MIT, Export im Gratisplan mit Startbild](https://rive.app/pricing) | nicht nötig |
| After Effects, Cinema 4D | nein | kostenpflichtig | nicht nötig |

**Rechentest auf Armans Mac** (Apple M4, 16 GB; 1.000 Würfel, 1080 × 1920, keine Gestaltung): Blender EEVEE rund 0,9 s je Bild, Cycles mit 64 Strahlen 13 bis 19 s je Bild. Zehn Sekunden mit 30 Bildern je Sekunde sind damit etwa 5 Minuten in EEVEE und 65 bis 95 Minuten in Cycles. Echte Szenen mit Texturen und Glas dauern länger. **Cycles höchstens für Standbilder, EEVEE für Bewegung.**

**Der Engpass ist nicht das Rendern, sondern Modellieren und Licht.** Ein fremdes Beispiel ([Zane Hoyer](https://www.youtube.com/watch?v=PveJ61xUs4c), B) zeigt KI-gesteuertes Blender. Ob das bei uns gut aussieht, ist unbewiesen. Klartext Studio zeigt, wie es schiefgeht.

## 9. Sechs Richtungen für Phase 09B

Reihenfolge ohne Rang. Nichts ist ausgewählt.

### 1 · Bühne frei (Weiterentwicklung)
- **Idee:** gleiche Zeichnung, aber das Bild gehört dem Motiv. Nah, weit, von oben, mit Vordergrund und einem Licht.
- **Eigenschaften:** keine feste Bühne, Linie nur wenn sie etwas bedeutet, Gesichter nur für eine Hauptfigur, Titelkasten verschwindet nach dem Einstieg.
- **Geeignet:** Alltag, Versicherung, Kredit, Apps. **Ungeeignet:** Wirtschaftskrimi, Technik.
- **Bewegung:** Kamera, Verwandlung, Austausch am selben Platz.
- **Technik:** Remotion und SVG. **Aufwand:** gering. **Risiko:** sieht am Ende doch aus wie vorher.

### 2 · Druckwerkstatt (grundlegend neu)
- **Idee:** ausgeschnittene Gegenstände im Rasterdruck auf farbigem Papier, wie ein lebendig gewordenes Wirtschaftsmagazin.
- **Eigenschaften:** zwei Farben plus Schwarz je Video, schmale Plakatschrift, echte Münze, Dose, Quittung.
- **Geeignet:** Inflation, Meldungen, Crash, Geschichte. **Ungeeignet:** abstrakte Abläufe, Technik im Inneren.
- **Bewegung:** Schieben, Rollen, Reißen, Stapeln.
- **Technik:** Remotion, Filter in SVG oder Canvas; eigene Handyfotos, gemeinfreie Bilder. **Aufwand:** mittel. **Risiken:** Bildrechte, Retro-Mode, Nähe zur abgelehnten Papier-Idee.

### 3 · Modelltisch (räumlich)
- **Idee:** je Video ein kleines Modell auf einem Tisch. Es klappt auf, wird beleuchtet, umfahren und zerlegt.
- **Eigenschaften:** ein Material (Ton, Holz oder Karton), eine Lampe, keine Menschen, höchstens Spielfiguren.
- **Geeignet:** Fraport, Kraftwerk, Bank, Haus, FlowTex. **Ungeeignet:** Meldungen mit Zeitdruck, reine Rechenthemen.
- **Bewegung:** Umfahren, Aufklappen, Querschnitt, Zoom ins Innere.
- **Technik:** Blender EEVEE oder React Three Fiber. **Aufwand:** beim ersten Modell hoch, danach mittel. **Risiken:** leblos, zu dunkel, Zeitfresser.

### 4 · Die Akte (dokumentarisch)
- **Idee:** ein wahrer Fall, erzählt an Dokumenten, Orten und Zeitstrahl.
- **Eigenschaften:** Beleg groß und lesbar, Karte, Datum, ein Leitgegenstand, zurückhaltende Farbe. Keine Pinnwand mit rotem Faden.
- **Geeignet:** FlowTex, Wirecard, Crash, Gesetzesänderung. **Ungeeignet:** Grundlagen, leichte Alltagsthemen.
- **Bewegung:** vom Ganzen zur markierten Zeile, Beleg wird Diagramm.
- **Technik:** Remotion, eigene Karten. **Aufwand:** mittel, viel Recherche. **Risiken:** Rechte, Persönlichkeitsrechte, düsterer Einheitslook.

### 5 · Lebendes Diagramm
- **Idee:** Gegenstand und Diagramm sind dasselbe. Der Korb wird Balken, der Balken wird Rampe.
- **Eigenschaften:** Aussagesatz als Überschrift, direkte Beschriftung, ehrliche Achsen, viel Ruhe, zwei bis drei Farben.
- **Geeignet:** ETF, Dividende, Steuer, Kredit, Inflation. **Ungeeignet:** Personen- und Kriminalgeschichten.
- **Bewegung:** Verwandlung, Fluss, Maßstabswechsel.
- **Technik:** Remotion, D3-Rechenteile, Pfade. **Aufwand:** mittel, jede Verwandlung ist Handarbeit. **Risiko:** wird trocken oder wieder zum leeren Arsenal-Bild.

### 6 · Ein Gegenstand, mehrere Blicke (Kombination)
- **Idee:** Jedes Video hat einen Leitgegenstand. Er bleibt, die Darstellung wechselt höchstens zweimal: gezeichnet oder gedruckt, als Modell geöffnet, als Diagramm vermessen.
- **Eigenschaften:** Farbe, Form und Platz bleiben beim Wechsel gleich, dadurch passt es zusammen.
- **Geeignet:** fast alle Langvideos, Shorts mit einem Wechsel. **Ungeeignet:** schnelle Meldungen.
- **Bewegung:** bildgleicher Schnitt zwischen den Darstellungen.
- **Technik:** wie 2, 3 und 5. **Aufwand:** hoch. **Risiken:** Stilbruch wie in `muster-echt`, drei Welten statt einer zu pflegen.

**Vergleich in 09C:** gleiches Thema, gleicher Satz, gleiche drei Momente (Einstieg, Erklärung, Zahl) in jeder Richtung, dazu ein echtes Bild aus einem alten Video als A. Vorschlag: Inflation und negative Strompreise, weil sie verschieden schwer sind. Standbilder zeigen allerdings keine Verwandlung, und gerade die ist der größte Hebel. Das muss eine spätere Phase in Bewegung prüfen.

## 10. Marke: fest und frei

| Bleibt gleich | Wechselt |
|---|---|
| ein Leitgegenstand je Video | Bildwelt, Ort, Material |
| Grün und Rot nur als Gewinn und Verlust | Grundfarbe und Helligkeit |
| eine Schrift für Zahlen, deutsche Schreibweise | Überschriftenschrift je Bildwelt |
| Aussagesatz statt Thema über Daten | Diagrammform |
| Quelle immer sichtbar, Beleg lesbar | Art des Belegs |
| Logo klein an festem Platz, gleicher Schluss | Szenenwechsel |
| Stimme und Ton | Musik |
| Bereiche, die Apps überdecken, bleiben frei | Bildaufteilung innerhalb davon |

### Regeln, die auf den Prüfstand gehören
| Heutige Regel | Vorschlag | Vorbehalt |
|---|---|---|
| Neon-Linie als Boden in jedem Bild | streichen als Pflicht | nur, wenn 09C ein anderes Erkennungszeichen liefert |
| feste Zonen mit Bühne 610–1340 | durch freie Fläche und Sicherheitsränder ersetzen | Untertitel-Platz bleibt fest |
| Titel, Zahl und Wort zugleich | höchstens zwei Textebenen | stumm gesehen muss es verständlich bleiben |
| mindestens eine lebendige Figur | streichen | Humor bleibt erlaubt |
| nur SVG, keine Fotos | öffnen für eigene und freie Bilder | KI-Bilder bleiben draußen |
| jede Szene rechts rein, links raus | Standard wird Verwandlung oder harter Schnitt | glatte 30 Bilder je Sekunde bleiben |
| Langvideo ohne Landschaft und Gesichter, Emoji-Bilder | Bildwelt nach Thema, keine Emoji-Sätze | „schlicht“ hat Arman freigegeben, also als A mitvergleichen |
| wechselnde Orte als Ziel je Woche | Ort nur, wenn er etwas erklärt | sonst wird er Tapete |

## 11. Vergleich mit uns

| Bereich | Unterschied zu den stärksten Referenzen | Lösbar mit |
|---|---|---|
| Komposition | sie füllen das Bild und wechseln die Größe | neuen Regeln, sofort |
| Erzählweise im Bild | ein Gegenstand trägt durch | Bildplan vor dem Code |
| Animation | Verwandlung statt Austausch | vorhandener Technik, mehr Zeit je Szene |
| Design | weniger, aber mutigere Farben | Farbwahl je Video |
| Bildmaterial | Oberfläche, Licht, Material | neuer Methode: Druckfilter oder 3D |
| Text | eine führende Ebene | neuen Regeln |
| Sound | nicht geprüft | Phase 15 |

**Vorteil auf unserer Seite:** klare Zahlen, sichtbare Quellen, echte deutsche Belege. In vielen der angesehenen Einzelbilder großer Kanäle war keine Quelle zu erkennen.

## 12. Selbstkritik

- Ich habe Ausschnitte gesehen, keine ganzen Videos. Ausgesucht habe ich die Stellen nach den Übersichtsbildern, also nicht zufällig.
- Meine besten Funde sind Einzelstücke mit viel Handarbeit. Ob sie sich jede Woche herstellen lassen, ist offen.
- Hohe Aufrufe kommen auch von Thema, Titel und Kanalgröße. FinanzKopf und Finanzbär sehen einfacher aus als vieles hier und laufen gut.
- „Bühne frei“ könnte schon reichen. Eine neue Bildwelt lohnt nur, wenn Arman den Unterschied im Vergleich deutlich sieht.
- 3D gefällt mir als Idee vielleicht zu sehr. Sein größtes Risiko ist nicht die Technik, sondern dass niemand hier Licht setzen kann, bis es jemand bewiesen hat.
