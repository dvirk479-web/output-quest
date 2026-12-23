/** Mock exam: one question per topic, no hints, graded at the end. */
import { TOPICS, SUBJ } from '../topics.js';
import { state } from '../store.js';
import { exam } from '../pick.js';
export function examView(root, go) {
  const sub = state().sub; document.body.dataset.sub = sub;
  const note = sub === 'math' ? 'המרצה אמר שבמבחן יהיו: גבול של שורש פחות שורש, נגזרת קשה וחקירת פונקציה (לפחות 20 נקודות). את אלה כדאי לתרגל גם בתרגילים המלאים.' : 'המרצה אמר: 6 שאלות של 15 נקודות (דירוג, פתרון כללי, הפוכה, דטרמיננטה, פרמטר ועוד) ו-2 של נכון או לא נכון. מותר דף A4 משני הצדדים.';
  root.innerHTML = `<section class="board"><h2>מבחן ניסיון: ${SUBJ[sub]}</h2><p class="sub">שאלות מכל הנושאים, בלי רמזים. התשובות בסוף.</p><p style="margin:12px 0">${note}</p><button class="cta" id="go">מתחילים מבחן</button></section>`;
  root.querySelector('#go').onclick = () => go('quiz', { title: 'מבחן ניסיון', exam: true, make: () => exam(sub, TOPICS[sub].map(t => t[0])), back: ['exam'] });
}
