import React from 'react';
import {AbsoluteFill} from 'remotion';
import {c, SANFT, Timing, useSekunde, zeiten} from '../../src/shorts/kern';
import {norm} from '../../src/shorts/kern';
import {Bahn, Einer, Fassade, Kurssturz, Leer, Nudeln, Plan, Puppenhaus, Schreibtisch, Tafel, Verkaeufer} from './szenen';
import {Ton} from './ton';
import {K, Quelle} from './welt';
import Z from './timing.json';

// LANGVIDEO „Wo sind die 37 Milliarden hin?“ (SAP). Stand 02.01.2027: Anfangssequenz zur Abnahme. Fakten: ./quellen.md, Regie: ./KONZEPT.md
const {t, ende} = zeiten(Z as Timing);
/** genaues Wort, nr = wievieltes Mal in der Zeile */
const w = (zeile: number, wort: string, nr = 0) => { const x = (Z as Timing).worte.filter((q) => q.zeile === zeile && norm(q.w) === norm(wort))[nr]; if (!x) throw new Error(`Wort „${wort}“ fehlt in Zeile ${zeile}`); return x.s; };
export const T: Plan = {
  klaut: w(0, 'klaut'), danach: w(0, 'danach'), mehr: w(0, 'mehr'), sap: t(1), rund: w(1, 'rund'), sieben: w(1, 'siebenunddreißig'), verloren: w(1, 'verloren'), einem: w(1, 'einem'), und: w(1, 'Und'), niemand: w(1, 'niemand'), wo: t(2), hin: w(2, 'hin'),
  bei: t(3), konto: w(3, 'Konto'), cent: w(3, 'Cent'), am: w(3, 'Am'), gewinn: w(3, 'Gewinn'), dann: t(4), verkauft: w(4, 'verkauft'), stell: w(4, 'Stell'), jede: w(4, 'jede'), zieht: w(4, 'Zieht'), geld: w(4, 'Geld'), zwar: w(4, 'zwar'), einzieht: w(4, 'einzieht'), der: w(4, 'eine'), andere: w(4, 'andere'), dabei: w(4, 'Dabei'), dazu: w(4, 'dazu'),
  trotzdem: t(5), vermoegen: w(5, 'Vermögen'), nehmen: t(6), zehn: w(6, 'zehn'), gleich: w(6, 'gleich'), eine: w(6, 'Eine'), hundert: w(6, 'hunderttausend'), also: w(6, 'Also'), million: w(6, 'Million'), naechsten: w(6, 'nächsten'), diesmal: w(6, 'diesmal'), neunzig: w(6, 'neunzigtausend'), jetzt: w(6, 'Jetzt'), weniger: w(6, 'weniger'),
  mensch: t(7), zehntausend: w(7, 'zehntausend'), anderen: w(7, 'anderen') - 0.2, hause: w(7, 'Hause'), nudeln: w(7, 'Nudeln'), ende,
};
export const SAP_FRAMES = Math.ceil((ende + 2.3) * 30);
type Ueber = {d: number; bild: (k: number, a: React.ReactNode, b: React.ReactNode) => React.ReactNode};
const L: React.FC<{st?: React.CSSProperties; children: React.ReactNode}> = ({st, children}) => <div style={{position: 'absolute', inset: 0, overflow: 'hidden', ...st}}>{children}</div>;
const schub = (x: number, y: number, d = 0.5): Ueber => ({d, bild: (k, a, b) => { const e = SANFT(k); return <><L st={{transform: `translate(${-x * e * 100}%, ${-y * e * 100}%)`}}>{a}</L><L st={{transform: `translate(${x * (1 - e) * 100}%, ${y * (1 - e) * 100}%)`}}>{b}</L></>; }});
const loch = (x: number, y: number, d = 0.5): Ueber => ({d, bild: (k, a, b) => { const r = SANFT(k) * 1900; return <><L>{a}</L><L st={{clipPath: `circle(${r}px at ${x}px ${y}px)`}}>{b}</L><svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}><circle cx={x} cy={y} r={r} fill="none" stroke={K} strokeWidth={16} /></svg></>; }});
const wisch = (d = 0.42): Ueber => ({d, bild: (k, a, b) => { const x = -260 + SANFT(k) * 2460; return <><L>{a}</L><L st={{clipPath: `polygon(0 0, ${x + 240}px 0, ${x}px 1080px, 0 1080px)`}}>{b}</L><svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}><path d={`M${x + 240} 0L${x} 1080`} stroke={K} strokeWidth={18} /></svg></>; }});
const SZENEN: [number, React.FC<{s: number; T: Plan}>, Ueber?][] = [[0, Bahn], [T.sap - 0.12, Kurssturz], [T.und - 0.3, Leer, schub(0, 1, 0.55)], [T.bei - 0.3, Schreibtisch, wisch()], [T.dann - 0.3, Verkaeufer, schub(1, 0, 0.42)], [T.stell - 0.3, Fassade, loch(1000, 820, 0.5)], [T.trotzdem - 0.3, Puppenhaus, schub(-1, 0, 0.5)], [T.million - 0.9, Tafel, schub(0, -1, 0.42)], [T.naechsten - 0.85, Puppenhaus, schub(0, 1, 0.45)], [T.mensch - 0.15, Einer, loch(960, 440, 0.4)], [T.anderen - 0.25, Puppenhaus, wisch(0.38)], [T.nudeln - 0.05, Nudeln]];
export const SapVideo: React.FC = () => {
  const s = useSekunde(); let i = 0; while (i + 1 < SZENEN.length && s >= SZENEN[i + 1][0]) i++;
  const [ab, B, u] = SZENEN[i], k = u ? c((s - ab) / u.d) : 1, A = SZENEN[Math.max(0, i - 1)][1];
  return <AbsoluteFill style={{background: '#0B1326'}}>
    {k >= 1 ? <L><B s={s} T={T} /></L> : u!.bild(k, <A s={s} T={T} />, <B s={s} T={T} />)}
    <Quelle s={s} ab={T.rund} bis={T.und - 0.4} text="Deutsche Börse, Xetra-Schlusskurse 28. und 29.01.2026 · eigene Rechnung, gerundet" />
    <Quelle s={s} ab={T.am + 0.3} bis={T.dann - 0.3} text="SAP, Quartalsmitteilung vom 29.01.2026 · eigener Auszug" />
    <Quelle s={s} ab={T.nehmen + 0.2} bis={T.diesmal - 0.5} text="Ausgedachtes Beispiel, zehn vergleichbare Wohnungen" />
  </AbsoluteFill>;
};
export const SapFilm: React.FC = () => <><SapVideo /><Ton T={T} worte={(Z as Timing).worte} /></>;
