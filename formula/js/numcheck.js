/** Puts a number in place of the letter, to show with plain numbers that an answer is wrong. */
const root = (v, n) => { if (v < 0 && n % 2 === 0) throw 0; return Math.sign(v) * Math.abs(v) ** (1 / n); };
/** value of a LaTeX expression when every letter equals x; throws when it is not a plain expression */
export function value(tex, x) {
  const T = tex.replace(/\\(left|right|displaystyle|,|;|quad| )/g, '').match(/\\[a-zA-Z]+|\d+(\.\d+)?|[a-zA-Z]|[^\s]/g) || []; let i = 0;
  const eat = t => { if (T[i++] !== t) throw 0; };
  const group = () => { if (T[i] === '{') { i++; const v = sum('}'); eat('}'); return v; } const t = T[i]; if (/^\d/.test(t)) { T[i] = t.slice(1); if (!T[i]) i++; return +t[0]; } return atom(); };
  const atom = () => {
    const t = T[i];
    if (t === '(' || t === '{') { i++; const c = t === '(' ? ')' : '}', v = sum(c); eat(c); return v; }
    if (t === '\\frac' || t === '\\tfrac') { i++; const a = group(), b = group(); if (!b) throw 0; return a / b; }
    if (t === '\\sqrt') { i++; let n = 2; if (T[i] === '[') { i++; n = sum(']'); eat(']'); } return root(group(), n); }
    if (t === '\\ln') { i++; const v = power(); if (v <= 0) throw 0; return Math.log(v); }
    if (/^\d/.test(t)) { i++; return +t; }
    if (t === 'e') { i++; return Math.E; }
    if (/^[axyt]$/.test(t)) { i++; return x; }
    throw 0;
  };
  const power = () => { const b = atom(); if (T[i] !== '^') return b; i++; const n = group(); const v = b ** n; if (!isFinite(v)) throw 0; return v; };
  const product = end => { let v = power(); while (i < T.length && T[i] !== end && !/^[+\-)\]}]$/.test(T[i])) { if (T[i] === '\\cdot') { i++; v *= power(); } else if (T[i] === '/') { i++; v /= power(); } else v *= power(); } return v; };
  const sum = end => { let s = 1, v = 0, any = false; while (i < T.length && T[i] !== end) { if (T[i] === '+') { s = 1; i++; } else if (T[i] === '-') { s = -1; i++; } v += s * product(end); s = 1; any = true; } if (!any) throw 0; return v; };
  const v = sum(null); if (i < T.length || !isFinite(v)) throw 0; return v;
}
const same = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a));
/** a number as LaTeX */
export const num = v => { const r = Math.round(v * 1000) / 1000; if (Math.abs(v) >= 1e5 && !Number.isInteger(v) || Math.abs(v) >= 1e7) { const [m, e] = v.toExponential(1).split('e'); return `${m}\\cdot10^{${+e}}`; } return same(v, r) ? `${r}` : `\\approx ${r}`; };
/** rows for the explanation, or nothing when a number check makes no sense here */
export function numcheck(m, a, pick) {
  if (!m || a[0] === '~' || pick[0] === '~' || !/(^|[^\\a-zA-Z])[axy](?![a-z])/.test(m)) return [];
  const at = x => { try { return [value(m, x), value(a, x), value(pick, x)]; } catch { return null; } };
  const l = [2, 3, 1, 4, 5, 9, 16, 8, 27, 64].map(x => [x, at(x)]).filter(([, v]) => v);
  if (l.length < 2 || l.some(([, v]) => !same(v[0], v[1]))) return [];
  const ok = l.filter(([, v]) => !same(v[0], v[2])), nice = ok.find(([, v]) => v.every(n => Number.isInteger(Math.round(n * 1e6) / 1e6) && Math.abs(n) < 1e4)) || ok[0];
  if (!nice) return [];
  const [x, v] = nice, c = m.match(/(^|[^\\a-zA-Z])([axy])(?![a-z])/)[2];
  return [['בוא נבדוק עם מספר. שמים', `${c}=${x}`], ['בתרגיל יוצא', num(v[0])], ['במה שבחרת יוצא', num(v[2])], ['לא אותו מספר, אז זה לא אותו דבר. בתשובה הנכונה יוצא', num(v[1])]];
}
