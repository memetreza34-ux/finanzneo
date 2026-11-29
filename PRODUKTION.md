# FinanzNeo — Verbindlicher 1-Phasen-Vollautopilot mit Google Flow

## Ziel & Format
Deutschsprachiger Finanzkanal für **16:9-Longform-Videos (1920×1080, 30 fps)** und **9:16-Reels (1080×1920, 30 fps)**.
Es gibt **keine getrennten Nutzer-Phasen, keine manuellen Zwischenfragen und keine Freigabestopps mehr**. Der Agent führt jedes Video in **einem einzigen, durchgehenden Autopilot-Durchlauf** von der Themenwahl bis zur fertigen MP4-Datei komplett autonom aus und trifft alle kreativen und technischen Entscheidungen (Thema, Bildwelt, Referenzen, Cover-Auswahl, Bild-Nachbesserung, Schnitt) selbstständig.

> **Shorts (9:16):** eigener Ablauf in [`docs/SHORTS-ANLEITUNG.md`](docs/SHORTS-ANLEITUNG.md), gilt dort vor diesem Dokument (keine Flow-Bilder, eigene Stimm- und Render-Befehle).

---

## Die verbindliche 7-Schritte-Chronologie (1 durchgehender Lauf)

### 1. Thema, Recherche & Klick-Konzept (Autonom)
- Der Agent wählt selbstständig ein starkes, klickstarkes Finanz-Thema (Zinsen, Inflation, Steuern, ETF/Aktien, Kredite, Gesetzesänderungen, Betrugsmaschen, Konsum).
- Alle Zahlen, Paragrafen und Quellen werden wasserdicht recherchiert und dokumentiert.
- Vor dem Schreiben stehen der klickstärkste YouTube-/Reel-Titel und das Thumbnail-Konzept fest.

### 2. Skript & Szenen-Regieplan
- Hook in den ersten 3–5 Sekunden (Verlustangst, Neugier, Geldfehler), danach nachvollziehbare Argumentationskette bis zum konkreten Mehrwert.
- Das Skript wird in präzise Visual Beats unterteilt:
  - **Longform (16:9):** Ø 3,5–5 Sekunden pro Beat.
  - **Reels (9:16):** Ø 1,8–2,5 Sekunden pro Beat.
- Fachbegriffe und Zahlen werden für die Sprachausgabe phonetisch vorbereitet.

### 3. Geklonte Master-Stimme zuerst (`npm run youtube:stimme`)
- Der Agent erzeugt **vor** der Bildproduktion das finale Voiceover über die lokale Qwen3-TTS-Engine mit der kalibrierten FinanzNeo-Kanalstimme:
  - **Longform:** `npm run youtube:stimme -- youtube/<Projekt>` → `4-audio-hier-rein/voiceover.wav`.
  - **Reels:** dieselbe Kanalstimme → `02-audio/voiceover.wav`. Für Shorts: `node scripts/kanal/short.mjs stimme <slug>`.
- Danach liefert Whisper die echten Wortzeiten; Schnitte und Untertitel richten sich nur nach ihnen.
- Dadurch steht die exakte Sekundendauer jedes einzelnen Satzes und jedes Beats vor dem Schnitt unverrückbar fest.

### 4. Bildwelt-Anker & Autonome Cover-Entscheidung in Google Flow (`flow-mcp`)
- **Kanal-Bildwelt (`Editorial Finance 2.5D`):** Helle, edle Hintergründe (Weiß, Slate, Ice-Grey) oder tiefe Kontraste, klare 3D-Finanz-Icons, reduzierte Schaubilder, echte Beleg-Elemente (Gesetze, offizielle Rechnungen, Charts). Keine kitschigen Comic-Gesichter, keine unleserlichen Mini-Grafiken.
- **Reels (9:16):** Werkzeugkasten offen – Flow-Bilder, echte freie Fotos (Wikimedia Commons, Lizenz in `public/arsenal/bilder/BILDNACHWEISE.json`), Folien, Charts und Belege aus Remotion, Bausteine aus `src/brand/arsenal/`. Qualitätsregeln: `reels/PRODUKTIONSSTANDARD.md`.
- **Longform (16:9):** Der Bildmix-Vertrag bleibt (gezeichnete Flow-Bilder höchstens 40 % der Sprechzeit, Rest Folien, Belege, Daten; geprüft von `scripts/lib/youtube-quality.mjs`).
- Der Agent ruft zuerst `flow_status` auf und öffnet dann über **Flow MCP** (`flow_new_project`) ein Projekt in Google Flow. **Bilder kosten 0 Credits.**
- **Flow-Videoclips (Arman, 16.11.2026):** Der Agent darf Clips selbst einplanen – pro Reel bis 2 Clips / höchstens 25 Credits, pro Langvideo bis 6 Clips / höchstens 80 Credits; alles darüber vorher fragen. Clips nur für Stimmung, Hook und Beispielszenen, nie für Zahlen, Charts oder Belege; keine echten Personen als KI-Video; kein Text im Clip. Ablauf: Standbild kostenlos erzeugen und prüfen, dann daraus animieren (`flow_generate` mit `first_frame`), Modell standardmäßig Omni 1.1 Flash.
  1. **Stil- & Objekt-Referenz (`00-referenz.png`):** Erzeugung des zentralen Referenzblatts, damit alle Szenen stilistisch harmonieren.
  2. **3 Cover-Kandidaten (`A`, `B`, `C`) → Autonome Auswahl:** Der Agent generiert 3 Cover-Varianten, **schaut sie sich selbst an (Read-Werkzeug)**, wählt eigenständig das visuell stärkste Cover mit fehlerfreier deutscher Typografie als finales `cover.png` (`THUMBNAIL.png`) aus und **löscht die 2 anderen Kandidaten sofort und restlos**.

### 5. Vollautomatische Szenen-Produktion & Strenge Eigenkontrolle (`flow-mcp`)
- Der Agent übergibt die Bildprompts samt angehängter Referenz (`00-referenz.png`) über `flow_agent_images` / `flow_generate` an Google Flow und lädt sie per `flow_download` direkt herunter.
- **Verbindliche Sicht- & Qualitätskontrolle durch den Agenten:**
  - Der Agent prüft jedes heruntergeladene Bild selbst visuell.
  - Fehlt ein Bild, weicht der Stil ab, passt das Motiv nicht zur gesprochenen Finanz-Aussage oder enthält Text im Bild Fehler, **löscht der Agent dieses Bild sofort und generiert exakt diese Szene automatisch neu**, bis alle Szenen lückenlos und fehlerfrei vorliegen.

### 6. Synchronisation, Motion, Belege & Finaler Render
- Die geprüften Szenenbilder und Belege werden sekundengenau auf die Sprachspur gelegt.
- Render erfolgt über die etablierte Remotion-Engine (`npm run youtube:render -- youtube/<Projekt>` bzw. `npm run reel:render`).

### 7. Endkontrolle & Saubere Übergabe
- Der Agent prüft das gerenderte Video: Audio −16 LUFS / −1 dBTP (mastern `youtube:render` und `reel:render` automatisch), Bild-Ton-Synchronität, saubere Übergänge. Bei Shorts zusätzlich `npm run reel:auto-qa -- <video.mp4>` plus Sichtprüfung der Kontaktbögen.
- Erst wenn alles fehlerfrei ist, erfolgt die Übergabe an den Nutzer.

---

## Ordnerstruktur (so, wie der Code sie anlegt und prüft)

**Longform** (`youtube/<datum>_<thema>/`):
```text
1-script/            Skript
2-bildprompts/       Bildprompts (Flow)
3-bilder-hier-rein/  fertige Flow-Bilder
4-audio-hier-rein/   voiceover.wav
5-export/            video.mp4, cover.png, caption.txt, untertitel-zeitstempel.txt
_intern/             Recherche, Quellen, Daten, Projektdateien
```

**Reels** (`reels/<woche>/<reel>/`): `01-script/`, `02-audio/`, `03-szenen/`, `04-caption/`, `05-projektdateien/`, `06-export/` (Details: `CLAUDE.md` §4 und `reels/PRODUKTIONSSTANDARD.md`).

Kein Ballast: verworfene Entwürfe kommen nach `_archiv/` (lokal, nicht im Repo), Zwischenstände in `_intern/` bzw. `05-projektdateien/`.
