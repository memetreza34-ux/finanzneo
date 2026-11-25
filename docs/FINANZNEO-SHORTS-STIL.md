# FinanzNeo-Shorts: Stil „Mix 2D“ (verbindlich ab 24.11.2026)

Von Arman freigegeben am 24.11.2026 (Muster und ganzer Short). Formel: **Bildwelt Finanzbär + Animation finanz.lehre + Mischung Hood Informatik**, als eigener Stil. Die Fassung vom 21.11. (hell) liegt in `_archiv/`.

Vorlage zum Kopieren: `reels/2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/` (`ShortGirokonto.tsx`, `Zeichnungen.tsx`).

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
| Bewegung | Motive auf Zweiern (15 Bilder/s), Schwung mit kurzem Überschießen; Kamera flüssig; Szene fährt rechts rein, links raus (Ausfahrt zuerst, dann Einfahrt) |
| Echtheit | mindestens ein echter deutscher Beleg (ganz lesbar, Marker) und ein echter Daten-Chart, Quelle klein unten, `quellen.md` |
| Aufbau | Hook mit Widerspruch → „Aber was hat es damit auf sich?“ → Mechanismus → Zahl → Einordnung („Abzocke? Nicht ganz.“) → was du tun kannst → Rückgriff auf den Anfang |
| Humor | mindestens eine lebendige Figur aus dem Thema (Motte, schlafendes Bündel, laufendes Bündel) |
| Stimme | Kanalstimme 160 × `atempo=1.16`, Pausen gekürzt; vor Pointen 0,4 s und danach etwa 1 s Pause einsetzen |

## Pro Video neu
Motive, Kapitel-Titel, Chart und mindestens zwei eigene Animationen. Kein Video gleich; Eintrag in `reels/STIL-REGISTER.md`.

## Prüfung
- [ ] Kontaktbogen alle 0,4 s: überlappt irgendwo etwas, ist irgendwo die Bühne länger als 0,5 s leer?
- [ ] Whisper-Zeiten an Pausen mit der Lautstärke-Kurve prüfen
- [ ] `scripts/kanal/pruefen.sh`: −16 LUFS ±1, Standbild unter 15 %
