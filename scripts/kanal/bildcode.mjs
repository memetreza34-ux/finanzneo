// Liest JSX-Bauteile aus dem Bildcode, mit festen Werten und ohne Zweige, die nie laufen können.
// Findet nur, was im Code eindeutig feststeht. Alles Berechnete bleibt UNKLAR und gehört in die Sichtprüfung am Film (docs/FAKTEN.md).
import ts from 'typescript';

export const UNKLAR = Symbol('erst beim Rendern bekannt');
const K = ts.SyntaxKind;
const RECHNE = {[K.PlusToken]: (a, b) => a + b, [K.MinusToken]: (a, b) => a - b, [K.AsteriskToken]: (a, b) => a * b, [K.SlashToken]: (a, b) => a / b, [K.LessThanToken]: (a, b) => a < b, [K.GreaterThanToken]: (a, b) => a > b, [K.LessThanEqualsToken]: (a, b) => a <= b, [K.GreaterThanEqualsToken]: (a, b) => a >= b, [K.EqualsEqualsEqualsToken]: (a, b) => a === b, [K.ExclamationEqualsEqualsToken]: (a, b) => a !== b};

/** @returns {{name: string, text: string, werte: Record<string, unknown>, rest: boolean}[]} rest = enthält {...props} */
export const bauteile = (code, namen) => {
  const datei = ts.createSourceFile('bild.tsx', code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX), fest = new Map(), gebunden = new Map(), genannt = new Map(), aus = [], plus = (m, k) => m.set(k, (m.get(k) ?? 0) + 1);
  const sammle = (n) => {
    if (ts.isIdentifier(n)) plus(genannt, n.text);
    if ((ts.isVariableDeclaration(n) || ts.isParameter(n) || ts.isBindingElement(n) || ts.isFunctionDeclaration(n)) && n.name && ts.isIdentifier(n.name)) { plus(gebunden, n.name.text); if (ts.isVariableDeclaration(n) && n.initializer && n.parent.flags & ts.NodeFlags.Const) fest.set(n.name.text, n.initializer); }
    ts.forEachChild(n, sammle);
  };
  sammle(datei);
  const wert = (n, tiefe = 0) => {
    if (!n || tiefe > 20) return UNKLAR; const w = (x) => wert(x, tiefe + 1);
    if (ts.isParenthesizedExpression(n) || ts.isAsExpression(n) || ts.isSatisfiesExpression(n)) return w(n.expression);
    if (ts.isStringLiteralLike(n)) return n.text; if (ts.isNumericLiteral(n)) return Number(n.text);
    if (n.kind === K.TrueKeyword) return true; if (n.kind === K.FalseKeyword) return false; if (n.kind === K.NullKeyword) return null;
    if (ts.isArrayLiteralExpression(n)) return n.elements.length ? UNKLAR : [];
    if (ts.isPrefixUnaryExpression(n)) { const a = w(n.operand); return a === UNKLAR ? a : n.operator === K.MinusToken ? -a : n.operator === K.ExclamationToken ? !a : UNKLAR; }
    // Nur Namen, die im ganzen Code genau einmal vergeben sind: sonst könnte ein Parameter gemeint sein
    if (ts.isIdentifier(n)) return n.text === 'undefined' ? undefined : gebunden.get(n.text) === 1 && fest.has(n.text) ? w(fest.get(n.text)) : UNKLAR;
    if (ts.isBinaryExpression(n)) {
      const o = n.operatorToken.kind, a = w(n.left), b = w(n.right);
      if (o === K.AmpersandAmpersandToken) return a !== UNKLAR ? (a ? b : a) : b !== UNKLAR && !b ? false : UNKLAR;
      if (o === K.BarBarToken) return a !== UNKLAR ? a || b : b !== UNKLAR && b ? true : UNKLAR;
      return a === UNKLAR || b === UNKLAR || !RECHNE[o] ? UNKLAR : RECHNE[o](a, b);
    }
    return UNKLAR;
  };
  const nie = (n) => { const a = wert(n); return a !== UNKLAR && !a; }, immer = (n) => { const a = wert(n); return a !== UNKLAR && !!a; };
  const eigenschaften = (el) => Object.fromEntries(el.attributes.properties.filter(ts.isJsxAttribute).map((a) => [a.name.getText(datei), !a.initializer ? true : ts.isJsxExpression(a.initializer) ? wert(a.initializer.expression) : wert(a.initializer)]));
  const versteckt = (el) => {
    const stil = el.attributes.properties.find((a) => ts.isJsxAttribute(a) && a.name.getText(datei) === 'style')?.initializer?.expression;
    const e = {...eigenschaften(el), ...(stil && ts.isObjectLiteralExpression(stil) ? Object.fromEntries(stil.properties.filter(ts.isPropertyAssignment).map((p) => [p.name.getText(datei), wert(p.initializer)])) : {})};
    return e.display === 'none' || e.visibility === 'hidden' || e.opacity === 0 || e.opacity === '0';
  };
  const ungenutzt = (n) => (ts.isFunctionDeclaration(n) || ts.isVariableStatement(n)) && n.parent === datei && !n.modifiers?.some((m) => m.kind === K.ExportKeyword) && (ts.isFunctionDeclaration(n) ? [n] : [...n.declarationList.declarations]).every((d) => d.name && ts.isIdentifier(d.name) && genannt.get(d.name.text) === 1);
  const gehe = (n) => {
    if (ungenutzt(n)) return;
    if (ts.isBinaryExpression(n)) { gehe(n.left); const o = n.operatorToken.kind; if ((o === K.AmpersandAmpersandToken && nie(n.left)) || (o === K.BarBarToken && immer(n.left))) return; gehe(n.right); return; }
    if (ts.isConditionalExpression(n)) { gehe(n.condition); if (!nie(n.condition)) gehe(n.whenTrue); if (!immer(n.condition)) gehe(n.whenFalse); return; }
    if (ts.isIfStatement(n)) { gehe(n.expression); if (!nie(n.expression)) gehe(n.thenStatement); if (n.elseStatement && !immer(n.expression)) gehe(n.elseStatement); return; }
    if (ts.isJsxElement(n) && versteckt(n.openingElement)) return;
    if ((ts.isJsxSelfClosingElement(n) || ts.isJsxOpeningElement(n)) && namen.includes(n.tagName.getText(datei))) aus.push({name: n.tagName.getText(datei), text: n.getText(datei), werte: eigenschaften(n), rest: n.attributes.properties.some(ts.isJsxSpreadAttribute)});
    ts.forEachChild(n, gehe);
  };
  gehe(datei);
  return aus;
};
