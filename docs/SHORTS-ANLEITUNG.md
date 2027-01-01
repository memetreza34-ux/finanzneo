# Shorts bauen: Anleitung für jeden Agenten (Claude, Codex, Antigravity, Gemini …)

Diese Datei reicht, um einen FinanzNeo-Short von der Idee bis zur MP4 zu bauen. Rangfolge und Regelarten stehen in `PRODUKTION.md`. Das alte Reel-System gilt hier nicht: **kein** `reel:create`, **keine** Flow-Bilder, **kein** Pure-Black-Hintergrund, **kein** 3-Phasen-Ablauf, **kein** Animations-Seal. Jeder Agent darf hier selbst animieren. Langvideos: `docs/LANGVIDEO-STIL.md`.

**So startet Arman einen Agenten** (Ordner `/Users/arman/FinanzNeo-Claud` öffnen, dann einfügen):
> Bau einen neuen FinanzNeo-Short. Lies zuerst `docs/SHORTS-ANLEITUNG.md` ganz und halte dich genau daran. Thema: … (oder: wähle selbst). Zeig mir am Ende MP4 und Cover, nichts veröffentlichen.

**Bis zur Zusammenführung** liegen alle Verbesserungen nur auf dem Branch `improvement/finanzneo-quality-v4` (Ordner `/Volumes/FinanzNeo-Arbeit/worktrees/quality-v4`). Fehlt `docs/V2-WERKZEUGE.md`, ist der Stand veraltet: anhalten und es sagen.

Fehlt diese Datei oder `scripts/kanal/short.mjs`, bist du im falschen Ordner oder Branch (es gibt ältere Kopien des Repos, z. B. unter `Documents/ChatGPT/Finanzneo`). Dann anhalten und es sagen.

Vorbilder zum Nachsehen, nie umbauen:
- `reels/2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/` (von Arman freigegeben: „Ja, passt“)
- `reels/2026-11-23_bis_2026-11-29/reel-04_tanken-12-uhr/` (gleicher Stil, neuere Motive)

## Immer zuerst
1. Arbeitsordner ist das Repo (`/Users/arman/FinanzNeo-Claud` → SSD). Ist er leer: `hdiutil attach -nobrowse /Volumes/T7/FinanzNeo-Arbeit.sparsebundle`.
2. `git status` ansehen. **Nie auf `main`**, neuer Short = neuer Branch `reel/<datum>-<slug>`. Fremde Änderungen nicht anfassen.
3. `node scripts/kanal/short.mjs umgebung`. Jedes ✗ zuerst lösen.
4. Alles bleibt auf der SSD. Zwischendateien nach `out/` (nicht im Git).

## Der Ablauf

| # | Schritt | Befehl |
|---|---|---|
| 1 | Thema wählen und prüfen | `THEMEN-REGISTER.md`, `node scripts/kanal/themen.mjs aehnlich "Titel"` |
| 2 | Ordner anlegen | `node scripts/kanal/short.mjs neu "Titel" --slug mein-thema` |
| 3 | Fakten, Skript | `… skript mein-thema` |
| 3b | Gegenlesen, verbessern, **Arman liest den Text** | `… probelesen mein-thema`, `… fachlesen mein-thema`, `… redaktion mein-thema` |
| 4 | Stimme | `… stimme mein-thema` |
| 5 | Szenen bauen | `… bau mein-thema`, dann `Short.tsx` (und eigene Dateien daneben) |
| 6 | Ansehen, verbessern | `… vorschau mein-thema` (mehrmals) |
| 7 | Fertig rendern und prüfen | `… render mein-thema` |
| 8 | Arman zeigen | MP4 und Cover nennen. **Nicht veröffentlichen, nicht mergen** |

**Wochenordner: Eine Woche hat 7 Clips** (Arman, 07.12.2026). `neu` legt den Short in den letzten Ordner `reels/<Start>_bis_<Ende>/`, bis dort 7 Clips liegen (`reel-01` bis `reel-07`, in der Reihenfolge zum Posten). Danach beginnt `neu` von selbst den nächsten Ordner. Ein Wochenordner ist also eine Posting-Woche, nicht die Kalenderwoche, in der gebaut wurde.

### Schritt 1: Thema
Idee aus dem Vorrat in `THEMEN-REGISTER.md` nehmen oder über einen der Fundwege dort suchen. Danach Themenprüfung, Bildprobe und Vorrecherche, alle in derselben Datei. Trägt das Thema mehr als eine Ursache, ist es eher ein Langvideo. Nichts wiederholen, was im Register steht. Zeile mit Status „in Arbeit“ eintragen.

### Schritt 3: Fakten, Skript und Redaktion
- **Jede Zahl und jede entscheidende Behauptung braucht einen Beleg mit Fundstelle** in `quellen.md`. Form, Aussagetypen und Quellenwahl: `docs/FAKTEN.md`. Eine zuständige Quelle reicht, bei Strittigem eine zweite. Liegt eine Vorrecherche vor: `neu … --idee T14`. Keine Zahl aus dem Gedächtnis. Wer keinen Netzzugang hat, hält an und sagt es.
- Zeitraum mitprüfen: Gilt die Regel heute noch? Gibt es neuere Werte? Unsicheres gehört als Einschränkung ins Bild oder fliegt raus.
- Genau sein: Was das Bild zeigt (Uhrzeit, Betrag), muss zur Quelle passen. Durchschnitt heißt „im Schnitt“.
- **Skript:** `docs/FINANZNEO-SKRIPT-UND-STIMME.md`, „Der Weg zum Text“: erst erzählen, dann schreiben. ✗ bei MUSS stoppt, grün heißt aber nur: Handwerk in Ordnung.
- **Redaktion:** `… probelesen <slug>` an jemanden geben, der den Auftrag nicht kennt, `… fachlesen <slug>` an einen zweiten, dann `… redaktion <slug>` ausfüllen und den Text verbessern. **Arman liest den Text im Chat und sagt Ja, bevor gesprochen wird** (`--freigabe "Arman"`, nie von selbst eintragen). Ohne das stoppt `stimme`. Eine technische Probe geht nur mit `--technischer-test` und landet nie in der Produktion.
- **Voraussetzungen:** Den Block „VORAUSSETZUNGEN“ immer lesen: Was dort ⚠ hat und im Text wirklich fehlt, wird ergänzt. Der Wochenvergleich läuft bei `stimme` und `pruefen` mit.
- Keine Anlageberatung, keine Markennamen schlechtmachen.

### Schritt 4: Stimme
Immer die Kanalstimme. **Nie eine andere Stimme, Referenz oder Engine**, auch nicht als Notlösung. Leerzeilen im Skript trennen Gedanken, nicht Bilder. Danach die Abschnitte in der Ausgabe ansehen und jede Stelle mit „⚠ anhören“ wirklich anhören: `text` unter 0,95 heißt, ein Wort wurde falsch gesprochen. Dann Satz umformulieren oder `--take <Abschnitt>:<Take>`. Von 0,80 bis unter 0,92 muss am Ende ein Mensch die Stelle nachhören, sonst bleibt der Film gesperrt (`docs/QUALITAETSKONTROLLE.md`). Die Stimme braucht einen Mac mit Apple-Grafikchip. In einer Cloud-Sandbox geht sie nicht: Skript fertig machen, anhalten und Arman sagen, dass Schritt 4 lokal laufen muss.

### Schritt 5: Szenen
`bau <slug>` legt seit 23.12.2026 ein **freies Gerüst** an: echte Zeiten, Untertitel, Quelle und Ton. Bühne, Linie, Figur, Diagramm, Farben und Übergänge sind nicht vorgegeben, die Welt entsteht aus der Geschichte. Was fest ist und was frei, steht oben in `docs/FINANZNEO-SHORTS-STIL.md`. Wer bewusst klassisch bauen will: `bau <slug> --ort kueche --zeit abend` oder `--ort eigen`.

Vor dem Zeichnen pro Abschnitt fragen: Was ist am Ende dieses Satzes anders zu sehen als am Anfang? Erst dann Motiv und Bewegung wählen. Abschnitte sind Sinnabschnitte, keine Schnittvorgabe: Szenen dürfen zusammengelegt oder geteilt werden. An den zwei oder drei Stellen, an denen der Zuschauer etwas versteht, zusätzlich „Sprache und Bild zusammen planen“ aus `docs/STORYTELLING.md`: Bild, Schrift und Stimme sagen nicht dreimal dasselbe.

- **Erstes Bild:** Der zentrale Gegenstand ist ab Bild 0 da. Das erste Motiv nicht mit `Auf` aus dem Boden wachsen lassen, sondern sofort etwas mit ihm tun. Beim Ansehen Bild 0 einzeln prüfen: Erkennt man ohne Titel, worum es geht?
- **V2-Werkzeuge:** `src/v2/`, Übersicht in `docs/V2-WERKZEUGE.md`: Flächen und Licht, Gesichter, Hände, Körper mit Gelenken, Räume, Querschnitte, Füllstände, Verwandlung, Papier, Daten, Dokumente, Kamera, Übergänge, Ton und einzelne Raumszenen. Farbe, Kontur und Proportion immer pro Video wählen, nicht die Beispiele abschreiben.
- **Quellen im Bild:** `<Quelle s ab bis text="Quelle: …" beleg="A1 A2" />`. Jede geprüfte Aussage aus `quellen.md` braucht eine Angabe, mindestens 1,5 s zu sehen. Lage, Größe und Farbe sind frei (`y`, `g`, `farbe`, `lage`), ebenso bei `<Sprechtext>`.
- **Untertitel:** neue Shorts benutzen `<Sprechtext s={s} worte={Z.worte} />` aus `src/shorts/untertitel.tsx`. Ganze Wortgruppen stehen ruhig da, das Gesprochene wird nur heller. `zeilen={2}` für lange Gedanken, `art="ruhig"` ganz ohne Bewegung, `stark` für höchstens ein Wort je Satz. Das alte `<Untertitel>` (Wort für Wort) bleibt für alte Shorts.
- **Fotos, Archivbilder, Clips:** erlaubt, wenn sie mehr zeigen als eine Zeichnung. Vorher Eintrag unter „Medienrechte“ (`docs/FAKTEN.md`), sonst stoppt `pruefen`.
- **Klassische Bausteine:** `src/shorts/kern.tsx` (Linie, Szene, Auf, Zahl, Titel, Untertitel, Quelle, Beleg, LinienChart, Klang, Tonspur; `Grund` nur noch als leere Fläche für eigene Hintergründe). Nicht kopieren, importieren.
- **Fertige Orte, Menschen, Bewegung:** `src/shorts/welt.tsx` (`<Welt ort zeit wetter>`), `src/shorts/figuren.tsx` (`<Mensch {...FIGUREN.name}>`) und `src/shorts/bewegung.tsx` (Kamera, Schwenk, Springtext, Flugbahn, Objekt3D). Näheres in `docs/FINANZNEO-SHORTS-STIL.md`, Abschnitt „Fertige Welten und Bewegung“.
- **Motive:** `src/shorts/motive.tsx`, Bilder in `docs/shorts/motive.png`. Wiederverwenden ist erlaubt, eigene Motive sind meist besser. Fertige Szenen kommen nicht in die Bibliothek, sonst werden sie zur Schablone.
- **Motive zeichnen:** SVG-Komponente, Nullpunkt Mitte unten, einzelne Teile beweglich über Props. Im klassischen Design: Kontur `F.k` mit 6 px, zwei Schattentöne, höchstens 730 px hoch und 1000 px breit. Bei mehreren Kopien im selben Bild Kennungen mit `useUid()` bilden, sonst greift die falsche Maske.
- **Zeitpunkte nur aus der Stimme:** `t(zeile, 'wortanfang')`, nie geschätzte Sekunden. Bewegung passiert auf dem Wort.
- **Bewegung:** Glatt mit 30 Bildern/s, Schwung über `schwung`, Wege über `lauf`. Bewegung **erklärt** den Satz. Ruhe ist erlaubt, wenn der Zuschauer gerade etwas liest oder versteht. Beispiele: Eisblock schmilzt genau auf 22 %, Linie springt auf „zwölf“, Schloss fällt auf den Knopf.
- **Musik und Geräusche:** eigene Musik je Video mit `~/finanzneo-tts/.venv/bin/python scripts/kanal/musik.py public/reels/<slug>/musik.wav --stimmung spannung|ruhig|hell --sekunden 60` (nur wenn sie der Geschichte hilft), Einsätze und Lautstärke mit `src/v2/ton.ts`. Die fertige Liste durch `unterSprache(klaenge, Z.worte)` schicken, damit kein Geräusch ein Wort zudeckt. In `quellen.md` „Musik: eigene Musik (musik.py)“ eintragen.
- **Archivbild suchen:** `node scripts/kanal/archiv.mjs "Suchwörter"`, lädt nichts herunter (`docs/QUALITAETSKONTROLLE.md`).
- **Beleg:** empfohlen, wo er die Aussage stärkt: ein echter Ausschnitt (Gesetz, Behörde, Statistik) als Datei in `public/reels/<slug>/`, mit Eintrag unter „Medienrechte“ (Lizenz „amtliches Werk“ oder „Zitat“), ganze Passage lesbar, Marker über dem Kern. Wortlaut nie ändern.
- **Daten als Bild:** ein Diagramm ist keine Pflicht. Wenn, dann echte Zahlen in einer JSON-Datei neben dem Short, Quelle und Zeitraum im Bild, Achse ehrlich beschriftet. Wird eine Form aus Daten gebaut (`src/v2/rechnen.ts`), lesen Figur, Linie, Kurve und Zahl denselben Wert ab. Zinsen mit verschiedenen Laufzeiten sind ein Abstand, keine Gewinnspanne.
- **Finale:** löst ein, was der Anfang geöffnet hat (Möglichkeiten in `docs/STORYTELLING.md`, „Im Short“). Ein Folge-Satz ist keine Pflicht, und wenn, dann mit eigenem Grund.
- **Cover:** ein starkes Motiv, wenige Wörter. Muss ohne Ton verständlich sein. Bild und Titel ergänzen sich, statt dasselbe zu sagen. Instagram zeigt im Profil nur y 240 bis 1680. Hilfreich, keine Pflicht: `node scripts/kanal/schaufenster.mjs cover.png="Titel"` zeigt beides klein neben den letzten Covern.

### Schritt 6: Ansehen (Pflicht)
Jeden Kontaktbogen wirklich als Bild öffnen. Wer keine Bilder ansehen kann, sagt das und gibt den Short als „ungeprüft“ ab.

- [ ] Überlappt irgendwo etwas, das man lesen muss?
- [ ] Ist irgendwo ungewollt nichts zu sehen?
- [ ] Versteht man jede Szene ohne Ton in einer Sekunde?
- [ ] Weiß man in jedem Moment, wohin man schauen soll?
- [ ] Steht alles auf etwas, nichts schwebt oder ist ungewollt abgeschnitten?
- [ ] Stimmt das Bild mit den Zahlen überein? Sichtprüfung am fertigen Film nach `docs/FAKTEN.md` (`--sicht`, ansehen, `--gesehen "Name"`)
- [ ] Text: keine Tippfehler, Umlaute richtig, nichts ragt über den Rand.
- [ ] Sieht es anders aus als die letzten fünf Shorts (`reels/STIL-REGISTER.md`)?

### Schritt 7 und 8: Abgabe
`render` bricht bei PLATZHALTERn ab und prüft am Ende Ton, Format, Quellen, Register und Verbotenes. Die MP4 heißt `NOCH-NICHT-FREI_…`, bis `pruefen` ohne offenen Punkt durchläuft (`docs/QUALITAETSKONTROLLE.md`). Erst wenn alles ✓ ist: Register auf „fertig, wartet auf Freigabe“, Zeile in `reels/STIL-REGISTER.md`, `export/caption.txt` und `export/titel.txt` ausfüllen, Arman die MP4 nennen. In der Meldung ehrlich sagen, was nicht geprüft wurde. Commit und Push nur, wenn Arman es sagt: Das Repo ist öffentlich.

## Was Arman nicht will (gelernt, nicht diskutieren)
- den weißen Langvideo-Stil „schlicht“ (`docs/LANGVIDEO-STIL.md`) im Short: am 27.11.2026 getestet, Arman findet für Shorts die gezeichnete Welt besser
- KI-Bilder, Fotos ohne Mehrwert oder ohne Rechte, Emojis, 3D-Emoji-Look, App-UI mit Karten und Pillen („KI-Slop“)
- überlappende Teile, zu viel Text gleichzeitig, kleine Schrift, leere Flächen
- Vorlagen-Gefühl: Kein Video darf wie das vorige aussehen. Eigene Motive, eigener Ort, eigene Animationen
- federndes Aufploppen ohne Sinn, reine Ein- und Ausblendungen als „Animation“
- Belege so herangezoomt, dass man den Satz nicht ganz lesen kann
- Untertitel zu weit unten (App-Leisten verdecken sie)
- andere Stimmen, zu schnelles Sprechen in Langvideos, Vorlese-Leier
- Avatar oder Sprecherfigur
- Dateien auf dem Mac-Speicher statt auf der SSD

Was er mag: wechselnde Orte und Menschen, selbst gezeichnete Motive mit Humor (Motte in der Geldbörse, schlafendes Geldbündel), eine große Zahl im Takt, echte Belege, klare Geschichte. Die Neon-Linie gehört zum klassischen Design und ist keine Pflicht mehr.

## Grenzen
- `package.json`, `package-lock.json`, `AGENTS.md`, `CLAUDE.md`, `src/brand/`, `scripts/lib/` und Validatoren sind geschützt: nicht ändern. Ein Short braucht dort nichts.
- `src/shorts/kern.tsx` ändert auch alte Shorts. Nur ergänzen, nie bestehende Standardwerte ändern. Danach muss `node scripts/kanal/altbestand.mjs vergleichen <vorher> <nachher>` pixelgleich sein (vorher mit `erfassen` aufnehmen).
- Alte Shorts nicht anfassen.
- Prüfungen nicht abschwächen, um ✓ zu bekommen.

## Wenn etwas klemmt
| Problem | Lösung |
|---|---|
| Stimme hängt, Mac swappt | Läuft parallel eine andere Stimme oder ein Render? `uptime`. Warten, Takes liegen im Zwischenspeicher und gehen nicht verloren |
| Wort „…“ fehlt in Zeile | `t(zeile, 'anfang')`: klein, ohne Satzzeichen, Zeilennummer ab 0 ohne `#`-Zeilen |
| Render startet nicht | `npx tsc --noEmit`, dann `npx remotion compositions src/index.ts` |
| Sandbox verweigert Grafikchip oder `TMPDIR` | `stimme`, `vorschau`, `render` außerhalb der Sandbox erlauben |
| SSD weg | siehe „Immer zuerst“, Punkt 1 |
