# FinanzNeo-Arsenal: Remotion-Bausteine für Shorts (14.11.2026)

> **ALTSYSTEM.** Gilt nur für bestehende Projekte dieses Systems, nicht für neue Videos. Neue Shorts: `docs/SHORTS-ANLEITUNG.md`. Rangfolge: `PRODUKTION.md`.

> **Stand 15.11.2026:** Das Arsenal ist ein **Werkzeugkasten**, kein Pflicht-Look. Der Tafel-Look (Story-Karte, Wort im Takt, Kopfzeile) wurde von Arman verworfen und liegt in `_archiv/`. Für neue Shorts gilt `reels/PRODUKTIONSSTANDARD.md` → „Shorts-Bildstil“; einzelne Bausteine (Charts, Belege, Schaubilder) dürfen weiter genutzt werden.

Arman: „Wir haben keinen Moderator. Unser Werkzeug ist hauptsächlich Remotion (dazu Claude Design). Folien, Mindmaps, Animationen, Screenshots, Aussagen und Bilder aus dem Internet: Mach dir ein komplettes Arsenal. Ich würde Schwarz empfehlen. Finanzbär, finanz.lehre & Co. nur als Vorlage, daraus ein eigenes Design, das am besten ankommt.“

Grundlage: `docs/VORBILD-ANALYSE-SHORTS-2026-11-14.md` (Finanzbär), `docs/FINANZLEHRE-ANALYSE-2026-11-14.md` (finanz.lehre, Top 3 Reels komplett) und Finanzfluss-Shorts (echte Website-Screenshots, Logo- und Icon-Kacheln als Fluss „1.800 € → ETF → 2,70 €“).

## Das FinanzNeo-Design in einem Satz
**Dunkle Börsen-Bühne ohne Moderator:** feste Kopfzeile wie in den News, darunter wechselt die Infografik etwa jede Sekunde. Jede gesagte Zahl steht sofort im Bild, echte Belege beweisen die Aussagen, ein großes Wort läuft im Takt mit, unten stehen Logo und Quelle.

## Was wir von wem nehmen
| Baustein | Herkunft | FinanzNeo-Fassung |
|---|---|---|
| dunkle Fläche, Raster, grüner Schimmer, leuchtende Linie, Wert-Schild am Linienende, Schluss mit Riesenzahl | Finanzbär | `Buehne`, `LinienChart`, `SchlussZahl` |
| Kopfzeile mit Rubrik + Datum, Wert-Schilder an Logos, goldene Riesenzahl, Tacho, Zeitstrahl, wachsendes Schaubild, Häkchen/Kreuz-Vergleich, Folgen-Karte | finanz.lehre | `Buehne` (Kopf), `Chip`, `Kachel`, `HeroZahl`, `Tacho`, `Zeitstrahl`, `Schaubild`, `Vergleich`, `FolgenKarte` |
| ein Wort im Takt | finanz.lehre | `WortImTakt` (weiß, schmal, schräg, groß) |
| echte Website-Screenshots, Icon-Kacheln als Fluss | Finanzfluss | `Beleg` + `scripts/arsenal-beleg.mjs`, `Kachel` + `Pfeil` |
| Moderator/Maskottchen | – | **gibt es nicht**: Die Infografik füllt die ganze Mitte (Y 360–1260) |

## Story-Karte = Pflichtaufbau (14.11.2026, Arman: „man hat keinen Durchblick“)
Version 1 war eine Folge einzelner Bildschirme: Viele kleine Elemente lagen auf leerer Fläche, und man verlor den Faden. Deshalb gilt jetzt:
- Der ganze Short liegt auf **einer Karte aus Tafeln** (`Tafel`, je ein Gedanke, nummeriert mit Kurzlabel wie „03 · 12. NOVEMBER“), angeordnet in Schlangenlinie.
- Die **`Kamera`** fährt Tafel für Tafel (Fahrt 0,75 s mit kurzem Zoom-Dip und Bewegungsunschärfe). Sie startet 0,35 s vor dem Stichwort, damit die Tafel steht, wenn das Wort fällt.
- **Grüne `TafelPfad`-Linien** verbinden die Schritte: Man sieht immer, woher man kommt.
- Am Ende **zoomt die Kamera raus**. Die ganze Geschichte ist auf einen Blick zu sehen („NVIDIA IN 9 SCHRITTEN“), danach kommt die Folgen-Karte.
- Pro Tafel **ein großes Hauptelement** (Chart, Beleg, Hero-Zahl, Schaubild), das 70–90 % der Breite füllt, statt vieler kleiner Teile.
- Lottie-Dateien aus `public/lottie` sind für helle Flächen gezeichnet und auf Dunkel kaum sichtbar. Auf der Bühne nehmen wir deshalb eigene Icons mit Bewegung (z. B. eine Lupe, die über die Person fährt).

## Bühne (fest)
- Fläche `#070908`, 72-px-Raster, grüner Schimmer unten.
- Kopfzeile Y 118: `FINANZNEO · <RUBRIK>` links (BÖRSENNEWS, ERKLÄRT, RECHNER …), Datum rechts in Grün, darunter weiße Linie mit grünem Anfang.
- Infografik-Zone Y 250–1260, Wort im Takt bei Y 1360, Logo-Pille bei Y 1600, Quelle winzig bei Y 1690.
- Farben haben eine feste Bedeutung: Grün = gut/für dich/steigt, Rot = Verlust/Problem, Gold = große Summe/Aufmerksamkeit, Grau = vorbei/unwichtig.

## Arsenal (Remotion, `src/brand/arsenal/Arsenal.tsx`)
Jeder Baustein bekommt `t` (Sekunde) und `ab` (Start), optional `bis` (blendet aus). Auftritte federn kurz, Zahlen zählen hoch, Linien und Pfeile zeichnen sich.

| Baustein | wofür |
|---|---|
| `Buehne` | Rahmen jedes Shorts (Kopfzeile, Logo, Quelle, `dim` für Schluss) |
| `Titel` | Abschnittstitel, `[Klammer]` = grün hinterlegt |
| `WortImTakt` + `schaetzeWoerter`/`cueVon` | Wort im Takt; alle Auftritte hängen an Wörtern des Skripts |
| `Chip` | Wert-Schild (−6,4 %, 166 $, 8. NOVEMBER) |
| `HeroZahl` | große zählende Zahl mit Zeile darüber |
| `Kachel` | weiße Karte mit Icon oder Wortmarke + Wert (Logo-Raster, Fluss) |
| `Pfeil` | gezeichneter Pfeil (gerade/gebogen, leuchtend, gestrichelt) |
| `LinienChart` | echte Datenreihe, zeichnet sich, Ereignis-Marken, End-Schild, zweite Linie |
| `Balken` | Vergleich mit Werten (wachsen nacheinander) |
| `Tacho` | Stimmung/Risiko 0–100 (nur mit echter Quelle, z. B. Fear & Greed) |
| `Zeitstrahl` | Jahre/Phasen |
| `Schaubild` | Mindmap bzw. Geldfluss mit Knoten (Icon, Wortmarke, Text), Kanten mit Betrag, Fokus = Rest grau |
| `Beleg` | echter Screenshot mit grünem Marker auf dem belegenden Satz |
| `BildKarte` | Foto/Grafik aus dem Netz **nur mit Lizenz** (z. B. Wikimedia Commons), mit Bildnachweis |
| `Person` | Namenskarte (Initialen; Foto nur mit Lizenz) |
| `Vergleich` | zwei Spalten mit Häkchen/Kreuz |
| `Schritte` | nummerierte Anleitung |
| `Icon`/`IconSvg` | 21 eigene flache Icons mit dicker Kontur (lupe, frage, runter, hoch, chip, bank, haus, geld, muenzen, uhr, warn, haken, kreuz, schloss, kalender, globus, person, korb, staat, blitz, kerze) |
| `FolgenKarte` | CTA „+ FOLGEN“ → „GEFOLGT ✓“ |
| `SchlussZahl` | Schluss: abdunkeln + Zeile + riesige Zahl |

Katalog zum Ansehen: Komposition `ArsenalKatalog` (12 Bausteine × 3 s).

## Werkzeuge
- **Screenshot-Beleg:** `node scripts/arsenal-beleg.mjs <name> <https-url> "<exakter Satz>" [quellenArt] ["Quelle"]` → `public/arsenal/belege/<name>.png/.json` (Chrome headless, Satz wird im echten Seitentext gesucht, Marker-Positionen automatisch).
- **Kurse/Daten:** Schlusskurse (z. B. Yahoo-Chart-API), Statistiken (Destatis, Bundesbank, MSCI) als Zahlenreihe direkt in den Short; Quelle in `quellen.md` und unten im Bild.
- **Transkript/Timing:** Whisper (`whisper-cli`, Modell large-v3-turbo) für echte Wortzeiten nach dem Voiceover → `woerter` ersetzen.
- **Claude Design:** für Cover und Thumbnails im selben Look.
- **Auto-QA (Pflicht vor jeder Vorlage an Arman):** `npm run reel:auto-qa -- <short.mp4>` → `out/auto-qa/<name>/`. Misst Technik, Ton (−16 LUFS), Stillstand (max. 4,0 s), leere Tafeln, zu kleine Hauptelemente, Safe-Zone, Fremdfarben und den Schluss. Dazu kommen Kontaktbögen (2 Bilder/s), die Claude selbst ansieht und im Abschnitt „Sichtprüfung“ von `bericht.md` bewertet. Vorgelegt wird erst ohne ❌. Jede neue Ablehnung von Arman wird als Messung oder Prüfpunkt in `scripts/reel-auto-qa.mjs` ergänzt.

## Skript-Bauplan (aus finanz.lehre)
1. Hook = Nachricht oder Frage im ersten Satz („… tritt zurück. Das sind die Folgen für die Aktie, kurz erklärt.“).
2. Pro Satz **eine** Zahl oder ein Name, der sofort im Bild steht.
3. Wende-Frage („Doch warum trifft das … so hart?“).
4. Einordnung: Historie, Statistik, Beleg.
5. Abschwächung („keine Garantie“, „keine Anlageberatung“).
6. CTA „Folge FinanzNeo für mehr …“ + Folgen-Karte.
Tempo 160–180 Wörter/Min, 40–70 s, etwa jede Sekunde neue Info, Abschnittswechsel ohne Überlappung (neuer Abschnitt startet 0,25 s nach dem alten).

## Rechtliches
Keine fremden Figuren, Texte oder Grafiken übernehmen. Firmen-Logos nur nach den Logo-Richtlinien des Unternehmens, sonst Wortmarke. Personenfotos nur mit Lizenz, sonst Initialen. Screenshots von Quellen als Beleg mit Quellenangabe.

## Muster
- Aktuell (Bild-Stil): `reels/2026-11-16_bis_2026-11-22/reel-01_nvidia-ruecktritt/NvidiaBild.tsx`, Komposition `ShortNvidiaBild`.
- Verworfen (archiviert): Arsenal-Nvidia V1/V2 Story-Karte unter `_archiv/2026-11-15_verworfene-reel-looks/`.
