# FinanzNeo — Projekt-Gehirn für Claude

> Was gilt und wo es steht: [`PRODUKTION.md`](PRODUKTION.md). Zuerst lesen, dann nur die Quelle des beauftragten Formats.

## Auftrag → Quelle

- **Short (9:16):** nur [`docs/SHORTS-ANLEITUNG.md`](docs/SHORTS-ANLEITUNG.md) (Arman, 25.11.2026).
- **Langvideo (16:9):** nur [`docs/LANGVIDEO-STIL.md`](docs/LANGVIDEO-STIL.md) (Arman, 27.11.2026).
- Aussehen: V2 frei, klassisches „Mix 2D“ und „schlicht“ bleiben wählbar (Arman, 23.12.2026). Werkzeuge: [`docs/V2-WERKZEUGE.md`](docs/V2-WERKZEUGE.md). Jeder Agent darf beides komplett bauen, auch die Animation.
- **Altsystem** (`reel:*`, `youtube:*`, `scene-index.json`, Seal, Pure Black, Editorial Motion V3): nur auf ausdrücklichen Auftrag. Regeln und Technik dazu stehen in `reels/PRODUKTIONSSTANDARD.md` (mit Anhang A) und `youtube/PRODUKTIONSSTANDARD.md` (mit Anhang B).

## Kanal

- **FinanzNeo**, Deutsch. Alles rund um Finanzen mit klarem Geldbezug: `docs/CONTENT-SCOPE.md`.
- **Kein reiner Einsteigerkanal:** Die Sprache ist zugänglich, nicht die Themenauswahl eingeschränkt.
- Shorts liegen unter `reels/`, Langvideos unter `youtube/`.
- **Oberste Priorität: Verbesserung nach jedem Video.** Rückschau in `VERBESSERUNGEN.md`, Themen in `THEMEN-REGISTER.md`; keine Wiederholung außer als echtes Update.

## Repository-Sicherheit

- nie direkt auf `main`; neuer Auftrag = eigener Branch
- bestehende Videos nur ändern, wenn sie ausdrücklich Ziel des Auftrags sind
- kein Merge, Force-Push, History-Rewrite, kein Löschen von Branches oder Projekten ohne ausdrückliche Freigabe
- technische Prüfungen und Tests nie abschwächen, nur damit etwas grün wird. Eine Regel ändern heißt: Grund nennen, Quelle ändern, Test anpassen
- keine Platzhalter und keine halbfertigen Bilder als fertig melden; offen sagen, was nicht geprüft ist
- geschützte Dateien: `AGENTS.md`

## Vor dem Abschluss

`npm run validate`, bei Remotion-Änderungen zusätzlich `npm run build`. Bei Shorts ersetzt `node scripts/kanal/short.mjs render <slug>` beides.
