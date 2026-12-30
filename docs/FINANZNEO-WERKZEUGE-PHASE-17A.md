# FinanzNeo: Externe Skills, MCPs und Werkzeuge (Phase 17A)

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Stand 30.12.2026. Nur gelesen, verglichen und bewertet. Nichts installiert, keine Credits, kein Video, keine Produktion geändert.

## Kurzfassung

- **Der größte Sprung kommt nicht aus einem Skill-Paket, sondern aus einer Technik:** gezeichnete Figuren und Gegenstände in einem echten 3D-Raum, mit Tuschekontur, Licht, Tiefenunschärfe und Kamerafahrt. Quelle: `mromidev/claude-animated-shorts`. Läuft in Remotion mit three.js, das wir schon haben.
- **Zweiter Gewinn:** Gegenstände, deren Mechanik selbst die Erklärung ist, gebaut aus vielen kleinen, richtigen Teilen. Quelle: `wheresryan22/anatomy`.
- **Die sieben iart-ai-Pakete sind echt, aber fast nur Anleitungstexte.** Einige gute Denkfragen, kein neues Können. Sechs Skills aus einem davon und vier ähnliche Pakete liegen seit 26.12. schon in Antigravity. Fünf Probefilme damit sehen nach dem üblichen KI-Look aus.
- **Wir nutzen unser eigenes Material nicht aus:** `@remotion/effects`, `transitions`, `paths`, `shapes` und Blender sind installiert und kommen in den aktuellen Bildern praktisch nicht vor.
- **Echte Lücken:** räumliche Tiefe, natürliche Geräusche, Karten, ein geordneter Weg zu Archivbildern mit Rechtenachweis, Prüfung auf Schnittfehler.
- **Empfehlung:** kein Paket pauschal installieren. Erst eine Standbild-Probe der Raumtechnik in unserer Bildwelt, dann entscheiden.

## Wie geprüft wurde

| Zeichen | Bedeutung |
|---|---|
| **Q** | SKILL.md und/oder Quelltext gelesen |
| **B** | Ergebnis als Bild oder Film angesehen |
| **D** | nur Beschreibung, Dateiliste, Lizenz und Pflegestand geprüft |

Sterne, Lizenz und letzter Stand kommen von GitHub am 30.12.2026. Installationszahlen von [skills.sh](https://skills.sh) sagen etwas über Bekanntheit, nichts über Bildqualität.

## Was wir schon haben

| Bereich | Vorhanden | Genutzt? |
|---|---|---|
| Animation | Remotion 4.0.550, React 18 | ja |
| Remotion-Zusätze | effects, transitions, paths, shapes, lottie, motion-blur, rough-notation, three | fast nur motion-blur (3×), rough-notation (2×), three (1×) |
| Zeichnen | `src/v2/` (Raum, Figur, Gesicht, Licht, Dokument, Daten, Kamera, Wandel), `src/shorts/`, 35 Bausteine | ja |
| 3D | Blender 5.2.2 LTS, three 0.185, @react-three/fiber 8 | nur Probe aus 09B/C |
| Mathematik | Manim 0.22.1 samt LaTeX | nein |
| Ton | `stimme.py`, `musik.py`, `klangbaukasten.py`, ffmpeg, sox | ja, alles künstlich erzeugt |
| Prüfung | `pruefen.sh`, `film.mjs`, `szenen.mjs`, `medien.mjs`, `fakten.mjs`, `schaufenster.mjs` | ja |
| Texterkennung | tesseract | nein |
| Skills in Claude Code | Remotion (aktuell, samt Karten-Anleitung), manimce-best-practices, dataviz, frontend-design | teilweise |
| Skills in Antigravity | sechs aus `iart-ai/explainer-video-skills`, remocn, manoletre-explainer-video, video-shotcraft, brief2mp4 | nur Probefilme |

**Rechner:** Apple M4, 16 GB. Auf der internen Platte sind nur rund 9 GB frei. Jede Installation gehört auf die SSD.

## Was uns wirklich fehlt

1. **Raum.** V2 zeichnet Tiefe in 2D. Eine Kamera, die um eine Szene herumfährt, mit echtem Schatten und Unschärfe, geht damit nicht.
2. **Natürliche Geräusche.** Papier, Münze, Schritt, Tür, Raumklang (offen seit Phase 15).
3. **Karten.** Kein Werkzeug und keine Kartendaten im Projekt.
4. **Archivbilder mit Nachweis.** `medien.mjs` prüft Rechte, sucht aber nichts.
5. **Fehler zwischen zwei Bildern.** Flackern und Einzelbild-Sprünge findet `pruefen.sh` nicht.

Nicht gefehlt hat uns: ein weiteres Video-Framework, noch mehr Texteffekte, noch eine Checkliste.

## Priorisierte Empfehlung

| Rang | Fund | Klasse | Bereich | Wirkung auf das Bild |
|---|---|---|---|---|
| 1 | Raumtechnik aus claude-animated-shorts | **A** | 3D, Licht, Kamera | sehr hoch |
| 2 | `@remotion/effects` und Verwandte nutzen | **D** | Material, Übergänge | mittel, sofort möglich |
| 3 | Mechanik-Gegenstände nach anatomy | **C** | Illustration, Erklärung | hoch bei passenden Themen |
| 4 | Archivsuche mit Rechtenachweis | **A** | echte Bilder | hoch, vor allem Langvideo |
| 5 | Schnittfehler-, Text- und Bildfolgenprüfung | **C** | Phase 19 | indirekt |
| 6 | earshot | **B** | Geräusche | hoch für den Ton |
| 7 | Natural Earth mit d3-geo | **B** | Karten | mittel, nur bei Kartenthemen |
| 8 | Blender im Hintergrund, Rezepte aus zwei Skill-Paketen | **B** | Material, Licht | hoch bei Einzelobjekten |
| 9 | Denkfragen aus iart-ai und shotcraft | **C** | Regie | gering bis mittel |

## Die wichtigsten Funde im Einzelnen

### 1. Raumtechnik: [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) — A (Q, B)

8.071 Sterne, MIT, ein einziger Stand vom 01.11.2026. Rund 4.800 Zeilen three.js für Remotion, dazu Ton- und Prüfskripte.

- **Kann:** flache, gezeichnete Figuren in einer 3D-Welt. Eigene Tuschelinie, die mit der Entfernung dünner wird. Tiefenunschärfe mit wählbarem Schärfepunkt. Zweistufiges Licht mit kühlen Schatten. Gemalte Oberflächen. Kamera mit Fahrten, harten Schnitten und Stößen.
- **Haben wir das?** Nein. Figuren, Licht und Dokumente haben wir in 2D, den Raum nicht.
- **Besser als unseres?** Beim Raum klar ja. Bei Figuren nein, unsere passen besser zu FinanzNeo.
- **Bessere Szenen:** Kamera fährt durch die leere FlowTex-Halle an Attrappen vorbei. Bank Run als Menge vor dem Schalter. Strombörse als Halle, in der sich das Licht mit dem Preis ändert. Tresor, Hafen, Börsensaal.
- **Einzeln übernehmbar?** Ja. Vier Bausteine reichen: Tuschelinie (`ink.ts`), Linsenunschärfe (`lensblur.ts`), Licht (`shade.ts`), Kamerafahrt (`story.ts`). Unsere SVG-Zeichnungen können als Karten im Raum stehen.
- **Abhängigkeiten:** Linie und Unschärfe bauen auf `postprocessing` und `@react-three/postprocessing` 2.x. Ein Probelauf ohne Installation löst mit unseren Versionen konfliktfrei auf. Mit den Bordmitteln von three.js müsste es auch gehen, das ist aber ungetestet.
- **Sicherheit:** kein Netzzugriff in den Vorlagen, nur ffmpeg-Aufrufe.
- **Vorsicht bei der Vorlage:** Der Skill ist nach dem Vorbild eines fremden Kanals vermessen und enthält Bildtafeln aus dessen Videos. **Den Ordner `references/` nicht in unser öffentliches Repo legen, Bohnenkopf-Figuren nicht nachbauen.** Übernommen wird nur Technik.
- **Aufwand:** hoch bei der ersten Welt. Die Anleitung nennt rund 4 Bilder je Sekunde beim Endrender auf einem anderen Rechner; auf unserem Mac nicht gemessen.
- **Verträglich:** Der Probefilm ist in Antigravity auf diesem Mac entstanden. Mit Claude Code geht es genauso, es ist normaler Remotion-Code.

### 2. Eigene, ungenutzte Remotion-Pakete — D (Q)

`@remotion/effects` ist installiert und bringt über 70 Effekte mit: Papier, Körnung, raue Kanten, lange Schatten, Lichtsaum, Linsenunschärfe, Regionsunschärfe, Reißen, Umblättern, Licht-Leck, Farbkurven.

- **Bessere Szenen:** Vertrag reißt, Akte blättert um, alte Aufnahme bekommt Papier und Körnung, Hintergrund wird weich.
- **Grenze:** Effekte wirken direkt auf Bild, Video und einfache Formen. Unsere SVG-Szenen müssen in `<HtmlInCanvas>`. Das ist bei uns ungetestet.
- **Regel dazu:** keine. Ein Effekt braucht einen Grund in der Szene.

### 3. Mechanik statt Kästen: [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) — C (Q, B)

33.499 Sterne, MIT, Stand 18.10.2026. Ohne Abhängigkeiten, Node ab 20.10.

- **Kann:** isometrische SVG-Gegenstände aus 40 bis 150 Teilen, die sich mechanisch richtig bewegen. Der Gegenstand *ist* die Erklärung.
- **Haben wir das?** Den Gedanken ja (Rechnung, die reagiert). Die Detailtiefe nein. Hier liegt ein Teil unserer Schwäche „Gegenstände wirken einfach“.
- **Besser?** Bei Detail und Bau ja. Beim Look nein: weiß, technisch, blass, mit Rahmen und „Fig 1“. Das wäre ein Fremdkörper bei uns.
- **Bessere Szenen:** Hebel und Gewichte bei Kreditzins, ein Schaltwerk für den Strommarkt, ein aufgeklapptes Kartenterminal.
- **Übernehmen:** Teile-Liste vor dem Zeichnen, Bewegung aus einem Rechenmodell, Prüfung in vierfacher Vergrößerung. Die Hilfen für runde Körper und Rohre (`kit/`) sind bei Bedarf einzeln nutzbar.
- **Vorsicht:** Der Skill verlangt immer maximale Dichte. Bei uns nur, wo der Gegenstand die Hauptrolle hat. Eine isometrische Pflichtperspektive wollen wir nicht.

### 4. Archivbilder mit Rechtenachweis — A (Q)

Vorbild ist `fetch_archive.py` aus [qualixar/brief2mp4](https://github.com/qualixar/brief2mp4) (162 Sterne, MIT, Stand 25.12.2026): sucht in Wikimedia Commons und Openverse, lässt nur gemeinfrei, CC0 und CC BY zu, schreibt Quelle, Urheber und Prüfsumme mit.

- **Empfehlung:** kleines eigenes Suchskript, das in unser Format für `medien.mjs` schreibt. Keine neue Abhängigkeit.
- **Openverse** antwortet ohne Anmeldung. Gemessene Grenze: 10 Suchen je Tag, 1.000 Anfragen je Tag. **Commons** antwortete beim Test mit „zu ausgelastet“, ein Skript muss also später erneut versuchen.
- **Bessere Szenen:** alte Börse, Geldscheine, Bohrturm, Kraftwerk, Zeitungsseite in Langvideos.

| Quelle | Nutzung | Achtung |
|---|---|---|
| [Wikimedia Commons](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) | je Datei verschieden | Lizenz selbst prüfen; Persönlichkeits- und Markenrechte extra; BY-SA vermeiden |
| [Openverse](https://openverse.org) | Suche über viele Sammlungen | Lizenz an der Ursprungsseite gegenprüfen |
| [Pexels](https://www.pexels.com/license/) | kostenlos, auch gewerblich, ohne Nennung | erkennbare Menschen nicht in schlechtem Licht zeigen. **Für Betrug, Schulden und Pleite deshalb ungeeignet** |
| [Poly Haven](https://polyhaven.com/license) | CC0: 3D-Modelle, Oberflächen, Licht | 522 Modelle, kaum Finanzmotive |
| [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) | gemeinfreie Karten | Genauigkeit ohne Gewähr |
| [Freesound](https://freesound.org/help/faq/) | CC0, BY oder BY-NC | nur CC0 oder BY; BY-NC schließt Einnahmen aus |

Nicht geklärt: Bundesarchiv und Kenney, deren Seiten ließen sich nicht abrufen. Vor Nutzung selbst lesen.

### 5. Prüfungen für Phase 19 — C (Q)

| Technik | Quelle | Nutzen bei uns |
|---|---|---|
| Einzelbild-Sprünge, Flackern, Standbilder | `check_seams.py` (brief2mp4), `short_qa.py` (claude-animated-shorts) | schließt eine echte Lücke, läuft mit ffmpeg |
| Text aus dem fertigen Film lesen | `ocr_sweep.sh` (brief2mp4) | findet Platzhalter und Textreste; tesseract ist da |
| Musik ändert sich mit dem Schnitt | `sync-check.mjs` ([iart-ai/javascript-animation-skills](https://github.com/iart-ai/javascript-animation-skills)) | Hinweis, keine Sperre |
| Handy-Größe, stumm, nur Ton, unscharf stellen | `review-checklist.md` (brief2mp4) | gute Fragen für den menschlichen Blick |

Nicht übernehmen: `check_clutter.py` mit festen Grenzen wie „höchstens vier Textblöcke“. Das wäre eine neue Schablone.

[facebookresearch/audiobox-aesthetics](https://github.com/facebookresearch/audiobox-aesthetics) bewertet Klang automatisch (CC BY 4.0, D). Das Modell ist groß und ersetzt Armans Ohr nicht: **E**. [Netflix/vmaf](https://github.com/Netflix/vmaf) misst Komprimierungsverlust, nicht Gestaltung: **E**. Schönheit misst keines dieser Werkzeuge.

### 6. Geräusche: [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) — B (Q, nicht gehört)

8.178 Sterne, MIT, Stand 19.12.2026, läuft ohne Grafikkarte. 922 Klänge, davon laut Projekt 309 aus gemeinfreien Aufnahmen abgeleitet.

- **Haben wir das?** Nur sieben künstliche Klänge. **Besser?** Dem Katalog nach ja, angehört haben wir nichts.
- **Bessere Szenen:** Papier, Münzen, Schritte, Tür, Hallenluft.
- **Kosten:** keine, rund 350 MB. Zusatzmodelle zum „Hören“ nicht mitinstallieren.
- **Alternative ohne Installation:** einzelne CC0-Aufnahmen von Freesound. Klingt vermutlich echter, kostet Suchzeit.

### 7. Karten: Natural Earth mit [d3-geo](https://github.com/d3/d3-geo) — B (Q, D)

- Kartendaten gemeinfrei, d3-geo ISC-Lizenz, 255 KB. Zeichnet Länder als SVG in **unseren** Farben und Schatten.
- **Bessere Szenen:** Lieferkette, Pipeline, Strompreise in Europa, Geldfluss über Grenzen.
- [iart-ai/map-animation-skills](https://github.com/iart-ai/map-animation-skills) (55 Sterne, MIT) erklärt das Vorgehen brauchbar: **C**. Google Earth Studio und Mapbox bringen fremden Look, Konto oder Schlüssel mit.
- Der installierte Skill `remotion-maps` deckt MapLibre ohne Schlüssel bereits ab: **D**.
- Erst installieren, wenn ein Thema eine Karte braucht.

### 8. Blender — B, die MCPs vorerst E

Blender ist da und lässt sich **ohne MCP** steuern: Skript schreiben, im Hintergrund rendern. Das haben wir in 09B/C gemacht. Der Engpass war Modell und Licht, nicht die Verbindung.

| Fund | Stand | Urteil |
|---|---|---|
| [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | 8.382 Sterne, MIT, 26.12.2026, für Blender 5.2/5.3 | **B** (Q in Teilen). 28 Skills, 45 Hintergrund-Werkzeuge. Für uns interessant: Zeichentrick-Schattierung, Tuschelinie, Licht, Kamera |
| [RobLe3/cc-blender-skill](https://github.com/RobLe3/cc-blender-skill) | 284 Sterne, MIT, 12.10.2026 | **C** (Q in Teilen). Gute Rezepte für Stahl, Gold, Glas, Lack und Licht |
| [arjun988/blender-skills](https://github.com/arjun988/blender-skills) | 10.312 Sterne, MIT, 29.12.2026 | **E** (D). 94 Skills, überwiegend für Spiele |
| Offizieller Blender-Lab-MCP | ab Blender 5.1 | **E vorerst**. Blender-Seite nicht abrufbar, Angaben aus einer [Zweitquelle](https://aiartimind.com/claude-code-blender/): führt KI-Code ohne Schutz vor Löschen oder Datenabfluss aus |
| [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | 42.505 Sterne, GPL-3.0, 29.12.2026 | **E vorerst** (Q). Führt beliebigen Python-Code aus, Schutzmodus nur auf Wunsch. Inhalte werden nur mit Zustimmung gesendet, eine kleine Nutzungsmeldung läuft ohne Abschaltung mit. Bekannte Lücken: [CVE-2026-10661](https://nvd.nist.gov/vuln/detail/CVE-2026-10661), [CVE-2026-10688](https://nvd.nist.gov/vuln/detail/CVE-2026-10688) |
| [EL4CTEO/rust-blender-mcp](https://github.com/EL4CTEO/rust-blender-mcp), [mifsopo1/MifBlender](https://github.com/mifsopo1/MifBlender), [seehiong/blender-mcp-bridge](https://github.com/seehiong/blender-mcp-bridge) | Apache-2.0, eigene Lizenz, MIT | **E vorerst** (D), kein Vorteil für unseren Zweck erkennbar |

**Wann Blender, wann three.js?** Blender für einzelne Gegenstände mit echtem Material (Tresor, Münze, Goldbarren), als Bildfolge in Remotion. three.js, wenn Kamera, Figuren und Text zusammenspielen. Gemessen in Phase 09A: EEVEE rund 0,9 Sekunden je Bild, Cycles 13 bis 19.

## Die Kandidaten aus dem Auftrag

Alle sieben iart-ai-Projekte gibt es, MIT-Lizenz, angelegt am 22.06.2026, im Wesentlichen von einer Person einer Firma gepflegt. Inhalt: Anleitungen und drei kleine Shell-Helfer, keine Zeichenbibliothek. Kein Geld und kein Schlüssel nötig, außer wo vermerkt.

| Projekt | Sterne | Klasse | Urteil |
|---|---|---|---|
| [explainer-video-skills](https://github.com/iart-ai/explainer-video-skills) | 319 | **C** (Q, B) | in Antigravity vorhanden. Gut: Motiv füllt das Bild, eine Bühne statt Folien, keine Schrittzähler. Probefilm trotzdem leer und werblich |
| [motion-design-skills](https://github.com/iart-ai/motion-design-skills) | 400 | **C** (Q) | Rangfolge im Bild, Tiefenebenen, eine Kamerabewegung je Moment. Vorgaben wie „eine Übergangsart je Film“ widersprechen unserer Freiheit |
| [data-animation-skills](https://github.com/iart-ai/data-animation-skills) | 39 | **C** (Q) | „Form des Diagramms aus der Form der Daten“. Sonst durch Phase 13 abgedeckt |
| [map-animation-skills](https://github.com/iart-ai/map-animation-skills) | 55 | **C** (Q) | siehe Karten |
| [kinetic-typography-skills](https://github.com/iart-ai/kinetic-typography-skills) | 78 | **E** (Q) | Standard-Texteffekte, viel für Webseiten. Wir wollen wenig Text |
| [manim-skills](https://github.com/iart-ai/manim-skills) | 37 | **D** (Q) | Manim und besserer Skill sind da. Look ist Mathe-Tafel |
| [webgl-animation-skills](https://github.com/iart-ai/webgl-animation-skills) | 101 | **E** (Q in Teilen) | Grundlagen von three.js, hinter Fund 1 zurück |
| [remotion-dev/skills](https://github.com/remotion-dev/skills) | 10.603 | **D** (Q) | in Version 4.0.550 vorhanden. Repo ohne Lizenzangabe: nutzen ja, Texte nicht in unser Repo kopieren |
| „agents-video-editing-skills“ | – | – | **unter diesem Namen nicht gefunden.** Ähnliches siehe nächste Tabelle |
| Blender-Skills und -MCPs | – | B / E | siehe Fund 8 |

## Weitere Funde

| Projekt | Stand | Klasse | Urteil |
|---|---|---|---|
| [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | 29.891, Apache-2.0 | **C** (Q, B) | 124 Einstellungen mit [Beispielen](https://vincentwei1021.github.io/video-shotcraft/). Gut: Linie trägt in die nächste Szene, versteckter Schnitt, Achse reicht nicht mehr. Look: Produktwerbung. In Antigravity vorhanden |
| [remocn](https://github.com/Remocn/remocn) | 2.380, MIT | **E** (Q, B) | rund 800 Bausteine, vor allem Text und App-Oberflächen |
| [manoletre/explainer-video](https://github.com/manoletre/explainer-video) | 17, MIT | **E** (Q, B) | schwarz-gelbe Folien |
| [hyperframes](https://github.com/heygen-com/hyperframes) | 116.551, Apache-2.0 | **E** (D) | zweites Framework neben Remotion, Umbau ohne Bildgewinn |
| [motion-canvas](https://github.com/motion-canvas/motion-canvas) | 21.821, MIT | **E** (D) | wie oben |
| [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 91.952, AGPL-3.0 | **E** (D) | Fertigungsanlage mit vielen bezahlten Diensten, strenge Lizenz |
| [herk-edit-kit](https://github.com/nateherkai/herk-edit-kit), [video-use](https://github.com/browser-use/video-use), [Tesseract](https://github.com/mirage-hq/Tesseract), [Barty-Bart/motion-graphics](https://github.com/Barty-Bart/motion-graphics) | teils eigene Lizenz | **E** (D) | schneiden vor allem Aufnahmen sprechender Personen |
| [reav](https://github.com/kunchenguid/reav) | 477, MIT | **C** (D) | zerlegt fremde Videos nach Tempo und Schnitt. Zum Lernen, nicht zum Nachbauen |
| [lottiefiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | 5.297, MIT | **E** (Q) | Bewegung für App-Oberflächen |
| [threejs-skills](https://github.com/CloudAI-X/threejs-skills) | 5.849, MIT | **E** (D) | Grundlagenwissen, bringt kein eigenes Bild |
| [manim_skill](https://github.com/adithya-s-k/manim_skill) | 1.483, MIT | **D** | vorhanden |
| [generative-illustration-skills](https://github.com/iart-ai/generative-illustration-skills) | 13, MIT | **E** (Q) | braucht bezahlte Bilddienste |
| [rough](https://github.com/rough-stuff/rough) | 21.713, MIT | **E** (D) | Skizzenlook, andere Bildwelt |

**Thumbnail und Typografie:** Kein Skill gefunden, der unsere Cover verbessert. Der bekannteste erzeugt bezahlte KI-Bilder. Unser Weg aus Phase 17 bleibt.

**Musik:** Kein freies Werkzeug gefunden, das klar besser wäre als `musik.py` und ohne bezahlten Dienst auskommt. Die Gestaltungsideen (Stille vor der Pointe, Musik folgt dem Schnitt) stehen unter Fund 5.

**Rendern:** Kein Werkzeug nötig. Hilfreich sind `npx remotion benchmark` (vorhanden) und vorgerenderte Blender-Bildfolgen.

## Risiken

- **Skills sind Anweisungen an die KI.** Ein fremder Skill kann unsere Bildwelt überschreiben, auch ohne böse Absicht. Besonders Pakete, die sich bei jedem Videowunsch selbst einschalten. In Antigravity liegen davon jetzt mehrere gleichzeitig.
- **Remotion** ist für Einzelpersonen und Firmen bis drei Beschäftigte kostenlos, auch gewerblich. Darüber braucht es eine Firmenlizenz.
- **Externe MCP-Server** (`refero`, `openmotion` in Antigravity) verarbeiten Eingaben auf fremden Rechnern. Für FinanzNeo nicht nötig.
- **`curl … | sh`** aus Anleitungen nicht verwenden.
- **Fremde Vorbildbilder** nie ins öffentliche Repo.

## Installationsbefehle (nicht ausgeführt)

Nur nach Freigabe. `package.json` ist geschützt und braucht eine eigene Erlaubnis.

Raumtechnik, nur falls die Bordmittel von three.js nicht reichen:

```bash
npm install postprocessing@6.39.6 @react-three/postprocessing@2.19.1
```

Karten, erst beim ersten Kartenthema:

```bash
npm install d3-geo@3.1.2
```

Geräusche, in eigener Umgebung auf der SSD:

```bash
uv venv /Volumes/FinanzNeo-Arbeit/werkzeuge/earshot
```

```bash
uv pip install --python /Volumes/FinanzNeo-Arbeit/werkzeuge/earshot/bin/python "earshot @ git+https://github.com/Leonxlnx/earshot"
```

Skills, jeweils nur im Projekt statt für alles:

```bash
npx skills add wheresryan22/anatomy
```

```bash
npx skills add EL4CTEO/blender-skills --skill blender-stylized-npr
```

Zum Nachschlagen reicht es, diese beiden auf GitHub zu lesen. Ich empfehle, sie nicht dauerhaft zu installieren.

## Vorschlag für die Entscheidung

**Paket 1, empfohlen, ohne neue Abhängigkeit:**
Eine Standbild-Probe „V2 im Raum“: ein vorhandenes Motiv (zum Beispiel die FlowTex-Halle) als A Original, B behutsam mit Tiefe und Licht, C voller 3D-Raum. Dazu drei Effekte aus `@remotion/effects` am selben Bild. Bleibt B und C kein klarer Gewinn, bleibt das Original.

**Paket 2, zusammen mit Phase 19:**
Prüfung auf Schnittfehler und Text im fertigen Film. Archivsuche mit Rechtenachweis.

**Paket 3, bei Bedarf:**
earshot als Hörprobe. Karten und Blender, sobald ein Thema sie braucht.

**Aufräumen, nur Armans Entscheidung:** In Antigravity die Skills abschalten, die sich bei jedem Videowunsch einmischen (remocn, manoletre, repo-launch-video, wrapped-video).

Keiner dieser Funde wird Pflicht. Sie erweitern die Möglichkeiten, die Bildwelt aus 09C2/09D bleibt die Grundlage.

## Grenzen dieses Berichts

- Kein Werkzeug wurde in unserer Bildwelt ausprobiert. Der Gewinn durch Fund 1 ist aus einem fremden Film geschlossen.
- earshot ist nicht angehört.
- Die offiziellen Blender-Seiten waren nicht abrufbar.
- Mit D markierte Funde sind nicht im Quelltext gelesen.
