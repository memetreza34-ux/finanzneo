# Neue Animations-Werkzeuge für Shorts (21.12.2026)

**Stand:** Die Richtung „Motion Graphics als Mix“ ist freigegeben. Die Bausteine liegen in `src/shorts/bewegung.tsx`, `welt.tsx` und `figuren.tsx`, die Regeln in `docs/FINANZNEO-SHORTS-STIL.md` im Abschnitt „Welten und Bewegung“. Dieses Dokument hält nur fest, wie es dazu kam.

Mit Remotion 4.0.550 sind drei Pakete schon installiert, die wir fast nie nutzen. Alle drei laufen mit `--gl=angle`, getestet am 21.12.2026.
Muster (10 s, ohne Ton): `out/fxtest/muster-neue-effekte.mp4`, Code: `out/fxtest/Root.tsx`.

| Werkzeug | Was es kann | Wo es bei uns hilft | im Muster |
|---|---|---|---|
| `@remotion/rough-notation` | Kreis, Unterstrich, Kasten, Durchstreichen, Textmarker, **von Hand gezeichnet** und animiert | wichtige Zahl einkreisen, Stelle im Gesetzestext unterstreichen (statt grüner Rechtecke), Irrtum durchstreichen | Neu 1 und Neu 3 |
| `@remotion/effects` | über 100 Effekte auf `<Img>` und `<Solid>`: Seite umblättern, Glanz, Licht, Schnee, Papier, Stern-Blende, Lichtspur | Beleg schlägt sich auf wie eine Buchseite, Glanz läuft darüber; Stern-Blende beim Haken | Neu 2 und Neu 3 |
| `@remotion/transitions` | 22 fertige Übergänge (Wischen, Uhr, Würfel, Buch umblättern, Zoom) | Kapitelwechsel statt hartem Schnitt | nicht im Muster |

**Wichtig beim Einbauen:** Die meisten Effekte kommen nur über ihren Unterpfad, z. B. `import {pageTurn} from '@remotion/effects/page-turn'`. Aus `@remotion/effects` direkt gibt es nur wenige (`lightLeak`, `starburst` …). Effekte wirken nur auf `<Img>`, `<Solid>` und `<HtmlInCanvas>`, nicht auf unsere SVG-Motive. `HtmlInCanvas` braucht Chrome 149 mit Sonder-Schalter, also vorerst nicht.

**Page-Turn:** `foldPosition: [p, p]`, `foldDirection: 315`. Bei `p = 0` ist die Seite ganz umgeschlagen, bei `p = 1` liegt sie flach. Für „Beleg schlägt auf“ läuft `p` in 1 s von 0,02 auf 1,02.

**Vorschlag:** In `src/shorts/kern.tsx` zwei Bausteine ergänzen, sobald Arman das Muster freigibt:
1. `Beleg` mit `auf="blaettern"`: Seite schlägt auf, Marker als Unterstrich von Hand statt Rechteck.
2. `Kringel` um eine Zahl (`<Zahl … kreis />`) und `Durch` zum Durchstreichen eines Motivs.

Die Stern-Blende nur sparsam einsetzen, höchstens einmal pro Short beim Haken.

## Zweites Muster: richtige Motion Graphics (21.12.2026)
Arman: Er meint größere Schritte, nicht nur einzelne Effekte. Muster (13 s, ohne Ton): `out/fxtest/muster-motion-graphics.mp4`, Code: `out/fxtest/Pro.tsx`.

| Technik | Umsetzung | Werkzeug |
|---|---|---|
| echtes 3D-Objekt | Paket fällt, dreht sich, landet mit Federung, Licht von vorn und grün von links | `@remotion/three` (Three.js, schon installiert) |
| Reißschwenk statt Schnitt | Szene fliegt links raus, die nächste kommt von rechts, mit Bewegungsunschärfe | `CameraMotionBlur` |
| eine durchgehende Kamera | die Welt wird nicht neu aufgebaut, die Kamera fährt und zoomt | eigene Kamera-Funktion |
| Verwandlung | Kalender dreht sich um und ist auf der Rückseite das Shop-Fenster | Karten-Drehung |
| Partikel | Kalenderblätter reißen ab, Klick-Funken | eigene Partikel mit `random()` |
| Flugbahnen mit Schweif | Geldscheine fliegen im Bogen in die Geldbörse | Bezier-Bahn + Nachbilder |
| Buchstaben-Typo | jeder Buchstabe springt einzeln mit Feder herein | `spring()` je Buchstabe |

Damit das Standard wird, gehört jede Technik als Baustein nach `src/shorts/` (z. B. `Kamera`, `Reissschwenk`, `Wort`, `Flugbahn`, `Objekt3D`). Erst nach Armans Freigabe.
