# FinanzNeo-Reel-Produktionsstandard

> **ALTSYSTEM.** Gilt nur für bestehende Reels mit `scene-index.json` und nur auf ausdrücklichen Auftrag. Neue Shorts: `docs/SHORTS-ANLEITUNG.md`. Rangfolge und Übersicht: `PRODUKTION.md`.
>
> Innerhalb des Altsystems gilt diese Datei samt Anhang vor den übrigen Altsystem-Dokumenten.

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

Ein durchgehender Autopilot-Lauf (Beschreibung: `youtube/PRODUKTIONSSTANDARD.md`, Anhang B): Recherche, Skript, Kanalstimme, Bilder (Flow MCP, echte Fotos, Remotion), Motion, Render, Endkontrolle – alles durch den Agenten. Genau eine universelle Caption: `04-caption/caption.txt`.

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

- Flow-Bilder erzeugt der Agent selbst über Flow MCP (Regeln und Budget: `PRODUKTION.md`, „Google Flow“), 9:16, nur deutscher Text im Bild.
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

### Shorts-Bildstil vom 15.11.2026 – abgelöst

> Seit 24.11.2026 ersetzt durch den Stil „Mix 2D“ (`docs/FINANZNEO-SHORTS-STIL.md`). Bleibt nur als Beschreibung der damals gebauten Shorts stehen.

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

# Anhang A: Technik der Vorlagen-Pipeline

Am 22.12.2026 unverändert aus `CLAUDE.md` §4–6 und §8–15 übernommen, damit dort nur noch steht, was für jede Sitzung gilt. Verweise wie „§12“ meinen hier A12; „§7“ meint `PRODUKTION.md`, „Google Flow“. Kompatibel auch für Reels mit `finanzneo-future-production-v3` (dazu `docs/FUTURE-REEL-PRODUCTION-V3.md`), nichts wird rückwirkend migriert. Aussagen über „neue Shorts“ oder „YouTube Shorts existieren nicht“ sind durch `PRODUKTION.md` überholt. Phase-1-Vorlage: `docs/PHASE-1-BRIEFING.md`.

### A4. Reel-Struktur

**Cover-Regel:** Das Cover wählt der Agent nach `PRODUKTION.md` Schritt 4 (3 Kandidaten, nur der Sieger bleibt). Technisch ist es bei Reels das Bild von `scene-01`; `03-szenen/00-cover/cover.txt` ist nur ein Alias darauf. Kein `Bild 00`.

```text
01-script/
02-audio/
03-szenen/
04-caption/
05-projektdateien/
06-export/
README.md
```

Animationsszene:

```text
03-szenen/EINZELNE-SZENEN/scene-XX/
├── szene.md
├── remotion.md
└── animation.tsx
```

Bildszene:

```text
03-szenen/EINZELNE-SZENEN/scene-XX/
├── szene.md
└── bildprompt.txt
```

### A5. Dramaturgie, Timing und Visual Beats

VISUAL_BEAT_COMPATIBILITY_BASE: finanzneo-visual-beats-v1
FUTURE_PRODUCTION_STANDARD: finanzneo-future-production-v3

- Hook in den ersten 2 Sekunden
- **keine feste Szenenzahl**: so wenige Szenen wie möglich, so viele wie nötig
- Visual Beats werden unabhängig von der Szenenzahl geplant; erst gesprochene Gedanken, dann sichtbare Beats, dann Szenengruppierung
- **1 gesprochener Gedanke = 1 sichtbarer Visual Beat**
- ein Satz darf ein eigenes Bild bekommen; enthält er zwei Aktionen, Beispiele, einen Vergleich oder Vorher/Nachher, wird er bei Bedarf in mehrere Beats geteilt
- mehrere Bildszenen direkt hintereinander sind erlaubt, wenn jedes neue Bild die Aussage sichtbar weiterführt
- Kompatibilitätsbasis älterer Reels: statischer Bildbeat ca. 1,8–3,4 s, max. 4,5 s. **Neue Future-V3-Reels:** ideal 1,8–3,0 s; ab ca. 3,6 s aktiv einen zusätzlichen Visual Beat prüfen; ohne neue sichtbare Information **hart max. 4,0 s**
- Animationen dürfen länger sein, müssen aber währenddessen mehrere klar unterschiedliche Zustände zeigen; Kamera-Push/Zoom allein zählt nicht als neuer Beat
- Voiceover und Visual müssen gemeinsam fortschreiten: ist die Bildaussage bereits verstanden, darf das Bild nicht unnötig stehen bleiben
- ungefähr 60 % Bild / 40 % Animation ist nur ein Richtwert; bei einfachen Erklärungen sind bewusst mehr Bilder erlaubt
- echte Wort-Zeitstempel bestimmen finale Schnitte und Szenendauern; keine künstlich gleich langen Szenen
- kurze klare Sätze, kein unnötiger Fachjargon
- Logik: Hook → Problem → Erklärung → Beispiel → Lösung/Merksatz; CTA nur wenn er wirklich passt
- Zahlen nur nach Prüfung; Beispielannahmen klar kennzeichnen

### A6. Bildwelt — Editorial Finance V1

Verbindlich:

```text
FINANZNEO_IMAGE_WORLD: finanzneo-editorial-finance-v1
FINANZNEO_IMAGE_SERIES: finanzneo-editorial-consistency-v1
```

Kanonische Quelle: `docs/FINANZNEO-IMAGE-WORLD.md`.

Grundlogik:

```text
1 gesprochener Gedanke
→ 1 einfache visuelle Idee
→ auf den ersten Blick verständlich
→ dann die passende Editorial-Darstellung wählen
```

Die Bildwelt ist flexibel:

- saubere Editorial-Finanzillustration
- überwiegend 2D oder leichtes 2.5D
- einfaches 3D nur wenn es dem Motiv wirklich hilft
- Hintergründe frei nach Motiv: warmes Off-White, Creme, helles Grau, gedämpfte Farbe, Anthrazit oder Schwarz
- Metaphern, Diagramme, Timelines, Vergleiche, Dokumente, Personen, Unternehmen/Marken und einfache Alltagsszenen sind erlaubt
- Text im Bild darf Zahlen, kurze Labels, Daten, Zitate oder Dokumenttext enthalten, wenn er erklärt statt dekoriert
- kein automatischer Headline-Zwang
- Finanzobjekte sind nicht in jedem Bild Pflicht; eine einfache allgemeine Metapher darf den Satz besser erklären

AI-Slop vermeiden: keine automatisch hinzugefügten Neon-Finanzwelten, Hologramme, Coin-Regen, futuristischen Dashboards, Miniaturstädte, Energie-Netzwerke, Podeste, Spielzeug-3D-Blöcke oder „cinematic finance“-Dekoration ohne echten Erklärwert.

#### Progressive Bildfolgen

Mehrere Bildszenen dürfen dieselbe Grundkomposition stufenweise weiterentwickeln. Wenn Szene B auf Szene A aufbaut:

1. Szene A vollständig erzeugen und freigeben.
2. Für Szene B das **exakte freigegebene Bild aus Szene A als echte Bildreferenz anhängen**.
3. Der Prompt von Szene B bleibt vollständig und selbstständig formuliert.
4. Nur die geplante neue Information ergänzen oder ändern.
5. Für weitere Schritte jeweils das zuletzt freigegebene Bild als Referenz verwenden.

Nur „wie vorher“ oder „gleiches Bild“ in Textform reicht nicht ohne echte Referenzdatei.

### A8. Finales Reel-Layout V5

**Geltungsbereich §8–§13:** die Vorlagen-Pipeline (`reel:create` … `reel:render`, `scene-index.json`). Shorts, die als eigene Remotion-Komposition im Bild-Stil gebaut werden, folgen `reels/PRODUKTIONSSTANDARD.md` → „Shorts-Bildstil“ und werden mit `npm run reel:auto-qa` geprüft.

**Einzige technische Wahrheit:** `src/brand/tokens.ts -> REEL_STYLE`.

```text
Header               Y = 154
Header Text          56 px, Minimum 50 px
Header Icon          34 px
Header Zeilen        maximal 2
Visualzone           Y = 320–1400
Untertitel           bottom = 340
Caption Font         50 px, Minimum 40 px
Caption Zeilen       maximal 2
Szenenübergang       3 Frames
```

Reels dürfen diese Werte nicht lokal überschreiben.

#### Header

- reines Weiß `#FFFFFF`
- Sentence Case / natürliche Schreibweise
- passendes Linien-Icon daneben
- semantische Farbe primär im Icon
- keine Capsule / Chip / Pill / Box
- kein automatisches ALL CAPS
- lange Titel umbrechen auf maximal zwei Zeilen statt auf kleine Label-Größe zu schrumpfen
- Icon immer in festem Slot und optisch normalisiert; unterschiedliche SVG-ViewBox-Füllungen dürfen nicht wie verschiedene Größen wirken
- bei zweizeiligen Titeln bleibt das Icon an der **ersten Textzeile** verankert und springt nicht vertikal
- die gesamte Header-Gruppe bleibt zentriert, der Text innerhalb der Gruppe ist linksbündig, damit der Abstand Icon → erste Textzeile konstant bleibt

#### Visual-Safe-Zone

`AnimationStage` clippt produktive Animationen **hart auf Y320–1400**, während ihr internes 1080×1920-Koordinatensystem erhalten bleibt.

Damit gilt:

- kein Animationsinhalt sichtbar im Headerbereich
- kein Animationsinhalt sichtbar in der Caption-Zone
- Bilder und Animationen benutzen dieselbe visuelle Hauptzone

#### SourceNote

Quellenhinweise liegen zentral oberhalb der Caption-Zone und dürfen zweizeilige Captions nicht überdecken.

### A9. Untertitel

Standard: `src/brand/components/Captions.tsx`.

- aktuelles Wort grün, Rest weiß
- max. zwei Zeilen
- Standard 50 px, Minimum 40 px
- Weight 800
- kein Stroke, Jump oder Scale-Pop
- `bottom = 340`
- pro Szene clippen; kein Wort der nächsten Szene darf vorgreifen

### A10. Remotion-Hintergrund — Pure Black V1

Der einzige produktive Reel-Hintergrund ist:

```text
#000000
statisch
```

`FinanceBackground` bleibt der technische äußere Reel-Canvas. Neue Animationen dürfen innerhalb ihrer Visualzone über `EditorialMotionStage` eine ruhige helle oder gedämpfte Editorial-Fläche erzeugen. Das verändert weder Header noch Captions noch den äußeren Reel-Canvas.

Streng verboten als Reel-Hintergrund:

- Partikel
- Aurora
- Grid
- Glow-Feld
- Vignette
- dekorative Gradient-Fläche
- Hintergrundbewegung

Hintergrundbewegung zählt niemals als Szenenanimation oder QA-Nachweis.

### A11. Animationscode — Editorial Motion V3

Basis-Lock:

```text
finanzneo-phase1-animation-code-v1
```

Aktive Motion-Welt für neue Reels:

```text
finanzneo-editorial-motion-v3
```

Visuelles Ziel:

```text
finanzneo-editorial-finance-v1
```

Kanonische Regel: `docs/FINANZNEO-EDITORIAL-MOTION-V3.md`.

V3 Pflichtprozess vor dem Coding:
- Drei visuell unterschiedliche Konzepte entwickeln.
- Das stärkste Konzept wählen.
- Keyframes 10 % / 35 % / 65 % / 90 % planen.
- Motion-Grammatik wählen: DRAW / FOLLOW / REVEAL / SPLIT / MERGE / STACK / SHIFT / SWAP / EMPHASIZE / COUNT.
- Erst danach Remotion-Code schreiben.

Pflichtlogik:

```text
SPRECHPUNKT
→ WAS MUSS SICH SICHTBAR VERÄNDERN?
→ EINFACHSTE KLARE MOTION
→ EINDEUTIGES ERGEBNIS
→ Ergebnis mindestens 15 Frames stabil
```

Neue Animationen:

- 2D oder leichtes 2.5D bevorzugen
- matte, ruhige Formen
- wenige große Elemente
- **Shorts (seit 15.11.2026, Arman):** kein Pflicht-Look mehr. Werkzeugkasten offen (Flow-Bilder, echte freie Fotos, Folien, Charts, Belege, Bausteine aus `src/brand/arsenal/`); verbindlich sind die Qualitätsregeln in `reels/PRODUKTIONSSTANDARD.md` → „Shorts-Bildstil“. Die verworfenen Looks (V2, V3 Weiß, Look A, Reel-Mix, Arsenal-Tafeln) liegen in `_archiv/`, ihre Geschichte steht in `VERBESSERUNGEN.md`
- ältere Reels/Animationen: Creme / Off-White / Hellgrau / gedämpfte Farbe
- einfaches 3D nur wenn Tiefe wirklich hilft
- Kamera standardmäßig still
- **eine** klare Hauptbewegung kann vollständig reichen
- keine Pflicht für mehrere Motion-Channels
- keine Pflicht für Physical Objects

Bei Library-Best-Fit:

```text
src/finance-motion/editorial-v1.tsx
FINANCE_MOTION_LIBRARY: finanzneo-editorial-motion-v3-library
```

Bei Custom-Build:

- `useCurrentFrame`
- `EDITORIAL_MOTION_COLORS`
- `prog`, `interpolate` oder `spring`
- framegenaue sichtbare Veränderung
- gleiche Editorial-Sprache wie die Flow-Bildwelt

Pflichtkommentare:

```text
ANIMATION_NARRATIVE
START
MECHANISM
RESULT

EDITORIAL_VISUAL_NARRATIVE
HERO
SUPPORT
SURFACE
SHAPE_LANGUAGE
```

Streng nicht als neue Default-Sprache verwenden:

- `PremiumPhysicalStage`
- alte `Physical*`-Primitives
- glänzende 3D-Münzen
- Podeste
- Metall-/Material-Showcase
- Neon / Hologramm / Coin-Spektakel
- Dashboard-/Control-Panel-Look
- Partikel-/Aurora-/Grid-Hintergrund
- unnötige Kamerafahrt
- künstlich viele Motion-Channels
- reine Bewegung nur für Frame-Diff
- Dummy-/Placeholder-/Debug-Flächen
- `Math.sin` / `Math.cos` als Dauerwackeln

Animationen müssen die Aussage **einfacher** machen und wie die bewegte Version der neuen FinanzNeo-Bildwelt aussehen.

### A12. Animations-Seal und Render-Dispatch

`npm run reel:ready -- <Reel-Pfad>` versiegelt jede kanonische `animation.tsx` per SHA-256.

Der Render verlangt danach:

- exakten `componentPath`
- exakten Export
- unveränderten Hash
- echtes `customAnimations[animationId]`-Binding

Fehlt ein Binding: **Render hart abbrechen.** Kein CTA-/Text-/Black-Screen-Fallback.

### A13. Render-Completion-Gate

Eine vorhandene MP4 bedeutet **nicht fertig**.

Pflichtkette:

```text
reel:ready
→ Phase-1-Animation-Seal
→ Phase-3-Preflight
→ Candidate Render
→ Post-Render-QA
→ Final MP4
→ automatischer reel:export nach 06-export/
→ FINAL_COMPLETE
```

Post-Render-QA muss mindestens prüfen:

- jede Szene hat echten visuellen Inhalt
- Header + Caption + Schwarz allein zählen nicht als Szenenvisual
- Bildszene zeigt wirklich das Nutzerbild
- Animationsszene zeigt echte Mechanik und sichtbare Veränderung
- Hintergrundbewegung zählt nicht
- freier Reel-Hintergrund bleibt schwarz
- Audio, Auflösung und Timeline stimmen
- bei Future-V3-Reels wird der Candidate **vor** der Render-QA automatisch auf -16 LUFS / -1 dBTP gemastert und danach real gemessen; bloß vorhandener Audio-Stream reicht nicht

Ein schwarzes/leeres oder Caption-only Reel darf niemals als fertig gelten.

### A14. Publishing

Für alle Reel-Plattformen gibt es genau **eine** Social-Caption.

Kanonische Quelle:

```text
04-caption/caption.txt
```

Finaler Export:

```text
06-export/caption-universal.txt
```

Dieselbe Caption wird für Instagram Reels, TikTok, Facebook Reels und Snapchat verwendet. Separate Dateien wie `instagram-reels.txt`, `tiktok.txt`, `facebook-reels.txt` oder `snapchat.txt` sind in aktiven Reel-Projekten verboten. YouTube Shorts existieren nicht; YouTube bleibt Longform unter `youtube/`.

### A15. Produktionsbefehle

Im normalen Render-Lauf wird `reel:export` nach bestandener Render-QA automatisch von `render-validated.mjs` gestartet. Der direkte Befehl bleibt nur für einen kontrollierten erneuten Export vorhanden.

```bash
npm run reel:create -- --altsystem --target <Reel-Pfad> --title "Titel"
npm run reel:validate -- <Reel-Pfad>
npm run reel:ready -- <Reel-Pfad>
npm run reel:phase3:preflight -- <Reel-Pfad>
npm run reel:export -- <Reel-Pfad>
```

Kein Agent darf einen fehlgeschlagenen Gate umgehen.
