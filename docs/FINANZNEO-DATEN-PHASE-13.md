# Phase 13: Datenvisualisierung und Dokumentanimation

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Stand 24.12.2026. Bedienung: `docs/V2-WERKZEUGE.md`. Bildfolgen: `docs/bilder/phase-13/`, Quelltext `sandbox/daten-13/`.

**Rahmen (Arman):** Die Bildwelt aus 09C2 und 09D bleibt. Figuren sind möglich, nicht nötig. Die Proben kommen ohne aus. Nichts hier ist ein Pflichtaufbau.

## 1. Was schon da war

| Vorhanden | Kann | Entscheidung |
|---|---|---|
| `LinienChart`, `Zahl`, `Beleg` in `src/shorts/kern.tsx` | feste Lage, fester Look; die Zahl läuft zwischen echten Werten | unverändert, freigegebene Shorts hängen daran |
| `src/design-system/daten.tsx` | Säulen, Balken, Linien im YouTube-Look, Achse ab null | unverändert |
| `src/v2/rechnen.ts`, `verbindung.tsx`, `raum.tsx` | Skala, Ablesen, Anteile, Geldströme, Querschnitt, Papier | weiter nutzen, nicht nachgebaut |
| `src/youtube-projekt/BelegVisual.tsx` | Webseiten-Beleg mit Kamera und Marker, quer, festes Layout | weiter für Webseiten |
| `src/bausteine/fn_*`, `finance-motion`, `youtube-motion` | alte Diagramme mit festem Aussehen | nicht ausgebaut |

**Gefehlt hat:** Zeitachse mit echten Abständen, sichtbare Datenlücken, gekennzeichneter Achsenausschnitt, Prozentpunkte als eigene Rechnung, und ein Dokument, das frei in jeder Szene liegen kann, hoch und quer.

## 2. Neu

- **`src/v2/daten.ts`:** Achsen, Zeit, Lücken, Rundung, Veränderung. Reine Rechnung ohne Aussehen.
- **`src/v2/dokument.tsx`:** Wortlaut setzen, Stelle finden, markieren, heranholen, herausheben, weiterverwandeln. Dazu Ausschnitte echter Belegbilder.

Beide weigern sich bei unehrlichen Bildern: Balken ohne Nullpunkt, Prozent von null, Text, der nicht im Original steht, doppelte oder vertauschte Tage, Schritte, die nicht beim Ergebnis ankommen.

## 3. Sechs stumme Proben

| Probe | Format | Idee | Dokument oder Daten |
|---|---|---|---|
| Aktie (`kurs`) | hoch, 7 s | Die Leiterbahn auf einer Grafikkarte ist der Kursverlauf. −45,3 % seit dem Hoch, zurück bräuchte es +82,8 % | 127 Handelstage, Achse ab null |
| Steuerfrist (`gesetz`) | quer, 8 s | Zwei markierte Wörter im Gesetz werden selbst zum Zeitstreifen bis zum Briefkasten | § 169 AO im Wortlaut, Tage maßstäblich |
| Unternehmen (`fraport`) | quer, 7,5 s | Umsatz ist die Landebahn, Kosten schalten die Lichter aus | drei Zeilen aus den Kennzahlen 2025 |
| ETF (`kino`) | hoch, 7 s | Das echte Factsheet läuft auf der Leinwand, 100 Sitze sind der Index | Originalausschnitt MSCI, gerundet auf ganze Sitze |
| Inflation (`preise`) | hoch, 7 s | bewusst schlicht: helles Papier, eine Linie | Achsenausschnitt gekennzeichnet, Prozentpunkte |
| Skandal (`bilanz`) | quer, 7 s | Aus der Bilanz fehlt genau das Viertel, das es nicht gab | kurzes Zitat, Fläche nachgerechnet: 25 % |

Dazu ein technisches Prüfblatt (`pruefblatt`): Lücke, Ausschnitt gegen null, Prozentpunkte, Schaltjahr. Geldströme zeigt schon die Phase-10-Probe `delta`, deshalb keine zweite.

**Bildfolgen:** `A-aktie-inflation.jpg`, `B-etf.jpg`, `C-steuerfrist.jpg`, `D-unternehmen-skandal.jpg`

## 4. Quellen und Grenzen

| Probe | Quelle | Grenze |
|---|---|---|
| Aktie | Yahoo Finance (`nvda-schluss.json`), Gegenprobe [financialcontent](https://www.financialcontent.com/quote/NQ%3ANVDA/historical) | siehe Fund unten |
| Steuerfrist | [§ 169 AO](https://www.gesetze-im-internet.de/ao_1977/__169.html), [§ 170 AO](https://www.gesetze-im-internet.de/ao_1977/__170.html), amtliches Werk | nur freiwillige Erklärung (§ 46 Abs. 2 Nr. 8 EStG); „noch 7 Tage“ gilt nur am 24.12.2026 |
| Unternehmen | [Fraport-Mitteilung 17.03.2026](https://www.presseportal.de/pm/31522/6236913), Tabelle „Kennzahlen 2025“ | Zahlen wie im Original, Tabelle nachgesetzt; die Differenzen sind Salden, sonstige Erträge stecken darin |
| ETF | MSCI World Factsheet 30.11.2026, vorhandener Beleg | zehn Aktien, neun Firmen (Alphabet zweimal) |
| Inflation | Destatis, `vpi.json` und PM 429 | Preisindex, kein persönlicher Warenkorb |
| Skandal | Meldungen vom 18. und 22.06.2020, wiedergegeben von [DAS INVESTMENT](https://www.dasinvestment.com/das-grosse-beben-der-wirecard-absturz-im-protokoll/) und [stock3](https://stock3.com/news/wirecard-treuhandkonten-existierten-anscheinend-nicht-8481952) | Original-Meldung nicht eingesehen; „etwa ein Viertel“ laut Meldung; Blatt ist gezeichnet, kein Faksimile |

**Fund, betrifft vorhandene Daten:** In `nvda-schluss.json` steht für den 07.12.2026 129,13 $. Das ist ein Kurs während des Handels, der Schlusskurs war 130,87 $. Die Probe rechnet mit 130,87 $. Datei und Quellenliste des Shorts `reel-04_etf-nvidia` sind unverändert, die Entscheidung liegt bei Arman. Der auffällige Tiefpunkt am 20.11. (125,53 $) stimmt in beiden Quellen.

## 5. Geprüft

- 13 Tests: Rundung, Vorzeichen, Achsen mit Ausschnitt und Minus, Schaltjahr, Lücken, jede angezeigte Zahl im Verlauf ist ein echter Wert, Wortlaut ohne Verlust, Fundstelle über Zeilenumbruch, Heranholen ohne Schlingern.
- Zwischenbilder aller sechs Proben angesehen. Behoben: zu breite Untertitel, Text über Linien, harter Verlauf auf hellem Papier, zerrissene Fundstelle, Schild zu klein, Restpapier im Bild.

**Nicht geprüft:** Stummtest mit unbeteiligter Person, Wirkung mit Stimme, Handy in echt. Die Clips sind als Einzelbilder beurteilt, nicht in Echtzeit.

## 6. Schwächen

- Kleine Zusätze (Quellen, „Abschreibung, Zinsen, Steuern“) sind auf dem Handy knapp lesbar.
- Der Tisch in der Steuerfrist-Probe wirkt am Ende leer.
- `Wortlaut` kennt nur Inter. Fremde Schriften brauchen eine neue Messung.
- Originalbilder werden beim starken Vergrößern leicht weich (Kino, „4.04“). Für Produktionen größer aufnehmen.

## 7. Vorschläge für Phase 14

- `zwischenlage` als Grundlage für Kamerafahrten auf Details prüfen, statt eine zweite Fahrt zu bauen.
- Übergänge, bei denen ein Teil des Dokuments ins nächste Bild mitgeht, wie der gelbe Streifen hier. Als Möglichkeit, nicht als Standard.
- Prüfen, wie lange eine Zahl stehen muss, bis sie gelesen ist.
