import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile} from 'remotion';
import {FONT} from '../brand/fonts';

// SCHLICHT-BAUKASTEN FÜR LANGVIDEOS (Arman 26.11.2026): weiß und ruhig wie Finanzbär, keine Figuren, keine Gesichter.
// Die Qualität kommt aus der Bewegung: Wörter im Takt, Zahlen zählen, Diagramme bauen sich auf, Icons zeichnen sich.
export const C = {grund: '#FFFFFF', text: '#0C1A13', grau: '#87948D', hell: '#EEF3F0', linie: '#DCE5E0', gruen: '#0E9F61', gruenHell: '#DDF6E8', marker: 'rgba(38,220,128,0.36)', rot: '#E0434A', rotHell: '#FCE3E3'};
const kk = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
export const AUS = Easing.bezier(0.16, 1, 0.3, 1), WEICH = Easing.bezier(0.65, 0, 0.35, 1);
export const k01 = (s: number, ab: number, d = 0.5, e = AUS) => interpolate(s, [ab, ab + d], [0, 1], {...kk, easing: e});
export const von = (s: number, a: number, b: number, x: number, y: number, e = WEICH) => interpolate(s, [a, b], [x, y], {...kk, easing: e});
export const de = (n: number, nach = 0) => n.toLocaleString('de-DE', {minimumFractionDigits: nach, maximumFractionDigits: nach});

/** Folie: Inhalt kommt von unten, geht nach oben weg. Alles darin bekommt die echte Sekunde s */
export const Folie: React.FC<{s: number; ab: number; bis: number; children: React.ReactNode}> = ({s, ab, bis, children}) => {
  if (s < ab - 0.05 || s > bis + 0.3) return null;
  const a = k01(s, ab, 0.45), b = k01(s, bis, 0.3, Easing.in(Easing.cubic));
  return <AbsoluteFill style={{opacity: a * (1 - b), translate: `0 ${(1 - a) * 36 - b * 36}px`, scale: String(1 + Math.max(0, s - ab) * 0.0045)}}>{children}</AbsoluteFill>;
};
/** Ein Wort oder eine Zeile, die aus einer Maske nach oben kommt */
export const Auf: React.FC<{s: number; ab: number; children: React.ReactNode; d?: number; style?: React.CSSProperties}> = ({s, ab, children, d = 0.55, style}) => {
  const k = k01(s, ab, d);
  return <span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', paddingBottom: '0.08em', marginBottom: '-0.08em', ...style}}><span style={{display: 'inline-block', translate: `0 ${(1 - k) * 105}%`}}>{children}</span></span>;
};
/** Zeilen mit Wort-Takt. teile = [[Text, ab, {farbe, marker, strich, gewicht}]] */
export type Teil = [string, number, {farbe?: string; marker?: boolean; strich?: number; gewicht?: number; rot?: boolean}?];
export const Satz: React.FC<{s: number; teile: Teil[]; groesse?: number; x?: number; y?: number; breite?: number; mitte?: boolean; gewicht?: number; zeile?: number}> = ({s, teile, groesse = 96, x = 160, y = 380, breite = 1600, mitte, gewicht = 800, zeile = 1.14}) => (
  <div style={{position: 'absolute', left: x, top: y, width: breite, textAlign: mitte ? 'center' : 'left', fontFamily: FONT.body, fontWeight: gewicht, fontSize: groesse, lineHeight: zeile, letterSpacing: '-0.035em', color: C.text}}>
    {teile.map(([t, ab, o = {}], i) => {
      if (t === '\n') return <br key={i} />;
      const m = k01(s, ab + 0.2, 0.55, WEICH), st = o.strich !== undefined ? k01(s, o.strich, 0.4, WEICH) : 0;
      return <React.Fragment key={i}><span style={{position: 'relative', display: 'inline-block'}}>
        {o.marker && <span style={{position: 'absolute', left: '-0.08em', right: '-0.08em', top: '0.52em', bottom: '0.02em', background: o.rot ? 'rgba(224,67,74,0.22)' : C.marker, transformOrigin: 'left', scale: `${m} 1`, borderRadius: 6}} />}
        <Auf s={s} ab={ab}><span style={{position: 'relative', color: o.farbe ?? C.text, fontWeight: o.gewicht ?? gewicht}}>{t}</span></Auf>
        {st > 0 && <span style={{position: 'absolute', left: '-0.05em', top: '50%', height: '0.09em', width: `${st * 104}%`, background: C.rot, borderRadius: 4}} />}
      </span>{' '}</React.Fragment>;
    })}
  </div>
);
/** Zahl, die hochzählt */
export const Zaehler: React.FC<{s: number; ab: number; bis: number; von?: number; nach?: number; ziel: number; vor?: string; nachText?: string; groesse?: number; farbe?: string; x?: number; y?: number; breite?: number; mitte?: boolean; dauer?: number}> = ({s, ab, ziel, von: v0 = 0, nach = 0, vor = '', nachText = ' €', groesse = 220, farbe = C.text, x = 160, y = 300, breite = 1600, mitte, dauer = 0.9}) => {
  const w = interpolate(s, [ab, ab + dauer], [v0, ziel], {...kk, easing: AUS});
  return <div style={{position: 'absolute', left: x, top: y, width: breite, textAlign: mitte ? 'center' : 'left', fontFamily: FONT.body, fontWeight: 800, fontSize: groesse, letterSpacing: '-0.05em', lineHeight: 1, color: farbe, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}><Auf s={s} ab={ab - 0.05}>{vor}{de(w, nach)}{nachText}</Auf></div>;
};
/** Kleiner grauer Text */
export const Klein: React.FC<{s: number; ab: number; text: string; x: number; y: number; breite?: number; mitte?: boolean; farbe?: string; groesse?: number; gewicht?: number}> = ({s, ab, text, x, y, breite = 800, mitte, farbe = C.grau, groesse = 40, gewicht = 600}) => <div style={{position: 'absolute', left: x, top: y, width: breite, textAlign: mitte ? 'center' : 'left', fontFamily: FONT.body, fontWeight: gewicht, fontSize: groesse, color: farbe, letterSpacing: '-0.01em', whiteSpace: 'nowrap'}}><Auf s={s} ab={ab}>{text}</Auf></div>;

// ─── Linien-Icons (24er Raster), zeichnen sich selbst ─────────────────────────────────────────────────────
export const ICONS: Record<string, string[]> = {
  brief: ['M3 6h18v12H3z', 'M3.5 6.8l8.5 6.2 8.5-6.2'],
  antwort: ['M10 8L5 12l5 4', 'M5 12h9a5 5 0 0 1 5 5v1'],
  kalender: ['M4 5.5h16v14.5H4z', 'M4 10h16', 'M8.5 3.5v4', 'M15.5 3.5v4'],
  karte: ['M3 6h18v12H3z', 'M3 9.5h18', 'M6 14.5h4.5'],
  dokument: ['M6 3h9l4 4v14H6z', 'M15 3v4h4', 'M9 11.5h7', 'M9 15h7', 'M9 18.5h4'],
  haus: ['M3.5 11.5L12 4.5l8.5 7', 'M6 10v10h12V10', 'M10 20v-5.5h4V20'],
  geld: ['M3 7h18v10H3z', 'M12 9.4a2.6 2.6 0 1 0 0 5.2a2.6 2.6 0 1 0 0-5.2', 'M6.5 10v4', 'M17.5 10v4'],
  posteingang: ['M3 13l3-8h12l3 8v6H3z', 'M3 13h5l1.2 3h5.6L16 13h5'],
  bank: ['M3 9.5L12 4.5l9 5', 'M4 9.5h16', 'M6.5 11v6.5', 'M10.2 11v6.5', 'M13.8 11v6.5', 'M17.5 11v6.5', 'M3 20h18'],
  papier: ['M6 3h12v18H6z', 'M9 8h6', 'M9 12h6', 'M9 16h3.5'],
  paragraf: ['M14.5 6.2a3 3 0 0 0-5.6 1.3c0 3.4 6.6 2.6 6.6 6.2c0 1.3-.9 2.3-2.2 2.6', 'M9.5 17.8a3 3 0 0 0 5.6-1.3c0-3.4-6.6-2.6-6.6-6.2c0-1.3.9-2.3 2.2-2.6'],
};
export const Icon: React.FC<{s: number; ab: number; name: keyof typeof ICONS | string; x: number; y: number; groesse?: number; farbe?: string; fuellung?: string; dauer?: number; strich?: number}> = ({s, ab, name, x, y, groesse = 220, farbe = C.text, fuellung = C.gruenHell, dauer = 0.9, strich = 1.35}) => {
  const p = ICONS[name], f = k01(s, ab + dauer * 0.7, 0.5);
  if (s < ab) return null;
  return <svg width={groesse} height={groesse} viewBox="0 0 24 24" style={{position: 'absolute', left: x - groesse / 2, top: y - groesse / 2, overflow: 'visible'}}>
    {fuellung && <path d={p[0]} fill={fuellung} opacity={f} />}
    {p.map((d, i) => { const k = k01(s, ab + i * (dauer / (p.length + 1)), dauer * 0.75, WEICH); return <path key={i} d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} fill="none" stroke={farbe} strokeWidth={strich} strokeLinecap="round" strokeLinejoin="round" />; })}
  </svg>;
};
/** Gezeichnete Linie mit Pfeilspitze */
export const Pfeil: React.FC<{s: number; ab: number; d: string; farbe?: string; dauer?: number; breite?: number}> = ({s, ab, d, farbe = C.grau, dauer = 0.6, breite = 6}) => {
  const k = k01(s, ab, dauer, WEICH);
  return k <= 0 ? null : <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><defs><marker id={`spitze${ab}`} markerWidth="6" markerHeight="6" refX="3.5" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke={farbe} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" opacity={k > 0.95 ? 1 : 0} /></marker></defs><path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} fill="none" stroke={farbe} strokeWidth={breite} strokeLinecap="round" markerEnd={`url(#spitze${ab})`} /></svg>;
};
/** Echter Beleg, ruhig mit Schatten, Marker läuft. marker in Bild-Einheiten (w = Bildbreite in Einheiten) */
export const Beleg: React.FC<{s: number; ab: number; bild: string; w: number; h: number; marker: number[][]; zeiten: [number, number][]; x?: number; y?: number; breite?: number; hoehe?: number; quelle?: string}> = ({s, ab, bild, w, h, marker, zeiten, x = 260, y = 150, breite = 1400, hoehe = 700}) => {
  const f = Math.min(breite / w, hoehe / h), W = w * f, H = h * f, k = k01(s, ab, 0.7);
  return <div style={{position: 'absolute', left: x + (breite - W) / 2, top: y + (hoehe - H) / 2, width: W, height: H, background: 'white', borderRadius: 14, boxShadow: '0 20px 60px rgba(12,26,19,0.13), 0 0 0 1px rgba(12,26,19,0.07)', overflow: 'hidden', opacity: k, translate: `0 ${(1 - k) * 50}px`, scale: String(0.98 + k * 0.02 + Math.max(0, s - ab) * 0.003)}}>
    <Img src={staticFile(bild)} style={{width: W, height: H, display: 'block'}} />
    {marker.map(([mx, my, mw, mh], i) => { const [a, b] = zeiten[Math.min(i, zeiten.length - 1)]; return <div key={i} style={{position: 'absolute', left: mx * f - 3, top: my * f - 2, height: mh * f + 4, width: (mw * f + 6) * von(s, a, b, 0, 1, Easing.linear), background: C.marker, mixBlendMode: 'multiply', borderRadius: 4}} />; })}
  </div>;
};
/** Punktfeld (30 × 25 = 750). farbe(i) gibt je Punkt eine Farbe zurück oder null */
export const Punktfeld: React.FC<{s: number; ab: number; x: number; y: number; abstand?: number; r?: number; farbe?: (i: number) => string | null; welle?: number}> = ({s, ab, x, y, abstand = 26, r = 8, farbe = () => null, welle = 0.03}) => (
  <svg width={30 * abstand} height={25 * abstand} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
    {new Array(750).fill(0).map((_, i) => { const sp = i % 30, ze = Math.floor(i / 30), k = k01(s, ab + Math.hypot(sp, ze) * welle, 0.4), f = farbe(i); return k <= 0 ? null : <circle key={i} cx={sp * abstand + abstand / 2} cy={ze * abstand + abstand / 2} r={r * k * (f ? 1.9 : 1)} fill={f ?? C.linie} stroke={f ? 'white' : 'none'} strokeWidth={f ? 3 : 0} />; })}
  </svg>
);
/** Kopfzeile, Fortschritt und Zeichen */
export const Rahmen: React.FC<{s: number; ende: number; kapitel: {ab: number; nr: number; titel: string}[]; quelle?: string}> = ({s, ende, kapitel, quelle}) => {
  const k = [...kapitel].reverse().find((x) => s >= x.ab + 2.2);
  return <>
    {k && <div style={{position: 'absolute', left: 64, top: 44, padding: '10px 16px', background: 'rgba(255,255,255,0.92)', borderRadius: 10, fontFamily: FONT.body, fontWeight: 700, fontSize: 30, color: C.grau, opacity: k01(s, k.ab + 2.2, 0.5)}}><span style={{color: C.gruen}}>{String(k.nr).padStart(2, '0')}</span>  {k.titel.replace('\n', ' ')}</div>}
    <div style={{position: 'absolute', right: 80, top: 50, fontFamily: FONT.body, fontWeight: 800, fontSize: 34, color: C.text}}>finanz<span style={{color: C.gruen}}>neo</span></div>
    {quelle && <div style={{position: 'absolute', left: 80, bottom: 46, fontFamily: FONT.body, fontWeight: 500, fontSize: 25, color: C.grau}}>{quelle}</div>}
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(s / ende) * 100}%`, background: C.gruen}} />
  </>;
};
/** Kapitelanfang: große Nummer, Titel, Linie zeichnet sich */
export const KapitelFolie: React.FC<{s: number; ab: number; bis: number; nr: number; titel: string}> = ({s, ab, bis, nr, titel}) => (
  <Folie s={s} ab={ab} bis={bis}>
    <div style={{position: 'absolute', left: 160, top: 250, fontFamily: FONT.body, fontWeight: 800, fontSize: 260, lineHeight: 1, letterSpacing: '-0.06em', color: C.gruen}}><Auf s={s} ab={ab}>{String(nr).padStart(2, '0')}</Auf></div>
    <div style={{position: 'absolute', left: 160, top: 560, height: 6, width: 1600 * k01(s, ab + 0.25, 1.1, WEICH), background: C.text, borderRadius: 3}} />
    <Satz s={s} x={160} y={610} groesse={104} teile={titel.split(' ').map((w, i) => [w, ab + 0.35 + i * 0.09] as Teil)} />
  </Folie>
);
export {kk};

/** Schlichtes 2D-Bild (Fluent Emoji Flat, MIT) aus public/doodles/fluent-emoji-flat. Springt mit kurzem Überschießen rein und schwebt leicht */
export const Bild: React.FC<{s: number; ab: number; name: string; x: number; y: number; groesse?: number; dreh?: number; bis?: number; schweben?: boolean}> = ({s, ab, name, x, y, groesse = 260, dreh = 0, bis = 1e9, schweben = true}) => {
  if (s < ab) return null;
  const d = s - ab, k = d <= 0 ? 0 : 1 - Math.exp(-8 * d) * Math.cos(13 * d), r = 1 - k01(s, bis, 0.25, Easing.in(Easing.cubic));
  const f = schweben ? Math.sin(s * 1.7 + x * 0.01) * 6 : 0;
  return <Img src={staticFile(`doodles/fluent-emoji-flat/${name}.svg`)} style={{position: 'absolute', left: x - groesse / 2, top: y - groesse / 2 + f, width: groesse, height: groesse, scale: String(Math.max(0, k) * r), rotate: `${dreh + (1 - Math.min(1, k)) * -12}deg`, opacity: Math.min(1, d * 6) * r}} />;
};
