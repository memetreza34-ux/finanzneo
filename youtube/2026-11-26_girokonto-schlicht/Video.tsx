import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from '../../src/brand/fonts';
import {Auf, AUS, Beleg, Bild, C, de, Folie, Icon, k01, KapitelFolie, Klein, kk, Pfeil, Punktfeld, Rahmen, Satz, Teil, von, WEICH, Zaehler} from '../../src/langvideo/schlicht';
import {norm, Timing} from '../../src/shorts/kern';
import {musikPegel} from '../../src/shorts/ton';
import {BELEGE} from '../2026-11-25_girokonto-brief/belege';
import roh from '../2026-11-26_muster-schlicht/timing.json';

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
const ENDE = Z.ende + 0.8;
const ENDE1 = z('Kapitel zwei') - 0.25;
export const GIRO_SCHLICHT_FRAMES = Math.ceil((ENDE + 1.2) * 30);
const KAP = [{ab: z('Kapitel eins'), nr: 1, titel: 'Was dein Konto wirklich kostet'}, {ab: z('Kapitel zwei'), nr: 2, titel: 'Der Brief'}, {ab: z('Kapitel drei'), nr: 3, titel: 'Dein Geld zurück'}, {ab: z('Kapitel vier'), nr: 4, titel: 'Der Haken'}, {ab: z('Kapitel fünf'), nr: 5, titel: 'Was das für dich heißt'}];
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
  return <Folie s={s} ab={a} bis={ENDE1}>
    <div style={{position: 'absolute', left: 160, top: 330, height: 330, width: 12, background: C.gruen, borderRadius: 5, transformOrigin: 'top', scale: `1 ${k01(s, a, 0.6, WEICH)}`}} />
    <Klein s={s} ab={a} text="MERK DIR" x={230} y={280} groesse={44} farbe={C.gruen} gewicht={800} />
    <Bild s={s} ab={a + 0.3} name="light-bulb" x={1580} y={500} groesse={340} /><Satz s={s} x={230} y={350} groesse={130} teile={[['Rechne', r], ['aufs', r + 0.12], ['Jahr.', r + 0.24], ['\n', 0], ['Vergleiche', v + 0.1], ['mit', v + 0.3], ['60 €.', sz, {marker: true}]]} />
  </Folie>; };

// ═══ Allgemeine Folien für Kapitel 2–5 ════════════════════════════════════════════════════════════════════
type F = {s: number; ab: number; bis: number};
const MerkF: React.FC<F & {zeilen: Teil[]; bild: string}> = ({s, ab, bis, zeilen: z0, bild}) => { const zeilen = z0.map((t, i) => (i === 0 ? [t[0], Math.min(t[1], ab + 0.15), t[2]] as Teil : t)); return <Folie s={s} ab={ab} bis={bis}>
  <div style={{position: 'absolute', left: 160, top: 330, height: 330, width: 12, background: C.gruen, borderRadius: 6, transformOrigin: 'top', scale: `1 ${k01(s, ab, 0.6, WEICH)}`}} />
  <Klein s={s} ab={ab} text="MERK DIR" x={230} y={280} groesse={44} farbe={C.gruen} gewicht={800} />
  <Bild s={s} ab={ab + 0.3} name={bild} x={1600} y={500} groesse={320} />
  <Satz s={s} x={230} y={350} groesse={120} teile={zeilen} /></Folie>; };
const BelegF: React.FC<F & {b: {bild: string; w: number; h: number; marker: number[][]}; zeiten: [number, number][]; satz?: Teil[]; marker?: number[][]}> = ({s, ab, bis, b, zeiten, satz, marker}) => <Folie s={s} ab={ab} bis={bis}>
  <Beleg s={s} ab={ab} bild={b.bild} w={b.w} h={b.h} marker={marker ?? b.marker} zeiten={zeiten} x={200} y={150} breite={1520} hoehe={satz ? 600 : 740} />
  {satz && <Satz s={s} mitte x={0} breite={1920} y={800} groesse={80} teile={satz} />}</Folie>;
/** Nummerierte Liste mit Bild je Zeile */
const ListeF: React.FC<F & {titel?: Teil[]; punkte: {ab: number; bild: string; text: string; nach?: string}[]; nummern?: boolean}> = ({s, ab, bis, titel, punkte, nummern = true}) => <Folie s={s} ab={ab} bis={bis}>
  {titel && <Satz s={s} x={160} y={150} groesse={96} teile={titel} />}
  {punkte.map((p, i) => { const y = (titel ? 360 : 260) + i * 190, k = k01(s, p.ab, 0.45); return <React.Fragment key={i}>
    {nummern && <div style={{position: 'absolute', left: 160, top: y + 18, width: 92, height: 92, borderRadius: 46, background: C.gruen, color: 'white', fontFamily: FONT.body, fontWeight: 800, fontSize: 52, lineHeight: '92px', textAlign: 'center', scale: String(k)}}>{i + 1}</div>}
    <Bild s={s} ab={p.ab} name={p.bild} x={nummern ? 370 : 230} y={y + 64} groesse={130} schweben={false} />
    <Klein s={s} ab={p.ab + 0.1} text={p.text} x={nummern ? 480 : 340} y={y + 26} groesse={66} farbe={C.text} gewicht={700} breite={1300} />
    {p.nach && <Klein s={s} ab={p.ab + 0.35} text={p.nach} x={nummern ? 480 : 340} y={y + 110} groesse={40} farbe={C.grau} gewicht={600} breite={1300} />}
  </React.Fragment>; })}</Folie>;
const FallF: React.FC<F & {nr: number; titel: string; bild: string; punkte: [number, string][]}> = ({s, ab, bis, nr, titel, bild, punkte}) => <Folie s={s} ab={ab} bis={bis}>
  <Klein s={s} ab={ab} text={`FALL ${nr}`} x={160} y={190} groesse={48} farbe={C.gruen} gewicht={800} />
  <Satz s={s} x={160} y={260} groesse={92} breite={1150} teile={titel.split(' ').map((t, i) => [t, ab + 0.15 + i * 0.07] as Teil)} />
  <Bild s={s} ab={ab + 0.2} name={bild} x={1560} y={470} groesse={380} />
  {punkte.map(([t0, t], i) => <div key={t} style={{position: 'absolute', left: 160, top: 560 + i * 110, display: 'flex', alignItems: 'center', gap: 28, fontFamily: FONT.body, fontWeight: 700, fontSize: 60, color: C.text, opacity: k01(s, t0, 0.35), translate: `${(1 - k01(s, t0, 0.5)) * 40}px 0`, whiteSpace: 'nowrap'}}>
    <svg width={64} height={64} viewBox="0 0 64 64"><circle cx={32} cy={32} r={30} fill={C.gruenHell} /><path d="M18 33 L28 43 L47 22" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k01(s, t0 + 0.1, 0.4, WEICH)} stroke={C.gruen} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>{t}</div>)}</Folie>;
/** Spalten, die wachsen. Wert, Beschriftung unten, Text oben */
const Spalten: React.FC<{s: number; werte: {v: number; ab: number; unten: string; farbe?: string; oben?: string; grau?: number}[]; x0: number; dx: number; breite: number; skala: number; boden?: number}> = ({s, werte, x0, dx, breite, skala, boden = 860}) => <>{werte.map((w, i) => { const k = k01(s, w.ab, 0.8, AUS), h = w.v * skala * k, x = x0 + i * dx; return s < w.ab ? null : <React.Fragment key={i}>
  <div style={{position: 'absolute', left: x, top: boden - h, width: breite, height: h, borderRadius: '12px 12px 0 0', background: w.grau ? `color-mix(in srgb, ${w.farbe ?? C.gruen} ${Math.round((1 - w.grau) * 100)}%, ${C.linie})` : w.farbe ?? C.gruen}} />
  <div style={{position: 'absolute', left: x - 40, width: breite + 80, top: boden + 16, textAlign: 'center', fontFamily: FONT.body, fontWeight: 700, fontSize: 36, color: C.grau}}>{w.unten}</div>
  {w.oben && <div style={{position: 'absolute', left: x - 60, width: breite + 120, top: boden - h - 64, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 46, color: w.grau ? C.grau : C.text, opacity: k01(s, w.ab + 0.5, 0.3)}}>{w.oben}</div>}
</React.Fragment>; })}<div style={{position: 'absolute', left: x0 - 40, top: boden, height: 4, width: werte.length * dx + 40, background: C.text, opacity: 0.85}} /></>;
/** Kontoauszug-Zeile */
const Buchung: React.FC<{s: number; ab: number; y: number; links: string; rechts: string; farbe?: string}> = ({s, ab, y, links, rechts, farbe = C.rot}) => { const k = k01(s, ab, 0.4); return s < ab ? null : <div style={{position: 'absolute', left: 260, top: y, width: 900, display: 'flex', justifyContent: 'space-between', fontFamily: FONT.body, fontWeight: 600, fontSize: 48, color: C.text, opacity: k, translate: `0 ${(1 - k) * -30}px`, borderBottom: `2px solid ${C.linie}`, paddingBottom: 14}}><span>{links}</span><span style={{color: farbe, fontWeight: 800}}>{rechts}</span></div>; };

// ═══ Kapitel 2: Der Brief ══════════════════════════════════════════════════════════════════════════════════
const Stufe: React.FC<F> = ({s, ab, bis}) => { const fr = w('Dein Konto hat nicht', 'früher'), se = w('Dein Konto hat nicht', 'sechs'), da = z('Dann kam zweitausendneunzehn'), po = w('Dann kam zweitausendneunzehn', 'post'), vi = w('Dann kam zweitausendneunzehn', 'vier');
  const X0 = 220, X1 = 1700, jx = (j: number) => X0 + ((j - 2015) / 11.8) * (X1 - X0), py = (v: number) => 860 - v * 34, zeich = von(s, ab + 0.2, vi + 1.8, 2015, 2026.8, (x) => x), sp = k01(s, vi - 0.1, 0.6, AUS);
  const pts: string[] = []; for (let j = 2015; j <= zeich; j += 0.05) pts.push(`${jx(j)},${py(j < 2019.25 ? 6.9 : 6.9 + 4 * (j < 2019.3 ? 0 : sp))}`);
  return <Folie s={s} ab={ab} bis={bis}>
    <Satz s={s} x={160} y={150} groesse={96} teile={[['Was', ab], ['dein', ab + 0.1], ['Konto', ab + 0.2], ['früher', fr, {marker: true}], ['kostete', fr + 0.2]]} />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {[2015, 2017, 2019, 2021, 2023, 2025].map((j) => <text key={j} x={jx(j)} y={900} textAnchor="middle" fontFamily="Inter" fontWeight={600} fontSize={32} fill={j === 2019 && s > da ? C.text : C.grau}>{j}</text>)}
      <line x1={X0} x2={X1} y1={850} y2={850} stroke={C.linie} strokeWidth={4} />
      {pts.length > 1 && <path d={`M${pts.join('L')}`} fill="none" stroke={s > vi ? C.rot : C.text} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />}
    </svg>
    <Zaehler s={s} ab={se} bis={99} ziel={6.9} von={6.9} nach={2} x={jx(2015.6)} y={py(6.9) - 170} groesse={110} breite={600} dauer={0.1} />
    {s > vi && <Zaehler s={s} ab={vi} bis={99} ziel={10.9} von={6.9} nach={2} x={jx(2020.5)} y={py(10.9) - 190} groesse={120} farbe={C.rot} breite={700} dauer={0.8} />}
    <Klein s={s} ab={vi + 0.4} text="+4 € jeden Monat" x={jx(2020.5)} y={py(10.9) - 60} groesse={50} farbe={C.rot} gewicht={800} />
    {s > po - 0.3 && <Bild s={s} ab={po - 0.3} name="envelope" x={jx(2019)} y={py(6.9) - 130} groesse={150} bis={vi + 0.6} />}
  </Folie>; };
const Kleingedruckt: React.FC<F> = ({s, ab, bis}) => { const we = w('Und ganz unten', 'wer'), zo = von(s, ab + 0.3, we, 0, 1);
  return <Folie s={s} ab={ab} bis={bis}>
    <div style={{position: 'absolute', left: 260, top: 200, width: 760, height: 820, background: 'white', borderRadius: 10, boxShadow: '0 20px 60px rgba(12,26,19,0.13), 0 0 0 1px rgba(12,26,19,0.07)', transformOrigin: '50% 90%', scale: String(1 + zo * 0.22), fontFamily: FONT.body, padding: '60px 64px', boxSizing: 'border-box'}}>
      <div style={{fontWeight: 800, fontSize: 30, color: C.gruen}}>Deine Bank</div>
      <div style={{fontWeight: 800, fontSize: 46, color: C.text, marginTop: 50, letterSpacing: '-0.02em'}}>Ihr Konto wird teurer</div>
      {[1, 0.92, 0.7, 1, 0.85, 0.6].map((b, i) => <div key={i} style={{height: 14, width: `${b * 100}%`, background: C.hell, borderRadius: 7, marginTop: 26}} />)}
      <div style={{marginTop: 40, fontWeight: 700, fontSize: 40}}>Neu: <span style={{color: C.rot}}>10,90 € im Monat</span></div>
      <div style={{position: 'absolute', left: 64, right: 64, bottom: 60, fontSize: 19, lineHeight: 1.5, color: C.grau}}>Die Änderungen gelten als genehmigt, <span style={{position: 'relative', color: C.text, fontWeight: 600}}><span style={{position: 'absolute', inset: '0 -2px', background: C.marker, transformOrigin: 'left', scale: `${k01(s, we + 0.2, 1.4, WEICH)} 1`}} /><span style={{position: 'relative'}}>wenn Sie nicht widersprechen.</span></span></div>
    </div>
    <Satz s={s} x={1200} y={330} groesse={88} breite={700} teile={[['Wer', we], ['nicht', w('Und ganz unten', 'nicht')], ['\n', 0], ['widerspricht,', w('Und ganz unten', 'widerspricht')], ['\n', 0], ['stimmt', w('Und ganz unten', 'stimmt')], ['zu.', w('Und ganz unten', 'zu'), {marker: true}]]} />
    <Klein s={s} ab={ab + 0.2} text="Beispielbrief, nachgestellt" x={1210} y={760} groesse={34} farbe={C.grau} />
  </Folie>; };
const Abgeheftet: React.FC<F> = ({s, ab, bis}) => { const h = w('Du hast nicht widersprochen', 'abgeheftet'), k = von(s, h - 0.3, h + 0.5, 0, 1, Easing.in(Easing.cubic));
  return <Folie s={s} ab={ab} bis={bis}>
    <Bild s={s} ab={ab} name="file-folder" x={960} y={560} groesse={460} schweben={false} />
    {k < 1 && <Bild s={s} ab={ab + 0.1} name="envelope" x={960} y={260 + k * 300} groesse={260 - k * 80} dreh={-6 + k * 6} schweben={false} />}
    <Klein s={s} ab={h} text="abgeheftet" x={560} y={840} breite={800} mitte groesse={60} farbe={C.text} gewicht={800} />
  </Folie>; };
const Zustimmen: React.FC<F> = ({s, ab, bis}) => { const au = w('Wenn die Bank deinen', 'ausdrücklich'), de2 = z('Deshalb fragen dich'), pu = s > de2 ? 1 + Math.abs(Math.sin((s - de2) * 3)) * 0.05 : 1;
  return <Folie s={s} ab={ab} bis={bis}>
    <Satz s={s} x={160} y={300} groesse={110} breite={1000} teile={[['Ohne', w('Wenn die Bank deinen', 'braucht')], ['dein', w('Wenn die Bank deinen', 'deine')], ['Ja', w('Wenn die Bank deinen', 'zustimmung'), {marker: true}], ['\n', 0], ['kein', au], ['neuer', au + 0.12], ['Preis.', au + 0.24]]} />
    <Bild s={s} ab={ab + 0.2} name="mobile-phone" x={1480} y={470} groesse={460} />
    {s > de2 && <div style={{position: 'absolute', left: 1300, top: 760, width: 360, padding: '22px 0', textAlign: 'center', borderRadius: 50, background: C.gruen, color: 'white', fontFamily: FONT.body, fontWeight: 800, fontSize: 46, scale: String(k01(s, de2, 0.4, AUS) * pu)}}>Zustimmen</div>}
  </Folie>; };
const Abgebucht: React.FC<F> = ({s, ab, bis}) => { const ih = z('Ihr Argument'), mo = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai'];
  return <Folie s={s} ab={ab} bis={bis}>
    <Klein s={s} ab={ab} text="Kontoauszug" x={260} y={170} groesse={52} farbe={C.gruen} gewicht={800} />
    {mo.map((m, i) => <Buchung key={m} s={s} ab={ab + 0.4 + i * 0.45} y={260 + i * 100} links={`${m}  Kontoführung`} rechts="−10,90 €" />)}
    {s > ih && <div style={{position: 'absolute', left: 1130, top: 330, width: 680, background: C.hell, borderRadius: 30, padding: '44px 50px', boxSizing: 'border-box', fontFamily: FONT.body, fontWeight: 800, fontSize: 58, lineHeight: 1.2, letterSpacing: '-0.02em', color: C.text, opacity: k01(s, ih, 0.4), scale: String(0.9 + 0.1 * k01(s, ih, 0.6, AUS))}}>„Du nutzt das Konto doch.<br /><span style={{color: C.grau}}>Also bist du einverstanden.“</span><div style={{fontSize: 30, fontWeight: 600, color: C.grau, marginTop: 20}}>Argument mancher Banken</div></div>}
  </Folie>; };
const Kunde: React.FC<F> = ({s, ab, bis}) => { const e = z('Ein Sparkassenkunde'), oh = w('Ein Sparkassenkunde', 'ohne');
  return <Folie s={s} ab={ab} bis={bis}>
    <Satz s={s} x={160} y={160} groesse={84} teile={[['Bundesgerichtshof,', ab + 0.1], ['November', w('Auch das landete', 'november')], ['2024', w('Auch das landete', 'november') + 0.3, {marker: true}]]} />
    <Bild s={s} ab={ab + 0.2} name="balance-scale" x={1560} y={560} groesse={360} />
    <Spalten s={s} x0={260} dx={250} breite={150} skala={2.6} werte={['2018', '2019', '2020', '2021'].map((j, i) => ({v: 40 + i * 20, ab: e + 0.2 + i * 0.3, unten: j}))} />
    <Klein s={s} ab={oh} text="gezahlt, nie zugestimmt" x={260} y={340} groesse={56} farbe={C.rot} gewicht={800} />
  </Folie>; };
const Zurueck192: React.FC<F> = ({s, ab, bis}) => { const eg = w('Über drei Jahre', 'egal'), r = w('Er bekam seine', 'hundert');
  return <Folie s={s} ab={ab} bis={bis}>
    <Bild s={s} ab={ab} name="hourglass-not-done" x={420} y={520} groesse={360} />
    <Satz s={s} x={760} y={250} groesse={100} breite={1100} teile={[['3', ab + 0.1], ['Jahre', ab + 0.2], ['nichts', ab + 0.3], ['gesagt?', ab + 0.4, {strich: eg}], ['Egal.', eg, {farbe: C.gruen}]]} />
    {s > r - 0.1 && <><Zaehler s={s} ab={r} bis={99} ziel={192} x={760} y={480} groesse={260} farbe={C.gruen} breite={1100} /><Klein s={s} ab={r + 0.6} text="zurück" x={770} y={770} groesse={56} farbe={C.grau} /></>}
  </Folie>; };
// ═══ Kapitel 3 ═════════════════════════════════════════════════════════════════════════════════════════════
const Verjaehrung: React.FC<F> = ({s, ab, bis}) => { const le = w('Bekommst du jetzt', 'leider'), n = z('Nach drei Jahren'), ve = w('Nach drei Jahren', 'verjährung');
  return <Folie s={s} ab={ab} bis={bis}>
    <Satz s={s} x={160} y={150} groesse={90} teile={s < z('Bekommst du jetzt') ? [['4 €', ab + 0.1, {farbe: C.rot}], ['zu', ab + 0.2], ['viel,', ab + 0.3], ['seit', w('Zurück zu deinem', 'seit')], ['2019', w('Zurück zu deinem', 'seit') + 0.15]] : s < n ? [['Alles', z('Bekommst du jetzt')], ['zurück?', z('Bekommst du jetzt') + 0.15], ['Leider', le, {farbe: C.rot}], ['nicht.', le + 0.15, {farbe: C.rot}]] : [['Nach', n], ['3', n + 0.1], ['Jahren:', n + 0.2], ['Verjährung', ve, {marker: true, rot: true}]]} />
    <Spalten s={s} x0={240} dx={190} breite={130} skala={6} werte={[2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map((j, i) => ({v: j === 2026 ? 44 : 48, ab: ab + 0.5 + i * 0.22, unten: String(j), oben: s > ve && j < 2023 ? 'weg' : `${j === 2026 ? 44 : 48} €`, farbe: j < 2023 && s > n + 0.3 ? C.rot : C.gruen, grau: j < 2023 ? k01(s, ve, 0.6) * 0.85 : 0}))} />
  </Folie>; };
const Uhr: React.FC<F> = ({s, ab, bis}) => { const b = z('Was du zweitausenddreiundzwanzig'), si = w('Was du zweitausenddreiundzwanzig', 'silvester'), X = (j: number) => 220 + (j - 2023) * 400;
  return <Folie s={s} ab={ab} bis={bis}>
    <Satz s={s} x={160} y={150} groesse={96} teile={[['Die', ab], ['Uhr', ab + 0.1], ['startet', ab + 0.2], ['am', ab + 0.3], ['Jahresende', w('Aber die Uhr startet', 'ende'), {marker: true}]]} />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={X(2023)} x2={X(2023) + (X(2026.95) - X(2023)) * k01(s, ab + 0.3, 1, WEICH)} y1={640} y2={640} stroke={C.linie} strokeWidth={8} strokeLinecap="round" />
      {[2023, 2024, 2025, 2026].map((j) => <text key={j} x={X(j + 0.5)} y={720} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={40} fill={C.grau} opacity={k01(s, ab + 0.4 + (j - 2023) * 0.15, 0.4)}>{j}</text>)}
      <line x1={X(2024)} x2={X(2024) + (X(2027) - X(2024)) * k01(s, b + 0.3, 1.6, WEICH)} y1={640} y2={640} stroke={C.gruen} strokeWidth={12} strokeLinecap="round" />
      {[2024, 2025, 2026].map((j) => <line key={j} x1={X(j)} x2={X(j)} y1={610} y2={670} stroke={C.text} strokeWidth={4} opacity={k01(s, ab + 0.6, 0.4)} />)}
    </svg>
    <Bild s={s} ab={ab + 0.5} name="tear-off-calendar" x={X(2024)} y={480} groesse={150} schweben={false} />
    <Klein s={s} ab={ab + 0.6} text="31.12.2023: Start" x={X(2024) - 200} y={790} breite={400} mitte groesse={40} farbe={C.text} gewicht={700} />
    <Bild s={s} ab={si - 0.2} name="alarm-clock" x={X(2027) - 40} y={480} groesse={170} />
    <Klein s={s} ab={si} text="31.12.2026: Schluss" x={X(2027) - 260} y={790} breite={440} mitte groesse={40} farbe={C.rot} gewicht={800} />
    <Klein s={s} ab={b + 1} text="3 Jahre Zeit für alles aus 2023" x={X(2024)} y={540} breite={1440} mitte groesse={44} farbe={C.gruen} gewicht={800} />
  </Folie>; };
const Wissen: React.FC<F> = ({s, ab, bis}) => <Folie s={s} ab={ab} bis={bis}>
  <Bild s={s} ab={ab} name="light-bulb" x={1480} y={520} groesse={360} />
  <Satz s={s} x={160} y={340} groesse={130} teile={[['Gewusst?', ab + 0.1], ['\n', 0], ['Egal.', w('Ob du von', 'egal'), {marker: true}]]} /></Folie>;
const Rechnung47: React.FC<F> = ({s, ab, bis}) => { const mo = w('Also rechnen wir', 'siebenundvierzig'), e = w('Jeden Monat vier', 'hundert'), nu = z('Nur eins darfst'), v = z('An Silvester verfallen'), f = w('An Silvester verfallen', 'achtundvierzig');
  const n = (i: number) => von(s, w('Also rechnen wir', 'januar'), mo + 0.3, 0, 47, (x) => x) > i, jahre = [2023, 2024, 2025, 2026];
  return <Folie s={s} ab={ab} bis={bis}>
    {jahre.map((j, r) => { const weg = r === 0 ? k01(s, f, 0.8, Easing.in(Easing.cubic)) : 0; return <div key={j} style={{position: 'absolute', left: 160, top: 220 + r * 120, display: 'flex', gap: 10, alignItems: 'center', opacity: 1 - weg, translate: `${-weg * 300}px 0`}}>
      <span style={{width: 130, fontFamily: FONT.body, fontWeight: 700, fontSize: 38, color: r === 0 && s > v ? C.rot : C.grau}}>{j}</span>
      {new Array(12).fill(0).map((_, m) => { const i = r * 12 + m, an = i < 47 && n(i); return <div key={m} style={{width: 56, height: 84, borderRadius: 10, background: i >= 47 ? 'transparent' : an ? (r === 0 && s > v ? C.rot : C.gruen) : C.hell, border: i >= 47 ? `3px dashed ${C.linie}` : 'none', scale: an ? '1' : '0.92'}} />; })}</div>; })}
    <Zaehler s={s} ab={mo} bis={99} ziel={47} nachText=" × 4 €" x={1140} y={230} groesse={110} breite={760} dauer={0.6} />
    {s > e - 0.1 && <Zaehler s={s} ab={e} bis={99} ziel={s > f ? 188 - 48 * k01(s, f, 0.8) : 188} von={0} x={1140} y={380} groesse={200} farbe={s > f ? C.rot : C.gruen} breite={760} dauer={0.9} />}
    {s > nu && <div style={{position: 'absolute', left: 1140, top: 640, display: 'flex', alignItems: 'center', gap: 20}}><div style={{width: 120, height: 120, position: 'relative'}}><Bild s={s} ab={nu} name="alarm-clock" x={60} y={60} groesse={120} /></div><span style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 46, color: C.rot, opacity: k01(s, v, 0.3), whiteSpace: 'nowrap'}}>{s > f ? '48 € verfallen an Silvester' : 'Frist: Silvester'}</span></div>}
  </Folie>; };
const Haekchen: React.FC<F> = ({s, ab, bis}) => { const ha = z('Ein Häkchen'), d = z('Dann gilt der neue'), zu = w('Dann gilt der neue', 'zurück'), X = 260, M = 1060, E2 = 1760;
  return <Folie s={s} ab={ab} bis={bis}>
    <Satz s={s} x={160} y={170} groesse={96} teile={[['Doch', ab + 0.1], ['mal', ab + 0.2], ['zugestimmt?', w('Bevor du losschreibst', 'zugestimmt'), {marker: true}]]} />
    <div style={{position: 'absolute', left: X, top: 560, height: 90, width: (M - X) * k01(s, zu - 0.2, 0.8, WEICH), background: C.gruen, borderRadius: '14px 0 0 14px'}} />
    <div style={{position: 'absolute', left: M, top: 560, height: 90, width: (E2 - M) * k01(s, d, 0.8, WEICH), background: C.linie, borderRadius: '0 14px 14px 0'}} />
    {s > ha && <Bild s={s} ab={ha} name="check-mark-button" x={M} y={460} groesse={150} schweben={false} />}
    <Klein s={s} ab={ha + 0.2} text="dein Häkchen" x={M - 200} y={680} breite={400} mitte groesse={40} farbe={C.text} gewicht={700} />
    <Klein s={s} ab={zu} text="davor: zurückholen" x={X} y={770} breite={760} mitte groesse={50} farbe={C.gruen} gewicht={800} />
    <Klein s={s} ab={d + 0.3} text="danach: neuer Preis gilt" x={M} y={770} breite={700} mitte groesse={50} farbe={C.grau} gewicht={800} />
  </Folie>; };
const Fehler: React.FC<F> = ({s, ab, bis}) => { const ei = w('Aber jetzt kommt der Fehler', 'ein'), ni = w('Aber jetzt kommt der Fehler', 'nicht');
  return <Folie s={s} ab={ab} bis={bis}>
    <Klein s={s} ab={ab} text="DER TEURE FEHLER" x={160} y={200} groesse={48} farbe={C.rot} gewicht={800} />
    <Satz s={s} x={160} y={290} groesse={110} breite={1100} teile={[['Ein', ei], ['Brief', ei + 0.1], ['allein', ei + 0.2], ['\n', 0], ['stoppt', ni - 0.3], ['die', ni - 0.2], ['Frist', ni - 0.1], ['nicht.', ni, {marker: true, rot: true}]]} />
    <Bild s={s} ab={ei} name="envelope" x={1380} y={480} groesse={260} dreh={-8} />
    <Bild s={s} ab={ni - 0.1} name="hourglass-not-done" x={1640} y={600} groesse={260} dreh={Math.sin(s * 2) * 4} />
  </Folie>; };
const Schlichtung: React.FC<F> = ({s, ab, bis}) => { const an = w('Was sie anhält', 'antrag'), sl = w('Was sie anhält', 'schlichtungsstelle');
  return <Folie s={s} ab={ab} bis={bis}>
    <Satz s={s} x={160} y={300} groesse={110} breite={1100} teile={[['Was', ab], ['hilft:', ab + 0.15], ['\n', 0], ['Antrag', an], ['bei', an + 0.1], ['der', an + 0.2], ['\n', 0], ['Schlichtung', sl, {marker: true}]]} />
    <Bild s={s} ab={an} name="balance-scale" x={1480} y={500} groesse={420} />
    <Klein s={s} ab={sl + 0.5} text="hemmt die Frist ab Eingang" x={160} y={760} groesse={50} farbe={C.gruen} gewicht={800} breite={1100} />
  </Folie>; };
// ═══ Kapitel 4 ═════════════════════════════════════════════════════════════════════════════════════════════
const Nein: React.FC<F> = ({s, ab, bis}) => { const sc = z('Schön wär'), ba = w('Schön wär', 'bank');
  return <Folie s={s} ab={ab} bis={bis}>
    <Zaehler s={s} ab={ab + 0.1} bis={99} ziel={6.9} von={6.9} nach={2} x={160} y={250} groesse={200} breite={900} dauer={0.1} />
    <Satz s={s} x={160} y={490} groesse={80} teile={[['für', w('Jetzt denkst du', 'immer') - 0.1], ['immer?', w('Jetzt denkst du', 'immer'), {strich: sc + 0.2}]]} />
    <Satz s={s} x={160} y={650} groesse={92} breite={1500} teile={[['Auch', ba - 0.3], ['die', ba - 0.2], ['Bank', ba], ['darf', ba + 0.15], ['Nein', w('Schön wär', 'nein'), {marker: true, rot: true}], ['sagen.', w('Schön wär', 'nein') + 0.2]]} />
    <Bild s={s} ab={ba} name="cross-mark" x={1560} y={420} groesse={300} />
  </Folie>; };
const Recht: React.FC<F> = ({s, ab, bis}) => { const g = w('Du hast also kein Recht', 'gefragt');
  return <Folie s={s} ab={ab} bis={bis}>
    {[['cross-mark', 'Recht auf den alten Preis', ab + 0.2, true], ['check-mark-button', 'Recht, gefragt zu werden', g - 0.2, false]].map(([b, t, t0, x], i) => <React.Fragment key={i}>
      <Bild s={s} ab={t0 as number} name={b as string} x={300} y={380 + i * 260} groesse={170} schweben={false} />
      <Satz s={s} x={440} y={320 + i * 260} groesse={92} breite={1400} teile={[[t as string, (t0 as number) + 0.1, x ? {strich: (t0 as number) + 0.8, farbe: C.grau} : {marker: true}]]} /></React.Fragment>)}
  </Folie>; };
const Fristen: React.FC<F> = ({s, ab, bis}) => { const j = w('Aber das gilt auch', 'jederzeit'), h = w('Aber das gilt auch', 'höchstens'), S = 380;
  const Z2: React.FC<{y: number; t0: number; m: number; farbe: string; text: string; wert: string}> = ({y, t0, m, farbe, text, wert}) => { const k = k01(s, t0, 0.8, AUS); return s < t0 ? null : <>
    <div style={{position: 'absolute', left: 160, top: y, fontFamily: FONT.body, fontWeight: 700, fontSize: 60, color: C.text}}>{text}</div>
    <div style={{position: 'absolute', left: 560, top: y - 6, height: 92, width: m * S * k, background: farbe, borderRadius: 14}} />
    <div style={{position: 'absolute', left: 560 + m * S * k + 26, top: y, fontFamily: FONT.body, fontWeight: 800, fontSize: 64, color: farbe, whiteSpace: 'nowrap', opacity: k01(s, t0 + 0.4, 0.3)}}>{wert}</div></>; };
  return <Folie s={s} ab={ab} bis={bis}>
    <Satz s={s} x={160} y={170} groesse={96} teile={[['Kündigungsfrist', ab + 0.1, {marker: true}]]} />
    <Z2 y={400} t0={ab + 0.3} m={2} farbe={C.grau} text="Bank" wert="mind. 2 Monate" />
    <Z2 y={580} t0={j} m={1} farbe={C.gruen} text="Du" wert={s > h ? 'höchstens 1 Monat' : 'jederzeit'} />
  </Folie>; };
const Vergleichen: React.FC<F> = ({s, ab, bis}) => { const so = w('Deshalb ist die beste', 'sondern'), v = w('Deshalb ist die beste', 'vergleichen');
  return <Folie s={s} ab={ab} bis={bis}>
    <Satz s={s} mitte x={0} breite={1920} y={330} groesse={170} teile={[['Nein', w('Deshalb ist die beste', 'nein'), {strich: so, farbe: C.grau}]]} />
    <Satz s={s} mitte x={0} breite={1920} y={560} groesse={170} teile={[['Vergleichen', v - 0.05, {marker: true}]]} />
  </Folie>; };
const Bafin: React.FC<F> = ({s, ab, bis}) => { const ko = w('Dafür gibt es ein amtliches', 'kontenvergleich'), e = z('Er kostet nichts'), u = w('Er kostet nichts', 'und'), sort = k01(s, ko + 0.8, 1.2, WEICH);
  const R = [['Konto A', 131], ['Konto B', 0], ['Konto C', 58], ['Konto D', 96]] as const, rang = [...R].sort((a2, b2) => a2[1] - b2[1]).map((x) => x[0]);
  return <Folie s={s} ab={ab} bis={bis}>
    <div style={{position: 'absolute', left: 160, top: 170, width: 900, height: 740, background: C.hell, borderRadius: 26, opacity: k01(s, ab, 0.4)}} />
    <Klein s={s} ab={ab + 0.1} text="Kontenvergleich der BaFin" x={220} y={210} groesse={48} farbe={C.gruen} gewicht={800} />
    {R.map(([n, p], i) => { const y = 330 + (i * (1 - sort) + rang.indexOf(n) * sort) * 130; return <div key={n} style={{position: 'absolute', left: 220, top: y, width: 780, height: 100, background: 'white', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 36px', boxSizing: 'border-box', fontFamily: FONT.body, fontWeight: 700, fontSize: 46, color: C.text, opacity: k01(s, ab + 0.3 + i * 0.12, 0.3), boxShadow: rang.indexOf(n) === 0 && sort > 0.9 ? `0 0 0 5px ${C.gruen}` : 'none'}}><span>{n}</span><span style={{fontWeight: 800}}>{p} € / Jahr</span></div>; })}
    <Satz s={s} x={1160} y={340} groesse={84} breite={700} teile={[['amtlich', ko + 0.2, {marker: true}], ['\n', 0], ['kostenlos', e + 0.3], ['\n', 0], ['ohne', u], ['Empfehlung', u + 0.2]]} />
    <Klein s={s} ab={ko + 0.4} text="Ansicht nachgestellt, Beispielwerte" x={160} y={930} groesse={30} farbe={C.grau} />
  </Folie>; };
const Umzug: React.FC<F> = ({s, ab, bis}) => { const kh = w('Und der Umzug', 'kontowechselhilfe'), er = z('Du gibst der neuen');
  const Box: React.FC<{x: number; t0: number; titel: string; gruen?: boolean}> = ({x, t0, titel, gruen}) => <><div style={{position: 'absolute', left: x - 230, top: 400, width: 460, height: 360, borderRadius: 26, background: gruen ? C.gruenHell : C.hell, opacity: k01(s, t0, 0.4), scale: String(0.94 + 0.06 * k01(s, t0, 0.5, AUS))}} /><Bild s={s} ab={t0 + 0.1} name="credit-card" x={x} y={540} groesse={200} schweben={false} /><Klein s={s} ab={t0 + 0.2} text={titel} x={x - 230} y={660} breite={460} mitte groesse={50} farbe={C.text} gewicht={800} /></>;
  return <Folie s={s} ab={ab} bis={bis}>
    <Satz s={s} mitte x={0} breite={1920} y={170} groesse={100} teile={[['Kontowechselhilfe', kh, {marker: true}]]} />
    <Box x={460} t0={ab + 0.2} titel="altes Konto" /><Box x={1460} t0={ab + 0.5} titel="neues Konto" gruen />
    <Pfeil s={s} ab={ab + 0.8} d="M720 580 H1200" breite={8} farbe={C.gruen} />
    <Klein s={s} ab={er} text="Du: einmal erlauben" x={560} y={830} breite={800} mitte groesse={52} farbe={C.gruen} gewicht={800} />
  </Folie>; };
const ZiehtMit: React.FC<F> = ({s, ab, bis}) => { const l = 'Deine Daueraufträge', P = [['tear-off-calendar', 'Daueraufträge', z(l)], ['receipt', 'Lastschriften', w(l, 'lastschriften')], ['clipboard', 'wer dir Geld schickt', w(l, 'liste')]] as const;
  return <Folie s={s} ab={ab} bis={bis}>
    <Satz s={s} mitte x={0} breite={1920} y={170} groesse={96} teile={[['Das', ab], ['zieht', ab + 0.1], ['alles', ab + 0.2], ['mit', ab + 0.3, {marker: true}]]} />
    {P.map(([b, t, t0], i) => { const k = von(s, t0, t0 + 1, 0, 1, WEICH), x = 360 + i * 600; return <React.Fragment key={t}><Bild s={s} ab={t0} name={b} x={x} y={560 - Math.sin(k * Math.PI) * 30} groesse={230} schweben={false} /><Klein s={s} ab={t0 + 0.2} text={t} x={x - 300} y={720} breite={600} mitte groesse={52} farbe={C.text} gewicht={700} /></React.Fragment>; })}
  </Folie>; };
const Summe: React.FC<F> = ({s, ab, bis}) => { const n = z('Jetzt rechnen wir zusammen') + 0.4, ze = z('In zehn Jahren'), e = w('In zehn Jahren', 'eintausend'), da = z('Dazu die hundert'), fa = w('Macht fast', 'fast');
  return <Folie s={s} ab={ab} bis={bis}>
    <Spalten s={s} x0={220} dx={110} breite={80} skala={0.38} boden={880} werte={new Array(10).fill(0).map((_, i) => ({v: 130.8 * (i + 1), ab: i === 0 ? n : ze + i * 0.12, unten: String(i + 1)}))} />
    {s > da && <div style={{position: 'absolute', left: 220 + 9 * 110, top: 880 - 1308 * 0.38 - 188 * 0.38 * k01(s, da + 0.2, 0.7, AUS), width: 80, height: 188 * 0.38 * k01(s, da + 0.2, 0.7, AUS), background: '#7FD6A8', borderRadius: '12px 12px 0 0'}} />}
    <Klein s={s} ab={ab + 0.1} text="Jahre mit einem Konto für 0 €" x={220} y={940} groesse={34} farbe={C.grau} />
    <Zaehler s={s} ab={n} bis={99} ziel={s < ze ? 130.8 : s < da ? 1308 : 1496} von={s < ze ? 0 : s < da ? 130.8 : 1308} nach={s < ze ? 2 : 0} x={1360} y={250} groesse={150} farbe={C.gruen} breite={560} dauer={s < ze ? 0.8 : s < da ? e - ze + 0.5 : 0.8} />
    <Klein s={s} ab={n + 0.3} text={s < ze ? 'pro Jahr gespart' : s < da ? 'in zehn Jahren' : '+ 188 € zurück'} x={1370} y={430} groesse={46} farbe={C.grau} breite={560} />
    {s > fa && <Satz s={s} x={1370} y={560} groesse={80} breite={560} teile={[['fast', fa], ['1.500 €', fa + 0.1, {marker: true}]]} />}
  </Folie>; };
// ═══ Kapitel 5 ═════════════════════════════════════════════════════════════════════════════════════════════
const Gutschein: React.FC<F> = ({s, ab, bis}) => { const h = z('Hol ihn raus'), re = w('Hol ihn raus', 'rechnung'), gu = w('Hol ihn raus', 'gutschein');
  return <Folie s={s} ab={ab} bis={bis}>
    <Bild s={s} ab={ab} name="file-folder" x={460} y={560} groesse={380} bis={h - 0.1} schweben={false} />
    <Bild s={s} ab={h} name="envelope" x={460} y={500} groesse={340} dreh={-6} />
    <Satz s={s} x={860} y={300} groesse={120} breite={1000} teile={[['Und', ab], ['dein', ab + 0.1], ['Brief?', ab + 0.2], ['\n', 0], ['Rechnung', re, {strich: gu - 0.1, farbe: C.grau}], ['\n', 0], ['Gutschein.', gu, {marker: true}]]} />
    {s > gu + 0.4 && <Zaehler s={s} ab={gu + 0.4} bis={99} ziel={188} x={870} y={760} groesse={120} farbe={C.gruen} breite={700} dauer={0.8} />}
  </Folie>; };
const Ende: React.FC<F> = ({s, ab, bis}) => <Folie s={s} ab={ab} bis={bis}>
  <Satz s={s} mitte x={0} breite={1920} y={300} groesse={120} teile={[['Hat', ab], ['es', ab + 0.1], ['geholfen?', ab + 0.2]]} />
  <div style={{position: 'absolute', left: 660, top: 520, width: 600, padding: '30px 0', textAlign: 'center', borderRadius: 60, background: C.gruen, color: 'white', fontFamily: FONT.body, fontWeight: 800, fontSize: 64, scale: String(k01(s, w('Wenn dir das geholfen', 'abonnier'), 0.5, AUS) * (1 + Math.max(0, Math.sin((s - ab) * 3)) * 0.03))}}>FinanzNeo abonnieren</div>
  <Bild s={s} ab={z('Und schick es')} name="envelope-with-arrow" x={960} y={830} groesse={180} />
</Folie>;

// ═══ Ablauf ════════════════════════════════════════════════════════════════════════════════════════════════
type Teilfolie = {ab: number; C: React.FC<F>};
const L = (a: string, wort?: string) => z(a, wort);
const AB2: Teilfolie[] = [
  {ab: L('Dein Konto hat nicht'), C: Stufe}, {ab: L('Und ganz unten'), C: Kleingedruckt}, {ab: L('Du hast nicht widersprochen'), C: Abgeheftet},
  {ab: L('Aber genau diese Klausel'), C: ({s, ab, bis}) => <BelegF s={s} ab={ab} bis={bis} b={BELEGE.bgh21} zeiten={[[L('Aber genau diese Klausel', 'klausel'), L('Aber genau diese Klausel', 'gekippt')], [L('Aber genau diese Klausel', 'gekippt'), L('Aber genau diese Klausel', 'gekippt') + 0.8]]} satz={[['Schweigen', L('Dein Schweigen ist')], ['ist', L('Dein Schweigen ist', 'ist')], ['kein', L('Dein Schweigen ist', 'kein')], ['Ja.', L('Dein Schweigen ist', 'ja'), {marker: true}]]} />},
  {ab: L('Wenn die Bank deinen'), C: Zustimmen}, {ab: L('Manche haben aber'), C: Abgebucht}, {ab: L('Auch das landete'), C: Kunde},
  {ab: L('Und das Gericht sagt'), C: ({s, ab, bis}) => <BelegF s={s} ab={ab} bis={bis} b={BELEGE.bgh24} zeiten={[[ab + 0.5, L('Und das Gericht sagt', 'kein')], [L('Und das Gericht sagt', 'kein'), L('Und das Gericht sagt', 'kein') + 0.8]]} satz={[['Nutzen', L('Und das Gericht sagt', 'nutzen')], ['ist', L('Und das Gericht sagt', 'ist')], ['kein', L('Und das Gericht sagt', 'kein')], ['Ja.', L('Und das Gericht sagt', 'einverständnis'), {marker: true}]]} />},
  {ab: L('Über drei Jahre'), C: Zurueck192},
  {ab: L('Merk dir: Kein Klick'), C: ({s, ab, bis}) => <MerkF s={s} ab={ab} bis={bis} bild="check-mark-button" zeilen={[['Kein', L('Merk dir: Kein Klick', 'kein')], ['Klick,', L('Merk dir: Kein Klick', 'klick')], ['kein', L('Merk dir: Kein Klick', 'klick') + 0.25], ['Ja.', L('Merk dir: Kein Klick', 'ja')], ['\n', 0], ['Kein', L('Und ohne Ja', 'kein')], ['neuer', L('Und ohne Ja', 'neuer')], ['Preis.', L('Und ohne Ja', 'preis'), {marker: true}]]} />},
  {ab: L('Zurück zu deinem'), C: Verjaehrung}, {ab: L('Aber die Uhr startet'), C: Uhr}, {ab: L('Ob du von'), C: Wissen}, {ab: L('Also rechnen wir'), C: Rechnung47}, {ab: L('Bevor du losschreibst'), C: Haekchen},
  {ab: L('Und so holst'), C: ({s, ab, bis}) => <ListeF s={s} ab={ab} bis={bis} titel={[['So', ab], ['holst', ab + 0.1], ['du', ab + 0.2], ['es', ab + 0.3], ['dir', ab + 0.4, {marker: true}]]} punkte={[{ab: L('Und so holst', 'schreib'), bild: 'memo', text: 'Bank anschreiben', nach: 'welche Erhöhung du nie genehmigt hast'}, {ab: L('Zweitens: Verlange'), bild: 'euro-banknote', text: 'Differenz zurückverlangen', nach: 'in unserem Beispiel 4 € pro Monat'}, {ab: L('Die Verbraucherzentralen'), bild: 'page-facing-up', text: 'Musterbrief nutzen', nach: 'kostenlos bei den Verbraucherzentralen'}]} />},
  {ab: L('Aber jetzt kommt der Fehler'), C: Fehler}, {ab: L('Was sie anhält'), C: Schlichtung},
  {ab: L('So steht es im Bürgerlichen'), C: ({s, ab, bis}) => <BelegF s={s} ab={ab} bis={bis} b={BELEGE.bgb204} zeiten={[[ab + 0.2, ab + 0.7], [ab + 0.7, ab + 1.2], [ab + 1.2, ab + 1.9], [ab + 1.9, ab + 2.4]]} satz={[['Für', L('So steht es im Bürgerlichen', 'kostenlos') - 0.3], ['dich', L('So steht es im Bürgerlichen', 'kostenlos') - 0.2], ['kostenlos.', L('So steht es im Bürgerlichen', 'kostenlos'), {marker: true}]]} />},
  {ab: L('Merk dir: Erst der Brief'), C: ({s, ab, bis}) => <MerkF s={s} ab={ab} bis={bis} bild="tear-off-calendar" zeilen={[['Erst', L('Merk dir: Erst der Brief', 'erst')], ['der', L('Merk dir: Erst der Brief', 'der')], ['Brief.', L('Merk dir: Erst der Brief', 'brief')], ['\n', 0], ['Dann', L('Merk dir: Erst der Brief', 'dann')], ['Schlichtung.', L('Merk dir: Erst der Brief', 'schlichtung')], ['\n', 0], ['Vor', L('Und beides', 'vor')], ['Silvester.', L('Und beides', 'silvester'), {marker: true}]]} />},
  {ab: L('Jetzt denkst du'), C: Nein},
  {ab: L('Sie kann dein'), C: ({s, ab, bis}) => <BelegF s={s} ab={ab} bis={bis} b={BELEGE.bgb675h} zeiten={[[L('Sie kann dein', 'zwei') - 0.2, L('Sie kann dein', 'zwei') + 0.3], [L('Sie kann dein', 'zwei') + 0.3, L('Sie kann dein', 'zwei') + 0.9]]} satz={[['Mindestens', L('Sie kann dein', 'mindestens')], ['zwei', L('Sie kann dein', 'zwei')], ['Monate.', L('Sie kann dein', 'monaten'), {marker: true}]]} />},
  {ab: L('Du hast also kein Recht'), C: Recht}, {ab: L('Aber das gilt auch'), C: Fristen}, {ab: L('Deshalb ist die beste'), C: Vergleichen}, {ab: L('Dafür gibt es ein amtliches'), C: Bafin}, {ab: L('Und der Umzug'), C: Umzug},
  {ab: L('Die fordert innerhalb'), C: ({s, ab, bis}) => <BelegF s={s} ab={ab} bis={bis} b={BELEGE.zkg22} zeiten={[[L('Die fordert innerhalb', 'zwei') - 0.3, L('Die fordert innerhalb', 'zwei') + 0.8]]} satz={[['Zwei', L('Die fordert innerhalb', 'zwei')], ['Geschäftstage.', L('Die fordert innerhalb', 'geschäftstagen'), {marker: true}]]} />},
  {ab: L('Deine Daueraufträge'), C: ZiehtMit},
  {ab: L('Drei Schritte'), C: ({s, ab, bis}) => <ListeF s={s} ab={ab} bis={bis} titel={[['Drei', ab], ['Schritte', ab + 0.12, {marker: true}]]} punkte={[{ab: L('Drei Schritte', 'erstens'), bild: 'credit-card', text: 'Neues Konto eröffnen', nach: 'bevor du das alte kündigst'}, {ab: L('Zweitens: Kontowechselhilfe'), bild: 'spiral-calendar', text: 'Kontowechselhilfe beantragen', nach: 'mit festem Datum'}, {ab: L('Drittens: Das alte'), bild: 'magnifying-glass-tilted-left', text: 'Altes Konto beobachten', nach: 'noch ein paar Wochen'}]} />},
  {ab: L('Jetzt rechnen wir zusammen'), C: Summe},
  {ab: L('Merk dir: Du musst'), C: ({s, ab, bis}) => <MerkF s={s} ab={ab} bis={bis} bild="balance-scale" zeilen={[['Nicht', L('Merk dir: Du musst', 'nicht')], ['Nein', L('Merk dir: Du musst', 'nein')], ['sagen.', L('Merk dir: Du musst', 'sagen')], ['\n', 0], ['Vergleichen.', L('Du musst vergleichen', 'vergleichen'), {marker: true}]]} />},
  {ab: L('Das sind Beispiele'), C: ({s, ab, bis}) => <Folie s={s} ab={ab} bis={bis}><Satz s={s} mitte x={0} breite={1920} y={400} groesse={110} teile={[['Vier', ab], ['typische', ab + 0.1], ['Fälle', ab + 0.2, {marker: true}]]} /><Klein s={s} ab={L('Das sind Beispiele', 'keine')} text="Beispiele, keine Rechtsberatung" x={460} y={600} breite={1000} mitte groesse={46} /></Folie>},
  {ab: L('Fall eins'), C: ({s, ab, bis}) => <FallF s={s} ab={ab} bis={bis} nr={1} titel="Ein Brief mit neuen Preisen liegt vor dir" bild="envelope" punkte={[[L('Dann klick nicht'), 'nicht sofort zustimmen'], [L('Dann klick nicht', 'rechne'), 'aufs Jahr rechnen'], [L('Dann klick nicht', 'vergleich'), 'erst vergleichen']]} />},
  {ab: L('Fall zwei'), C: ({s, ab, bis}) => <FallF s={s} ab={ab} bis={bis} nr={2} titel="Jahrelang mehr gezahlt, nie zugestimmt" bild="memo" punkte={[[L('Dann hol dir', 'musterbrief'), 'Musterbrief schicken'], [L('Dann hol dir', 'antrag'), 'Schlichtung beantragen'], [L('Dann hol dir', 'silvester'), 'vor Silvester']]} />},
  {ab: L('Fall drei'), C: ({s, ab, bis}) => <FallF s={s} ab={ab} bis={bis} nr={3} titel="Du brauchst deine Filiale" bild="house" punkte={[[L('Dann kann ein', 'gebühr'), 'Gebühr kann passen'], [L('Dann kann ein', 'kleineren'), 'kleineres Paket fragen']]} />},
  {ab: L('Fall vier'), C: ({s, ab, bis}) => <FallF s={s} ab={ab} bis={bis} nr={4} titel="Ausbildung oder Studium" bild="light-bulb" punkte={[[L('Dann liegt deine', 'dreißig'), 'günstig: bis 30 € im Jahr'], [L('Dann liegt deine', 'zahlst'), 'mehr? Dann vergleichen']]} />},
  {ab: L('Und dein Brief vom'), C: Gutschein}, {ab: L('Wenn dir das geholfen'), C: ({s, ab}) => <Ende s={s} ab={ab} bis={ENDE + 5} />},
];
const QUELLEN: [string, string][] = [
  ['Dein Konto hat nicht', 'Rechenbeispiel'], ['Und ganz unten', ''], ['Aber genau diese Klausel', 'Quelle: Bundesgerichtshof, Urteil vom 27.04.2021, XI ZR 26/20 (Auszug)'], ['Wenn die Bank deinen', 'Quelle: BGH, XI ZR 26/20'], ['Manche haben aber', ''],
  ['Auch das landete', 'Quelle: Bundesgerichtshof, Urteil vom 19.11.2024, XI ZR 139/23 (Säulen schematisch)'], ['Und das Gericht sagt', 'Quelle: Bundesgerichtshof, Pressemitteilung 219/2024 (Auszug)'], ['Merk dir: Kein Klick', ''],
  ['Zurück zu deinem', 'Rechenbeispiel · Verjährung: § 195 BGB, BGH XI ZR 45/24'], ['Aber die Uhr startet', '§ 199 BGB: Beginn mit dem Schluss des Jahres (vereinfacht)'], ['Ob du von', 'Quelle: Bundesgerichtshof, Urteil vom 03.06.2025, XI ZR 45/24'], ['Also rechnen wir', 'Rechenbeispiel: 4 € im Monat, Januar 2023 bis November 2026'],
  ['Bevor du losschreibst', 'Zustimmung wirkt nur für die Zukunft (Einschätzung der Verbraucherzentrale Hamburg)'], ['Und so holst', 'Musterbriefe: Verbraucherzentralen'], ['Aber jetzt kommt der Fehler', '§ 204 BGB nennt einen einfachen Brief nicht'], ['So steht es im Bürgerlichen', 'Quelle: § 204 Abs. 1 Nr. 4 BGB (Auszug) · Ombudsmann der privaten Banken'], ['Merk dir: Erst der Brief', ''],
  ['Sie kann dein', 'Quelle: § 675h Abs. 2 BGB (Auszug), wenn ein Kündigungsrecht vereinbart ist'], ['Aber das gilt auch', 'Quelle: § 675h BGB'], ['Deshalb ist die beste', ''], ['Dafür gibt es ein amtliches', 'kontenvergleich.bafin.de'], ['Und der Umzug', 'Quelle: Zahlungskontengesetz, § 20'], ['Die fordert innerhalb', 'Quelle: Zahlungskontengesetz, § 22 (Auszug)'],
  ['Drei Schritte', ''], ['Jetzt rechnen wir zusammen', 'Rechenbeispiel: 130,80 € × 10 + 188 €'], ['Merk dir: Du musst', ''], ['Das sind Beispiele', 'Beispiele, keine Rechtsberatung'], ['Und dein Brief vom', 'Rechenbeispiel, ob du Anspruch hast, hängt von deinem Fall ab'], ['Wenn dir das geholfen', ''],
];
const quelleBei = (s: number, alt?: string) => { if (s < z('Kapitel zwei')) return alt; let q = ''; for (const [a, t] of QUELLEN) if (s >= z(a) + 0.2) q = t; return q || undefined; };

export const GirokontoSchlicht: React.FC = () => {
  const s = useCurrentFrame() / 30, q = (a: string) => z(a);
  const quelle1 = s > q('Ist das viel') && s < q('Dabei machen beide') ? 'Quelle: Stiftung Warentest, Finanztest 9/2026 · dein Konto = Rechenbeispiel' : s > q('Und was ist dann') && s < q('Und der Grundpreis') ? 'Quelle: Stiftung Warentest · dein Konto = Rechenbeispiel' : s > q('Deine Bank muss sie') && s < q('Darin steht jedes') ? 'Quelle: Zahlungskontengesetz, § 10 (Auszug)' : s > q('Sagen wir') && s < q('Ist das viel') ? 'Rechenbeispiel' : undefined;
  return <AbsoluteFill style={{background: C.grund}}>
    <Hook s={s} /><Titel s={s} /><Jahr s={s} /><Viel s={s} /><Schnitt s={s} /><Achse s={s} /><Kern s={s} /><Gratis s={s} /><Grenze s={s} /><Extras s={s} /><Aufstellung s={s} /><Gesetz s={s} /><Postfach s={s} /><Merk s={s} />
    {KAP.map((k, i) => <KapitelFolie key={k.nr} s={s} ab={k.ab} bis={(i === 0 ? z('Sagen wir') : AB2.find((x) => x.ab > k.ab)!.ab) - 0.25} nr={k.nr} titel={k.titel} />)}
    {AB2.map((x, i) => { const naechst = Math.min(AB2[i + 1]?.ab ?? ENDE, ...KAP.filter((k) => k.ab > x.ab).map((k) => k.ab)); return <x.C key={i} s={s} ab={x.ab} bis={naechst - 0.25} />; })}
    <Rahmen s={s} ende={ENDE} kapitel={KAP} quelle={quelleBei(s, quelle1)} />
    <Audio src={staticFile('youtube/muster-schlicht/voiceover.wav')} />
    <Audio src={staticFile('kanal/klang/musik.wav')} loop volume={(f) => musikPegel(f / 30, Z.worte) * 0.8} />
    {KAP.map((k) => <Sequence key={k.ab} from={Math.round((k.ab - 0.3) * 30)} durationInFrames={60} layout="none"><Audio src={staticFile('kanal/klang/whoosh.wav')} volume={0.18} /></Sequence>)}
  </AbsoluteFill>;
};
