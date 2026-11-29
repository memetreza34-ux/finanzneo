import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from '../../src/brand/fonts';
import {Auf, AUS, Beleg, Bild, C, de, Folie, Icon, k01, KapitelFolie, Klein, kk, Pfeil, Punktfeld, Rahmen, Satz, Teil, von, WEICH, Zaehler} from '../../src/langvideo/schlicht';
import {norm, Timing} from '../../src/shorts/kern';
import {musikPegel} from '../../src/shorts/ton';
import {BELEGE} from '../2026-11-25_girokonto-brief/belege';
import roh from './timing.json';

// Muster „schlicht“: Hook + Kapitel 1 des Girokonto-Videos, gleiche Stimme. Keine Figuren, nur Text, Zahlen, Diagramme, Belege.
const Z = roh as Timing;
const ZEILEN = Z.zeilen.map((_, i) => Z.worte.filter((w) => w.zeile === i).map((w) => norm(w.w)).join(' '));
const z = (anfang: string, wort?: string) => {
  const a = anfang.split(/\s+/).map(norm).filter(Boolean).join(' '), i = ZEILEN.findIndex((x) => x.startsWith(a));
  if (i < 0) throw new Error(`Zeile fehlt: ${anfang}`);
  if (!wort) return Z.zeilen[i].s;
  const w = Z.worte.find((x) => x.zeile === i && norm(x.w).startsWith(norm(wort)));
  if (!w) throw new Error(`Wort ${wort} fehlt in: ${anfang}`);
  return w.s;
};
const ENDE = z('Kapitel zwei') - 0.2;
export const MUSTER_SCHLICHT_FRAMES = Math.ceil((ENDE + 0.6) * 30);
const KAP = [{ab: z('Kapitel eins'), nr: 1, titel: 'Was dein Konto wirklich kostet'}];
const w = (zeile: string, wort: string) => z(zeile, wort);

// ─── Folien ───────────────────────────────────────────────────────────────────────────────────────────────
const Hook: React.FC<{s: number}> = ({s}) => {
  const l0 = z('Deine Bank hat'), l1 = z('Du hast ihn nie'), l2 = z('Und genau deshalb'), hb = w('Und genau deshalb', 'hundert'), l3 = z('Der erste Teil'), sv = w('Der erste Teil', 'silvester');
  const links = von(s, l2 - 0.1, l2 + 0.6, 0, 1); // Brief rückt nach links
  const bx = 960 - links * 480, gr = 400 - links * 60;
  return <Folie s={s} ab={0} bis={z('Aber was hat es') - 0.25}>
    <Bild s={s} ab={l0 + 0.05} name="envelope" x={bx} y={450} groesse={gr} dreh={-4} />
    <Klein s={s} ab={w('Deine Bank hat', 'brief')} text="Post von deiner Bank" x={bx - 400} y={700} mitte groesse={50} />
    <div style={{position: 'absolute', left: bx - 400, top: 770, width: 800, textAlign: 'center', fontFamily: FONT.body, fontWeight: 700, fontSize: 54, color: C.text, opacity: k01(s, l1 + 0.3, 0.4)}}>
      <span style={{position: 'relative'}}>beantwortet<span style={{position: 'absolute', left: -6, top: '55%', height: 5, width: `${k01(s, w('Du hast ihn nie', 'beantwortet'), 0.4, WEICH) * 104}%`, background: C.rot, borderRadius: 3}} /></span><span style={{color: C.rot, opacity: k01(s, w('Du hast ihn nie', 'beantwortet') + 0.3, 0.3)}}>  nie</span></div>
    <Klein s={s} ab={l2 + 0.2} text="Vielleicht schuldet sie dir" x={880} y={290} breite={900} groesse={54} farbe={C.grau} />
    <Zaehler s={s} ab={hb} bis={99} ziel={188} x={880} y={360} groesse={300} farbe={C.gruen} breite={900} />
    {s > l3 && <div style={{position: 'absolute', left: 880, top: 720, display: 'flex', alignItems: 'center', gap: 26, opacity: k01(s, l3, 0.4), translate: `0 ${(1 - k01(s, l3, 0.5)) * 30}px`}}>
      <div style={{width: 110, height: 110, position: 'relative'}}><Bild s={s} ab={l3} name="tear-off-calendar" x={55} y={55} groesse={110} schweben={false} /></div>
      <span style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 76, color: C.rot, letterSpacing: '-0.03em'}}>Frist <Auf s={s} ab={sv}>31.12.</Auf></span>
    </div>}
  </Folie>;
};
const Titel: React.FC<{s: number}> = ({s}) => { const a = z('Aber was hat es'); return <Folie s={s} ab={a - 0.1} bis={KAP[0].ab - 0.3}>
  <Satz s={s} mitte x={0} breite={1920} y={360} groesse={124} teile={[['Warum', a], ['schuldet', a + 0.12], ['dir', a + 0.22], ['\n', 0], ['deine', a + 0.42], ['Bank', a + 0.52], ['Geld?', a + 0.62, {marker: true}]]} />
  <div style={{position: 'absolute', left: 860, top: 700, width: 200, height: 6, borderRadius: 3, background: C.gruen, transformOrigin: 'center', scale: `${k01(s, a + 0.9, 0.6, WEICH)} 1`}} />
</Folie>; };

const Jahr: React.FC<{s: number}> = ({s}) => {
  const a = z('Sagen wir'), zehn = w('Sagen wir', 'zehn'), ha = w('Sagen wir', 'klingt'), j = z('Aber aufs Jahr'), aufs = w('Aber aufs Jahr', 'aufs'), erg = w('Aber aufs Jahr', 'hundert'), ende = z('Ist das viel') - 0.25;
  const hoch = von(s, aufs - 0.2, aufs + 0.5, 0, 1); // 10,90 rückt nach oben und wird klein
  const mo = interpolate(s, [aufs, erg + 0.2], [0, 12], kk);
  return <Folie s={s} ab={a} bis={ende}>
    <div style={{position: 'absolute', left: 160, top: 300 - hoch * 140, fontFamily: FONT.body, fontWeight: 800, fontSize: 220 - hoch * 110, letterSpacing: '-0.05em', lineHeight: 1, color: C.text}}><Auf s={s} ab={a + 0.05}>10,90 €</Auf></div>
    {s < aufs && <Bild s={s} ab={a + 0.25} bis={aufs - 0.3} name="credit-card" x={1380} y={380} groesse={340} dreh={-8} />}
    <Klein s={s} ab={a + 0.35} text="im Monat" x={160 + hoch * 600} y={540 - hoch * 400 + hoch * 20} groesse={44 - hoch * 6} />
    {s < aufs - 0.1 && <Klein s={s} ab={ha} text="klingt harmlos" x={160} y={610} farbe={C.grau} groesse={50} gewicht={500} />}
    {s > aufs - 0.05 && <>
      <svg width={1600} height={150} style={{position: 'absolute', left: 160, top: 330}}>{new Array(12).fill(0).map((_, i) => { const f = Math.min(1, Math.max(0, mo - i)); return <g key={i}><rect x={i * 133} y={0} width={118} height={118} rx={14} fill={C.hell} /><rect x={i * 133} y={118 - 118 * AUS(f)} width={118} height={118 * AUS(f)} rx={14} fill={i < Math.floor(mo) ? C.gruenHell : C.gruenHell} /><text x={i * 133 + 59} y={72} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={36} fill={f > 0.5 ? C.gruen : C.grau}>{'JFMAMJJASOND'[i]}</text></g>; })}</svg>
      <Klein s={s} ab={aufs + 0.1} text="× 12 Monate" x={160} y={480} groesse={44} farbe={C.grau} />
    </>}
    {s > erg - 0.1 && <div style={{position: 'absolute', left: 160, top: 560, display: 'flex', alignItems: 'baseline', gap: 36, fontFamily: FONT.body, fontWeight: 800, letterSpacing: '-0.05em', color: C.rot}}>
      <span style={{fontSize: 150, color: C.grau, fontWeight: 300}}><Auf s={s} ab={erg - 0.1}>=</Auf></span>
      <span style={{fontSize: 230, fontVariantNumeric: 'tabular-nums'}}><Auf s={s} ab={erg - 0.05}>{de(interpolate(s, [erg, erg + 0.9], [10.9, 130.8], {...kk, easing: AUS}), 2)} €</Auf></span>
      <span style={{fontSize: 52, color: C.grau, fontWeight: 600, letterSpacing: 0}}><Auf s={s} ab={erg + 0.5}>im Jahr</Auf></span></div>}
  </Folie>;
};
const Viel: React.FC<{s: number}> = ({s}) => { const a = z('Ist das viel'), st = w('Ist das viel', 'stiftung'), sb = w('Ist das viel', 'siebenhundert'), ende = z('Im Schnitt zahlt') - 0.25;
  return <Folie s={s} ab={a} bis={ende}>
    <Satz s={s} x={160} y={200} groesse={110} teile={[['Ist', a], ['das', a + 0.1], ['viel?', a + 0.2, {marker: true}]]} />
    <Punktfeld s={s} ab={st} x={160} y={330} abstand={24} r={7.6} welle={0.035} />
    {s > st + 0.4 && <Bild s={s} ab={st + 0.4} name="magnifying-glass-tilted-left" x={160 + 360 + Math.sin((s - st) * 0.9) * 240} y={330 + 300 + Math.cos((s - st) * 1.3) * 170} groesse={220} schweben={false} />}
    <Zaehler s={s} ab={sb} bis={99} ziel={750} nachText="+" x={1000} y={400} groesse={260} breite={900} />
    <Klein s={s} ab={sb + 0.3} text="Kontomodelle verglichen" x={1010} y={690} groesse={60} farbe={C.grau} />
    <Klein s={s} ab={st} text="Stiftung Warentest, 2026" x={1010} y={780} groesse={44} farbe={C.gruen} gewicht={700} />
  </Folie>; };
const Schnitt: React.FC<{s: number}> = ({s}) => { const a = z('Im Schnitt zahlt'), kn = w('Im Schnitt zahlt', 'knapp'), ende = z('Du liegst also') - 0.2;
  return <Folie s={s} ab={a} bis={ende}><Beleg s={s} ab={a} {...BELEGE.warentest} zeiten={[[kn, kn + 1.2]]} x={260} y={170} breite={1400} hoehe={640} /></Folie>; };

// Achse 0 bis 780 €: erst nah an Ø und dir, dann fährt die Kamera heraus
const Achse: React.FC<{s: number}> = ({s}) => {
  const a = z('Du liegst also'), ok = w('Du liegst also', 'klingt'), n = z('Nur: Dieser Schnitt'), t1 = z('Das teuerste Konto'), t7 = w('Das teuerste Konto', 'siebenhundert'), g = z('Das günstigste'), nu = w('Das günstigste', 'null'), ende = z('Dabei machen beide') - 0.25;
  const zoom = von(s, n + 0.2, t1 + 0.4, 0, 1, WEICH); // 0 = Ausschnitt 95–170 €, 1 = ganze Achse 0–780 €
  const lo = 95 * (1 - zoom), hi = 170 + (800 - 170) * zoom, X0 = 160, X1 = 1760, px = (v: number) => X0 + ((v - lo) / (hi - lo)) * (X1 - X0), Y = 620;
  const Punkt: React.FC<{v: number; ab: number; farbe: string; oben: string; unten: string; r?: number; hochY?: number}> = ({v, ab, farbe, oben, unten, r = 22, hochY = 0}) => { const k = k01(s, ab, 0.5); return k <= 0 ? null : <>
    <div style={{position: 'absolute', left: px(v) - r, top: Y - r, width: r * 2, height: r * 2, borderRadius: r, background: farbe, scale: String(k), boxShadow: '0 0 0 8px white'}} />
    <div style={{position: 'absolute', left: px(v) - 300, width: 600, top: Y - 150 - hochY, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 72, letterSpacing: '-0.04em', color: farbe, opacity: k}}>{oben}</div>
    <div style={{position: 'absolute', left: px(v) - 300, width: 600, top: Y + 44 + hochY * 0, textAlign: 'center', fontFamily: FONT.body, fontWeight: 700, fontSize: 42, color: farbe === C.grau ? C.grau : farbe, opacity: k}}>{unten}</div></>; };
  return <Folie s={s} ab={a} bis={ende}>
    <div style={{position: 'absolute', left: X0, top: Y - 3, height: 6, width: (X1 - X0) * k01(s, a, 0.8, WEICH), background: C.linie, borderRadius: 3}} />
    {[0, 100, 200, 300, 400, 500, 600, 700].map((v) => { const x = px(v); return x < X0 - 5 || x > X1 + 5 ? null : <div key={v} style={{position: 'absolute', left: x - 60, width: 120, top: Y + 120, textAlign: 'center', fontFamily: FONT.body, fontWeight: 600, fontSize: 30, color: C.grau, opacity: k01(s, a + 0.3, 0.5) * zoom}}>{v} €</div>; })}
    {[110, 120, 130, 140, 150, 160].map((v) => <div key={v} style={{position: 'absolute', left: px(v) - 60, width: 120, top: Y + 120, textAlign: 'center', fontFamily: FONT.body, fontWeight: 600, fontSize: 28, color: C.grau, opacity: k01(s, a + 0.3, 0.5) * (1 - zoom * 3)}}>{v} €</div>)}
    <Punkt v={129.5} ab={a + 0.2} farbe={C.grau} oben="Ø 130 €" unten="" />
    <Punkt v={130.8} ab={a + 0.6} farbe={C.text} oben="" unten={zoom > 0.5 ? 'deins' : 'dein Konto: 130,80 €'} r={14} />
    <Punkt v={780} ab={t7} farbe={C.rot} oben="780 €" unten="das teuerste" />
    <Punkt v={0} ab={nu} farbe={C.gruen} oben="0 €" unten="das günstigste" />
    <Satz s={s} x={160} y={200} groesse={104} teile={s < n - 0.1 ? [['Genau', a + 0.1], ['in', a + 0.2], ['der', a + 0.28], ['Mitte.', a + 0.36], ['Klingt', ok], ['okay?', ok + 0.15, {marker: true}]] : s < g ? [['Der', n + 0.1], ['Schnitt', n + 0.2], ['verdeckt', n + 0.3], ['etwas.', n + 0.4, {marker: true}]] : [['Von', g], ['0', g + 0.1, {farbe: C.gruen}], ['bis', g + 0.2], ['780 €.', g + 0.3, {farbe: C.rot}]]} />
  </Folie>;
};
const Kern: React.FC<{s: number}> = ({s}) => { const a = z('Dabei machen beide'), ge = w('Dabei machen beide', 'gehalt'), mi = w('Dabei machen beide', 'miete'), ende = z('Aber Vorsicht') - 0.25;
  const Box: React.FC<{x: number; ab: number; icon: string; text: string; gruen?: boolean}> = ({x, ab, icon, text}) => <><Bild s={s} ab={ab} name={icon} x={x} y={530} groesse={260} /><Klein s={s} ab={ab + 0.2} text={text} x={x - 300} y={720} breite={600} mitte groesse={56} farbe={C.text} gewicht={700} /></>;
  const dot = (t0: number, x0: number, x1: number) => { const k = von(s, t0, t0 + 0.8, 0, 1, WEICH); return k <= 0 || k >= 1 ? null : <div style={{position: 'absolute', left: x0 + (x1 - x0) * k - 14, top: 526, width: 28, height: 28, borderRadius: 14, background: C.gruen}} />; };
  return <Folie s={s} ab={a} bis={ende}>
    <Satz s={s} mitte x={0} breite={1920} y={170} groesse={104} teile={[['Im', a], ['Kern', a + 0.1], ['dasselbe:', a + 0.2, {marker: true}]]} />
    <Box x={400} ab={ge - 0.3} icon="euro-banknote" text="Gehalt rein" /><Box x={960} ab={a + 0.4} icon="credit-card" text="dein Konto" /><Box x={1520} ab={mi - 0.3} icon="house" text="Miete raus" />
    <Pfeil s={s} ab={ge} d="M580 540 H770" breite={8} /><Pfeil s={s} ab={mi} d="M1150 540 H1340" breite={8} />{dot(ge + 0.1, 580, 780)}{dot(mi + 0.1, 1150, 1350)}
  </Folie>; };
const ZWOELF = [52, 97, 148, 211, 263, 320, 377, 431, 498, 560, 622, 691];
const Gratis: React.FC<{s: number}> = ({s}) => { const a = z('Aber Vorsicht'), o = z('Ohne jede'), zw = w('Ohne jede', 'zwölf'), ende = z('Und was ist dann') - 0.25;
  return <Folie s={s} ab={a} bis={ende}>
    {s < o - 0.1 && <Bild s={s} ab={w('Aber Vorsicht', 'vorsicht')} name="warning" x={1560} y={470} groesse={300} />}{s < o - 0.1 ? <Satz s={s} x={160} y={320} groesse={170} teile={[['Kostenlos', w('Aber Vorsicht', 'kostenlos')], ['≠', w('Aber Vorsicht', 'nicht'), {farbe: C.rot}], ['\n', 0], ['kostenlos', w('Aber Vorsicht', 'gleich') + 0.15, {marker: true}]]} />
      : <><Punktfeld s={s} ab={o - 0.2} x={160} y={240} abstand={24} r={7.6} welle={0.012} farbe={(i) => (ZWOELF.includes(i) && s > zw + ZWOELF.indexOf(i) * 0.05 ? C.gruen : null)} />
        {s < zw - 0.1 && <Satz s={s} x={1020} y={360} groesse={110} teile={[['Ohne', o], ['jede', o + 0.12], ['\n', 0], ['Bedingung?', o + 0.3, {marker: true}]]} />}<Zaehler s={s} ab={zw} bis={99} ziel={12} nachText="" x={1010} y={270} groesse={340} farbe={C.gruen} breite={800} dauer={0.6} />
        <Satz s={s} x={1020} y={630} groesse={76} gewicht={700} zeile={1.2} teile={[['Konten', zw + 0.3], ['ohne', zw + 0.4], ['\n', 0], ['jede', zw + 0.5], ['Bedingung', zw + 0.6, {marker: true}]]} /></>}
  </Folie>; };
const Grenze: React.FC<{s: number}> = ({s}) => { const a = z('Und was ist dann'), g60 = w('Und was ist dann', 'sechzig'), g30 = w('Für junge Leute', 'dreißig'), d = z('Deine hundertdreißig'), dop = w('Deine hundertdreißig', 'doppelte'), ende = z('Und der Grundpreis') - 0.25;
  const S = 8.4, Zeile: React.FC<{y: number; ab: number; v: number; farbe: string; text: string; wert: string}> = ({y, ab, v, farbe, text, wert}) => { const k = k01(s, ab, 0.9, AUS); return s < ab ? null : <>
    <div style={{position: 'absolute', left: 160, top: y, width: 420, fontFamily: FONT.body, fontWeight: 700, fontSize: 56, color: C.text, opacity: k01(s, ab, 0.3)}}>{text}</div>
    <div style={{position: 'absolute', left: 600, top: y - 14, height: 96, width: v * S * k, background: farbe, borderRadius: 12}} />
    <div style={{position: 'absolute', left: 600 + v * S * k + 24, top: y - 4, fontFamily: FONT.body, fontWeight: 800, fontSize: 68, letterSpacing: '-0.03em', color: farbe === C.hell ? C.text : farbe, opacity: k01(s, ab + 0.4, 0.4), whiteSpace: 'nowrap'}}>{wert}</div></>; };
  return <Folie s={s} ab={a} bis={ende}>
    <Satz s={s} x={160} y={170} groesse={104} teile={[['Was', a], ['ist', a + 0.1], ['günstig?', a + 0.2, {marker: true}]]} />
    <Zeile y={380} ab={g60} v={60} farbe={C.gruen} text="günstig bis" wert="60 €" />
    <Zeile y={540} ab={g30} v={30} farbe="#7FD6A8" text="junge Leute" wert="30 €" />
    <Zeile y={700} ab={d + 0.1} v={130.8} farbe={C.rot} text="dein Konto" wert="130,80 €" />
    {s > dop - 0.2 && <><div style={{position: 'absolute', left: 600 + 60 * S, top: 350, width: 0, height: 480, borderLeft: `5px dashed ${C.gruen}`, opacity: k01(s, dop - 0.2, 0.4)}} /><Klein s={s} ab={dop} text="mehr als doppelt so viel" x={600 + 60 * S + 30} y={850} groesse={50} farbe={C.rot} gewicht={800} /></>}
  </Folie>; };
const Extras: React.FC<{s: number}> = ({s}) => { const a = z('Und der Grundpreis'), l = 'Die Girocard kann', ende = z('Wie findest du heraus') - 0.25;
  const R = [['credit-card', 'Girocard', w(l, 'girocard')], ['page-facing-up', 'Überweisung auf Papier', w(l, 'überweisung')], ['envelope', 'Kontoauszug per Post', w(l, 'kontoauszug')]] as const;
  return <Folie s={s} ab={a} bis={ende}>
    <Bild s={s} ab={a + 0.2} name="receipt" x={1700} y={540} groesse={300} dreh={6} /><div style={{position: 'absolute', left: 300, top: 150, width: 1100, height: 800, background: C.hell, borderRadius: 24, transformOrigin: 'top', scale: `1 ${k01(s, a, 0.7, WEICH)}`}} />
    <div style={{position: 'absolute', left: 400, top: 210, width: 900, display: 'flex', justifyContent: 'space-between', fontFamily: FONT.body, fontWeight: 800, fontSize: 72, color: C.text, opacity: k01(s, a + 0.3, 0.4)}}><span>Grundpreis</span><span>10,90 €</span></div>
    {R.map(([ic, t, ab], i) => <React.Fragment key={t}><div style={{position: 'absolute', left: 400, top: 370 + i * 175, width: 900, height: 3, background: C.linie, opacity: k01(s, ab, 0.3)}} />
      <Bild s={s} ab={ab - 0.1} name={ic} x={450} y={455 + i * 175} groesse={100} schweben={false} />
      <Klein s={s} ab={ab} text={t} x={530} y={420 + i * 175} groesse={56} farbe={C.text} gewicht={600} breite={620} />
      <Klein s={s} ab={ab + 0.2} text="+ ?" x={1180} y={412 + i * 175} groesse={68} farbe={C.rot} gewicht={800} breite={150} /></React.Fragment>)}
  </Folie>; };
const Aufstellung: React.FC<{s: number}> = ({s}) => { const a = z('Wie findest du heraus'), e = w('Dafür gibt es ein Dokument', 'entgeltaufstellung'), ende = z('Deine Bank muss sie') - 0.2;
  return <Folie s={s} ab={a} bis={ende}>
    <Satz s={s} x={160} y={250} groesse={116} teile={[['Was', a], ['zahlst', a + 0.1], ['du', a + 0.2], ['\n', 0], ['wirklich?', w('Wie findest du heraus', 'wirklich')]]} />
    <Bild s={s} ab={z('Dafür gibt es ein Dokument')} name="clipboard" x={1420} y={520} groesse={460} dreh={4} /><Bild s={s} ab={e} name="magnifying-glass-tilted-left" x={1560} y={640} groesse={220} />
    <Satz s={s} x={160} y={620} groesse={110} teile={[['Entgeltaufstellung', e, {marker: true, farbe: C.gruen}]]} />
  </Folie>; };
const Gesetz: React.FC<{s: number}> = ({s}) => { const a = z('Deine Bank muss sie'), mi = w('Deine Bank muss sie', 'mindestens'), ko = w('Deine Bank muss sie', 'kostenlos'), ende = z('Darin steht jedes') - 0.2, b = BELEGE.zkg10;
  return <Folie s={s} ab={a} bis={ende}><Beleg s={s} ab={a} bild={b.bild} w={b.w} h={b.h} marker={[b.marker[2], b.marker[1]]} zeiten={[[mi, mi + 0.8], [ko, ko + 0.6]]} x={200} y={160} breite={1520} hoehe={600} />
    <Satz s={s} mitte x={0} breite={1920} y={810} groesse={72} teile={[['Einmal', mi + 0.2], ['im', mi + 0.3], ['Jahr.', mi + 0.4], ['Kostenlos.', ko, {marker: true}]]} /></Folie>; };
const Postfach: React.FC<{s: number}> = ({s}) => { const a = z('Darin steht jedes'), o = z('Oft liegt sie'), u = w('Oft liegt sie', 'ungelesen'), ende = z('Merk dir also') - 0.2;
  const posten = ['Kontoführung', 'Girocard', 'Überweisungen', 'Dispozinsen'];
  return <Folie s={s} ab={a} bis={ende}>
    <div style={{position: 'absolute', left: 160, top: 200, width: 900, height: 680, background: C.hell, borderRadius: 24, opacity: k01(s, a, 0.4)}} />
    <Klein s={s} ab={a + 0.1} text="Entgeltaufstellung" x={230} y={250} groesse={56} farbe={C.gruen} gewicht={800} />
    {posten.map((p, i) => <React.Fragment key={p}><Klein s={s} ab={a + 0.4 + i * 0.25} text={p} x={230} y={380 + i * 115} groesse={54} farbe={C.text} gewicht={600} /><Klein s={s} ab={a + 0.55 + i * 0.25} text="… €" x={850} y={380 + i * 115} groesse={54} farbe={C.grau} gewicht={700} breite={150} /></React.Fragment>)}
    <Bild s={s} ab={o} name="laptop" x={1440} y={500} groesse={420} />
    {s > u && <div style={{position: 'absolute', left: 1580, top: 280, width: 110, height: 110, borderRadius: 55, background: C.rot, color: 'white', fontFamily: FONT.body, fontWeight: 800, fontSize: 56, lineHeight: '110px', textAlign: 'center', scale: String(k01(s, u, 0.4, AUS))}}>1</div>}
    <Klein s={s} ab={u} text="ungelesen im Onlinebanking" x={1090} y={760} breite={700} mitte groesse={50} farbe={C.grau} />
  </Folie>; };
const Merk: React.FC<{s: number}> = ({s}) => { const a = z('Merk dir also'), r = w('Merk dir also', 'rechne'), v = z('Und vergleiche es'), sz = w('Und vergleiche es', 'sechzig');
  return <Folie s={s} ab={a} bis={ENDE - 0.1}>
    <div style={{position: 'absolute', left: 160, top: 330, height: 330, width: 12, background: C.gruen, borderRadius: 5, transformOrigin: 'top', scale: `1 ${k01(s, a, 0.6, WEICH)}`}} />
    <Klein s={s} ab={a} text="MERK DIR" x={230} y={280} groesse={44} farbe={C.gruen} gewicht={800} />
    <Bild s={s} ab={a + 0.3} name="light-bulb" x={1580} y={500} groesse={340} /><Satz s={s} x={230} y={350} groesse={130} teile={[['Rechne', r], ['aufs', r + 0.12], ['Jahr.', r + 0.24], ['\n', 0], ['Vergleiche', v + 0.1], ['mit', v + 0.3], ['60 €.', sz, {marker: true}]]} />
  </Folie>; };

export const MusterSchlicht: React.FC = () => {
  const s = useCurrentFrame() / 30, q = (a: string) => z(a);
  const quelle = s > q('Ist das viel') && s < q('Dabei machen beide') ? 'Quelle: Stiftung Warentest, Finanztest 9/2026 · dein Konto = Rechenbeispiel' : s > q('Und was ist dann') && s < q('Und der Grundpreis') ? 'Quelle: Stiftung Warentest · dein Konto = Rechenbeispiel' : s > q('Deine Bank muss sie') && s < q('Darin steht jedes') ? 'Quelle: Zahlungskontengesetz, § 10 (Auszug)' : s > q('Sagen wir') && s < q('Ist das viel') ? 'Rechenbeispiel' : undefined;
  return <AbsoluteFill style={{background: C.grund}}>
    <Hook s={s} /><Titel s={s} /><KapitelFolie s={s} ab={KAP[0].ab} bis={z('Sagen wir') - 0.25} nr={1} titel={KAP[0].titel} />
    <Jahr s={s} /><Viel s={s} /><Schnitt s={s} /><Achse s={s} /><Kern s={s} /><Gratis s={s} /><Grenze s={s} /><Extras s={s} /><Aufstellung s={s} /><Gesetz s={s} /><Postfach s={s} /><Merk s={s} />
    <Rahmen s={s} ende={ENDE} kapitel={KAP} quelle={quelle} />
    <Audio src={staticFile('youtube/muster-schlicht/voiceover.wav')} endAt={Math.round((ENDE + 0.5) * 30)} />
    <Audio src={staticFile('kanal/klang/musik.wav')} loop volume={(f) => musikPegel(f / 30, Z.worte) * 0.8} />
    {[KAP[0].ab].map((t) => <Sequence key={t} from={Math.round((t - 0.3) * 30)} durationInFrames={60} layout="none"><Audio src={staticFile('kanal/klang/whoosh.wav')} volume={0.18} /></Sequence>)}
  </AbsoluteFill>;
};
void von; void AUS;
