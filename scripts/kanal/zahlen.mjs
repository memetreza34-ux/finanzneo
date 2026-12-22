// Deutsche Zahlen erkennen (Ziffern und Zahlwörter), vergleichen und nachrechnen. Benutzt von fakten.mjs.
// Grenzen: Brüche („die Hälfte“, „doppelt so viel“), Ordnungszahlen und Daten in Worten werden nicht als Zahl gelesen.
// Vorzeichen zählen immer. Ob „21 Millionen Verlust“ dasselbe meint wie „minus 21 Millionen“, entscheidet ein Mensch.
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
  [/^(?:€|euro|eur)\s*(?:\/|pro |je )\s*(?:mwh|megawattstunde)/i, '€/MWh'], [/^(?:ct|cent)\s*(?:\/|pro |je )\s*(?:kwh|kilowattstunde)/i, 'Cent/kWh'], [/^(?:€|euro|eur)\s*(?:\/|pro |je )\s*(?:kwh|kilowattstunde)/i, '€/kWh'],
  [/^(?:€|euros?(?![a-zäöüß])|eur(?![a-zäöüß]))/i, '€'], [/^(?:cents?|ct)(?![a-zäöüß])/i, 'Cent'], [/^(?:\$|(?:us-)?dollar)/i, '$'],
  [/^jahre?[ns]?(?![a-zäöüß])/i, 'Jahre'], [/^monate?[ns]?(?![a-zäöüß])/i, 'Monate'], [/^wochen?(?![a-zäöüß])/i, 'Wochen'], [/^tage?[ns]?(?![a-zäöüß])/i, 'Tage'],
  [/^(?:stunden?|std\.?)(?![a-zäöüß])/i, 'Stunden'], [/^(?:minuten?|min\.)(?![a-zäöüß])/i, 'Minuten'], [/^sekunden?(?![a-zäöüß])/i, 'Sekunden'],
  [/^(?:kwh|kilowattstunden?)/i, 'kWh'], [/^(?:mwh|megawattstunden?)/i, 'MWh'], [/^(?:twh|terawattstunden?)/i, 'TWh'],
];
const MAL = [[/^(?:tsd\.?|tausend)(?![a-zäöüß])/i, 1e3], [/^(?:mio\.?|millionen?|mil\.|million)(?![a-zäöüß])/i, 1e6], [/^(?:mrd\.?|milliarden?)(?![a-zäöüß])/i, 1e9], [/^(?:billionen?|bio\.)(?![a-zäöüß])/i, 1e12]];
export const ZEITEINHEITEN = ['Jahre', 'Monate', 'Wochen', 'Tage', 'Stunden', 'Minuten', 'Sekunden'];
const passt = (liste, t) => { for (const [r, v] of liste) { const m = r.exec(t); if (m) return [m[0].length, v]; } return null; };

// kleinste genannte Stelle: 21.000 → 1000, 2,5 → 0,1
const stelle = (n, nach) => { if (nach) return 10 ** -nach; let s = 1; while (n && n % (s * 10) === 0) s *= 10; return s; };
const W = '(?<![A-Za-zÄÖÜäöüß])', ETWA = new RegExp(`(?:${W}(?:rund|etwa|circa|ca\\.|ungefähr|grob)|≈|~)\\s*$`, 'i');
// Reihenfolge zählt: „nicht mehr als“ und „knapp über“ vor „über“
const ARTEN = [['(?:nicht|nie|niemals) (?:mehr als|über)', 'höchstens'], ['(?:nicht|nie|niemals) (?:weniger als|unter)', 'mindestens'], ['(?:(?:knapp|etwas|leicht|kurz|kaum) (?:mehr als|über|oberhalb von)|gut)', 'knapp über'], ['(?:knapp|etwas|leicht|kurz) (?:weniger als|unter|unterhalb von)', 'knapp unter'],
  ['(?:knapp|fast|beinahe|nahezu)', 'knapp'], ['(?:mehr als|über(?: die)?|oberhalb von)', 'über'], ['(?:weniger als|unter|unterhalb von)', 'unter'], ['(?:mindestens|wenigstens|ab)', 'mindestens'], ['(?:(?:aller)?höchstens|maximal|max\\.|bis zu|bis)', 'höchstens']].map(([r, art]) => [new RegExp(`${W}${r.replaceAll(' ', '\\s+')}\\s*$`, 'i'), art]);
const SPIEGEL = {über: 'unter', unter: 'über', mindestens: 'höchstens', höchstens: 'mindestens', 'knapp über': 'knapp unter', 'knapp unter': 'knapp über'};
// „ein Kredit über 1.000 €“ nennt den Betrag selbst, „über drei Jahre“ kann „während“ heißen
const BETRAG = /(?:kredite?s?|darlehens?|rechnung|vertrag|betrag|scheck|gutschein|überweisung|summe|anleihe|bescheid|mahnung|forderung|police|quittung)\s*$/i;
const istJahr = (z) => !z.einheit && z.wert >= 1900 && z.wert < 2100 && z.wert % 1 === 0;

/** Was steht unmittelbar vor der Zahl: Minuszeichen, „über“, „rund minus“ …? a ist die vorige Zahl im Text. */
const vorspann = (t, start, a) => {
  let v = t.slice(Math.max(0, start - 60), start), zeichen = 0, art = null, etwa = false, strich = false, m; const basis = start - v.length;
  const direkt = (rest) => !!a && a.ende <= basis + rest.length && !t.slice(a.ende, basis + rest.length).trim(); // steht direkt davor schon eine Zahl?
  const vorzeichen = () => {
    if ((m = /(?:±|\+\s?\/\s?[-−–])\s*$/.exec(v))) { strich = true; v = v.slice(0, m.index); return; }
    if ((m = new RegExp(`${W}(minus|plus)\\s+$`, 'i').exec(v))) { const rest = v.slice(0, m.index); if (direkt(rest) && !istJahr(a)) return; zeichen = /minus/i.test(m[1]) ? -1 : 1; v = rest; return; }
    if (!(m = /([-−–—+])(\s*)(?:[€$]\s?)?$/.exec(v))) return;
    const rest = v.slice(0, m.index), eng = !m[2];
    if (direkt(rest)) { if (!eng || !/\s$/.test(rest)) return; if (!a.einheit && !istJahr(a)) { strich = true; return; } }  // 100–200, 100 − 20; „10 -20“ bleibt unklar
    else if (/[A-Za-z0-9ÄÖÜäöüß)\]%]$/.test(rest)) return;                                                                      // EU-27
    if (m[1] === '+') zeichen = 1; else if (m[1] === '−' || (eng && m[1] !== '—')) zeichen = -1; else { strich = true; return; }  // „ – 4“: Gedankenstrich
    v = rest;
  };
  vorzeichen(); const zuerst = zeichen;
  if ((m = ETWA.exec(v))) { etwa = true; v = v.slice(0, m.index); }
  for (const [r, x] of ARTEN) if ((m = r.exec(v))) { if (/^bis/i.test(m[0]) && direkt(v.slice(0, m.index))) break; art = x; v = v.slice(0, m.index); break; }
  const wort = art === 'über' && /über(?:\s+die)?\s*$/i.test(m?.[0] ?? ''), die = wort && /die\s*$/i.test(m[0]);
  if (!zuerst) { vorzeichen(); if (zeichen < 0 && art) art = SPIEGEL[art] ?? art; }
  if (etwa && !art) { art = 'rund'; etwa = false; }
  return {zeichen: zeichen || 1, art, etwa, strich, betrag: die || (wort && BETRAG.test(v)), wort, start: basis + v.length};
};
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
    const um = {Cent: ['€', 0.01], 'Cent/kWh': ['€/MWh', 10], '€/kWh': ['€/MWh', 1000]}[einheit]; if (um) { einheit = um[0]; wert *= um[1]; genau *= um[1]; }
    such.lastIndex = ende;
    const v = vorspann(t, start, roh.at(-1)), danach = /^\s+(?:und|oder)\s+(mehr|weniger)(?![a-zäöüß])/i.exec(t.slice(ende, ende + 30))?.[1];
    if (!v.art && danach) v.art = /mehr/i.test(danach) ? 'mindestens' : 'höchstens';
    roh.push({wert: v.zeichen * +wert.toPrecision(12) + 0, einheit, faktor, genau: +genau.toPrecision(12), art: v.art, etwa: v.etwa, mehrdeutig: v.betrag || (v.wort && ZEITEINHEITEN.includes(einheit)), unklar: v.strich || (!einheit && /\(\s*$/.test(t.slice(Math.max(0, start - 3), start)) && /^\s*\)/.test(t.slice(ende, ende + 3))), artikel, start, ende, vor: t.slice(v.start, start), roh: t.slice(start, ende)});
  }
  // „zwei Millionen dreihunderttausend“, „fünfzehn Euro und fünfzig Cent“, „fünfzehn Euro fünfzig“ und „zwanzig sechsundzwanzig“ (Jahr) zusammenziehen
  const aus = [];
  for (const z of roh) {
    const a = aus.at(-1), zwischen = a ? t.slice(a.ende, z.start) : 'x';
    const cent = a?.einheit === '€' && z.wert >= 0 && a.wert % 1 === 0 && !/Cent/i.test(a.roh) && ((/^\s+und\s+$/.test(zwischen) && /cent/i.test(z.roh) && z.wert < 1) || (/^\s+$/.test(zwischen) && !z.einheit && z.wert < 100 && z.wert % 1 === 0 && !z.artikel));
    const million = a && !a.einheit && a.genau >= 1e6 && /^\s+(?:und\s+)?$/.test(zwischen) && z.wert >= 0 && z.wert < a.genau;
    const jahr = a && !a.einheit && !z.einheit && a.wert === 20 && /^zwanzig$/i.test(a.roh) && /^\s+$/.test(zwischen) && z.wert >= 10 && z.wert < 100;
    if (cent || million || jahr) { a.wert = jahr ? 2000 + z.wert : a.wert + (a.wert < 0 ? -1 : 1) * (cent && z.einheit !== '€' ? z.wert / 100 : z.wert); a.genau = cent ? 0.01 : z.genau; a.einheit = jahr ? '' : cent ? '€' : z.einheit; a.ende = z.ende; a.roh = t.slice(a.start, z.ende); a.artikel = false; }
    else {
      // „fünf bis zehn Millionen Euro“: Einheit und Größenordnung gelten für beide Enden
      const und = a && /^\s+und\s+$/.test(zwischen) && /zwischen\s*$/i.test(t.slice(Math.max(0, a.start - a.vor.length - 12), a.start - a.vor.length));
      if (a && (und || /^\s*(?:[-−–]|bis(?: zu)?)\s*(?:minus\s+|[-−–])?$/i.test(zwischen)) && !istJahr(a)) {
        if (!a.einheit && z.einheit) { a.einheit = z.einheit; const f = a.faktor === 1 ? z.faktor : 1; a.wert = +(a.wert * f).toPrecision(12); a.genau *= f; const um = /cent/i.test(z.roh) && z.einheit === '€' ? 0.01 : 1; a.wert *= um; a.genau *= um; }
        a.bereich = z.bereich = true; if (a.wert < 0 && z.wert > 0 && !/plus|\+/i.test(zwischen)) z.unklar = true;   // „minus 5 bis 10“: −10 oder +10?
      }
      aus.push(z);
    }
  }
  return aus;
}

/** Welche Werte lässt eine Angabe zu? [von, bis, von ausgeschlossen, bis ausgeschlossen] */
const spanne = (z) => {
  const a = z.wert, r = Math.min(z.genau / 2, 0.05 * Math.abs(a)), e = z.etwa ? r : 0, k = 0.05 * Math.abs(a);
  switch (z.art) {
    case 'über': return [a - e, Infinity, !e, false];
    case 'unter': return [-Infinity, a + e, false, !e];
    case 'mindestens': return [a - e, Infinity, false, false];
    case 'höchstens': return [-Infinity, a + e, false, false];
    case 'knapp über': return [a, a + k, true, false];
    case 'knapp unter': return [a - k, a, false, true];
    case 'knapp': return a < 0 ? [a, a + k, true, false] : [a - k, a, false, true];   // betragsmäßig etwas weniger
    case 'rund': return [a - r, a + r, false, false];
    default: return [a, a, false, false];
  }
};
export const WEIT = 0.2; // Ab hier ist „über 100“ zwar wahr, kann aber täuschen. Redaktionelle Grenze, keine Mathematik

/**
 * Gibt der Beleg her, was gesagt wird? z = Aussage, beleg = Zahl oder gelesener Beleg mit eigenem „über“, „höchstens“ …
 * Nicht umkehrbar: Alles, was der Beleg zulässt, muss auch die Aussage zulassen.
 * null = nein · 'gleich' · 'gerundet' („rund“ fehlt) · 'grenze' („höchstens“/„mindestens“ fehlt) · 'weit' (wahr, aber weit entfernt) · 'mehrdeutig' („Kredit über 100 €“)
 */
export function vergleiche(z, beleg) {
  const r = typeof beleg === 'number' ? {wert: beleg, genau: 0, art: null} : beleg, a = z.wert, b = r.wert, eps = 1e-9 * Math.max(1, Math.abs(b)), selbst = Math.abs(a - b) <= eps;
  if (!z.art && r.art) return !selbst ? null : r.art === 'rund' ? 'gerundet' : ['mindestens', 'höchstens'].includes(r.art) ? 'grenze' : r.mehrdeutig ? 'mehrdeutig' : null;
  if (!z.art) {
    if (selbst) return 'gleich';
    const d = Math.abs(b) - Math.abs(a), h = z.genau / 2;                              // kaufmännisch: 2,55 → 2,6
    if (a * b <= 0 || d < -h - eps || d >= h - eps || Math.abs(d / b) > 0.05) return null;
    return Math.abs(a) / z.genau >= 100 ? 'gleich' : 'gerundet';
  }
  const [zv, zb, zvo, zbo] = spanne(z), [rv, rb, rvo, rbo] = spanne(r);
  const unten = zv === -Infinity || rv > zv + (zvo ? eps : -eps) || (rvo && Math.abs(rv - zv) <= eps), oben = zb === Infinity || rb < zb - (zbo ? eps : -eps) || (rbo && Math.abs(rb - zb) <= eps);
  if (!unten || !oben) return z.mehrdeutig && !r.art && selbst ? 'mehrdeutig' : null;
  return a !== 0 && (zv === -Infinity || zb === Infinity) && Math.abs(a - b) > WEIT * Math.max(Math.abs(a), Math.abs(b)) ? 'weit' : 'gleich';
}
/** Dieselbe Angabe mit umgekehrtem Vorzeichen: „über 21 Mio. Verlust“ wäre „unter −21 Mio.“ */
export const gespiegelt = (z) => ({...z, wert: -z.wert, art: SPIEGEL[z.art] ?? z.art});

// ─── Rechnen: + - * / ^ Klammern, Namen (Belege, Annahmen) und wenige Funktionen. Kein eval. ───
const KONSTANTEN = new Set([0, 1, 2, 4, 7, 10, 12, 30, 52, 100, 360, 365, 366, 1000]);
export function rechne(formel, werte) {
  const f = String(formel).replace(/[−–]/g, '-'); if (/\d\.\d{3}(?!\d)/.test(f)) throw new Error('„1.000“ ist in Formeln mehrdeutig: Tausend als 1000 schreiben');
  const tok = f.match(/\d+(?:\.\d+)?|[A-Za-z_][\w]*(?:\.\d+)?|[-+*/^(),]|\S/g) ?? []; let i = 0;
  const nimm = (x) => { if (tok[i] !== x) throw new Error(`„${x}“ erwartet, „${tok[i] ?? 'Ende'}“ gefunden`); i++; };
  const gleich = (a, b, was) => { if (a.e !== null && b.e !== null && a.e !== b.e) throw new Error(`${was}: Einheiten passen nicht (${a.e || 'Anzahl'} und ${b.e || 'Anzahl'})`); if (a.g && b.g && a.g !== b.g) throw new Error(`${was}: verschiedene Größen (${a.g} und ${b.g})`); };
  const laufzeit = (p, n) => { const passend = {Monat: 'Monate', Jahr: 'Jahre', Tag: 'Tage'}[p.takt ?? 'Jahr']; if (n.e && n.e !== passend) throw new Error(`Satz gilt pro ${p.takt ?? 'Jahr'}, die Laufzeit steht in ${n.e}`); return null; };
  const FN = {
    veraenderung: (a, b) => { gleich(a, b, 'veraenderung'); if (a.v <= 0) throw new Error('veraenderung: Prozent von einem negativen Ausgangswert oder von null führen in die Irre, Differenz nennen'); return {v: (b.v / a.v - 1) * 100, e: '%'}; },
    anteil: (a, b) => { gleich({...a, g: null}, b, 'anteil'); if (b.v <= 0) throw new Error('anteil: Das Ganze muss größer als null sein'); return {v: a.v / b.v * 100, e: '%'}; },
    punkte: (a, b) => { if (a.e !== '%' || b.e !== '%') throw new Error('punkte: beide Werte müssen Prozent sein'); return {v: b.v - a.v, e: 'Prozentpunkte'}; },
    zinseszins: (k, p, n) => laufzeit(p, n) ?? ({v: k.v * (1 + p.v / 100) ** n.v, e: k.e}), zinsen: (k, p, n) => laufzeit(p, n) ?? ({v: k.v * p.v / 100 * n.v, e: k.e}),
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
