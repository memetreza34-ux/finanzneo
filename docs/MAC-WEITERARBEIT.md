# Weiterarbeit auf dem Mac (Stand 07.11.2026)

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Die Arbeit läuft jetzt wieder auf dem Mac weiter, weil `youtube:stimme` nur dort läuft. Arbeitsbranch: `youtube/testclip-v3`.

## Stand

- `main` enthält den Stand aus PR #135: neuer Stil, Video 3, `youtube:zahlen`, Windows-Fixes. Die CI war dort vor dem Merge grün.
- Dieser Branch enthält zusätzlich den Testclip `youtube/2026-11-07_testclip-freistellungsauftrag` (etwa 60 s) und die Regeln unten.
- Fertig und geprüft: Skript, Visualplan, drei Quellen-Screenshots, Animation visual-11, `youtube:validate` und `youtube:animation:validate`.
- Noch nicht gemacht:
  - Stimme einbauen und mit echten Zeiten zusammenbauen
  - `youtube:phase1:seal`
  - Publishing-Texte in `_intern/05-publishing/` ausfüllen
  - Cover-Motiv aus Flow erzeugen
  - Video mit Ton in voller Größe rendern

`youtube:render` prüft vorher `youtube:ready` und braucht deshalb auch Seal, Publishing-Texte und Cover.

## Holen oder aktualisieren

Der Ordner `~/finanzneo-test` entstand für die Stimme. Falls es ihn noch gibt:

```bash
cd ~/finanzneo-test
```

```bash
git pull
```

Sonst neu holen:

```bash
git clone -b youtube/testclip-v3 https://github.com/memetreza34-ux/finanzneo.git ~/finanzneo-test && cd ~/finanzneo-test
```

Danach Abhängigkeiten installieren:

```bash
npm ci
```

## Testclip fertigstellen

Stimme erzeugen, falls `4-audio-hier-rein/voiceover.wav` noch fehlt, und vor dem Zusammenbau reinhören:

```bash
npm run youtube:stimme -- youtube/2026-11-07_testclip-freistellungsauftrag
```

Mit den echten Zeiten zusammenbauen:

```bash
npm run youtube:zusammenbau -- youtube/2026-11-07_testclip-freistellungsauftrag --whisper youtube/2026-11-07_testclip-freistellungsauftrag/_intern/03-audio/whisper.json --vorschau
```

Die Option `--vorschau` erlaubt fehlende Flow-Bilder. Für diesen Testclip fehlt nur das Cover-Motiv.

Testclip mit Ton rendern, ohne Publishing-Prüfung und nur zum Ansehen:

```bash
npx remotion render src/index.ts YouTube-2026-11-07-testclip-freistellungsauftrag out/testclip.mp4 --codec=h264 --crf=18
```

Nach dem echten Zusammenbau prüfen, ob die Animation visual-11 mit den echten `beats` sitzt und ihr Ergebnis mindestens 15 Frames stehen bleibt.

## Armans Vorgaben vom 07.11.2026

- **Nie eine leere Fläche.** Der Grundinhalt steht ab dem ersten Frame. Nur Marker und weitere Teile folgen dem Wort.
- **Schnelle Wechsel, aber mit Lesezeit.** Inhalte nicht zu schnell zeigen. Im Hook wechselt das Bild im Testclip alle 3 bis 4 s. Das mit echter Stimme neu beurteilen.
- **Bildwelt wie Finanzbär:** kleine, klare Illustrationen auf Weiß, einfache Textfolien, saubere Screenshots. KI-Bilder sind erlaubt. Nur das Prinzip übernehmen, nichts 1:1 nachbauen.
- **Keine Emojis mit Gesichtsausdruck.** Sie sind aus dem Icon-Katalog entfernt.
- **Die YouTube-Zahlen sind vorerst zurückgestellt.** Vorrang haben Videos und Stimme.

## Bekannte offene Punkte

- **Screenshots aus Gesetzen:** Erledigt am 07.11.: schmale 4×-Aufnahme, nur noch die Fundstelle auf ganzen Zeilen (`docs/YOUTUBE-BELEG-SZENEN.md`).
- **Bildwelt im Testclip:** Er nutzt noch 3D-Icons statt der gewünschten Illustrationen.
- **Endkarte:** Sie hat bewusst Platz für die YouTube-Endelemente, zeigt aber sonst fast nichts.
- **Rechtsfrage Stimme:** Die Referenz stammt aus einer Google-KI-Stimme und liegt im öffentlichen Repo. Vor der Monetarisierung klären.
- **Neue Regeln:** Eine Prüfung auf leere Frames am fertigen Render gibt es noch nicht.

## Geschützte Dateien

Änderungen an `package.json`, `package-lock.json`, `scripts/lib/`, Validatoren und einigen Dokumenten braucht beim Commit `FINANZNEO_ALLOW_PROTECTED_CHANGES=1`. Den Commit muss Arman selbst ausführen. Lockdateien mit npm 10 erzeugen, weil die CI auf Node 20 läuft und `npm ci` sonst scheitern kann.
