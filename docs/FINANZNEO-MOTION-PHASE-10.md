# Phase 10: Werkzeuge für Bewegung

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Stand 23.12.2026. Bedienung: `docs/V2-WERKZEUGE.md`. Proben: `docs/bilder/phase-10/`, Quelltext `sandbox/motion-10/`.

## 1. Bestand

| Urteil | Was |
|---|---|
| reicht | Formen, Licht, Figuren, Räume, `fuellhoehe`, `verwandle`, `anteile`, `ablesen`, `fahrt` (alles `src/v2/`), Remotion selbst |
| verbessert | `Uebergang`: Rand nur außen (`randAussen`), Verhalten ohne die Angabe unverändert |
| fehlte | Mengen mit Identität, bewegliche Verbindungen, Geld ohne Rundungsfehler, Verblassen, Zerlegen |
| überflüssig für Neues | `Springtext`, `Konfetti`, `Wegflug`, `Funken` in `src/shorts/bewegung.tsx`: Effekte ohne Aussage. Bleiben liegen, werden nicht ausgebaut |
| nicht gebraucht | neue Pakete, 3D-Szenen, die alten Baukästen in `src/bausteine/` und `src/finance-motion/` (festes Aussehen) |

## 2. Neu

Vier Dateien: Menge, Verbindung, Lebende Rechnung, Zustandswechsel. Dazu drei kleine Rechenhilfen in `rechnen.ts`.

- **Gewicht** nur, soweit gebraucht: Nachschwingen (`traege`) und Durchhängen (`kabel`). Stapeln, Kippen und Zusammendrücken sind verschoben, keine Probe brauchte sie.
- **Maßstab** als `seiteFuer`, `schnitte` und `teileStrom`. Ein eigenes Werkzeug für Größenvergleiche ist nicht nötig.

## 3. Proben

| Probe | Format | Thema | Welt | Werkzeuge |
|---|---|---|---|---|
| Münzwurf | Short | Glück sieht aus wie Können | Platz von oben, Abendsonne | Menge, Zufallsmodell |
| Dorf | lang | So funktioniert eine Versicherung | Schneedorf als Modell | Menge, Rechnung, Verbindung |
| Hunde | Short | Abos ziehen jeden Monat | Sommerwiese, flächig | Verbindung (straff, reißt), Rechnung |
| Delta | lang | Miete steigt, der Rest vertrocknet | gemalte Landkarte | Verbindung (Strom teilt sich), Menge |
| Haus | Short | Kaufnebenkosten | Pappmodell, zwei Farben | Rechnung, Nachschwingen, Umriss |
| Laden | lang | Kein Nachfolger | gezeichnete Ladenfront | Zustandswechsel |
| Split | Short | Aktiensplit | abstraktes Plakat | Zerlegen, Verteilen |

Alle Beträge sind erfunden oder als Rechenbeispiel gekennzeichnet. Vor einer Produktion braucht jedes Thema eigene Quellen, auch Steuersatz, Notar- und Maklerkosten im Haus.

## 4. Beim Ansehen gefunden und behoben

- Münzwurf: Die Zahl stand noch auf 1.000, als die Hälfte schon ging. Jetzt wechseln Zahl und Bild zusammen.
- Dorf: Der Kontostand lief in krummen Beträgen, obwohl nur 50-Euro-Münzen flogen. Seitdem kommen Stand und gezeichnete Stücke aus derselben Rechnung.
- Laden: Die Ränder mehrerer Flecken kreuzten sich. Daraus wurde `randAussen`.
- Hunde: Preisschilder an den Leinen überlappten. Sie liegen jetzt als Decke auf dem Hund.
- Prüfblatt: `inForm` hatte Löcher mitten in der Form. Überzählige Plätze fallen jetzt am Rand weg.
- Delta: Im Zwischenbild ergaben die Beträge 3.001 €. Angezeigte Beträge werden jetzt erst gerundet, dann aufgeteilt.
- Haus: Die Platte fiel durch das Dach. Jetzt hebt sich das Dach zuerst.

## 5. Schwächen, die bleiben

- Bei 1.000 Menschen ist die einzelne Figur auf dem Handy nur ein Punkt. Die Menge wirkt, die Person erst ab etwa 50.
- Das Geldglas im Dorf ist ein bekanntes Bild. Das Werkzeug verlangt es nicht.
- Die Körper bleiben steif: Die Frau lehnt sich, aber der Zug der Leinen läuft nicht durch Schulter und Knie.
- `Verblassen` arbeitet mit Filtern. Auf sehr großen Zeichnungen ist der Rand an Ecken eckig statt rund.
- `inForm` franst bei wenigen Dingen am Rand der Form leicht aus.
- `kabel` weicht nichts aus. Leinen laufen durch andere Gegenstände.

## 6. Fehlt weiterhin

Stapeln und Kippen mit Schwerpunkt, Stoff und Papier im Wind, Ausweichen zwischen Dingen, Schatten für Mengen in echter Perspektive.

## 7. Aufgaben für Phase 11

1. Zug und Gewicht durch den Körper leiten: Hand zieht, Schulter folgt, Knie gibt nach. Probe: Hunde.
2. Reaktion mit Vorlauf: Blick, dann Kopf, dann Körper. Probe: Der Bäcker sieht, dass das Licht ausgeht.
3. Tiere und Dinge mit eigenem Verhalten: zögern, reißen, bummeln statt gleicher Takt.
4. Zwei Menschen, die aufeinander reagieren und etwas übergeben.
5. Kriterium, wann eine Metapher trägt: Bild ohne Ton zeigen und fragen, was passiert.
