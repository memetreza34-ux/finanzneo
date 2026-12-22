# FinanzNeo-Shorts: Stil „Mix 2D“ (verbindlich ab 24.11.2026)

Von Arman freigegeben am 24.11.2026 (Muster und ganzer Short). Formel: **Bildwelt Finanzbär + Animation finanz.lehre + Mischung Hood Informatik**, als eigener Stil. Die Fassung vom 21.11. (hell) liegt in `_archiv/`.

Bauen: `docs/SHORTS-ANLEITUNG.md` (Bausteine in `src/shorts/`, Befehl `scripts/kanal/short.mjs`). Maßstab: `reels/2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/` (`ShortGirokonto.tsx`, `Zeichnungen.tsx`).

## Der Kern (immer gleich)

| Baustein | Regel |
|---|---|
| Bilder | **nur selbst gezeichnetes 2D (SVG)**, dicke dunkle Kontur, zwei Schattentöne. Keine KI-Bilder, keine Fotos, keine Emojis. Neue Motive in `Zeichnungen.tsx` ergänzen, Nullpunkt = Mitte unten |
| Farben | Seit 21.12.2026 wechselt der Himmel mit `<Welt>` (Ort, Tageszeit), Grund `#05100B` nur noch für „nacht“; Neon-Grün `#2CF08F` = Gewinn/Bank, Rot `#FF4D5E` = Null/Verlust, Weiß neutral, Amber für Münzen und Licht |
| Neon-Linie | ist der Boden (y 1340), alles steht darauf; wird bei schlechter Pointe rot, EKG-Ausschlag. Bleibt auch in jeder neuen Welt das Erkennungszeichen |
| Feste Zonen | Titel 100–260 · Zahl 300–590 · Bühne 610–1340 · Wort 1405–1500 · Quelle 1522 · finanzneo 1570. **Nichts überlappt**, Bühne wird auf 610–1340 beschnitten |
| Pro Moment | genau ein Motiv (oder ein klarer Vergleich) und eine Zahl |
| Titel | zwei Zeilen, zweite grün hinterlegt, wechselt pro Kapitel |
| Wort | 1–3 Wörter im Takt, Schlüsselwörter grün bzw. rot |
| Bewegung | **seit 29.11.2026 „glatt“:** alles mit 30 Bildern/s (vorher Motive auf Zweiern, wirkte für Arman „hängend“), Schwung mit kurzem Überschießen; Szene gleitet rechts rein (0,55 s, höchstens ~220 px pro Bild) und links raus (0,3 s), Ausfahrt zuerst, dann Einfahrt. Schalter `BEWEGUNG.glatt` in `src/shorts/kern.tsx` |
| Echtheit | mindestens ein echter deutscher Beleg (ganz lesbar, Marker) und ein echter Daten-Chart, Quelle klein unten, `quellen.md` |
| Aufbau | seit 29.11.2026 ein roter Faden in vier Bögen: Frage → Warum, als kleine Geschichte → was das für dich heißt → Antwort auf die Anfangsfrage. Fließend erzählen, keine Stationen abhaken, Details ins Bild statt in den Text (`docs/FINANZNEO-SKRIPT-UND-STIMME.md`) |
| Humor | mindestens eine lebendige Figur aus dem Thema (Motte, schlafendes Bündel, laufendes Bündel) |
| Skript und Stimme | `docs/FINANZNEO-SKRIPT-UND-STIMME.md`: `skript_pruefen.py` ohne MUSS-Fehler, dann `scripts/kanal/stimme.py` (Kanalstimme normal, von Arman am 25.11.2026 freigegeben). Pausen per Regie `\|` und `\|\|` |
| Musik | `musikPegel()` aus `src/shorts/ton.ts`: leise unter Sprache, lauter in Pausen |

## Welten und Bewegung (verbindlich seit 21.12.2026)
Arman am 21.12.2026: Die Richtung mit echten Motion Graphics ist gut, aber als Mix. Jedes Video wird einzeln angepasst, und Hintergründe, Orte und Figuren sollen viel mehr wechseln. Gemessen in der Woche 21.–27.12.: 7 von 7 Shorts spielten nachts vor demselben dunkelgrünen Himmel, und in keinem war ein Mensch zu sehen. Muster `out/fxtest/muster-welten.mp4` (Code `out/fxtest/Welten.tsx`) von Arman am 21.12.2026 freigegeben („Ja, so bauen“). **Gilt für jeden neuen Short.** Alte Shorts bleiben, wie sie sind. Übersicht aller Welten und Figuren: `docs/shorts/welten.png`.

| Baustein | Datei | Regel |
|---|---|---|
| `<Welt ort zeit wetter>` statt `<Grund>` | `src/shorts/welt.tsx` | Es gibt 10 Orte: stadt, huegel, strand, park, bahnhof, berge, kueche, buero, wohnzimmer, supermarkt. Dazu kommen 4 Zeiten (morgen, tag, abend, nacht) und Regen oder Schnee. Der Ort passt zur Geschichte, zum Beispiel Küche für die Paketannahme, Bahnhof für Pendeln und Supermarkt für Preise. Oben bleibt es dunkel genug für weiße Schrift. |
| `<Mensch {...FIGUREN.lena} pose>` | `src/shorts/figuren.tsx` | Es gibt 10 Menschen: Lena, Max, Aylin, Ben, Oma Hilde, Tom, Yusuf, Mia, Opa Karl und Sophie, dazu einen Hund. Mögliche Posen sind gehen, winken, jubeln, denken, schreck, zeigen, halten, stehen und traurig. Die Hauptfigur ist ein Mensch mit Namen und passt zum Skript („ein Mensch handelt“). Gegenstände mit Gesicht spielen daneben weiter mit. |
| Bewegung | `src/shorts/bewegung.tsx` | Diese Bausteine stehen bereit: `kamera()` für eine Fahrt mit Zoom, `<Schwenk>` als Reißschwenk statt Schnitt, `<Springtext>` für Buchstaben mit Feder, `<Flugbahn>` für Scheine und Münzen im Bogen, `<Funken>`, `<Wegflug>`, `<Konfetti>` und `<Objekt3D>` (paket, muenze, karte, tresor, wuerfel). |

**Abwechslung in der Woche (Ziel; Ausnahmen mit Grund in `reels/STIL-REGISTER.md`):**
- In einer Woche kommt jeder Ort nur einmal vor.
- Jede Tageszeit kommt höchstens zweimal vor.
- Jede Hauptfigur kommt nur einmal vor.
- Ein Ort aus der Vorwoche ist nur ein Hinweis.

Prüfung: `python3 scripts/kanal/welt_woche.py reels/<wochenordner>`. Sie zeigt auch, was noch frei ist. `short.mjs bau` und `pruefen` zeigen das Ergebnis von selbst als Hinweis.

**Mix statt Schablone:**
- Pro Short höchstens 2–3 Welten. Der Wechsel kommt beim Wendepunkt, als Schwenk.
- Höchstens ein 3D-Objekt pro Short, und zwar am Hook oder am Haken.
- Springtext nur für die eine Kernzahl, nicht für jedes Wort.

Neue Orte und Figuren ergänzt man in `welt.tsx` und `figuren.tsx`. Die Liste in `welt_woche.py` wird dabei mitgeführt.

## Pro Video neu
Welt (Ort, Zeit, Wetter), Hauptfigur (Mensch mit Namen), Motive, Kapitel-Titel, Chart und mindestens zwei eigene Animationen. Kein Video gleich; Eintrag in `reels/STIL-REGISTER.md`.

## Prüfung
- [ ] Kontaktbogen alle 0,4 s: überlappt irgendwo etwas, ist irgendwo die Bühne länger als 0,5 s leer?
- [ ] Whisper-Zeiten an Pausen mit der Lautstärke-Kurve prüfen
- [ ] `scripts/kanal/pruefen.sh`: −16 LUFS ±1, Standbild unter 15 %
