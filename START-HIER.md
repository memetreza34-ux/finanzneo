# FinanzNeo — Start hier

1. **[`PRODUKTION.md`](PRODUKTION.md)** lesen: Welches Format, welche Quelle, was gilt bei Widersprüchen.
2. Dann nur die Quelle des Formats:
   - **Neuer Short (9:16):** [`docs/SHORTS-ANLEITUNG.md`](docs/SHORTS-ANLEITUNG.md), `node scripts/kanal/short.mjs hilfe`
   - **Neues Langvideo (16:9):** [`docs/LANGVIDEO-STIL.md`](docs/LANGVIDEO-STIL.md)
   - Aussehen: in Shorts und Langvideos frei, auch gemischt, passend zur Geschichte (Arman, 23.12.2026). Werkzeuge: [`docs/V2-WERKZEUGE.md`](docs/V2-WERKZEUGE.md).
3. Schutzregeln für alle Agenten: [`AGENTS.md`](AGENTS.md).

## Altsystem (nur auf ausdrücklichen Auftrag)

Die 3-Phasen-Reels und die Langvideos mit Flow-Bildern bleiben lauffähig. Ihre Gerüste starten nur mit dem Schalter `--altsystem`, damit alte Regeln nicht versehentlich in neue Videos geraten:

```bash
npm run reel:create -- --altsystem --target reels/<Woche>/<Tag>/<Reel> --title "Titel"
npm run youtube:create -- --altsystem --target youtube/<Projekt> --title "Titel"
```

Regeln und Phase-3-Befehle: `reels/PRODUKTIONSSTANDARD.md` und `youtube/PRODUKTIONSSTANDARD.md`. Eine vorhandene MP4 allein ist kein Fertigkeitsnachweis.

## Regeln ändern

Nur die eine Quelle ändern und dort die überholte Aussage ersetzen. Neue Dokumente unter `docs/` müssen in `config/finanzneo-production-standard.json` eingeordnet sein, sonst schlägt `npm run validate:regel-register` fehl.
