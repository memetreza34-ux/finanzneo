# Qualitätskontrolle am fertigen Film

Gilt für Shorts und Langvideos. Stand 30.12.2026 (Phase 19, externe Prüfung steht aus).

```bash
node scripts/kanal/abnahme.mjs <ordner oder video.mp4>
```

Bei Shorts läuft sie in `short.mjs pruefen` und `render` mit. Bei Langvideos nach dem Rendern von Hand starten.

## Vier Arten von Ergebnissen

| Zeichen | Bedeutung | Folge |
|---|---|---|
| ✗ Fehler | nachweisbar kaputt | muss weg |
| ⚠ Hinweis | auffällig, kann Absicht sein | ansehen und entscheiden |
| ○ offen | Rechte ungeklärt | Arman entscheidet vor der Veröffentlichung |
| 👁 Mensch | Verständlichkeit, Klang, Geschmack | wird nie automatisch bewertet |

**Bewusste Ausnahme:** in `quellen.md` unter `## Absicht` eintragen, zum Beispiel `- 12,0–12,8 s: Schwarzblende vor der Pointe`. Das gilt für Bild, Schnitt, Bewegung und Ton, nie für Export, Rechte oder Synchronisation.

## Was geprüft wird

| Bereich | Prüfung | Grenze |
|---|---|---|
| Export | Größe, Bildrate, Farbformat, Beschädigung, Länge von Bild und Ton | – |
| Bild, Schnitt | schwarze und leere Bilder, kurz aufblitzende fremde Bilder, Teile, die kurz verschwinden | fließende Fehler und falsche Motive nicht |
| Bewegung | Stillstand ab 2 s, Ruckeln durch doppelte Bilder | gute Kameraführung ist nicht messbar |
| Ton | Lautheit, Übersteuerung, einseitig, gegenphasig, Aussetzer, hartes Ende | natürlicher Klang nicht |
| Synchronisation | findet die Sprachaufnahme im Film wieder, misst Versatz und Abstand zur Musik | braucht `voiceover.wav`. Ob die Aufnahme dem Skript folgt, prüft `stimme.py` |
| Zahlen im Bild | liest sie aus dem Film, vergleicht mit Skript und Quellen | nur Hinweis. Eine belegte Zahl an der falschen Stelle fällt nicht auf |
| Lesbarkeit | sehr kleine Schrift, Text am Rand, fehlende Untertitel | Überlagerungen und wenig Kontrast nicht |
| Sprache, Titel, Cover | unbekannte Wörter, Zahlen in Titel und Cover ohne Gegenstück im Video | Grammatik und falsches Versprechen ohne Zahl nicht |
| Rechte | Ton: `config/kanal-tonrechte.json` oder Eintrag in `quellen.md`. Bilder: `docs/FAKTEN.md` | ob ein Eintrag wahr ist, weiß das Werkzeug nicht |

Texterkennung und Wörterbuch laufen nur auf dem Mac. Fehlen sie, steht das im Bericht unter „Hier nicht geprüft“.

## Prüfung der Prüfung

`node scripts/kanal/fehlerproben.mjs <short-ordner>` baut 27 Fehler in einen Ausschnitt ein und zeigt, was gefunden wird. Das Original bleibt unberührt.

## Archivsuche

`node scripts/kanal/archiv.mjs "Suchwörter"` sucht in Openverse und Wikimedia Commons nach gemeinfreien, CC0- und CC-BY-Bildern. Sie lädt nichts herunter und schreibt einen Entwurf für „Medienrechte“. „offen“ sperrt die Abgabe, bis ein Mensch Originalseite, Personen, Marken und Hausrecht geprüft hat.
