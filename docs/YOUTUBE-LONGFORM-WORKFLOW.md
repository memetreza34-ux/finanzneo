# FinanzNeo — YouTube-Longform in drei Phasen

> **ALTSYSTEM.** Gilt nur für bestehende Projekte dieses Systems, nicht für neue Videos. Neue Langvideos: `docs/LANGVIDEO-STIL.md`. Rangfolge: `PRODUKTION.md`.

> Bei Widersprüchen gilt `youtube/PRODUKTIONSSTANDARD.md`. Für Motion gilt zusätzlich `docs/YOUTUBE-MOTION-V3.md`.

YouTube-Longform ist ein eigenständiges Format. Ein Reel wird weder gestreckt noch als YouTube Short gespiegelt. Ein Thema gehört in Longform, wenn es für Verständnis echte Tiefe braucht: mehrere Schritte, Beispiele, Vergleiche, Rechnungen, Einordnung oder häufige Fehler.

## Phase 1 — ChatGPT bereitet vollständig vor

ChatGPT erstellt im YouTube-Projektordner ohne offene Platzhalter:

- Briefing, Lernziel, Kernversprechen und Begründung für Longform
- geprüfte Recherche, Quellen, Datenstand, Annahmen und Rechenwege
- Hook, Kapitel-Dramaturgie und Retention-Plan
- vollständiges deutsches Voiceover-Skript
- gesprochene Gedanken und sichtbare Visual Beats
- danach die beste Visualart je Beat: `image`, `animation`, `hybrid`, `data`, `beleg` (echter Quellen-Screenshot, `docs/YOUTUBE-BELEG-SZENEN.md`) oder `folie` (Erklär-Folie, `docs/YOUTUBE-BILDMIX-UND-COVER.md`)
- für jedes Beleg-Visual den Screenshot mit `npm run youtube:belege -- youtube/<Projekt>`
- Visual-Plan ohne feste Visualzahl und ohne feste Bild-/Animationsquote
- alle Google-Flow-Bildprompts in Englisch und mit exakten Dateinamen
- für jedes Motion-Visual produktionsreife `animation.tsx`
- pro Motion-Visual `viewerChange`, `animationIntent`, `mechanicId`, `visualTechniqueId`, `techniqueDescription`, freien `compositionFamilyId`, `toolStack`, `motionSignature`, Motion Channels und Visual Beats
- Thumbnail-Prompt (Motiv rechts, ohne Text) und `thumbnail.cover` mit dem exakten Cover-Text
- Titelvarianten, finalen Titel, Beschreibung, Kapitel, Keywords, Hashtags
- Quellen-/Disclaimer-Text, angehefteten Kommentar, Community-Post und Upload-Checkliste
- Promo-Texte für Instagram, TikTok, Facebook und Snapchat

### Motion-Auswahl — Viewer Change zuerst

Nicht zuerst eine vorhandene Komponente oder Animationsfamilie wählen.

Für jeden Motion-Beat zuerst in einem Satz beantworten:

> Was soll der Zuschauer tatsächlich sehen, das sich verändert, enthüllt, vergleicht, aufbaut, zerlegt oder räumlich erschließt?

Danach darf Phase 1 frei zwischen Custom React, SVG, CSS 3D, Canvas, Three.js/R3F, Datenvisualisierung, Timeline, Kinetic Type, Document Motion, Simulation, Flow+Remotion-Hybrid und weiteren sinnvollen oder neu kombinierten Remotion-Techniken wählen.

Composition Families sind nur freie Beschreibungen, keine Whitelist. Bestehende FinanzNeo-Komponenten und `Physical*`-Primitives sind optionale Werkzeuge, keine Pflichtvorlagen.

Vor Freigabe prüft Phase 1 die letzten vier Motion-Visuals. Ein anderer Name reicht nicht als Variation: Kamera, Layout und sichtbare Transformation dürfen nicht einfach wiederholt werden, außer die Wiederholung ist für Verständnis/Vergleich wirklich sinnvoll und wird mit `repeatTechniqueReason` begründet.

Vor Phase 2:

```bash
npm run youtube:validate -- youtube/<Projekt>
npm run youtube:animation:validate -- youtube/<Projekt>
npm run youtube:phase1:seal -- youtube/<Projekt>
```

Der Motion-V3-Seal bindet sowohl die kanonischen Motion-Quellen per SHA-256 als auch den kreativen Vertrag aus Viewer Change, Intent, Mechanik, Technikbeschreibung, Tool-Stack, Motion-Signatur, Channels und Beats.

## Phase 2 — Nutzer erstellt Bilder und Audio

Dem Google-Flow-KI-Agenten wird ausschließlich diese Datei gegeben:

```text
04-visuals/alle-bildprompts.txt
```

Der Agent arbeitet strikt:

```text
GENAU EIN BILD ERZEUGEN
→ VOLLSTÄNDIG WARTEN
→ SOFORT EXAKT UMBENENNEN
→ SPRECHPUNKT + FIRST-GLANCE-KLARHEIT + 16:9 + DATEINAME PRÜFEN
→ ERST DANN DAS NÄCHSTE BILD
```

- Bilder folgen `finanzneo-editorial-finance-v1` aus `docs/FINANZNEO-IMAGE-WORLD.md`.
- Unabhängige Bilder frei neu gestalten. Bei geplanten progressiven Folgen das freigegebene vorherige Bild als echte Referenz anhängen und nur die geplante Änderung ergänzen.
- Fehlerhafte Bildnummer wiederholen; nie parallel oder als Batch fortfahren.
- Nicht-Bild-Visualnummern überspringen, aber nicht neu nummerieren.
- Alle fertigen Dateien gemeinsam nach `04-visuals/00-ALLE-BILDER-HIER-REIN/` legen.
- Alle YouTube-Quellbilder und das Thumbnail sind horizontal `16:9`.
- Genau ein finales Voiceover in `4-audio-hier-rein/`: seit 01.11.2026 (Armans Wunsch) normalerweise automatisch mit `npm run youtube:stimme -- youtube/<Projekt>` in der festen Kanalstimme (`youtube/_kanal/stimme/README.md`), danach von Arman angehört und freigegeben. Eine eigene Aufnahme bleibt erlaubt.
- Aus genau diesem Audio echte Wort-Zeitstempel erzeugen (`youtube:stimme` legt `_intern/03-audio/whisper.json` gleich mit an).

Antigravity erzeugt keine fehlenden Bilder und kein Ersatz-Voiceover; `youtube:stimme` ist ein Phase-2-Schritt, kein Phase-3-Ersatz.

## Phase 3 — Integration, Retiming, QA und Render

Der Auftrag lautet:

```text
Mach das YouTube-Video: youtube/<Projekt>
```

Phase 3 beginnt immer mit:

```bash
npm run youtube:ready -- youtube/<Projekt>
```

Bei erfolgreicher Prüfung arbeitet der Executor ohne Rückfragen und Zwischenstopps:

1. finale Audio- und Bildassets einlesen
2. unveränderten Phase-1-Motion-V3-Seal prüfen
3. Timeline aus Voiceover, Visual Beats und Kapiteln ableiten
4. versiegelte Motion-Quellen integrieren und nur zeitlich an echtes Audio anpassen
5. Texteinblendungen, Untertitel und freigegebene lokale SFX integrieren
6. 1920 × 1080 bei 30 fps rendern
7. Validator, Tests, Typecheck und Render-QA ausführen
8. Bildsatz, Thumbnail, komplette MP4, Ton und Lautheit prüfen
9. Kapitel-Zeitstempel und Upload-Paket an den finalen Render anpassen

Phase 3 darf eine versiegelte Animation **nicht** durch eine einfachere Karten-, Balken-, Coin- oder Standardanimation ersetzen. Kreative Änderungen bedeuten zurück zu Phase 1, erneute Motion-Validation und erneuten Seal.

Phase 3 stoppt nur bei einem echten Blocker und meldet alle Blocker gesammelt mit exakten Pfaden.
