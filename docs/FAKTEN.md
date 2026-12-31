# Fakten: von der Quelle bis zum Bild

Gilt für Shorts und Langvideos. Eine Datei pro Video (`quellen.md`), ein Prüfer (`scripts/kanal/fakten.mjs`). Beispiele: `recherche/T14.md` (Gesetz und Rechnung), `recherche/T06.md` (Geschäftszahlen).

**Ein ✓ heißt: kein Widerspruch gefunden. Es heißt nicht: wahr.** Das Werkzeug weiß nicht, ob eine Quelle recht hat, ob sie richtig verstanden wurde und ob etwas Wichtiges fehlt.

## Ablauf

| Schritt | Wer | Was |
|---|---|---|
| 1 Recherche | Agent | Quelle öffnen, lesen, Aussage in `recherche/Txx.md` oder `quellen.md` eintragen |
| 2 Skript | Agent | `short.mjs neu … --idee T14` übernimmt die Belege. `short.mjs skript` zeigt Fakten und Handwerk zusammen |
| 3 Stimme | Werkzeug | Die Stimme spricht erst, wenn Skript, Fakten und Redaktion bestanden sind (Short und Langvideo) |
| 4 Bild | Agent | rendern, Sichtprüfung am fertigen Film (unten), dann `node scripts/kanal/fakten.mjs <ordner> --bild --links` |
| 5 Freigabe | Arman | Video ansehen. Bei den Hinweisen „Einschränkung erkennbar?“ und „nicht geprüft“ selbst urteilen |

Arman trägt nichts ein. Der Agent legt ihm in der Abgabe höchstens drei offene Punkte vor.

## Was ein Beleg braucht

```
### Q1 · Stelle: Titel           Link, Art, Stand (Veröffentlichung), Gelesen (Datum)
### A1 · Typ · Status            Status: offen, geprüft, verworfen
Die Aussage in einem Satz.
- Wert: 2,50 € im Monat          mehrere mit ; trennen, in Formeln A1.1, A1.2. Mit Vorzeichen (−21 Mio. €) und Grenze (über 100 €), wenn die Quelle sie nennt
- Größe: Umsatz                  wenn Verwechslung droht: Umsatz, EBITDA, EBIT, Gewinn, Verlust, Brutto, Netto, Durchschnitt, Median, Nominal, Real
- Quelle: Q1, § 10 Abs. 1        immer mit Fundstelle
- Zitat: „…“                     kurz, mit der Zahl; Englisches mit (englisch) davor
- Gilt: Deutschland, 2025        Ort, Zeitraum, bei Gesetzen der Rechtsstand
- Annahme: k = 100 €; n = 1 Jahr nur bei Rechnungen
- Rechnung: zinsen(k, A3, n)     rechnet das Werkzeug nach
- Grenze: …                      was die Aussage nicht hergibt
- Gegenquelle: Q2, S. 1          wo es strittig ist
- Skript: Kernaussage; <Satzstück>  die Kernaussage aus dem Skriptkopf (früher „Regel“, gilt weiter) und das Stück des Satzes, der sie im Video sagt; bei Zahlen nicht nötig
- Im Bild: 3,2–6,0 s            nach dem Rendern: wann die Quelle im Film zu sehen ist
```

Nur eintragen, was die Aussage braucht. **Kern** ist jede Zahl und jede Behauptung, ohne die das Video falsch wäre. Erzählung, Bilder und Übergänge brauchen keinen Beleg.
Formeln: `+ - * / ^`, `veraenderung(alt, neu)`, `anteil(teil, ganzes)`, `punkte(alt, neu)`, `zinsen(k, p, n)`, `zinseszins(k, p, n)`, `real(nominal, inflation)`.

## Vorzeichen und Grenzwörter

- **Minus zählt.** „21 Mio. €“ und „−21 Mio. €“ sind verschiedene Zahlen. Strich zwischen zwei Zahlen, in Wörtern oder mit Leerzeichen davor und danach gilt nicht als Minus.
- **„21 Mio. € Verlust“** gegen einen Beleg „−21 Mio. €“ gibt einen Hinweis, keinen Haken: Ein Mensch entscheidet, ob beides dasselbe meint. Dasselbe gilt für Rabatt, Rückgang und Kontostand im Minus. Ohne solches Wort stoppt es.
- **Grenzwörter sind streng.** Bei genau 100 sind „über“, „unter“, „knapp“ und „fast 100“ falsch, „rund“, „mindestens“, „höchstens“ und „bis zu 100“ richtig. „Knapp“, „fast“ und „knapp über“ reichen 5 % weit.
- **Wahr kann täuschen.** „Über 100“ bei 500 stimmt, führt aber in die Irre. Ab 20 % Abstand stoppt es, bis die Aussage mit `Skript:` zugeordnet ist, danach bleibt ein Hinweis. Die 20 % sind eine redaktionelle Grenze.
- **Die Quelle gibt vor.** Steht dort „über 100“, darf im Video nicht „100“ stehen, und umgekehrt. Lässt das Video ein „höchstens“ oder „rund“ der Quelle weg, kommt ein Hinweis.
- „Kredit über 1.000 €“ und „über drei Jahre“ haben zwei Bedeutungen und geben einen Hinweis.

## Aussagetypen

| Typ | Pflicht | Im Video |
|---|---|---|
| Tatsache | Quelle | normal sagen |
| Historisch | Quelle, Gilt | Zeitraum nennen oder zeigen |
| Aktuell (Zinsen, Preise, Förderung) | Quelle, Gilt mit Jahr | Stand im Bild, vor der Produktion neu lesen |
| Gesetz | Paragraf, Gilt mit „in Kraft“, „beschlossen“, „Entwurf“ oder „außer Kraft“ | Entwurf und Beschlossenes mit „soll“ oder „ab …“ |
| Rechnung | Wert, Rechnung | mit Annahme immer als Beispiel ankündigen |
| Prognose | Quelle, Gilt | „erwartet“, „voraussichtlich“, mit Absender |
| Einschätzung | Skript | als eigene Sicht erkennbar |
| Hypothese | Skript | „könnte“, „vermutlich“ |
| Vereinfachung | Quelle, Grenze | der Mechanismus muss stimmen, nur Details fehlen |
| Unbestätigt | – | nicht verwenden |

## Quellen wählen

Reihenfolge: Gesetz, Behörde, Bundesbank, EZB, Statistikamt, Geschäftsbericht, Originalstudie. Danach Verbraucherzentrale und Warentest. Medien helfen beim Finden und bei Ereignissen.

- **Eine zuständige Quelle reicht.** Eine zweite braucht es, wenn die Aussage strittig, wertend oder verallgemeinert ist.
- Unternehmen sind die richtige Quelle für eigene Geschäftszahlen, nicht für ihr eigenes Lob.
- Beim Lesen fragen: Steht die Zahl wirklich dort? Meint sie dasselbe (Ort, Jahr, Größe)? Gibt es den ausführlichen Bericht zur Pressemitteilung? Wer widerspricht?
- **Bei Gesetzen die ganze Vorschrift abschreiben, nicht den Teil, den man sucht.** Jede Voraussetzung einzeln unter die Aussage, mit „und“ oder „oder“. Beispiel § 165 Abs. 1 Satz 2 Nr. 3 SGB III: Beim Insolvenzgeld zählt die Betriebsschließung nur, wenn der Betrieb im Inland ganz beendet ist **und** kein Insolvenzantrag gestellt wurde **und** ein Verfahren offensichtlich mangels Masse nicht in Betracht kommt. „Die Firma macht zu“ allein wäre falsch.
- **Bei Studien aufschreiben, was gezählt wurde:** welche Gruppe, welcher Zeitraum, welcher Maßstab, was mit Ausgeschiedenen geschieht. Fünf Jahre am Stück gemessen ist etwas anderes als fünf gute Jahre hintereinander. Passt das eigene Beispiel nicht zur Zählweise, das Beispiel ändern oder den Unterschied sagen.
- **Bei Beispielrechnungen jede Annahme nennen**, hörbar als Beispiel ankündigen und sagen, wovon das Ergebnis abhängt. Ein Ergebnis ohne Rechenweg („gut ein Vierteleuro“) kann niemand prüfen.
- Kam eine Quelle nur über Dritte, steht das dabei. Vor der Produktion das Original öffnen oder die Zahl weglassen.
- Nie eine Quelle, Seite oder Zahl aus dem Gedächtnis eintragen. Nicht gelesen heißt `offen`.
- Ein erreichbarer Link beweist nichts.

## Was stoppt, was nur hinweist

| Harter Fehler | Hinweis |
|---|---|
| Kernaussage oder Zahl mit Einheit ohne geprüfte Aussage | starker Satz ohne Zuordnung |
| Quelle oder Fundstelle fehlt, Nummer doppelt | nur Medien, nur Unternehmen oder Verband |
| Rechnung ergibt etwas anderes, Annahme fehlt | gerundet ohne „rund“ |
| falsches Vorzeichen, falsche Grenze, Einheit, Größenordnung, Größe, Ort, Jahr oder Takt | Zeitangaben und Beschriftungen an Motiven ohne Beleg |
| Unbestätigtes, Offenes, Prognose oder Entwurf als Tatsache | veränderliche Angabe vor über 30 Tagen gelesen |
| große Zahl, Titel oder Caption weicht ab | Einschränkung im Video erkennbar? |
| Sichtprüfung fehlt oder ist veraltet | Zahl nicht auf der verlinkten Seite (`--links`) |

Ausnahme mit Grund: `Zahlen ohne Beleg: 40 € (Kontostand im Bild, frei erfunden)`. Sie steht danach in jedem Bericht.
Ein Hinweis stoppt, wenn die ehrliche Antwort „Der Zuschauer würde etwas Falsches glauben“ lautet. Das entscheidet ein Mensch oder der Agent, nicht das Werkzeug.

## Sichtprüfung am fertigen Film

Ein Bauteil im Code beweist nicht, dass man es sieht. Deshalb zählt nur die gerenderte MP4 in `export/`.

1. Bei jeder geprüften Aussage mit Quelle `- Im Bild: 3,2–6,0 s` eintragen (Sekunden im Film, mindestens 1,5 s).
2. `node scripts/kanal/fakten.mjs <ordner> --sicht` holt aus der MP4 eine Übersicht und je Aussage zwei große Bilder.
3. Jedes Bild öffnen und die Liste durchgehen. Bei Bewegung oder Zweifel die Stelle im Film abspielen.
4. `node scripts/kanal/fakten.mjs <ordner> --gesehen "Name"`. Wer nichts ansehen kann, trägt nichts ein.

- [ ] Ist jede Quelle wirklich da, lesbar, mit genug Kontrast, unverdeckt und nicht unter den App-Knöpfen?
- [ ] Gehört sie erkennbar zu der Aussage, die gerade gesagt oder gezeigt wird?
- [ ] Stimmen die Untertitel mit der Stimme überein, und ist keiner verdeckt oder abgeschnitten?
- [ ] Zeigt jedes Foto genau das Bild aus seinem Rechte-Eintrag?
- [ ] Sind Balken, Stapel, Flächen und Münzen so groß wie ihre Zahlen? Doppelt so viel darf nicht viermal so groß aussehen
- [ ] Beginnt die Achse bei null, oder ist der Ausschnitt beschriftet? Sind Jahre gleich weit auseinander?
- [ ] Wird Gleiches verglichen: gleiche Größe, gleicher Zeitraum, gleiche Einheit?
- [ ] Fließt das Geld vom Zahler zum Empfänger? Ist Einnahme von Gewinn unterscheidbar?
- [ ] Steigt und fällt im Bild, was im Text steigt und fällt?
- [ ] Steht „Beispiel“ oder „Rechnung“ dabei, wo wir rechnen?
- [ ] Sieht etwas Gezeichnetes aus wie ein echtes Dokument? Dann umbauen oder kennzeichnen

Der Eintrag gilt für diese eine MP4, die „Im Bild“-Zeiten, das Skript und alle Dateien, die das Bild bestimmen: Szenen, importierte Bauteile und Daten, genannte Grafiken und Schriften. Ändert sich eine davon, verfällt er. Auch ein neuer Render verlangt neues Ansehen.

Nicht erfasst sind npm-Pakete, Dateinamen, die erst beim Rendern entstehen, und die Eintragung in `src/root`. Ob die MP4 zum Code passt, wird an der Änderungszeit erkannt. Ob wirklich jemand hingesehen hat, kann das Werkzeug nicht wissen.

## Medienrechte (Pflicht für jedes Foto, Archivbild und jeden Clip)

Seit 23.12.2026 sind echte Fotos erlaubt, wenn sie mehr zeigen als eine Zeichnung. Der Nachweis steht in `quellen.md`, ein Eintrag je Datei:

```
## Medienrechte

### M1 · reels/mein-thema/boerse.jpg
- Urheber: Name, wie er genannt werden will
- Fundstelle: https://… (Seite der Datei, nicht die Bildersuche)
- Lizenz: CC BY 4.0
- Personen: keine
- Mehrwert: zeigt den echten Handelssaal
- Stand: 23.12.2026
```

- **Lizenz:** CC0, gemeinfrei, CC BY, CC BY-SA, Pexels, Pixabay, Unsplash, eigene Aufnahme, Agenturlizenz, schriftliche Genehmigung, Pressematerial. NC und ND gehen nicht. Bei Agentur, Genehmigung und Presse zusätzlich `Nachweis:`.
- **CC BY** verlangt den Namen im Bild oder in der Caption.
- **Personen:** „keine“, „nicht erkennbar“, „Einwilligung …“ oder „Zeitgeschichte …“ mit Grund.
- **Datei:** Ein Medium ist sein Pfad unter `public/`. Der bloße Name reicht nur, solange es ihn einmal gibt. Zwei Dateien brauchen zwei Einträge.
- **Ausschnitt einer Quelle** (Gesetzestext, Tabelle, Artikel): derselbe Eintrag, Lizenz `amtliches Werk` (Gesetze, Verordnungen, Urteile, § 5 UrhG) oder `Zitat` (nur soweit er die Aussage belegt, § 51 UrhG), dazu `- Quelle: Q1`. Fundstelle und Quelle müssen zur selben Seite gehören. Der Dateiname „beleg-…“ ist kein Nachweis.
- KI-Bilder sind noch nicht freigegeben.

`fakten.mjs --bild` (Shorts und Langvideos) und `short.mjs pruefen` stoppen bei fehlenden oder unklaren Angaben. Ob ein Eintrag wahr ist, kann das Werkzeug nicht wissen.

## Zinsen und Bankerträge

- Zwei Zinssätze mit verschiedenen Laufzeiten ergeben einen **Abstand in Prozentpunkten**, keine Gewinnspanne. Das steht sichtbar dabei.
- Aus dem Zinsabstand folgt kein Zinsüberschuss und aus dem Zinsüberschuss kein Gewinn. Anteile immer mit Bezugsgröße und Jahr nennen („Zinsüberschuss, 64 von 100 € der operativen Erträge, alle Banken 2025, gerundet“).
- Vor der Produktion Originalquelle, Beschreibung der Datenreihe (Kundengruppe, Laufzeit, Neugeschäft oder Bestand) und vorläufige Werte prüfen.

## Was das Werkzeug nicht sieht

- Fehler, die in Wert, Zitat und Skript gleich sind. Nur `--links` kann das bemerken, und nur bei lesbaren Webseiten, nicht bei PDF
- „die Hälfte“, „das Vierfache“, „doppelt“, Ordnungszahlen
- ob „steigt“ oder „fällt“ stimmt: Ein klarer Widerspruch zur Aussage gibt einen Hinweis, mehr nicht
- Zahlen, die erst beim Rendern entstehen oder in Datendateien stehen, und alle Größenverhältnisse
- eine richtige Zahl am falschen Satz, wenn Einheit und Größe zufällig passen
- falsche Ursache, weggelassener Gegenbefund, irreführende Betonung

Videos bis zur Woche vom 21.12.2026 behalten ihr altes `quellen.md` und werden nicht nachgeprüft.
