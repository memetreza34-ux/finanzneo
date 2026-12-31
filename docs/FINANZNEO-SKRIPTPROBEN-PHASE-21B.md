# Phase 21B: Skriptproben und Prüfung des Skriptsystems

> **NACHSCHLAGEWERK.** Prüfbericht und Textproben, keine Regel. Was gilt: `docs/FINANZNEO-SKRIPT-UND-STIMME.md`, Teil 1.

Stand: 31.12.2026. Auftrag: sieben interne Kurztexte und ein ganzes Langvideo-Skript, dazu fünf Prüffragen zum System aus Phase 21A. **Interne Proben, nicht zur Produktion freigegeben.** Kein Video, keine Stimme, keine Credits, kein bestehendes Skript geändert.

## Ergebnis

**Das System schreibt jetzt deutlich natürlicher, aber nicht von allein richtig.** Die ersten Fassungen bestanden den Prüfer ohne Muss-Punkt. Fremde Leser fanden trotzdem einen schweren Fachfehler, mehrere mittlere und ein Muster über fast alle Texte. Diese Prüfung gehört seitdem fest zum Ablauf.

## Wie geprüft wurde

Sieben Leser-Agenten in neuen Gesprächen, von Arman erlaubt. Keiner hat an den Texten geschrieben. Vier in der Rolle von Laien, zwei Fachprüfungen, ein Vergleich. Der Vergleich war nicht ganz blind: Projektnotizen standen im Kontext, und die älteren Texte nennen den Kanal.

| Runde | Wer | Wichtigster Fund | Folge |
|---|---|---|---|
| 1 | Laie (Kurztexte), Laie (Langvideo) | Widerspruch, Rechnung, Einschränkung, „also“ in fast jedem Text; im Langvideo widersprachen sich zwei Kapitel | alle acht neu geschrieben |
| 1 | Fachprüfung | Insolvenzgeld: Frist läuft auch ohne eröffnetes Verfahren (schwer); Neuwert, Smart Meter, Beispielkurs (mittel) | berichtigt |
| 1 | Vergleich mit vier älteren Texten | alle sieben neuen vor den vier älteren bei „natürlich“; bei „Interesse“ lag ein freigegebener Text vor zweien der neuen | Schlüsse geändert |
| 2 | neuer Laie | Einschränkungen gesammelt kurz vor Schluss (6 von 8) | verteilt oder gestrichen, Euro-Text neu |
| 2 | neue Fachprüfung | kein schwerer Fehler; sechs mittlere, darunter die ab 1.1.2027 gesenkte Stromsteuer | berichtigt |
| 3 | neuer Laie | Thema und Antwort in allen acht richtig nacherzählt; Noten 1 bis 3; Fristbeginn, eine Hörfalle, eine schiefe Rechnung | berichtigt |

Danach las ChatGPT alle acht Texte. Zwei Fachstellen und der Rechenweg beim Strom waren noch ungenau, drei Sätze klangen schief, und mehreren Einstiegen fehlte ein Grund, stehen zu bleiben. Folgen: Abschnitt „Abschlusskorrektur“.

## Die fünf Fragen

**1. Entstehen wieder Schablonen?** Ja, in der ersten Fassung. Es war kein Satz gleich, aber der Gedankengang. Der alte Wochenvergleich meldete nichts. Das Werkzeug misst jetzt drei Denkformen:

| | Proben, erste Fassung | Proben, Endfassung | Woche 21.12. (nicht gemocht) |
|---|---|---|---|
| Widerspruch am Anfang | 4 von 7 | 2 von 7 | 6 von 7 |
| Schluss mit „also“ | 5 von 7 | 1 von 7 | 7 von 7 |
| Frage am Anfang | 2 von 7 | 3 von 7 | 7 von 7 |

Eine Rest-Gewohnheit bleibt: Der dritte Leser hörte noch oft eine Frage, die der Text sich selbst stellt, und viele „meistens“ und „oft“.

**2. Wird zu stark vereinfacht?** Teilweise, und zwar bei Bedingungen, nicht beim Prinzip. Die Rechnungen und Zusammenhänge stimmten. Es fehlten zweite Fristbeginne, der Neuwert, der richtige Zählertyp.

**3. Funktionieren anspruchsvolle Wirtschaftsthemen?** Ja, mit Aufwand. Leitzins, Wechselkurs und negative Strompreise wurden richtig nacherzählt. Der Euro-Text brauchte dafür einen neuen Aufbau, und das Langvideo wird beim Steueranteil und beim Tarif zahlenlastig.

**4. Werden Fakten und Einschränkungen vollständig vermittelt?** Nicht durch den Prüfer allein. Er vergleicht den Text mit der Kernaussage. Fehlt die Bedingung schon dort, bleibt alles grün. Dafür gibt es jetzt die fachliche Prüfung. Was bewusst fehlt, steht unten.

**5. Kann es langfristig selbstständig gute Skripte liefern?** Mit dem neuen Ablauf voraussichtlich ja, dass Arman nur noch entscheidet statt korrigiert. Bewiesen ist es nicht: acht Texte, ein Tag, Leser-Agenten statt Zuschauer, gelesen statt gehört. Die Freigabe durch einen Menschen bleibt.

## Was am System geändert wurde

| Schwäche | Dauerhaft behoben durch |
|---|---|
| Gleicher Gedankengang fällt nicht auf | `skript_woche.py`: Block DENKFORM, Hinweis ab zwei Dritteln, keine Sperre |
| Fehlende Bedingung bleibt grün | `short.mjs fachlesen`: Fragen für eine zweite, fremde Prüfung, auch zu Fristbeginn und Veröffentlichungstag |
| Fachprüfung könnte entfallen | Pflichtfrage in `redaktion.md`, ohne Eintrag spricht die Stimme nicht |
| Einschränkungen als Block vor dem Schluss | Regel und Beispiel in der Schreibanleitung |
| Arman muss korrigieren | Regel „Der Autor korrigiert, Arman entscheidet“ mit klarem Ende |
| Langvideo: Kapitel widersprechen sich | drei Prüffragen in `docs/LANGVIDEO-STIL.md` |

Die Pflichtfrage prüft nur, **dass** jemand eingetragen ist, nicht wie gut geprüft wurde.

## Abschlusskorrektur nach der externen Prüfung

Stand 31.12.2026. Keine neuen Proben, nur die betroffenen Sätze berichtigt.

| Befund | Selbst geprüft | Folge für jedes künftige Skript |
|---|---|---|
| Insolvenzgeld: § 165 Abs. 1 Satz 2 Nr. 3 SGB III hat weitere Voraussetzungen | ja, am Gesetzestext: stimmt, drei Bedingungen mit „und“ | ganze Vorschrift aufschreiben (`docs/FAKTEN.md`), Frage c in `fachlesen` |
| Fonds: zwei Fünfjahreszeiträume sind nicht fünf gute Jahre | der Unterschied stimmt; 408 und 16 Prozent konnten wir am Original nicht nachlesen (gesperrt) | Zählweise einer Studie aufschreiben, Frage d in `fachlesen` |
| Strom: Betrag ohne Rechenweg | ja, 50 − 22 − 2 = 26 nachgerechnet | Annahmen hörbar nennen, Frage e in `fachlesen` |
| Einstiege verständlich, aber nicht immer interessant | ja, etwa Fonds und Insolvenzgeld | vier Fragen im Regelwerk, Fragen c und i in `probelesen`, Eintrag in der Redaktion geschärft |
| Schiefe Sätze | ja, dazu ein vierter gefunden („Firmen verschieben die neue Halle“) | „Jeden Satz einmal wörtlich nehmen“, Frage g in `probelesen` |
| Zu viele Nebeninformationen | ja, vor allem im Langvideo | Weglassprobe, Länge richtet sich nach dem Thema (90 bis 240 Wörter nur noch Hinweis) |
| Langvideo: Bogen, Übergänge, Tempo | ja | Gerüst lesen (`docs/STORYTELLING.md`), vier eigene Leserfragen |

**Sperre vor der Stimme.** Die Lücken waren echt:

| Lücke | Jetzt |
|---|---|
| `stimme.py` prüfte nur Ordner, die `reel-01_…` oder `2026-01-01_…` hießen. Jeder andere Name lief ungeprüft durch | gesperrt, egal wie der Ordner heißt |
| `--trotzdem` übersprang alles und legte die Aufnahme trotzdem als Produktionston in `public/` ab | abgeschafft. `--technischer-test` schreibt nur nach `out/technischer-test/` |
| `--ohne-fakten` überging auch die Redaktion | abgeschafft |
| `npm run youtube:stimme` fragte die Redaktion nie | gleiches Tor. `--nur-zeilen` nur noch als technischer Test |
| Ein Short unter einem Pfad mit `youtube` galt als Langvideo und wurde nur je Abschnitt geprüft | der nächste Ordner nach oben entscheidet |
| Eine von Hand kopierte Aufnahme fiel nicht auf | Schlussprüfung meldet „Textfreigabe offen“, der Film bekommt keinen fertigen Namen |

Nicht verhinderbar: Wer `redaktion.md` absichtlich falsch ausfüllt oder die Sprachmodelle direkt aufruft, kommt vorbei. Die Sperre schützt vor Versehen, nicht vor Absicht. Die Texte „Erbe“ und „Flughafen“ haben noch keine Redaktion und gelten deshalb jetzt als nicht frei.

## Bewusst weggelassen

- **Insolvenzgeld:** Wer den Job verliert, muss sich zusätzlich rechtzeitig arbeitsuchend melden. Eigenes Thema, gehört in die Beschreibung.
- **Fonds:** S&P verdient selbst an Indexfonds. Gehört in die Beschreibung.
- **Strom:** Netzgebiete, Ausgleichsenergie, Direktvermarktung großer Anlagen. Die 26 Cent am 1. Mai sind ein Beispiel: 50 − 22 (Netz, Steuern, Abgaben, 2026 im Schnitt) − 2 (Anbieter, angenommen). Die Umsatzsteuer auf den Minuspreis ist nicht gesondert gerechnet, das Ergebnis hängt von Netzgebiet und Vertrag ab.
- **Stromsteuer 2027:** vom Bundesrat am 18.12.2026 gebilligt. Die Verkündung haben wir nicht selbst nachgelesen, vor einer Produktion prüfen.

## Die Texte

### Warum zahlst du noch für die Kriegsschiffe des Kaisers?

*Steuern · 191 Wörter, etwa 65 s · Gedankengang: Verlauf durch die Zeit*

Auf jeder Flasche Sekt liegt gut ein Euro Steuer.  
Die gibt es seit 1902. Damals brauchte der Kaiser Geld für Kriegsschiffe.

Das Kaiserreich ging unter, die Steuer blieb.  
Nur 1933 setzte man sie einmal auf null, um der Wirtschaft zu helfen. Sechs Jahre später begann der nächste Krieg, und schon war sie wieder da.

Aber wieso zahlt man weiter, wenn es die Schiffe gar nicht mehr gibt?  
Weil Steuern normalerweise alle in einem großen Topf landen, und daraus bezahlt der Staat, was gerade ansteht, das Elterngeld genauso wie die Bundeswehr.  
Die Schiffe waren weg, aber der Topf musste trotzdem voll werden.

Bei einer normalen Flasche sind es ein Euro und zwei Cent, beim Sekt für vier Euro genauso wie beim Champagner für vierzig.  
Viel kommt dabei nicht zusammen. Von zehntausend Euro Steuern, die der Staat einnimmt, stammen ungefähr vier aus dem Sekt.

Für 2027 wollte die Regierung die Sektsteuer um ein Fünftel erhöhen. Daraus wird nichts, auch weil es den Winzern gerade schlecht geht.  
Es bleibt bei dem einen Euro. Und weil aus dem großen Topf auch die Marine bezahlt wird, steckt in deinem Sekt bis heute ein winziges Stück Kriegsschiff.

**Kernaussage:** Auf eine Flasche Sekt mit 0,75 Litern ab sechs Prozent Alkohol fallen ein Euro und zwei Cent Sektsteuer an, egal was sie kostet.  
**Belege:** § 2 SchaumwZwStG (136 €/hl), Destatis „Schaumweinsteuer“ (352 Mio. € 2024, 0,04 % der Steuern), Bundesrat 18.12.2026

### Firma pleite, Gehalt fehlt: diese Frist zählt

*Arbeit · 246 Wörter, etwa 84 s · Gedankengang: Auskunft, Wichtigstes zuerst*

Wenn deine Firma pleite ist und dir noch Gehalt fehlt, springt die Agentur für Arbeit ein.  
Du musst das aber selbst beantragen.

Das Geld heißt Insolvenzgeld, und du bekommst damit ungefähr das, was sonst netto auf deinem Konto gelandet wäre. Nur wer sehr gut verdient, bekommt nicht alles.  
Bezahlt wird es von den Arbeitgebern. Die zahlen dafür jeden Monat in eine gemeinsame Kasse ein.

Für den Antrag hast du nur zwei Monate Zeit. Meistens zählen die ab dem Tag, an dem das Gericht das Insolvenzverfahren eröffnet.  
Lehnt das Gericht ab, weil nicht einmal dafür Geld da ist, zählt der Tag der Ablehnung. Und manchmal stellt niemand einen Antrag, weil offensichtlich gar kein Geld mehr da ist. Macht die Firma dann ganz zu, zählt der Tag, an dem Schluss war.  
Oft erfährst du das als Letzter. Du darfst den Antrag deshalb auch schon stellen, bevor das alles klar ist, online oder am Telefon. Bist du ohne eigene Schuld zu spät dran, frag trotzdem nach, manchmal geht es noch.

Du bekommst höchstens drei Monate ersetzt, und zwar die letzten, in denen du dort noch angestellt warst. Auch wenn du vor der Pleite schon weg warst.  
Was älter ist, musst du beim Insolvenzverwalter anmelden. Der verteilt, was von der Firma übrig ist, und das ist oft wenig.

Bleibt dein Gehalt aus, fordere es deshalb sofort schriftlich ein und warte nicht monatelang.  
Und wenn du von der Pleite hörst, ruf noch am selben Tag bei der Agentur für Arbeit an.

**Kernaussage:** Insolvenzgeld ersetzt das Nettogehalt für höchstens die letzten drei Monate des Arbeitsverhältnisses vor der Insolvenz. Der Antrag muss innerhalb von zwei Monaten gestellt werden, ab der Eröffnung des Verfahrens, ab der Ablehnung mangels Geld oder ab dem Tag, an dem die Firma den Betrieb ganz einstellt, wenn kein Insolvenzantrag gestellt wurde und ein Verfahren offensichtlich mangels Geld nicht in Betracht kommt.  
**Belege:** §§ 165, 167, 324 SGB III, Merkblatt 10 der Bundesagentur für Arbeit (06/2026)

### Warum du mit einer Bundesanleihe Verlust machen kannst

*Geldanlage · 235 Wörter, etwa 81 s · Gedankengang: eine Lage bis zum Ende*

Du hast dem Staat tausend Euro geliehen, für zehn Jahre. Nach einem Jahr brauchst du das Geld plötzlich zurück. Wie viel bekommst du?

So ein Kredit an den Staat heißt Bundesanleihe.  
Du bekommst jedes Jahr zwanzig Euro Zinsen und am Ende deine tausend Euro zurück. Vorher zahlt der Staat dir das Geld nicht aus.  
Du musst also jemanden finden, der dir die Anleihe abkauft. Das geht an der Börse.

Inzwischen sind aber die Zinsen gestiegen. Wer heute eine neue Anleihe kauft, bekommt vierzig Euro im Jahr.  
Der Käufer sagt natürlich: Warum soll ich dir tausend Euro geben und zwanzig im Jahr bekommen, wenn ich woanders vierzig kriege?  
Für tausend nimmt er sie nicht. Für ungefähr achthundertfünfzig schon.  
Ihm fehlen zwar zwanzig Euro im Jahr, neun Jahre lang. Dafür spart er hundertfünfzig gleich am Anfang, und mit denen kann er in der Zeit selbst Zinsen verdienen.

Dir fehlen diese hundertfünfzig Euro jetzt, und das bei einer der sichersten Geldanlagen überhaupt.  
Andersherum geht es auch. Gibt es für neue Anleihen nur noch zehn Euro im Jahr, sind deine zwanzig begehrt, und du bekommst mehr als tausend.

Wenn du nicht verkaufen musst, passiert dir das nicht. Nach den zehn Jahren bekommst du vom Staat deine tausend Euro zurück, außer er ist selbst pleite. Nur ist bis dahin wahrscheinlich vieles teurer geworden.  
Eine lange Anleihe passt deshalb am besten zu Geld, das du bis zum Schluss wirklich nicht brauchst.

**Kernaussage:** Steigen die Zinsen, fällt der Kurs einer laufenden Anleihe. Wer bis zum Laufzeitende wartet, bekommt den Nennwert zurück, solange der Staat zahlt.  
**Belege:** eigene Rechnung: 9 Jahre, 20 € Zinsen, 4 % Marktzins ergibt 851 €

### 9.000 Euro Schaden, 6.000 Euro bekommen

*Versicherung · 193 Wörter, etwa 66 s · Gedankengang: Fall und Auflösung*

In deiner Küche hat es gebrannt, neuntausend Euro Schaden. Deine Hausratversicherung geht bis vierzigtausend, das müsste locker reichen.  
Überwiesen bekommst du aber nur sechstausend.

Verrechnet hat sich da niemand. Die Versicherung schaut auch, was es kosten würde, alles in deiner Wohnung neu zu kaufen, vom Sofa bis zu den Socken.  
Und das wären inzwischen sechzigtausend Euro. Seit du den Vertrag unterschrieben hast, ist einiges dazugekommen.

Versichert sind davon nur vierzigtausend, zwei Drittel. Dann bekommst du auch vom Küchenbrand nur zwei Drittel ersetzt.  
So steht es im Gesetz, wenn die Summe deutlich zu niedrig ist.

Es gibt einen Zusatz im Vertrag, der das verhindert, den Unterversicherungsverzicht. Damit verspricht die Versicherung, bei einem Schaden nicht nachzurechnen, was dein ganzer Hausrat wert ist.  
Dafür will sie meistens zwei Dinge. Deine Wohnfläche muss stimmen, und du musst pro Quadratmeter genug versichern, oft sechshundertfünfzig Euro. Bei siebzig Quadratmetern wären das gut fünfundvierzigtausend.  
Ist deine Einrichtung teurer als das, nimm lieber gleich eine höhere Summe. Viel mehr als vereinbart zahlt sie nämlich nicht, und für Schmuck gelten oft eigene Grenzen.

Such deinen Vertrag mal heraus. Steht dieser Verzicht drin? Und stimmt die Wohnfläche noch, oder bist du seitdem umgezogen?

**Kernaussage:** Ist die Versicherungssumme deutlich niedriger als der Neuwert des ganzen Hausrats, zahlt die Versicherung jeden Schaden nur anteilig, außer im Vertrag steht ein Unterversicherungsverzicht und seine Bedingungen sind erfüllt.  
**Belege:** § 75 VVG, Verbraucherzentrale; 9.000 × 40/60 = 6.000; 70 × 650 = 45.500

### Dasselbe Hotelzimmer, 20 Euro teurer

*Währung · 209 Wörter, etwa 72 s · Gedankengang: zwei Seiten derselben Sache*

Ein Hotelzimmer in New York kostet hundertzwanzig Dollar die Nacht.  
Ob das für dich teuer ist, entscheidet nicht nur das Hotel. Es entscheidet auch der Euro.

Sagen wir, für einen Euro bekommst du einen Dollar zwanzig. Dann kostet dich das Zimmer hundert Euro.  
Wird der Euro schwächer und du bekommst nur noch einen Dollar, sind es hundertzwanzig.  
Am Zimmer hat sich nichts geändert.

Jetzt dreh das Ganze um. Eine Frau aus New York will nach München, und das Hotel kostet hundert Euro.  
Vorher musste sie dafür hundertzwanzig Dollar ausgeben, jetzt reichen ihr hundert. Für sie ist Deutschland gerade im Angebot.

Genauso geht es einer Fabrik in Texas, die eine Maschine aus Schwaben kauft. Sie zahlt jetzt weniger Dollar, obwohl die Schwaben ihren Preis gar nicht gesenkt haben.  
Deshalb freuen sich Firmen, die viel nach Amerika verkaufen, oft über einen schwachen Euro. Außer sie müssen selbst viel in Dollar einkaufen.

Der Dollar betrifft dich auch, wenn du nie nach Amerika fliegst. Öl wird auf der ganzen Welt meistens in Dollar bezahlt.  
Wird der Euro schwächer, kostet dasselbe Fass hier mehr, und das kommt irgendwann an der Tankstelle an.

Als Kunde hast du von einem schwachen Euro also selten etwas.  
Anders ist es, wenn dein Chef seine Maschinen nach Amerika verkauft.

**Kernaussage:** Verliert der Euro gegenüber dem Dollar, werden Einkäufe in Dollar für uns teurer und deutsche Waren für Kunden in den USA günstiger.  
**Belege:** Rechenbeispiel, kein aktueller Kurs; 120 / 1,20 = 100

### Könner oder Glückspilz?

*Fonds · 241 Wörter, etwa 83 s · Gedankengang: Versuch, dann Untersuchung*

Ein Fonds sammelt Geld von vielen Leuten, und ein Fondsmanager kauft davon Aktien. Stell dir einen vor, der fünf Jahre hintereinander besser war als der Durchschnitt.  
Kann er etwas, oder hatte er Glück? Du bezahlst ihn schließlich jedes Jahr dafür.

Machen wir einen Versuch mit tausend Leuten und tausend Münzen.  
Wer Kopf wirft, bleibt stehen, alle anderen setzen sich hin.  
Nach dem ersten Wurf stehen noch ungefähr fünfhundert, nach dem zweiten zweihundertfünfzig. Und nach fünf Würfen stehen immer noch rund dreißig Leute da, die jedes Mal richtig lagen.  
Besonders begabt ist von denen niemand. Es waren einfach genug Leute im Raum.

Fonds gibt es auch sehr viele. Selbst wenn alle nur raten würden, hätten ein paar davon fünf starke Jahre hintereinander, und mit genau denen lässt sich gut werben.

Ob jemand mehr kann, sieht man erst in den Jahren danach.  
Die Firma S und P hat das untersucht. Sie zählt nicht jedes Jahr einzeln, sondern schaut, wer nach fünf Jahren zusammengerechnet zur besseren Hälfte gehört. Das waren 408 Aktienfonds.  
In den fünf Jahren danach schafften das nur noch 16 Prozent von ihnen. Durch Raten wäre es ungefähr jeder zweite gewesen.  
Ein bisschen streng ist das, denn wer in der Zeit geschlossen wurde, zählt auch als gescheitert.

Vielleicht gehört dein Fondsmanager zu denen, die wirklich etwas können. An fünf guten Jahren erkennst du es nur nicht.  
Was er kostet, steht dagegen vorher fest, und das zahlst du auch in den schlechten Jahren.

**Kernaussage:** Eine gute Vergangenheit allein zeigt nicht, ob ein Fonds auch künftig besser ist als der Durchschnitt.  
**Belege:** S&P Europe Persistence Scorecard, Jahresende 2025: 408 Fonds, 16 Prozent, zwei Fünfjahreszeiträume (von ChatGPT bestätigt; für uns war das Original gesperrt, vor einer Produktion selbst öffnen). Der Münzwurf zeigt fünf einzelne Jahre, die Untersuchung fünf Jahre zusammen, das sagt der Text. S&P verdient an Indexfonds; das gehört in die Beschreibung

### Warum macht die Zentralbank es noch teurer?

*Wirtschaft · 231 Wörter, etwa 79 s · Gedankengang: Folgekette von der Familie zum Dachdecker*

Alles wird teurer, und dann erhöht die Zentralbank auch noch die Zinsen.  
Wie soll das gegen hohe Preise helfen?

Schauen wir auf eine Familie, die bauen will und dafür dreihunderttausend Euro braucht.  
Bei einem Prozent Zinsen kostet sie das im ersten Jahr dreitausend Euro, bei vier Prozent zwölftausend.  
Die Zentralbank legt diesen Bauzins nicht selbst fest. Aber wenn sie das Geld für die Banken teurer macht, werden meistens auch deren Kredite teurer. Die Familie baut deshalb erst einmal nicht.

So geht es vielen, und irgendwann merkt das der Dachdecker. Früher hat man monatelang auf ihn gewartet, da konnte er jedes Jahr mehr verlangen.  
Jetzt klingelt das Telefon seltener, und er überlegt sich gut, ob er seine Preise noch einmal erhöht.

Dasselbe passiert überall. Firmen bauen die neue Halle erst später, und manche Leute sparen lieber.  
Wo weniger gekauft wird, steigen die Preise langsamer.

Bis du das beim Einkaufen merkst, vergeht oft mehr als ein Jahr. Und es hat seinen Preis: Fehlen zu viele Aufträge, können Leute ihre Arbeit verlieren.

Gegen teures Öl kommt die Zentralbank so allerdings kaum an. Teurere Kredite bringen ja kein zusätzliches Öl.  
Trotzdem erhöht sie die Zinsen manchmal auch dann, damit nicht auch noch Friseur und Bäcker immer weiter aufschlagen.

Die teuren Kredite tun weh, und das sollen sie auch ein bisschen. Billiger wird das Leben dadurch meistens nicht. Es wird nur nicht mehr so schnell teurer.

**Kernaussage:** Höhere Leitzinsen verteuern Kredite, dadurch sinkt die Nachfrage und die Preise steigen langsamer. Das wirkt verzögert und hilft gegen teures Öl nur begrenzt.  
**Belege:** EZB und Bundesbank zur Wirkung des Leitzinses; 1 % und 4 % auf 300.000 €

### Strom für minus 50 Cent, und du zahlst trotzdem

*Wirtschaft, Langvideo · 1135 Wörter, etwa 7 Minuten · Gedankengang: ein Rätsel, zwei Antworten*

Am 1. Mai 2026, mittags um eins, konnte man an der Strombörse Geld dafür bekommen, dass man Strom abnimmt. Und zwar richtig viel: ungefähr fünfzig Cent für jede Kilowattstunde.  
Wenn du zur selben Zeit Wäsche gewaschen hast, hast du dafür wahrscheinlich ganz normal bezahlt, im Schnitt gut siebenunddreißig Cent.

Wie kann beides gleichzeitig stimmen?  
Der erste Teil der Antwort ist einfach. An diesem Mittag war viel zu viel Strom da, und den musste jemand loswerden.  
Aber warum schaltet man dann nicht einfach ein paar Kraftwerke ab? Und wer hat das Geld bekommen, wenn nicht du?

Fangen wir damit an, warum zu viel Strom überhaupt ein Problem ist. Ein Bäcker, der abends zu viele Brötchen hat, verkauft sie billiger, und den Rest wirft er weg.  
Beim Strom geht das nicht. Im Netz muss in jedem Moment ungefähr so viel ankommen, wie gerade verbraucht wird. Kommt zu viel an, gerät das Netz aus dem Takt, und im schlimmsten Fall schalten sich Anlagen zum Schutz selbst ab.  
Ein bisschen Strom kann man zwischenlagern, in Batterien oder in Stauseen. An so einem Mittag reicht der Platz aber nicht für alles.

Damit es gar nicht erst so weit kommt, wird vorher geplant. An der Börse wird jeden Tag der Strom für den nächsten Tag versteigert, für jede Uhrzeit einzeln.  
Die Kraftwerke sagen, ab welchem Preis sie liefern würden. Genommen werden die billigsten zuerst, so viele, bis der Bedarf gedeckt ist.  
Ein erfundenes Beispiel: Der Windpark liefert ab null Cent, denn der Wind kostet ihn nichts. Das Kohlekraftwerk will fünf Cent, das Gaskraftwerk zehn.  
An einem kalten Abend brauchen wir alle drei. Dann muss der Preis mindestens zehn Cent sein, sonst macht das Gaskraftwerk nicht mit. Und diesen Preis bekommen alle, auch der Windpark. Das ist wie auf dem Markt: Wenn am Ende jeder Apfel für einen Euro weggeht, verkauft auch der Bauer für einen Euro, der ihn für fünfzig Cent hergegeben hätte.  
An einem windigen Sonntag reicht vielleicht der Windpark allein. Dann fällt der Preis auf null.

Aber warum bleibt er da nicht stehen? Wer liefert denn weiter, wenn er dafür auch noch bezahlen muss?

Zum Beispiel der Betreiber eines großen Braunkohlekraftwerks. So eine Anlage kann man nicht ausknipsen wie eine Lampe. Ganz herunterdrehen kann man sie auch nicht, und wenn sie einmal aus ist, kostet das Hochfahren viel Zeit und Geld.  
Also rechnet er. Nehmen wir an, aus- und wieder einschalten kostet hunderttausend Euro. Drei Stunden durchlaufen und dabei draufzahlen kostet sechzigtausend. Dann zahlt er lieber drauf.

Und dann gibt es noch die, die vom Minuspreis gar nichts mitbekommen. Das sind vor allem ältere Solardächer. Ihre Besitzer bekommen für jede Kilowattstunde einen festen Betrag, egal was der Strom an der Börse gerade wert ist.  
Das war Absicht. Man wollte, dass Leute sich so eine Anlage aufs Dach bauen, und dafür brauchten sie Sicherheit.  
Nur hat so jemand keinen Grund, mittags abzuschalten. Sein Strom fließt weiter ins Netz und muss an der Börse verkauft werden, auch wenn das gerade Geld kostet. Die Rechnung dafür übernimmt der Staat. Also wir alle, über die Steuern.  
Bei neuen Anlagen hat man das geändert. Für sie gibt es in solchen Stunden kein Geld mehr, bei kleinen Dächern allerdings erst, wenn der passende Zähler eingebaut ist. Die alten behalten ihre feste Vergütung aber noch jahrelang.

Jetzt stell dir einen sonnigen Feiertag vor. Die Büros sind leer, viele Fabriken stehen still, und auf Millionen Dächern wird Strom gemacht. So war es am 1. Mai.  
Es wird wenig gebraucht, aber viele liefern trotzdem weiter. Deshalb rutscht der Preis so lange nach unten, bis es sich für irgendwen lohnt, etwas zu ändern. Das kann ein Windpark sein, der seine Räder anhält, bevor er für jede Kilowattstunde draufzahlt. Oder eine Fabrik, die ihre Maschinen gerade jetzt laufen lässt. Oder jemand mit einer großen Batterie, der sie mittags füllt und den Strom abends wieder verkauft.  
Die Fabrik und die Batterie sind auch die, die an so einem Tag das Geld bekommen. Sie nehmen Strom genau dann ab, wenn ihn sonst kaum jemand braucht.

Fünfzig Cent sind dabei eine große Ausnahme. Meistens liegt der Preis nur ein paar Cent unter null.  
Selten ist das aber nicht mehr. 2022 gab es 69 solche Stunden, 2025 waren es schon 573. Das ist ungefähr jede fünfzehnte Stunde im Jahr.

Und warum kommt davon nichts bei deiner Waschmaschine an?  
Die meisten Leute haben einen Vertrag, in dem die Kilowattstunde immer gleich viel kostet, mittags wie abends. Den Strom dafür kauft der Anbieter in der Regel lange im Voraus. Was an einem einzelnen Mittag an der Börse los ist, ändert an deinem Preis erst einmal nichts.  
Das hat auch eine gute Seite. An einem dunklen Winterabend kann der Strom an der Börse dreißig oder vierzig Cent kosten, und davon merkst du genauso wenig.

Außerdem bezahlst du mit deinem Strompreis noch einiges andere. Von den gut siebenunddreißig Cent waren 2026 knapp zweiundzwanzig für die Stromnetze, für Steuern und für Abgaben. Nur ungefähr fünfzehn Cent waren für den Einkauf und den Anbieter selbst.  
Für 2027 wird die Stromsteuer gesenkt, das macht ungefähr zwei Cent aus. Mehr als die Hälfte bleibt aber auch dann stehen, selbst wenn der Strom an der Börse nichts kostet.

Wenn du so einen Mittag trotzdem mitnehmen willst, brauchst du einen Vertrag, bei dem der Börsenpreis bei dir ankommt. Das nennt sich dynamischer Tarif, und seit 2025 muss jeder Stromanbieter einen haben.  
Dafür brauchst du einen Smart Meter. Das ist ein Stromzähler, der selbst meldet, wann du wie viel verbrauchst. Ein einfacher digitaler Zähler reicht nicht.  
Was wäre damit am 1. Mai herausgekommen? Rechnen wir ein vereinfachtes Beispiel. Der Börsenpreis bringt dir fünfzig Cent. Davon gehen zweiundzwanzig Cent für Netz, Steuern und Abgaben ab, und sagen wir zwei Cent für den Anbieter. Bleiben sechsundzwanzig Cent für jede Kilowattstunde. Bei dir kann es mehr oder weniger sein, je nachdem, wo du wohnst und wie dein Anbieter abrechnet. Eine Ladung Wäsche braucht ungefähr eine Kilowattstunde. Reich wird man davon nicht.  
Mit zwanzig Kilowattstunden fürs Elektroauto wären es in diesem Beispiel gut fünf Euro.  
An den normalen Minustagen, mit ein paar Cent unter null, zahlst du auch mit so einem Tarif noch etwas, nur weniger als sonst.

Dafür trägst du die teuren Stunden dann selbst, und die liegen oft am Abend, wenn alle nach Hause kommen und kochen.  
Deshalb lohnt sich das vor allem für Leute, die viel Strom verschieben können, mit einem Elektroauto zum Beispiel oder einer Wärmepumpe. Für die Waschmaschine allein eher nicht.

Am 1. Mai gab es Geld fürs Stromabnehmen, weil zu viele weitergeliefert haben. Für die einen war Abschalten zu teuer, und die anderen haben vom Minuspreis gar nichts gemerkt.  
Deine Wäsche hat trotzdem siebenunddreißig Cent pro Kilowattstunde gekostet, weil dein Preis vorher feststand und der größere Teil davon gar nicht für den Strom ist.  
Und wenn in ein paar Jahren viel mehr Batterien mittags mitladen, wird so ein Preis wahrscheinlich seltener. Dann ist der Strom nämlich nicht mehr übrig, er wartet nur auf den Abend.

**Kernaussage:** 2025 lag der Börsenpreis für Strom in Deutschland in 573 Stunden unter null. Haushalte mit festem Tarif merken davon nichts, Haushalte mit dynamischem Tarif zahlen meist trotzdem Netz, Steuern und Abgaben.  
**Belege:** Bundesnetzagentur (573 Stunden 2025, 69 in 2022), BDEW-Strompreisanalyse 10/2026, § 51 EEG, § 41a EnWG, Fachpresse zum 1. Mai (−499,99 €/MWh), Bundesrat 18.12.2026 zur Stromsteuer
