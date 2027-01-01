---
name: finanzneo-short
description: Baut einen FinanzNeo-Short (9:16, freie V2-Welt oder klassisch „Mix 2D“) komplett von Thema und Skript über Kanalstimme und selbst gezeichnete Remotion-Animation bis zur geprüften MP4. Verwenden, sobald Arman einen Short, ein Reel oder ein Kurzvideo für FinanzNeo möchte. Nicht für YouTube-Langvideos.
---

# FinanzNeo-Short

1. Lies **`docs/SHORTS-ANLEITUNG.md` vollständig**. Sie ist die einzige Ablauf-Quelle für Shorts und gilt vor allen älteren Reel-Regeln (`finanzneo-reel`, 3 Phasen, Flow-Bilder, schwarzer Hintergrund, Animations-Seal).
2. Lies `docs/FINANZNEO-SHORTS-STIL.md` (was fest und was frei ist), `docs/V2-WERKZEUGE.md`, `docs/FINANZNEO-SKRIPT-UND-STIMME.md` (so entsteht der Text, immer ganz lesen). `docs/STORYTELLING.md` nur zum Nachschlagen.
3. Überfliege für das Handwerk `reels/2026-11-23_bis_2026-11-29/reel-04_tanken-12-uhr/ShortTanken.tsx` (Maßstab für Sorgfalt, nicht für das Aussehen).
4. Arbeite die Schritte mit `node scripts/kanal/short.mjs` ab: `umgebung` → `neu` → `skript` → `probelesen` → `fachlesen` → `redaktion` → **Arman liest den Text** → `stimme` → `bau` → `vorschau` → `render`.
   Vor dem Schreiben den Fund notieren (das Erstaunlichste am Thema) und prüfen, ob er zu spät kommt. Leerzeilen trennen Gedanken, nicht Bilder. Nach `stimme` jede Stelle mit „⚠ anhören“ hören und `scripts/kanal/sprachfluss.py <ordner>` lesen.
5. Öffne jeden Kontaktbogen als Bild und verbessere, bis die Checkliste in Schritt 6 erfüllt ist.
6. Ende: alles ✓ bei `render`, MP4 und Cover nennen, offen sagen, was ungeprüft ist. Nicht veröffentlichen, nicht mergen, Commit und Push nur auf Ansage.
