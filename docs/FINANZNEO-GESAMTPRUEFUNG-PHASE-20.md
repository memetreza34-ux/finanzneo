# FinanzNeo: Gesamtprüfung und Plan für die Testproduktion (Phase 20)

> **NACHSCHLAGEWERK.** Analyse oder Zwischenstand, keine Regel. Was gilt: `PRODUKTION.md`.

Stand 30.12.2026. Kein Video, keine Stimme, keine Credits. Der Ablauf wurde in einer Wegwerf-Kopie des Repos durchgespielt, mit Platzhalter-Ton und einem einzelnen Testbild.

## Ergebnis

**Technisch bereit, rechtlich nicht.** Die Testproduktion kann bis zum fertigen, gesperrten Film laufen. Veröffentlichen geht erst, wenn die Rechte der Stimmvorlage belegt sind.

| Vor Phase 21 nötig | Wer | Blockiert |
|---|---|---|
| Freigabe der Testproduktion | Arman | den Start |
| Produkt und Kontoart der alten Google-Stimme bestätigen, dann schriftliche Auskunft | Arman | nur die Veröffentlichung |
| Auf dem richtigen Stand arbeiten (siehe unten) | Agent | den Start, wenn übersehen |

## 1 Sind alle Verbesserungen erreichbar?

**Wichtigster Fund: nicht im bisherigen Produktionsordner.** `FinanzNeo-Claud` steht auf dem Branch `shorts/2026-12-21-woche`. Ihm fehlen alle rund 80 Commits der Qualitätsoffensive. Dort liegen außerdem uncommittete Änderungen an sechs Dateien, darunter vier geschützte, und ein fertiges Langvideo. Wer dort produziert, arbeitet mit dem alten System. **Vorschlag:** Phase 21 auf einem neuen Branch ab `improvement/finanzneo-quality-v4`, im Ordner `worktrees/quality-v4`. Die Zusammenführung danach als eigener Schritt.

| Verbesserung | Weg im Ablauf | Ergebnis |
|---|---|---|
| Thema, Vorrat, Doppelungen | `short.mjs neu --idee` | läuft, übernimmt Belege |
| Fakten, Storytelling, Hooks, Skript | `short.mjs skript`, Anleitung | läuft. Bei leerem Skript stürzte der Prüfer ab, **behoben** |
| V2-Zeichnung, Figuren, Daten, Kamera | freies Gerüst aus `bau`, `docs/V2-WERKZEUGE.md` | läuft |
| Raumtechnik aus 17B | stand in keiner Anleitung | **ergänzt**, Testbild im echten Gerüst gelungen |
| Musik, Klangverlauf | Musikwerkzeug und richtiger Aufruf fehlten in der Anleitung | **ergänzt**, Aufruf getestet |
| Archivsuche | stand nur in der Qualitätskontrolle | **verlinkt** |
| Titel, Vorschaubild | `schaufenster.mjs` | verlinkt |
| Abwechslung | läuft bei `stimme`, `bau` und `pruefen` mit | läuft |
| Schlussprüfung | `render`, `pruefen` für beide Formate | läuft. Das Register nannte beim Langvideo noch den alten Weg, **behoben** |

**Weiter Handarbeit:** Langvideos haben keinen Befehl zum Anlegen. Ordner, `quellen.md` und Eintrag in `YouTubeCompositions.tsx` stehen als Schritte in `docs/LANGVIDEO-STIL.md`. Für zwei Videos lohnt kein neues Werkzeug.

**Nicht getestet:** echte Stimme, ganzer Film, Raumtechnik in voller Länge.

## 2 Hörprüfung

Werte von 0,80 bis unter 0,92 sperren jetzt bei Shorts und Langvideos, bis ein Mensch die genannte Stelle gehört hat. Vorher war es beim Short ein harter Fehler und beim Langvideo nur ein Hinweis. Regeln: `docs/QUALITAETSKONTROLLE.md`.

Betroffen sind auch fertige Filme: Inflation (0,853), Bargeld (0,853), Zinseszins (0,805), Widerruf (0,812), Pfand (0,917) und das Langvideo „Änderungen 2027“ (0,871). Nichts davon wurde geändert.

## 3 Stimmvorlage

Sehr wahrscheinlich Google Vids, „AI Voiceover“, als MP4 exportiert. In den offiziellen Bedingungen steht keine ausdrückliche Erlaubnis für die Nachbildung, eine Klausel spricht eher dagegen. Status bleibt **offen**, Stimme unverändert. Quellen und Wege zur Klärung: `youtube/_kanal/stimme/README.md`.

## 4 Drei Shorts

Texte liegen in `docs/phase-21/` und bestehen Skript- und Faktenprüfung. Beginn: `short.mjs neu "Titel" --slug … --idee T16`, dann den Text nach `_stimme/1-script/script.txt` kopieren. Die Bildideen sind Vorschläge, keine Vorgabe.

| | T16 Erbe | T06 Flughafen | T12 Kredit |
|---|---|---|---|
| **Titel** | Dieses Erbe will keiner. Einer muss es nehmen | Was, wenn am Flughafen nur noch geflogen wird? | Auf welchem Konto fehlt dein Kredit? |
| **Erzählform** | Kettenreaktion mit trockenem Humor | Versuch, einmal vorwärts, einmal rückwärts | Rätsel mit Suche |
| **Welt** | warmes Familienfoto, Figuren, am Ende ein Amt | aufgeschnittener Flughafen am Abend, keine Hauptfigur | dunkler Raum mit Sparbüchern, dann ein leeres Blatt |
| **Träger** | Schlüsselbund mit rotem Schuldenband | herausgehobene Gebäude, sichtbare Kasse | zwei gleiche Zeilen, die entstehen und vergehen |
| **Bewegung** | ruhig, das Band wird länger | große Teile, Fahrt durch den Schnitt | fast still, nur Licht und Stift |
| **Ton** | Aquariumpumpe, Stempel, wenig Musik | Abendstimmung, dann Stille im leeren Laden | keine Musik bis zur Auflösung |
| **Titelbild** | Schlüssel mit rotem Band vor leerem Stuhl | Flugzeug über einer Lücke, wo der Laden war | zwei gleiche Zeilen, eine Lupe |
| **Länge** | 143 Wörter, rund 49 s | 156 Wörter, rund 53 s | 169 Wörter, rund 58 s |
| **Grenze** | Frist ab Kenntnis, bei Auslandsbezug sechs Monate: klein ins Bild. Kein Rechtsrat | nur Fraport 2025, „bereinigt“ ins Bild. Rechnung, keine Vorhersage | Betrag als Beispiel kennzeichnen. Nie „aus dem Nichts“ |
| **Neu geklärt** | Haftung nur mit dem Nachlass, Bundesgerichtshof 2018 | 290,6 von 933,7 Mio. € sind 31 % | – |

T16 hat bereits eine Bildfolge aus Phase 08, T06 eine Zeichnung aus Phase 17B. Beides ist Ausgangspunkt, nicht Vorlage.

## 5 Zwei Langvideos

Aufbau, Einstieg im Wortlaut und Schluss stehen in `docs/FINANZNEO-LONGFORM-PHASE-16.md`, die Titelbilder in `docs/FINANZNEO-TITELBILD-PHASE-17.md`. **Der ganze Sprechtext ist noch nicht geschrieben.** Das ist der erste Schritt in Phase 21, Freigabe des Textes vor der Stimme.

| | T31 SAP | T32 FlowTex |
|---|---|---|
| **Titel** | SAP verliert 37 Milliarden an einem Tag. Wer hat das Geld? | Über 3.000 Maschinen, die es nie gab: Der Fall FlowTex |
| **Titelbild** | 16 von 1.168 Punkten leuchten | eine Hand tauscht das Nummernschild |
| **Form** | Rätsel, ein Tag unter der Lupe, ruhige Zahlenflächen | Rekonstruktion über vierzehn Jahre, Orte und Gegenstände |
| **Raumtechnik** | keine, Diagramme bleiben flach | nur die Fahrt in die Halle |
| **Länge** | rund 7 Minuten, 1.100 Wörter | rund 9 Minuten, 1.450 Wörter |
| **Neu geklärt** | 25 % Cloud-Wachstum aus der SAP-Mitteilung. Tür „Kredit auf Aktien“ mit aktueller Quelle belegt | – |
| **Noch offen** | Kurse und Handelsvolumen nur über Yahoo, mit der Börse abgleichen. 26 % Erwartung nur aus Medien. „Währungsbereinigt“ muss ins Bild | Schaden und Strafmaß widersprechen sich je nach Quelle (elf bis zwölf Jahre). Beides bleibt draußen, bis das Strafurteil vorliegt. Der Aufbau braucht es nicht |
| **Vorsicht** | keine Anlageberatung, kein Urteil über die Aktie | kein Name im Mittelpunkt, keine ähnliche Figur, nachgestellte Szenen kennzeichnen |
| **Aufwand** | mittel | hoch |

## 6 Vorschlag für den Ablauf in Phase 21

1. **T16 zuerst, allein und vollständig.** Er zeigt am schnellsten, ob Skript, Bild, Ton und Prüfung zusammenpassen.
2. Arman und ChatGPT sehen den gesperrten Film. Erst danach T06 und T12.
3. Dann T31, zuletzt T32. Beim Langvideo zuerst Text, dann Stimme, dann Bild.
4. Stimme und Film nacheinander, nie gleichzeitig. Sonst wird der Arbeitsspeicher knapp.

**Grenzen dieser Prüfung:** Ob die Videos packen und angenehm klingen, weiß vor der Testproduktion niemand. Die Prüfer finden Widersprüche, keine schwachen Ideen.
