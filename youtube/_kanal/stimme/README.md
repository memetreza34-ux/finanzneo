# FinanzNeo-Kanalstimme

Seit 01.11.2026 entsteht das YouTube-Voiceover automatisch aus `1-script/script.txt` (Armans ausdrücklicher Wunsch). Das läuft lokal auf dem Mac und kostet nichts.

```bash
npm run youtube:stimme -- youtube/<Projekt>
```

Danach unverändert weiter:

```bash
npm run youtube:zusammenbau -- youtube/<Projekt> --whisper youtube/<Projekt>/_intern/03-audio/whisper.json
```

## Was der Befehl macht

1. liest `1-script/script.txt`, spricht **Zeile für Zeile** (lange Zeilen an Satzgrenzen geteilt)
2. schreibt Ziffern deutsch aus (`15,9 %` → „fünfzehn Komma neun Prozent“, `20. November 2026` → „zwanzigsten November zweitausendsechsundzwanzig“) und ersetzt Abkürzungen aus `aussprache.json`. Skript und Untertitel bleiben unverändert.
3. Pausen im fertigen Voiceover: Zeile 0,4 s · Leerzeile (Absatz) 0,6 s · mehrere Leerzeilen (Kapitel) 0,85 s
4. prüft jede Zeile auf auffällige Länge (Verschlucker/Wiederholungen) und erzeugt sie bei Bedarf neu (max. 3 Versuche)
5. bringt alles auf das Kanaltempo von **genau 160 Wörtern/Min** (der `atempo`-Faktor wird je Skript aus Wortzahl, Rohlänge und festen Pausen gerechnet, begrenzt auf 0,9–1,3; die Tonhöhe bleibt. Ein fester Faktor 1,1 ergab beim Girokonto-Skript 176 statt 160; Arman, 08.11.2026: 180 war im fertigen Video „viel zu schnell“) und mastert auf **−16 LUFS / −1 dBTP**, 48 kHz mono → `4-audio-hier-rein/voiceover.wav`
6. erzeugt Whisper-Wortzeiten → `_intern/03-audio/whisper.json` und nennt den nächsten Befehl

Zwischenstände liegen in `_intern/03-audio/stimme/` (nicht im Git), im Originaltempo. Ändert sich nur `tempo` in `stimme.json`, wird keine Zeile neu gesprochen. Wird das Skript geändert, spricht ein neuer Lauf **nur die geänderten Zeilen** neu. Eine vorhandene Aufnahme wird nie gelöscht: Mit `--ueberschreiben` wandert sie nach `_intern/03-audio/ersetzt/`.

Optionen: `--ueberschreiben` · `--ohne-zeitstempel` · `--nur-zeilen N` (Probelauf) · `--whisper-modell large-v3-turbo` (Standard: `small`)

**Vor dem Zusammenbau einmal komplett reinhören.** Ist eine Zeile falsch betont: im Skript umformulieren oder in `aussprache.json` eintragen und den Befehl erneut starten. Nur diese Zeile wird neu gesprochen.

## Die Stimme

| | |
|---|---|
| Stimme | Nachbau der Google-KI-Stimme aus den bisherigen Videos (gewählt von Arman am 03.11.2026 per Hörvergleich) |
| Referenz | `referenz-alte-stimme.wav` (16,95 s aus `Finanzneo 1.mp4`, Video 0 % Finanzierung) + exakter Text in `stimme.json` |
| Engine | [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS), Apache 2.0 (kommerziell erlaubt), über [mlx-audio](https://github.com/Blaizzy/mlx-audio) (MIT) auf Apple Silicon |
| Modell | `mlx-community/Qwen3-TTS-12Hz-1.7B-Base-bf16` (4,5 GB) |
| Sprechtempo | genau 160 Wörter/Min, Faktor je Skript gerechnet (`tempo` in `stimme.json`) |
| Rechenzeit | ca. 0,5× Echtzeit auf M4 / 16 GB → 10 min Skript ≈ 20 min Rechenzeit |

Feste Stimme: Referenz, Modell und Einstellungen stehen im Repo, die Seeds werden aus dem Sprechtext abgeleitet. Unveränderte Zeilen kommen aus dem Zwischenspeicher und bleiben dadurch gleich. Ob ein Neulauf ohne Zwischenspeicher exakt gleich klingt, wurde nicht getestet.

**Nicht verwechseln:** Die neu entworfenen Stimmen vom 01./02.11. (VoiceDesign A–I) hat Arman verworfen („klingt komisch“). Ausgetauscht wird die Stimme nur bewusst: neue Referenz + neue `id` in `stimme.json` + Eintrag in `VERBESSERUNGEN.md`.

## Nutzungsrechte: offen (geprüft am 30.12.2026)

**Kurz:** Die Stimme bleibt, wie sie ist. Eine Erlaubnis für ihren Weg ist aber nicht belegt. Bis dahin sperrt `config/kanal-tonrechte.json` jede endgültige Freigabe. Das ist ein Leseergebnis, keine Rechtsberatung.

**Herkunft:** Die Originaldateien sind MP4 mit weißer Fläche, Mono-Ton in 24 kHz und dem Vermerk `encoder=Google`. Das passt zu Google Vids, Funktion „AI Voiceover“, als Video exportiert. Bewiesen ist es nicht. Daraus wurden 16,95 s Vorlage, die Qwen3-TTS bei jedem Satz lokal nachbildet. Es wurde kein Modell trainiert.

| Offizielle Quelle | Was sie für uns heißt |
|---|---|
| [Google-Nutzungsbedingungen](https://policies.google.com/terms?hl=en&gl=DE), gültig seit 30.07.2026 | Google beansprucht selbst erzeugte Inhalte nicht. KI-Inhalte der Dienste dürfen aber nicht zur Entwicklung von Modellen oder verwandter KI-Technik dienen. Ob eine Stimmvorlage darunter fällt, steht dort nicht |
| [Workspace-Sonderbedingungen](https://workspace.google.com/terms/service-terms/?hl=en), 12.4, nur bei Firmenkonto | Verboten als wesentliche Zutat für konkurrierende Modelle. Enger gefasst, unser Fall bleibt ungeregelt |
| [Richtlinie zu verbotener KI-Nutzung](https://policies.google.com/terms/generative-ai/use-policy/update?hl=en), Fassung ab 05.01.2027 | Nennt das Nachbilden von Teilen der Dienste. Ob eine Stimme dazu zählt, ist offen. Herkunft nicht verschleiern: unser KI-Hinweis in der Beschreibung bleibt Pflicht |
| [Vids-Hilfe zum Voiceover](https://support.google.com/docs/answer/15070345?hl=en) und [zu KI-Clips](https://support.google.com/docs/answer/16143507?hl=en) | Kein Wort zu kommerzieller Nutzung oder Nachbildung der Stimme. Clips und Bilder sind nur für Vids gedacht, Voiceover ist dort nicht genannt |

**Nicht vermischen:** Ein direkt in Vids erzeugtes Voiceover zu veröffentlichen ist eine andere Frage als die Stimme außerhalb nachzubilden. Offen ist vor allem das Zweite. Apache 2.0 deckt nur das Modell ab, nicht die Vorlage.

**Was klärt es:** 1. Arman bestätigt Produkt und Kontoart (privat oder Workspace). 2. Schriftliche Auskunft von Google oder einer Fachanwaltskanzlei. Eine persönliche Zustimmung ersetzt das nicht. Kommt keine Erlaubnis, liegt als Ausweg die Anleitung für eine eigene Aufnahme in `eigene-aufnahme/`. Nichts davon wurde umgesetzt.

## Einrichtung (einmalig, außerhalb des Repos)

```bash
mkdir -p ~/finanzneo-tts && cd ~/finanzneo-tts
uv venv --python 3.12 .venv
uv pip install --python .venv/bin/python mlx-audio==0.6.3 num2words
HF_HOME=~/finanzneo-tts/hf .venv/bin/python -c "from huggingface_hub import snapshot_download as s; s('mlx-community/Qwen3-TTS-12Hz-1.7B-Base-bf16')"
```

Whisper für die Wortzeiten: `brew install openai-whisper` (Modell `small` lädt beim ersten Lauf).
Andere Orte: `FINANZNEO_TTS_HOME` bzw. `FINANZNEO_TTS_PYTHON` setzen.

**Speicher:** Das Modell braucht viel Arbeitsspeicher und freie Platte für den Auslagerungsspeicher. Ist die Platte fast voll, kann macOS den Prozess beenden (mehrfach gesehen: Exit 137). Dann Platz schaffen und neu starten: Fertige Zeilen bleiben im Zwischenspeicher.
