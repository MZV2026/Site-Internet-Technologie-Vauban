// VAUBAN · VauMaker — petit moteur de rendu 3D (tampon de profondeur, sans bibliothèque)
// repère : x vers la droite, y vers le fond, z vers le haut (mm) ; solide = { t: [[p, p, p]…], c: [r, v, b] } ou { t, uv, tex: { d, w, h } }
(function (global) {
  'use strict';
  function rendre(cv, solides, cam) {
    const W = cv.width, H = cv.height, ctx = cv.getContext('2d'), im = ctx.createImageData(W, H), px = im.data, zb = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) { px[4 * i] = 251; px[4 * i + 1] = 249; px[4 * i + 2] = 246; px[4 * i + 3] = 255; }
    let mi = [1e9, 1e9, 1e9], ma = [-1e9, -1e9, -1e9]; solides.forEach(s => !s.sol && s.t.forEach(f => f.forEach(p => { for (let k = 0; k < 3; k++) { mi[k] = Math.min(mi[k], p[k]); ma[k] = Math.max(ma[k], p[k]); } })));
    if (ma[0] < mi[0]) { ctx.putImageData(im, 0, 0); return; }
    const C = [0, 1, 2].map(k => (mi[k] + ma[k]) / 2), R = Math.hypot(ma[0] - mi[0], ma[1] - mi[1], ma[2] - mi[2]) / 2, D = R * 5;
    const cy = Math.cos(cam.lacet), sy = Math.sin(cam.lacet), cp = Math.cos(cam.site), sp = Math.sin(cam.site);
    const vue = p => { const x = p[0] - C[0], y = p[1] - C[1], z = p[2] - C[2], a = x * cy + y * sy, b = -x * sy + y * cy; return [a, z * cp + b * sp, D + b * cp - z * sp]; }; // droite, haut, profondeur
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; solides.forEach(s => !s.sol && s.t.forEach(f => f.forEach(p => { const v = vue(p), a = v[0] / v[2], b = v[1] / v[2]; x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); })));
    const e = Math.min(W * 0.9 / (x1 - x0), H * 0.88 / (y1 - y0)) * (cam.zoom || 1), ox = W / 2 - e * (x0 + x1) / 2, oy = H / 2 + e * (y0 + y1) / 2;
    const ecran = p => { const v = vue(p), w = 1 / v[2]; return [ox + e * v[0] * w, oy - e * v[1] * w, w]; };
    function tri(a, b, c, col, uv, tex, k, trame) {
      const A = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (Math.abs(A) < 1e-6) return;
      const X0 = Math.max(0, Math.ceil(Math.min(a[0], b[0], c[0]))), X1 = Math.min(W - 1, Math.floor(Math.max(a[0], b[0], c[0]))), Y0 = Math.max(0, Math.ceil(Math.min(a[1], b[1], c[1]))), Y1 = Math.min(H - 1, Math.floor(Math.max(a[1], b[1], c[1])));
      for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) {
        const l1 = ((x - a[0]) * (c[1] - a[1]) - (y - a[1]) * (c[0] - a[0])) / A, l2 = ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) / A, l0 = 1 - l1 - l2; if (l0 < -1e-6 || l1 < -1e-6 || l2 < -1e-6) continue;
        const w = l0 * a[2] + l1 * b[2] + l2 * c[2], i = y * W + x; if (w <= zb[i] || (trame && (x + y) % 2)) continue; let r = col[0], g = col[1], bl = col[2];
        if (tex) { const u = (l0 * uv[0][0] * a[2] + l1 * uv[1][0] * b[2] + l2 * uv[2][0] * c[2]) / w, v = (l0 * uv[0][1] * a[2] + l1 * uv[1][1] * b[2] + l2 * uv[2][1] * c[2]) / w, j = 4 * (Math.min(tex.h - 1, Math.max(0, Math.floor(v * tex.h))) * tex.w + Math.min(tex.w - 1, Math.max(0, Math.floor(u * tex.w)))); if (tex.d[j + 3] < 128) continue; r = tex.d[j]; g = tex.d[j + 1]; bl = tex.d[j + 2]; }
        zb[i] = w; px[4 * i] = r * k; px[4 * i + 1] = g * k; px[4 * i + 2] = bl * k;
      }
    }
    // ombre portée sur le sol, puis les solides
    if (cam.site > 0) solides.forEach(s => !s.trame && !s.sol && s.t.forEach(f => { const q = f.map(p => ecran([p[0] + p[2] * 0.35, p[1] + p[2] * 0.25, 0])).map(p => [p[0], p[1], p[2] * 1e-3]); tri(q[0], q[1], q[2], [224, 217, 208], null, null, 1); }));
    const L = [-0.42, -0.5, 0.76], oeil = [C[0] + D * sy * cp, C[1] - D * cy * cp, C[2] + D * sp];
    solides.forEach(s => s.t.forEach((f, i) => {
      const u = [0, 1, 2].map(k => f[1][k] - f[0][k]), v = [0, 1, 2].map(k => f[2][k] - f[0][k]); let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = n.map(x => x / l);
      if (n[0] * (oeil[0] - f[0][0]) + n[1] * (oeil[1] - f[0][1]) + n[2] * (oeil[2] - f[0][2]) < 0) n = n.map(x => -x);
      const q = f.map(ecran); tri(q[0], q[1], q[2], s.c, s.uv && s.uv[i], s.tex, 0.62 + 0.38 * Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]), s.trame);
    }));
    ctx.putImageData(im, 0, 0);
  }
  global.VM3D = { rendre };
})(window);
