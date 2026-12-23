/** Step-by-step player: guess the next move, then see every small detail of the line. */
import { he, math, details, fit, big } from '../tex.js';
import { exercise, exercises } from '../data.js';
import { answer, finishExercise } from '../store.js';
import { optionsHtml, wire } from '../quiz.js';
import { explain } from '../explain.js';
import { graph } from '../graph.js';
const body = (s, i) => `<h3><i>${i + 1}</i><span>${he(s.t)}</span></h3>${s.m.map(m => `<div class="line">${math(big(m))}</div>`).join('')}${s.g ? graph(s.g) : ''}${details(s.d)}`;
export function exerciseView(root, go, id) {
  const e = exercise(id), n = e.st.length, asks = e.st.filter(s => s.k).length; let bad = 0;
  root.innerHTML = `<button class="back" id="back">חזרה לנושא</button><section class="board"><div class="qhead"><span>${he(e.s)}</span><button class="btn" id="all">הראה את כל הפתרון</button></div><div class="stick"><p class="ask">${he(e.h)}</p>${math(big(e.q))}</div><div id="steps"></div></section>`;
  const box = root.querySelector('#steps'); fit(root);
  root.querySelector('#back').onclick = () => go('topic', e.t);
  const add = h => { const d = document.createElement('div'); d.className = 'stepbox'; d.innerHTML = h; box.append(d); fit(d); return d; };
  const see = d => d.scrollIntoView({ block: 'center', behavior: 'smooth' });
  let live = true;
  root.querySelector('#all').onclick = ev => { live = false; ev.target.remove(); box.innerHTML = ''; e.st.forEach((s, i) => add(body(s, i))); end(false); };
  function step(i) {
    if (!live) return; if (i === n) return end(true);
    const s = e.st[i], cont = d => { const b = document.createElement('button'); b.className = 'cta'; b.textContent = i === n - 1 ? 'סיום' : 'לשלב הבא'; b.onclick = () => { b.remove(); step(i + 1); }; d.append(b); };
    if (!s.k) { const d = add(body(s, i)); cont(d); if (i) see(d); return; }
    const a = s.k.a || s.m[s.m.length - 1], { l, html } = optionsHtml(a, s.k.o);
    const d = add(`<p class="ask">${he(s.k.q)}</p>${s.k.m ? `<div class="eq">${math(big(s.k.m))}</div>` : ''}${html}<div class="slot"></div>`); if (i) see(d);
    wire(d, l, (ok, p) => {
      if (!live) return; if (!ok) bad++;
      answer('', ok, ok ? [s.k.o[0][2]] : [p.tag]);
      const t = d.querySelector('.slot'); t.innerHTML = `<div class="fb ${ok ? '' : 'bad'}" role="status"><b>${ok ? 'נכון' : 'לא הפעם'}</b>${ok ? '' : explain(p, a)}</div><div style="margin-top:14px">${body(s, i)}</div>`; fit(t); cont(t); t.scrollIntoView({ block: ok ? 'nearest' : 'start', behavior: 'smooth' });
    });
  }
  function end(played) {
    const stars = !played ? 1 : bad === 0 ? 3 : bad <= Math.max(1, asks / 3) ? 2 : 1, L = exercises(e.t), nx = L[(L.findIndex(x => x.id === id) + 1) % L.length];
    if (played) finishExercise(id, stars);
    const d = add(`<p class="ask">${played ? `${'★'.repeat(stars)} ${bad ? `עם ${bad === 1 ? 'טעות אחת' : bad + ' טעויות'}` : 'בלי טעויות'}` : 'עברת על הפתרון. עכשיו נסה לבד.'}</p><p class="sub">התשובה:</p><div class="line">${math(big(e.a))}</div><div class="rowx" style="margin-top:12px"><button class="btn" id="re">שוב מההתחלה</button><button class="btn on" id="nx">התרגיל הבא</button></div>`);
    d.querySelector('#re').onclick = () => go('exercise', id); d.querySelector('#nx').onclick = () => go('exercise', nx.id); if (played) see(d);
  }
  step(0);
}
