# Protokoll · Short „Flughafen ohne Läden“ (Phase 21, Film 2)

Stand 30.12.2026. **Testfassung ohne Stimme.** Nicht veröffentlichen.

## Ergebnis
- Film: `export/NOCH-NICHT-FREI_flughafen.mp4`, 71,8 s, 1080×1920, 30 Bilder/s, −16 LUFS (nur auf der SSD, nicht im Git)
- Titelbild `export/cover.png`, Titel `export/titel.txt`, Beschreibung `export/caption.txt`, Belege `quellen.md`

## Regie
Ein Modellflughafen auf der Werkbank. „Wegnehmen“ passiert wörtlich: Läden, Parkhaus und Büros hängen an Fäden und werden aus ihren Stecklöchern gezogen, darunter bleibt rohes Holz. Im Geschäftsbuch stehen 100 Klötze für 933,7 Mio. €, 31 davon verschwinden mit den drei Gebäuden. Danach läuft der Versuch rückwärts: alles wieder rein, Flugzeuge raus. Die Ladentür öffnet sich für niemanden, die Musik ist weg. Am Schluss kauft ein Reisender ein, während draußen sein Flugzeug startet.

## Zeit
- Arbeit: etwa 19:20 bis 19:35 und 20:11 bis 20:30, dazwischen Neustart des Rechners. Zusammen rund 35 Minuten.
- Rechnen: ganzer Film zusammen etwa 3 bis 4 Minuten, danach ein Nachlauf mit 160 s.
- Kosten: keine. Keine Downloads, keine neuen Pakete, keine KI-Bilder.

## Probleme und Lösungen
- Der Neustart unterbrach das Rechnen nach 10 von 14 Einstellungen. Nur der Rest wurde nachgerechnet.
- Nach dem ersten ganzen Durchlauf verbessert: ruhiger Anfang (die Gebäude rucken jetzt bei „alles weg“), drei Sekunden leere Buchseite (das Flugzeug landet darauf), Fluggast und Zettel zu nah am Rand, harter Tonschluss.
- Einstellungsweise gerechnet und zusammengesetzt, `short.mjs render flughafen` lief noch nicht am Stück.

## Offen
1. **Stimme:** nicht erzeugt, Rechte an der Vorlage ungeklärt. Zeiten sind geschätzt, danach neu rechnen und ansehen.
2. **Hören:** Musik und Geräusche sind nur gemessen, von niemandem angehört.
3. **Sichtprüfung der Quellen durch einen Menschen** und Test auf dem Handy.

## Schwächen aus meiner Sicht
- Der Buchteil dauert 20 Sekunden und ist der trockenste Abschnitt.
- Quellenzeilen und die zweite Zeile auf der Buchseite sind am Handy klein.
- Alle Zahlen stammen von Fraport selbst. Für eigene Geschäftszahlen üblich, eine unabhängige Quelle gibt es nicht.
- Beide Shorts dieser Woche nutzen dieselbe Raumtechnik mit Tuschelinie. Welt, Farben und Ton sind verschieden, beim dritten sollte auch die Technik wechseln.

## Nachtrag 30.12.2026: Fassung mit Stimme
- Auf Armans Anweisung vom 30.12.2026 mit der bisherigen Kanalstimme eingesprochen (`stimme.py`, 3 bis 5 Takes je Abschnitt). **Die Rechte an der Vorlage sind weiter offen, die Veröffentlichungssperre bleibt unverändert.** Die Stimmdatei liegt nur auf der SSD, nicht im Git.
- Die Stimme sprach etwa ein Viertel schneller als geschätzt. Sie wurde nicht gebremst; `../pausen.py` setzt Ruhe dort, wo das Bild Zeit braucht (`_stimme/pausen.json`).
- Film jetzt 62,1 s, −16 LUFS, Stimme 15 dB über der Musik. Der letzte Abschnitt (0:55 bis 1:00) wurde automatisch zur Hörprüfung markiert.
- Endmischung per Spracherkennung gegen das Skript gelesen: Text vollständig verständlich. **Von keinem Menschen angehört.**
- Die Fassung ohne Stimme liegt weiter auf der SSD.
- Musik neu gerechnet: `klang.py public/reels/flughafen 62.1 52.5 54.9`
