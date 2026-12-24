import React from 'react';
import {schreibe} from '../../../src/v2/daten';
import {Form, rund, Text, Verlauf} from '../../../src/v2/form';
import {aufBild, Blick, blickfahrt, blickZwischen, folge, sicht} from '../../../src/v2/kamera';
import {mix, P, ton, zufall} from '../../../src/v2/rechnen';
import {Bild, Fuss, lauf} from '../../design-09c2/v2';
import {HOCH, Probe, useT} from '../kern';

// Kamera folgt einer Handlung: Von der ersten Rate geht ein kleiner Stein ins Haus. Danach herauszoomen: 10 Jahre Raten, aber nur ein Stück Haus. 1 Stein = 500 €, 600 Steine = 300.000 €
const SUMME = 300000, ZINS = 0.035 / 12, RATE = SUMME * (0.055 / 12), STEIN = 500, SP = 24, ZE = 25, SB = 40, SH = 20;
/** getilgt nach m Raten, von der Bank in Euro */
export const getilgt = (m: number) => { let rest = SUMME; for (let i = 0; i < m; i++) rest -= RATE - rest * ZINS; return SUMME - rest; };
const HX = 1500, HB = SP * SB, BODEN = 1000, platz = (i: number): P => { const r = Math.floor(i / SP), s = i % SP; return [HX + s * SB, BODEN - (r + 1) * SH]; };
const AX = 360, AY = BODEN - 150, EINS = (RATE - STEIN) / STEIN * SB;
const weg = (t: number): P => { const k = lauf(t, 2.5, 4.3), z = platz(0), a: P = [AX + EINS + 34, AY]; return [mix(a[0], z[0], k), mix(a[1], z[1], k) - Math.sin(k * Math.PI) * 190]; };
export const Kredit: Probe = ({fest}) => {
  const t = useT(), teilt = lauf(t, 1.5, 2.1), zur = lauf(t, 2.3, 3.4), fl = weg(t), m = Math.round(lauf(t, 5.1, 7.4, 1, 120, (x) => x)), steine = Math.floor(getilgt(m) / STEIN), total: Blick = {x: HX + HB / 2 - 10, y: 660, z: 0.94};
  const nah = (q: number): Blick => { const f = folge(weg, q, {weich: 0.7, vor: 0.05}); return {x: mix(AX + 60, f[0] + 20, lauf(q, 2, 2.9)), y: mix(AY + 10, f[1] + 10, lauf(q, 2, 2.9)), z: mix(mix(3.7, 2.1, lauf(q, 2.2, 3)), 3.9, lauf(q, 3.5, 4.4))}; };
  const b = fest ? {x: 1300, y: 700, z: 0.46} : t < 4.8 ? nah(t) : blickZwischen(nah(4.8), total, lauf(t, 4.8, 6.6, 0, 1, (k) => k * k * k * (k * (k * 6 - 15) + 10)));
  const an = (x: number, y: number) => aufBild(b, HOCH, [x, y]), za = an(AX + EINS / 2, AY - 14), ti = an(AX + EINS + 34 * teilt + SB / 2, AY + SH + 12), schrift = fest ? 0 : lauf(t, 1.8, 2.1) * (1 - lauf(t, 2.4, 2.7)), ende = lauf(t, 7.5, 8);
  return (
    <Bild grund="#F2B777">
      <Verlauf id="kr-h" stufen={[[0, '#4F8FA6'], [0.6, '#F0C48A'], [1, '#F2A766']]} /><rect width={1080} height={1920} fill="url(#kr-h)" />
      <g transform={sicht({...b, x: mix(1300, b.x, 0.35), y: mix(700, b.y, 0.35), z: 1 + (b.z - 1) * 0.3}, HOCH)}><path d="M-900 860Q-300 620 300 800T1500 740T2700 790T4000 720V2200H-900Z" fill="#7FA47A" /><circle cx={900} cy={330} r={70} fill="#FFE9B0" /></g>
      <g transform={sicht(b, HOCH)}>
        <rect x={-3000} y={BODEN} width={8000} height={2600} fill="#5E8A58" /><path d={`M-3000 ${BODEN}H5000`} stroke="#03110B" strokeWidth={5} /><path d={`M-3000 ${BODEN + 60}H5000`} stroke="#4A7348" strokeWidth={10} strokeDasharray="90 60" />
        {new Array(13).fill(0).map((_, i) => <g key={i}><path d={`M${700 + i * 58} ${BODEN}v-62l9 -12l9 12v62`} fill="#E9D7B0" stroke="#03110B" strokeWidth={3} /><path d={`M${700 + i * 58 + 18} ${BODEN - 44}h40`} stroke="#03110B" strokeWidth={9} /><path d={`M${700 + i * 58 + 18} ${BODEN - 44}h40`} stroke="#E9D7B0" strokeWidth={4} /></g>)}
        {/* Bank mit Schlitz für die Zinsen */}
        <Form d={rund(-40, BODEN - 330, 330, 330, 6)} f="#4F7396" w={5} /><Form d={`M-64 ${BODEN - 326}L125 ${BODEN - 430}L314 ${BODEN - 326}Z`} f="#6F93B4" w={5} /><Text x={125} y={BODEN - 262} g={42} f="#FFE3AE" eng={0.1}>BANK</Text>{[0, 1, 2].map((i) => <path key={i} d={rund(-10 + i * 62, BODEN - 220, 34, 200, 4)} fill="#8FB0C8" stroke="#03110B" strokeWidth={4} />)}<path d={rund(186, AY - 8, 108, SH + 16, 5)} fill="#0D1A2B" stroke="#03110B" strokeWidth={4} />
        {/* Werkbank, darauf die Rate */}
        <Form d={rund(330, AY + SH, 250, 14, 3)} f="#B9794A" w={4} /><path d={`M356 ${AY + SH + 16}V${BODEN}M552 ${AY + SH + 16}V${BODEN}`} stroke="#03110B" strokeWidth={18} /><path d={`M356 ${AY + SH + 16}V${BODEN}M552 ${AY + SH + 16}V${BODEN}`} stroke="#8A5634" strokeWidth={10} />
        <clipPath id="kr-b"><rect x={240} y={AY - 60} width={900} height={200} /></clipPath><g clipPath="url(#kr-b)"><Form d={rund(AX - zur * 230, AY, EINS, SH, 2)} f={teilt > 0.02 ? '#8C99A3' : '#D9774A'} w={2.4} licht={[-2, -2]} /></g>
        {/* Baustelle davor */}
        <path d={`M${HX + 380} ${BODEN + 4}L${HX + 250} ${BODEN + 420}H${HX + 760}L${HX + 580} ${BODEN + 4}Z`} fill="#CDB58A" stroke="#03110B" strokeWidth={5} /><path d={`M${HX + 20} ${BODEN + 210}Q${HX + 130} ${BODEN + 60} ${HX + 250} ${BODEN + 210}Z`} fill="#E6C98E" stroke="#03110B" strokeWidth={6} />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={HX + 740 + (i % 3) * SB * 1.5} y={BODEN + 170 - (Math.floor(i / 3) + 1) * SH * 1.5} width={SB * 1.5} height={SH * 1.5} fill={ton('#D9774A', (i % 4) * 0.05 - 0.08)} stroke="#03110B" strokeWidth={4} />)}<path d={`M${HX + 726} ${BODEN + 176}h208`} stroke="#03110B" strokeWidth={16} />
        {[640, 1330, 2560].map((x, i) => <g key={x}><path d={`M${x} ${BODEN}v-${90 + i * 20}`} stroke="#03110B" strokeWidth={20} /><path d={`M${x} ${BODEN}v-${90 + i * 20}`} stroke="#8A5634" strokeWidth={11} /><Form d={`M${x - 62} ${BODEN - 100 - i * 20}q-10 -120 62 -140q74 20 62 140q-60 26 -124 0Z`} f="#4C8A5B" w={5} /></g>)}
        {/* Haus: Bauplan, der mit Steinen gefüllt wird */}
        <path d={`M${HX - 70} ${BODEN - ZE * SH}L${HX + HB / 2} ${BODEN - ZE * SH - 250}L${HX + HB + 70} ${BODEN - ZE * SH}Z`} fill="#FFF7E6" fillOpacity={0.2} stroke="#24506A" strokeWidth={6} strokeDasharray="20 14" /><rect x={HX} y={BODEN - ZE * SH} width={HB} height={ZE * SH} fill="#FFF7E6" fillOpacity={0.55} stroke="#24506A" strokeWidth={6} strokeDasharray="20 14" />
        <path d={new Array(ZE - 1).fill(0).map((_, i) => `M${HX} ${BODEN - (i + 1) * SH}h${HB}`).join('') + new Array(SP - 1).fill(0).map((_, i) => `M${HX + (i + 1) * SB} ${BODEN}v${-ZE * SH}`).join('')} stroke="#24506A" strokeWidth={1.2} opacity={0.4} />
        {t >= 4.3 && new Array(Math.max(1, steine)).fill(0).map((_, i) => { const [x, y] = platz(i); return <rect key={i} x={x} y={y} width={SB} height={SH} fill={ton('#D9774A', (zufall(`s${i}`) - 0.5) * 0.24)} stroke="#03110B" strokeWidth={2.4} />; })}
        {t < 4.3 && <Form d={rund(t < 2.5 ? AX + EINS + 34 * teilt : fl[0], t < 2.5 ? AY : fl[1], SB, SH, 2)} f="#D9774A" w={2.4} licht={[-2, -2]} />}
      </g>
      {schrift > 0 && <g opacity={schrift}><Text x={za[0]} y={za[1] - 10} g={56} f="#1B2A33">875 € Zinsen</Text><Text x={ti[0]} y={ti[1] + 112} g={56} f="#7A2E12">500 € Haus</Text></g>}
      {!fest && t < 1.5 && <g opacity={1 - lauf(t, 1.3, 1.5)}><Text x={an(AX + EINS / 2 + SB / 2, 0)[0]} y={za[1] - 10} g={64} f="#1B2A33">1.375 € Rate</Text></g>}
      {(fest || t > 5.1) && <g opacity={fest ? 1 : lauf(t, 5.3, 5.8)}><Form d={rund(90, 130, 900, 176, 24)} f="#FFF7E6" w={6} /><Text x={130} y={190} g={36} a="start" dick={800} f="#1B2A33">Jahr {Math.max(1, Math.ceil(m / 12))}: überwiesen</Text><Text x={950} y={194} g={48} a="end" f="#1B2A33">{schreibe(m * RATE, '€').text}</Text><Text x={130} y={270} g={36} a="start" dick={800} f="#B0471F">davon abbezahlt</Text><Text x={950} y={274} g={48} a="end" f="#B0471F">{schreibe(getilgt(m), '€').text}</Text></g>}
      <Fuss grund="30,40,34" wort={t < 2.4 ? 'Deine erste Rate.' : t < 4.9 ? 'Nur 500 € bauen dein Haus.' : ende < 0.5 ? 'Zehn Jahre später …' : 'Noch kein Viertel abbezahlt.'} quelle="Rechenbeispiel: 300.000 € Kredit, 3,5 % Zins, 2 % Anfangstilgung · 1 Stein = 500 €" />
    </Bild>
  );
};
