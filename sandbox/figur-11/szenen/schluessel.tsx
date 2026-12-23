import React from 'react';
import {GRIFFE} from '../../../src/v2/figur';
import {Form, rund, Stil, Text, useUid, V2, Verlauf} from '../../../src/v2/form';
import {Kopf, mische, MIENEN, Person, RUHE} from '../../../src/v2/gesicht';
import {ausgleich, Leib, STAND, V2_BAU} from '../../../src/v2/leib';
import {mix, mixP, P} from '../../../src/v2/rechnen';
import {auf, reaktion, schwung, uebergabe} from '../../../src/v2/spiel';
import {bandform, Bandschrift, kabel, traege} from '../../../src/v2/verbindung';
import {Fuss, NEON, ROT} from '../../design-09c2/v2';
import {useT} from '../kern';

// Schlüsselübergabe aus „Das Erbe, das keiner will“ (T16, Phase 08, Bild 2 und 3), jetzt in der 09C2-Zeichnung. Am Schlüssel hängt Karls Kiste.
const JANA: Person = {haut: '#F0C6A2', haar: '#8A3F22', frisur: 'bob', iris: '#3A7CA5', alter: 0.42, kiefer: 0.4, lippe: '#B9504C'};
const TIM: Person = {haut: '#E3B48F', haar: '#3A2418', frisur: 'igel', iris: '#5A7A2C', alter: 0.24, kiefer: 0.62, h: 0.97, b: 0.95};
const KARL: Person = {haut: '#E6BE9E', haar: '#E4E0D6', frisur: 'kranz', alter: 1, bart: 'schnurr', ohr: 1.2, nase: {art: 'voll', lang: 0.8, breit: 0.8}};
const Bund: React.FC<{p: P; w: number}> = ({p, w}) => <g transform={`translate(${p[0]} ${p[1]}) rotate(${w}) scale(0.8)`}>{([[24, '#C3CBD2'], [-16, '#FFC25A']] as const).map(([q, f]) => <g key={q} transform={`rotate(${q})`}><Form d="M-11 40H11V136H30V152H11V166H25V182H-11Z" f={f} w={6} /><Form d="M-32 56a32 32 0 1 1 64 0a32 32 0 1 1 -64 0Z" f={f} w={6} /><circle cy={48} r={10} fill="#03110B" /></g>)}<circle r={34} fill="none" stroke="#03110B" strokeWidth={21} /><circle r={34} fill="none" stroke="#E9F1F4" strokeWidth={9} /></g>;
const Zimmer: React.FC = () => { const id = useUid(); return <g>
  <Verlauf id={`${id}w`} stufen={[[0, '#1D5A50'], [1, '#2C7A66']]} /><Verlauf id={`${id}a`} stufen={[[0, '#4A2C7E'], [0.6, '#E8745A'], [1, '#FFC25A']]} /><Verlauf id={`${id}l`} rund={[0.5, 0.5, 0.5]} stufen={[[0, '#FFE3A0', 0.75], [1, '#FFE3A0', 0]]} />
  <pattern id={`${id}m`} width={120} height={120} patternUnits="userSpaceOnUse"><path d="M60 14Q92 60 60 106Q28 60 60 14Z" fill="#174A42" opacity={0.55} /><circle cx={60} cy={60} r={9} fill="#3F9A80" opacity={0.6} /></pattern>
  <rect width={1080} height={1240} fill={`url(#${id}w)`} /><rect width={1080} height={1240} fill={`url(#${id}m)`} />
  <Form d={rund(-40, 90, 300, 430, 10)} f="#7A4A28" /><rect x={-20} y={114} width={256} height={382} fill={`url(#${id}a)`} /><path d="M-20 430L40 380L90 410L150 350L236 420V496H-20Z" fill="#2A1C4E" /><path d="M108 114V496M-20 300H236" stroke="#7A4A28" strokeWidth={16} /><path d="M108 114V496M-20 300H236" stroke="#03110B" strokeWidth={3} opacity={0.4} />
  <Form d={rund(392, 70, 300, 340, 12)} f="#C98A3C" /><rect x={420} y={98} width={244} height={284} fill="#BFD8CF" stroke="#03110B" strokeWidth={6} /><clipPath id={`${id}r`}><rect x={420} y={98} width={244} height={284} /></clipPath><g clipPath={`url(#${id}r)`}><path d="M440 400Q450 320 542 316Q636 320 646 400Z" fill="#5E7A5C" stroke="#03110B" strokeWidth={7} /><g transform="translate(542 236) scale(0.68)"><Kopf p={KARL} m={MIENEN.froh} /></g></g><path d="M392 170L492 70H540L392 218Z" fill="#14100F" />
  <path d="M900 0V150" stroke="#03110B" strokeWidth={8} /><circle cx={900} cy={250} r={340} fill={`url(#${id}l)`} /><Form d="M800 256Q810 150 900 146Q990 150 1000 256Z" f="#FFC25A" glanz="M830 224Q836 186 862 176" />
  <rect y={1180} width={1080} height={60} fill="#7A4A28" stroke="#03110B" strokeWidth={7} /><rect y={1240} width={1080} height={700} fill="#8E5630" /><path d="M0 1240H1080" stroke="#03110B" strokeWidth={8} /><path d="M-60 1330H1140M180 1240L120 1330M560 1240V1330M900 1240L950 1330M-60 1450H1140" stroke="#5F3519" strokeWidth={6} />
  <ellipse cx={540} cy={1316} rx={560} ry={52} fill="#B8433A" stroke="#03110B" strokeWidth={7} /><ellipse cx={540} cy={1312} rx={490} ry={38} fill="none" stroke="#FFC25A" strokeWidth={6} strokeDasharray="26 18" />
</g>; };
export const T_S = {ruck1: 0.95, kontakt: 2.62, los: 2.98, ruck2: 3.95};
const AUS: P = [540, 1112], TREFF: P = [540, 800], BJ: Partial<typeof V2_BAU> = {h: 850}, BT: Partial<typeof V2_BAU> = {h: 800, schulter: 0.22, huefte: 0.17, bauch: 0.03, arm: 0.076, bein: 0.38};
/** Wohin die Hände wollen, und wie viel Band aus der Kiste kommt. Der Schlüssel kommt nie weiter, als das Band reicht */
const wunsch = (t: number): P => { let p: P = mixP([400, 905], [330, 760], schwung(t, 0.55, 0.6, {aus: 0.05, ueber: 0})); p = mixP(p, TREFF, schwung(t, 2.0, T_S.kontakt - 2.0, {aus: 0.05, ueber: 0})); return mixP(p, [702, 742], schwung(t, 3.25, 0.8, {aus: 0.04, ueber: 0})); };
const lang = (t: number) => 326 + 16 * auf(t, 1.25, 0.18) + 14 * auf(t, 1.62, 0.14) + 12 * auf(t, 4.35, 0.14) + 14 * auf(t, 4.8, 0.14);
const ort = (t: number): P => { const w = wunsch(t), l = lang(t) - 4, d = Math.hypot(w[0] - AUS[0], w[1] - AUS[1]); return d <= l ? w : mixP(AUS, w, l / d); };
export const Schluessel: React.FC = () => {
  const t = useT(), key = ort(t), w = wunsch(t), rest = Math.hypot(w[0] - key[0], w[1] - key[1]), L = lang(t), k = kabel(key, AUS, L, [0, 0]), bei = t < T_S.los ? 'J' : 'T', straff = Math.max(0, (k.zug - 0.93) / 0.07), kraft = Math.min(1, rest / 34) * straff;
  const zJ = bei === 'J' ? kraft * (1 - auf(t, 1.95, 0.3)) : 0, zT = bei === 'T' ? kraft : 0, u = uebergabe(t, {kontakt: T_S.kontakt, los: T_S.los}), haengt = traege(ort, t, {hz: 1.7, daempf: 0.2}), schw = Math.max(-34, Math.min(34, (key[0] - haengt[0]) * 0.55));
  const rJ = reaktion(t, 1.02, 1.2), rH = reaktion(t, 1.75), rT = reaktion(t, 2.0), schr = reaktion(t, 4.02, 1.2), froh = auf(t, 2.7, 0.3), nein = schwung(t, T_S.los + 0.12, 0.5, {aus: 0, ueber: 0.12});
  const kJ = {...V2_BAU, ...BJ}, kT = {...V2_BAU, ...BT}, wJ: P = [262, 1296], wT: P = [806, 1300];
  const stepT = auf(t, 4.3, 0.28), HJ = ausgleich(kJ, wJ, {...STAND, fL: [-62, 0], fR: [64, 0], gewicht: mix(-0.3, 0.65, auf(t, 2.05, 0.5)) - 1.15 * auf(t, T_S.los, 0.5), rund: 7 * auf(t, 2.05, 0.5) * (1 - nein), neig: 9 * auf(t, 2.05, 0.5) * (1 - auf(t, T_S.los, 0.4)) - 5 * nein, ferseL: 14 * auf(t, 2.2, 0.3) * (1 - auf(t, T_S.los, 0.3)), kopf: 5 * rJ.kopf * (1 - rH.kopf)}, 0.5, {an: key, zug: 0.12 * zJ}).H;
  const HT = ausgleich(kT, wT, {...STAND, fL: [-66, 0], fR: [60 + 58 * stepT, -Math.sin(stepT * Math.PI) * 34], ferseR: 16 * Math.sin(stepT * Math.PI), gewicht: -0.55 * auf(t, 2.1, 0.45) + 0.9 * auf(t, T_S.los, 0.5) - 0.2 * stepT, neig: -7 * auf(t, 2.1, 0.45) * (1 - auf(t, T_S.los, 0.4)), rund: -8 * auf(t, 2.1, 0.45) * (1 - froh), ferseL: 0}, -0.5, {an: key, zug: -0.15 * zT}).H;
  let mJ = mische({...MIENEN.froh, blick: [0.6, 0.5] as P}, {...MIENEN.erschrocken, blick: [0.7, 0.95] as P}, rJ.auge); mJ = mische(mJ, {...MIENEN.froh, blick: [0.95, 0.05] as P, zaehne: 1, auf: 0.25, braueL: [0.7, -8] as P, braueR: [0.7, -8] as P}, rH.auge); mJ = mische(mJ, {...RUHE, bogen: 0.25, lid: 0.45, blick: [0.8, 0.2] as P, braueL: [0.5, -4] as P, braueR: [0.5, -4] as P}, auf(t, 3.3, 0.35));
  let mT = mische({...RUHE, blick: [-0.7, 0.1] as P}, {...MIENEN.froh, blick: [-0.85, 0.35] as P, braueL: [0.6, 0] as P, braueR: [0.6, 0] as P}, rT.auge); mT = mische(mT, {...MIENEN.lacht, blick: [-0.3, -0.1] as P}, froh); mT = mische(mT, {...MIENEN.erschrocken, blick: [-0.75, 0.95] as P}, schr.auge); mT = mische(mT, {...MIENEN.wut, bogen: -0.3, auf: 0.35, blick: [-0.75, 0.8] as P}, auf(t, 4.75, 0.3));
  const lid = (m: typeof mJ, b: number) => ({...m, lid: Math.max(m.lid, b)}), zit = zT > 0.4 ? Math.sin(t * 46) * 1.6 * zT : 0;
  const Band = <g><Form d={bandform(k.p, 44)} f="#E0483C" s="#A32B2B" w={6} /><Bandschrift p={k.p} g={24} f="#FFE9DC" ab={0.12}>{'MAHNUNG · RATE OFFEN · ZINSEN · KREDIT · MAHNUNG'}</Bandschrift></g>, Key = <g>{Band}<Bund p={key} w={schw} /></g>;
  const kippt = (zJ * 1.6 - zT * 2.4) + zit * 0.4, wort = t < 1.05 ? 'Karls Wohnung.' : t < 2.0 ? <>Und Karls <tspan fill={ROT}>Schulden.</tspan></> : t < 3.1 ? <>Jana sagt <tspan fill={ROT}>Nein.</tspan></> : t < 4.05 ? 'Dann ist ihr Sohn dran.' : <>Beides hängt <tspan fill={NEON}>zusammen.</tspan></>;
  const jR: P = bei === 'J' ? key : mixP(mixP(TREFF, [440, 850], auf(t, T_S.los, 0.35)), [418, 760], nein), tL: P = bei === 'T' ? key : t < T_S.kontakt ? mixP([716, 1000], TREFF, schwung(t, 2.12, T_S.kontakt - 2.12, {aus: 0, ueber: 0})) : key, zwei = auf(t, 4.05, 0.3);
  return <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{background: '#1D5A50'}}><Stil {...V2}><Zimmer />
    {/* Kiste: rückt ein Stück, wenn gezogen wird */}
    <ellipse cx={540} cy={1302} rx={170} ry={20} fill="#03110B" opacity={0.35} />
    <g transform={`translate(${540 + kippt * 3} 1300) rotate(${kippt})`}><Form d="M-134 -188L-176 -232L-20 -206L0 -188Z" f="#B9793C" /><Form d="M134 -188L176 -232L20 -206L0 -188Z" f="#C98A4A" /><path d="M-134 -188H134V-160H-134Z" fill="#03110B" /></g>
    <Leib p={JANA} wo={wJ} k={BJ} dreh={0.5} schaut={0.55 + 0.25 * rH.kopf - 0.1 * nein} H={{...HJ, hebR: 0.7 * zJ + 0.8 * nein, hebL: 0.4 * zJ + 0.8 * nein, vor: -0.05 * rJ.kopf * (1 - rH.kopf)}} m={lid(mJ, Math.max(rH.blinzeln, rJ.blinzeln))} kl={{oben: '#7A5BB0', unten: '#2B3557', bund: '#9C80CC', kragen: '#9C80CC'}} vorn="beide" zR={{p: jR, winkel: bei === 'J' ? mix(-12, 14, auf(t, 2.05, 0.4)) : mix(14, -72, nein)}} zL={nein > 0.01 || zJ > 0.05 ? {p: mixP(mixP([190, 1010], [330, 1010], zJ), [178, 1004], nein), winkel: 82} : {p: [190, 1010], winkel: 80}} gR={bei === 'J' && t < T_S.los ? u.gibt : mische(u.gibt, GRIFFE.offen, nein)}  haeltR={bei === 'J' ? Key : undefined} />
    <Leib p={TIM} wo={wT} k={BT} dreh={-0.5} schaut={-0.6 + 0.2 * froh - 0.15 * schr.kopf} H={{...HT, hebL: 0.8 * zT, hebR: 0.8 * zT * zwei, kopf: HT.kopf - 6 * froh * (1 - schr.kopf) + zit * 0.3}} m={lid(mT, Math.max(rT.blinzeln, schr.blinzeln))} kl={{oben: '#2CB67A', unten: '#3D5A9E', bund: '#F4FFF9', kragen: '#F4FFF9'}} vorn="beide" zL={{p: [tL[0] + zit, tL[1]], winkel: mix(150, 196, froh)}} gL={bei === 'T' ? GRIFFE.faust : u.nimmt} zR={zwei > 0 ? {p: mixP([920, 1010], [key[0] + 44 + zit, key[1] + 6], zwei), winkel: mix(100, 196, zwei)} : {p: [920, 1010], winkel: 100}} gR={mische(GRIFFE.greift, GRIFFE.faust, zwei)} haeltL={bei === 'T' ? Key : undefined} />
    <g transform={`translate(${540 + kippt * 3} 1300) rotate(${kippt})`}><Form d={rund(-140, -188, 280, 188, 8)} f="#D79A54" glanz="M-118 -164H-60" /><Text x={0} y={-104} g={34} f="#3A1D0C" dick={800} eng={0}>KARLS</Text><Text x={0} y={-52} g={52} f="#A32B2B">Schulden</Text></g>
    {nein > 0 && <g transform={`translate(214 ${mix(380, 318, nein)}) rotate(-7) scale(${nein})`}><Form d={rund(-118, -58, 236, 112, 22)} f={ROT} /><Text x={0} y={26} g={76}>NEIN</Text></g>}
  </Stil><Fuss wort={wort} quelle="Vereinfacht, § 1953 BGB · Personen erfunden" grund="8,24,20" /></svg>;
};
