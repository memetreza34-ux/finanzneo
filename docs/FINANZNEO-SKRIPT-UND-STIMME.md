# FinanzNeo-Shorts: Skript und Stimme (ab 25.11.2026)

**Stand:** Stimme freigegeben von Arman am 25.11.2026 per Hörprobe („Nr. 2, normal“), also Kanalstimme in normaler Lage mit der neuen Führung. Die tiefere (−1 Halbton) und die hellere Fassung sind verworfen. Der Skript-Teil ist Arbeitsstandard und wird am nächsten Short erprobt.

Auftrag Arman: „allgemein diese zwei Bereiche verbessern, damit wir in Zukunft besser werden.“ Gilt für neue Shorts, alte werden nicht umgebaut. Der Bild-Stil steht in `FINANZNEO-SHORTS-STIL.md`.

## Was bisher schwach war (gemessen)

| | Girokonto (freigegeben) | Tanken | Folge |
|---|---|---|---|
| Skript-Prüfer | 87 % | 67 % | Tanken spricht den Zuschauer kaum an, hat wenig Wendungen und ein Fachwort („Marge“) |
| Sätze mit gleichem Melodiebogen (hoch rein, unten raus) | 79 % | 95 % | klingt vorgelesen, „Leier“ |
| Streuung der Pausen | 0,21 s | 0,17 s | gleichmäßiger Takt statt Rhythmus |
| Klarheit 2–5 kHz (Referenzstimme: −14,4 dB) | −15,8 dB | −16,8 dB | dumpfer als die eigene Referenz |

**Gleicher Text, alte gegen neue Führung** (Testtext Tanken, 25.11.2026): gleicher Melodiebogen 89 % → 66 %, Pausen-Streuung 0,07 → 0,21 s, Klarheit −15,3 → −13,0 dB, Zeitdehnung 1,21 → 1,02. Das Ziel von 65 % beim Melodiebogen ist damit knapp verfehlt.

Ursache der Leier: Jeder Satz wurde einzeln erzeugt. Die Stimme begann jedes Mal neu.

# Teil 1: Skript

## Vor dem Schreiben: drei Sätze
1. **Was verliert oder gewinnt der Zuschauer?** In Euro, Zeit oder Ärger. Ohne Antwort: anderes Thema.
2. **Was glaubt er, das nicht stimmt?** Das ist die Wendung.
3. **Was macht er danach anders?** Das ist der Nutzen.

## Bauplan (110–170 Wörter, 35–55 s)

| Teil | Aufgabe | Beispiel Tanken |
|---|---|---|
| 1 Einsatz (0–3 s) | Was auf dem Spiel steht, sofort, mit „du“ | „Sieben Euro. So viel kostet es dich, wenn du eine Viertelstunde zu spät tankst.“ |
| 2 Rätsel | Etwas passt nicht zusammen | „Gleiche Tankstelle, gleicher Sprit. Nur die Uhr zeigt: nach zwölf.“ |
| 3 Kanalsatz | immer gleich | „Aber was hat es damit auf sich?“ |
| 4 Vorher und Regel | kurz, in Alltagssprache, mit Beleg | „Früher haben Tankstellen ständig am Preis gedreht.“ |
| 5 Menschensatz | die Logik dahinter in einem Satz, den jeder nickt | „Wer bloß eine einzige Chance am Tag hat, der nutzt sie auch.“ |
| 6 Zahl | eine Zahl, sofort auf sein Geld umgerechnet | „Bei fünfzig Litern sind das deine sieben Euro.“ |
| 7 Gegenprobe | fair bleiben, trotzdem mit Biss | „… blieben fünf bis sechs Cent mehr hängen. Nur nicht bei dir.“ |
| 8 Handlung | höchstens drei kurze Schritte, zum Merken | „Vor zwölf: tanken. Nach zwölf: weiterfahren. Ab achtzehn Uhr: geht wieder.“ |
| 9 Schleife | letzter Satz führt in den ersten | „Dann weißt du ja, was das kostet.“ → „Sieben Euro.“ |

## Zehn Hook-Muster (fünf schreiben, den stärksten nehmen)
1. **Preisschild:** „Vierzig Euro im Jahr. Für einen Knopf, den du nie gedrückt hast.“
2. **Gleich und doch anders:** „Zwei Nachbarn, gleiches Gehalt. Einer bekommt tausend Euro mehr zurück.“
3. **Falsche Sicherheit:** „Du denkst, dein Geld ist sicher. Stimmt. Nur nicht vor dem hier.“
4. **Gegner mit Absicht:** „Dein Supermarkt will nicht, dass du nach unten schaust.“
5. **Uhr läuft:** „Bis zum einunddreißigsten Dezember kannst du das holen. Danach ist es weg.“
6. **Dumme Frage, gute Antwort:** „Warum kostet Geld abheben Geld?“
7. **Widerspruch:** „Die Bank verschenkt ein Konto. Und verdient daran.“
8. **Ertappt:** „Du hast gerade ein Abo, das du vergessen hast.“
9. **Verkehrte Welt:** „Je mehr du tankst, desto mehr sparst du? Falsche Säule.“
10. **Kleine Ursache:** „Ein Häkchen. Dreißig Euro im Monat.“

Beispielzahlen sind Platzhalter. Jede echte Zahl braucht eine Quelle in `quellen.md`.

## Regeln für Sätze
- **Ein Gedanke pro Satz, eine Zahl pro Satz.** Längster Satz 17 Wörter.
- **Rhythmus:** lang, kurz, sehr kurz. Mindestens vier Sätze mit höchstens vier Wörtern.
- **„Aber“ und „deshalb“ statt „und dann“.** Mindestens vier Wendungen.
- **Du** etwa alle 28 Wörter. Nie „man“, nie „Verbraucher“.
- **Verben statt Hauptwörter:** „Der Preis springt“ statt „Es erfolgt eine Preisanhebung“.
- **Kein Fachwort.** Marge → „was hängen bleibt“. Aufschlag nur, wenn er vorher gezeigt wurde.
- **Ein Vergleich aus dem Alltag**, der auch das Bild liefert (schmilzt wie Eis → Eisblock).
- **Ein trockener Nebensatz mit Humor** pro Short, nie auf Kosten des Zuschauers.
- **Ehrlich bleiben:** Durchschnitt heißt „im Schnitt“. Zeitraum und Einschränkung gehören in Wort oder Bild. Lieber „Viertelstunde“ mit Beleg als „eine Minute“ ohne.

## Ablauf
1. Drei Sätze, fünf Hooks, Bauplan → `1-script/script.txt`
2. `python3 scripts/kanal/skript_pruefen.py <script.txt>`: frei ab 85 % und ohne ✗ bei MUSS
3. Jede Aussage mit Quelle in `quellen.md`
4. Erst dann Stimme. Ein gutes Skript ist billiger als zehn Renderläufe.

Der Prüfer sieht nur Handwerk. Ein langweiliges Thema kann 100 % haben.

# Teil 2: Stimme

Die Kanalstimme bleibt dieselbe (`youtube/_kanal/stimme/`), **normale Lage um 118 Hz, keine Tonhöhen-Verschiebung**. Geändert sind die **Führung** und der **Klang**. Langvideos laufen unverändert mit `youtube:stimme`.

**Seit 29.11.2026 „flüssig“** (Armans Hörprobe A/B: „B als Standard“). Vorher schnitt das Werkzeug jede eigene Pause der Stimme auf genau 0,2 s, mit harten 6-ms-Schnitten und digitaler Stille dazwischen. Das klang gehackt und gleich getaktet. Jetzt werden lange Pausen nur gestaucht (0,3 s → 0,27 s, 0,5 s → 0,38 s, höchstens 0,42 s), Übergänge sind weich (25 ms) und Pausen sind mit leisem Raumklang gefüllt. Die alte Führung gibt es nur noch mit `--hart`.

**Nachbesserung am selben Tag** (Arman: „die Stimme hängt irgendwie“). Gemessen: Die KI-Stimme stockt manchmal mitten im Satz („Online … schickst“, 0,27 s). Jetzt gilt: Pausen mitten im Satz (ohne Satzzeichen davor) werden auf 0,05 s gekürzt, Satzpausen höchstens 0,36 s, `|` wird ignoriert. Bei der Take-Auswahl kostet jeder Stocker Punkte, Abschnitte mit Stocker bekommen Nachlege-Takes. Empfehlung: `--takes 5`.

## Regie im Skript
| Zeichen | Wirkung |
|---|---|
| Leerzeile | neuer Sinnabschnitt: eigener Atem, 0,38 s Pause |
| Zeilenumbruch | neuer Bildtakt, keine Pause |
| `\|` | **wird seit 29.11.2026 ignoriert**: Pausen mitten im Satz klangen nach Stocken. Nicht mehr schreiben |
| `\|\|` | Pause vor der Pointe (0,6 s), höchstens viermal pro Short |

Ein Abschnitt hat 2–4 Sätze. **Nie einen einzelnen Satz zum Abschnitt machen**, außer dem Kanalsatz. Fragen und Antworten gehören in denselben Abschnitt, sonst fehlt die Spannung dazwischen.

## Werkzeug
```bash
HF_HOME=~/finanzneo-tts/hf HF_HUB_OFFLINE=1 ~/finanzneo-tts/.venv/bin/python scripts/kanal/stimme.py <reel>/_stimme --takes 3
```
Spricht jeden Abschnitt am Stück in drei Takes, prüft den Text mit Whisper, wählt nach Messwerten (Text, Melodie, Tempo, gleiche Stimmlage um 118 Hz), legt bei schwachen Abschnitten selbst zwei Takes nach, setzt die Regie-Pausen, staucht die eigenen Pausen der Stimme (statt sie gleichzumachen), füllt Pausen mit Raumklang, bringt das Ganze mit einem einzigen Faktor (höchstens 1,16) auf 185 Wörter/Min, legt die Klangkette darüber und schreibt `voiceover.wav` und `timing.json`. Es ersetzt die alten Einzelschritte (stimme, atempo, Whisper, zeiten, pausen). Einen Take von Hand wählen: `--take 3:1`. Alte, harte Führung: `--hart`.

## Messen
```bash
~/finanzneo-tts/.venv/bin/python scripts/kanal/stimme_messen.py <voiceover.wav> <timing.json>
```

| Wert | Ziel |
|---|---|
| gleicher Fall-Bogen | unter 65 % der Sätze |
| Umfang | 12–18 Halbtöne |
| Streuung der Satzenden | über 2 Halbtöne |
| Pausen-Streuung | über 0,15 s (flüssig liegt bei 0,16) |
| Klarheit 2–5 kHz | −15 bis −10 dB |
| Wärme 80–250 Hz | −7 bis −3,5 dB |

Die Ziele sind aus der Referenzstimme und dem freigegebenen Short abgeleitet. Das letzte Wort hat das Ohr: einmal ganz anhören, bevor gerendert wird.

## Klang
- **Stimme (seit 29.11.2026 weicher):** Rumpeln weg (70 Hz), 220 Hz −1,5 dB, 3 kHz +1,8 dB, Höhen +0,8 dB, De-Esser, Kompressor 2:1 mit langsamem Ansprechen (18 ms / 220 ms), −16 LUFS / −1,5 dBTP. Die alte, härtere Kette (3,2 kHz +3,2 dB, Kompressor 2,4:1) nur mit `--hart`.
- **Musik weicht aus:** `musikPegel()` aus `src/shorts/ton.ts`: 0,045 unter Sprache, 0,13 in Pausen und am Ende. Bisher lief sie überall gleich laut mit 0,07.
- **Geräusche:** nur auf Bild-Ereignisse. Tick 0,16–0,22 · Pop/Whoosh 0,22–0,30 · Ding 0,30–0,40 · Stempel 0,45–0,50. Vor einer Pointe 0,3 s lang gar kein Geräusch.
