// VAUBAN · visionneuse STL (WebGL, sans bibliothèque externe) : VueSTL.ouvrir(canvas, url) -> Promise<{zoom, tourner, recentrer, detruire}>
(function () {
'use strict';
const VS = 'attribute vec3 p,n;uniform mat4 m;uniform mat3 r;varying vec3 v;void main(){v=r*n;gl_Position=m*vec4(p,1.);}';
const FS = 'precision mediump float;varying vec3 v;uniform vec3 c;void main(){vec3 k=normalize(v);float d=.34+.56*max(dot(k,normalize(vec3(-.35,.6,.75))),0.)+.14*max(dot(k,normalize(vec3(.8,-.2,.4))),0.);gl_FragColor=vec4(c*d,1.);}';
function lireSTL(buf) {
  const dv = new DataView(buf), n = buf.byteLength >= 84 ? dv.getUint32(80, true) : 0;
  if (!n || buf.byteLength !== 84 + 50 * n) throw new Error('STL binaire attendu');
  const P = new Float32Array(n * 9), N = new Float32Array(n * 9), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) {
    const o = 84 + 50 * i, x = dv.getFloat32(o + 12 + 12 * j + 4 * k, true);
    P[9 * i + 3 * j + k] = x; N[9 * i + 3 * j + k] = dv.getFloat32(o + 4 * k, true); lo[k] = Math.min(lo[k], x); hi[k] = Math.max(hi[k], x);
  }
  const c = lo.map((v, k) => (v + hi[k]) / 2);
  for (let i = 0; i < P.length; i++) P[i] -= c[i % 3];
  return { P, N, n, rayon: Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2 };
}
async function ouvrir(cv, url) {
  const rep = await fetch(url); if (!rep.ok) throw new Error('Fichier introuvable');
  const M = lireSTL(await rep.arrayBuffer());
  const gl = cv.getContext('webgl', { antialias: true, alpha: true, preserveDrawingBuffer: true }); if (!gl) throw new Error('WebGL indisponible');
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  [['p', M.P], ['n', M.N]].forEach(([a, d]) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, a); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 0, 0); });
  const um = gl.getUniformLocation(pr, 'm'), ur = gl.getUniformLocation(pr, 'r'), uc = gl.getUniformLocation(pr, 'c');
  gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
  let az, el, z;
  const init = () => { az = -0.6; el = 0.55; z = 1; };
  function dessiner() {
    const d = Math.min(window.devicePixelRatio || 1, 2), W = Math.max(1, Math.round(cv.clientWidth * d)), H = Math.max(1, Math.round(cv.clientHeight * d));
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
    // lignes : droite, haut, vers l'observateur (z du modèle vers le haut)
    const r = [[ca, sa, 0], [-sa * se, ca * se, ce], [sa * ce, -ca * ce, se]];
    const e = z * 0.95 / M.rayon, sx = e * Math.min(1, H / W), sy = e * Math.min(1, W / H), sz = -0.45 / M.rayon;
    gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix3fv(ur, false, [0, 1, 2].flatMap(c => [r[0][c], r[1][c], r[2][c]]));
    gl.uniformMatrix4fv(um, false, [0, 1, 2].flatMap(c => [r[0][c] * sx, r[1][c] * sy, r[2][c] * sz, 0]).concat([0, 0, 0, 1]));
    gl.uniform3f(uc, 0.27, 0.6, 0.85); gl.drawArrays(gl.TRIANGLES, 0, M.n * 3);
  }
  const tourner = (dx, dy) => { az += dx; el = Math.max(-1.57, Math.min(1.57, el + dy)); dessiner(); };
  const zoom = f => { z = Math.max(0.5, Math.min(5, z * f)); dessiner(); };
  let g = null;
  cv.addEventListener('pointerdown', ev => { g = [ev.clientX, ev.clientY]; cv.setPointerCapture(ev.pointerId); });
  cv.addEventListener('pointermove', ev => { if (!g) return; tourner(-(ev.clientX - g[0]) * 0.01, (ev.clientY - g[1]) * 0.01); g = [ev.clientX, ev.clientY]; });
  ['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, () => { g = null; }));
  cv.addEventListener('wheel', ev => { ev.preventDefault(); zoom(ev.deltaY < 0 ? 1.12 : 1 / 1.12); }, { passive: false });
  cv.addEventListener('keydown', ev => { const k = { ArrowLeft: [0.15, 0], ArrowRight: [-0.15, 0], ArrowUp: [0, -0.15], ArrowDown: [0, 0.15] }[ev.key]; if (k) { ev.preventDefault(); tourner(k[0], k[1]); } else if (ev.key === '+') zoom(1.15); else if (ev.key === '-') zoom(1 / 1.15); });
  const ro = new ResizeObserver(dessiner); ro.observe(cv); init(); dessiner();
  return { zoom, tourner, recentrer: () => { init(); dessiner(); }, triangles: M.n, detruire: () => { ro.disconnect(); const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } };
}
window.VueSTL = { ouvrir };
})();
