/** One of the five: the rules to memorize, then endless practice. */
import { he, math, big, fit } from '../tex.js';
import { FIVE, practice, mastery } from '../five.js';
/** the card on the home screen */
export const fiveCard = () => `<section class="board five"><h2>החמישייה שלי</h2><p class="sub">חמישה דברים לדעת פרפקט. השאלות לא נגמרות, ומה שאתה נופל עליו חוזר יותר.</p><div class="fives">${Object.entries(FIVE).map(([t, T]) => { const p = mastery(t); return `<button data-five="${t}"><span class="fi">${math(T.icon)}</span><b>${T.name}</b><span class="trk"><i class="${p >= 80 ? 'good' : p >= 40 ? 'mid' : ''}" style="width:${Math.max(p, 3)}%"></i></span><small>${p === 100 ? 'פרפקט!' : `${p}%`}</small></button>`; }).join('')}<button data-five="*" class="all"><b>הכול מעורבב</b><small>12 שאלות מכל החמישה</small></button></div></section>`;
export const wireFive = (root, go) => root.querySelectorAll('[data-five]').forEach(b => b.onclick = () => b.dataset.five === '*' ? go('quiz', { title: 'החמישייה שלי', make: () => practice(Object.keys(FIVE)), back: ['home'] }) : go('five', b.dataset.five));
export function fiveView(root, go, t) {
  const T = FIVE[t], p = mastery(t);
  root.innerHTML = `<button class="back" id="back">חזרה למסע</button><section class="board"><h2>${T.name}</h2><p class="sub">${p === 100 ? 'פרפקט. תחזור לכאן מדי פעם כדי לשמור.' : `אתה ב-${p}%. כל סוג שאלה צריך 5 תשובות נכונות ברצף.`}</p><button class="cta" id="go" style="margin-top:12px">תן לי 12 שאלות</button></section>
  <section class="board"><h2>מה זוכרים בעל פה</h2><p class="sub">תגיד את הנוסחה בקול, ואז לחץ כדי לחשוף.</p>${T.rules.map(([s, m]) => `<button class="rule"><p>${he(s)}</p><span class="cov">${math(big(m), 'l')}</span></button>`).join('')}</section>`;
  fit(root);
  root.querySelector('#back').onclick = () => go('home');
  root.querySelector('#go').onclick = () => go('quiz', { title: T.name, make: () => practice([t]), back: ['five', t] });
  root.querySelectorAll('.rule').forEach(r => r.onclick = () => r.classList.toggle('open'));
}
