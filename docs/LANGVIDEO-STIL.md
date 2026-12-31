# FinanzNeo-Langvideos: V2 oder „schlicht“

**Für jeden Agenten** (Claude, Codex, Antigravity, Gemini). Jeder darf neue Langvideos komplett bauen, auch die Animation (Arman, 27.11.2026). Für neue Langvideos gilt diese Datei **vor** den älteren Regeln (Flow-Bilder, Bildmix-Vertrag, 3 Phasen, Motion-Seal, Opus-Monopol).

## Darstellungsformen, frei kombinierbar (Arman, 23.12.2026)
| Form | Aussehen | Wann |
|---|---|---|
| **V2** | gezeichnete oder datenbasierte Welt, eigene Orte, auf Wunsch Figuren und Gesichter, Fotos und Archivbilder mit Rechtenachweis | Grundlage, wird weiterentwickelt. Werkzeuge: `docs/V2-WERKZEUGE.md`, Entwürfe: `docs/FINANZNEO-DESIGNIDENTITAET-PHASE-09D.md` |
| **schlicht** | weiße Fläche, große Wörter und Zahlen, 2D-Bilder, Diagramme, echte Belege | optional, wenn Ruhe und Lesbarkeit mehr helfen als eine Welt. Bausteine unten, unverändert |

Die Wahl trifft die Geschichte, Szene für Szene. Ein Video darf in einer Form bleiben oder mehrere verbinden, etwa eine gezeichnete Welt, eine ruhige Zahlenfolie und ein Archivfoto. Ein Wechsel ist weder Pflicht noch verboten. Er ist gut, wenn die Aussage dadurch klarer wird und der Zuschauer den Faden behält. Fest ist nur: richtige Zahlen und Maße, Quelle mit Stand, lesbare Schrift, Rechte für Fotos (`docs/FAKTEN.md`), Kanalstimme, 1920×1080 mit 30 Bildern/s.
Bis 23.12.2026 war „schlicht“ Pflicht und Figuren waren in Langvideos verboten.

## Grundsatz für „schlicht“
Sehr einfach wie Finanzbär, aber mit guter Bewegung: weiße Fläche, große Wörter und Zahlen, schlichte 2D-Bilder, Diagramme, echte Belege. Diese Folien leben von ihrer Ruhe, deshalb stehen sie meist ohne Figuren und Landschaft. Szenen davor und danach dürfen anders aussehen.

## Bausteine für „schlicht“ (`src/langvideo/schlicht.tsx`, importieren, nicht kopieren)
| Baustein | Wofür |
|---|---|
| `Folie` | eine Aussage pro Folie, kommt von unten, langsame Kamerafahrt |
| `Satz` | Wörter im Takt der Stimme, Marker, Durchstreichen |
| `Zaehler` | Zahlen zählen hoch |
| `Bild` | 2D-Bilder aus `public/doodles/fluent-emoji-flat/` (Microsoft Fluent Emoji Flat, MIT). Motive mit $ meiden (z. B. `money-bag`) |
| `Beleg` | echter Screenshot mit Schatten und laufendem Marker |
| `Icon`, `Pfeil`, `Punktfeld` | Linien, die sich zeichnen; 750 Punkte für „viele“ |
| `KapitelFolie`, `Rahmen` | große Kapitelnummer; Kopfzeile, Quelle, Fortschrittsbalken |

Vorlage zum Nachsehen (nie umbauen): `youtube/2026-11-26_girokonto-schlicht/Video.tsx` (Hook, Titel, MerkF, BelegF, ListeF, FallF, Spalten, Buchung, Wort-Zeiten über `z()`/`w()`).

## Stimme
Kanalstimme bleibt (Arman 26.11.: „unseren jetzigen immer noch am besten“). Nie eine andere Stimme oder Engine.
```
HF_HOME=~/finanzneo-tts/hf HF_HUB_OFFLINE=1 TMPDIR=/Volumes/FinanzNeo-Arbeit/tmp ~/finanzneo-tts/.venv/bin/python scripts/kanal/stimme.py youtube/<projekt>/_stimme --takes 2 --nachlegen 1 --wpm 160 --natuerlich
```
Abschnitte mit `text` von 0,80 bis unter 0,92 muss am Ende ein Mensch nachhören, darunter neu sprechen (`docs/QUALITAETSKONTROLLE.md`).
Ergebnis: `_stimme/voiceover.wav` und `youtube/<projekt>/timing.json` (Wortzeiten). Die WAV nach `public/youtube/<slug>/voiceover.wav` kopieren. Läuft nur auf dem Mac mit Apple-Grafikchip (rund 1 Std. für 1.000 Wörter); in einer Sandbox ohne Grafikchip anhalten und Arman sagen. Alternativen (Chatterbox, Qwen mit Stil-Anweisung) wurden getestet und verworfen.

## Ablauf
0. SSD eingehängt? Sonst `hdiutil attach -nobrowse /Volumes/T7/FinanzNeo-Arbeit.sparsebundle`. Nie auf `main`, neuer Branch `youtube/<datum>-<slug>`. Alles bleibt auf der SSD.
1. Thema: Themenprüfung, Bildprobe, Formatwahl und Vorrecherche nach `THEMEN-REGISTER.md`. Ein Langvideo braucht Ursachen, die aufeinander aufbauen, sonst wird es ein Short. Fakten: Belege nach `docs/FAKTEN.md` in `youtube/<projekt>/quellen.md` (aus `recherche/Txx.md` kopieren oder neu anlegen). Keine Zahl aus dem Gedächtnis.
2. Geschichte: Bauplan nach `docs/STORYTELLING.md`, „Im Langvideo“. Zwischen je zwei Kapiteln steht „und deshalb“ oder „aber dann“, sonst ist es eine Liste. Das Versprechen des Einstiegs wird zuerst weitergeführt, nicht vertagt. Skript `youtube/<projekt>/_stimme/1-script/script.txt`: eine Zeile = ein Bildtakt, Leerzeile = Sinnabschnitt, `||` = Pause vor Pointe, Kapitelnummern sprechen nur bei einer echten Liste („8 Änderungen“, dann „Kapitel eins: …“ als eigene Zeile). Bei einer zusammenhängenden Geschichte reicht die Nummer im Bild. Schreiben nach `docs/FINANZNEO-SKRIPT-UND-STIMME.md`, „Der Weg zum Text“ und „Short und Langvideo“, mit demselben Kopf. Danach `python3 scripts/kanal/skript_pruefen.py <script.txt>` (erkennt Langvideos am Pfad). Dann das Gerüst lesen (`docs/STORYTELLING.md`, „Vor der Redaktion einmal nur das Gerüst lesen“). Dann Redaktion nach demselben Dokument: `node scripts/kanal/short.mjs probelesen youtube/<projekt>`, `… fachlesen youtube/<projekt>` und `… redaktion youtube/<projekt>`. Beim Langvideo zusätzlich prüfen: Widersprechen sich zwei Kapitel? Ist bei jeder Geldsumme klar, wer zahlt und wer bekommt? Kommt nach der beantworteten Frage noch ein neues Thema? Arman liest den Text und sagt Ja, bevor gesprochen wird.
3. Stimme (siehe oben), währenddessen Folien bauen. `stimme.py` und `youtube:stimme` sprechen nicht, solange Skript, Fakten, Redaktion oder Textfreigabe offen sind. Technische Proben nur mit `--technischer-test`.
4. `youtube/<projekt>/Video.tsx`: Zeiten nur aus `timing.json`, nie geschätzt. In „schlicht“ je Zeile eine Folie oder ein Schritt in einer Folie, in V2 frei. Nie eine leere Fläche ohne Absicht. Werden Daten zur Form, lesen Figur, Messlinie, Kurve und Zahl denselben Wert ab (`ablesen()`). Musik nur, wo sie hilft: `scripts/kanal/musik.py` (Aufruf in `docs/SHORTS-ANLEITUNG.md`), Verlauf mit `src/v2/ton.ts`. Archivbild suchen: `node scripts/kanal/archiv.mjs "Suchwörter"`. In `src/root/YouTubeCompositions.tsx` als 1920×1080, 30 fps eintragen.
5. Vorschau: Standbilder mit `--scale=0.25`, Kontaktbogen wirklich als Bild ansehen. Dann `node scripts/kanal/short.mjs render youtube/<projekt>`: rendert Film und Thumbnail, gleicht die Lautheit an, legt Kontaktbögen an und macht die Schlussprüfung (`docs/QUALITAETSKONTROLLE.md`). Der Film heißt `NOCH-NICHT-FREI_…`, bis alles besteht. Danach die Sichtprüfung am fertigen Film nach `docs/FAKTEN.md` (`--sicht`, ansehen, `--gesehen "Name"`), dann `node scripts/kanal/fakten.mjs youtube/<projekt> --bild --links` und noch einmal `node scripts/kanal/short.mjs pruefen youtube/<projekt>`. Ohne ✓ keine Abgabe.
6. Thumbnail (`Cover.tsx`): ein starkes Motiv, wenige Wörter, klein noch lesbar. Aussehen frei. Bild und Titel ergänzen sich, und der Einstieg löst beides früh ein. Klein ansehen: `node scripts/kanal/schaufenster.mjs thumbnail.png="Titel"`.
7. Arman MP4 und Thumbnail zeigen. Nicht veröffentlichen, nicht mergen; Commit und Push nur, wenn Arman es sagt (Repo ist öffentlich).

**Maßstab für „schlicht“:** `youtube/2026-11-26_girokonto-schlicht/` (6:26), von Arman am 26.11.2026 freigegeben („Ja, passt“). Ein ganzes V2-Langvideo gibt es noch nicht.
