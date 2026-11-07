import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

// Arman, 07.11.2026: nie eine leere Fläche. Vorher warteten Folien auf ihr Wort und waren bis zu 2,8 s leer.
test('Folien und Belege zeigen ihren Grundinhalt schon im ersten Frame', () => {
  const folie = readFileSync('src/youtube-projekt/FolieVisual.tsx', 'utf8');
  assert.match(folie, /const SOFORT = -10;/);
  for (const stelle of [
    /<Icon name=\{folie\.icon\} groesse=\{320\} ab=\{SOFORT\}/,
    /<Icon name=\{folie\.icon!\} groesse=\{300\} ab=\{SOFORT\}/,
    /<Sticker name=\{sticker\} breite=\{1100\} hoehe=\{text \? 640 : 780\} ab=\{SOFORT\}/,
    /const abVon = SOFORT;/,
    /const ab = k === 0 \? SOFORT : marken\[k\]/,
  ]) assert.match(folie, stelle);

  const beleg = readFileSync('src/youtube-projekt/BelegVisual.tsx', 'utf8');
  assert.match(beleg, /const auftritt = weich\(frame, -8, 4\);/);
  assert.match(beleg, /1760 \/ breite/);
});
