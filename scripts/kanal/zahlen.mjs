// Deutsche Zahlen erkennen (Ziffern und Zahlwörter), vergleichen und nachrechnen. Benutzt von fakten.mjs.
// Grenzen: Brüche („die Hälfte“, „doppelt so viel“), Ordnungszahlen und Daten in Worten werden nicht als Zahl gelesen.
const EINER = {null: 0, ein: 1, eins: 1, eine: 1, einen: 1, einem: 1, einer: 1, eines: 1, zwei: 2, zwo: 2, drei: 3, vier: 4, fünf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, zwölf: 12, dreizehn: 13, vierzehn: 14, fünfzehn: 15, sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19};
const ZEHNER = {zwanzig: 20, dreißig: 30, dreissig: 30, vierzig: 40, fünfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90};

export function wortzahl(wort) {
  const w = String(wort).toLowerCase();
  if (w in EINER) return EINER[w];
  if (w in ZEHNER) return ZEHNER[w];
  if (w === 'anderthalb') return 1.5;
  if (w.endsWith('einhalb')) { const n = wortzahl(w.slice(0, -7)); return n === null ? null : n + 0.5; }
  for (const [teil, mal] of [['tausend', 1000], ['hundert', 100]]) {
    const i = w.indexOf(teil);
    if (i < 0) continue;
    const vorn = i ? wortzahl(w.slice(0, i)) : 1, rest = w.slice(i + teil.length).replace(/^und/, ''), hinten = rest ? wortzahl(rest) : 0;
    return vorn === null || hinten === null || hinten >= mal || (mal === 100 && vorn > 99) ? null : vorn * mal + hinten;
  }
  const m = /^(.+)und(.+)$/.exec(w);
  return m && EINER[m[1]] > 0 && EINER[m[1]] < 10 && m[2] in ZEHNER ? ZEHNER[m[2]] + EINER[m[1]] : null;
}

const EINHEITEN = [
  [/^(?:prozentpunkte?n?|pp)(?![a-zäöüß])/i, 'Prozentpunkte'], [/^(?:%|prozent(?![a-zäöüß])|v\. ?h\.|vom hundert)/i, '%'],
  [/^(?:€|euro|eur)\s*(?:\/|pro |je )\s*(?:mwh|megawattstunde)/i, '€/MWh'], [/^(?:ct|cent)\s*(?:\/|pro |je )\s*(?:kwh|kilowattstunde)/i, 'Cent/kWh'],
  [/^(?:€|euros?(?![a-zäöüß])|eur(?![a-zäöüß]))/i, '€'], [/^(?:cents?|ct)(?![a-zäöüß])/i, 'Cent'], [/^(?:\$|(?:us-)?dollar)/i, '$'],
  [/^jahre?[ns]?(?![a-zäöüß])/i, 'Jahre'], [/^monate?[ns]?(?![a-zäöüß])/i, 'Monate'], [/^wochen?(?![a-zäöüß])/i, 'Wochen'], [/^tage?[ns]?(?![a-zäöüß])/i, 'Tage'],
  [/^(?:stunden?|std\.?)(?![a-zäöüß])/i, 'Stunden'], [/^(?:minuten?|min\.)(?![a-zäöüß])/i, 'Minuten'], [/^sekunden?(?![a-zäöüß])/i, 'Sekunden'],
  [/^(?:kwh|kilowattstunden?)/i, 'kWh'], [/^(?:mwh|megawattstunden?)/i, 'MWh'], [/^(?:twh|terawattstunden?)/i, 'TWh'],
];
const MAL = [[/^(?:tsd\.?|tausend)(?![a-zäöüß])/i, 1e3], [/^(?:mio\.?|millionen?|mil\.|million)(?![a-zäöüß])/i, 1e6], [/^(?:mrd\.?|milliarden?)(?![a-zäöüß])/i, 1e9], [/^(?:billionen?|bio\.)(?![a-zäöüß])/i, 1e12]];
export const ZEITEINHEITEN = ['Jahre', 'Monate', 'Wochen', 'Tage', 'Stunden', 'Minuten', 'Sekunden'];
const passt = (liste, t) => { for (const [r, v] of liste) { const m = r.exec(t); if (m) return [m[0].length, v]; } return null; };

/** Einheit wie „Mio. €“ oder „Cent“ → {faktor, einheit}. Unbekanntes („Fälle“) zählt als bloße Anzahl. */
export function einheitVon(text) {
  let t = String(text ?? '').trim(), faktor = 1;
  const m = passt(MAL, t); if (m) { faktor = m[1]; t = t.slice(m[0]).trim(); }
  const e = passt(EINHEITEN, t);
  if (e?.[1] === 'Cent') return {faktor: faktor / 100, einheit: '€', bekannt: true};
  return {faktor, einheit: e?.[1] ?? '', bekannt: !!e || !t};
}

// kleinste genannte Stelle: 21.000 → 1000, 2,5 → 0,1
const stelle = (n, nach) => { if (nach) return 10 ** -nach; let s = 1; while (n && n % (s * 10) === 0) s *= 10; return s; };
const VORHER = [[/(?:rund|etwa|circa|ca\.|ungefähr|grob|≈|~)\s*$/i, 'rund'], [/(?:knapp|fast|beinahe)\s*$/i, 'knapp'], [/(?:mehr als|über|gut)\s*$/i, 'über'], [/(?:weniger als|unter)\s*$/i, 'unter']];
const MONAT = '(?:Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)';

export function findeZahlen(text) {
  // Daten, Uhrzeiten, Paragrafen und Nummern sind keine Mengen: gleich lang ausblenden, damit Positionen stimmen
  const t = String(text).replace(/[\u00a0\u202f]/g, ' ').replace(new RegExp(`\\b\\d{1,2}\\.\\s?(?:\\d{1,2}\\.(?:\\d{4}|\\d{2})?|${MONAT})|\\b\\d{1,2}:\\d{2}\\b|(?:§§?|Art\\.|Artikel|Paragraf|Absatz|Abs\\.|Satz|Nr\\.|Nummer|Seite|S\\.)\\s*\\d+[a-z]?`, 'g'), (m) => (/\d{4}$/.test(m) ? ' '.repeat(m.length - 4) + m.slice(-4) : ' '.repeat(m.length)));
  const roh = [], such = /\d{1,3}(?:\.\d{3})+(?:,\d+)?(?!\d)|\d+(?:,\d+)?|[A-Za-zÄÖÜäöüß]+/g;
  let m;
  while ((m = such.exec(t))) {
    const start = m.index, ziffern = /^\d/.test(m[0]); let ende = start + m[0].length, wert, nach = 0, artikel = false;
    if (ziffern) { if (/[A-Za-zÄÖÜäöüß]$/.test(t.slice(0, start))) continue; const [g, d = ''] = m[0].split(','); nach = d.length; wert = Number(`${g.replaceAll('.', '')}.${d || 0}`); }
    else {
      wert = wortzahl(m[0]);
      if (wert === null) continue;
      artikel = /^ein(?:e[nmrs]?|s)?$/i.test(m[0]); if (wert % 1) nach = 1;
      const k = /^\s+Komma((?:\s+(?:null|eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun)(?![a-zäöüß]))+|\s+[a-zäöüß]+)/i.exec(t.slice(ende));
      if (k) { const teile = k[1].trim().split(/\s+/).map(wortzahl); if (teile.every((x) => x !== null)) { const d = teile.join(''); nach = d.length; wert = Number(`${wert}.${d}`); ende += k[0].length; artikel = false; } }
    }
    let faktor = 1; const luft = () => /^[\s-]*/.exec(t.slice(ende))[0].length;
    const mal = passt(MAL, t.slice(ende + luft())); if (mal) { ende += luft() + mal[0]; faktor = mal[1]; }
    const e = passt(EINHEITEN, t.slice(ende + luft())); let einheit = e?.[1] ?? ''; if (e) ende += luft() + e[0];
    let genau = stelle(wert, nach) * faktor; wert *= faktor;
    if (einheit === 'Cent') { einheit = '€'; wert /= 100; genau /= 100; }
    such.lastIndex = ende;
    const v = VORHER.find(([r]) => r.test(t.slice(0, start).replace(/[−-]\s*$/, '')));
    roh.push({wert: +wert.toPrecision(12), einheit, genau, art: v?.[1] ?? null, artikel, start, ende, roh: t.slice(start, ende)});
  }
  // „zwei Millionen dreihunderttausend“, „fünfzehn Euro und fünfzig Cent“, „fünfzehn Euro fünfzig“ und „zwanzig sechsundzwanzig“ (Jahr) zusammenziehen
  const aus = [];
  for (const z of roh) {
    const a = aus.at(-1), zwischen = a ? t.slice(a.ende, z.start) : 'x';
    const cent = a?.einheit === '€' && a.wert % 1 === 0 && !/Cent/i.test(a.roh) && ((/^\s+und\s+$/.test(zwischen) && /cent/i.test(z.roh) && z.wert < 1) || (/^\s+$/.test(zwischen) && !z.einheit && z.wert < 100 && z.wert % 1 === 0 && !z.artikel));
    const million = a && !a.einheit && a.genau >= 1e6 && /^\s+(?:und\s+)?$/.test(zwischen) && z.wert < a.genau;
    const jahr = a && !a.einheit && !z.einheit && a.wert === 20 && /^zwanzig$/i.test(a.roh) && /^\s+$/.test(zwischen) && z.wert >= 10 && z.wert < 100;
    if (cent || million || jahr) { a.wert = jahr ? 2000 + z.wert : a.wert + (cent && z.einheit !== '€' ? z.wert / 100 : z.wert); a.genau = cent ? 0.01 : z.genau; a.einheit = jahr ? '' : cent ? '€' : z.einheit; a.ende = z.ende; a.roh = t.slice(a.start, z.ende); a.artikel = false; }
    else aus.push(z);
  }
  return aus;
}

/** Passt die genannte Zahl zum belegten Wert? 'gleich' | 'gerundet' (richtig gerundet, aber ohne „rund“) | null */
export function vergleiche(z, wert) {
  const a = Math.abs(z.wert), b = Math.abs(wert), d = Math.abs(a - b), eps = 1e-9 * Math.max(1, b), rel = b ? d / b : d;
  if (d <= eps) return 'gleich';
  if (z.art === 'über') return b > a && rel <= 0.3 ? 'gleich' : null;
  if (z.art === 'unter') return b < a && rel <= 0.3 ? 'gleich' : null;
  if (z.art === 'knapp') return b < a && rel <= 0.05 ? 'gleich' : null;
  if (d > z.genau / 2 + eps || rel > 0.05) return null;
  return z.art === 'rund' || a / z.genau >= 100 ? 'gleich' : 'gerundet';
}

// ─── Rechnen: + - * / ^ Klammern, Namen (Belege, Annahmen) und wenige Funktionen. Kein eval. ───
const KONSTANTEN = new Set([0, 1, 2, 4, 7, 10, 12, 30, 52, 100, 360, 365, 366, 1000]);
export function rechne(formel, werte) {
  const f = String(formel); if (/\d\.\d{3}(?!\d)/.test(f)) throw new Error('„1.000“ ist in Formeln mehrdeutig: Tausend als 1000 schreiben');
  const tok = f.match(/\d+(?:\.\d+)?|[A-Za-z_][\w]*(?:\.\d+)?|[-+*/^(),]|\S/g) ?? []; let i = 0;
  const nimm = (x) => { if (tok[i] !== x) throw new Error(`„${x}“ erwartet, „${tok[i] ?? 'Ende'}“ gefunden`); i++; };
  const gleich = (a, b, was) => { if (a.e !== null && b.e !== null && a.e !== b.e) throw new Error(`${was}: Einheiten passen nicht (${a.e || 'Anzahl'} und ${b.e || 'Anzahl'})`); if (a.g && b.g && a.g !== b.g) throw new Error(`${was}: verschiedene Größen (${a.g} und ${b.g})`); };
  const FN = {
    veraenderung: (a, b) => { gleich(a, b, 'veraenderung'); return {v: (b.v / a.v - 1) * 100, e: '%'}; },
    anteil: (a, b) => { gleich({...a, g: null}, b, 'anteil'); return {v: a.v / b.v * 100, e: '%'}; },
    punkte: (a, b) => { if (a.e !== '%' || b.e !== '%') throw new Error('punkte: beide Werte müssen Prozent sein'); return {v: b.v - a.v, e: 'Prozentpunkte'}; },
    zinseszins: (k, p, n) => ({v: k.v * (1 + p.v / 100) ** n.v, e: k.e}), zinsen: (k, p, n) => ({v: k.v * p.v / 100 * n.v, e: k.e}),
    real: (n, p) => ({v: ((1 + n.v / 100) / (1 + p.v / 100) - 1) * 100, e: '%'}),
  };
  const atom = () => {
    const x = tok[i++]; if (x === undefined) throw new Error('Formel bricht ab');
    if (x === '(') { const r = summe(); nimm(')'); return r; }
    if (x === '-') { const r = hoch(); return {...r, v: -r.v}; }
    if (/^\d/.test(x)) { if (!KONSTANTEN.has(Number(x))) throw new Error(`Zahl ${x} steht nur in der Formel: als Annahme oder Beleg eintragen`); return {v: Number(x), e: null}; }
    if (tok[i] === '(') { if (!Object.hasOwn(FN, x)) throw new Error(`Funktion „${x}“ unbekannt (${Object.keys(FN).join(', ')})`); i++; const a = [summe()]; while (tok[i] === ',') { i++; a.push(summe()); } nimm(')'); if (a.length !== FN[x].length) throw new Error(`${x} braucht ${FN[x].length} Werte`); return FN[x](...a); }
    if (!Object.hasOwn(werte, x)) throw new Error(`„${x}“ ist kein bekannter Wert`);
    return {...werte[x]};
  };
  const hoch = () => { const a = atom(); if (tok[i] !== '^') return a; i++; const b = hoch(); return {v: a.v ** b.v, e: a.e}; };
  const mal = () => { let a = hoch(); while (tok[i] === '*' || tok[i] === '/') { const o = tok[i++], b = hoch(); a = {v: o === '*' ? a.v * b.v : a.v / b.v, e: null, g: null}; } return a; };
  const summe = () => { let a = mal(); while (tok[i] === '+' || tok[i] === '-') { const o = tok[i++], b = mal(); gleich(a, b, o); a = {v: o === '+' ? a.v + b.v : a.v - b.v, e: a.e ?? b.e, g: a.g ?? b.g}; } return a; };
  const r = summe(); if (i < tok.length) throw new Error(`„${tok[i]}“ ist hier nicht erlaubt`); if (!Number.isFinite(r.v)) throw new Error('kein endliches Ergebnis (Teilung durch null?)');
  return r;
}
