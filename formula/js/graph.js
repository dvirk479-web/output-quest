/** Draws a prepared function graph: asymptotes dashed, extremum points marked. */
const LTR = 'direction="ltr" font-family="Rubik" font-size="12"';
export function graph(g) {
  const W = 330, H = 220, out = [];
  if (g.ay != null) out.push(`<path d="M0 ${g.ay}H${W}" stroke="#8a93a6"/>`);
  if (g.ax != null) out.push(`<path d="M${g.ax} 0V${H}" stroke="#8a93a6"/>`);
  for (const [x, n] of g.v) out.push(`<path d="M${x} 0V${H}" stroke="#d3263c" stroke-dasharray="6 5"/><text x="${x + 4}" y="${H - 6}" fill="#d3263c" ${LTR}>${n}</text>`);
  if (g.h) out.push(`<path d="M0 ${g.h[0]}H${W}" stroke="#d3263c" stroke-dasharray="6 5"/><text x="${W - 4}" y="${g.h[0] - 5}" text-anchor="end" fill="#d3263c" ${LTR}>${g.h[1]}</text>`);
  for (const s of g.s) out.push(`<polyline points="${s}" fill="none" stroke="#1557d6" stroke-width="2.6"/>`);
  for (const [x, y, k] of g.p) out.push(`<circle cx="${x}" cy="${y}" r="5" fill="#ff6a00"/><text x="${x}" y="${k === 'max' ? y - 10 : y + 20}" text-anchor="middle" fill="#131a24" ${LTR}>${k}</text>`);
  return `<svg class="graph" viewBox="0 0 ${W} ${H}" role="img" aria-label="גרף הפונקציה" style="direction:ltr">${out.join('')}</svg>`;
}
