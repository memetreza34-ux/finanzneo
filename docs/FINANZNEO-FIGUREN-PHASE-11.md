# Phase 11: Figuren und Handlungen in der V2-Welt

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Stand 23.12.2026. Bedienung: `docs/V2-WERKZEUGE.md`. Bildfolgen: `docs/bilder/phase-11/`, Quelltext `sandbox/figur-11/`.

**Rahmen (Arman):** Die Bildwelt aus Phase 09C2 bleibt: dicke Kontur, große Augen, sattes Licht, Neon-Grün. Phase 11 verbessert, wie sich darin etwas bewegt. Kein neuer Look.

## 1. Was bisher schwach war

Gesicht und Hand aus `src/v2` erreichten den 09C2-Look schon. Der Körper (`Figur`) nicht:

- Arme wie starre Kapseln, Rumpf ohne Wirbelsäule, beide Füße immer gleich belastet.
- Zug oder Last bewegte nur die Hand, nicht den Körper.
- Geführt wurde das Handgelenk, nicht die Handfläche. Gegenstände lagen deshalb oft daneben.

## 2. Was neu ist

| Datei | Inhalt |
|---|---|
| `src/v2/leib.tsx` | `Leib`: Körper mit weichen Ärmeln, Schultern, rundem oder geradem Rücken, Gewicht auf einem Bein. `leib()` rechnet die Gelenke, die Handfläche trifft das Ziel. `ausgleich()` lehnt den Körper gegen Zug oder Last. `schreite()` geht, der Standfuß bleibt stehen |
| `src/v2/spiel.ts` | `reaktion` (Augen, dann Kopf, Rumpf, Arm), `schwung` (ausholen, überschwingen), `uebergabe` (wer hält wann), `faellt`, `stapel` |

`Figur` ist unverändert, bestehende Szenen sehen aus wie vorher. Keine neuen Pakete.

**Weiter benutzt:** `Kopf`, `Hand`, `MIENEN`, `GRIFFE`, `Form`, `Stil`, `kabel`, `traege`, `bandform`, `Bandschrift`, `seiteFuer`. Die Bühne am Geldautomaten ist aus 09C2 übernommen.

## 3. Drei Proben

| Bild | Geschichte | Was die Bewegung erklärt |
|---|---|---|
| `A-schluessel.jpg` (Short) | Jana reicht Karls Schlüssel an ihren Sohn weiter. Am Schlüssel hängt das Schuldenband | Er freut sich, dann zieht das Band an der Kiste: Erbe und Schulden kommen zusammen |
| `B-automat.jpg` (Short) | Lena will ihr Geld, der Automat hält fest, dann kommt die Gebühr | Der Automat gibt nicht einfach her |
| `C-raten.jpg` (quer) | Eine Verkäuferin legt Ben drei Ratenkäufe auf die Arme | Jede Rate ist klein, die Summe drückt ihn nach hinten |

Links in A und B steht der bisherige Stand. C ist neu, ohne Vorgänger. Die Pizza habe ich ausgelassen: Dort bewegen sich vor allem Stücke, das deckt Phase 10 ab. Der Ratenkauf prüft Tragen, Stapeln und Gehen.

## 4. Geprüft

- 11 Tests in `tests/v2-leib.test.ts`: Hand trifft das Ziel, Glieder werden nie länger, Füße bleiben am Boden, Standfuß rutscht nicht, bei der Übergabe hält immer jemand, Stapel hat keine Lücken. Ein Test fand einen echten Fehler (freier Fuß schwebte bei gekippter Hüfte), behoben im Werkzeug.
- Bildfolgen aller drei Clips angesehen, etwa drei Bilder je Sekunde. Dabei behoben: Knick im Ellbogen, zu starkes Zurücklehnen aus dem Bild, verdeckte Beträge.
- **Nicht geprüft:** Stummtest mit einer unbeteiligten Person. Ich kenne die Aussagen und kann das nicht ersetzen. Clips nicht in Echtzeit beurteilt, nur in Einzelbildern.

## 5. Schwächen

- **Kleidung:** Lenas Mantel aus 09C2 hat Rollkragen und mehr Schatten und sieht als Standbild reicher aus. Der neue Körper bewegt sich besser, seine Kleidung ist noch glatter.
- **A:** Der Raum ist neu, nicht der Bilderrahmen aus Phase 08. Der Vergleich zeigt also Bewegung und Zeichnung zusammen. „Jana sagt Nein“ steht schon da, während sie noch lächelnd übergibt; im echten Short muss das zum Sprechtext passen.
- **B:** Während beide am Schein ziehen, verdeckt die Automatenhand die Null der 50.
- **C:** Beim Ablegen verdeckt Sophies Hand kurz einen Betrag.
- Kleine Lücken in der Kontur an Schulter und Ellbogen, bei Standbildern in Großaufnahme sichtbar.
- Kein Sitzen, kein Profil, kein Bücken bis zum Boden, keine Finger, die einzeln zählen. Unterschreiben, Türen und Geldzählen sind nicht gebaut.
- `ausgleich` ist eine Faustregel für glaubwürdiges Lehnen, keine Physik.
- Fakten: Die Raten sind erfunden und so beschriftet. Die offenen Quellen aus T16 (Erbe) bleiben vor einer Produktion zu schließen.

## 6. Wann eine Metapher trägt

Hilfe zum Nachdenken, keine Pflicht: Der Gegenstand tut etwas, das der Sachverhalt auch tut. Das Band zieht erst, wenn der Schlüssel angenommen ist. Das Paket ist so groß wie die Rate. Würde die Szene mit einem anderen Thema genauso funktionieren, ist sie Dekoration.

## 7. Vorschläge für Phase 13 (Daten und Dokumente)

1. Dokument, das jemand in der Hand hält, umblättert und zeigt: Der neue Griff macht das möglich.
2. Zahlen und Bild aus derselben Rechnung, wie Tafel und Stapel in C. Zwischenstände immer als gültige Zahl.
3. Achsen und Größenverhältnisse automatisch prüfen, bisher ist das nur eine Textregel.
4. Diagramme als Teil des Ortes (Tafel im Laden, Anzeige am Automaten) statt immer als eigene Karte.
