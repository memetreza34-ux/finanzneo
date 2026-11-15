# FinanzNeo-Reel-Produktionsstandard

> Rangfolge bei Widersprüchen: `PRODUKTION.md` (Ablauf) → `CLAUDE.md` (Technik, Gates) → diese Datei. Themen-Scope: `docs/CONTENT-SCOPE.md`.

## 1. Struktur

```text
01-script/
02-audio/
03-szenen/
04-caption/
05-projektdateien/
06-export/
```

`04-caption/` enthält nur `caption.txt` und `word-timings.json`. Es gibt keine separaten Plattform-Captiondateien.

## 2. Ablauf

Ein durchgehender Autopilot-Lauf nach `PRODUKTION.md`: Recherche, Skript, Kanalstimme, Bilder (Flow MCP, echte Fotos, Remotion), Motion, Render, Endkontrolle – alles durch den Agenten. Genau eine universelle Caption: `04-caption/caption.txt`.

## 3. Harte Szenentyp-Regel (Vorlagen-Pipeline)

Gilt für Reels aus `reel:create` mit `scene-index.json`. Shorts im Bild-Stil (eigene Komposition, §8) dürfen Bild und Animation verbinden.

Für Reels ist jede Szene **exakt IMAGE oder ANIMATION**.

### IMAGE
- Flow-Bild als Hauptvisual
- Titel/Header/Icon gemäß Szenenposition
- audio-synchrone Captions
- kurze funktionale Objektlabels erlaubt
- **keine erklärende Remotion-Hauptanimation über dem Bild**

### ANIMATION
- eigenständige, individuell aus dem Sprechpunkt entwickelte Remotion-Hauptanimation
- Header/Icon + Captions
- SVG, Icons, Lottie, Shapes und Charts dürfen unterstützen
- **kein Flow-Bild als Hauptvisual**

Ein Bild+Animation-Hybrid als Reel-Hauptvisual ist verboten. Support-Werkzeuge machen aus einer wiederholten Hauptmechanik keine neue Animation.

## 4. Visual Beats und Timing

VISUAL_BEAT_COMPATIBILITY_BASE: finanzneo-visual-beats-v1
FUTURE_PRODUCTION_STANDARD: finanzneo-future-production-v3

- Szenenzahl ist themenabhängig.
- Erst Sprechgedanke → sichtbares Verständnisziel → Visual Beat.
- Future-V3-Bildbeats ideal 1,8–3,0 s; ab 3,6 s Split prüfen; ohne neue Information max. 4,0 s.
- Mehrere Bildszenen nacheinander sind erlaubt.
- Finale Schnitte folgen echten Wort-Zeitstempeln.
- 60/40 Bild/Animation bleibt nur Richtwert.

## 5. Cover Hook V3 und Captions

Neue Reels verwenden `finanzneo-cover-hook-v3`:

- scene-01 = Hero-Bild + exakter Reel-Titel ab Frame 0
- kein normaler SceneHeader und kein Header-Icon in scene-01
- **Captions beginnen mit dem ersten gesprochenen Wort, auch in scene-01**
- gesprochenes Voiceover ohne Captions ist verboten
- eine mehrere Sekunden lange captionlose Cover-Szene bei laufendem Voiceover ist ein harter Fehler

Ab scene-02: normaler SceneHeader + Icon + Captions.

## 6. Bilder

- Flow-Bilder erzeugt der Agent selbst über Flow MCP (`CLAUDE.md` §7), 9:16, nur deutscher Text im Bild.
- Echte Fotos nur mit freier Lizenz (z. B. Wikimedia Commons: CC0, CC BY); Quelle, Urheber und Lizenz in `public/arsenal/bilder/BILDNACHWEISE.json`.
- Belege als echter Screenshot: `BELEG_BREITE=400 BELEG_RAND=70 node scripts/arsenal-beleg.mjs <name> <url> "<exakter Satz>"` – schmal aufgenommen, damit die ganze Passage im Hochformat lesbar ist.
- Bildwelt-Grundlage: `docs/FINANZNEO-IMAGE-WORLD.md`. Ein gesprochener Gedanke → eine einfache visuelle Idee → sofort verständlich.

## 7. Layout und Safe-Zone

```text
Header Y154
Header 56 px, Minimum 50 px, max. 2 Zeilen
Icon 34 px
Visual Y320–1400
Caption bottom340, max. 2 Zeilen
Animation X72–1008
Transition 3 Frames
```

`AnimationStage` clippt vertikal auf Y320–1400. Quality Guards V1 schützen zusätzlich horizontal X72–1008 plus perspektivischen Innenabstand. Der produktive Hintergrund bleibt statisch `#000000`.

## 8. Animationen

Animationsszenen folgen:

```text
Sprechpunkt
→ Verständnisziel
→ visuelle Frage
→ individuell beste Hauptmechanik
→ Technik
→ START → AKTION → REAKTION → ERGEBNIS → RESULT HOLD
```

Pflicht: eine klar sichtbare inhaltliche Veränderung und mindestens 15 Frames Ergebnis-Hold. Eine einzige Hauptbewegung darf reichen. Vor Coding: 3 visuelle Konzepte → stärkstes wählen → 10/35/65/90-Keyframes → Motion-Grammatik. Kamera ist standardmäßig still. Neue Animationen folgen `finanzneo-editorial-motion-v3` und dürfen nicht in die alte Physical-/Glossy-3D-Sprache zurückfallen. Keine feste Animationsbibliothek als kreatives Auswahlmenü.

Quality Guards V1 lesen zusätzlich die **echte `animation.tsx`**. Unterschiedliche `MECHANIC_ID`, Labels, Icons oder Lotties reichen nicht, wenn tatsächliche Hauptobjekte und Komposition sichtbar gleich bleiben. Wiederholung braucht konkrete inhaltliche Begründung.

### Shorts-Bildstil (seit 15.11.2026, Arman) – verbindlich für neue Shorts

Muster: `reels/2026-11-16_bis_2026-11-22/reel-01_nvidia-ruecktritt/NvidiaBild.tsx` (Komposition `ShortNvidiaBild`).

- **Bild ist der Held:** ein gesprochener Gedanke = ein passendes Bild. Werkzeugkasten offen: Flow-Bilder, echte freie Fotos, Folien, Mindmaps, Charts und Belege aus Remotion, Bausteine aus `src/brand/arsenal/`.
- **Passende Animation:** die Bewegung erzählt den Satz (z. B. jemand tritt zurück, Kurs fällt, Zeitstrahl wächst) – keine Bewegung nur zur Deko.
- **Seriös, kein KI-Slop:** keine 3D-Emoji-Icons (Roboter, Rakete, Glocke, Fragezeichen …), keine Maskottchen, keine Gold-/Konturschrift, keine schrägen Stempel.
- **Mehr Details:** konkrete, belegte Fakten (Datum, Kurs, Name, Rolle, nächster Termin); jede Zahl mit Quelle in `quellen.md`.
- **Kurse wie in einer Börsen-App:** Ticker, aktueller Kurs, Veränderung in %, Kursachse, Datumsachse, Linie zeichnet sich; Marken für Ereignisse.
- **Belege ganz lesbar:** die ganze Passage in Lesegröße zeigen, Marker läuft beim Sprechen mit – **nicht** auf Wortteile heranzoomen.
- **Text sparsam:** schlichte weiße Untertitel (ein Satzstück, keine Hervorhebung) auf ca. 66 % der Höhe (Y ≈ 1270), über der Plattform-Leiste; im Bild höchstens eine Schlüsselzahl oder eine Bauchbinde (Name + Rolle).
- **Prüfen vor dem Zeigen:** `npm run reel:auto-qa -- <video.mp4>` plus Sichtprüfung aller Kontaktbögen.

Verworfene Looks (Fluent-3D-Look V2, Weiß V3, Look A dunkel, Reel-Mix, Arsenal-Tafeln, Börsennews-Nachbau) liegen in `_archiv/`; ihre Geschichte steht in `VERBESSERUNGEN.md`.

## 9. SFX

SFX bestätigen sichtbare Ereignisse framegenau. Voiceover bleibt dominant. Keine Placeholder-Beeps, Remote-Sound-URLs oder Casino-/Jackpot-Geldsounds.

## 10. Playwright Visual QA

Playwright Visual QA prüft Bild- und Animationsszenen. Geprüft werden Header/Icon, Y320–1400, Caption-Abstand, Hero-Größe, Leerraum, sichtbare Start→Ergebnis-Veränderung und Clipping.

Zusätzlich prüft die finale Candidate-QA bei neuen Reels die horizontalen Außenbänder. Sichtbarer Animationsinhalt außerhalb der Safe-Zone kann den Export blockieren.

## 11. Render / Abschluss

```bash
npm run reel:ready -- <Reel-Pfad>
npm run reel:phase3:init -- <Reel-Pfad> <Composition-ID>
npm run reel:phase3:preflight -- <Reel-Pfad>
npm run reel:render -- <Reel-Pfad>/05-projektdateien/phase3-production-manifest.json
```

`reel:render` erzeugt Candidate → Audio-Mastering → Render-QA → Presentation/Occupancy-QA → Edge-Band-QA → finalen Export.

FINAL_COMPLETE verlangt: alle Szenen belegt, Animations-Seal korrekt, Audio vorhanden, 1080×1920, echte Timings, Visual-QA bestanden, keine abgeschnittenen Animationsobjekte und vollständiges `06-export/`.

## 12. Publishing

```text
06-export/<reel-name>.mp4
06-export/cover.<ext>
06-export/caption-universal.txt
06-export/untertitel.srt
06-export/bilder.zip
06-export/UPLOAD.md
```

`caption-universal.txt` ist die einzige Caption für Instagram Reels, TikTok, Facebook Reels und Snapchat. Keine separaten Plattform-Captiondateien. YouTube bleibt eigenständiges Longform unter `youtube/`.
