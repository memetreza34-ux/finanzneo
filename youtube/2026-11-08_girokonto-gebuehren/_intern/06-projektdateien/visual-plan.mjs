const K0 = 'Hook — Tom und der Brief seiner Bank';
const K1 = 'Kapitel 1 — Was dein Konto wirklich kostet';
const K2 = 'Kapitel 2 — Ohne dein Ja kein neuer Preis';
const K3 = 'Kapitel 3 — Auch die Bank darf Nein sagen';
const K4 = 'Kapitel 4 — Was das für dich heißt';

export const title = 'Girokonto-Gebühren: teurer, obwohl du nie zugestimmt hast';

export const story = {
  protagonist: 'Tom',
  reason: 'Tom ist ein Rechenbeispiel (Annahme): 2019 Erhöhung von 6,90 € auf 10,90 €/Monat ohne aktive Zustimmung; heute 130,80 €/Jahr; 4 € × 46 Monate = 184 € zurückforderbar; Wechsel spart 1.308 € in zehn Jahren.',
  figurBild: 1,
};

export const thumbnail = {
  file: 'YouTube Thumbnail - Girokonto-Gebuehren.png',
  prompt: 'A simple hand-drawn illustration in the right half of the image: a man in his thirties holds an opened bank letter and looks at it with raised eyebrows; a red price tag is attached to the letter. Left half stays empty.',
  cover: {zeilen: ['Konto teurer?', 'Geld zurück!'], marker: 'Geld zurück!', ton: 'gruen'},
};

const folie = (chapter, cue, beat, inhalt) => ({type: 'folie', chapter, cue, beat, folie: inhalt});
const karte = (chapter, cue, nummer, text) => folie(chapter, cue, `Kapitelkarte ${nummer}: ${text}`, {kapitel: {nummer, text, cue}});
const beleg = (chapter, cue, beat, quelle, quellenArt, url, markierungen) => ({type: 'beleg', chapter, cue, beat, quelle, quellenArt, url, markierungen});

const TOM = 'Tom is a friendly man in his mid-thirties with short dark hair, a light stubble and a dark green sweater.';

const plan = [
  // HOOK
  {key: 'leitbild', type: 'image', chapter: K0, cue: 'Tom, vierunddreißig, hat Post', beat: 'Tom hat Post von seiner Bank: Das Konto wird teurer.',
    keyword: 'Post', name: 'Tom mit dem Brief seiner Bank', expected: 'Tom am Küchentisch mit einem geöffneten Brief der Bank',
    prompt: `${TOM} He sits at a simple kitchen table and holds an opened letter from his bank. On the letter the large heading "Ihr Girokonto wird teurer" and below the line "Bitte stimmen Sie zu". He looks at it surprised. A coffee mug and the opened envelope lie on the table.`,
    labels: ['Tom', 'Brief der Bank', 'Küchentisch'], akzente: [{cue: 'teurer', text: 'Konto wird teurer'}]},
  {key: 'frage', type: 'image', chapter: K0, cue: 'Tom fragt sich', beat: 'Tom überlegt: Was passiert, wenn ich nicht zustimme?',
    keyword: 'zustimme', name: 'Tom zögert beim Zustimmen', expected: 'Tom hält den Stift über dem Brief und zögert', ref: 'leitbild', figur: true,
    change: 'Tom now holds a pen above the letter and hesitates, a thoughtful look; everything else stays the same.',
    prompt: `${TOM} He sits at the same kitchen table with the same opened bank letter "Ihr Girokonto wird teurer" and holds a pen above the line "Bitte stimmen Sie zu", hesitating with a thoughtful look.`,
    labels: ['Tom', 'Stift', 'Brief der Bank'], akzente: [{cue: 'überrascht', text: 'Die Antwort überrascht'}, {cue: 'Geld zurück', text: 'Geld zurück?'}]},

  // KAPITEL 1
  karte(K1, 'Kapitel eins', 1, 'Was dein Konto wirklich kostet'),
  {type: 'data', chapter: K1, cue: 'Fangen wir mit Toms Konto', bridgeObject: 'Konto',
    beat: 'Toms Konto: 10,90 € im Monat mal zwölf ergibt 130,80 € im Jahr.',
    brief: 'Toms Kontopreis „10,90 € im Monat“ steht groß. Bei „aufs Jahr“ legen sich zwölf gleiche Monatskacheln zu 10,90 € nebeneinander (Januar bis Dezember). Bei „mal zwölf“ schieben sie sich zu einem Jahresbalken zusammen, der Wert zählt exakt auf „130,80 € im Jahr“. Ergebnis mindestens 15 Frames stehen lassen. Kleiner Hinweis: „Beispiel“.'},
  folie(K1, 'Ist das viel', 'Ist das viel? Stiftung Warentest vergleicht über 750 Kontomodelle von 190 Banken.',
    {titel: 'Ist das viel?', icon: 'frage', zeilen: [
      {text: 'Stiftung Warentest 2026', cue: 'Warentest'},
      {text: 'über 750 Kontomodelle', cue: 'siebenhundertfünfzig'},
      {text: 'von 190 Banken', cue: 'hundertneunzig Banken'},
    ]}),
  beleg(K1, 'Ihre Modellkundin zahlt', 'Stiftung Warentest: Modellkundin zahlt im Schnitt knapp 130 € im Jahr.',
    'Stiftung Warentest, Girokonto im Test', 'verbraucherschutz', 'https://www.test.de/Girokonto-im-Test-5069390-0/',
    [{text: 'knapp 130 Euro pro Jahr', cue: 'knapp hundertdreißig'}]),
  folie(K1, 'Tom liegt also', 'Tom liegt genau im Durchschnitt.',
    {icon: 'balken', begriff: {text: 'Tom: genau im Schnitt', cue: 'Durchschnitt', betont: 'im Schnitt'}}),
  {type: 'data', chapter: K1, cue: 'Aber der Durchschnitt verdeckt', bridgeObject: 'Tom',
    beat: 'Spanne der Kontopreise von 0 € bis 780 € im Jahr, Grenze für günstig 60 €, Tom liegt bei 130,80 €.',
    brief: 'Eine waagerechte €-Skala für Kontokosten pro Jahr. Bei „null Euro“ erscheint links ein grüner Punkt „0 €“, bei „siebenhundertachtzig“ wächst die Skala nach rechts bis „780 €“ (rot). Bei „Gehalt“ und „Miete“ zeigen zwei kleine Symbole über der Skala: dieselbe Leistung. Bei „zwölf Konten“ stapeln sich genau zwölf kleine grüne Punkte bei 0 €. Bei „sechzig Euro“ zieht sich eine grüne Linie „günstig bis 60 €“, bei „dreißig Euro“ eine zweite „junge Leute bis 30 €“. Bei „mehr als doppelt“ springt Toms Marker auf 130,80 € und eine Klammer zeigt den Abstand zu 60 €. Wertgenau skaliert. Quelle klein: „Stiftung Warentest, Stand 31.08.2026“.'},
  folie(K1, 'Dazu kommt', 'Nebenkosten: Girocard, Überweisung auf Papier, Kontoauszug per Post.',
    {titel: 'Kostet oft extra', icon: 'quittung', zeilen: [
      {text: 'Girocard', cue: 'Girocard'},
      {text: 'Überweisung auf Papier', cue: 'Papier'},
      {text: 'Kontoauszug per Post', cue: 'Kontoauszug'},
    ]}),
  folie(K1, 'Schau deshalb nicht nur', 'Nicht nur auf den Monatspreis schauen, sondern auf das, was abgebucht wird.',
    {icon: 'lupe', begriff: {text: 'Was wird wirklich abgebucht?', cue: 'wirklich abgebucht', betont: 'wirklich'}}),
  folie(K1, 'Dafür gibt es ein Dokument', 'Die Entgeltaufstellung.',
    {icon: 'dokument', begriff: {text: 'Die Entgeltaufstellung', cue: 'Entgeltaufstellung', betont: 'Entgeltaufstellung'}}),
  beleg(K1, 'Deine Bank muss sie', '§ 10 ZKG: Entgeltaufstellung mindestens jährlich und unentgeltlich.',
    'Zahlungskontengesetz, § 10', 'gesetz', 'https://www.gesetze-im-internet.de/zkg/__10.html',
    [{text: 'unentgeltlich', cue: 'Kostenlos'}, {text: 'sämtliche Entgelte', cue: 'alle Entgelte'}, {text: 'Sollzinssatz', cue: 'Zinsen für den Dispo'}]),
  folie(K1, 'Oft landet sie unbemerkt', 'Entgeltaufstellung im Postfach des Onlinebankings suchen.',
    {titel: 'Such sie dir heraus', icon: 'handy', zeilen: [
      {text: 'Postfach im Onlinebanking', cue: 'Postfach'},
      {text: 'Heraussuchen', cue: 'Such sie'},
      {text: 'Die ehrlichste Zahl', cue: 'ehrlichste', betont: 'ehrlichste'},
    ]}),
  folie(K1, 'Bei Tom ist das einfach', 'Tom zahlt nur den Grundpreis: 10,90 € im Monat.',
    {icon: 'quittung', zahl: {wert: '10,90 €', label: 'Grundpreis im Monat', cue: 'Grundpreis'}}),
  folie(K1, 'Aber bei diesem Grundpreis', 'Bei diesem Grundpreis ist etwas faul.',
    {icon: 'lupe', begriff: {text: 'Etwas ist faul', cue: 'faul', betont: 'faul'}}),
  {key: 'brief2019', type: 'image', chapter: K1, cue: 'Zweitausendneunzehn kam ein Brief', beat: 'Der Brief von 2019 mit Kleingedrucktem, Tom heftet ihn ab.',
    keyword: 'Brief', name: 'Toms Brief von 2019', expected: 'Tom heftet einen älteren Bankbrief mit Kleingedrucktem in einen Ordner', ref: 'leitbild', figur: true,
    change: 'Instead of the new letter Tom files an older letter dated "2019" into a ring binder; the small print at the bottom of the letter is visible.',
    prompt: `${TOM} He sits at the same kitchen table and files an older bank letter into an open ring binder labelled "Bank". The letter shows the date "2019", the line "Neuer Preis: 10,90 € pro Monat" and at the bottom small print "Wenn Sie nicht widersprechen, gilt das als Zustimmung." He looks relaxed and unbothered.`,
    labels: ['Tom', 'Brief 2019', 'Ordner', 'Kleingedrucktes'],
    akzente: [{cue: 'sechs Euro neunzig', text: '6,90 € → 10,90 €'}, {cue: 'Kleingedruckten', text: '„gilt als Zustimmung“'}, {cue: 'widersprochen', text: 'nie widersprochen'}]},
  folie(K1, 'Merk dir also', 'Zwischenfazit: aufs Jahr rechnen und mit 60 € vergleichen.',
    {titel: 'Merk dir', icon: 'gluehbirne', zeilen: [
      {text: 'Konto aufs Jahr rechnen', cue: 'aufs Jahr'},
      {text: 'Mit 60 € vergleichen', cue: 'sechzig', betont: '60 €'},
    ]}),

  // KAPITEL 2
  karte(K2, 'Kapitel zwei', 2, 'Ohne dein Ja kein neuer Preis'),
  beleg(K2, 'Genau diese Art von Brief', 'BGH 2021: Schweigen ist keine Zustimmung.',
    'Bundesgerichtshof, Pressemitteilung 088/2021', 'behoerde', 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2021/2021088.html',
    [{text: 'Urteil vom 27. April 2021', cue: 'April'}, {text: 'Schweigen des Verwendungsgegners als Annahme eines Vertragsänderungsantrags', cue: 'Schweigen'}]),
  folie(K2, 'Wenn sich der Preis', 'Für einen neuen Preis braucht die Bank ein ausdrückliches Ja.',
    {vergleich: [
      {icon: 'kreuz', oben: 'gilt nicht', text: 'Schweigen', cue: 'Hauptleistung'},
      {icon: 'haken', oben: 'nötig', text: 'Ausdrückliches Ja', cue: 'ausdrückliches'},
    ]}),
  folie(K2, 'Seitdem bitten die Banken', 'Seitdem bitten Banken um Zustimmung.',
    {icon: 'brief', begriff: {text: 'Bitte stimmen Sie zu', cue: 'Zustimmung', betont: 'zu'}}),
  folie(K2, 'Manche Banken haben aber', 'Manche Banken buchen alte Erhöhungen weiter ab.',
    {titel: 'Manche Banken', icon: 'bank', zeilen: [
      {text: 'buchen die alte Erhöhung weiter ab', cue: 'abgebucht'},
      {text: 'als gäbe es kein Urteil', cue: 'Urteil'},
      {text: '„Kunde nutzt das Konto ja weiter“', cue: 'Argument'},
    ]}),
  folie(K2, 'Auch das hat der Bundesgerichtshof', 'BGH 2024: Sparkassenkunde zahlt seit 2018 ohne Zustimmung.',
    {titel: 'BGH, November 2024', icon: 'richter', zeilen: [
      {text: 'Ein Sparkassenkunde', cue: 'Sparkassenkunden'},
      {text: 'zahlt seit 2018 ohne Zustimmung', cue: 'zweitausendachtzehn'},
    ]}),
  beleg(K2, 'Das Gericht sagt klar', 'BGH 2024: Nutzung des Kontos ist kein Einverständnis, keine Dreijahresfrist.',
    'Bundesgerichtshof, Pressemitteilung 219/2024', 'behoerde', 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2024/2024219.html',
    [{text: 'Die Nutzung des Girokontos allein ist deshalb kein Ausdruck des Einverständnisses', cue: 'Nutzung'},
      {text: 'die Entgelte behalten darf', cue: 'behalten'},
      {text: 'mehr als drei Jahren', cue: 'drei Jahre'}]),
  {type: 'data', chapter: K2, cue: 'Jetzt kommt der Teil', bridgeObject: 'Entgelte',
    beat: 'Toms Entgelte: 6,90 € vereinbart, 4 € ohne Zustimmung; mal zwölf ergibt 48 € im Jahr.',
    brief: 'Toms Balken „10,90 € im Monat“ (Entgelte). Bei „gehört gar nicht der Bank“ teilt er sich wertgenau in 6,90 € (grau, „vereinbart“) und 4,00 € (rot, „nie zugestimmt“). Bei „vier Euro mehr“ hebt sich das rote Stück leicht ab. Bei „mal zwölf“ vervielfältigt sich das rote Stück zu zwölf Stücken und stapelt sich zu „48 € im Jahr“. Ergebnis mindestens 15 Frames stehen lassen. Hinweis: „Beispiel“.'},
  folie(K2, 'Aber kann Tom alles', 'Kann Tom alles seit 2019 zurückholen?',
    {icon: 'frage', begriff: {text: 'Alles seit 2019 zurück?', cue: 'zurückholen'}}),
  beleg(K2, 'Im Juni zweitausendfünfundzwanzig', 'BGH 2025: Drei Jahre Verjährung, ab Jahresende.',
    'Bundesgerichtshof, Pressemitteilung 102/2025', 'behoerde', 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2025/2025102.html',
    [{text: 'Urteil vom 3. Juni 2025', cue: 'Juni'},
      {text: 'regelmäßigen Verjährungsfrist von drei Jahren', cue: 'drei Jahren'},
      {text: 'mit dem Schluss des Jahres', cue: 'Ende des Jahres'}]),
  folie(K2, 'Ob du von dem Urteil', 'Wissen um das Urteil spielt keine Rolle.',
    {icon: 'gehirn', begriff: {text: 'Wissen spielt keine Rolle', cue: 'wusstest'}}),
  beleg(K2, 'Die Verbraucherzentrale Hamburg rechnet', 'Verbraucherzentrale Hamburg: 2026 rückwirkend bis 1. Januar 2023.',
    'Verbraucherzentrale Hamburg', 'verbraucherschutz', 'https://www.vzhh.de/themen/finanzen/konto/gebuehrenerhoehung-nur-bei-zustimmung-des-kunden',
    [{text: '1. Januar 2023', cue: 'rückwirkend'}]),
  {type: 'data', chapter: K2, cue: 'Für Tom heißt das', bridgeObject: '2023',
    beat: 'Zeitstrahl 2019 bis 2026: verjährt bis 2022, ab Januar 2023 46 Monate mal 4 € ergibt 184 €; 2023 verjährt an Silvester.',
    brief: 'Zeitstrahl mit Monatskästchen von 2019 bis Oktober 2026, jedes Kästchen ein rotes 4-€-Stück. 2019 bis 2022 werden grau und durchgestrichen („verjährt“). Bei „sechsundvierzig Monate“ zählen die Kästchen ab Januar 2023 hoch bis 46, sie werden grün. Bei „hundertvierundachtzig“ fließen sie zu „184 € zurückfordern“ zusammen. Bei „dringend“ leuchtet der Block 2023 (48 €) orange, ein Datum „31.12.2026“ erscheint; bei „für immer“ zeigt eine Zange, dass dieser Block sonst grau wird. Ergebnis 15 Frames stehen lassen. Hinweis: „Beispiel, vereinfacht“.'},
  folie(K2, 'Bevor du jetzt losschreibst', 'Erst prüfen: Seit 2021 aktiv zugestimmt?',
    {titel: 'Erst prüfen', icon: 'lupe', zeilen: [
      {text: 'Seit 2021 aktiv zugestimmt?', cue: 'aktiv zugestimmt'},
      {text: 'Ein Häkchen im Onlinebanking zählt', cue: 'Häkchen'},
      {text: 'Neuer Preis gilt ab dann', cue: 'diesem Tag'},
      {text: 'Zurück nur, was davor lag', cue: 'davor'},
    ]}),
  {key: 'schreibt', type: 'image', chapter: K2, cue: 'Wenn du nie zugestimmt hast', beat: 'Tom schreibt seiner Bank und verlangt die Differenz zurück.',
    keyword: 'schreibst', name: 'Tom schreibt seiner Bank', expected: 'Tom schreibt am Küchentisch einen Brief an seine Bank', ref: 'brief2019', figur: true,
    change: 'Tom now writes a letter to his bank on the same kitchen table, the 2019 letter lies open next to it.',
    prompt: `${TOM} He sits at the same kitchen table with the ring binder and writes a letter to his bank. The open letter on the table starts with "Rückforderung der Kontoführungsentgelte". The old letter dated "2019" lies next to it. He looks focused and determined.`,
    labels: ['Tom', 'Brief an die Bank', 'Brief 2019'],
    akzente: [{cue: 'nicht genehmigt', text: 'nicht genehmigt'}, {cue: 'Differenz', text: 'Differenz zurück'}, {cue: 'Musterbriefe', text: 'Musterbrief der Verbraucherzentrale'}]},
  folie(K2, 'Und wenn die Bank ablehnt', 'Bank lehnt ab: kostenlose Schlichtungsstelle.',
    {titel: 'Bank lehnt ab?', icon: 'waage', zeilen: [
      {text: 'Nicht sofort vor Gericht', cue: 'Gericht'},
      {text: 'Schlichtungsstelle', cue: 'Schlichtungsstellen'},
      {text: 'kostenlos für Verbraucher', cue: 'kostenlos'},
      {text: 'Sparkassen: eigener Antrag', cue: 'eigenen Antrag'},
    ]}),
  beleg(K2, 'Und noch ein Vorteil', '§ 204 BGB: Antrag bei der Streitbeilegungsstelle hemmt die Verjährung.',
    'Bürgerliches Gesetzbuch, § 204', 'gesetz', 'https://www.gesetze-im-internet.de/bgb/__204.html',
    [{text: 'die Verjährung wird schon durch den Eingang des Antrags bei der Streitbeilegungsstelle gehemmt', cue: 'gehemmt'},
      {text: 'Hemmung der Verjährung', cue: 'Gesetzbuch'},
      {text: 'staatlich anerkannten Streitbeilegungsstelle', cue: 'Schlichtungsantrag'}]),
  folie(K2, 'Mich interessiert', 'Kommentarfrage: Hat deine Bank um Zustimmung gebeten?',
    {titel: 'Und deine Bank?', icon: 'frage', zeilen: [
      {text: 'Um Zustimmung gebeten?', cue: 'gebeten'},
      {text: 'Hast du zugestimmt?', cue: 'hast du zugestimmt'},
      {text: 'Schreib’s in die Kommentare', cue: 'Kommentare'},
    ]}),
  folie(K2, 'Kurz gesagt', 'Zwischenfazit: ohne Ja kein neuer Preis, drei Jahre rückwirkend zurück.',
    {titel: 'Kurz gesagt', icon: 'gluehbirne', zeilen: [
      {text: 'Ohne dein Ja kein neuer Preis', cue: 'ausdrückliches'},
      {text: '3 Jahre rückwirkend zurückholen', cue: 'rückwirkend'},
    ]}),

  // KAPITEL 3
  karte(K3, 'Kapitel drei', 3, 'Auch die Bank darf Nein sagen'),
  folie(K3, 'Jetzt denkst du vielleicht', 'Einfach nie zustimmen?',
    {icon: 'kreuz', begriff: {text: 'Einfach nie zustimmen?', cue: 'nie zu'}}),
  folie(K3, 'Die Bank darf dein Konto', 'Die Bank darf kündigen.',
    {titel: 'Die Bank darf kündigen', icon: 'bank', zeilen: [
      {text: 'steht im Bürgerlichen Gesetzbuch', cue: 'Gesetzbuch'},
      {text: 'Private Bank: ohne Grund', cue: 'keinen Grund'},
      {text: 'Sparkassen: strengere Regeln', cue: 'Sparkassen'},
    ]}),
  beleg(K3, 'Aber jede Bank muss', '§ 675h BGB: Kündigungsfrist der Bank mindestens zwei Monate.',
    'Bürgerliches Gesetzbuch, § 675h', 'gesetz', 'https://www.gesetze-im-internet.de/bgb/__675h.html',
    [{text: 'Die Kündigungsfrist darf zwei Monate nicht unterschreiten', cue: 'zwei Monate'}]),
  folie(K3, 'Genau das passiert', 'Manche Banken kündigen Kunden, die nicht zustimmen.',
    {icon: 'warnung', begriff: {text: 'Passiert wirklich', cue: 'Praxis'}}),
  folie(K3, 'Du hast also kein Recht', 'Kein Recht auf den alten Preis, aber ein Recht, gefragt zu werden.',
    {vergleich: [
      {icon: 'kreuz', oben: 'Kein Recht auf', text: 'alten Preis für immer', cue: 'für immer'},
      {icon: 'haken', oben: 'Recht darauf', text: 'gefragt zu werden', cue: 'gefragt'},
    ]}),
  folie(K3, 'Und dieses Recht ist', 'Du darfst jederzeit kündigen.',
    {icon: 'haken', begriff: {text: 'Du darfst jederzeit kündigen', cue: 'jederzeit', betont: 'jederzeit'}}),
  folie(K3, 'Die beste Antwort', 'Vergleichen statt Nein.',
    {icon: 'balken', begriff: {text: 'Vergleichen statt Nein', cue: 'Vergleichen', betont: 'Vergleichen'}}),
  folie(K3, 'Dafür gibt es seit Januar', 'BaFin-Kontenvergleich: amtlich, kostenlos, neutral.',
    {titel: 'BaFin-Kontenvergleich', icon: 'laptop', zeilen: [
      {text: 'amtlich, seit 2025', cue: 'amtliches'},
      {text: 'kostenlos und neutral', cue: 'Kostenlos'},
    ]}),
  folie(K3, 'Grundlage ist das', 'Zahlungskontengesetz: Kontowechselhilfe.',
    {titel: 'Zahlungskontengesetz', icon: 'behoerde', zeilen: [
      {text: 'Beide Banken müssen helfen', cue: 'helfen'},
      {text: 'Kontowechselhilfe', cue: 'Kontowechselhilfe'},
      {text: 'Einmal Erlaubnis geben', cue: 'Erlaubnis'},
    ]}),
  beleg(K3, 'Die neue Bank fordert', '§ 22 ZKG: Neue Bank fordert innerhalb von zwei Geschäftstagen an.',
    'Zahlungskontengesetz, § 22', 'gesetz', 'https://www.gesetze-im-internet.de/zkg/__22.html',
    [{text: 'innerhalb von zwei Geschäftstagen', cue: 'zwei Geschäftstagen'}]),
  {type: 'animation', chapter: K3, cue: 'Deine Daueraufträge', bridgeObject: 'Konto',
    beat: 'Kontowechselhilfe: Daueraufträge, Lastschriften und Eingänge wandern von der alten zur neuen Bank, das alte Konto schließt.',
    brief: 'Links das alte Konto, rechts das neue Konto. Bei „Daueraufträge“, „Lastschriften“ und „dreizehn Monaten“ wandern drei beschriftete Karten nacheinander von links nach rechts und rasten im neuen Konto ein. Bei „Restguthaben“ fließt ein Betrag hinüber, bei „geschlossen“ bekommt das alte Konto ein Schloss und wird blass. Bei „nicht jedem einzeln“ erscheinen um das neue Konto kleine Kontakte (Arbeitgeber, Vermieter, Versicherung) mit Haken, ohne dass Tom etwas tut. Ergebnis 15 Frames stehen lassen.'},
  folie(K3, 'In der Praxis sind es', 'Kontowechsel in drei Schritten.',
    {titel: 'In 3 Schritten', icon: 'klemmbrett', zeilen: [
      {text: 'Neues Konto zuerst eröffnen', cue: 'Erstens'},
      {text: 'Wechselhilfe beantragen', cue: 'Zweitens'},
      {text: 'Datum festlegen', cue: 'Datum'},
      {text: 'Altes Konto beobachten', cue: 'Drittens'},
      {text: 'Späte Lastschrift selbst melden', cue: 'Lastschrift'},
    ]}),
  folie(K3, 'Bei der Zustimmung gibt es', 'Zustimmung für die Zukunft ohne Verzicht auf alte Ansprüche.',
    {titel: 'Du kannst beides', icon: 'waage', zeilen: [
      {text: 'Laut Verbraucherzentrale Hamburg', cue: 'Verbraucherzentrale Hamburg'},
      {text: 'Zustimmen ohne Verzicht', cue: 'Ansprüche'},
      {text: 'Zukunft: neu entscheiden', cue: 'beides'},
      {text: 'Vergangenheit: zurückfordern', cue: 'Vergangenheit'},
    ]}),
  {type: 'data', chapter: K3, cue: 'Schauen wir, was das für Tom', bridgeObject: 'zurückfordern',
    beat: 'Tom wechselt: 130,80 € im Jahr gespart, in zehn Jahren 1.308 €, plus 184 € zurück, zusammen fast 1.500 €.',
    brief: 'Toms Jahresbalken „130,80 €“ aus Kapitel 1. Bei „null Euro“ wird er zu einer leeren Kontur „0 €“, das gesparte Stück wird grün. Bei „zehn Jahren“ stapeln sich zehn grüne Jahresstücke zu einer Säule, der Wert zählt exakt auf „1.308 €“. Bei „hundertvierundachtzig“ legt sich ein zweiter grüner Block „184 € zurück“ obendrauf. Bei „fast eintausendfünfhundert“ erscheint die Summe „1.492 €“ mit „fast 1.500 €“. Ergebnis 15 Frames stehen lassen. Hinweis: „Beispiel“.'},
  folie(K3, 'Merk dir: Du musst nicht', 'Zwischenfazit: vergleichen statt Nein, Wechseln ist einfach.',
    {titel: 'Merk dir', icon: 'gluehbirne', zeilen: [
      {text: 'Nicht Nein sagen, vergleichen', cue: 'vergleichen'},
      {text: 'Wechseln ist einfach', cue: 'Wechseln'},
    ]}),

  // KAPITEL 4
  karte(K4, 'Kapitel vier', 4, 'Was das für dich heißt'),
  folie(K4, 'Nicht jeder ist Tom', 'Typische Fälle, keine Rechtsberatung.',
    {icon: 'klemmbrett', begriff: {text: 'Vier typische Fälle', cue: 'Fälle', betont: 'Fälle'}}),
  folie(K4, 'Fall eins', 'Fall 1: Brief mit neuen Preisen liegt da.',
    {titel: 'Fall 1: Brief liegt da', icon: 'brief', zeilen: [
      {text: 'Nicht sofort zustimmen', cue: 'Klick nicht'},
      {text: 'Neuen Preis aufs Jahr rechnen', cue: 'aufs Jahr'},
      {text: 'BaFin-Vergleich prüfen', cue: 'BaFin-Vergleich'},
      {text: 'Zustimmen, Modell wählen, wechseln', cue: 'entscheidest'},
    ]}),
  folie(K4, 'Fall zwei', 'Fall 2: Mehr gezahlt, nie zugestimmt.',
    {titel: 'Fall 2: Nie zugestimmt', icon: 'wecker', zeilen: [
      {text: 'Mehr gezahlt, nie zugestimmt', cue: 'nie aktiv'},
      {text: 'Musterbrief holen', cue: 'Musterbrief'},
      {text: 'Noch dieses Jahr abschicken', cue: 'dieses Jahr'},
      {text: '2023 verjährt an Silvester', cue: 'Silvester', betont: 'Silvester'},
    ]}),
  folie(K4, 'Fall drei', 'Fall 3: Filiale wirklich nötig.',
    {titel: 'Fall 3: Filiale nötig', icon: 'bank', zeilen: [
      {text: 'Bargeld, Beratung, Papier', cue: 'Bargeld'},
      {text: 'Gebühr kann okay sein', cue: 'Konto mit Gebühr'},
      {text: 'Günstigeres Modell prüfen', cue: 'günstigeres Modell'},
      {text: 'Oft reicht ein kleineres Paket', cue: 'kleineres Paket'},
    ]}),
  folie(K4, 'Fall vier', 'Fall 4: jung, Ausbildung, Studium.',
    {titel: 'Fall 4: Du bist jung', icon: 'doktorhut', zeilen: [
      {text: 'Ausbildung, Studium, unter 25', cue: 'Ausbildung'},
      {text: 'Eigene Konten für junge Leute', cue: 'junge Leute'},
      {text: 'Günstig: höchstens 30 € im Jahr', cue: 'dreißig'},
      {text: 'Mehr? Dann vergleichen', cue: 'lohnt'},
    ]}),
  {key: 'antwort', type: 'image', chapter: K4, cue: 'Und was macht Tom', beat: 'Tom fordert 184 € zurück und eröffnet ein Konto, das nichts kostet.',
    keyword: 'Brief', name: 'Tom antwortet seiner Bank', expected: 'Tom wirft einen Brief ein und hält eine neue Bankkarte', ref: 'schreibt', figur: true,
    change: 'Tom now stands at a yellow mailbox, drops his letter in and holds a new bank card in the other hand, smiling.',
    prompt: `${TOM} He stands next to a simple yellow mailbox on a sunny street, drops his sealed letter to the bank into it and holds a new bank card in his other hand. He smiles confidently.`,
    labels: ['Tom', 'Briefkasten', 'neue Bankkarte'],
    akzente: [{cue: 'hundertvierundachtzig', text: '184 € zurück'}, {cue: 'nicht zu', text: 'nicht zugestimmt'}, {cue: 'eröffnet', text: 'neues Konto: 0 €'}]},
  folie(K4, 'Seine Bank hat ihn gefragt', 'Tom hat geantwortet, nur anders als erwartet.',
    {icon: 'haendedruck', begriff: {text: 'Tom hat geantwortet', cue: 'geantwortet', betont: 'geantwortet'}}),
  folie(K4, 'Wenn dir das Video', 'Abo-Bitte.',
    {icon: 'glocke', begriff: {text: 'FinanzNeo abonnieren', cue: 'abonnier'}}),
];

const nummer = new Map(plan.map((v, i) => [v.key, i + 1]).filter(([k]) => k));
export const visuals = plan.map(({key, ref, ...v}) => (ref ? {...v, ref: nummer.get(ref)} : v));

export const dramaturgie = {
  kapitelFazit: {[K1]: 'Merk dir also', [K2]: 'Kurz gesagt', [K3]: 'Merk dir: Du musst nicht'},
  rechenbeispiel: {
    was: 'Toms Kontogebühren: Jahrespreis, Rückforderung, Wechsel',
    schritte: ['hundertdreißig Euro achtzig im Jahr', 'achtundvierzig Euro im Jahr', 'hundertvierundachtzig Euro, die Tom', 'eintausenddreihundertacht Euro'],
    ueberraschung: 'gehört gar nicht der Bank',
  },
  leitbild: nummer.get('leitbild'),
  fuerDich: {kapitel: K4, faelle: ['Fall eins', 'Fall zwei', 'Fall drei', 'Fall vier']},
};
