# Quellen – Short „Überweisung: 1 Tag oder 10 Sekunden?“ (Neufassung, Stand 2026-11-29)

Gesetze und Fristen übernommen aus der ersten Fassung (`reel-02_echtzeitueberweisung/quellen.md`, geprüft am 23.11.2026), Chart neu.

| Aussage | Beleg |
|---|---|
| Normale Überweisung: bis Ende des folgenden Geschäftstags, Freitagabend → oft erst Montag | § 675s Abs. 1 BGB https://www.gesetze-im-internet.de/bgb/__675s.html · Wochenende keine Verarbeitung (TARGET-Kalender, s. Bundesbank). „Oft“, weil Banken unterschiedlich arbeiten |
| Echtzeit: Geld in zehn Sekunden da | VO (EU) 2024/886, Art. 5a Abs. 4 https://eur-lex.europa.eu/eli/reg/2024/886/oj/deu |
| Echtzeit darf nicht teurer sein (Beleg im Bild) | VO (EU) 2024/886, Art. 5b Abs. 1 (Ausschnitt eur-lex, Wortlaut unverändert) |
| Bank sammelt, Verrechnung mehrmals am Tag, nur an Bankarbeitstagen | Bundesbank, SEPA-Clearer: „Innerhalb eines Bearbeitungstages werden mehrere Verarbeitungszyklen angeboten. Für die Abwicklung … gilt der TARGET2-Kalender.“ https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/emz/sepa-clearer |
| Echtzeit: jeder Auftrag einzeln, rund um die Uhr, auch sonntags | EZB/Bundesbank, TIPS: 24/7/365 https://www.ecb.europa.eu/paym/target/tips/html/index.en.html · https://www.bundesbank.de/en/tasks/payment-systems/tips/tips-937366 |
| Seit Oktober 2025 müssen Banken im Euroraum Echtzeit anbieten (Senden) | VO (EU) 2024/886, Art. 5a (Frist Euro-Staaten 9.10.2025) |
| Jede zehnte Überweisung ist Echtzeit (Chart) | EZB Data Portal, Datensatz PCT, Deutschland, gesendete elektronisch ausgelöste Überweisungen: SEPA-Echtzeit (CTS_SEPAI) geteilt durch alle (CTS_ALL), je Halbjahr 2022–2025; 2. Hj. 2025: 398,4 Mio. von 3.669,1 Mio. = 10,9 % (vorläufig). https://data.ecb.europa.eu/data/datasets/PCT · Gegenprobe Bundesbank-PM 22.07.2026 „Kartenzahlungen stark nachgefragt“: Jahresanteil 2024 4,9 %, 2025 9,4 % https://www.bundesbank.de/de/presse/pressemitteilungen/kartenzahlungen-stark-nachgefragt-964616 · Daten in `anteil.json`, abgerufen 29.11.2026 |
| Was weg ist, holst du kaum zurück; Betrüger nutzen das | Verbraucherzentrale: Echtzeitüberweisung deutlich schwieriger zurückzuholen https://www.verbraucherzentrale.de/wissen/geld-versicherungen/sparen-und-anlegen/so-funktioniert-die-echtzeitueberweisung-in-10-sekunden-102485 · Warnung vor Phishing-Mails mit Instant-Aufforderung. Formulierung „hoffen“ bewusst vorsichtig |
| Bank prüft Name und IBAN, Warnung bei Abweichung | VO (EU) 2024/886, Art. 5c (Empfängerüberprüfung, seit 9.10.2025) · Verbraucherzentrale https://www.verbraucherzentrale.de/wissen/geld-versicherungen/sparen-und-anlegen/neue-pflicht-banken-gleichen-name-und-iban-bei-ueberweisungen-ab-110143 |
| Fünfzig Euro | Beispielbetrag, keine Statistik |

**Einschränkungen:** „Montag“ gilt für den Normalfall ohne Feiertag; manche Banken buchen intern schneller. Die Empfängerüberprüfung gilt für Überweisungen in Euro innerhalb des SEPA-Raums. Chart: Anteil an elektronisch ausgelösten Überweisungen, nicht an beleghaften.

Alle Motive selbst gezeichnet (`Zeichnungen.tsx`), keine KI-Bilder. Einziges fremdes Bild: Ausschnitt eur-lex.europa.eu (amtlicher Text). Klänge: eigener Klangbaukasten. Stimme: FinanzNeo-Kanalstimme (KI).
Keine Anlageberatung.
