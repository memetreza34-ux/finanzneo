# FinanzNeo — Einstieg und Rangfolge

Die eine Seite, die sagt, **was gilt und wo es steht**. Kreative Regeln stehen nicht hier, sondern in der Quelle des Formats.

## Welches Format, welche Quelle

| Auftrag | Quelle | Werkzeug |
|---|---|---|
| **Short 9:16** (Reels, TikTok, YouTube Shorts) | `docs/SHORTS-ANLEITUNG.md`, dazu `docs/FINANZNEO-SKRIPT-UND-STIMME.md` und `docs/FINANZNEO-SHORTS-STIL.md`, zum Nachschlagen `docs/STORYTELLING.md` | `node scripts/kanal/short.mjs` |
| **Langvideo 16:9** | `docs/LANGVIDEO-STIL.md`, dazu `docs/FINANZNEO-SKRIPT-UND-STIMME.md`, zum Nachschlagen `docs/STORYTELLING.md` | `src/v2/`, `src/langvideo/schlicht.tsx`, `scripts/kanal/stimme.py` |
| Altes Reel mit `scene-index.json` | `reels/PRODUKTIONSSTANDARD.md` (Altsystem) | `reel:*` |
| Altes Langvideo aus `youtube:create` | `youtube/PRODUKTIONSSTANDARD.md` (Altsystem) | `youtube:*` |

Altsystem heißt: bleibt lauffähig und geprüft, wird aber nur auf ausdrücklichen Auftrag von Arman benutzt. Maschinenlesbar steht dieselbe Einteilung in `config/finanzneo-production-standard.json`; `npm run validate:regel-register` prüft sie.

## Rangfolge bei Widersprüchen

1. Was Arman im aktuellen Auftrag sagt
2. Diese Datei und die Schutzregeln in `AGENTS.md`
3. Die Quelle des Formats (Tabelle oben). Innerhalb einer Quelle gilt die jüngere, datierte Entscheidung
4. Der Code: Maße, Zonen und Farben der klassischen Bausteine gelten so, wie sie im Code stehen, wenn man sie benutzt
5. Alles andere (Analysen, Pläne, Altsystem) ist Nachschlagewerk

Wer einen Widerspruch findet, ändert die Quelle und löscht die überholte Aussage. Keine zweite Datei mit einer neuen Fassung anlegen.

## Drei Arten von Regeln

| | A Technisch zwingend | B Markenidentität | C Kreative Entscheidung |
|---|---|---|---|
| **Was** | Quellen und Fakten, Format, Ton, richtige Maße und Mengen, Lesbarkeit ohne Überlappung, Kanalstimme, Dateien, Nutzungsrechte für Fotos und Medien | V2 als freie, selbst gezeichnete Welt (klassisches Mix 2D und „schlicht“ bleiben wählbar), keine KI-Bilder bis Phase 12, einfache direkte Sprache | Hook, Bauplan, Szenenzahl, Tempo, Metapher, Bühne, Farben, Kontur, Linie, Ort, Figur, Diagramm, Kamera, Übergang, Formulierungen |
| **Prüfung** | harter Fehler, Abgabe gestoppt | harter Fehler, wo eindeutig messbar, sonst Sichtprüfung | Hinweis. Darf mit Grund übergangen werden |
| **Ändern** | nur mit Test | nur Arman | jeder Agent, pro Video |

Richtwerte aus C (zum Beispiel Wörter im ersten Satz, Prüfpunkte, Zahl der Motive) sind Hilfen zum Nachdenken, kein Ziel. Ein hoher Prüfwert beweist keine gute Idee. Entscheidend sind der Nur-hören-Test, das Ansehen der Kontaktbögen und Armans Urteil.

## Gilt immer

- **Zwei Läufe mit einem Halt (seit 31.12.2026):** Der Agent arbeitet selbstständig von der Recherche bis zum gegengelesenen Text. Arman liest den Text. Nach dem Ja geht es selbstständig weiter bis zur MP4. **Vorher fragen** bei: Veröffentlichen, Merge, Force-Push, Löschen, Kosten über dem Flow-Budget.
- **Fakten:** Jede Zahl und jede entscheidende Behauptung hat einen Beleg mit Fundstelle in `quellen.md`, nach `docs/FAKTEN.md`. Keine Zahl aus dem Gedächtnis. Ein grüner Prüfer beweist keine Wahrheit.
- **Stimme:** nur die Kanalstimme aus `youtube/_kanal/stimme/`. Schnitte und Untertitel folgen den echten Wortzeiten.
- **Kanalidentität und Themen:** Versprechen, Ton, Themenwelten und Umfang in `docs/CONTENT-SCOPE.md` (Versprechen von Arman bestätigt, der Rest von Teil 1 ist Arbeitsgrundlage, keine Pflicht). Vor jedem Video `THEMEN-REGISTER.md` prüfen und eintragen.
- **Verbessern statt ersetzen (Arman, 22.12.2026):** Freigegebene Originale sind der Maßstab. Bei größeren kreativen Änderungen A Original, B behutsam verbessert und C Experiment vergleichen. Ohne erkennbaren Vorteil bleibt das Original. Ein kompletter Stilwechsel ist als C ausdrücklich erlaubt (`docs/CONTENT-SCOPE.md`).
- **Rückschau:** Erkenntnisse nach jedem Video in `VERBESSERUNGEN.md` und als Änderung in der passenden Quelle.
- **Speicher:** alles auf der SSD (`/Volumes/FinanzNeo-Arbeit`), Repo ist öffentlich.

## Google Flow

Neue Shorts und Langvideos brauchen keine Flow-Bilder, KI-Bilder kommen frühestens nach Phase 12. Wird Flow auf Auftrag benutzt: zuerst `flow_status`, Bilder kosten 0 Credits, jedes Bild selbst ansehen. **Videoclips (Arman, 16.11.2026):** pro Reel bis 2 Clips und höchstens 25 Credits, pro Langvideo bis 6 Clips und höchstens 80 Credits, darüber vorher fragen. Clips nie für Zahlen, Charts oder Belege, keine echten Personen als KI-Video, kein Text im Clip.

## Laufende Verbesserung

Stand und Reihenfolge der Qualitätsoffensive: `docs/FINANZNEO-QUALITY-ROADMAP.md`. Bis zu ihrem Abschluss wird nur produziert, wenn Arman es ausdrücklich freigibt.
