/** Loads the JSON files once and answers "which items" questions. */
import { topic } from './topics.js';
const D = { ex: [], q: [], f: [] };
const merge = { sys: 'line' };                       // systems of equations live with lines
export async function load() {
  const get = async n => (await fetch('data/' + n)).json();
  const [a, b, q, f] = await Promise.all(['exercises-math.json', 'exercises-algebra.json', 'questions.json', 'facts.json'].map(get));
  D.ex = [...a, ...b]; D.q = q; D.f = f;
  for (const l of [D.ex, D.q, D.f]) for (const x of l) { x.t = merge[x.t] || x.t; x.sub = topic(x.t).sub; }
}
export const exercises = t => D.ex.filter(e => e.t === t);
export const exercise = id => D.ex.find(e => e.id === id);
export const questions = (t, k) => D.q.filter(q => q.t === t && (!k || q.k === k));
export const allQuestions = sub => D.q.filter(q => q.sub === sub);
export const facts = t => D.f.filter(f => !t || f.t === t);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
export { shuffle };
/** turn a formula into a multiple choice question, forward or backward */
export function factQuestion(f, back) {
  const mates = D.f.filter(x => x.g === f.g && x.id !== f.id), A = back ? 'f' : 'b', Q = back ? 'b' : 'f';
  if (back && (f.f[0] === '~' || D.f.some(x => x !== f && x.g === f.g && x.b === f.b))) return factQuestion(f, false);
  const seen = new Set([f[A]]), o = [];
  for (const m of shuffle(mates)) if (!seen.has(m[A]) && m[A][0] !== '~' && (!back || m.b !== f.b)) { seen.add(m[A]); o.push([m[A], '', 'fact', m]); if (o.length === 3) break; }
  const he = f[Q][0] === '~';
  return { id: f.id, k: 'f', t: f.t, sub: f.sub, g: 'fact', q: he ? f.f.slice(1) : back ? 'מאיפה זה הגיע? מה הצד השני?' : 'מה זה שווה?', m: he ? '' : f[Q], a: f[A], o: o.map(([a, , g, m]) => [a, 'זה שייך לנוסחה אחרת.', g, m]), d: [[f.n, `${f.f[0] === '~' ? '' : f.f + '='}${f.b}`]] };
}
