// Vérification de la géométrie sans navigateur : node maquette-designer/tests/test-geometrie.js
// Pour chaque cas : triangulation, surface (dessus = plaque - ouvertures), maillage fermé (chaque arête partagée par 2 triangles, sens cohérent), volume.
const fs = require('fs'), path = require('path');
require(path.join(__dirname, '..', 'geometrie.js'));
const G = globalThis.VBGeo;
let seed = 7; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
function check(name, st) {
  const pb = G.checkPlate(st);
  if (pb.length) return console.log('REFUS', name, '·', pb[0].msg), 'refus';
  const tris = G.plateTriangles(st), t = st.chassis.t;
  const top = tris.filter(T => T.every(p => p[2] === t)).reduce((s, [a, b, c]) => s + ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2, 0);
  const want = G.plateArea(st);
  const key = p => p.map(v => v.toFixed(5)).join(',');
  const edges = new Map();
  tris.forEach(T => { for (let i = 0; i < 3; i++) { const k = key(T[i]) + '>' + key(T[(i + 1) % 3]); edges.set(k, (edges.get(k) || 0) + 1); } });
  let bad = 0; for (const [k, n] of edges) { const [a, b] = k.split('>'); if (n !== 1 || edges.get(b + '>' + a) !== 1) bad++; }
  let vol = 0; tris.forEach(([a, b, c]) => { vol += (a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6; });
  const ok = Math.abs(top - want) < 1e-6 * Math.max(1, want) && bad === 0 && Math.abs(vol - want * t) < 1e-4 * want * t;
  console.log(ok ? 'OK   ' : 'ÉCHEC', name, '· triangles', tris.length, '· surface', top.toFixed(2), '/', want.toFixed(2), '· arêtes non appariées', bad, '· volume', vol.toFixed(1));
  return ok ? 'ok' : 'echec';
}
const res = [];
res.push(check('rectangle seul', { chassis: { shape: 'rect', L: 150, W: 100, t: 3 }, holes: [], slots: [] }));
res.push(check('rectangle arrondi + 4 perçages + Arduino', { chassis: { shape: 'rrect', L: 160, W: 120, r: 12, t: 3 }, holes: [{ id: 1, x: 10, y: 10, d: 3.2 }, { id: 2, x: 150, y: 10, d: 3.2 }, { id: 3, x: 10, y: 110, d: 3.2 }, { id: 4, x: 150, y: 110, d: 3.2 }], slots: [], fixHoles: [{ id: 'f1', x: 83.97, y: 83.8, d: 3.2 }, { id: 'f2', x: 85.24, y: 35.5, d: 3.2 }, { id: 'f3', x: 136.04, y: 78.7, d: 3.2 }, { id: 'f4', x: 136.04, y: 50.8, d: 3.2 }] }));
res.push(check('disque + 2 fentes de roues', { chassis: { shape: 'circle', L: 150, t: 4 }, holes: [{ id: 1, x: 75, y: 75, d: 10 }], slots: [{ id: 's1', x: 40.5, y: 14, w: 69, h: 28 }, { id: 's2', x: 40.5, y: 108, w: 69, h: 28 }] }));
res.push(check('trous alignés sur la même ligne', { chassis: { shape: 'rect', L: 200, W: 60, t: 3 }, holes: [20, 50, 80, 110, 140, 170].map((x, i) => ({ id: i, x, y: 30, d: 6 })), slots: [] }));
res.push(check('perçage hors du châssis (doit être refusé)', { chassis: { shape: 'rect', L: 100, W: 60, t: 3 }, holes: [{ id: 1, x: 99, y: 30, d: 4 }], slots: [] }));
for (let k = 0; k < 40; k++) {
  const L = 100 + rnd() * 100, W = 60 + rnd() * 80, holes = [], slots = [];
  for (let i = 0; i < 12; i++) holes.push({ id: 'h' + i, x: 5 + rnd() * (L - 10), y: 5 + rnd() * (W - 10), d: 2 + rnd() * 8 });
  for (let i = 0; i < 3; i++) slots.push({ id: 's' + i, x: 5 + rnd() * (L - 40), y: 5 + rnd() * (W - 20), w: 10 + rnd() * 25, h: 5 + rnd() * 10 });
  const st = { chassis: { shape: ['rect', 'rrect', 'circle'][k % 3], L, W, r: 3 + rnd() * 15, t: 2 + rnd() * 3 }, holes, slots };
  // on garde les ouvertures valides une à une, pour tester des plaques très percées
  const keepH = [], keepS = [];
  holes.forEach(h => { const t = { ...st, holes: keepH.concat([h]), slots: keepS }; if (!G.checkPlate(t).length) keepH.push(h); });
  slots.forEach(s => { const t = { ...st, holes: keepH, slots: keepS.concat([s]) }; if (!G.checkPlate(t).length) keepS.push(s); });
  res.push(check('aléatoire ' + (k + 1) + ' (' + st.chassis.shape + ', ' + keepH.length + ' perçages, ' + keepS.length + ' découpes)', { ...st, holes: keepH, slots: keepS }));
}
// contours libres : surfaces exactes connues, arcs vers l'intérieur et l'extérieur, contour croisé refusé
const P = l => l.map(([x, y, r, f], i) => ({ id: 'p' + i, x, y, r: r || 0, f: f || 0 })), lib = (l, h) => ({ chassis: { shape: 'libre', pts: P(l), L: 0, W: 0, t: 3 }, holes: h || [], slots: [] });
const cadre = st => { const o = G.outlinePoly(st.chassis); st.chassis.L = Math.max(...o.map(p => p[0])); st.chassis.W = Math.max(...o.map(p => p[1])); return st; };
const aire = (nom, st, want) => { const a = Math.abs(G.area(G.outlinePoly(st.chassis))), ok = Math.abs(a - want) < 0.002 * want; console.log(ok ? 'OK   ' : 'ÉCHEC', nom, a.toFixed(1), '/', want.toFixed(1)); res.push(ok ? 'ok' : 'echec'); };
const q = 50 * (1 - Math.SQRT1_2), k2 = 50 * Math.SQRT1_2, c4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [50 + a * k2, 50 + b * k2, 0, q]);
aire('libre : rectangle aux coins arrondis', lib([[0, 0, 10], [80, 0, 10], [80, 50, 10], [0, 50, 10]]), 4000 - (4 - Math.PI) * 100);
aire('libre : même contour tracé dans l\'autre sens', lib([[0, 50, 10], [80, 50, 10], [80, 0, 10], [0, 0, 10]]), 4000 - (4 - Math.PI) * 100);
aire('libre : disque en 4 arcs', lib(c4), Math.PI * 2500);
aire('libre : demi-cercle dehors, demi-cercle dedans', lib([[0, 0, 0, 0], [80, 0, 0, 20], [80, 40, 0, 0], [0, 40, 0, -20]]), 3200);
res.push(check('libre : en L, coins rentrants arrondis', cadre(lib([[0, 0, 8], [120, 0, 8], [120, 40, 8], [60, 40, 12], [60, 100, 8], [0, 100, 8]], [{ id: 1, x: 20, y: 20, d: 5 }, { id: 2, x: 30, y: 80, d: 10 }]))));
res.push(check('libre : disque', cadre(lib(c4, [{ id: 1, x: 50, y: 50, d: 20 }]))));
res.push(check('libre : avant bombé, flancs creusés', cadre(lib([[10, 20, 6], [140, 20, 0, 12], [140, 90, 0], [80, 90, 0, -15], [10, 90, 6]], [{ id: 1, x: 40, y: 40, d: 6 }]))));
res.push(check('libre : contour croisé (doit être refusé)', cadre(lib([[0, 0], [100, 80], [100, 0], [0, 80]]))));
for (let k = 0; k < 12; k++) { const N = 5 + (k % 6), l = []; for (let i = 0; i < N; i++) { const a = 2 * Math.PI * i / N, d = 45 + rnd() * 45; l.push([100 + d * Math.cos(a), 100 + d * Math.sin(a), k % 2 ? rnd() * 12 : 0, k % 3 ? (rnd() - 0.4) * 8 : 0]); } res.push(check('libre aléatoire ' + (k + 1), cadre(lib(l, [{ id: 1, x: 100, y: 100, d: 8 }])))); }
const n = res.filter(r => r !== 'echec').length;
console.log(n + '/' + res.length + ' cas conformes (dont ' + res.filter(r => r === 'refus').length + ' refusé(s) à juste titre)');
fs.writeFileSync('/tmp/chassis-test.stl', Buffer.from(G.stlBinary(G.plateTriangles({ chassis: { shape: 'rrect', L: 160, W: 120, r: 12, t: 3 }, holes: [{ id: 1, x: 20, y: 20, d: 3.2 }], slots: [{ id: 2, x: 60, y: 40, w: 30, h: 10 }] }))));
