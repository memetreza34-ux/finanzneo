# FinanzNeo – Kanal-Plan (22.11.2026)

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Ziel: Claude produziert Shorts und Langvideos allein, kostenlos, mit gleichbleibender Qualität. Arman entscheidet nur noch: gefällt / gefällt nicht.

## 1. Warum die bisherigen Shorts nicht gezündet haben
Fünf Runden (Tafel, Bild-Stil, Fotos, Lohnzettel, Lehre-Stil) hatten dieselben Grundfehler:
- **Thema = Meldung** („Mindestlohn steigt“) statt **Frage, die neugierig macht** („Warum verdient das Kino nichts an deinem Ticket?“).
- **Kein lebendiges Element.** Nur Daten und Fotos. Die Vorbilder haben immer eine Figur oder Geschichte.
- **Kein eigener Look.** Jede Runde neu geraten, Wikimedia-Notfotos passten nur grob.
- **Zu lang und zu langsam** (Pausen bis 1 s, 45–60 s Länge). Messwerte aus Branchenanalysen: 28–35 s haben die beste Zuschauer-Quote, Bildwechsel alle 2–3 s.

## 2. Das Format: „WARUM?“-Shorts
| Baustein | Festlegung |
|---|---|
| Thema | Alltagsfrage mit überraschender Geld-Antwort, immer mit offizieller Quelle |
| Länge | 30–36 s, ~100 Wörter |
| Aufbau | Hook mit Widerspruch (0–4 s) → Rätsel → Auflösung mit echter Zahl/Grafik → Beleg → Pointe, die zum Anfang zurückführt (Endlosschleife) |
| Figur | **Neo** (Mint-Hoodie, dunkle Locken). Kehrt in jedem Video wieder, dazu pro Thema 1 Nebenfigur |
| Look „FinanzNeo Papier“ | Gezeichnete Szenen (Flow/Nano Banana, 0 Credits), cremefarbenes Papier, schwarze Tuschelinien, warme Farben, leichtes Papierkorn |
| Zahlen & Grafiken | Nur in Remotion gebaut (nie KI-Schrift), animiert: zerschneiden, stapeln, überlaufen, Stempel |
| Text | Ein Wort im Takt, Schlüsselwörter gelb, auf 64 % Höhe (über der App-Leiste). Oben klein „WARUM? · finanzneo“ |
| Ton | Kanalstimme (Qwen3-Nachbau), Pausen automatisch auf ≤ 0,3 s gekürzt, selbst erzeugte Geräusche (Whoosh, Schnipp, Stempel, Ding), leise eigene Musik |
| Beleg | Original-Dokument, ganze Passage lesbar, Marker läuft über den Satz |

Kern bleibt gleich (Figur, Papier, Wort-Anzeige, Kopfzeile). **Pro Video neu:** Nebenfigur, Schauplatz, eine eigene Haupt-Animation (z. B. Ticket zerschneiden, Einkaufswagen füllt sich, Zapfsäule rattert).

## 3. Ablauf pro Short (Claude allein, ~1–2 h)
1. Frage wählen (Liste unten), Quelle finden, Zahlen in `quellen.md`.
2. Skript ~100 Wörter, eine Zeile = ein Bild-Takt.
3. Skript prüfen und Stimme erzeugen nach `docs/FINANZNEO-SKRIPT-UND-STIMME.md` (seit 25.11.2026: `skript_pruefen.py`, dann `scripts/kanal/stimme.py`).
4. Bilder: Figurenblatt als Referenz, `flow_generate` (Bild, 9:16, upscaled), jedes Bild ansehen, Fehler neu.
5. Remotion-Datei aus der Vorlage `reels/2026-11-23_bis_2026-11-29/_alt-muster-und-tests/reel-01_kino-popcorn/KinoPopcorn.tsx`, Schnittplan an Wortzeiten.
6. Render, mastern auf −16 LUFS, `scripts/kanal/pruefen.sh` (Lautheit, Stille, schwarze Bilder, Standbild-Anteil, Kontaktbögen) und selbst ansehen.
7. Cover = Standbild aus Video-Bild 0 bzw. Cover-Komposition, Titel als Frage.

## 4. Langvideos
- Die 2–3 erfolgreichsten Shorts eines Monats werden zu 8–12-min-Videos ausgebaut (gleiche Figur, 16:9, Kapitel je 60–90 s).
- Bestehende Longform-Pipeline (`youtube:stimme`, `youtube:render`) bleibt, Bildwelt wechselt auf „FinanzNeo Papier“.

## 5. Veröffentlichung & Lernen
- 3–4 Shorts pro Woche (YouTube Shorts, TikTok, Instagram), 1 Langvideo alle 2 Wochen.
- Nach 10 Shorts auswerten: Wiedergabequote, „weitergewischt“-Rate. Was über 70 % Wiedergabe liegt, wird Muster für die nächsten.

## 6. Themen-Vorrat (jede Zahl wird vor der Produktion geprüft)
1. Warum macht das Kino an deinem Ticket Verlust? ✅ (Short 1)
2. Warum ist Tanken morgens am teuersten? (Markttransparenzstelle Kraftstoffe)
3. Warum enden Preise auf ,99?
4. Warum steht die Milch ganz hinten im Supermarkt?
5. Warum verdienen Fitnessstudios an Leuten, die nie kommen?
6. Warum ist Druckertinte teurer als Champagner (pro Liter)?
7. Warum ist der Flug oft billiger als der Zug?
8. Warum kostet Geldabheben am fremden Automaten Gebühren?
9. Warum kosten Rosen am Valentinstag das Doppelte?
10. Warum ist Benzin in Deutschland teurer als in Polen?
11. Warum kostet Kaffee to go 4 €, obwohl die Bohnen nur Cent kosten?
12. Warum verdienen Streamingdienste an vergessenen Abos?
13. Warum ist Gold gerade so teuer?
14. Warum zahlst du im Restaurant für Leitungswasser?
15. Warum kostet ein Handy-Vertrag „für 1 €“ am Ende 800 €?
