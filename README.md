# FinanzNeo

Remotion-Studio und Produktionspipeline für deutsche Finanz-Erklärvideos.

## Start

```bash
npm ci
npm run validate
npm run studio
```

## Was gilt

`PRODUKTION.md` nennt für jedes Format die eine Quelle und die Rangfolge. Maschinenlesbar: `config/finanzneo-production-standard.json`. Schneller Einstieg: `START-HIER.md`.

## Zentrale Befehle

```bash
node scripts/kanal/short.mjs hilfe   # Shorts, von der Idee bis zur MP4
npm run validate                     # alle kostenlosen Prüfungen
npm run build
npm run protect:install
```

Langvideos: Ablauf in `docs/LANGVIDEO-STIL.md`. Die Befehle `reel:*` und `youtube:*` gehören zum Altsystem.

## Struktur

- `config/` — aktive Maschinen-Konfiguration und Locks
- `src/design-system/` — öffentlicher Importpfad für neue Produktion
- `src/production/reel-template/` — technische Reel-Vorlage
- `src/root/` — getrennte Production-, Experiment- und Showcase-Registries
- `reels/` — konkrete Reel-Projekte
- `youtube/` — eigenständige YouTube-Longform-Projekte
- `scripts/` — Scaffold, Validatoren und Render-Gates
- `docs/` — Detailregeln, Workflows und Qualitätsstandards

Abläufe des Altsystems: `docs/3-PHASEN-WORKFLOW.md` und `docs/YOUTUBE-LONGFORM-WORKFLOW.md`.

Die Produktionsregistry bleibt bewusst eine Freigabeliste und kann leer sein, solange kein Reel den vollständigen Produktionspfad bestanden hat.
