# Kapitel und Dramaturgie

Qualitätsregel V4 (`docs/YOUTUBE-DRAMATURGIE-V4.md`). Zeiten geschätzt aus der Wortzahl (1.625 Wörter, 160 Wörter/Min, rund 10:10 plus 15 s Endkarte).

1. **Hook (0:00, ~16 s):** Tom, 34, bekommt Post: Konto wird teurer, „Bitte stimmen Sie zu“. Offene Frage: Was passiert, wenn ich nicht zustimme? Teaser: Er bekommt Geld zurück.
2. **Kapitel 1, Was dein Konto wirklich kostet (~0:16):** 10,90 € × 12 = 130,80 €; Warentest: knapp 130 € im Schnitt, 0 bis 780 €, nur 12 bedingungslos kostenlos, günstig ≤ 60 € (junge Leute ≤ 30 €); Nebenkosten; Entgeltaufstellung (§ 10 ZKG); Rückblende 2019: Erhöhung 6,90 → 10,90 € per „gilt als Zustimmung“. **Fazit:** aufs Jahr rechnen, mit 60 € vergleichen.
3. **Kapitel 2, Ohne dein Ja kein neuer Preis (~2:29):** BGH 2021 (Schweigen ≠ Zustimmung), BGH 2024 (Nutzung ≠ Einverständnis, 192 € zurück, keine Dreijahreslösung); **Überraschung:** Ein Teil von Toms Gebühren gehört nicht der Bank, 4 € × 12 = 48 €/Jahr; BGH 2025: drei Jahre Verjährung, 2026 rückwirkend bis 1.1.2023: 46 × 4 € = 184 €; Frist Silvester; Zustimmung seit 2021 prüfen; Musterbrief; Schlichtung kostenlos und hemmt die Verjährung. **Kommentarfrage (~5:38, 56 %).** **Fazit:** ohne ausdrückliches Ja kein neuer Preis, drei Jahre rückwirkend.
4. **Kapitel 3, Auch die Bank darf Nein sagen (~5:46):** Kündigung durch die Bank mit mindestens 2 Monaten (§ 675h BGB), Kunde jederzeit; besser vergleichen: BaFin-Kontenvergleich; Kontowechselhilfe (§§ 20, 22 ZKG) in drei Schritten; Zustimmung für die Zukunft ohne Verzicht auf die Vergangenheit (VZ Hamburg). Tom wechselt: 1.308 € in zehn Jahren + 184 € = fast 1.500 €. **Fazit:** vergleichen statt nur Nein sagen.
5. **Kapitel 4, Was das für dich heißt (~8:32):** Fall 1 Brief liegt da; Fall 2 nie zugestimmt (vor Silvester handeln); Fall 3 Filiale wirklich nötig; Fall 4 jung. Payoff: Tom fordert zurück, stimmt nicht zu, wechselt. Abo-Bitte erst hier. Endkarte 15 s automatisch.

## Für den Visual-Plan (`export const dramaturgie`)

```js
kapitelFazit: {[K1]: 'Merk dir also', [K2]: 'Kurz gesagt', [K3]: 'Merk dir: Du musst nicht'},
rechenbeispiel: {
  was: 'Toms Kontogebühren: Jahrespreis, Rückforderung, Wechsel',
  schritte: ['hundertdreißig Euro achtzig im Jahr', 'achtundvierzig Euro im Jahr', 'hundertvierundachtzig Euro, die Tom', 'eintausenddreihundertacht Euro'],
  ueberraschung: 'gehört gar nicht der Bank',
},
leitbild: 1,   // Tom mit dem Brief der Bank: Hook → K2 (Brief von 2019 mit Kleingedrucktem) → K3/K4 (Tom antwortet)
fuerDich: {kapitel: K4, faelle: ['Fall eins', 'Fall zwei', 'Fall drei', 'Fall vier']},
```

## Belege (mind. 6 bei 10 min Sprechzeit, erster in Kapitel 1)

1. Stiftung Warentest, Girokonto im Test (Kapitel 1): „knapp 130 Euro“, „780“, „zwölf“
2. BGH-Pressemitteilung 088/2021 (Kapitel 2): Schweigen als Annahme
3. BGH-Pressemitteilung 219/2024 (Kapitel 2): „Die Nutzung des Girokontos allein ist deshalb kein Ausdruck des Einverständnisses“
4. BGH-Pressemitteilung 102/2025 (Kapitel 2): drei Jahre, § 195 BGB
5. § 675h BGB (Kapitel 3): „zwei Monate nicht unterschreiten“
6. § 22 ZKG (Kapitel 3): „innerhalb von zwei Geschäftstagen“
7. Optional § 10 ZKG (Kapitel 1): Entgeltaufstellung „unentgeltlich“
