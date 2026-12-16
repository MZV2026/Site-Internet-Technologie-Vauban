// VAUBAN · Maquette Designer — géométrie du châssis (unités : mm)
// Contour et perçages sous forme de polygones, vérifications, triangulation (méthode des oreilles avec ponts vers les trous),
// exports STL binaire (plaque extrudée) et SVG (découpe laser).
(function (global) {
  'use strict';

  // ---------- polygones de base ----------
  function rectPoly(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
  function roundRectPoly(x, y, w, h, r, seg) {
    r = Math.max(0, Math.min(r, w / 2 - 0.01, h / 2 - 0.01));
    if (r < 0.05) return rectPoly(x, y, w, h);
    seg = seg || 10;
    const pts = [], corners = [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]];
    corners.forEach(([cx, cy, a0]) => {
      for (let i = 0; i <= seg; i++) { const a = (a0 + 90 * i / seg) * Math.PI / 180; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    });
    return pts;
  }
  function circlePoly(cx, cy, r, seg) {
    seg = seg || Math.max(24, Math.min(96, Math.round(r * 4)));
    const pts = [];
    for (let i = 0; i < seg; i++) { const a = 2 * Math.PI * i / seg; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    return pts;
  }
  function area(p) { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }

  // contour libre : points { x, y, r, f } ; r = arrondi du coin (entre deux côtés droits), f = flèche du côté suivant (0 = droit, positif = bombé vers l'extérieur)
  function cote(pts, i) { // côté i : extrémités, milieu, normale vers l'extérieur, flèche limitée au demi-cercle
    const a = pts[i], b = pts[(i + 1) % pts.length], c = Math.hypot(b.x - a.x, b.y - a.y) || 1e-9, s = area(pts.map(p => [p.x, p.y])) >= 0 ? 1 : -1;
    const u = [(b.x - a.x) / c, (b.y - a.y) / c], n = [u[1] * s, -u[0] * s], f = Math.max(-c / 2, Math.min(c / 2, a.f || 0));
    return { a, b, c, u, n, f, m: [(a.x + b.x) / 2, (a.y + b.y) / 2] };
  }
  function librePoly(pts) {
    const out = [], N = pts.length, seg = (R, ang) => Math.max(2, Math.ceil(Math.abs(ang) / Math.max(0.05, 2 * Math.acos(Math.max(-1, 1 - 0.04 / Math.max(R, 0.1))))));
    for (let i = 0; i < N; i++) {
      const a = cote(pts, (i + N - 1) % N), b = cote(pts, i), p = pts[i];
      const cos = -(a.u[0] * b.u[0] + a.u[1] * b.u[1]), th = Math.acos(Math.max(-1, Math.min(1, cos))); // angle entre les deux côtés
      if (p.r > 0.05 && Math.abs(a.f) < 0.05 && Math.abs(b.f) < 0.05 && th > 0.05 && th < Math.PI - 0.02) {
        const t = Math.min(p.r / Math.tan(th / 2), a.c / 2 - 0.005, b.c / 2 - 0.005), R = t * Math.tan(th / 2);
        const bis = [b.u[0] - a.u[0], b.u[1] - a.u[1]], l = Math.hypot(bis[0], bis[1]), d = R / Math.sin(th / 2), C = [p.x + bis[0] / l * d, p.y + bis[1] / l * d];
        const p0 = [p.x - a.u[0] * t, p.y - a.u[1] * t], p1 = [p.x + b.u[0] * t, p.y + b.u[1] * t], g0 = Math.atan2(p0[1] - C[1], p0[0] - C[0]); let g = Math.atan2(p1[1] - C[1], p1[0] - C[0]) - g0;
        while (g > Math.PI) g -= 2 * Math.PI; while (g < -Math.PI) g += 2 * Math.PI;
        const n = seg(R, g); for (let k = 0; k <= n; k++) out.push([C[0] + R * Math.cos(g0 + g * k / n), C[1] + R * Math.sin(g0 + g * k / n)]);
      } else out.push([p.x, p.y]);
      if (Math.abs(b.f) >= 0.05) { // côté bombé : arc de cercle
        const F = Math.abs(b.f), sg = Math.sign(b.f), R = (b.c * b.c / 4 + F * F) / (2 * F), w = 4 * Math.atan(2 * F / b.c), n = seg(R, w), C = [b.m[0] + b.n[0] * sg * (F - R), b.m[1] + b.n[1] * sg * (F - R)];
        for (let k = 1; k < n; k++) { const q = -w / 2 + w * k / n; out.push([C[0] + R * (Math.sin(q) * b.u[0] + Math.cos(q) * b.n[0] * sg), C[1] + R * (Math.sin(q) * b.u[1] + Math.cos(q) * b.n[1] * sg)]); }
      }
    }
    return out;
  }
  function seCroise(P) { // deux côtés non voisins se coupent-ils ?
    const o = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), N = P.length;
    for (let i = 0; i < N; i++) for (let j = i + 2; j < N; j++) { if (i === 0 && j === N - 1) continue; const a = P[i], b = P[i + 1], c = P[j], d = P[(j + 1) % N];
      if (Math.max(a[0], b[0]) < Math.min(c[0], d[0]) || Math.max(c[0], d[0]) < Math.min(a[0], b[0]) || Math.max(a[1], b[1]) < Math.min(c[1], d[1]) || Math.max(c[1], d[1]) < Math.min(a[1], b[1])) continue;
      if (o(a, b, c) * o(a, b, d) <= 0 && o(c, d, a) * o(c, d, b) <= 0) return true; }
    return false;
  }
  // centre de gravité d'un contour
  function centroide(P) { let A = 0, X = 0, Y = 0; P.forEach((a, i) => { const b = P[(i + 1) % P.length], k = a[0] * b[1] - b[0] * a[1]; A += k; X += (a[0] + b[0]) * k; Y += (a[1] + b[1]) * k; }); return [X / (3 * A), Y / (3 * A)]; }

  // contour du châssis (repère : origine en haut à gauche, y vers le bas)
  function outlinePoly(c) {
    if (c.shape === 'circle') return circlePoly(c.L / 2, c.L / 2, c.L / 2, 128);
    if (c.shape === 'libre') return librePoly(c.pts);
    if (c.shape === 'rrect') return roundRectPoly(0, 0, c.L, c.W, c.r, 12);
    return rectPoly(0, 0, c.L, c.W);
  }
  function holePolys(state) {
    const out = [];
    state.holes.forEach(h => out.push({ id: h.id, kind: 'perçage', poly: circlePoly(h.x, h.y, h.d / 2) }));
    state.slots.forEach(s => out.push({ id: s.id, kind: 'découpe', poly: roundRectPoly(s.x, s.y, s.w, s.h, Math.min(s.r === undefined ? 1.5 : s.r, s.w / 2, s.h / 2), 4) }));
    (state.fixHoles || []).forEach(f => out.push({ id: f.id, kind: 'fixation', poly: circlePoly(f.x, f.y, f.d / 2) }));
    return out;
  }

  // ---------- tests géométriques ----------
  function pointInPoly(pt, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if (((yi > pt[1]) !== (yj > pt[1])) && (pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi)) inside = !inside;
    }
    return inside;
  }
  function segDist(p, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy;
    let t = L ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L : 0; t = Math.max(0, Math.min(1, t));
    return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
  }
  function polyDist(P, Q) { // distance mini entre deux contours (0 s'ils se coupent)
    let d = Infinity;
    for (const p of P) for (let i = 0; i < Q.length; i++) d = Math.min(d, segDist(p, Q[i], Q[(i + 1) % Q.length]));
    for (const q of Q) for (let i = 0; i < P.length; i++) d = Math.min(d, segDist(q, P[i], P[(i + 1) % P.length]));
    return d;
  }
  // problèmes qui empêchent de fabriquer la plaque (marge mini entre deux bords : 1 mm)
  function checkPlate(state, margin) {
    margin = margin === undefined ? 1 : margin;
    const outer = outlinePoly(state.chassis), hs = holePolys(state), pb = [];
    if (state.chassis.shape === 'libre' && (Math.abs(area(outer)) < 100 || seCroise(outer))) return [{ id: 'chassis', msg: 'Le contour du châssis se croise ou est trop petit : déplace un point.' }];
    hs.forEach(h => {
      const inside = h.poly.every(p => pointInPoly(p, outer));
      const un = h.kind === 'découpe' ? 'Une découpe' : h.kind === 'fixation' ? 'Un trou de fixation' : 'Un perçage';
      if (!inside) pb.push({ id: h.id, msg: un + ' dépasse du châssis.' });
      else if (polyDist(h.poly, outer) < margin) pb.push({ id: h.id, msg: un + ' est à moins de ' + margin + ' mm du bord du châssis.' });
    });
    for (let i = 0; i < hs.length; i++) for (let j = i + 1; j < hs.length; j++) {
      const A = hs[i].poly, B = hs[j].poly;
      if (A.some(p => pointInPoly(p, B)) || B.some(p => pointInPoly(p, A)) || polyDist(A, B) < margin)
        pb.push({ id: hs[j].id, msg: 'Deux ouvertures (' + hs[i].kind + ', ' + hs[j].kind + ') se touchent ou sont à moins de ' + margin + ' mm.' });
    }
    return pb;
  }

  // ---------- triangulation par bandes verticales ----------
  // Le dessus de la plaque est découpé en bandes entre deux abscisses de sommets consécutives ; dans chaque bande,
  // les arêtes qui la traversent sont triées et prises deux par deux (bord bas / bord haut de la matière).
  // Chaque morceau (trapèze) est triangulé avec tous les sommets posés sur ses côtés verticaux :
  // le maillage est fermé (pas de sommet isolé au milieu d'une arête), quelle que soit la disposition des trous.
  const snap = v => Math.round(v * 1e6) / 1e6;
  function edgeY(e, x) { if (x === e.a[0]) return e.a[1]; if (x === e.b[0]) return e.b[1]; return snap(e.a[1] + (x - e.a[0]) * (e.b[1] - e.a[1]) / (e.b[0] - e.a[0])); }
  function slabMesh(loops) {
    loops = loops.map(l => l.map(p => [snap(p[0]), snap(p[1])]).filter((p, i, a) => { const q = a[(i + 1) % a.length]; return p[0] !== q[0] || p[1] !== q[1]; }));
    const xs = [...new Set(loops.flat().map(p => p[0]))].sort((a, b) => a - b);
    const edges = []; loops.forEach(l => l.forEach((a, i) => { const b = l[(i + 1) % l.length]; edges.push({ a, b, x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]) }); }));
    const onLine = new Map(); loops.flat().forEach(p => { if (!onLine.has(p[0])) onLine.set(p[0], new Set()); onLine.get(p[0]).add(p[1]); });
    const side = (x, y0, y1) => { const ys = [...(onLine.get(x) || [])].filter(y => y > y0 && y < y1); return [y0].concat(ys.sort((a, b) => a - b), y1 > y0 ? [y1] : []); };
    const top = [];
    for (let k = 0; k < xs.length - 1; k++) {
      const xa = xs[k], xb = xs[k + 1], xm = (xa + xb) / 2;
      const act = edges.filter(e => e.x0 <= xa && e.x1 >= xb && e.x0 !== e.x1).map(e => ({ e, ym: e.a[1] + (xm - e.a[0]) * (e.b[1] - e.a[1]) / (e.b[0] - e.a[0]) })).sort((p, q) => p.ym - q.ym);
      for (let i = 0; i + 1 < act.length; i += 2) {
        const lo = act[i].e, hi = act[i + 1].e;
        const L = side(xa, edgeY(lo, xa), edgeY(hi, xa)).map(y => [xa, y]), R = side(xb, edgeY(lo, xb), edgeY(hi, xb)).map(y => [xb, y]);
        let a = 0, b = 0;
        while (a < L.length - 1 || b < R.length - 1) {
          if (b === R.length - 1 || (a < L.length - 1 && L[a + 1][1] <= R[b + 1][1])) { top.push([L[a], R[b], L[a + 1]]); a++; }
          else { top.push([L[a], R[b], R[b + 1]]); b++; }
        }
      }
    }
    // arêtes du contour coupées aux mêmes abscisses que les bandes (pour les parois)
    const walls = loops.map(l => { const out = []; l.forEach((a, i) => { const b = l[(i + 1) % l.length], e = { a, b }; out.push(a);
      if (a[0] !== b[0]) { const mid = xs.filter(x => x > Math.min(a[0], b[0]) && x < Math.max(a[0], b[0])); (a[0] < b[0] ? mid : mid.reverse()).forEach(x => out.push([x, edgeY(e, x)])); }
      else { const ys = [...(onLine.get(a[0]) || [])].filter(y => y > Math.min(a[1], b[1]) && y < Math.max(a[1], b[1])).sort((p, q) => p - q); (a[1] < b[1] ? ys : ys.reverse()).forEach(y => out.push([a[0], y])); } }); return out; });
    // dessus orienté dans le sens direct (normale vers le haut)
    top.forEach(t => { if (cross(t[0], t[1], t[2]) < 0) { const x = t[1]; t[1] = t[2]; t[2] = x; } });
    return { top: top.filter(t => Math.abs(cross(t[0], t[1], t[2])) > 1e-12), walls };
  }
  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  function triangulate(outer, holes) { return slabMesh([outer].concat(holes)).top; }

  // ---------- plaque extrudée ----------
  // y est retourné (y_STL = hauteur - y) pour que la vue de dessus du fichier corresponde à l'écran
  function plateTriangles(state) {
    const c = state.chassis, H = c.shape === 'circle' ? c.L : c.W, t = c.t;
    const flip = p => [p[0], H - p[1]];
    let outer = outlinePoly(c).map(flip);
    let holes = holePolys(state).map(h => h.poly.map(flip));
    if (area(outer) < 0) outer.reverse();
    holes = holes.map(h => (area(h) > 0 ? h.reverse() : h));
    const m = slabMesh([outer].concat(holes)), tris = [];
    m.top.forEach(([a, b, cc]) => {
      tris.push([[a[0], a[1], t], [b[0], b[1], t], [cc[0], cc[1], t]]);
      tris.push([[a[0], a[1], 0], [cc[0], cc[1], 0], [b[0], b[1], 0]]);
    });
    m.walls.forEach(loop => {
      for (let i = 0; i < loop.length; i++) {
        const a = loop[i], b = loop[(i + 1) % loop.length];
        const a0 = [a[0], a[1], 0], b0 = [b[0], b[1], 0], b1 = [b[0], b[1], t], a1 = [a[0], a[1], t];
        tris.push([a0, b0, b1], [a0, b1, a1]);
      }
    });
    return tris;
  }
  function stlBinary(tris, name) {
    const buf = new ArrayBuffer(84 + tris.length * 50), dv = new DataView(buf);
    const head = ('VAUBAN Maquette Designer ' + (name || 'chassis')).slice(0, 79);
    for (let i = 0; i < head.length; i++) dv.setUint8(i, head.charCodeAt(i) & 127);
    dv.setUint32(80, tris.length, true);
    let o = 84;
    tris.forEach(([a, b, c]) => {
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const l = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map(x => x / l);
      [n, a, b, c].forEach(p => { dv.setFloat32(o, p[0], true); dv.setFloat32(o + 4, p[1], true); dv.setFloat32(o + 8, p[2], true); o += 12; });
      dv.setUint16(o, 0, true); o += 2;
    });
    return buf;
  }
  function plateArea(state) {
    return Math.abs(area(outlinePoly(state.chassis))) - holePolys(state).reduce((s, h) => s + Math.abs(area(h.poly)), 0);
  }

  // ---------- SVG de découpe ----------
  function pathOf(poly) { return 'M' + poly.map(p => p[0].toFixed(3) + ' ' + p[1].toFixed(3)).join('L') + 'Z'; }
  function cutSVG(state, engrave) {
    const c = state.chassis, W = c.L, H = c.shape === 'circle' ? c.L : c.W;
    let s = '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="' + W + 'mm" height="' + H + 'mm" viewBox="0 0 ' + W + ' ' + H + '">\n';
    s += '<!-- VAUBAN Maquette Designer : rouge = découpe, bleu = gravure (emplacements des composants). Unités : mm, échelle 1. -->\n';
    s += '<g id="decoupe" fill="none" stroke="#ff0000" stroke-width="0.1">\n';
    if (c.shape === 'circle') s += '<circle cx="' + W / 2 + '" cy="' + W / 2 + '" r="' + W / 2 + '"/>\n';
    else if (c.shape === 'libre') s += '<path d="' + pathOf(outlinePoly(c)) + '"/>\n';
    else if (c.shape === 'rrect' && c.r > 0.05) s += '<rect x="0" y="0" width="' + c.L + '" height="' + c.W + '" rx="' + Math.min(c.r, c.L / 2, c.W / 2) + '"/>\n';
    else s += '<rect x="0" y="0" width="' + c.L + '" height="' + c.W + '"/>\n';
    state.holes.forEach(h => { s += '<circle cx="' + h.x + '" cy="' + h.y + '" r="' + h.d / 2 + '"/>\n'; });
    (state.fixHoles || []).forEach(h => { s += '<circle cx="' + h.x.toFixed(2) + '" cy="' + h.y.toFixed(2) + '" r="' + h.d / 2 + '"/>\n'; });
    state.slots.forEach(t => { s += '<rect x="' + t.x + '" y="' + t.y + '" width="' + t.w + '" height="' + t.h + '" rx="' + Math.min(t.r === undefined ? 1.5 : t.r, t.w / 2, t.h / 2) + '"/>\n'; });
    s += '</g>\n';
    if (engrave && engrave.length) {
      s += '<g id="gravure" fill="none" stroke="#0000ff" stroke-width="0.1">\n';
      engrave.forEach(r => { s += '<rect x="' + r.x.toFixed(2) + '" y="' + r.y.toFixed(2) + '" width="' + r.w.toFixed(2) + '" height="' + r.h.toFixed(2) + '"/>\n'; });
      s += '</g>\n';
    }
    return s + '</svg>\n';
  }

  global.VBGeo = { rectPoly, roundRectPoly, circlePoly, area, cote, librePoly, seCroise, centroide, outlinePoly, holePolys, pointInPoly, polyDist, checkPlate, triangulate, plateTriangles, stlBinary, plateArea, cutSVG, pathOf };
})(typeof window !== 'undefined' ? window : globalThis);
