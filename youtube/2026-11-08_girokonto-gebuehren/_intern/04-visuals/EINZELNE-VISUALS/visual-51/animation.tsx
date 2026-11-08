import React from 'react';
import {Easing, Img, interpolate, interpolateColors, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {DATEN, DatenBuehne, euroText, skala, useFlaeche} from '../../../../../../src/design-system/daten';

export const MECHANIC_ID = 'yearly-fee-slab-redirected-from-bank-to-savings-stack';
export const VISUAL_TECHNIQUE_ID = 'red-fee-slab-turns-green-leaves-bank-arrow-ten-year-slabs-stack-plus-refund-block';
export const COMPOSITION_FAMILY_ID = 'savings-stack-column';

/**
 * ANIMATION_NARRATIVE
 * START: Toms Kontokosten im Jahr: „Altes Konto“ mit rotem Jahresstück 130,80 €, ein rot gestrichelter Pfeil
 *   führt zur Bank („an die Bank“). Tom steht als Marke am alten Konto.
 * MECHANISM: Bei „vergleicht“ erscheint darunter „Neues Konto“ als leere Kontur, bei „nichts kostet“ steht 0 € daneben, bei „wechselt“
 *   springt Tom hinüber. Bei „null Euro“ wird das rote Jahresstück grün, verlässt den Weg zur Bank und
 *   landet als erstes Stück einer Säule „bleibt bei Tom“.
 * CONSEQUENCE: Bei „zehn Jahren“ fallen neun weitere gleich große Jahresstücke darauf, der Wert zählt
 *   Jahr für Jahr exakt bis 1.308 €. Bei „hundertvierundachtzig“ legt sich der dunkelgrüne Block „184 € zurück“
 *   obendrauf, der Wert zählt auf 1.492 €.
 * RESULT: Bei „fast eintausendfünfhundert“ umfasst eine Klammer die ganze Säule, „1.492 €“ wird dunkelgrün,
 *   daneben „fast 1.500 €“.
 *
 * EDITORIAL_VISUAL_NARRATIVE
 * HERO: die wachsende grüne Säule und der Zähler daneben
 * SUPPORT: alte/neue Kontozeile, Bank-Icon als Ziel der alten Kosten, Klammer „10 Jahre“
 * SURFACE: Fläche des Videos über DatenBuehne und useFlaeche (Regel V3: durchgehend weiß)
 * SHAPE_LANGUAGE: ein flaches Jahresstück als Einheit; alle Höhen aus einer €-Skala, keine Kamera
 */
export const ANIMATION_NARRATIVE = {
  START: 'Altes Konto: rotes Jahresstück 130,80 € fließt jedes Jahr an die Bank',
  MECHANISM: 'Bei „null Euro“ wird das Stück grün und bleibt bei Tom; zehn gleiche Jahresstücke stapeln sich zu 1.308 €',
  RESULT: 'Dazu 184 € zurück: Säule und Zähler zeigen 1.492 €, fast 1.500 €',
};

// Beispielrechnung (Annahme, story.reason): 10,90 € × 12 = 130,80 € im Jahr; 10 Jahre = 1.308 €;
// zurückgefordert 4 € × 46 Monate = 184 €; zusammen 1.492 €.
const JAHR = Math.round(10.9 * 12 * 100) / 100; // 130,80 €
const JAHRE = 10;
const ZEHN_JAHRE = Math.round(JAHR * JAHRE * 100) / 100; // 1.308 €
const ZURUECK = 4 * 46; // 184 €
const SUMME = Math.round((ZEHN_JAHRE + ZURUECK) * 100) / 100; // 1.492 €
if (JAHR !== 130.8 || ZEHN_JAHRE !== 1308 || ZURUECK !== 184 || SUMME !== 1492) {
  throw new Error('Rechnung muss 130,80 €, 1.308 €, 184 € und 1.492 € ergeben.');
}

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const weich = Easing.bezier(0.33, 0, 0.2, 1);
const p = (frame: number, von: number, bis: number, easing: (t: number) => number = weich) =>
  interpolate(frame, [von, bis], [0, 1], {...CLAMP, easing});

// beats: [„Schauen wir“, „vergleicht“, „nichts kostet“, „wechselt“, „null Euro“, „zehn Jahren“, „hundertvierundachtzig“,
//         „fast eintausendfünfhundert“] — Frames ab Visual-Start.
// Schätzung bis zum echten Voiceover: 160 Wörter/Min. = 11,25 Frames pro Wort + 8 Frames je Satzende,
// 65 Wörter = rund 795 Frames.
const PREVIEW_BEATS = [0, 98, 188, 230, 362, 426, 580, 678];

// Eine €-Skala für die ganze Säule: 1.492 € = 720 px. Ein Jahresstück (130,80 €) = 63,1 px, 184 € = 88,8 px.
const px = skala(SUMME, 720);
const STUECK_H = px(JAHR);
const BLOCK_H = px(ZURUECK);
const STUECK_B = 480;
const SAEULE_X = 1000;
const BODEN = 960;
const stueckOben = (i: number) => BODEN - (i + 1) * STUECK_H;
const BLOCK_OBEN = BODEN - JAHRE * STUECK_H - BLOCK_H;
const SAEULE_OBEN = BLOCK_OBEN; // 240

const LINKS = 160;
const ALT_Y = 295;
const NEU_Y = 475;
const LABEL_ABSTAND = 38;
const WERT_X = LINKS + STUECK_B + 32;
const BANK_X = 1640;
// Startlage: Kopf und Zeilen um 190 px tiefer, damit der Anfangszustand vertikal mittig steht.
const VERSATZ = 190;

const GRUEN_TIEF = '#35664A';
const ROT_TEXT = '#A9413B';
const UEBERBLENDEN = 8;
const ERGEBNIS_DAUER = 12;
const MIN_HALTEN = 15;

type Ausrichtung = 'links' | 'mitte' | 'rechts';
const T: React.FC<{
  x: number;
  y: number;
  groesse: number;
  gewicht?: number;
  farbe?: string;
  ausrichtung?: Ausrichtung;
  sicht?: number;
  heben?: number;
  children: React.ReactNode;
}> = ({x, y, groesse, gewicht = 800, farbe = DATEN.text, ausrichtung = 'links', sicht = 1, heben = 0, children}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(${ausrichtung === 'mitte' ? '-50%' : ausrichtung === 'rechts' ? '-100%' : '0'}, -50%) translateY(${heben.toFixed(1)}px)`,
      opacity: sicht,
      fontSize: Math.max(DATEN.minText, groesse),
      fontWeight: gewicht,
      color: farbe,
      lineHeight: 1.1,
      whiteSpace: 'nowrap',
      letterSpacing: groesse >= 80 ? -1.5 : 0,
      fontVariantNumeric: 'tabular-nums',
    }}
  >
    {children}
  </div>
);

/** Klammer neben der Säule: senkrechter Strich mit zwei Enden. */
const Klammer: React.FC<{x: number; oben: number; unten: number; sicht: number; farbe: string; oeffnetNachRechts?: boolean}> = ({
  x,
  oben,
  unten,
  sicht,
  farbe,
  oeffnetNachRechts = false,
}) => {
  const hoehe = (unten - oben) * sicht;
  const mitte = (oben + unten) / 2;
  const ende = oeffnetNachRechts ? -1 : 1;
  return (
    <svg width={40} height={unten - oben + 8} style={{position: 'absolute', left: x - 20, top: oben - 4, overflow: 'visible', opacity: sicht > 0 ? 1 : 0}}>
      <path
        d={`M${20 - 14 * ende},${mitte - oben + 4 - hoehe / 2} L20,${mitte - oben + 4 - hoehe / 2} L20,${mitte - oben + 4 + hoehe / 2} L${20 - 14 * ende},${mitte - oben + 4 + hoehe / 2}`}
        fill="none"
        stroke={farbe}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const YouTubeVisual51Animation: React.FC<{beats?: number[]}> = ({beats}) => {
  const frame = useCurrentFrame();
  const flaeche = useFlaeche();
  const {durationInFrames} = useVideoConfig();
  const at = (step: number) => beats?.[step] ?? PREVIEW_BEATS[step];

  // „vergleicht“: neues Konto als leere Kontur. „nichts kostet“: 0 €. „wechselt“: Tom springt hinüber.
  const neuAb = at(1);
  const neu = p(frame, neuAb, neuAb + 14);
  const nullWertAb = Math.max(at(2), neuAb + 10);
  const nullWert = p(frame, nullWertAb, nullWertAb + 12);
  const wechselAb = Math.max(at(3), nullWertAb + 10);
  const wechsel = p(frame, wechselAb, wechselAb + 16, Easing.bezier(0.45, 0, 0.25, 1));

  // „null Euro“: Das rote Stück wird grün und verlässt den Weg zur Bank.
  const nullAb = Math.max(at(4), wechselAb + 16);
  const gruen = p(frame, nullAb, nullAb + 12);
  // Kopf und Kontozeilen stehen anfangs mittig und rücken bei „null Euro“ nach oben, damit unten Platz für den Zähler entsteht.
  const versatz = VERSATZ * (1 - p(frame, nullAb, nullAb + 18));
  const flugAb = nullAb + 18;
  const flug = p(frame, flugAb, flugAb + 32, Easing.bezier(0.45, 0, 0.25, 1));
  const bankWeg = p(frame, nullAb, nullAb + 14);
  const zaehlerEin = p(frame, flugAb + 28, flugAb + 40);

  // „zehn Jahren“: neun weitere Stücke fallen nacheinander, je 7 Frames versetzt, 14 Frames Fall.
  const stapelAb = Math.max(at(5), flugAb + 30);
  const fallAb = (i: number) => stapelAb + (i - 1) * 7;
  const FALL = 14;
  let gelandet = 1; // Der Zähler erscheint erst, wenn das erste Stück gelandet ist.
  for (let i = 1; i < JAHRE; i++) if (frame >= fallAb(i) + FALL) gelandet = i + 1;
  const stapelEnde = fallAb(JAHRE - 1) + FALL;
  const zehnKlammer = p(frame, stapelEnde, stapelEnde + 14);

  // „hundertvierundachtzig“: der Block legt sich obendrauf, der Wert zählt auf 1.492 €.
  const blockAb = Math.max(at(6), stapelEnde + 10);
  const block = p(frame, blockAb, blockAb + 18, Easing.bezier(0.5, 0, 0.75, 0));
  const blockZaehlen = p(frame, blockAb + 18, blockAb + 40);

  // „fast eintausendfünfhundert“: Ergebnis, notfalls früher, damit es mindestens 15 Frames steht.
  const sichtbarBis = durationInFrames - UEBERBLENDEN;
  const ergebnisAb = Math.min(Math.max(at(7), blockAb + 40), sichtbarBis - ERGEBNIS_DAUER - MIN_HALTEN);
  const ergebnis = p(frame, ergebnisAb, ergebnisAb + ERGEBNIS_DAUER);

  // Zähler: Jahr für Jahr exakt (130,80 € … 1.308 €), dann ganzzahlig bis 1.492 €.
  const zaehlerWert = blockZaehlen > 0 ? ZEHN_JAHRE + ZURUECK * blockZaehlen : JAHR * gelandet;
  const zaehlerText =
    blockZaehlen > 0
      ? euroText(Math.round(zaehlerWert))
      : Number.isInteger(Math.round(zaehlerWert * 100) / 100)
        ? euroText(zaehlerWert)
        : euroText(zaehlerWert, 2);
  const zaehlerFarbe = interpolateColors(ergebnis, [0, 1], [DATEN.text, GRUEN_TIEF]);

  const unterzeile = blockZaehlen > 0 ? 'in 10 Jahren + 184 € zurück' : gelandet === 1 ? 'jedes Jahr' : `in ${gelandet} Jahren`;
  const unterzeileWechsel = blockZaehlen > 0 ? blockAb + 18 : gelandet >= 2 ? fallAb(1) + FALL : flugAb + 28;
  const unterzeileSicht = p(frame, unterzeileWechsel, unterzeileWechsel + 10);

  const altSicht = 1 - 0.65 * gruen;
  const stueckFarbe = interpolateColors(gruen, [0, 1], [DATEN.rot, DATEN.gruen]);
  // Weg des Stücks: erst auf dem alten Weg zur Bank nach rechts, dann biegt es nach unten in Toms Säule ab.
  const stueckX = interpolate(flug, [0, 0.6, 1], [LINKS, SAEULE_X, SAEULE_X], CLAMP);
  const stueckY = interpolate(flug, [0, 0.35, 1], [ALT_Y + versatz, ALT_Y + versatz, stueckOben(0)], CLAMP);
  const tomY = ALT_Y - LABEL_ABSTAND + (NEU_Y - ALT_Y) * wechsel - 40 * 4 * wechsel * (1 - wechsel);

  return (
    <DatenBuehne>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${versatz.toFixed(1)}px)`}}>
      <div style={{position: 'absolute', left: LINKS, top: 150, transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', gap: 22, whiteSpace: 'nowrap'}}>
        <span style={{fontSize: 40, fontWeight: 700, lineHeight: 1.1, color: DATEN.leise}}>Toms Kontokosten im Jahr</span>
        <span
          style={{
            padding: '4px 18px',
            borderRadius: 999,
            border: `3px solid ${DATEN.neutral}`,
            fontSize: 32,
            fontWeight: 700,
            lineHeight: 1.1,
            color: DATEN.leise,
          }}
        >
          Beispiel
        </span>
      </div>

      {/* Zeile „Altes Konto“ */}
      <T x={LINKS} y={ALT_Y - LABEL_ABSTAND} groesse={44} gewicht={800} sicht={altSicht}>
        Altes Konto
      </T>
      <div
        style={{
          position: 'absolute',
          left: LINKS,
          top: ALT_Y,
          width: STUECK_B,
          height: STUECK_H,
          boxSizing: 'border-box',
          borderRadius: 10,
          border: `3px dashed ${DATEN.neutral}`,
          opacity: flug > 0 ? altSicht : 0,
        }}
      />
      <T x={WERT_X} y={ALT_Y + STUECK_H / 2} groesse={60} gewicht={900} farbe={ROT_TEXT} sicht={altSicht}>
        {euroText(JAHR, 2)}
      </T>

      {/* Weg der alten Kosten: zur Bank. Verschwindet bei „null Euro“. */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - bankWeg}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M940,${ALT_Y + STUECK_H / 2} L${BANK_X - 110},${ALT_Y + STUECK_H / 2}`} stroke={DATEN.rot} strokeWidth={6} strokeDasharray="18 14" strokeLinecap="round" />
          <path
            d={`M${BANK_X - 128},${ALT_Y + STUECK_H / 2 - 22} L${BANK_X - 96},${ALT_Y + STUECK_H / 2} L${BANK_X - 128},${ALT_Y + STUECK_H / 2 + 22}`}
            fill="none"
            stroke={DATEN.rot}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <T x={(940 + BANK_X - 110) / 2} y={ALT_Y + STUECK_H / 2 - 52} groesse={40} gewicht={800} farbe={ROT_TEXT} ausrichtung="mitte">
          an die Bank
        </T>
        <Img
          src={staticFile('icons/fluent-3d/bank.png')}
          style={{position: 'absolute', left: BANK_X - 80, top: ALT_Y + STUECK_H / 2 - 80, width: 160, height: 160}}
        />
      </div>

      {/* Zeile „Neues Konto“: leere Kontur, 0 € */}
      <T x={LINKS} y={NEU_Y - LABEL_ABSTAND} groesse={44} gewicht={800} sicht={neu} heben={(1 - neu) * 14}>
        Neues Konto
      </T>
      <div
        style={{
          position: 'absolute',
          left: LINKS,
          top: NEU_Y,
          width: STUECK_B,
          height: STUECK_H,
          boxSizing: 'border-box',
          borderRadius: 10,
          border: `4px dashed ${interpolateColors(gruen, [0, 1], [DATEN.neutral, DATEN.gruen])}`,
          backgroundColor: flaeche.grund,
          opacity: neu,
        }}
      />
      <T
        x={WERT_X}
        y={NEU_Y + STUECK_H / 2}
        groesse={60}
        gewicht={900}
        farbe={interpolateColors(gruen, [0, 1], [DATEN.leise, GRUEN_TIEF])}
        sicht={nullWert}
        heben={(1 - nullWert) * 14}
      >
        {euroText(0)}
      </T>

      {/* Tom als Marke: steht am Konto, das er nutzt. */}
      <div
        style={{
          position: 'absolute',
          left: LINKS + 300,
          top: tomY,
          transform: 'translateY(-50%)',
          padding: '4px 20px',
          borderRadius: 999,
          backgroundColor: DATEN.text,
          color: '#FFFFFF',
          fontSize: 34,
          fontWeight: 800,
          lineHeight: 1.15,
        }}
      >
        Tom
      </div>
      </div>

      {/* Zähler: was bei Tom bleibt */}
      <T x={LINKS} y={640} groesse={44} gewicht={800} farbe={GRUEN_TIEF} sicht={zaehlerEin}>
        bleibt bei Tom
      </T>
      <T x={LINKS - 4} y={742} groesse={132} gewicht={900} farbe={zaehlerFarbe} sicht={zaehlerEin}>
        {zaehlerText}
      </T>
      <T x={LINKS} y={842} groesse={44} gewicht={700} farbe={DATEN.leise} sicht={zaehlerEin * unterzeileSicht} heben={(1 - unterzeileSicht) * 10}>
        {unterzeile}
      </T>
      <div
        style={{
          position: 'absolute',
          left: LINKS,
          top: 930,
          transform: `translateY(-50%) translateY(${((1 - ergebnis) * 14).toFixed(1)}px)`,
          opacity: ergebnis,
          padding: '6px 26px',
          borderRadius: 999,
          backgroundColor: GRUEN_TIEF,
          color: '#FFFFFF',
          fontSize: 52,
          fontWeight: 900,
          lineHeight: 1.15,
          whiteSpace: 'nowrap',
        }}
      >
        fast {euroText(1500)}
      </div>

      {/* Säule: Boden-Linie */}
      <div style={{position: 'absolute', left: SAEULE_X - 20, top: BODEN, width: STUECK_B + 40, height: 6, borderRadius: 3, backgroundColor: DATEN.text, opacity: zaehlerEin}} />

      {/* Jahresstücke 2–10 fallen von oben auf die Säule */}
      {Array.from({length: JAHRE - 1}, (_, k) => {
        const i = k + 1;
        const t = p(frame, fallAb(i), fallAb(i) + FALL, Easing.bezier(0.5, 0, 0.75, 0));
        if (t <= 0) return null;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: SAEULE_X,
              top: stueckOben(i) - 220 * (1 - t),
              width: STUECK_B,
              height: STUECK_H,
              boxSizing: 'border-box',
              borderRadius: 10,
              border: `3px solid ${flaeche.grund}`,
              backgroundColor: DATEN.gruen,
              opacity: Math.min(1, t * 2.5),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: 32,
              fontWeight: 800,
              whiteSpace: 'nowrap',
            }}
          >
            Jahr {i + 1}
          </div>
        );
      })}

      {/* Das erste Stück: dasselbe Objekt wie im alten Konto, wird grün und wandert in die Säule. */}
      <div
        style={{
          position: 'absolute',
          left: stueckX,
          top: stueckY,
          width: STUECK_B,
          height: STUECK_H,
          boxSizing: 'border-box',
          borderRadius: 10,
          border: `3px solid ${flaeche.grund}`,
          backgroundColor: stueckFarbe,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          fontSize: 32,
          fontWeight: 800,
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{opacity: flug}}>Jahr 1</span>
      </div>

      {/* 184 € zurück fällt obendrauf */}
      {block > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: SAEULE_X,
            top: BLOCK_OBEN - 260 * (1 - block),
            width: STUECK_B,
            height: BLOCK_H,
            boxSizing: 'border-box',
            borderRadius: 10,
            border: `3px solid ${flaeche.grund}`,
            backgroundColor: GRUEN_TIEF,
            opacity: Math.min(1, block * 2.5),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontSize: 44,
            fontWeight: 900,
            whiteSpace: 'nowrap',
          }}
        >
          {euroText(ZURUECK)} zurück
        </div>
      ) : null}

      {/* Klammer „10 Jahre“ rechts neben den zehn Stücken */}
      <Klammer x={SAEULE_X + STUECK_B + 26} oben={stueckOben(JAHRE - 1)} unten={BODEN} sicht={zehnKlammer} farbe={DATEN.gruen} />
      <T x={SAEULE_X + STUECK_B + 56} y={(stueckOben(JAHRE - 1) + BODEN) / 2 - 26} groesse={44} gewicht={900} farbe={GRUEN_TIEF} sicht={zehnKlammer}>
        10 Jahre
      </T>
      <T x={SAEULE_X + STUECK_B + 56} y={(stueckOben(JAHRE - 1) + BODEN) / 2 + 26} groesse={34} gewicht={700} farbe={DATEN.leise} sicht={zehnKlammer}>
        je {euroText(JAHR, 2)}
      </T>

      {/* Ergebnis: Klammer um die ganze Säule, links zum Zähler hin */}
      <Klammer x={SAEULE_X - 34} oben={SAEULE_OBEN} unten={BODEN} sicht={ergebnis} farbe={GRUEN_TIEF} oeffnetNachRechts />
    </DatenBuehne>
  );
};
