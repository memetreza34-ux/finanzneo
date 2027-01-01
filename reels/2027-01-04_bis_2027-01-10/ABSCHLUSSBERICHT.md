# Phase 21: Sieben Shorts, Woche 04.–10.01.2027

Stand 01.01.2027. Texte von Arman freigegeben. **Fassung mit der bisherigen Kanalstimme**, eingesetzt auf Armans Anweisung vom 31.12.2026. Die Rechte an der Stimmvorlage sind weiter offen (`config/kanal-tonrechte.json`), deshalb bleibt die Veröffentlichung gesperrt. Nichts veröffentlicht, nichts nach `main` gebracht.

Die Filme tragen den Namen `NOCH-NICHT-FREI_<slug>.mp4`. Das setzt die Endprüfung so, solange die menschliche Sichtprüfung fehlt.

## Die sieben Filme

| Nr. | Titel | Ordner | Länge | Ton |
|---|---|---|---|---|
| 1 | Warum VW 2008 kurz die wertvollste Firma der Welt war | `reel-01_vw-aktie-2008` | 80,5 s | −15,9 LUFS, Spitze −2,5 dB |
| 2 | Weniger Geld durch eine Gehaltserhöhung? Fast nie | `reel-02_gehaltserhoehung` | 76,0 s | −16 LUFS, Spitze −3,3 dB |
| 3 | 6 Richtige im Lotto und trotzdem kein Millionär | `reel-03_lotto-teilen` | 63,7 s | −16 LUFS, Spitze −3,3 dB |
| 4 | Kredit im Pfandhaus: Warum niemand nach deinem Gehalt fragt | `reel-04_pfandhaus` | 75,5 s | −16 LUFS, Spitze −3,4 dB |
| 5 | 20 Milliarden Dollar für eine einzige Einstellung | `reel-05_google-apple` | 78,4 s | −16 LUFS, Spitze −3,0 dB |
| 6 | Geldscheine verbrannt? Wirf die Asche nicht weg | `reel-06_geld-verbrannt` | 72,2 s | −16 LUFS, Spitze −2,6 dB |
| 7 | Wo ist dein Rentenbeitrag gerade? | `reel-07_rentenbeitrag` | 68,7 s | −16 LUFS, Spitze −3,4 dB |

Alle: 1080 × 1920, 30 Bilder je Sekunde, keine schwarzen Bilder. Stimme und Bild ohne Versatz, Stimme 17 bis 23 dB über der Musik.

Je Ordner unter `reels/2027-01-04_bis_2027-01-10/`: Film und Titelbild in `export/`, dazu `titel.txt` und `caption.txt` zum Kopieren, Belege in `quellen.md`.

## Was jeden Film eigen macht

| Film | Ort und Bildidee | Technik | Musik |
|---|---|---|---|
| VW | Parkplatz vor Bürotürmen. Eine Hebebühne ist der Kurs, 100 Autos sind 100 Prozent der Aktien | 3D, damit man durch die Reihen fahren und die fehlenden 13 Autos zählen kann | Nachtfahrt, Analogbass, d-Moll |
| Gehalt | Ein Haus im Querschnitt ist das Einkommen, die Grenze eine Linie quer durchs Bild | 2D | gezupfte Saiten und Marimba, C-Dur |
| Lotto | Wohnstube 1988, Wohnblock mit 222 hellen Fenstern, Glücksrad aus Stücken | 2D | Heimorgel-Bossa, G-Dur |
| Pfandhaus | Volle Regale, Uhr unter der Lampe, Konto und Lohn unter Glasglocken | 2D | Walzer mit Akkordeon, a-Moll |
| Google | Riesenrohr voller Münzen über einem winzigen Schalter auf einem Handy | 3D, weil der Witz im Größenunterschied liegt | plinkender Technik-Puls, Es-Dur |
| Geldscheine | Küche nach kleinem Brand, Labor, am Ende dieselbe Küche am Morgen | 2D | Celesta, e-Moll, am Schluss G-Dur |
| Rente | Frühlingsstraße: Die Münze rollt am Sparschwein vorbei zur Nachbarin | 2D | Ukulele und Pfeifen, F-Dur |

Musik und Geräusche sind vollständig selbst gerechnet (`klang.py` im Wochenordner). Keine fremden Aufnahmen, keine KI-Bilder, keine Kosten.

## Mit der Stimme dazugekommen

- **Gegengelesen:** Alle sieben Texte von einem Testleser und einem Fachleser (KI-Leser, von Arman erlaubt). Keine schweren Funde. Vier Texte wurden danach geändert, jede Änderung hat Arman einzeln freigegeben: Pfandhaus (ein ganzes Jahr, Kosten der Versteigerung), Google (gilt in den USA), Geldscheine (nasse Scheine erst trocknen), Lotto (Superzahl „inzwischen“).
- **Zeiten:** Schnitte, Klänge, Musik und die Zeiten in `quellen.md` liegen auf den gemessenen Wortzeiten. Keine Szene ist kürzer als zwei Sekunden, nichts wurde gestreckt.
- **Aussprache:** Gegen die Spracherkennung geprüft. Zwei Aufnahmen getauscht, weil ein Wort falsch klang (Gehalt „da“ statt „dann“, Google „auf“ statt „oft“).
- **Geldscheine:** neue Szene mit trocknenden Scheinen an der Leine.
- **Gehalt:** In der Schlussfahrt lief der Kopf der Figur aus dem Bild. Behoben.
- **Google:** Das Schild „1 Tag“ zeigte nach dem Hochzählen 54,5 bis 54,7 statt 54,8 Mio. Dollar. Behoben.

## An der Fassung ohne Stimme gefunden und behoben

- **Gehalt:** Das Schild „Einkommensteuer“ lief aus dem Bild. Es steht jetzt fest über dem Schein.
- **Google:** Eine Überblendung ließ den Hammerschlag verschwimmen. Jetzt ein harter Schnitt.
- **Pfandhaus:** Das Landesgebäude war im dunklen Fuß schon sechs Sekunden zu früh zu sehen.
- **Lotto:** Eine Tonspitze lag bei −0,9 statt höchstens −1 dB. „Ab 18“ stand ohne Beleg in der Beschreibung.
- **VW:** Am Schluss stand „13 wollen, 1 ist da“. Das widersprach der eigenen Zählung im Film (fast sechs Autos frei). Jetzt „Viele Käufer, kaum Aktien“. Aus „fehlen rund 13 %“ wurde „müssen zurück“.
- **Bewegungskurven:** In Lotto, Pfandhaus und Geldscheine wurden einige Kurven ignoriert. Erst die Typprüfung nach dem Eintragen hat das gezeigt.

## Vergleich aller sieben

Geprüft mit `welt_woche.py` und Kontaktbögen aus den fertigen Filmen.

- Kein Ort, keine Tageszeit und keine Hauptfigur wiederholt sich auffällig.
- **Geändert:** Der Strahlenhintergrund kam in drei Filmen vor. Er bleibt nur bei Lotto, wo er zur Show gehört. Gehalt hat jetzt Abendlicht durch eine Jalousie, Geldscheine eine Denkblase.
- **Bewusst gelassen:** Der Richterhammer in Pfandhaus und Google meint Versteigerung und Urteil. Kalenderblätter zeigen in drei Filmen Zeit, sehen aber verschieden aus.
- **Gemeinsam und gewollt:** dunkler Fuß mit Untertitel, Quellenzeile und Logo.
- **Noch ähnlich:** Die Kreisöffnung ist in den meisten Filmen einer der Übergänge.

## Offen

1. **Stimmrechte:** ungeklärt. Bis dahin keine Veröffentlichung.
2. **Anhören:** Stimme, Musik und Geräusche sind nur gemessen. Kein Mensch hat sie angehört.
3. **Sichtprüfung der Quellen:** Die muss ein Mensch am fertigen Film machen (`docs/FAKTEN.md`). Ich habe sie nicht eingetragen.
4. **Google:** Die Berufung in den USA läuft. Kurz vor dem Veröffentlichen den Stand noch einmal prüfen.
5. **Handytest** der kleinen Quellenzeilen.

## Schwächen aus meiner Sicht

- Die Musik liegt deutlich unter der Stimme, bei Pfandhaus und Geldscheine am weitesten. Ob sie zu leise wirkt, entscheidet das Anhören.
- Die Messung nennt die Satzmelodie mancher Stellen gleichförmig.
- Quellenzeilen sind auf dem Handy klein.
- VW und Google liegen bei rund 80 Sekunden. Die Texte sind freigegeben und wurden nicht gestreckt.
- Bei Gehalt steht das Haus lange im Mittelpunkt. Das hilft beim Verstehen, ist aber der ruhigste Film.

## Prüfungen

- Endprüfung an allen sieben fertigen MP4s gelaufen. Offen ist nur die menschliche Sichtprüfung.
- Alle 425 Tests, Typprüfung, Lint und alle Validatoren grün.
- Bei vier Filmen der Fassung ohne Stimme erkannte die Schriftprüfung zuerst kein Wort, weil der Rechner belegt war. Ohne Last wiederholt.
- Dass jedes Bild gut aussieht, habe ich an Standbildern alle zwei Sekunden geprüft, nicht im laufenden Film. Bewegungen sieht nur ein Mensch richtig.

## Technik

Neu rechnen: `node scripts/kanal/short.mjs render <slug>`. Klänge neu erzeugen: `python klang.py <1–7> public/reels`. Die Stimme schaltet `mit` in `ton.tsx`. Stimmdateien und die Fassungen ohne Stimme liegen nur auf der SSD, nicht im Git.
