# Phase 15: Stimme, Musik und Sounddesign

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Stand 24.12.2026. Werkzeuge: `src/v2/ton.ts`, Bedienung in `docs/V2-WERKZEUGE.md`. Proben: `sandbox/ton-15/`, Klangbilder: `docs/bilder/phase-15/klangbilder.jpg`.

**Wichtig vorweg:** Claude kann Ton nicht hören. Alles hier ist gemessen, am Klangbild gelesen oder mit Spracherkennung geprüft. Ob etwas natürlich, angenehm oder störend klingt, muss Arman hören. Es gibt keine Pflicht zu Musik, Effekt oder Atmosphäre.

## 1. Was die fertigen Videos zeigen

Gemessen: 19 Shorts und 2 Langvideos (Girokonto-Brief, Änderungen 2027). Die bekannte Stimmdatei wurde aus der fertigen Mischung abgezogen, der Rest ist Musik und Effekte. Die Effektzählung stimmt bei den stichprobenartig verglichenen Shorts mit dem Code überein.

| | Shorts 23.11. | Shorts 07.12. | Shorts 21.12. | Langvideo Änderungen 2027 |
|---|---|---|---|---|
| Wörter je Minute | 185 bis 206 | 174 bis 194 | 175 bis 177 | 160 |
| Pausen über 0,7 s | 0 bis 1 | 0 bis 5 | 3 bis 5 | 12 in 3 Minuten |
| Musik unter der Stimme | 18 bis 25 dB leiser | 19 bis 24 dB | 17 bis 19 dB | 24 dB |
| Effekte je Minute | 23 bis 70 | 23 bis 37 | 11 bis 16 | rund 4 |
| Gesamtlautheit | −16,0 bis −16,4 LUFS | −16,0 | −16,0 | −16,4 |

**Gut:** Lautheit und Spitzen stimmen überall, die Stimme liegt zeitlich genau. Tempo und Pausen sind seit Dezember ruhiger, die Effekte seltener.

**Schwach:**

1. **Drei Musikstücke statt vieler.** Die acht „eigenen“ Musikdateien sind drei Stücke: spannung, ruhig, hell. Innerhalb einer Stimmung sind sie zu 97 bis 100 % gleich, auch mit anderem `--seed`. Drei der sieben Shorts vom 21.12. haben dieselbe ruhige Musik, drei dieselbe helle. Die meisten älteren Shorts nutzen dieselbe Kanalmusik.
2. **Sieben Klänge für alles.** Ding, Warnton, Wusch, Pop, Tick, Stempel, Schnipp. Ein Preis, eine Uhr und ein Paket klingen gleich. Wiederholungen sind immer dieselbe Datei, in zwei Shorts 23-mal derselbe Tick.
3. **Klang als Satzzeichen.** Die Effekte hängen im Code meist an einem Wort, nicht an einer Handlung im Bild. Jeder neue Abschnitt bekommt automatisch einen Wusch.
4. **Der Wusch kommt zu spät.** Seine lauteste Stelle liegt 0,26 s nach dem Start, gestartet wird er genau zum Wechsel.
5. **Auf dem Handy fehlt die Hälfte.** Stempel und Warnton bestehen fast nur aus tiefen Tönen. Ohne den Bereich unter 300 Hz verlieren sie rund 12 und 16 dB, die Musik 8 bis 9 dB. Das ist eine Näherung, kein echter Handytest.
6. **Kaum Dynamik.** Die Lautheit schwankt nur um 2 bis 3 LU. Bewusste Stille kommt nicht vor.

## 2. Stimme

Die freigegebene Stimme bleibt unverändert.

| Hebel | Befund |
|---|---|
| **Text** | Stärkster Hebel. Von 313 Sätzen mit Punkt fallen 76 % am Ende ab, von 33 Fragen nur 21 %, vor Doppelpunkt 53 %. Zwölf kurze Aussagesätze hintereinander klingen deshalb zwölfmal gleich |
| Andere Aufnahme wählen | Geringe Wirkung. Zinseszins neu aus vorhandenen Aufnahmen gebaut: gleicher Satzbogen 88 statt 94 % |
| Klangbearbeitung | Kleiner Unterschied. Die sanftere Kette nimmt rund 1 dB Schärfe zurück |
| Pausen | Seit 07.12. natürlich. Eine längere Pause lohnt sich vor der entscheidenden Zahl, nicht überall |

Was im Text hilft: Aufzählung statt drei Einzelsätzen, eine echte Frage, ein Doppelpunkt vor dem Ergebnis, Nebensatz vor Hauptsatz. Das sind Möglichkeiten für Phase 16, keine Regeln. Der Zielwert „höchstens 65 % gleicher Bogen“ in `stimme_messen.py` ist nie per Hörtest bestätigt worden.

**Fund im Code:** `KLANG_WEICH` heißt im Kommentar „Standard seit 29.11.2026“. Seit dem Wechsel auf „natürlich“ am 07.12. läuft die Stimme aber wieder durch die härtere Kette, weil die sanfte nur an `--fluessig` hängt. Ob Arman genau diesen Klang freigegeben hat, ist nicht belegt. Deshalb als Hörprobe `stimme-a` gegen `stimme-b`. **Entschieden am 24.12.2026: Arman wählt A, das Original.** Die bisherige Kette bleibt Standard, nur der Kommentar im Code ist berichtigt.

**Zweiter Fund:** Der Befehl `whisper` startet auf diesem Mac gerade nicht, weil `python3` nicht mehr auf Version 3.14 zeigt. `stimme.py` braucht ihn. Mit `python3.14 /opt/homebrew/bin/whisper` läuft er. Vor der nächsten Produktion beheben.

## 3. Bestand und Rechte

| Material | Herkunft | Rechte |
|---|---|---|
| 7 Klänge und Kanalmusik in `public/kanal/klang/` | `klangbaukasten.py`, reine Rechnung. Neu gerechnet: alle 8 Dateien Bit für Bit gleich | eigenes Werk, keine fremden Aufnahmen |
| 8 Musikdateien in `public/reels/*/musik.wav` | `musik.py`, reine Rechnung. Nachgerechnet: Übereinstimmung 97 bis 100 % | wie oben |
| Stimme der Shorts | Qwen3-TTS, Apache 2.0, lokal | **offen:** Vorlage ist eine Google-KI-Stimme. Bedingungen des Werkzeugs nie geprüft, siehe `youtube/_kanal/stimme/README.md`. Vor der Monetarisierung klären |
| `public/sounds/` | leer, nur Anleitung | nichts vorhanden |

„Eigenes Werk“ ist die technische Herkunft, keine Rechtsberatung.

## 4. Möglichkeiten je Situation

Aus dem Bestand lassen sich durch Tempo, Filter und Schichten zehn weitere Klänge ableiten (`sandbox/ton-15/ableiten.py`). Sie liegen nur auf der SSD und sind nicht freigegeben.

| Situation | Möglichkeit | Mit dem Bestand? |
|---|---|---|
| Münze, Tresor, Schalter, Taste | kurzer, trockener Klang genau beim Kontakt | brauchbar ableitbar |
| Geldschein, Papier, Vertrag | Rascheln beim Ziehen, nicht beim Lesen | **schwach:** klingt laut Klangbild wie ein kurzer Wusch |
| Bank, Büro | leiser Raum, der beim Ortswechsel anders klingt | nur neutrales Rauschen |
| Supermarkt, Straße, Menschen | Stimmen, Kassen, Verkehr | **fehlt** |
| Gleiche Dinge in Reihe | `reihe`: jedes Mal etwas andere Höhe und Lautstärke | ja |
| Daten und Verwandlungen | meist nichts; ein Klang am Ergebnis, nicht an jedem Wert | ja |
| Kamerafahrt, Schnitt | meist nichts; der neue Ort klingt anders | teilweise |
| Finanzskandal | keine Musik, wenige Handgeräusche, Stille beim Schaden. Kein Ding, kein Warnton | ja |
| Humor | trockener kleiner Klang nach der Pointe oder gar keiner | ja |
| Bewusste Stille | `stille`: Musik und Raum gehen weg, die Stimme bleibt | ja |

## 5. Musik

| Stück | Passt eher zu | Passt nicht zu |
|---|---|---|
| ruhig (E-Piano) | Alltag, Begriffe, Rechnungen | Betrug, Verlust |
| spannung (Moll, Puls) | Börse, Fristen, Entscheidungen | sachliche Rechtslage, Opferthemen |
| hell (Dur, Klatschen) | gute Nachricht, Geld zurück | Schulden, ernste Themen |
| keine | Gesetz, Skandal, dichte Rechnung | |

Mit `musikVerlauf` kann Musik nur in einem Teil des Videos laufen und vor einer wichtigen Stelle aufhören. Bisher lief sie immer von Anfang bis Ende.

## 6. Vergleichsproben

Gleiches Bild, nur der Ton ist anders. Bei Warenkorb und Paket liegt die Stimme in allen Fassungen gleich laut, die Stimmproben sind auf gleiche Lautheit gebracht. Ordner: `/Volumes/FinanzNeo-Arbeit/renders/ton-15/proben/`.

| Probe | A | B | C |
|---|---|---|---|
| `warenkorb` (13 s) | Original | Waren landen leise und verschieden, kein Wusch, Musik hört vor der Zahl auf | ohne Musik, leiser Raum |
| `paket` (12 s) | Original | nur Lieferwagen und Paket, andere Musik (spannung), Stille nach „weg“ | wie B, ohne Musik |
| `cumex` (9 s, ohne Stimme) | stumm | Raum, Papier, Schein; Stille, wenn das Minus steht | absichtlich überladen |
| `tresor` (8 s, ohne Stimme) | stumm | Tür, jeder Raum klingt anders, Stille bei den roten Scheinen | wie B, mit Musik statt Tresorbrummen |
| `stimme` (20 s) | Original | gleiche Aufnahme, sanfterer Klang | andere vorhandene Aufnahmen, sanfterer Klang |

Cum-Ex und Tresor sind in allen Fassungen um 6 dB angehoben, sonst wären sie einzeln kaum zu hören.

| Prüfpunkt | Ergebnis |
|---|---|
| Verständlichkeit | Kein Unterschied. Mit Handyklang und Rauschen liefert die Spracherkennung in allen Fassungen von Warenkorb und Paket denselben Text, bei Paket jedes Mal mit demselben kleinen Fehler („deiner“ statt „deine“). Auch das Original ist verständlich, weniger Ton ist hier Geschmack und keine Reparatur |
| Abstand | Musik und Effekte unter der Stimme: Warenkorb 17 dB im Original, 21 und 23 dB in B und C. Paket 15, 22 und 27 dB |
| Dynamik | B und C haben Stille an der wichtigen Stelle, das Original nicht |
| Gleichzeitigkeit | Einsätze rechnerisch auf dem Bildmoment. Bildmomente beim Warenkorb aus dem Code, bei den anderen nach Szenencode und Bildern gesetzt |
| Störgeräusche | keine Übersteuerung (lauteste Spitze −1,5 dBFS). Knackser nur am Klangbild geprüft |
| Natürlichkeit | **nicht prüfbar ohne Hören** |

**Meine Vermutung, nicht gehört:** Cum-Ex B trägt das Thema besser als C, die Stille macht den Schaden deutlicher. Paket B oder C wirkt ruhiger als das Original. Bei Warenkorb und Tresor ist der Vorteil unsicher, dort bleibt im Zweifel das Original oder stumm.

## 7. Fehlendes Material

Nichts davon wurde beschafft. Wenn Arman es will, geht das kostenlos mit eigenen Handyaufnahmen, dann sind auch die Rechte klar:

- Papier: Brief öffnen, blättern, unterschreiben, zerreißen
- Geld: Scheine zählen, Münzen auf Holz, Karte einstecken
- Orte: je eine Minute Supermarkt, Büro, Straße, ohne verständliche Gespräche und ohne Ladenmusik
- Dinge: Tür, Kasse, Tastatur, Paket abstellen, Einkaufswagen

Außerdem fehlen Musikstücke. `musik.py` bräuchte echte Varianten, nicht nur einen anderen Startwert.

## 8. Geprüft und offen

- 7 neue Tests für `src/v2/ton.ts`, darunter Abgleich mit den echten Klangdateien.
- Nachbesserung aus Phase 14: `leseruhe` rechnet mit allen vier Ecken und ihrer Bewegung. Das Beispiel aus dem Review ist als Test drin. Die Lesezeit im Gesetz bleibt bei 2,4 Sekunden.
- Keine neue Sprachausgabe: Beim Zusammenbau der Stimmprobe war das Sprachmodell gesperrt, vorher und nachher 26 Aufnahmen.
- Bestehende Produktionen nur gelesen.
- **Offen:** Hörurteil von Arman zu den übrigen Proben, echter Handytest, Rechte der Stimmvorlage, `whisper`-Befehl.

## 9. Vorschläge für Phase 16

- Beim Longform-Aufbau festlegen, wo Musik schweigt und wo Stille gewollt ist.
- Satzformen im Skript bewusst mischen, weil sie die Sprachmelodie stärker bestimmen als jede Nachbearbeitung.
