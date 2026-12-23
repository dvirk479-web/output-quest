/** Chooses what to ask: mistakes that are due, then weak spots, then new material. */
import { allQuestions, questions, facts, factQuestion, shuffle } from './data.js';
import { FIVE, practice } from './five.js';
import { box, isDue, rate, wrongs } from './store.js';
const fq = f => factQuestion(f, Math.random() < .4);
const byNeed = l => shuffle([...l]).sort((a, b) => (box(a.id) - box(b.id)) || (wrongs(b.id) - wrongs(a.id)));
const mix = (l, n) => { const bad = l.filter(q => box(q.id) === 0), fresh = l.filter(q => box(q.id) < 0), rest = byNeed(l.filter(q => box(q.id) > 0)); return shuffle([...shuffle(bad), ...shuffle(fresh), ...rest].slice(0, n)); };
export const drill = (t, n = 10) => mix(questions(t, 'd'), n);
export const basics = (t, n = 12) => mix(questions(t, 'b'), n);
export const factQuiz = (t, n = 10) => mix(facts(t), n).map(fq);
export function daily(sub, n = 15) {
  const five = sub === 'math' ? practice(Object.keys(FIVE), 5) : []; n -= five.length;
  const all = [...allQuestions(sub), ...facts().filter(f => f.sub === sub)];
  const due = byNeed(all.filter(q => box(q.id) >= 0 && isDue(q.id))).slice(0, 9);
  const weak = shuffle(allQuestions(sub).filter(q => { const r = rate(q.g); return r && r.p < .7 && !due.includes(q); })).slice(0, 3);
  const fresh = shuffle(all.filter(q => box(q.id) < 0));
  const start = fresh.filter(q => q.k === 'b').slice(0, 4);
  const out = [...new Set([...due, ...weak, ...start, ...fresh])].slice(0, n);
  return shuffle([...out.map(q => q.f ? fq(q) : q), ...five]);
}
export const byTag = (tag, sub, n = 10) => tag === 'fact' ? mix(facts().filter(f => f.sub === sub), n).map(fq)
  : mix([...allQuestions('math'), ...allQuestions('alg')].filter(q => q.g === tag || q.o.some(o => o[2] === tag)), n);
export const missed = sub => allQuestions(sub).filter(q => box(q.id) === 0);
export function exam(sub, ids) { const out = []; for (const t of ids) out.push(...shuffle([...questions(t)]).slice(0, sub === 'math' ? 1 : 2)); return shuffle(out); }
