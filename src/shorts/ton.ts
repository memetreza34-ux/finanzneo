// Musik weicht der Stimme aus: leise unter Sprache, lauter in Pausen und am Ende (Regeln: docs/FINANZNEO-SKRIPT-UND-STIMME.md).
// Aufruf: <Audio src={…} loop volume={(f) => musikPegel(f / FPS, WORTE)} />
type Wort = {s: number; e: number};
export const musikPegel = (s: number, worte: Wort[], unter = 0.045, frei = 0.13, rampe = 0.22): number => {
  let naehe = Infinity; // Abstand zum nächsten gesprochenen Wort, Lücken unter 0,35 s zählen als Sprache
  for (let i = 0; i < worte.length; i++) {
    const ende = i + 1 < worte.length && worte[i + 1].s - worte[i].e < 0.35 ? worte[i + 1].s : worte[i].e;
    if (s >= worte[i].s && s <= ende) return unter;
    naehe = Math.min(naehe, s < worte[i].s ? worte[i].s - s : s - ende);
  }
  const k = Math.min(1, Math.max(0, naehe / rampe));
  return unter + (frei - unter) * k * k * (3 - 2 * k);
};
