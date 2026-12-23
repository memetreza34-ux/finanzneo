import React from 'react';
import {GRIFFE} from '../../../src/v2/figur';
import {Form, Leuchtlinie, Lichtkegel, rund, Stil, Text, useUid, V2, Verlauf} from '../../../src/v2/form';
import {mische, MIENEN, Person, RUHE} from '../../../src/v2/gesicht';
import {ausgleich, Leib, schreite, STAND, V2_BAU} from '../../../src/v2/leib';
import {mix, mixP, P, seiteFuer, zufall} from '../../../src/v2/rechnen';
import {auf, faellt, reaktion, schwung, stapel} from '../../../src/v2/spiel';
import {traege} from '../../../src/v2/verbindung';
import {Fuss, NEON, ROT} from '../../design-09c2/v2';
import {useT} from '../kern';
import {BEN} from './koerper';

// Langvideo-Format, neues Thema: Ratenkauf. Jede Rate ist klein, tragen muss Ben alle zusammen. Kistenfläche und Gewicht folgen dem Betrag.
const SOPHIE: Person = {haut: '#F6D3B3', haar: '#C2592F', frisur: 'dutt', iris: '#3A7CA5', alter: 0.35, kiefer: 0.35, lippe: '#C24A4A'};
const BODEN = 866, W = [{n: 'Kopfhörer', e: 9, f: '#FFC25A', los: 2.75}, {n: 'Handy', e: 29, f: '#4C8FD6', los: 4.15}, {n: 'Fernseher', e: 49, f: '#E8604F', los: 5.6}].map((x) => { const s = seiteFuer(x.e, 49, 178); return {...x, b: s * 1.24, h: s / 1.24}; });
const Paket: React.FC<{i: number}> = ({i}) => { const {b, h, f, e} = W[i]; return <g><Form d={rund(-b / 2, -h, b, h, 8)} f={f} glanz={b > 100 ? `M${-b / 2 + 16} ${-h + 16}H${-b / 2 + 44}` : undefined} /><Text x={0} y={-h / 2 + (i ? 17 : 13)} g={i ? 52 : 38} f="#03110B">{e} €</Text></g>; };
const Laden: React.FC = () => { const id = useUid(); return <g>
  <Verlauf id={`${id}w`} stufen={[[0, '#0D3B4A'], [1, '#1C6B74']]} /><rect width={1920} height={BODEN} fill={`url(#${id}w)`} /><rect y={BODEN} width={1920} height={240} fill="#123A44" /><path d={`M0 ${BODEN}H1920`} stroke="#03110B" strokeWidth={8} />
  {[0, 1, 2].map((r) => <g key={r}>{new Array(17).fill(0).map((_, i) => { const x = 30 + i * 112 + zufall(`x${r}${i}`) * 24, b = 48 + zufall(`b${r}${i}`) * 44, h = 44 + zufall(`h${r}${i}`) * 58; return <path key={i} d={rund(x, 372 + r * 160 - h, b, h, 6)} fill={['#2F8C8C', '#3F6FA0', '#8A5BB0', '#C98A3C', '#B8534A'][Math.floor(zufall(`f${r}${i}`) * 5)]} stroke="#062028" strokeWidth={5} opacity={0.62} />; })}<rect x={-10} y={372 + r * 160} width={1940} height={18} fill="#0A2C36" /></g>)}
  <Lichtkegel von={[640, -40]} a={[360, BODEN]} b={[1060, BODEN]} o={0.3} breite={70} /><Lichtkegel von={[1420, -40]} a={[1180, BODEN]} b={[1760, BODEN]} o={0.26} breite={70} />
  <g transform="translate(1040 112) scale(0.8)"><Form d={rund(-290, -66, 580, 124, 24)} f="#2A1F5E" /><path d={rund(-272, -48, 544, 88, 16)} fill="none" stroke="#FF8FC7" strokeWidth={5} /><Text x={0} y={22} g={56} f="#FF8FC7">0 € ANZAHLUNG</Text></g>
</g>; };
const Theke: React.FC = () => <g><Form d={rund(1190, 600, 470, 270, 10)} f="#B9793C" /><path d="M1346 640V850M1502 640V850" stroke="#7A4A28" strokeWidth={7} /><Form d={rund(1160, 566, 530, 48, 14)} f="#F4E8D0" /></g>;
/** Wie voll die Arme sind: Summe der Pakete, die schon liegen, 0 bis 87 */
const summe = (t: number) => W.reduce((s, x) => s + (t >= x.los + 0.07 ? x.e : 0), 0);
const gewicht = (t: number) => W.reduce((s, x) => s + x.e * schwung(t, x.los + 0.07, 0.42, {aus: 0, ueber: 0.22}), 0) / 87;
const START = 40, ZIEL = 770, weg = (t: number) => (ZIEL - START) * auf(t, 0, 1.75), zurueck = (t: number) => 74 * auf(t, 6.5, 0.4);
export const Raten: React.FC = () => {
  const t = useT(), g = gewicht(t), k = {...V2_BAU, h: 650, kopf: 0.29, bein: 0.38}, da = auf(t, 1.45, 0.35), traegt = schwung(t, 1.65, 0.5), x = START + weg(t), z = zurueck(t), wo: P = [x, BODEN];
  // Traglage: sinkt mit dem Gewicht. Der Stapel kommt nach und wackelt am Ende
  const lage = (q: number): P => [ZIEL + 158 - gewicht(q) * 26 - zurueck(q), 596 + gewicht(q) * 74 + 5 * Math.sin(q * 2.1)], L = lage(t), sch = traege(lage, t, {hz: 1.15, daempf: 0.13}), wack = (L[0] - sch[0]) * 0.3 + g * g * 2.6 * Math.sin(t * 5.2) * auf(t, 5.8, 0.5);
  const n = W.filter((q) => t >= q.los).length, st = stapel(W.map((q) => q.h), [L[0], L[1]], (i) => wack * (0.4 + i * 0.75) + [0, -2, 2.4][i], (i) => [0, -6, 9][i]);
  const HB = ausgleich(k, wo, {...schreite(weg(t), 150, {...STAND, fL: [-52 - z * auf(t, 6.5, 0.4), -Math.sin(auf(t, 6.5, 0.4) * Math.PI) * 26], fR: [54, 0], gewicht: -0.1}, 1, da), kopf: 3 * da - g * 4}, 0.6, {an: L, last: 0.44 * g}).H;
  // Sophie holt das nächste Paket hinter der Theke hervor und legt es oben auf
  const nr = t < W[0].los + 0.45 ? 0 : t < W[1].los + 0.45 ? 1 : 2, q = W[nr], hol = nr ? W[nr - 1].los + 0.45 : 1.2, oben: P = [st[nr].p[0], st[nr].p[1] - 16], vor = auf(t, hol, 0.5), gib = schwung(t, q.los - 0.6, 0.58, {aus: 0.05, ueber: 0}), leg = t < q.los, zieh = auf(t, q.los + 0.04, 0.4), ende = auf(t, 6.1, 0.4);
  const pk: P = leg ? mixP(mixP([1360, 720], [1290, 548], vor), oben, gib) : [oben[0], oben[1]], sH = (s: number): P => mixP([pk[0] + (s < 0 ? -0.12 : 0.36) * q.b + (leg ? 0 : zieh * 40), pk[1] + 7 + (leg ? 0 : 4)], s < 0 ? [1290, 556] : [1420, 556], leg ? 0 : zieh);
  const streck = gib * (leg ? 1 : 1 - zieh), kS = {...V2_BAU, h: 690, kopf: 0.27, schulter: 0.2, bauch: 0.05, arm: 0.07}, sL = mixP(sH(-1), [1290, 556], ende), sR = mixP(sH(1), [1420, 556], ende);
  const r = reaktion(t, W[2].los + 0.1, 1.2), an = auf(t, 1.1, 0.4); let mB = mische({...MIENEN.froh, blick: [0.8, -0.1] as P}, {...MIENEN.lacht, blick: [0.85, 0.3] as P}, an); mB = mische(mB, {...RUHE, blick: [0.8, 0.2] as P, bogen: 0.1, braueL: [0.7, -6] as P, braueR: [0.7, -6] as P}, auf(t, W[1].los + 0.15, 0.3)); mB = mische(mB, {...MIENEN.erschrocken, blick: [0.8, -0.5] as P}, r.auge); mB = mische(mB, {...MIENEN.sorge, zaehne: 1, auf: 0.3, blick: [0.7, 0.3] as P}, auf(t, 6.7, 0.4));
  const mS = mische({...MIENEN.froh, blick: [-0.8, 0.3] as P}, {...MIENEN.lacht, blick: [-0.9, 0.1] as P}, Math.max(auf(t, 1.5, 0.3) * (1 - auf(t, 5, 0.3)), ende)), su = summe(t), pop = W.reduce((s, y) => s + (t > y.los + 0.07 ? Math.exp(-9 * (t - y.los - 0.07)) : 0), 0);
  const stap = <g>{W.map((_, i) => { if (i >= n) return null; const f = faellt(t, {ab: W[i].los, hoehe: 16, prall: 0.15}), c = f.stauch * 0.07; return <g key={i} transform={`translate(${st[i].p[0]} ${st[i].p[1] - f.hoch}) rotate(${st[i].winkel}) scale(${1 + c} ${1 - c})`}><Paket i={i} /></g>; })}</g>;
  const ruheL: P = [x + 34 + 70 * Math.cos(weg(t) / 48), 640], ruheR: P = [x + 40 - 70 * Math.cos(weg(t) / 48), 640];
  // Solange Sophie unter die Theke greift, liegen Paket und Arme dahinter
  const unten = t < W[2].los && vor < 0.92, ware = <>{leg && vor > 0 && t > hol && t < W[2].los && <g transform={`translate(${pk[0]} ${pk[1]}) rotate(${mix(0, st[nr].winkel, gib)})`}><Paket i={nr} /></g>}{(['L', 'R'] as const).map((s) => <Leib key={s} nur={s} p={SOPHIE} wo={[1400 - streck * 26, BODEN]} k={kS} dreh={-0.5} H={{gewicht: -0.7 * streck, neig: -11 * streck, rund: -10 * streck}} kl={{oben: '#E9F1F4', unten: '#2D3440', bund: '#C9D8D8'}} zL={{p: sL, winkel: 176}} zR={{p: sR, winkel: 178}} gL={mische(GRIFFE.flach, GRIFFE.offen, leg ? 0 : 1 - zieh)} gR={mische(GRIFFE.flach, GRIFFE.offen, leg ? 0 : 1 - zieh)} />)}</>;
  return <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{background: '#0D3B4A'}}><Stil {...V2} w={6}><Laden />
    <g transform={`translate(300 ${mix(-150, 178, schwung(t, 0.95, 0.5, {aus: 0}))})`}><Form d={rund(-240, -124, 480, 232, 26)} f="#0F5A45" /><Text x={0} y={-60} g={38} f="#A5F3CF" dick={700} eng={-0.01}>Deine Raten im Monat</Text><g transform={`translate(0 68) scale(${1 + 0.16 * pop})`}><Text x={0} y={0} g={128} f={su > 60 ? '#FF7A84' : '#F4FFF9'}>{su} €</Text></g></g>
    {t > 6.2 && <Leuchtlinie d="M130 268H470" w={7} bis={auf(t, 6.2, 0.5)} f={ROT} />}
    <Leib p={SOPHIE} wo={[1400 - streck * 26, BODEN]} k={kS} dreh={-0.5} schaut={-0.55 - 0.1 * streck} H={{gewicht: -0.7 * streck, neig: -11 * streck, rund: -10 * streck, kopf: -3 * streck + 4 * ende, ...(vor < 1 && t < 5.2 ? {rund: 12 * Math.sin(vor * Math.PI)} : {})}} m={mS} kl={{oben: '#E9F1F4', unten: '#2D3440', bund: '#C9D8D8', vorn: <Form d="M-80 -150Q0 -170 86 -150V90H-80Z" f="#8A5BB0" w={5} />}} ohneArme />
    {unten && ware}<Theke />
    <Leib p={BEN} wo={wo} k={k} dreh={0.6} schaut={0.68 + 0.08 * an} H={{...HB, hebL: g * 0.5, rund: HB.rund - g * 6}} m={{...mB, lid: Math.max(mB.lid, r.blinzeln)}} kl={{oben: '#4C8FD6', unten: '#3A3F55', kragen: '#9CC4EE'}} vorn="L" zL={{p: mixP(ruheL, [L[0] - 26, L[1] + 26], traegt), winkel: mix(76, 4, traegt)}} zR={{p: mixP(ruheR, [L[0] + 40, L[1] + 24], traegt), winkel: mix(84, 0, traegt)}} gL={mische(GRIFFE.greift, GRIFFE.flach, traegt)} gR={mische(GRIFFE.greift, GRIFFE.flach, traegt)} zwischen={stap} />
    {!unten && ware}
  </Stil><Fuss quer wort={t < W[0].los + 0.1 ? 'Kopfhörer: nur 9 Euro im Monat.' : t < W[1].los + 0.1 ? 'Handy: nur 29 Euro im Monat.' : t < W[2].los + 0.1 ? 'Fernseher: nur 49 Euro im Monat.' : <>Tragen musst du <tspan fill={NEON}>alle.</tspan></>} quelle="Erfundene Raten · Fläche und Gewicht der Pakete entsprechen dem Betrag" grund="3,18,24" /></svg>;
};
