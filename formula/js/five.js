/** The five things to know perfectly: endless questions, picked by how weak each kind is. */
import pow from './gen/powers.js';
import root from './gen/roots.js';
import short from './gen/short.js';
import domain from './gen/domain.js';
import asym from './gen/asym.js';
import { value, num } from './numcheck.js';
import { box } from './store.js';
export const FIVE = { short, domain, asym, pow, root };
/** asymptotes: what y is when x is huge */
const huge = (m, a) => { try { return [['שמים ב-x מספרים ענקיים ורואים לאן y הולך', ''], ...[100, 10000, 1000000].map(x => ['', `x=${x}:\\quad y\\approx ${num(value(m.slice(2), x)).replace('\\approx ', '')}`]), ...(a.includes('frac') ? [['וזה בדיוק', `${a.slice(2)}${num(value(a.slice(2), 0)).replace(/^(?!\\approx)/, '=')}`]] : [])]; } catch { return null; } };
let no = 0;
const key = (t, k) => `z-${t}-${k}`;
/** one new question of kind k; fresh() makes another of the same kind */
export function make(t, k) {
  const T = FIVE[t], z = T.make[k](), seen = new Set([z.a]), o = [];
  for (const [v, why, tag] of z.o) if (!seen.has(v) && o.length < 3) { seen.add(v); o.push([v, why, tag || T.tag]); }
  if (o.length < 2) return make(t, k);               // numbers where two answers coincide
  return { id: `${key(t, k)}-${no++}`, key: key(t, k), g: k === 'tri' ? 'tri' : T.tag, q: z.q, m: z.m, a: z.a, o, d: z.d, w: z.w || (t === 'asym' ? huge(z.m, z.a) : null), fresh: () => make(t, k) };
}
const level = (t, k) => Math.max(box(key(t, k)), 0);
export const mastery = t => { const K = Object.keys(FIVE[t].make); return Math.round(K.reduce((s, k) => s + level(t, k), 0) / K.length / 5 * 100); };
/** n questions, weak kinds first and most often, no kind twice in a row */
export function practice(ts, n = 12) {
  const all = ts.flatMap(t => Object.keys(FIVE[t].make).map(k => [t, k])), used = {}, out = []; let last = '';
  while (out.length < n) {
    const w = all.map(([t, k]) => { const id = key(t, k); return id === last ? 0 : (6 - level(t, k)) ** 2 / (1 + 3 * (used[id] || 0)) ** 2; });
    let r = Math.random() * w.reduce((a, b) => a + b, 0), i = 0; while (i < w.length - 1 && (r -= w[i]) > 0) i++;
    if (!w[i]) continue;
    last = key(...all[i]); used[last] = (used[last] || 0) + 1; out.push(make(...all[i]));
  }
  return out;
}
