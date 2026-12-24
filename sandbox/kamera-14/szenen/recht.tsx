import React from 'react';
import {auszug, huelle, mitlesen, setze, Wortlaut} from '../../../src/v2/dokument';
import {Form, Leuchtlinie, rund, Text, Verlauf} from '../../../src/v2/form';
import {anschluss, aufBild, Blick, blickAuf, blickfahrt, blickZwischen, sicht} from '../../../src/v2/kamera';
import type {P} from '../../../src/v2/rechnen';
import {Bild, Fuss, lauf} from '../../design-09c2/v2';
import {Probe, QUER, useT} from '../kern';

// Fahrt im echten Gesetzestext, dann Match Cut: Die markierte Stelle ist im nächsten Bild das Leuchtschild der Bank. Amtlicher Wortlaut (§ 5 UrhG)
export const BGB675U = 'Diese Verpflichtung ist unverzüglich, spätestens jedoch bis zum Ende des Geschäftstags zu erfüllen, der auf den Tag folgt, an welchem dem Zahlungsdienstleister angezeigt wurde, dass der Zahlungsvorgang nicht autorisiert ist, oder er auf andere Weise davon Kenntnis erhalten hat.';
export const SATZ = setze(auszug(BGB675U, ['Diese Verpflichtung ist unverzüglich, spätestens jedoch bis zum Ende des Geschäftstags zu erfüllen, der auf den Tag folgt, an welchem dem Zahlungsdienstleister angezeigt wurde, dass der Zahlungsvorgang nicht autorisiert ist,']), {x: 110, y: 340, breite: 940, g: 40});
const F1 = SATZ.finde('unverzüglich'), F2 = SATZ.finde('Ende des Geschäftstags'), F3 = SATZ.finde('der auf den Tag folgt'), H1 = huelle(F1), H2 = {x: F2[0].x - 5, y: F2[0].y, b: F2[0].b + 10, h: F2[0].h}, GELB = '#FFD84D';
export const CUT = 6.4;
if (F2.length !== 1) throw new Error('Match Cut braucht die Stelle in einer Zeile');
const GANZ: Blick = {x: 580, y: 420, z: 0.92};
export const blatt = (t: number): Blick => blickfahrt(t, [{t: 0, halt: 0.5, ...GANZ}, {t: 1.6, halt: 0.9, x: 580, y: H1.y + 40, z: 1.8}, {t: 3.4, halt: 2.2, x: 580, y: H2.y + 60, z: 1.8}, {t: CUT, ...blickAuf(H2, {x: 560, y: 300, b: 800, h: 200}, QUER)}]);
const SCHILD = {x: 660, y: 250, b: 600, h: 600 * (H2.h / H2.b)};
const eck = (b: Blick, k: typeof H2) => { const p: P = aufBild(b, QUER, [k.x, k.y]); return {x: p[0], y: p[1], b: k.b * b.z, h: k.h * b.z}; };
const START = anschluss(eck(blatt(CUT), H2), SCHILD, QUER);
const Blatt: React.FC<{t: number; b: Blick}> = ({t, b}) => { const m1 = mitlesen(lauf(t, 1.5, 2), F1), m2 = mitlesen(lauf(t, 3.4, 4), F2), m3 = mitlesen(lauf(t, 4, 4.6), F3); return (
  <g><rect width={1920} height={1080} fill="#24443F" /><rect width={1920} height={1080} fill="url(#re-l)" /><g transform={sicht(b, QUER)}>
    <path d={rund(22, 26, 1160, 1300, 6)} fill="#03110B" opacity={0.35} /><Form d={rund(0, 0, 1160, 1300, 6)} f="#FBF7EC" s="#E2D8C0" w={5} licht={[-8, -10]} />
    <Text x={110} y={110} g={30} a="start" dick={700} eng={0} f="#7B7462">Bürgerliches Gesetzbuch (BGB)</Text><Text x={110} y={172} g={35} a="start" dick={800} eng={-0.01} f="#1B2430">§ 675u Haftung des Zahlungsdienstleisters für nicht</Text><Text x={110} y={220} g={35} a="start" dick={800} eng={-0.01} f="#1B2430">autorisierte Zahlungsvorgänge</Text><path d="M110 250H1050" stroke="#C9BEA3" strokeWidth={3} />
    {([[F1, m1], [F2, m2], [F3, m3]] as const).flatMap(([f, m], j) => f.map((r, i) => <rect key={`${j}${i}`} x={r.x - 5} y={r.y} width={(r.b + 10) * m[i]} height={r.h} rx={6} fill={GELB} />))}
    <Wortlaut satz={SATZ} /><Text x={110} y={SATZ.hoehe + 404} g={24} a="start" dick={600} eng={0} f="#7B7462">Auszug, gekürzt mit […]. Wortlaut: gesetze-im-internet.de</Text>
  </g></g>); };
const Bank: React.FC<{u: number; b: Blick}> = ({u, b}) => { const h = lauf(u, 0.9, 3.1, 0, 24, (k) => k), nacht = lauf(h, 1, 7) * (1 - lauf(h, 12, 18)), da = lauf(u, 3.1, 3.4); return (
  <g><rect width={1920} height={1080} fill="#8FC4D0" /><rect width={1920} height={1080} fill="#0D1C38" opacity={nacht * 0.9} /><g transform={sicht(b, QUER)}>
    <path d="M-2000 1010V700h260v-120h200v200h180v-260h240v180h200V1010ZM1420 1010V640h200v-160h240v240h200v-140h220v240h1500V1010Z" fill="#5E95A3" /><path d="M-2000 1010H5000V2600H-2000Z" fill="#5C6B70" stroke="#03110B" strokeWidth={8} />
    <Form d={rund(420, 170, 1080, 840, 8)} f="#D9A86A" s="#A8743E" /><Form d="M380 170L960 -10L1540 170Z" f="#B97F48" />
    {[0, 1, 2, 3, 4].map((i) => (i === 2 ? null : <g key={i}><Form d={rund(490 + i * 200, 440, 140, 230, 6)} f={nacht > 0.3 ? '#2A4666' : '#A9DDE2'} w={6} /><path d={`M${560 + i * 200} 444V666M${494 + i * 200} 540h132`} stroke="#03110B" strokeWidth={6} /></g>))}
    <Form d={rund(860, 640, 200, 370, 6)} f="#8A5634" /><path d="M960 646V1006" stroke="#03110B" strokeWidth={7} />
    <rect x={-2000} y={-1500} width={7000} height={4000} fill="#0D1C38" opacity={nacht * 0.45} />
    {/* Uhr läuft einen Tag weiter */}
    <Form d="M890 500a70 70 0 1 0 140 0a70 70 0 1 0 -140 0Z" f="#FBF7EC" w={8} />{[[h / 12 + 0.25, 34, 10], [h % 1, 50, 7]].map(([v, l, w], i) => <path key={i} d={`M960 500L${960 + Math.sin(v * Math.PI * 2) * l} ${500 - Math.cos(v * Math.PI * 2) * l}`} stroke="#03110B" strokeWidth={w} strokeLinecap="round" />)}
    {/* Leuchtschild = markierte Stelle */}
    <path d={rund(SCHILD.x, SCHILD.y, SCHILD.b, SCHILD.h, 7)} fill={GELB} />{lauf(u, 0.25, 0.7) > 0 && <g opacity={lauf(u, 0.25, 0.7)}><Leuchtlinie d={rund(SCHILD.x - 6, SCHILD.y - 6, SCHILD.b + 12, SCHILD.h + 12, 12)} f="#FFB52E" w={6} /><Text x={960} y={SCHILD.y + SCHILD.h / 2 + 17} g={48} f="#3A2A08" eng={0.14}>BANK</Text></g>}
    {/* Geldautomat zeigt das Konto */}
    <Form d={rund(1130, 700, 260, 310, 10)} f="#2B6F78" /><Form d={rund(1156, 726, 208, 128, 8)} f={da > 0.5 ? '#0F4A39' : '#4A1A1E'} w={6} /><Text x={1260} y={778} g={32} dick={800}>{da > 0.5 ? 'wieder da' : 'es fehlen'}</Text><Text x={1260} y={828} g={52} f={da > 0.5 ? '#2CF08F' : '#FF8B7E'}>900 €</Text><path d={rund(1186, 890, 148, 18, 6)} fill="#03110B" /><path d={`M1200 900h120v${62 * da}h-120Z`} fill="#5FBF7F" stroke="#03110B" strokeWidth={5} />
  </g></g>); };
export const Recht: Probe = ({fest}) => {
  const t = useT(), u = t - CUT, nach: Blick = {x: 1010, y: 500, z: 0.78}, bank = fest ? nach : blickZwischen(START, nach, lauf(u, 0.15, 1.9));
  return (
    <Bild b={1920} h={1080} grund="#24443F">
      <Verlauf id="re-l" rund={[0.5, 0.36, 0.75]} stufen={[[0, '#CDEBD9', 0.28], [1, '#03110B', 0.5]]} />
      {fest ? <>{u < 0.3 && <g opacity={1 - lauf(u, 0, 0.3)}><Blatt t={t} b={{x: 580, y: 480, z: 0.8}} /></g>}{u > 0 && <g opacity={lauf(u, 0, 0.3)}><Bank u={u} b={nach} /></g>}</> : u < 0 ? <Blatt t={t} b={blatt(t)} /> : <Bank u={u} b={bank} />}
      <Fuss quer grund="6,22,20" wort={t < 1.5 ? 'Geld weg, und du warst es nicht?' : t < 3.2 ? 'Die Bank muss sofort zahlen …' : t < 9.3 ? '… spätestens am nächsten Geschäftstag.' : 'Nicht erst nach Wochen.'} quelle="§ 675u BGB · ab Meldung · bei Verdacht auf Betrug oder grober Fahrlässigkeit gilt anderes · Beispiel: 900 €" />
    </Bild>
  );
};
