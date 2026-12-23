/** Small helpers for the endless question makers. */
export const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const P = l => l[Math.floor(Math.random() * l.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const cop = (a, b) => gcd(a, b) === 1;
/** reduced fraction */
export function fr(p, q) { const g = gcd(p, q) || 1; let a = p / g, b = q / g; if (b < 0) { a = -a; b = -b; } return b === 1 ? `${a}` : `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{${b}}`; }
/** power, hiding exponent 1 */
export const pw = (b, n) => (n === 1 ? b : `${b}^{${n}}`);
/** sum of c*x^n from [[c, n], ...] in the given order */
export const poly = l => l.filter(t => t[0]).map(([c, n], i) => { const s = c < 0 ? '-' : i ? '+' : '', k = Math.abs(c); return s + (n === 0 ? k : (k === 1 ? '' : k) + pw('x', n)); }).join('') || '0';
export const lin = a => poly([[1, 1], [-a, 0]]);       // x - a
export const nz = (a, b) => { let r; do r = R(a, b); while (!r); return r; };
