# FinanzNeo-Bildwelt für Shorts: V2 frei, klassisch „Mix 2D“ auf Wunsch

## V2: freie Welt (Arman, 23.12.2026)
Grundlage für neue Shorts. Jedes Video bekommt seine eigene Welt aus seiner Geschichte. Die Bausteine helfen beim Zeichnen, sie bestimmen nicht das Aussehen. Werkzeuge: `docs/V2-WERKZEUGE.md`.

**Fest, weil sonst etwas falsch, unlesbar oder nicht erlaubt ist:**
- Zahlen, Maße und Anteile im Bild stimmen mit `quellen.md` überein. Figur, Messlinie, Kurve und Zahl benutzen dieselbe Ablesung (`ablesen()`).
- Jede Quelle im Bild nennt ihre Aussage: `<Quelle … beleg="A1">`.
- Schrift ist auf dem Handy lesbar und liegt nicht unter den App-Knöpfen (oben 200, unten 1570). Text überlappt nichts, was man lesen muss.
- Fotos, Archivbilder und Clips nur mit erkennbarem Mehrwert und Eintrag unter „Medienrechte“ (`docs/FAKTEN.md`). Nachgestellte Papiere sind als nachgestellt erkennbar. KI-Bilder sind noch nicht freigegeben (erst Phase 12).
- Kanalstimme, Untertitel im Takt, 1080×1920, 30 Bilder/s.

**Frei, pro Video entschieden:** Ort, Bühne und Bildaufteilung, Farbe und Licht, Kontur (auch keine), Neon-Linie, Figuren und Gesichter, Diagramme, Kamera, Übergänge, Zahl der Orte, Gegenstände und Animationen, Titelzeile. Verschiedene Darstellungsformen dürfen sich in einem Video verbinden. Emojis mag Arman nicht, sie sind ein Hinweis, kein Fehler. Bedeutet eine Farbe etwas (Gewinn, Verlust), bleibt sie im selben Video dabei.

**Gute Fragen, keine Pflicht:** Ist im ersten Bild klar, worum es geht? Zeigt das Bild die Aussage, ohne dass man deuten muss? Sieht es anders aus als die letzten fünf Shorts? Würde ein echter Ausschnitt der Quelle helfen? Bewegt sich etwas, weil es etwas erklärt?

Freigegebene Originale bleiben Maßstab für Qualität, nicht für das Aussehen. Alte Shorts bleiben, wie sie sind.

---

# Klassisches Design „Mix 2D“ (weiter verwendbar)

Alles ab hier gilt nur, wenn ein Short bewusst klassisch gebaut wird (`bau <slug> --ort …`). Bis 23.12.2026 war es für jeden Short Pflicht.

Von Arman freigegeben am 24.11.2026 (Muster und ganzer Short). Formel: **Bildwelt Finanzbär + Animation finanz.lehre + Mischung Hood Informatik**, als eigener Stil. Die Fassung vom 21.11. (hell) liegt in `_archiv/`.

Bauen: `docs/SHORTS-ANLEITUNG.md` (Bausteine in `src/shorts/`, Befehl `scripts/kanal/short.mjs`). Maßstab: `reels/2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/` (`ShortGirokonto.tsx`, `Zeichnungen.tsx`).

## Der Kern im klassischen Design

| Baustein | Regel |
|---|---|
| Bilder | **nur selbst gezeichnetes 2D (SVG)**, dicke dunkle Kontur, zwei Schattentöne. Fotos nur mit Rechtenachweis, keine KI-Bilder, keine Emojis. Neue Motive in `Zeichnungen.tsx` ergänzen, Nullpunkt = Mitte unten |
| Farben | Seit 21.12.2026 wechselt der Himmel mit `<Welt>` (Ort, Tageszeit), Grund `#05100B` nur noch für „nacht“; Neon-Grün `#2CF08F` = Gewinn/Bank, Rot `#FF4D5E` = Null/Verlust, Weiß neutral, Amber für Münzen und Licht |
| Neon-Linie | ist der Boden (y 1340), alles steht darauf; wird bei schlechter Pointe rot, EKG-Ausschlag. Erkennungszeichen des klassischen Designs |
| Feste Zonen | Titel 100–260 · Zahl 300–590 · Bühne 610–1340 · Wort 1405–1500 · Quelle 1522 · finanzneo 1570. **Nichts überlappt**, Bühne wird auf 610–1340 beschnitten |
| Pro Moment | genau ein Motiv (oder ein klarer Vergleich) und eine Zahl |
| Titel | zwei Zeilen, zweite grün hinterlegt, wechselt pro Kapitel |
| Wort | 1–3 Wörter im Takt, Schlüsselwörter grün bzw. rot |
| Bewegung | **seit 29.11.2026 „glatt“:** alles mit 30 Bildern/s (vorher Motive auf Zweiern, wirkte für Arman „hängend“), Schwung mit kurzem Überschießen; Szene gleitet rechts rein (0,55 s, höchstens ~220 px pro Bild) und links raus (0,3 s), Ausfahrt zuerst, dann Einfahrt. Schalter `BEWEGUNG.glatt` in `src/shorts/kern.tsx` |
| Echtheit | Quelle klein unten, `quellen.md`. Empfohlen: ein echter deutscher Beleg (ganz lesbar, Marker) oder ein echter Daten-Chart, wo er die Aussage stärkt |
| Aufbau | frei, je nach Geschichte (`docs/STORYTELLING.md`). Fließend erzählt, ein roter Faden, Nebendetails ins Bild statt in den Text (`docs/FINANZNEO-SKRIPT-UND-STIMME.md`) |
| Humor | gern eine lebendige Figur aus dem Thema (Motte, schlafendes Bündel, laufendes Bündel) |
| Skript und Stimme | `docs/FINANZNEO-SKRIPT-UND-STIMME.md`: `skript_pruefen.py` ohne MUSS-Fehler, dann `scripts/kanal/stimme.py` (Kanalstimme normal, von Arman am 25.11.2026 freigegeben). Pausen per Leerzeile und `\|\|` |
| Musik | `musikPegel()` aus `src/shorts/ton.ts`: leise unter Sprache, lauter in Pausen |

## Fertige Welten und Bewegung (seit 21.12.2026)
Arman am 21.12.2026: Die Richtung mit echten Motion Graphics ist gut, aber als Mix. Jedes Video wird einzeln angepasst, und Hintergründe, Orte und Figuren sollen viel mehr wechseln. Gemessen in der Woche 21.–27.12.: 7 von 7 Shorts spielten nachts vor demselben dunkelgrünen Himmel, und in keinem war ein Mensch zu sehen. Muster `out/fxtest/muster-welten.mp4` (Code `out/fxtest/Welten.tsx`) von Arman am 21.12.2026 freigegeben („Ja, so bauen“). Alte Shorts bleiben, wie sie sind. Übersicht aller Welten und Figuren: `docs/shorts/welten.png`.

| Baustein | Datei | Regel |
|---|---|---|
| `<Welt ort zeit wetter>` statt `<Grund>` | `src/shorts/welt.tsx` | Es gibt 10 Orte: stadt, huegel, strand, park, bahnhof, berge, kueche, buero, wohnzimmer, supermarkt. Dazu kommen 4 Zeiten (morgen, tag, abend, nacht) und Regen oder Schnee. Der Ort passt zur Geschichte, zum Beispiel Küche für die Paketannahme, Bahnhof für Pendeln und Supermarkt für Preise. Oben bleibt es dunkel genug für weiße Schrift. |
| `<Mensch {...FIGUREN.lena} pose>` | `src/shorts/figuren.tsx` | Es gibt 10 Menschen: Lena, Max, Aylin, Ben, Oma Hilde, Tom, Yusuf, Mia, Opa Karl und Sophie, dazu einen Hund. Mögliche Posen sind gehen, winken, jubeln, denken, schreck, zeigen, halten, stehen und traurig. Spielt ein Mensch die Hauptrolle, passt er zum Skript. Trägt ein Gegenstand oder ein Betrag die Geschichte, ist er die Hauptfigur. Gegenstände mit Gesicht spielen daneben weiter mit. |
| Bewegung | `src/shorts/bewegung.tsx` | Diese Bausteine stehen bereit: `kamera()` für eine Fahrt mit Zoom, `<Schwenk>` als Reißschwenk statt Schnitt, `<Springtext>` für Buchstaben mit Feder, `<Flugbahn>` für Scheine und Münzen im Bogen, `<Funken>`, `<Wegflug>`, `<Konfetti>` und `<Objekt3D>` (paket, muenze, karte, tresor, wuerfel). |

**Abwechslung in der Woche:** `python3 scripts/kanal/welt_woche.py reels/<wochenordner>` zeigt, welche Orte, Figuren, Motive, Bildmittel und Klänge sich über vier Wochen wiederholen. Mit `--bilder tafel.jpg` legt er die fertigen Filme nebeneinander; das zeigt mehr als jede Zählung. Das ist ein Hinweis, kein Fehler. `short.mjs bau` und `pruefen` zeigen ihn von selbst.

**Empfehlungen:** Ortswechsel beim Wendepunkt. 3D-Objekte und Springtext dort, wo sie etwas erklären, nicht als Schmuck.

Neue Orte und Figuren ergänzt man in `welt.tsx` und `figuren.tsx`.

## Pro Video neu
Kein Video gleich; Eintrag in `reels/STIL-REGISTER.md`.

## Prüfung (beide Arten)
- [ ] Kontaktbogen alle 0,4 s: überlappt irgendwo etwas, ist irgendwo ungewollt nichts zu sehen?
- [ ] Whisper-Zeiten an Pausen mit der Lautstärke-Kurve prüfen
- [ ] `scripts/kanal/pruefen.sh`: −16 LUFS ±1. Standbild über 15 % ansehen: gewollte Ruhe oder Hänger?
