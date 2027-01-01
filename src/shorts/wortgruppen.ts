// Untertitel in Sprechgruppen: Was zusammen gesprochen wird, steht zusammen da. Reine Rechnung, gezeichnet wird in untertitel.tsx.
// Anlass (Phase 21C): Die alte Aufteilung schnitt nach höchstens drei Wörtern und blendete jedes einzeln ein. In den sieben Shorts standen so oft „Die“, „einem“ oder „du“ allein im Bild.
export type GWort = {w: string; s: number; e: number; zeile?: number};
export type Gruppe = {worte: GWort[]; s: number; e: number; /** Wortindex, mit dem die zweite Zeile beginnt */ bruch?: number};
const n = (w: string) => w.toLowerCase().replace(/[^a-zäöüß0-9]/g, '');
/** Nach diesen Wörtern wartet man auf das nächste. Hier zu trennen, hinterlässt ein hängendes Wort */
const HAENGT = new Set('der die das den dem des ein eine einen einem einer eines kein keine keinen dein deine deinen deinem deiner mein sein seine ihr ihre und oder aber als wie weil dass wenn ob für mit von vom bei beim in im an am ans aus auf nach zu zum zur über unter um durch ohne gegen bis vor sehr so nicht rund ungefähr fast mehr weniger jeder jede jedes jeden jedem dieser diese dieses diesen diesem neuer neue neues neuen neuem'.split(' '));
/** Vor diesen Wörtern beginnt meist eine neue Wortgruppe */
const BEGINNT = new Set('und oder aber als wie weil dass wenn ob denn sondern für mit von vom bei beim in im an am aus auf nach zu zum zur über unter durch ohne gegen bis damit obwohl'.split(' '));
/** Zahlwort oder Ziffer: gehört zu dem, was gezählt wird („sechs Richtige“) */
const ZAHL = /^(\d+|zwei|drei|vier|fünf|sechs|sieben|acht|neun|elf|zwölf|.*(zehn|zig|ßig|hundert|tausend))$/, haengt = (w: string) => HAENGT.has(n(w)) || ZAHL.test(n(w));
const SATZ = /[.!?…][“”"')]*$/, PAUSE = /[,;:–][“”"')]*$/;
/** zeichen = höchstens so viele je Gruppe (mit zwei Zeilen: je Zeile etwa die Hälfte), text = angezeigtes Wort, falls es anders geschrieben wird */
export const wortgruppen = (worte: GWort[], {zeichen = 27, zeilen = 1, text = (w: GWort) => w.w}: {zeichen?: number; zeilen?: 1 | 2; text?: (w: GWort) => string} = {}): Gruppe[] => {
  const N = worte.length, max = zeichen * zeilen, L = worte.map((w) => text(w).length), best = [0, ...Array<number>(N).fill(Infinity)], von = Array<number>(N + 1).fill(0);
  const kosten = (i: number, j: number) => { // Gruppe aus den Wörtern i … j−1
    const lang = L.slice(i, j).reduce((a, b) => a + b + 1, -1), ende = worte[j - 1], ganz = SATZ.test(ende.w) || j === N, allein = i === 0 || SATZ.test(worte[i - 1].w);
    if (lang > max && j - i > 1) return Infinity; for (let k = i; k < j - 1; k++) if (SATZ.test(worte[k].w)) return Infinity;
    let k = 2; if (j - i === 1 && !(ganz && allein)) k += 7; else if (j - i === 2 && !(ganz && allein)) k += 2; if (ende.e - worte[i].s < 0.6 && !(ganz && allein)) k += 3;
    if (!ganz) { const luecke = worte[j].s - ende.e; k += PAUSE.test(ende.w) ? -2 : luecke > 0.18 ? -1.5 : haengt(ende.w) ? 7 : BEGINNT.has(n(worte[j].w)) ? -0.5 : 2; }
    return k;
  };
  for (let j = 1; j <= N; j++) for (let i = j - 1; i >= 0 && j - i <= 12; i--) { const k = best[i] + kosten(i, j); if (k < best[j]) { best[j] = k; von[j] = i; } }
  const aus: Gruppe[] = []; for (let j = N; j > 0; j = von[j]) aus.unshift({worte: worte.slice(von[j], j), s: worte[von[j]].s, e: worte[j - 1].e});
  return aus.map((g, i) => {
    const naechste = aus[i + 1]?.s ?? Infinity, lang = g.worte.reduce((a, w) => a + text(w).length + 1, -1); let bruch: number | undefined;
    if (zeilen === 2 && lang > zeichen * 1.2) { let b = Infinity; for (let k = 1, l = 0; k < g.worte.length; k++) { l += text(g.worte[k - 1]).length + 1; const q = Math.abs(l * 2 - lang) + (haengt(g.worte[k - 1].w) ? 8 : 0) - (BEGINNT.has(n(g.worte[k].w)) || PAUSE.test(g.worte[k - 1].w) ? 3 : 0) + (k === 1 && l < 8 ? 12 : 0) + Math.max(0, l - 1 - zeichen, lang - l - zeichen) * 4; if (q < b) { b = q; bruch = k; } } }
    // Bleibt über kurze Sprechpausen stehen, damit das Bild nicht im Takt der Pausen flackert
    return {...g, e: naechste - g.e < 0.9 ? naechste : g.e + 0.6, ...(bruch ? {bruch} : {})};
  });
};
/** Zum Nachmessen: wie viele Gruppen nur aus einem Wort bestehen, wie viele mit einem hängenden Wort enden */
export const gruppenblick = (g: Gruppe[]) => ({gruppen: g.length, einzeln: g.filter((x) => x.worte.length === 1 && !SATZ.test(x.worte[0].w)).length, haengend: g.filter((x) => haengt(x.worte[x.worte.length - 1].w) && !/[.,!?;:]/.test(x.worte[x.worte.length - 1].w)).length, wechselJeMinute: g.length ? (g.length / (g[g.length - 1].e - g[0].s)) * 60 : 0});
