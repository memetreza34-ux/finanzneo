# FinanzNeo — Regeln für alle Agenten

## Was soll gebaut werden?

Rangfolge und Regelarten (zwingend, Marke, kreativ): `PRODUKTION.md`.

| Auftrag | Quelle |
|---|---|
| **Short, Reel, Kurzvideo (9:16)** | **`docs/SHORTS-ANLEITUNG.md`** mit `node scripts/kanal/short.mjs`. **Jeder Agent** (Claude, Codex, Antigravity, Gemini) darf Shorts komplett bauen, auch die Animation (Arman, 25.11.2026) |
| **Langvideo (16:9)** | **`docs/LANGVIDEO-STIL.md`** (Stil „schlicht“: weiß, keine Gesichter). **Jeder Agent** darf neue Langvideos komplett bauen, auch die Animation (Arman, 27.11.2026) |
| Altsystem: Reels mit `scene-index.json`, Langvideos aus `youtube:create` | `reels/PRODUKTIONSSTANDARD.md` bzw. `youtube/PRODUKTIONSSTANDARD.md`; nur auf ausdrücklichen Auftrag |

**Stil nicht mischen** (Arman, 27.11.2026): Shorts immer im Mix-2D-Stil (Neon-Linie, gezeichnete Figuren und Motive, wechselnde Orte und Tageszeiten), Langvideos immer im Stil „schlicht“ (weiß, keine Figuren, keine Gesichter).

Nach dem Auftrag zuerst die Quelle ganz lesen, dann arbeiten. Mit Arman Deutsch, kurz und klar.

# Verbindlicher Schreibschutz

Diese Regeln gelten für jeden KI-Agenten und jede automatisierte Änderung in diesem Repository.

## Geschützte Bereiche

Ohne ausdrücklichen Auftrag des Nutzers dürfen folgende Bereiche nicht geändert, umbenannt oder gelöscht werden:

- `AGENTS.md`, `CLAUDE.md`, `MASTER-PROMPTS.md`, `START-HIER.md`
- Produktionsstandards und 3-Phasen-Workflows für Reels und YouTube
- Bildwelt-, Publishing- und Vertragsdateien
- Validatoren, Scaffolder, Readiness-Prüfungen und deren Tests
- `src/brand/`, `src/finance/` und `.github/workflows/`
- Lockfiles und `package.json`
- bestehende Reel-/YouTube-Projekte und Nutzerassets

## Motion-Graphics-Zuständigkeit (nur Altsystem)

> Gilt nicht für Shorts nach `docs/SHORTS-ANLEITUNG.md` und nicht für neue Langvideos nach `docs/LANGVIDEO-STIL.md` (Arman, 27.11.2026).

- **Claude Code Opus 5.5** ist der einzige kreative Implementierer versiegelter Remotion-`animation.tsx` in Altsystem-Projekten; Agent-Konfiguration: `.claude/agents/finanzneo-motion-director.md`.
- ChatGPT liefert Skript, geprüfte Zahlen, Visual Beats und präzise Motion-Briefs; Antigravity übernimmt nach Fertigstellung Integration, Rendering und technisches QA, ohne die Motion-Quelle zu ersetzen.
- Ein Phase-1-Seal erfolgt erst **nach** Opus-Implementierung und sichtbarer Review des echten Motion-Renders. Bei Problemen geht das betroffene Visual zurück zu Opus und wird erneut validiert und versiegelt.
- Diese Regel ist eine Arbeitsvereinbarung zwischen Agenten, keine automatisch gestartete oder technisch erzwungene Remote-Delegation. Sie ändert keine bestehenden Projektassets oder bereits versiegelten Animationen.
- Detailvertrag: `docs/MOTION-AUTHORSHIP-CLAUDE-OPUS.md`.

## Pflichtablauf

1. Vor Änderungen Branch, Status und Start-HEAD prüfen.
2. Nie direkt auf `main` arbeiten.
3. Nur ausdrücklich beauftragte Dateien ändern.
4. Keine Schutzprüfung abschwächen oder umgehen, nur um einen Lauf grün zu bekommen.
5. Vor Abschluss `npm run validate` ausführen; bei Remotion-Änderungen zusätzlich `npm run build`. Für Shorts ersetzt `node scripts/kanal/short.mjs render <slug>` beides.
6. Löschungen, Force-Push, Merge und Shared-History-Änderungen nur nach ausdrücklicher Nutzerfreigabe.

Absichtliche Änderungen an geschützten Kerndateien benötigen eine bewusste Einmalfreigabe beim Commit. Die Freigabe ist kein Ersatz für Tests und Nutzerauftrag.
