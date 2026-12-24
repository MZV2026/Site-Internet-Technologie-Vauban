// Reconnaissance des tâches écrites par les élèves : node tests/test-taches.js (depuis mission-labyrinthe/)
const assert = require('assert'); global.window = globalThis; require('../taches.js');
const G = 'Graphisme et sons', P = 'Programmation', I = 'Intégration et tests', r = (n, c) => TACHES_ATTENDUES.filter(a => tacheCouvre({ name: n, cat: c }, a)).map(a => a.id).join();
[['Créer l’écran d’accueil', G, 'ecrans'], ['Dessiner les écrans', G, 'ecrans,ecransFin'], ['Dessiner les six écrans du jeu', G, 'ecrans,ecransFin'], ['Créer les écrans de fin', G, 'ecransFin'], ['Dessiner les écrans de victoire et de défaite', G, 'ecransFin'], ['Créer les écrans d’accueil et de règles', G, 'ecrans'],
 ['Faire la page crédits', G, 'credits'], ['Noter les sources des images', G, 'credits'], ['Noter les sources', I, 'credits'], ['Choisir la musique', G, 'sons'], ['Mettre la musique dans le jeu', P, 'sons'], ['Trouver un son de victoire', G, 'ecransFin,sons'], ['Dessiner la maison du héros', G, 'personnage'],
 ['Mettre le personnage au départ', P, 'reinit'], ['Programmer l’animation du personnage', P, 'options'], ['Faire bouger le héros', P, 'deplacements'], ['Tester les collisions', I, 'tests']]
  .forEach(([n, c, v]) => assert.equal(r(n, c), v, n + ' → ' + r(n, c)));
assert.equal(TACHES_ATTENDUES.filter(a => a.obligatoire).length, 17);
[[0, 1, 'à placer dans le planning'], [2, 1, 'séance 2'], [2, 3, 'séances 2 à 4'], [5, 2, 'séance 5 + maison'], [4, 3, 'séances 4 à 5 + maison'], [6, 1, 'à la maison']].forEach(([a, b, v]) => assert.equal(quandTache({ session: a, duration: b }), v));
{ const t = [{ owner: 'a', session: 1, duration: 3 }, { owner: 'both', session: 3, duration: 1, status: 'Terminé' }, { owner: 'a', session: 0, duration: 1 }];
  assert.deepEqual(tachesParSeance(t), [1, 1, 2, 0, 0, 0]); assert.deepEqual(chargeDeTravail(t).map(c => [c.taches, c.finies, c.seances]), [[2, 0, 3], [0, 0, 0], [1, 1, 1]]); }
{ const r = copiePlanning([{ id: 1, name: 'A', owner: 'a', session: 2, duration: 1 }, { id: 2, name: 'B', owner: 'b', session: 1, duration: 1 }, { id: 3, name: 'C', owner: 'a', session: 1, duration: 1 }]);
  assert.deepEqual(ecartsPlanning(r, [{ id: 3, name: 'C corrigé', owner: 'a', session: 1, duration: 1 }, { id: 1, name: 'A', owner: 'both', session: 4, duration: 2 }, { id: 9, name: 'N', owner: '', session: 0, duration: 1 }]).map(e => e.nom + ' : ' + e.texte),
    ['A : séance 2 → séances 4 à 5 ; Élève 1 → Les deux', 'N : tâche ajoutée, à placer dans le planning', 'B : tâche supprimée']); assert.deepEqual(ecartsPlanning(undefined, []), []); }
assert.deepEqual(['m. d', 'é-l', 'Jean-Paul Martin', '12'].map(initiales), ['MD', 'ÉL', 'JEAN', '']); assert.equal(nomEleve('a', { a: 'MD' }), 'MD'); assert.equal(nomEleve('b', { a: 'MD' }), 'Élève 2');
console.log('tâches : OK');
