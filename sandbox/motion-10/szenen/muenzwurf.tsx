import React from 'react';
import {rund, Text} from '../../../src/v2/form';
import {auslese, bewege, gruppiere, haufen, Menge, stelle, Zustand} from '../../../src/v2/menge';
import {P, ton, zufall} from '../../../src/v2/rechnen';
import {Ziffern} from '../../../src/v2/rechnung';
import {auf, Bild, useT} from '../kern';

// MENGE + ZUFALLSMODELL, Short. Thema: Glück sieht aus wie Können. Welt: Platz in der Abendsonne, senkrecht von oben
const N = 1000, M: P = [540, 1010], MODELL = auslese(N, 10, 0.5, 'platz'), RUNDEN = 10;
const MANTEL = ['#C8553D', '#28666E', '#E3A72F', '#3D405B', '#7C9885', '#B5838D', '#F2EFE9', '#5B7DB1'], HAAR = ['#2B1D16', '#5A3A22', '#B98B4E', '#8C8580', '#1B1B1F'];
// Zustand nach jeder Runde: Wer weiter ist, rückt zusammen und kommt uns näher; wer raus ist, geht nach außen weg
const STATIONEN: Zustand[] = (() => {
  const aus: Zustand[] = [stelle(haufen(N, 25, M), (i) => ({dreh: zufall(`d${i}`) * 360}))];
  for (let r = 1; r <= RUNDEN; r++) {
    const v = aus[r - 1], da = v.map((_, i) => MODELL.raus[i] > r), n = da.filter(Boolean).length, ab = Math.min(330, 25 * Math.sqrt(N / Math.max(1, n))), gr = Math.min(n === 1 ? 19 : 11, (ab / 25) * 0.95);
    const pl = gruppiere(da.map((d) => (d ? 1 : 0)), (g, k) => (g ? haufen(k, ab, M).map((p): P => (k === 1 ? M : p)) : new Array<P>(k).fill([0, 0])), v.map((d) => d.p));
    aus.push(v.map((d, i) => { if (da[i]) return {...d, p: pl[i], gr}; if (d.o === 0) return d; const w = Math.atan2(d.p[1] - M[1], d.p[0] - M[0]); return {p: [M[0] + Math.cos(w) * 1250, M[1] + Math.sin(w) * 1250], gr: d.gr, o: 0, dreh: (w * 180) / Math.PI + 90}; }));
  }
  return aus;
})();
const Mensch: React.FC<{i: number; gr: number; dreh: number; raus: boolean; muenze: number}> = ({i, gr, dreh, raus, muenze}) => {
  const m = raus ? '#A79C8C' : MANTEL[i % 8], h = HAAR[(i * 7) % 5], nah = gr > 3;
  return <g><g transform={`rotate(${-dreh}) translate(5 7) rotate(${dreh})`}><ellipse rx={10.5} ry={6.8} fill="#4A3522" opacity={0.28} /></g>{nah && <><path d="M-8 -1Q-11 -8 -5 -11M8 -1Q11 -8 5 -11" stroke={ton(m, -0.18)} strokeWidth={4} strokeLinecap="round" fill="none" /><circle cx={-4.6} cy={-11.4} r={1.9} fill="#E2B08E" /><circle cx={4.6} cy={-11.4} r={1.9} fill="#E2B08E" /></>}
    <ellipse rx={10} ry={6.2} fill={m} />{nah && <path d="M-9 1.5Q0 6 9 1.5" stroke={ton(m, -0.25)} strokeWidth={0.9} fill="none" />}<circle r={4.9} fill={raus ? '#8E8475' : h} />{nah && <><path d="M-1.3 -4.6Q0 -7 1.3 -4.6Z" fill="#E2B08E" /><path d="M0 -3.6V3" stroke={ton(h, 0.25)} strokeWidth={0.7} /></>}
    {muenze > 0 && !raus && <circle cx={0} cy={nah ? -14 : -9} r={(nah ? 3 : 3.6) * muenze} fill="#F6C445" stroke="#A8741A" strokeWidth={0.7} />}</g>;
};
export const Muenzwurf: React.FC = () => {
  const t = useT(), START = 0.8, D = 0.62, lage = Math.max(0, Math.min(RUNDEN, (t - START) / D)), r = Math.min(RUNDEN - 1, Math.floor(lage)), k = lage >= RUNDEN ? 1 : lage - r, z = bewege(STATIONEN[r], STATIONEN[r + 1], k, {staffel: 0.35}), fertig = lage >= RUNDEN ? RUNDEN : r + (k > 0.08 ? 1 : 0), jetzt = MODELL.uebrig[fertig], erw = MODELL.erwartet[fertig];
  return <Bild b={1080} h={1920} f="#E9D8BC">
    <g stroke="#D3BD9A" strokeWidth={4}>{Array.from({length: 17}, (_, i) => <path key={i} d={`M0 ${i * 120}H1080`} />)}{Array.from({length: 17}, (_, y) => Array.from({length: 7}, (_, x) => <path key={`${x}-${y}`} d={`M${x * 180 + (y % 2) * 90} ${y * 120}v120`} />))}</g>
    <path d="M0 0H1080V560L0 1130Z" fill="#FFF1CF" opacity={0.35} />
    <Menge z={z} teil={(i, d) => <Mensch i={i} gr={d.gr} dreh={d.dreh} raus={MODELL.raus[i] <= r + 1 && k > 0.08} muenze={Math.sin(Math.min(1, k * 2.2) * Math.PI)} />} />
    <path d={rund(60, 120, 960, 300, 26)} fill="#3B2A1E" /><Text x={110} y={190} g={44} a="start" f="#F0CF9A" eng={0} dick={700}>{fertig === 0 ? '1.000 Menschen werfen eine Münze' : `${fertig}-mal hintereinander Kopf`}</Text>
    <Ziffern x={110} y={350} g={170} a="start" neu={jetzt.toLocaleString('de-DE')} /><Text x={970} y={300} g={36} a="end" f="#F0CF9A" eng={0} dick={600}>im Schnitt erwartet</Text><Text x={970} y={352} g={48} a="end" f="#F0CF9A" eng={0} dick={800}>{erw < 10 ? erw.toLocaleString('de-DE', {maximumFractionDigits: 1}) : Math.round(erw).toLocaleString('de-DE')}</Text>
    <g opacity={auf(t, START + D * RUNDEN + 0.2)}><path d={rund(60, 1560, 960, 170, 26)} fill="#3B2A1E" /><Text x={540} y={1634} g={58}>Können? Nein, Zufall.</Text><Text x={540} y={1694} g={33} f="#F0CF9A" eng={0} dick={600}>Ein gewürfelter Durchlauf. Der nächste endet anders.</Text></g>
  </Bild>;
};
