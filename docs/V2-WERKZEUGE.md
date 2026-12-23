# V2-Werkzeuge: Übersicht

Handwerk zum Zeichnen eigener Welten, für Shorts und Langvideos. **Keine Vorlagen:** Farbe, Kontur, Licht und Proportion kommen immer vom Video. Was hier fehlt, darf jedes Video selbst zeichnen. Beispiele ansehen: `docs/bilder/phase-09e/` (nicht abschreiben).

| Datei | Werkzeuge |
|---|---|
| `src/v2/form.tsx` | `Stil` (Licht, Kontur oder keine, Schattentiefe für alles darin), `Form` (Fläche mit Licht- und Schattenseite), `Strang` (runde Körper aus Strichen), `Verlauf`, `Schlagschatten`, `Lichtkegel`, `Leuchtlinie`, `Fuellung` (Füllstand in jeder Form), `Uebergang` (durch jede Öffnung), `Text`, `useUid` |
| `src/v2/gesicht.tsx` | `Kopf` und `Profil` aus Maßen (Breite, Kiefer, Kinn, Alter, Nase, Haar …), `Antlitz` auch auf Gegenständen, `Miene` stufenlos, `mische()` für Übergänge zwischen Mienen, Griffen und Posen |
| `src/v2/figur.tsx` | `Hand` mit beweglichen Fingern und Gegenstand dazwischen, `Figur` mit Körpermaßen und Gelenken, `zielL`/`zielR` (Hand erreicht einen Punkt), `gang()` (Standfuß rutscht nicht, auch geduckt), `scheitel()` (passt sie unter die Decke?) |
| `src/v2/raum.tsx` | `Quader` in jeder Ansicht, `aufFlaeche` (Fenster und Schilder auf schrägen Wänden), `Querschnitt` (Kammern maßstäblich, Umriss frei), `Papier` (entfaltet sich), `Marker` |
| `src/v2/rechnen.ts` | `skala`, `ablesen` (ein Wert für Figur, Linie, Kurve, Zahl), `flaecheAus`, `anteile`, `fuellhoehe`, `verwandle` (Form wird Form), `gelenk`, `zentral`/`schraeg`/`vonOben`, `fahrt` (Kamera mit Tiefe) |

## Gut zu wissen
- `Stil` umschließt eine Szene: `<Stil kontur={null} licht={[-40, 0]}>`. Eine einzelne Form darf abweichen.
- `MIENEN`, `GRIFFE`, `POSEN` sind Startpunkte. Eigene Werte sind normale Objekte: `{...POSEN.steht, neig: 12}`.
- Geht eine Figur, wird sie genau um `weg` verschoben: `translate(weg, …)` und `pose={gang(weg, schritt, h)}`.
- `verwandle` und `fuellhoehe` nehmen geschlossene Umrisse aus einem Stück. Weit verschiedene Formen sehen in der Mitte unruhig aus: kurz halten oder Zwischenform zeichnen.
- Kennungen für Masken und Verläufe mit `useUid()` bilden. Zwei gleiche Kennungen im Bild greifen auf die falsche Maske zu.
- Vorhandenes weiter benutzen: `Beleg`, `LinienChart`, `Zahl`, `Klang` in `src/shorts/kern.tsx`, Funken, Konfetti und 3D in `src/shorts/bewegung.tsx`, Folien in `src/langvideo/schlicht.tsx`.
- Neues Werkzeug nur, wenn es in mehreren Welten hilft und kein Aussehen festlegt. Fertige Szenen, Orte und Personen bleiben im Video.
