# V2-Werkzeuge: Übersicht

Handwerk zum Zeichnen eigener Welten, für Shorts und Langvideos. **Keine Vorlagen:** Farbe, Kontur, Licht und Proportion kommen immer vom Video. Was hier fehlt, darf jedes Video selbst zeichnen. Beispiele ansehen: `docs/bilder/phase-09e/` und `docs/bilder/phase-10/` (nicht abschreiben).

| Datei | Werkzeuge |
|---|---|
| `src/v2/form.tsx` | `Stil` (Licht, Kontur oder keine, Schattentiefe für alles darin), `Form` (Fläche mit Licht- und Schattenseite), `Strang` (runde Körper aus Strichen), `Verlauf`, `Schlagschatten`, `Lichtkegel`, `Leuchtlinie`, `Fuellung` (Füllstand in jeder Form), `Uebergang` (durch jede Öffnung), `Text`, `useUid` |
| `src/v2/gesicht.tsx` | `Kopf` und `Profil` aus Maßen (Breite, Kiefer, Kinn, Alter, Nase, Haar …), `Antlitz` auch auf Gegenständen, `Miene` stufenlos, `mische()` für Übergänge zwischen Mienen, Griffen und Posen |
| `src/v2/figur.tsx` | `Hand` mit beweglichen Fingern und Gegenstand dazwischen, `Figur` mit Körpermaßen und Gelenken, `zielL`/`zielR` (Hand erreicht einen Punkt), `gang()` (Standfuß rutscht nicht, auch geduckt), `scheitel()` (passt sie unter die Decke?) |
| `src/v2/raum.tsx` | `Quader` in jeder Ansicht, `aufFlaeche` (Fenster und Schilder auf schrägen Wänden), `Querschnitt` (Kammern maßstäblich, Umriss frei), `Papier` (entfaltet sich), `Marker` |
| `src/v2/rechnen.ts` | `skala`, `ablesen` (ein Wert für Figur, Linie, Kurve, Zahl), `flaecheAus`, `anteile`, `fuellhoehe`, `verwandle` (Form wird Form), `gelenk`, `zentral`/`schraeg`/`vonOben`, `fahrt` (Kamera mit Tiefe) |

**Bewegungswerkzeuge (Phase 10).** Sie liefern Orte, Zustände und Beträge zum Zeitpunkt t. Was dort zu sehen ist, zeichnet das Video.

| Datei | Werkzeuge |
|---|---|
| `src/v2/menge.tsx` | Plätze: `raster` (auch unordentlich), `haufen`, `ringe`, `inForm` (in jedem Umriss). `gruppiere` (aufteilen, zusammenführen), `zaehle` (Anteile als ganze Dinge), `bewege` (Zustand wird Zustand, jedes Ding behält seine Nummer), `hervor`, `Menge` und `punkte` (Zeichnen), `auslese` (Zufallsmodell) |
| `src/v2/verbindung.tsx` | Linien: `weich`, `bogen`, `strecke`, `bandform`. Körper: `kabel` (feste Länge, wird straff), `traege` (schwingt nach), `schleppe` (läuft einem Kopf hinterher), `reisse`. Fluss: `pakete`, `takt`, `abprall`, `teileStrom` (Breite = Betrag). Daran befestigt: `An`, `Bandschrift` |
| `src/v2/rechnung.tsx` | `cent`, `euro`, `buche` (Geld wandert zwischen Konten), `posten` (Liste wächst und schrumpft), `Ziffern` (Zählwerk) |
| `src/v2/wandel.tsx` | `Verblassen` (grau, einfarbig, nur Umriss), `kante` und `flecken` (Masken für `Uebergang`), `schnitte` (nach Werten), `scherben`, `Zerlegt` |
| `src/v2/rechnen.ts` | dazu: `zufall` (fest, je Kennung gleich), `verteile` (Summe stimmt immer), `seiteFuer` (Fläche und Volumen ehrlich vergrößern) |

```tsx
// 200 Dinge gehen in zwei Gruppen. Karten, Häuser oder Menschen: teil() entscheidet
const {gruppe} = zaehle([70, 30], 200), a = stelle(haufen(200, 24, [540, 900]));
const b = stelle(gruppiere(gruppe, (g, n) => haufen(n, 24, [g ? 820 : 300, 900]), a.map((d) => d.p)));
<Menge z={bewege(a, b, k)} teil={(i) => <MeinDing i={i} />} />
// Geld wandert in 10 Scheinen, Kontostand und Bild kommen aus derselben Rechnung
const s = buche({lohn: cent(2400), miete: 0}, [{t: 1, dauer: 2, von: 'lohn', nach: 'miete', betrag: cent(900), stueck: 10}], t);
s.laufend.flatMap((l) => l.wo.map((q) => <Schein p={strecke(weg).bei(q).p} />));
```

- Ein Ding, das verschwindet, bekommt `o: 0`. Es wird nie aus der Liste gelöscht, sonst springen die anderen.
- Zustände, `inForm`, `flecken` und `verwandle` einmal vor der Szene berechnen (oder `useMemo`), nicht in jedem Bild.
- `zaehle().verloren` nicht leer? Dann verschwindet ein kleiner Anteil im Bild: mehr Dinge nehmen oder es sagen.
- `auslese`: `uebrig` ist ein einzelner gewürfelter Durchlauf, `erwartet` der Durchschnitt vieler. Beides getrennt beschriften. Über echte Fonds sagt das Modell nichts.
- Laufende Beträge ohne Cent anzeigen? Erst auf ganze Euro runden, dann den Rest ausrechnen. Sonst fehlt im Zwischenbild ein Euro.
- `buche` bricht ab, wenn ein Konto ungewollt ins Minus fällt. Gewollt (Dispo): Kontoname in `minus`.
- `flecken` mit Rand: `<Uebergang randAussen …>`, sonst kreuzen sich die Ränder.
- `scherben` sind verschieden groß und nie als Anteile zu lesen. Für Anteile `schnitte`.
- `Menge` ist mit 1.000 gezeichneten Menschen geprüft. Für mehrere tausend `punkte()` als ein Pfad je Farbe.

**Körper und Handlung (Phase 11).** Für Figuren, die greifen, tragen, ziehen, übergeben oder gehen. `Figur` bleibt für bestehende Szenen. Bevorzugter Look für V2 ist die Welt aus Phase 09C2 (`docs/bilder/phase-09c2/`), `Leib` ist darauf eingestellt.

| Datei | Werkzeuge |
|---|---|
| `src/v2/leib.tsx` | `Leib` (Körper aus Maßen, Kleidung, Haltung), `leib()` (Gelenke; `hand.l.fehlt` sagt, wie weit die Hand am Ziel vorbeigeht), `ausgleich` (lehnt gegen Zug und Last), `schreite` (gehen), `armlaenge` |
| `src/v2/spiel.ts` | `reaktion`, `schwung`, `uebergabe`, `faellt`, `stapel`, `auf` |

- **Erwachsene Figuren (Phase 21C):** `fein: true` an der Person schaltet ruhige Augen, geformte Nase, Wangen- und Kinnschatten, Haarsträhnen, Stofffalten in den Beugen und Schatten der Arme auf dem Rumpf ein. Dazu Maße aus `ERWACHSEN` oder `STATUR` (`schlank`, `kraeftig`, `zierlich`, `alt`, `kind`), Haltungen aus `HALTUNGEN` (Gewicht auf einem Bein, nie spiegelgleich), Mimik aus `LEISE`. Neue Kleidung: `jacke`, `krawatte`, `sohle`. Neue Frisuren: `scheitel`, `wellen`, `rasiert`. Gesichtsformen aus `FORMEN` (`oval`, `rund`, `kantig`, `herz`, `lang`, `birne`, `schmal`), eigener Oberkopf mit `stirn`. Hände haben einzelne Finger. Ohne `fein` bleibt jede Zeichnung wie vorher. Vergleich: `docs/bilder/phase-21c/figuren.jpg` (Maße) und `figuren-2.jpg` (Mimik, Formen, Gesten, Hände). Alles Startpunkte zum Abwandeln: Zwei Figuren mit denselben Maßen sehen wieder austauschbar aus.
- `blickAuf(kopf, ziel, kopfhöhe)` dreht Augen und Kopf zu einem Punkt im Bild. `gedaempft(miene, 0.5)` nimmt einer kräftigen Miene die Übertreibung. `lebt(H, m, t, 'name')` lässt eine stehende Figur atmen und unregelmäßig blinzeln. Reaktionen weiter mit `reaktion` und `schwung`. `geste('erklaert', k, wo, H)` gibt Armziele und Griffe für `<Leib>`: `huefte`, `erklaert`, `denkt`, `haelt`, `abwehr`. **Nie alle auf `RUHE` stehen lassen:** Ein Gesicht ohne Miene wirkt müde, auch wenn es gut gezeichnet ist.
- Kinderbuch-Wirkung kommt selten von einem Teil allein: große runde Augen, Kopf größer als ein Viertel, glatte Kleidung, Lächeln ohne Anlass und Blumenwiese verstärken sich.
- `zL`/`zR` sind Bildpunkte: Dort liegt die Handfläche. `haeltL`/`haeltR` zeichnet den Gegenstand zwischen Finger und Daumen.
- Liegt etwas zwischen Körper und Arm (Theke, Paket): `ohneArme` und danach dieselbe Figur mit `nur="L"` oder `nur="R"`.
- `ausgleich` braucht kleine Werte: 0.1 ist deutlicher Zug, 0.4 schwere Last. `haelt: false` heißt, die Figur müsste umfallen oder einen Schritt machen.
- Unterschiedliche Menschen über die Maße (`k`): Größe, Kopf, Bauch, Schulter, Beinlänge. Nicht nur über die Farbe.

**Daten und Dokumente (Phase 13).** Rechnen und finden, aber nichts vorgeben: Ob daraus eine Linie, eine Landebahn oder Kinositze werden, entscheidet die Szene.

| Datei | Werkzeuge |
|---|---|
| `src/v2/daten.ts` | `runde`, `schreibe` (sagt, ob gerundet wurde), `rundungsprobe`, `veraenderung`, `satzwechsel` (Prozentpunkte), `bruecke` (Umsatz bis Gewinn, prüft die Summe), `achse`, `zeitachse`, `tag`, `datum`, `zeitreihe` (Lücken, Index), `verlauf` |
| `src/v2/dokument.tsx` | `setze` und `Wortlaut` (Text in Zeilen), `finde` (Rechtecke einer Fundstelle), `auszug` (kürzt nur wörtlich, mit […]), `mitlesen`, `huelle`, `einpassen`, `zwischenlage`, `lageKasten`, `lesbar`, `Bildausschnitt` (Teil eines echten Belegbilds) |

- `verlauf().stand` ist immer ein echter Messwert, `messpunkt` sein Ort. Zahl, Datum und Marker dort zeigen. `spitze` läuft zwischen zwei Tagen weiter. Mit `{raste: true}` fallen beide zusammen.
- `veraenderung().noetig` ist `null` bei Totalverlust. `index()` vergleicht Entwicklungen in der jeweiligen Währung, nicht die Rendite in Euro.
- `auszug` und `finde` prüfen gegen den übergebenen Text, nicht gegen das Original im Netz.
- `achse` beginnt bei null. `ausschnitt: true` erlaubt einen Ausschnitt, dann im Bild sagen. `laenge()` bricht dort ab: Balken brauchen die Null.
- Fehlender Wert: `null` übergeben oder `luecke` in Tagen setzen. Die Linie reißt ab, statt zu raten.
- Der jüngste Kurs aus einer Abfrage während des Handels ist kein Schlusskurs. Vor Gebrauch gegen eine zweite Quelle prüfen.
- `textbreite` kennt Inter in 400, 600, 700 und 800 (`src/v2/inter-breiten.json`, einmal im Browser gemessen). Andere Schrift: neu messen.
- Schon vorhanden und weiter richtig: `ablesen` (zwei Reihen), `anteile`, `seiteFuer`, `verteile`, `teileStrom` (Geldflüsse), `Querschnitt`, `Papier`, für Webseiten-Belege `BelegVisual`.

**Kamera und Schnitt (Phase 14).** Rechnet Orte und Ausschnitte. Ob ein Video eine Fahrt, einen harten Schnitt oder nichts davon braucht, entscheidet das Video.

| Datei | Werkzeuge |
|---|---|
| `src/v2/kamera.ts` | `blickfahrt` (Stationen mit `halt` und `durch`), `blickZwischen`, `blickAuf`, `sicht`, `aufBild`, `sichtfeld`, `ebene` und `durchfahrt` (echte Tiefe), `folge` (Kamera begleitet ein Ding), `einstellung` (harte Schnitte), `anschluss` (Match Cut), `leseruhe` (Lesezeit während der Fahrt) |

- `sicht(blick, mitte)` gehört als `transform` um die Welt. Schrift, die nicht mitwachsen soll, liegt daneben und nimmt `aufBild`.
- `ebene`: Jede Ebene so zeichnen, wie sie bei `z = 1` aussehen soll. Kommt `null`, ist die Kamera daran vorbei.
- `anschluss().fehler` über 0,1: Die Formen sind zu verschieden, der Schnitt springt sichtbar.
- Perspektive wechseln: bei `schraeg` den Wert `hoch` von 1 (von oben) auf etwa 0,45 laufen lassen.
- `fahrt` bleibt für bestehende Szenen. Beispiele: `docs/bilder/phase-14/`.

**Ton (Phase 15).** Rechnet Zeitpunkte und Lautstärken. Ob ein Video Musik, einen Klang oder gar nichts davon braucht, entscheidet das Video.

| Datei | Werkzeuge |
|---|---|
| `src/v2/ton.ts` | `einsatz` (lauteste Stelle auf dem Bildmoment), `reihe` (gleiche Dinge klingen nie ganz gleich), `musikVerlauf` (Musik nur in Teilen des Videos), `stille`, `luecke` (nächste Sprechpause), `tonblick` (Dichte und Wiederholung auf einen Blick), `unterSprache` (Geräusche auf Wörtern leiser, zu dichte weg) |

- `rate` ändert Tempo und Tonhöhe zusammen. Remotions `playbackRate` hält die Tonhöhe, dort zusätzlich `toneFrequency` setzen und das Ergebnis anhören.
- `stempel` und `minus` sind auf kleinen Lautsprechern kaum zu hören.
- `musik.py` kennt drei Stücke. Ein anderer `--seed` macht kein neues daraus.

**Raum mit three.js (Phase 17B).** Für einzelne Einstellungen, in denen Größe, Menge oder Ort die Aussage tragen, etwa eine Halle oder eine Startbahn. Nicht für Diagramme. Oft ist die genauere 2D-Zeichnung stärker.

- Bausteine zum Kopieren in den Videoordner, nicht importieren: `sandbox/raum-17b/buehne.tsx` (Kamera, Kontur, Licht) und `teile.tsx` (Kästen, Walzen, Drehkörper, SVG im Raum). Modelle dort sind Beispiele.
- Rendern mit `--gl=angle`, das macht `short.mjs` schon. Dauert je Clip etwa drei- bis fünfmal so lang wie 2D. In voller Länge noch nicht erprobt.
- Vergleich und Grenzen: `docs/FINANZNEO-RAUMPROBE-PHASE-17B.md`.

## Gut zu wissen
- `Stil` umschließt eine Szene: `<Stil kontur={null} licht={[-40, 0]}>`. Eine einzelne Form darf abweichen.
- `MIENEN`, `GRIFFE`, `POSEN` sind Startpunkte. Eigene Werte sind normale Objekte: `{...POSEN.steht, neig: 12}`.
- Geht eine Figur, wird sie genau um `weg` verschoben: `translate(weg, …)` und `pose={gang(weg, schritt, h)}`.
- `verwandle` und `fuellhoehe` nehmen geschlossene Umrisse aus einem Stück. Weit verschiedene Formen sehen in der Mitte unruhig aus: kurz halten oder Zwischenform zeichnen.
- Kennungen für Masken und Verläufe mit `useUid()` bilden. Zwei gleiche Kennungen im Bild greifen auf die falsche Maske zu.
- Vorhandenes weiter benutzen: `Beleg`, `LinienChart`, `Zahl`, `Klang` in `src/shorts/kern.tsx`, Funken, Konfetti und 3D in `src/shorts/bewegung.tsx`, Folien in `src/langvideo/schlicht.tsx`.
- Neues Werkzeug nur, wenn es in mehreren Welten hilft und kein Aussehen festlegt. Fertige Szenen, Orte und Personen bleiben im Video.
