import React from 'react';
import {Text} from '../../../src/v2/form';
import {raster} from '../../../src/v2/menge';
import {mix, verteile} from '../../../src/v2/rechnen';
import {cent, euro} from '../../../src/v2/rechnung';
import {schnitte, Zerlegt} from '../../../src/v2/wandel';
import {auf, Bild, useT} from '../kern';

// ZERLEGEN, Short. Thema: Aktiensplit. Welt: abstrakte Formen wie ein Plakat, keine Gegenstände
const K = {x: 90, y: 560, b: 900, h: 900}, N = 10, WERT = verteile(cent(1000), new Array<number>(N).fill(1)), TEILE = schnitte(K, WERT, true).flatMap((_, i, a) => (i % 2 ? [] : schnitte({...K, y: K.y + (i / 2) * 180, h: 180}, [1, 1]).slice(0, a.length))), PLATZ = raster(N, 2, [500, 236], [540, 1010]);
const Plakat: React.FC = () => <g><rect x={90} y={560} width={900} height={900} fill="#F5B700" /><path d="M90 1460V1010L540 560H990L90 1460Z" fill="#E03616" /><circle cx={690} cy={1110} r={270} fill="#14213D" /><path d="M690 840A270 270 0 0 1 690 1380Z" fill="#FFF8E7" /><path d="M90 560H400A310 310 0 0 1 90 870Z" fill="#00A6A6" /><path d="M540 1460L765 1235L990 1460Z" fill="#14213D" /><rect x={840} y={560} width={150} height={150} fill="#FFF8E7" /></g>;
export const Split: React.FC = () => {
  const t = useT(), ritz = auf(t, 1.1, 0.5), weg = auf(t, 1.7, 1.2), zu = auf(t, 4.6, 1), k = weg * (1 - zu), r = ritz * (1 - zu);
  return <Bild b={1080} h={1920} f="#3A5BD9">
    <Text x={90} y={230} g={150} a="start" eng={-0.05}>{k > 0.4 ? '10 Aktien' : '1 Aktie'}</Text><Text x={96} y={330} g={62} a="start" f="#C9D4FF" eng={-0.01}>{k > 0.4 ? 'zu je 100 €' : 'zu 1.000 €'}</Text>
    <Zerlegt teile={TEILE} lage={(i, s) => ({dx: k * (PLATZ[i][0] - s.mitte[0]), dy: k * (PLATZ[i][1] - s.mitte[1]) - Math.sin(k * Math.PI) * (i % 2 ? 40 : -40), dreh: Math.sin(k * Math.PI) * (i % 2 ? 9 : -9), gr: mix(1, 0.985, r)})} drauf={k > 0.02 ? (i, s) => <g opacity={auf(k, 0.6, 0.4)}><rect x={s.mitte[0] - 92} y={s.mitte[1] - 44} width={184} height={88} rx={44} fill="#14213D" /><Text x={s.mitte[0]} y={s.mitte[1] + 20} g={56}>{euro(WERT[i])}</Text></g> : undefined}><Plakat /></Zerlegt>
    <Text x={90} y={1770} g={96} a="start" eng={-0.04}>= {euro(WERT.reduce((a, b) => a + b, 0))}</Text><Text x={96} y={1840} g={38} a="start" f="#C9D4FF" eng={0} dick={700}>Der Wert deiner Anteile bleibt gleich.</Text>
  </Bild>;
};
