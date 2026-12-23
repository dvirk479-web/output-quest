/** One topic: basics, formulas, drill, then the class and homework exercises. */
import { topic } from '../topics.js';
import { he, math, fit, big } from '../tex.js';
import { questions, facts, exercises } from '../data.js';
import { state, box } from '../store.js';
import { basics, drill, factQuiz } from '../pick.js';
const known = l => l.filter(q => box(q.id) > 0).length;
export function topicView(root, go, id) {
  const t = topic(id), b = questions(id, 'b'), d = questions(id, 'd'), f = facts(id), ex = exercises(id);
  document.body.dataset.sub = t.sub;
  const stage = (k, n, s, l) => l.length ? `<button class="stage" data-k="${k}"><b>${n}</b><small>${s}</small><i>${known(l)}/${l.length}</i></button>` : '';
  root.innerHTML = `<button class="back" id="back">חזרה למסע</button><section class="board"><h2>${t.name}</h2>
  ${stage('b', 'הבייסיק של הבייסיק', 'שאלות אמריקאיות להבנה', b)}${stage('f', 'נוסחאות בעל פה', 'קדימה והפוך', f)}${stage('d', 'אימון קצר', '10 שאלות, כל פעם אחרות', d)}</section>
  ${ex.length ? `<section class="board"><h2>תרגילי כיתה ובית</h2><p class="sub">צעד אחר צעד, עם פירוט של כל שורה.</p><div class="exl">${ex.map(e => `<button data-e="${e.id}"><small><span>${he(e.s)}</span><span class="done">${'★'.repeat(state().e[e.id] || 0)}</span></small><span>${he(e.h)}</span>${math(big(e.q))}</button>`).join('')}</div></section>` : ''}`;
  fit(root);
  root.querySelector('#back').onclick = () => go('home');
  const mk = { b: () => basics(id), d: () => drill(id), f: () => factQuiz(id) };
  root.querySelectorAll('[data-k]').forEach(x => x.onclick = () => go('quiz', { title: t.name, make: mk[x.dataset.k], back: ['topic', id] }));
  root.querySelectorAll('[data-e]').forEach(x => x.onclick = () => go('exercise', x.dataset.e));
}
