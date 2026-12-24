import React from 'react';
import {datum, tag, zeitachse} from '../../../src/v2/daten';
import {auszug, einpassen, huelle, lageKasten, lageText, mitlesen, setze, Wortlaut, zwischenlage, type Kasten} from '../../../src/v2/dokument';
import {Form, rund, Text} from '../../../src/v2/form';
import {mix, pfad} from '../../../src/v2/rechnen';
import {Bild, Fuss, lauf} from '../../design-09c2/v2';
import {useT} from '../kern';

// Gesetz: amtlicher Wortlaut (§ 5 UrhG). Die markierte Stelle „vier Jahre“ wird selbst zum Zeitstreifen. Tage maßstäblich
export const AO169 = '(2) Die Festsetzungsfrist beträgt: 1. ein Jahr für Verbrauchsteuern und Verbrauchsteuervergütungen, 2. vier Jahre für Steuern und Steuervergütungen, die keine Steuern oder Steuervergütungen im Sinne der Nummer 1 oder Einfuhr- und Ausfuhrabgaben nach Artikel 5 Nummer 20 und 21 des Zollkodex der Union sind.';
const S = setze(auszug(AO169, ['(2) Die Festsetzungsfrist beträgt: 1. ein Jahr für Verbrauchsteuern und Verbrauchsteuervergütungen, 2. vier Jahre für Steuern und Steuervergütungen,']), {x: 90, y: 250, breite: 655, g: 38}), F = S.finde('vier Jahre'), H = huelle(F);
const Z = zeitachse('2022-01-01', '2027-01-01', [150, 1500]), HEUTE = tag('2026-12-24'), REST = Z.bis - HEUTE - 1, GELB = '#FFD84D';
export const Gesetz: React.FC = () => {
  const t = useT(), auf = lauf(t, 0, 0.7), nah = lauf(t, 0.9, 2.1), mk = mitlesen(lauf(t, 2.1, 2.7), F), w = lauf(t, 3.3, 4.4), weg = lauf(t, 3.2, 4.1);
  const ganz = {s: 0.86, x: 520, y: 40}, l = zwischenlage(ganz, einpassen(huelle(S.zeilen.slice(0, 4).map((z) => ({x: 90, y: z.y - 34, b: 740, h: 44}))), {x: 260, y: 190, b: 1400, h: 480}), nah), q = lageKasten(l, H), y0 = 470;
  const ziel: Kasten = {x: Z.x('2023-01-01'), y: y0, b: Z.x('2027-01-01') - Z.x('2023-01-01'), h: 140}, k: Kasten = {x: mix(q.x, ziel.x, w), y: mix(q.y, ziel.y, w), b: mix(q.b, ziel.b, w), h: mix(q.h, ziel.h, w)}, z = lauf(t, 4.3, 4.9), h = lauf(t, 5.3, 6.3, Z.von + 365, HEUTE), hx = Z.x(h);
  return (
    <Bild b={1920} h={1080} grund="#5B3820">
      <defs><linearGradient id="ge-t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A4C2B" /><stop offset="1" stopColor="#4A2C19" /></linearGradient><radialGradient id="ge-l" cx="0.5" cy="0.36" r="0.72"><stop offset="0" stopColor="#FFDFA3" stopOpacity={0.5} /><stop offset="1" stopColor="#1A0D06" stopOpacity={0.62} /></radialGradient></defs>
      <rect width={1920} height={1080} fill="url(#ge-t)" />{[128, 302, 470, 655, 820].map((y, i) => <path key={y} d={`M0 ${y}Q${600 + i * 90} ${y + 14} 1920 ${y - 6}`} stroke="#3B2112" strokeWidth={6} fill="none" opacity={0.7} />)}{[[260, 215], [1500, 380], [700, 560], [1220, 740]].map(([x, y]) => <path key={x} d={`M${x} ${y}q90 -22 200 0q-100 20 -200 0M${x + 40} ${y}q50 -10 110 0`} stroke="#4A2A16" strokeWidth={4} fill="none" opacity={0.55} />)}
      <rect width={1920} height={1080} fill="url(#ge-l)" />
      <g transform={`translate(0 ${mix(900, 0, auf) + weg * 1700}) rotate(${mix(-7, -1.2, auf) * (1 - nah)} 900 500)`}><g transform={lageText(l)}>
        <path d={rund(22, 34, 920, 1240, 6)} fill="#1A0D06" opacity={0.4} /><Form d={rund(0, 0, 920, 1240, 6)} f="#FBF7EC" s="#E2D8C0" w={5} licht={[-8, -10]} />
        <Text x={90} y={104} g={30} a="start" dick={700} eng={0} f="#7B7462">Abgabenordnung (AO)</Text><Text x={90} y={172} g={50} a="start" dick={800} eng={-0.02} f="#1B2430">§ 169 Festsetzungsfrist</Text><path d="M90 204H830" stroke="#C9BEA3" strokeWidth={3} />
        {F.map((r, i) => <rect key={i} x={r.x - 5} y={r.y} width={(r.b + 10) * mk[i]} height={r.h} rx={6} fill={GELB} opacity={w > 0 ? 0 : 1} />)}
        <Wortlaut satz={S} />
        <Text x={90} y={S.hoehe + 330} g={24} a="start" dick={600} eng={0} f="#7B7462">Auszug, gekürzt mit […]. Wortlaut: gesetze-im-internet.de</Text>
      </g></g>
      {w > 0 && <g>
        <g opacity={z}><Form d={rund(Z.x('2022-01-01'), y0, Z.x('2023-01-01') - Z.x('2022-01-01'), 140, 10)} f="#B9A68C" w={6} /><Text x={(Z.x('2022-01-01') + Z.x('2023-01-01')) / 2} y={y0 + 84} g={38} dick={800} f="#3A2A1A">Steuer 2022</Text></g>
        <path d={rund(k.x + 8, k.y + 14, k.b, k.h, 10)} fill="#1A0D06" opacity={0.35} /><Form d={rund(k.x, k.y, k.b, k.h, 10)} f={GELB} s="#D9A92C" w={6} />
        <Text x={k.x + k.b / 2} y={k.y + k.h / 2 + 24 - w * 0} g={mix(38 * l.s, 66, w)} dick={mix(400, 800, w) > 600 ? 800 : 400} f="#1B2430" o={1 - z}>vier Jahre</Text>
        {z > 0 && <g opacity={z}>{[2023, 2024, 2025, 2026].map((j, i) => { const a = Z.x(`${j}-01-01`), b = Z.x(`${j + 1}-01-01`); return <g key={j}>{i > 0 && <path d={`M${a} ${y0 + 4}V${y0 + 136}`} stroke="#8A6410" strokeWidth={4} strokeDasharray="12 9" />}<Text x={(a + b) / 2} y={y0 + 88} g={54} dick={800} f="#1B2430">{j}</Text></g>; })}
          <path d={pfad([[Z.x('2023-01-01'), y0 - 20], [Z.x('2023-01-01'), y0 - 58], [Z.x('2027-01-01'), y0 - 58], [Z.x('2027-01-01'), y0 - 20]])} stroke="#FFF3D6" strokeWidth={6} fill="none" /><Text x={(Z.x('2023-01-01') + Z.x('2027-01-01')) / 2} y={y0 - 82} g={58} f="#FFF3D6">vier Jahre Zeit</Text></g>}
        {/* Briefkasten am Ende der Frist */}
        <g transform={`translate(${mix(420, 0, z)} 0)`}><path d={rund(1548, 372, 300, 330, 34)} fill="#1A0D06" opacity={0.4} /><Form d="M1530 440Q1530 350 1620 350H1740Q1830 350 1830 440V680H1530Z" f="#F2C230" s="#C98F12" /><Form d={rund(1576, 440, 208, 36, 12)} f="#2A1C0C" s="#2A1C0C" /><Text x={1680} y={546} g={36} dick={800} f="#3A2A08">Finanzamt</Text><Text x={1680} y={596} g={29} dick={700} eng={0} f="#3A2A08">bis {datum(Z.bis - 1, 'kurz')}</Text></g>
        {t > 5.2 && <g><path d={`M${hx} ${y0 - 14}V${y0 + 192}`} stroke="#FF5B4D" strokeWidth={9} strokeLinecap="round" /><path d={rund(hx - 250, y0 + 192, 290, 84, 16)} fill="#FF5B4D" stroke="#3B0D08" strokeWidth={6} /><Text x={hx - 105} y={y0 + 248} g={40} dick={800}>{h >= HEUTE ? `noch ${REST} Tage` : datum(h, 'jahr')}</Text></g>}
      </g>}
      <Fuss quer grund="26,13,6" wort={t < 3.2 ? 'Im Gesetz stehen zwei wichtige Wörter.' : t < 5.2 ? 'Vier Jahre, gezählt ab dem Ende des Steuerjahres.' : 'Für 2022 ist an Silvester Schluss.'} quelle="§ 169 Abs. 2, § 170 Abs. 1 AO · gilt für die freiwillige Steuererklärung · Stand 24.12.2026" />
    </Bild>
  );
};
