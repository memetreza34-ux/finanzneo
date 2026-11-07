# Daten / Rechenweg

Lena ist ein Rechenbeispiel (`story.reason` im Visual-Index): 20.000 € Tagesgeld, angenommen 2,5 % Zinsen.

| Schritt | Rechnung | Wert |
| --- | --- | --- |
| Zinsen im Jahr | 20.000 € × 2,5 % | 500,00 € |
| Abgeltungsteuer | 500 € × 25 % | 125,00 € |
| Solidaritätszuschlag | 125 € × 5,5 % = 6,875 €, auf Cent abgerundet (§ 4 SolzG) | 6,87 € |
| Steuerabzug ohne Auftrag | 125 € + 6,87 € | 131,87 € |
| Rest ohne Auftrag | 500 € − 131,87 € | 368,13 € |
| Mit Auftrag | 500 € liegen unter dem Sparer-Pauschbetrag von 1.000 € | 500,00 € |

## Anzeige

- Im Bild stehen „500 €“, „368,13 €“ und das gerundete „rund 130 €“ / „rund +130 €“. Das Skript sagt „rund hundertdreißig“.
- Annahmen: ohne Kirchensteuer (Hinweis im Bild), keine weiteren Kapitalerträge, Pauschbetrag nicht anderweitig verbraucht.
- Der Code prüft beim Laden, dass die Rechnung 131,87 € und 368,13 € ergibt.

## Skala

Eine €-Skala für beide Balken: 500 € = 1.600 px (1 € = 3,2 px).

- 368,13 € = 1.178,02 px
- 131,87 € = 421,98 px
- Summe = 1.600 px

Die Balkenhöhe (200 px) ist Gestaltung und trägt keinen Wert.

## Rundung

Nach § 4 SolzG bleiben Bruchteile eines Cents außer Ansatz („Bruchteile eines Cents bleiben außer Ansatz“). Der Soli wird deshalb abgerundet, nicht kaufmännisch gerundet: 6,87 € statt 6,87 €.
