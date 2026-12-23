// Maillage de la coque : fermé, volume exact : node maquette-designer/tests/test-coque.js
require('../geometrie.js'); require('../coque.js'); const G = globalThis.VBGeo || require('../geometrie.js').VBGeo, C = globalThis.VMCoque;
const rond = (x, y, r, n) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(2 * Math.PI * i / n), y + r * Math.sin(2 * Math.PI * i / n)]), rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
let g = 7; const al = () => (g = g * 16807 % 2147483647) / 2147483647; let lent = 0, ok = 0, N = 45;
for (let i = 0; i < N; i++) {
  const O = i % 3 === 0 ? rond(60, 60, 60, 96) : i % 3 === 1 ? G.roundRectPoly(150, 100, 12) : G.librePoly([{ x: 0, y: 0, r: 0, f: 0 }, { x: 120, y: 0, r: 8, f: 0 }, { x: 160, y: 50, r: 3, f: 0 }, { x: 120, y: 100, r: 0, f: 0 }, { x: 0, y: 100, r: 1, f: 12 }]);
  const dist = (x, y, P) => Math.min(...P.map((p, k) => { const q = P[(k + 1) % P.length], dx = q[0] - p[0], dy = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(p[0] + t * dx - x, p[1] + t * dy - y); }));
  const I = C.retrait(O, 2, G.area, dist), F = Array.from({ length: 6 }, () => rect(al() * 140 - 10, al() * 100 - 10, 5 + al() * 40, 5 + al() * 30)), Z = F.map(() => [al() * 20, 20 + al() * 15]), D = Array.from({ length: 4 }, () => rond(20 + al() * 80, 20 + al() * 60, 4, 16));
  const zs = [0, 40, 42].concat(...Z), zz = [...new Set(zs.map(v => Math.round(v * 1000) / 1000))].sort((a, b) => a - b);
  const plein = (x, y) => zz.slice(1).map((z, k) => { const m = (z + zz[k]) / 2; if (!G.pointInPoly([x, y], O)) return false; if (m > 40) return true; if (D.some(p => G.pointInPoly([x, y], p))) return true; if (G.pointInPoly([x, y], I)) return false; return !F.some((f, n) => m > Z[n][0] && m < Z[n][1] && G.pointInPoly([x, y], f)); });
  const t0 = Date.now(), T = C.parTranches([O, I, ...F, ...D], zz, plein), ms = Date.now() - t0, ar = new Map(); let vol = 0;
  T.forEach(t => { const [a, b, c] = t; vol += (a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6; t.forEach((p, k) => { const e = p.join() + '>' + t[(k + 1) % 3].join(); ar.set(e, (ar.get(e) || 0) + 1); }); });
  lent = Math.max(lent, ms); let ouv = 0; ar.forEach((n, e) => { const [a, b] = e.split('>'); if (ar.get(b + '>' + a) !== n) ouv++; });
  // volume vérifié par tirage
  let nb = 0; const M = 7000; for (let k = 0; k < M; k++) { const x = -15 + al() * 185, y = -20 + al() * 145, z = al() * 42, j = zz.findIndex(v => v > z) - 1; if (j >= 0 && plein(x, y)[j]) nb++; } const mc = nb / M * 185 * 145 * 42, bon = ouv === 0 && Math.abs(vol - mc) < 0.1 * mc + 2500; if (bon) ok++; else console.log('cas', i, 'arêtes ouvertes', ouv, 'volume', Math.round(vol), Math.round(mc), T.length);
}
console.log('calcul le plus long : ' + lent + ' ms'); console.log(ok + '/' + N + ' coques fermées et au bon volume'); process.exit(ok === N ? 0 : 1);
