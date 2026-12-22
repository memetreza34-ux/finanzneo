# FinanzNeo

Remotion-Studio und Produktionspipeline für deutsche Finanz-Erklärvideos.

## Übergabe für neue Chats mit ChatGPT und Claude

Für die laufende Qualitätsarbeit zuerst die [aktuelle Roadmap auf dem Arbeitsbranch](https://github.com/memetreza34-ux/finanzneo/blob/improvement/finanzneo-quality-v4/docs/FINANZNEO-QUALITY-ROADMAP.md) und die jüngsten Commits auf `improvement/finanzneo-quality-v4` lesen. Der Stand auf main kann abweichen.

Ziel sind natürliche Skripte, abwechslungsreiche Motion Graphics und spannende längere Finanzvideos. Arman übermittelt die Prompts und entscheidet. ChatGPT analysiert jeweils das nächste offene Problem und schreibt einen kopierbaren Auftrag. Claude prüft die Lösung kritisch, setzt sie um und berichtet über Commit, Tests, Einwände und offene Punkte. ChatGPT prüft den tatsächlichen Diff vor der Abnahme und gibt bei Bedarf einen Korrekturprompt.

Bei ausstehender externer Prüfung dort fortsetzen. Nach jeder Übergabe die Roadmap mit Status, geprüftem Commit, offenen Fragen und nächstem Schritt aktualisieren. Keine Zwischenproduktion und keine Credits verbrauchen. Erst nach den Verbesserungen und Armans Freigabe einen Test-Short erstellen.

## Start

```bash
npm ci
npm run validate
npm run studio
```

## Aktiver Produktionsstandard

Die aktuell zusammengehörige Kombination aus Reel-Layout, Hintergrund, Bildwelt, Flow-Modus, Animationsstandard und Produktions-Gates steht in:

```text
config/finanzneo-production-standard.json
```

`CLAUDE.md` bleibt die höchste Regelquelle für Produktionsverantwortung und Agent-Verhalten. Der schnelle Einstieg liegt in `START-HIER.md`.

## Zentrale Befehle

```bash
npm run reel:create -- --target reels/<Woche>/<Tag>/<Reel> --title "Titel"
npm run reel:validate -- reels/<Woche>/<Tag>/<Reel>
npm run reel:ready -- reels/<Woche>/<Tag>/<Reel>
npm run reel:sort-images -- reels/<Woche>/<Tag>/<Reel>
npm run youtube:create -- --target youtube/<Projekt> --title "Titel"
npm run youtube:validate -- youtube/<Projekt>
npm run youtube:ready -- youtube/<Projekt>
npm run protect:install
npm run build
npm run smoke
npm run render
```

## Struktur

- `config/` — aktive Maschinen-Konfiguration und Locks
- `src/design-system/` — öffentlicher Importpfad für neue Produktion
- `src/production/reel-template/` — technische Reel-Vorlage
- `src/root/` — getrennte Production-, Experiment- und Showcase-Registries
- `reels/` — konkrete Reel-Projekte
- `youtube/` — eigenständige YouTube-Longform-Projekte
- `scripts/` — Scaffold, Validatoren und Render-Gates
- `docs/` — Detailregeln, Workflows und Qualitätsstandards

Verbindliche Abläufe: `docs/3-PHASEN-WORKFLOW.md` und `docs/YOUTUBE-LONGFORM-WORKFLOW.md`.

Die Produktionsregistry bleibt bewusst eine Freigabeliste und kann leer sein, solange kein Reel den vollständigen Produktionspfad bestanden hat.
