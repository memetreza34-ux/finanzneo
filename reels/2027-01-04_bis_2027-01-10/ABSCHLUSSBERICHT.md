# Phase 21: Sieben Shorts, Woche 04.–10.01.2027

Stand 31.12.2026. Texte von Arman freigegeben. **Fassung ohne Stimme**, weil die Rechte an der Stimmvorlage offen sind (`config/kanal-tonrechte.json`). Nichts veröffentlicht, nichts nach `main` gebracht.

Die Filme tragen den Namen `NOCH-NICHT-FREI_<slug>.mp4`. Das setzt die Endprüfung so, solange Stimme und menschliche Sichtprüfung fehlen.

## Die sieben Filme

| Nr. | Titel | Ordner | Länge | Ton |
|---|---|---|---|---|
| 1 | Warum VW 2008 kurz die wertvollste Firma der Welt war | `reel-01_vw-aktie-2008` | 80,9 s | −16 LUFS, Spitze −1,4 dB |
| 2 | Weniger Geld durch eine Gehaltserhöhung? Fast nie | `reel-02_gehaltserhoehung` | 78,2 s | −16 LUFS, Spitze −1,4 dB |
| 3 | 6 Richtige im Lotto und trotzdem kein Millionär | `reel-03_lotto-teilen` | 64,5 s | −16 LUFS, Spitze −1,1 dB |
| 4 | Kredit im Pfandhaus: Warum niemand nach deinem Gehalt fragt | `reel-04_pfandhaus` | 84,7 s | −16 LUFS, Spitze −1,5 dB |
| 5 | 20 Milliarden Dollar für eine einzige Einstellung | `reel-05_google-apple` | 79,2 s | −16 LUFS, Spitze −1,0 dB |
| 6 | Geldscheine verbrannt? Wirf die Asche nicht weg | `reel-06_geld-verbrannt` | 77,2 s | −16 LUFS, Spitze −1,4 dB |
| 7 | Wo ist dein Rentenbeitrag gerade? | `reel-07_rentenbeitrag` | 76,5 s | −16 LUFS, Spitze −1,0 dB |

Alle: 1080 × 1920, 30 Bilder je Sekunde, keine schwarzen Bilder.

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

## An den fertigen Filmen gefunden und behoben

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

1. **Stimme:** nicht erzeugt. Alle Zeiten sind geschätzt. Mit Stimme verschieben sich Schnitte und Klänge, die Filme müssen neu gerechnet und angesehen werden.
2. **Hören:** Der Ton ist nur gemessen. Kein Mensch hat Musik und Geräusche angehört.
3. **Sichtprüfung der Quellen:** Die muss ein Mensch am fertigen Film machen (`docs/FAKTEN.md`). Ich habe sie nicht eingetragen.
4. **Redaktionsprotokoll:** `redaktion.md` fehlt in allen sieben Ordnern. Die Freigabe der Texte trägt nur ein Mensch ein.
5. **Handytest** der kleinen Quellenzeilen.

## Schwächen aus meiner Sicht

- Ohne Stimme trägt der Untertitel allein, einzelne Wörter stehen dadurch lange still.
- Quellenzeilen sind auf dem Handy klein.
- VW, Pfandhaus und Google liegen um 80 Sekunden. Die Texte sind freigegeben und wurden nicht gestreckt, mit Stimme werden sie wahrscheinlich kürzer (beim Flughafen war es rund ein Siebtel).
- Bei Gehalt steht das Haus lange im Mittelpunkt. Das hilft beim Verstehen, ist aber der ruhigste Film.

## Prüfungen

- Endprüfung an allen sieben fertigen MP4s gelaufen. Offen sind nur die Punkte zu Stimme und menschlicher Sichtprüfung.
- Bei vier Filmen erkannte die Schriftprüfung zuerst kein Wort, weil der Rechner belegt war. Ohne Last wiederholt.
- Dass jedes Bild gut aussieht, habe ich an Standbildern alle zwei Sekunden geprüft, nicht im laufenden Film. Bewegungen sieht nur ein Mensch richtig.

## Technik

Neu rechnen: `node scripts/kanal/short.mjs render <slug>`. Klänge neu erzeugen: `python klang.py <1–7> public/reels`. Stimme einsetzen: in `ton.tsx` `mit` setzen, erst nach geklärten Rechten.
