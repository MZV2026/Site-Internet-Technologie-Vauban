// VAUBAN · VauMaker — roues en 3D, modélisées par nous d'après les images et les cotes des vendeurs (29/12/2026)
// repère d'une roue : [a, b, y], a et b dans le plan du disque (centre 0, 0), y le long de l'axe ; y = largeur : face visible sur la fiche
(function (global) {
  'use strict';
  const G = global.VBGeo, T2 = 2 * Math.PI, rad = d => d * Math.PI / 180, pol = (r, t) => [r * Math.cos(t), r * Math.sin(t)];
  const cercle = (r, n, c) => Array.from({ length: n || 48 }, (_, i) => { const p = pol(r, i * T2 / (n || 48)); return [p[0] + (c ? c[0] : 0), p[1] + (c ? c[1] : 0)]; });
  const quad = (a, b, c, d) => [[a, b, c], [a, c, d]];
  function prisme(ext, trous, y0, y1, c) { // contour percé, épaissi de y0 à y1
    const t = []; G.triangulate(ext, trous || []).forEach(f => { t.push(f.map(p => [p[0], p[1], y0]), f.map(p => [p[0], p[1], y1])); });
    [ext].concat(trous || []).forEach(l => l.forEach((p, i) => { const q = l[(i + 1) % l.length]; t.push(...quad([p[0], p[1], y0], [q[0], q[1], y0], [q[0], q[1], y1], [p[0], p[1], y1])); })); return { t, c };
  }
  function tour(pr, c, n) { // profil fermé [rayon, y] tourné autour de l'axe
    n = n || 60; const t = []; for (let i = 0; i < n; i++) pr.forEach((p, k) => { const q = pr[(k + 1) % pr.length], P = (m, j) => [...pol(m[0], j * T2 / n), m[1]]; t.push(...quad(P(p, i), P(p, i + 1), P(q, i + 1), P(q, i))); }); return { t, c };
  }
  const tube = (r0, r1, y0, y1, c, n) => tour([[r0, y0], [r1, y0], [r1, y1], [r0, y1]], c, n);
  function blocs(n, r0, r1, larg, y0, y1, c, o) { // n pavés sur le tour ; larg en mm ; o.dec : décalage (part de pas), o.biais : glissement en mm entre y0 et y1
    o = o || {}; const t = []; for (let i = 0; i < n; i++) { const m = (i + (o.dec || 0)) * T2 / n + (o.a || 0), P = (r, s, y, g) => [...pol(r, m + (s * larg / 2 + g) / r), y], g = o.biais || 0, A = [P(r0, -1, y0, 0), P(r0, 1, y0, 0), P(r1, 1, y0, 0), P(r1, -1, y0, 0)], B = [P(r0, -1, y1, g), P(r0, 1, y1, g), P(r1, 1, y1, g), P(r1, -1, y1, g)]; t.push(...quad(...A), ...quad(...B)); for (let k = 0; k < 4; k++) t.push(...quad(A[k], A[(k + 1) % 4], B[(k + 1) % 4], B[k])); } return { t, c };
  }
  function jour(ri, ro, a0, a1, wi, wo, r) { // ouverture entre deux rayons : axes des rayons a0 et a1, leur largeur près du moyeu et près de la jante, coins arrondis r
    const A = R => Math.asin(Math.min(0.95, (R === ri ? wi : wo) / 2 / R)), c = [pol(ri, a0 + A(ri)), pol(ro, a0 + A(ro)), pol(ro, a1 - A(ro)), pol(ri, a1 - A(ri))], out = [];
    const vers = (p, q, d) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(0.45, d / l); return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; };
    const dem = (a1 - a0) / 2 - A(ro), rr = Math.min(r / ro, dem * 0.8), ri2 = Math.min(r / ri, ((a1 - a0) / 2 - A(ri)) * 0.8);
    const coin = (p, u, v) => { for (let i = 0; i <= 5; i++) { const s = i / 5; out.push([0, 1].map(k => (1 - s) * (1 - s) * u[k] + 2 * s * (1 - s) * p[k] + s * s * v[k])); } };
    const arc = (R, t0, t1) => { for (let i = 1; i < 10; i++) out.push(pol(R, t0 + (t1 - t0) * i / 10)); };
    const o0 = a0 + A(ro) + rr, o1 = a1 - A(ro) - rr, i0 = a1 - A(ri) - ri2, i1 = a0 + A(ri) + ri2;
    coin(c[0], pol(ri, i1), vers(c[0], c[1], r)); coin(c[1], vers(c[1], c[0], r), pol(ro, o0)); arc(ro, o0, o1); coin(c[2], pol(ro, o1), vers(c[2], c[3], r)); coin(c[3], vers(c[3], c[2], r), pol(ri, i0)); arc(ri, i0, i1); return out;
  }
  function alesage(r, plat, fente, bout, a) { // trou en D (plat : distance du méplat au centre), avec une fente de largeur « fente » jusqu'au rayon « bout », du côté a
    const f = fente / 2, h = Math.sqrt(r * r - f * f), t0 = Math.atan2(h, f), t1 = Math.PI + Math.asin(plat / r), l = [[f, bout], [-f, bout]], d = Math.PI - t0;
    for (let i = 0; i <= 8; i++) l.push(pol(r, d + (t1 - d) * i / 8)); for (let i = 0; i <= 8; i++) l.push(pol(r, T2 - Math.asin(plat / r) + (t0 + Math.asin(plat / r)) * i / 8)); const c = Math.cos(a - Math.PI / 2), s = Math.sin(a - Math.PI / 2); return l.map(p => [p[0] * c - p[1] * s, p[0] * s + p[1] * c]);
  }
  const serie = (n, f) => Array.from({ length: n }, (_, i) => f(i * T2 / n, i)), NOIR = [56, 59, 64], GOMME = [70, 73, 79], BLANC = [264, 265, 264], CREME = [274, 265, 239] /* au-delà de 255 : l'éclairage assombrit toujours un peu */;
  const MODELES = {
    wheel28: () => [ // Solarbotics RW2 : tout noir, pneu lisse aux bords arrondis, moyeu creux en couronne
      tour([[8.5, 3.4], [11.6, 3.4], [12.6, 2.5], [13.4, 2.9], [14, 4], [14, 13], [13.4, 14.1], [12.6, 14.5], [11.6, 13.6], [8.5, 13.6]], NOIR, 72), tour([[6.9, 0.4], [7.3, 0], [8.2, 0], [8.7, 0.5], [8.7, 16.5], [8.2, 17], [7.3, 17], [6.9, 16.6]], [88, 91, 97], 72), prisme(cercle(7), [cercle(1.5, 20)], 6.5, 10.5, [62, 65, 70])],
    wheel32: () => [ // Pololu 1088 : trois grandes ouvertures, moyeu fendu en D, fine gomme noire
      tour([[14, 0.7], [15.6, 0.7], [16, 1.2], [16, 5.8], [15.6, 6.3], [14, 6.3]], NOIR, 72), tube(12.9, 14.1, 0.2, 6.8, BLANC, 72),
      prisme(cercle(13, 72), serie(3, a => jour(4.6, 11.6, a + rad(30), a + rad(150), 3.4, 2.4, 2.4)).concat([alesage(1.55, 1, 0.8, 3.9, rad(90))]), 0.9, 6.1, BLANC), prisme(cercle(3.6, 32), [alesage(1.55, 1, 0.8, 3.3, rad(90))], 6.1, 8.6, BLANC)],
    wheel42: () => [ // DFRobot FIT0085 : six rayons fins, douze taquets blancs, gros crampons en biais
      tour([[14.1, 0.6], [18.6, 0.6], [19.8, 2], [20.2, 6], [20.2, 13], [19.8, 17], [18.6, 18.4], [14.1, 18.4]], NOIR, 72), blocs(20, 19, 21, 3.5, 0.8, 8.6, GOMME, { biais: 2.2 }), blocs(20, 19, 21, 3.5, 18.2, 10.4, GOMME, { biais: 2.2, dec: 0.5 }),
      tube(12.3, 14.2, 1.2, 17.8, BLANC, 72), blocs(12, 10.5, 12.5, 2.7, 1.8, 17.2, BLANC, { a: rad(15) }), prisme(cercle(12.4, 72), serie(6, a => jour(3.7, 12.1, a, a + rad(60), 1.2, 1.2, 0.5)), 6, 13, [248, 249, 248]), prisme(cercle(3.6, 32), [alesage(1.55, 1, 0.8, 3.3, rad(90))], 3, 16, BLANC)],
    wheel43: () => [ // DFRobot FIT0494 : jante blanche à six bagues, trois grandes et trois petites ; bande à chevrons
      tour([[18, 0.3], [20, 0.3], [20.8, 1], [20.8, 8], [20, 8.7], [18, 8.7]], NOIR, 72), blocs(30, 20, 21.5, 2.7, 0.5, 4.3, GOMME, { biais: 2.4 }), blocs(30, 20, 21.5, 2.7, 8.5, 4.7, GOMME, { biais: 2.4 }),
      tube(16, 18.1, 0.6, 8.4, BLANC, 72), blocs(3, 15.8, 18.2, 3.6, 0.45, 8.75, NOIR, { a: rad(75) })].concat(serie(6, (a, i) => { const g = i % 2 === 0, c = pol(g ? 9.6 : 9.2, a); return prisme(cercle(g ? 3.1 : 2.2, 26, c), [cercle(g ? 1.8 : 1.2, 20, c)], 0.8, 8.2, BLANC); }),
      serie(6, (a, i) => blocs(1, 2.2, i % 2 ? 7.2 : 6.6, 1.3, 1.6, 7.2, [252, 253, 252], { a })), serie(6, (a, i) => blocs(1, i % 2 ? 11.2 : 12.5, 16.2, 1.3, 1.6, 7.2, [252, 253, 252], { a })), [prisme(cercle(2.9, 32), [alesage(1.55, 1, 0.8, 2.65, rad(270))], 0.6, 8.4, BLANC)]),
    wheel80: () => [ // WH80 : jante crème à cinq larges rayons, pneu à pavés
      tour([[31.6, 1.5], [37.6, 1.5], [39, 2.8], [39, 17.2], [37.6, 18.5], [31.6, 18.5]], NOIR, 90), blocs(44, 38.3, 40, 3.3, 1.7, 7, GOMME), blocs(44, 38.3, 40, 3.3, 7.4, 12.6, GOMME, { dec: 0.5 }), blocs(44, 38.3, 40, 3.3, 13, 18.3, GOMME),
      tour([[28.2, 4], [30, 2], [31.8, 2], [31.8, 18], [30, 18], [28.2, 16]], CREME, 90), prisme(cercle(28.6, 90), serie(5, a => jour(12.6, 28, a + rad(18), a + rad(90), 9.6, 15, 2.2)).concat([cercle(1.5, 20)]), 6, 14.5, CREME),
      tour([[4, 14.4], [10.4, 14.4], [9.4, 16.6], [4.4, 16.6]], CREME, 48), tour([[2.6, 0], [6, 0], [6, 6.2], [2.6, 6.2]], CREME, 48)].concat(serie(5, a => blocs(1, 11, 26, 3.4, 14.4, 15.4, [256, 246, 219], { a: a + rad(90) })))
  };
  const pret = {}; global.VM_ROUES = { outils: { prisme, tour, cercle }, a: k => Object.hasOwn(MODELES, k), de: k => pret[k] || (pret[k] = MODELES[k]()) };
})(window);
