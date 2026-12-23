/** Where do I fall: mistake types ranked by success rate, each with its own practice. */
import { TAGS } from '../topics.js';
import { he, math, big, fit } from '../tex.js';
import { state, rate, exportCode, importCode } from '../store.js';
import { fixOf } from '../explain.js';
import { byTag, missed } from '../pick.js';
export function weak(root, go) {
  const sub = state().sub; document.body.dataset.sub = sub;
  const R = Object.keys(TAGS).map(t => ({ t, ...rate(t) })).filter(x => x.n).sort((a, b) => a.p - b.p || b.n - a.n), M = missed(sub);
  root.innerHTML = `<section class="board"><h2>איפה אני נופל</h2><p class="sub">${R.length ? 'מהחלש לחזק, לפי 20 התשובות האחרונות. לחיצה פותחת אימון רק על זה.' : 'עוד אין נתונים. תענה על כמה שאלות, וכאן תראה בדיוק איזה סוג טעות חוזר אצלך.'}</p>
  ${R.map(x => { const p = Math.round(x.p * 100); return `<button class="bar" data-g="${x.t}"><span>${TAGS[x.t]}<em>${p}% הצלחה</em></span><div class="trk"><div class="${p >= 80 ? 'good' : p >= 55 ? 'mid' : ''}" style="width:${Math.max(p, 4)}%"></div></div>${p < 80 ? `<small>${he(fixOf(x.t))}</small>` : ''}</button>`; }).join('')}</section>
  ${M.length ? `<section class="board"><h2>שאלות שעוד לא תיקנת</h2><p class="sub">${M.length} שאלות שטעית בהן בפעם האחרונה.</p><button class="cta" id="fix" style="margin-top:10px">תקן אותן עכשיו</button>${M.slice(0, 8).map(q => `<div class="stepbox"><p>${he(q.q)}</p>${q.m ? math(big(q.m), 'l') : ''}</div>`).join('')}</section>` : ''}
  <section class="board"><h2>העברת התקדמות</h2><p class="sub">מעתיקים כאן, ומדביקים במשחק במכשיר השני.</p><div class="moves"><button class="btn" id="cp">העתק את ההתקדמות שלי</button><textarea id="code" aria-label="קוד התקדמות" placeholder="הדבק כאן"></textarea><button class="btn" id="im">טען את מה שהדבקתי</button></div></section>`;
  fit(root);
  root.querySelectorAll('[data-g]').forEach(b => b.onclick = () => go('quiz', { title: TAGS[b.dataset.g], make: () => byTag(b.dataset.g, sub), back: ['weak'] }));
  const code = root.querySelector('#code'), cp = root.querySelector('#cp'), im = root.querySelector('#im');
  cp.onclick = async () => { const c = exportCode(); try { await navigator.clipboard.writeText(c); cp.textContent = 'הועתק'; } catch { code.value = c; code.select(); cp.textContent = 'סמן את הטקסט והעתק'; } };
  im.onclick = () => { if (importCode(code.value)) weak(root, go); else im.textContent = 'הקוד לא תקין. העתק אותו שוב במלואו.'; };
  const f = root.querySelector('#fix'); if (f) f.onclick = () => go('quiz', { title: 'תיקון טעויות', make: () => missed(sub).slice(0, 15), back: ['weak'] });
}
