/** Progress: local copy at once, account copy when available, merged item by item. */
const KEY = 'formula-quest-1', DAY = 864e5, GAP = [0, 1, 3, 7, 16, 35];
const blank = () => ({ i: {}, e: {}, g: {}, xp: 0, day: '', run: 0, sub: 'math' });
let S = blank(), ref = null, timer = 0, dirty = false;
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const write = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } };
export const state = () => S;
const listeners = []; export const onChange = f => listeners.push(f);
function changed() { write(); listeners.forEach(f => f()); dirty = true; clearTimeout(timer); timer = setTimeout(push, 2500); }
async function push() { if (!ref || !dirty) return; dirty = false; try { await ref.set({ json: JSON.stringify(S) }); } catch { dirty = true; } }
/** items are [box, right, wrong, lastTime]; the later one wins */
function merge(a, b) {
  const r = { ...blank(), ...a };
  r.i = { ...a.i }; for (const k in b.i || {}) if (!r.i[k] || b.i[k][3] > r.i[k][3]) r.i[k] = b.i[k];
  r.e = { ...a.e }; for (const k in b.e || {}) if (!r.e[k] || b.e[k] > r.e[k]) r.e[k] = b.e[k];
  r.g = { ...a.g }; for (const k in b.g || {}) if ((b.g[k] || '').length > (r.g[k] || '').length) r.g[k] = b.g[k];
  if ((b.xp || 0) > r.xp) { r.xp = b.xp; r.day = b.day; r.run = b.run; }
  return r;
}
export async function init() {
  try { S = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { }
  try {
    const db = await window.claude?.use?.('db'), user = await window.claude?.use?.('user');
    if (!db || !user) return;
    const r = db.doc(`data/users/${await user.id()}/progress`), snap = await r.get();
    if (!snap.exists && snap.metadata?.fromCache) return;
    if (snap.exists) S = merge(S, JSON.parse(snap.data().json));
    ref = r; changed();
  } catch { }
}
addEventListener('visibilitychange', () => { if (document.hidden) push(); });
export function setSub(s) { S.sub = s; changed(); }
/** progress as text, to move it between devices */
export const exportCode = () => btoa(unescape(encodeURIComponent(JSON.stringify(S))));
export function importCode(c) { try { const b = JSON.parse(decodeURIComponent(escape(atob(c.trim())))); if (!b.i || !b.g) return false; S = merge(S, b); changed(); return true; } catch { return false; } }
/** record an answer. tags: mistake types that were tested */
export function answer(id, ok, tags = []) {
  const [b, r, w] = S.i[id] || [0, 0, 0];
  if (id) S.i[id] = [ok ? Math.min(b + 1, 5) : 0, r + ok, w + !ok, Date.now()];
  for (const t of new Set(tags)) if (t) S.g[t] = ((S.g[t] || '') + (ok ? 1 : 0)).slice(-20);
  S.xp += ok ? 10 : 2;
  const d = today();
  if (S.day !== d) { const y = new Date(Date.now() - DAY); S.run = S.day === `${y.getFullYear()}-${y.getMonth() + 1}-${y.getDate()}` ? S.run + 1 : 1; S.day = d; }
  changed();
}
export function finishExercise(id, stars) { S.e[id] = Math.max(S.e[id] || 0, stars); S.xp += 20; changed(); }
export const box = id => S.i[id]?.[0] ?? -1;
export const isDue = id => { const x = S.i[id]; return !!x && Date.now() - x[3] >= GAP[x[0]] * DAY * (x[0] ? .8 : 0); };
export const wrongs = id => S.i[id]?.[2] || 0;
/** success rate of a mistake type over the last 20 answers */
export const rate = t => { const s = S.g[t]; return s ? { n: s.length, p: [...s].filter(c => c === '1').length / s.length } : null; };
export const running = () => { const y = new Date(Date.now() - DAY); return S.day === today() || S.day === `${y.getFullYear()}-${y.getMonth() + 1}-${y.getDate()}` ? S.run : 0; };
