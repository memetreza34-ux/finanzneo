# Phase 14: Schnitt, Übergänge und Kameraführung

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Stand 24.12.2026. Bedienung: `docs/V2-WERKZEUGE.md`. Bildfolgen: `docs/bilder/phase-14/`, Quelltext `sandbox/kamera-14/`.

**Rahmen:** Bildwelt aus 09C2, 09D und 13 bleibt. Kamera, Schnitt und Effekt sind Möglichkeiten. Eine stehende Kamera ist der Normalfall, kein Mangel.

## 1. Was die fertigen Videos zeigen

Gemessen an vier Shorts und den ersten drei Minuten des Langvideos `aenderungen-2027` (Bildvergleich, 10 Bilder je Sekunde, harter Schnitt = Sprung über 0,3).

| Video | Harte Schnitte | Bilder fast ohne Bewegung |
|---|---:|---:|
| ETF und Nvidia | 0 | 51 % |
| Paket weg | 0 | 53 % |
| Inflation | 0 | 55 % |
| Steuer 2022 | 1 | 59 % |
| Änderungen 2027 (3 Minuten) | 0 | 74 % |

Nicht die Ruhe ist das Problem. Der Ausschnitt ist immer derselbe: gleiche Entfernung, gleiche Blickrichtung, Motive kommen rein und gehen raus. Das wirkt wie eine Folie. Es fehlen Nähe, Überblick und ein Grund für den Wechsel.

## 2. Werkzeuge: vorhanden und ergänzt

| Vorhanden | Kann | Lücke |
|---|---|---|
| `fahrt` (`src/v2/rechnen.ts`) | Stationen, Zoom, Drehung, Ebenen | hält nie an, bremst an jeder Station, Ziel rutscht beim Zoomen zur Seite |
| `kamera`, `Schwenk` (`src/shorts/bewegung.tsx`) | Fahrt und Reißschwenk, nur hochkant | feste Bildmaße |
| `Uebergang`, `kante`, `flecken`, `verwandle` | neue Szene durch eine Öffnung, Form wird Form | keine |
| `zwischenlage` (`src/v2/dokument.tsx`) | Fahrt zwischen zwei Lagen eines Dokuments | nur zwei Lagen, kein Halt |
| `schraeg` (`src/v2/rechnen.ts`) | Blick von schräg oben | stufenlos kippbar, wurde nie so genutzt |

Neu ist nur `src/v2/kamera.ts`. Alles Vorhandene bleibt unverändert.

- `blickfahrt`: anhalten, durchfahren, zoomen ohne Wegrutschen
- `ebene`: Tiefe wie im echten Raum, die Kamera fährt durch Türen
- `folge`: Kamera begleitet ein Ding ruhiger, als es sich selbst bewegt
- `einstellung`: harte Schnitte mit eigener Zeit je Einstellung
- `anschluss`: Match Cut, das neue Ding steht genau dort, wo das alte war
- `sichtfeld`, `leseruhe`: Kontrolle, ob die Zeichnung bis zum Rand reicht und wie lange Text ruhig lesbar ist

## 3. Sechs stumme Proben

| Probe | Format | Mittel | Warum hier |
|---|---|---|---|
| `stadt`, ETF | hoch | Blick kippt von oben nach schräg, kein Schnitt | Von oben sind alle Firmen gleich, erst die Höhe zeigt das Gewicht |
| `einlage`, Einlagensicherung | hoch | Fahrt durch Tür, Halle und Tresorring | Der Weg führt zur Frage: Was ist mit deinem Geld? |
| `kredit`, Baukredit | hoch | Kamera folgt einem Stein, dann herauszoomen | Nah ist die Rate groß, von Weitem ist das Haus fast leer |
| `recht`, unbefugte Zahlung | quer | Fahrt im Gesetz, Match Cut vom Marker zum Leuchtschild | Aus dem Beleg wird der Ort, an dem er gilt |
| `cumex`, Cum-Ex | quer | drei harte Schnitte, dann herauszoomen | Jeder Schalter wirkt in Ordnung, erst die Totale zeigt den Betrug |
| `strom`, Minuspreise | quer | ruhiges Diagramm, Match Cut vom Tiefpunkt zur Sonne | Der Punkt zeigt auf seine Ursache |

Keine Figuren, keine Gesichter. Das folgt aus den Themen und ist keine Vorgabe.

## 4. Vorher und nachher

Jede Probe gibt es zweimal: B mit Kamera, A mit gleicher Zeichnung und gleichen Zahlen, aber stehender Totale (`name-a`). Bei `recht` und `strom` blendet A über.

A ist eine einfache Gegenprobe, kein ausgearbeiteter Entwurf für die stehende Kamera. Der Vergleich zeigt, was die Kamera beiträgt, nicht dass Stillstand schlechter ist.

| Probe | Mein Urteil |
|---|---|
| `cumex` | B klar besser. In A sieht man das Ergebnis, bevor die Frage da ist |
| `stadt` | B klar besser. A verschenkt die Überraschung |
| `kredit` | B besser. In A ist der erste Stein kaum zu sehen |
| `strom` | B besser. Die Überblendung in A verbindet Kurve und Sonne nicht |
| `recht` | B besser für die Lesbarkeit im Gesetz. Der Match Cut selbst ist hübsch, erklärt aber weniger als bei `strom` |
| `einlage` | Geschmackssache. A erklärt die 100.000 € genauso gut und fünf Sekunden schneller. Die Fahrt lohnt als Einstieg, nicht als Erklärung |

## 5. Zahlen und Quellen

| Probe | Grundlage | Vereinfachung |
|---|---|---|
| `stadt` | MSCI World Factsheet, 30.11.2026 | 676 von 1.249 Firmen gezeigt. Die kleinen haben alle das Durchschnittsgewicht der übrigen 1.239 (0,06 %) |
| `einlage` | [§ 8 EinSiG](https://www.gesetze-im-internet.de/einsig/__8.html), freiwillige Fonds: [Bundesbank](https://www.bundesbank.de/de/aufgaben/bankenaufsicht/einzelaspekte/einlagensicherung-597886) | Sonderfälle bis 500.000 € nicht gezeigt |
| `kredit` | eigene Rechnung: 300.000 €, 3,5 % Zins, 2 % Anfangstilgung, 120 Raten zu 1.375 € | getilgt 71.716 €, also 143 von 600 Steinen. Keine Kosten, keine Sondertilgung |
| `recht` | [§ 675u BGB](https://www.gesetze-im-internet.de/bgb/__675u.html), Wortlaut am 24.12.2026 abgerufen | Bei Betrugsverdacht oder grober Fahrlässigkeit gilt anderes, steht im Bild |
| `cumex` | [BGH, 28.07.2021, 1 StR 519/20](https://www.lto.de/recht/kanzleien-unternehmen/k/bgh-1str51920-erstes-urteil-cum-ex-deals-steuerhinterziehung-revision-warburg-boersenhaendler-strafprozess) | Betrag und Zahl der Erstattungen sind ein Beispiel. Urteil nur über Berichte gelesen, vor einer Produktion Original prüfen |
| `strom` | `recherche/T21.md`, A1 | Tageskurve ist schematisch, steht im Bild |

## 6. Geprüft

- 7 neue Tests: Zoom hält einen Bildpunkt fest, Halt und Durchfahrt ohne Überschießen, Tiefe, Folgen, Schnitte, Match Cut, Lesezeit.
- Bildsprünge aller sechs Clips gemessen. Harte Sprünge gibt es nur an den gewollten Schnitten.
- Gesetzestext: 2,4 Sekunden am Stück ruhig und groß genug. Beim ersten Entwurf waren es 1,5, deshalb steht die Kamera jetzt länger.
- Korrigiert: zu breite Untertitel, durchscheinendes Schild an der Tür, harter Wechsel zur Nacht, umbrechende Fundstelle, Nachbarschalter im Anschnitt, Aussage zur Einlagensicherung („darüber nicht geschützt“ wäre falsch, viele Banken haben freiwillige Fonds).

**Nicht geprüft:** Echtzeit mit eigenen Augen. Ich habe jeden Clip als Filmstreifen mit vier Bildern je Sekunde gesehen und die Sprünge gemessen, aber nicht abgespielt. Ob Tempo und Schwung sich richtig anfühlen, muss Arman beurteilen. Kein Stummtest, kein Test auf einem echten Handy.

**Schwächen:** Die Tresorebenen ziehen am Ende sehr schnell vorbei. In `kredit` ist die Wiese beim Flug etwas leer. Kleine Quellenzeilen sind auf dem Handy knapp.

## 7. Nachbesserungen aus dem Phase-13-Review

- `veraenderung(100, 0).noetig` ist jetzt `null`: Nach einem Totalverlust gibt es keinen Prozentsatz zurück.
- `index()` behält Lücken. Es vergleicht Entwicklungen in der jeweiligen Währung, nicht die Rendite in Euro. Steht so im Code und in der Anleitung.
- `verlauf()` liefert `messpunkt`, den Ort des letzten echten Werts. Mit `raste: true` enden Linie, Marker, Datum und Zahl am selben Messpunkt. Die Proben `kurs` und `preise` nutzen das.
- Textabgleich: Im Code steht, dass er nur gegen den übergebenen Text prüft, nicht gegen das Original oder den Zusammenhang.

## 8. Nvidia-Fund

| Frage | Ergebnis |
|---|---|
| Woher kommt 129,13 $? | Datei gespeichert am 07.12.2026 um 20:58 Uhr, eine Stunde vor Börsenschluss in New York. Es ist ein Kurs während des Handels |
| Skript und Stimme | nennen 239 und rund 126 Dollar. Beide Werte sind richtig (06.10. und 20.11.) |
| Zahlen im Bild, Titel, Caption | keine davon ist der 07.12. |
| Fertiges Video | nur der letzte Punkt der Kurve liegt etwa 7 Pixel zu tief, ohne Zahl daran. Die Quellenzeile nennt alle Punkte „Schlusskurse“ |
| `quellen.md` | führt 129,13 $ als Schlusskurs, richtig wären 130,87 $ |

Die Aussage des Shorts stimmt. **Empfehlung:** Video lassen, bei Gelegenheit Datei und `quellen.md` berichtigen. Nichts davon ist geändert, Arman entscheidet.

## 9. Vorschläge für Phase 15

- Ton nur dort, wo im Bild etwas geschieht: Tür, Stein, Schalter, Umschalten der Uhr.
- Harte Schnitte und Match Cuts brauchen einen gemeinsamen Zeitpunkt mit Sprache und Klang. `einstellung` kann diese Zeitpunkte liefern.
