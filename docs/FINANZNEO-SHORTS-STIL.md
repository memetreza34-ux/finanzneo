# FinanzNeo-Shorts: Stil „Mix 2D“ (verbindlich ab 24.11.2026)

Von Arman freigegeben am 24.11.2026 (Muster und ganzer Short). Formel: **Bildwelt Finanzbär + Animation finanz.lehre + Mischung Hood Informatik**, als eigener Stil. Die Fassung vom 21.11. (hell) liegt in `_archiv/`.

Bauen: `docs/SHORTS-ANLEITUNG.md` (Bausteine in `src/shorts/`, Befehl `scripts/kanal/short.mjs`). Maßstab: `reels/2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/` (`ShortGirokonto.tsx`, `Zeichnungen.tsx`).

## Der Kern (immer gleich)

| Baustein | Regel |
|---|---|
| Bilder | **nur selbst gezeichnetes 2D (SVG)**, dicke dunkle Kontur, zwei Schattentöne. Keine KI-Bilder, keine Fotos, keine Emojis. Neue Motive in `Zeichnungen.tsx` ergänzen, Nullpunkt = Mitte unten |
| Farben | Grund `#05100B`, Neon-Grün `#2CF08F` = Gewinn/Bank, Rot `#FF4D5E` = Null/Verlust, Weiß neutral, Amber für Münzen und Licht |
| Neon-Linie | ist der Boden (y 1340), alles steht darauf; wird bei schlechter Pointe rot, EKG-Ausschlag |
| Feste Zonen | Titel 100–260 · Zahl 300–590 · Bühne 610–1340 · Wort 1405–1500 · Quelle 1522 · finanzneo 1570. **Nichts überlappt**, Bühne wird auf 610–1340 beschnitten |
| Pro Moment | genau ein Motiv (oder ein klarer Vergleich) und eine Zahl |
| Titel | zwei Zeilen, zweite grün hinterlegt, wechselt pro Kapitel |
| Wort | 1–3 Wörter im Takt, Schlüsselwörter grün bzw. rot |
| Bewegung | **seit 29.11.2026 „glatt“:** alles mit 30 Bildern/s (vorher Motive auf Zweiern, wirkte für Arman „hängend“), Schwung mit kurzem Überschießen; Szene gleitet rechts rein (0,55 s, höchstens ~220 px pro Bild) und links raus (0,3 s), Ausfahrt zuerst, dann Einfahrt. Schalter `BEWEGUNG.glatt` in `src/shorts/kern.tsx` |
| Echtheit | mindestens ein echter deutscher Beleg (ganz lesbar, Marker) und ein echter Daten-Chart, Quelle klein unten, `quellen.md` |
| Aufbau | seit 29.11.2026 ein roter Faden in vier Bögen: Frage (mit „Aber was hat es damit auf sich?“) → Warum, als kleine Geschichte → was das für dich heißt → Antwort auf die Anfangsfrage. Fließend erzählen, keine Stationen abhaken, Details ins Bild statt in den Text (`docs/FINANZNEO-SKRIPT-UND-STIMME.md`) |
| Humor | mindestens eine lebendige Figur aus dem Thema (Motte, schlafendes Bündel, laufendes Bündel) |
| Skript und Stimme | `docs/FINANZNEO-SKRIPT-UND-STIMME.md`: `skript_pruefen.py` ab 85 %, dann `scripts/kanal/stimme.py` (Kanalstimme normal, von Arman am 25.11.2026 freigegeben). Pausen per Regie `\|` und `\|\|` |
| Musik | `musikPegel()` aus `src/shorts/ton.ts`: leise unter Sprache, lauter in Pausen |

## Pro Video neu
Motive, Kapitel-Titel, Chart und mindestens zwei eigene Animationen. Kein Video gleich; Eintrag in `reels/STIL-REGISTER.md`.

## Prüfung
- [ ] Kontaktbogen alle 0,4 s: überlappt irgendwo etwas, ist irgendwo die Bühne länger als 0,5 s leer?
- [ ] Whisper-Zeiten an Pausen mit der Lautstärke-Kurve prüfen
- [ ] `scripts/kanal/pruefen.sh`: −16 LUFS ±1, Standbild unter 15 %
