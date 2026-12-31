---
description: Neuen FinanzNeo-Short in freier V2-Welt bauen, von Thema und Skript bis zur geprüften MP4.
---

# Short erstellen

1. `docs/SHORTS-ANLEITUNG.md`, `docs/FINANZNEO-SHORTS-STIL.md` und `docs/FINANZNEO-SKRIPT-UND-STIMME.md` sowie `docs/V2-WERKZEUGE.md` lesen.
2. `git switch -c reel/<datum>-<slug>`
3. `node scripts/kanal/short.mjs umgebung`
4. `node scripts/kanal/short.mjs neu "<Titel>" --slug <slug>`, Register eintragen, Fakten nach `docs/FAKTEN.md` recherchieren, `quellen.md` und Skript schreiben
5. `node scripts/kanal/short.mjs skript <slug>` ohne ✗, dann `… probelesen <slug>`, `… fachlesen <slug>` und `… redaktion <slug>`: gegenlesen, verbessern, Text an Arman. Hier anhalten, bis Arman Ja sagt, dann `--freigabe "Arman"`
6. `node scripts/kanal/short.mjs stimme <slug>`
7. `node scripts/kanal/short.mjs bau <slug>` (klassisch: `--ort <ort> --zeit <zeit>`), dann pro Abschnitt die sichtbare Veränderung festlegen, erst danach Motive und Szenen bauen
8. `node scripts/kanal/short.mjs vorschau <slug>`, alle Kontaktbögen ansehen, verbessern, wiederholen
9. `node scripts/kanal/short.mjs render <slug>` bis alles ✓
10. Arman MP4 und Cover nennen. Nicht veröffentlichen.
