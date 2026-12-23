// VAUBAN · VauMaker — solides par tranches : un volume dont la section ne change qu'à des hauteurs données.
// Le plan est découpé en trapèzes par toutes les arêtes des contours ; chaque trapèze est plein ou vide dans chaque tranche.
// Seules les faces entre plein et vide sont écrites, avec des sommets communs : le maillage est fermé.
(function (global) {
  'use strict';
  const A = v => Math.round(v * 1000) / 1000;
  // contours : [[x, y]…] ; hauteurs : z croissants ; plein(x, y) -> [booléen par tranche]
  function parTranches(contours, hauteurs, plein) {
    const E = [], X = new Set(), zs = [...new Set(hauteurs.map(A))].sort((a, b) => a - b), nz = zs.length - 1;
    contours.forEach(P => P.forEach((p, i) => { const q = P[(i + 1) % P.length], a = [A(p[0]), A(p[1])], b = [A(q[0]), A(q[1])]; X.add(a[0]); if (a[0] !== b[0]) E.push(a[0] < b[0] ? [a, b] : [b, a]); }));
    const y = (e, x) => (x <= e[0][0] ? e[0][1] : x >= e[1][0] ? e[1][1] : A(e[0][1] + (e[1][1] - e[0][1]) * (x - e[0][0]) / (e[1][0] - e[0][0])));
    for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) { // croisements
      const e = E[i], f = E[j], g = Math.max(e[0][0], f[0][0]), d = Math.min(e[1][0], f[1][0]); if (d <= g) continue;
      const u = y(e, g) - y(f, g), v = y(e, d) - y(f, d); if (u * v < 0) X.add(A(g + (d - g) * u / (u - v)));
    }
    const xs = [...X].sort((a, b) => a - b), bandes = [];
    for (let i = 0; i + 1 < xs.length; i++) {
      const g = xs[i], d = xs[i + 1], m = (g + d) / 2, l = new Map();
      E.forEach(e => { if (e[0][0] <= g && e[1][0] >= d) { const a = y(e, g), b = y(e, d); l.set(a + '|' + b, [a, b]); } });
      const t = [...l.values()].sort((p, q) => (p[0] + p[1]) - (q[0] + q[1]) || p[0] - q[0]).map(v => v.slice()), c = [];
      for (let k = 1; k < t.length; k++) { t[k][0] = Math.max(t[k][0], t[k - 1][0]); t[k][1] = Math.max(t[k][1], t[k - 1][1]); } // arrondi au millième : les arêtes gardent leur ordre
      for (let k = 0; k + 1 < t.length; k++) c.push({ b: t[k], h: t[k + 1], s: plein(m, (t[k][0] + t[k][1] + t[k + 1][0] + t[k + 1][1]) / 4) });
      bandes.push(c);
    }
    const lignes = xs.map((x, i) => { const s = new Set(); if (i) bandes[i - 1].forEach(c => { s.add(c.b[1]); s.add(c.h[1]); }); if (i < bandes.length) bandes[i].forEach(c => { s.add(c.b[0]); s.add(c.h[0]); }); return [...s].sort((a, b) => a - b); });
    const T = [], vide = new Array(nz).fill(false), quad = (p, q, k, sens) => { const a = [...p, zs[k]], b = [...q, zs[k]], c = [...q, zs[k + 1]], d = [...p, zs[k + 1]]; if (sens) T.push([a, b, c], [a, c, d]); else T.push([a, c, b], [a, d, c]); };
    bandes.forEach((cs, i) => {
      const g = xs[i], d = xs[i + 1];
      cs.forEach((c, n) => {
        const G = lignes[i].filter(v => v >= c.b[0] && v <= c.h[0]), D = lignes[i + 1].filter(v => v >= c.b[1] && v <= c.h[1]), tri = [];
        for (let a = 0, b = 0; a + 1 < G.length || b + 1 < D.length;) { // fermeture éclair entre les deux côtés verticaux
          if (b + 1 >= D.length || (a + 1 < G.length && (G[a + 1] - G[0]) * (D[D.length - 1] - D[0] || 1) <= (D[b + 1] - D[0]) * (G[G.length - 1] - G[0] || 1))) { tri.push([[g, G[a]], [d, D[b]], [g, G[a + 1]]]); a++; } else { tri.push([[g, G[a]], [d, D[b]], [d, D[b + 1]]]); b++; }
        }
        for (let k = 0; k <= nz; k++) { const sous = k > 0 && c.s[k - 1], sur = k < nz && c.s[k]; if (sous === sur) continue; tri.forEach(t => { const q = t.map(p => [...p, zs[k]]); T.push(sous ? q : [q[0], q[2], q[1]]); }); }
        const av = n ? cs[n - 1].s : vide; for (let k = 0; k < nz; k++) if (av[k] !== c.s[k]) quad([g, c.b[0]], [d, c.b[1]], k, c.s[k]);
        if (n === cs.length - 1) for (let k = 0; k < nz; k++) if (c.s[k]) quad([g, c.h[0]], [d, c.h[1]], k, false);
      });
    });
    lignes.forEach((l, i) => { for (let n = 0; n + 1 < l.length; n++) {
      const m = (l[n] + l[n + 1]) / 2, ga = i ? (bandes[i - 1].find(c => c.b[1] <= m && c.h[1] >= m) || { s: vide }).s : vide, dr = i < bandes.length ? (bandes[i].find(c => c.b[0] <= m && c.h[0] >= m) || { s: vide }).s : vide;
      for (let k = 0; k < nz; k++) if (ga[k] !== dr[k]) quad([xs[i], l[n]], [xs[i], l[n + 1]], k, ga[k]);
    } });
    return T;
  }
  // contour décalé vers l'intérieur de e ; les points trop proches du bord (petits arrondis) sont retirés
  function retrait(P, e, aire, distance) {
    P = P.filter((p, i) => { const q = P[(i + 1) % P.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-3; });
    const s = aire(P) > 0 ? 1 : -1, n = P.length, o = [];
    P.forEach((p, i) => {
      const a = P[(i + n - 1) % n], b = P[(i + 1) % n], u = [p[0] - a[0], p[1] - a[1]], v = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(...u), lv = Math.hypot(...v), nu = [-u[1] / lu * s, u[0] / lu * s], nv = [-v[1] / lv * s, v[0] / lv * s], d = 1 + nu[0] * nv[0] + nu[1] * nv[1];
      if (d < 0.05) return; const q = [p[0] + (nu[0] + nv[0]) * e / d, p[1] + (nu[1] + nv[1]) * e / d]; if (distance(q[0], q[1], P) > e - 0.03) o.push(q);
    });
    return o;
  }
  global.VMCoque = { parTranches, retrait };
})(typeof window === 'undefined' ? globalThis : window);
