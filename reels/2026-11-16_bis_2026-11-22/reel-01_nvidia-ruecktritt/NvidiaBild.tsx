import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {cueVon, schaetzeWoerter, Wort} from '../../../src/brand/arsenal/Arsenal';
import {FONT} from '../../../src/brand/fonts';
import belegUntersuchung from '../../../public/arsenal/belege/nvidia-untersuchung-kurz.json';
import belegRuecktritt from '../../../public/arsenal/belege/nvidia-ruecktritt-kurz.json';

// SHORT NVIDIA im Bild-Stil, Fassung 2 (15.11.2026). Arman: „richtige Richtung“, aber mehr Details, Kurs wie ein echter
// Börsen-Chart, seriös statt 3D-Emoji, Untertitel höher (Safe-Zone), passende echte Fotos, Belege ganz lesbar statt Zoom.
// Fakten + Quellen: ./quellen.md. Fotos: public/arsenal/bilder/BILDNACHWEISE.json (Wikimedia Commons, CC0/CC BY).

export const SKRIPT = `Nvidia-Chef Jensen Huang tritt zurück. Was das für die Aktie bedeutet, kurz erklärt.
Am 8. November startet Nvidias Verwaltungsrat eine unabhängige Untersuchung. Auslöser sind Berichte, Huang sei Ziel eines ausländischen Geheimdienstes gewesen.
Vier Tage später der Rücktritt: als Chef und aus dem Verwaltungsrat, mit sofortiger Wirkung.
Finanzchefin Colette Kress führt Nvidia übergangsweise. Harvey Jones wird erster Vorsitzender des Verwaltungsrats.
Die Aktie schließt an diesem Tag bei 166 Dollar, minus 4,3 Prozent.
Seit dem Hoch von 239 Dollar am 6. Oktober sind es rund minus 32 Prozent.
Warum trifft das Nvidia so hart? Huang hat die Firma 1993 mitgegründet und 33 Jahre lang geführt.
Für viele Anleger war er das Gesicht des KI-Booms.
Jetzt sucht der Verwaltungsrat einen dauerhaften Nachfolger, intern und extern.
Der nächste wichtige Termin: die Quartalszahlen am 17. November.
Bis dahin bleibt Unsicherheit, und die mag die Börse nicht.
Das ist keine Anlageberatung. Folge FinanzNeo für mehr Börsennews.`;

const W = schaetzeWoerter(SKRIPT, 0.92);
const cue = cueVon(W);
export const NVIDIA_BILD_FRAMES = Math.ceil((W[W.length - 1].e + 1.2) * 30);
const SATZ: number[] = [W[0].s];
W.forEach((w, i) => { if (i < W.length - 1 && /[.?!:]$/.test(w.t) && !/^\d+\.$/.test(w.t) && !/Rücktritt:$/.test(w.t) && !/Termin:$/.test(w.t)) SATZ.push(W[i + 1].s); });

// NVDA Schlusskurse 01.10.–13.11.2026 (Yahoo Finance), Handelstage ohne Feiertage
const KURSE = [230.86, 233.95, 238.9, 239.24, 237.47, 230.48, 229.28, 226.32, 228.52, 221.3, 217.23, 214.13, 217.09, 216.47, 221.97, 212.21, 210.96, 216.0,
  217.94, 215.38, 213.66, 204.64, 202.06, 206.69, 200.13, 181.6, 186.64, 178.67, 168.89, 173.73, 166.19, 162.85];
const TAGE = (() => {
  const r: string[] = [];
  const d = new Date(Date.UTC(2026, 9, 1));
  while (r.length < KURSE.length) { if (d.getUTCDay() % 6 !== 0) r.push(`${d.getUTCDate()}.${d.getUTCMonth() + 1}.`); d.setUTCDate(d.getUTCDate() + 1); }
  return r;
})();

const ROT = '#EF4444', GRUEN = '#22C55E', WEISS = '#F3F4F6', GRAU = '#9CA3AF';
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ein = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], cl);
const feder = (t: number, a: number) => (t < a ? 0 : spring({frame: (t - a) * 30, fps: 30, config: {damping: 18, stiffness: 120}}));
const zahl = (v: number, n = 2) => v.toLocaleString('de-DE', {minimumFractionDigits: n, maximumFractionDigits: n});
const bild = (n: string) => staticFile(`arsenal/bilder/${n}`);
const UNTERTITEL_Y = 1270; // ca. 66 % der Höhe: über der Plattform-Bedienleiste (TikTok/Reels unten ~25 %)

export const NvidiaBild: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const zurueck = cue('zurück.');
  const v = 0.15;
  // Szene = Satz (Index in SATZ)
  const S = [
    0,
    Math.max(SATZ[1] - v, zurueck + 1.1), // Aktie: Chart
    SATZ[2] - v,  // Untersuchung (2 Sätze)
    SATZ[4] - v,  // Rücktritt
    SATZ[5] - v,  // Kress + Jones (2 Sätze)
    SATZ[7] - v,  // Tag: −4,3 %
    SATZ[8] - v,  // seit Hoch −32 %
    SATZ[9] - v,  // Warum so hart + 1993/33 Jahre
    SATZ[11] - v, // Gesicht des KI-Booms
    SATZ[12] - v, // Nachfolger intern/extern
    SATZ[13] - v, // Quartalszahlen 17.11.
    SATZ[14] - v, // Unsicherheit, Börse
    SATZ[15] - v, // keine Anlageberatung + Folge
    1e6,
  ];
  const szene = (k: number, inhalt: () => React.ReactNode) => {
    const o = (k === 0 ? 1 : ein(t, S[k], 0.3)) * (1 - ein(t, S[k + 1], 0.3));
    return o > 0 ? <AbsoluteFill key={k} style={{opacity: o}}>{inhalt()}</AbsoluteFill> : null;
  };
  const warumEnde = cue('1993') - 0.4;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* 1 · Zentrale + Huang, bei „zurück“ tritt er zurück */}
      {szene(0, () => (
        <>
          <Foto src={bild('nvidia-hq.jpg')} zoom={interpolate(t, [0, S[1]], [1.18, 1.05], cl)} hell={0.55} />
          <Img src={bild('nvidia-logo-weiss.png')} style={{position: 'absolute', left: 240, top: 230, width: 600, opacity: ein(t, 0.1, 0.4)}} />
          <Freisteller src={bild('jensen-huang-frei.png')} t={t} ab={0.15} hoehe={1100} unten={620} zurueck={zurueck} />
          <Verlauf />
        </>
      ))}

      {/* 2 · Was das für die Aktie bedeutet: Kurs-Chart wie in der Börsen-App */}
      {szene(1, () => (
        <Dunkel>
          <BoersenChart t={t} ab={S[1] + 0.1} bis={S[2] - 0.2} von={0} />
        </Dunkel>
      ))}

      {/* 3 · Untersuchung: echtes Statement des Verwaltungsrats, ganz lesbar */}
      {szene(2, () => (
        <>
          <Foto src={bild('nvidia-hq.jpg')} zoom={interpolate(t, [S[2], S[3]], [1.1, 1.18], cl)} hell={0.2} unschaerfe={8} />
          <Beleg t={t} ab={S[2] + 0.2} daten={belegUntersuchung} markAb={cue('Untersuchung.')} markBis={cue('gewesen.')} obenWeg={0.12} />
        </>
      ))}

      {/* 4 · Rücktritt: echte Mitteilung, ganz lesbar */}
      {szene(3, () => (
        <>
          <Foto src={bild('nvidia-hq.jpg')} zoom={interpolate(t, [S[3], S[4]], [1.1, 1.18], cl)} hell={0.2} unschaerfe={8} />
          <Beleg t={t} ab={S[3] + 0.2} daten={belegRuecktritt} markAb={cue('Chef')} markBis={cue('Wirkung.')} obenWeg={0.16} />
        </>
      ))}

      {/* 5 · Kress übernimmt, Jones wird Vorsitzender */}
      {szene(4, () => (
        <>
          <Foto src={bild('nvidia-hq.jpg')} zoom={interpolate(t, [S[4], S[5]], [1.05, 1.15], cl)} hell={0.35} />
          <Freisteller src={bild('colette-kress-frei.png')} t={t} ab={cue('Colette') - 0.3} hoehe={950} unten={700} />
          <Verlauf />
          <Bauchbinde t={t} ab={cue('Colette')} bis={cue('Harvey') - 0.2} name="Colette Kress" rolle="Interim-CEO · bleibt Finanzchefin" />
          <Bauchbinde t={t} ab={cue('Harvey')} name="Harvey C. Jones" rolle="erster Vorsitzender des Verwaltungsrats" />
        </>
      ))}

      {/* 6 · Tag des Rücktritts: Ausschnitt 4.–13.11., Schluss 166,19 $, −4,3 % */}
      {szene(5, () => (
        <Dunkel>
          <BoersenChart t={t} ab={S[5] + 0.1} bis={cue('Prozent.') - 0.1} von={24} bisIndex={30} vergleich={29}
            marken={[{i: 27, text: 'Untersuchung'}, {i: 30, text: 'Rücktritt'}]} />
        </Dunkel>
      ))}

      {/* 7 · Seit dem Hoch: 239,24 $ am 6.10. → −32 % */}
      {szene(6, () => (
        <Dunkel>
          <BoersenChart t={t} ab={S[6] + 0.1} bis={cue('32') + 0.1} von={0} vergleich={3} hoch={{i: 3, ab: cue('239')}} />
        </Dunkel>
      ))}

      {/* 8 · Warum so hart? Zentrale → Huang 2010 auf der Bühne, Gründer seit 1993 */}
      {szene(7, () => (
        <>
          {t < warumEnde + 0.4 ? (
            <AbsoluteFill style={{opacity: 1 - ein(t, warumEnde, 0.4)}}>
              <Foto src={bild('nvidia-hq.jpg')} zoom={interpolate(t, [S[7], warumEnde], [1.05, 1.22], cl)} hell={0.45} />
            </AbsoluteFill>
          ) : null}
          <AbsoluteFill style={{opacity: ein(t, warumEnde, 0.4)}}>
            <Foto src={bild('huang-computex2010.jpg')} zoom={interpolate(t, [warumEnde, S[8]], [1.0, 1.12], cl)} hell={0.85} pos="45% 30%" />
          </AbsoluteFill>
          <Verlauf />
          <Bauchbinde t={t} ab={cue('1993') - 0.2} name="Jensen Huang" rolle="Mitgründer · Chef von 1993 bis 2026" />
        </>
      ))}

      {/* 9 · Gesicht des KI-Booms: Keynote CES 2025 */}
      {szene(8, () => (
        <>
          <Foto src={bild('huang-ces2025.jpg')} zoom={interpolate(t, [S[8], S[9]], [1.0, 1.15], cl)} hell={0.9} pos="50% 50%" />
          <Verlauf />
          <Bildnachweis text="CES 2025, Las Vegas" />
        </>
      ))}

      {/* 10 · Nachfolger gesucht: intern und extern */}
      {szene(9, () => (
        <Dunkel>
          <Nachfolge t={t} ab={S[9]} intern={cue('intern')} extern={cue('extern.')} />
        </Dunkel>
      ))}

      {/* 11 · Nächster Termin: Quartalszahlen 17. November */}
      {szene(10, () => (
        <Dunkel>
          <Kalender t={t} ab={cue('Quartalszahlen') - 0.2} />
        </Dunkel>
      ))}

      {/* 12 · Unsicherheit: Nasdaq am Times Square */}
      {szene(11, () => (
        <>
          <Foto src={bild('nasdaq-marketsite.jpg')} zoom={interpolate(t, [S[11], S[12]], [1.0, 1.18], cl)} hell={0.7} pos="50% 35%" />
          <Verlauf />
        </>
      ))}

      {/* 13 · Keine Anlageberatung · Folge FinanzNeo */}
      {szene(12, () => (
        <Dunkel>
          <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', fontFamily: FONT.title, fontSize: 150, color: WEISS, letterSpacing: 4,
            opacity: ein(t, S[12] + 0.2, 0.5)}}>Finanz<span style={{color: GRUEN}}>Neo</span></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 940, textAlign: 'center', fontFamily: FONT.body, fontWeight: 600, fontSize: 40, color: GRAU,
            opacity: ein(t, S[12] + 0.5, 0.5)}}>Börsennews, kurz erklärt</div>
        </Dunkel>
      ))}

      <Untertitel t={t} woerter={W} />
    </AbsoluteFill>
  );
};

// ── Bausteine ──────────────────────────────────────────────────────────────
const Dunkel: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #0B0F0E 0%, #050706 100%)'}}>{children}</AbsoluteFill>
);

const Foto: React.FC<{src: string; zoom: number; hell: number; unschaerfe?: number; pos?: string}> = ({src, zoom, hell, unschaerfe = 0, pos = '50% 50%'}) => (
  <Img src={src} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${zoom})`,
    filter: `brightness(${hell})${unschaerfe ? ` blur(${unschaerfe}px)` : ''}`}} />
);

const Verlauf: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 1000, background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.88) 55%, #000)'}} />
);

const Freisteller: React.FC<{src: string; t: number; ab: number; hoehe: number; unten: number; zurueck?: number}> = ({src, t, ab, hoehe, unten, zurueck}) => {
  const f = feder(t, ab);
  const z = zurueck === undefined ? 0 : interpolate(t, [zurueck, zurueck + 0.9], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  return (
    <Img src={src} style={{position: 'absolute', left: 540, bottom: unten, height: hoehe, transformOrigin: '50% 100%',
      transform: `translateX(-50%) translateY(${(1 - f) * 200 - z * 50}px) scale(${1 - 0.2 * z})`,
      opacity: f * (1 - 0.45 * z), filter: `grayscale(${z}) drop-shadow(0 30px 60px rgba(0,0,0,0.7))`,
      WebkitMaskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)'}} />
  );
};

/** Bauchbinde wie in den Nachrichten: Name + Rolle, links, über den Untertiteln. */
const Bauchbinde: React.FC<{t: number; ab: number; bis?: number; name: string; rolle: string}> = ({t, ab, bis = 1e6, name, rolle}) => {
  const o = ein(t, ab, 0.35) * (1 - ein(t, bis, 0.25));
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 70, top: 1060, opacity: o, transform: `translateX(${(1 - o) * -40}px)`}}>
      <div style={{display: 'flex', alignItems: 'stretch'}}>
        <div style={{width: 10, background: GRUEN, borderRadius: 2}} />
        <div style={{background: 'rgba(10,12,11,0.88)', padding: '14px 26px'}}>
          <div style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 48, color: WEISS}}>{name}</div>
          <div style={{fontFamily: FONT.body, fontWeight: 500, fontSize: 32, color: GRAU, marginTop: 2}}>{rolle}</div>
        </div>
      </div>
    </div>
  );
};

const Bildnachweis: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', right: 40, top: 150, fontFamily: FONT.body, fontSize: 24, color: 'rgba(255,255,255,0.6)'}}>{text}</div>
);

/** Echter Beleg: ganze Passage in Lesegröße, Marker zieht über den Satz, während er gesprochen wird. Kein Zoom. */
const Beleg: React.FC<{t: number; ab: number; daten: {bild: string; seitenverh: number; marker: {x: number; y: number; w: number; h: number}[]; quelle: string; url: string; abgerufenAm: string};
  markAb: number; markBis: number; obenWeg?: number}> = ({t, ab, daten, markAb, markBis, obenWeg = 0}) => {
  const f = feder(t, ab);
  const breite = 980;
  const h = breite / daten.seitenverh;
  const sicht = h * (1 - obenWeg);
  const n = daten.marker.length;
  const p = interpolate(t, [markAb, markBis], [0, n], cl);
  return (
    <div style={{position: 'absolute', left: 50, top: 300, width: breite, opacity: f, transform: `translateY(${(1 - f) * 40}px)`}}>
      <div style={{fontFamily: FONT.body, fontWeight: 700, fontSize: 30, color: WEISS, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 12, height: 12, borderRadius: 6, background: GRUEN}} />{daten.quelle}
      </div>
      <div style={{position: 'relative', width: breite, height: sicht, borderRadius: 16, overflow: 'hidden', background: '#FFF', boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', left: 0, top: -h * obenWeg, width: breite, height: h}}>
          {daten.marker.map((m, i) => (
            <div key={i} style={{position: 'absolute', left: m.x * breite, top: m.y * h, height: m.h * h, width: m.w * breite * Math.max(0, Math.min(1, p - i)),
              background: 'rgba(34,197,94,0.35)'}} />
          ))}
          <Img src={staticFile(daten.bild)} style={{position: 'absolute', inset: 0, width: breite, height: h, mixBlendMode: 'multiply'}} />
        </div>
      </div>
      <div style={{fontFamily: FONT.body, fontSize: 24, color: GRAU, marginTop: 12}}>{new URL(daten.url).hostname} · abgerufen {daten.abgerufenAm.split('-').reverse().join('.')}</div>
    </div>
  );
};

/** Kurs-Chart wie in einer Börsen-App: Ticker, Kurs, Veränderung, Kursachse rechts, Datumsachse, Linie zeichnet sich. */
const BoersenChart: React.FC<{t: number; ab: number; bis: number; von: number; bisIndex?: number; vergleich?: number;
  marken?: {i: number; text: string}[]; hoch?: {i: number; ab: number}}> = ({t, ab, bis, von, bisIndex = KURSE.length - 1, vergleich, marken = [], hoch}) => {
  const daten = KURSE.slice(von, bisIndex + 1);
  const n = daten.length - 1;
  const lo = Math.floor((Math.min(...daten) - 6) / 10) * 10, hi = Math.ceil((Math.max(...daten) + 6) / 10) * 10;
  const x0 = 70, x1 = 880, yo = 640, yu = 1160;
  const X = (i: number) => x0 + ((i - von) / n) * (x1 - x0);
  const Y = (v: number) => yu - ((v - lo) / (hi - lo)) * (yu - yo);
  const p = interpolate(t, [ab, bis], [0, 1], {...cl, easing: Easing.inOut(Easing.quad)});
  const s = Math.max(0.001, p * n), k = Math.floor(s), r = s - k;
  const pts = daten.map((v, i) => [X(i + von), Y(v)]);
  const ende = k < n ? [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * r, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * r] : pts[n];
  const kurs = k < n ? daten[k] + (daten[k + 1] - daten[k]) * r : daten[n];
  const basis = vergleich === undefined ? daten[0] : KURSE[vergleich];
  const ver = (kurs / basis - 1) * 100;
  const farbe = ver >= 0 ? GRUEN : ROT;
  const d = [...pts.slice(0, k + 1), ende].map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
  const schritte = (hi - lo) / 10 > 6 ? 20 : 10;
  const achse: number[] = [];
  for (let v = lo; v <= hi; v += schritte) achse.push(v);
  const datumsIdx = [von, von + Math.round(n / 3), von + Math.round((2 * n) / 3), von + n];
  const o = ein(t, ab - 0.1, 0.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      {/* Kopf wie in der App */}
      <div style={{position: 'absolute', left: 70, top: 300, fontFamily: FONT.body}}>
        <div style={{fontSize: 34, fontWeight: 700, color: GRAU}}>NVIDIA Corp. · <span style={{color: WEISS}}>NVDA</span> · Nasdaq</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 24, marginTop: 10}}>
          <div style={{fontSize: 110, fontWeight: 800, color: WEISS, fontVariantNumeric: 'tabular-nums'}}>{zahl(kurs)} $</div>
          <div style={{fontSize: 52, fontWeight: 800, color: farbe, fontVariantNumeric: 'tabular-nums'}}>{ver >= 0 ? '+' : '−'}{zahl(Math.abs(ver), 1)} %</div>
        </div>
        <div style={{fontSize: 30, color: GRAU, marginTop: 4}}>Schlusskurs {TAGE[Math.min(von + Math.round(s), bisIndex)]}2026{vergleich !== undefined ? ` · ggü. ${TAGE[vergleich]}` : ''}</div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {achse.map((v) => (
          <g key={v}>
            <line x1={x0} y1={Y(v)} x2={x1} y2={Y(v)} stroke="rgba(255,255,255,0.08)" strokeWidth={2} />
            <text x={x1 + 18} y={Y(v) + 10} fill={GRAU} fontSize={28} fontFamily={FONT.body}>{v}</text>
          </g>
        ))}
        {datumsIdx.map((i) => <text key={i} x={X(i)} y={yu + 50} fill={GRAU} fontSize={28} fontFamily={FONT.body} textAnchor="middle">{TAGE[i]}</text>)}
        {marken.map((m) => {
          const a = ein(t, ab + ((m.i - von) / n) * (bis - ab) - 0.1, 0.3);
          return (
            <g key={m.i} opacity={a}>
              <line x1={X(m.i)} y1={yo - 20} x2={X(m.i)} y2={yu} stroke={WEISS} strokeWidth={3} strokeDasharray="10 10" opacity={0.55} />
              <text x={X(m.i)} y={yo - 34} fill={WEISS} fontSize={28} fontWeight={700} fontFamily={FONT.body} textAnchor="middle">{m.text}</text>
            </g>
          );
        })}
        <path d={`${d} L${ende[0]},${yu} L${x0},${yu} Z`} fill={farbe} opacity={0.1} />
        <path d={d} fill="none" stroke={farbe} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
        <line x1={x0} y1={ende[1]} x2={x1} y2={ende[1]} stroke={farbe} strokeWidth={2} strokeDasharray="6 8" opacity={0.6} />
        <circle cx={ende[0]} cy={ende[1]} r={14} fill={farbe} stroke="#0B0F0E" strokeWidth={5} />
        {hoch ? (
          <g opacity={ein(t, hoch.ab - 0.1, 0.3)}>
            <circle cx={X(hoch.i)} cy={Y(KURSE[hoch.i])} r={14} fill={GRUEN} stroke="#0B0F0E" strokeWidth={5} />
            <text x={X(hoch.i) + 26} y={Y(KURSE[hoch.i]) - 18} fill={GRUEN} fontSize={32} fontWeight={800} fontFamily={FONT.body}>Hoch {zahl(KURSE[hoch.i])} $ · {TAGE[hoch.i]}</text>
          </g>
        ) : null}
      </svg>
    </div>
  );
};

/** Nachfolge-Schaubild: Verwaltungsrat → intern / extern (gezeichnete Personen, keine Emoji). */
const Nachfolge: React.FC<{t: number; ab: number; intern: number; extern: number}> = ({t, ab, intern, extern}) => {
  const top = feder(t, ab + 0.1);
  const strich = (a: number, x2: number) => {
    const p = ein(t, a - 0.15, 0.4);
    return <line x1={540} y1={640} x2={540 + (x2 - 540) * p} y2={640 + 220 * p} stroke={WEISS} strokeWidth={5} opacity={0.6} />;
  };
  const Person: React.FC<{x: number; a: number; text: string}> = ({x, a, text}) => {
    const f = feder(t, a);
    return (
      <div style={{position: 'absolute', left: x, top: 980, transform: `translate(-50%, -50%) scale(${f})`, textAlign: 'center'}}>
        <svg width={220} height={220} viewBox="0 0 220 220">
          <circle cx={110} cy={110} r={104} fill="#141A18" stroke={WEISS} strokeWidth={5} strokeDasharray="14 12" />
          <circle cx={110} cy={86} r={34} fill={GRAU} />
          <path d="M48 178 C56 132 164 132 172 178 Z" fill={GRAU} />
        </svg>
        <div style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 44, color: WEISS, marginTop: 10}}>{text}</div>
      </div>
    );
  };
  return (
    <>
      <div style={{position: 'absolute', left: 540, top: 520, transform: `translate(-50%, -50%) scale(${top})`, textAlign: 'center'}}>
        <div style={{background: '#141A18', border: `3px solid ${GRUEN}`, borderRadius: 18, padding: '26px 40px'}}>
          <Img src={bild('nvidia-logo-weiss.png')} style={{width: 380, display: 'block'}} />
          <div style={{fontFamily: FONT.body, fontWeight: 700, fontSize: 34, color: GRAU, marginTop: 14}}>Verwaltungsrat</div>
        </div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {strich(intern, 300)}
        {strich(extern, 780)}
      </svg>
      <Person x={300} a={intern} text="Intern" />
      <Person x={780} a={extern} text="Extern" />
    </>
  );
};

/** Kalenderblatt (gezeichnet): 17. November, Quartalszahlen. */
const Kalender: React.FC<{t: number; ab: number}> = ({t, ab}) => {
  const f = feder(t, ab);
  return (
    <div style={{position: 'absolute', left: 540, top: 760, width: 560, transform: `translate(-50%, -50%) scale(${f})`, borderRadius: 28, overflow: 'hidden',
      boxShadow: '0 40px 90px rgba(0,0,0,0.7)', background: '#FFF', textAlign: 'center', fontFamily: FONT.body}}>
      <div style={{background: GRUEN, color: '#04140A', fontWeight: 800, fontSize: 52, padding: '22px 0', letterSpacing: 4}}>NOVEMBER</div>
      <div style={{fontFamily: FONT.title, fontSize: 300, color: '#111', lineHeight: 1, paddingTop: 30}}>17</div>
      <div style={{fontWeight: 700, fontSize: 40, color: '#4B5563', paddingBottom: 18}}>Dienstag</div>
      <div style={{borderTop: '2px solid #E5E7EB', fontWeight: 800, fontSize: 42, color: '#111', padding: '22px 0'}}>Nvidia-Quartalszahlen</div>
    </div>
  );
};

/** Schlichte Untertitel: weiß, ein Satzstück (max. 6 Wörter, Bruch an Satzzeichen), keine Hervorhebung, über der Plattform-Leiste. */
const Untertitel: React.FC<{t: number; woerter: Wort[]}> = ({t, woerter}) => {
  const stuecke: Wort[][] = [];
  let akt: Wort[] = [];
  for (const w of woerter) {
    akt.push(w);
    const satzende = /[.,?!:]$/.test(w.t) && !/^\d+\.$/.test(w.t) && !/^\d+,\d+$/.test(w.t);
    if (akt.length >= 6 || satzende) { stuecke.push(akt); akt = []; }
  }
  if (akt.length) stuecke.push(akt);
  const s = stuecke.find((g) => t >= g[0].s - 0.05 && t < g[g.length - 1].e + 0.2);
  if (!s) return null;
  return (
    <div style={{position: 'absolute', left: 120, right: 120, top: UNTERTITEL_Y, textAlign: 'center', fontFamily: FONT.body, fontWeight: 700, fontSize: 54, lineHeight: 1.22,
      color: '#FFFFFF', textShadow: '0 2px 14px rgba(0,0,0,0.95), 0 0 4px rgba(0,0,0,0.9)'}}>
      {s.map((w) => w.t).join(' ')}
    </div>
  );
};
