import React from 'react';
import {Easing, interpolate, interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {DATEN, DatenBuehne, euroText, skala, zahlText} from '../../../../../../src/design-system/daten';

export const MECHANIC_ID = 'monthly-price-tiles-merge-into-year-bar';
export const VISUAL_TECHNIQUE_ID = 'twelve-month-tiles-close-gaps-left-to-right-with-running-sum-to-year-total';
export const COMPOSITION_FAMILY_ID = 'tiles-to-total-bar';

/**
 * ANIMATION_NARRATIVE
 * START: Toms Konto (Bridge: dieselbe Kontokarte wie auf der Kapitelkarte davor) steht groß in der Mitte.
 *   Bei „zehn Euro neunzig“ rückt sie nach oben links, darunter steht groß „10,90 € im Monat“.
 * MECHANISM: Mit dem Preis liegt die erste Monatskachel „Jan“ da; bei „aufs Jahr“ legen sich die elf weiteren
 *   Kacheln zu je 10,90 € daneben (bis Dez).
 *   Bei „mal zwölf“ erscheint „× 12“; die Kacheln werden von links nach rechts kräftig rot und schließen ihre
 *   Lücken zu einem Balken. Über der Füllkante läuft die Summe mit: 10,90 €, 21,80 €, … – immer exakt n × 10,90 €.
 * CONSEQUENCE: Die zwölf Kacheln sind ein einziger Jahresbalken; die Monate stehen darunter als Skala.
 * RESULT: Bei „hundertdreißig“ steht im Balken groß „130,80 €“ und „im Jahr“.
 *
 * EDITORIAL_VISUAL_NARRATIVE
 * HERO: der Jahresbalken aus zwölf Monatskacheln mit „130,80 € im Jahr“
 * SUPPORT: Kontokarte „Toms Konto“, Monatspreis „10,90 € im Monat“, „× 12“, Monatsnamen
 * SURFACE: Fläche des Videos über DatenBuehne (Regel V3: durchgehend weiß)
 * SHAPE_LANGUAGE: zwölf große flache Kacheln, die zu einem Balken verschmelzen; Breiten aus einer €-Skala; Kamera still
 */
export const ANIMATION_NARRATIVE = {
  START: 'Toms Konto und sein Preis: 10,90 € im Monat',
  MECHANISM: 'Zwölf Monatskacheln zu 10,90 € schließen sich zu einem Jahresbalken zusammen, die Summe zählt mit',
  RESULT: 'Ein Balken: 130,80 € im Jahr',
};

// Beispiel aus dem Skript (Tom ist eine Annahme): 10,90 € im Monat.
const MONATSPREIS = 10.9;
const MONATE = 12;
const MONATS_CENT = Math.round(MONATSPREIS * 100); // 1.090 Cent
const JAHR = (MONATS_CENT * MONATE) / 100; // 130,80 €
if (JAHR !== 130.8) {
  throw new Error('Rechnung muss 10,90 € × 12 = 130,80 € ergeben.');
}
const MONATSNAMEN = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const weich = Easing.bezier(0.33, 0, 0.2, 1);
const p = (frame: number, von: number, bis: number, easing: (t: number) => number = weich) =>
  interpolate(frame, [von, Math.max(von + 1, bis)], [0, 1], {...CLAMP, easing});

// beats: [„Fangen wir mit Toms Konto“, „zehn Euro neunzig“, „aufs Jahr“, „mal zwölf“, „hundertdreißig“]
// — Frames ab Visual-Start. Schätzung bis zum echten Voiceover: 160 Wörter/Min. = 11,25 Frames pro Wort
// plus ca. 8 Frames Pause je Satzende; 34 Wörter ≈ 430 Frames.
const PREVIEW_BEATS = [0, 98, 249, 313, 366];

// Eine €-Skala für Kacheln und Balken: 130,80 € = 1.600 px, ein Monat (10,90 €) = 133,3 px.
const LINKS = 160;
const BREITE = 1600;
const px = skala(JAHR, BREITE);
const MONAT_PX = px(MONATSPREIS);
const LUECKE = 14;
const BALKEN_OBEN = 590;
const BALKEN_HOEHE = 190;
const RUNDUNG = 16;
const PREIS_Y = 385;
const KOPF_Y = 190;

const ROT_HELL = '#ECC8C6'; // DATEN.rot, 35 % auf Weiß
const ROT_TEXT = '#A9413B';

// Überblenden in YouTubeVideo: Das Sequence läuft 8 Frames länger als das Visual sichtbar allein steht.
const UEBERBLENDEN = 8;
const ERGEBNIS_DAUER = 12;
const TEXT_WEG = 5;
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

/** Toms Kontokarte: flache Girokarte in Blau mit Chip. */
const Kontokarte: React.FC = () => (
  <svg width={132} height={86} viewBox="0 0 132 86" style={{display: 'block', flexShrink: 0}}>
    <rect x={2} y={2} width={128} height={82} rx={12} fill={DATEN.blau} />
    <rect x={2} y={20} width={128} height={14} fill="#46698F" />
    <rect x={16} y={46} width={26} height={20} rx={4} fill={DATEN.gold} />
    <path d="M58,52 L112,52 M58,64 L94,64" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
  </svg>
);

export const YouTubeVisual04Animation: React.FC<{beats?: number[]}> = ({beats}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const at = (step: number) => beats?.[step] ?? PREVIEW_BEATS[step];

  // Stufe 1 → 2: Die Kontokarte rückt bei „zehn Euro neunzig“ aus der Mitte nach oben links, der Preis erscheint.
  const umzug = p(frame, at(1), at(1) + 16);
  const preis = p(frame, at(1) + 6, at(1) + 18);

  // Mit dem Preis liegt die erste Monatskachel (Jan) da; bei „aufs Jahr“ legen sich die elf weiteren daneben.
  const kachelAb = Math.max(at(2), at(1) + 26);
  const kachel = (k: number) =>
    k === 0 ? p(frame, at(1) + 14, at(1) + 26) : p(frame, kachelAb + (k - 1) * 3, kachelAb + (k - 1) * 3 + 10);

  // Stufe 4: „mal zwölf“ — „× 12“ erscheint, die Kacheln verschmelzen von links nach rechts.
  // Die Welle endet spätestens beim Wort „hundertdreißig“.
  const malAb = Math.max(at(3), kachelAb + 10 * 3 + 10);
  const mal = p(frame, malAb, malAb + 10);
  const welleDauer = Math.min(48, Math.max(24, at(4) - malAb - 4));
  const schritt = (welleDauer - 8) / (MONATE - 1);
  const verschmolzen = (k: number) => p(frame, malAb + 4 + k * schritt, malAb + 4 + k * schritt + 8);
  const welleEnde = malAb + 4 + welleDauer;

  // Stufe 5: „hundertdreißig“ — das Ergebnis steht im Balken. Liegt das Wort sehr spät, kommt es früher,
  // damit es immer mindestens 15 Frames fertig steht.
  const sichtbarBis = durationInFrames - UEBERBLENDEN;
  // Erst verschwinden die Kachelwerte (5 Frames), dann erscheint das Ergebnis — nie beides übereinander.
  const ergebnisAb = Math.min(Math.max(at(4), welleEnde), sichtbarBis - TEXT_WEG - ERGEBNIS_DAUER - MIN_HALTEN);
  const kachelText = 1 - p(frame, ergebnisAb, ergebnisAb + TEXT_WEG);
  const ergebnis = p(frame, ergebnisAb + TEXT_WEG, ergebnisAb + TEXT_WEG + ERGEBNIS_DAUER);

  // Laufende Summe: immer genau n × 10,90 € für n fertig verschmolzene Monate.
  const anteile = MONATSNAMEN.map((_, k) => verschmolzen(k));
  const fertig = anteile.filter((a) => a >= 0.5).length;
  const summe = (fertig * MONATS_CENT) / 100;
  const fuellKante = LINKS + anteile.reduce((s, a) => s + a, 0) * MONAT_PX;
  const summeSicht = Math.min(p(frame, malAb + 4, malAb + 10), kachelText);

  // Kontokarte + „Toms Konto“: von groß mittig (Skala 1,7) zu klein oben links (Skala 1).
  const kopfSkala = 1.7 - 0.7 * umzug;
  const kopfX = 960 + (LINKS - 960) * umzug;
  const kopfY = 540 + (KOPF_Y - 540) * umzug;

  return (
    <DatenBuehne>
      <div
        style={{
          position: 'absolute',
          left: kopfX,
          top: kopfY,
          transform: `translate(calc(${(-50 * kopfSkala * (1 - umzug)).toFixed(2)}%), -50%) scale(${kopfSkala.toFixed(3)})`,
          transformOrigin: 'left center',
          display: 'flex',
          alignItems: 'center',
          gap: 26,
          whiteSpace: 'nowrap',
        }}
      >
        <Kontokarte />
        <span style={{fontSize: 56, fontWeight: 800, color: DATEN.text, lineHeight: 1.1}}>Toms Konto</span>
      </div>

      {/* Monatspreis, später mit „× 12“ */}
      <div
        style={{
          position: 'absolute',
          left: LINKS,
          top: PREIS_Y,
          transform: `translateY(-50%) translateY(${((1 - preis) * 18).toFixed(1)}px)`,
          opacity: preis,
          display: 'flex',
          alignItems: 'baseline',
          gap: 28,
          whiteSpace: 'nowrap',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <span style={{fontSize: 160, fontWeight: 900, letterSpacing: -3, lineHeight: 1, color: DATEN.text}}>{euroText(MONATSPREIS, 2)}</span>
        <span style={{fontSize: 60, fontWeight: 700, lineHeight: 1, color: DATEN.leise}}>im Monat</span>
      </div>
      <T x={LINKS + BREITE} y={PREIS_Y + 8} groesse={130} gewicht={900} farbe={DATEN.rot} ausrichtung="rechts" sicht={mal} heben={(1 - mal) * 18}>
        × {MONATE}
      </T>

      {/* Sind alle Kacheln verschmolzen, liegt ein durchgehender Balken darunter: keine Haarfugen durch Kantenglättung. */}
      {anteile[MONATE - 1] >= 1 ? (
        <div style={{position: 'absolute', left: LINKS, top: BALKEN_OBEN, width: BREITE, height: BALKEN_HOEHE, borderRadius: RUNDUNG, backgroundColor: DATEN.rot}} />
      ) : null}

      {/* Zwölf Monatskacheln. Jede hat ihren festen Platz auf der Skala (k × 133,3 px); verschmolzen füllt sie ihn lückenlos. */}
      {MONATSNAMEN.map((name, k) => {
        const auf = kachel(k);
        const v = anteile[k];
        // Lücke nur zwischen Kacheln; außen bleibt der Balken bündig. Verschmolzen überlappen Nachbarn 1 px gegen Haarfugen.
        const innenL = k === 0 ? 0 : (LUECKE / 2) * (1 - v);
        const innenR = k === MONATE - 1 ? 0 : (LUECKE / 2) * (1 - v) - v;
        const links = LINKS + k * MONAT_PX + innenL;
        const breite = MONAT_PX - innenL - innenR;
        const radiusL = k === 0 ? RUNDUNG : RUNDUNG * (1 - v);
        const radiusR = k === MONATE - 1 ? RUNDUNG : RUNDUNG * (1 - v);
        const farbe = interpolateColors(v, [0, 1], [ROT_HELL, DATEN.rot]);
        const textFarbe = interpolateColors(v, [0, 1], [ROT_TEXT, '#FFFFFF']);
        return (
          <React.Fragment key={name}>
            <div
              style={{
                position: 'absolute',
                left: links,
                top: BALKEN_OBEN,
                width: breite,
                height: BALKEN_HOEHE,
                borderRadius: `${radiusL}px ${radiusR}px ${radiusR}px ${radiusL}px`,
                backgroundColor: farbe,
                opacity: auf,
                transform: `translateY(${((1 - auf) * 30).toFixed(1)}px)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Zweizeilig, damit „10,90 €“ mit Luft in die 120 px schmale Kachel passt */}
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, color: textFarbe, opacity: kachelText, fontVariantNumeric: 'tabular-nums', lineHeight: 1}}>
                <span style={{fontSize: 40, fontWeight: 900, letterSpacing: -0.5}}>{zahlText(MONATSPREIS, 2)}</span>
                <span style={{fontSize: 34, fontWeight: 800}}>€</span>
              </div>
            </div>
            <T x={LINKS + (k + 0.5) * MONAT_PX} y={BALKEN_OBEN + BALKEN_HOEHE + 42} groesse={34} gewicht={700} farbe={DATEN.leise} ausrichtung="mitte" sicht={auf}>
              {name}
            </T>
          </React.Fragment>
        );
      })}

      {/* Laufende Summe über der Füllkante */}
      {summeSicht > 0 && fertig > 0 ? (
        <T x={Math.min(Math.max(fuellKante, LINKS + 90), LINKS + BREITE - 90)} y={BALKEN_OBEN - 46} groesse={52} gewicht={900} farbe={DATEN.rot} ausrichtung="mitte" sicht={summeSicht}>
          {euroText(summe, 2)}
        </T>
      ) : null}

      {/* Ergebnis im Jahresbalken */}
      <div
        style={{
          position: 'absolute',
          left: LINKS + BREITE / 2,
          top: BALKEN_OBEN + BALKEN_HOEHE / 2,
          transform: `translate(-50%, -50%) translateY(${((1 - ergebnis) * 16).toFixed(1)}px)`,
          opacity: ergebnis,
          display: 'flex',
          alignItems: 'baseline',
          gap: 26,
          whiteSpace: 'nowrap',
          color: '#FFFFFF',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <span style={{fontSize: 132, fontWeight: 900, letterSpacing: -3, lineHeight: 1}}>{euroText(JAHR, 2)}</span>
        <span style={{fontSize: 60, fontWeight: 800, lineHeight: 1}}>im Jahr</span>
      </div>

      <T x={LINKS} y={BALKEN_OBEN + BALKEN_HOEHE + 130} groesse={34} gewicht={600} farbe={DATEN.leise} sicht={preis}>
        Beispiel
      </T>
    </DatenBuehne>
  );
};
