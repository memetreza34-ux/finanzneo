# YouTube — Dramaturgie V4 (`finanzneo-youtube-quality-v4`)

> **ALTSYSTEM.** Gilt nur für bestehende Projekte dieses Systems, nicht für neue Videos. Neue Langvideos: `docs/LANGVIDEO-STIL.md`. Rangfolge: `PRODUKTION.md`.

> Arman, 08.11.2026: Regeln aus der Finanzbär-Analyse übernehmen (`docs/FINANZBAER-ANALYSE.md`).
> Bei Widersprüchen gilt `youtube/PRODUKTIONSSTANDARD.md`. V4 schließt alle Regeln aus V3 ein (Belege, Bildmix, Animation, Cover).
> `youtube:create` legt neue Projekte mit V4 an. Ältere Projekte werden nicht rückwirkend migriert.

## Warum

Finanzbär ist uns nicht durch Grafik voraus, sondern durch Substanz und Aufbau: lange Skripte, eine Rechnung, die durchs Video trägt, ein Satz zum Mitnehmen am Ende jedes Abschnitts und ein klarer Schluss für die eigene Situation. V4 macht das für jedes neue Video prüfbar.

## Die Regeln

| Regel | Was `youtube:validate` prüft |
|---|---|
| **Tempo** | Haltezeiten und Hook werden mit 160 Wörtern/Min geschätzt, dem Tempo der Kanalstimme seit 08.11.2026. |
| **Länge** | Ziel 1.600–2.200 Wörter, also 10–14 Minuten. Kürzer nur mit `kurzWeil`, wenn das Thema nicht mehr hergibt. Lieber kürzer als gestreckt. |
| **Erst Wert, dann Bitte** | Bis zum Ende des ersten Inhaltskapitels gibt es weder eine Abo-Bitte noch einen gesprochenen Hinweis wie „keine Anlageberatung“. Der Hinweis steht in der Beschreibung (`05-publishing/sources-disclaimer.txt`). Am Ende darf beides kurz vorkommen. |
| **Kapitelkarte** | Jedes Kapitel nach dem Hook beginnt mit einer Kapitelkarte: Folienform `kapitel: {nummer, text, cue}`, eine dunkle Fläche mit Nummer und Titel. |
| **Zwischenfazit** | Jedes Kapitel außer Hook und letztem endet mit einem Satz zum Mitnehmen. Sein Cue steht in der zweiten Hälfte des Kapitels. |
| **Rechenbeispiel** | Eine Rechnung läuft durch das Video: mindestens 3 Schritte in mindestens 2 Inhaltskapiteln und eine Stelle, an der sie überrascht. Ohne Rechnung braucht es `null` und eine Begründung, etwa bei einer Betrugsmasche. |
| **Leitbild** | Ein Bild kommt wieder: in mindestens 3 Kapiteln, als Fortsetzung (`ref`) desselben Bildes. Die Szene entwickelt sich also weiter, statt nur wiederholt zu werden. Ohne Leitbild braucht es `null` und eine Begründung. |
| **Was das für dich heißt** | Das letzte Kapitel löst das Thema für die eigene Situation auf: mindestens 2 Fälle wie „Wenn du Student bist …“, klar als Beispiel und nicht als Beratung. |

## Im Visual-Plan

```js
const K0 = 'Hook — Lena und die fehlenden 130 Euro';
const K1 = 'Kapitel 1 — Das steht dir zu';
const K2 = 'Kapitel 2 — So holst du es dir';
const K3 = 'Kapitel 3 — Was das für dich heißt';

export const dramaturgie = {
  // kurzWeil: 'Thema trägt nur 7 Minuten',            // nur wenn unter 1.600 Wörtern
  kapitelFazit: {
    [K1]: 'Merk dir also',                               // Cue des Mitnehm-Satzes am Kapitelende
    [K2]: 'Kurz gesagt',
  },
  rechenbeispiel: {
    was: 'Lenas 20.000 € auf dem Tagesgeld',
    schritte: ['fünfhundert Euro Zinsen', 'hundertdreißig Euro weg', 'behält Lena alles'],
    ueberraschung: 'mehr als eine Monatsmiete',
  },
  // rechenbeispiel: null, rechenbeispielWeil: '…',
  leitbild: 1,                                           // Bildnummer; spätere Bilder setzen ref auf dieses oder seine Fortsetzung
  // leitbild: null, leitbildWeil: '…',
  fuerDich: {kapitel: K3, faelle: ['Wenn du Student bist', 'Wenn du schon Rentner bist']},
};

// Kapitelkarte als erstes Visual jedes Kapitels nach dem Hook:
folie(K1, 'Kapitel eins', 'Kapitelkarte 1', {kapitel: {nummer: 1, text: 'Das steht dir zu', cue: 'Kapitel eins'}}),
```

Cues sind wörtliche Stellen aus `1-script/script.txt`, wie bei Folien und Belegen. Danach:

```bash
node scripts/youtube-plan-anwenden.mjs youtube/<Projekt>
npm run youtube:validate -- youtube/<Projekt>
```

## Bewusst nicht geprüft

- **Inhalt der Sätze:** Ob ein Zwischenfazit wirklich zusammenfasst und ein Fall wirklich zur Situation passt, prüft der Mensch beim Skript.
- **Fester Sendeplan:** ein Tag und eine Uhrzeit pro Woche ist eine Planungsregel, keine Prüfung am Projekt.
- **Hinweis als Einblendung im Video:** Er steht vorerst nur in der Beschreibung. Eine kleine Einblendung im Bild kann später dazukommen.
