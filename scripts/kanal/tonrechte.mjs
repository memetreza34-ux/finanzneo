// Nutzungsrechte für Stimme, Musik und Geräusche. Benutzt von abnahme.mjs. Verzeichnis: config/kanal-tonrechte.json. Bilder und Clips prüft medien.mjs.
import {createHash} from 'node:crypto';
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {medienLesen, pruefeMedien} from './medien.mjs';

const TON = /(['"`])([^'"`\n${}]+\.(?:wav|mp3|m4a|aac|ogg|flac|opus))\1/gi;
/** Tondateien, die der Bildcode nennt, als Pfad unter public/ */
export const tonImCode = (code) => [...new Set([...code.matchAll(TON)].map((m) => m[2].replace(/^\/?(?:public\/)?/, '')))];
const hash = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');

/** dateien: Pfade unter public/ (aus Code und Ordner). @returns {{fehler: string[], hinweise: string[], offen: string[]}} */
export const pruefeTonrechte = ({dateien, quellen = '', caption = '', verzeichnis, wurzel = 'public', stimme = true}) => {
  const fehler = [], hinweise = [], offen = [], eintraege = medienLesen(quellen), fremd = [];
  for (const d of dateien) {
    const p = join(wurzel, d), name = d.split('/').pop(), k = verzeichnis.klaenge.find((x) => x.datei === d);
    if (name === 'voiceover.wav') continue; // Herkunft prüft abnahme.mjs über takes.json
    if (k) { if (existsSync(p) && hash(p) !== k.sha256) fehler.push(`${d} ist nicht mehr die eingetragene Datei. Herkunft prüfen und config/kanal-tonrechte.json anpassen`); else if (k.status !== 'geklaert') offen.push(`${d}: ${k.offen ?? 'Rechte offen'}`); continue; }
    if (eintraege.some((e) => d === e.datei || d.endsWith(`/${e.datei}`))) { fremd.push(d); continue; }
    if (name === verzeichnis.eigeneMusik.datei) { if (!/musik\.py|klangbaukasten|eigener Klangbaukasten/i.test(quellen)) hinweise.push(`${d}: Herkunft der Musik steht nicht in quellen.md. Selbst erzeugt? Dann „Musik: eigene Musik (musik.py)“ eintragen`); continue; }
    fehler.push(`${d}: kein Rechtenachweis. Eintrag „### M1 · ${d}“ unter „Medienrechte“ in quellen.md anlegen`);
  }
  if (fremd.length) { const m = pruefeMedien({dateien: fremd.map((d) => join(wurzel, d)), code: fremd.map((d) => `'${d}'`).join('\n'), quellen, texte: caption}); fehler.push(...m.fehler); hinweise.push(...m.hinweise); }
  if (stimme) { const s = verzeichnis.stimme; const belegt = /https?:\/\/|schriftliche (?:Auskunft|Erlaubnis)|Lizenzvertrag|eigene Aufnahme/i.test(s.nachweis ?? ''); if (s.status !== 'geklaert' || !belegt) offen.push(`Stimme: ${s.status === 'geklaert' ? 'steht auf „geklaert“, aber ohne gültigen „nachweis“ (Bedingungen mit Link, schriftliche Auskunft oder Erlaubnis, Lizenzvertrag, eigene Aufnahme). Eine persönliche Zustimmung reicht nicht' : s.offen}`); if (caption && !/KI-?(?:erzeugt|Stimme|generiert)|Stimme:\s*KI/i.test(caption)) hinweise.push('Beschreibung sagt nicht, dass die Stimme KI-erzeugt ist'); }
  return {fehler, hinweise, offen};
};
