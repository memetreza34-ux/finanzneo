import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from '../../../../src/brand/fonts';
import {Auf, AUS, Bild, C, de, Folie, k01, Klein, Satz, von, WEICH, Zaehler} from '../../../../src/langvideo/schlicht';
import {norm, Timing} from '../../../../src/shorts/kern';
import {musikPegel} from '../../../../src/shorts/ton';
import roh from '../../../../youtube/2026-11-26_muster-schlicht/timing.json';

// Muster (27.11.2026): 15-s-Short im Langvideo-Stil „schlicht“ – weiß, Wörter im Takt, Fluent-2D-Bilder, keine Gesichter.
// Stimme und Fakten = Anfang des freigegebenen Girokonto-Videos (youtube/2026-11-26_girokonto-schlicht).
const Z = roh as Timing;
const SCHNITT = 12.1;
const WORTE = Z.worte.filter((x) => x.s < SCHNITT);
const ZEILEN = Z.zeilen.map((_, i) => Z.worte.filter((x) => x.zeile === i).map((x) => norm(x.w)).join(' '));
const w = (anfang: string, wort?: string) => {
  const a = anfang.split(/\s+/).map(norm).join(' '), i = ZEILEN.findIndex((x) => x.startsWith(a));
  if (i < 0) throw new Error(`Zeile fehlt: ${anfang}`);
  if (!wort) return Z.zeilen[i].s;
  const t = Z.worte.find((x) => x.zeile === i && norm(x.w).startsWith(norm(wort)));
  if (!t) throw new Error(`Wort ${wort} fehlt in: ${anfang}`);
  return t.s;
};
const ENDE = SCHNITT + 2.2;
export const MUSTER_SCHLICHT_SHORT_FRAMES = Math.ceil(ENDE * 30);
const B = 'Deine Bank hat', N = 'Du hast ihn nie', G = 'Und genau deshalb', T = 'Der erste Teil', A = 'Aber was hat es';

const Brief: React.FC<{s: number}> = ({s}) => {
  const st = w(N, 'beantwortet');
  return <Folie s={s} ab={0} bis={w(G) - 0.2}>
    <Satz s={s} mitte x={60} breite={960} y={300} groesse={92} teile={[['Deine', w(B)], ['Bank', w(B, 'bank'), {marker: true}], ['hat', w(B, 'hat')], ['dir', w(B, 'dir')], ['einen', w(B, 'einen')], ['Brief', w(B, 'brief')], ['geschrieben.', w(B, 'geschrieben')]]} />
    <Bild s={s} ab={w(B, 'brief') - 0.1} name="envelope" x={540} y={880} groesse={520} dreh={-5} />
    <div style={{position: 'absolute', left: 0, top: 1210, width: 1080, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 84, letterSpacing: '-0.03em', color: C.text, opacity: k01(s, w(N) - 0.05, 0.35)}}>
      <span style={{position: 'relative'}}>beantwortet<span style={{position: 'absolute', left: -8, top: '54%', height: 8, width: `${k01(s, st + 0.15, 0.4, WEICH) * 104}%`, background: C.rot, borderRadius: 4}} /></span>
      <span style={{color: C.rot, opacity: k01(s, st + 0.45, 0.3)}}>  nie</span>
    </div>
  </Folie>;
};

const Schuld: React.FC<{s: number}> = ({s}) => {
  const a = w(G), sch = w(G, 'schuldet'), h = w(G, 'hundert'), eu = w(G, 'euro');
  return <Folie s={s} ab={a - 0.05} bis={w(T) - 0.2}>
    <Klein s={s} ab={a + 0.05} text="Und genau deshalb …" x={0} y={330} breite={1080} mitte groesse={56} farbe={C.grau} />
    <Bild s={s} ab={sch - 0.1} name="euro-banknote" x={540} y={590} groesse={360} dreh={-6} />
    <Klein s={s} ab={sch} text="schuldet sie dir vielleicht" x={0} y={810} breite={1080} mitte groesse={62} farbe={C.text} gewicht={700} />
    <Zaehler s={s} ab={h} bis={99} ziel={188} x={0} y={900} breite={1080} mitte groesse={290} farbe={C.gruen} dauer={1} />
    <Klein s={s} ab={eu + 0.1} text="Rechenbeispiel: 47 Monate × 4 €" x={0} y={1230} breite={1080} mitte groesse={44} />
  </Folie>;
};

// 47 Monate seit Januar 2023 füllen sich, dann färbt sich 2023 rot und fällt weg (12 × 4 € = 48 €).
const Frist: React.FC<{s: number}> = ({s}) => {
  const a = w(T), vf = w(T, 'verfällt'), sv = w(T, 'silvester');
  const n = von(s, a + 0.2, a + 1.2, 0, 47, (x) => x), rot = k01(s, vf, 0.35), weg = k01(s, sv + 0.35, 0.6, WEICH);
  const BW = 52, GAP = 10, X0 = 1080 / 2 - (130 + 12 * (BW + GAP) - GAP) / 2;
  return <Folie s={s} ab={a - 0.05} bis={w(A) - 0.2}>
    <Satz s={s} mitte x={60} breite={960} y={300} groesse={96} teile={[['Der', a], ['erste', w(T, 'erste')], ['Teil', w(T, 'teil')], ['\n', 0], ['verfällt', vf, {farbe: C.rot, marker: true, rot: true}]]} />
    {[2023, 2024, 2025, 2026].map((j, r) => {
      const ist23 = r === 0;
      return <div key={j} style={{position: 'absolute', left: X0, top: 600 + r * 104, display: 'flex', alignItems: 'center', gap: GAP, opacity: ist23 ? 1 - weg * 0.85 : 1, translate: ist23 ? `${-weg * 40}px 0` : '0 0'}}>
        <div style={{width: 120, marginRight: 10, fontFamily: FONT.body, fontWeight: 700, fontSize: 40, color: ist23 && rot > 0.5 ? C.rot : C.grau}}>{j}</div>
        {new Array(12).fill(0).map((_, m) => {
          const i = r * 12 + m, f = Math.min(1, Math.max(0, n - i));
          if (i >= 47) return <div key={m} style={{width: BW, height: 80, borderRadius: 10, border: `3px dashed ${C.linie}`, boxSizing: 'border-box'}} />;
          return <div key={m} style={{width: BW, height: 80, borderRadius: 10, background: C.hell, position: 'relative', overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${AUS(f) * 100}%`, background: ist23 && rot > 0 ? C.rot : C.gruen}} />
          </div>;
        })}
      </div>;
    })}
    {s > vf && <div style={{position: 'absolute', left: 0, top: 1040, width: 1080, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 130, letterSpacing: '-0.05em', color: C.rot, lineHeight: 1}}><Auf s={s} ab={vf + 0.1}>− {de(48 * k01(s, vf + 0.1, 0.7))} €</Auf></div>}
    {s > sv - 0.1 && <div style={{position: 'absolute', left: 0, top: 1210, width: 1080, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, opacity: k01(s, sv - 0.1, 0.35), translate: `0 ${(1 - k01(s, sv - 0.1, 0.45)) * 30}px`}}>
      <div style={{width: 120, height: 120, position: 'relative'}}><Bild s={s} ab={sv - 0.1} name="tear-off-calendar" x={60} y={60} groesse={120} schweben={false} /></div>
      <span style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 80, color: C.text, letterSpacing: '-0.03em'}}>Frist <span style={{color: C.rot}}>31.12.</span></span>
    </div>}
  </Folie>;
};

const Frage: React.FC<{s: number}> = ({s}) => {
  const a = w(A);
  return <Folie s={s} ab={a - 0.05} bis={SCHNITT}>
    <Satz s={s} mitte x={60} breite={960} y={520} groesse={124} teile={[['Aber', a], ['was', w(A, 'was')], ['hat', w(A, 'hat')], ['es', w(A, 'es')], ['damit', w(A, 'damit')], ['\n', 0], ['auf', w(A, 'auf'), {marker: true}], ['sich?', w(A, 'sich'), {marker: true}]]} />
    <Bild s={s} ab={a + 0.3} name="magnifying-glass-tilted-left" x={540} y={1150} groesse={300} dreh={8} />
  </Folie>;
};

const Schluss: React.FC<{s: number}> = ({s}) => {
  const a = SCHNITT + 0.05;
  return <Folie s={s} ab={a} bis={ENDE + 1}>
    <div style={{position: 'absolute', left: 0, top: 700, width: 1080, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 150, letterSpacing: '-0.05em', color: C.text}}><Auf s={s} ab={a + 0.05}>finanz<span style={{color: C.gruen}}>neo</span></Auf></div>
    <div style={{position: 'absolute', left: 390, top: 900, width: 300, height: 8, borderRadius: 4, background: C.gruen, scale: `${k01(s, a + 0.4, 0.6, WEICH)} 1`}} />
    <Klein s={s} ab={a + 0.6} text="Folgen für mehr" x={0} y={960} breite={1080} mitte groesse={56} farbe={C.grau} />
  </Folie>;
};

export const MusterSchlichtShort: React.FC = () => {
  const s = useCurrentFrame() / 30;
  const wechsel = [w(G), w(T), w(A), SCHNITT];
  return <AbsoluteFill style={{background: C.grund}}>
    <Brief s={s} /><Schuld s={s} /><Frist s={s} /><Frage s={s} /><Schluss s={s} />
    {s < SCHNITT && <div style={{position: 'absolute', left: 0, top: 130, width: 1080, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 40, color: C.text}}>finanz<span style={{color: C.gruen}}>neo</span></div>}
    {s > w(G) && s < SCHNITT && <div style={{position: 'absolute', left: 0, top: 1490, width: 1080, textAlign: 'center', fontFamily: FONT.body, fontWeight: 500, fontSize: 30, color: C.grau, opacity: k01(s, w(G), 0.5)}}>Rechenbeispiel · Stand 25.11.2026 · keine Rechtsberatung</div>}
    <div style={{position: 'absolute', left: 140, top: 1570, width: 800, height: 6, borderRadius: 3, background: C.hell}}><div style={{height: 6, borderRadius: 3, width: `${Math.min(1, s / ENDE) * 100}%`, background: C.gruen}} /></div>
    <Sequence durationInFrames={Math.round(SCHNITT * 30)} layout="none"><Audio src={staticFile('youtube/muster-schlicht/voiceover.wav')} /></Sequence>
    <Audio src={staticFile('kanal/klang/musik.wav')} loop volume={(f) => musikPegel(f / 30, WORTE) * 0.8 * (1 - k01(f / 30, ENDE - 0.6, 0.6))} />
    {wechsel.map((t) => <Sequence key={t} from={Math.max(0, Math.round((t - 0.25) * 30))} durationInFrames={45} layout="none"><Audio src={staticFile('kanal/klang/whoosh.wav')} volume={0.15} /></Sequence>)}
  </AbsoluteFill>;
};
