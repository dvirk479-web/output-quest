/** Router and header. Each screen is a function (root, go, argument). */
import { load } from './data.js';
import { init, state, onChange, running } from './store.js';
import { runQuiz, resultHtml } from './quiz.js';
import { fit } from './tex.js';
import { home } from './views/home.js';
import { topicView } from './views/topic.js';
import { exerciseView } from './views/exercise.js';
import { fiveView } from './views/five.js';
import { memo } from './views/memo.js';
import { weak } from './views/weak.js';
import { examView } from './views/exam.js';
const root = document.getElementById('app'), nav = document.getElementById('nav');
function quiz(root, go, a) {
  const list = a.make(); if (!list.length) return go(...a.back);
  runQuiz(root, list, { title: a.title, exam: a.exam, onEnd: r => { root.innerHTML = resultHtml(r, 'עוד סיבוב') + '<button class="back" id="out">חזרה</button>'; fit(root); scrollTo({ top: 0 }); root.querySelector('#again').onclick = () => go('quiz', a); root.querySelector('#out').onclick = () => go(...a.back); } });
}
const V = { home, five: fiveView, topic: topicView, exercise: exerciseView, memo, weak, exam: examView, quiz };
function go(v, a) { nav.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.go === v || (b.dataset.go === 'home' && ['topic', 'exercise', 'five'].includes(v)))); V[v](root, go, a); scrollTo({ top: 0 }); }
nav.onclick = e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); };
const head = () => { document.getElementById('xp').textContent = state().xp; document.getElementById('days').textContent = running(); };
onChange(head);
addEventListener('keydown', e => { const o = root.querySelectorAll('.opt:not(:disabled)'); if (e.key >= '1' && e.key <= '4' && o[e.key - 1]) o[e.key - 1].click(); });
let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; fit(root); } });
try {
  const sync = init(); await load(); head(); go('home');
  sync.then(() => { head(); if (root.querySelector('.map')) go('home'); });
  document.fonts?.ready.then(() => fit(root));
} catch (e) { root.innerHTML = '<p class="load">התרגילים לא נטענו. רענן את הדף.</p>'; console.error(e); }
