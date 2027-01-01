// VAUBAN · VauMaker — éditeur du châssis (unités : mm, 1 unité SVG = 1 mm)
(function () {
'use strict';
const $ = id => document.getElementById(id);
const G = window.VBGeo;
const NS = 'http://www.w3.org/2000/svg';
const fmt = v => String(Math.round(v * 10) / 10).replace('.', ',');

// ---------- composants hors Grove (dimensions vue de dessus) ----------
// gabarits : chaque roue est centrée sur l'axe de son motoréducteur (axe à 11,3 mm du bout du réducteur)
const unoSVG = () => unoBas() + groveSVG();
const unoBas = () => '<rect x="-6.2" y="9" width="16" height="12" rx="0.6" fill="#c7ccd1" stroke="#80868c" stroke-width="0.3"/>' +
    '<rect x="-1.8" y="40.5" width="13.5" height="9" rx="0.8" fill="#2b2b2b"/>' +
    '<path d="M0 0H64.5L66 1.5V10.2L68.6 12.7V48.3L66 50.8V53.3H0Z" fill="#00878f" stroke="#005c63" stroke-width="0.4"/>';
function groveSVG() { // shield Grove, avec les trous de la carte
  let g = '<rect x="3" y="2" width="62.5" height="49.3" rx="1.2" fill="#1d1f22" opacity="0.92"/>';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) g += '<rect x="' + (22 + c * 10.5) + '" y="' + (10 + r * 12) + '" width="5.3" height="8" rx="0.4" fill="#f3efe6"/>';
  for (let r = 0; r < 4; r++) g += '<rect x="5.5" y="' + (6 + r * 11) + '" width="8" height="5.3" rx="0.4" fill="#f3efe6"/>';
  g += '<text x="38" y="48.6" font-size="2.6" fill="#cfd8dc" text-anchor="middle">Arduino Uno + Grove Base Shield</text>';
  [[13.97, 50.8], [15.24, 2.54], [66.04, 45.72], [66.04, 17.78]].forEach(([x, y]) => { g += '<circle cx="' + x + '" cy="' + y + '" r="1.9" fill="#fff" stroke="#9aa3a8" stroke-width="0.3"/>'; });
  return g;
}
// moteur TT couché, vu de dessus, d'après le plan coté de l'enseignant : 70 mm hors tout (languette 4,8 mm, réducteur 37 mm), épaisseur 18,6 mm, hauteur 22,44 mm, axe double de 36,6 mm
// x = 0 au bout de la languette ; axe à 16,1 mm, trous de fixation traversants à 38,7 mm ; patte en T contre la face intérieure (y de 18,6 à 23,6)
function ttSVG(mir) {
  let g = '<rect x="25.7" y="18.6" width="26" height="5" fill="#8fbfe3" stroke="#1b5688" stroke-width="0.3" stroke-dasharray="1.2 0.8"/><rect x="32.7" y="18.6" width="12" height="5" fill="#2f7fc1" stroke="#1b5688" stroke-width="0.35"/>';
  g += [-8.7, 18.4].map(y => '<rect x="13.4" y="' + y + '" width="5.4" height="' + (y < 0 ? 8.9 : 9.5) + '" rx="0.6" fill="#fff8d6" stroke="#b38f00" stroke-width="0.35"/><path d="M16.1 ' + (y + 1) + 'v6.8" stroke="#d9c27a" stroke-width="0.4"/>').join('');
  g += '<rect x="0" y="7.9" width="5.2" height="2.8" fill="#f5c400" stroke="#b38f00" stroke-width="0.35"/><rect x="66" y="6" width="4" height="6.6" fill="#e9e9e9" stroke="#7d848b" stroke-width="0.35"/>';
  g += '<rect x="53" y="-0.2" width="14" height="19" rx="1" fill="#c9ced3" stroke="#7d848b" stroke-width="0.4"/><rect x="41.8" y="1.1" width="11.4" height="16.4" fill="#f5c400" stroke="#b38f00" stroke-width="0.4"/><path d="M46.5 -1.6H62M46.5 20.2H62" stroke="#f1f1f1" stroke-width="1"/>';
  g += '<rect x="4.8" y="0" width="37" height="18.6" rx="1.2" fill="#f5c400" stroke="#b38f00" stroke-width="0.4"/><path d="M4.8 9.3H41.8" stroke="#b38f00" stroke-width="0.4"/>';
  g += '<path d="M38.7 -2V24.6" stroke="#5f676d" stroke-width="1.6"/><rect x="36" y="-1.9" width="5.4" height="1.9" rx="0.5" fill="#9aa2a8" stroke="#5f676d" stroke-width="0.25"/>';
  return g + '<text x="25" y="7.2" font-size="4" font-weight="bold" fill="#7a5c00" text-anchor="middle"' + (mir ? ' transform="translate(50 0) scale(-1 1)"' : '') + '>TT 1:48</text>';
}
function wheelSVG() {
  let g = '<rect x="0" y="0" width="65" height="26" rx="4" fill="#2a2d31" stroke="#16181a" stroke-width="0.4"/>';
  for (let x = 4; x < 62; x += 4.5) g += '<path d="M' + x + ' 1.5V24.5" stroke="#44494f" stroke-width="1.2"/>';
  return g + '<rect x="27" y="3" width="11" height="20" rx="1.5" fill="#f5c400" stroke="#b38f00" stroke-width="0.3"/>';
}
function casterSVG() {
  return '<circle cx="12.5" cy="12.5" r="12.5" fill="#b0b7bd" stroke="#6f777e" stroke-width="0.4"/><circle cx="12.5" cy="12.5" r="7" fill="#e6eaee" stroke="#8a9299" stroke-width="0.4"/><circle cx="10.5" cy="10.5" r="2" fill="#fff"/>' +
    '<circle cx="3.2" cy="12.5" r="1.4" fill="#fff"/><circle cx="21.8" cy="12.5" r="1.4" fill="#fff"/>';
}
function aa22SVG() {
  let g = '<rect x="0" y="0" width="57" height="32" rx="2" fill="#1f1f1f" stroke="#000" stroke-width="0.4"/>';
  [[2, 2], [2, 16.5], [29.5, 2], [29.5, 16.5]].forEach(([x, y]) => { g += '<rect x="' + x + '" y="' + y + '" width="25.5" height="13.5" rx="6.7" fill="#3d7bd9" stroke="#1e4f9a" stroke-width="0.3"/>'; });
  return g + '<text x="28.5" y="17.8" font-size="3" fill="#fff" text-anchor="middle">4 × AA</text>';
}
// pile AA en relief (même dessin que dans VAUBLOCKS) : 50,5 × Ø 14,5 mm, partie dorée et plot du côté +
const DEG = '<defs><linearGradient id="mdPile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1c1c"/><stop offset=".32" stop-color="#6b6b6b"/><stop offset=".5" stop-color="#3a3a3a"/><stop offset="1" stop-color="#121212"/></linearGradient>' +
  '<linearGradient id="mdOr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5a12"/><stop offset=".32" stop-color="#f3cf6a"/><stop offset=".55" stop-color="#c99a2a"/><stop offset="1" stop-color="#5e440c"/></linearGradient>' +
  '<linearGradient id="mdMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d9399"/><stop offset=".4" stop-color="#f2f4f6"/><stop offset="1" stop-color="#7c8288"/></linearGradient>' +
  '<linearGradient id="mdVert" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fcf3c"/><stop offset=".16" stop-color="#c6f27a"/><stop offset=".5" stop-color="#b2e85c"/><stop offset=".86" stop-color="#a3dc4a"/><stop offset="1" stop-color="#6fa82a"/></linearGradient>' +
  '</defs>';
const filSVG = (d, c) => '<path d="' + d + '" fill="none" stroke="#1a1a1a" stroke-opacity="0.45" stroke-width="1.9" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="1.5" stroke-linecap="round"/>';
function pileSVG(x0, y, plusDroite) {
  const L = 50.5, H = 13.6, cy = y + H / 2, bx = plusDroite ? x0 : x0 + 1, m = plusDroite ? x0 : x0 + L, k = plusDroite ? -1 : 1, fond = plusDroite ? 1.9 : 61.1;
  let c = '<path d="M' + m + ' ' + (cy - 2.6); for (let i = 1; i <= 6; i++) c += 'L' + (m + (fond - m) * i / 6).toFixed(2) + ' ' + (cy + (i % 2 ? 2.6 : -2.6)); c += '" fill="none" stroke="#c9cdd1" stroke-width="0.7" stroke-linejoin="round"/>';
  c += '<rect x="' + bx + '" y="' + y + '" width="' + (L - 1) + '" height="' + H + '" rx="1.6" fill="url(#mdPile)"/><rect x="' + (plusDroite ? bx + L - 16 : bx) + '" y="' + y + '" width="15" height="' + H + '" rx="1.6" fill="url(#mdOr)"/>';
  c += '<rect x="' + (plusDroite ? x0 + L - 1 : x0) + '" y="' + (cy - 2.75) + '" width="1" height="5.5" rx="0.4" fill="url(#mdMetal)"/><rect x="' + (plusDroite ? bx : bx + L - 1.8) + '" y="' + (y + 0.6) + '" width="0.8" height="' + (H - 1.2) + '" rx="0.3" fill="url(#mdMetal)"/>';
  return c + '<text x="' + (plusDroite ? bx + L - 8.5 : bx + 7.5) + '" y="' + (cy + 1.8) + '" font-size="5" fill="#3b2a05" text-anchor="middle" font-weight="700">+</text><text x="' + (plusDroite ? bx + 17 : bx + L - 18) + '" y="' + (cy + 1.2) + '" font-size="3.4" fill="#d8d8d8" text-anchor="middle">AA 1,5 V</text>';
}
// coupleur 4 piles AA côte à côte, en série : + de la pile du haut et − de la pile du bas reliés aux fils, à gauche
function aa4SVG() {
  let g = DEG + filSVG('M3 5.5H-3C-6 5.5 -6 8 -9 8', '#d32f2f') + filSVG('M3 52.5H-3C-6 52.5 -6 50 -9 50', '#1b1b1b');
  g += '<rect width="63" height="58" rx="1.5" fill="#262626" stroke="#000" stroke-width="0.4"/>';
  for (let i = 0; i < 4; i++) { const y = 1 + i * 14.1; g += '<rect x="1.4" y="' + (y - 0.1) + '" width="60.2" height="13.8" rx="1" fill="#101010"/>' + pileSVG(i % 2 ? 10 : 2.5, y, i % 2 === 1); }
  [[60.9, 3.8], [1.3, 17.9], [60.9, 32]].forEach(([x, y]) => { g += '<rect x="' + x + '" y="' + y + '" width="0.9" height="22" rx="0.3" fill="url(#mdMetal)"/>'; });
  return g;
}
// pile 9 V couchée, coupleur à pression à gauche ; batterie de secours cylindrique, fiche USB à gauche
function pile9SVG() {
  let g = DEG + filSVG('M-3 9.5H-8C-10 9.5 -10 11 -12 11', '#d32f2f') + filSVG('M-3 17H-8C-10 17 -10 15.5 -12 15.5', '#1b1b1b') + '<rect x="-4" y="1.8" width="4.4" height="22.9" rx="1" fill="#1c1c1c" stroke="#000" stroke-width="0.3"/>';
  return g + '<rect width="48.5" height="26.5" rx="1.4" fill="#22262b" stroke="#000" stroke-width="0.4"/><rect y="0.2" width="15" height="26.1" rx="1.4" fill="#d79a2b"/><rect x="0.8" y="3" width="47" height="3.2" rx="1" fill="#fff" fill-opacity="0.16"/><text x="7.5" y="10.4" font-size="6" font-weight="700" fill="#3b2a05" text-anchor="middle">+</text><text x="7.5" y="21" font-size="6" font-weight="700" fill="#3b2a05" text-anchor="middle">−</text><text x="31.5" y="17" font-size="10.5" font-weight="700" fill="#fff" text-anchor="middle">9 V</text><text x="31.5" y="22.6" font-size="3.6" fill="#d8d8d8" text-anchor="middle">6LR61</text>';
}
function secoursSVG() {
  return '<defs><linearGradient id="mdRouge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e1620"/><stop offset=".3" stop-color="#ef5a63"/><stop offset=".55" stop-color="#d32834"/><stop offset="1" stop-color="#7a1019"/></linearGradient></defs>' + filSVG('M-15 11H-20', '#2b2d31') +
    '<rect x="-15" y="4.5" width="13" height="13" rx="1.6" fill="#2b2d31" stroke="#000" stroke-width="0.3"/><rect x="-2" y="5" width="2.4" height="12" fill="#c9ced3" stroke="#7d848b" stroke-width="0.3"/><text x="-8.5" y="10.6" font-size="3.6" fill="#fff" text-anchor="middle">fiche</text><text x="-8.5" y="14.6" font-size="3.6" fill="#fff" text-anchor="middle">USB</text><rect width="93" height="22" rx="3" fill="url(#mdRouge)" stroke="#5c0c13" stroke-width="0.4"/><rect width="4" height="22" rx="1.6" fill="#2b2d31"/><rect x="89" width="4" height="22" rx="1.6" fill="#2b2d31"/><text x="47" y="13" font-size="6.4" font-weight="700" fill="#fff" text-anchor="middle">USB 5 V · 2200 mAh</text>';
}
// batteries LiPo 2S vues de dessus ; fils à gauche : prise JST rouge (alimentation) et prise blanche XH (équilibrage)
function lipoFils(h) {
  const y = h - 7, f = filSVG;
  let g = f('M4 ' + y + 'C-5 ' + y + ' -7 ' + (y + 1) + ' -9 ' + (y - 4), '#1b1b1b') + f('M4 ' + (y + 2) + 'C-5 ' + (y + 2) + ' -10 ' + (y + 2) + ' -11 ' + (y - 4), '#d32f2f');
  g += f('M4 7C-3 7 -4 8 -7 8', '#1b1b1b') + f('M4 9C-3 9 -4 10 -7 10', '#2456c4') + f('M4 11C-3 11 -4 12 -7 12', '#d32f2f');
  g += '<rect x="-13" y="5.2" width="6.6" height="9.6" rx="0.7" fill="#f4f4f2" stroke="#a9a9a5" stroke-width="0.3"/>' + [8, 10, 12].map(v => '<rect x="-12.4" y="' + (v - 0.5) + '" width="1.8" height="1" fill="#55585c"/>').join('');
  return g + '<rect x="-12.6" y="' + (y - 12.5) + '" width="5.2" height="9" rx="0.7" fill="#c81e1e" stroke="#7f1010" stroke-width="0.3"/><path d="M-11.4 ' + (y - 11.6) + 'v2.4M-8.6 ' + (y - 11.6) + 'v2.4" stroke="#5e0b0b" stroke-width="0.9"/>';
}
function lipoVerteSVG() { // Technologie Services 750788
  let g = DEG + lipoFils(33) + '<path d="M3.5 1.6Q4 0 6 0H65.5Q68 0 68 2.5V30.5Q68 33 65.5 33H6Q4 33 3.5 31.4L0.6 25V8z" fill="url(#mdVert)" stroke="#5f8f24" stroke-width="0.4"/>';
  g += '<path d="M3.5 1.6L9 5.5V27.5L3.5 31.4M0.6 8L5 10M0.6 25L5 23" fill="none" stroke="#7fb535" stroke-width="0.4"/>';
  g += '<path d="M12 3.6H64V29.4H12z" fill="#101214"/><path d="M12 3.6H64V9L12 20z" fill="#fff" fill-opacity="0.06"/><rect x="14.2" y="6" width="2" height="2" fill="#e53935"/>';
  return g + '<text x="17.2" y="8.1" font-size="2.8" fill="#fff">7,4 V</text><text x="14" y="16.6" font-size="6" font-weight="bold" font-style="italic" fill="#1d3f70" stroke="#7fb4ea" stroke-width="0.25">45 C</text><text x="14" y="21" font-size="2.6" font-style="italic" fill="#a6e04a">LiPo 2S</text>' +
    '<text x="62" y="21.8" font-size="9.4" font-weight="bold" font-style="italic" text-anchor="end" fill="#8fdc3c" stroke="#1f5f86" stroke-width="0.35">1000</text><text x="62" y="26.6" font-size="3.4" font-weight="bold" font-style="italic" text-anchor="end" fill="#8fdc3c">mAh</text>';
}
const lipoBleueSVG = () => DEG + lipoFils(34.6) + lipoBleueCorps(); // Breizh Modélisme VPLP009F : dessin partagé avec VAUBLOCKS (grove-modules.js)
// supports imprimés en 3D pour motoréducteurs à axe Ø 3 mm (vue de dessus, axe de la roue vers le haut, face avant au bord du châssis)
// pattes à 13,5 mm de part et d'autre de l'axe moteur ; moteur vu en transparence
function supportSVG(L, ys, g, can, label) { // L : longueur du support ; ys : vis ; g, can : [largeur, longueur] du réducteur et du corps
  const C = 18.25, rect = (w, y, h, f, st) => '<rect x="' + (C - w / 2) + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="0.6" fill="' + f + '" stroke="' + st + '" stroke-width="0.3"/>';
  let s = '<path d="M' + (C - 1.5) + ' 2V-8h3V2z" fill="#c9ced3" stroke="#7d848b" stroke-width="0.3"/>';
  s += rect(8, 2 + g[1] + can[1], 1.8, '#3a3f44', '#222') + rect(can[0], 2 + g[1], can[1], '#c9ced3', '#7d848b') + rect(g[0], 2, g[1], '#d9b45a', '#9c7a26');
  let sup = '';
  ys.forEach(y => { [-1, 1].forEach(k => { const x = C + k * 13.5; sup += '<path d="M' + (C + k * 9) + ' ' + (y - 4.75) + 'H' + x + 'A4.75 4.75 0 0 ' + (k > 0 ? 1 : 0) + ' ' + x + ' ' + (y + 4.75) + 'H' + (C + k * 9) + 'Z"/>'; }); });
  s += '<g fill="#2f7fc1" stroke="#1b5688" stroke-width="0.3">' + sup + '<rect x="' + (C - 9.9) + '" y="0" width="19.8" height="' + L + '" fill-opacity="0.72"/></g>';
  ys.forEach(y => { [-1, 1].forEach(k => { s += '<circle cx="' + (C + k * 13.5) + '" cy="' + y + '" r="1.6" fill="#fff" stroke="#1b5688" stroke-width="0.3"/>'; }); });
  return s + '<text x="' + C + '" y="' + (L / 2 + 4) + '" font-size="3" fill="#fff" text-anchor="middle">' + label + '</text>';
}
// moteur WT751 (Ø 25 mm) dans son berceau imprimé, face avant au bord du châssis
function wtSVG() {
  const C = 23.75, r = (w, y, h, f, st) => '<rect x="' + (C - w / 2) + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="0.6" fill="' + f + '" stroke="' + st + '" stroke-width="0.3"/>';
  let g = '', ears = '';
  [6, 22].forEach(y => [-1, 1].forEach(k => { const x = C + k * 19; ears += '<path d="M' + (C + k * 14.5) + ' ' + (y - 4.75) + 'H' + x + 'A4.75 4.75 0 0 ' + (k > 0 ? 1 : 0) + ' ' + x + ' ' + (y + 4.75) + 'H' + (C + k * 14.5) + 'Z"/>'; }));
  g += '<g fill="#2f7fc1" stroke="#1b5688" stroke-width="0.3">' + ears + '<rect x="' + (C - 15.2) + '" y="0" width="30.4" height="28"/></g>';
  g += r(4, -9.5, 10, '#c9ced3', '#7d848b') + r(6, 57, 3.6, '#3a3f44', '#222') + r(24.4, 26.2, 30.8, '#c9ced3', '#7d848b') + r(25, 3, 23.2, '#a9b0b6', '#6f777e') + r(26, 0, 3, '#2f7fc1', '#1b5688') + r(7.6, 0, 3, '#d9b45a', '#9c7a26');
  [6, 22].forEach(y => [-1, 1].forEach(k => { g += '<circle cx="' + (C + k * 19) + '" cy="' + y + '" r="1.6" fill="#fff" stroke="#1b5688" stroke-width="0.3"/>'; }));
  return g + '<text x="' + C + '" y="44" font-size="5" font-weight="bold" fill="#4c4143" text-anchor="middle">WT751</text>';
}
function petitArSVG(fit) { // FIT0564 ou G16 bridé par l'arrière : bride de 36,8 × 15 mm au ras du bord, réducteur devant (dans le creux de la roue)
  const C = 18.4, r = (w, y, h, f, st) => '<rect x="' + (C - w / 2) + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="0.8" fill="' + f + '" stroke="' + st + '" stroke-width="0.3"/>', b = fit ? 26.7 : 18.6;
  return r(3, -23.5, 10, '#c9ced3', '#7d848b') + r(fit ? 13 : 15.5, -13.5, 11, '#d9b45a', '#9c7a26') + r(15.5, -2.5, b, '#c9ced3', '#7d848b') + r(8, b - 2.5, 1.9, '#3a3f44', '#222') + r(36.8, 0, 15, '#2f7fc1', '#1b5688') + r(20.8, 0, 15, '#5a9fd6', '#1b5688') +
    [3.9, 32.9].flatMap(x => [4, 11].map(y => '<circle cx="' + x + '" cy="' + y + '" r="1.6" fill="#fff" stroke="#1b5688" stroke-width="0.3"/>')).join('') + '<text x="18.4" y="8.8" font-size="3.4" font-weight="bold" fill="#fff" text-anchor="middle">' + (fit ? 'FIT0564' : 'G16') + '</text>';
}
// moteurs Ø 25 mm vus de dessus, réducteur commençant en y : WT751 argenté ; Cytron GM25 580 tr/min à carter noir (réducteur 21,5, corps 29,3, embout bleu 7,5, axe de 12 mm dont un épaulement de 2,5)
function moteur25(r, y, gm) {
  return gm ? r(4, y - 12, 12, '#c9ced3', '#7d848b') + r(7, y - 2.5, 2.8, '#d9b45a', '#9c7a26') + r(25, y, 21.5, '#c3c8cc', '#6f777e') + r(24.4, y + 21.5, 29.3, '#26282c', '#0c0d0f') + r(20, y + 50.8, 4.6, '#3b3a9c', '#1c1c55') + r(8, y + 55.4, 2.9, '#3b3a9c', '#1c1c55')
    : r(4, y - 10, 10, '#c9ced3', '#7d848b') + r(6, y + 54, 3.6, '#3a3f44', '#222') + r(24.4, y + 23.2, 30.8, '#c9ced3', '#7d848b') + r(25, y, 23.2, '#a9b0b6', '#6f777e');
}
const rectC = C => (w, y, h, f, st) => '<rect x="' + (C - w / 2) + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="0.8" fill="' + f + '" stroke="' + st + '" stroke-width="0.35"/>';
function collierSVG(gm) { // moteur Ø 25 serré par l'arrière : collier de 46 × 20 mm au ras du bord, réducteur et axe devant
  const r = rectC(23);
  return moteur25(r, gm ? -20 : -21.7, gm) + r(46, 0, 20, '#2f7fc1', '#1b5688') + r(31.6, 0, 20, '#5a9fd6', '#1b5688') +
    [4, 42].flatMap(x => [5, 15].map(y => '<circle cx="' + x + '" cy="' + y + '" r="1.6" fill="#fff" stroke="#1b5688" stroke-width="0.3"/>')).join('') + '<text x="23" y="11.6" font-size="4.6" font-weight="bold" fill="#fff" text-anchor="middle">' + (gm ? 'GM25' : 'WT751') + '</text>';
}
function gm25SVG() { // équerre métal fournie, vissée devant le réducteur, semelle sous le moteur
  const r = rectC(13.25);
  return r(26.5, 0, 33, '#4a4f55', '#1d1f22') + moteur25(r, 1.5, true) + r(26.5, 0, 1.5, '#1d1f22', '#000') + '<text x="13.25" y="40" font-size="4.6" font-weight="bold" fill="#fff" text-anchor="middle">GM25</text>';
}
const reducteurSVG = { // réducteurs vus de dessus, d'après les photos de l'enseignant
  FIT0564: '<rect x="1.6" y="0.5" width="12.3" height="10" fill="#4b4f55"/>' + [2.65, 12.85].map(x => '<rect x="' + (x - 1.2) + '" y="0.5" width="2.4" height="10" fill="#e0b04a" stroke="#9c7a26" stroke-width="0.2"/>').join('') + [5, 6, 7, 8, 9, 10].map(x => '<path d="M' + x + ' 1.2V4.6M' + x + ' 6.2V9" stroke="#8b9198" stroke-width="0.35"/>').join('') + [[0, 0.9], [5, 0.8], [9.5, 1.5]].map(q => '<rect x="1.25" y="' + q[0] + '" width="13" height="' + q[1] + '" fill="#cd8a5f" stroke="#8a5434" stroke-width="0.2"/>').join(''),
  G16: '<rect x="5.8" y="-1.2" width="3.9" height="1.2" fill="#e0b04a" stroke="#9c7a26" stroke-width="0.2"/><rect x="0" y="0" width="15.5" height="11" rx="0.4" fill="#d3d1cb" stroke="#7d848b" stroke-width="0.3"/><rect x="0" y="0" width="15.5" height="1" fill="#e0b04a" stroke="#9c7a26" stroke-width="0.2"/><rect x="3" y="1.3" width="2.6" height="9.4" fill="#fff" opacity="0.55"/>'
};
function moteurNuSVG(w, red, can, bout, nom) { // moteur sans support ; red, can, bout : [largeur, longueur] du réducteur, du corps et de l'embout ; l'axe dépasse de 10 mm
  const r = rectC(w / 2); return r(w > 20 ? 4 : 3, -10, 10, '#c9ced3', '#7d848b') + (reducteurSVG[nom] || r(red[0], 0, red[1], '#a9b0b6', '#6f777e')) + r(can[0], red[1], can[1], '#c9ced3', '#7d848b') + r(bout[0], red[1] + can[1], bout[1], '#3a3f44', '#222') +
    '<text x="' + w / 2 + '" y="' + (red[1] + can[1] / 2 + 1.4) + '" font-size="' + (w > 20 ? 4.6 : 3.2) + '" font-weight="bold" fill="#3c3432" text-anchor="middle">' + nom + '</text>';
}
// carte et prise du G16, mesurées sur la photo de l'enseignant (règle à côté, 1er janvier 2027) : 38 mm de la façade au bout de la prise, 6,5 mm de dépassement sur un côté du corps
const PRISE_G16 = (cx, y0) => ({ x: cx - 5.4, y: y0 + 29.8, w: 18, h: 8.2 }); // cx : axe du moteur ; y0 : façade du réducteur
const priseSVG = (cx, y0) => '<rect x="' + (cx - 5.4) + '" y="' + (y0 + 30.2) + '" width="18" height="1.6" rx="0.3" fill="#74585f" stroke="#4a363c" stroke-width="0.25"/><path d="M' + (cx + 4.5) + ' ' + (y0 + 31.8) + 'h7.5v6.2h-5.8l-1.7 -1.9z" fill="#f6ecc9" stroke="#b9ab7d" stroke-width="0.25"/>';
const lisible = (svg, w, mir) => (mir ? svg.replace(/<text x="([\d.]+)"/, (t, x) => '<text transform="translate(' + w + ' 0) scale(-1 1)" x="' + (w - x) + '"') : svg); // texte à l'endroit sur un dessin retourné
const SANS_SUP = ' ; moteur seul, posé sur la plaque : aucun trou n\'est percé, prévois ta fixation (collier, bride, pièce dessinée par toi)';
const supHoles = ys => ys.flatMap(y => [[4.75, y, 3.2], [31.75, y, 3.2]]);
function smallWheelSVG(D, w, tyre, hub, moyeu) { // w : largeur totale ; tyre : largeur du pneu ; hub, moyeu : couleurs de la jante et du moyeu qui dépasse
  tyre = tyre || w; const y0 = (w - tyre) / 2, st = D > 50 ? 4.5 : 3;
  let g = '<rect x="' + (D / 2 - 3.5) + '" y="0" width="7" height="' + w + '" rx="0.8" fill="' + (moyeu || '#c9ced3') + '" stroke="#7d848b" stroke-width="0.3"/><rect x="0" y="' + y0 + '" width="' + D + '" height="' + tyre + '" rx="1.5" fill="#2a2d31" stroke="#16181a" stroke-width="0.3"/>';
  for (let x = st; x < D - 1.5; x += st) g += '<path d="M' + x + ' ' + (y0 + 0.8) + 'V' + (y0 + tyre - 0.8) + '" stroke="#44494f" stroke-width="' + (D > 50 ? 1.2 : 0.7) + '"/>';
  return g + '<rect x="' + (D / 2 - 3) + '" y="' + (y0 + 1) + '" width="6" height="' + (tyre - 2) + '" rx="0.8" fill="' + (hub || '#f1f1f1') + '" stroke="#9e9e9e" stroke-width="0.3"/>';
}
// roues folles à bille, dessinées d'après les plans : socle à deux vis (entraxe e), bille de diamètre b
// roue en silicone vue de dessus : pneu de largeur p, jante de diamètre j qui dépasse un peu de chaque côté
function siliconeSVG(D, l, p, j, col, bord, jante) {
  const y = (l - p) / 2, e = y || 0.9; let g = y ? '<rect x="' + (D - j) / 2 + '" y="0" width="' + j + '" height="' + l + '" rx="0.8" fill="' + jante + '" stroke="#5f676d" stroke-width="0.3"/>' : '';
  g += '<rect x="0" y="' + y + '" width="' + D + '" height="' + p + '" rx="1.6" fill="' + col + '" stroke="' + bord + '" stroke-width="0.4"/>' + (y ? '' : [0.3, l - 0.3 - e].map(v => '<rect x="' + (D - j) / 2 + '" y="' + v + '" width="' + j + '" height="' + e + '" rx="0.4" fill="' + jante + '"/>').join(''));
  return g + '<rect x="' + D * 0.14 + '" y="' + (y + 1.6) + '" width="' + D * 0.1 + '" height="' + (p - 3.2) + '" rx="' + D * 0.05 + '" fill="#fff" opacity="0.28"/>';
}
const trouSVG = (x, y, d) => '<circle cx="' + x + '" cy="' + y + '" r="' + d / 2 + '" fill="#fff" stroke="#6f777e" stroke-width="0.3"/>';
const billeSVG = (x, y, b, f) => '<circle cx="' + x + '" cy="' + y + '" r="' + b / 2 + '" fill="' + f + '" stroke="#5f676d" stroke-width="0.35"/><circle cx="' + (x - b / 7) + '" cy="' + (y - b / 7) + '" r="' + b / 9 + '" fill="#fff" opacity="0.85"/>';
function pololuSVG(w, h, e, b) { // corps rond, deux oreilles de rayon 2,8 mm
  const x = w / 2, y = h / 2, o = k => '<rect x="' + k + '" y="' + (y - 2.8 + k) + '" width="' + (w - 2 * k) + '" height="' + (5.6 - 2 * k) + '" rx="' + (2.8 - k) + '"/>';
  return '<g fill="#3a3d42" stroke="#111" stroke-width="0.35">' + o(0) + '<circle cx="' + x + '" cy="' + y + '" r="' + (h / 2 - 0.15) + '"/></g><g fill="#3a3d42">' + o(0.3) + '</g><circle cx="' + x + '" cy="' + y + '" r="' + (b / 2 + 0.5) + '" fill="#1d1f22"/>' + billeSVG(x, y, b, '#f1f1ee') +
    [x - e / 2, x + e / 2].map(v => trouSVG(v, y, 2.3)).join('');
}
function n20SVG() { // socle blanc à quatre encoches ouvertes (les vis passent dans celles des bouts), quatre griffes en diagonale
  const st = ' stroke="#8a9299" stroke-width="0.35"';
  return '<path d="M1.5 0H9.65A2.2 1.6 0 0 0 14.05 0H22.2L23.7 1.5V5.85H19.35A2 2 0 0 0 19.35 9.85H23.7V14.2L22.2 15.7H14.05A2.2 1.6 0 0 0 9.65 15.7H1.5L0 14.2V9.85H4.35A2 2 0 0 0 4.35 5.85H0V1.5z" fill="#f4f5f6"' + st + '/>' +
    [45, 135, 225, 315].map(a => '<rect x="5" y="-1.9" width="3.2" height="3.8" rx="0.7" fill="#dfe3e6"' + st + ' transform="translate(11.85 7.85) rotate(' + a + ')"/>').join('') + billeSVG(11.85, 7.85, 12, '#b0b7bd');
}
function w420SVG() { // socle en losange arrondi, quatre griffes en croix, écrous logés dans le socle
  return '<path d="' + G.pathOf(contourSocle('follew420')) + '" fill="#4a4f55" stroke="#1d1f22" stroke-width="0.4"/>' +
    [[13.6, 9.7, 5.7, 4.2], [31.4, 9.7, 5.7, 4.2], [23.25, 0.2, 4.2, 5.6], [23.25, 17.8, 4.2, 5.6]].map(q => '<rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="0.5" fill="#33373c" stroke="#1d1f22" stroke-width="0.3"/>').join('') + billeSVG(25.35, 11.8, 15, '#b0b7bd') +
    [5.2, 45.5].map(x => '<path d="' + G.pathOf([0, 1, 2, 3, 4, 5].map(k => [x + 3.2 * Math.cos(k * Math.PI / 3), 11.8 + 3.2 * Math.sin(k * Math.PI / 3)])) + '" fill="#33373c"/>' + trouSVG(x, 11.8, 3.1)).join('');
}
// contour d'une cale : même forme que le socle (disque R et deux bouts de rayon r, reliés par leurs tangentes ; rectangle pour la N20)
function contourSocle(type) {
  const L = LIB[type], x = L.w / 2, y = L.h / 2, q = L.socle; if (!q.R) return G.roundRectPoly(0, 0, L.w, L.h, 2, 6);
  const bout = x - q.r, a = Math.acos((q.R - q.r) / bout), arc = (cx, R, d, f, n) => Array.from({ length: n + 1 }, (_, i) => { const t = d + (f - d) * i / n; return [x + cx + R * Math.cos(t), y + R * Math.sin(t)]; });
  return [].concat(arc(bout, q.r, -a, a, 16), arc(0, q.R, a, Math.PI - a, 16), arc(-bout, q.r, Math.PI - a, Math.PI + a, 16), arc(0, q.R, Math.PI + a, 2 * Math.PI - a, 16));
}
// haut : hauteur entre la face d'appui et le sol (mm)
// socle : R et r du contour, ep épaisseur ; corps : [longueur, largeur, hauteur] ; griffes : bille tenue par des griffes au lieu d'un corps plein
function ballCaster(name, w, h, haut, e, d, bille, socle, src, draw) {
  return { name, cat: 'Motorisation', w, h, face: 'dessous', haut, bille, socle, holes: [[w / 2 - e / 2, h / 2, d], [w / 2 + e / 2, h / 2, d]], src, draw };
}
const EXTRA = {
  uno: { name: 'Arduino Uno + Grove Base Shield', cat: 'Cartes', w: 68.6, h: 53.3, face: 'dessus', src: 'carte Arduino Uno R3 : 68,6 × 53,3 mm, 4 trous Ø 3,2 mm', holes: [[13.97, 50.8, 3.2], [15.24, 2.54, 3.2], [66.04, 45.72, 3.2], [66.04, 17.78, 3.2]], draw: unoSVG },
  tt: { name: 'Motoréducteur TT 1:48 + patte en T', cat: 'Motorisation', w: 70, h: 23.6, face: 'dessus', arbre: 5, axe: 11.22, dessus: 22.44, sous: 5, flanc: true, saillie: [10, 6], bouts: [[16.1, -5]], stl: 'stl/patte-t-moteur-tt.stl', stlNom: 'la patte en T',
    slots: [[32.45, 18.4, 12.5, 5.4]], src: 'axe double, plan coté ; posé sur le châssis, tenu par une patte en T imprimée : fente de 12,5 × 5,4 mm, 2 vis M3 × 25 à travers le moteur', draw: mir => ttSVG(mir) },
  supwt: { name: 'Support imprimé + WT751 (Ø 25 mm)', cat: 'Motorisation', w: 47.5, h: 61, face: 'dessus', arbre: 4, axe: 16, dessus: 28.5, saillie: [10, 0], bouts: [[23.75, -5]], stl: 'stl/support-wt751.stl',
    holes: [[4.75, 6, 3.2], [42.75, 6, 3.2], [4.75, 22, 3.2], [42.75, 22, 3.2]], src: 'Gotronic 25891, 133 tr/min, axe 4 mm ; support 47,5 × 28 × 20,5 mm, 4 vis M3 ; plan du constructeur ; support imprimé et validé', draw: () => wtSVG() },
  supwtar: { name: 'Support arrière imprimé + WT751 (roue autour du moteur)', cat: 'Motorisation', w: 46, h: 36, face: 'dessous', nu: { arbre: 4, y: -21.7 }, arbre: 'wt', axe: 15, dessus: 30.8, saillie: [32, 0], bouts: [[23, -17]], stl: 'stl/support-wt751-arriere.stl', stlNom: 'les deux moitiés du collier',
    holes: [[4, 5, 3.2], [42, 5, 3.2], [4, 15, 3.2], [42, 15, 3.2]], src: 'collier de 46 × 20 mm serré sur l\'arrière du moteur, 4 vis M3 × 25 à travers le châssis de 3 mm ; pour la roue Cytron G25T1, qui entoure le réducteur ; à essayer', draw: () => collierSVG(false) },
  supgmar: { name: 'Support arrière imprimé + Cytron GM25 580 tr/min (roue autour du moteur)', cat: 'Motorisation', w: 46, h: 38.3, face: 'dessous', nu: { arbre: 4, y: -20 }, arbre: 'wt', axe: 15, dessus: 30.8, saillie: [32, 0], bouts: [[23, -17]], stl: 'stl/support-wt751-arriere.stl', stlNom: 'les deux moitiés du collier',
    holes: [[4, 5, 3.2], [42, 5, 3.2], [4, 15, 3.2], [42, 15, 3.2]], src: 'moteur 12 V, 580 tr/min, 3,5 kg.cm, axe 4 mm (plan du fabricant) ; même collier que le WT751 : collier de 46 × 20 mm serré sur l\'arrière du moteur, 4 vis M3 × 25 à travers le châssis de 3 mm ; pour la roue Cytron G25T1, qui entoure le réducteur ; à essayer', draw: () => collierSVG(true) },
  gm25: { name: 'Cytron GM25 580 tr/min + équerre métal fournie', cat: 'Motorisation', w: 26.5, h: 60, face: 'dessus', arbre: 4, axe: 20, dessus: 33, saillie: [11, 0], bouts: [[13.25, -5]], src: 'moteur 12 V, 580 tr/min, axe 4 mm (plan du fabricant) ; équerre d\'environ 26,5 × 33 × 33 mm, axe à environ 20 mm : à mesurer. Trous de l\'équerre non percés automatiquement : ajoute-les avec « + Perçage »', draw: gm25SVG },
  supfitar: { name: 'Support arrière imprimé + FIT0564 ou 570 tr/min (roue à creux)', cat: 'Motorisation', w: 36.8, h: 26.1, face: 'dessous', nu: { arbre: 3, y: -13.5 }, arbre: 'creux18', axe: 6, dessus: 14.5, saillie: [24, 0], bouts: [[18.4, -12.5]], stl: 'stl/support-arriere-fit0564-g16.stl', holes: [[3.9, 4, 3.2], [32.9, 4, 3.2], [3.9, 11, 3.2], [32.9, 11, 3.2]],
    src: 'bride de 36,8 × 15 × 14,5 mm serrée sur le corps du moteur, 4 vis M3 × 10 ; le réducteur entre de 11,5 mm dans la roue JSumo orange (creux de 18 mm) ; à essayer', draw: () => petitArSVG(true) },
  supg16ar: { name: 'Support arrière imprimé + Cytron G16 (roue à creux)', cat: 'Motorisation', w: 36.8, h: 18, face: 'dessous', nu: { arbre: 3, y: -13.5 }, arbre: 'creux17', axe: 6, dessus: 14.5, saillie: [24, 0], bouts: [[18.4, -12.5]], stl: 'stl/support-arriere-fit0564-g16.stl', holes: [[3.9, 4, 3.2], [32.9, 4, 3.2], [3.9, 11, 3.2], [32.9, 11, 3.2]],
    src: 'bride de 36,8 × 15 × 14,5 mm serrée sur le corps du moteur, 4 vis M3 × 10 ; le réducteur entre de 11,5 mm dans la roue JSumo orange ou Cytron 3222 bleue ; à essayer', prise: { x: 11.8, y: 16.3, w: 13.2, h: 8.2 }, dessinPrise: () => '<rect x="11.8" y="16.7" width="13.2" height="1.6" rx="0.3" fill="#74585f" stroke="#4a363c" stroke-width="0.25"/><rect x="14" y="18.3" width="8.8" height="6.2" rx="0.4" fill="#f6ecc9" stroke="#b9ab7d" stroke-width="0.25"/>', draw: () => petitArSVG(false) },
  fit0564: { name: 'FIT0564 ou Cytron 570 tr/min (moteur seul)', cat: 'Motorisation', w: 15.5, h: 39.5, face: 'dessous', axe: 6, dessus: 12, arbre: 3, saillie: [10, 0], bouts: [[7.75, -5]], src: 'Gotronic 38116 : réducteur 13 × 11 mm, corps 15,5 × 26,7 mm, axe 3 mm (plan DFRobot)' + SANS_SUP, draw: () => moteurNuSVG(15.5, [13, 11], [15.5, 26.7], [8, 1.8], 'FIT0564') },
  g16: { name: 'Cytron G16 680 tr/min (moteur seul)', cat: 'Motorisation', w: 15.5, h: 31.4, face: 'dessous', axe: 7.75, dessus: 15.5, arbre: 3, saillie: [10, 0], bouts: [[7.75, -5]], src: 'réducteur Ø 15,5 × 11 mm, corps 12 × 18,6 mm, axe 3 mm (cotes d\'un modèle équivalent)' + SANS_SUP, flanc: true, prise: PRISE_G16(7.75, 0), dessinPrise: () => priseSVG(7.75, 0), draw: mir => lisible(moteurNuSVG(15.5, [15.5, 11], [12, 18.6], [8, 1.8], 'G16'), 15.5, mir) },
  wt751: { name: 'WT751 Ø 25 mm (moteur seul)', cat: 'Motorisation', w: 25, h: 57.6, face: 'dessus', axe: 12.5, dessus: 25, arbre: 4, saillie: [10, 0], bouts: [[12.5, -5]], src: 'Gotronic 25891, 133 tr/min, axe 4 mm (plan du constructeur)' + SANS_SUP, draw: () => moteurNuSVG(25, [25, 23.2], [24.4, 30.8], [6, 3.6], 'WT751') },
  gm25nu: { name: 'Cytron GM25 580 tr/min (moteur seul)', cat: 'Motorisation', w: 25, h: 58.3, face: 'dessus', axe: 12.5, dessus: 25, arbre: 4, saillie: [12, 0], bouts: [[12.5, -5]], src: 'moteur 12 V, 580 tr/min, axe 4 mm (plan du fabricant)' + SANS_SUP, draw: () => moteur25(rectC(12.5), 0, true) + '<text x="12.5" y="38" font-size="4.6" font-weight="bold" fill="#fff" text-anchor="middle">GM25</text>' },
  supfit: { name: 'Support imprimé + FIT0564 ou 570 tr/min', cat: 'Motorisation', w: 36.5, h: 44, face: 'dessous', axe: 6, dessus: 14, arbre: 3, saillie: [8, 0], bouts: [[18.25, -5]], stl: 'stl/support-fit0564-cytron-570rpm.stl', holes: supHoles([8, 34]),
    src: 'support 36,5 × 42,2 × 14 mm, 4 vis M3 ; moteur FIT0564 (Gotronic 38116) ou Cytron 570 tr/min, plan DFRobot ; support imprimé et validé', draw: () => supportSVG(42.2, [8, 34], [13, 11], [15.5, 26.7], 'FIT0564') },
  supg16: { name: 'Support imprimé + Cytron G16 680 tr/min', cat: 'Motorisation', w: 36.5, h: 35, face: 'dessous', axe: 7.75, dessus: 17.5, arbre: 3, saillie: [8, 0], bouts: [[18.25, -5]], stl: 'stl/support-cytron-g16-680rpm.stl', holes: supHoles([5.5, 20.5]),
    src: 'support 36,5 × 26 × 17,5 mm, 4 vis M3 ; cotes du moteur tirées d\'un modèle équivalent (NFP-GM16-030) ; support imprimé et validé', flanc: true, prise: PRISE_G16(18.25, 2), dessinPrise: () => priseSVG(18.25, 2), draw: mir => lisible(supportSVG(26, [5.5, 20.5], [15.5, 11], [12, 18.6], 'G16'), 36.5, mir) },
  // roues disponibles dans la classe (cotes Gotronic) ; arbre : Ø de l'axe moteur accepté (mm)
  wheel28: { name: 'Roue Solarbotics RW2 Ø 28 mm (axe 3 mm)', cat: 'Motorisation', w: 28, h: 17, face: 'dessous', wheel: true, arbre: 3, src: 'Gotronic 25370 : pneu 28 × 12 mm, 17 mm avec le moyeu ; axe 3 mm serré par une vis', draw: () => smallWheelSVG(28, 17, 12, '#4a4d52', '#3a3d42') },
  wheel32: { name: 'Roue blanche 1088 Ø 32 mm (axe 3 mm)', cat: 'Motorisation', w: 32, h: 7, face: 'dessous', wheel: true, arbre: 3, src: 'Pololu 1088, Gotronic 32876 : 32 × 7 mm, axe 3 mm à méplat', draw: () => smallWheelSVG(32, 7) },
  wheel42: { name: 'Roue FIT0085 Ø 42 mm (axe 3 mm)', cat: 'Motorisation', w: 42, h: 19, face: 'dessous', wheel: true, arbre: 3, src: 'Gotronic 31780 : 42 × 19 mm, axe 3 mm à méplat', draw: () => smallWheelSVG(42, 19) },
  // roues en silicone des robots sumo : jante visible des deux côtés ; col : couleur du pneu, reprise dans la vue de côté
  wheelwt: { name: 'Roue silicone Cytron G25T1 Ø 43 mm (autour du WT751 ou du GM25)', cat: 'Motorisation', w: 43, h: 30, face: 'dessous', wheel: true, arbre: 'wt', col: '#d32f2f', src: '43 × 30 mm, 50 g, moyeu à collerette pour axe de 4 mm ; le réducteur Ø 25 mm entre dans la roue : à monter avec le support arrière', draw: () => siliconeSVG(43, 30, 30, 33, '#d32f2f', '#8e1b1b', '#26282c') },
  wheel3222: { name: 'Roue silicone Cytron 3222 bleue Ø 32 mm (axe 3 mm)', cat: 'Motorisation', w: 32, h: 22, face: 'dessous', wheel: true, arbre: [3, 'creux17'], col: '#4fb3e8', src: '32 × 22 mm, 21,5 g, aluminium et silicone, axe 3 mm ; creux de 17 mm : le moteur G16 y entre avec son support arrière. Avec les supports au ras du bord : creux tourné vers l\'extérieur', draw: () => siliconeSVG(32, 22, 19, 26, '#4fb3e8', '#1f7fb5', '#c9ced3') },
  wheel3320: { name: 'Roue silicone JSumo orange Ø 33 mm (axe 3 mm)', cat: 'Motorisation', w: 33, h: 21, face: 'dessous', wheel: true, arbre: [3, 'creux17', 'creux18'], col: '#e8731c', src: 'plan JSumo : Ø 33 mm, 21 mm de large (pneu 18 mm), jante alu Ø 27 mm, axe 3 mm, creux Ø 18 × 14,5 mm : le moteur y entre avec son support arrière. Avec les supports au ras du bord : creux tourné vers l\'extérieur', draw: () => siliconeSVG(33, 21, 18, 27, '#e8731c', '#a14a08', '#c9ced3') },
  wheel43: { name: 'Roue FIT0494 Ø 43 mm (axe 3 mm)', cat: 'Motorisation', w: 43, h: 9, face: 'dessous', wheel: true, arbre: 3, src: 'Gotronic 31781 : 43 × 9 mm, axe 3 mm à méplat', draw: () => smallWheelSVG(43, 9) },
  wheel64: { name: 'Roue bleue TAM6427B Ø 64 mm (moyeu 3 ou 4 mm à ajouter)', cat: 'Motorisation', w: 64, h: 27, face: 'dessous', wheel: true, arbre: [3, 4], src: 'Gotronic 31730 : 64 × 27 mm, livrée sans moyeu ; moyeu hexagonal alu à prévoir : Ø 3 mm (Pololu 2682) ou Ø 4 mm pour le WT751 (Pololu 2684)', draw: () => smallWheelSVG(64, 27, 27, '#2f6fd0') },
  wheel60: { name: 'Roue pour servomoteur FS90R Ø 60 mm', cat: 'Motorisation', w: 60, h: 8, face: 'dessous', wheel: true, arbre: 4.86, src: 'Gotronic 35105 : 60 × 8 mm, se visse sur l\'axe cannelé du servomoteur', draw: () => smallWheelSVG(60, 8) },
  wheel70: { name: 'Roue pour servomoteur FS5103R Ø 70 mm', cat: 'Motorisation', w: 70, h: 11, face: 'dessous', wheel: true, arbre: 5.8, src: 'Gotronic 25857 : 70 × 11 mm avec le pneu, pour servomoteur standard FS5103R ou FS5106R', draw: () => smallWheelSVG(70, 11, 11, '#3a3f44') },
  wheel69: { name: 'Roue SRVT01N Ø 69 mm (servomoteur standard)', cat: 'Motorisation', w: 69, h: 7.6, face: 'dessous', wheel: true, arbre: 5.8, src: 'Gotronic 35900 : 69 × 7,62 mm, 11 g, se monte sur l\'axe des servomoteurs standards', draw: () => smallWheelSVG(69, 7.6, 7.6, '#3a3f44') },
  wheel80: { name: 'Roue silicone WH80 Ø 80 mm (moteur TT)', cat: 'Motorisation', w: 80, h: 20, face: 'dessous', wheel: true, arbre: 5, src: 'Gotronic 35680 : largeur 17 mm, 20 mm avec le support ; axe 5 mm à double méplat', draw: () => smallWheelSVG(80, 20, 17) },
  wheel: { name: 'Roue jaune DGR002 Ø 65 mm (moteur TT)', cat: 'Motorisation', w: 65, h: 26, face: 'dessous', wheel: true, arbre: 5, src: 'Gotronic 31074 : 65 × 26 mm, axe 5 mm à double méplat', draw: wheelSVG },
  caster: { name: 'Roue folle à bille Ø 25 mm (ancien modèle)', cat: 'Motorisation', cache: true, w: 25, h: 25, face: 'dessous', src: 'bille métal Ø 25 mm (RobotShop CW-25) : à mesurer', draw: casterSVG },
  // roues folles de la classe
  folle950: ballCaster('Roue folle Pololu 950, bille 9,5 mm (3/8")', 19.1, 12.1, 10.1, 13.5, 2.4, 9.5, { R: 6.05, r: 2.8, ep: 1.5, corps: [12.1, 12.1, 6.7], col: '#3a3d42' }, 'plan Pololu : 19,1 × 12,1 mm, hauteur 10,1 mm, 2 vis M2 à 13,5 mm ; cales de 1,6 et 3,2 mm fournies', () => pololuSVG(19.1, 12.1, 13.5, 9.5)),
  folle952: ballCaster('Roue folle Pololu 952, bille 12,7 mm (1/2")', 20.3, 15.2, 13.5, 14.7, 2.4, 12.7, { R: 7.6, r: 2.8, ep: 2.1, corps: [15.2, 15.2, 8.5], col: '#3a3d42' }, 'plan Pololu : 20,3 × 15,2 mm, hauteur 13,5 mm, 2 vis M2 à 14,7 mm ; cales de 1,6 et 3,2 mm fournies', () => pololuSVG(20.3, 15.2, 14.7, 12.7)),
  follen20: ballCaster('Roue folle Cytron WL-BTU-N20, bille acier', 23.7, 15.7, 16, 15, 3.2, 12, { ep: 3.5, corps: [14, 14, 13], griffes: true, col: '#e6e9ec' }, 'fiche Cytron : 23,7 × 15,7 mm, hauteur 16 mm ; encoches ouvertes de 4 mm à 15 mm l\'une de l\'autre (± 1 mm) : 2 vis M3 avec rondelles', n20SVG),
  follew420: ballCaster('Roue folle Cytron W420, bille acier', 50.7, 23.6, 20, 40.3, 3.5, 15, { R: 11.8, r: 5.05, ep: 2.9, corps: [23.6, 23.6, 17.4], griffes: true, col: '#4a4f55' }, 'plan LMA Robotics et fiche Cytron : 50,7 × 23,6 mm, hauteur 20 mm, 2 vis M3 ; entraxe 40 mm (fiche) ou 40,6 mm (plan) : trous Ø 3,5 à 40,3 mm pour accepter les deux', w420SVG),
  aa22: { name: 'Coupleur 4 piles AA (2 × 2)', cat: 'Alimentation', cache: true, w: 57, h: 32, face: 'dessus', src: 'Pololu 1154 : 57 × 32 × 30 mm ; retiré de la bibliothèque, gardé pour les anciens projets', draw: aa22SVG },
  lipo45: { name: 'Batterie LiPo 2S 1000 mAh 45C', cat: 'Alimentation', w: 68, h: 33, face: 'dessus', saillie: [0, 0, 14], src: 'Technologie Services 750788 : 7,4 V, 68 × 33 × 13 mm, 55 g, prise JST BEC ; prévoir environ 15 mm pour les fils', draw: lipoVerteSVG },
  lipo25: { name: 'Batterie LiPo 2S 1000 mAh 25C', cat: 'Alimentation', w: 67.5, h: 34.6, face: 'dessus', saillie: [0, 0, 14], src: 'Breizh Modélisme VPLP009F : 7,4 V, 67,5 × 34,6 × 12,7 mm, 53 g, prise JST-RCY (BEC) ; prévoir environ 15 mm pour les fils', draw: lipoBleueSVG },
  pile9: { name: 'Pile 9 V (6LR61)', cat: 'Alimentation', w: 48.5, h: 26.5, face: 'dessus', saillie: [0, 0, 12], src: 'pile alcaline 6LR61 couchée : 48,5 × 26,5 × 17,5 mm, environ 45 g ; prévoir environ 12 mm pour le coupleur et ses fils ; convient à la carte et aux capteurs, trop faible pour des moteurs', draw: pile9SVG },
  secours: { name: 'Batterie de secours USB 2200 mAh', cat: 'Alimentation', w: 93, h: 22, face: 'dessus', saillie: [0, 0, 20], src: 'modèle Volt : 93 × 22 × 21 mm, 113 g, sortie USB 5 V, 1 A au plus ; pour alimenter la carte par sa prise USB, pas des moteurs puissants ; prévoir environ 40 mm pour la fiche et le câble ; côté de la prise à vérifier', draw: secoursSVG },
  aa4: { name: 'Coupleur 4 piles AA', cat: 'Alimentation', w: 63, h: 58, face: 'dessus', saillie: [0, 0, 10], src: 'Cytron CN-BA-UM3-04-A : 63 × 58 × 11 mm sans les piles, 6 V en série (cotes données par RobotShop)', draw: aa4SVG }
};
// lame de sumo : pente à l'avant, 1 mm au-dessus du sol, vissée sous la plaque ; hauteur calculée d'après les roues
const LAME = { av: 20, pied: 16, ep: 3, garde: 1 };
function lameSVG(w) {
  const { av, pied } = LAME; return '<rect x="0" y="' + av + '" width="' + w + '" height="' + pied + '" rx="1" fill="#5a9fd6" stroke="#1b5688" stroke-width="0.5"/><path d="M0 0H' + w + 'V' + av + 'H0Z" fill="#cfd6db" stroke="#5f676d" stroke-width="0.5"/><path d="M0 1.6H' + w + '" stroke="#8b949b" stroke-width="0.7"/>' +
    [0.25, 0.5, 0.75].map(k => '<path d="M' + w * k + ' ' + (av - 4) + 'V5m-2 3l2-3 2 3" fill="none" stroke="#8b949b" stroke-width="0.8"/>').join('') + [[15, 8], [w - 15, 8], [w / 2 - 15, 11.4], [w / 2 + 15, 11.4]].map(([x, y]) => '<circle cx="' + x + '" cy="' + (av + y) + '" r="1.6" fill="#fff" stroke="#1b5688" stroke-width="0.4"/>').join('');
}
[100, 150].forEach(w => { EXTRA['lame' + w] = { name: 'Lame de sumo imprimée, ' + w + ' mm', cat: 'Motorisation', w, h: LAME.av + LAME.pied, face: 'dessous', lame: true, bordT: LAME.av, emprise: [0, LAME.av, w, LAME.pied], holes: [[15, LAME.av + 8, 3.2], [w - 15, LAME.av + 8, 3.2]], src: 'pièce imprimée de ' + w + ' mm de large, 2 vis M3 (les deux trous du milieu laissent passer les vis du télémètre debout) ; elle avance de 20 mm devant le châssis ; hauteur calculée d\'après les roues ; à essayer', draw: () => lameSVG(w) }; });
// télémètre Grove debout sur une équerre imprimée, transducteurs vers l'avant (haut du dessin), connecteur en haut
EXTRA.ultrad = { name: 'Télémètre à ultrasons debout, avec équerre imprimée', cat: 'Modules Grove', w: 50, h: 31.6, face: 'dessus', dessus: 31, bordT: 13.6, emprise: [0, 13.6, 50, 18], debout: true, holes: [[10, 25, 3.2], [40, 25, 3.2]], src: 'réf. 101020010, carte de 50 × 25 mm vissée sur une équerre de 50 × 18 mm (3 vis M2, puis 2 vis M3 dans le châssis) ; il regarde vers l\'avant ; équerre à essayer',
  draw: () => '<rect x="0" y="13.6" width="50" height="18" rx="1" fill="#5a9fd6" stroke="#1b5688" stroke-width="0.5"/><rect x="0" y="13.6" width="50" height="3" fill="#2f7fc1"/><rect x="0" y="12" width="50" height="1.6" fill="#1565c0" stroke="#0d47a1" stroke-width="0.3"/>' + [12.8, 37.2].map(x => '<rect x="' + (x - 7.8) + '" y="0" width="15.6" height="12" rx="1" fill="#c9ced2" stroke="#8d959b" stroke-width="0.4"/><rect x="' + (x - 6.1) + '" y="0" width="12.2" height="1.6" fill="#3b4045"/>').join('') + '<rect x="20.5" y="5.4" width="9" height="6.6" rx="0.5" fill="#f3efe6" stroke="#a9a193" stroke-width="0.35"/>' + [10, 40].map(x => '<circle cx="' + x + '" cy="25" r="1.6" fill="#fff" stroke="#1b5688" stroke-width="0.4"/>').join('') + '<path d="M25 29V20.5m-3 3l3-3 3 3" fill="none" stroke="#fff" stroke-width="1"/>' };
// Uno et shield, avec ou sans support sous la carte, avec ou sans contrôleur de moteurs I2C au-dessus (entretoise imprimée, cotes de modeles/sources/entretoise_driver.py)
// support : plan et photo de l'enseignant (23 décembre 2026) ; carte décalée de (9,65 ; 1,9) dans son support, à 4 mm du châssis ; les 4 trous de fixation sont relevés sur la photo
const PCB = [9.65, 1.9], TROUS_SUP = [[3.9, 4.5, 3.2], [3.9, 52.7, 3.2], [65.9, 9.7, 3.2], [65.9, 48.1, 3.2]];
const cartesUno = z => [[0, 0, 68.6, 53.3, z + 2, 1.6, '#00878f', '#00545a'], [-6.2, 9.4, 16, 12.1, z + 3.6, 10.8, '#c4c8cc', '#777'], [18, 1.2, 46.5, 2.6, z + 3.6, 11.5, '#222', '#000'], [27, 49.5, 37.8, 2.6, z + 3.6, 11.5, '#222', '#000'], [0, 0, 68.6, 53.3, z + 15.1, 1.6, '#1c2a2e', '#000'], [17.5, 1.3, 46.6, 2.5, z + 16.7, 11.4, '#2a5fc4', '#183a7c'], [26.7, 49.5, 38, 2.5, z + 16.7, 11.4, '#2a5fc4', '#183a7c'], [3, 0.7, 8, 44.3, z + 16.7, 7.5, '#f3efe6', '#a9a193']];
// contrôleur tourné de 180° : borniers des moteurs du côté de la prise USB (demande de l'enseignant, 25 décembre 2026)
const etageMdrv = z => [[13.3, 0.1, 3.9, 4.5, z + 16.7, 18, '#5a9fd6', '#1b5688'], [62.4, 14.2, 7.2, 7.2, z + 16.7, 18, '#5a9fd6', '#1b5688'], [62.4, 42.1, 7.2, 7.2, z + 16.7, 18, '#5a9fd6', '#1b5688'], [18.5, 43.9, 8.5, 3.8, z + 16.7, 18, '#5a9fd6', '#1b5688'], [3.4, -0.5, 66.6, 5.2, z + 34.7, 5, '#5a9fd6', '#1b5688'], [3.4, 43.5, 66.6, 5.8, z + 34.7, 5, '#5a9fd6', '#1b5688'], [3.4, 4.7, 6.8, 38.8, z + 34.7, 5, '#5a9fd6', '#1b5688'], [62.3, 4.7, 7.7, 38.8, z + 34.7, 5, '#5a9fd6', '#1b5688'],
    [6.8, 5.5, 60, 40, z + 39.7, 1.6, '#1565c0', '#0d47a1'], [10.1, 34.9, 7.6, 7.6, z + 41.3, 10, '#58ad4c', '#2c6b24'], [10.1, 8.5, 7.6, 7.6, z + 41.3, 10, '#58ad4c', '#2c6b24'], [43.3, 34.9, 7.6, 7.6, z + 41.3, 10, '#58ad4c', '#2c6b24'], [57.8, 19.4, 9, 12.2, z + 41.3, 5.8, '#f3efe6', '#a9a193']];
const supUno = z => [[0, 0, 80.2, 57.1, z, 2, '#f4631e', '#a63c08'], [9.4, 0, 70.8, 1.6, z + 2, 4, '#f4631e', '#a63c08'], [9.4, 55.5, 70.8, 1.6, z + 2, 4, '#f4631e', '#a63c08'], [78.6, 0, 1.6, 57.1, z + 2, 4, '#f4631e', '#a63c08']];
const supUnoSVG = () => '<rect x="0" y="0" width="9.6" height="57.1" rx="1.5" fill="#f4631e" stroke="#a63c08" stroke-width="0.5"/><path d="M7.8 0H75.7L77.6 1.6V13L80.2 15.6V50L77.6 52.8V57.1H7.8Z" fill="#f4631e" stroke="#a63c08" stroke-width="0.5"/>' + TROUS_SUP.map(q => '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="1.6" fill="#fff" stroke="#a63c08" stroke-width="0.4"/>').join('');
const mdrvSVG = () => '<path fill-rule="evenodd" d="M3.4 -0.5H70V49.3H3.4ZM10.2 4.7V43.5H62.3V4.7Z" fill="#5a9fd6" stroke="#1b5688" stroke-width="0.4"/><g transform="translate(6.8 5.5) rotate(180 30 20)">' + DRAW.mdrv() + '</g>';
[['unosup', true, false, 'Arduino Uno + shield, sur son support'], ['unomdrv', false, true, 'Arduino Uno + shield + contrôleur de moteurs I2C, empilés'], ['unomdrvsup', true, true, 'Arduino Uno + shield + contrôleur I2C empilés, sur le support']].forEach(([k, sup, mdrv, name]) => {
  const [ox, oy] = sup ? PCB : [0, 0], dz = sup ? 2 : 0.5; // dessous de la carte à 4 mm avec le support, 2,5 mm sinon
  EXTRA[k] = { name, cat: 'Cartes', w: sup ? 80.2 : 68.6, h: sup ? 57.1 : 53.3, face: 'dessus', dessus: (mdrv ? 51.3 : 29.5) + dz, holes: sup ? TROUS_SUP : EXTRA.uno.holes, pile: { sup, mdrv, ox, oy, dz },
    stl: mdrv ? 'stl/entretoise-driver-moteur-grove.stl' : 'stl/support-arduino-uno.stl', stlNom: mdrv ? 'l\'entretoise' : 'le support',
    src: (sup ? 'support de 80 × 57 × 6 mm (du commerce ou imprimé) : 4 vis M3 dans le châssis, puis 4 vis pour la carte ; perçages relevés sur la photo, à vérifier avant de percer' : '') + (sup && mdrv ? ' ; ' : '') + (mdrv ? 'contrôleur 108020103 fixé au-dessus du shield par une entretoise imprimée (8 vis M2 × 8), borniers des moteurs du côté de la prise USB (l\'entretoise accepte aussi l\'autre sens), environ ' + (sup ? '53' : '52') + ' mm de haut avec les borniers' : ''),
    pieces: z => (sup ? supUno(z) : []).concat(cartesUno(z + dz).concat(mdrv ? etageMdrv(z + dz) : []).map(q => [q[0] + ox, q[1] + oy, ...q.slice(2)])),
    draw: () => (sup ? supUnoSVG() : '') + '<g transform="translate(' + ox + ' ' + oy + ')">' + unoSVG() + (mdrv ? mdrvSVG() : '') + '</g>' };
});
// shield de puissance Cytron SHIELD-MDD10 (82,8 × 59,2 mm) sur la Uno, seul ou avec le shield Grove au-dessus ; broches et trous des cartes alignés : il dépasse de 19 mm du côté opposé à la prise USB et de 3 mm sur les côtés
// hauteurs : connecteurs 8,5 mm, borniers et condensateurs environ 11 mm, shield Grove 12,5 mm au-dessus (relevé du 24 décembre 2026) ; à vérifier au premier montage
const MDD = { x: 5, y: -2.8, w: 82.8, h: 59.2 }, etageMdd = z => [[0, 0, 82.8, 59.2, z + 15.1, 1.6, '#1f2a86', '#0f1650'], [12.8, 4.1, 47.4, 2.4, z + 16.7, 8.5, '#17181b', '#000'], [22, 52.8, 38.1, 2.4, z + 16.7, 8.5, '#17181b', '#000'], [1.5, 3, 9.6, 9.6, z + 16.7, 10, '#c9ced3', '#6f767d'], [1.5, 46.6, 9.6, 9.6, z + 16.7, 10, '#c9ced3', '#6f767d'], [3.4, 14.4, 8.4, 10, z + 16.7, 11, '#2b2d31', '#111'], [3.4, 24.6, 8.4, 10, z + 16.7, 11, '#2e9e5b', '#111'], [3.4, 34.8, 8.4, 10, z + 16.7, 11, '#2b2d31', '#111'], [54, 35, 8, 8, z + 16.7, 7, '#8f969c', '#5f666c']].map(q => [q[0] + MDD.x, q[1] + MDD.y, ...q.slice(2)]);
const MDD_ECART = 14.1, mddSVG = () => '<g transform="translate(' + MDD.x + ' ' + MDD.y + ')">' + DRAW.mdd10() + '</g>'; // écart entre les plaques du shield de puissance et du shield Grove
EXTRA.unoimg = { name: 'Uno et shield Grove (image)', cat: 'Cartes', cache: true, w: 68.6, h: 53.3, face: 'dessus', dessus: 30, src: '', holes: [], pile: { sup: false, mdrv: false, ox: 0, oy: 0, dz: 0.5 }, pieces: z => cartesUno(z + 0.5), draw: () => unoSVG() };
EXTRA.mddimg = { name: 'SHIELD-MDD10 (image)', cat: 'Cartes', cache: true, w: MDD.w, h: MDD.h, face: 'dessus', src: '', holes: [], draw: () => DRAW.mdd10() };
[['unomdd', false, false, 'Arduino Uno + shield de puissance MDD10'], ['unomddg', false, true, 'Arduino Uno + shield de puissance MDD10 + shield Grove'], ['unomddsup', true, false, 'Arduino Uno + shield de puissance MDD10, sur son support'], ['unomddgsup', true, true, 'Arduino Uno + shield de puissance MDD10 + shield Grove, sur son support']].forEach(([k, sup, grove, name]) => {
  const dy = sup ? 0.9 : 0, ox = sup ? PCB[0] : 0, oy = 2.8, dz = sup ? 2 : 0.5;
  EXTRA[k] = { name, cat: 'Cartes', cache: sup, w: ox + MDD.x + MDD.w, h: MDD.h, face: 'dessus', dessus: (grove ? 42.2 : 27.7) + dz, holes: (sup ? TROUS_SUP.map(q => [q[0], q[1] + dy, q[2]]) : EXTRA.uno.holes.map(q => [q[0] + ox, q[1] + oy, q[2]])), pile: { sup, mdrv: false, mdd: grove ? 'grove' : 'seul', ox, oy, dz },
    ...(grove ? { stl: '../vaublocks/pieces/plaque-isolante-mdd10-grove.stl', stlNom: 'la plaque isolante' } : sup ? { stl: 'stl/support-arduino-uno.stl', stlNom: 'le support' } : {}),
    src: 'Cytron SHIELD-MDD10, 2 moteurs de 10 A au plus, batterie de 7 à 30 V, 82,8 × 59,2 mm ; ' + (grove ? 'shield Grove au-dessus, avec une plaque isolante entre les deux' : 'modules branchés par fils') + ' ; hauteur approximative, environ ' + (grove ? '43' : '28') + ' mm' + (sup ? ' ; support de 80 × 57 × 6 mm, perçages relevés sur une photo, à vérifier' : ''),
    pieces: z => (sup ? supUno(z).map(q => [q[0], q[1] + dy, ...q.slice(2)]) : []).concat(cartesUno(z + dz).slice(0, 4).concat(etageMdd(z + dz), grove ? cartesUno(z + dz + MDD_ECART).slice(4) : []).map(q => [q[0] + ox, q[1] + oy, ...q.slice(2)])),
    draw: () => (sup ? '<g transform="translate(0 ' + dy + ')">' + supUnoSVG() + '</g>' : '') + '<g transform="translate(' + ox + ' ' + oy + ')">' + unoBas() + mddSVG() + (grove ? groveSVG() : '') + '</g>' };
});
// étage au-dessus de la Uno : '' (shield Grove), 'mdrv' (shield Grove et contrôleur I2C), 'mdd' (shield de puissance), 'mddg' (puissance et Grove)
const typeUno = (sup, etage) => ({ '': sup ? 'unosup' : 'uno', mdrv: sup ? 'unomdrvsup' : 'unomdrv', mdd: sup ? 'unomddsup' : 'unomdd', mddg: sup ? 'unomddgsup' : 'unomddg' }[etage]);
const optUno = k => (k === 'uno' ? { sup: false, mdrv: false, ox: 0, oy: 0 } : LIB[k].pile), etageUno = o => (o.mdrv ? 'mdrv' : o.mdd === 'grove' ? 'mddg' : o.mdd ? 'mdd' : '');
// Sharp GP2Y0A41SK0F debout, face vers l'avant (haut du dessin) : boîtier 29,5 × 13 × 13,5 mm, pattes au ras du dos, 2 trous Ø 3,2 à 37 mm (plan Sharp) ; prise vers le haut
const sharpBoites = z => [[0.75, 11.5, 44.5, 2, z - 3.75, 7.5, '#2b2b2b', '#000'], [8.25, 6.3, 29.5, 7.2, z - 6.5, 13, '#1a1a1a', '#000'], [8.6, 0, 7.5, 6.3, z - 4.2, 8.4, '#33302c', '#000'], [21, 0, 16.3, 6.3, z - 4.2, 8.4, '#33302c', '#000'], [17.95, 6.9, 10.1, 5.4, z + 6.5, 5.9, '#f3efe6', '#a9a193']];
const sharpDessus = (col, bo, trous) => '<rect x="0" y="13.5" width="46" height="19" rx="1" fill="' + col + '" stroke="' + bo + '" stroke-width="0.5"/>' + trous + sharpBoites(0).map(([x, y, w, h, , , c, b]) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="0.5" fill="' + c + '" stroke="' + b + '" stroke-width="0.3"/>').join('') + '<path d="M9.6 0.3h5.5" stroke="#8a3030" stroke-width="0.7"/><path d="M22 0.3h14.3" stroke="#3a5a9a" stroke-width="0.7"/>';
const rond = (x, y, d) => '<circle cx="' + x + '" cy="' + y + '" r="' + d / 2 + '" fill="#fff" stroke="#555" stroke-width="0.35"/>';
EXTRA.sharpmet = { name: 'Capteur Sharp debout, avec équerre métal MPSH02', cat: 'Modules Grove', w: 46, h: 32.5, face: 'dessus', dessus: 21.4, bordT: 13.5, emprise: [0, 13.5, 46, 19], debout: true, src: 'support Gotronic MPSH02 (code 31710), 46 × 19 × 17 mm, trous dessinés d\'après la photo : à mesurer, puis à percer avec « + Perçage »',
  pieces: z => [[0, 13.5, 46, 19, z, 1, '#2a2b2e', '#000'], [0, 13.5, 46, 1, z, 17, '#2a2b2e', '#000']].concat(sharpBoites(z + 9)), draw: () => sharpDessus('#3a3c40', '#000', [3.5, 10.4, 14.4, 31.6, 35.6, 42.5].map(x => rond(x, 23.5, 3)).join('') + rond(23, 23.5, 8)) };
EXTRA.sharpimp = { name: 'Capteur Sharp debout, avec équerre imprimée', cat: 'Modules Grove', w: 46, h: 32.5, face: 'dessus', dessus: 23.9, bordT: 13.5, emprise: [0, 13.5, 46, 19], debout: true, holes: [[8, 24.9, 3.2], [38, 24.9, 3.2]], src: 'équerre imprimée de 46 × 19 × 18 mm ; 2 vis M3 et écrous pour le capteur, 2 vis M3 dans le châssis ; il regarde vers l\'avant ; à essayer',
  pieces: z => [[0, 13.5, 46, 19, z, 3, '#5a9fd6', '#1b5688'], [0, 13.5, 46, 3, z, 18, '#5a9fd6', '#1b5688']].concat(sharpBoites(z + 11.5)), draw: () => sharpDessus('#5a9fd6', '#1b5688', rond(8, 24.9, 3.2) + rond(38, 24.9, 3.2)) };
// microrupteurs debout sur une équerre imprimée, pour servir de pare-chocs : galets vers l'avant (haut du dessin)
// X, Z : place de chaque carte ; r : carte tournée d'un demi-tour (connecteur à gauche), remontée de 2,8 mm pour que les deux galets soient à la même hauteur
// repère de la carte (bx, by) -> dessin : x = X + 40 - bx, hauteur = Z + 20 - by (r : x = X + bx, hauteur = Z + by) ; y : avant de l'équerre, 20,6 mm derrière l'avant du galet
const MSW = { y: 20.6, pied: 18, ep: 3, trou: 12 };
const MSWS = {
  microswd: { w: 49, H: 29, trous: [10, 39], goussets: [0.2, 46.3], cartes: [{ X: 5.5, Z: 6 }] },
  microsw2: { w: 96, H: 32, trous: [14, 38, 58, 82], goussets: [0.2, 46.75, 93.3], cartes: [{ X: 52.5, Z: 6 }, { X: 3.5, Z: 8.8, r: true }] } };
const mswX = (k, bx) => (k.r ? k.X + bx : k.X + 40 - bx), mswZ = (k, by) => (k.r ? k.Z + by : k.Z + 20 - by);
const mswPieces = (k, z) => [[0, 0, 40, 20, 0, 1.6, '#1565c0', '#0d47a1'], [2.4, 5, 5.6, 10, 1.6, 8, '#f3efe6', '#a9a193'], [18, 6.2, 20.2, 6.6, 1.6, 9.5, '#1f2226', '#000'], [29.3, 8, 2, 3, 11.1, 1.5, '#e53935']]
  .concat(Array.from({ length: 34 }, (_, i) => [34.1 - i * 0.5, 7.1, 0.5, 4.5, 11.6 + i * 0.185, 0.8, '#c9ced3']))
  .map(([bx, by, w, h, bz, e, col, bo]) => [Math.min(mswX(k, bx), mswX(k, bx + w)), MSW.y - bz - e, w, e, z + Math.min(mswZ(k, by), mswZ(k, by + h)), h, col, bo || col]);
[['microswd', 'Microrupteur debout (pare-chocs), avec équerre imprimée', 'réf. 102020143, carte de 40 × 20 mm vissée sur une équerre de 49 × 18 × 29 mm (3 vis M2 × 8 et écrous, puis 2 vis M3 dans le châssis) ; le galet avance de 20 mm devant l\'équerre, à 17 mm au-dessus du châssis ; équerre à essayer'],
  ['microsw2', 'Deux microrupteurs « moustaches » (gauche et droite), avec équerre imprimée', '2 × réf. 102020143, cartes en miroir sur une équerre de 96 × 18 × 32 mm (6 vis M2 × 8 et écrous, puis 4 vis M3 dans le châssis) ; galets à 54 mm l\'un de l\'autre, 20 mm devant l\'équerre et à 17 mm au-dessus du châssis ; équerre à essayer']].forEach(([type, name, src]) => {
  const M = MSWS[type], y = MSW.y, trait = 'stroke="#1b5688" stroke-width="0.5"';
  EXTRA[type] = { name, src, cat: 'Modules Grove', w: M.w, h: y + MSW.pied, face: 'dessus', dessus: M.H, bordT: y, emprise: [0, y, M.w, MSW.pied], debout: true, msw: M, holes: M.trous.map(x => [x, y + MSW.trou, 3.2]),
    pieces: z => [[0, y, M.w, MSW.pied, z, 3, '#5a9fd6', '#1b5688'], [0, y, M.w, 3, z, M.H, '#5a9fd6', '#1b5688']].concat(M.cartes.flatMap(k => mswPieces(k, z).concat([[mswX(k, 17.6) - 2.3, 0, 4.6, 4.6, z + mswZ(k, 8.6) - 2.8, 5.6, '#aab1b7', '#5f666c']]))),
    draw: () => '<rect x="0" y="' + y + '" width="' + M.w + '" height="' + MSW.pied + '" rx="1" fill="#5a9fd6" ' + trait + '/><rect x="0" y="' + y + '" width="' + M.w + '" height="3" fill="#2f7fc1"/>' + M.goussets.map(x => '<rect x="' + x + '" y="' + (y + 3) + '" width="2.5" height="14.5" fill="#2f7fc1"/>').join('') +
      M.cartes.map(k => mswPieces(k, 0).slice(0, 3).map(([x, y1, w, h, , , c, b]) => '<rect x="' + x + '" y="' + y1 + '" width="' + w + '" height="' + h + '" rx="0.4" fill="' + c + '" stroke="' + b + '" stroke-width="0.3"/>').join('') + '<path d="M' + mswX(k, 34) + ' ' + (y - 12) + 'L' + mswX(k, 17.6) + ' 2.3" stroke="#aeb5ba" stroke-width="0.9" stroke-linecap="round"/><circle cx="' + mswX(k, 17.6) + '" cy="2.3" r="2.3" fill="#b9c0c6" stroke="#5f666c" stroke-width="0.4"/>').join('') +
      M.trous.map(x => '<circle cx="' + x + '" cy="' + (y + MSW.trou) + '" r="1.6" fill="#fff" stroke="#1b5688" stroke-width="0.4"/>').join('') + (M.cartes.length > 1 ? [26, 70] : [24.5]).map(x => '<path d="M' + x + ' ' + (y + 16) + 'v-9.5m-3 3l3-3 3 3" fill="none" stroke="#fff" stroke-width="1"/>').join('') };
});
const LIB = {};
Object.keys(EXTRA).forEach(k => { LIB[k] = EXTRA[k]; });
Object.keys(TYPES).forEach(k => {
  const t = TYPES[k]; if (t.noLib) return;
  LIB['g_' + k] = { name: t.name, cat: t.servo ? 'Motorisation' : 'Modules Grove', w: t.w, h: t.h, face: 'dessus', saillie: [1.6, 1.6, 1.6], src: 'réf. ' + t.ref, draw: DRAW[k] };
});
// microrupteur (photos de l'enseignant) : boîtier de 11 mm debout sur la carte, levier et galet au-dessus. relief : [x, y, largeur, longueur, z, hauteur, couleur], z compté depuis le châssis
Object.assign(LIB.g_microsw, { dessus: 22, src: LIB.g_microsw.src + ' ; le galet arrive à 22 mm du châssis, côté connecteur : posé à plat, il détecte un appui par le dessus', galet: [17.6, 5.8, 11.4, 19.7, 2.3],
  relief: [[18, 6.2, 20.2, 6.6, 3, 9.5, '#1f2226'], [29.3, 8, 2, 3, 12.5, 1.5, '#e53935']]
    // levier incliné, en tranches fines qui se recouvrent : de la charnière (x 34,6) à l'axe du galet (x 17,6)
    .concat(Array.from({ length: 34 }, (_, i) => [34.1 - i * 0.5, 7.1, 0.5, 4.5, 13 + i * 0.185, 0.8, '#c9ced3', 1]))
    .concat([[15.3, 5.8, 4.6, 5.6, 17.4, 4.6, '#aab1b7']]) });
// capteurs hors Grove : le dessin de VAUBLOCKS comprend les fils et la fiche ; ici, la carte seule, avec son trou de fixation
// colonne : entretoise ronde sous le châssis ; sous = de la plaque au bas du capteur, sans entretoise ; vise, min, max = distance au sol (fabricants)
[['reflect', 25, 1.8, 18.1, 8.4, [[11.1, 4.2, 3.2]], { sous: 4.2, vise: 3, min: 1, max: 40 }], ['sen17', 16, 1, 28, 10, [[13, 5, 3.2]], { sous: 8, vise: 12, min: 10, max: 20, mini: 7 }], ['sen147', 16, 1, 37, 10, [[19.9, 5, 3.2]], { sous: 8.1, vise: 10, mini: 7 }], ['sharp', 17, 0, 44.5, 18.6, [[3.75, 6.5, 3.2], [40.75, 6.5, 3.2]]]].forEach(([k, x, y, w, h, holes, colonne]) => {
  const t = TYPES[k]; if (!t) return;
  LIB['g_' + k] = { name: t.name, cat: 'Modules Grove', w, h, face: colonne ? 'dessous' : 'dessus', holes, src: t.ref, draw: () => '<svg x="0" y="0" width="' + w + '" height="' + h + '" viewBox="' + [x, y, w, h].join(' ') + '">' + DRAW[k]() + '</svg>' };
  if (colonne) LIB['g_' + k].colonne = colonne;
  if (k === 'sen147') Object.assign(LIB.g_sen147, { perce: { fente: [26.95, 1.5, 9, 7], sort: 6.5 }, dessus: 8.5 }); // sur le châssis : le capteur descend dans une lumière de 9 × 7 mm
});
// servomoteurs couchés sur le flanc : axe de sortie horizontal, vers la roue (vue de dessus, axe vers le haut du dessin)
// cotes du plan Feetech FS90R : pattes 32,3 mm, corps 22,5 × 23,4 mm, axe à 11 mm du bout des pattes, dépassant de 3 mm ; épaisseur 12,1 mm, axe à mi-épaisseur
function servoCoucheSVG(body, edge, cont, mir) {
  const st = ' fill="' + body + '" stroke="' + edge + '" stroke-width="0.4"', c = cont ? '#ffc166' : '#fff', m = mir ? ' transform="translate(32.2 0) scale(-1 1)"' : '';
  let g = ['#6b4a2f', '#8a5a34', '#e8a23a'].map((f, i) => '<path d="M27 ' + (24.6 + i * 1.2) + 'h7.5" stroke="' + f + '" stroke-width="1"/>').join('');
  g += '<rect x="8.6" y="-3" width="4.8" height="3.4" fill="#f4f4f4" stroke="#8d979e" stroke-width="0.3"/>' + [9.8, 11, 12.2].map(x => '<path d="M' + x + ' -2.8V0" stroke="#8d979e" stroke-width="0.25"/>').join('');
  g += '<rect x="4.9" y="0" width="14.4" height="5" rx="0.6"' + st + '/><rect x="0" y="8.5" width="32.3" height="2.5" rx="0.4"' + st + '/><rect x="4.9" y="4.3" width="22.5" height="23.4" rx="0.8"' + st + '/><path d="M4.9 22h22.5" stroke="' + edge + '" stroke-width="0.4"/>';
  if (cont) g += '<rect x="6.6" y="20" width="19" height="6.6" rx="0.5" fill="#fff"/><path d="M6.6 21.2h19v4.9a.5 .5 0 0 1-.5 .5h-18a.5 .5 0 0 1-.5-.5z" fill="#15171a"/><text x="16.1" y="25.4"' + m + ' font-size="4.2" font-weight="bold" fill="#fff" text-anchor="middle">FS90R</text>'; // étiquette, comme sur le vrai
  return g + '<text x="16.1" y="17.6"' + (mir ? ' transform="translate(32.2 0) scale(-1 1)"' : '') + ' font-size="5" font-weight="bold" fill="' + c + '" text-anchor="middle">' + (cont ? '↻ 360°' : '∠ 180°') + '</text>';
}
Object.assign(LIB.g_servo, { w: 32.3, h: 27.7, axe: 6.05, arbre: 4.86, saillie: [3, 0], bouts: [[11, -2.5]], flanc: true, draw: mir => servoCoucheSVG('#1e88e5', '#0d5aa7', false, mir),
  src: 'DF9GMS (DFRobot SER0006), couché sur le flanc : épaisseur 12,5 mm ; pattes et axe repris du plan FS90R, à mesurer' });
Object.assign(LIB.g_cservo, { w: 32.3, h: 27.7, face: 'dessous', axe: 6.05, arbre: 4.86, saillie: [3, 0], bouts: [[11, -2.5]], flanc: true, draw: mir => servoCoucheSVG('#2440d0', '#12227e', true, mir),
  src: 'FS90R (Feetech), couché sur le flanc : épaisseur 12,1 mm, axe à 6 mm de la plaque ; plan du fabricant' });
// servomoteurs standards couchés sur le flanc (MG946R, FS5106R) : pattes 54 mm, axe à 17 mm du bout des pattes, axe à mi-épaisseur
// FS5106R : plan Feetech (spécification A/0 du 29/07/2021) : corps 40,15 × 20,15 × 37,2 mm, pattes 54 mm (trous Ø 4,5, entraxe 49,5 × 10),
// dessus des pattes à 28,55 mm et dessous à 25,9 mm de la base, cannelure 25 dents jusqu'à 42,85 mm, axe à 10,05 mm du bout du corps
// MG946R : 40,7 × 19,7 × 42,9 mm (Cytron) ; pattes et axe repris du FS5106R
const SERVO_STD = { true: { x0: 6.925, L: 40.15, H: 37.2, p0: 8.65, p1: 11.3, can: 5.65 }, false: { x0: 6.65, L: 40.7, H: 38, p0: 7.5, p1: 10.1, can: 5 } };
function servoStdSVG(cont, mir) {
  const st = ' fill="#26292d" stroke="#0e1012" stroke-width="0.4"', metal = cont ? '#f4f4f4' : '#d8b04a', d = SERVO_STD[cont];
  let g = ['#6b4a2f', '#c62828', '#e8a23a'].map((f, i) => '<path d="M47 ' + (32 + i * 1.4) + 'h8.5" stroke="' + f + '" stroke-width="1.2"/>').join('');
  g += '<rect x="14.1" y="' + (-d.can) + '" width="5.8" height="' + (d.can + 0.4) + '" fill="' + metal + '" stroke="#7d848b" stroke-width="0.3"/>' + [15.4, 17, 18.6].map(x => '<path d="M' + x + ' ' + (0.2 - d.can) + 'V0" stroke="#7d848b" stroke-width="0.3"/>').join('');
  g += '<rect x="0" y="' + d.p0 + '" width="54" height="' + (d.p1 - d.p0) + '" rx="0.5"' + st + '/><rect x="' + d.x0 + '" y="0" width="' + d.L + '" height="' + d.H + '" rx="1"' + st + '/><path d="M' + d.x0 + ' ' + d.p0 + 'h' + d.L + 'M' + d.x0 + ' ' + (d.H - 8) + 'h' + d.L + '" stroke="#4a5057" stroke-width="0.4"/>';
  return g + '<text x="27" y="20"' + (mir ? ' transform="translate(54 0) scale(-1 1)"' : '') + ' font-size="5.4" font-weight="bold" fill="' + (cont ? '#f57c00' : '#fff') + '" text-anchor="middle">' + (cont ? '↻ 360°' : '∠ 180°') + '</text><text x="27" y="26.4"' + (mir ? ' transform="translate(54 0) scale(-1 1)"' : '') + ' font-size="4" fill="#cfd6db" text-anchor="middle">' + (cont ? 'FS5106R' : 'MG946R') + '</text>';
}
[['servostd', 'Servomoteur standard 180° MG946R', false, 'dessus', 'MG946R (Cytron) : 40,7 × 19,7 × 42,9 mm, 55 g, pignons métal'], ['cservostd', 'Servomoteur standard à rotation continue FS5106R', true, 'dessous', 'FS5106R (Feetech, Gotronic 25840) : 41 × 20 × 38 mm, 40 g, 4,8 à 6 V']].forEach(([k, name, cont, face, quoi]) => {
  LIB[k] = { name, cat: 'Motorisation', w: 54, h: SERVO_STD[cont].H, face, axe: cont ? 10.075 : 10, dessus: cont ? 20.15 : 20, arbre: 5.8, saillie: [5, 0], bouts: [[17, -4]], flanc: true, src: quoi + ', couché sur le flanc ; axe cannelé 25 dents' + (cont ? ' ; cotes du plan Feetech (pattes 54 mm, trous Ø 4,5 à 49,5 × 10 mm, axe à 10,05 mm du bout du corps)' : ' ; pattes et position de l\'axe reprises du FS5106R, à mesurer'), draw: mir => servoStdSVG(cont, mir) };
});
// FS5106R couché dans son support imprimé (stl/support-servo-standard.stl) : portique de 72 × 23,6 × 10 mm sous les pattes,
// 4 vis M3 dans les pattes du servomoteur (entraxe 49,5 × 10), 2 vis M3 sur le châssis à 64 mm
function supServoStdSVG(mir) {
  let g = '<g transform="translate(9 0)">' + servoStdSVG(true, mir) + '</g>';
  g += '<g fill="#2f7fc1" stroke="#1b5688" stroke-width="0.3"><path d="M15.55 11.3H1.5L0 12.8V19.8L1.5 21.3H15.55zM56.45 11.3H70.5L72 12.8V19.8L70.5 21.3H56.45z"/><rect x="15.55" y="11.3" width="40.9" height="10"/></g>';
  g += [11.25, 60.75].map(x => '<path d="M' + x + ' 9V23" stroke="#9aa2a8" stroke-width="1.6"/><rect x="' + (x - 2.2) + '' + '" y="8.6" width="4.4" height="1.6" rx="0.5" fill="#9aa2a8" stroke="#5f676d" stroke-width="0.25"/>').join('');
  g += [4, 68].map(x => '<circle cx="' + x + '" cy="16.3" r="1.6" fill="#fff" stroke="#1b5688" stroke-width="0.3"/>').join('');
  return g + '<text x="36" y="18.1"' + (mir ? ' transform="translate(72 0) scale(-1 1)"' : '') + ' font-size="5" font-weight="bold" fill="#fff" text-anchor="middle">↻ 360°</text>';
}
LIB.supcservostd = { name: 'Support imprimé + servomoteur standard FS5106R', cat: 'Motorisation', w: 72, h: 37.2, face: 'dessous', axe: 10.075, dessus: 23.6, arbre: 5.8, saillie: [5, 0], bouts: [[26, -4]], flanc: true, stl: 'stl/support-servo-standard.stl', holes: [[4, 16.3, 3.2], [68, 16.3, 3.2]],
  src: 'servomoteur FS5106R couché (plan Feetech) ; support 72 × 23,6 × 10 mm, 4 vis M3 sur le servomoteur, 2 vis M3 à 64 mm sur le châssis ; jamais imprimé : à valider par un essai', draw: mir => supServoStdSVG(mir) };
// train avant directeur imprimé : dessin partagé avec VAUBLOCKS (trainAvantSVG dans grove-modules.js)
// bordT : distance entre l'avant du dessin et le bord du châssis ; emprise : partie de la platine vissée sous le châssis ; appui : milieu de l'essieu
[['train9', 'Train avant directeur imprimé + DF9GMS', false, 83, 59, [65, 77], 'stl/train-avant-df9gms.stl', 'servomoteur DF9GMS'], ['trainmg', 'Train avant directeur imprimé + MG946R', true, 100, 76, [82, 94], 'stl/train-avant-mg946r.stl', 'servomoteur MG946R']].forEach(([k, name, std, h, bordT, ys, stl, quoi]) => {
  LIB[k] = { name, cat: 'Motorisation', w: 176, h, face: 'dessous', haut: 45, avant: true, std, bordT, appui: [88, 35], emprise: [66, bordT, 44, 24], stl, stlNom: 'les pièces du train avant', holes: ys.flatMap(y => [[72, y, 3.2], [104, y, 3.2]]),
    src: quoi + ', 6 pièces imprimées, roues libres Ø 68, braquage 30° de chaque côté ; 4 vis M3 sous le châssis ; jamais imprimé : à valider par un essai', draw: () => trainAvantSVG(std) };
});
// milieu de l'appui au sol d'une roue folle ou d'un train avant
const appuiXY = c => { const L = LIB[c.type]; return toWorld(c, ...(L.appui || [L.w / 2, L.h / 2])); };
// servomoteur couché dans son support imprimé : les pattes du servomoteur se vissent sur la face avant du portique
function supServoSVG(cont, mir) {
  let g = '<g transform="translate(7.6 0)">' + (cont ? servoCoucheSVG('#2440d0', '#12227e', true, mir) : servoCoucheSVG('#1e88e5', '#0d5aa7', false, mir)) + '</g>';
  g += '<g fill="#2f7fc1" stroke="#1b5688" stroke-width="0.3"><path d="M7 11H1.5L0 12.5V17.5L1.5 19H7zM40.5 11H46L47.5 12.5V17.5L46 19H40.5z"/><rect x="6.75" y="11" width="34" height="8" fill-opacity="0.8"/></g>';
  g += [9.75, 37.75].map(x => '<path d="M' + x + ' 7.2V20.6" stroke="#9aa2a8" stroke-width="1.4"/><rect x="' + (x - 1.8) + '" y="7" width="3.6" height="1.5" rx="0.5" fill="#9aa2a8" stroke="#5f676d" stroke-width="0.25"/>').join('');
  g += [3.75, 43.75].map(x => '<circle cx="' + x + '" cy="15" r="1.6" fill="#fff" stroke="#1b5688" stroke-width="0.3"/>').join('');
  return g + '<text x="23.75" y="16.6"' + (mir ? ' transform="translate(47.5 0) scale(-1 1)"' : '') + ' font-size="4.6" font-weight="bold" fill="#fff" text-anchor="middle">' + (cont ? '↻ 360°' : '∠ 180°') + '</text>';
}
[['supservo', 'Support imprimé + servomoteur 180°', false, 'dessus', 'servomoteur DF9GMS (DFRobot SER0006) : pattes à mesurer'], ['supcservo', 'Support imprimé + servomoteur à rotation continue', true, 'dessous', 'servomoteur FS90R (Feetech)']].forEach(([k, name, cont, face, quoi]) => {
  LIB[k] = { name, cat: 'Motorisation', w: 47.5, h: 27.7, face, axe: 6.05, dessus: 15, arbre: 4.86, saillie: [3, 0], bouts: [[18.6, -2.5]], flanc: true, stl: 'stl/support-servo-9g.stl', holes: [[3.75, 15, 3.2], [43.75, 15, 3.2]],
    src: quoi + ' couché ; support 47,5 × 15 × 8 mm, 2 vis M3 à 40 mm sur le châssis, 2 vis M2 sur le servomoteur ; à valider par un essai', draw: mir => supServoSVG(cont, mir) };
});
// barrette 3 capteurs (carte 69 × 28 mm) sur son support réglable, vue de dessus, avant du robot vers le haut du dessin ; bord du châssis à 35,5 mm
function carte3SVG() { // carte seule, 69 × 28 mm, vue côté composants
  const C = 34.5;
  let g = [-23.7, 0, 23.7].map(d => '<rect x="' + (C + d - 2.9) + '" y="4.5" width="5.8" height="10.2" rx="0.6" fill="none" stroke="#9fb4c6" stroke-width="0.3" stroke-dasharray="1 0.7"/><circle cx="' + (C + d) + '" cy="15.8" r="1.5" fill="#e53935" stroke="#7f1010" stroke-width="0.25"/>').join('');
  g = '<path d="M5.1 0H63.9L69 5.1V28H0V5.1z" fill="#1b1d20" stroke="#000" stroke-width="0.4"/>' + g + '<rect x="48" y="20.4" width="7.6" height="5" rx="0.3" fill="#34383d"/><rect x="16.1" y="20.8" width="6.8" height="6.8" rx="0.5" fill="#2a7fc9" stroke="#174a82" stroke-width="0.3"/><circle cx="19.5" cy="24.2" r="1.7" fill="#d9dee2"/><path d="M18.2 24.2h2.6" stroke="#6f777e" stroke-width="0.5"/>';
  g += '<rect x="28.6" y="25" width="13" height="2.6" fill="#0c0d0f"/>' + [-5.1, -2.5, 0, 2.5, 5.1].map(d => '<path d="M' + (35 + d) + ' 26V32" stroke="#d9a520" stroke-width="0.7"/>').join('');
  return g;
}
function ligne3SVG() {
  const bl = '#2f7fc1', st = ' stroke="#1b5688" stroke-width="0.3"'; let g = carte3SVG();
  g += '<g fill="' + bl + '"' + st + '><path d="M4.5 30.5H64.5V49.5H4.5z"/><rect x="5.5" y="27" width="58" height="3.5"/><rect x="0" y="19.8" width="12" height="10.7"/><rect x="57" y="19.8" width="12" height="10.7"/></g><path d="M4.5 35.5H64.5" stroke="#fff" stroke-width="0.4" stroke-dasharray="1.6 1"/>';
  g += [4.15, 64.85].map(x => '<circle cx="' + x + '" cy="23.8" r="2.6" fill="#b9c0c6" stroke="#5f676d" stroke-width="0.3"/>').join('') + [10.5, 58.5].map(x => '<rect x="' + (x - 2.7) + '" y="24" width="5.4" height="3" rx="0.6" fill="#b9c0c6" stroke="#5f676d" stroke-width="0.3"/>').join('');
  return g + [9.5, 59.5].map(x => '<circle cx="' + x + '" cy="43.5" r="1.6" fill="#fff" stroke="#1b5688" stroke-width="0.3"/>').join('') + '<text x="34.5" y="44.8" font-size="4" font-weight="bold" fill="#fff" text-anchor="middle">3 capteurs de ligne</text>';
}
// bord : distance entre l'avant du dessin et le bord du châssis ; emprise : partie posée sur le châssis
LIB.ligne3 = { name: 'Support réglable + barrette 3 capteurs de ligne', cat: 'Modules Grove', w: 69, h: 49.5, face: 'dessous', bord: 35.5, sous: 15.1, capt: [5, 5, 59, 10], emprise: [4.5, 35.5, 60, 14], holes: [[9.5, 43.5, 3.2], [59.5, 43.5, 3.2]], stl: 'stl/support-ligne-3-capteurs.stl', stlNom: 'les deux pièces du support',
  src: 'carte à 3 capteurs TCRT5000, 69 × 28 mm (à mesurer) ; support en deux pièces, 2 vis M3 à 50 mm sur le châssis ; se place à l\'avant, contre un bord droit', draw: ligne3SVG };
// barre : cotes d'une barrette posée sans support. l, h, ep : carte ; capt : capteurs [x, y, largeur, longueur], hc : leur épaisseur ; vis ; min : plus petite entretoise (composants du dos) ; fiches : place des fiches des fils ; peigne : broches
const BARRE5 = { nom: 'HW-871', l: 96, h: 20, ep: 1.8, hc: 6, sous: 7.8, min: 4, col: '#2a6fb8', vis: [[15.5, 16], [80.5, 16]], capt: [4.2, 24, 48, 72, 91.8].map(x => [x - 3, 0.3, 6, 10.2]), fiches: [38.5, 20, 19, 15], peigne: [38.5, 17, 19, 2.5] };
const BARRE3 = { nom: '3 capteurs', l: 69, h: 28, ep: 1.6, hc: 7.3, sous: 8.9, min: 7, col: '#1b1d20', vis: [[4.5, 23.8], [64.5, 23.8]], capt: [10.8, 34.5, 58.2].map(x => [x - 2.9, 4.5, 5.8, 10.2]), fiches: [28, 28, 15, 15], peigne: [28.6, 25, 13, 2.6] };
const visBarre = B => B.vis.map(v => '<circle cx="' + v[0] + '" cy="' + v[1] + '" r="3.25" fill="#5a9fd6" stroke="#1b5688" stroke-width="0.3"/><circle cx="' + v[0] + '" cy="' + v[1] + '" r="1.6" fill="#fff"/>').join(''), fichesSVG = f => '<rect x="' + f[0] + '" y="' + f[1] + '" width="' + f[2] + '" height="' + f[3] + '" rx="1" fill="#2b2d31" fill-opacity="0.35" stroke="#111" stroke-width="0.4" stroke-dasharray="1.6 1"/>';
// dos d'une barrette posée sur la plaque, capteurs vers le sol : ils se devinent en pointillés
const dosBarre = B => '<rect width="' + B.l + '" height="' + B.h + '" rx="0.6" fill="' + B.col + '" stroke="#0c2f52" stroke-width="0.3"/>' + B.capt.map(q => '<rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="0.6" fill="none" stroke="#cfe3f5" stroke-width="0.35" stroke-dasharray="1 0.7"/>').join('') + '<rect x="' + B.peigne[0] + '" y="' + B.peigne[1] + '" width="' + B.peigne[2] + '" height="' + B.peigne[3] + '" fill="#0c0d0f"/>' + B.vis.map(v => '<circle cx="' + v[0] + '" cy="' + v[1] + '" r="2.75" fill="#b9c0c6" stroke="#5f676d" stroke-width="0.3"/>').join('') + fichesSVG(B.fiches);
LIB.ligne3nue = { name: 'Barrette 3 capteurs de ligne', cat: 'Modules Grove', w: 69, h: 28, face: 'dessous', entre: true, barre: BARRE3, holes: BARRE3.vis.map(v => [...v, 3.2]), src: 'carte à 3 capteurs TCRT5000, 69 × 28 mm, sans support ; 2 encoches à 60 mm de centre à centre (mesuré), 2 vis M3', draw: () => carte3SVG() + visBarre(BARRE3) + fichesSVG(BARRE3.fiches), dos: () => carte3SVG() + BARRE3.vis.map(v => '<circle cx="' + v[0] + '" cy="' + v[1] + '" r="2.75" fill="#b9c0c6" stroke="#5f676d" stroke-width="0.3"/>').join('') + fichesSVG(BARRE3.fiches) };
LIB.ligne5 = { name: 'Barrette 5 capteurs de ligne (HW-871)', cat: 'Modules Grove', w: 96, h: 23.6, face: 'dessous', entre: true, barre: BARRE5, dos: () => dosBarre(BARRE5), holes: [[15.5, 16, 3.2], [80.5, 16, 3.2]], src: 'Funduino HW-871, carte 96 × 20 mm + broches ; 2 trous oblongs de 21 × 4 mm à 65 mm de centre à centre (mesurés), leur axe à 4 mm du bord côté broches (relevé sur photo), 2 vis M3', draw: () => '<svg x="0" y="0" width="96" height="23.6" viewBox="28 6 96 23.6">' + DRAW.line5() + '</svg>' + visBarre(BARRE5) + fichesSVG(BARRE5.fiches) };
// HW-871 sur son support réglable : même équerre que la barrette 3 capteurs, porte-capteurs vissé dans les fentes ; sous : capteurs de 6 mm sous un circuit de 1,8 mm
function ligne5SVG() {
  const bl = '#2f7fc1', st = ' stroke="#1b5688" stroke-width="0.3"';
  let g = '<svg x="0" y="0" width="96" height="20" viewBox="28 6 96 20">' + DRAW.line5() + '</svg>';
  g += '<g fill="' + bl + '"' + st + '><path d="M18 22.7H78V41.7H18z"/><rect x="9" y="19.2" width="78" height="3.5"/><rect x="9" y="12" width="12" height="10.7"/><rect x="75" y="12" width="12" height="10.7"/></g><path d="M18 27.7H78" stroke="#fff" stroke-width="0.4" stroke-dasharray="1.6 1"/>';
  g += [15.5, 80.5].map(x => '<circle cx="' + x + '" cy="16" r="2.6" fill="#b9c0c6" stroke="#5f676d" stroke-width="0.3"/>').join('') + [24, 72].map(x => '<rect x="' + (x - 2.7) + '" y="16.2" width="5.4" height="3" rx="0.6" fill="#b9c0c6" stroke="#5f676d" stroke-width="0.3"/>').join('');
  return g + [23, 73].map(x => '<circle cx="' + x + '" cy="35.7" r="1.6" fill="#fff" stroke="#1b5688" stroke-width="0.3"/>').join('') + '<text x="48" y="37" font-size="4" font-weight="bold" fill="#fff" text-anchor="middle">5 capteurs de ligne</text>';
}
LIB.supligne5 = { name: 'Support réglable + barrette 5 capteurs de ligne (HW-871)', cat: 'Modules Grove', w: 96, h: 41.7, face: 'dessous', bord: 27.7, sous: 14, capt: [1.2, 0.3, 93.6, 10.2], emprise: [18, 27.7, 60, 14], holes: [[23, 35.7, 3.2], [73, 35.7, 3.2]], stl: 'stl/support-ligne-5-capteurs.stl', stlNom: 'les deux pièces du support',
  src: 'Funduino HW-871, 96 × 20 mm (mesurée) ; support en deux pièces, 2 vis M3 à 50 mm sur le châssis ; se place à l\'avant, contre un bord droit', draw: ligne5SVG };
// Maker Line (Cytron, 64 × 28,6 mm) sur la même équerre, porte-capteur de modeles/sources/build9.py ; vis : hauteur de la vis de réglage au-dessus de la carte
// sous : de cette vis au bas des capteurs (carte de 1,6 mm, puis 3 mm de composants, à mesurer) ; vise, min, max : distance au sol (fabricant : 4 à 40 mm)
function makerLineSVG() {
  const st = ' stroke="#1b5688" stroke-width="0.3"';
  let g = '<svg x="0" y="0" width="64" height="35" viewBox="24 1 64 35">' + DRAW.mline() + '</svg><g fill="#2f7fc1"' + st + '><path d="M2 32.6H62V51.6H2z"/><rect x="3" y="29.1" width="58" height="3.5"/><rect x="3" y="21.8" width="14" height="10.8"/><rect x="47" y="21.8" width="14" height="10.8"/></g><path d="M2 37.6H62" stroke="#fff" stroke-width="0.4" stroke-dasharray="1.6 1"/>';
  g += [10.25, 53.75].map(x => '<circle cx="' + x + '" cy="25.6" r="2.8" fill="#b9c0c6" stroke="#5f676d" stroke-width="0.3"/>').join('') + [8, 56].map(x => '<rect x="' + (x - 2.7) + '" y="26.1" width="5.4" height="3" rx="0.6" fill="#b9c0c6" stroke="#5f676d" stroke-width="0.3"/>').join('');
  return g + [7, 57].map(x => '<circle cx="' + x + '" cy="45.6" r="1.6" fill="#fff" stroke="#1b5688" stroke-width="0.3"/>').join('') + '<text x="32" y="47" font-size="4" font-weight="bold" fill="#fff" text-anchor="middle">Maker Line</text>';
}
LIB.supmline = { name: 'Support réglable + Maker Line (5 capteurs de ligne)', cat: 'Modules Grove', w: 64, h: 51.6, face: 'dessous', bord: 37.6, vis: 10.2, sous: 14.8, vise: 8, min: 4, max: 40, capt: [9, 5, 46, 5], emprise: [2, 37.6, 60, 14], holes: [[7, 45.6, 3.2], [57, 45.6, 3.2]], stl: 'stl/support-maker-line.stl', stlNom: 'les deux pièces du support',
  src: 'Cytron MAKER-LINE, 64 × 28,6 mm (fiche du fabricant) ; support en deux pièces, 2 vis M3 à 50 mm sur le châssis ; se place à l\'avant, contre un bord droit ; à essayer', draw: makerLineSVG };
// la même sans support : fentes à 43,5 mm, axe à 3 mm du bord arrière (fiche du fabricant) ; min : DEL, interrupteur et bouton dépassent de 6 mm ; vise, solMin, solMax : distance au sol
const BARREMK = { nom: 'Maker Line', l: 64, h: 28.6, ep: 1.6, hc: 3, sous: 4.6, min: 7, vise: 8, solMin: 4, solMax: 40, col: '#6a2c91', vis: [[10.25, 25.6], [53.75, 25.6]], capt: [12, 22, 32, 42, 52].map(x => [x - 1.7, 5.6, 3.4, 3.4]), fiches: [20.5, 28.6, 23, 15], peigne: [20.5, 24.5, 23, 2.5] };
const carteMK = () => '<svg x="0" y="0" width="64" height="35" viewBox="24 1 64 35">' + DRAW.mline() + '</svg>';
LIB.mlinenue = { name: 'Maker Line (5 capteurs de ligne)', cat: 'Modules Grove', w: 64, h: 28.6, face: 'dessous', entre: true, barre: BARREMK, holes: BARREMK.vis.map(v => [...v, 3.2]), src: 'Cytron MAKER-LINE, 64 × 28,6 mm, sans support ; 2 fentes de 3 mm à 43,5 mm de centre à centre (fiche du fabricant), 2 vis M3 ; voit la ligne de 4 à 40 mm du sol', draw: () => carteMK() + visBarre(BARREMK) + fichesSVG(BARREMK.fiches), dos: () => carteMK() + BARREMK.vis.map(v => '<circle cx="' + v[0] + '" cy="' + v[1] + '" r="2.75" fill="#b9c0c6" stroke="#5f676d" stroke-width="0.3"/>').join('') + fichesSVG(BARREMK.fiches) };
// Maker Drive (Cytron, 35,56 × 43,18 mm) à 8 mm du châssis, sur un cadre imprimé à 4 entretoises (modeles/sources/build10.py) ou 4 entretoises du commerce ; hauteurs des composants estimées
LIB.supmkdrive = { name: 'Contrôleur Maker Drive (2 moteurs), sur 4 entretoises', cat: 'Modules Grove', w: 37.5, h: 45.1, face: 'dessus', dessus: 19.6, holes: [[3.5, 3.5, 3.2], [34, 3.5, 3.2], [3.5, 41.6, 3.2], [34, 41.6, 3.2]], stl: 'stl/support-maker-drive.stl', stlNom: 'le cadre à 4 entretoises',
  src: 'Cytron MAKER-DRIVE, 35,56 × 43,18 mm (fiche du fabricant) ; 4 vis M3 × 16 et 4 écrous, à travers la carte, le cadre et le châssis ; carte à 8 mm du châssis ; à essayer',
  pieces: z => [[0.5, 0.5, 36.5, 5, z, 2, '#5a9fd6', '#1b5688'], [0.5, 39.6, 36.5, 5, z, 2, '#5a9fd6', '#1b5688'], [0.5, 5.5, 5, 34.1, z, 2, '#5a9fd6', '#1b5688'], [32, 5.5, 5, 34.1, z, 2, '#5a9fd6', '#1b5688']]
    .concat([[0, 0], [30.5, 0], [0, 38.1], [30.5, 38.1]].map(([x, y]) => [x + 0.3, y + 0.3, 6.4, 6.4, z + 2, 6, '#5a9fd6', '#1b5688']), [[0.96, 0.96, 35.56, 43.18, z + 8, 1.6, '#6a2c91', '#3e1757'], [27.6, 7.5, 8.4, 10, z + 9.6, 10, '#2b2d31', '#111'], [27.6, 17.7, 8.4, 10, z + 9.6, 10, '#2e9e5b', '#111'], [27.6, 27.9, 8.4, 10, z + 9.6, 10, '#2b2d31', '#111'], [18, 31, 6, 6, z + 9.6, 6, '#c9ced3', '#6f767d'], [3.2, 15, 2.5, 15.5, z + 9.6, 8.5, '#d9a520', '#7a5a10']]),
  draw: () => '<path fill-rule="evenodd" d="M0.5 0.5H37V44.6H0.5zM5.5 5.5V39.6H32V5.5z" fill="#5a9fd6" stroke="#1b5688" stroke-width="0.4"/><svg x="0.96" y="0.96" width="35.56" height="43.18" viewBox="24 1 35.56 43.18">' + DRAW.mkdrive() + '</svg>' };
// sortie des câbles : 1 cm réservé derrière ces moteurs, seuls ou avec support (demande de l'enseignant, 1er janvier 2027)
const FILS = 10; [['fit0564', 15.5], ['g16', 15.5], ['wt751', 25], ['gm25nu', 25], ['gm25', 25], ['supfit', 15.5], ['supfitar', 15.5], ['supg16', 15.5], ['supg16ar', 15.5], ['supwt', 25], ['supwtar', 25], ['supgmar', 25]].forEach(([k, l]) => { const L = LIB[k]; L.fils = { x: L.bouts[0][0] - l / 2, y: L.h, w: l, h: FILS }; });
const filsSVG = c => { const q = LIB[c.type].fils; if (!q) return ''; const f = (d, k) => '<path d="M' + (q.x + q.w / 2 + d) + ' ' + q.y + 'c' + d + ' 3 ' + -d + ' 5 ' + d + ' 8.5" stroke="' + k + '" fill="none" stroke-width="0.9" stroke-linecap="round"/>'; return '<g class="fils" pointer-events="none"><rect x="' + q.x + '" y="' + q.y + '" width="' + q.w + '" height="' + q.h + '" fill="#f0a030" fill-opacity="0.16" stroke="#c77700" stroke-width="0.4" stroke-dasharray="1.6 1.2"/>' + (c.prise && LIB[c.type].prise ? '' : f(-1.6, '#c62828') + f(1.6, '#222')) + '</g>'; };
const AVEC_SUPPORT = { g_microsw: 'microswd', g_ultra: 'ultrad', g_sharp: 'sharpimp', g_servo: 'supservo', g_cservo: 'supcservo', cservostd: 'supcservostd', fit0564: 'supfit', g16: 'supg16', wt751: 'supwt' };
// cartes Cytron pour micro:bit : cotes et trous des fiches du fabricant ; hauteurs estimées, à mesurer
LIB.mbreka = { name: 'REKA:BIT + micro:bit', cat: 'Cartes', w: 103.8, h: 71.8, face: 'dessus', dessus: 21, microbit: true, holes: [[4, 11.6, 3.2], [99.6, 11.6, 3.2], [4, 59.8, 3.2], [99.6, 59.8, 3.2]],
  src: 'Cytron : 103,8 × 71,8 mm, 4 vis M3 ; commande 2 moteurs et 4 servomoteurs, alimentation de 3,6 à 6 V (coupleur 4 piles), prises Grove en 3,3 V ; posée sur des entretoises de 5 mm, hauteur totale à mesurer', draw: () => window.VM_CARTES.reka(),
  carte3d: { col: '#c4161c', pied: 5, pcb: [[0, 0, 103.8, 71.8]], blocs: [[12.2, 0, 9.2, 14.4, 11, '#1c1d20'], [25.2, 34.6, 54, 12.6, 9, '#26282c'], [83.9, 2.2, 10, 7.6, 8, '#1b1b1b'], [94.4, 17, 8.6, 10.4, 10, '#26282c'], [94.4, 31, 8.6, 10.4, 10, '#26282c']].concat([17.4, 31.3, 45.1, 58.7, 72.7, 86.6].map(x => [x - 5.3, 62.4, 10.6, 7, 6, '#f2eee6'])) } };
LIB.mbsumo = { name: 'SUMO:BIT + micro:bit', cat: 'Cartes', w: 125, h: 80, face: 'dessus', dessus: 35, microbit: true, holes: [[2.65, 3, 3.2], [122.35, 3, 3.2], [2.65, 43.25, 3.2], [122.35, 43.25, 3.2]],
  src: 'Cytron : 125 × 80 mm, 4 vis M3 ; commande 2 moteurs, batterie de 7 à 25 V ; l\'avant du robot est du côté des capteurs, en bas du dessin ; cartes de puissance sous la carte : posée ici sur des entretoises de 15 mm, hauteurs à mesurer', draw: () => window.VM_CARTES.sumo(),
  carte3d: { col: '#d8232a', pied: 15, pcb: [[0, 11.5, 125, 68.5], [109.7, 0, 15.3, 11.5], [0, 0, 36.1, 11.5]], blocs: [[34, 35.8, 57.6, 12.6, 9, '#26282c'], [93.4, 11.8, 14, 14, 13, '#dfe2e5'], [0, 29, 8.4, 10, 11, '#dcdcdc'], [6.2, 2, 8, 5.4, 8, '#1b1b1b']].concat([12.9, 22.5, 32, 41.6, 83.2, 92.7, 102.2, 111.7].map(x => [121.1 - x, 62, 7.8, 10.4, 8, '#1b1b1b'])) } };
const BANQUES = { libG: ['Cartes', 'Alimentation', 'Modules Grove'], libD: ['Motorisation'] }; // électronique à gauche, mécanique à droite
// dans chaque famille, rangement par fonction (puis ordre alphabétique)
const FN = [['Pour le sumo', ['lame100', 'lame150']], ['Lumière', ['g_light']], ['Température et humidité', ['g_temp', 'g_dht']], ['Eau, sol et son', ['g_moist', 'g_water', 'g_sound']], ['Présence et mouvement', ['g_pir', 'g_pirmini']], ['Distance et obstacles', ['g_ultra', 'ultrad', 'g_sharp', 'sharpimp', 'sharpmet']], ['Suivi de ligne', ['g_line', 'g_reflect', 'g_sen17', 'g_sen147', 'ligne3nue', 'ligne3', 'ligne5', 'supligne5', 'mlinenue', 'supmline']],
  ['Appui et contact', ['g_button', 'g_switch', 'g_microsw', 'microswd', 'microsw2', 'g_touch']], ['Réglage et direction', ['g_pot', 'g_joy']], ['Signal lumineux', ['g_led', 'g_ledbar']], ['Affichage', ['g_disp4', 'g_lcd']], ['Signal sonore', ['g_buzzer']], ['Commutation', ['g_relay']], ['Infrarouge', ['g_irem', 'g_irrec']], ['Commande de moteurs', ['g_mdrv', 'supmkdrive']],
  ['Moteurs', ['tt', 'fit0564', 'g16', 'wt751', 'gm25nu', 'gm25', 'g_servo', 'g_cservo', 'servostd', 'cservostd']], ['Moteurs avec support imprimé', ['supfit', 'supfitar', 'supg16', 'supg16ar', 'supwt', 'supwtar', 'supgmar', 'supservo', 'supcservo', 'supcservostd']], ['Roues', ['wheel28', 'wheel32', 'wheel3222', 'wheel3320', 'wheel42', 'wheelwt', 'wheel43', 'wheel60', 'wheel64', 'wheel', 'wheel69', 'wheel70', 'wheel80']], ['Direction', ['train9', 'trainmg']], ['Roues folles', ['folle950', 'folle952', 'follen20', 'follew420', 'caster']]];
// modules Grove rarement utiles sur un robot : rangés derrière le bouton « Autres modules »
const AUTRES = ['g_rfid', 'g_ruban', 'g_light', 'g_temp', 'g_dht', 'g_moist', 'g_water', 'g_sound', 'g_pir', 'g_pirmini', 'g_touch', 'g_pot', 'g_joy', 'g_ledbar', 'g_disp4', 'g_lcd', 'g_relay', 'g_irem'];
const fnOf = k => FN.findIndex(([, l]) => l.includes(k));

// ---------- état ----------
let S, uid = 0, sel = null, undo = [], redo = [], redoDe = '', vb = null, drag = null;
const nid = p => p + (++uid);
function blank() { return { name: 'mon-robot', chassis: { shape: 'rect', L: 150, W: 100, r: 10, t: 3 }, holes: [], slots: [], comps: [], fix: true }; }
function comp(type, x, y, rot, face) { return { id: nid('c'), type, x, y, rot: rot || 0, face: face || LIB[type].face }; }
const TEMPLATES = {
  // moteurs TT posés sur la plaque, face au ras du bord, pattes en T côté intérieur ; roue folle Pololu 952 avec ses deux cales fournies (1,6 + 3,2 mm)
  deuxroues: () => ({ name: 'robot-2-roues', chassis: { shape: 'rrect', L: 160, W: 120, r: 12, t: 3 }, fix: true, slots: [],
    holes: [[8, 8], [152, 8], [8, 112], [152, 112]].map(([x, y]) => ({ id: nid('h'), x, y, d: 3.2 })).concat([{ id: nid('h'), x: 75, y: 60, d: 6 }]),
    comps: [comp('tt', 20, 0), { ...comp('tt', 20, 96.4, 180), mir: true }, comp('wheel', 3.6, -29), comp('wheel', 3.6, 123), { ...comp('folle952', 127.85, 52.4), cale: 4.8 }, comp('uno', 86, 33.3), comp('aa4', 12, 28.6, 270)] }),
  quatreroues: () => ({ name: 'robot-4-roues', chassis: { shape: 'rect', L: 190, W: 120, r: 0, t: 3 }, fix: true, slots: [],
    holes: [[6, 60], [184, 60]].map(([x, y]) => ({ id: nid('h'), x, y, d: 3.2 })),
    comps: [comp('tt', 20, 0), { ...comp('tt', 100, 0), mir: true }, { ...comp('tt', 20, 96.4, 180), mir: true }, comp('tt', 100, 96.4, 180), comp('wheel', 3.6, -29), comp('wheel', 121.4, -29), comp('wheel', 3.6, 123), comp('wheel', 121.4, 123), comp('uno', 104, 33.3), comp('aa4', 24, 31)] }),
  rond: () => ({ name: 'robot-rond', chassis: { shape: 'circle', L: 190, W: 190, r: 0, t: 3 }, fix: true,
    slots: [{ id: nid('s'), x: 60.5, y: 11, w: 69, h: 28 }, { id: nid('s'), x: 60.5, y: 151, w: 69, h: 28 }],
    holes: [{ id: nid('h'), x: 78, y: 95, d: 6 }],
    comps: [comp('tt', 78.9, 41), comp('tt', 41.1, 125.4, 180), comp('wheel', 62.5, 12), comp('wheel', 62.5, 152), { ...comp('folle952', 162, 84.85, 90), cale: 4.8 }, { ...comp('folle952', 12.8, 84.85, 90), cale: 4.8 }, comp('uno', 89, 67.2), comp('lipo45', 39, 56, 90)] }),
  // moteurs dos à dos sous la plaque, face avant du support au ras du bord ; roues Ø 42 centrées sur l'axe
  // (le dessus des supports reste libre pour les têtes de vis ; passage des fils entre les deux moteurs)
  suiveur: () => ({ name: 'suiveur-de-ligne', mission: 'suiveur', chassis: { shape: 'rrect', L: 160, W: 100, r: 6, t: 3 }, fix: true, slots: [],
    holes: [{ id: nid('h'), x: 26.5, y: 50, d: 10 }],
    comps: [comp('supg16', 8, 0), comp('supg16', 8, 65, 180), comp('wheel42', 5.25, -21), comp('wheel42', 5.25, 102), { ...comp('follew420', 118.2, 24.65, 90), cale: 8.75 }, comp('uno', 87, 23.3), comp('lipo45', 47, 16, 90), comp('ligne3', 146, 15.5, 90)] }),
  dragster: () => ({ name: 'dragster', mission: 'dragster', chassis: { shape: 'rrect', L: 180, W: 100, r: 6, t: 3 }, fix: true, slots: [],
    holes: [{ id: nid('h'), x: 26.5, y: 50, d: 10 }],
    comps: [comp('supfit', 8, 0), comp('supfit', 8, 56, 180), comp('wheel42', 5.25, -21), comp('wheel42', 5.25, 102), { ...comp('follew420', 153.2, 24.65, 90), cale: 7 }, comp('uno', 87, 23.3), comp('lipo45', 47, 16, 90)] }),
  // direction : train avant directeur à l'avant (à droite du plan), propulsion par deux servomoteurs FS5106R ; longueur 198 mm, largeur 176 mm ; direction : DF9GMS
  voiture: () => ({ name: 'voiture-a-direction', chassis: { shape: 'rrect', L: 125, W: 96, r: 4, t: 3 }, fix: true, slots: [],
    holes: [{ id: nid('h'), x: 70, y: 48, d: 10 }],
    comps: [{ ...comp('cservostd', 4, 0), face: 'dessous' }, { ...comp('cservostd', 4, 58, 180), mir: true, face: 'dessous' }, comp('wheel70', -14, -13), comp('wheel70', -14, 98), comp('train9', 101, -40, 90), comp('uno', 22, 1), comp('lipo45', 25, 60)] }),
  // sumo : base simple ; les capteurs, le contrôleur de moteurs et la lame sont à choisir par l'élève, guidé par les conseils
  sumo: () => ({ name: 'robot-sumo', mission: 'sumo', chassis: { shape: 'rect', L: 170, W: 100, r: 6, t: 3 }, fix: true, slots: [], holes: [],
    comps: [comp('supwtar', 1, 0), comp('supwtar', 1, 64, 180), comp('wheelwt', 2.5, -32), comp('wheelwt', 2.5, 102), { ...comp('follew420', 114, 24.65, 90), cale: 16.5 }, comp('uno', 81, 23.3), comp('lipo45', 45, 16, 90)] }),
  vide: () => blank()
};

// ---------- géométrie des éléments ----------
function dims(c) { const L = LIB[c.type], r = c.rot % 180 !== 0; return { w: r ? L.h : L.w, h: r ? L.w : L.h }; }
function toWorld(c, px, py) { // point du dessin du composant -> plan
  const L = LIB[c.type]; if (c.mir) px = L.w - px; // servomoteur couché sur l'autre flanc
  switch (c.rot) {
    case 90: return [c.x + L.h - py, c.y + px];
    case 180: return [c.x + L.w - px, c.y + L.h - py];
    case 270: return [c.x + py, c.y + L.w - px];
    default: return [c.x + px, c.y + py];
  }
}
function compTransform(c) { return placeTransform(c) + (c.mir ? ' translate(' + LIB[c.type].w + ' 0) scale(-1 1)' : ''); }
function placeTransform(c) {
  const L = LIB[c.type];
  switch (c.rot) {
    case 90: return 'translate(' + (c.x + L.h) + ' ' + c.y + ') rotate(90)';
    case 180: return 'translate(' + (c.x + L.w) + ' ' + (c.y + L.h) + ') rotate(180)';
    case 270: return 'translate(' + c.x + ' ' + (c.y + L.w) + ') rotate(270)';
    default: return 'translate(' + c.x + ' ' + c.y + ')';
  }
}
function fixHoles() { return trousPieces().concat(S.coque ? coque().vis.map((p, i) => ({ id: 'coque_' + i, comp: 'coque', x: p[0], y: p[1], d: 3.2 })) : []); }
function trousPieces() {
  if (!S.fix) return [];
  const out = [];
  S.comps.forEach(c => (LIB[c.type].holes || []).forEach(([x, y, d], i) => { const p = toWorld(c, x, y); out.push({ id: c.id + '_f' + i, comp: c.id, x: p[0], y: p[1], d }); }));
  return out;
}
function fixSlots() { // fentes des pattes en T
  if (!S.fix) return [];
  return ouvertures().concat(S.comps.flatMap(c => (LIB[c.type].slots || (LIB[c.type].perce && c.face !== 'dessous' ? [LIB[c.type].perce.fente] : [])).map(([x, y, w, h], i) => { const a = toWorld(c, x, y), b = toWorld(c, x + w, y + h); return { id: c.id + '_s' + i, comp: c.id, x: Math.min(a[0], b[0]), y: Math.min(a[1], b[1]), w: Math.abs(a[0] - b[0]), h: Math.abs(a[1] - b[1]), r: 0.3 }; })));
}
// capteurs de ligne : oeil [[x, y]…] de chaque capteur, d'après les dessins ; prise [x, y, sens] : où arrive le câble et de quel côté il repart
const CAPT = {
  ligne3: { oeil: [10.8, 34.5, 58.2].map(x => [x, 10]), prise: [34.5, 49.5, 'y'] }, ligne3nue: { oeil: [10.8, 34.5, 58.2].map(x => [x, 10]), prise: [34.5, 40, 'y'] }, ligne5: { oeil: [4.2, 24, 48, 72, 91.8].map(x => [x, 5.3]), prise: [48, 33, 'y'] }, supligne5: { oeil: [4.2, 24, 48, 72, 91.8].map(x => [x, 5.3]), prise: [48, 41.7, 'y'] },
  mlinenue: { oeil: [12, 22, 32, 42, 52].map(x => [x, 7.3]), prise: [32, 41, 'y'] }, supmline: { oeil: [12, 22, 32, 42, 52].map(x => [x, 7.3]), prise: [32, 51.6, 'y'] }, g_line: { oeil: [[14.3, 10]], prise: [0, 10, 'x'] }, g_reflect: { oeil: [[16, 4.2]], prise: [0, 4.2, 'x'] }, g_sen17: { oeil: [[24.5, 5]], prise: [0, 5, 'x'] }, g_sen147: { oeil: [[30.9, 5]], prise: [0, 5, 'x'] }
};
const OUV = { l: 14, p: 8 }; // passage d'une fiche Grove ou de fils Dupont, un par un
const avecOuv = c => c.type && CAPT[c.type] && c.face === 'dessous';
function ouvertures(sansPlace) { // une ouverture par capteur de ligne sous la plaque, au plus près de sa prise, à un endroit libre des deux côtés
  if (!S.fix || sansPlaque()) return []; const l = S.comps.filter(c => avecOuv(c) && c.ouv !== false); if (!l.length) return [];
  const bord = G.outlinePoly(S.chassis), trous = trousPieces().concat(S.holes).map(h => ({ x: h.x - h.d / 2, y: h.y - h.d / 2, w: h.d, h: h.d })).concat(S.slots), out = [], touche = (a, b, m) => a.x < b.x + b.w + m && a.x + a.w + m > b.x && a.y < b.y + b.h + m && a.y + a.h + m > b.y;
  l.forEach(c => {
    const [px0, py0, sens] = CAPT[c.type].prise, gene = S.comps.filter(k => k !== c && !LIB[k.type].wheel).map(boite), soi = boite(c); let ok = null;
    for (const d of [3, 8, 14, 22, 32]) { for (const k of [0, 10, -10, 20, -20, 30, -30, 40, -40]) {
      const z = sens === 'y' ? zone(c, px0 + k - OUV.l / 2, py0 + d, OUV.l, OUV.p) : zone(c, px0 - d - OUV.p, py0 + k - OUV.l / 2, OUV.p, OUV.l), m = 3;
      const P = [0, 0.5, 1].flatMap(u => [0, 0.5, 1].map(v => [z.x - m + u * (z.w + 2 * m), z.y - m + v * (z.h + 2 * m)]));
      if (P.every(p => G.pointInPoly(p, bord)) && !trous.some(q => touche(z, q, 2)) && !gene.some(q => touche(z, q, 0.5)) && !out.some(q => touche(z, q, 2)) && !(sens === 'x' && touche(z, soi, 0))) { ok = z; break; }
    } if (ok) break; }
    if (ok) out.push({ id: c.id + '_o', cable: c.id, x: R2(ok.x), y: R2(ok.y), w: R2(ok.w), h: R2(ok.h), r: 1.5 }); else if (sansPlace) sansPlace.push(c);
  }); return out;
}
const ouvTools = e => { if (!avecOuv(e)) return ''; const q = e.ouv === false ? null : ouvertures().find(o => o.cable === e.id); return '<div class="btns" style="margin-top:8px"><button type="button" data-ouv="non" aria-pressed="' + (e.ouv !== false) + '">' + (e.ouv !== false ? '☑' : '☐') + ' Ouverture pour les câbles</button>' + (q ? '<button type="button" data-ouv="libre">La régler</button>' : '') + '</div><p class="hint">' + (e.ouv === false ? 'Pas d\'ouverture automatique : il faut une découpe pour remonter les câbles vers la carte.' : q ? 'Percée automatiquement près de la prise (14 × 8 mm) : c\'est le rectangle rouge du plan. Fais-le glisser pour le déplacer.' : 'Pas de place libre près de la prise.') + '</p>'; };
// ligne noire de la piste : quels capteurs la voient
const lignes = () => reperes().filter(e => e.g === 'ligne');
const surLigne = p => lignes().some(e => { const l = Math.hypot(e.w, e.h) || 1, u = ((p[0] - e.x) * e.w + (p[1] - e.y) * e.h) / l, d = Math.abs((p[0] - e.x) * e.h - (p[1] - e.y) * e.w) / l; return u >= 0 && u <= l && d <= e.ep / 2; });
const yeux = () => S.comps.filter(c => CAPT[c.type] && !c.cache).map(c => ({ c, p: CAPT[c.type].oeil.map(q => toWorld(c, q[0], q[1])) }));
const pisteSVG = () => lignes().map(e => '<path d="M' + e.x + ' ' + e.y + 'l' + e.w + ' ' + e.h + '" stroke="#111" stroke-width="' + e.ep + '" opacity="0.62" fill="none" pointer-events="none"/>').join('');
const yeuxSVG = () => (!lignes().length || masque ? '' : yeux().flatMap(o => o.p).map(p => { const v = surLigne(p); return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" fill="' + (v ? '#ff3b30' : '#fff') + '" fill-opacity="' + (v ? 1 : 0.55) + '" stroke="' + (v ? '#fff' : '#00838f') + '" stroke-width="0.8" pointer-events="none"/>'; }).join(''));
const lireYeux = () => { const l = yeux(); return l.length ? '<ul style="margin:6px 0 0;padding-left:18px">' + l.map(o => '<li>' + LIB[o.c.type].name + ' : <strong>' + o.p.map(p => (surLigne(p) ? '●' : '○')).join(' ') + '</strong></li>').join('') + '</ul><p class="hint">● voit la ligne, ○ ne la voit pas.</p>' : '<p class="hint">Ajoute un capteur de ligne pour voir s\'il est au-dessus.</p>'; };
const plate = () => ({ chassis: S.chassis, holes: S.holes, slots: S.slots.concat(fixSlots()), fixHoles: fixHoles() });
const chH = () => (S.chassis.shape === 'circle' ? S.chassis.L : S.chassis.W);

// supports arrière : une roue creuse entoure le réducteur ; une roue ordinaire se monte plus loin, sur l'axe nu (nu : diamètre de l'axe, y : face du réducteur)
const entoure = (roue, moteur) => [].concat(roue.arbre).includes(moteur.arbre);
const monte = (roue, moteur) => entoure(roue, moteur) || !!(moteur.nu && [].concat(roue.arbre).includes(moteur.nu.arbre));
// axe de sortie : tronçons [y début, y fin] dans le repère du moteur, diamètre ; face : réducteur qui dépasse des supports arrière [y, rayon, couleur]
const axeMoteur = L => (!L.axe ? null : { d: typeof L.arbre === 'number' ? L.arbre : L.nu.arbre, x: L.bouts[0][0], l: L.nu ? [[L.nu.y - 10, L.nu.y]] : [[-L.saillie[0], 0]].concat(L.saillie[1] ? [[L.h, L.h + L.saillie[1]]] : []), nez: L.nu ? [L.nu.y, L.nu.arbre === 4 ? 12.5 : 6, L.nu.arbre === 4 ? '#a9b0b6' : '#d9b45a'] : null });
const boutNu = M => [M.bouts[0][0], M.nu.y - 5], boutDe = (roue, M) => (M.nu && !entoure(roue, M) ? boutNu(M) : M.bouts[0]), boutsDe = M => (M.nu ? M.bouts.concat([boutNu(M)]) : M.bouts);
const dansBoite = (p, x) => { const d = dims(x); return p[0] > x.x && p[0] < x.x + d.w && p[1] > x.y && p[1] < x.y + d.h; };
const axeNom = a => (Array.isArray(a) ? 'de ' + a.filter(v => v > 0).join(' ou ') + ' mm' : /^creux/.test(a) ? 'de 3 mm, réducteur dans la roue (creux de ' + a.slice(5) + ' mm au moins)' : a === 'wt' ? 'de 4 mm, moteur Ø 25 tenu par l\'arrière (roue qui l\'entoure)' : a === 4.86 ? 'cannelé de petit servomoteur (9 g)' : a === 5.8 ? 'cannelé de servomoteur standard (25 dents)' : 'de ' + a + ' mm');
// ---------- hauteur de la roue folle ----------
// hauteur du dessous de la plaque au niveau des roues motrices (supports moteur dont la hauteur d'axe est connue)
const fmt2 = v => String(Math.round(v * 100) / 100).replace('.', ',');
function rideHeight() {
  for (const m of S.comps) {
    const L = LIB[m.type]; if (!L.axe) continue;
    const a = toWorld(m, L.bouts[0][0], L.h / 2); let b;
    const w = S.comps.find(x => { return LIB[x.type].wheel && monte(LIB[x.type], L) && dansBoite(b = toWorld(m, ...boutDe(LIB[x.type], L)), x); });
    if (w) { const D = LIB[w.type].w; return { H: m.face === 'dessous' ? D / 2 + L.axe : D / 2 - L.axe - S.chassis.t, D, a, b }; }
  }
  return null;
}
function casterState(c) { // manque > 0 : il faut une cale plus épaisse
  const L = LIB[c.type], r = L.haut && c.face === 'dessous' && tient(c) ? rideHeight() : null; if (!r) return null;
  const q = appuiXY(c), x = q[0] - r.a[0], y = q[1] - r.a[1], ux = r.b[0] - r.a[0], uy = r.b[1] - r.a[1];
  const dist = Math.abs(x * uy - y * ux) / Math.hypot(ux, uy), manque = r.H - L.haut - (c.cale || 0);
  return { ...r, manque, cale: Math.max(0, Math.round((r.H - L.haut) * 100) / 100), angle: dist > 1 ? Math.atan(manque / dist) * 180 / Math.PI : 0 };
}
// un élément tient au châssis si ses trous de fixation (ou, sans trous, son centre) sont sur la plaque ; une roue tient si son moteur tient
let contour = null; // contour du châssis, recalculé à chaque affichage
const surPlaque = (x, y) => G.pointInPoly([x, y], contour || (contour = G.outlinePoly(S.chassis)));
function tient(c) {
  const L = LIB[c.type]; if (L.wheel) { const m = motorOf(c); return !!m && tient(m); }
  if (L.holes) return L.holes.every(h => surPlaque(...toWorld(c, h[0], h[1]))); const d = dims(c); return surPlaque(c.x + d.w / 2, c.y + d.h / 2);
}
const CAPTEURS = { min: 6.2, max: 17.4, ideal: 3 }; // LIB[...].sous : des vis de réglage au bas des capteurs
function reglage(c) {
  const q = rideHeight(), haut = c.face === 'dessous' ? 0 : S.chassis.t + 3, H = q ? q.H : 28, sous = LIB[c.type].sous;
  const w = Math.max(CAPTEURS.min, Math.min(CAPTEURS.max, H + haut - sous - (LIB[c.type].vise || CAPTEURS.ideal)));
  return { w, haut, sol: H + haut - w - sous, connu: !!q };
}
function ligneInfo(e) {
  if (!LIB[e.type].bord) return ''; const q = reglage(e);
  return (q.connu ? '<br><strong>Réglage : ' + fmt(q.w) + ' mm</strong> entre le haut de l\'équerre et les deux vis → capteurs à ' + fmt(q.sol) + ' mm du sol.' : '<br>Place un moteur et sa roue pour connaître le réglage en hauteur.') + '<br>L\'équerre va ' + (e.face === 'dessous' ? 'sous' : 'sur') + ' le châssis, les capteurs devant.' +
    '<br><a href="' + LIB[e.type].stl + '" download style="color:#006a70;font-weight:600">Télécharger les deux pièces (STL)</a>';
}
// barrette HW-871 seule sous la plaque : 2 entretoises rondes ; sous : circuit de 1,8 mm + capteurs de 6 mm ; min : broches et composants du dos loin de la plaque ;
// fiches : place des fiches des fils derrière la carte ; d : diamètre limité à 6,5 mm par les DEL de la carte. Hauteur choisie (cale) ou calculée pour des capteurs à 3 mm du sol
const ENTRE = { fiches: [38.5, 20, 19, 15], sous: 7.8, min: 4, max: 40, d: 6.5, trou: 3.4, vis: [8, 10, 12, 16, 20, 25, 30, 35, 40, 45, 50] };
function lameH() { const q = rideHeight(); return cent(Math.max(8, Math.min(90, (q ? q.H : 30) - LAME.garde))); } // de la plaque au bas de la lame
const extruder = (pts, t) => G.plateTriangles({ chassis: { shape: 'libre', L: 0, W: 0, r: 0, t, pts: pts.map(p => ({ x: p[0], y: p[1], r: 0, f: 0 })) }, holes: [], slots: [] }).map(f => f.map(p => [p[0], -p[1], p[2]])); // x, y du profil gardés (repère retourné)
const lameProfil = T => [[0, -T], [3.5, -T], [LAME.av + 3.5, 0], [LAME.av, 0]];
function lameTriangles(w, T) { // [x, y, z] : x sur la largeur, y de l'avant vers l'arrière, z = 0 contre la plaque
  const { av, pied, ep } = LAME, prof = (P, x, l) => extruder(P, l).map(f => f.map(p => [x + p[2], p[0], p[1]]));
  const base = G.plateTriangles({ chassis: { shape: 'rect', L: w, W: pied, r: 0, t: ep }, holes: [[15, 8], [w - 15, 8], [w / 2 - 15, 11.4], [w / 2 + 15, 11.4]].map(([x, y], i) => ({ id: i, x, y: pied - y, d: 3.2 })), slots: [] }).map(f => f.map(p => [p[0], av + p[1], p[2] - ep]));
  const nerf = [[av + 1, -1], [av + pied - 0.5, -1], [av + pied - 0.5, -ep - 0.5], [2.6, -T + 1]];
  return [base, prof(lameProfil(T), 0, w), ...[0.5, w / 2 - 1.5, w - 3.5].map(x => prof(nerf, x, 3))].flatMap(versDehors);
}
function volume(t) { return t.reduce((v, [a, b, c]) => v + (a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6, 0); }
const versDehors = t => (volume(t) < 0 ? t.map(f => [f[0], f[2], f[1]]) : t);
function lameSTL(w, T) { return G.stlBinary(lameTriangles(w, T).map(f => f.map(p => [p[0], p[1], p[2] + T])), 'lame'); }
// équerre du télémètre : semelle 50 × 18 × 3, paroi 50 × 28 × 3 avec fenêtre pour les soudures et 3 trous M2
function equerreTriangles() {
  const sem = G.plateTriangles({ chassis: { shape: 'rect', L: 50, W: 18, r: 0, t: 3 }, holes: [10, 40].map((x, i) => ({ id: i, x, y: 18 - 11.4, d: 3.2 })), slots: [] });
  const par = G.plateTriangles({ chassis: { shape: 'rect', L: 50, W: 28, r: 0, t: 3 }, holes: [[47.8 - 0.4, 15.5], [17, 26], [18, 5]].map((p, i) => ({ id: i, x: p[0], y: 28 - p[1], d: 2.2 })), slots: [{ id: 9, x: 7, y: 28 - 23, w: 36, h: 15, r: 1 }] }).map(f => f.map(p => [p[0], 3 - p[2], p[1]]));
  return versDehors(sem).concat(versDehors(par));
}
function equerreSharp() { // semelle 46 × 19 × 3, paroi 46 × 18 × 3, trous du capteur à 37 mm, à 11,5 mm de haut
  const sem = G.plateTriangles({ chassis: { shape: 'rect', L: 46, W: 19, r: 0, t: 3 }, holes: [8, 38].map((x, i) => ({ id: i, x, y: 19 - 11.4, d: 3.2 })), slots: [] });
  const par = G.plateTriangles({ chassis: { shape: 'rect', L: 46, W: 18, r: 0, t: 3 }, holes: [4.5, 41.5].map((x, i) => ({ id: i, x, y: 18 - 11.5, d: 3.2 })), slots: [] }).map(f => f.map(p => [p[0], 3 - p[2], p[1]]));
  return versDehors(sem).concat(versDehors(par));
}
// équerre à un ou deux microrupteurs : semelle et paroi de 3 mm, une fenêtre pour les soudures et 3 trous M2 par carte, goussets contre les chocs
function equerreMicrosw(type) {
  const { w, H, trous, goussets, cartes } = MSWS[type], { pied, ep } = MSW;
  const sem = G.plateTriangles({ chassis: { shape: 'rect', L: w, W: pied, r: 0, t: ep }, holes: trous.map((x, i) => ({ id: i, x, y: pied - MSW.trou, d: 3.2 })), slots: [] });
  const par = G.plateTriangles({ chassis: { shape: 'rect', L: w, W: H, r: 0, t: ep }, holes: cartes.flatMap((k, n) => [[10, 0], [40, 10], [10, 20]].map((p, i) => ({ id: 10 * n + i, x: mswX(k, p[0]), y: H - mswZ(k, p[1]), d: 2.2 }))),
    slots: cartes.map((k, n) => ({ id: 90 + n, x: Math.min(mswX(k, 3), mswX(k, 37)), y: H - Math.max(mswZ(k, 4), mswZ(k, 16)), w: 34, h: 12, r: 1 })) }).map(f => f.map(p => [p[0], ep - p[2], p[1]]));
  const gousset = x => extruder([[ep - 0.5, ep - 0.5], [pied - 0.5, ep - 0.5], [ep - 0.5, H - 1]], 2.5).map(f => f.map(p => [x + p[2], p[0], p[1]]));
  return [sem, par, ...goussets.map(gousset)].flatMap(versDehors);
}
function lameInfo(e) {
  if (LIB[e.type].msw) return (LIB[e.type].msw.cartes.length > 1 ? '<br>Moustaches : le galet de gauche sent un choc à gauche, celui de droite un choc à droite, les deux ensemble un choc de face. Branche-les sur deux connecteurs différents. Pose l\'avant de l\'équerre au bord du châssis. Fais partir les câbles sur les côtés : ils ne doivent pas avancer plus loin que les galets.' : '<br>Pare-chocs : pose l\'avant de l\'équerre au bord du châssis, le galet dépasse de 20 mm. Fais partir le câble sur le côté : il ne doit pas avancer plus loin que le galet.') + '<br>Impression : semelle sur le plateau, sans support.';
  const L = LIB[e.type]; if (L.pile) return (L.pile.mdd ? '<br>Les borniers de la batterie et des moteurs sont du côté de la prise USB' + (L.pile.mdd === 'grove' ? ', cachés sous le shield Grove : serre leurs fils avant de le poser' : '') + '. Vérifie le + et le − avant de brancher la batterie : une inversion détruit le shield.' : '') + (L.pile.sup && (L.pile.mdrv || L.pile.mdd === 'grove') ? '<br><a href="stl/support-arduino-uno.stl" download style="color:#006a70;font-weight:600">Télécharger le support (STL)</a>' : '') + '<br>Avec les fils branchés, prévois un peu plus haut.'; if (e.type === 'supmkdrive') return '<br>Borniers vers le bord du châssis : on y visse la batterie et les moteurs sans rien démonter. Vérifie le + et le − avant de brancher la batterie.<br>Le cadre se remplace par 4 entretoises M3 de 8 à 10 mm.'; if (L.pieces) return '<br>Prise vers le haut, capteur vers l\'avant : 4 à 30 cm.' + (e.type === 'sharpmet' ? ' Les trous de l\'équerre ne sont pas percés tout seuls.' : ''); if (L.debout) return '<br>Connecteur vers le haut, transducteurs vers l\'avant.'; if (!L.lame) return '';
  const q = rideHeight(); return '<br>Hauteur : ' + fmt(lameH(e)) + ' mm' + (q ? ', le bas de la lame à ' + LAME.garde + ' mm du sol.' : '. Place un moteur et sa roue pour la calculer.') + '<br>Impression : debout, la semelle sur le plateau (à l\'envers).';
}
const unoTools = e => { if (e.type !== 'uno' && !LIB[e.type].pile) return ''; const o = optUno(e.type); return '<div class="btns" style="margin-bottom:6px"><button type="button" data-uno="sup">' + (o.sup ? 'Enlever le support de la carte' : 'Mettre la carte sur son support') + '</button>' + { '': [['mdrv', 'Empiler le contrôleur de moteurs I2C dessus'], ['mdd', 'Remplacer par le shield de puissance MDD10']], mdrv: [['', 'Enlever le contrôleur de moteurs']], mdd: [['mddg', 'Ajouter le shield Grove au-dessus'], ['', 'Revenir au shield Grove seul']], mddg: [['mdd', 'Enlever le shield Grove'], ['', 'Enlever le shield de puissance']] }[etageUno(o)].map(([v, t]) => '<button type="button" data-uno="' + (v || (o.mdrv ? 'mdrv' : 'grove')) + '" data-etage-uno="' + v + '">' + t + '</button>').join('') + '</div>'; };
const pieceTools = e => (LIB[e.type].lame || LIB[e.type].debout && e.type !== 'sharpmet' ? '<div class="btns"><button type="button" data-piecestl="1">Télécharger ' + (LIB[e.type].lame ? 'la lame' : 'l\'équerre') + ' (STL)</button></div>' : '');
function entretoise(c) {
  const B = LIB[c.type].barre, q = rideHeight(), t = S.chassis.t;
  if (c.face !== 'dessous') { // posée sur la plaque : à plat si tous ses capteurs dépassent du bord, sinon ils butent dessus
    const P = G.outlinePoly(S.chassis), bute = B.capt.some(k => [0, 0.5, 1].some(u => [0, 0.5, 1].some(v => G.pointInPoly(toWorld(c, k[0] + k[2] * u, k[1] + k[3] * v), P)))), h = bute ? B.hc : 0, l = t + h + B.ep + 2.9;
    return { h, auto: h, bute, dessus: true, choisie: false, sol: q ? q.H + t + h - B.hc : null, vis: ENTRE.vis.find(v => v >= l) || Math.ceil(l) };
  }
  const auto = q ? Math.max(B.min, Math.min(ENTRE.max, Math.round((q.H - B.sous - (B.vise || CAPTEURS.ideal)) * 2) / 2)) : B.min + 1, h = c.cale || auto, l = t + h + B.ep + 2.9;
  return { h, auto, choisie: !!c.cale, sol: q ? q.H - h - B.sous : null, vis: ENTRE.vis.find(v => v >= l) || Math.ceil(l) };
}
function colonne(c) { // petit capteur de ligne vissé sous le châssis : une entretoise le descend à la bonne distance du sol
  if (c.face !== 'dessous' && LIB[c.type].perce) { const q = rideHeight(); return { h: 0, auto: 0, choisie: false, sol: q ? q.H + S.chassis.t - LIB[c.type].perce.sort : null, vis: 10 }; }
  const q = rideHeight(), k = LIB[c.type].colonne, a = q ? Math.round((q.H - k.sous - k.vise) * 2) / 2 : 5, auto = Math.max(k.mini || 0, a < 2 ? 0 : Math.min(ENTRE.max, a)), h = c.cale || auto, l = S.chassis.t + h + 1.6 + 2.9;
  return { h, auto, choisie: !!c.cale, sol: q ? q.H - h - k.sous : null, vis: ENTRE.vis.find(v => v >= l) || Math.ceil(l) };
}
function colonneInfo(e) {
  const k = LIB[e.type].colonne; if (!k) return ''; if (e.face !== 'dessous' && !LIB[e.type].perce) return '<br>Pour voir le sol, passe-le dessous.'; const q = colonne(e);
  if (e.face !== 'dessous') return '<br>Le capteur traverse le châssis par une lumière de 9 × 7 mm, percée avec le trou de vis' + (S.chassis.t >= LIB[e.type].perce.sort ? ' ; châssis trop épais, il ne dépasse pas.' : '.') + (q.sol === null ? '' : ' Capteur à ' + fmt(q.sol) + ' mm du sol (distance à régler par un essai).');
  return (q.h ? '<br><strong>1 entretoise ronde de ' + fmt(q.h) + ' mm</strong> (Ø ' + fmt(ENTRE.d) + ', trou M3), 1 vis M3 × ' + q.vis + ' et 1 écrou.' : '<br>Vissé directement sous la plaque.') + (q.sol === null ? '<br>Place un moteur et sa roue pour calculer la hauteur.' : ' Capteur à ' + fmt(q.sol) + ' mm du sol' + (k.min ? ' (prévu : ' + k.min + ' à ' + k.max + ' mm).' : ' (distance à régler par un essai).'));
}
function colonneTools(e) {
  if (!LIB[e.type].colonne || e.face !== 'dessous') return ''; const q = colonne(e);
  return '<div class="row one"><label class="f">Hauteur de l\'entretoise (mm)<input type="number" min="0" max="' + ENTRE.max + '" step="0.5" data-edit="cale" value="' + q.h + '"></label></div><div class="btns">' + (q.choisie && q.h !== q.auto ? '<button type="button" data-cale="0">Remettre la hauteur calculée (' + fmt(q.auto) + ' mm)</button>' : '') + (q.h ? '<button type="button" data-entrestl="1">Télécharger 2 entretoises (STL)</button>' : '') + '</div>';
}
function entretoiseInfo(e) {
  if (!LIB[e.type].entre) return ''; const q = entretoise(e);
  if (q.dessus) return q.bute ? '<br>⚠ Ses capteurs butent sur la plaque : avance-la jusqu\'à ce qu\'ils dépassent du bord.' : '<br>Posée à plat sur le châssis, capteurs vers le sol devant le bord : 2 vis M3 × ' + q.vis + ' et 2 écrous.' + (q.sol === null ? '' : ' Capteurs à ' + fmt(q.sol) + ' mm du sol.');
  return '<br><strong>2 entretoises rondes de ' + fmt(q.h) + ' mm</strong> (Ø ' + fmt(ENTRE.d) + ' au plus, trou M3) entre la plaque et la carte, 2 vis M3 × ' + q.vis + ' et 2 écrous dans les fentes.' + (q.sol === null ? '<br>Place un moteur et sa roue pour calculer leur hauteur.' : ' Capteurs à ' + fmt(q.sol) + ' mm du sol.');
}
function entretoiseTools(e) {
  if (!LIB[e.type].entre || e.face !== 'dessous') return ''; const q = entretoise(e);
  return '<div class="row one"><label class="f">Hauteur des entretoises (mm)<input type="number" min="' + LIB[e.type].barre.min + '" max="' + ENTRE.max + '" step="0.5" data-edit="cale" value="' + q.h + '"></label></div><div class="btns">' +
    (q.choisie && q.h !== q.auto ? '<button type="button" data-cale="0">Remettre la hauteur calculée (' + fmt(q.auto) + ' mm)</button>' : '') + '<button type="button" data-entrestl="1">Télécharger les 2 entretoises (STL)</button></div>';
}
function entretoiseSTL(h) {
  const t = G.plateTriangles({ chassis: { shape: 'circle', L: ENTRE.d, W: ENTRE.d, r: 0, t: h }, holes: [{ id: 0, x: ENTRE.d / 2, y: ENTRE.d / 2, d: ENTRE.trou }], slots: [] });
  return G.stlBinary(t.concat(t.map(f => f.map(p => [p[0] + ENTRE.d + 6, p[1], p[2]]))), 'entretoises');
}
// rectangle du dessin -> rectangle du plan
function zone(c, x, y, w, h) { const a = toWorld(c, x, y), b = toWorld(c, x + w, y + h); return { x: Math.min(a[0], b[0]), y: Math.min(a[1], b[1]), w: Math.abs(a[0] - b[0]), h: Math.abs(a[1] - b[1]) }; }
// ---------- équilibre ----------
// masses approximatives en grammes (modules Grove : 8 g)
const MASSE = { g_reflect: 1, g_sen17: 10, g_sen147: 10, g_sharp: 4, sharpmet: 16, sharpimp: 11, microswd: 19, microsw2: 37, lame100: 35, lame150: 52, ultrad: 20, uno: 50, unosup: 62, unomdrv: 92, unomdrvsup: 104, unomdd: 62, unomddg: 93, unomddsup: 74, unomddgsup: 105, aa22: 107, aa4: 107, lipo45: 55, lipo25: 53, pile9: 45, secours: 113, tt: 32, fit0564: 20, g16: 20, wt751: 90, gm25nu: 90, supwt: 100, supwtar: 104, supgmar: 104, gm25: 100, wheelwt: 50, wheel3222: 21.5, wheel3320: 22, supfit: 28, supg16: 28, supfitar: 29, supg16ar: 29, g_servo: 9, g_cservo: 9, supservo: 13, supcservo: 13, supcservostd: 46, ligne3: 22, ligne3nue: 12, ligne5: 15, supligne5: 26, mlinenue: 15, supmline: 32, supmkdrive: 20, caster: 25, folle950: 4, folle952: 6, follen20: 10, follew420: 20, servostd: 55, cservostd: 40, train9: 95, trainmg: 140, mbreka: 70, mbsumo: 130 };
const haute = c => { const L = LIB[c.type]; if (L.entre) return c.face === 'dessous' ? entretoise(c).h + L.barre.sous : entretoise(c).h + L.barre.ep + 5; if (L.lame) return lameH(c); if (L.colonne && c.face === 'dessous') return colonne(c).h + L.colonne.sous; if (L.colonne && !L.dessus) return L.colonne.sous; return L.dessus || L.haut && L.haut + (c.cale || 0) || (L.flanc ? 12.1 : HAUT[c.type] || 10); };
function centreGravite() {
  const t = S.chassis.t, m = G.plateArea(plate()) * t / 1000 * 1.24; const o = G.centroide(G.outlinePoly(S.chassis)); let M = m, X = m * o[0], Y = m * o[1], Z = m * t / 2;
  S.comps.filter(tient).forEach(c => { const L = LIB[c.type], d = dims(c), k = MASSE[c.type] || (L.wheel ? L.w * L.h * 0.018 : 8), mo = L.wheel && motorOf(c), z = mo ? (mo.face === 'dessous' ? -LIB[mo.type].axe : t + LIB[mo.type].axe) : haute(c) / 2 * (c.face === 'dessous' ? -1 : 1) + (c.face === 'dessous' ? 0 : t);
    M += k; X += k * (c.x + d.w / 2); Y += k * (c.y + d.h / 2); Z += k * z; });
  return { x: X / M, y: Y / M, z: Z / M };
}
// robot posé au sol, en trois dimensions : une seule position, montrée par la vue de côté et par la vue de face
// points qui peuvent toucher le sol, [x, y, z, appui ?] ; z = 0 sous la plaque
function pointsBas() {
  const P = G.outlinePoly(S.chassis).map(q => [q[0], q[1], 0, false]);
  S.comps.filter(tient).forEach(c => { const L = LIB[c.type], d = dims(c), coins = (k, z, a) => [[k.x, k.y], [k.x + k.w, k.y], [k.x, k.y + k.h], [k.x + k.w, k.y + k.h]].forEach(q => P.push([q[0], q[1], z, a]));
    if (L.wheel) { const m = motorOf(c); if (!m) return; const za = m.face === 'dessous' ? -LIB[m.type].axe : S.chassis.t + LIB[m.type].axe, enX = c.rot % 180 === 0, R = L.w / 2;
      for (let a = -75; a <= 75; a += 1.5) { const f = a * Math.PI / 180, l = R * Math.sin(f), z = za - R * Math.cos(f); [0, 1].forEach(k => P.push(enX ? [c.x + d.w / 2 + l, c.y + k * d.h, z, true] : [c.x + k * d.w, c.y + d.h / 2 + l, z, true])); } }
    else if (L.avant) { if (c.face === 'dessous') [5, 16, 160, 171].forEach(x => P.push([...toWorld(c, x, L.appui[1]), -L.haut - (c.cale || 0), true])); }
    else if (L.lame) { if (c.face === 'dessous') coins(zone(c, 0, 0, L.w, 3.5), -lameH(c), false); }
    else if (L.bord) { const g = reglage(c); coins(zone(c, ...L.capt), g.haut - g.w - L.sous, false); }
    else if (L.haut && c.face === 'dessous') P.push([c.x + d.w / 2, c.y + d.h / 2, -L.haut - (c.cale || 0), true]);
    else if (c.face === 'dessous') coins({ x: c.x, y: c.y, w: d.w, h: d.h }, -haute(c), false);
    else if (L.perce && c.face !== 'dessous') fixSlots().filter(f => f.comp === c.id).forEach(f => coins(f, S.chassis.t - L.perce.sort, false));
    else if (L.sous) fixSlots().filter(f => f.comp === c.id).forEach(f => coins(f, -L.sous, false)); });
  return P;
}
// trois points de contact sous le centre de gravité C, pour une verticale n : on descend de triangle en triangle
function contacts(P, C, n) {
  const l = Math.hypot(n[0], n[2]), e = [n[2] / l, 0, -n[0] / l], f = [n[1] * e[2] - n[2] * e[1], n[2] * e[0] - n[0] * e[2], n[0] * e[1] - n[1] * e[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const Q = P.map((q, i) => { const v = [q[0] - C[0], q[1] - C[1], q[2] - C[2]]; return [dot(v, e), dot(v, f), dot(v, n), i]; });
  const det = (a, b) => a[0] * b[1] - a[1] * b[0], poids = T => { const A = det(T[0], T[1]) + det(T[1], T[2]) + det(T[2], T[0]); return Math.abs(A) < 1e-7 ? [-1, 0, 0] : [det(T[1], T[2]) / A, det(T[2], T[0]) / A, det(T[0], T[1]) / A]; };
  let T = [[-1e4, -1e4, 1e4, -1], [1e4, -1e4, 1e4, -1], [0, 2e4, 1e4, -1]];
  for (let k = 0; k < 200; k++) {
    const A = det([T[1][0] - T[0][0], T[1][1] - T[0][1]], [T[2][0] - T[0][0], T[2][1] - T[0][1]]), u = [T[1][0] - T[0][0], T[1][1] - T[0][1], T[1][2] - T[0][2]], v = [T[2][0] - T[0][0], T[2][1] - T[0][1], T[2][2] - T[0][2]];
    const a = (u[2] * v[1] - v[2] * u[1]) / A, b = (u[0] * v[2] - v[0] * u[2]) / A; let pire = -1e-6, q = null;
    Q.forEach(w => { const h = w[2] - T[0][2] - a * (w[0] - T[0][0]) - b * (w[1] - T[0][1]); if (h < pire) { pire = h; q = w; } });
    if (!q) { if (T.some(w => w[3] < 0)) return null; const m = Math.hypot(a, b, 1); return { pts: T.map(w => P[w[3]]), n: [0, 1, 2].map(i => (n[i] - a * e[i] - b * f[i]) / m) }; }
    T = [[q, T[1], T[2]], [T[0], q, T[2]], [T[0], T[1], q]].map(t => [Math.min(...poids(t)), t]).sort((x, y) => y[0] - x[0])[0][1];
  }
  return null;
}
// position d'équilibre : n = verticale dans le repère du robot, h(x, y, z) = hauteur au-dessus du sol, chute = une partie qui n'est pas un appui touche le sol
function posture() {
  if (!S.comps.some(c => { const L = LIB[c.type]; return (L.axe || L.haut || L.avant) && tient(c); })) return null; // robot : moteur, roue folle ou train avant ; sans roue, il repose sur ses moteurs
  const g = centreGravite(), C = [g.x, g.y, g.z], P = pointsBas(); let n = [0, 0, 1], q = null;
  for (let k = 0; k < 150; k++) { const v = contacts(P, C, n); if (!v || v.n[2] < 0.3) break; q = v; const ecart = Math.hypot(v.n[0] - n[0], v.n[1] - n[1]); n = v.n; if (ecart < 1e-5) break; }
  if (!q) return null;
  const bas = Math.min(...P.map(p => p[0] * n[0] + p[1] * n[1] + p[2] * n[2]));
  const pente = ax => { const i = ax === 'x' ? 0 : 1, l = q.pts.map(p => p[i]), t = n[i] / n[2]; return { phi: Math.atan(t), plat: Math.abs(t) * Math.max(30, Math.max(...l) - Math.min(...l)) <= 0.5 }; };
  return { n, bas, chute: q.pts.some(p => !p[3]), x: pente('x'), y: pente('y') };
}
// bascule vue le long d'un axe : null si le robot tient ou s'il reste horizontal dans ce sens
function bascule(ax, po) { const q = po === undefined ? posture() : po; return q && q.chute && !q[ax].plat ? { phi: q[ax].phi } : null; }
const roulage = () => { const m = S.comps.find(k => LIB[k.type].axe && rouesDe(k).length) || S.comps.find(k => LIB[k.type].axe); return m && m.rot % 180 !== 0 ? 'y' : 'x'; };
const versOu = (ax, phi) => (ax === 'x' ? (phi > 0 ? 'la gauche du plan' : 'la droite du plan') : (phi > 0 ? 'le haut du plan' : 'le bas du plan'));
function casterInfo(e) {
  const L = LIB[e.type]; if (!L.haut) return '';
  const t = casterState(e), c = e.cale || 0; let h = '<br>Hauteur : ' + fmt2(L.haut + c) + ' mm' + (c ? ' (cale de ' + fmt2(c) + ' mm comprise)' : '');
  if (L.avant) h += '<br>Châssis : 98 mm de large au maximum à l\'avant, pour laisser tourner les roues. <a href="modeles/#' + (L.std ? 'train-avant-mg946r' : 'train-avant-df9gms') + '" target="_blank" rel="noopener" style="color:#006a70;font-weight:600">Voir la fiche et la notice</a>';
  if (!t) return h + '<br>Pour vérifier si le robot est à plat, place ' + (L.avant ? 'le train avant' : 'la roue folle') + ' dessous et un moteur avec sa roue.';
  return h + '<br>Hauteur utile avec les roues Ø ' + t.D + ' : ' + fmt2(t.H) + ' mm' + (Math.abs(t.manque) <= 0.5 ? ' : le robot est à plat.' : '');
}
function casterTools(e) {
  const L = LIB[e.type]; if (!L.haut || e.face !== 'dessous') return '';
  const t = casterState(e), c = e.cale || 0;
  return '<div class="row one"><label class="f">Cale sous la plaque (mm)<input type="number" min="0" max="40" step="0.05" data-edit="cale" value="' + c + '"></label></div><div class="btns">' +
    (t && Math.abs(t.cale - c) > 0.01 && Math.abs(t.manque) > 0.5 && t.H >= L.haut ? '<button type="button" data-cale="' + t.cale + '">Mettre une cale de ' + fmt2(t.cale) + ' mm</button>' : '') +
    (c >= 0.6 ? '<button type="button" data-calestl="1">Télécharger la cale (STL)</button>' : '') + '</div>';
}
function caleState(type, t) {
  const L = LIB[type]; if (L.avant) return { chassis: { shape: 'rrect', L: 44, W: 24, r: 2, t }, holes: [[6, 6], [38, 6], [6, 18], [38, 18]].map(([x, y], i) => ({ id: i, x, y, d: 3.2 })), slots: [] };
  return { chassis: { shape: 'libre', L: L.w, W: L.h, pts: contourSocle(type).map(q => ({ x: q[0], y: q[1], r: 0, f: 0 })), t }, holes: L.holes.map((h, i) => ({ id: i, x: h[0], y: h[1], d: h[2] })), slots: [] };
}
function caleSTL(type, t) { return G.stlBinary(G.plateTriangles(caleState(type, t)), 'cale'); }

// ---------- vérifications ----------
function problems() {
  const list = [], outline = G.outlinePoly(S.chassis);
  G.checkPlate(plate()).forEach(p => list.push({ id: String(p.id).split('_f')[0], msg: p.msg, block: true }));
  const dbl = doublons(); // un seul message par pile d'éléments identiques
  S.comps.filter(c => !dbl.includes(c)).forEach(c => { const n = dbl.filter(o => superpose(c, o)).length; if (n) list.push({ id: c.id, msg: (n + 1) + ' « ' + LIB[c.type].name + ' » sont empilés exactement au même endroit : on n\'en voit qu\'un.', doublons: true }); });
  const rects = S.comps.filter(c => !dbl.includes(c)).map(c => { const d = dims(c), E = LIB[c.type].emprise; return { c, x: c.x, y: c.y, w: d.w, h: d.h, ...(E ? zone(c, ...E) : {}) }; });
  rects.forEach(r => {
    const L = LIB[r.c.type];
    if (L.wheel) {
      // roue placée au bout d'un moteur dont l'axe n'a pas le bon diamètre
      const mot = S.comps.find(m => LIB[m.type].bouts && !monte(L, LIB[m.type]) && boutsDe(LIB[m.type]).some(b => { const p = toWorld(m, b[0], b[1]); return p[0] > r.x && p[0] < r.x + r.w && p[1] > r.y && p[1] < r.y + r.h; }));
      if (mot) list.push({ id: r.c.id, msg: '« ' + L.name + ' » ne se monte pas sur « ' + LIB[mot.type].name + ' » : roue pour axe ' + axeNom(L.arbre) + ', moteur à axe ' + axeNom(LIB[mot.type].arbre) + '.' });
      const sien = motorOf(r.c), mt = sien && montage(r.c, sien);
      if (mt && (mt.rot !== r.c.rot % 180 || Math.abs(mt.g[0] === 'x' ? mt.x - r.x : mt.y - r.y) > 0.3)) list.push({ id: r.c.id, msg: '« ' + L.name + ' » n\'est pas centrée sur l\'axe de son moteur : fais-la glisser, elle s\'y aimante.' });
      // une roue ne doit pas frotter sur la plaque : à l'extérieur, ou dans une découpe
      let rub = false;
      for (let x = r.x + 1; x < r.x + r.w && !rub; x += 2) for (let y = r.y + 1; y < r.y + r.h && !rub; y += 2) {
        if (G.pointInPoly([x, y], outline) && !S.slots.some(s => x > s.x && x < s.x + s.w && y > s.y && y < s.y + s.h)) rub = true;
      }
      if (rub) list.push({ id: r.c.id, msg: '« ' + L.name + ' » frotte contre le châssis : place-la à l\'extérieur ou dans une découpe.' });
      return;
    }
    if (L.bord) { // tout ce qui est devant l'équerre doit être hors du châssis
      let touche = false; for (let x = 0.5; x < L.w && !touche; x += 2) for (let y = L.bord - 15.5; y < L.bord - 0.1 && !touche; y += 1.5) if (G.pointInPoly(toWorld(r.c, x, y), outline)) touche = true;
      const e = zone(r.c, ...L.emprise), pose_ = [[e.x, e.y], [e.x + e.w, e.y], [e.x, e.y + e.h], [e.x + e.w, e.y + e.h]].every(q => G.pointInPoly([q[0] + Math.sign(e.x + e.w / 2 - q[0]) * 0.05, q[1] + Math.sign(e.y + e.h / 2 - q[1]) * 0.05], outline));
      if (touche || !pose_) list.push({ id: r.c.id, msg: '« ' + L.name + ' » : place l\'équerre contre un bord droit du châssis, capteurs vers l\'extérieur.' });
      const q = reglage(r.c); if (q.connu && (q.sol > (L.max || 8) || q.sol < (L.min || 1.5))) list.push({ id: r.c.id, msg: 'Capteurs de ligne à ' + fmt(q.sol) + ' mm du sol, même au bout du réglage : ' + (q.sol > 8 ? 'place l\'équerre sous le châssis ou prends des roues plus petites.' : 'place l\'équerre sur le châssis ou prends des roues plus grandes.') });
      return;
    }
    if (L.lame || L.debout) { // semelle entièrement sur la plaque ; la lame est devant le bord
      const e = zone(r.c, ...L.emprise), mx = e.x + e.w / 2, my = e.y + e.h / 2, ok = (L.lame ? [[15, 0.1], [L.w - 15, 0.1], [15, LAME.pied], [L.w - 15, LAME.pied]].map(q => toWorld(r.c, q[0], LAME.av + q[1])) : [[e.x, e.y], [e.x + e.w, e.y], [e.x, e.y + e.h], [e.x + e.w, e.y + e.h]]).every(q => G.pointInPoly([q[0] + Math.sign(mx - q[0]) * 0.05, q[1] + Math.sign(my - q[1]) * 0.05], outline)); let touche = false;
      if (L.lame) for (let x = 1; x < L.w && !touche; x += 3) for (let y = 1; y < L.bordT - 0.5 && !touche; y += 3) if (G.pointInPoly(toWorld(r.c, x, y), outline)) touche = true;
      if (!ok || touche) list.push({ id: r.c.id, msg: '« ' + L.name + ' » : place sa semelle ' + (L.lame ? 'contre un bord droit du châssis, la pente vers l\'extérieur.' : 'entièrement sur le châssis.') });
      if (L.lame && r.c.face !== 'dessous') list.push({ id: r.c.id, msg: 'La lame se visse sous le châssis : change-la de face.' });
      if (L.debout && r.c.face === 'dessous') list.push({ id: r.c.id, msg: '« ' + L.name + ' » se visse sur le châssis : change-le de face.' });
      return;
    }
    if (L.avant) { // servomoteur et roues braquées : rien du châssis devant la platine ni dans le balayage des roues
      let touche = false; for (let x = 1; x < 176 && !touche; x += 3) for (let y = 1; y < 80 && !touche; y += 3) if ((Math.abs(x - 88) > 52 || y < L.bordT - 0.4) && G.pointInPoly(toWorld(r.c, x, y), outline)) touche = true;
      if (touche || !tient(r.c)) list.push({ id: r.c.id, msg: '« ' + L.name + ' » : place la platine contre un bord droit du châssis, roues à l\'extérieur ; à cet endroit le châssis ne doit pas dépasser 98 mm de large.' });
      if (r.c.face !== 'dessous') list.push({ id: r.c.id, msg: '« ' + L.name + ' » se visse sous le châssis : change-le de face.' });
    }
    if (L.entre) { // la carte peut dépasser du bord ; ses deux fentes doivent rester sous la plaque
      const q = entretoise(r.c);
      const haut8 = L.barre.solMax || 8, bas1 = L.barre.solMin || 1.5;
      if (q.bute) list.push({ id: r.c.id, msg: '« ' + L.name + ' » posée sur le châssis : avance-la jusqu\'à ce que ses capteurs dépassent du bord, sinon ils regardent la plaque.' }); else if (q.dessus && q.sol !== null && (q.sol > haut8 || q.sol < bas1)) list.push({ id: r.c.id, msg: 'Capteurs de ligne à ' + fmt(q.sol) + ' mm du sol : ' + (q.sol > haut8 ? 'fixe la barrette sous le châssis, ou prends des roues plus petites.' : 'prends des roues plus grandes.') });
      if (!tient(r.c)) list.push({ id: r.c.id, msg: '« ' + L.name + ' » : rapproche-la du châssis, ses deux vis doivent traverser la plaque.' });
      else if (q.sol !== null && r.c.face === 'dessous' && (q.sol > haut8 || q.sol < bas1)) list.push({ id: r.c.id, msg: 'Capteurs de ligne à ' + fmt(q.sol) + ' mm du sol : ' + (q.choisie ? 'mets des entretoises de ' + fmt(q.auto) + ' mm.' : q.sol < bas1 ? 'prends des roues plus grandes ou le support réglable, posé sur le châssis.' : 'prends des roues plus petites.') });
      const f = zone(r.c, ...L.barre.fiches), g = rects.find(o => o.c !== r.c && o.c.face === r.c.face && Math.min(o.x + o.w, f.x + f.w) - Math.max(o.x, f.x) > 0.5 && Math.min(o.y + o.h, f.y + f.h) - Math.max(o.y, f.y) > 0.5);
      if (g) list.push({ id: g.c.id, msg: 'Les fiches des fils de la barrette ' + L.barre.nom + ' touchent « ' + LIB[g.c.type].name + ' » : laisse 15 mm libres derrière la carte.' });
      return;
    }
    if (r.c.type === 'caster') list.push({ id: r.c.id, msg: '« ' + L.name + ' » : sa hauteur est inconnue, elle n\'est donc ni dessinée de côté ni comptée comme appui. Remplace-la par une des quatre roues folles de la liste.' });
    const cs = casterState(r.c);
    if (cs && cs.manque > 0.5) list.push({ id: r.c.id, msg: 'Le robot penche de ' + fmt(cs.angle) + '° : ajoute une cale de ' + fmt2(cs.cale) + ' mm à « ' + L.name + ' ».' });
    if (cs && cs.manque < -0.5) list.push({ id: r.c.id, msg: '« ' + L.name + ' » est trop haute de ' + fmt2(-cs.manque) + ' mm : ' + (cs.H < L.haut ? 'prends un modèle plus bas, des roues plus grandes ou place les moteurs dessous.' : 'réduis la cale à ' + fmt2(cs.cale) + ' mm.') });
    const pts = [[r.x, r.y], [r.x + r.w, r.y], [r.x, r.y + r.h], [r.x + r.w, r.y + r.h], [r.x + r.w / 2, r.y], [r.x + r.w / 2, r.y + r.h], [r.x, r.y + r.h / 2], [r.x + r.w, r.y + r.h / 2]];
    // tolérance de 0,05 mm : un composant posé exactement au ras du bord ne dépasse pas
    const mx = r.x + r.w / 2, my = r.y + r.h / 2, ras = p => [p[0] + Math.sign(mx - p[0]) * 0.05, p[1] + Math.sign(my - p[1]) * 0.05];
    if (!pts.every(p => G.pointInPoly(ras(p), outline))) list.push({ id: r.c.id, msg: '« ' + L.name + ' » dépasse du châssis.' });
  });
  const prises = rects.filter(r => r.c.prise && LIB[r.c.type].prise).map(r => { const q = LIB[r.c.type].prise; return { c: r.c, ...zone(r.c, q.x, q.y, q.w, q.h) }; }), touche2 = (a, b) => a.c !== b.c && a.c.face === b.c.face && Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > 0.5 && Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > 0.5;
  prises.forEach((q, i) => { const b = prises.find((p, j) => j > i && touche2(q, p)) || rects.find(r => touche2(q, r) && !touche2(rects.find(o => o.c === q.c), r) && !(LIB[r.c.type].wheel && motorOf(r.c) === q.c)); if (b) list.push({ id: q.c.id, msg: 'La carte et la prise du moteur G16 touchent « ' + LIB[b.c.type].name + ' » : elles dépassent derrière le moteur et sur un côté. Écarte-les, ou retourne le moteur (« Retourner »).' }); });
  rects.forEach(m => { // deux réserves de câbles peuvent se partager la même place ; un élément, non
    const z = LIB[m.c.type].fils; if (!z) return; const q = { c: m.c, ...zone(m.c, z.x, z.y, z.w, z.h) }, b = rects.find(r => touche2(q, r) && !touche2(m, r) && !(LIB[r.c.type].wheel && motorOf(r.c) === m.c));
    if (b) list.push({ id: m.c.id, msg: 'Sortie des câbles de « ' + LIB[m.c.type].name + ' » : laisse 1 cm libre derrière le moteur, « ' + LIB[b.c.type].name + ' » est dans cette zone.' });
  });
  for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
    const a = rects[i], b = rects[j];
    if (a.c.face !== b.c.face) continue;
    const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    if (ox > 0.5 && oy > 0.5) list.push({ id: b.c.id, msg: '« ' + LIB[a.c.type].name + ' » et « ' + LIB[b.c.type].name + ' » se chevauchent (' + a.c.face + ').' });
  }
  const serre = []; ouvertures(serre); serre.forEach(c => list.push({ id: c.id, msg: '« ' + LIB[c.type].name + ' » : pas de place libre pour percer l\'ouverture de ses câbles. Écarte ce qui est posé près de sa prise, ou désactive l\'ouverture.' }));
  const po = posture(), dir = po && Math.abs(po.x.phi) < Math.abs(po.y.phi) ? 'y' : 'x', chute = bascule(dir, po);
  if (chute && appuis('x').some(p => p.roue)) list.push({ id: (S.comps.find(c => LIB[c.type].wheel && motorOf(c)) || {}).id, msg: 'Il manque un appui : le robot bascule vers ' + versOu(dir, chute.phi) + '. Ajoute une roue' + (dir === roulage() ? ' folle' : ' et son moteur') + ' de ce côté.' });
  return list;
}

// ---------- coque imprimée : parois au ras du châssis, toit plat, ouvertures et colonnes de vis calculées (coque.js) ----------
const COQUE_ACTIVE = false; // false : le cadre « Coque » est grisé avec la mention « Bientôt », et aucune coque n'est calculée
const COQUE = { e: 2, toit: 2, col: 4, bord: 5.2, avant: 1.4, uno: 45, fils: 8 }; // paroi, toit, rayon des colonnes, axe des colonnes au bord, avant-trou M3 ; hauteur Uno + shield mesurée avec les câbles ; place des fils au-dessus des cartes empilées
let coqueCle = '', coqueInfo = null, coqueTri = null;
const distBord = (x, y, P) => { let d = Infinity; P.forEach((p, i) => { d = Math.min(d, surSegment({ x, y }, p, P[(i + 1) % P.length]).e); }); return d; };
function boitesCoque(c) { // volumes occupés au-dessus de la plaque : [x, y, w, h, bas, haut], x et y dans le repère du dessin
  const L = LIB[c.type], t = S.chassis.t;
  if (L.wheel) { const m = motorOf(c); if (!m) return []; const z = m.face === 'dessous' ? -LIB[m.type].axe - t : LIB[m.type].axe, R = L.w / 2; if (z + R <= 0) return []; const d = z < 0 ? Math.sqrt(R * R - z * z) : R; return [[R - d - 2, -1, 2 * d + 4, L.h + 2, 0, z + R + 2]]; }
  if (c.face === 'dessous') return [];
  const usb = (x, y, z) => [x - 6.2, y + 9.4, 16, 12.1, z, z + 13];
  if (c.type === 'uno') return [[0, 0, L.w, L.h, 0, COQUE.uno], usb(0, 0, 3)];
  if (L.pile) return [[0, 0, L.w, L.h, 0, 6], [L.pile.ox, L.pile.oy, 68.6, 53.3, 0, L.pile.mdrv || L.pile.mdd ? L.dessus + COQUE.fils : COQUE.uno + L.pile.dz], ...(L.pile.mdd ? [[L.pile.ox + MDD.x, L.pile.oy + MDD.y, MDD.w, MDD.h, 0, 28 + L.pile.dz]] : []), usb(L.pile.ox, L.pile.oy, 2.5 + L.pile.dz)];
  if (L.pieces) return L.pieces(0).map(q => [q[0], q[1], q[2], q[3], q[4], q[4] + q[5]]);
  if (L.debout) return [[0, 13.6, 50, 18, 0, 31], [4.9, 0, 40.4, 13.6, 8, 30]];
  if (L.relief) return [[0, 0, L.w, L.h, 0, 12]].concat(L.relief.map(q => [q[0], q[1], q[2], q[3], 0, q[4] + q[5] + 1]));
  const M = MOT3D[c.type], o = [[0, 0, L.w, L.h, 0, (L.cat === 'Modules Grove' ? 15 : L.dessus || (L.flanc ? 12.1 : HAUT[c.type] || 10)) + 2]];
  if (M && M.c) { const x = L.bouts[0][0]; o.push([x - M.c[0], M.c[1], 2 * M.c[0], M.c[2] - M.c[1], L.axe - M.c[0], L.axe + M.c[0]]); }
  return o;
}
function coque() { // forme de la coque : hauteur, ouvertures, colonnes et remarques
  const cle = JSON.stringify([S.chassis, S.comps, S.holes, S.slots, S.fix, S.coque]); if (cle === coqueCle) return coqueInfo; coqueCle = cle; coqueTri = null;
  const O = G.outlinePoly(S.chassis), X = O.map(p => p[0]), Y = O.map(p => p[1]), ret = e => window.VMCoque.retrait(O, e, G.area, distBord), I = ret(COQUE.e), J = ret(COQUE.e + 0.6), dans = (p, P) => G.pointInPoly(p, P);
  const boites = [], ouv = [], notes = [];
  S.comps.forEach(c => boitesCoque(c).forEach(q => { const k = zone(c, q[0], q[1], q[2], q[3]); boites.push({ c, x: k.x, y: k.y, w: k.w, h: k.h, z0: Math.max(0, q[4]), z1: q[5] }); }));
  const pts = b => { const o = [], nx = Math.max(2, Math.ceil(b.w / 1.2)), ny = Math.max(2, Math.ceil(b.h / 1.2)); for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) if (i % 6 === 0 || j % 6 === 0 || i === nx || j === ny) o.push([b.x + 0.01 + (b.w - 0.02) * i / nx, b.y + 0.01 + (b.h - 0.02) * j / ny]); return o; };
  boites.forEach(b => { const P = pts(b).filter(p => dans(p, O)); b.dedans = P.length > 0; b.paroi = P.some(p => !dans(p, J)); });
  const percer = (b, nom) => { // jeu de 1 mm, et prolongée vers l'extérieur
    const v = [[b.x + b.w / 2, b.y - 5], [b.x + b.w + 5, b.y + b.h / 2], [b.x + b.w / 2, b.y + b.h + 5], [b.x - 5, b.y + b.h / 2]].map(p => (dans(p, O) ? 1 : 6)); // haut, droite, bas, gauche
    ouv.push({ nom, x: b.x - v[3], y: b.y - v[0], w: b.w + v[1] + v[3], h: b.h + v[0] + v[2], z0: b.z0 < 4 ? 0 : b.z0 - 1, z1: b.z1 + 1 });
  };
  boites.filter(b => b.paroi).forEach(b => percer(b, LIB[b.c.type].name));
  S.comps.filter(c => LIB[c.type].wheel).forEach(c => { const m = motorOf(c); if (!m || m.face === 'dessous') return; const p = toWorld(m, ...boutDe(LIB[c.type], LIB[m.type])), d = dims(c), q = [c.x + d.w / 2, c.y + d.h / 2], z = LIB[m.type].axe, b = { x: Math.min(p[0], q[0]) - 4, y: Math.min(p[1], q[1]) - 4, w: Math.abs(p[0] - q[0]) + 8, h: Math.abs(p[1] - q[1]) + 8, z0: z - 4, z1: z + 4 }; if (pts(b).some(a => dans(a, O) && !dans(a, J))) percer(b, 'axe de la roue'); });
  S.comps.filter(c => c.face !== 'dessous' && (c.type === 'uno' || LIB[c.type].pile)).forEach(c => { // câble USB : jusqu'à la paroi en face de la prise
    const o = optUno(c.type), y = o.oy + 15.5, dz = LIB[c.type].pile ? o.dz : 0.5; let d = 0; while (d < 250 && dans(toWorld(c, o.ox - 6.2 - d, y), O)) d++;
    if (d) { const k = zone(c, o.ox - 6.2 - d - 5, y - 8, 11, 16); ouv.push({ nom: 'prise USB', x: k.x, y: k.y, w: k.w, h: k.h, z0: 0, z1: dz + 19 }); }
    const v = zone(c, o.ox - 6.2 - d, y - 6, d || 0.1, 12), g = boites.find(b => b.c !== c && !LIB[b.c.type].wheel && b.z1 > dz + 4 && b.z0 < dz + 16 && b.x < v.x + v.w && b.x + b.w > v.x && b.y < v.y + v.h && b.y + b.h > v.y);
    if (d > 3 && g) notes.push('« ' + LIB[g.c.type].name + ' » est entre la prise USB et la paroi : le câble ne passera pas. Déplace-le ou tourne la carte.');
  });
  const utiles = boites.filter(b => b.dedans), auto = Math.ceil(Math.max(15, ...utiles.map(b => b.z1)) + 2), H = S.coque && S.coque.h ? S.coque.h : auto, haut = utiles.reduce((a, b) => (!a || b.z1 > a.z1 ? b : a), null);
  ouv.forEach(o => { if (H - o.z1 < 5) o.z1 = H; }); // pas de bande trop fine sous le toit
  if (H < auto) notes.push('Hauteur trop faible pour « ' + LIB[haut.c.type].name + ' » : il faut ' + auto + ' mm.');
  // colonnes de vis : le long du bord, loin des composants (dessus et dessous), des trous et des découpes, puis les plus écartées possible
  const pris = trousPieces().concat(S.holes), fentes = S.slots.concat(fixSlots()), sousP = S.comps.filter(c => c.face === 'dessous' && !LIB[c.type].wheel).map(c => ({ x: c.x, y: c.y, w: dims(c).w, h: dims(c).h })), loin = (p, b, d) => Math.hypot(Math.max(b.x - p[0], 0, p[0] - b.x - b.w), Math.max(b.y - p[1], 0, p[1] - b.y - b.h)) >= d;
  const K = ret(COQUE.bord), cand = []; K.forEach((p, i) => { const q = K[(i + 1) % K.length], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 3)); for (let k = 0; k < n; k++) cand.push([cent(p[0] + (q[0] - p[0]) * k / n), cent(p[1] + (q[1] - p[1]) * k / n)]); });
  const bons = cand.filter(p => distBord(p[0], p[1], O) > COQUE.bord - 0.1 && boites.every(b => loin(p, b, COQUE.col + 0.8)) && ouv.every(b => loin(p, b, COQUE.col + 0.5)) && sousP.every(b => loin(p, b, 3.4)) && fentes.every(b => loin(p, b, COQUE.col + 1)) && pris.every(h => Math.hypot(h.x - p[0], h.y - p[1]) >= h.d / 2 + COQUE.col + 1.5));
  let vis = []; const dd = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]); if (bons.length) { const m = [(Math.min(...X) + Math.max(...X)) / 2, (Math.min(...Y) + Math.max(...Y)) / 2]; vis = [bons.reduce((a, b) => (dd(b, m) > dd(a, m) + 0.01 ? b : a))]; while (vis.length < 4) { const n = bons.map(p => [Math.min(...vis.map(v => dd(p, v))), p]).reduce((a, b) => (b[0] > a[0] + 0.01 ? b : a)); if (n[0] < 25) break; vis.push(n[1]); } }
  if (vis.length < 3) notes.push('Seulement ' + vis.length + ' place' + (vis.length > 1 ? 's' : '') + ' libre' + (vis.length > 1 ? 's' : '') + ' au bord pour visser la coque : écarte les composants des bords ou agrandis le châssis.');
  const L = Math.max(...X) - Math.min(...X), W = Math.max(...Y) - Math.min(...Y); if (Math.min(L, W) > 210 || Math.max(L, W) > 220) notes.push('Coque de ' + fmt(L) + ' × ' + fmt(W) + ' mm : vérifie qu\'elle tient sur le plateau de l\'imprimante.');
  return (coqueInfo = { O, I, H, auto, haut, ouv, vis, notes, L, W });
}
function coqueTriangles() { // [x, y, z] dans le repère du plan, z = 0 sur la plaque
  const q = coque(); if (coqueTri) return coqueTri; const { O, I, H, ouv, vis } = q, rondP = (p, d, n) => Array.from({ length: n }, (_, i) => [p[0] + d * Math.cos(2 * Math.PI * (i + 0.5) / n), p[1] + d * Math.sin(2 * Math.PI * (i + 0.5) / n)]), cols = vis.map(p => rondP(p, COQUE.col, 16)), trous = vis.map(p => rondP(p, COQUE.avant / Math.cos(Math.PI / 24), 24)), R = ouv.map(o => [[o.x, o.y], [o.x + o.w, o.y], [o.x + o.w, o.y + o.h], [o.x, o.y + o.h]]), prof = Math.min(H, 14);
  const zs = [...new Set([0, prof, H, H + COQUE.toit].concat(...ouv.map(o => [o.z0, Math.min(o.z1, H)])).map(v => Math.round(v * 1000) / 1000))].sort((a, b) => a - b), mz = zs.slice(1).map((z, i) => (z + zs[i]) / 2);
  const plein = (x, y) => { const p = [x, y]; if (!G.pointInPoly(p, O)) return mz.map(() => false); const c = cols.some(P => G.pointInPoly(p, P)), t = c && trous.some(P => G.pointInPoly(p, P)), dedans = !c && G.pointInPoly(p, I), l = dedans ? [] : ouv.filter((o, i) => G.pointInPoly(p, R[i])); return mz.map(z => z > H || (!dedans && !(t && z < prof) && !l.some(o => z > o.z0 && z < o.z1))); };
  return (coqueTri = versDehors(window.VMCoque.parTranches([O, I].concat(R, cols, trous), zs, plein)));
}
function coqueSTL() { const h = coque().H + COQUE.toit, T = versDehors(coqueTriangles().map(f => f.map(p => [p[0], p[1], h - p[2]]))); return G.stlBinary(T, 'coque'); } // toit sur le plateau
function majCoque() {
  const p = $('coquePanel'); if (!COQUE_ACTIVE) { p.innerHTML = '<p class="hint" style="margin-top:0">Une coque imprimée qui suit le contour du châssis.</p><div class="btns"><button type="button" class="main" disabled>Bientôt</button></div>'; return; }
  if (!S.coque) { p.innerHTML = '<p class="hint" style="margin-top:0">Une coque imprimée qui suit le contour du châssis. Place d\'abord tous les composants.</p><div class="btns"><button type="button" class="main" data-coque="creer">Créer la coque</button></div>'; return; }
  const q = coque(), noms = [...new Set(q.ouv.map(o => o.nom))], g = Math.abs(volume(coqueTriangles())) / 1000 * 1.24;
  p.innerHTML = q.notes.map(n => '<p class="coque-note">⚠ ' + n + '</p>').join('') + '<div class="row"><label class="f">Hauteur intérieure (mm)<input type="number" min="10" max="200" step="1" data-coque-h value="' + q.H + '"></label><label class="f">Dans la vue 3D<select data-coque-vue><option value="voile">transparente</option><option value="pleine">pleine</option><option value="non">cachée</option></select></label></div>' +
    (q.H !== q.auto ? '<div class="btns"><button type="button" data-coque="auto">Remettre la hauteur calculée (' + q.auto + ' mm)</button></div>' : '') +
    '<div class="info" style="margin:8px 0"><strong>' + fmt(q.L) + ' × ' + fmt(q.W) + ' × ' + fmt(q.H + COQUE.toit) + ' mm</strong>, parois de 2 mm, ≈ ' + Math.round(g) + ' g en PLA plein' + (q.haut ? '<br>Élément le plus haut : ' + LIB[q.haut.c.type].name : '') + '<br>Ouvertures : ' + (noms.length ? noms.join(' ; ') : 'aucune') + '<br>Fixation : ' + q.vis.length + ' vis M3 × ' + (S.chassis.t + 9 <= 12 ? 12 : 16) + ' par-dessous ; trous ajoutés au châssis<br>Impression : à l\'envers, toit sur le plateau, comme dans le fichier</div>' +
    '<div class="btns"><button type="button" class="main" data-coque="stl">Télécharger la coque (STL)</button><button type="button" class="danger" data-coque="enlever">Enlever la coque</button></div>';
  p.querySelector('[data-coque-vue]').value = S.coque.vue || 'voile';
}

// ---------- conseils : ce qui manque au robot pour sa mission (n'empêche pas de fabriquer) ----------
const MISSIONS = { sumo: 'Robot sumo', suiveur: 'Suiveur de ligne', dragster: 'Dragster' };
const ADVERSAIRE = ['ultrad', 'sharpimp', 'sharpmet'], LIGNE1 = ['g_line', 'g_reflect', 'g_sen17', 'g_sen147']; // capteurs qui voient l'adversaire ; petits capteurs de ligne
function conseils() {
  const m = S.mission, o = []; if (!MISSIONS[m]) return null; const C = S.comps.filter(tient), des = f => C.filter(c => f(LIB[c.type], c.type, c)), dit = (msg, l) => o.push({ msg, id: l && l[0] && l[0].id });
  const mot = des(L => L.axe), roues = des(L => L.wheel), carte = des((L, k) => k === 'uno' || L.pile || L.microbit), alim = des(L => L.cat === 'Alimentation'), barre = des((L, k) => /ligne[35]$|^supmline$/.test(k)), lg = des((L, k) => LIGNE1.includes(k)), bas = lg.filter(c => c.face === 'dessous' || LIB[c.type].perce);
  if (!mot.length) dit('Sans moteur, ton robot ne peut pas avancer.');
  else if (!roues.length) dit('Tes moteurs n\'ont pas de roue : ton robot ne peut pas avancer.', mot);
  else if (mot.length === 1 || roues.length === 1) dit('Avec une seule roue motrice, ton robot tourne en rond.', mot);
  if (!carte.length) dit('Sans carte programmable, ton robot ne peut pas exécuter ton programme.');
  if (!alim.length) dit('Sans batterie, ton robot reste branché à l\'ordinateur.');
  if (carte.length && mot.some(c => !/servo/.test(c.type)) && !des((L, k) => L.microbit || k === 'g_mdrv' || k === 'supmkdrive' || (L.pile && (L.pile.mdrv || L.pile.mdd))).length) dit('Une carte Arduino ne peut pas alimenter ces moteurs toute seule : quel module peut les commander ?', mot);
  if (m !== 'dragster') {
    const but = m === 'sumo' ? 'les bords du dohyō' : 'la ligne';
    if (!barre.length && !lg.length) dit('Avec cette configuration, ton robot ne détecte pas ' + but + (m === 'sumo' ? ' : il peut sortir tout seul.' : '.'));
    else if (!barre.length && !bas.length) dit('Tes capteurs de ligne sont sur le châssis : ils ne voient pas le sol. Passe-les dessous.', lg);
    else if (!barre.length && bas.length === 1) dit(m === 'sumo' ? 'Un seul capteur de ligne : que se passe-t-il si ton robot arrive au bord de l\'autre côté ?' : 'Un seul capteur de ligne : comment ton robot saura-t-il de quel côté tourner ?', bas);
    const q = rideHeight(); if (q) bas.forEach(c => { const k = LIB[c.type].colonne || { min: 15, max: 50 }, d = LIB[c.type].colonne ? colonne(c).sol : q.H - 5, msg = 'Capteur de ligne à environ ' + fmt(d) + ' mm du sol : il est prévu pour ' + k.min + ' à ' + k.max + ' mm.'; if (k.min && (d < k.min || d > k.max) && !o.some(x => x.msg === msg)) dit(msg, [c]); });
  }
  if (m === 'sumo') {
    const plat = des((L, k) => k === 'g_ultra' || k === 'g_sharp');
    if (!des((L, k) => ADVERSAIRE.includes(k)).length) dit(plat.length ? 'Ton capteur de distance est posé à plat : il regarde le plafond, pas l\'adversaire. Ajoute-lui son support.' : 'Avec cette configuration, ton robot ne détecte pas l\'adversaire.', plat);
    if (!des(L => L.lame).length) o.push({ msg: 'Pour aller plus loin : une lame à l\'avant aide à soulever l\'adversaire.', bonus: true });
  }
  return o;
}
function majPastille(pbs) { // nombre d'alertes sur l'onglet 3, visible depuis toutes les étapes
  const n = new Set(pbs.map(p => p.msg)).size, b = $('nbAlertes'); b.hidden = false; b.textContent = n ? '⚠ ' + n : '✓'; b.className = 'pastille' + (n ? pbs.some(p => p.block) ? ' bloque' : ' alerte' : ''); b.title = n ? n + ' point' + (n > 1 ? 's' : '') + ' à vérifier' : 'Tout est en place'; b.setAttribute('aria-label', b.title);
}
function majConseils() {
  const l = conseils(); $('mission').value = MISSIONS[S.mission] ? S.mission : ''; if (!l) { $('conseils').innerHTML = ''; return; }
  const n = l.filter(c => !c.bonus).length;
  $('conseils').innerHTML = (n ? '' : '<li class="ok">✓ ' + MISSIONS[S.mission] + ' : ton robot a tout le nécessaire.</li>') + l.map(c => '<li' + (c.id ? ' data-goto="' + c.id + '"' : '') + '>💡 ' + c.msg + '</li>').join('');
}

// ---------- vue en perspective ----------
const cam = { lacet: 0.62, site: 0.5 }, TEX = {}; let vue3att = 0;
const rvb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function texture(c) { // dessin du composant, préparé une fois puis collé sur sa face
  const k = c.type + (c.mir ? 'm' : ''); if (k in TEX) return TEX[k]; TEX[k] = null;
  const L = LIB[c.type], e = Math.min(5, 420 / Math.max(L.w, L.h)), w = Math.round(L.w * e), h = Math.round(L.h * e), im = new Image();
  im.onload = () => { try { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); x.drawImage(im, 0, 0, w, h); TEX[k] = { d: x.getImageData(0, 0, w, h).data, w, h }; demander3D(); } catch (err) { /* dessin illisible : couleur unie */ } };
  im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="' + NS + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + L.w + ' ' + L.h + '" font-family="Arial">' + L.draw(c.mir) + '</svg>'); return null;
}
const MOYEU = { wheel: '#e9c43a', wheel64: '#2f6fd0', wheel69: '#5a6067', wheel70: '#5a6067' }; // couleur du moyeu en 3D, comme sur le plan
const MOT3D = { fit0564: { b: [[1.25, 0, 13, 11, 0, 12, '#d9b45a'], [0, 11, 15.5, 26.7, 0, 12, '#c3c8cc'], [3.75, 37.7, 8, 1.8, 2, 8, '#3a3f44']] }, g16: { b: [], c: [7.75, 0, 11, '#d9b45a'], c2: [6, 11, 29.6, '#c3c8cc'] }, wt751: { b: [], c: [12.5, 0, 23.2, '#a9b0b6'], c2: [12.2, 23.2, 54, '#c3c8cc'] }, gm25nu: { b: [], c: [12.5, 0, 21.5, '#c3c8cc'], c2: [12.2, 21.5, 50.8, '#26282c'] }, supwt: { b: [[0, 0, 47.5, 28, 0, 20.5]], c: [12.2, 0, 61, '#c3c8cc'] }, supwtar: { b: [[0, 0, 46, 20, 0, 30.8]], c: [12.2, -30, 36, '#c3c8cc'] }, supgmar: { b: [[0, 0, 46, 20, 0, 30.8]], c: [12.2, -30, 38.3, '#26282c'] }, gm25: { b: [[0, 0, 26.5, 33, 0, 2.5], [0, 0, 26.5, 2.5, 0, 33]], c: [12.2, 2.5, 60, '#26282c'] },
  supfit: { b: [[0, 0, 36.5, 42.2, 0, 14]] }, supg16: { b: [[0, 0, 36.5, 26, 0, 17.5]], c: [8, 0, 35, '#c3c8cc'] }, supfitar: { b: [[0, 0, 36.8, 15, 0, 14.5]], c: [6, -12, 26, '#c3c8cc'] }, supg16ar: { b: [[0, 0, 36.8, 15, 0, 14.5]], c: [6, -12, 18, '#c3c8cc'] } };
function solides(seul) { // seul : un composant à montrer sans le châssis
  const t = seul ? 0 : S.chassis.t, H = chH(), out = seul ? [] : [{ t: G.plateTriangles(plate()).map(f => f.map(p => [p[0], H - p[1], p[2]])), c: rvb('#e6cfa6') }];
  const quad = (a, b, c, d) => [[a, b, c], [a, c, d]];
  const cyl = (a, b, r, col, n = 28) => { const d = [0, 1, 2].map(k => b[k] - a[k]), l = Math.hypot(...d) || 1, u = d.map(v => v / l), p = Math.abs(u[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], cr = (m, q) => [m[1] * q[2] - m[2] * q[1], m[2] * q[0] - m[0] * q[2], m[0] * q[1] - m[1] * q[0]], v0 = cr(u, p), lv = Math.hypot(...v0), v = v0.map(x => x / lv), w = cr(u, v), P = (o, i) => [0, 1, 2].map(k => o[k] + r * (Math.cos(i * 2 * Math.PI / n) * v[k] + Math.sin(i * 2 * Math.PI / n) * w[k])), T = [];
    for (let i = 0; i < n; i++) T.push(...quad(P(a, i), P(a, i + 1), P(b, i + 1), P(b, i)), [a, P(a, i), P(a, i + 1)], [b, P(b, i), P(b, i + 1)]); out.push({ t: T, c: rvb(col) }); };
  const boule = (o, r, col) => { const T = [], P = (i, j) => [o[0] + r * Math.sin(j * Math.PI / 10) * Math.cos(i * Math.PI / 10), o[1] + r * Math.sin(j * Math.PI / 10) * Math.sin(i * Math.PI / 10), o[2] + r * Math.cos(j * Math.PI / 10)]; for (let i = 0; i < 20; i++) for (let j = 0; j < 10; j++) T.push(...quad(P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1))); out.push({ t: T, c: rvb(col) }); };
  (seul ? [seul] : S.comps.filter(c => !masque && !c.cache)).forEach(c => {
    const L = LIB[c.type], dn = c.face === 'dessous', P = (x, y, z) => [...toWorld(c, x, y), z];
    const b = (x, y, w, h, z0, h3, col, tex, tour) => { const A = [P(x, y, z0), P(x + w, y, z0), P(x + w, y + h, z0), P(x, y + h, z0)], B = A.map(p => [p[0], p[1], z0 + h3]), T = []; for (let i = 0; i < 4; i++) T.push(...quad(A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i])); if (!tex) T.push(...quad(...B)); T.push(...quad(...A)); out.push({ t: T, c: rvb(col) }); if (tex) { out.push({ t: quad(...B), c: rvb(col), tex, uv: tour ? quad([1, 1], [0, 1], [0, 0], [1, 0]) : quad([0, 0], [1, 0], [1, 1], [0, 1]) }); } };
    const pose = (z, h) => (dn ? -z - h : t + z); // z compté depuis la face d'appui
    if (L.wheel) { const m = seul ? null : motorOf(c), za = m ? (m.face === 'dessous' ? -LIB[m.type].axe : t + LIB[m.type].axe) : 0; if (window.VM_ROUES && window.VM_ROUES.a(c.type)) { window.VM_ROUES.de(c.type).forEach(s => out.push({ t: s.t.map(f => f.map(p => P(L.w / 2 + p[0], p[2], za + p[1]))), c: s.c })); return; } cyl(P(L.w / 2, 0, za), P(L.w / 2, L.h, za), L.w / 2, L.col || '#2f3236', 40); cyl(P(L.w / 2, -0.4, za), P(L.w / 2, L.h + 0.4, za), L.w * 0.32, L.col ? '#3a3d42' : MOYEU[c.type] || '#e8eaec'); return; }
    if (L.lame) { const T = lameH(c); out.push({ t: lameTriangles(L.w, T).map(f => f.map(p => P(p[0], p[1], dn ? p[2] : t - p[2]))), c: rvb('#5a9fd6') }); return; }
    if (L.colonne && dn) { const h = colonne(c).h, [hx, hy] = L.holes[0]; if (h) cyl(P(hx, hy, 0), P(hx, hy, -h), ENTRE.d / 2, '#5a9fd6'); b(0, 0, L.w, L.h, -h - 1.6, 1.6, c.type === 'g_reflect' ? '#6a2c91' : '#2a2c30'); b(L.w - 5, L.h / 2 - 3, 4.6, 6, -h - L.colonne.sous, L.colonne.sous - 1.6, '#1f2226'); return; }
    if (L.carte3d) { const K = L.carte3d, s = dn ? -1 : 1, z0 = dn ? 0 : t, bz = (q, a, h, col) => b(q[0], q[1], q[2], q[3], Math.min(z0 + s * a, z0 + s * (a + h)), h, col); L.holes.forEach(h => cyl(P(h[0], h[1], z0), P(h[0], h[1], z0 + s * K.pied), 2.6, '#c9ced3', 16)); K.pcb.forEach(q => bz(q, K.pied, 1.6, K.col)); const tx = dn ? null : texture(c); if (tx) { const u = [[0, 0], [1, 0], [1, 1], [0, 1]], v = u.map(q => P(q[0] * L.w, q[1] * L.h, z0 + K.pied + 1.65)); out.push({ t: quad(...v), c: rvb(K.col), tex: tx, uv: quad(...u) }); } K.blocs.forEach(q => bz(q, K.pied + 1.6, q[4], q[5])); return; }
    if (L.pieces) { const z = dn ? -L.dessus : t; L.pieces(z).forEach((q, i) => { if (L.msw ? i > 1 && q[1] > 0 : i > 1 || c.type !== 'sharpimp') b(...q.slice(0, 7)); }); if (L.msw) { out.push({ t: equerreMicrosw(c.type).map(f => f.map(p => P(p[0], MSW.y + p[1], z + p[2]))), c: rvb('#5a9fd6') }); L.msw.cartes.forEach(k => { const x = mswX(k, 17.6), h = z + mswZ(k, 8.6); cyl(P(x, 2.3, h - 2.8), P(x, 2.3, h + 2.8), 2.3, '#aab1b7'); }); return; } if (L.pile) { const q = L.pile, x = texture({ type: q.mdrv ? 'g_mdrv' : q.mdd === 'seul' ? 'mddimg' : 'uno' }); if (x) { if (q.mdd === 'seul') b(q.ox + MDD.x, q.oy + MDD.y, MDD.w, MDD.h, z + 16.7 + q.dz, 0.1, '#1f2a86', x); else if (q.mdd) b(q.ox, q.oy, 68.6, 53.3, z + 16.7 + MDD_ECART + q.dz, 0.1, '#1c2a2e', x); else if (q.mdrv) b(q.ox + 6.8, q.oy + 5.5, 60, 40, z + 41.3 + q.dz, 0.1, '#1565c0', x, true); else b(q.ox, q.oy, 68.6, 53.3, z + 16.7 + q.dz, 0.1, '#1c2a2e', x); } return; } if (c.type === 'sharpimp') out.push({ t: equerreSharp().map(f => f.map(p => P(p[0], 13.5 + p[1], z + p[2]))), c: rvb('#5a9fd6') }); [[12.35, '#7a2a2a'], [32.2, '#2a4a8a']].forEach(([x, col]) => cyl(P(x, 0.1, z + (c.type === 'sharpmet' ? 9 : 11.5)), P(x, -0.2, z + (c.type === 'sharpmet' ? 9 : 11.5)), 3, col)); return; }
    if (L.debout) { const z = dn ? -31 : t; out.push({ t: equerreTriangles().map(f => f.map(p => P(p[0], 13.6 + p[1], z + p[2]))), c: rvb('#5a9fd6') }); b(0, 12, 50, 1.6, z + 3, 25, '#1565c0'); [12.8, 37.2].forEach(x => { cyl(P(x, 12, z + 17), P(x, 0, z + 17), 7.8, '#c9ced2'); cyl(P(x, 0.1, z + 17), P(x, -0.1, z + 17), 6.1, '#3b4045'); }); b(20.5, 5.4, 9, 6.6, z + 21, 7, '#f3efe6'); return; }
    if (L.avant) { const ca = c.cale || 0; if (ca) b(...L.emprise, pose(0, ca), ca, '#2f7fc1'); b(24.5, 26.5, 127, 8.5, -5 - ca, 5, '#2f8f3d'); b(66, 15, 44, L.h - 15, -5 - ca, 5, '#2f8f3d'); b(28, 10, 120, 10, 0.6 - ca, 3, '#d8322c'); b(...(L.std ? [78, 24.8, 20, 40.7, -35.5 - ca, 38, '#26292d'] : [82, 22.9, 12, 22.5, -24.2 - ca, 23.4, '#1e88e5'])); [5, 160].forEach(x => cyl(P(x, 35, -11 - ca), P(x + 11, 35, -11 - ca), 34, '#2f3236', 40)); return; }
    if (L.haut) { const ca = c.cale || 0, q = L.socle, s = pose(0, 1) < 0 ? -1 : 1, z0 = s < 0 ? 0 : t, z = v => z0 + s * v; if (ca) out.push({ t: G.plateTriangles({ chassis: { shape: 'libre', L: L.w, W: L.h, pts: contourSocle(c.type).map(p => ({ x: p[0], y: p[1], r: 0, f: 0 })), t: ca }, holes: [], slots: [] }).map(f => f.map(p => P(p[0], L.h - p[1], z(p[2])))), c: rvb('#2f7fc1') });
      out.push({ t: G.plateTriangles({ chassis: { shape: 'libre', L: L.w, W: L.h, pts: contourSocle(c.type).map(p => ({ x: p[0], y: p[1], r: 0, f: 0 })), t: q.ep }, holes: [], slots: [] }).map(f => f.map(p => P(p[0], L.h - p[1], z(ca + p[2])))), c: rvb(q.col) }); cyl(P(L.w / 2, L.h / 2, z(ca)), P(L.w / 2, L.h / 2, z(ca + q.corps[2] * 0.8)), Math.min(q.corps[0], q.corps[1]) / 2, q.col); boule(P(L.w / 2, L.h / 2, z(ca + L.haut - L.bille / 2)), L.bille / 2, q.griffes ? '#c3cad0' : '#f1f1ee'); return; }
    if (L.bord) { const q = reglage(c), z = q.haut - q.w - (L.vis || 6.2), cinq = c.type === 'supligne5', mk = c.type === 'supmline', ox = (L.w - 69) / 2, oy = L.bord - 35.5; b(4.5 + ox, 30.5 + oy, 60, 19, q.haut - 3, 3, '#2f7fc1'); [5.5, 53.5].forEach(x => { b(x + ox, 30.5 + oy, 10, 5, q.haut - 21, 18, '#2f7fc1'); b(x + ox, 27 + oy, 10, 3.5, z, mk ? 17 : 13, '#5a9fd6'); }); b(5.5 + ox, 27 + oy, 58, 3.5, z + (mk ? 13 : 9), 4, '#5a9fd6'); if (mk) { [3, 47].forEach(x => b(x, 21.8, 14, 10.8, z, 3, '#5a9fd6')); b(0, 0, 64, 28.6, z - 1.6, 1.6, '#6a2c91', null); [12, 22, 32, 42, 52].forEach(x => b(x - 1.7, 5.6, 3.4, 3.4, z - 3.6, 2, '#1f2226')); b(20.5, 24.5, 23, 2.5, z, 2.5, '#1f2226'); } else if (cinq) { b(0, 0, 96, 20, z - 1.8, 1.8, '#2a6fb8'); [4.2, 24, 48, 72, 91.8].forEach(x => b(x - 3, 0.3, 6, 10.2, z - 7.8, 6, '#1f2226')); } else { b(ox, oy, 69, 28, z - 1.6, 1.6, '#1b1d20'); [10.8, 34.5, 58.2].forEach(x => b(x - 2.9 + ox, 4.5 + oy, 5.8, 10.2, z - 8.9, 7.3, '#3a3f44')); } return; }
    if (L.entre) { // carte, capteurs et entretoises ; seule dans une image : capteurs vers le haut
      const B = L.barre, h = seul ? 0 : entretoise(c).h, z = seul ? 0 : dn ? -h - B.ep : t + h, f = B.capt[0][2] < 6 ? '#3a3f44' : '#1f2226'; if (h) B.vis.forEach(v => cyl(P(v[0], v[1], dn ? -h : t), P(v[0], v[1], dn ? 0 : t + h), ENTRE.d / 2, '#5a9fd6'));
      b(0, 0, B.l, B.h, z, B.ep, B.col, !seul && !dn && L.h === B.h ? texture(c) : null); B.capt.forEach(q => { b(...q, seul ? B.ep : z - B.hc, B.hc, f); [[q[3] * 0.28, '#2b3a8a'], [q[3] * 0.72, '#050608']].forEach(([y, col]) => { const x = q[0] + q[2] / 2, a = seul ? B.ep + B.hc : z - B.hc; cyl(P(x, q[1] + y, a), P(x, q[1] + y, a + (seul ? 0.4 : -0.4)), q[3] > 5 ? 1.7 : 0.8, col, 14); }); });
      if (!seul) { b(...B.peigne, z + B.ep, 2.5, '#0c0d0f'); if (!dn) B.vis.forEach(v => cyl(P(v[0], v[1], z + B.ep), P(v[0], v[1], z + B.ep + 2.2), 2.75, '#b9c0c6')); } return; }
    const m3 = window.VM_MOTEURS && window.VM_MOTEURS.a(c.type) ? window.VM_MOTEURS : null, am = c.type === 'tt' || m3 ? null : axeMoteur(L); if (m3) { const z = dn ? -L.axe : t + L.axe, s = dn ? -1 : 1, dy = m3.y(c.type); m3.de(c.type, c.prise).forEach(q => out.push({ t: q.t.map(f => f.map(p => P(L.bouts[0][0] + p[0], p[2] + dy, z + s * p[1]))), c: q.c })); m3.support(c.type).forEach(q => out.push({ t: q.t.map(f => f.map(p => P(L.bouts[0][0] + p[0], p[2], (dn ? 0 : t) + s * p[1]))), c: q.c })); return; } if (am) { const z = dn ? -L.axe : t + L.axe; am.l.forEach(q => cyl(P(am.x, q[0], z), P(am.x, q[1], z), am.d / 2, '#d5d9dd', 14)); }
    const M = MOT3D[c.type]; if (M) { M.b.forEach(q => b(q[0], q[1], q[2], q[3], pose(q[4], q[5]), q[5], q[6] || (c.type === 'gm25' ? '#b9bfc4' : '#2f7fc1'))); if (M.c) { const z = dn ? -L.axe : t + L.axe, mx = L.bouts[0][0]; [M.c, M.c2].forEach(k => { if (k) cyl(P(mx, k[1], z), P(mx, k[2], z), k[0], k[3]); }); } return; }
    if (L.perce && !dn) { const q = L.perce.fente; b(q[0] + 0.5, q[1] + 0.5, q[2] - 1, q[3] - 1, t - L.perce.sort, L.perce.sort, '#1f2226'); }
    const grove = L.cat === 'Modules Grove', h = grove ? 3 : L.dessus || (L.flanc ? 12.1 : HAUT[c.type] || 10); b(0, 0, L.w, L.h, pose(0, h), h, TEINTE[c.type] || (L.axe && L.stl ? '#2f7fc1' : '#1565c0'), dn ? null : texture(c));
    if (L.relief) { const q = L.galet, z = dn ? -q[3] : t + q[3]; L.relief.slice(0, -1).forEach(r => b(r[0], r[1], r[2], r[3], pose(r[4], r[5]), r[5], r[6])); cyl(P(q[0], q[1], z), P(q[0], q[2], z), q[4], '#aab1b7'); }
    if (c.type === 'g_ultra') [12.8, 37.2].forEach(x => cyl(P(x, 11, pose(3, 12)), P(x, 11, pose(3, 12) + 12), 7.8, '#c9ced2')); if (c.type === 'tt') { const z = dn ? -L.axe : t + L.axe; if (L.axe) cyl(P(L.bouts[0][0], -4, z), P(L.bouts[0][0], L.h, z), 2.6, '#f4f0dc'); }
  });
  // robot posé au sol, puis repère direct (y du plan vers le bas)
  if (!seul && S.coque && S.coque.vue !== 'non') out.push({ t: coqueTriangles().map(f => f.map(p => [p[0], p[1], p[2] + t])), c: rvb('#35a7b5'), trame: S.coque.vue !== 'pleine' });
  const po = seul ? null : posture(), n = po ? po.n : [0, 0, 1], l = Math.hypot(n[0], n[2]), e = [n[2] / l, 0, -n[0] / l], f = [n[1] * e[2] - n[2] * e[1], n[2] * e[0] - n[0] * e[2], n[0] * e[1] - n[1] * e[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  out.forEach(s => { s.t = s.t.map(q => q.map(p => [dot(p, e), -dot(p, f), dot(p, n)])); }); let bas = Infinity; out.forEach(s => s.t.forEach(q => q.forEach(p => { bas = Math.min(bas, p[2]); }))); out.forEach(s => s.t.forEach(q => q.forEach(p => { p[2] -= bas; })));
  if (!seul) lignes().forEach(l => { const d = Math.hypot(l.w, l.h) || 1, a = -l.h / d * l.ep / 2, c = l.w / d * l.ep / 2, Q = [[l.x + a, l.y + c], [l.x + l.w + a, l.y + l.h + c], [l.x + l.w - a, l.y + l.h - c], [l.x - a, l.y - c]].map(q => { const p = [q[0], q[1], 0]; return [dot(p, e), -dot(p, f), 0.25]; }); out.push({ t: quad(...Q), c: [26, 26, 28], sol: true, trame: cam.site <= 0 }); });
  return out;
}
const vueGrande = () => $('persp').classList.contains('grand'); let vueBouge = false;
function tailleVue(cv) { // en plein écran : image à la taille de l'écran, allégée pendant qu'on la fait tourner
  let w = 680, h = 480; if (vueGrande()) { const r = cv.getBoundingClientRect(), k = Math.min(window.devicePixelRatio || 1, Math.sqrt(1.8e6 / (r.width * r.height))) * (vueBouge ? 0.5 : 1); w = Math.max(2, Math.round(r.width * k)); h = Math.max(2, Math.round(r.height * k)); }
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
}
function vue3() { vue3att = 0; const cv = $('vue3'); if (!window.VM3D || !cv.clientWidth || trace) return; tailleVue(cv); try { window.VM3D.rendre(cv, solides(), cam); } catch (err) { console.error('vue 3D', err); } }
const seulDe = k => ({ id: 'image', type: k === 'uno' ? 'unoimg' : k, x: 0, y: 0, rot: 0, face: LIB[k].haut ? 'dessous' : 'dessus' });
function image3D(cv, k, n = 0) { // la texture du dessus arrive un peu après : on redessine
  if (!window.VM3D || !cv.isConnected) return; try { window.VM3D.rendre(cv, solides(seulDe(k)), { lacet: LIB[k].debout || LIB[k].msw || (window.VM_MOTEURS && window.VM_MOTEURS.a(k)) || /^sharp(imp|met)$/.test(k) ? 3.7 : 0.55, site: LIB[k].wheel ? 0.3 : 0.55 }) /* équerres et moteurs : vus de l'avant */; } catch (err) { cv.closest('figure').hidden = true; return; } if (n < 3) setTimeout(() => image3D(cv, k, n + 1), 120 * (n + 1));
}
let vue3pause = 0;
function demander3D() { if (drag || tire) { clearTimeout(vue3pause); vue3pause = setTimeout(demander3D, 180); return; } if (!vue3att) vue3att = requestAnimationFrame(vue3); }

// ---------- garde au sol d'un support moteur ----------
// axe : hauteur de l'axe de la roue par rapport à la face d'appui du support ; dessus : hauteur totale du support
function groundClearance(c, D) { const L = LIB[c.type], R = D / 2; return c.face === 'dessous' ? R + L.axe - L.dessus : R - L.axe - S.chassis.t - (L.sous || 0); }
function gardeInfo(e) { // avec la roue montée sur ce moteur ; les autres diamètres sont dans la fiche technique
  const L = LIB[e.type], w = L.axe && rouesDe(e)[0]; if (!w || !L.stl) return ''; const v = groundClearance(e, LIB[w.type].w);
  return '<br>Garde au sol avec sa roue : <strong>' + (v > 0 ? fmt(v) + ' mm' : 'impossible, la roue est trop petite') + '</strong>.';
}
function supportInfo(e) {
  const L = LIB[e.type]; if (!L.stl) return '';
  if (L.avant || !L.axe) return '<br><a href="' + L.stl + '" download style="color:#006a70;font-weight:600">Télécharger ' + L.stlNom + ' (STL)</a>';
  const g = D => { const v = groundClearance(e, D); return 'Ø ' + D + ' : ' + (v > 0 ? fmt(v) + '\u00a0mm' : 'impossible'); };
  const ds = Object.keys(LIB).filter(k => LIB[k].wheel && monte(LIB[k], L)).map(k => LIB[k].w).filter((v, i, l) => l.indexOf(v) === i).sort((a, b) => a - b);
  return '<br>Garde au sol ' + (e.face === 'dessous' ? (L.stlNom ? 'sous le moteur' : 'sous le support') : L.sous ? 'sous la patte' : 'sous le châssis, sans les têtes de vis') + ' selon la roue : ' + ds.map(g).join(' · ') +
    '<br><a href="' + L.stl + '" download style="color:#006a70;font-weight:600">Télécharger ' + (L.stlNom || 'le support') + ' (STL)</a>';
}

// ---------- vue de côté / de face : le châssis est-il horizontal ? ----------
// repère du robot : u le long de la vue, z = 0 sous la plaque, z vers le haut ; hauteurs des cartes et des piles approximatives
const HAUT = { uno: 30, /* mesuré par l'enseignant : 30 à 45 mm avec le shield, selon les câbles ; compter 45 pour une coque */ aa22: 30, aa4: 16, lipo45: 13, lipo25: 12.7, pile9: 17.5, secours: 21, ligne5: 7.8 }, TEINTE = { uno: '#00878f', aa22: '#3a3f44', aa4: '#3a3f44', lipo45: '#a6dd4d', lipo25: '#2a93d8', pile9: '#22262b', secours: '#d32834', tt: '#f5c400', gm25: '#26282c', gm25nu: '#26282c', fit0564: '#c3c8cc', g16: '#c3c8cc', wt751: '#c3c8cc', g_servo: '#1e88e5', g_cservo: '#2440d0', servostd: '#26292d', cservostd: '#26292d' };
let vueSens = 'cote';
function motorOf(w) { // moteur dont l'axe entre dans la roue w
  return S.comps.find(m => LIB[m.type].axe && monte(LIB[w.type], LIB[m.type]) && dansBoite(toWorld(m, ...boutDe(LIB[w.type], LIB[m.type])), w));
}
// points d'appui : u, h = distance entre le dessous de la plaque et le sol sous ce point
function appuis(ax) {
  const out = [], t = S.chassis.t;
  S.comps.forEach(c => { const L = LIB[c.type], d = dims(c), u = ax === 'x' ? c.x + d.w / 2 : c.y + d.h / 2;
    if (!tient(c)) return;
    if (L.avant) { if (c.face === 'dessous') out.push({ c, u: appuiXY(c)[ax === 'x' ? 0 : 1], h: L.haut + (c.cale || 0) }); return; }
    if (L.wheel) { const m = motorOf(c); if (m) { const za = m.face === 'dessous' ? -LIB[m.type].axe : t + LIB[m.type].axe; out.push({ c, u, h: L.w / 2 - za, za, roue: true }); } }
    else if (L.haut && c.face === 'dessous') out.push({ c, u, h: L.haut + (c.cale || 0) }); });
  return out;
}
function enveloppe(l) { // contour convexe de quelques points [x, y]
  l = l.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const f = m => { const o = []; m.forEach(q => { while (o.length > 1 && (o[o.length - 1][0] - o[o.length - 2][0]) * (q[1] - o[o.length - 2][1]) - (o[o.length - 1][1] - o[o.length - 2][1]) * (q[0] - o[o.length - 2][0]) <= 1e-9) o.pop(); o.push(q); }); o.pop(); return o; };
  return f(l).concat(f(l.slice().reverse()));
}
function elevation() {
  const svg = $('vue'), box = svg.clientWidth; if (!box) return; if (sansPlaque()) { svg.innerHTML = ''; return; }
  const roul = roulage(), ax = vueSens === 'cote' ? roul : roul === 'x' ? 'y' : 'x';
  const W = ax === 'x' ? S.chassis.L : chH(), t = S.chassis.t, cote_ = ax === roul, rp = $('plan').getBoundingClientRect(), a0 = Math.min(rp.width / (vb.x1 - vb.x0), rp.height / (vb.y1 - vb.y0));
  // repère du plan sans zoom : la vue garde toujours le robot entier
  const ctm = a0 ? { a: a0, e: rp.left + rp.width / 2 - (vb.x0 + vb.x1) / 2 * a0 } : null;
  const pts = appuis(ax), roues = pts.filter(p => p.roue), po = posture(), ecart = pts.length ? Math.max(...pts.map(q => q.u)) - Math.min(...pts.map(q => q.u)) : 0;
  const p = po && (po.chute || ecart > 1) ? po[ax] : null, chute = !!p && po.chute, plat = !!p && p.plat, phi = p ? p.phi : 0, seul = roues[0] || pts[0], iu = ax === 'x' ? 0 : 1;
  // projection exacte : n = verticale, (eu, ew, ez) = horizontale de la vue ; u le long de la vue, w en profondeur, z vers le haut du robot
  const n = p ? po.n : [0, 0, 1], nu = n[iu], nw = n[1 - iu], nz = n[2], D0 = p ? -po.bas : seul ? seul.h : 25, k0 = Math.hypot(1 - nu * nu, nu * nw, nu * nz), eu = (1 - nu * nu) / k0, ew = -nu * nw / k0, ez = -nu * nz / k0;
  const PR = ax === 'x' ? chH() : S.chassis.L, du = W / 2 - eu * W / 2 - ew * PR / 2; let prof = [0, PR]; // profondeur de l'élément en cours de dessin
  const bz = S.comps.filter(tient).map(c => { const k = zone(c, 0, 0, LIB[c.type].w, LIB[c.type].h); return ax === 'x' ? [k.x, k.x + k.w] : [k.y, k.y + k.h]; }), m0 = Math.min(0, ...bz.map(q => q[0])) - 14, m1 = Math.max(W, ...bz.map(q => q[1])) + 14, serre = ctm && box / ctm.a < m1 - m0; // case trop étroite : le robot entier, un peu réduit
  const ech = serre ? box / (m1 - m0) : ctm ? ctm.a : 3, x0 = serre ? m0 : W / 2 - box / ech / 2, lw = box / ech;
  const monde = (u, z, w = PR / 2) => [du + eu * u + ew * w + ez * z, nu * u + nw * w + nz * z + D0]; // [position dans la vue, hauteur au-dessus du sol]
  const mat = w => ' transform="matrix(' + [eu, -nu, -ez, nz, du + ew * w, -(nw * w + D0)].map(v => v.toFixed(5)).join(' ') + ')"';
  let g = '', top = 0, bas = { z: 1e9 };
  const rect = (u, w, z, h, f, st, rx) => { const tr = ' fill="' + f + '" stroke="' + (st || '#4c4143') + '" stroke-width="0.35"';
    if (Math.abs(nw * (prof[1] - prof[0])) < 0.1) return '<rect x="' + u + '" y="' + (-(z + h)) + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0.6) + '"' + tr + mat((prof[0] + prof[1]) / 2) + '/>';
    return '<path d="M' + enveloppe([u, u + w].flatMap(a => [z, z + h].flatMap(b => prof.map(q => { const m = monde(a, b, q); return [m[0], -m[1]]; })))).map(q => q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join('L') + 'Z" stroke-linejoin="round"' + tr + '/>'; };
  const cercle = (cu, z, q, tr, w) => '<circle cx="' + cu + '" cy="' + (-z) + '" r="' + q + '" ' + tr + mat(w === undefined ? (prof[0] + prof[1]) / 2 : w) + '/>';
  const note = (u, w, z0, z1, nom) => prof.forEach(q => [[u, z0], [u + w, z0], [u, z1], [u + w, z1]].forEach(a => { const m = monde(a[0], a[1], q)[1]; top = Math.max(top, m); if (nom && m < bas.z - 0.01) bas = { z: m, nom }; }));
  const profDe = k => (ax === 'x' ? [k.y, k.y + k.h] : [k.x, k.x + k.w]);
  const el = (c, s) => '<g class="comp" data-id="' + c.id + '"' + (sel === c.id ? ' stroke-dasharray="1.6 0.8"' : '') + '><title>' + LIB[c.type].name + '</title>' + s + '</g>';
  note(0, W, 0, t, 'le châssis');
  const ordre = c => (LIB[c.type].wheel ? 2 : LIB[c.type].axe ? 1 : 0), absents = [], dehors = S.comps.filter(c => !LIB[c.type].wheel && !tient(c)), bords = S.comps.filter(c => LIB[c.type].avant && tient(c)).flatMap(c => { const d = dims(c); return ax === 'x' ? [c.x, c.x + d.w] : [c.y, c.y + d.h]; }).concat(roues.flatMap(q => { const d = dims(q.c), l = (ax === 'x' ? d.w : d.h) / 2; return [q.u - l, q.u + l]; })).concat(S.comps.filter(c => LIB[c.type].bord && tient(c)).flatMap(c => { const d = dims(c); return ax === 'x' ? [c.x, c.x + d.w] : [c.y, c.y + d.h]; }));
  S.comps.filter(c => !dehors.includes(c)).sort((a, b) => ordre(a) - ordre(b)).forEach(c => {
    const L = LIB[c.type], d = dims(c), u = ax === 'x' ? c.x : c.y, w = ax === 'x' ? d.w : d.h, dn = c.face === 'dessous', tout = profDe({ x: c.x, y: c.y, w: d.w, h: d.h }), pose0 = h => (dn ? -h : t), st = sel === c.id ? '#008e96' : null;
    prof = tout;
    if (L.wheel) {
      const a = pts.find(q => q.c === c); if (!a) { absents.push(L.name); return; }
      const R = L.w / 2, cx = u + w / 2, profil = (c.rot % 180 === 0) === (ax === 'x');
      top = Math.max(top, ...prof.map(q => monde(cx, a.za, q)[1] + R));
      const faces = Math.abs(nw * (prof[1] - prof[0])) < 0.1 ? [undefined] : prof.slice().sort((v, q) => (v - q) * (ax === 'x' ? 1 : -1)), pres = faces[faces.length - 1];
      g += el(c, profil ? faces.map(q => cercle(cx, a.za, R - 0.6, 'fill="' + (L.col || '#2a2d31') + '" fill-opacity="' + (L.col ? 0.6 : 0.3) / faces.length + '" stroke="' + (st || '#2a2d31') + '" stroke-width="1.2"', q)).join('') + cercle(cx, a.za, R * 0.62, 'fill="none" stroke="#2a2d31" stroke-width="0.4"', pres) + cercle(cx, a.za, 2, 'fill="#fff" stroke="#2a2d31" stroke-width="0.5"', pres)
        : Math.abs(nw) < 0.002 ? rect(u, w, a.za - R, L.w, L.col || '#2a2d31', st, 1.5) // roue vue par la tranche ; inclinée, on prend le contour du cylindre
          : '<path d="M' + enveloppe(Array.from({ length: 48 }, (_, i) => i * Math.PI / 24).flatMap(v => [u, u + w].map(x => { const m = monde(x, a.za + R * Math.sin(v), (prof[0] + prof[1]) / 2 + R * Math.cos(v)); return [m[0], -m[1]]; }))).map(q => q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join('L') + 'Z" fill="' + (L.col || '#2a2d31') + '" stroke="' + (st || '#4c4143') + '" stroke-width="0.35"/>');
      return;
    }
    if (L.avant) {
      if (!dn) return; const ca = c.cale || 0, b = (x, y, w2, h2, z0, h3, col, bo) => { const k = zone(c, x, y, w2, h2); prof = profDe(k); return rect(k[ax], ax === 'x' ? k.w : k.h, z0 - ca, h3, col, st || bo); }, cote2 = (c.rot % 180 === 0) === (ax === 'y'), ce = appuiXY(c)[ax === 'x' ? 0 : 1], z = -11 - ca;
      const serv = L.std ? [78, 24.8, 20, 40.7, -35.5, 38] : [82, 22.9, 12, 22.5, -24.2, 23.4], k = zone(c, ...serv.slice(0, 4)); let s2 = (ca ? b(...L.emprise, 0, ca, '#2f7fc1', '#1b5688') : '') + b(...serv, L.std ? '#26292d' : '#1e88e5', '#0e1012');
      s2 += b(24.5, 26.5, 127, 8.5, -5, 5, '#2f8f3d', '#1d5c27') + b(66, 15, 44, L.h - 15, -5, 5, '#2f8f3d', '#1d5c27') + [38, 128].map(x => b(x, 10, 10, 33, -17, 11.7, '#2d69d7', '#173f8a')).join('') + b(28, 10, 120, 10, 0.6, 3, '#d8322c', '#8e1b17');
      prof = tout; s2 += cote2 ? cercle(ce, z, 33.4, 'fill="#2a2d31" fill-opacity="0.3" stroke="' + (st || '#2a2d31') + '" stroke-width="1.2"') + cercle(ce, z, 3.4, 'fill="#c9ced3" stroke="#2a2d31" stroke-width="0.4"') : [5, 160].map(x => b(x, 1, 11, 68, -45, 68, '#2a2d31', '#16181a')).join('');
      prof = profDe(k); note(k[ax], ax === 'x' ? k.w : k.h, serv[4] - ca, 0, 'le servomoteur de direction'); top = Math.max(top, monde(ce, z)[1] + 34); g += el(c, s2); return;
    }
    if (L.haut) {
      if (!dn) return; const ca = c.cale || 0, q = L.socle, cx = u + w / 2, R = L.bille / 2, lc = q.corps[(c.rot % 180 === 0) === (ax === 'x') ? 0 : 1], bo = st || '#1d1f22';
      const socle_ = (ca ? rect(u, w, -ca, ca, '#2f7fc1', st || '#1b5688') : '') + rect(u, w, -ca - q.ep, q.ep, q.col, bo); prof = profDe(zone(c, (L.w - q.corps[0]) / 2, (L.h - q.corps[1]) / 2, q.corps[0], q.corps[1]));
      const bille = cercle(cx, -ca - L.haut + R, R, 'fill="' + (q.griffes ? '#c3cad0' : '#f1f1ee') + '" stroke="' + (st || '#5f676d') + '" stroke-width="0.4"'), gr = x => rect(x, 4, -ca - q.corps[2], q.corps[2] - q.ep, q.col, bo);
      g += el(c, socle_ + bille + (q.griffes ? gr(cx - lc / 2) + gr(cx + lc / 2 - 4) + gr(cx - 2) : rect(cx - lc / 2, lc, -ca - q.corps[2], q.corps[2] - q.ep, q.col, bo)));
      return;
    }
    if (c.type === 'caster') { absents.push(L.name); return; }
    if (L.bord) { // équerre, porte-capteurs, carte et capteurs à la hauteur réglée
      const q = reglage(c), z = q.haut - q.w - (L.vis || 6.2), cinq = c.type === 'supligne5', mk = c.type === 'supmline', ox = (L.w - 69) / 2, oy = L.bord - 35.5, b0 = (x, y, w2, h2, z0, h3, col, bo) => { const k = zone(c, x, y, w2, h2); prof = profDe(k); return rect(k[ax], ax === 'x' ? k.w : k.h, z0, h3, col, st || bo); }, b = (x, y, ...r) => b0(x + ox, y + oy, ...r);
      if (mk) { const bl = ['#5a9fd6', '#1b5688'], eq = ['#2f7fc1', '#1b5688'], s = b(4.5, 30.5, 60, 19, q.haut - 3, 3, ...eq) + [5.5, 53.5].map(x => b(x, 30.5, 10, 5, q.haut - 21, 18, ...eq) + b(x, 27, 10, 3.5, z, 17, ...bl)).join('') + b(5.5, 27, 58, 3.5, z + 13, 4, ...bl) + [3, 47].map(x => b0(x, 21.8, 14, 10.8, z, 3, ...bl)).join('') + b0(0, 0, 64, 28.6, z - 1.6, 1.6, '#6a2c91', '#3e1757') + [12, 22, 32, 42, 52].map(x => b0(x - 1.7, 5.6, 3.4, 3.4, z - 3.6, 2, '#1f2226', '#000')).join(''), k = zone(c, ...L.capt); prof = profDe(k); note(k[ax], ax === 'x' ? k.w : k.h, z + L.vis - L.sous, q.haut, ''); g += el(c, s); return; }
      let s = b(4.5, 30.5, 60, 19, q.haut - 3, 3, '#2f7fc1', '#1b5688') + b(5.5, 30.5, 10, 5, q.haut - 21, 18, '#2f7fc1', '#1b5688') + b(53.5, 30.5, 10, 5, q.haut - 21, 18, '#2f7fc1', '#1b5688');
      s += b(5.5, 27, 58, 3.5, z + 9, 4, '#5a9fd6', '#1b5688') + b(5.5, 27, 10, 3.5, z, 13, '#5a9fd6', '#1b5688') + b(53.5, 27, 10, 3.5, z, 13, '#5a9fd6', '#1b5688') + (cinq ? [9, 75].map(x => b0(x, 20.2, 12, 2.5, z, 13, '#5a9fd6', '#1b5688') + b0(x, 12, 12, 10.7, z, 3, '#5a9fd6', '#1b5688')).join('') : b(0, 19.8, 12, 10.7, z, 3, '#5a9fd6', '#1b5688') + b(57, 19.8, 12, 10.7, z, 3, '#5a9fd6', '#1b5688'));
      if (cinq) s += b0(0, 0, 96, 20, z - 1.8, 1.8, '#2a6fb8', '#174a82') + [4.2, 24, 48, 72, 91.8].map(x => b0(x - 3, 0.3, 6, 10.2, z - 7.8, 6, '#1f2226', '#000')).join('');
      else s += b(0, 0, 69, 28, z - 1.6, 1.6, '#1b1d20', '#000') + [10.8, 34.5, 58.2].map(x => b(x - 2.9, 4.5, 5.8, 10.2, z - 8.9, 7.3, '#3a3f44', '#111') + b(x - 1.5, 14.3, 3, 3, z, 6.5, '#e53935', '#7f1010')).join('');
      const k = zone(c, ...L.capt); prof = profDe(k); note(k[ax], ax === 'x' ? k.w : k.h, z + 6.2 - L.sous, q.haut, '');
      g += el(c, s); return;
    }
    if (L.colonne && dn) { // entretoise et petit capteur de ligne
      const h = colonne(c).h, [hx, hy] = L.holes[0], b = (x, y, w2, h2, z0, h3, col, bo) => { const k = zone(c, x, y, w2, h2); prof = profDe(k); return rect(k[ax], ax === 'x' ? k.w : k.h, z0, h3, col, st || bo); };
      g += el(c, (h ? b(hx - ENTRE.d / 2, hy - ENTRE.d / 2, ENTRE.d, ENTRE.d, -h, h, '#5a9fd6', '#1b5688') : '') + b(0, 0, L.w, L.h, -h - 1.6, 1.6, '#3a2a55', '#111') + b(L.w - 5, L.h / 2 - 3, 4.6, 6, -h - L.colonne.sous, L.colonne.sous - 1.6, '#1f2226', '#000')); prof = tout; note(u, w, -h - L.colonne.sous, 0, 'le capteur de ligne'); return;
    }
    if (L.pieces) {
      const z = dn ? -L.dessus : t; const ps = L.pieces(z); if (!L.msw || c.rot === 270) ps.reverse(); /* microrupteurs : devant l'équerre, vus de face */ g += el(c, ps.map(([x, y, w2, h2, z0, h3, col, bo]) => { const k = zone(c, x, y, w2, h2); prof = profDe(k); return rect(k[ax], ax === 'x' ? k.w : k.h, z0, h3, col, st || bo); }).join('')); prof = tout; note(u, w, z, z + L.dessus, ''); return;
    }
    if (L.lame || L.debout) {
      const b = (x, y, w2, h2, z0, h3, col, bo) => { const k = zone(c, x, y, w2, h2); prof = profDe(k); return rect(k[ax], ax === 'x' ? k.w : k.h, z0, h3, col, st || bo); }; let q;
      if (L.debout) { const z = dn ? -31 : t; q = b(0, 13.6, 50, 18, z, 3, '#5a9fd6', '#1b5688') + b(0, 13.6, 50, 3, z, 28, '#5a9fd6', '#1b5688') + b(0, 12, 50, 1.6, z + 3, 25, '#1565c0', '#0d47a1') + [5, 29.4].map(x => b(x, 0, 15.6, 12, z + 9.2, 15.6, '#c9ced2', '#6c747a')).join(''); prof = tout; note(u, w, z, z + 28, ''); }
      else { const T = lameH(c); if (!dn) return; q = b(0, LAME.av, L.w, LAME.pied, -LAME.ep, LAME.ep, '#5a9fd6', '#1b5688');
        if ((c.rot % 180 === 0) !== (ax === 'x')) { const m0 = zone(c, 0, 0, L.w, L.h), mi = ax === 'x' ? m0.y + m0.h / 2 : m0.x + m0.w / 2; q += '<path d="M' + lameProfil(T).map(p => { const a = toWorld(c, L.w / 2, p[0]), m = monde(a[ax === 'x' ? 0 : 1], p[1], mi); return m[0].toFixed(2) + ' ' + (-m[1]).toFixed(2); }).join('L') + 'Z" fill="#cfd6db" stroke="' + (st || '#5f676d') + '" stroke-width="0.4"/>'; } else q += b(0, 0, L.w, LAME.av, -T, T, '#cfd6db', '#5f676d');
        prof = tout; const z0 = zone(c, 0, 0, L.w, 3.5); prof = profDe(z0); note(z0[ax], ax === 'x' ? z0.w : z0.h, -T, 0, 'la lame'); }
      g += el(c, q); return;
    }
    if (L.entre) { // entretoises, carte et capteurs, dessous ou dessus
      const B = L.barre, q = entretoise(c), z = dn ? -q.h - B.ep : t + q.h, e = ENTRE.d, b = (x, y, w2, h2, z0, h3, col, bo) => { const k = zone(c, x, y, w2, h2); prof = profDe(k); return rect(k[ax], ax === 'x' ? k.w : k.h, z0, h3, col, st || bo); };
      g += el(c, (q.h ? B.vis.map(v => b(v[0] - e / 2, v[1] - e / 2, e, e, dn ? -q.h : t, q.h, '#5a9fd6', '#1b5688')).join('') : '') + b(0, 0, B.l, B.h, z, B.ep, B.col, '#174a82') + b(B.fiches[0], B.peigne[1], B.fiches[2], B.fiches[1] + B.fiches[3] - B.peigne[1], z + B.ep, 2.5, '#0c0d0f', '#555') + B.capt.map(k => b(...k, z - B.hc, B.hc, '#1f2226', '#000')).join(''));
      prof = tout; if (dn) note(u, w, z - B.hc, 0, ''); else if (!q.bute) B.capt.forEach(k => { const m = zone(c, ...k); prof = profDe(m); note(m[ax], ax === 'x' ? m.w : m.h, z - B.hc, 0, 'les capteurs de ligne'); }); prof = tout; top = Math.max(top, z + B.ep + 3); return;
    }
    const H = L.relief ? 3 : L.dessus || (L.flanc ? 12.1 : HAUT[c.type] || 10), z = pose0(H), f = L.holes && L.axe ? '#2f7fc1' : TEINTE[c.type] || '#1565c0';
    let s = rect(u, w, z, H, f, st);
    const am = axeMoteur(L); if (am) { // axe de sortie du moteur : de profil un disque, sinon une tige
      const za = dn ? -L.axe : t + L.axe, bout = (y0, y1, e, col, bo) => { const k = zone(c, am.x - e / 2, y0, e, y1 - y0); prof = profDe(k); const lg = ax === 'x' ? k.w : k.h; return (c.rot % 180 === 0) === (ax === 'x') ? cercle(k[ax] + lg / 2, za, e / 2, 'class="axem" fill="' + col + '" stroke="' + bo + '" stroke-width="0.35"') : rect(k[ax], lg, za - e / 2, e, col, bo, 0.3).replace(/^<(\w+)/, '<$1 class="axem"'); };
      s += (am.nez ? bout(am.nez[0], 0, am.nez[1] * 2, am.nez[2], '#6f777e') : '') + am.l.map(q => bout(q[0], q[1], am.d, '#c9ced3', '#5f666c')).join(''); prof = tout; }
    if (L.relief) { L.relief.forEach(q => { const k = zone(c, q[0], q[1], q[2], q[3]); prof = profDe(k); s += rect(ax === 'x' ? k.x : k.y, ax === 'x' ? k.w : k.h, dn ? -q[4] - q[5] : t + q[4], q[5], q[6], q[7] ? q[6] : '#000'); }); prof = tout; note(u, w, dn ? -L.dessus : t, dn ? 0 : t + L.dessus, ''); }
    if (L.perce && !dn) fixSlots().filter(q => q.comp === c.id).forEach(q => { const a = ax === 'x' ? q.x : q.y, l = ax === 'x' ? q.w : q.h; prof = profDe(q); s += rect(a, l, t - L.perce.sort, L.perce.sort, '#1f2226', '#000'); note(a, l, t - L.perce.sort, 0, 'le capteur de ligne'); });
    if (c.type === 'tt') fixSlots().filter(q => q.comp === c.id).forEach(q => { const m = ax === 'x' ? q.x + q.w / 2 : q.y + q.h / 2, b = (ax === 'x') === (c.rot % 180 === 0) ? 26 : 5; prof = profDe(q); s += rect(m - b / 2, b, dn ? t : -5, 5, '#2f7fc1', '#1b5688'); if (!dn) note(m - b / 2, b, -5, 0, 'la patte en T'); });
    prof = tout; note(u, w, z, z + H, dn ? L.name : '');
    g += el(c, s);
  });
  if (S.coque && S.coque.vue !== 'non') { const q = coque(); prof = [0, PR]; g += '<g opacity="0.22" pointer-events="none">' + rect(0, W, t, q.H + COQUE.toit, '#35a7b5', '#0b5f69') + '</g>'; note(0, W, t, t + q.H + COQUE.toit, ''); }
  prof = [0, PR]; const plaque = rect(0, W, 0, t, '#d9bd94', sel === 'chassis' ? '#008e96' : '#6f5440');
  const E = 7, hv = top + 10, d1 = monde(0, 0), d2 = monde(W, 0), sol = '<rect x="' + x0 + '" y="0" width="' + lw + '" height="' + E + '" fill="#d8d0c8"/><path d="M' + x0 + ' 0h' + lw + '" stroke="#6f655e" stroke-width="0.6"/>';
  const niveau = p && !plat ? '<path d="M' + Math.min(d1[0], d2[0]) + ' ' + (-Math.max(d1[1], d2[1])) + 'H' + Math.max(d1[0], d2[0]) + '" stroke="#c62828" stroke-width="0.5" stroke-dasharray="3 1.6"/>' : '';
  const fl = (x, z) => '<path d="M' + x + ' 0V' + (-z) + '" stroke="#5f5853" stroke-width="0.3"/><path d="M' + x + ' 0l-1 -2.4h2zM' + x + ' ' + (-z) + 'l-1 2.4h2z" fill="#5f5853"/><text x="' + x + '" y="' + (-z / 2 + 1.3) + '" font-size="' + 12 / ech + '" fill="#3c3432" stroke="#fbf9f6" stroke-width="' + 3 / ech + '" paint-order="stroke" text-anchor="middle">' + fmt(z) + '</text>';
  svg.setAttribute('viewBox', x0 + ' ' + (-hv) + ' ' + lw + ' ' + (hv + E)); svg.style.height = Math.round((hv + E) * ech) + 'px';
  svg.innerHTML = sol + '<g>' + plaque + g + '</g>' + niveau + (p ? fl(Math.min(d1[0], ...bords) - 6, d1[1]) + fl(Math.max(d2[0], ...bords) + 6, d2[1]) : '');
  const deg = Math.abs(phi) * 180 / Math.PI, v = $('vueEtat');
  v.className = 'etatvue ' + (!p ? 'attente' : plat ? 'plat' : 'penche');
  v.textContent = !p ? (cote_ ? 'Place une roue au bout d\'un moteur et un deuxième appui (roue folle ou autre roue) pour vérifier l\'horizontalité.' : 'Place une roue motrice de chaque côté pour vérifier l\'horizontalité.')
    : plat ? '✓ Châssis horizontal' : (chute ? 'Il manque un appui : le robot bascule de ' : 'Le châssis penche de ') + fmt(deg) + '° vers ' + versOu(ax, p.phi);
  $('vueInfo').textContent = (p ? 'Garde au sol la plus faible : ' + (bas.z > 0.05 ? fmt(bas.z) + ' mm' : '0 mm, ça touche le sol') + ' (' + bas.nom + '). ' : '') + (dehors.length ? 'Hors du châssis, ne compte pas : ' + [...new Set(dehors.map(c => LIB[c.type].name))].join(', ') + '. ' : '') + (absents.length ? 'Non représenté, hauteur inconnue ou pas de moteur en face : ' + [...new Set(absents)].join(', ') + '. ' : '') + (p && Math.abs(nw) > 0.01 ? 'Hauteurs lues au milieu de la profondeur.' : ''); $('vue').parentElement.parentElement.title = $('vueInfo').textContent; // info-bulle, quand la phrase est cachée sur un petit écran
  $('vueCote').setAttribute('aria-pressed', String(vueSens === 'cote')); $('vueFace').setAttribute('aria-pressed', String(vueSens === 'face'));
  svg.setAttribute('aria-label', (cote_ ? 'Vue de côté' : 'Vue de face') + ' du robot posé sur le sol. ' + v.textContent);
}

// ---------- dessin du plan ----------
function el(tag, attrs, html) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html !== undefined) e.innerHTML = html; return e; }
function bbox() {
  let x0 = 0, y0 = 0, x1 = S.chassis.L, y1 = chH();
  S.comps.forEach(c => { const d = dims(c); x0 = Math.min(x0, c.x); y0 = Math.min(y0, c.y); x1 = Math.max(x1, c.x + d.w); y1 = Math.max(y1, c.y + d.h); });
  reperes().forEach(e => { const b = boite(e); x0 = Math.min(x0, b.x + 10); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.w); y1 = Math.max(y1, b.y + b.h - 10); });
  return { x0: x0 - 26, y0: y0 - 16, x1: x1 + 16, y1: y1 + 26 };
}
function chassisPath() { const c = S.chassis; if (c.shape === 'circle') return 'M' + c.L + ' ' + c.L / 2 + 'A' + c.L / 2 + ' ' + c.L / 2 + ' 0 1 1 0 ' + c.L / 2 + 'A' + c.L / 2 + ' ' + c.L / 2 + ' 0 1 1 ' + c.L + ' ' + c.L / 2 + 'Z'; return G.pathOf(G.outlinePoly(c)); }
function cote(x1, y1, x2, y2, label, vertical, cle) { // cle : cote du châssis modifiable en cliquant dessus
  const g = '<g class="cote" stroke="#8d6e57" stroke-width="0.35" fill="#8d6e57">';
  const ar = vertical ? 'M' + x1 + ' ' + y1 + 'l-1.4 3h2.8zM' + x2 + ' ' + y2 + 'l-1.4 -3h2.8z' : 'M' + x1 + ' ' + y1 + 'l3 -1.4v2.8zM' + x2 + ' ' + y2 + 'l-3 -1.4v2.8z';
  const tx = vertical ? '<text x="' + (x1 - 2.5) + '" y="' + (y1 + y2) / 2 + '" font-size="4" stroke="none" text-anchor="middle"' + (cle ? saisie('chassis', cle) : '') + ' transform="rotate(-90 ' + (x1 - 2.5) + ' ' + (y1 + y2) / 2 + ')">' + label + '</text>'
    : '<text x="' + (x1 + x2) / 2 + '" y="' + (y1 + 5.2) + '" font-size="4" stroke="none" text-anchor="middle"' + (cle ? saisie('chassis', cle) : '') + '>' + label + '</text>';
  return g + '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" fill="none"/><path d="' + ar + '" stroke="none"/>' + tx + '</g>';
}
// zoom : rectangle du plan affiché, null = tout le robot
let zo = null;
const cadre = () => zo || { x: vb.x0, y: vb.y0, w: vb.x1 - vb.x0, h: vb.y1 - vb.y0 };
function poserCadre() {
  const k = cadre(); $('plan').setAttribute('viewBox', k.x + ' ' + k.y + ' ' + k.w + ' ' + k.h);
  const z = (vb.x1 - vb.x0) / k.w; $('zNiv').textContent = Math.round(z * 100) + ' %'; $('zMoins').disabled = $('zNiv').disabled = !zo; $('zPlus').disabled = z > 7.9;
}
function borner() { // le centre de la vue reste sur le dessin
  zo.x = Math.max(vb.x0, Math.min(vb.x1, zo.x + zo.w / 2)) - zo.w / 2; zo.y = Math.max(vb.y0, Math.min(vb.y1, zo.y + zo.h / 2)) - zo.h / 2;
}
function zoomer(f, p) { // p : point du plan qui reste immobile
  const k = cadre(), W = vb.x1 - vb.x0, H = vb.y1 - vb.y0, z = Math.min(8, W / k.w * f); p = p || { x: k.x + k.w / 2, y: k.y + k.h / 2 };
  if (z <= 1.01) zo = null;
  else { const w = W / z, h = H / z; zo = { x: p.x - (p.x - k.x) * w / k.w, y: p.y - (p.y - k.y) * h / k.h, w, h }; borner(); }
  poserCadre();
}
// ---------- contour libre ----------
const R2 = v => Math.round(v * 100) / 100, estLibre = () => S.chassis.shape === 'libre';
const ptSel = () => { const m = /^(pt|co):(.+)$/.exec(sel || ''); if (!m || !estLibre()) return null; const i = S.chassis.pts.findIndex(p => p.id === m[2]); return i < 0 ? null : { k: m[1], i, p: S.chassis.pts[i] }; };
const pt = (x, y, r0, f) => ({ id: nid('p'), x: R2(x), y: R2(y), r: r0 || 0, f: R2(f || 0) });
function enPoints(c) { // forme simple -> points modifiables
  if (c.shape === 'libre') return c.pts;
  if (c.shape === 'circle') { const r0 = c.L / 2, f = r0 * (1 - Math.SQRT1_2), k = r0 * Math.SQRT1_2; return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => pt(r0 + a * k, r0 + b * k, 0, f)); }
  const q = c.shape === 'rrect' ? c.r : 0; return [pt(0, 0, q), pt(c.L, 0, q), pt(c.L, c.W, q), pt(0, c.W, q)];
}
// remet le coin haut gauche du contour en (0, 0) : tout le robot suit, rien ne bouge à l'écran
function recaler() {
  if (!estLibre()) return; const P = G.outlinePoly(S.chassis), X = P.map(p => p[0]), Y = P.map(p => p[1]), dx = Math.min(...X), dy = Math.min(...Y);
  S.chassis.L = R2(Math.max(...X) - dx); S.chassis.W = R2(Math.max(...Y) - dy);
  if (Math.abs(dx) < 0.005 && Math.abs(dy) < 0.005) return;
  [S.chassis.pts, S.comps, S.holes, S.slots, reperes()].forEach(l => l.forEach(e => { e.x = R2(e.x - dx); e.y = R2(e.y - dy); }));
  if (vb) { vb.x0 -= dx; vb.x1 -= dx; vb.y0 -= dy; vb.y1 -= dy; } if (zo) { zo.x -= dx; zo.y -= dy; }
}
function modifierContour(f) { snapshot(); f(); recaler(); changed(); }
function ajouterPoint(i) { // au milieu du côté i ; un côté bombé garde sa courbe
  const g = G.cote(S.chassis.pts, i), F = Math.abs(g.f), R = F ? (g.c * g.c / 4 + F * F) / (2 * F) : 0, f = F ? Math.sign(g.f) * R * (1 - Math.cos(Math.atan(2 * F / g.c))) : 0, q = pt(g.m[0] + g.n[0] * g.f, g.m[1] + g.n[1] * g.f, 0, f);
  modifierContour(() => { g.a.f = R2(f); S.chassis.pts.splice(i + 1, 0, q); sel = 'pt:' + q.id; });
}
function retirerPoint(i) { if (S.chassis.pts.length < 4) return; modifierContour(() => { S.chassis.pts.splice(i, 1); sel = 'chassis'; }); }
// côtés d'un châssis quelconque : une forme simple garde ses cotes tant qu'on n'y touche pas
let virt = null, virtDe = '';
function ptsContour() { const c = S.chassis; if (estLibre()) return c.pts; const k = [c.shape, c.L, c.W, c.r].join(); if (k !== virtDe) { virt = enPoints(c); virtDe = k; } return virt; }
const arSel = () => { const m = /^ar:(\d)$/.exec(sel || ''); return m && !estLibre() ? +m[1] : -1; };
const selCote = i => (estLibre() ? 'co:' + S.chassis.pts[i].id : 'ar:' + i);
function traitCote(pts, i) { // points le long du côté i
  const g = G.cote(pts, i), F = Math.abs(g.f), c = g.c; if (F < 0.01) return [[g.a.x, g.a.y], [g.b.x, g.b.y]];
  const R = (c * c / 4 + F * F) / (2 * F), T = 2 * Math.atan(2 * F / c), u = [(g.b.x - g.a.x) / c, (g.b.y - g.a.y) / c], o = [];
  for (let k = -12; k <= 12; k++) { const a = T * k / 12, l = R * Math.sin(a), h = Math.sign(g.f) * (R * Math.cos(a) - R + F); o.push([g.m[0] + u[0] * l + g.n[0] * h, g.m[1] + u[1] * l + g.n[1] * h]); } return o;
}
const surSegment = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p.x - a[0]) * dx + (p.y - a[1]) * dy) / (dx * dx + dy * dy || 1))), x = a[0] + t * dx, y = a[1] + t * dy; return { x, y, e: Math.hypot(p.x - x, p.y - y) }; };
function coteProche(p, sauf = -1) { let r = { i: -1, e: Infinity }; const P = ptsContour(); P.forEach((q, i) => { if (i === sauf) return; const l = traitCote(P, i); for (let k = 1; k < l.length; k++) { const s = surSegment(p, l[k - 1], l[k]); if (s.e < r.e) r = { ...s, i, droit: l.length === 2 }; } }); return r; }
const px = () => { const m = $('plan').getScreenCTM(); return 1 / (m && m.a || 4); };
function coteSous(p) { const r = coteProche(p); return r.e < 9 * px() ? r.i : -1; }
const ligneSVG = (l, c, e, t) => '<path d="M' + l.map(q => q[0] + ' ' + q[1]).join('L') + '" fill="none" stroke="' + c + '" stroke-width="' + e * px() + '" stroke-linecap="round"' + (t ? ' stroke-dasharray="' + 5 * px() + '"' : '') + ' pointer-events="none"/>';
function coteChoisi() { const i = arSel(), k = cnSel(); if (k >= 0 && !trace) { const p = ptsContour()[k]; return '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + 9 * px() + '" fill="#f57c00" fill-opacity="0.35" stroke="#f57c00" stroke-width="' + 2 * px() + '" pointer-events="none"/>'; } return i < 0 || trace ? '' : ligneSVG(traitCote(ptsContour(), i), '#f57c00', 5); }
// coins : un congé (arrondi) se donne par son diamètre
const arcCoin = r => r * (1 - Math.SQRT1_2);
function rayonCoin(i) { return ptsContour()[i] ? ptsContour()[i].r || 0 : 0; }
function coinSous(p) { // coin entre deux côtés droits, à moins de 12 pixels (du sommet ou de son arrondi)
  if (S.chassis.shape === 'circle') return -1; const P = ptsContour(), n = P.length; let b = { i: -1, e: 12 * px() };
  P.forEach((q, i) => { const a = P[(i + n - 1) % n], z = P[(i + 1) % n]; if (Math.abs(a.f) > 0.05 || Math.abs(q.f) > 0.05) return; const u = [a.x - q.x, a.y - q.y], v = [z.x - q.x, z.y - q.y], lu = Math.hypot(...u) || 1, lv = Math.hypot(...v) || 1, w = [u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv], lw = Math.hypot(...w); if (lw < 0.05) return;
    const s = Math.sqrt(Math.max(0, 1 - lw * lw / 4)), d = q.r ? q.r * (1 / Math.max(0.05, s) - 1) : 0, m = [q.x + w[0] / lw * d, q.y + w[1] / lw * d], e = Math.min(Math.hypot(p.x - q.x, p.y - q.y), Math.hypot(p.x - m[0], p.y - m[1])); if (e < b.e) b = { i, e }; });
  return b.i;
}
const selCoin = i => (estLibre() ? 'pt:' + S.chassis.pts[i].id : 'cn:' + i);
const cnSel = () => { const m = /^cn:(\d)$/.exec(sel || ''); return m && !estLibre() && S.chassis.shape !== 'circle' ? +m[1] : -1; };
function congeMax(i) { // plus grand diamètre possible : l'arrondi s'arrête à la moitié du plus petit des deux côtés
  const P = ptsContour(), n = P.length, q = P[i], a = P[(i + n - 1) % n], z = P[(i + 1) % n], u = [a.x - q.x, a.y - q.y], v = [z.x - q.x, z.y - q.y], lu = Math.hypot(...u), lv = Math.hypot(...v), th = Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / (lu * lv || 1)))); return Math.floor(Math.min(lu, lv) * Math.tan(th / 2) + 0.01);
}
function conge(i, d) { // i : un coin, ou 'tous'
  const R = k => Math.max(0, Math.min(d, congeMax(k))) / 2;
  if (i === 'tous' && !estLibre()) { if (S.chassis.shape === 'circle') return; const q = Math.min(...[0, 1, 2, 3].map(R)); modifierContour(() => { S.chassis.shape = q > 0 ? 'rrect' : 'rect'; if (q > 0) S.chassis.r = R2(q); sel = 'chassis'; }); return; }
  const l = i === 'tous' ? ptsContour().map((_, k) => R2(R(k))) : null, v = l ? 0 : R2(R(i));
  modifierContour(() => { versLibre(); if (l) S.chassis.pts.forEach((p, k) => { p.r = l[k]; }); else { S.chassis.pts[i].r = v; sel = 'pt:' + S.chassis.pts[i].id; } });
}
const champConge = i => '<div class="row one"><label class="f">Congé de ce coin : diamètre (mm), ' + congeMax(i) + ' au plus<input type="number" min="0" max="' + congeMax(i) + '" step="1" data-conge="' + i + '" value="' + R2(rayonCoin(i) * 2) + '"></label></div><div class="btns">' + [0, 10, 20, 40].filter(d => d <= congeMax(i)).map(d => '<button type="button" data-cg="' + i + '" data-d="' + d + '">' + (d ? 'Ø ' + d : 'Angle vif') + '</button>').join('') + '</div><div class="btns"><button type="button" data-cgt="' + i + '">Même congé à tous les coins</button></div>';
function versLibre() { if (!estLibre()) { S.chassis.pts = ptsContour().map(p => ({ ...p })); S.chassis.shape = 'libre'; } }
// plusieurs points choisis (Ctrl + clic, ou Ctrl + glisser autour) : le dernier choisi sert de référence
let ptsPlus = [], ptsDe = null;
const ptsChoisis = () => { const q = ptSel(); if (!q || q.k !== 'pt') return []; return [q.p].concat(ptsDe === sel ? S.chassis.pts.filter(p => p !== q.p && ptsPlus.includes(p.id)) : []); };
function choisirPts(ids) { ids = [...new Set(ids)]; sel = ids.length ? 'pt:' + ids[ids.length - 1] : 'chassis'; ptsPlus = ids.slice(0, -1); ptsDe = sel; }
function basculerPt(id) { const l = ptsChoisis().map(p => p.id).reverse(); choisirPts(l.includes(id) ? l.filter(i => i !== id) : l.concat(id)); render(true); }
function retirerPts() { const l = ptsChoisis(); if (S.chassis.pts.length - l.length < 3) return; modifierContour(() => { S.chassis.pts = S.chassis.pts.filter(p => !l.includes(p)); sel = 'chassis'; }); }
const arrondissable = p => { const P = S.chassis.pts, i = P.indexOf(p), n = P.length; return Math.abs(P[(i + n - 1) % n].f) < 0.05 && Math.abs(p.f) < 0.05; };
function congePts(d) { // même congé pour tous les points choisis ; chacun s'arrête à son plus grand arrondi possible
  const l = ptsChoisis().filter(arrondissable), R = l.map(p => R2(Math.max(0, Math.min(d, congeMax(S.chassis.pts.indexOf(p)))) / 2)); if (l.length) modifierContour(() => l.forEach((p, i) => { p.r = R[i]; }));
}
function panneauPts(l) {
  const c = l.filter(arrondissable), mx = c.length ? Math.max(...c.map(p => congeMax(S.chassis.pts.indexOf(p)))) : 0, D = c.map(p => R2((p.r || 0) * 2)), moins = c.length && Math.min(...D) < Math.max(...D);
  return '<div class="info"><strong>' + l.length + ' points sélectionnés</strong><br>Fais-en glisser un : ils se déplacent ensemble. Flèches du clavier : 1 mm.</div><div class="btns" style="margin-top:8px"><button type="button" data-pts="y">Aligner sur la même horizontale</button><button type="button" data-pts="x">Aligner sur la même verticale</button></div>' + (c.length ? '<div class="row one"><label class="f">Congé de ces ' + c.length + ' coins : diamètre (mm), ' + mx + ' au plus<input type="number" min="0" max="' + mx + '" step="1" data-ptsr="1" value="' + (moins ? '' : D[0]) + '" placeholder="' + (moins ? 'différents' : '') + '"></label></div><div class="btns">' + [0, 10, 20, 40].filter(d => d <= mx).map(d => '<button type="button" data-ptsd="' + d + '">' + (d ? 'Ø ' + d : 'Angle vif') + '</button>').join('') + '</div>' + (moins ? '<p class="hint">Diamètres : ' + D.map(fmt).join(', ') + ' mm. Un coin trop court reste à son maximum.</p>' : '') : '') + '<div class="btns"><button type="button" class="danger" data-pts="moins"' + (S.chassis.pts.length - l.length < 3 ? ' disabled' : '') + '>Retirer ces points</button></div><p class="hint">L\'alignement se fait sur le dernier point choisi (le plus gros).</p>';
}
// poignées : ronds = points, losanges = milieu des côtés
function poignees() {
  if (!estLibre() || trace || !(sel === 'chassis' || ptSel())) return '';
  const m = $('plan').getScreenCTM(), u = 1 / (m && m.a || 4), q = ptSel(); let s = '';
  S.chassis.pts.forEach((p, i) => { const g = G.cote(S.chassis.pts, i), x = g.m[0] + g.n[0] * g.f, y = g.m[1] + g.n[1] * g.f, on = q && q.k === 'co' && q.i === i, d = (on ? 8 : 6) * u;
    if (on) s += '<path d="M' + g.a.x + ' ' + g.a.y + 'L' + g.b.x + ' ' + g.b.y + '" stroke="#f57c00" stroke-width="' + 2 * u + '" stroke-dasharray="' + 5 * u + '" pointer-events="none"/>';
    s += '<g class="poignee" data-co="' + p.id + '"><circle cx="' + x + '" cy="' + y + '" r="' + 15 * u + '" fill="transparent"/><path d="M' + x + ' ' + (y - d) + 'l' + d + ' ' + d + 'l' + -d + ' ' + d + 'l' + -d + ' ' + -d + 'z" fill="' + (on ? '#f57c00' : '#fff') + '" stroke="#f57c00" stroke-width="' + 2 * u + '"/></g>'; });
  const multi_ = ptsChoisis(); S.chassis.pts.forEach((p, i) => { const on = q && q.k === 'pt' && q.i === i, aussi = !on && multi_.includes(p); s += '<g class="poignee" data-pt="' + p.id + '"><circle cx="' + p.x + '" cy="' + p.y + '" r="' + 17 * u + '" fill="transparent"/><circle cx="' + p.x + '" cy="' + p.y + '" r="' + (on ? 9 : 7) * u + '" fill="' + (on ? '#008e96' : aussi ? '#4db6bc' : '#fff') + '" stroke="#008e96" stroke-width="' + 2.5 * u + '"/></g>'; });
  return s;
}
// tracé point par point
let trace = null;
// neuf : nouveau projet, on ne voit que la feuille ; efface : la plaque est enlevée, les composants restent. Rien n'est perdu tant que le tracé n'est pas terminé.
const sansPlaque = () => !!trace && !!(trace.neuf || trace.efface);
function effacerPlaque() { if (trace) return; if (masque) masquer(false); tracer(true, null, 'efface'); }
function tracer(o, part, mode) {
  const nu = sansPlaque(), neuf = nu && trace.neuf; if (o && trait) modeTrait(false); if (o && metre) modeMetre(false);
  if (o && part) { trace = { pts: [], refaits: [], cur: null, appui: false, part }; sel = null; if (!zo) vb = { x0: Math.min(vb.x0, -50), y0: Math.min(vb.y0, -50), x1: Math.max(vb.x1, S.chassis.L + 50), y1: Math.max(vb.y1, chH() + 50) }; }
  else if (o) { if (zo) zo = null; trace = { pts: [], refaits: [], cur: null, appui: false }; if (mode) trace[mode] = true; sel = null; vb = mode === 'neuf' ? { x0: -25, y0: -20, x1: 225, y1: 170 } : { x0: Math.min(vb.x0, -25), y0: Math.min(vb.y0, -20), x1: Math.max(vb.x1, 225), y1: Math.max(vb.y1, 170) }; if (mode) $('shape').selectedIndex = -1; } else trace = null;
  $('trBar').hidden = !trace; $('alBar').hidden = true; multi = false; $('al').setAttribute('aria-pressed', 'false'); $('tracer').setAttribute('aria-pressed', String(!!trace && !part)); $('retracer').setAttribute('aria-pressed', String(!!trace && !!part)); $('trNon').textContent = sansPlaque() ? (trace.neuf ? 'Revenir à mon projet' : 'Remettre la plaque') : 'Annuler le tracé'; if (nu && !trace) syncForm(); render(!(neuf && !trace));
  if (trace) $('plan').scrollIntoView({ block: 'nearest' });
}
// reprise d'une partie du contour : du point de départ au point d'arrivée, tous deux accrochés au contour existant
function redessiner(i) {
  const P = ptsContour().map(p => ({ ...p })), part = { P, sauf: i === undefined ? -1 : i }; tracer(true, part);
  if (i !== undefined) { const a = P[i], b = P[(i + 1) % P.length]; trace.pts = [{ x: a.x, y: a.y }]; part.but = { x: b.x, y: b.y }; } render(true);
}
function accrocheContour(p) { // extrémité d'un trait d'abord, puis un point le long d'un côté droit
  const u = px(), P = trace.part.P, v = P.map(q => ({ x: q.x, y: q.y, e: Math.hypot(q.x - p.x, q.y - p.y) })).sort((a, b) => a.e - b.e)[0]; if (v.e < 18 * u) return { x: v.x, y: v.y, anc: true };
  const g = alignerSur(p, refsTrace()), c = coteProche(p, trace.part.sauf); if (c.i < 0 || c.e > 9 * u || !c.droit) return { x: g.x, y: g.y };
  const d = coteProche(g, trace.part.sauf), q = d.i === c.i ? d : c; return { x: R2(q.x), y: R2(q.y), anc: true };
}
function remplacerPartie(P, l) { // l : du départ à l'arrivée ; des deux morceaux possibles, on garde celui qui laisse le plus grand châssis
  P = P.map(p => ({ ...p })); const a = l[0], b = l[l.length - 1];
  const ancre = q => { let k = P.findIndex(p => Math.hypot(p.x - q.x, p.y - q.y) < 0.05); if (k >= 0) return P[k];
    let m = { e: Infinity }; P.forEach((p, i) => { if (Math.abs(p.f) > 0.01) return; const n = P[(i + 1) % P.length], s = surSegment(q, [p.x, p.y], [n.x, n.y]); if (s.e < m.e) m = { e: s.e, i }; }); const o = pt(q.x, q.y); P.splice(m.i + 1, 0, o); return o; };
  const A = ancre(a), B = ancre(b), N = P.length, ia = P.indexOf(A), ib = P.indexOf(B), suite = (i, j) => { const o = []; for (let k = i; ; k = (k + 1) % N) { o.push({ ...P[k] }); if (k === j) return o; } };
  const neuf = l.slice(1, -1), un = suite(ib, ia), deux = suite(ia, ib); un[un.length - 1].f = 0; deux[deux.length - 1].f = 0;
  return [un.concat(neuf.map(p => pt(p.x, p.y))), deux.concat(neuf.slice().reverse().map(p => pt(p.x, p.y)))].filter(o => o.length > 2).map(o => { const Q = G.librePoly(o); return { o, s: (G.seCroise(Q) ? 0 : 1e9) + Math.abs(G.area(Q)) }; }).sort((x, y) => y.s - x.s)[0];
}
function finirPartie(fin) {
  const t = trace, { P, sauf } = t.part; if (!t.pts.length || !fin) return; const l = t.pts.concat([{ x: fin.x, y: fin.y }]); let o;
  if (sauf >= 0 && t.part.but.x === fin.x && t.part.but.y === fin.y) { o = P.map(p => ({ ...p })); o[sauf].f = 0; o.splice(sauf + 1, 0, ...t.pts.slice(1).map(p => pt(p.x, p.y))); }
  else { const r = remplacerPartie(P, l); if (!r) return; o = r.o; }
  trace = null; modifierContour(() => { S.chassis.shape = 'libre'; S.chassis.pts = o; sel = 'chassis'; }); tracer(false);
}
function finirTrace() {
  if (trace && trace.part) { finirPartie(trace.part.but); return; }
  if (!trace || trace.pts.length < 3) return; const l = trace.pts, { neuf, efface } = trace;
  if (neuf) { snapshot(); const n = blank(); n.chassis = { shape: 'libre', L: 0, W: 0, r: 0, t: S.chassis.t, pts: l.map(p => pt(p.x, p.y)) }; S = n; sel = 'chassis'; recaler(); tracer(false); changed(true); return; }
  trace = null;
  modifierContour(() => { S.chassis = { shape: 'libre', L: S.chassis.L, W: S.chassis.W, r: S.chassis.r, t: S.chassis.t, pts: l.map(p => pt(p.x, p.y)) }; if (efface) { S.holes = []; S.slots = []; } sel = 'chassis'; }); tracer(false);
}
function traceSVG() {
  if (!trace) return ''; const m = $('plan').getScreenCTM(), u = 1 / (m && m.a || 4), l = trace.pts, c = trace.cur, n = l.length; let s = '<rect x="' + vb.x0 + '" y="' + vb.y0 + '" width="' + (vb.x1 - vb.x0) + '" height="' + (vb.y1 - vb.y0) + '" fill="url(#pts)" pointer-events="none"/>';
  const T = trace.part;
  if (T) { T.P.forEach((p, i) => { s += ligneSVG(traitCote(T.P, i), i === T.sauf ? '#c62828' : '#6f5440', i === T.sauf ? 1.5 : 3, i === T.sauf); }); T.P.forEach(p => { const but = T.but && T.but.x === p.x && T.but.y === p.y; s += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + (but ? 10 : 7) * u + '" fill="#fff" stroke="' + (but ? '#f57c00' : '#008e96') + '" stroke-width="' + 2.5 * u + '"/>'; }); }
  const lg = (a, b) => { const d = Math.hypot(a.x - b.x, a.y - b.y); return d < 1 ? '' : '<text x="' + (a.x + b.x) / 2 + '" y="' + ((a.y + b.y) / 2 - 5 * u) + '" font-size="' + 12 * u + '" font-weight="600" text-anchor="middle" fill="#3c3432" stroke="#fbf9f6" stroke-width="' + 3 * u + '" paint-order="stroke">' + fmt(d) + '</text>'; };
  if (n) s += '<path d="M' + l.map(p => p.x + ' ' + p.y).join('L') + '" fill="#008e96" fill-opacity="' + (n > 2 && !T ? 0.12 : 0) + '" stroke="#008e96" stroke-width="' + 2.5 * u + '" stroke-linejoin="round"/>';
  if (n && c) s += '<path d="M' + l[n - 1].x + ' ' + l[n - 1].y + 'L' + c.x + ' ' + c.y + '" stroke="#f57c00" stroke-width="' + 2 * u + '" stroke-dasharray="' + 6 * u + ' ' + 4 * u + '"/>';
  for (let i = 1; i < n; i++) s += lg(l[i - 1], l[i]); if (n && c) s += lg(l[n - 1], c);
  l.forEach((p, i) => { s += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + (i ? 5 : 8) * u + '" fill="' + (i ? '#008e96' : '#fff') + '" stroke="#008e96" stroke-width="' + 2.5 * u + '"/>'; });
  if (c) s += '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + 5 * u + '" fill="#f57c00"/><text x="' + c.x + '" y="' + (c.y + 20 * u) + '" font-size="' + 12 * u + '" text-anchor="middle" fill="#8a4400" stroke="#fbf9f6" stroke-width="' + 3 * u + '" paint-order="stroke">' + fmt(c.x) + ' ; ' + fmt(c.y) + '</text>';
  $('trNb').textContent = !n ? (trace.neuf ? 'Nouvelle plaque : touche le plan pour poser le premier point.' : trace.efface ? 'Plaque effacée. Dessine la nouvelle : touche le plan pour poser le premier point, ou choisis une forme dans l\'onglet Châssis.' : 'Touche le plan pour poser le premier point du contour.') : n < 3 ? n + ' point' + (n > 1 ? 's' : '') + ' : continue, il en faut au moins 3.' : n + ' points : touche le premier (rond blanc) ou « Terminer » pour fermer le contour.';
  if (T) $('trNb').textContent = !n ? 'Touche le contour à l\'endroit où commence la partie à redessiner (rond blanc = extrémité d\'un trait).' : T.but ? 'Pose les nouveaux points, puis touche le rond orange. « Terminer » relie tout droit.' : 'Pose les nouveaux points, puis touche le contour à l\'endroit où tu veux le rejoindre.';
  $('trFin').disabled = T ? !T.but : n < 3; $('trMoins').disabled = T && T.but ? n < 2 : !n;
  return '<g class="trace" pointer-events="none">' + s + '</g>';
}
let trait = null, bout = null; // trait pointillé en cours ; bout de repère en train d'être déplacé
function empriseRobot() { const B = [{ x: 0, y: 0, w: S.chassis.L, h: chH() }].concat(S.comps.map(boite)), x = Math.min(...B.map(b => b.x)), y = Math.min(...B.map(b => b.y)); return { x, y, w: R2(Math.max(...B.map(b => b.x + b.w)) - x), h: R2(Math.max(...B.map(b => b.y + b.h)) - y) }; }
function depasse(e) { const r = empriseRobot(), b = boite(e), o = [[b.x - r.x, 'à gauche'], [r.x + r.w - b.x - b.w, 'à droite'], [b.y - r.y, 'en haut'], [r.y + r.h - b.y - b.h, 'en bas']].filter(q => q[0] > 0.05).map(q => 'de ' + fmt(R2(q[0])) + ' mm ' + q[1]); o.w = r.w; o.h = r.h; return o; }
let coteVise = null, caseCote = null; // cote sur laquelle on appuie ; case de saisie ouverte
let etire = null; // poignée tenue : { e, k } ; k : côtés déplacés d'une découpe (n, s, o, e) ou « ep » pour la largeur de la ligne noire
// cotes écrites sur le plan : un clic ouvre une case de saisie à leur place
const saisie = (id, k) => (porte || trace || trait || metre ? ' pointer-events="none"' : ' class="saisir" data-cote="' + k + '" data-cid="' + id + '"');
const coteT = (e, k, t) => '<tspan' + saisie(e.id, k) + '>' + t + '</tspan>';
const ecrit = (x, y, t, u) => '<text x="' + x + '" y="' + y + '" font-size="' + 12 * u + '" fill="#00767d" stroke="#fbf9f6" stroke-width="' + 3 * u + '" paint-order="stroke" text-anchor="middle" pointer-events="none">' + t + '</text>';
function poigneesSVG(ch) { // découpe choisie : huit poignées juste à l'extérieur ; ligne noire choisie : deux poignées sur ses bords
  const e = ch.length === 1 && !porte && !trace && !trait && !metre && trouver(ch[0]); if (!e || e.type || e.d || (e.g && e.g !== 'ligne')) return '';
  const u = px(), R = (souris ? 9 : 13) * u, un = (x, y, k, cur) => '<g data-poig="' + k + '" style="cursor:' + cur + '"><circle cx="' + x + '" cy="' + y + '" r="' + R + '" fill="transparent"/><rect x="' + (x - 4.5 * u) + '" y="' + (y - 4.5 * u) + '" width="' + 9 * u + '" height="' + 9 * u + '" rx="' + 2 * u + '" fill="#fff" stroke="#008e96" stroke-width="' + 2 * u + '"/></g>';
  if (e.g) { const l = Math.hypot(e.w, e.h) || 1, nx = -e.h / l, ny = e.w / l, mx = e.x + e.w / 4, my = e.y + e.h / 4, d = e.ep / 2 + 7 * u, c = Math.abs(ny) > 0.9 ? 'ns-resize' : Math.abs(nx) > 0.9 ? 'ew-resize' : 'move'; return un(mx + nx * d, my + ny * d, 'ep', c) + un(mx - nx * d, my - ny * d, 'ep', c) + ecrit(mx, my + 4 * u, coteT(e, 'ep', 'largeur ' + fmt(e.ep) + ' mm'), u); }
  const m = 8 * u, X = [e.x - m, e.x + e.w / 2, e.x + e.w + m], Y = [e.y - m, e.y + e.h / 2, e.y + e.h + m];
  return [['no', 0, 0, 'nwse'], ['ne', 2, 0, 'nesw'], ['se', 2, 2, 'nwse'], ['so', 0, 2, 'nesw'], ['n', 1, 0, 'ns'], ['e', 2, 1, 'ew'], ['s', 1, 2, 'ns'], ['o', 0, 1, 'ew']].map(q => un(X[q[1]], Y[q[2]], q[0], q[3] + '-resize')).join('') + ecrit(X[1], Y[0] - 11 * u, coteT(e, 'w', fmt(e.w)) + ' × ' + coteT(e, 'h', fmt(e.h)) + ' mm', u);
}
function etirer(p) { // le côté opposé ne bouge pas ; pas de l'aimant, sinon 0,5 mm
  const { e, k } = etire, q = pas || 0.5;
  if (k === 'ep') { const l = Math.hypot(e.w, e.h) || 1, v = Math.abs((p.x - e.x) * e.h - (p.y - e.y) * e.w) / l - etire.d; e.ep = Math.max(2, Math.min(100, Math.round(v * 2))); return; }
  const pose = (a, b, dir) => { const n = Math.round((p[a] - etire[a]) / Math.min(q, 1)) * Math.min(q, 1), f = e[a] + e[b]; if (dir > 0) e[b] = R2(Math.max(2, n - e[a])); else { e[a] = R2(Math.min(f - 2, n)); e[b] = R2(f - e[a]); } };
  if (k.includes('e')) pose('x', 'w', 1); if (k.includes('o')) pose('x', 'w', -1); if (k.includes('s')) pose('y', 'h', 1); if (k.includes('n')) pose('y', 'h', -1);
}
function prendreOuverture(id) { // ouverture automatique touchée : elle devient une découpe ordinaire, déplaçable et réglable
  const q = ouvertures().find(o => o.cable === id), c = S.comps.find(x => x.id === id); if (!q || !c) return null; snapshot(); const n = { id: nid('s'), x: q.x, y: q.y, w: q.w, h: q.h }; c.ouv = false; S.slots.push(n); sel = n.id; return n;
}
function reperesSVG(ch) {
  const u = px(), dash = 7 * u + ' ' + 4 * u; let s = '';
  reperes().forEach(e => { const on = ch.includes(e.id), b = boite(e), maxi = e.g === 'maxi', col = maxi && depasse(e).length ? '#c62828' : on ? '#008e96' : '#5e35b1', d = maxi ? 'M' + b.x + ' ' + b.y + 'h' + b.w + 'v' + b.h + 'h' + -b.w + 'z' : 'M' + e.x + ' ' + e.y + 'l' + e.w + ' ' + e.h;
    s += '<g data-kind="repere" data-id="' + e.id + '" style="cursor:grab"><path d="' + d + '" fill="none" stroke="transparent" stroke-width="' + 12 * u + '" pointer-events="stroke"/><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (on ? 2.4 : 1.6) * u + '" stroke-dasharray="' + dash + '" pointer-events="none"/></g>';
    if (maxi || on) s += '<text x="' + (maxi ? b.x + 4 * u : e.x + e.w / 2) + '" y="' + (maxi ? b.y - 5 * u : e.y + e.h / 2 - 6 * u) + '" font-size="' + 12 * u + '" fill="' + col + '" stroke="#fbf9f6" stroke-width="' + 3 * u + '" paint-order="stroke"' + (maxi ? ' pointer-events="none">maxi ' + coteT(e, 'w', fmt(R2(b.w))) + ' × ' + coteT(e, 'h', fmt(R2(b.h))) + ' mm' : saisie(e.id, 'l') + '>' + fmt(R2(Math.hypot(e.w, e.h))) + ' mm') + '</text>';
    if (on && ch.length === 1) s += [[e.x, e.y], [e.x + e.w, e.y + e.h]].map((q, i) => '<g data-bout="' + i + '" style="cursor:move"><circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + 15 * u + '" fill="transparent"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + 6 * u + '" fill="#fff" stroke="#008e96" stroke-width="' + 2.5 * u + '"/></g>').join(''); });
  const seul = !trait && !bout && ch.length === 1 && reperes().find(e => e.id === ch[0]); // milieux et centres : tous pendant un tracé, sinon ceux du repère choisi
  s += (trait ? cles() : bout ? cles(bout.e) : trace ? (trace.part ? [] : reperes().flatMap(clesRepere)) : seul ? clesRepere(seul) : []).filter(q => q.k === 'milieu' || q.k === 'centre').map(marqueCle).join('') + (trait ? viseCle(trait.b || trait.vise) : bout ? viseCle(bout.vise) : '');
  if (trait && trait.b) { if (trait.a) s += '<path d="M' + trait.a.x + ' ' + trait.a.y + 'L' + trait.b.x + ' ' + trait.b.y + '" stroke="#5e35b1" stroke-width="' + 2 * u + '" stroke-dasharray="' + dash + '" pointer-events="none"/><text x="' + trait.b.x + '" y="' + (trait.b.y - 12 * u) + '" font-size="' + 12 * u + '" fill="#5e35b1" text-anchor="middle" pointer-events="none">' + fmt(R2(Math.hypot(trait.b.x - trait.a.x, trait.b.y - trait.a.y))) + ' mm</text>'; s += [trait.a, trait.b].filter(Boolean).map(q => '<circle cx="' + q.x + '" cy="' + q.y + '" r="' + 4 * u + '" fill="#5e35b1" pointer-events="none"/>').join(''); }
  return s;
}
// points remarquables : bouts, milieux et centres du châssis et des repères
const clesRepere = e => { const k = (x, y, n) => ({ x: R2(x), y: R2(y), k: n }), { x, y, w, h } = e; if (e.g !== 'maxi') return [k(x, y, 'bout'), k(x + w, y + h, 'bout'), k(x + w / 2, y + h / 2, 'milieu')];
  return [[0, 0], [1, 0], [1, 1], [0, 1]].map(q => k(x + w * q[0], y + h * q[1], 'coin')).concat([[0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]].map(q => k(x + w * q[0], y + h * q[1], 'milieu')), k(x + w / 2, y + h / 2, 'centre')); };
const clesPlaque = () => { const P = ptsContour(); return P.map(q => ({ x: q.x, y: q.y, k: 'coin' })).concat(P.map((q, i) => { const g = G.cote(P, i); return { x: R2(g.m[0] + g.n[0] * g.f), y: R2(g.m[1] + g.n[1] * g.f), k: 'milieu' }; }), { x: R2(S.chassis.L / 2), y: R2(chH() / 2), k: 'centre' }); };
const cles = sauf => (sansPlaque() ? [] : clesPlaque()).concat(reperes().filter(e => e !== sauf).flatMap(clesRepere));
const clePres = (p, l) => { const u = 10 * px(); let b = null, m = u; l.forEach(q => { const e = Math.hypot(q.x - p.x, q.y - p.y); if (e < m - 1e-6) { m = e; b = q; } }); return b; };
const accrocheRepere = (p, sauf, org) => { // un point remarquable d'abord, sinon la grille ; org : autre bout du trait, pour rester bien horizontal ou vertical
  const c = clePres(p, cles(sauf)); if (c) return { ...c }; const g = alignerSur(p, cles(sauf)); if (!org) return g;
  const dx = Math.abs(p.x - org.x), dy = Math.abs(p.y - org.y), u = 9 * px(); if (Math.max(dx, dy) > u) { if (dx < u) g.x = org.x; else if (dy < u) g.y = org.y; } return g; };
const accrocheTrace = p => { const c = trace.neuf ? null : clePres(p, reperes().flatMap(clesRepere)); if (c) return { x: c.x, y: c.y }; const m = clePres(p, refsMir(trace.pts)); return m ? { x: m.x, y: m.y } : alignerSur(p, refsTrace()); };
const marqueCle = q => { const u = px(), a = 4.5 * u; return q.k === 'milieu' ? '<path d="M' + q.x + ' ' + (q.y - a) + 'l' + a + ' ' + a + 'l' + -a + ' ' + a + 'l' + -a + ' ' + -a + 'z" fill="#fff" stroke="#5e35b1" stroke-width="' + 1.6 * u + '" pointer-events="none"/>' : '<path d="M' + (q.x - 7 * u) + ' ' + q.y + 'h' + 14 * u + 'M' + q.x + ' ' + (q.y - 7 * u) + 'v' + 14 * u + '" stroke="#5e35b1" stroke-width="' + 1.8 * u + '" pointer-events="none"/>'; };
const viseCle = q => { const u = px(); return q && q.k ? '<circle cx="' + q.x + '" cy="' + q.y + '" r="' + 9 * u + '" fill="none" stroke="#f57c00" stroke-width="' + 2.2 * u + '" pointer-events="none"/><text x="' + q.x + '" y="' + (q.y + 23 * u) + '" font-size="' + 12 * u + '" font-weight="600" text-anchor="middle" fill="#8a4400" stroke="#fbf9f6" stroke-width="' + 3 * u + '" paint-order="stroke" pointer-events="none">' + q.k + '</text>' : ''; };
function modeTrait(o) { trait = o ? { a: null, b: null, appui: false } : null; if (o && trace) tracer(false); if (o && metre) modeMetre(false); if (o) sel = null; $('addTrait').setAttribute('aria-pressed', String(!!o)); $('addTrait').textContent = o ? 'Touche le départ, puis l\'arrivée' : '┄ Trait pointillé'; $('plan').style.cursor = o ? 'crosshair' : ''; render(true); }
function finTrait() { const { a, b } = trait; if (!a || !b || Math.hypot(a.x - b.x, a.y - b.y) < 1) return; snapshot(); const e = { id: nid('g'), g: 'trait', x: a.x, y: a.y, w: R2(b.x - a.x), h: R2(b.y - a.y) }; (S.reperes = reperes()).push(e); modeTrait(false); sel = e.id; changed(); }
const surGrille = p => { const st = pas || 1; return { x: Math.round(p.x / st) * st, y: Math.round(p.y / st) * st }; };
function tracePose() {
  const t = trace, c = t.cur; if (!c) return; t.refaits = []; const a = t.pts[0], n = t.pts.length, d = $('plan').getScreenCTM().a;
  if (t.part) { if (!n) { if (c.anc) t.pts.push({ x: c.x, y: c.y }); } else if (c.anc && Math.hypot(a.x - c.x, a.y - c.y) > 0.05) { finirPartie(c); return; } else if (!c.anc && !t.pts.some(p => p.x === c.x && p.y === c.y)) t.pts.push({ x: c.x, y: c.y }); render(true); return; }
  if (n > 2 && Math.hypot(a.x - c.x, a.y - c.y) * d < 14) { finirTrace(); return; }
  if (!t.pts.some(p => p.x === c.x && p.y === c.y)) t.pts.push({ x: c.x, y: c.y }); render(true);
}
function panneauContour(q) {
  if (!q) return '<div class="info"><strong>Contour libre</strong><br>' + S.chassis.pts.length + ' points · ' + fmt(S.chassis.L) + ' × ' + fmt(S.chassis.W) + ' mm<br>Fais glisser un <strong>rond</strong> pour déplacer un point, un <strong>losange</strong> pour arrondir un côté. Touche-les pour entrer des valeurs.<br><em>Arrondir l\'avant</em> : touche le losange du côté avant puis « Demi-cercle » ou une courbure ; ou touche un coin et donne le diamètre du congé.</div><div class="row one" style="margin-top:8px"><label class="f">Congé dans tous les coins, diamètre (mm)<input type="number" min="0" max="400" step="1" data-conge="tous" placeholder="diamètre"></label></div>';
  const g = G.cote(S.chassis.pts, q.i), av = G.cote(S.chassis.pts, (q.i + S.chassis.pts.length - 1) % S.chassis.pts.length), n = (k, v, t, x) => '<label class="f">' + t + '<input type="number" step="1" data-ct="' + k + '" value="' + R2(v) + '"' + (x || '') + '></label>';
  if (q.k === 'pt') return '<div class="info"><strong>Point ' + (q.i + 1) + ' du contour</strong></div><div class="row" style="margin-top:8px">' + n('x', q.p.x, 'X (mm)') + n('y', q.p.y, 'Y (mm)') + '</div>' + (g.f || av.f ? '<p class="hint">Un congé n\'est possible qu\'entre deux côtés droits.</p>' : champConge(q.i)) + '<div class="btns"><button type="button" class="danger" data-cb="moins"' + (S.chassis.pts.length < 4 ? ' disabled' : '') + '>Retirer ce point</button></div>';
  return '<div class="info"><strong>Côté ' + (q.i + 1) + ' du contour</strong><br>' + fmt(g.c) + ' mm entre les deux points</div><div class="row one" style="margin-top:8px">' + n('f', g.f, 'Courbure, hauteur de l\'arc (mm) : + vers l\'extérieur, − vers l\'intérieur') + '</div><div class="btns"><button type="button" data-cb="plus">Ajouter un point au milieu</button>' + (g.f ? '<button type="button" data-cb="droit">Rendre droit</button>' : '') + '<button type="button" data-cb="demi">Demi-cercle</button><button type="button" class="danger" data-cb="refaire">Supprimer ce côté et le redessiner</button></div>';
}
function render(keepView) {
  contour = null;
  { const l = choix(), k = id => { const e = trouver(id); return e && e.type && (masque || e.cache); }; if (l.some(k)) choisir(l.filter(id => !k(id))); } // un composant caché ne reste pas sélectionné
  const nu = sansPlaque(), svg = $('plan'), b = nu && trace.neuf ? vb : bbox(), vus = masque || (nu && trace.neuf) ? [] : S.comps.filter(k => !k.cache), voirTrou = k => masque || (trouver(k.comp) || {}).cache;
  if (!keepView || !vb) { vb = b; zo = null; }
  else if (!drag && !bout && !etire && !trait && !(tire && tire.parti)) vb = { x0: Math.min(vb.x0, b.x0), y0: Math.min(vb.y0, b.y0), x1: Math.max(vb.x1, b.x1), y1: Math.max(vb.y1, b.y1) };
  poserCadre();
  const c = S.chassis, H = chH(), ch = choix();
  let s = '<defs><pattern id="g10" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#e6ddd3" stroke-width="0.25"/></pattern>' +
    '<pattern id="hatch" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V3" stroke="#ffffff" stroke-width="0.8" opacity="0.4"/></pattern>' +
    '<pattern id="pts" x="' + -(pas || 10) / 2 + '" y="' + -(pas || 10) / 2 + '" width="' + (pas || 10) + '" height="' + (pas || 10) + '" patternUnits="userSpaceOnUse"><circle cx="' + (pas || 10) / 2 + '" cy="' + (pas || 10) / 2 + '" r="' + (pas === 2 ? 0.2 : 0.38) + '" fill="#8d6e57" fill-opacity="0.6"/></pattern></defs>';
  s += '<rect x="' + (Math.floor(vb.x0 / 10) * 10) + '" y="' + (Math.floor(vb.y0 / 10) * 10) + '" width="' + (vb.x1 - vb.x0 + 20) + '" height="' + (vb.y1 - vb.y0 + 20) + '" fill="url(#g10)"/>';
  const fond = s;
  // composants dessous (sous la plaque, en transparence)
  const drawComp = cc => { const L = LIB[cc.type], d = dims(cc), dn = cc.face === 'dessous';
    return '<g class="comp" data-kind="comp" data-id="' + cc.id + '"' + (dn ? ' opacity="0.95"' : '') + '><g transform="' + compTransform(cc) + '">' + filsSVG(cc) + (cc.prise && L.prise ? L.dessinPrise() : '') + (!dn && L.dos ? L.dos() : L.draw(cc.mir)) + (dn ? '<rect width="' + L.w + '" height="' + L.h + '" fill="url(#hatch)"/>' : '') + '</g>' +
      '<rect x="' + cc.x + '" y="' + cc.y + '" width="' + d.w + '" height="' + d.h + '" fill="transparent" stroke="' + (ch.includes(cc.id) ? '#008e96' : 'none') + '" stroke-width="0.8" stroke-dasharray="' + (dn ? '2 1.2' : 'none') + '"/></g>'; };
  vus.filter(cc => cc.face === 'dessous').forEach(cc => { s += drawComp(cc); });
  // plaque
  // plaque percée (règle pair-impair) : ce qui est dessous se voit à travers les perçages et les découpes
  const openings = S.slots.map(t => G.pathOf(G.roundRectPoly(t.x, t.y, t.w, t.h, Math.min(1.5, t.w / 2, t.h / 2), 4))).concat(S.holes.concat(fixHoles().filter(voirTrou)).map(h => G.pathOf(G.circlePoly(h.x, h.y, h.d / 2, 32))), fixSlots().filter(voirTrou).map(t => G.pathOf(G.roundRectPoly(t.x, t.y, t.w, t.h, 0.3, 2)))).join('');
  s += '<path fill-rule="evenodd" d="' + chassisPath() + openings + '" fill="#efe3cf" fill-opacity="' + (vus.some(cc => cc.face === 'dessous') ? 0.45 : 1) + '" stroke="#8d6e57" stroke-width="0.6"' + (sel === 'chassis' || ptSel() ? ' stroke-dasharray="3 1.5"' : '') + (trace ? ' opacity="0.35"' : '') + ' data-kind="chassis"/>';
  s += '<path fill-rule="evenodd" d="' + chassisPath() + openings + '" fill="url(#pts)" pointer-events="none"/>'; // points de la grille
  let haut = ''; // perçages et découpes choisis : dessinés au-dessus des composants le temps de les placer
  S.slots.forEach(t => { const g = '<rect class="slot" data-kind="slot" data-id="' + t.id + '" x="' + t.x + '" y="' + t.y + '" width="' + t.w + '" height="' + t.h + '" rx="' + Math.min(1.5, t.w / 2, t.h / 2) + '" fill="transparent" stroke="' + (ch.includes(t.id) ? '#008e96' : '#8d6e57') + '" stroke-width="' + (ch.includes(t.id) ? 0.8 : 0.5) + '"/>'; if (ch.includes(t.id)) haut += g; else s += g; });
  S.holes.forEach(h => { const g = '<g class="hole" data-kind="hole" data-id="' + h.id + '"><circle cx="' + h.x + '" cy="' + h.y + '" r="' + Math.max(h.d / 2, 1.8) + '" fill="transparent"/><circle cx="' + h.x + '" cy="' + h.y + '" r="' + h.d / 2 + '" fill="' + (ch.includes(h.id) ? '#ffffff" fill-opacity="0.75' : 'none') + '" stroke="' + (ch.includes(h.id) ? '#008e96' : '#8d6e57') + '" stroke-width="' + (ch.includes(h.id) ? 0.8 : 0.45) + '"/><path d="M' + (h.x - h.d / 2 - 1.2) + ' ' + h.y + 'h' + (h.d + 2.4) + 'M' + h.x + ' ' + (h.y - h.d / 2 - 1.2) + 'v' + (h.d + 2.4) + '" stroke="' + (ch.includes(h.id) ? '#008e96' : '#b9a596') + '" stroke-width="0.25"/></g>'; if (ch.includes(h.id)) haut += g; else s += g; });
  // cales de roue folle : repère visible à travers la plaque
  vus.filter(cc => cc.cale > 0 && LIB[cc.type].haut && cc.face === 'dessous').forEach(cc => { const E = LIB[cc.type].emprise, d = E ? zone(cc, ...E) : { x: cc.x, y: cc.y, ...dims(cc) }, x = d.x + d.w / 2, y = d.y + d.h / 2, v = d.h > d.w;
    s += '<g class="cale" pointer-events="none">' + (E ? '<rect x="' + (d.x - 0.6) + '" y="' + (d.y - 0.6) + '" width="' + (d.w + 1.2) + '" height="' + (d.h + 1.2) + '" rx="3" fill="none" stroke="#2f7fc1" stroke-width="0.7"/>' : '<path transform="' + placeTransform(cc) + '" d="' + G.pathOf(contourSocle(cc.type)) + '" fill="none" stroke="#2f7fc1" stroke-width="1.1"/>') + '<text x="' + x + '" y="' + y + '"' + (v ? ' transform="rotate(-90 ' + x + ' ' + y + ')"' : '') + ' dominant-baseline="central" text-anchor="middle" font-size="' + Math.min(4, Math.max(d.w, d.h) / 6) + '" font-weight="bold" fill="#1b5688" stroke="#f3ead9" stroke-width="0.9" paint-order="stroke">cale ' + fmt2(cc.cale) + '</text></g>'; });
  s += pisteSVG(); // par-dessus la plaque et les capteurs du dessous, sous les composants du dessus
  vus.filter(cc => cc.face !== 'dessous').forEach(cc => { s += drawComp(cc); });
  fixSlots().forEach(f => { s += '<rect' + (f.cable ? ' data-ouvid="' + f.cable + '" style="cursor:grab"' : '') + ' x="' + f.x + '" y="' + f.y + '" width="' + f.w + '" height="' + f.h + '" rx="' + (f.r || 0.3) + '" fill="' + (f.cable ? 'transparent' : 'none') + '" stroke="#e53935" stroke-width="0.45"' + (f.cable ? '' : ' pointer-events="none"') + '/>'; });
  fixHoles().forEach(f => { s += '<circle cx="' + f.x + '" cy="' + f.y + '" r="' + f.d / 2 + '" fill="none" stroke="#e53935" stroke-width="0.45" pointer-events="none"/>'; });
  if (ch.length === 1 && (trouver(ch[0]) || {}).d) trousLibres().forEach(q => { haut = '<circle cx="' + q.x + '" cy="' + q.y + '" r="' + (q.d / 2 + 0.9) + '" fill="none" stroke="#f57c00" stroke-width="0.6" pointer-events="none"/>' + haut; });
  if (nu) { s = fond; haut = ''; vus.filter(cc => cc.face === 'dessous').concat(vus.filter(cc => cc.face !== 'dessous')).forEach(cc => { s += drawComp(cc); }); }
  s += yeuxSVG() + haut + coteChoisi() + poignees() + traceSVG() + (nu && trace.neuf ? '' : reperesSVG(ch) + poigneesSVG(ch)) + cotesCotes() + guidesSVG() + (trace || trait || metre ? '' : symSVG()) + metreSVG();
  // contour de l'élément sélectionné sous la plaque, dessiné par-dessus tout
  ch.map(trouver).filter(se => se.face === 'dessous').forEach(se => { const d = dims(se); s += '<rect x="' + se.x + '" y="' + se.y + '" width="' + d.w + '" height="' + d.h + '" fill="#008e96" fill-opacity="0.12" stroke="#008e96" stroke-width="1" stroke-dasharray="3 1.5" pointer-events="none"/>'; });
  if (lasso) s += '<rect class="lasso" x="' + Math.min(lasso.x, lasso.x2) + '" y="' + Math.min(lasso.y, lasso.y2) + '" width="' + Math.abs(lasso.x2 - lasso.x) + '" height="' + Math.abs(lasso.y2 - lasso.y) + '" fill="#008e96" fill-opacity="0.1" stroke="#008e96" stroke-width="0.5" stroke-dasharray="2 1" pointer-events="none"/>';
  // repères de l'aimant pendant le déplacement : axe de moteur, bord ou milieu du châssis
  guides.forEach(([ax, v]) => { s += '<path class="guide" d="' + (ax === 'x' ? 'M' + v + ' ' + vb.y0 + 'V' + vb.y1 : 'M' + vb.x0 + ' ' + v + 'H' + vb.x1) + '" stroke="#008e96" stroke-width="0.5" stroke-dasharray="2.5 1.5" pointer-events="none"/>'; });
  // cotes placées sous et à gauche de tout ce qui est dessiné (roues comprises)
  const yb = Math.max(H, ...S.comps.map(cc => cc.y + dims(cc).h)) + 9, xl = Math.min(0, ...S.comps.map(cc => cc.x)) - 9;
  if (nu) { /* pas de plaque : pas de cotes */ } else if (c.shape === 'circle') s += cote(0, yb, c.L, yb, 'Ø ' + fmt(c.L) + ' mm', false, 'L');
  else { const m = c.shape !== 'libre'; s += cote(0, yb, c.L, yb, fmt(c.L) + ' mm', false, m && 'L'); s += cote(xl, 0, xl, H, fmt(c.W) + ' mm', true, m && 'W'); }
  // problèmes signalés sur le plan
  const pbs = problems(), bad = new Set(pbs.map(p => p.id));
  S.comps.concat(S.holes, S.slots).forEach(e => { if (nu || !bad.has(e.id)) return; const d = e.type ? dims(e) : e.d ? { w: e.d, h: e.d } : { w: e.w, h: e.h }, x = e.d ? e.x - e.d / 2 : e.x, y = e.d ? e.y - e.d / 2 : e.y;
    s += '<rect x="' + (x - 1.2) + '" y="' + (y - 1.2) + '" width="' + (d.w + 2.4) + '" height="' + (d.h + 2.4) + '" rx="1.5" fill="none" stroke="#e53935" stroke-width="0.5" stroke-dasharray="1.6 1" pointer-events="none"/>'; });
  svg.innerHTML = s; majHisto(); $('persp').style.visibility = nu ? 'hidden' : '';
  panel(pbs); majPastille(pbs);
  elevation(); majConseils(); if (!drag && !tire) majCoque(); demander3D();
}

// ---------- panneaux ----------
function syncForm() {
  const c = S.chassis;
  $('shape').value = c.shape; $('cL').value = c.L; $('cW').value = c.W; $('cR').value = c.r; $('cT').value = c.t; $('pname').value = S.name; $('fix').checked = !!S.fix;
  $('fR').style.display = c.shape === 'rrect' ? '' : 'none'; $('fW').style.display = c.shape === 'circle' || c.shape === 'libre' ? 'none' : ''; $('fL').style.display = c.shape === 'libre' ? 'none' : '';
  $('fL').firstChild.textContent = c.shape === 'circle' ? 'Diamètre (mm)' : 'Longueur (mm)';
}
let selVu = null, ficheOuverte = false; // élément montré dans la fenêtre ; fiche technique dépliée
$('selPanel').addEventListener('toggle', ev => { if (ev.target.matches('.fichetech')) ficheOuverte = ev.target.open; }, true);
$('selPlein').addEventListener('click', () => { const m = $('selPlein').closest('.md'), o = m.classList.toggle('selgrand'); $('selPlein').setAttribute('aria-pressed', String(o)); $('selPlein').textContent = o ? '⤡ Réduire' : '⤢ Agrandir'; $('selPlein').title = o ? 'Revoir le robot posé au sol et la vue 3D' : 'Utiliser toute la colonne, à la place des vues du robot'; if (!o) render(true); });
// sélection multiple : les autres éléments choisis ; elle tombe dès que l'élément principal change
let masque = false; // composants cachés : seul le châssis percé est dessiné
function masquer(o) { masque = o; render(true); }
const compsChoisis = () => choix().map(trouver).filter(e => e.type);
function cacher(l) { l = l.filter(e => e && e.type); if (!l.length) return; snapshot(); l.forEach(e => { e.cache = true; }); sel = null; changed(); }
function toutMontrer() { masque = false; if (S.comps.some(c => c.cache)) { snapshot(); S.comps.forEach(c => { delete c.cache; }); changed(); } else render(true); }
function majMasque() { // avec une sélection : ne cache qu'elle ; sans sélection : tout
  const n = S.comps.filter(c => c.cache).length, k = compsChoisis().length;
  $('masq').setAttribute('aria-pressed', String(masque)); $('masq').textContent = masque ? '👁 Afficher' : k > 1 ? '👁 Masquer les ' + k : k ? '👁 Masquer ce composant' : '👁 Tout masquer';
  $('montrer').hidden = masque || !n; $('montrer').textContent = '👁 Réafficher (' + n + ')';
}
const nomDe = x => (x.type ? LIB[x.type].name : x.g ? (x.g === 'maxi' ? 'Cadre maxi (repère)' : x.g === 'ligne' ? 'Ligne noire de la piste (repère)' : 'Trait pointillé (repère)') : x.d ? 'Perçage' : 'Découpe');
// copier et coller (clic droit, Ctrl + C et Ctrl + V) ; la copie sert aussi dans un autre projet
let presse = null;
function copier(ids) { const l = ids.map(trouver).filter(Boolean); if (l.length) presse = JSON.stringify(l); }
function coller(p) {
  if (!presse) return; const l = JSON.parse(presse), B = l.map(boite), x0 = Math.min(...B.map(b => b.x)), y0 = Math.min(...B.map(b => b.y)), x1 = Math.max(...B.map(b => b.x + b.w)), y1 = Math.max(...B.map(b => b.y + b.h)), st = pas || 1;
  let dx = 10, dy = 10; if (p) { dx = Math.round((p.x - (x0 + x1) / 2) / st) * st; dy = Math.round((p.y - (y0 + y1) / 2) / st) * st; }
  snapshot(); if (masque && l.some(e => e.type)) masque = false; const n = [];
  const occupe = () => l.some(e => (e.type ? S.comps : e.g ? reperes() : e.d ? S.holes : S.slots).some(o => o.type === e.type && Math.hypot(o.x - e.x - dx, o.y - e.y - dy) < 1)); for (let k = 0; k < 40 && occupe(); k++) { dx += 8; dy += 8; }
  l.forEach(e => { e.x = cent(e.x + dx); e.y = cent(e.y + dy); delete e.cache; e.id = nid(e.type ? 'c' : e.g ? 'g' : e.d ? 'h' : 's'); if (e.g && !S.reperes) S.reperes = []; (e.type ? S.comps : e.g ? S.reperes : e.d ? S.holes : S.slots).push(e); n.push(e.id); });
  choisir(n); changed();
}
// menu du clic droit (appui long sur une tablette)
function fermerMenu() { $('menuPlan').hidden = true; }
function ouvrirMenu(ev) {
  ev.preventDefault(); if (trace || metre || (drag && drag.moved)) return;
  if (drag) { undo.pop(); drag = null; guides = []; $('plan').classList.remove('dragging'); } doigts.clear(); pan = lasso = tire = null;
  const p = svgPoint(ev), l = under(ev.target.closest('[data-kind]'), p).slice(0, 4), a = l.length || coinSous(p) >= 0 ? -1 : coteSous(p), m = $('menuPlan'), it = [];
  l.forEach(id => { const e = trouver(id); if (e && e.type) it.push(['Masquer «\u00a0' + LIB[e.type].name + '\u00a0»', () => cacher([e])]); });
  if (l.length) { const e = trouver(l[0]), nom = e.type ? '«\u00a0' + LIB[e.type].name + '\u00a0»' : e.g ? 'ce repère' : e.d ? 'ce perçage' : 'cette découpe', ids = choix(), n = ids.includes(e.id) ? ids.length : 1; it.unshift([n > 1 ? 'Copier les ' + n + ' éléments choisis' : 'Copier ' + nom, () => copier(n > 1 ? ids : [e.id])]); if (presse) it.splice(1, 0, ['Coller ici', () => coller(p)]); it.push(['Supprimer ' + nom, () => { sel = e.id; removeSel(); }]); }
  else if (presse) it.push(['Coller ici', () => coller(p)]);
  const cn = l.length ? -1 : coinSous(p), grp = cn >= 0 && estLibre() && ptsChoisis().length > 1 && ptsChoisis().includes(S.chassis.pts[cn]) ? ptsChoisis().length : 0;
  if (grp) { [10, 20, 40].forEach(d => it.push(['Congé de Ø ' + d + ' mm dans les ' + grp + ' coins choisis', () => congePts(d)])); it.push(['Remettre ces ' + grp + ' coins à angle vif', () => congePts(0)]); }
  else if (cn >= 0) { [10, 20, 40].forEach(d => it.push(['Congé de Ø ' + d + ' mm dans ce coin', () => conge(cn, d)])); it.push(['Congé : autre diamètre…', () => { sel = selCoin(cn); render(true); const i = $('selPanel').querySelector('[data-conge]'); if (i) { i.scrollIntoView({ block: 'center' }); i.focus(); i.select(); } }]); if (rayonCoin(cn) > 0) it.push(['Remettre ce coin à angle vif', () => conge(cn, 0)]); }
  if (a >= 0) it.push(['Supprimer ce côté et le redessiner', () => redessiner(a)]);
  const plaque = !l.length && cn < 0 && a < 0 && ev.target.closest('[data-kind="chassis"]'); if (plaque) it.push(['Effacer la plaque et la redessiner', effacerPlaque]);
  if (!masque && S.comps.some(c => !c.cache)) it.push(['Masquer tous les composants', () => masquer(true)]);
  if (masque || S.comps.some(c => c.cache)) it.push(['Tout réafficher', toutMontrer]);
  if (!it.length) return;
  if (grp) { /* on garde les points choisis */ } else if (cn >= 0) sel = selCoin(cn); else if (a >= 0) sel = selCote(a); else if (l.length && !choix().includes(l[0])) sel = l[0]; else if (plaque) sel = 'chassis'; render(true);
  m.innerHTML = ''; it.forEach(([t, f]) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'menuitem'); b.textContent = t; b.addEventListener('click', () => { fermerMenu(); f(); }); m.appendChild(b); });
  m.hidden = false; m.style.left = Math.max(4, Math.min(ev.clientX, innerWidth - m.offsetWidth - 6)) + 'px'; m.style.top = Math.max(4, Math.min(ev.clientY, innerHeight - m.offsetHeight - 6)) + 'px';
}
let plus = [], plusDe = null, multi = false, lasso = null;
const reperes = () => S.reperes || [];
const trouver = id => reperes().find(x => x.id === id) || S.comps.find(x => x.id === id) || S.holes.find(x => x.id === id) || S.slots.find(x => x.id === id) || null;
const choix = () => (findSel() ? [sel].concat(plusDe === sel ? plus.filter(id => id !== sel && trouver(id)) : []) : []);
function choisir(ids) { ids = [...new Set(ids)]; sel = ids.length ? ids[ids.length - 1] : null; plus = ids.slice(0, -1); plusDe = sel; }
const boite = e => { if (e.g) return { x: Math.min(e.x, e.x + e.w), y: Math.min(e.y, e.y + e.h), w: Math.abs(e.w), h: Math.abs(e.h) }; if (e.type) { const d = dims(e); return { x: e.x, y: e.y, w: d.w, h: d.h }; } return e.d ? { x: e.x - e.d / 2, y: e.y - e.d / 2, w: e.d, h: e.d } : { x: e.x, y: e.y, w: e.w, h: e.h }; };
// une roue montée sur un moteur se déplace avec lui : c'est le moteur qu'on bouge
const porteur = e => (e.type && LIB[e.type].wheel && motorOf(e)) || e;
const porteurs = l => [...new Set(l.map(porteur))];
function decaler(e, dx, dy) { avecRoues(e, () => { e.x = cent(e.x + dx); e.y = cent(e.y + dy); }); }
function findSel() { return reperes().find(x => x.id === sel) || S.comps.find(x => x.id === sel) || S.holes.find(x => x.id === sel) || S.slots.find(x => x.id === sel) || null; }
const boutonEffacer = '<div class="btns" style="margin-top:8px"><button type="button" class="danger" data-eff="1">Effacer la plaque et la redessiner</button></div><p class="hint">Ses perçages et ses découpes partent avec elle ; les composants restent en place.</p>';
function panel(pbs) {
  const e = findSel(), p = $('selPanel');
  ['rot', 'flip', 'del'].forEach(k => { $(k).disabled = !e; }); { const q = ptSel(); $('del').disabled = !!trace || !(e || sel === 'chassis' || arSel() >= 0 || (q && (q.k === 'co' || S.chassis.pts.length > 3))); $('del').title = sel === 'chassis' ? 'Effacer la plaque pour en dessiner une autre (Suppr)' : 'Supprimer (Suppr)'; }
  $('rot').disabled = !e || !e.type && !e.w || !!e.g; $('flip').disabled = !e || !e.type; $('ret').disabled = !e || !e.type || !LIB[e.type].flanc;
  const nb = choix().length; if (nb > 1) ['rot', 'flip', 'ret'].forEach(k => { $(k).disabled = true; });
  majAligner(nb); majMasque();
  { const t = e && nb === 1 && !metre ? nomDe(e) : 'Élément sélectionné'; $('selTitre').textContent = t; if (selVu !== sel) { selVu = sel; p.scrollTop = 0; } }
  if (metre) p.innerHTML = panneauMetre();
  else if (nb > 1) p.innerHTML = '<div class="info"><strong>' + nb + ' éléments sélectionnés</strong><br>' + choix().map(id => { const x = trouver(id); return nomDe(x); }).join('<br>') + '</div><p class="hint">Fais-les glisser ensemble, ou utilise « Aligner » au-dessus du plan.</p>';
  else if (ptsChoisis().length > 1) p.innerHTML = panneauPts(ptsChoisis());
  else if (estLibre() && (sel === 'chassis' || ptSel())) p.innerHTML = panneauContour(ptSel()) + (ptSel() ? '' : boutonEffacer);
  else if (sel === 'chassis') p.innerHTML = '<div class="info"><strong>Plaque du châssis</strong><br>' + (S.chassis.shape === 'circle' ? 'Disque Ø ' + fmt(S.chassis.L) : fmt(S.chassis.L) + ' × ' + fmt(S.chassis.W)) + ' mm, épaisseur ' + fmt(S.chassis.t) + ' mm</div>' + boutonEffacer;
  else if (cnSel() >= 0) p.innerHTML = '<div class="info"><strong>Un coin du châssis</strong></div><div style="margin-top:8px">' + champConge(cnSel()) + '</div>';
  else if (e && e.g) { const b = boite(e), x = depasse(e); p.innerHTML = '<div class="info">Aide au dessin : il n\'est ni découpé, ni exporté, ni imprimé.' + (e.g === 'maxi' ? '<br>' + (x.length ? '⚠ Le robot dépasse ' + x.join(', ') + '.' : '✓ Le robot (' + fmt(x.w) + ' × ' + fmt(x.h) + ' mm, vu de dessus) tient dans le cadre.') : '<br>Longueur : ' + fmt(R2(Math.hypot(e.w, e.h))) + ' mm') + '</div>' + (e.g === 'ligne' ? '<div class="row"><label class="f">Largeur de la ligne (mm)<input type="number" min="2" max="100" step="1" data-rep="ep" value="' + e.ep + '"></label></div>' + lireYeux() : '') +
      (e.g === 'maxi' ? '<div class="row"><label class="f">Longueur maxi (mm)<input type="number" min="5" max="600" step="1" data-rep="w" value="' + R2(b.w) + '"></label><label class="f">Largeur maxi (mm)<input type="number" min="5" max="600" step="1" data-rep="h" value="' + R2(b.h) + '"></label></div><div class="btns"><button type="button" data-repc="1">Centrer sur le robot</button></div>' : (axeDe(e) ? '<div class="btns" style="margin-top:8px"><button type="button" data-axc="1">Placer au milieu de la plaque</button></div>' : '') + '<div class="row"><label class="f">Longueur (mm)<input type="number" min="1" max="800" step="1" data-rep="l" value="' + R2(Math.hypot(e.w, e.h)) + '"></label></div><p class="hint">' + (e.g === 'ligne' ? 'Tire une poignée carrée pour changer la largeur, un bout rond pour la longueur, la bande pour la déplacer. Clique sur une cote du plan pour taper sa valeur.' : 'Fais glisser un bout pour le déplacer.') + (axeDe(e) || e.g === 'ligne' ? '' : ' Un trait bien horizontal ou vertical peut servir d\'axe de symétrie.') + '</p>' + (axeDe(e) ? rapportSym(axeDe(e)) : '')); }
  else if (arSel() >= 0) { const g = G.cote(ptsContour(), arSel()); p.innerHTML = '<div class="info"><strong>Un côté du châssis</strong><br>' + (g.f ? 'Côté courbe, ' : '') + fmt(g.c) + ' mm entre ses deux extrémités</div><div class="btns" style="margin-top:8px"><button type="button" class="danger" data-ar="refaire">Supprimer ce côté et le redessiner</button><button type="button" data-ar="libre">Arrondir ou modifier ce côté</button></div>'; }
  else if (!e) p.innerHTML = '<span class="sel-empty">Clique sur un élément du plan pour le modifier.</span>';
  else if (e.type) { const L = LIB[e.type], d = dims(e);
    const utile = (gardeInfo(e) + (L.bord ? ligneInfo(e) : '') + entretoiseInfo(e) + colonneInfo(e) + lameInfo(e) + casterInfo(e)).replace(/^<br>/, '');
    p.innerHTML = '<p class="sous"><span class="face">' + (e.face === 'dessous' ? 'Sous le châssis' : 'Sur le châssis') + '</span>' + (lienDe(e.type) ? boutonLien(e.type) : '') + '</p>' + (utile ? '<div class="info">' + utile + '</div>' : '') +
      '<div class="row pos"><label class="f">X (mm)<input type="number" step="1" data-edit="x" value="' + fmt(e.x).replace(',', '.') + '"></label><label class="f">Y (mm)<input type="number" step="1" data-edit="y" value="' + fmt(e.y).replace(',', '.') + '"></label></div>' + casterTools(e) + entretoiseTools(e) + colonneTools(e) + pieceTools(e) + (AVEC_SUPPORT[e.type] ? '<div class="btns" style="margin-bottom:6px"><button type="button" data-support="1">Ajouter le support imprimé</button></div>' : SANS_SUPPORT[e.type] ? '<div class="btns" style="margin-bottom:6px"><button type="button" data-support="' + SANS_SUPPORT[e.type] + '">Retirer le support imprimé</button></div>' : '') + roueInfo(e) + (LIB[e.type].wheel && motorOf(e) ? '' : panneauSym(e)) + unoTools(e) + ouvTools(e) + (L.prise ? '<div class="btns"><button type="button" data-prise="1" aria-pressed="' + !!e.prise + '">' + (e.prise ? '☑' : '☐') + ' Carte avec prise soudée à l\'arrière</button></div><p class="hint">Vendue à part. Elle ajoute 7 mm derrière le moteur et dépasse de 6,5 mm sur un côté.</p>' : '') + (L.flanc ? '<div class="btns"><button type="button" data-flanc="y" title="Retourner gauche-droite">⇋ Retourner (axe Y)</button><button type="button" data-flanc="x" title="Retourner haut-bas">⇅ Retourner (axe X)</button></div><p class="hint">' + (e.type === 'tt' ? 'La patte reste du côté opposé à la roue, vers l\'intérieur du châssis. ' : '') + 'La roue montée sur le moteur le suit.</p>' : '') + photoHTML(e.type, 'reelle tactile') +
      '<details class="fichetech"' + (ficheOuverte ? ' open' : '') + '><summary>Fiche technique</summary><div class="info">' + (imageDe(e.type) ? '<img class="imgsel" src="' + imageDe(e.type).u + '" alt="' + imageDe(e.type).t + '">' : '') + 'Encombrement : ' + fmt(d.w) + ' × ' + fmt(d.h) + ' mm<br>' + L.src.charAt(0).toUpperCase() + L.src.slice(1) + '.' + (L.bord ? '' : supportInfo(e)) + '</div></details>'; }
  else if (e.d !== undefined) p.innerHTML = '<div class="row" style="margin-top:8px"><label class="f">Centre X (mm)<input type="number" step="0.5" data-edit="x" value="' + e.x + '"></label><label class="f">Y (mm)<input type="number" step="0.5" data-edit="y" value="' + e.y + '"></label></div><div class="row one"><label class="f">Diamètre (mm)<input type="number" min="1" max="60" step="0.1" data-edit="d" value="' + e.d + '"></label></div>' + panneauSym(e);
  else p.innerHTML = '<div class="row" style="margin-top:8px"><label class="f">X (mm)<input type="number" step="0.5" data-edit="x" value="' + e.x + '"></label><label class="f">Y (mm)<input type="number" step="0.5" data-edit="y" value="' + e.y + '"></label></div><div class="row"><label class="f">Longueur (mm)<input type="number" min="2" max="300" step="0.5" data-edit="w" value="' + e.w + '"></label><label class="f">Largeur (mm)<input type="number" min="2" max="300" step="0.5" data-edit="h" value="' + e.h + '"></label></div><p class="hint">Tire une poignée autour du rectangle pour changer sa taille, ou clique sur ses cotes pour les taper.</p>' + panneauSym(e);
  // vérifications et informations
  const blockers = pbs.filter(x => x.block);
  $('checks').innerHTML = pbs.length ? pbs.filter((x, i) => pbs.findIndex(y => y.msg === x.msg) === i).map(x => { const n = pbs.filter(y => y.msg === x.msg).length; return '<li class="' + (x.block ? 'block' : '') + '" data-goto="' + x.id + '">' + (x.block ? '⛔ ' : '⚠ ') + x.msg + (n > 1 ? ' <strong>(' + n + ' fois)</strong>' : '') + (x.doublons ? '<br><button type="button" data-doublons="1">Retirer les éléments en trop</button>' : '') + '</li>'; }).join('') : '<li class="ok">✓ Tout est en place : aucun chevauchement, aucune ouverture trop près d\'un bord.</li>';
  $('expSTL').disabled = $('expSVG').disabled = $('expPrint').disabled = blockers.length > 0 || sansPlaque();
  $('expSTL').title = blockers.length ? 'Corrige d\'abord les points marqués ⛔' : 'Télécharger la plaque en STL';
  const A = G.plateArea(plate()), c = S.chassis;
  $('info').innerHTML = '<strong>Plaque</strong> : ' + (c.shape === 'circle' ? 'Ø ' + fmt(c.L) : fmt(c.L) + ' × ' + fmt(c.W)) + ' mm, épaisseur ' + fmt(c.t) + ' mm<br>Surface : ' + fmt(A / 100) + ' cm² · masse ≈ ' + fmt(A * c.t / 1000 * 1.24) + ' g en PLA plein (≈ ' + fmt(A * c.t / 1000 * 0.68) + ' g en contreplaqué)<br>' +
    S.holes.length + ' perçage' + (S.holes.length > 1 ? 's' : '') + ', ' + S.slots.length + ' découpe' + (S.slots.length > 1 ? 's' : '') + ', ' + fixHoles().length + ' trou' + (fixHoles().length > 1 ? 's' : '') + ' de fixation' + (fixSlots().length ? ', ' + fixSlots().length + ' fente' + (fixSlots().length > 1 ? 's' : '') + ' de patte' : '') + ' · ' + S.comps.length + ' composant' + (S.comps.length > 1 ? 's' : '');
  majPieces(); save();
}
function vignette(L) {
  const [up, dn, g = 0] = L.saillie || [0, 0], w = L.w + 2 + g, h = L.h + 2 + up + dn;
  return '<svg class="vg" viewBox="' + (-1 - g) + ' ' + (-1 - up) + ' ' + w + ' ' + h + '" aria-hidden="true">' + L.draw() + '</svg>';
}
// cales de roue folle : elles se glissent entre la plaque et une roue folle (épaisseur t ; ajout = s'ajoute à la cale déjà posée ; sans t = épaisseur calculée)
const CALES = {
  mesure: { nom: 'Cale sur mesure', note: 'épaisseur calculée, STL à télécharger', types: ['follew420', 'folle952', 'folle950', 'follen20'] },
  w7: { nom: 'Cale imprimée 7 mm pour W420', note: '50,7 × 23,6 × 7 mm · gabarit dragster', types: ['follew420'], t: 7 },
  w875: { nom: 'Cale imprimée 8,75 mm pour W420', note: '50,7 × 23,6 × 8,75 mm · gabarit suiveur', types: ['follew420'], t: 8.75 },
  p16: { nom: 'Cale Pololu 1,6 mm', note: 'fournie avec les roues folles 950 et 952', types: ['folle952', 'folle950'], t: 1.6, ajout: true },
  p32: { nom: 'Cale Pololu 3,2 mm', note: 'fournie avec les roues folles 950 et 952', types: ['folle952', 'folle950'], t: 3.2, ajout: true }
};
const caleSVG = type => { const L = LIB[type]; return '<path d="' + G.pathOf(contourSocle(type)) + '" fill="#2f7fc1" stroke="#1b5688" stroke-width="0.5"/>' + L.holes.map(h => '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="' + h[2] / 2 + '" fill="#fff" stroke="#1b5688" stroke-width="0.3"/>').join(''); };
function poserCale(k) { // sur la roue folle choisie, sinon sur la dernière qui convient, sinon avec une roue folle neuve
  const C = CALES[k], va = c => c && c.type && C.types.includes(c.type) && c.face === 'dessous', s0 = findSel(); let e = va(s0) ? s0 : S.comps.filter(va).pop();
  if (e) snapshot(); else { e = addComp(C.types[0]); e.face = 'dessous'; }
  if (C.t) e.cale = cent(Math.min(40, (C.ajout ? e.cale || 0 : 0) + C.t)); else { contour = null; const t = casterState(e); if (t) e.cale = t.cale; }
  sel = e.id; changed();
}
// fiche d'un composant : photo ou rendu 3D s'il existe, dessin agrandi, lien vers la page du fabricant ou du vendeur
const FICHES = window.VM_FICHES || { photos: {}, rendus: {}, liens: {} };
const lienDe = k => FICHES.liens[k] || (/^g_/.test(k) && TYPES[k.slice(2)] ? TYPES[k.slice(2)].wiki : '') || '';
const imageDe = k => (FICHES.photos[k] ? { u: 'photos/' + FICHES.photos[k], t: 'Photo' } : FICHES.rendus[k] ? { u: 'modeles/apercus/' + FICHES.rendus[k] + '.png', t: 'Pièce imprimée, vue 3D' } : null);
function boutonLien(k) { const u = lienDe(k); if (!u) return ''; let h = ''; try { h = new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } return '<a class="lienfiche" href="' + u.replace(/"/g, '&quot;') + '" target="_blank" rel="noopener noreferrer">Voir les photos sur ' + h + ' ↗</a>'; }
// photo réelle du module, affichée par lien depuis le wiki de Seeed Studio (licence CC BY-SA 4.0, crédit obligatoire) ; sans réseau, elle disparaît simplement
const photoDe = k => { const o = FICHES.reelles || {}, m = (FICHES.memePhoto || {})[k] || (/^g_/.test(k) ? k.slice(2) : ''); return Object.hasOwn(o, m) ? { u: FICHES.basePhotos + o[m], t: (FICHES.legendes || {})[k] || 'Photo du module' } : null; };
const photoHTML = (k, c) => { const q = photoDe(k); return q ? '<figure class="' + (c || 'reelle') + '" data-photo="' + k + '"><img src="' + q.u + '" alt="' + q.t + '" loading="lazy" decoding="async" referrerpolicy="no-referrer"><figcaption>' + q.t + ' : Seeed Studio, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></figcaption></figure>' : ''; };
document.addEventListener('error', ev => { const f = ev.target.closest && ev.target.closest('[data-photo]'); if (f) f.remove(); }, true);
function ficheHTML(k) {
  const L = LIB[k], im = imageDe(k), d = '<figure><svg viewBox="-1 -1 ' + (L.w + 2) + ' ' + (L.h + 2) + '" role="img" aria-label="Dessin agrandi">' + L.draw() + '</svg><figcaption>Vu de dessus, comme sur le plan</figcaption></figure>';
  return '<strong>' + L.name + '</strong><div class="fimg deux">' + (im ? '<figure><img src="' + im.u + '" alt="' + im.t + '"><figcaption>' + im.t + '</figcaption></figure>' : '<figure><canvas width="340" height="280" data-img3d="' + k + '" role="img" aria-label="Vue 3D"></canvas><figcaption>Vue 3D simplifiée</figcaption></figure>') + d + photoHTML(k) + '</div><p>' + fmt(L.w) + ' × ' + fmt(L.h) + ' mm · ' + (L.src || '') + '</p>' + boutonLien(k);
}
function fichePlan(k) { const im = imageDe(k); return '<strong>' + LIB[k].name + '</strong><div class="fimg"><figure>' + (im ? '<img src="' + im.u + '" alt="' + im.t + '">' : '<canvas width="340" height="280" data-img3d="' + k + '" role="img" aria-label="Vue 3D"></canvas>') + '</figure>' + photoHTML(k) + '</div>' + boutonLien(k); }
function installerFiches() { // au survol (souris) ou au clavier ; sur un écran tactile, la fiche est dans « Élément sélectionné »
  const f = $('fiche'); let att = 0, fin = 0, sur = null; const fermer = () => { clearTimeout(att); f.hidden = true; sur = null; };
  const ouvrir = b => { clearTimeout(fin); clearTimeout(att); if (sur === b || porte) return; att = setTimeout(() => { sur = b; remplir(b.dataset.lib); const r = b.getBoundingClientRect(), p = $('panneaux').getBoundingClientRect(), w = f.offsetWidth, h = f.offsetHeight; f.style.left = Math.max(6, p.right + 8 + w < innerWidth ? p.right + 8 : innerWidth - w - 6) + 'px'; f.style.top = Math.max(6, Math.min(r.top - 20, innerHeight - h - 6)) + 'px'; }, sur ? 60 : 280); };
  const quitter = () => { clearTimeout(att); clearTimeout(fin); fin = setTimeout(fermer, 260); }, remplir = (k, petit) => { f.innerHTML = petit ? fichePlan(k) : ficheHTML(k); f.hidden = false; f.querySelectorAll('[data-img3d]').forEach(cv => image3D(cv, cv.dataset.img3d)); };
  // sur le plan : la souris posée sur un composant montre son image, à côté de lui
  let imgOn = true, vise = null; try { imgOn = localStorage.getItem('vm-image') !== '0'; } catch (e) { /* stockage indisponible */ }
  $('imgOn').checked = imgOn; $('imgOn').addEventListener('change', ev => { imgOn = ev.target.checked; try { localStorage.setItem('vm-image', imgOn ? '1' : '0'); } catch (e) { /* stockage indisponible */ } fermer(); });
  $('plan').addEventListener('pointermove', ev => {
    if (ev.pointerType !== 'mouse') return; const ok = imgOn && !ev.buttons && !trace && !trait && !metre && !drag && $('menuPlan').hidden, id = ok ? under(ev.target.closest('[data-kind]'), svgPoint(ev))[0] : null, e = id && trouver(id), k = e && e.type ? e.id : null;
    if (k === vise) return; vise = k; if (sur && sur !== k) quitter(); clearTimeout(att); if (!k) return;
    att = setTimeout(() => { const c = trouver(k); if (!c || drag || trace) return; clearTimeout(fin); sur = k; remplir(c.type, true); const m = $('plan').getScreenCTM(), b = boite(c), g = m.e + b.x * m.a, d = m.e + (b.x + b.w) * m.a, h = m.f + b.y * m.d, w = f.offsetWidth; f.style.left = Math.max(6, d + 12 + w < innerWidth ? d + 12 : g - w - 12) + 'px'; f.style.top = Math.max(6, Math.min(h, innerHeight - f.offsetHeight - 6)) + 'px'; }, 550);
  });
  $('plan').addEventListener('pointerleave', () => { vise = null; if (sur) quitter(); else clearTimeout(att); }); $('plan').addEventListener('pointerdown', fermer, true); $('plan').addEventListener('wheel', fermer, { passive: true });
  ['libG', 'libD'].forEach(id => { const l = $(id);
    l.addEventListener('pointerover', ev => { const b = ev.target.closest('[data-lib]'); if (ev.pointerType === 'mouse') { if (b) ouvrir(b); else quitter(); } });
    l.addEventListener('pointerleave', quitter); l.addEventListener('focusin', ev => { const b = ev.target.closest('[data-lib]'); if (b && b.matches(':focus-visible')) ouvrir(b); }); l.addEventListener('focusout', quitter); l.addEventListener('click', fermer); });
  f.addEventListener('pointerenter', () => clearTimeout(fin)); f.addEventListener('pointerleave', quitter); $('panneaux').addEventListener('scroll', fermer, { passive: true }); document.addEventListener('keydown', ev => { if (ev.key === 'Escape') fermer(); });
}
function buildLib() {
  const keys = Object.keys(LIB), plat = v => fmt(v);
  Object.entries(BANQUES).forEach(([id, cats]) => {
    $(id).innerHTML = cats.map(cat => { const ks = keys.filter(k => LIB[k].cat === cat && !LIB[k].cache).sort((a, b) => (fnOf(a) - fnOf(b)) || (LIB[a].wheel && LIB[b].wheel ? LIB[a].w - LIB[b].w : 0) || LIB[a].name.localeCompare(LIB[b].name, 'fr', { sensitivity: 'base' }));
      const btn = k => '<button type="button" data-lib="' + k + '">' + vignette(LIB[k]) + '<span>' + LIB[k].name + '<small>' + plat(LIB[k].w) + ' × ' + plat(LIB[k].h) + ' mm</small></span></button>';
      const liste = l => l.map((k, i) => (fnOf(k) >= 0 && (i === 0 || fnOf(l[i - 1]) !== fnOf(k)) ? '<div class="sub">' + FN[fnOf(k)][0] + '</div>' : '') + btn(k)).join(''), plus = ks.filter(k => AUTRES.includes(k));
      if (cat !== 'Motorisation') return '<div class="grp">' + cat + (plus.length ? ' pour la robotique' : '') + '</div>' + liste(ks.filter(k => !AUTRES.includes(k))) + (plus.length ? '<button type="button" class="plus" id="voirAutres" aria-controls="autres" data-n="' + plus.length + '"></button><div id="autres" hidden>' + liste(plus) + '</div>' : '');
      return ks.map((k, i) => (i === 0 || fnOf(ks[i - 1]) !== fnOf(k) ? '<div class="grp">' + (fnOf(k) >= 0 ? FN[fnOf(k)][0] : cat) + '</div>' : '') + btn(k)).join('') +
        '<div class="sub">Cales pour roue folle</div>' + Object.entries(CALES).map(([k, c]) => { const L = LIB[c.types[0]]; return '<button type="button" data-cale-lib="' + k + '" title="Se place entre la plaque et la roue folle choisie"><svg class="vg" viewBox="-1 -1 ' + (L.w + 2) + ' ' + (L.h + 2) + '" aria-hidden="true">' + caleSVG(c.types[0]) + '</svg><span>' + c.nom + '<small>' + c.note + '</small></span></button>'; }).join('');
    }).join('');
  });
  { let o = false; try { o = localStorage.getItem('vm-autres') === '1'; } catch (e) { /* stockage indisponible */ } autresModules(o); $('voirAutres').addEventListener('click', () => { const o = $('autres').hidden; autresModules(o); if (o) $('voirAutres').nextElementSibling.firstElementChild.scrollIntoView({ block: 'center' }); }); }
}

function autresModules(o) { $('autres').hidden = !o; const b = $('voirAutres'); b.setAttribute('aria-expanded', String(o)); b.textContent = o ? '− Masquer les autres modules' : '+ Autres modules (' + b.dataset.n + ')'; try { localStorage.setItem('vm-autres', o ? '1' : '0'); } catch (e) { /* stockage indisponible */ } }
// ---------- modifications ----------
function snapshot() { undo.push(JSON.stringify(S)); if (undo.length > 60) undo.shift(); }
function setState(st, fit) { S = st; sel = null; syncForm(); render(!fit); }
function changed(fit) { syncForm(); render(!fit); }
function center() { return [S.chassis.L / 2, chH() / 2]; }
const superpose = (a, b) => a.type === b.type && a.face === b.face && Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1 && a.rot % 180 === b.rot % 180;
function doublons() { return S.comps.filter((c, i) => S.comps.slice(0, i).some(o => superpose(o, c))); } // éléments cachés exactement sous un autre, identique
function addComp(k) {
  if (masque) masquer(false); snapshot(); const L = LIB[k], [cx, cy] = zo ? [zo.x + zo.w / 2, zo.y + zo.h / 2] : center(), c = comp(k, 0, 0); [c.x, c.y] = aimante(c, cx - L.w / 2, cy - L.h / 2); guides = [];
  if (L.bord || L.bordT) { c.rot = 90; c.x = cent(S.chassis.L - L.h + (L.bord || L.bordT)); c.y = cent(chH() / 2 - L.w / 2); } // à l'avant, côté droit du plan
  if (L.entre) { c.rot = 90; c.x = cent(S.chassis.L - L.h); c.y = cent(chH() / 2 - L.w / 2); // sous le bord avant, capteurs au ras du bord ; elle avance de 10 mm au plus si une roue folle ou un moteur gêne
    const x0 = c.x, gene = () => S.comps.some(o => { const d = dims(o); return o.face === 'dessous' && !LIB[o.type].wheel && Math.min(o.x + d.w, c.x + L.h) - Math.max(o.x, c.x) > 0.5 && Math.min(o.y + d.h, c.y + L.w) - Math.max(o.y, c.y) > 0.5; });
    while (gene() && c.x < x0 + 10) c.x = cent(c.x + 1); if (gene()) c.x = x0; }
  if (L.wheel) { const m = S.comps.find(m => LIB[m.type].axe && monte(L, LIB[m.type]) && !rouesDe(m).length); if (m) monter(c, m); } // une roue va sur le premier moteur libre qui l'accepte
  for (let k = 0; k < 40 && S.comps.some(o => superpose(o, c)); k++) { c.x = cent(c.x + 8); c.y = cent(c.y + 8); } // jamais caché exactement sous le même élément
  S.comps.push(c); sel = c.id; changed(); return c;
}
// ---------- placer à la souris : l'élément choisi dans la bibliothèque suit le pointeur, un clic sur le plan le pose ----------
let porte = null, lib = null, sansMenu = false, souris = false; // porte : élément tenu ; lib : bouton de la bibliothèque sur lequel la souris vient d'appuyer
function prendre(k, ev, glisse) {
  lacher(); if (trace) { addComp(k); return; } if (metre) modeMetre(false); if (trait) modeTrait(false); if (masque) masquer(false);
  const neuf = typeof k === 'object', L = neuf ? null : LIB[k], c = neuf ? k : comp(k, 0, 0); if (L && (L.bord || L.bordT || L.entre)) c.rot = 90;
  porte = { c, sel, glisse, x: ev.clientX, y: ev.clientY }; const f = $('porte'); f.innerHTML = L ? '<svg viewBox="0 0 ' + L.w + ' ' + L.h + '">' + L.draw() + '</svg>' : imageTrou(c); $('porteAide').hidden = false; suivre();
}
const imageTrou = c => { const w = c.d || c.w, h = c.d || c.h; return '<svg viewBox="0 0 ' + w + ' ' + h + '"><rect width="' + w + '" height="' + h + '" rx="' + (c.d ? w / 2 : Math.min(1.5, w / 2, h / 2)) + '" fill="#fff" fill-opacity="0.8" stroke="#008e96" stroke-width="0.8"/></svg>'; };
const rangeDe = c => (c.type ? 'comps' : c.d ? 'holes' : 'slots');
function suivre() { // hors du plan : une image de l'élément, à l'échelle du plan
  const f = $('porte'); f.hidden = !!drag; if (drag) return; const q = porte.c, L = q.type ? LIB[q.type] : { w: q.d || q.w, h: q.d || q.h }, m = $('plan').getScreenCTM(), a = m && m.a || 2, g = f.firstChild; g.style.width = L.w * a + 'px'; g.style.height = L.h * a + 'px'; g.style.transform = 'translate(-50%,-50%) rotate(' + (porte.c.rot || 0) + 'deg)'; f.style.left = porte.x + 'px'; f.style.top = porte.y + 'px';
}
function entrer() { const c = porte.c; snapshot(); c.x = c.y = -9999; S[rangeDe(c)].push(c); sel = c.id; drag = { e: c, porte: true, apres: null, next: null, groupe: [], roues: [], dx: c.type || c.d ? 0 : c.w / 2, dy: c.type || c.d ? 0 : c.h / 2, cx: porte.x, cy: porte.y, moved: true, parti: true }; $('plan').classList.add('dragging'); }
function sortir() { const k = rangeDe(porte.c); if (porte.c.d && drag.d0) porte.c.d = drag.d0; S[k] = S[k].filter(c => c !== porte.c); undo.pop(); drag = null; guides = []; sel = porte.sel; $('plan').classList.remove('dragging'); render(true); }
function lacher() { if (!porte) return; if (drag) sortir(); finPorte(); } // on renonce : le projet reste comme avant
function finPorte() { porte = null; $('porte').hidden = true; $('porte').innerHTML = ''; $('porteAide').hidden = true; }
function tournerPorte() { const c = porte.c; if (c.d) return; if (c.type) c.rot = (c.rot + 90) % 360; else { [c.w, c.h] = [c.h, c.w]; $('porte').innerHTML = imageTrou(c); if (drag) { drag.dx = c.w / 2; drag.dy = c.h / 2; } } if (!drag) { suivre(); return; } c.x = -9999; $('plan').dispatchEvent(new PointerEvent('pointermove', { clientX: porte.x, clientY: porte.y, pointerType: 'mouse', bubbles: true })); }
document.addEventListener('pointermove', ev => {
  if (lib && !porte && ev.buttons & 1 && Math.hypot(ev.clientX - lib.x, ev.clientY - lib.y) > 8) { const k = lib.k; lib = null; prendre(k, ev, true); } // tirer directement depuis la bibliothèque
  if (!porte || ev.pointerType !== 'mouse') return; porte.x = ev.clientX; porte.y = ev.clientY;
  const d = !!(ev.target.closest && ev.target.closest('#plan')); if (d && !drag) entrer(); else if (!d && drag) sortir(); suivre();
}, true);
document.addEventListener('pointerdown', ev => { const a = document.activeElement; if (a && a.matches('.case-cote') && ev.target !== a) a.blur(); else if (a && a.matches('#selPanel input') && !ev.target.closest('#selPanel')) a.blur(); }, true); // saisie en cours : validée avant que le clic ne change la sélection
document.addEventListener('pointerdown', ev => {
  sansMenu = false; souris = ev.pointerType === 'mouse'; const b = ev.target.closest('[data-lib]'); lib = b && ev.pointerType === 'mouse' && ev.button === 0 ? { k: b.dataset.lib, x: ev.clientX, y: ev.clientY } : null;
  if (!porte) return; if (ev.button === 2) { lacher(); sansMenu = true; } else if (ev.pointerType !== 'mouse' || !ev.target.closest('#plan,#panneaux,#zPlus,#zMoins,#zNiv,#undo')) lacher();
}, true);
document.addEventListener('pointerup', () => { lib = null; if (porte && porte.glisse) lacher(); }); // tiré puis relâché hors du plan
document.addEventListener('contextmenu', ev => { if (sansMenu) { sansMenu = false; ev.preventDefault(); ev.stopImmediatePropagation(); } }, true);
document.addEventListener('keydown', ev => {
  if (!porte) return; const k = ev.key, z = (ev.ctrlKey || ev.metaKey) && k.toLowerCase() === 'z';
  if (k === 'Escape' || k === 'Delete' || k === 'Backspace' || z) lacher(); else if (ev.ctrlKey || ev.metaKey || ev.altKey) { if (!/^[acvy]$/i.test(k)) return; } else if (k === 'r' || k === 'R') tournerPorte(); else if (!/^Arrow|^[a-z]$/i.test(k)) return;
  ev.preventDefault(); ev.stopImmediatePropagation();
}, true);
function removeSel() {
  const l = choix(); if (!l.length) return; snapshot();
  ['comps', 'holes', 'slots', 'reperes'].forEach(k => { if (S[k]) S[k] = S[k].filter(x => !l.includes(x.id)); }); sel = null; changed();
}
const SANS_SUPPORT = { supfit: 'fit0564', supg16: 'g16', supwt: 'wt751' };
function changerMoteur(e, type) { const f = LIB[e.type].bouts[0], a = toWorld(e, f[0], f[1]); e.type = type; const n = LIB[type].bouts[0], z = toWorld(e, n[0], n[1]); e.x = cent(e.x + a[0] - z[0]); e.y = cent(e.y + a[1] - z[1]); }
// ---------- symétrie par rapport à un trait pointillé horizontal ou vertical ----------
// ---------- mètre : distance entre deux points du plan ----------
let metre = null;
function clesMetre() { // bords, coins et centres des composants, bouts d'axe des moteurs, perçages, puis points de la plaque et des repères
  const l = []; const boiteCles = (e, nom) => { const b = boite(e); [[0.5, 0.5, 'centre'], [0, 0.5, 'bord'], [1, 0.5, 'bord'], [0.5, 0, 'bord'], [0.5, 1, 'bord'], [0, 0, 'coin'], [1, 0, 'coin'], [0, 1, 'coin'], [1, 1, 'coin']].forEach(([a, c, k]) => l.push({ x: R2(b.x + b.w * a), y: R2(b.y + b.h * c), k: k + nom, e })); };
  if (!masque) S.comps.filter(c => !c.cache).forEach(c => { const L = LIB[c.type]; boiteCles(c, L.wheel ? ' de la roue' : ''); if (L.axe) { const p = toWorld(c, ...L.bouts[0]); l.push({ x: R2(p[0]), y: R2(p[1]), k: 'axe du moteur', e: c }); } });
  S.holes.forEach(h => l.push({ x: h.x, y: h.y, k: 'perçage' })); S.slots.forEach(t => boiteCles(t, ' de la découpe')); return l.concat(cles());
}
function accrocheMetre(p, org) {
  const l = clesMetre(), c = clePres(p, l); if (c) return { ...c }; const w = l.filter(q => q.e && q.e.type && LIB[q.e.type].wheel && /^centre/.test(q.k) && dansBoite([p.x, p.y], q.e))[0]; if (w) return { ...w }; // dans une roue : son centre
  const g = { x: Math.round(p.x), y: Math.round(p.y) }; if (org) { const dx = Math.abs(p.x - org.x), dy = Math.abs(p.y - org.y), u = 9 * px(); if (Math.max(dx, dy) > u) { if (dx < u) g.x = org.x; else if (dy < u) g.y = org.y; } } return g;
}
function modeMetre(o) { if (o && trace) tracer(false); if (o && trait) modeTrait(false); metre = o ? { a: null, b: null, vise: null, fini: false, appui: false } : null; if (o) sel = null; $('metre').setAttribute('aria-pressed', String(!!o)); $('plan').style.cursor = o ? 'crosshair' : ''; render(true); }
const longMetre = () => (metre && metre.a && metre.b ? Math.hypot(metre.b.x - metre.a.x, metre.b.y - metre.a.y) : 0);
function panneauMetre() {
  const { a, b, fini } = metre, d = longMetre(); if (!a || !b || d < 0.05) return '<div class="info"><strong>Mètre</strong><br>' + (a ? 'Touche le deuxième point.' : 'Touche le premier point : bord, coin ou centre d\'un composant, roue, perçage, coin de la plaque…') + '</div><p class="hint">Échap, ou le bouton « Mètre », pour arrêter.</p>';
  const dx = Math.abs(b.x - a.x), dy = Math.abs(b.y - a.y); let s = '<div class="info"><strong>Distance : ' + fmt2(d) + ' mm</strong>' + (dx > 0.05 && dy > 0.05 ? '<br>Horizontale : ' + fmt2(dx) + ' mm · verticale : ' + fmt2(dy) + ' mm' : '') + '<br>' + [a, b].map(q => q.k || 'point libre').join(' → ') + '</div>';
  if (a.e && b.e && a.e !== b.e) { const A = boite(a.e), B = boite(b.e), ma = milieuDe(a.e), mb = milieuDe(b.e), k = Math.abs(ma.x - mb.x) > Math.abs(ma.y - mb.y) ? ['x', 'w'] : ['y', 'h'], roues = [a.e, b.e].every(e => e.type && LIB[e.type].wheel), jeu = Math.max(A[k[0]], B[k[0]]) - Math.min(A[k[0]] + A[k[1]], B[k[0]] + B[k[1]]), hors = Math.max(A[k[0]] + A[k[1]], B[k[0]] + B[k[1]]) - Math.min(A[k[0]], B[k[0]]);
    s += '<div class="info" style="margin-top:8px"><strong>' + (roues ? 'De roue à roue' : 'Entre ces deux éléments') + '</strong> (' + (k[0] === 'x' ? 'en longueur' : 'en largeur') + ')<br>De centre à centre : ' + fmt2(Math.abs(ma[k[0]] - mb[k[0]])) + ' mm<br>' + (jeu >= 0 ? 'Espace libre entre les deux : ' + fmt2(jeu) + ' mm' : 'Ils se recouvrent de ' + fmt2(-jeu) + ' mm') + '<br>Hors tout : ' + fmt2(hors) + ' mm</div>'; }
  return s + '<p class="hint">' + (fini ? 'Touche un nouveau point pour une autre mesure. ' : '') + 'Échap pour arrêter.</p>';
}
function metreSVG() {
  if (!metre) return ''; const u = px(), { a, b, vise, fini } = metre, col = '#c2410c'; let s = '';
  const texte = (x, y, t, g) => '<text x="' + x + '" y="' + y + '" font-size="' + (g ? 15 : 11.5) * u + '" font-weight="700" text-anchor="middle" fill="' + col + '" stroke="#fff" stroke-width="' + 4 * u + '" paint-order="stroke" pointer-events="none">' + t + '</text>', c = q => '<circle cx="' + q.x + '" cy="' + q.y + '" r="' + 4.5 * u + '" fill="#fff" stroke="' + col + '" stroke-width="' + 2.2 * u + '" pointer-events="none"/>';
  if (a && b && longMetre() > 0.05) { const d = longMetre(), nx = -(b.y - a.y) / d, ny = (b.x - a.x) / d, t = 7 * u, bi = Math.abs(b.x - a.x) > 0.05 && Math.abs(b.y - a.y) > 0.05;
    if (bi) s += '<path d="M' + a.x + ' ' + a.y + 'H' + b.x + 'V' + b.y + '" fill="none" stroke="' + col + '" stroke-width="' + u + '" stroke-dasharray="' + 4 * u + ' ' + 3 * u + '" pointer-events="none"/>' + texte((a.x + b.x) / 2, a.y + (b.y > a.y ? -5 : 13) * u, fmt2(Math.abs(b.x - a.x))) + texte(b.x + (b.x > a.x ? 16 : -16) * u, (a.y + b.y) / 2, fmt2(Math.abs(b.y - a.y)));
    s += '<path class="metre" d="M' + a.x + ' ' + a.y + 'L' + b.x + ' ' + b.y + [a, b].map(q => 'M' + (q.x - nx * t) + ' ' + (q.y - ny * t) + 'L' + (q.x + nx * t) + ' ' + (q.y + ny * t)).join('') + '" stroke="' + col + '" stroke-width="' + 2.2 * u + '" fill="none" pointer-events="none"/>' + texte((a.x + b.x) / 2 + (Math.abs(ny) < 0.3 ? 30 * u : 0), (a.y + b.y) / 2 - (Math.abs(ny) < 0.3 ? -5 : 8) * u, fmt2(d) + ' mm', true); }
  s += [a, b].filter(Boolean).map(c).join(''); const v = fini ? vise : a ? b : vise; return s + (v && v.k ? viseCle(v) : '');
}
const axeDe = t => (!t || t.g !== 'trait' ? null : Math.abs(t.h) < 0.05 && Math.abs(t.w) > 1 ? { k: 'y', v: t.y } : Math.abs(t.w) < 0.05 && Math.abs(t.h) > 1 ? { k: 'x', v: t.x } : null);
const axes = () => { const l = []; reperes().forEach(t => { const a = axeDe(t); if (a && !l.some(b => b.k === a.k && Math.abs(b.v - a.v) < 0.01)) l.push(a); }); return l; };
const milieuDe = e => { const b = boite(e); return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; };
const mirPt = (p, a) => ({ ...p, [a.k]: 2 * a.v - p[a.k] });
const rotMir = (rot, a) => ((a.k === 'x' ? 360 : 540) - rot) % 360;
const memeSorte = (a, b) => (a.type ? a.type === b.type && a.face === b.face : a.d ? a.d === b.d : !b.type && !b.d && !b.g && Math.abs(a.w - b.w) < 0.01 && Math.abs(a.h - b.h) < 0.01);
function symetrie(a) { // a : axe ; paires d'éléments identiques de part et d'autre, éléments centrés, éléments seuls ; les roues suivent leur moteur
  const l = S.comps.filter(c => !c.cache && !(LIB[c.type].wheel && motorOf(c))).concat(S.holes, S.slots), C = l.map(e => ({ e, m: milieuDe(e) })), libre = new Set(C), o = { paires: [], centres: [], seuls: [] }, P = [];
  const biais = (p, q) => { const L = p.e.type && LIB[p.e.type]; if (!L || !L.axe) return false; const u = toWorld(p.e, L.bouts[0][0], L.bouts[0][1]), v = toWorld(q.e, L.bouts[0][0], L.bouts[0][1]), w = mirPt({ x: u[0] - p.m.x, y: u[1] - p.m.y }, { k: a.k, v: 0 }); return Math.hypot(w.x - v[0] + q.m.x, w.y - v[1] + q.m.y) > 0.6; };
  C.forEach((p, i) => C.slice(i + 1).forEach(q => { if (!memeSorte(p.e, q.e)) return; const n = mirPt(p.m, a), dx = R2(q.m.x - n.x), dy = R2(q.m.y - n.y); if ((p.m[a.k] - a.v) * (q.m[a.k] - a.v) < 0) P.push({ p, q, dx, dy, d: Math.hypot(dx, dy) }); }));
  P.sort((x, y) => x.d - y.d).forEach(k => { if (k.d > 15 || !libre.has(k.p) || !libre.has(k.q)) return; libre.delete(k.p); libre.delete(k.q); const s = k.p.m[a.k] <= k.q.m[a.k] ? k : { p: k.q, q: k.p, dx: a.k === 'x' ? k.dx : -k.dx, dy: a.k === 'y' ? k.dy : -k.dy, d: k.d }; s.sens = biais(s.p, s.q); s.ok = s.d < 0.06 && !s.sens; o.paires.push(s); });
  libre.forEach(p => { const d = R2(p.m[a.k] - a.v); (Math.abs(d) < 0.15 ? o.centres : o.seuls).push({ e: p.e, m: p.m, d }); }); return o;
}
function plaqueSym(a) { // plus grand écart entre le contour et son symétrique
  const P = G.outlinePoly(S.chassis), n = P.length; let m = 0; P.forEach(q => { const p = mirPt({ x: q[0], y: q[1] }, a); let e = Infinity; for (let i = 0; i < n; i++) e = Math.min(e, surSegment(p, P[i], P[(i + 1) % n]).e); m = Math.max(m, e); }); return R2(m);
}
const ecartMot = (k, a) => [[a.k, 'de l\'axe'], [a.k === 'x' ? 'y' : 'x', 'le long de l\'axe']].map(([c, t]) => (Math.abs(k['d' + c]) < 0.06 ? '' : fmt2(Math.abs(k['d' + c])) + ' mm ' + (t === 'de l\'axe' ? 'de différence de distance à l\'axe' : 'de décalage ' + t))).filter(Boolean).concat(k.sens ? ['pas tournés en miroir'] : []).join(', ');
const nomAxe = a => (a.k === 'y' ? 'horizontal' : 'vertical');
function rapportSym(a) {
  const o = symetrie(a), pl = plaqueSym(a), li = (c, t) => '<li class="' + c + '">' + t + '</li>', n = o.paires.filter(k => !k.ok).length;
  return '<div class="info" style="margin-top:10px"><strong>Symétrie par rapport à cet axe</strong></div><ul class="sym">' + li(pl < 0.1 ? 'ok' : '', pl < 0.1 ? '✓ Plaque symétrique' : '⚠ Plaque : écart jusqu\'à ' + fmt(pl) + ' mm') +
    o.paires.map(k => li(k.ok ? 'ok' : '', k.ok ? '✓ 2 × ' + nomDe(k.p.e) + ' : à ' + fmt2(Math.abs(k.p.m[a.k] - a.v)) + ' mm de l\'axe' : '⚠ 2 × ' + nomDe(k.p.e) + ' : ' + ecartMot(k, a))).join('') + o.centres.map(k => li('ok', '✓ ' + nomDe(k.e) + ' : centré sur l\'axe')).join('') +
    o.seuls.map(k => li('nu', '· ' + nomDe(k.e) + ' : centre à ' + fmt2(Math.abs(k.d)) + ' mm de l\'axe')).join('') + '</ul>' + (n ? '<div class="btns"><button type="button" data-symfix="1">Corriger ' + (n > 1 ? 'les ' + n + ' paires' : 'la paire') + '</button></div>' : '') + '<p class="hint">Les distances sont mesurées au centre de chaque élément.</p>';
}
function roueInfo(e) { // roue choisie : est-elle montée, et sur quoi ?
  if (!LIB[e.type].wheel) return ''; const m = motorOf(e), x = m || S.comps.find(k => LIB[k.type].axe && boutsDe(LIB[k.type]).some(b => dansBoite(toWorld(k, ...b), e)));
  return m ? '<div class="symel ok">✓ Montée sur « ' + LIB[m.type].name + ' »</div>' : x ? '<div class="symel ko">⚠ Cette roue ne va pas sur ce moteur : roue pour axe ' + axeNom(LIB[e.type].arbre) + ', moteur à axe ' + axeNom(LIB[x.type].arbre) + '.</div>' : '<div class="symel">Pas encore montée : fais-la glisser vers le bout d\'un moteur à axe ' + axeNom(LIB[e.type].arbre) + '.</div>';
}
function panneauSym(e) { // pour un élément choisi : son symétrique est-il bien placé ?
  return axes().slice(0, 2).map((a, i) => { const o = symetrie(a), k = o.paires.find(x => x.p.e === e || x.q.e === e), c = o.centres.find(x => x.e === e);
    return '<div class="symel ' + (k ? (k.ok ? 'ok' : 'ko') : c ? 'ok' : '') + '">' + (k ? (k.ok ? '✓ Symétrique de l\'autre, axe ' + nomAxe(a) : '⚠ Paire non symétrique (axe ' + nomAxe(a) + ') : ' + ecartMot(k, a)) : c ? '✓ Centré sur l\'axe ' + nomAxe(a) : 'Axe ' + nomAxe(a) + ' : centre à ' + fmt2(Math.abs(milieuDe(e)[a.k] - a.v)) + ' mm') +
      (k && !k.ok ? '<div class="btns"><button type="button" data-symun="' + i + '">Corriger l\'autre</button></div>' : !k ? '<div class="btns"><button type="button" data-symdup="' + i + '">Créer le symétrique</button>' + (c ? '' : '<button type="button" data-symc="' + i + '">Centrer sur l\'axe</button>') + '</div>' : '') + '</div>'; }).join('');
}
function placerMiroir(src, dst, a) { avecRoues(dst, () => { if (dst.type) dst.rot = rotMir(src.rot, a); if (dst.type && LIB[dst.type].flanc) { if (src.mir) delete dst.mir; else dst.mir = true; } const m = mirPt(milieuDe(src), a), n = milieuDe(dst); dst.x = cent(dst.x + m.x - n.x); dst.y = cent(dst.y + m.y - n.y); }); }
function creerMiroir(e, a) {
  snapshot(); const roues = e.type ? rouesDe(e) : [], n = { ...e, id: nid(e.type ? 'c' : e.d ? 'h' : 's') }; (e.type ? S.comps : e.d ? S.holes : S.slots).push(n); placerMiroir(e, n, a);
  if (e.type && LIB[e.type].wheel) { const m = S.comps.find(k => LIB[k.type].axe && monte(LIB[n.type], LIB[k.type]) && motorOf(n) === k); if (m) monter(n, m); }
  roues.forEach(w => { const v = { ...w, id: nid('c') }; monter(v, n); S.comps.push(v); }); sel = n.id; changed();
}
function symSVG() { // traits de contrôle : distance de chaque élément à l'axe choisi
  const t = findSel(), a = choix().length === 1 && t && t.g ? axeDe(t) : null, e = choix().length === 1 && t && !t.g ? t : null, u = px(); let s = '';
  const un = (m, ax, ok) => { const p = { ...m, [ax.k]: ax.v }, col = ok ? '#2e7d32' : '#c62828'; s += '<g class="symt" pointer-events="none"><path d="M' + p.x + ' ' + p.y + 'L' + m.x + ' ' + m.y + '" stroke="' + col + '" stroke-width="' + 1.6 * u + '"/><circle cx="' + m.x + '" cy="' + m.y + '" r="' + 3.5 * u + '" fill="' + col + '"/><text x="' + ((p.x + m.x) / 2 + (ax.k === 'y' ? 5 * u : 0)) + '" y="' + ((p.y + m.y) / 2 + (ax.k === 'y' ? 4 * u : -5 * u)) + '" font-size="' + 12 * u + '" font-weight="600"' + (ax.k === 'y' ? '' : ' text-anchor="middle"') + ' fill="' + col + '" stroke="#fbf9f6" stroke-width="' + 3 * u + '" paint-order="stroke">' + fmt2(Math.abs(m[ax.k] - ax.v)) + '</text></g>'; };
  if (a) symetrie(a).paires.slice(0, 8).forEach(k => { un(k.p.m, a, k.ok); un(k.q.m, a, k.ok); }); else if (e) axes().slice(0, 2).forEach(x => { const k = symetrie(x).paires.find(z => z.p.e === e || z.q.e === e); if (k) { un(k.p.m, x, k.ok); un(k.q.m, x, k.ok); } }); return s;
}
// ---------- cotes des côtés du contour ----------
let cotesOn = true; try { cotesOn = localStorage.getItem('vm-cotes') !== '0'; } catch (e) { /* stockage indisponible */ }
function cotesCotes() {
  if (!cotesOn || !estLibre() || trace) return ''; const P = S.chassis.pts, u = px(), pris = sel === 'chassis' || ptSel(); let s = '';
  P.forEach((q, i) => { const g = G.cote(P, i), F = Math.abs(g.f), t = F > 0.01 ? 'R ' + fmt((g.c * g.c / 4 + F * F) / (2 * F)) : fmt(g.c), dx = Math.abs(g.b.x - g.a.x), dy = Math.abs(g.b.y - g.a.y); if (g.c < 18 * u || (F < 0.01 && ((dy < 0.01 && Math.abs(dx - S.chassis.L) < 0.01) || (dx < 0.01 && Math.abs(dy - S.chassis.W) < 0.01)))) return;
    const e = g.f + (pris ? 17 : 9) * u, x = g.m[0] + g.n[0] * e, y = g.m[1] + g.n[1] * e; let an = Math.atan2(g.b.y - g.a.y, g.b.x - g.a.x) * 180 / Math.PI; if (an > 90.01) an -= 180; if (an <= -90) an += 180; if (an > 89.9) an = -90;
    s += '<text class="cotec" transform="translate(' + x + ' ' + y + ') rotate(' + an + ')" font-size="' + 11.5 * u + '" font-weight="600" text-anchor="middle" dominant-baseline="central" fill="#6f4a33" stroke="#fbf9f6" stroke-width="' + 3 * u + '" paint-order="stroke" pointer-events="none">' + t + '</text>'; }); return s;
}
// ---------- guides d'alignement ----------
const alignerSur = (p, refs) => { const g = surGrille(p), u = 6 * px(); ['x', 'y'].forEach(k => { let m = u; refs.forEach(q => { const e = Math.abs(q[k] - p[k]); if (e < m) { m = e; g[k] = q[k]; } }); }); return g; };
const refsPoint = i => S.chassis.pts.filter((q, k) => k !== i && !ptsChoisis().includes(q)).map(q => ({ x: q.x, y: q.y })).concat(reperes().flatMap(clesRepere));
const refsMir = l => axes().flatMap(a => l.map(q => { const m = mirPt({ x: q.x, y: q.y }, a); return { x: R2(m.x), y: R2(m.y), k: 'symétrique' }; }));
const refsTrace = () => trace.pts.concat(trace.part ? trace.part.P : sansPlaque() ? [] : clesPlaque().filter(q => q.k === 'coin'), trace.neuf ? [] : reperes().flatMap(clesRepere)).map(q => ({ x: q.x, y: q.y }));
function guidesSVG() { // lignes qui montrent avec quoi le point en cours est aligné
  let p = null, refs = [], mir = []; const q = ptSel(), u = px();
  if (trace && trace.cur) { p = trace.cur; refs = refsTrace(); mir = refsMir(trace.pts); } else if (trait && (trait.b || trait.vise)) { p = trait.b || trait.vise; refs = cles().concat(trait.a && trait.deux !== undefined ? [trait.a] : []); } else if (q && q.k === 'pt') { p = q.p; refs = refsPoint(q.i); mir = refsMir(S.chassis.pts.filter((_, k) => k !== q.i)); }
  if (!p) return ''; let s = '';
  ['x', 'y'].forEach(k => { const l = refs.filter(r => Math.abs(r[k] - p[k]) < 0.02 && Math.hypot(r.x - p.x, r.y - p.y) > 0.5); if (!l.length) return;
    s += '<path class="guide" d="' + (k === 'x' ? 'M' + p.x + ' ' + vb.y0 + 'V' + vb.y1 : 'M' + vb.x0 + ' ' + p.y + 'H' + vb.x1) + '" stroke="#e91e63" stroke-width="' + 1.3 * u + '" stroke-dasharray="' + 6 * u + ' ' + 4 * u + '" pointer-events="none"/>' + l.map(r => '<circle cx="' + r.x + '" cy="' + r.y + '" r="' + 4 * u + '" fill="#e91e63" pointer-events="none"/>').join(''); });
  const m = mir.find(r => Math.hypot(r.x - p.x, r.y - p.y) < 0.02); return s + (m ? viseCle(m) : '');
}
function supprimer() { // la plaque, un point ou un côté du contour, sinon les éléments choisis
  const q = ptSel(), a = arSel(); if (sel === 'chassis') effacerPlaque(); else if (a >= 0 || (q && q.k === 'co')) redessiner(a >= 0 ? a : q.i); else if (q && ptsChoisis().length > 1) retirerPts(); else if (q) retirerPoint(q.i); else removeSel();
}
function rotateSel() {
  const e = findSel(); if (!e) return; snapshot();
  if (e.type) avecRoues(e, () => { const d0 = dims(e), cx = e.x + d0.w / 2, cy = e.y + d0.h / 2; e.rot = (e.rot + 90) % 360; const d1 = dims(e); e.x = Math.round((cx - d1.w / 2) * 2) / 2; e.y = Math.round((cy - d1.h / 2) * 2) / 2; });
  else if (e.w) { const cx = e.x + e.w / 2, cy = e.y + e.h / 2; [e.w, e.h] = [e.h, e.w]; e.x = cx - e.w / 2; e.y = cy - e.h / 2; }
  changed();
}
function flipSel() { const e = findSel(); if (!e || !e.type) return; snapshot(); e.face = e.face === 'dessous' ? 'dessus' : 'dessous'; changed(); }
// demi-tour autour de l'axe Y (gauche-droite) ou X (haut-bas) du plan : moteurs TT et servomoteurs
function retourner(ax) {
  const e = findSel(); if (!e || !e.type || !LIB[e.type].flanc) return; snapshot();
  avecRoues(e, () => { e.rot = ((ax === 'y' ? 360 : 540) - e.rot) % 360; if (e.mir) delete e.mir; else e.mir = true; }); changed();
}
function moveSel(dx, dy) { const l = choix().map(trouver); if (!l.length) return; snapshot(); (l.length > 1 ? porteurs(l) : l).forEach(e => decaler(e, dx, dy)); changed(); }

// ---------- aligner et répartir (comme dans un diaporama) ----------
// entre eux : sur le bord ou le milieu du groupe ; sur le châssis : sur ses bords ou son milieu
function groupe() { // un seul repère par ensemble moteur + roue
  const vus = new Set(); return choix().map(trouver).filter(e => { const p = porteur(e); if (vus.has(p)) return false; vus.add(p); return true; }).map(e => ({ p: porteur(e), b: boite(porteur(e) !== e && choix().includes(porteur(e).id) ? porteur(e) : e) }));
}
const surChassis = () => $('alRef').value === 'chassis' || groupe().length < 2;
function aligner(mode) {
  const l = groupe(); if (!l.length) return;
  const ax = 'gcd'.includes(mode) || mode === 'H' ? 'x' : 'y', t = ax === 'x' ? 'w' : 'h', ref = surChassis(), rep = mode === 'H' || mode === 'V';
  if (rep && l.length < (ref ? 2 : 3)) return;
  const a = ref ? 0 : Math.min(...l.map(k => k.b[ax])), z = ref ? (ax === 'x' ? S.chassis.L : chH()) : Math.max(...l.map(k => k.b[ax] + k.b[t]));
  snapshot();
  const va = (k, v) => decaler(k.p, ax === 'x' ? v - k.b.x : 0, ax === 'y' ? v - k.b.y : 0);
  if (rep) { // même espace entre les éléments
    l.sort((m, n) => m.b[ax] + m.b[t] / 2 - n.b[ax] - n.b[t] / 2); const jeu = (z - a - l.reduce((q, k) => q + k.b[t], 0)) / (ref ? l.length + 1 : l.length - 1);
    let v = ref ? a + jeu : a; l.forEach(k => { va(k, v); v += k.b[t] + jeu; });
  } else l.forEach(k => va(k, 'gh'.includes(mode) ? a : 'db'.includes(mode) ? z - k.b[t] : (a + z - k.b[t]) / 2));
  changed();
}
function majAligner(nb) {
  const n = nb ? groupe().length : 0, ref = n && surChassis();
  document.querySelectorAll('#alBar [data-al]').forEach(b => { b.disabled = !n || 'HV'.includes(b.dataset.al) && n < (ref ? 2 : 3); });
  $('alRef').disabled = n === 1; if (n === 1) $('alRef').value = 'chassis';
  else if (!alChoisi) $('alRef').value = 'eux';
  $('alNb').textContent = !nb ? 'Touche les éléments à aligner, ou trace un cadre autour.' : nb === 1 ? '1 élément : il s\'aligne sur le châssis. Touches-en un autre pour les aligner entre eux.' : nb + ' éléments sélectionnés';
}
let alChoisi = false;
function ouvrirAligner(o) { multi = o; $('alBar').hidden = !o; $('al').setAttribute('aria-pressed', String(o)); render(true); }

// ---------- aimant ----------
// pas de la grille en mm (0 = déplacement libre) ; choix propre au navigateur, pas au projet
let pas = 5, guides = [];
try { const v = localStorage.getItem('vauban-maquette-aimant'); if (['0', '2', '5', '10'].includes(v)) pas = +v; } catch (e) { /* stockage indisponible */ }
const cent = v => Math.round(v * 100) / 100;
// place exacte d'une roue sur un moteur : centrée sur l'axe, dans le bon sens, avec le jeu prévu
function montage(w, m) {
  const W = LIB[w.type], M = LIB[m.type], nu = w.type && M.nu && !entoure(W, M), b = nu ? boutNu(M) : M.bouts[0], p = toWorld(m, b[0], b[1]), q = toWorld(m, b[0], nu ? M.nu.y : 0), vert = Math.abs(p[0] - q[0]) < 0.01;
  const jeu = M.arbre === 5 ? 3 : nu ? 1 : -b[1] < 3 ? 1 : 2, l = jeu + W.h / 2;
  const cx = vert ? p[0] : q[0] + Math.sign(p[0] - q[0]) * l, cy = vert ? q[1] + Math.sign(p[1] - q[1]) * l : p[1], dw = vert ? W.w : W.h, dh = vert ? W.h : W.w;
  return { x: cent(cx - dw / 2), y: cent(cy - dh / 2), rot: vert ? 0 : 90, cx, cy, dw, dh, p, g: vert ? ['x', cent(p[0])] : ['y', cent(p[1])] };
}
const monter = (w, m) => { const t = montage(w, m); w.x = t.x; w.y = t.y; w.rot = t.rot; };
const rouesDe = m => (LIB[m.type].axe ? S.comps.filter(w => LIB[w.type].wheel && motorOf(w) === m) : []);
// modifie un élément ; si c'est un moteur, ses roues le suivent
function avecRoues(e, f) { const l = e.type ? rouesDe(e) : []; f(); l.forEach(w => monter(w, e)); }
// la roue w, centrée en (cx, cy), est-elle assez près de l'axe pour s'y accrocher ? renvoie l'écart
function accroche(t, cx, cy) { return Math.abs(t.p[0] - cx) < t.dw / 2 + 5 && Math.abs(t.p[1] - cy) < t.dh / 2 + 5 ? Math.hypot(t.cx - cx, t.cy - cy) : Infinity; }
const meilleur = l => l.filter(k => k.e < Infinity).sort((a, b) => a.e - b.e)[0];
// trous dessinés sur les modules (Grove…) : [x, y, diamètre] dans le repère du composant, relevés une seule fois sur le dessin
const TROUS_DESSIN = {};
function trousDessin(k) {
  if (TROUS_DESSIN[k]) return TROUS_DESSIN[k];
  const v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); v.setAttribute('style', 'position:absolute;visibility:hidden;width:10px;height:10px'); v.innerHTML = '<g>' + LIB[k].draw() + '</g>'; document.body.appendChild(v);
  const m0 = v.firstChild.getScreenCTM().inverse(), l = [...v.querySelectorAll('circle[r="1.05"][stroke="#c9a64a"]')].map(c => { const p = v.createSVGPoint(); p.x = +c.getAttribute('cx'); p.y = +c.getAttribute('cy'); const q = p.matrixTransform(m0.multiply(c.getScreenCTM())); return [cent(q.x), cent(q.y), 2.2]; });
  v.remove(); return (TROUS_DESSIN[k] = l);
}
// trous de composants qui ne sont pas déjà percés : cibles de l'aimant pour les perçages
function trousLibres() {
  const fx = fixHoles(), pris = (x, y) => fx.some(h => Math.hypot(h.x - x, h.y - y) < 0.5) || S.holes.some(h => h.id !== sel && Math.hypot(h.x - x, h.y - y) < 0.5);
  return S.comps.filter(c => !masque && !c.cache).flatMap(c => ((LIB[c.type].holes || []).length ? LIB[c.type].holes : trousDessin(c.type)).map(h => { const p = toWorld(c, h[0], h[1]); return { x: cent(p[0]), y: cent(p[1]), d: h[2] }; })).filter(q => !pris(q.x, q.y));
}
// position aimantée : roue et moteur l'un sur l'autre (toujours, quel que soit le pas), axes de deux moteurs, puis bords et milieu du châssis, puis points de la grille
const traitsAxes = axes;
function aimante(e, x, y) {
  guides = []; if (e.g) { const q = surGrille({ x, y }); return [q.x, q.y]; }
  const L = e.type && LIB[e.type], d = L ? dims(e) : e.d ? { w: 0, h: 0 } : { w: e.w, h: e.h }, axes = { x: [], y: [] };
  const enGroupe = drag && drag.groupe.length;
  if (e.d && !enGroupe) { // perçage : trou d'un composant à moins de 3 mm, ou de 14 pixels ; il en prend le diamètre
    const m = $('plan').getScreenCTM(), max = Math.max(3, 14 / (m && m.a || 4)), k = trousLibres().map(q => ({ q, e: Math.hypot(q.x - x, q.y - y) })).filter(k => k.e < max).sort((a, b) => a.e - b.e)[0];
    if (drag) { if (drag.d0 === undefined) drag.d0 = e.d; e.d = k ? k.q.d : drag.d0; }
    if (k) { guides = [['x', k.q.x], ['y', k.q.y]]; return [k.q.x, k.q.y]; }
  }
  if (L && L.wheel && !enGroupe) {
    const k = meilleur(S.comps.filter(m => LIB[m.type].axe && monte(L, LIB[m.type])).map(m => { const t = montage(e, m); return { t, e: accroche(t, x + d.w / 2, y + d.h / 2) }; }));
    if (k) { guides = [k.t.g]; e.rot = k.t.rot; return [k.t.x, k.t.y]; }
  } else if (L && L.axe && !enGroupe) {
    const x0 = e.x, y0 = e.y, pris = drag && drag.roues || []; e.x = x; e.y = y;
    const k = meilleur(S.comps.filter(w => LIB[w.type].wheel && monte(LIB[w.type], L) && !pris.includes(w)).map(w => { const t = montage(w, e), dw = dims(w), cx = w.x + dw.w / 2, cy = w.y + dw.h / 2; return { dx: cx - t.cx, dy: cy - t.cy, cx, cy, g: t.g[0], w, e: t.rot === w.rot % 180 ? accroche(t, cx, cy) : Infinity }; }).filter(k => { e.x = x0; e.y = y0; const m = motorOf(k.w); e.x = x; e.y = y; return !m || m === e; }));
    const sien = montage({ type: 'wheel' }, e).g;
    e.x = x0; e.y = y0;
    if (k && !pris.length) { guides = [[k.g, cent(k.g === 'x' ? k.cx : k.cy)]]; return [cent(x + k.dx), cent(y + k.dy)]; }
    // même ligne d'axe qu'un autre moteur
    S.comps.filter(m => m !== e && LIB[m.type].axe).forEach(m => { const g = montage({ type: 'wheel' }, m).g; if (g[0] === sien[0]) axes[g[0]].push([g[1] - sien[1] + (g[0] === 'x' ? x : y), g[1]]); });
  }
  if (L && (L.bord || L.bordT)) { // équerre ou platine contre le bord du châssis
    const H = chH(), W = S.chassis.L, B = L.bord || L.bordT, k = { 0: ['y', -B, 0], 90: ['x', W - L.h + B, W], 180: ['y', H - L.h + B, H], 270: ['x', -B, 0] }[e.rot]; axes[k[0]].push([k[1], k[2], 7]);
  }
  const ax = enGroupe ? [] : traitsAxes(); if (ax.length) { // place symétrique d'un élément identique, ou centré sur l'axe
    S.comps.concat(S.holes, S.slots).forEach(o => { if (o === e || o.id === e.id || !memeSorte(e, o)) return; ax.forEach(a => { const m = milieuDe(o); if (Math.abs(m[a.k] - a.v) < 1) return; const n = mirPt(m, a), lg = a.k === 'x' ? 'y' : 'x'; if (Math.abs(n[a.k] - (a.k === 'x' ? x + d.w / 2 : y + d.h / 2)) < 12) { axes[a.k].push([n[a.k] - (a.k === 'x' ? d.w : d.h) / 2, n[a.k]]); axes[lg].push([m[lg] - (lg === 'x' ? d.w : d.h) / 2, m[lg]]); } }); });
    ax.forEach(a => axes[a.k].push([a.v - (a.k === 'x' ? d.w : d.h) / 2, a.v, pas ? 2 : 1])); }
  const tol = !pas ? 0 : pas > 5 ? 3 : pas / 2.5, rond = S.chassis.shape === 'circle', st = pas || (e.type ? 1 : 0.5);
  const un = (v, w, T, ax) => {
    const proche = (l, max) => l.filter(k => Math.abs(k[0] - v) <= (k[2] || max)).sort((a, b) => Math.abs(a[0] - v) - Math.abs(b[0] - v))[0];
    const c = pas ? [[T / 2 - w / 2, T / 2]] : []; if (pas && w && !rond) c.push([0, 0], [T - w, T]);
    const m = proche(axes[ax], 3) || proche(c, tol);
    if (m) { guides.push([ax, m[1]]); return cent(m[0]); }
    return Math.round(v / st) * st;
  };
  return [un(x, d.w, S.chassis.L, 'x'), un(y, d.h, chH(), 'y')];
}

// ---------- glisser-déposer ----------
function svgPoint(evt) { const svg = $('plan'), pt = svg.createSVGPoint(); pt.x = evt.clientX; pt.y = evt.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); }
// éléments placés sous le point : celui du dessus d'abord, puis ceux que la plaque (ou un autre élément) recouvre
function under(t, p) {
  const l = t && t.dataset.id ? [t.dataset.id] : [], inside = c => { const d = dims(c); return p.x >= c.x && p.x <= c.x + d.w && p.y >= c.y && p.y <= c.y + d.h; };
  const size = c => { const d = dims(c); return d.w * d.h; };
  if (!masque) S.comps.filter(c => !c.cache && inside(c) && !l.includes(c.id)).sort((a, b) => (a.face === 'dessous') - (b.face === 'dessous') || size(a) - size(b)).forEach(c => l.push(c.id));
  if (!l.length) lignes().filter(e => { const n = Math.hypot(e.w, e.h) || 1, a = ((p.x - e.x) * e.w + (p.y - e.y) * e.h) / n; return a >= 0 && a <= n && Math.abs((p.x - e.x) * e.h - (p.y - e.y) * e.w) / n <= e.ep / 2; }).forEach(e => l.push(e.id)); // toute la bande noire se prend, là où aucun composant ne la couvre
  return l;
}
const doigts = new Map(); let pan = null, pince = null, tire = null;
const milieu = () => { const [a, b] = [...doigts.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 }; };
$('plan').addEventListener('pointerdown', ev => {
  if (ev.button === 2) return; // clic droit : menu
  if (porte) { ev.preventDefault(); return; } // posé au relâchement
  doigts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
  $('plan').setPointerCapture(ev.pointerId);
  if (doigts.size === 2) { // deux doigts : zoom ; un déplacement commencé avec le premier est annulé
    if (drag) { const o = undo.pop(); if (drag.moved) S = JSON.parse(o); drag = null; guides = []; $('plan').classList.remove('dragging'); render(true); }
    if (tire) { if (tire.parti) { S = JSON.parse(undo.pop()); render(true); } tire = null; } if (trace) { trace.appui = false; trace.cur = null; render(true); }
    pan = lasso = null; pince = milieu(); ev.preventDefault(); return;
  }
  if (doigts.size > 2) return;
  if (trace) { trace.cur = trace.part ? accrocheContour(svgPoint(ev)) : accrocheTrace(svgPoint(ev)); trace.appui = true; render(true); ev.preventDefault(); return; }
  if (metre) { if (metre.fini) metre.a = metre.b = null; metre.fini = false; const q = accrocheMetre(svgPoint(ev), metre.a); if (!metre.a) metre.a = q; metre.b = q; metre.appui = true; render(true); ev.preventDefault(); return; }
  if (trait) { const q = accrocheRepere(svgPoint(ev), null, trait.a); if (!trait.a) trait.a = q; else trait.deux = true; trait.b = q; trait.appui = true; render(true); ev.preventDefault(); return; }
  const ct = ev.target.closest('[data-cote]'); if (ct && !(multi || ev.shiftKey || ev.ctrlKey || ev.metaKey)) { coteVise = { id: ct.dataset.cid, k: ct.dataset.cote }; ev.preventDefault(); return; }
  const pg = ev.target.closest('[data-poig]'); if (pg && findSel()) { const e = findSel(), k = pg.dataset.poig, p = svgPoint(ev); snapshot(); etire = { e, k, avant: JSON.stringify(e), x: p.x - (k.includes('e') ? e.x + e.w : e.x), y: p.y - (k.includes('s') ? e.y + e.h : e.y) }; if (k === 'ep') etire.d = Math.abs((p.x - e.x) * e.h - (p.y - e.y) * e.w) / (Math.hypot(e.w, e.h) || 1) - e.ep / 2; ev.preventDefault(); return; }
  const bo = ev.target.closest('[data-bout]'); if (bo && findSel() && findSel().g) { snapshot(); bout = { e: findSel(), i: +bo.dataset.bout, bouge: false }; ev.preventDefault(); return; }
  const po = ev.target.closest('[data-pt],[data-co]'), ctrl = multi || ev.shiftKey || ev.ctrlKey || ev.metaKey;
  if (po && po.dataset.pt && ctrl) { basculerPt(po.dataset.pt); ev.preventDefault(); return; }
  if (po && po.dataset.pt && ptsChoisis().length > 1 && ptsChoisis().some(p => p.id === po.dataset.pt)) { const l = ptsChoisis().map(p => p.id).filter(i => i !== po.dataset.pt); choisirPts(l.concat(po.dataset.pt)); tire = { cx: ev.clientX, cy: ev.clientY, parti: false, seul: po.dataset.pt }; render(true); ev.preventDefault(); return; }
  if (po) { sel = po.dataset.pt ? 'pt:' + po.dataset.pt : 'co:' + po.dataset.co; tire = { cx: ev.clientX, cy: ev.clientY, parti: false }; render(true); ev.preventDefault(); return; }
  const oa = ev.target.closest('[data-ouvid]'), on = oa && prendreOuverture(oa.dataset.ouvid), t = ev.target.closest('[data-kind]'), p = svgPoint(ev), l = on ? [on.id] : under(t, p);
  const plusieurs = multi || ev.shiftKey || ev.ctrlKey || ev.metaKey;
  if (!l.length && plusieurs) { lasso = { coin: choix().length ? -1 : coinSous(p), pts: estLibre() && (sel === 'chassis' || !!ptSel()), avantPts: ptsChoisis().map(q => q.id), x: p.x, y: p.y, x2: p.x, y2: p.y, cx: ev.clientX, cy: ev.clientY, avant: choix() }; ev.preventDefault(); return; }
  const cn = l.length ? -1 : coinSous(p); if (cn >= 0) { sel = selCoin(cn); render(true); return; }
  const ar = l.length ? -1 : coteSous(p); if (ar >= 0) { sel = selCote(ar); render(true); return; }
  if (!l.length) { sel = t ? 'chassis' : null; render(true); if (zo) { pan = { x: ev.clientX, y: ev.clientY }; $('plan').style.cursor = 'grabbing'; } return; }
  // un élément déjà sélectionné le reste (on peut le glisser même s'il est recouvert) ; un clic sans glisser passe au suivant
  const ids = choix(), dedans = l.find(id => ids.includes(id));
  let next = null, apres = null; // apres : sélection à appliquer si on relâche sans avoir glissé
  if (plusieurs) { if (ids.includes(l[0])) apres = ids.filter(id => id !== l[0]); else choisir(ids.concat(l[0])); }
  else if (ids.length > 1 && dedans) apres = [dedans];
  else { next = l.includes(sel) && l.length > 1 ? l[(l.indexOf(sel) + 1) % l.length] : null; if (!l.includes(sel)) sel = l[0]; }
  let e = findSel(), reste = []; if (!e) return;
  if (choix().length > 1) { const tous = porteurs(choix().map(trouver)); e = porteur(trouver(plusieurs ? l[0] : dedans || sel)); reste = tous.filter(x => x !== e); }
  snapshot();
  const d = e.type ? dims(e) : { w: 0, h: 0 };
  drag = { e, apres, groupe: reste.map(x => ({ e: x, x: x.x - e.x, y: x.y - e.y })), roues: e.type ? rouesDe(e) : [], dx: p.x - e.x - d.w / 2, dy: p.y - e.y - d.h / 2, cx: ev.clientX, cy: ev.clientY, moved: false, next };
  $('plan').classList.add('dragging'); render(true); ev.preventDefault();
});
$('plan').addEventListener('pointermove', ev => {
  if (doigts.has(ev.pointerId)) doigts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
  const glisser = (dx, dy) => { if (!zo) return; const a = $('plan').getScreenCTM().a; zo.x -= dx / a; zo.y -= dy / a; borner(); poserCadre(); };
  if (pince) { if (doigts.size !== 2) return; const m = milieu(); glisser(m.x - pince.x, m.y - pince.y); zoomer(m.d / pince.d, svgPoint({ clientX: m.x, clientY: m.y })); pince = m; return; }
  if (trace) { if (trace.appui || ev.pointerType === 'mouse') { const c = trace.part ? accrocheContour(svgPoint(ev)) : accrocheTrace(svgPoint(ev)); if (!trace.cur || c.x !== trace.cur.x || c.y !== trace.cur.y) { trace.cur = c; render(true); } } return; }
  if (metre) { if (!(metre.appui || ev.pointerType === 'mouse')) return; const q = accrocheMetre(svgPoint(ev), metre.fini ? null : metre.a), k = metre.a && !metre.fini ? 'b' : 'vise', o = metre[k]; if (!o || o.x !== q.x || o.y !== q.y) { metre[k] = q; render(true); } return; }
  if (trait) { if (trait.a && (trait.appui || ev.pointerType === 'mouse')) { const q = accrocheRepere(svgPoint(ev), null, trait.a); if (!trait.b || q.x !== trait.b.x || q.y !== trait.b.y) { trait.b = q; render(true); } } else if (!trait.a && ev.pointerType === 'mouse') { const q = accrocheRepere(svgPoint(ev)), v = trait.vise; if (!v || q.x !== v.x || q.y !== v.y) { trait.vise = q; render(true); } } return; }
  if (etire) { const o = JSON.stringify(etire.e); etirer(svgPoint(ev)); if (o !== JSON.stringify(etire.e)) render(true); return; }
  if (bout) { const e = bout.e, q = accrocheRepere(svgPoint(ev), e, e.g === 'maxi' ? null : bout.i ? { x: e.x, y: e.y } : { x: e.x + e.w, y: e.y + e.h }); bout.vise = q; if (bout.i) { e.w = R2(q.x - e.x); e.h = R2(q.y - e.y); } else { e.w = R2(e.x + e.w - q.x); e.h = R2(e.y + e.h - q.y); e.x = q.x; e.y = q.y; } bout.bouge = true; render(true); return; }
  if (tire) {
    if (!tire.parti) { if (Math.hypot(ev.clientX - tire.cx, ev.clientY - tire.cy) < 4) return; tire.parti = true; snapshot(); tire.vb = vb; }
    const q = ptSel(), p = svgPoint(ev); if (!q) return;
    if (q.k === 'pt') { const g = clePres(p, refsMir(S.chassis.pts.filter(k => !ptsChoisis().includes(k)))) || alignerSur(p, refsPoint(q.i)), l = ptsChoisis(), dx = g.x - q.p.x, dy = g.y - q.p.y; l.forEach(k => { k.x = R2(k.x + dx); k.y = R2(k.y + dy); }); }
    else { const g = G.cote(S.chassis.pts, q.i), f = (p.x - g.m[0]) * g.n[0] + (p.y - g.m[1]) * g.n[1], a = 6 / $('plan').getScreenCTM().a; q.p.f = Math.abs(f) < a ? 0 : Math.max(-R2(g.c / 2), Math.min(R2(g.c / 2), Math.round(f))); }
    render(true); return;
  }
  if (lasso) {
    const q = svgPoint(ev); lasso.x2 = q.x; lasso.y2 = q.y; if (Math.hypot(ev.clientX - lasso.cx, ev.clientY - lasso.cy) < 4) return; lasso.trace = true;
    const x0 = Math.min(lasso.x, q.x), x1 = Math.max(lasso.x, q.x), y0 = Math.min(lasso.y, q.y), y1 = Math.max(lasso.y, q.y);
    if (lasso.pts) { choisirPts(lasso.avantPts.concat(S.chassis.pts.filter(q => q.x > x0 && q.x < x1 && q.y > y0 && q.y < y1).map(q => q.id))); render(true); return; }
    choisir(lasso.avant.concat(S.comps.filter(c => !c.cache).concat(S.holes, S.slots, reperes()).filter(e => { const b = boite(e), mx = b.x + b.w / 2, my = b.y + b.h / 2; return mx > x0 && mx < x1 && my > y0 && my < y1; }).map(e => e.id))); render(true); return;
  }
  if (pan) { glisser(ev.clientX - pan.x, ev.clientY - pan.y); pan = { x: ev.clientX, y: ev.clientY }; return; }
  if (!drag) { $('plan').style.cursor = under(ev.target.closest('[data-kind]'), svgPoint(ev)).length ? 'grab' : zo ? 'move' : ''; return; } 
  if (!drag.parti) { if (Math.hypot(ev.clientX - drag.cx, ev.clientY - drag.cy) < 4) return; drag.parti = true; } // un simple clic ne déplace rien
  const p = svgPoint(ev), g0 = guides.join(), d = drag.e.type ? dims(drag.e) : { w: 0, h: 0 }, r0 = drag.e.rot, [nx, ny] = aimante(drag.e, p.x - drag.dx - d.w / 2, p.y - drag.dy - d.h / 2);
  if (nx !== drag.e.x || ny !== drag.e.y || r0 !== drag.e.rot || g0 !== guides.join()) { drag.e.x = nx; drag.e.y = ny; drag.roues.forEach(w => monter(w, drag.e)); drag.groupe.forEach(k => decaler(k.e, drag.e.x + k.x - k.e.x, drag.e.y + k.y - k.e.y)); drag.moved = true; render(true); }
});
function endDrag() { if (!drag) return; if (!drag.moved) { undo.pop(); if (drag.apres) choisir(drag.apres); else if (drag.next) sel = drag.next; } if (drag.porte) finPorte(); drag = null; guides = []; $('plan').classList.remove('dragging'); render(true); }
const lireCote = (id, k) => { const c = S.chassis, e = trouver(id); return id === 'chassis' ? c[k] : !e ? null : k === 'l' ? R2(Math.hypot(e.w, e.h)) : R2(Math.abs(e[k])); };
function poserCote(id, k, v) { // mêmes règles que les cases du panneau
  if (id === 'chassis') { const f = $(k === 'L' ? 'cL' : 'cW'); f.value = v; f.dispatchEvent(new Event('change', { bubbles: true })); return; }
  const e = trouver(id); if (!e) return; snapshot();
  if (k === 'ep') e.ep = Math.max(2, Math.min(100, v)); else if (k === 'l') { const l = Math.hypot(e.w, e.h) || 1; v = Math.max(1, Math.min(800, v)); e.w = R2(e.w * v / l); e.h = R2(e.h * v / l); }
  else if (e.g) { v = Math.max(5, Math.min(800, v)); const a = k === 'w' ? 'x' : 'y'; e[a] = R2(e[a] + (e[k] - v) / 2); e[k] = v; } else e[k] = R2(Math.max(2, Math.min(300, v)));
  changed();
}
function ouvrirCote(id, k) {
  if (caseCote) caseCote.blur(); const t = document.querySelector('#plan [data-cid="' + id + '"][data-cote="' + k + '"]'), v = lireCote(id, k); if (!t || v === null) return;
  const r = t.getBoundingClientRect(), b = $('plan').parentElement, B = b.getBoundingClientRect(), f = document.createElement('input'); f.className = 'case-cote'; f.type = 'text'; f.inputMode = 'decimal'; f.value = String(v).replace('.', ','); f.setAttribute('aria-label', { ep: 'Largeur de la ligne (mm)', l: 'Longueur (mm)', w: 'Longueur (mm)', h: 'Largeur (mm)', L: S.chassis.shape === 'circle' ? 'Diamètre du châssis (mm)' : 'Longueur du châssis (mm)', W: 'Largeur du châssis (mm)' }[k]);
  f.style.left = Math.max(40, Math.min(B.width - 40, r.left + r.width / 2 - B.left)) + 'px'; f.style.top = Math.max(18, Math.min(B.height - 18, r.top + r.height / 2 - B.top)) + 'px'; b.appendChild(f); caseCote = f; f.focus(); f.select();
  let fini = false; const clore = garde => { if (fini) return; fini = true; caseCote = null; const n = num(f.value, NaN); f.remove(); if (garde && n > 0 && Math.abs(n - v) > 0.001) poserCote(id, k, n); };
  f.addEventListener('blur', () => clore(true)); f.addEventListener('keydown', ev => { ev.stopPropagation(); const suite = { w: 'h', h: 'w', L: 'W', W: 'L', ep: 'l', l: 'ep' }[k]; if (ev.key === 'Enter') { clore(true); $('plan').focus({ preventScroll: true }); } else if (ev.key === 'Escape') { clore(false); $('plan').focus({ preventScroll: true }); } else if (ev.key === 'Tab') { ev.preventDefault(); clore(true); ouvrirCote(id, suite); } });
}
$('plan').addEventListener('wheel', () => { if (caseCote) caseCote.blur(); }, { passive: true }); window.addEventListener('resize', () => { if (caseCote) caseCote.blur(); });
function lever(ev) { doigts.delete(ev.pointerId); pan = null;
  if (metre && !pince) { metre.appui = false; if (ev.type === 'pointerup' && longMetre() > 0.5) { metre.fini = true; metre.vise = null; render(true); } return; }
  if (trait && !pince) { trait.appui = false; if (ev.type === 'pointerup' && trait.a && trait.b) finTrait(); return; } // deux clics, ou un seul glissé
  if (coteVise) { const q = coteVise; coteVise = null; if (ev.type === 'pointerup' && !pince) ouvrirCote(q.id, q.k); return; }
  if (etire) { if (etire.avant === JSON.stringify(etire.e)) undo.pop(); etire = null; changed(); return; }
  if (bout) { const { e, bouge } = bout; bout = null; if (!bouge) undo.pop(); else if (e.g === 'maxi') Object.assign(e, boite(e)); if (Math.hypot(e.w, e.h) < 1) S = JSON.parse(undo.pop()); changed(); return; }
  if (trace && !pince) { const a = trace.appui; trace.appui = false; if (a && ev.type === 'pointerup') tracePose(); if (trace && ev.pointerType !== 'mouse') { trace.cur = null; render(true); } return; }
  if (tire && !pince) { const b = tire.parti, un = tire.seul; tire = null; if (b) { recaler(); changed(); } else if (un) { choisirPts([un]); render(true); } return; } if (lasso) { const k = lasso.coin; if (!lasso.trace && k >= 0) { lasso = null; if (!estLibre()) { snapshot(); versLibre(); changed(); } basculerPt(S.chassis.pts[k].id); return; } if (!lasso.trace && !lasso.pts) sel = null; // Ctrl + clic sur un coin : ce point ; Ctrl + glisser : cadre
    lasso = null; render(true); return; } if (pince) { if (!doigts.size) pince = null; return; } if (ev.type === 'pointercancel' && drag) drag.next = drag.apres = null; endDrag(); }
['pointerup', 'pointercancel'].forEach(t => $('plan').addEventListener(t, lever));
$('plan').addEventListener('wheel', ev => { if (!ev.ctrlKey && !ev.metaKey) return; ev.preventDefault(); zoomer(Math.exp(-Math.max(-60, Math.min(60, ev.deltaY)) * 0.005), svgPoint(ev)); }, { passive: false });
$('zPlus').addEventListener('click', () => zoomer(1.4));
$('zMoins').addEventListener('click', () => zoomer(1 / 1.4));
$('zNiv').addEventListener('click', () => { zo = null; poserCadre(); });
document.addEventListener('keydown', ev => {
  if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if (metre && ev.key === 'Escape') { modeMetre(false); return; }
  if (trait && ev.key === 'Escape') { modeTrait(false); return; }
  if ((ev.key === 'm' || ev.key === 'M') && !ev.ctrlKey && !ev.metaKey && !ev.altKey && !trace) { ev.preventDefault(); modeMetre(!metre); return; }
  if (trace) { const k = ev.key, c = ev.ctrlKey || ev.metaKey, z = k.toLowerCase(); if (k === 'Escape') tracer(false); else if (k === 'Enter') finirTrace(); else if (k === 'Backspace' || (c && z === 'z' && !ev.shiftKey)) dernierPoint(); else if (c && (z === 'y' || z === 'z')) doRedo(); else return; ev.preventDefault(); return; }
  const qp = ptSel(), ar = arSel();
  if ((ar >= 0 || (qp && qp.k === 'co')) && (ev.key === 'Delete' || ev.key === 'Backspace')) { ev.preventDefault(); redessiner(ar >= 0 ? ar : qp.i); return; }
  if (qp && (ev.key === 'Delete' || ev.key === 'Backspace') && qp.k === 'pt') { ev.preventDefault(); if (ptsChoisis().length > 1) retirerPts(); else retirerPoint(qp.i); return; }
  if (qp && qp.k === 'pt' && /^Arrow/.test(ev.key)) { ev.preventDefault(); const d = ev.shiftKey ? 5 : 1, m = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] }[ev.key]; modifierContour(() => { ptsChoisis().forEach(q => { q.x = R2(q.x + m[0]); q.y = R2(q.y + m[1]); }); }); return; }
  if (ev.key === 'Escape' && (qp || ar >= 0 || cnSel() >= 0 || sel === 'chassis')) { sel = null; render(true); return; }
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z') { ev.preventDefault(); if (ev.shiftKey) doRedo(); else doUndo(); return; }
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'y') { ev.preventDefault(); doRedo(); return; }
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'c' && choix().length) { ev.preventDefault(); copier(choix()); return; }
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'v' && presse) { ev.preventDefault(); coller(); return; }
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'a') { ev.preventDefault(); choisir((masque ? [] : S.comps.filter(c => !c.cache)).concat(S.holes, S.slots).map(e => e.id)); render(true); return; }
  if (ev.key === 'Escape' && findSel()) { sel = null; render(true); return; }
  if (!ev.ctrlKey && !ev.metaKey && !ev.altKey) {
    if (ev.key === '+' || ev.key === '=') { ev.preventDefault(); zoomer(1.4); return; }
    if (ev.key === '-') { ev.preventDefault(); zoomer(1 / 1.4); return; }
    if (ev.key === '0') { ev.preventDefault(); zo = null; poserCadre(); return; }
  }
  if (sel === 'chassis' && (ev.key === 'Delete' || ev.key === 'Backspace')) { ev.preventDefault(); effacerPlaque(); return; }
  if (!sel || sel === 'chassis') return;
  const st = ev.shiftKey ? 5 : 1;
  const k = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[ev.key];
  if (k) { ev.preventDefault(); moveSel(k[0], k[1]); }
  else if (ev.key === 'Delete' || ev.key === 'Backspace') { ev.preventDefault(); removeSel(); }
  else if (ev.key === 'r' || ev.key === 'R') { ev.preventDefault(); rotateSel(); }
  else if ((ev.key === 'y' || ev.key === 'Y' || ev.key === 'x' || ev.key === 'X') && !ev.ctrlKey && !ev.metaKey) { ev.preventDefault(); retourner(ev.key.toLowerCase()); }
});
function apresHisto() { if (sel && !findSel() && sel !== 'chassis' && !ptSel()) sel = null; changed(); redoDe = JSON.stringify(S); majHisto(); }
const peutRefaire = () => redo.length > 0 && JSON.stringify(S) === redoDe; // « refaire » n'est plus possible dès que le projet a changé
function dernierPoint() { if (trace.pts.length > (trace.part && trace.part.but ? 1 : 0)) { trace.refaits.push(trace.pts.pop()); render(true); } }
function doUndo() { if (porte) { lacher(); return; } if (trace) { dernierPoint(); return; } if (trait) { modeTrait(false); return; } if (!undo.length) return; if (!peutRefaire()) redo = []; redo.push(JSON.stringify(S)); S = JSON.parse(undo.pop()); apresHisto(); }
function doRedo() { if (trace) { if (trace.refaits.length) { trace.pts.push(trace.refaits.pop()); render(true); } return; } if (!peutRefaire()) return; undo.push(JSON.stringify(S)); S = JSON.parse(redo.pop()); apresHisto(); }
function majHisto() { const t = trace; $('undo').disabled = t ? t.pts.length <= (t.part && t.part.but ? 1 : 0) : !undo.length; $('refaire').disabled = t ? !t.refaits.length : !peutRefaire(); }

// ---------- formulaires ----------
$('tpl').addEventListener('change', e => { const v = e.target.value; if (!v) return; e.target.value = ''; if (masque) masquer(false); if (trace) tracer(false); if (v === 'dessin') { tracer(true, null, 'neuf'); return; } snapshot(); setState(TEMPLATES[v](), true); });
const num = (v, d) => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : d; };
['shape', 'cL', 'cW', 'cR', 'cT'].forEach(id => $(id).addEventListener('change', () => {
  const c = S.chassis, v = $('shape').value || c.shape, enleve = sansPlaque(); if (enleve && (id !== 'shape' || v === 'libre')) { if (id === 'shape') $('shape').selectedIndex = -1; return; } // pendant un tracé, seule une forme toute faite remplace la plaque
  const vide = enleve && trace.neuf, dim = ['cL', 'cW', 'cR', 'cT'].map(k => $(k).value); if (trace) { tracer(false); ['cL', 'cW', 'cR', 'cT'].forEach((k, i) => { $(k).value = dim[i]; }); }
  snapshot(); if (vide) { S = blank(); S.chassis.t = c.t; } else if (enleve) { S.holes = []; S.slots = []; }
  if (vide) { formeSimple(S.chassis, v); return; }
  if (v === 'libre' && c.shape !== 'libre') { c.pts = enPoints(c); c.shape = 'libre'; sel = 'chassis'; recaler(); changed(); return; }
  if (v === 'libre') { c.t = Math.max(1, Math.min(20, num($('cT').value, c.t))); changed(); return; }
  formeSimple(c, v);
}));
function formeSimple(c, v) {
  if (ptSel()) sel = null; delete c.pts; c.shape = v; c.L = Math.max(20, Math.min(400, num($('cL').value, c.L))); c.W = Math.max(20, Math.min(400, num($('cW').value, c.W)));
  c.r = Math.max(0, Math.min(100, num($('cR').value, c.r))); c.t = Math.max(1, Math.min(20, num($('cT').value, c.t)));
  if (c.shape === 'rrect' && c.r === 0) c.r = 10;
  changed(true);
}
$('pname').addEventListener('change', e => { S.name = (e.target.value || 'mon-robot').trim(); save(); });
$('fix').addEventListener('change', e => { snapshot(); S.fix = e.target.checked; changed(); });
// à la souris, le perçage ou la découpe s'accroche au pointeur ; au doigt et au clavier, il se pose au centre
const ajouterTrou = (ev, e) => { if (ev.detail && ev.pointerType !== 'touch' && ev.pointerType !== 'pen' && souris && !trace) { prendre(e, ev); return; } lacher(); snapshot(); const [cx, cy] = center(); e.x = Math.round(e.d ? cx : cx - e.w / 2); e.y = Math.round(e.d ? cy : cy - e.h / 2); S[rangeDe(e)].push(e); sel = e.id; changed(); };
$('addHole').addEventListener('click', ev => ajouterTrou(ev, { id: nid('h'), x: 0, y: 0, d: num($('holeD').value, 3.2) }));
$('addSlot').addEventListener('click', ev => { const [w, h] = $('slotD').value.split('x').map(Number); ajouterTrou(ev, { id: nid('s'), x: 0, y: 0, w, h }); });
$('tracer').addEventListener('click', () => tracer(!trace)); $('effPlaque').addEventListener('click', effacerPlaque);
$('retracer').addEventListener('click', () => { if (trace && trace.part) tracer(false); else redessiner(); });
$('selPanel').addEventListener('click', ev => { if (ev.target.closest('[data-eff]')) effacerPlaque(); });
$('selPanel').addEventListener('click', ev => { const b = ev.target.closest('[data-pts]'), l = ptsChoisis(); if (!b || l.length < 2) return; const k = b.dataset.pts; if (k === 'moins') { retirerPts(); return; } const v = l[0][k]; modifierContour(() => l.forEach(p => { p[k] = v; })); });
$('selPanel').addEventListener('change', ev => { if (ev.target.dataset.ptsr && ev.target.value !== '') congePts(num(ev.target.value, 0)); });
$('selPanel').addEventListener('click', ev => { const b = ev.target.closest('[data-ptsd]'); if (b) congePts(+b.dataset.ptsd); });
$('selPanel').addEventListener('click', ev => { const b = ev.target.closest('[data-ar]'), i = arSel(); if (!b || i < 0) return; if (b.dataset.ar === 'refaire') redessiner(i); else { snapshot(); versLibre(); sel = 'co:' + S.chassis.pts[i].id; changed(); } });
$('trFin').addEventListener('click', finirTrace); $('trNon').addEventListener('click', () => tracer(false)); $('trMoins').addEventListener('click', dernierPoint);
$('selPanel').addEventListener('change', ev => { const k = ev.target.dataset.ct; if (!k) return; const v = num(ev.target.value, 0), q = ptSel();
  if (q) modifierContour(() => { const c = G.cote(S.chassis.pts, q.i).c / 2; q.p[k] = k === 'r' ? Math.max(0, Math.min(200, v)) : k === 'f' ? Math.max(-R2(c), Math.min(R2(c), v)) : Math.max(-400, Math.min(800, v)); }); });
$('selPanel').addEventListener('click', ev => { const b = ev.target.closest('[data-cb]'), q = ptSel(); if (!b || !q) return; const k = b.dataset.cb;
  if (k === 'refaire') redessiner(q.i); else if (k === 'moins') retirerPoint(q.i); else if (k === 'plus') ajouterPoint(q.i); else modifierContour(() => { q.p.f = k === 'droit' ? 0 : R2(G.cote(S.chassis.pts, q.i).c / 2); }); });
$('selPanel').addEventListener('change', ev => { const f = ev.target.dataset.edit, e = findSel(); if (!f || !e) return; snapshot(); let v = num(ev.target.value, e[f]); if (f === 'cale') v = Math.max(LIB[e.type].entre && v ? LIB[e.type].barre.min : 0, Math.min(40, v)); if (f === 'd') v = Math.max(1, Math.min(60, v)); if (f === 'w' || f === 'h') v = Math.max(2, Math.min(300, v)); avecRoues(e, () => { e[f] = v; }); changed(); });
$('vueCote').addEventListener('click', () => { vueSens = 'cote'; elevation(); });
$('vueFace').addEventListener('click', () => { vueSens = 'face'; elevation(); });
$('vue').addEventListener('click', ev => { const c = ev.target.closest('[data-id]'); sel = c ? c.dataset.id : null; render(true); });
new ResizeObserver(() => elevation()).observe($('plan'));
$('selPanel').addEventListener('click', ev => {
  const b = ev.target.closest('button'), e = findSel(); if (!b || !e) return;
  if (b.dataset.flanc) retourner(b.dataset.flanc);
  if (b.dataset.ouv) { const e = findSel(); if (e) { if (b.dataset.ouv === 'libre') prendreOuverture(e.id); else { snapshot(); if (e.ouv === false) delete e.ouv; else e.ouv = false; } changed(); } }
  if (b.dataset.prise) { const e = findSel(); if (e) { snapshot(); if (e.prise) delete e.prise; else e.prise = true; changed(); } }
  else if (b.dataset.uno) { snapshot(); const o = optUno(e.type), a = toWorld(e, o.ox, o.oy), k = b.dataset.uno; e.type = typeUno(k === 'sup' ? !o.sup : o.sup, k === 'sup' ? etageUno(o) : b.dataset.etageUno); const n = optUno(e.type), z = toWorld(e, n.ox, n.oy); e.x = cent(e.x + a[0] - z[0]); e.y = cent(e.y + a[1] - z[1]); changed(); } // la carte ne bouge pas
  else if (b.dataset.support && (LIB[e.type].arbre === 3 || LIB[e.type].arbre === 4)) { snapshot(); avecRoues(e, () => changerMoteur(e, b.dataset.support === '1' ? AVEC_SUPPORT[e.type] : b.dataset.support)); changed(); }
  else if (b.dataset.support) { snapshot(); const dx = (LIB[AVEC_SUPPORT[e.type]].w - LIB[e.type].w) / 2; e.type = AVEC_SUPPORT[e.type]; if (e.rot % 180) e.y -= dx; else e.x -= dx; e.x = cent(e.x); e.y = cent(e.y); changed(); } // le servomoteur ne bouge pas
  else if (b.dataset.cale) { snapshot(); e.cale = +b.dataset.cale; changed(); }
  else if (b.dataset.entrestl) { const co = LIB[e.type].colonne, h = (co ? colonne : entretoise)(e).h; download((co ? 'entretoises-capteur-' : 'entretoises-' + LIB[e.type].barre.nom.toLowerCase().replace(' ', '-') + '-') + String(h).replace('.', '-') + 'mm.stl', entretoiseSTL(h), 'model/stl'); }
  else if (b.dataset.piecestl) { const L = LIB[e.type], T = lameH(e); if (L.lame) download('lame-sumo-' + L.w + '-h' + String(T).replace('.', '-') + 'mm.stl', lameSTL(L.w, T), 'model/stl'); else if (L.msw) download(L.msw.cartes.length > 1 ? 'equerre-deux-microrupteurs.stl' : 'equerre-microrupteur.stl', G.stlBinary(equerreMicrosw(e.type), 'equerre'), 'model/stl'); else if (e.type === 'sharpimp') download('equerre-capteur-sharp.stl', G.stlBinary(equerreSharp(), 'equerre'), 'model/stl'); else download('equerre-telemetre-ultrasons.stl', G.stlBinary(equerreTriangles(), 'equerre'), 'model/stl'); }
  else if (b.dataset.calestl) download('cale-' + e.type.replace('folle', '') + '-' + String(e.cale).replace('.', '-') + 'mm.stl', caleSTL(e.type, e.cale), 'model/stl');
});
['libG', 'libD'].forEach(id => $(id).addEventListener('click', ev => { const b = ev.target.closest('[data-lib]'); if (b) { if (ev.detail && ev.pointerType !== 'touch' && ev.pointerType !== 'pen' && souris) prendre(b.dataset.lib, ev); else { lacher(); addComp(b.dataset.lib); } } const c = ev.target.closest('[data-cale-lib]'); if (c) poserCale(c.dataset.caleLib); }));
['checks', 'conseils'].forEach(id => $(id).addEventListener('click', ev => { if (ev.target.closest('[data-doublons]')) { const l = doublons(); snapshot(); S.comps = S.comps.filter(c => !l.includes(c)); sel = null; changed(); return; } const li = ev.target.closest('[data-goto]'); if (!li) return; const e = trouver(li.dataset.goto); if (e && e.cache) delete e.cache; if (e && e.type) masque = false; sel = li.dataset.goto; render(true); }));
$('mission').addEventListener('change', ev => { snapshot(); if (ev.target.value) S.mission = ev.target.value; else delete S.mission; changed(); });
{ // vue en perspective : glisser pour tourner
  let g = null; const cv = $('vue3');
  cv.addEventListener('pointerdown', ev => { g = [ev.clientX, ev.clientY]; cv.setPointerCapture(ev.pointerId); });
  cv.addEventListener('pointermove', ev => { if (!g) return; vueBouge = true; cam.lacet -= (ev.clientX - g[0]) * 0.011; cam.site = Math.max(-1.45, Math.min(1.45, cam.site + (ev.clientY - g[1]) * 0.009)); g = [ev.clientX, ev.clientY]; demander3D(); });
  ['pointerup', 'pointercancel'].forEach(k => cv.addEventListener(k, () => { g = null; if (vueBouge) { vueBouge = false; if (vueGrande()) demander3D(); } }));
  document.querySelectorAll('[data-cam]').forEach(b => b.addEventListener('click', () => { [cam.lacet, cam.site] = b.dataset.cam.split(',').map(Number); demander3D(); }));
}
{ // vue en perspective : toujours sous la vue de côté (choix de l'enseignant, 1er janvier 2027)
  const p = $('persp');
  // vue 3D en plein écran : celui du navigateur s'il existe, sinon elle recouvre la page
  const zoom = k => { cam.zoom = Math.max(0.5, Math.min(6, (cam.zoom || 1) * k)); demander3D(); };
  const agrandir = o => { if (o === vueGrande()) return; p.classList.toggle('grand', o); delete cam.zoom; const b = $('perspPlein'); b.textContent = o ? '✕ Fermer' : '⛶ Plein écran'; b.title = o ? 'Revenir au plan (Échap)' : 'Vue 3D en plein écran'; b.setAttribute('aria-label', b.title); b.setAttribute('aria-pressed', String(o)); demander3D(); if (!o) b.focus({ preventScroll: true }); };
  const fermerVue = () => { agrandir(false); if (document.fullscreenElement === p) document.exitFullscreen().catch(() => {}); };
  $('perspPlein').addEventListener('click', () => { if (vueGrande()) { fermerVue(); return; } agrandir(true); if (p.requestFullscreen) p.requestFullscreen().catch(() => {}); });
  document.addEventListener('fullscreenchange', () => { if (document.fullscreenElement !== p) agrandir(false); });
  document.querySelectorAll('[data-zoom3]').forEach(b => b.addEventListener('click', () => zoom(+b.dataset.zoom3)));
  $('vue3').addEventListener('wheel', ev => { if (!vueGrande()) return; ev.preventDefault(); zoom(Math.exp(-ev.deltaY * 0.0012)); }, { passive: false });
  addEventListener('resize', () => { if (vueGrande()) demander3D(); });
  document.addEventListener('keydown', ev => { // le plan est caché : ses raccourcis (Suppr, flèches…) ne doivent pas agir
    if (!vueGrande()) return; const k = ev.key; if (k === 'Tab' || k === 'Enter' || k === ' ' || /^F\d/.test(k)) return;
    if (k === 'Escape') fermerVue(); else if (k === 'ArrowLeft' || k === 'ArrowRight') { cam.lacet += k === 'ArrowLeft' ? 0.15 : -0.15; demander3D(); } else if (k === 'ArrowUp' || k === 'ArrowDown') { cam.site = Math.max(-1.45, Math.min(1.45, cam.site + (k === 'ArrowUp' ? -0.12 : 0.12))); demander3D(); } else if (!ev.ctrlKey && (k === '+' || k === '-')) zoom(k === '+' ? 1.25 : 0.8); else if (ev.ctrlKey && !/^[zyxvacd]$/i.test(k)) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
  }, true);
}
{ // étapes : quatre onglets, un seul panneau ouvert ; bibliothèque : électronique ou mécanique (choix gardés dans ce navigateur)
  const lire = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, garder = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* stockage refusé */ } }, E = [...document.querySelectorAll('[data-etape]')], B = [...document.querySelectorAll('[data-banque]')];
  const etape = (n, clic) => { if (!E.some(b => b.dataset.etape === n)) n = '2'; E.forEach(b => { const o = b.dataset.etape === n; b.setAttribute('aria-selected', String(o)); b.tabIndex = o ? 0 : -1; $('etape' + b.dataset.etape).hidden = !o; }); garder('vm-etape', n); if (clic) { $('panneaux').scrollTop = 0; if (innerWidth < 1000) $('panneaux').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } };
  const banque = k => { if (!B.some(b => b.dataset.banque === k)) k = 'libG'; B.forEach(b => { const o = b.dataset.banque === k; b.setAttribute('aria-pressed', String(o)); $(b.dataset.banque).hidden = !o; }); garder('vm-banque', k); };
  E.forEach((b, i) => { b.addEventListener('click', () => etape(b.dataset.etape, true)); b.addEventListener('keydown', ev => { const d = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]; if (!d) return; ev.preventDefault(); const c = E[(i + d + E.length) % E.length]; etape(c.dataset.etape); c.focus(); }); });
  B.forEach(b => b.addEventListener('click', () => banque(b.dataset.banque)));
  etape(lire('vm-etape') || '1'); banque(lire('vm-banque') || 'libG');
}
$('aimant').value = String(pas);
$('aimant').addEventListener('change', e => { pas = +e.target.value; try { localStorage.setItem('vauban-maquette-aimant', String(pas)); } catch (err) { /* stockage indisponible */ } render(true); });
$('undo').addEventListener('click', doUndo); $('refaire').addEventListener('click', doRedo); $('metre').addEventListener('click', () => modeMetre(!metre));
$('rot').addEventListener('click', rotateSel);
$('flip').addEventListener('click', flipSel);
$('al').addEventListener('click', () => ouvrirAligner(!multi));
$('masq').addEventListener('click', () => { const l = compsChoisis(); if (!masque && l.length) cacher(l); else masquer(!masque); });
$('montrer').addEventListener('click', toutMontrer);
$('plan').addEventListener('contextmenu', ouvrirMenu);
document.addEventListener('pointerdown', ev => { if (!ev.target.closest('#menuPlan')) fermerMenu(); }, true);
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') fermerMenu(); }, true);
addEventListener('scroll', fermerMenu, { passive: true });
$('alBar').addEventListener('click', ev => { const b = ev.target.closest('[data-al]'); if (b) aligner(b.dataset.al); });
$('alRef').addEventListener('change', () => { alChoisi = true; majAligner(choix().length); });
// plein écran : celui du navigateur s'il existe, sinon (iPhone) l'outil recouvre simplement la page
const enPlein = () => document.body.classList.contains('plein');
function mettrePlein(o) {
  document.body.classList.toggle('plein', o); $('plein').setAttribute('aria-pressed', String(o)); $('plein').textContent = o ? '✕ Écran normal' : '⛶ Plein écran';
  const md = document.querySelector('.md'); if (o) md.scrollTop = 0; render(true); if (!o) document.querySelector('.stagebox').scrollIntoView({ block: 'nearest' });
}
$('plein').addEventListener('click', () => {
  const o = !enPlein(), d = document.documentElement; mettrePlein(o);
  if (o && d.requestFullscreen) d.requestFullscreen().catch(() => {}); else if (!o && document.fullscreenElement) document.exitFullscreen().catch(() => {});
});
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && enPlein()) mettrePlein(false); });
$('ret').addEventListener('click', () => retourner('y'));
$('del').addEventListener('click', supprimer);

// ---------- exports ----------
function fileName(ext) { return (S.name || 'mon-robot').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') + ext; }
function download(name, data, type) { const url = URL.createObjectURL(new Blob([data], { type })), a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000); }
function engraveRects() { return S.comps.filter(c => c.face !== 'dessous' && !LIB[c.type].wheel).map(c => { const d = dims(c); return { x: c.x, y: c.y, w: d.w, h: d.h }; }); }
// pièces à imprimer du robot : plaque, supports, entretoises, cales ; fichiers du site ou calculés ici
function pieces() {
  const L0 = [], plus = (cle, nom, n, fic, data) => { const q = L0.find(p => p.cle === cle); if (q) q.n += n; else L0.push({ cle, nom, n, fic, data }); }, mm = v => String(R2(v)).replace('.', '-');
  if (!sansPlaque() && !G.checkPlate(plate()).length) plus('plaque', 'Plaque du châssis', 1, fileName('-plaque.stl'), () => G.stlBinary(G.plateTriangles(plate()), S.name));
  S.comps.forEach(c => {
    const L = LIB[c.type], T = L.lame ? lameH(c) : 0;
    if (L.lame) plus('lame' + L.w + T, 'Lame de ' + L.w + ' mm', 1, 'lame-sumo-' + L.w + '-h' + mm(T) + 'mm.stl', () => lameSTL(L.w, T));
    else if (L.msw) plus(c.type, L.msw.cartes.length > 1 ? 'Équerre pour deux microrupteurs' : 'Équerre pour microrupteur', 1, L.msw.cartes.length > 1 ? 'equerre-deux-microrupteurs.stl' : 'equerre-microrupteur.stl', () => G.stlBinary(equerreMicrosw(c.type), 'equerre'));
    else if (c.type === 'sharpimp') plus(c.type, 'Équerre du capteur Sharp', 1, 'equerre-capteur-sharp.stl', () => G.stlBinary(equerreSharp(), 'equerre'));
    else if (c.type === 'ultrad') plus(c.type, 'Équerre du télémètre à ultrasons', 1, 'equerre-telemetre-ultrasons.stl', () => G.stlBinary(equerreTriangles(), 'equerre'));
    else if (L.stl) plus(L.stl, L.name.replace(/^Support (réglable|arrière imprimé|imprimé) \+ /, 'Support $1 : ').replace(/^Motoréducteur TT.*/, 'Patte en T du moteur TT'), 1, L.stl.split('/').pop(), L.stl);
    if (L.pile && L.pile.mdrv && L.stl !== 'stl/entretoise-driver-moteur-grove.stl') plus('stl/entretoise-driver-moteur-grove.stl', 'Entretoise du contrôleur de moteurs I2C', 1, 'entretoise-driver-moteur-grove.stl', 'stl/entretoise-driver-moteur-grove.stl');
    if (L.pile && L.pile.mdd === 'grove' && !/plaque-isolante/.test(L.stl || '')) plus('isolante', 'Plaque isolante du shield MDD10', 1, 'plaque-isolante-mdd10-grove.stl', '../vaublocks/pieces/plaque-isolante-mdd10-grove.stl');
    if (L.pile && L.pile.sup && !/support-arduino/.test(L.stl || '')) plus('stl/support-arduino-uno.stl', 'Support de la carte Uno', 1, 'support-arduino-uno.stl', 'stl/support-arduino-uno.stl');
    if (L.entre && c.face === 'dessous') { const h = entretoise(c).h; plus('entre' + h, 'Jeu de 2 entretoises de ' + fmt(h) + ' mm (barrette ' + L.barre.nom + ')', 1, 'entretoises-' + L.barre.nom.toLowerCase().replace(' ', '-') + '-' + mm(h) + 'mm.stl', () => entretoiseSTL(h)); }
    if (L.colonne && c.face === 'dessous') { const h = colonne(c).h; if (h) plus('col' + h, 'Jeu de 2 entretoises de ' + fmt(h) + ' mm (capteurs de ligne)', 0.5, 'entretoises-capteur-' + mm(h) + 'mm.stl', () => entretoiseSTL(h)); }
    if (L.haut && c.face === 'dessous' && c.cale >= 0.6 && !(/^folle95/.test(c.type) && [1.6, 3.2, 4.8].some(v => Math.abs(v - c.cale) < 0.03))) plus('cale' + c.type + c.cale, 'Cale de ' + fmt2(c.cale) + ' mm (' + (L.avant ? 'train avant' : 'roue folle') + ')', 1, 'cale-' + c.type.replace('folle', '') + '-' + mm(c.cale) + 'mm.stl', () => caleSTL(c.type, c.cale));
  });
  if (S.coque) plus('coque', 'Coque', 1, fileName('-coque.stl'), coqueSTL);
  return L0.map(p => ({ ...p, n: Math.ceil(p.n) }));
}
const octetsDe = async p => { if (typeof p.data === 'function') { const d = p.data(); return new Uint8Array(d.buffer || d); } const r = await fetch(p.data); if (!r.ok) throw new Error(p.data); return new Uint8Array(await r.arrayBuffer()); };
const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
function zip(fics) { // archive sans compression : [{ nom, d: Uint8Array }]
  const enc = new TextEncoder(), morceaux = [], table = []; let pos = 0; const D = new Date(), date = ((D.getFullYear() - 1980) << 9) | ((D.getMonth() + 1) << 5) | D.getDate(), heure = (D.getHours() << 11) | (D.getMinutes() << 5) | (D.getSeconds() >> 1);
  const tete = (sig, v) => { const t = new DataView(new ArrayBuffer(v.reduce((a, q) => a + q[1], 4))); t.setUint32(0, sig, true); let o = 4; v.forEach(([x, n]) => { if (n === 2) t.setUint16(o, x, true); else t.setUint32(o, x, true); o += n; }); return new Uint8Array(t.buffer); };
  fics.forEach(({ nom, d }) => { const n = enc.encode(nom); let c = 0xFFFFFFFF; for (let i = 0; i < d.length; i++) c = CRC[(c ^ d[i]) & 255] ^ (c >>> 8); c = (c ^ 0xFFFFFFFF) >>> 0; const com = [[20, 2], [0x800, 2], [0, 2], [heure, 2], [date, 2], [c, 4], [d.length, 4], [d.length, 4], [n.length, 2], [0, 2]], h = tete(0x04034b50, com); morceaux.push(h, n, d); table.push(tete(0x02014b50, [[20, 2]].concat(com, [[0, 2], [0, 2], [0, 2], [0, 4], [pos, 4]])), n); pos += h.length + n.length + d.length; });
  const lt = table.reduce((a, q) => a + q.length, 0); return new Blob(morceaux.concat(table, [tete(0x06054b50, [[0, 2], [0, 2], [fics.length, 2], [fics.length, 2], [lt, 4], [pos, 4], [0, 2]])]), { type: 'application/zip' });
}
function majPieces() { const l = pieces(), b = $('pieces'); b.hidden = l.length < 1; if (b.hidden) return; const h = '<h3>Pièces à imprimer</h3><ul class="pieces">' + l.map((p, i) => '<li><button type="button" data-piece="' + i + '" title="Télécharger ce fichier STL"><b>' + p.n + ' ×</b> ' + p.nom + '<span aria-hidden="true"> ⤓</span></button></li>').join('') + '</ul><div class="btns"><button type="button" class="main" id="expZip">Tout télécharger (.zip)</button></div>'; if (b.dataset.h !== h) { b.innerHTML = h; b.dataset.h = h; } }
async function exportZip() {
  const l = pieces(), fics = []; try { for (const p of l) fics.push({ nom: p.n + 'x_' + p.fic, d: await octetsDe(p) }); } catch (err) { annonce('Un fichier n\'a pas pu être chargé : vérifie la connexion, puis recommence.'); return null; }
  const z = zip(fics); download(fileName('-pieces-a-imprimer.zip'), z, 'application/zip'); return z;
}
$('pieces').addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; if (b.id === 'expZip') { exportZip(); return; } const p = pieces()[+b.dataset.piece]; if (p) octetsDe(p).then(d => download(p.fic, d, 'model/stl')).catch(() => annonce('Ce fichier n\'a pas pu être chargé : vérifie la connexion, puis recommence.')); });
function exportSTL() { const st = plate(); if (G.checkPlate(st).length) return null; const buf = G.stlBinary(G.plateTriangles(st), S.name); download(fileName('.stl'), buf, 'model/stl'); return buf; }
function exportSVG() { const st = plate(); if (G.checkPlate(st).length) return null; const txt = G.cutSVG(st, $('engrave').checked ? engraveRects() : []); download(fileName('.svg'), txt, 'image/svg+xml'); return txt; }
function printSheet() {
  const c = S.chassis, H = chH(), m = 12, W = c.L + 2 * m, Ht = H + 2 * m + 22;
  let s = '<p style="margin:0 0 4mm;font-size:11pt"><strong>' + (S.name || 'mon-robot') + '</strong> · gabarit à l\'échelle 1 · VAUBAN VauMaker<br><span style="font-size:9pt">Imprimer à 100 % (« taille réelle », sans ajustement à la page). Vérifier la règle de 50 mm avant de tracer ou de percer.</span></p>';
  s += '<svg xmlns="' + NS + '" width="' + W + 'mm" height="' + Ht + 'mm" viewBox="' + (-m) + ' ' + (-m) + ' ' + W + ' ' + Ht + '" font-family="Arial">';
  s += '<path d="' + chassisPath() + '" fill="none" stroke="#000" stroke-width="0.35"/>';
  S.slots.concat(fixSlots()).forEach(t => { s += '<rect x="' + t.x + '" y="' + t.y + '" width="' + t.w + '" height="' + t.h + '" rx="' + Math.min(1.5, t.w / 2, t.h / 2) + '" fill="none" stroke="#000" stroke-width="0.3"/>'; });
  S.holes.concat(fixHoles()).forEach(h => { s += '<circle cx="' + h.x + '" cy="' + h.y + '" r="' + h.d / 2 + '" fill="none" stroke="#000" stroke-width="0.25"/><path d="M' + (h.x - h.d / 2 - 2) + ' ' + h.y + 'h' + (h.d + 4) + 'M' + h.x + ' ' + (h.y - h.d / 2 - 2) + 'v' + (h.d + 4) + '" stroke="#000" stroke-width="0.15"/>'; });
  S.comps.forEach(cc => { const d = dims(cc); s += '<rect x="' + cc.x + '" y="' + cc.y + '" width="' + d.w + '" height="' + d.h + '" fill="none" stroke="#555" stroke-width="0.2" stroke-dasharray="' + (cc.face === 'dessous' ? '1 1' : '3 1.2') + '"/><text x="' + (cc.x + d.w / 2) + '" y="' + (cc.y + d.h / 2) + '" font-size="2.6" text-anchor="middle" fill="#555">' + LIB[cc.type].name + (cc.face === 'dessous' ? ' (dessous)' : '') + '</text>'; });
  s += (c.shape === 'circle' ? cote(0, H + 7, c.L, H + 7, 'Ø ' + fmt(c.L) + ' mm') : cote(0, H + 7, c.L, H + 7, fmt(c.L) + ' mm') + cote(-7, 0, -7, H, fmt(c.W) + ' mm', true)).replace(/#8d6e57/g, '#000');
  s += '<path d="M0 ' + (H + 18) + 'h50M0 ' + (H + 16) + 'v4M50 ' + (H + 16) + 'v4" stroke="#000" stroke-width="0.3"/><text x="55" y="' + (H + 19.2) + '" font-size="3.2">règle de contrôle : 50 mm</text></svg>';
  if (W > 190) s += '<p style="font-size:9pt">Le gabarit dépasse la largeur d\'une feuille A4 en portrait : choisir l\'orientation paysage ou le format A3.</p>';
  $('printSheet').innerHTML = s; return s;
}
// ---------- fiche de conception : une page A4 (titre, 3 vues, liste des pièces, mode d'emploi facultatif) ----------
function vueDessusSVG() {
  const b = bbox(), m = 4, c = S.chassis;
  const comp = cc => { const L = LIB[cc.type], dn = cc.face === 'dessous'; return '<g' + (dn ? ' opacity="0.9"' : '') + '><g transform="' + compTransform(cc) + '">' + (cc.prise && L.prise ? L.dessinPrise() : '') + (!dn && L.dos ? L.dos() : L.draw(cc.mir)) + (dn ? '<rect width="' + L.w + '" height="' + L.h + '" fill="url(#fhatch)"/>' : '') + '</g></g>'; };
  const ouv = S.slots.map(t => G.pathOf(G.roundRectPoly(t.x, t.y, t.w, t.h, Math.min(1.5, t.w / 2, t.h / 2), 4))).concat(S.holes.map(h => G.pathOf(G.circlePoly(h.x, h.y, h.d / 2, 32)))).join('');
  let s = '<defs><pattern id="fhatch" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V3" stroke="#fff" stroke-width="1.2" opacity="0.55"/></pattern></defs>';
  s += S.comps.filter(cc => cc.face === 'dessous').map(comp).join('');
  s += '<path fill-rule="evenodd" d="' + chassisPath() + ouv + '" fill="#efe3cf" fill-opacity="' + (S.comps.some(cc => cc.face === 'dessous') ? 0.45 : 1) + '" stroke="#6f5440" stroke-width="0.6"/>';
  s += S.comps.filter(cc => cc.face !== 'dessous').map(comp).join('');
  s += fixHoles().map(f => '<circle cx="' + f.x + '" cy="' + f.y + '" r="' + f.d / 2 + '" fill="none" stroke="#c62828" stroke-width="0.4"/>').join('');
  const H = chH(), yb = b.y1 + 6, xl = b.x0 - 6;
  s += (c.shape === 'circle' ? cote(0, yb, c.L, yb, 'Ø ' + fmt(c.L) + ' mm') : cote(0, yb, c.L, yb, fmt(c.L) + ' mm') + cote(xl, 0, xl, H, fmt(c.W) + ' mm', true));
  return { s, vb: [b.x0 - m - 8, b.y0 - m, b.x1 - b.x0 + 2 * m + 8, b.y1 - b.y0 + 2 * m + 10] };
}
function vueElevationSVG(sens) {
  const avant = vueSens; vueSens = sens; elevation(); const v = $('vue'), r = { s: v.innerHTML.replace(/ data-id="[^"]*"/g, ''), vb: (v.getAttribute('viewBox') || '0 0 100 40').split(' ').map(Number), etat: $('vueEtat').textContent };
  vueSens = avant; elevation(); return r;
}
function familleDe(cc) { const L = LIB[cc.type];
  if (L.lame) return 'lame'; if (L.wheel) return 'roue'; if (L.avant) return 'direction'; if (/^folle|^caster/.test(cc.type) || L.haut) return 'folle';
  if (L.cat === 'Motorisation') return 'moteur'; if (L.cat === 'Alimentation') return 'alim'; if (L.cat === 'Cartes') return 'carte'; return 'module'; }
function inventaire() {
  const m = new Map(); S.comps.forEach(cc => { const k = cc.type + '|' + (cc.face === 'dessous' ? 'dessous' : 'dessus'); m.set(k, (m.get(k) || 0) + 1); });
  return [...m].map(([k, n]) => { const [t, f] = k.split('|'); return { t, f, n, nom: LIB[t].name, fam: familleDe({ type: t }) }; })
    .sort((a, b) => ['moteur', 'direction', 'roue', 'folle', 'lame', 'alim', 'carte', 'module'].indexOf(a.fam) - ['moteur', 'direction', 'roue', 'folle', 'lame', 'alim', 'carte', 'module'].indexOf(b.fam));
}
function etapesAssemblage(etat) {
  const c = S.chassis, inv = inventaire(), liste = fam => inv.filter(i => i.fam === fam).map(i => (i.n > 1 ? i.n + ' × ' : '') + i.nom + (i.f === 'dessous' ? ' (sous la plaque)' : '')).join(' ; ');
  const nbP = S.holes.length + (S.fix ? fixHoles().length : 0), nbD = S.slots.length + (S.fix ? fixSlots().length : 0), cales = S.comps.filter(cc => cc.cale > 0 && !LIB[cc.type].entre), entres = S.comps.filter(cc => LIB[cc.type].entre).map(cc => ({ nom: LIB[cc.type].barre.nom, ...entretoise(cc) }));
  const e = ['<strong>Préparer la plaque</strong> : ' + (c.shape === 'circle' ? 'disque Ø ' + fmt(c.L) : fmt(c.L) + ' × ' + fmt(chH())) + ' mm, épaisseur ' + fmt(c.t) + ' mm' + (nbP ? ', ' + nbP + ' perçage' + (nbP > 1 ? 's' : '') : '') + (nbD ? ', ' + nbD + ' découpe' + (nbD > 1 ? 's' : '') : '') + ' (fichier SVG ou STL, ou gabarit à l\'échelle 1).'];
  const pas = [['moteur', 'Fixer les moteurs'], ['direction', 'Monter le train avant'], ['roue', 'Emmancher les roues sur les axes'], ['folle', 'Fixer les appuis (roues folles)'], ['lame', 'Visser la lame'], ['alim', 'Fixer l\'alimentation'], ['carte', 'Fixer les cartes'], ['module', 'Fixer les modules et capteurs']];
  pas.forEach(([f, t]) => { const l = liste(f); if (l) e.push('<strong>' + t + '</strong> : ' + l + (f === 'folle' && cales.length ? ' — avec ' + cales.map(cc => 'une cale de ' + fmt(cc.cale) + ' mm').join(', ') : '') + (f === 'module' && entres.length ? ' — ' + entres.map(q => 'barrette ' + q.nom + ' : ' + (q.h ? '2 entretoises rondes de ' + fmt(q.h) + ' mm, ' : '') + '2 vis M3 × ' + q.vis + ' et 2 écrous').join(' ; ') : '') + '.'); });
  e.push('<strong>Câbler puis vérifier</strong> : fils rangés sans frotter les roues ; robot posé sur une table' + (etat ? ' — VauMaker indique : « ' + etat + ' »' : '') + '.');
  return e;
}
function ficheConception(avecNotice) {
  const d = vueDessusSVG(), cote_ = vueElevationSVG('cote'), face = vueElevationSVG('face'), inv = inventaire(), c = S.chassis;
  const svg = (v, hmax) => '<svg xmlns="' + NS + '" viewBox="' + v.vb.join(' ') + '" style="width:100%;height:' + hmax + 'mm" preserveAspectRatio="xMidYMid meet" font-family="Arial">' + v.s + '</svg>';
  const date = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }), notice = avecNotice ? etapesAssemblage(cote_.etat) : [];
  const n = notice.length, hDessus = n > 7 ? 78 : 92, hEl = n > 7 ? 44 : 52;
  let s = '<h1>' + (S.name || 'mon-robot').replace(/[<&]/g, '') + '</h1><p class="ss">Fiche de conception · VAUBAN VauMaker · ' + date + ' · plaque ' + (c.shape === 'circle' ? 'Ø ' + fmt(c.L) : fmt(c.L) + ' × ' + fmt(chH())) + ' × ' + fmt(c.t) + ' mm · échelle libre (gabarit à l\'échelle 1 : bouton « Imprimer à l\'échelle 1 »)</p>';
  s += '<div class="vue"><b>Vue de dessus</b>' + svg(d, hDessus) + '<span style="font-size:7pt;color:#555">En transparence : pièces sous la plaque. En rouge : perçages de fixation.</span></div>';
  s += '<div class="deux"><div class="vue"><b>Vue de côté</b>' + svg(cote_, hEl) + '</div><div class="vue"><b>Vue de face</b>' + svg(face, hEl) + '</div></div>';
  const tab = '<h2>Liste des pièces</h2><table><tr><th>Qté</th><th>Pièce</th><th>Place</th></tr><tr><td>1</td><td>Plaque (châssis) ' + (c.shape === 'circle' ? 'Ø ' + fmt(c.L) : fmt(c.L) + ' × ' + fmt(chH())) + ' mm, ép. ' + fmt(c.t) + ' mm</td><td>—</td></tr>' + inv.map(i => '<tr><td>' + i.n + '</td><td>' + i.nom + '</td><td>' + i.f + '</td></tr>').join('') + '</table>';
  s += avecNotice ? '<div class="deux"><div>' + tab + '</div><div><h2>Mode d\'emploi d\'assemblage</h2><ol>' + notice.map(t => '<li>' + t + '</li>').join('') + '</ol></div></div>' : tab;
  const el = $('printSheet'); el.className = 'fiche-a4'; el.innerHTML = s; return s;
}
$('expFiche').addEventListener('click', () => { ficheConception($('ficheNotice').checked); window.print(); });
window.addEventListener('afterprint', () => { $('printSheet').className = ''; });
$('expSTL').addEventListener('click', exportSTL);
$('coquePanel').addEventListener('click', ev => { const b = ev.target.closest('[data-coque]'); if (!b) return; const k = b.dataset.coque; if (k === 'stl') { download((S.name || 'robot') + '-coque.stl', coqueSTL(), 'model/stl'); return; } snapshot(); if (k === 'creer') S.coque = { h: 0, vue: 'voile' }; else if (k === 'auto') S.coque.h = 0; else delete S.coque; changed(); });
$('coquePanel').addEventListener('change', ev => { const d = ev.target.dataset; snapshot(); if ('coqueH' in d) { const v = Math.max(10, Math.min(200, num(ev.target.value, coque().H))); S.coque.h = v === coque().auto ? 0 : v; } else if ('coqueVue' in d) S.coque.vue = ev.target.value; changed(); });
$('expSVG').addEventListener('click', exportSVG);
$('expPrint').addEventListener('click', () => { printSheet(); window.print(); });
// enregistrer tout le projet sur l'ordinateur (fenêtre « Enregistrer sous » de Windows dans Chrome et Edge, sinon dossier Téléchargements)
async function enregistrerProjet() {
  const txt = JSON.stringify({ format: 'vauban-maquette-designer', version: 1, enregistre: new Date().toISOString(), ...S }, null, 1), nom = fileName('.json');
  if (window.showSaveFilePicker) {
    try { const h = await window.showSaveFilePicker({ suggestedName: nom, types: [{ description: 'Projet VauMaker', accept: { 'application/json': ['.json'] } }] }); const w = await h.createWritable(); await w.write(txt); await w.close(); annonce('Projet enregistré : ' + h.name); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  download(nom, txt, 'application/json'); annonce('Projet enregistré dans Téléchargements : ' + nom);
}
function annonce(t) { const el = $('checks'); if (!el) return; const li = document.createElement('li'); li.className = 'ok'; li.textContent = '💾 ' + t; el.prepend(li); }
$('save').addEventListener('click', enregistrerProjet);
// transformer le châssis actuel (gabarit, rectangle, disque) en contour modifiable
$('addTrait').addEventListener('click', () => modeTrait(!trait));
$('addAxe').addEventListener('click', () => { if (trait) modeTrait(false); if (trace) tracer(false); const v = R2(chH() / 2), d = reperes().find(t => { const a = axeDe(t); return a && a.k === 'y'; }); if (d) { sel = d.id; render(true); return; } snapshot(); const e = { id: nid('g'), g: 'trait', x: -4, y: v, w: S.chassis.L + 8, h: 0 }; (S.reperes = reperes()).push(e); sel = e.id; changed(); });
$('cotesOn').checked = cotesOn; $('cotesOn').addEventListener('change', ev => { cotesOn = ev.target.checked; try { localStorage.setItem('vm-cotes', cotesOn ? '1' : '0'); } catch (e) { /* stockage indisponible */ } render(true); });
$('selPanel').addEventListener('click', ev => { const b = ev.target.closest('[data-symfix],[data-symun],[data-symdup],[data-symc],[data-axc]'), e = findSel(); if (!b || !e) return; const d = b.dataset;
  if (d.symdup) { creerMiroir(e, axes()[+d.symdup]); return; } snapshot();
  if (d.axc) { const a = axeDe(e); e[a.k] = R2((a.k === 'x' ? S.chassis.L : chH()) / 2); } else if (d.symfix) { const a = axeDe(e); symetrie(a).paires.filter(k => !k.ok).forEach(k => placerMiroir(k.p.e, k.q.e, a)); }
  else if (d.symun) { const a = axes()[+d.symun], k = symetrie(a).paires.find(x => x.p.e === e || x.q.e === e); if (k) placerMiroir(e, k.p.e === e ? k.q.e : k.p.e, a); } else { const a = axes()[+d.symc], m = milieuDe(e); avecRoues(e, () => { e[a.k] = cent(e[a.k] + a.v - m[a.k]); }); } changed(); });
$('addLigne').addEventListener('click', () => { if (trait) modeTrait(false); if (trace) tracer(false); const d = lignes()[0]; if (d) { sel = d.id; render(true); return; } snapshot(); const r = empriseRobot(), x = roulage() === 'x', e = { id: nid('g'), g: 'ligne', ep: 19, ...(x ? { x: R2(r.x - 20), y: R2(chH() / 2), w: R2(r.w + 40), h: 0 } : { x: R2(S.chassis.L / 2), y: R2(r.y - 20), w: 0, h: R2(r.h + 40) }) }; (S.reperes = reperes()).push(e); sel = e.id; changed(); });
$('addMaxi').addEventListener('click', () => { if (trait) modeTrait(false); snapshot(); const r = empriseRobot(), w = Math.ceil((r.w + 10) / 10) * 10, h = Math.ceil((r.h + 10) / 10) * 10, e = { id: nid('g'), g: 'maxi', x: R2(r.x + (r.w - w) / 2), y: R2(r.y + (r.h - h) / 2), w, h }; (S.reperes = reperes()).push(e); sel = e.id; changed(); });
$('conger').addEventListener('click', () => { if (ptsChoisis().length > 1) { congePts(+$('congeD').value); return; } const q = ptSel(), i = cnSel() >= 0 ? cnSel() : q && q.k === 'pt' ? q.i : 'tous'; conge(i, +$('congeD').value); });
$('selPanel').addEventListener('change', ev => { const d = ev.target.dataset, e = findSel(); if ('conge' in d) { conge(d.conge === 'tous' ? 'tous' : +d.conge, Math.max(0, num(ev.target.value, 0))); return; }
  if (!d.rep || !e || !e.g) return; snapshot(); const v = Math.max(1, Math.min(800, num(ev.target.value, 100))); if (d.rep === 'ep') e.ep = Math.max(2, Math.min(100, v)); else if (d.rep === 'l') { const l = Math.hypot(e.w, e.h) || 1; e.w = R2(e.w * v / l); e.h = R2(e.h * v / l); } else { const k = d.rep === 'w' ? 'x' : 'y'; e[k] = R2(e[k] + (e[d.rep] - v) / 2); e[d.rep] = v; } changed(); });
$('selPanel').addEventListener('click', ev => { const b = ev.target.closest('[data-cg],[data-cgt],[data-repc]'), e = findSel(); if (!b) return; if (b.dataset.cg) conge(+b.dataset.cg, +b.dataset.d); else if (b.dataset.cgt) conge('tous', rayonCoin(+b.dataset.cgt) * 2); else if (e && e.g) { snapshot(); const r = empriseRobot(); e.x = R2(r.x + (r.w - e.w) / 2); e.y = R2(r.y + (r.h - e.h) / 2); changed(); } });
$('modForme').addEventListener('click', () => { if (trace) tracer(false); const c = S.chassis; snapshot(); if (c.shape !== 'libre') { c.pts = enPoints(c); c.shape = 'libre'; } sel = 'chassis'; recaler(); changed(); });
$('openBtn').addEventListener('click', () => $('openFile').click());
$('openFile').addEventListener('change', ev => { const f = ev.target.files[0]; if (!f) return; f.text().then(t => { try { load(JSON.parse(t)); annonce('Projet ouvert : ' + f.name); } catch (e) { $('checks').innerHTML = '<li class="block">⛔ Fichier illisible : ce n\'est pas un projet VauMaker.</li>'; } }); ev.target.value = ''; });
function forme(c) { // contour lu dans un fichier
  const l = c.shape === 'libre' && Array.isArray(c.pts) ? c.pts.slice(0, 200).map(p => pt(+p.x, +p.y, Math.max(0, +p.r || 0), +p.f || 0)).filter(p => isFinite(p.x) && isFinite(p.y)) : [];
  return l.length > 2 ? { shape: 'libre', pts: l } : { shape: ['rect', 'rrect', 'circle'].includes(c.shape) ? c.shape : 'rect' };
}
function load(o) {
  if (!o || !o.chassis || !Array.isArray(o.comps)) throw new Error('format');
  if (trace) tracer(false); snapshot();
  const st = { name: o.name || 'mon-robot', chassis: { ...forme(o.chassis), L: +o.chassis.L || 150, W: +o.chassis.W || 100, r: +o.chassis.r || 0, t: +o.chassis.t || 3 },
    holes: (o.holes || []).map(h => ({ id: nid('h'), x: +h.x, y: +h.y, d: +h.d || 3.2 })), slots: (o.slots || []).map(t => ({ id: nid('s'), x: +t.x, y: +t.y, w: +t.w, h: +t.h })),
    comps: o.comps.filter(c => LIB[c.type]).map(c => ({ id: nid('c'), type: c.type, x: +c.x, y: +c.y, rot: [0, 90, 180, 270].includes(c.rot) ? c.rot : 0, face: c.face === 'dessous' ? 'dessous' : 'dessus', ...(c.mir && LIB[c.type].flanc ? { mir: true } : {}), ...(c.prise && LIB[c.type].prise ? { prise: true } : {}), ...(c.ouv === false && CAPT[c.type] ? { ouv: false } : {}), ...(+c.cale > 0 ? { cale: Math.min(40, +c.cale) } : {}) })), fix: o.fix !== false, ...(Array.isArray(o.reperes) && o.reperes.length ? { reperes: o.reperes.slice(0, 100).map(e => ({ id: nid('g'), g: e.g === 'maxi' ? 'maxi' : e.g === 'ligne' ? 'ligne' : 'trait', ...(e.g === 'ligne' ? { ep: Math.max(2, Math.min(100, +e.ep || 19)) } : {}), x: +e.x || 0, y: +e.y || 0, w: +e.w || 0, h: +e.h || 0 })).filter(e => Math.hypot(e.w, e.h) >= 1) } : {}), ...(MISSIONS[o.mission] ? { mission: o.mission } : {}), ...(COQUE_ACTIVE && o.coque ? { coque: { h: Math.max(0, Math.min(200, +o.coque.h || 0)), vue: ['voile', 'pleine', 'non'].includes(o.coque.vue) ? o.coque.vue : 'voile' } } : {}) };
  setState(st, true);
}
// sauvegarde automatique dans ce navigateur
function save() { try { localStorage.setItem('vauban-maquette-designer', JSON.stringify(S)); } catch (e) { /* stockage indisponible */ } }

// ---------- démarrage ----------
buildLib(); installerFiches();
let start = null;
try { const raw = localStorage.getItem('vauban-maquette-designer'); if (raw) start = JSON.parse(raw); } catch (e) { start = null; }
S = TEMPLATES.deuxroues();
if (start) { try { load(start); undo = []; } catch (e) { setState(TEMPLATES.deuxroues(), true); } } else setState(S, true);

window.MD_TEST = { ouvertures, pieces, exportZip, surLigne, yeux, porte: () => porte, photoDe, lienDe, imageDe, COQUE, depasse, conge, congeMax, boitesCoque, zone, coque, coqueSTL, coqueTriangles, toWorld, colonne, equerreMicroswSTL: k => G.stlBinary(equerreMicrosw(k), 'equerre'), equerreSharpSTL: () => G.stlBinary(equerreSharp(), 'equerre'), conseils, lameSTL, lameH, equerreSTL: () => G.stlBinary(equerreTriangles(), 'equerre'), solides, cam, vue3, montage, casterState, redessiner, effacerPlaque, axes, symetrie, plaqueSym, creerMiroir, ptsChoisis: () => ptsChoisis().map(p => p.id), metre: () => metre, longMetre, trousLibres, ficheConception, inventaire, etapesAssemblage, enregistrerProjet, posture, pointsBas, selected: () => sel, caleSTL, state: () => S, problems, plate, exportSTL, exportSVG, printSheet, addComp, setTemplate: k => { snapshot(); setState(TEMPLATES[k](), true); }, select: id => { sel = id; render(true); }, LIB, tient, entretoise, entretoiseSTL, ptSel, trace: () => trace, choix, choisir: ids => { choisir(ids); render(true); }, aligner, cadre, reglage, bascule, centreGravite, montage, motorOf };
})();
