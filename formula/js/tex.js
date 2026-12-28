/** LaTeX rendering helpers. Text starting with ~ is Hebrew, anything else is math. */
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/** Hebrew text: keep every formula inside it left to right */
export const he = s => { let r = '', i = 0; for (const m of String(s).matchAll(/(?:\(|(?<![א-ת])[+-])?[A-Za-z0-9][A-Za-z0-9()+\-=/'^|.<>]*[A-Za-z0-9)']|[A-Za-z0-9]'|(?<![א-תA-Za-z0-9])[+-]\d/g)) { const t = m[0], ok = t.split('(').length === t.split(')').length; r += esc(s.slice(i, m.index)) + (ok ? `<bdi dir="ltr">${esc(t)}</bdi>` : esc(t)); i = m.index + t.length; } return r + esc(s.slice(i)); };
// y' blue, u' green, v' orange, as in the formula sheets
const paint = s => s.replace(/([yuv])'/g, (m, c) => `\\htmlClass{c${c}}{${c}'}`);
export function math(s, cls = '') {
  if (!s) return '';
  let h;
  try { h = katex.renderToString(paint(s), { throwOnError: false, strict: false, displayMode: false, trust: c => c.command === '\\htmlClass' }); }
  catch { h = esc(s); }
  return `<span class="mx ${cls}">${h.replace('class="katex"', 'class="katex" style="white-space:nowrap"')}</span>`;
}
export const show = s => (s[0] === '~' ? `<span>${he(s.slice(1))}</span>` : math(big(s)));
export const big = s => (s.includes('\\frac') || s.includes('\\int') || s.includes('\\lim') ? '\\displaystyle ' + s : s);
/** shrink wide math a little before it needs scrolling */
export function fit(root) {
  for (const el of root.querySelectorAll('.mx')) {
    el.style.fontSize = '';
    const r = el.clientWidth / el.scrollWidth;
    if (r < 0.995) el.style.fontSize = Math.max(0.68, r * 0.98) + 'em';
  }
}
/** the fine-detail rows under an answer or a step */
export const details = d => d?.length ? `<div class="det">${d.map(([t, m]) => `<div>${t ? `<p>${he(t)}</p>` : ''}${m ? math(big(m), 'l') : ''}</div>`).join('')}</div>` : '';
