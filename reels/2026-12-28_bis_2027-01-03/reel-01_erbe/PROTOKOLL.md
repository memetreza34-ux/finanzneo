# Protokoll · Short „Das Erbe, das keiner will“ (Phase 21, Film 1 von 5)

Stand 30.12.2026. **Testfassung ohne Stimme.** Nicht veröffentlichen.

Arman am 30.12.2026 zur Testfassung: „Passt so“. Das gilt für Bild, Titelbild und Texte in dieser Fassung. Es ersetzt weder die Sichtprüfung der Quellen noch die Hörprüfung oder die Stimmrechte.

## Ergebnis
- Film: `export/NOCH-NICHT-FREI_erbe.mp4`, 71,3 s, 1080×1920, 30 Bilder/s, −16,1 LUFS (nur auf der SSD, nicht im Git)
- Titelbild `export/cover.png`, Titel `export/titel.txt`, Beschreibung `export/caption.txt`, Belege `quellen.md`

## Regie
Karls Wohnung rollt als Umzugsgut von Tür zu Tür, die Schulden hängen als rotes Band daran, der Fisch ist der stille Zeuge. Verwandte sind nur Augen im Türspalt. Wer ablehnt, dessen Tür verschwindet unter neuer Tapete („als hätte sie nicht gelebt“), die Fußmatte bleibt liegen. Nur das Land hat keine Tür. Erstes und letztes Bild zeigen dieselbe Nähe zum Fisch.

| Zeit | Bild | Einstellung |
|---|---|---|
| 0–9 s | Fisch, Wohnung, Schuldenband | nah, Rückfahrt |
| 9–27 s | Tochter: Schild klappt um, sechs Wochen, NEIN, Tapete | Fahrt, nah, weit |
| 27–33 s | Enkel, Bruder, Nichte, immer schneller | tief, von oben, frontal |
| 33–38 s | Licht aus, Taschenlampe findet niemanden | in die Tiefe, ohne Musik |
| 38–49 s | „Das Land“, Öffnung ohne Tür, § 1942 Abs. 2 | hinter dem Aquarium, dann frontal |
| 49–55 s | genau 1.080 Wagen (12 × 90) | Kranfahrt |
| 55–67 s | Tresor fällt zu, Scheine decken das Band, der Rest reißt ab | frontal, Aufsicht, Gegenansicht |
| 67–71 s | Fisch mit Inventaraufkleber | nah |

## Zeit
- Arbeit: 15:47 bis etwa 16:26 und 19:00 bis etwa 19:20, zusammen rund 60 Minuten. Dazwischen war das Arbeitslaufwerk nicht eingehängt.
- Rechnen des ganzen Films: 452 s, während ein anderes Projekt den Rechner auslastete. Danach rund 20 Bilder/s, fünf korrigierte Einstellungen in 112 s. Hochgerechnet knapp 3 Minuten für den ganzen Film bei freiem Rechner.
- Kosten: keine. Keine Downloads, keine neuen Pakete, keine KI-Bilder.

## Probleme und Lösungen
- Browserstart brach unter fremder Last ab. Der Film wurde deshalb einstellungsweise gerechnet und danach zusammengesetzt, mit derselben Lautheitsrechnung wie `short.mjs render`. Der übliche Befehl `short.mjs render erbe` ist für diesen Film noch nicht am Stück durchgelaufen.
- Augen und Schilder waren anfangs verdeckt, Gläubiger fehlten, die vorderste Wohnung in der Halle war zu grob, die Leuchtröhre blitzte zu hart. Behoben.
- 25 eigene Klänge brauchten Einträge unter „Medienrechte“.

## Offen
1. **Stimme:** nicht erzeugt, Rechte an der Vorlage ungeklärt.
2. **Zeiten:** aus der Wortlänge geschätzt. Mit echter Aufnahme ersetzt `short.mjs stimme` die `timing.json`, die meisten Bildmomente rücken mit. Danach `STIMME = true` in `ton.tsx` und alles neu ansehen.
3. **Hören:** Musik und Geräusche sind nur gemessen, von niemandem angehört.
4. **Sichtprüfung der Quellen durch einen Menschen** fehlt, ebenso der Test auf dem Handy.
5. **Medienquellen:** Die 1.080 Fälle stützen sich auf dpa/Stuttgarter Zeitung, das BGH-Urteil auf Fachberichte, nicht auf den Volltext.

## Schwächen aus meiner Sicht
- Bis Sekunde 33 bleibt der Film im selben grünen Flur. Das trägt die Geschichte, ist aber die Stelle, an der Zuschauer abspringen könnten.
- Die Einstellung mit dem NEIN-Zettel (rund 19 bis 22 s) steht verhältnismäßig ruhig.
- Quellenzeilen sind klein. Lesbar in Originalgröße, auf dem Handy zu prüfen.
- Der Fisch trägt den Humor allein. Ob das genügt, entscheidet erst die Fassung mit Stimme.

## Nachtrag 30.12.2026: Fassung mit Stimme
- Auf Armans Anweisung vom 30.12.2026 mit der bisherigen Kanalstimme eingesprochen (`stimme.py`, 3 bis 5 Takes je Abschnitt). **Die Rechte an der Vorlage sind weiter offen, die Veröffentlichungssperre bleibt unverändert.** Die Stimmdatei liegt nur auf der SSD, nicht im Git.
- Die Stimme sprach etwa ein Viertel schneller als geschätzt. Sie wurde nicht gebremst; `../pausen.py` setzt Ruhe dort, wo das Bild Zeit braucht (`_stimme/pausen.json`).
- Film jetzt 60,1 s, −16 LUFS, Stimme 17 dB über der Musik. Messwert außerhalb des Ziels: 75 % der Sätze enden mit gleichem Fall (Ziel höchstens 65 %), Betonung also etwas gleichförmig. Armans Freigabe („Passt so“) galt der Fassung ohne Stimme.
- Endmischung per Spracherkennung gegen das Skript gelesen: Text vollständig verständlich. **Von keinem Menschen angehört.**
- Die Fassung ohne Stimme liegt weiter auf der SSD.
- Musik neu gerechnet: `klang.py public/reels/erbe 60.1 28.35 33.65`
