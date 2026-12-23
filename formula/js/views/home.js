/** The map: topics sit on the peaks and valleys of one long wave. */
import { TOPICS, SUBJ } from '../topics.js';
import { math, fit } from '../tex.js';
import { questions, facts, exercises } from '../data.js';
import { state, setSub, box } from '../store.js';
import { daily } from '../pick.js';
import { fiveCard, wireFive } from './five.js';
export function progress(t) {
  const it = [...questions(t), ...facts(t)], ex = exercises(t);
  const got = it.reduce((s, q) => s + Math.min(Math.max(box(q.id), 0), 2) / 2, 0), done = ex.filter(e => state().e[e.id]).length;
  return Math.round((got + done * 3) / (it.length + ex.length * 3) * 100);
}
export function home(root, go) {
  const sub = state().sub, T = TOPICS[sub], H = 92, h = T.length * H + 12;
  document.body.dataset.sub = sub;
  root.innerHTML = `<div class="subj">${Object.entries(SUBJ).map(([k, n]) => `<button data-s="${k}" class="${k === sub ? 'on' : ''}">${n}</button>`).join('')}</div>
  <section class="board daily"><div><h2>האימון של היום</h2><p class="sub">15 שאלות: קודם הטעויות שלך, אחר כך חומר חדש${sub === 'math' ? ', ו-5 מהחמישייה' : ''}.</p></div><button class="cta" id="day">מתחילים</button></section>
  ${sub === 'math' ? fiveCard() : ''}
  <div class="map" style="height:${h}px"><svg aria-hidden="true"></svg>${T.map(([id, n, ic]) => { const p = progress(id), c = exercises(id).length; return `<button class="node" data-t="${id}"><span class="disc" style="--p:${p}"><span>${math(ic)}</span></span><span><b>${n}</b><small>${p}%${c ? ` · ${c} תרגילים` : ''}</small></span></button>`; }).join('')}</div>`;
  const svg = root.querySelector('.map > svg'), w = svg.clientWidth, x = i => i % 2 ? 36 : w - 36, y = i => 6 + H * i + H / 2;
  svg.innerHTML = `<path d="${T.map((_, i) => i ? `C${x(i - 1)} ${y(i) - H * .45} ${x(i)} ${y(i) - H * .55} ${x(i)} ${y(i)}` : `M${x(0)} ${y(0)}`).join('')}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 13"/>`;
  root.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { setSub(b.dataset.s); home(root, go); });
  root.querySelectorAll('[data-t]').forEach(b => b.onclick = () => go('topic', b.dataset.t));
  wireFive(root, go); fit(root.querySelector('.five') || root);
  root.querySelector('#day').onclick = () => go('quiz', { title: 'האימון של היום', make: () => daily(sub), back: ['home'] });
}
