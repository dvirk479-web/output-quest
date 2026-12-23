/** Memorising: flip cards, cover-and-recall list, and a quick quiz. */
import { TOPICS } from '../topics.js';
import { he, show, fit } from '../tex.js';
import { facts, shuffle } from '../data.js';
import { state, answer, box } from '../store.js';
import { byTag } from '../pick.js';
export function memo(root, go) {
  const sub = state().sub; document.body.dataset.sub = sub;
  const T = TOPICS[sub].filter(t => facts(t[0]).length), L = facts().filter(f => f.sub === sub);
  let list = [], i = 0;
  root.innerHTML = `<section class="board"><h2>כרטיסיות</h2><p class="sub">תגיד את התשובה בקול, ורק אז תהפוך.</p><div id="card"></div></section><section class="board"><h2>כסה ובדוק</h2><p class="sub">הצד השני מכוסה. לחיצה חושפת.</p><button class="btn on" id="quiz">בחן אותי על כולן</button>${T.map(t => `<div class="stepbox"><b>${t[1]}</b><div class="cover">${facts(t[0]).map(f => `<button data-f="${f.id}"><span>${show(f.f)}</span><span class="hid">לחץ</span></button>`).join('')}</div></div>`).join('')}</section>`;
  const card = root.querySelector('#card');
  const deal = () => { list = shuffle([...L]).sort((a, b) => box(a.id) - box(b.id)); i = 0; draw(); };
  function draw() {
    if (i >= list.length) return deal(); const f = list[i], rev = f.f[0] !== '~' && Math.random() < .35, A = rev ? f.b : f.f, B = rev ? f.f : f.b;
    card.innerHTML = `<button class="flip"><span>${show(A)}</span><p>לחץ כדי להפוך</p></button>`; fit(card);
    card.querySelector('.flip').onclick = () => {
      card.innerHTML = `<div class="flip"><span>${show(A)}</span><span aria-hidden="true">=</span><span>${show(B)}</span>${f.n ? `<p>${he(f.n)}</p>` : ''}</div><div class="rowx" style="display:grid;grid-template-columns:1fr 1fr"><button class="cta" style="background:var(--no);color:#fff" data-ok="">לא זכרתי</button><button class="cta" style="background:var(--ok);color:#fff" data-ok="1">זכרתי</button></div>`; fit(card);
      card.querySelectorAll('[data-ok]').forEach(b => b.onclick = () => { const ok = !!b.dataset.ok; answer(f.id, ok, ['fact']); if (!ok) list.splice(Math.min(i + 4, list.length), 0, f); i++; draw(); });
    };
  }
  deal(); fit(root);
  root.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const f = L.find(x => x.id === b.dataset.f), h = b.lastElementChild; h.className = h.className ? '' : 'hid'; h.innerHTML = h.className ? 'לחץ' : show(f.b); fit(b); });
  root.querySelector('#quiz').onclick = () => go('quiz', { title: 'נוסחאות בעל פה', make: () => byTag('fact', sub, 15), back: ['memo'] });
}
