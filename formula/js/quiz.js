/** Multiple choice engine. A question that was missed comes back until it is right. */
import { he, math, show, details, fit, big } from './tex.js';
import { shuffle } from './data.js';
import { answer } from './store.js';
import { explain } from './explain.js';
const short = s => s.replace(/\\(frac|left|right|text|cdot|quad|ln|sqrt|displaystyle|begin|end)|[{}\\&]/g, '').length;
/** the options block. right answer first in, shuffled out */
export function optionsHtml(a, o) {
  const l = shuffle([{ v: a, ok: 1 }, ...o.map(x => ({ v: x[0], why: x[1], tag: x[2] }))]);
  const two = l.every(x => short(x.v) < 17) && !l.some(x => /vmatrix|pmatrix|array/.test(x.v));
  return { l, html: `<div class="opts ${two ? 'two' : ''}">${l.map((x, i) => `<button class="opt" data-i="${i}">${show(x.v)}</button>`).join('')}</div>` };
}
/** wire the options; calls done(ok, picked) once */
export function wire(root, l, done) {
  const bs = [...root.querySelectorAll('.opt')];
  bs.forEach((b, i) => b.onclick = () => {
    bs.forEach((x, j) => { x.disabled = true; if (l[j].ok) x.classList.add('right'); });
    if (!l[i].ok) b.classList.add('wrong');
    done(!!l[i].ok, l[i]);
  });
}
const good = ['נכון!', 'בול.', 'יפה מאוד.', 'מצוין.', 'ככה עושים את זה.'];
/** opts: {title, exam, onEnd(result)} */
export function runQuiz(root, list, { title = '', exam = false, onEnd }) {
  const queue = [...list], total = list.length, log = [];
  let right = 0, left = total;
  const next = () => {
    const q = queue.shift();
    if (!q) return onEnd({ right, total, log });
    const again = !!q.re, { l, html } = optionsHtml(q.a, q.o);
    root.innerHTML = `<div class="prog"><div style="width:${(total - left) / total * 100}%"></div></div><section class="board"><div class="qhead"><span>${he(title)}</span><span>${again ? 'חוזרת אליך' : `נשארו ${left}`}</span></div><p class="ask">${he(q.q)}</p>${q.m ? `<div class="eq">${math(big(q.m))}</div>` : ''}${html}<div class="slot"></div></section>`;
    fit(root); scrollTo({ top: 0 });
    wire(root, l, (ok, p) => {
      if (!again) { answer(q.key || q.id, ok, ok ? [q.g] : [q.g, p.tag]); if (ok) right++; log.push({ q, ok, p }); }
      if (ok || exam) left--; else queue.splice(Math.min(3, queue.length), 0, { ...(q.fresh ? q.fresh() : q), re: true });
      if (exam) return next();
      const s = root.querySelector('.slot');
      s.innerHTML = `<div class="fb ${ok ? '' : 'bad'}" role="status"><b>${ok ? good[Math.random() * good.length | 0] : 'לא הפעם'}</b>${ok ? '' : explain(p, q.a, q)}${!ok && q.d?.length ? '<p class="exh ok">איך מגיעים לזה</p>' : ''}${details(q.d)}<button class="cta" id="next">המשך</button></div>`;
      fit(s); const n = s.querySelector('#next'); n.onclick = next; n.focus({ preventScroll: true }); s.scrollIntoView({ block: ok ? 'nearest' : 'start', behavior: 'smooth' });
    });
  };
  next();
}
/** end screen used by every quiz */
export function resultHtml(r, again) {
  const p = Math.round(r.right / r.total * 100), miss = r.log.filter(x => !x.ok);
  return `<section class="board"><h2>${p >= 90 ? 'שולט בזה' : p >= 70 ? 'טוב, עוד סיבוב ואתה שם' : 'זה בדיוק מה שצריך לתרגל'}</h2><p class="score">${r.right} מתוך ${r.total}</p><p class="sub">${miss.length ? 'אלה חוזרות אליך באימון היומי:' : 'בלי אף טעות בניסיון ראשון.'}</p>${miss.map(x => `<div class="stepbox"><p>${he(x.q.q)}</p>${x.q.m ? math(big(x.q.m), 'l') : ''}${explain(x.p, x.q.a, x.q)}${details(x.q.d)}</div>`).join('')}<div class="rowx" style="margin-top:12px"><button class="cta" id="again">${again}</button></div></section>`;
}
