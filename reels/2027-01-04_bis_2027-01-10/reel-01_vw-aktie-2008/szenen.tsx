import React from 'react';
import {c, EXPO, lauf, mix, rein, schwung} from '../../../src/shorts/kern';
import {zufall} from '../../../src/v2/rechnen';
import {bahn, n} from '../gemeinsam';
import {Kam, Optik} from '../raum/buehne';
import {fahrt, V3} from '../raum/mehr';
import {auto, Autos, Boden, Buehnenlift, FEST, FREI, Garage, K3, Krallen, Kurbel, Kurstafel, LACK, Laterne, Leutchen, Licht, mitte, Planen, platz, Schein, Schranke, Stadt, Tafel} from './welt';

export type Plan = Record<'war' | 'wert' | 'hoch' | 'gewettet' | 'faellt' | 'leihst' | 'verkaufst' | 'zweih' | 'fuenfz' | 'kaufst' | 'gibst' | 'behaeltst' | 'steigt' | 'zurueck' | 'egal' | 'gehoert' | 'sonntag' | 'porsche' | 'vierund' | 'weitere' | 'zwanzig' | 'frei' | 'sechs' | 'verliehen' | 'dreizehn' | 'muessten' | 'montag' | 'kaum' | 'freitag' | 'zweihz' | 'dienstag' | 'tausend' | 'dann' | 'aufloesen' | 'markt' | 'mittwoch' | 'stuerzt' | 'autos' | 'nichts' | 'nur' | 'muss' | 'fast' | 'ende', number>;
export type Bild3 = {kam: Kam; optik: Optik; himmel: string; bild: React.ReactNode};
const ABEND = '#8A6FA8', OPTIK: Optik = {linie: 5, linieFern: 2.2, fern: [55, 130], tusche: '#0B1024', vignette: 0.34, ao: 0.7, aoRadius: 0.8, glut: 0.55};
const alle = n(100).map((i) => auto(i)), frei = alle.slice(0, FREI), fest = alle.slice(FREI, FREI + FEST), rest = alle.slice(FREI + FEST);
/** Höhe der Bühne: 1 m je 60 €, überall gleich */
const H = (euro: number) => 0.9 + euro / 60;

/** 1 · Die Bühne hebt ein Auto über alle Bürotürme */
const Oben: React.FC<{h: number; s: number}> = ({h, s}) => <><Licht nach={[0, h * 0.6, 0]} feld={26} /><Boden /><Stadt z={-34} /><Buehnenlift h={h} stufen={11} f={LACK[0]} wackel={Math.sin(s * 5) * 0.012} dreh={14} />{[-9, 9].map((x) => <Laterne key={x} p={[x, 0, 3]} />)}</>;
export const turmhoch = (s: number, T: Plan): Bild3 => { const h = bahn(s, [[-0.4, 5], [T.war, 14], [T.wert + 0.9, 47]]); return {himmel: ABEND, optik: {...OPTIK, fokus: 16, blende: 5, linie: 6},
  kam: fahrt(s, [[-0.5, [-6.5, h - 2.2, 12], [0, h + 0.3, 0], 46], [T.war, [-7, h - 1.4, 13.5], [0, h - 0.5, 0], 48], [T.wert + 0.9, [-9, h + 7, 22], [0, h - 5, 0], 54]], 0.16), bild: <Oben h={h} s={s} />}; };
/** 2 · Unten drehen die, die auf fallend gewettet haben, selbst an der Kurbel */
export const kurbeln = (s: number, T: Plan): Bild3 => { const w = (s - T.hoch) * 210, h = 8 + (s - T.hoch) * 2.6, pfeil = rein(s, T.gewettet, 0.4); return {himmel: ABEND, optik: {...OPTIK, fokus: 11, blende: 5, linie: 7},
  kam: fahrt(s, [[T.hoch - 0.3, [-5.6, 3.4, 14.5], [0, 3.4, 0], 50], [T.gewettet, [-2, 2.6, 15.5], [0, 3.1, 0], 50], [T.faellt + 0.6, [1.5, 2.6, 17], [0, 2.9, 0], 48]], 0.2),
  bild: <><Licht nach={[0, 0, 0]} feld={16} /><Boden /><Stadt z={-34} /><Buehnenlift p={[0, 0, -4.4]} h={h} stufen={5} f={LACK[0]} />
    {[-1, 1].map((x) => <Kurbel key={x} p={[x * 2.5, 0, -0.5]} w={x * w} />)}
    <Leutchen s={s} orte={[-1, 1].flatMap((x) => [0, 1].map((i) => { const a = (w * Math.PI) / 180 + i * 2.4; return {p: [x * (3.5 - i * 2.1), 0.14 * Math.sin(a), 1.5 + i * 0.3] as V3, d: x * (i ? 150 : -150) + Math.sin(a) * 8, f: ['#C24A3A', '#33405F', '#4F7F5B', '#7A4F8A'][(x + 1) + i]}; }))} />
    <Leutchen s={s} orte={n(3).map((i) => ({p: [(i - 1) * 2.4, 0, 4.4 + (i % 2) * 0.5] as V3, d: (i - 1) * -12, f: ['#D9A441', '#2F6F9F', '#E9E4D6'][i]}))} />
    {n(3).map((i) => <group key={i} position={[(i - 1) * 2.4 + 0.62, 0.2 + pfeil * 0.5, 4.9 + (i % 2) * 0.5]} rotation={[0, 0, Math.sin(s * 5 + i * 2) * 0.06]} scale={Math.max(0.01, pfeil)}><Tafel p={[0, 0, 0]} b={1.25} h={1.25} hoch={1.5} name="wettschild" zeichne={(k, B, Hh) => { k.fillStyle = '#FFF4DC'; k.fillRect(0, 0, B, Hh); k.fillStyle = '#D8323C'; k.beginPath(); k.moveTo(400, 120); k.lineTo(624, 120); k.lineTo(624, 520); k.lineTo(800, 520); k.lineTo(512, 900); k.lineTo(224, 520); k.lineTo(400, 520); k.fill(); }} /></group>)}</>}; };

// 3 · Die Wette auf einem freien Stück Parkplatz: Besitzer links hinten, du in der Mitte, Käufer rechts
const DU: V3 = [0.2, 0, 3.4], BES: V3 = [-4.6, 0, -6], KAE: V3 = [5, 0, -4.6];
const weg2 = (a: V3, b: V3, k: number): V3 => a.map((x, i) => mix(x, b[i], k)) as V3;
const blick = (a: V3, b: V3) => (Math.atan2(-(b[2] - a[2]), b[0] - a[0]) * 180) / Math.PI;
type Fahrtstueck = [ab: number, bis: number, von: V3, nach: V3];
const faehrt = (s: number, st: Fahrtstueck[]): {p: V3; d: V3} => { let q = st[0]; for (const x of st) if (s >= x[0]) q = x; const k = lauf(s, q[0], q[1], 0, 1); return {p: weg2(q[2], q[3], k), d: [0, blick(q[2], q[3]), 0]}; };
const HALT: V3 = [-1.4, 0, 0.6], VERK: V3 = [3.4, 0, -2.4], GAR: V3 = [-4.6, 0, -6];
/** Geld liegt als Stapel. Schein i wandert von a nach b */
const Geld: React.FC<{s: number; ab: number; von: V3; nach: V3; zahl: number; start?: number}> = ({s, ab, von, nach, zahl, start = 0}) => <>{n(zahl).map((i) => { const k = lauf(s, ab + i * 0.12, ab + 0.5 + i * 0.12, 0, 1), q = weg2(von, nach, k); return <Schein key={i} p={[q[0], q[1] + (i + start) * 0.1 * k + (1 - k) * i * 0.1 + Math.sin(k * Math.PI) * 2.2, q[2]]} d={[0, k * 200 + 20 + i * 4, Math.sin(k * Math.PI) * 24]} />; })}</>;
const Wettplatz: React.FC<{s: number; tor: number; leer?: number; kurs: number; f?: string; froh?: number; children?: React.ReactNode}> = ({s, tor, leer, kurs, f, froh = 0, children}) => <><Licht nach={[0, 0, -2]} feld={17} /><Boden /><Stadt z={-40} /><Garage p={[BES[0], 0, BES[2]]} tor={tor} leer={leer} /><Kurstafel p={[1.3, 0, -9.4]} wert={kurs} gr={1.15} hoch={3.6} f={f} />
  <Leutchen s={s} orte={[{p: [-1.6, 0, -6.2], d: 25, f: '#7A4F8A'}, {p: [KAE[0] - 0.2, 0, KAE[2] - 0.6], d: -25, f: '#4F7F5B'}]} /><Leutchen s={s} orte={[{p: [DU[0], froh * Math.abs(Math.sin(s * 8)) * 0.35, DU[2]], d: 14, f: '#F0B43A', k: 1.12}]} />
  {[[-7.6, 2], [7.4, 1]].map(([x, z]) => <Laterne key={x} p={[x, 0, z]} />)}{children}</>;
export const leihen = (s: number, T: Plan): Bild3 => { const a = faehrt(s, [[T.leihst - 0.1, T.leihst + 1.0, GAR, HALT], [T.verkaufst - 0.15, T.verkaufst + 0.7, HALT, VERK]]); return {himmel: ABEND, optik: {...OPTIK, fokus: 17, blende: 4, linie: 6}, kam: fahrt(s, [[T.leihst - 1.6, [-9, 6.2, 12], [-1.2, 1.8, -3.2], 46], [T.zweih + 1.2, [5.5, 6.6, 14], [0, 2.1, -3], 46]]),
  bild: <Wettplatz s={s} tor={bahn(s, [[T.leihst - 1.3, 0], [T.leihst - 0.5, 1]])} kurs={200}><Autos orte={[{...a, f: LACK[0]}]} /><Geld s={s} ab={T.zweih - 0.5} von={[KAE[0], 1.4, KAE[2]]} nach={[2.1, 0.06, 3.8]} zahl={4} /></Wettplatz>}; };
export const faellt = (s: number, T: Plan): Bild3 => { const a = faehrt(s, [[T.kaufst, T.kaufst + 0.75, VERK, HALT], [T.gibst, T.gibst + 0.9, HALT, GAR]]), b = s > T.behaeltst - 0.3; return {himmel: ABEND, optik: {...OPTIK, fokus: 14, blende: 4, linie: 6}, kam: fahrt(s, [[T.fuenfz - 1.3, [6.4, 3.4, 9.5], [0.8, 4.0, -5], 48], [T.kaufst - 0.2, [6.8, 5.2, 13], [0.2, 2.6, -3], 47], [T.behaeltst + 0.9, [2.2, 2.6, 12.2], [1.3, 1.7, 0], 42]]),
  bild: <Wettplatz s={s} tor={1} kurs={bahn(s, [[T.fuenfz - 0.9, 200], [T.fuenfz + 0.3, 150]])} f="#FF8A73" froh={c((s - T.behaeltst) * 3)}><Autos orte={[{...a, f: LACK[0]}]} /><Geld s={s} ab={T.kaufst - 0.2} von={[2.1, 0.06, 3.8]} nach={[KAE[0] + 1, 0.06, KAE[2] + 1.8]} zahl={3} /><Schein p={[2.1, 0.06 + schwung(s, T.behaeltst - 0.1) * 1.9 * (b ? 1 : 0), 3.8]} d={[b ? 62 * rein(s, T.behaeltst - 0.1, 0.5) : 0, 20 - 20 * rein(s, T.behaeltst - 0.1, 0.5), 0]} g={1 + 0.5 * rein(s, T.behaeltst - 0.1, 0.5)} /></Wettplatz>}; };
export const steigt = (s: number, T: Plan): Bild3 => { const kurs = bahn(s, [[T.steigt - 0.1, 200], [T.zurueck, 340], [T.egal + 0.7, 610], [T.gehoert, 780]], false), leer = c((s - T.gehoert + 0.3) * 3) * (0.55 + 0.45 * Math.sin(s * 8)), g = s > T.gehoert - 0.35; return {himmel: '#7A4F6E', optik: {...OPTIK, fokus: g ? 11 : 13, blende: 5, linie: 7},
  kam: g ? fahrt(s, [[T.gehoert - 0.4, [-3.2, 2.7, 4.8], [-4.2, 1.7, -5.6], 46], [T.gehoert + 1.7, [-4.0, 2.4, 2.4], [-4.4, 1.6, -6], 46]]) : fahrt(s, [[T.steigt - 0.4, [2.6, 1.2, 7.4], [1.2, 4.2, -7], 52], [T.gehoert, [-1.8, 1.0, 6.4], [1.2, 5.0, -8], 56]]),
  bild: <Wettplatz s={s} tor={1} leer={g ? leer : 0} kurs={kurs} f="#FF6A5C" froh={g ? 0 : 0.7}><Geld s={s} ab={-9} von={[0, 0, 0]} nach={[2.1, 0.06, 3.8]} zahl={4} /></Wettplatz>}; };

// 4 · Der ganze Parkplatz: 100 Autos
const Schilder: React.FC<{p?: number; ni?: number; fr?: number}> = ({p = 0, ni = 0, fr = 0}) => { const tf = (z: number, x: number, k: number, name: string, a: string, b: string, f: string, hg: string, br = 9) => k > 0.01 && <group position={[x, (1 - k) * -7, z]}><Tafel p={[0, 0, 0]} b={br} h={4.4} hoch={3.4} name={name} zeichne={(q, B, Hh) => { q.fillStyle = hg; q.fillRect(0, 0, B, Hh); mitte(q, a, B / 2, Hh * 0.27, 118, f, 800); mitte(q, b, B / 2, Hh * 0.66, b.length > 5 ? 196 : 236, f); }} /></group>;
  return <>{tf(platz(60)[2] + 2.6, 0, p, 'sPorsche', 'Porsche', 'rund 74 %', '#FFFDF6', '#2F3F86', 13)}{tf(platz(20)[2] - 2.8, 3, ni, 'sNds', 'Niedersachsen', '20 %', '#1B1408', '#F5C531', 9)}{tf(3.6, -5.4, fr, 'sFrei', 'zu kaufen', 'unter 6 %', '#06281A', '#3CE59A', 7)}</>; };
const Markt: React.FC<{s: number; decke: (i: number) => number; kralle: (i: number) => number; schein?: number; feld?: number; nach?: V3; ohne?: number; children?: React.ReactNode}> = ({s, decke, kralle, schein = 0, feld = 42, nach = [0, 0, -30], ohne = 0, children}) => <><Licht nach={nach} feld={feld} /><Boden /><Stadt />
  <Autos orte={[...frei.slice(ohne), ...fest, ...rest.filter((_, i) => decke(i) < 0.98)]} /><Planen orte={rest.map((o, i) => ({...o, zu: decke(i)}))} /><Krallen orte={fest.map((o, i) => ({...o, zu: kralle(i)}))} />
  {schein > 0.01 && frei.map((o, i) => <group key={i} position={[o.p[0], 0.05, o.p[2]]}>{[-1.28, 1.28].map((x) => <K3 key={x} m={[0.14, 0.05, 5]} p={[x, 0, 0]} f="#3CE59A" s={{leucht: 0.4 + schein * 1.2}} r={0} />)}<K3 m={[2.7, 0.05, 0.14]} p={[0, 0, 2.5]} f="#3CE59A" s={{leucht: 0.4 + schein * 1.2}} r={0} /></group>)}
  {[-15.4, 15.4].flatMap((x) => [-6, -22, -40, -58].map((z) => <Laterne key={`${x}${z}`} p={[x, 0, z]} />))}<group position={[0, 0, 0]}>{children}</group>{s < 0 && null}</>;
const welle = (s: number, ab: number, i: number) => EXPO(c((s - ab - (73 - i) * 0.021) / 0.5));
export const porsche = (s: number, T: Plan): Bild3 => { const ab = T.vierund - 2.1; return {himmel: '#A38BB8', optik: {...OPTIK, linie: 5, linieFern: 2.6, fokus: 0},
  kam: fahrt(s, [[T.sonntag - 0.3, [-9, 3.2, 9], [-1, 1.6, -12], 50], [T.porsche + 0.5, [-7, 14, 14], [0, 0, -22], 52], [ab + 1.7, [-3, 40, 20], [0, 0, -33], 50], [T.weitere, [0, 47, 14], [0, 0, -34], 50]]),
  bild: <Markt s={s} decke={(i) => welle(s, ab, i)} kralle={() => 0}><Schilder p={schwung(s, T.vierund - 0.1)} /></Markt>}; };
export const nieder = (s: number, T: Plan): Bild3 => ({himmel: '#A38BB8', optik: {...OPTIK, linie: 6, linieFern: 2.6, fokus: 0},
  kam: fahrt(s, [[T.weitere - 0.2, [0, 47, 14], [0, 0, -34], 50], [T.zwanzig + 0.2, [7, 19, 13], [1, 0.6, -13], 48], [T.frei - 0.3, [6, 16, 13], [1, 0.6, -11], 48], [T.sechs + 0.6, [-9, 10, 23], [-3.6, 2.2, -1.5], 46]]),
  bild: <Markt s={s} decke={() => 1} kralle={(i) => c(schwung(s, T.zwanzig - 0.35 + i * 0.045))} schein={rein(s, T.frei, 0.5)}><Schilder p={1} ni={schwung(s, T.zwanzig - 0.1)} fr={schwung(s, T.sechs - 0.35)} /></Markt>});
/** 13 Leute müssen zurückgeben, was sie nicht haben: rote Umrisse, leer */
const reihe13 = (i: number): V3 => [(i % 7) * 2.05 - 6.15 + (i > 6 ? 1.02 : 0), 0, 8.6 + Math.floor(i / 7) * 2.4];
export const dreizehn = (s: number, T: Plan): Bild3 => ({himmel: '#8D6B93', optik: {...OPTIK, linie: 6, fokus: 0},
  kam: fahrt(s, [[T.verliehen - 0.3, [8, 6.5, 19], [0.5, 1.4, 4], 48], [T.dreizehn - 0.1, [2, 12, 27], [0, 0.3, 5.2], 50], [T.muessten + 1.6, [-4, 10, 27], [0, 0.4, 5.4], 48]]),
  bild: <Markt s={s} decke={() => 1} kralle={() => 1} schein={1} nach={[0, 0, 0]} feld={22}><Schilder p={1} ni={1} fr={0} />
    <Leutchen s={s} orte={n(13).map((i) => { const k = schwung(s, T.dreizehn - 1.2 + i * 0.09), q = reihe13(i); return {p: [q[0], k > 0 ? 0 : -9, q[2]] as V3, k: Math.max(0.01, k), d: s > T.muessten ? 180 + Math.sin(i * 3) * 14 : Math.sin(i * 7) * 20}; })} /></Markt>});
export const montag = (s: number, T: Plan): Bild3 => { const nah = s > T.kaum - 0.25; return {himmel: '#9FB4D6', optik: {...OPTIK, linie: 7, fokus: nah ? 9 : 14, blende: 5},
  kam: nah ? fahrt(s, [[T.kaum - 0.3, [5.6, 2.0, 7.4], [0.2, 1.4, 1.6], 46], [T.kaum + 2.2, [2.6, 1.7, 7.8], [-0.4, 1.4, 1.6], 44]]) : fahrt(s, [[T.montag - 0.2, [-4.6, 3.4, -7], [-1, 1.2, 7], 50], [T.kaum, [2.4, 4.2, -8.4], [-1.5, 0.9, 5], 52]]),
  bild: <Markt s={s} decke={() => 1} kralle={() => 1} schein={1} nach={[0, 0, 0]} feld={20}>
    <Leutchen s={s} orte={n(13).map((i) => { const a = reihe13(i), z = platz(i % 6), k = lauf(s, T.montag + 0.1 + zufall(`m${i}`) * 0.7, T.montag + 1.9 + zufall(`m${i}`) * 0.6, 0, 1), ziel: V3 = [z[0] + (i > 5 ? 0.75 : -0.6) + (i === 12 ? 1.4 : 0), 0, 3.4 + (i > 5 ? 1.1 : 0) + (i === 12 ? 0.9 : 0)]; return {p: weg2([a[0], 0, a[2] + 5], ziel, k), lauf: k < 0.98 ? 1 : 0.55, d: 180 + Math.sin(i * 5 + (k >= 0.98 ? s * 3 : 0)) * 18}; })} /></Markt>}; };
/** Drei Tage, drei Bühnen, ein Maßstab: Freitag 210, Dienstag über 1.005 in der Spitze, Mittwoch 512 */
const TAGE: [string, string, number][] = [['Freitag', 'rund 210 €', -6.4], ['Dienstag', 'über 1.000 €', 0], ['Mittwoch', '512 €', 6.4]];
const Tage: React.FC<{s: number; h: number[]; schild: number[]; wackel?: number}> = ({s, h, schild, wackel = 0}) => <><Licht nach={[0, 6, 0]} feld={26} tag={1} /><Boden /><Stadt z={-46} />{TAGE.map(([a, b, x], i) => <group key={a}>{h[i] > 0 && <Buehnenlift p={[x, 0, 0]} h={h[i]} stufen={i === 1 ? 8 : 5} f={LACK[0]} wackel={i ? wackel : 0} dreh={-24} />}{schild[i] > 0.01 && <group position={[x, 0, 3.4]} scale={Math.max(0.01, schild[i])}><Tafel p={[0, 0, 0]} b={5.3} h={2.6} hoch={0.4} name={`tag${i}`} zeichne={(k, B, Hh) => { k.fillStyle = '#FFF4DC'; k.fillRect(0, 0, B, Hh); mitte(k, a, B / 2, Hh * 0.27, 128, '#33405F', 800); mitte(k, b, B / 2, Hh * 0.66, i === 1 ? 152 : 178, i ? '#C22F2A' : '#141B30'); }} /></group>}</group>)}{s < 0 && null}</>;
export const kurse = (s: number, T: Plan): Bild3 => { const h2 = bahn(s, [[T.dienstag - 0.2, H(210)], [T.tausend + 0.3, H(1005)]]); return {himmel: '#8FB3D9', optik: {...OPTIK, linie: 6, fokus: 0, vignette: 0.26},
  kam: fahrt(s, [[T.freitag - 0.3, [-9.5, 4, 15], [-5.6, 3.2, 0], 44], [T.zweihz + 0.9, [-9, 4.4, 17], [-4.6, 3.4, 0], 46], [T.tausend + 0.2, [-7, 7, 34], [-2.3, 8.4, 0], 50], [T.tausend + 1.6, [-5, 9, 35], [-2.3, 8.6, 0], 50]]),
  bild: <Tage s={s} h={[H(210), s > T.dienstag - 0.4 ? h2 : 0, 0]} schild={[schwung(s, T.freitag + 0.1), schwung(s, T.dienstag), 0]} wackel={Math.sin(s * 14) * 0.02} />}; };
/** Porsche löst Verträge auf: Schranke auf, einige Planen weg, Autos rollen heraus */
export const aufgeloest = (s: number, T: Plan): Bild3 => { const LOS = [9, 10, 8, 11, 7, 12], ab = (j: number) => T.markt - 0.6 + j * 0.28; const raus = LOS.map((i, j) => { const o = rest[i], k = lauf(s, ab(j), ab(j) + 2.2, 0, 1), gasse = o.p[2] + 5.1; return k < 0.25 ? {...o, p: [o.p[0], 0, o.p[2] + k * 20] as V3} : {...o, p: [mix(o.p[0], 17, (k - 0.25) / 0.75), 0, gasse] as V3, d: [0, 0, 0] as V3}; }); return {himmel: '#A9A4D0', optik: {...OPTIK, linie: 6, fokus: 0},
  kam: fahrt(s, [[T.dann - 0.3, [-9, 13, -2], [0, 0.5, -26], 50], [T.aufloesen + 0.5, [-3, 9, -5], [3, 0.5, -25], 48], [T.mittwoch, [3, 8.5, -4], [8, 0.8, -23], 52]]),
  bild: <><Licht nach={[0, 0, -26]} feld={30} tag={1} /><Boden /><Stadt /><Autos orte={[...frei, ...fest, ...raus]} an /><Planen orte={rest.map((o, i) => { const j = LOS.indexOf(i); return {...o, zu: j < 0 ? 1 : 1 - EXPO(c((s - T.aufloesen + 0.4 - j * 0.1) / 0.6))}; })} /><Krallen orte={fest.map((o) => ({...o, zu: 1}))} /><Schranke p={[14, 0, -24.4]} auf={rein(s, T.markt - 0.7, 0.6)} />{[-15.4, 15.4].flatMap((x) => [-22, -40].map((z) => <Laterne key={`${x}${z}`} p={[x, 0, z]} an={0} />))}</>}; };
export const sturz = (s: number, T: Plan): Bild3 => { const h = bahn(s, [[T.stuerzt - 0.1, H(1005)], [T.stuerzt + 0.62, H(490)], [T.stuerzt + 0.85, H(512)]]); return {himmel: '#8FB3D9', optik: {...OPTIK, linie: 6, fokus: 0, vignette: 0.26},
  kam: fahrt(s, [[T.mittwoch - 0.4, [10, 17, 26], [4.6, 13, 0], 50], [T.stuerzt, [10, 16, 27], [4.4, 12, 0], 50], [T.stuerzt + 0.8, [8, 7, 32], [1.4, 7.6, 0], 50]]),
  bild: <Tage s={s} h={[H(210), H(1005), h]} schild={[1, 1, schwung(s, T.stuerzt + 0.5)]} wackel={Math.sin(s * 22) * 0.05 * c(1.4 - (s - T.stuerzt))} />}; };
/** Dasselbe Auto wie vorher: Drehteller, nichts ist anders */
export const gleich = (s: number, T: Plan): Bild3 => ({himmel: '#C98F78', optik: {...OPTIK, linie: 7, linieFern: 3, fokus: 8, blende: 6},
  kam: fahrt(s, [[T.autos - 0.3, [-4.6, 1.5, 10.6], [0, 1.1, 0], 44], [T.nur, [4.6, 3.2, 10.8], [0, 1.1, 0], 44]], 0.16),
  bild: <><Licht nach={[0, 0, 0]} feld={10} /><Boden /><Stadt z={-30} /><W3Teller s={s} /><Autos orte={[{p: [0, 0.3, 0], d: [0, 30 + s * 34, 0], f: LACK[0]}]} an />{[-6, 6].map((x) => <Laterne key={x} p={[x, 0, -5]} />)}</>});
const W3Teller: React.FC<{s: number}> = ({s}) => <group rotation={[0, (s * 34 * Math.PI) / 180, 0]}><K3 m={[5.6, 0.28, 3]} p={[0, 0.14, 0]} f="#E9E4D6" /><K3 m={[5.7, 0.1, 3.1]} p={[0, 0.1, 0]} f="#C24A3A" /></group>;
/** Ein einziges freies Auto, alle stehen drum herum. Rückzug auf den gesperrten Platz */
export const gedraenge = (s: number, T: Plan): Bild3 => { const o: V3 = [platz(4)[0], 0, 6.5]; return {himmel: '#A47C9E', optik: {...OPTIK, linie: 6, fokus: 0},
  kam: fahrt(s, [[T.nur - 0.3, [4.4, 3.6, 13.5], [0, 1.4, 6], 44], [T.muss, [2, 7, 19], [0, 1.2, 4], 48], [T.ende, [-2, 25, 28], [0, 0, -14], 52]]),
  bild: <Markt s={s} decke={() => 1} kralle={() => 1} ohne={6} nach={[0, 0, -10]} feld={30}><Autos orte={[{p: [0, 0, o[2]], d: [0, 24, 0], f: LACK[0]}]} an />
    <Leutchen s={s} orte={n(13).map((i) => { const w = (i / 13) * 6.283 + 0.2, r = 3.1 + (i % 2) * 0.9; return {p: [Math.cos(w) * r * 1.1, 0, o[2] + Math.sin(w) * r] as V3, d: 270 - (w * 180) / Math.PI, lauf: 0.5}; })} /></Markt>}; };
export const titelbild = (): Bild3 => ({himmel: '#8A5F9A', optik: {...OPTIK, linie: 7, linieFern: 3, fokus: 0, vignette: 0.42}, kam: {pos: [-6.8, 17.6, 15.5], ziel: [0.3, 20.0, 0], fov: 52, hoch: -0.02},
  bild: <><Licht nach={[0, 14, 0]} feld={26} /><Boden /><Stadt z={-30} /><Buehnenlift h={19.5} stufen={7} f={LACK[0]} dreh={22} wackel={-0.05} /></>});
