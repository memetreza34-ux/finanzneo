import React from 'react';
import {FONT} from '../brand/fonts';
import {FARBE, norm, rein, Wort} from './kern';
import {wortgruppen} from './wortgruppen';

/** Untertitel in Sprechgruppen: Die ganze Wortgruppe steht ruhig da. Ersetzt <Untertitel> in neuen Shorts, alte behalten ihren.
 *  art: „mit“ hellt gesprochene Wörter leicht auf, „ruhig“ bewegt gar nichts. stark = wenige Schlüsselwörter (klein geschrieben) in der Akzentfarbe, am besten höchstens eines je Satz.
 *  Alles Weitere (Lage, Größe, Farbe, eine oder zwei Zeilen) ist frei. Mit s außerhalb der Gruppen erscheint nichts */
export const Sprechtext: React.FC<{s: number; worte: Wort[]; stark?: string[]; ersatz?: Record<string, string>; art?: 'mit' | 'ruhig'; zeilen?: 1 | 2; zeichen?: number; y?: number; g?: number; dick?: number; farbe?: string; akzent?: string; schatten?: string; links?: number; rechts?: number}> = ({s, worte, stark = [], ersatz = {}, art = 'mit', zeilen = 1, zeichen = 27, y = 1408, g: gr = 62, dick = 800, farbe = FARBE.weiss, akzent = FARBE.neon, schatten, links = 48, rechts = 48}) => {
  const zeige = React.useCallback((w: {w: string}) => { const e = ersatz[norm(w.w)]; return e ? e + (/[.?!,:;]$/.exec(w.w)?.[0] ?? '') : w.w; }, [ersatz]);
  const alle = React.useMemo(() => wortgruppen(worte, {zeichen, zeilen, text: zeige}), [worte, zeichen, zeilen, zeige]);
  const g = alle.find((x) => s >= x.s - 0.06 && s < x.e - 0.06);
  if (!g) return null;
  const teile = g.bruch ? [g.worte.slice(0, g.bruch), g.worte.slice(g.bruch)] : [g.worte], breit = Math.max(...teile.map((t) => t.reduce((a, w) => a + zeige(w).length + 1, -1)));
  return (
    <div style={{position: 'absolute', left: links, right: rechts, top: y, textAlign: 'center', textShadow: schatten, fontFamily: FONT.body, fontWeight: dick, fontSize: Math.min(gr, (1080 - links - rechts) / (breit * 0.56)), lineHeight: 1.22, letterSpacing: '-0.02em', whiteSpace: 'nowrap', opacity: 0.35 + 0.65 * rein(s, g.s - 0.06, 0.12)}}>
      {teile.map((t, z) => <div key={z}>{t.map((w, i) => <span key={i} style={{color: stark.includes(norm(w.w)) ? akzent : farbe, opacity: art === 'mit' ? 0.62 + 0.38 * rein(s, w.s - 0.05, 0.16) : 1}}>{zeige(w)}{i < t.length - 1 ? ' ' : ''}</span>)}</div>)}
    </div>
  );
};
