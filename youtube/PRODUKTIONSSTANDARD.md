# FinanzNeo — YouTube-Longform-Produktionsstandard

> **Neue Langvideos (Arman, 27.11.2026): zuerst `docs/LANGVIDEO-STIL.md`.** Dort steht der verbindliche Stil „schlicht“ mit Ablauf; er geht den Flow-Bildern, dem Bildmix-Vertrag und dem Motion-Seal unten vor, und jeder Agent darf ihn bauen. Diese Datei gilt nur noch für ältere Projekte.
>
> Bei Widersprüchen gilt `CLAUDE.md`. Für YouTube-Motion gilt zusätzlich `docs/YOUTUBE-MOTION-V3.md`. Für die Wahl zwischen Remotion, Bild+Remotion, SVG, Icons und Lottie gilt `docs/FINANZNEO-VISUAL-SELECTION-RULE.md`.

## Projektstruktur — einfach (Arman, 10.10.2026)

Sichtbar ist nur, was der Nutzer anfasst. Alles andere liegt unter `_intern/` (Recherche, Visual-Index, Animationen, Zeitplan, Seal, Publishing-Details).

```text
youtube/<Projekt>/
├── 1-script/script.txt              Sprechtext (Quelle für die Kanalstimme)
├── 2-bildprompts/bildprompts.txt    alle Flow-Prompts inkl. Thumbnail, in 5er-Batches
├── 3-bilder-hier-rein/              fertige Flow-Bilder, exakt benannt
├── 4-audio-hier-rein/               genau eine Sprachaufnahme
├── 5-export/                        cover.png · video.mp4 · caption.txt · untertitel-zeitstempel.txt
└── _intern/                         alles andere
```

`5-export/` füllt `npm run youtube:render` automatisch: `caption.txt` = finaler Titel + YouTube-Beschreibung, `untertitel-zeitstempel.txt` = Sprechtext satzweise mit Zeit ab `00:00` für die YouTube-Untertitel.

Kanonischer Themen-Scope: `docs/CONTENT-SCOPE.md`.

## Format und Inhalt

- eigenständiges längeres Finanzvideo, kein verlängertes Reel
- Themen-Scope: **alles rund um Finanzen**; Grundlagen, fortgeschrittene Themen, aktuelle Finanz-News, Gesetze/Regeländerungen, Unternehmen, Banken, Märkte, Börse, ETFs/Aktien/Krypto, Kredite, Steuern, Versicherungen, Immobilien, Gehalt, Rente, Verbraucherfinanzen, Betrugsmaschen und Wirtschaft mit klarem Finanzbezug sind zulässig
- auch Listen-, Ranking-, Vergleichs-, Fallstudien-, News- und „X Dinge…“-Formate sind zulässig
- keine YouTube Shorts
- 1920 × 1080, horizontal 16:9, 30 fps
- Länge folgt dem Thema; keine künstlichen Füllpassagen
- Hook ohne langes Intro
- Kapitel mit klaren Zwischenzielen und Payoffs
- klare, zugängliche Sprache; komplexe Themen werden einfach erklärt, ohne die Themenauswahl auf Anfängerstoff zu begrenzen
- Zahlen, Annahmen und Datenstand prüfbar dokumentieren; aktuelle Themen immer mit aktuellem Recherche- und Quellenstand
- keine individuelle Anlageberatung oder garantierte Rendite

## Viewer-change-first Visualplanung

Es gibt **keine feste Visualzahl, keine feste Bild-/Animationsquote und keine feste Animationsbibliothek**.

```text
Skript
→ gesprochene Gedanken
→ sichtbare Visual Beats
→ Viewer Change: Was soll der Zuschauer tatsächlich sehen, das sich verändert?
→ beste Visualart und Technik für genau diesen Beat
→ sinnvolle Gruppierung
```

Erlaubte Visualtypen:

- `image`
- `animation`
- `hybrid`
- `data`
- `beleg` — echter Quellen-Screenshot mit Textmarker ([Beleg-Szenen](../docs/YOUTUBE-BELEG-SZENEN.md))
- `folie` — weiße Erklär-Folie mit 3D-Icon aus fester Vorlage ([Bildmix und Cover](../docs/YOUTUBE-BILDMIX-UND-COVER.md))

## Visual Selection V1

`VISUAL_SELECTION_STANDARD: finanzneo-visual-selection-v1`

Vor der Technik wird entschieden, ob der Sprechpunkt als **statisches Visual** oder als **echte zeitliche Veränderung** besser funktioniert.

- **statische Aussage → Google Flow IMAGE**
  - auch Charts, Timelines, Vergleiche, Dokumente, Zahlenvisuals, Metaphern, Unternehmen/Marken und komplexe statische Erklärbilder dürfen vollständig von Flow erzeugt werden
- **sichtbare Entwicklung/Bewegung über Zeit → Remotion ANIMATION**
- **HYBRID** nur wenn ein starkes Flow-Standbild plus echte zeitliche Remotion-Information nachweislich besser erklärt
- SVG, Icons, Lottie und andere Techniken sind Werkzeuge innerhalb einer Animations-/Hybrid-Szene, nicht automatisch ein eigener Inhaltstyp

Komplexes Thema bedeutet nicht automatisch Animation. Wenn eine komplexe Aussage als klares statisches Bild verständlich ist, bleibt sie IMAGE.

Kanonische Detailregel:

```text
docs/FINANZNEO-VISUAL-SELECTION-RULE.md
```


## Remotion / Motion V3

Kanonische YouTube-Motion-Welt und wiederverwendbare V3-Engine:

```text
docs/FINANZNEO-YOUTUBE-MOTION-WORLD-V1.md
docs/YOUTUBE-LIGHT-MOTION-V3-ENGINE.md
```

`MOTION_STANDARD: finanzneo-youtube-motion-v3`

`MOTION_WORLD: finanzneo-youtube-light-motion-v2`

### Grundregel

YouTube-Animationen folgen einer hellen, sauberen 2D-Richtung.

Fest:
- 1920 × 1080 / 16:9
- heller Hintergrund
- 2D / flache Grafik / Editorial
- kein Full-3D und keine pseudo-3D-Blöcke
- keine dunklen oder schwarzen Szenen
- keine großen generischen Szenenüberschriften

Unterschiedliche Designs bleiben ausdrücklich erlaubt: Vergleiche, Charts, Tabellen, Icons, Dokumente, Timelines, Prozesse, Flow-Diagramme, Karten, abstrakte 2D-Geometrie und andere helle Custom-Designs.

Text in der Animation ist nur inhaltsbezogen: Werte, Kategorien, Prozentwerte, Tabellenköpfe und kurze Callouts.

Jedes Motion-Visual braucht:

- produktionsreife `animation.tsx` bereits in Phase 1
- `viewerChange`
- `animationIntent`
- `mechanicId`
- `visualTechniqueId`
- `techniqueDescription`
- freien `compositionFamilyId`
- `toolStack`
- `motionSignature` mit `camera`, `layout`, `transformation`
- mindestens **eine** sinnvolle erklärende Motion
- mindestens zwei sichtbare Visual Beats: Start + Result

**Hintergrund = gemessener Bildgrund (Arman, 24.10.2026):** Flow trifft das Creme der Stilvorlage nicht exakt (Video 2 ≈ #F9E9CB, Video 3 ≈ #FCF6E5). `youtube:zusammenbau` misst deshalb bei Projekten mit Kanal-Stilvorlage den Rand aller Flow-Bilder (`scripts/lib/youtube-bildgrund.mjs`) und schreibt ihn als `grund` in `timeline.json`. `YouTubeVideo` gibt ihn über `DatenGrund` an `DatenBuehne` und die Endkarte weiter. Animationen verwenden für ihre Fläche deshalb immer `DatenBuehne` und nie fest `DATEN.grund`/Hex; der versiegelte Code bleibt unverändert. Ältere Projekte ohne `grund` behalten `DATEN.grund`.

**Komposition mittig:** Weil keine Untertitel eingebrannt werden, steht der Inhalt vertikal mittig im 1920 × 1080-Bild (`DATEN.mitteY`), Quelle oben links. Nicht mehr nach oben schieben.

Eine klare Hauptbewegung darf vollständig reichen. Mehr Motion ist kein Qualitätsmerkmal. Neue YouTube-Visuals verwenden nach Möglichkeit die datengetriebenen Mechaniken unter `src/youtube-motion/light-v3/`; ein isolierter Demo-Effekt ist keine Freigabe.

Kontaktbogen und kompletter Clip müssen nach dem Render visuell geprüft werden. Der dedizierte Test liefert 10/35/65/90-Prozent-Frames; automatischer Build-Erfolg allein ist keine ästhetische Freigabe.


### Echte Vielfalt statt umbenannter Wiederholung

Ein neuer Technikname allein zählt nicht als neue Animation.

Technische Wiederholungschecks sind nur Hinweise auf mögliche Copy-Paste-Motion und **keine kreative Stilgrenze**.

Die gleiche Mechanik, gleiche Familie oder gleiche Kamera darf wiederholt werden, wenn sie für den Inhalt die beste Lösung ist. Unterschiedliche Szenen dürfen ebenso komplett unterschiedliche Welten nutzen.

Das Ziel ist **nicht**, zwanghaft jeden Effekt nur einmal zu verwenden. Das Ziel ist, für jeden Gedanken die klarste visuelle Erklärung zu wählen und bequeme Copy-Paste-Motion zu verhindern.

Vor Phase 2:

```bash
npm run youtube:animation:validate -- youtube/<Projekt>
npm run youtube:phase1:seal -- youtube/<Projekt>
```

Der Phase-1-Seal schützt danach sowohl den Motion-Code als auch den kreativen V3-Vertrag (`viewerChange`, Technikbeschreibung, Tool-Stack, Motion-Signatur, Beats und Channels). Phase 3 darf die Mechanik nicht kreativ ersetzen oder vereinfachen.

## Bildwelt und Google Flow

`IMAGE_WORLD: finanzneo-editorial-finance-v1`

Kanonische Bildwelt:

```text
docs/FINANZNEO-IMAGE-WORLD.md
```

Für alle statischen YouTube-Visuals gilt:

- ein gesprochener Gedanke → eine einfache visuelle Idee
- auf den ersten Blick verständlich
- Flow darf Metaphern, Illustrationen, Charts, Timelines, Vergleiche, Dokumente, Zahlenvisuals, Zitate, Unternehmen/Marken und einfache Szenen vollständig erzeugen
- 2D oder leichtes 2.5D bevorzugt; einfaches 3D nur wenn sinnvoll
- Hintergründe flexibel; kein Schwarz-Zwang
- wenige große, gut lesbare Elemente
- keine dekorative AI-Slop-Finanzoptik ohne Erklärwert
- Bildprompts bleiben Englisch
- keine generische Headline automatisch; Zahlen, kurze Labels, Daten, Zitate und Dokumenttext sind erlaubt, wenn hilfreich

Progressive Bildfolgen sind ausdrücklich erlaubt. Wenn Visual B nur eine Erweiterung von Visual A ist, wird das exakt freigegebene Bild A als echte Referenz an Flow angehängt. Der Prompt von B bleibt vollständig und beschreibt nur die geplante Ergänzung/Änderung.

Einzige Übergabe an Google Flow bleibt:

```text
2-bildprompts/bildprompts.txt
```

Bilder werden in Batches von bis zu **5 gleichzeitig** erzeugt (`finanzneo-flow-batch5-v1`, Arman 10.10.2026): jedes Bild ein eigener Job, sofort exakt umbenannt und geprüft; Fehler werden im selben Batch neu erzeugt, erst dann startet der nächste Batch. Fortsetzungen mit Referenzbild liegen immer in einem späteren Batch. **Alle sichtbaren Texte im Bild sind deutsch.**

### Eine Stilvorlage für den ganzen Kanal (Arman, 17.10.2026)

- **Zeichenstil fest, Bildinhalt frei** (Arman, 17.10.2026): Der Zeichenstil ist der von Video 1 (Supermarkt-Tricks) und Video 2 (0 % Finanzierung) — weich handgezeichnet, Bleistift-Linien, sanft gemalte Farbflächen, warmes Creme, gedeckte Erdtöne, handgeschriebene Beschriftung, kein Foto, kein dunkler Hintergrund. Der **Bildaufbau folgt immer der Szene**: volle Alltagsszene, einzelnes Objekt, Landschafts-Metapher, Draufsicht oder Vergleich — was den Satz am besten zeigt. Voll ist genauso erlaubt wie reduziert.
- `youtube/_kanal/FinanzNeo Stilvorlage.png` ist die **kanalweite Stilvorlage** (Bild 01 aus Video 2). Fehlt sie, bricht `youtube-plan-anwenden` bewusst ab. Jedes Bild jedes neuen Videos — auch das Thumbnail — hängt sie als `STYLE_REFERENCE:` an.
- Grund: Mit dem Thumbnail als Vorlage blieb jedes Video in sich einheitlich, aber die Videos drifteten untereinander (Supermarkt: Hintergrund schwankte zwischen #F7ECCF und #F7F0D8, Strich und Palette uneinheitlich; 0 %: fast überall exakt #F9E9CB).
- Die Vorlage wird nur bewusst ausgetauscht (neue Datei, Eintrag in `VERBESSERUNGEN.md`).
- Projekte vor dem 17.10.2026 behalten das Thumbnail als Stilvorlage (`imageWorld.styleMaster: "thumbnail"`).

### Nur Illustration, Thumbnail als Stilvorlage (Arman, 10.10.2026)

- Alle YouTube-Bilder sind **weiche, handgezeichnete 2D-Editorial-Illustrationen** auf warmem Creme: zarte Bleistiftlinien, sanft gemalte Farbflächen, gedeckte Erdtöne (Sand, Terrakotta, Salbei, Staubblau, warmes Grau). **Nie fotorealistisch, nie Foto, nie glänzendes 3D.**
- **Batch 1 enthält nur das Thumbnail.** Erst wenn es fertig und freigegeben ist, startet Batch 2.
- Jedes weitere Bild hängt das freigegebene Thumbnail als `STYLE_REFERENCE:` an — übernommen werden nur Zeichenstil, Farben und Detailgrad, nie Komposition oder Headline.
- `youtube:create` erzeugt das automatisch (`imageWorld.styleMaster: "thumbnail"`); `youtube:validate` prüft es.


## Audio, Timing und Untertitel

- genau ein finales Voiceover in `4-audio-hier-rein/`
- **Kanalstimme statt Einsprechen (Arman, 01.11.2026):** `npm run youtube:stimme -- youtube/<Projekt>` macht aus `1-script/script.txt` die fertige `voiceover.wav`: lokal, kostenlos, feste Kanalstimme (Nachbau der bisherigen Stimme, `youtube/_kanal/stimme/`), Zahlen deutsch ausgesprochen, Pausen an Zeilen/Absätzen/Kapiteln, −16 LUFS / −1 dBTP, Whisper-Wortzeiten in `_intern/03-audio/whisper.json`. Vor dem Zusammenbau hört Arman einmal komplett rein. Falsch Betontes im Skript oder in `aussprache.json` korrigieren; ein neuer Lauf spricht nur geänderte Zeilen neu. Eigene Aufnahme bleibt erlaubt.
- echte Wort-Zeitstempel aus genau diesem Audio
- Schnitte folgen Sprache, Visual Beats, Kapiteln und Payoffs
- keine pauschal gleich langen Visuals
- **keine eingebrannten Untertitel** im YouTube-Video (Arman, 10.10.2026); Wort-Zeitstempel steuern nur Schnitte und Animationsstufen
- `youtube:render` legt `5-export/untertitel-zeitstempel.txt` (Satz für Satz ab `00:00`) für die YouTube-Untertitel ab; `--untertitel` beim Zusammenbau brennt Untertitel nur auf ausdrücklichen Wunsch ein
- Audioziel ungefähr -16 LUFS, True Peak höchstens -1 dBTP
- Aufnahme in mehreren Teilen ist erlaubt: einfach alle Teile in `4-audio-hier-rein/` legen (Reihenfolge nach Dateiname). Zusammenbau bzw. Render verbinden sie zu `voiceover.wav`, legen die Originale unter `_intern/03-audio/teile/` ab und nennen die Nahtstellen zum Reinhören.
- Optionale Hintergrundmusik: `_intern/03-audio/musik.mp3|wav|m4a` (lizenzfrei!). `youtube:render` mischt sie mit −24 dB unter die Stimme, in Schleife, mit Aus-/Einblende.

## Qualitätsregeln V1 (`finanzneo-youtube-quality-v1`, Arman 10.10.2026)

Aus dem Feedback zum ersten Video. Gelten für alle mit `youtube:create` neu angelegten Projekte (`qualityRules` im Visual-Index); ältere Projekte werden nicht rückwirkend migriert.

| Regel | Grenze | Prüfung |
|---|---|---|
| Standbild ohne neue Information | max. **8 s** (geschätzt aus dem Skript, 142 Wörter/Min. inkl. Pausen — an Video 1 und 2 gemessen) | `youtube:validate` Fehler; nach echtem Audio warnt der Zusammenbau ab 10 s |
| Hook bis zum ersten inhaltlichen Kapitel | max. **20 s** | `youtube:validate` |
| Kommentarfrage | muss im Skript stehen, im mittleren Teil (30–75 % der Wörter) | `youtube:validate` |
| Endkarte | **15 s** nach dem Voiceover, Kanalname oben, Fläche frei für die YouTube-Endelemente | automatisch im Zusammenbau |

## Qualitätsregeln V2 — Skript, Bild und Animation fest gebunden (`finanzneo-youtube-quality-v2`, 17.10.2026)

Aus der Wettbewerbsanalyse (simplicissimus, Kurzgesagt, Finanzfluss) und der Rückschau zu Video 1 und 2. Gilt für alle neu angelegten Projekte zusätzlich zu V1:

| Regel | Warum | Prüfung |
|---|---|---|
| **Hook ohne Ankündigung** — kein „In diesem Video …“, „heute erkläre ich …“, „ich zeige dir …“; Start mit Szene, Person oder Konflikt | Die stärksten Erklärvideos starten mit einer Geschichte, nicht mit einem Inhaltsverzeichnis | `youtube:validate` |
| **Hauptfigur** (`story.protagonist`, z. B. „Lena“) wird im Hook genannt und trägt das Video; bewusst `null` nur mit Begründung (z. B. reine News) | Eine Figur verbindet Skript („Lena zahlt …“), Bilder (dieselbe Figur) und Animationen („Lenas Raten“) zu einer Geschichte | `youtube:validate` |
| **Figur ohne Flow-„Charakter“** — `story.figurBild` (`'Thumbnail'` oder Bildnummer) legt die Figur einmal fest; jedes Bild mit `figur: true` hängt dieses Bild als `CHARACTER_REFERENCE:` an („dieselbe Person wie in …“) und liegt in einem späteren Batch | Gleiche Figur in jedem Bild ohne Extra-Schritt in Flow (Arman, 17.10.2026) | Plan-Generator + `youtube:validate` |
| **`keyword` pro Bild** — ein Wort, das genau in seinem Sprechabschnitt fällt und das Bild zeigt | Bild zeigt, was in dem Moment gesagt wird, nicht nur ungefähr das Thema | `youtube:validate` |
| **`bridgeObject` pro Animation** — ein Objekt aus dem Bild davor oder danach, das die Animation sichtbar weiterträgt (gleiche Form, Farbe, Name) | Kein Weltwechsel zwischen Illustration und Grafik; die Animation ist die bewegte Fortsetzung des Bildes | `youtube:validate` + Motion-Director |

Zu lange Standbilder löst man mit einem zusätzlichen Bild oder mit `akzente[]` am Visual (`{cue, text, ton}`): Ein Akzent erscheint beim gesprochenen Wort als kleine Karte auf dem Bild und zählt als neue sichtbare Information.

## Qualitätsregeln V3 — echte Belege (`finanzneo-youtube-quality-v3`, Arman 30.10.2026)

Aus Armans Feedback nach Video 3: „nicht nur KI-Bilder, sondern auch richtige Screenshots“. Gilt für alle neu angelegten Projekte zusätzlich zu V1 und V2. Kanonische Regel: [`docs/YOUTUBE-BELEG-SZENEN.md`](../docs/YOUTUBE-BELEG-SZENEN.md).

| Regel | Warum | Prüfung |
|---|---|---|
| Neuer Visualtyp **`beleg`**: echter Quellen-Screenshot mit Textmarker beim gesprochenen Wort | Zahlen, Gesetze und Aussagen Dritter werden bewiesen statt nur illustriert | `youtube:belege` findet den Wortlaut auf der echten Seite, sonst Abbruch |
| Mindestens **3 Belege** pro Video, einer je volle 90 s Sprechzeit | Glaubwürdigkeit zieht sich durch das ganze Video | `youtube:validate` |
| Erster Beleg spätestens im **ersten Kapitel nach dem Hook** | Vertrauen früh aufbauen | `youtube:validate` |
| Presse nur als kurzer Ausschnitt (max. 700 Zeichen), Quelle immer sichtbar | Zitatrecht, Fairness | `youtube:belege` + `youtube:ready` |
| **Bildwelt:** weiße Folien mit 3D-Icons (**`folie`**) + Belege; Flow-Bilder Ziel 10–15 %, höchstens 40 % der Sprechzeit | Finanzbär-Analyse: Erfolgreiche Finanzvideos sind überwiegend Folien, Zahlen, Belege | `youtube:validate` |
| Höchstens **6 s** ohne neue Information (vorher 8 s) | schnellere Wechsel halten die Zuschauer | `youtube:validate` |
| **Cover V1:** Flow zeichnet nur das Motiv rechts ohne Text; `youtube:cover` setzt max. 5 Wörter mit gelbem Marker | Flow erfindet Text; feste Vorlage = Wiedererkennung im Feed | `youtube:validate` + `youtube:cover` |

Details zu Folien und Cover: [`docs/YOUTUBE-BILDMIX-UND-COVER.md`](../docs/YOUTUBE-BILDMIX-UND-COVER.md).

### V3 — was sich animieren lässt, wird animiert (Arman 25.10.2026)

Aus Video 3: nur 3 Animationen (≈ 14 % der Zeit), obwohl Rechnungen und Vergleiche als Standbild liefen (50 % vs. 30 %, 1,5 % → 1 %, Riester-Guthaben übertragen). Gilt zusätzlich zu den Belegen und zum Bildmix:

| Regel | Prüfung |
|---|---|
| Ein Bild-Beat, der eine Veränderung beschreibt (Rechnung, Vergleich, „→“, wächst/sinkt/schrumpft, „von X auf Y“, übertragen/fließt), wird Animation. Ausnahme nur mit `statischWeil` am Bild (Begründung) | `youtube:validate` |
| Animationen zeigen mindestens 15 % der Sprechzeit; Richtwert 20–30 % (≈ 5–7 Animationen pro 5 Minuten) | `youtube:validate` |

Beats deshalb immer konkret mit der Veränderung formulieren („30 €/Monat → +50 %, 150 €/Monat → +30 %“), damit die Prüfung greift. Animiert wird weiterhin nur, wo die Veränderung der Inhalt ist — Bewegung ohne neue Information zählt nicht.

## Zahlen-Rückschau V1 (`finanzneo-youtube-zahlen-v1`, Arman 31.10.2026)

Regeln entstehen ab jetzt aus **echten Zahlen**, nicht nur aus dem Eindruck. Nach dem Upload:

```bash
npm run youtube:zahlen -- youtube/<Projekt> --veroeffentlicht 2026-11-07
```

An **Tag 7 und Tag 28** die Werte aus YouTube Studio → Analytics (Zeitraum „seit Veröffentlichung“) eintragen:

```bash
npm run youtube:zahlen -- youtube/<Projekt> --tag 7 --impressionen 1200 --ctr 3,4 --aufrufe 41 --dauer 2:10 --halten30 58 [--prozent 31] [--abos 2] [--suche 35] [--vorschlag 20]
```

| Wert | Wo in YouTube Studio |
|---|---|
| `--impressionen`, `--ctr` | Reichweite → Impressionen, Klickrate der Impressionen |
| `--aufrufe`, `--dauer` | Übersicht → Aufrufe, durchschnittliche Wiedergabedauer |
| `--halten30` | Interaktion → Zuschauerbindung, Prozent bei 0:30 |
| `--prozent` | durchschnittlich angesehener Prozentsatz (fehlt er, wird er aus `5-export/video.mp4` berechnet) |
| `--suche`, `--vorschlag` | Reichweite → Traffic-Quellen, Anteil YouTube-Suche / vorgeschlagene Videos |

Die Diagnose nennt **einen Engpass** in Trichter-Reihenfolge — erst die frühere Stufe lösen:

| Stufe | Schwach (Richtwert) | Hebel |
|---|---|---|
| Reichweite | unter 300 Impressionen | Thema mit Suchnachfrage, Suchbegriff vorne im Titel, Shorts als Zubringer |
| Klickrate | unter 2 % | Titel + Cover; Cover-Test mit 2–3 Varianten in YouTube Studio |
| Hook | unter 50 % nach 30 s | Versprechen aus Titel/Cover in den ersten Sekunden einlösen |
| Mitte | unter 30 % angesehen | größte Absprungstelle in der Bindungskurve suchen |

Daten liegen in `_intern/07-zahlen/zahlen.json`. `npm run youtube:zahlen` ohne Projekt zeigt alle Videos und was fällig ist; `youtube:create` warnt vor jedem neuen Video, wenn Zahlen offen sind. Der Befehl gibt eine fertige Zeile für `VERBESSERUNGEN.md` aus — die Regel daraus trägt man selbst ein.

## Vollständiges Publishing-Paket

`_intern/05-publishing/` enthält (für den Upload reicht `5-export/caption.txt`):

- fünf belastbare Titelvarianten und einen finalen Titel
- vollständige Beschreibung
- Kapitel-Zeitstempel
- Keywords/Tags und passende Hashtags
- Thumbnail-Brief
- Quellen-/Disclaimer-Text
- angehefteten Kommentar
- Community-Post
- Upload-Checkliste
- Promo-Texte für Instagram, TikTok, Facebook und Snapchat

Titel und Thumbnail dürfen neugierig machen, aber nichts versprechen, was das Video nicht erfüllt.

## Startfreigabe

```bash
npm run youtube:validate -- youtube/<Projekt>
npm run youtube:animation:validate -- youtube/<Projekt>
npm run youtube:phase1:seal -- youtube/<Projekt>
npm run youtube:ready -- youtube/<Projekt>
```

`youtube:ready` prüft Phase 1, den unveränderten Motion-V3-Seal, exakte Nutzerbilder, 16:9-Abmessungen, genau ein lesbares Voiceover, passende Wortzeiten und das vollständige Publishing-Paket. Nur ein erfolgreicher Lauf gibt Phase 3 frei.