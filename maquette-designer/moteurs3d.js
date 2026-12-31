// VAUBAN · VauMaker — moteurs en 3D, modélisés par nous d'après les photos de l'enseignant et les cotes de l'outil (31/12/2026)
// repère d'un moteur : [x, h, y] ; x en travers, h en hauteur (positif : on s'éloigne de la plaque), y le long de l'axe ; y = 0 : façade du réducteur, l'axe est du côté négatif
(function (global) {
  'use strict';
  const { prisme, tour, cercle } = global.VM_ROUES.outils;
  const ACIER = [226, 229, 232], NICKEL = [214, 211, 204], ZINC = [186, 193, 194], LAITON = [226, 178, 74], CUIVRE = [206, 134, 92], ENGR = [92, 96, 102], NOIR = [44, 46, 50], CREME = [262, 250, 216], CARTE = [116, 88, 98];
  const boite = (x0, x1, h0, h1, y0, y1, c) => prisme([[x0, h0], [x1, h0], [x1, h1], [x0, h1]], [], y0, y1, c);
  const rogne = (r, x, h, n) => cercle(r, n || 72).map(p => [Math.max(-x, Math.min(x, p[0])), Math.max(-h, Math.min(h, p[1]))]).filter((p, i, l) => { const q = l[(i + 1) % l.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6; }); // cercle coupé par des méplats
  const aligne = l => l.filter((p, i) => { const a = l[(i + l.length - 1) % l.length], b = l[(i + 1) % l.length]; return Math.abs((p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0])) > 1e-9; }); // sans les points inutiles des méplats
  const corps = (x, h, k) => aligne(rogne(7.75, x, h)).map(p => [p[0] * (k || 1), p[1] * (k || 1)]);
  const axe = () => prisme(aligne(rogne(1.5, 9, 9, 40).map(p => [p[0], Math.min(1, p[1])])), [], -10, 0.5, ACIER); // axe de 3 mm à méplat
  const pignon = (r, n, cx, cy, y0, y1, c) => prisme(Array.from({ length: n * 4 }, (_, i) => { const a = i * Math.PI / (n * 2), q = i % 4 < 2 ? r : r - Math.min(0.55, r * 0.22); return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; }), [], y0, y1, c || ENGR);
  const platine = () => [[-6.5, -3.6], [-5.1, -5], [5.1, -5], [6.5, -3.6], [6.5, 3.6], [5.1, 5], [-5.1, 5], [-6.5, 3.6]];
  const flanc = (l, h0, h1) => { const q = prisme(l, [], h0, h1, CREME); return { t: q.t.map(f => f.map(p => [p[0], p[2], p[1]])), c: CREME }; }; // contour [x, y] épaissi en hauteur
  const MODELES = {
    fit0564: () => [ // réducteur ouvert : trois plaques de cuivre, entretoises en laiton, engrenages apparents ; corps à plat
      axe(), prisme(platine(), [], 0, 0.9, CUIVRE), prisme(platine(), [], 5, 5.8, CUIVRE), prisme(platine(), [], 9.5, 11, CUIVRE),
      ...[[-5.1, -3.6], [5.1, -3.6], [-5.1, 3.6]].map(p => prisme(cercle(1.25, 16, p), [], 0.9, 9.5, LAITON)),
      pignon(3.9, 26, 0, 0, 1.3, 4.4), pignon(1.35, 9, 4.3, 2.7, 1.1, 5, ACIER), pignon(2.4, 18, 4.1, 2.5, 6.1, 7.4), pignon(3.3, 24, -0.4, 0.4, 7.7, 9.1),
      prisme(corps(9, 6, 0.95), [], 11, 11.5, ZINC), prisme(corps(9, 6), [], 11.5, 37.7, ZINC), boite(-7.8, -7.6, -1.6, 1.6, 12.8, 14, NOIR), boite(7.6, 7.8, -1.6, 1.6, 12.8, 14, NOIR),
      tour([[0, 37.6], [2.7, 37.6], [2.5, 39.5], [0, 39.5]], ZINC, 32), boite(-6.1, -5.6, -1.2, 1.2, 37.7, 40.6, LAITON), boite(5.6, 6.1, -1.2, 1.2, 37.7, 40.6, LAITON)],
    g16: () => [ // réducteur rond nickelé à façade en laiton ; corps tenu sur la tranche, comme dans le support ; carte et prise au bout
      axe(), tour([[0, -1.2], [1.95, -1.2], [1.95, 0.1], [0, 0.1]], LAITON, 32), tour([[0, 0], [7.5, 0], [7.75, 0.25], [7.75, 1], [0, 1]], LAITON, 60), tour([[0, 1], [7.65, 1], [7.75, 1.2], [7.75, 10.9], [7.6, 11], [0, 11]], NICKEL, 60),
      prisme(corps(6, 9, 0.95), [], 11, 11.5, ZINC), prisme(corps(6, 9), [], 11.5, 27.6, ZINC), prisme(corps(6, 9, 0.985), [], 27.6, 29.6, NOIR), boite(-6.05, -5.8, -4.2, -3, 26, 27.7, NOIR), boite(-6.05, -5.8, 3, 4.2, 26, 27.7, NOIR), boite(5.8, 6.05, -4.2, -3, 26, 27.7, NOIR), boite(5.8, 6.05, 3, 4.2, 26, 27.7, NOIR),
      boite(-0.9, 0.9, -5.6, -5.2, 29.6, 32, LAITON), boite(-0.9, 0.9, 5.2, 5.6, 29.6, 32, LAITON)], // cosses à souder : position estimée
    prise: () => [ // carte vendue à part, soudée par l'enseignant
      boite(-3, 3, -5, 5, 29.5, 30.3, NOIR), prisme([[-5.4, -5.6], [4.5, -6.6], [12.6, -5.4], [12.6, 5.4], [4.5, 6.6], [-5.4, 5.6]], [], 30.2, 31.8, CARTE), // cotes relevées sur la photo avec la règle (1er janvier 2027)
      flanc([[4.5, 31.8], [12, 31.8], [12, 38], [6.2, 38], [4.5, 36.1]], -4.4, -3.6), flanc([[4.5, 31.8], [12, 31.8], [12, 38], [6.2, 38], [4.5, 36.1]], 3.6, 4.4), flanc([[4.5, 31.8], [12, 31.8], [12, 32.6], [6.5, 32.6], [6.5, 37.2], [12, 37.2], [12, 38], [6.2, 38], [4.5, 36.1]], -3.7, 3.7), // prise ouverte sur le côté
      boite(6.4, 11, -1.3, -0.7, 34.6, 35.2, LAITON), boite(6.4, 11, 0.7, 1.3, 34.6, 35.2, LAITON)]
  };
  // supports imprimés, d'après leurs fichiers STL : [x, h, y], h compté depuis la face posée sur la plaque
  const BLEU = [66, 146, 214], couche = (l, trous, h0, h1) => { const q = prisme(l, trous, h0, h1, BLEU); return { t: q.t.map(f => f.map(p => [p[0], p[2], p[1]])), c: BLEU }; };
  const miroir = l => l.concat(l.slice().reverse().map(p => [-p[0], p[1]])), pont = (ext, int, y0, y1) => prisme(miroir(ext).concat(miroir(int).reverse()), [], y0, y1, BLEU);
  const patte = (s, x, y) => couche([[s * 7.9, y - 4.1], ...Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 12; return [s * (x + 4.4 * Math.cos(a)), y + 4.1 * Math.sin(a)]; }), [s * 7.9, y + 4.1]], [cercle(1.6, 20, [s * x, y])], 0, 4.5);
  const pattes = ys => ys.flatMap(y => [patte(-1, 13.5, y), patte(1, 13.5, y)]);
  const facade = (ext, h) => prisme(miroir(ext), [cercle(2.3, 24, [0, h])], 0, 2, BLEU);
  const EF = [[10, 0], [10, 10.1], [6.1, 14]], IF = [[7.9, 0], [7.9, 9.3], [5.2, 12]], EG = [[10, 0], [10, 11.8], [4.3, 17.5]], EA = [[10.4, 0], [10.4, 11.8], [7.7, 14.5]];
  const rond = Array.from({ length: 7 }, (_, i) => { const a = i / 6 * Math.asin(5.7 / 7.9); return [7.9 * Math.cos(a), 6 + 7.9 * Math.sin(a)]; });
  const ARRIERE = () => [pont(EA, [[7.9, 0], ...rond], 0, 15), ...[-1, 1].map(s => couche([[s * 7.9, 0], [s * 16.4, 0], [s * 18.4, 2], [s * 18.4, 13], [s * 16.4, 15], [s * 7.9, 15]], [cercle(1.6, 20, [s * 14.5, 4]), cercle(1.6, 20, [s * 14.5, 11])], 0, 4.5))];
  const SUPPORTS = {
    supfit: () => [facade(EF, 6), pont(EF, IF, 2, 14), pont(EF, IF, 40, 42.2), ...[-1, 1].map(s => prisme([[s * 10, 0], [s * 10, 10.1], [s * 6.1, 14], [s * 3.5, 14], [s * 3.5, 12], [s * 5.2, 12], [s * 7.9, 9.3], [s * 7.9, 0]], [], 14, 40, BLEU)), ...pattes([8, 34])],
    supg16: () => [facade(EG, 7.75), pont(EG, [[7.9, 0], [7.9, 11.2], [3.4, 15.5]], 2, 13.2), pont(EG, [[6.2, 0], [6.2, 12.8], [3.4, 15.5]], 13.2, 26), ...pattes([5.5, 20.5])],
    supfitar: ARRIERE, supg16ar: ARRIERE
  };
  const POUR = { fit0564: ['fit0564', 0], g16: ['g16', 0], supfit: ['fit0564', 2], supg16: ['g16', 2], supfitar: ['fit0564', -13.5], supg16ar: ['g16', -13.5, true] }; // composant : moteur, décalage le long de l'axe, moteur couché sur son méplat
  const pret = {}; global.VM_MOTEURS = { a: k => Object.hasOwn(POUR, k), y: k => POUR[k][1], de: (k, prise) => { const cle = k + (prise && POUR[k][0] === 'g16' ? '*' : ''); return pret[cle] || (pret[cle] = MODELES[POUR[k][0]]().concat(cle === k ? [] : MODELES.prise()).map(s => (POUR[k][2] ? { t: s.t.map(f => f.map(p => [-p[1], p[0], p[2]])), c: s.c } : s))); }, support: k => (!SUPPORTS[k] ? [] : pret[k + '+'] || (pret[k + '+'] = SUPPORTS[k]())) };
})(window);
