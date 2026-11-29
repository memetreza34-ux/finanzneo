import React from 'react';
import {interpolate, random} from 'remotion';
import {Auf, B, Beleg, BODEN, Kapitel, Kapitelkarte, Kopf, Marke, Quelle, SzeneDef, Thema, ThemaName, useThema, Welt, Zahl, Zeichen, Zeilen} from '../../src/langvideo/kern';
import {c, EXPO, Klang, lauf, mix, rein, schwung, Timing, Tonspur, useSekunde, zahlDe, zeiten, zweier} from '../../src/shorts/kern';
import {Bank, BoerseHinten, BoerseVorn, Buendel, Karte, Laeufer, Motte, Muenze, Schwein, Wecker} from '../../src/shorts/motive';
import roh from './timing.json';
import {Briefbogen, Hammer, Lupe, Schein, Taler, Umschlag} from './Zeichnungen';

const Z = roh as Timing;
const {t, frames} = zeiten(Z);
export const MUSTER_LANG_FRAMES = frames + 15;
const KAP: Kapitel[] = [
  {ab: t(4), bis: t(5) - 0.15, nr: 1, titel: 'Was dein Konto\nwirklich kostet'},
  {ab: t(10), bis: t(11) - 0.15, nr: 2, titel: 'Der Brief'},
];
const bogen = (k: number, x0: number, y0: number, x1: number, y1: number, hoch: number) => ({x: mix(x0, x1, k), y: mix(y0, y1, k) - Math.sin(k * Math.PI) * hoch});
const prell = (d: number) => (d < 0 ? 0 : Math.exp(-5 * d) * Math.abs(Math.sin(d * 9)));

// ─── 0 · Hook: Brief fliegt aus der Bank, schläft ein, wacht mit Geld auf ─────────────────────────────────
const HookBild: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), wurf = t(0, 'hat'), an = wurf + 0.75, k = lauf(z, wurf, an, 0, 1, (x) => x), wach = t(2, 'schuldet'), auf = t(2, 'hundert');
  const p = bogen(k, 480, BODEN - 260, 1290, BODEN, 330), schlaf = s > t(1, 'nie') && s < wach ? 1 : 0, offen = schwung(z, auf - 0.15);
  const huepf = prell(z - an) * 60 + prell(z - wach) * 90, gross = mix(0.25, 1.12, k);
  return (
    <g>
      <Auf s={s} ab={-1} x={480}><Bank auf={1} licht={1} t={s} druck={Math.max(0, 1 - Math.abs(z - wurf) * 5)} /></Auf>
      {s > wurf && <g transform={`translate(${p.x} ${p.y - huepf}) rotate(${(1 - k) * 200}) scale(${gross})`}>
        <Umschlag t={s} schlaf={schlaf} offen={c(offen)} froh={s > wach ? 1 : 0} blick={s < t(1) ? -1 : 0}>
          {s > auf - 0.15 && [-90, 0, 90].map((x, i) => { const a = schwung(z, auf - 0.1 + i * 0.07); return <g key={i} transform={`translate(${x} ${mix(-120, -300 - (i === 1 ? 40 : 0), a)}) rotate(${(i - 1) * 16 - 90 + Math.sin(z * 4 + i) * 4})`}><Schein /></g>; })}
        </Umschlag>
      </g>}
      {schlaf > 0 && [0, 1, 2].map((i) => { const q = (s * 0.7 + i / 3) % 1; return <text key={i} x={1490 + q * 70} y={BODEN - 290 - q * 190} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={60 + q * 60} fill="#7C6BD6" opacity={Math.sin(q * Math.PI)}>z</text>; })}
      {s > auf && new Array(12).fill(0).map((_, i) => { const d = z - auf - i * 0.02, vx = (random(`m${i}`) - 0.5) * 900, y = -520 - random(`n${i}`) * 420; const yy = BODEN - 330 + y * d + 1500 * d * d; return d > 0 && yy < BODEN - 30 ? <g key={i} transform={`translate(${1290 + vx * d} ${yy})`}><Muenze r={26} dreh={Math.cos(d * 12 + i)} /></g> : null; })}
    </g>
  );
};
const HookText: React.FC<{s: number}> = ({s}) => { const T = useThema(), a = t(2, 'hundert'); return <Zahl s={s} ab={a} links={860} oben={70} breite={860} mitte text={`${zahlDe(lauf(s, a, a + 0.8, 0, 184, EXPO))} €`} farbe={T.gruen} groesse={210} />; };

// ─── 1 · Titel ────────────────────────────────────────────────────────────────────────────────────────────
const TitelBild: React.FC<{s: number}> = ({s}) => { const z = zweier(s), a = t(3); return <g><Auf s={s} ab={a + 0.2} x={960} g={1.1}><g transform={`translate(0 ${-prell(z - a - 0.9) * 50})`}><Umschlag t={s} blick={Math.sin(s * 2)} /></g></Auf></g>; };
const TitelText: React.FC<{s: number}> = ({s}) => <Zeilen s={s} links={0} oben={180} breite={B} mitte groesse={136} zeilen={[{ab: t(3) + 0.05, text: 'Warum schuldet dir'}, {ab: t(3) + 0.4, text: 'deine Bank Geld?', markiert: true}]} />;

// ─── 2 · 10,90 € im Monat → 130,80 € im Jahr ──────────────────────────────────────────────────────────────
const monate = (s: number) => { const a = t(6, 'aufs'), b = t(6, 'hundert') + 0.9; return lauf(s, a, b, 0, 12, (x) => x); };
const JahrBild: React.FC<{s: number}> = ({s}) => {
  const T = useThema(), z = zweier(s), m = monate(z), erster = t(5, 'zehn'), druck = Math.max(0, Math.sin((m % 1) * Math.PI)) * (m > 0 && m < 12 ? 1 : 0);
  return (
    <g>
      <g transform={`translate(400 ${BODEN}) scale(${1 + druck * 0.03} ${1 - druck * 0.05})`}><BoerseHinten offen={1} />
        {s > t(5, 'klingt') && s < t(6) + 0.4 && <g transform={`translate(${Math.sin(z * 3) * 60} ${-470 + Math.cos(z * 4) * 24}) rotate(${Math.sin(z * 4) * 14})`}><Motte schlag={Math.sin(z * 34)} /></g>}
        <BoerseVorn offen={1} /></g>
      {s > erster && s < erster + 1 && (() => { const k = lauf(z, erster, erster + 0.8, 0, 1, (x) => x), p = bogen(k, 400, BODEN - 330, 1060, BODEN - 60, 320); return <g transform={`translate(${p.x} ${p.y})`}><Muenze r={60} dreh={Math.cos(z * 11)} /></g>; })()}
      {new Array(12).fill(0).map((_, i) => {
        const h = schwung(z, t(6, 'aufs') + (i / 12) * (t(6, 'hundert') + 0.9 - t(6, 'aufs')) + 0.28) * (i + 1) * 31, k = m - i, x = 850 + i * 82;
        return <g key={i}>
          <rect x={x - 33} y={BODEN - 14} width={66} height={14} rx={5} fill={T.blass} opacity={s > t(6) ? 1 : 0} />
          {h > 2 && <g><rect x={x - 33} y={BODEN - h} width={66} height={h} rx={7} fill="#2C8F64" stroke="#03110B" strokeWidth={6} /><rect x={x - 28} y={BODEN - h + 5} width={22} height={Math.max(0, h - 8)} rx={4} fill="#4FC892" /><rect x={x + 14} y={BODEN - h + 5} width={14} height={Math.max(0, h - 8)} fill="#1A5A40" /></g>}
          {k > 0 && k < 1.6 && (() => { const q = c(k / 1.1), p = bogen(q, 400, BODEN - 330, x, BODEN - (i + 1) * 31 - 20, 260); return q < 1 ? <g transform={`translate(${p.x} ${p.y})`}><Muenze r={34} dreh={Math.cos(z * 13 + i)} /></g> : null; })()}
        </g>;
      })}
    </g>
  );
};
const JahrText: React.FC<{s: number}> = ({s}) => {
  const T = useThema(), w = t(6, 'aufs');
  return <>
    <Zahl s={s} ab={t(5, 'zehn')} bis={w - 0.1} links={850} oben={190} breite={960} text="10,90 €" unter="im Monat" groesse={210} />
    <Zahl s={s} ab={w} links={850} oben={150} breite={960} text={`${zahlDe((Math.min(12, Math.floor(monate(s))) * 10.9), 2)} €`} unter="im Jahr" farbe={T.rot} groesse={190} />
    {'JFMAMJJASOND'.split('').map((x, i) => <Marke key={i} s={s} ab={t(6) + i * 0.02} x={850 + i * 82} y={BODEN + 22} text={x} groesse={34} />)}
  </>;
};

// ─── 3 · 750 Konten als Punkte ────────────────────────────────────────────────────────────────────────────
const PunkteBild: React.FC<{s: number}> = ({s}) => {
  const T = useThema(), z = zweier(s), los = t(7, 'siebenhundert') - 0.1, dein = t(7);
  return <g>{new Array(750).fill(0).map((_, i) => {
    const sp = i % 30, ze = Math.floor(i / 30), x = 130 + sp * 28, y = BODEN - 34 - ze * 27, du = i === 14;
    if (du) return s < los - 0.02 ? null : <circle key={i} cx={x} cy={y} r={12 * schwung(z, los - 0.02)} fill="#2CF08F" stroke="#03110B" strokeWidth={5} />;
    const a = schwung(z, los + Math.hypot(sp - 14, ze) * 0.035);
    return a <= 0.02 ? null : <circle key={i} cx={x} cy={y} r={9.5 * a} fill={T.grau} opacity={0.42} />;
  })}
    {(() => { const k = lauf(s, los - 0.45, los, 0, 1), a = schwung(z, dein + 0.05); return a < 0.02 || k >= 1 ? null : <g transform={`translate(${mix(540, 522, k)} ${BODEN - 34 * k - (prell(z - dein - 0.3) * 40)}) scale(${mix(1.9, 0.03, k) * a})`}><Karte /></g>; })()}
  </g>;
};
const PunkteText: React.FC<{s: number}> = ({s}) => { const a = t(7, 'siebenhundert'); return <>
  <Zahl s={s} ab={t(7) + 0.05} bis={a - 0.25} links={1080} oben={330} breite={760} text="Ist das viel?" groesse={130} />
  <Zahl s={s} ab={a - 0.05} links={1080} oben={300} breite={760} text={`${zahlDe(lauf(s, a, a + 1, 0, 750, EXPO))}+`} unter="Kontomodelle verglichen" groesse={230} />
</>; };

// ─── 4 · 780 € gegen dein Konto gegen 0 € (ein Bündel = 65 €) ─────────────────────────────────────────────
const TuermeBild: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), a = t(8), hk = t(9, 'null');
  const turm = (x: number, n: number, ab: number) => new Array(n).fill(0).map((_, i) => { const d = z - ab - i * 0.1, k = c(d / 0.22); return d < 0 ? null : <g key={i} transform={`translate(${x} ${BODEN - i * 50 - (1 - k * k) * 700}) scale(1 ${1 - Math.max(0, 0.18 - Math.abs(d - 0.26)) * 1.2})`}><Buendel i={i + x} /></g>; });
  return <g>{turm(430, 12, a + 0.1)}{turm(960, 2, a + 0.3)}
    {s > t(9) && <g transform={`translate(1480 ${BODEN})`}><path d="M-170 -8 V-120 M170 -8 V-120 M-170 -8 H170" stroke="#5B6F65" strokeWidth={6} strokeDasharray="18 16" fill="none" opacity={rein(s, t(9), 0.4) * (1 - rein(s, hk, 0.2))} />
      {s < hk && <g transform={`translate(${Math.sin(z * 2.6) * 90} ${-150 + Math.cos(z * 3.4) * 36})`}><Motte schlag={Math.sin(z * 34)} s={0.9} /></g>}</g>}
    {s > hk - 0.15 && (() => { const k = c((z - hk + 0.15) / 0.4); return <g transform={`translate(1480 ${BODEN - (1 - k * k) * 900}) translate(0 ${k >= 1 ? -Math.abs(Math.sin((z - hk - 0.25) * 6)) * Math.exp(-(z - hk) * 1.1) * 80 : 0}) scale(0.95)`}><Schwein huepf={0} zwinkern={s > hk + 0.9 && s < hk + 1.15 ? 1 : 0} /></g>; })()}
  </g>;
};
const TuermeText: React.FC<{s: number}> = ({s}) => { const T = useThema(); return <>
  <Marke s={s} ab={Math.max(t(8, 'siebenhundert'), t(8) + 1.5)} x={430} y={140} text="780 €" farbe={T.rot} groesse={104} schwer />
  <Marke s={s} ab={t(8) + 0.6} x={960} y={636} text="130,80 €" farbe={T.text} groesse={88} schwer />
  <Marke s={s} ab={t(9, 'null') + 0.25} x={1480} y={300} text="0 €" farbe={T.gruen} groesse={150} schwer />
  <Marke s={s} ab={t(8)} x={430} y={BODEN + 20} text="das teuerste" /><Marke s={s} ab={t(8) + 0.5} x={960} y={BODEN + 20} text="deins" /><Marke s={s} ab={t(9)} x={1480} y={BODEN + 20} text="das günstigste" />
</>; };

// ─── 5 · Die Linie wird zum Preis: Stufe 2019 ─────────────────────────────────────────────────────────────
const STUFE = 5; // Szenennummer in der Welt
const STUFE_X = 980, HOCH = 210;
const stufe = (s: number, lokal: number) => { const a = schwung(zweier(s), t(12, 'vier')) * HOCH; return a * lauf(lokal, STUFE_X - 8, STUFE_X + 8, 0, 1, (x) => x) * (1 - lauf(lokal, 1700, 1900, 0, 1)); };
const StufeBild: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), post = t(12, 'post') - 0.55, vier = t(12, 'vier'), x = lauf(z, t(11), t(12), 120, 700, (q) => q) + lauf(z, vier + 0.45, t(13) + 0.2, 0, 460, (q) => q);
  const k = c((z - post) / 0.5), h = stufe(s, x), sprung = Math.sin(c((z - vier - 0.5) / 0.75) * Math.PI) * 240 * (x < STUFE_X + 30 ? 1 : 0.6), steht = z > t(12) && z < vier + 0.45;
  return <g>
    <g transform={`translate(${x} ${BODEN - h - sprung}) scale(0.9)`}><Laeufer t={steht ? 0.1 : z} /></g>
    {s > post && <g transform={`translate(${STUFE_X + 500} ${BODEN - (1 - k * k) * 900 - stufe(s, STUFE_X + 500) - prell(z - post - 0.5) * 40}) scale(0.85)`}><Umschlag t={s} blick={-1} /></g>}
  </g>;
};
const StufeText: React.FC<{s: number}> = ({s}) => { const T = useThema(), vier = t(12, 'vier'); return <>
  <Zahl s={s} ab={t(11, 'sechs')} links={150} oben={230} breite={700} text="6,90 €" unter="im Monat" groesse={170} />
  <Zahl s={s} ab={vier} links={1160} oben={120} breite={700} text={`${zahlDe(lauf(s, vier, vier + 0.6, 6.9, 10.9, EXPO), 2)} €`} unter="+4 € jeden Monat" farbe={T.rot} groesse={180} />
  <Marke s={s} ab={t(12, 'zweitausend')} x={STUFE_X} y={BODEN + 22} text="2019" farbe={T.text} groesse={48} schwer /><Marke s={s} ab={t(11)} x={420} y={BODEN + 22} text="früher" groesse={40} />
</>; };

// ─── 6 · Kleingedrucktes unter der Lupe ───────────────────────────────────────────────────────────────────
const LupeBild: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), a = t(13), k = lauf(z, a + 0.15, t(13, 'wer') + 0.1, 0, 1), lx = mix(760, 560, k), ly = mix(300, BODEN - 122, k), wand = lauf(z, t(13, 'wer'), t(13, 'zu') + 0.4, 0, 1, (q) => q);
  return <g><Auf s={s} ab={a - 0.1} x={520} g={1.06}><Briefbogen /></Auf>
    <g transform={`translate(${lx + (wand - 0.5) * 110 * k} ${ly + Math.sin(z * 3) * 4}) scale(0.74)`}><Lupe winkel={-72}>{k > 0.8 ? <text x={-100 - wand * 960} y={16} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={64} fill="#07160F">Wer nicht widerspricht, stimmt zu</text> : [0, 1, 2, 3].map((i) => <path key={i} d={`M-130 ${-70 + i * 48} H${[120, 90, 130, 40][i]}`} stroke="#CFC8B2" strokeWidth={20} strokeLinecap="round" />)}</Lupe></g></g>;
};
const LupeText: React.FC<{s: number}> = ({s}) => <Zeilen s={s} links={960} oben={300} breite={900} groesse={104} zeilen={[{ab: t(13, 'wer'), text: 'Wer nicht'}, {ab: t(13, 'widerspricht'), text: 'widerspricht,'}, {ab: t(13, 'der'), text: 'der stimmt zu.', markiert: true}]} />;

// ─── 7 · BGH ──────────────────────────────────────────────────────────────────────────────────────────────
const BghBild: React.FC<{s: number}> = ({s}) => { const z = zweier(s), g = t(14, 'gekippt') + 0.12, sch = c((z - g + 0.16) / 0.16); return <Auf s={s} ab={t(14) - 0.1} x={240} g={0.8}><Hammer schlag={sch * sch - prell(z - g) * 0.22} staub={c((z - g) / 0.5)} /></Auf>; };
const BghText: React.FC<{s: number}> = ({s}) => <>
  <Beleg s={s} ab={t(14) - 0.05} bild="youtube/muster-langvideo/bgh.png" links={540} oben={130} w={1310} h={536} markerAb={t(14, 'bundesgerichtshof')} markerBis={t(14, 'gekippt') + 0.5} marker={[[898, 336, 372], [12, 382, 640]]} markerHoehe={40} />
  <Zeilen s={s} links={580} oben={712} breite={1300} groesse={106} zeilen={[{ab: t(15), text: 'Schweigen ist kein Ja.', markiert: true}]} />
</>;

// ─── 8 · Vier Euro wandern zurück ─────────────────────────────────────────────────────────────────────────
const ZurueckBild: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), a = t(16, 'sondern') - 0.15, voll = [0, 1, 2, 3].reduce((m, i) => Math.max(m, 1 - Math.abs(z - a - 0.7 - i * 0.14) * 7), 0);
  return <g><g transform={`translate(470 ${BODEN}) scale(0.98)`}><Bank auf={1} licht={1 - c((s - a) * 1.2) * 0.8} t={s} druck={Math.max(0, 1 - Math.abs(z - a) * 4)} /></g>
    <g transform={`translate(1460 ${BODEN}) scale(${1 + Math.max(0, voll) * 0.04} ${1 - Math.max(0, voll) * 0.06})`}><BoerseHinten offen={1} /></g>
    {[0, 1, 2, 3].map((i) => { const k = lauf(z, a + i * 0.14, a + 0.7 + i * 0.14, 0, 1, (q) => q), v = bogen(k, 470 + (i - 1.5) * 130 * (1 - k), BODEN - 690 - (k === 0 ? Math.abs(Math.sin(z * 3 + i)) * 14 : 0), 1460, BODEN - 300, 30), sicht = schwung(z, t(16, 'vier') + i * 0.08); return k >= 1 || sicht < 0.02 ? null : <g key={i} transform={`translate(${v.x} ${v.y}) scale(${sicht})`}><Muenze r={52} dreh={k > 0 ? Math.cos(z * 12 + i) : 1} /></g>; })}
    <g transform={`translate(1460 ${BODEN}) scale(${1 + Math.max(0, voll) * 0.04} ${1 - Math.max(0, voll) * 0.06})`}><BoerseVorn offen={1} /></g></g>;
};
const ZurueckText: React.FC<{s: number}> = ({s}) => { const T = useThema(); return <><Zahl s={s} ab={t(16, 'sondern')} links={1120} oben={90} breite={760} mitte text="+4 €" unter="jeden Monat, für dich" farbe={T.gruen} groesse={190} /></>; };

// ─── 9 · 46 Monate als Münzstapel ─────────────────────────────────────────────────────────────────────────
const JAHRE: [number, number][] = [[2023, 12], [2024, 12], [2025, 12], [2026, 10]];
const stapelAb = (i: number) => mix(t(17, 'januar'), t(17, 'macht') - 0.2, i / 46);
const StapelBild: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), v = t(18, 'silvester'), fall = t(18, 'verfällt'), w = t(18) + 0.3;
  let n = 0;
  return <g>{JAHRE.map(([j, anz], q) => new Array(anz).fill(0).map((_, i) => {
    const d = z - stapelAb(n++), k = c(d / 0.2), rot = q === 0 && s > v ? 1 : 0, f = q === 0 ? Math.max(0, z - fall - (11 - i) * 0.045) : 0, wack = rot && !f ? Math.sin(z * 40 + i) * 3 : 0;
    if (d < 0 || f > 0.9) return null;
    return <g key={`${j}${i}`} transform={`translate(${260 + q * 215 + wack - f * (500 + i * 20)} ${BODEN - i * 36 - (1 - k * k) * 500 - f * 620 + f * f * 1900}) rotate(${-f * 260})`}><Taler rot={rot} /></g>;
  }))}
    {s > w && <Auf s={s} ab={w} x={1520} g={0.98}><Wecker t={s} std={lauf(s, w, v + 0.6, 11.6, 12, (x) => x)} klingel={s > v ? 1 : 0} farbe={lauf(s, v, v + 0.4, 0, 1)} /></Auf>}
  </g>;
};
const StapelText: React.FC<{s: number}> = ({s}) => {
  const T = useThema(), v = t(18, 'silvester'), f = t(18, 'verfällt'), e = t(17, 'hundert'), stand = Math.min(46, new Array(46).fill(0).filter((_, i) => s > stapelAb(i) + 0.15).length);
  return <>
    <Zahl s={s} ab={t(17)} bis={e - 0.12} links={1130} oben={150} breite={700} text={`${stand} × 4 €`} unter="Monat für Monat" groesse={150} />
    <Zahl s={s} ab={e - 0.05} bis={f - 0.12} links={1130} oben={130} breite={700} text="184 €" unter="gehören dir" farbe={T.gruen} groesse={230} />
    <Zahl s={s} ab={f} links={1130} oben={130} breite={700} text={`−${zahlDe(lauf(s, f, f + 0.5, 4, 48, EXPO))} €`} unter="verfallen am 31. Dezember" farbe={T.rot} groesse={200} />
    {JAHRE.map(([j], i) => <Marke key={j} s={s} ab={stapelAb(i * 12) - 0.1} x={260 + i * 215} y={BODEN + 20} text={String(j)} farbe={i === 0 && s > v ? T.rot : T.text} groesse={42} schwer />)}
  </>;
};

const Innen: React.FC = () => {
  const s = useSekunde();
  const szenen: SzeneDef[] = [
    {ab: 0, bild: <HookBild s={s} />, text: <HookText s={s} />},
    {ab: t(3), bild: <TitelBild s={s} />, text: <TitelText s={s} />},
    {ab: KAP[0].bis - 0.5, bild: <JahrBild s={s} />, text: <JahrText s={s} />},
    {ab: t(7), bild: <PunkteBild s={s} />, text: <PunkteText s={s} />},
    {ab: t(8), bild: <TuermeBild s={s} />, text: <TuermeText s={s} />},
    {ab: KAP[1].bis - 0.5, bild: <StufeBild s={s} />, text: <StufeText s={s} />},
    {ab: t(13), bild: <LupeBild s={s} />, text: <LupeText s={s} />},
    {ab: t(14), bild: <BghBild s={s} />, text: <BghText s={s} />},
    {ab: t(16), bild: <ZurueckBild s={s} />, text: <ZurueckText s={s} />},
    {ab: t(17), bild: <StapelBild s={s} />, text: <StapelText s={s} />},
  ];
  const rot = interpolate(s, [t(18, 'silvester'), t(18, 'silvester') + 0.3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <>
    <Welt s={s} szenen={szenen} rot={rot} hebung={(x) => stufe(s, x - STUFE * B) * (x > STUFE * B && x < (STUFE + 1) * B ? 1 : 0)} />
    <Kopf s={s} kapitel={KAP} />
    <Quelle s={s} ab={t(7, 'stiftung')} bis={t(10) - 0.4} text="Quelle: Stiftung Warentest, Finanztest 9/2026 · dein Konto = Rechenbeispiel" />
    <Quelle s={s} ab={t(13)} bis={t(14) - 0.35} text="Beispielbrief, nachgestellt" />
    <Quelle s={s} ab={t(14)} bis={t(16) - 0.35} text="Quelle: Bundesgerichtshof, Urteil vom 27.04.2021, XI ZR 26/20 (Auszug)" />
    <Quelle s={s} ab={t(17)} bis={1e9} text="Rechenbeispiel, 4 € im Monat ohne Zustimmung · Verjährung: BGH, XI ZR 45/24 (vereinfacht)" />
    <Zeichen s={s} />
    {KAP.map((k) => <Kapitelkarte key={k.nr} s={s} k={k} motiv={k.nr === 1 ? <g transform="scale(1.15)"><BoerseHinten offen={1} /><BoerseVorn offen={1} /></g> : <g transform="scale(1.5)"><Umschlag t={s} blick={-1} /></g>} />)}
  </>;
};
const Ton: React.FC = () => {
  const p = t(0, 'hat'), stapel = [0, 12, 24, 36];
  return <>
    <Tonspur ordner="youtube/muster-langvideo" worte={Z.worte} />
    <Klang ab={p} n="whoosh" v={0.26} /><Klang ab={p + 0.72} n="pop" v={0.28} /><Klang ab={t(2, 'hundert') - 0.05} n="ding" v={0.34} />
    {[t(3), t(7), t(8), t(13), t(14), t(16), t(17)].map((x) => <Klang key={x} ab={x - 0.28} n="whoosh" v={0.2} />)}
    {KAP.map((k) => <Klang key={k.nr} ab={k.ab - 0.3} n="whoosh" v={0.28} />)}
    {new Array(12).fill(0).map((_, i) => <Klang key={i} ab={t(6, 'aufs') + (i / 12) * (t(6, 'hundert') + 0.9 - t(6, 'aufs')) + 0.28} n="tick" v={0.2} />)}
    {new Array(12).fill(0).map((_, i) => <Klang key={i} ab={t(8) + 0.32 + i * 0.1} n="tick" v={0.17} />)}
    <Klang ab={t(9, 'null') + 0.2} n="pop" v={0.3} /><Klang ab={t(9, 'null') + 0.25} n="ding" v={0.34} /><Klang ab={t(12, 'post') - 0.05} n="pop" v={0.26} /><Klang ab={t(12, 'vier')} n="minus" v={0.3} />
    <Klang ab={t(14, 'gekippt') + 0.12} n="stempel" v={0.48} />{[0, 1, 2, 3].map((i) => <Klang key={i} ab={t(16, 'sondern') + 0.55 + i * 0.14} n="tick" v={0.22} />)}
    {stapel.map((i) => <Klang key={i} ab={stapelAb(i)} n="pop" v={0.22} />)}<Klang ab={t(17, 'hundert')} n="ding" v={0.36} /><Klang ab={t(18, 'silvester')} n="minus" v={0.3} /><Klang ab={t(18, 'verfällt')} n="whoosh" v={0.26} />
  </>;
};
export const MusterLang: React.FC<{thema: ThemaName}> = ({thema}) => <Thema name={thema}><Innen /><Ton /></Thema>;

