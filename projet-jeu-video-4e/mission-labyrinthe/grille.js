// ============================================================
// Mission Labyrinthe — grille de la validation finale
// Ce fichier est partagé par la page élève et le portail enseignant.
// Pour modifier le barème, changer uniquement les valeurs ci-dessous.
// La somme des points des fonctions obligatoires doit faire 20.
// ============================================================
window.GRILLE_FINALE = {
  obligatoires: [
    { id: 'ecrans',       pts: 3, label: 'Écrans et navigation : les six écrans s’affichent et les boutons fonctionnent' },
    { id: 'deplacements', pts: 2, label: 'Déplacements : le personnage se déplace dans les quatre directions' },
    { id: 'collisions',   pts: 3, label: 'Collisions : les murs bloquent le personnage, sans perte de points ni de vies' },
    { id: 'chrono',       pts: 3, label: 'Chronométrage : visible, il démarre, s’arrête et se réinitialise' },
    { id: 'fin',          pts: 3, label: 'Victoire / défaite : la bonne page de fin s’affiche selon le résultat' },
    { id: 'rejouer',      pts: 2, label: 'Nouvelle partie : le personnage et les variables sont réinitialisés' },
    { id: 'univers',      pts: 2, label: 'Univers : personnages, décors, couleurs et sons cohérents avec le thème' },
    { id: 'credits',      pts: 2, label: 'Crédits : les sources des images, sons et musiques sont indiquées' }
  ],
  niveaux: {
    reussi:  { label: 'Réussi',  coef: 1 },
    partiel: { label: 'Partiel', coef: 0.5 },
    absent:  { label: 'Absent',  coef: 0 }
  },
  // Améliorations facultatives (partie 08 du cahier des charges) : bonus
  options: ['Vies supplémentaires', 'Score et objets à récupérer', 'Bonus et malus', 'Personnages secondaires',
            'Plusieurs niveaux', 'Difficulté progressive', 'Animations', 'Effets sonores supplémentaires',
            'Classement des meilleurs temps', 'Autre idée originale'],
  bonusParOption: 0.5,   // points par amélioration qui fonctionne
  bonusMax: 2,           // bonus maximal
  noteMax: 20            // la note finale ne dépasse jamais 20
};

window.calculerNote = function (details) {
  const g = window.GRILLE_FINALE, crit = (details && details.criteres) || {};
  let base = 0;
  g.obligatoires.forEach(c => { const n = g.niveaux[crit[c.id]]; if (n) base += c.pts * n.coef; });
  const nbOptions = ((details && details.options) || []).filter(o => g.options.includes(o)).length;
  const bonus = Math.min(g.bonusMax, nbOptions * g.bonusParOption);
  const arrondi = v => Math.round(v * 2) / 2;
  return { base: arrondi(base), bonus: arrondi(bonus), note: arrondi(Math.min(g.noteMax, base + bonus)) };
};

// Affichage en lecture seule de la grille remplie (page élève et portail enseignant)
window.grilleEnLecture = function (details, esc) {
  const g = window.GRILLE_FINALE, crit = (details && details.criteres) || {}, r = window.calculerNote(details);
  const fmt = v => String(v).replace('.', ',');
  const lignes = g.obligatoires.map(c => {
    const n = g.niveaux[crit[c.id]], pts = n ? c.pts * n.coef : 0;
    return '<tr><td>' + esc(c.label) + '</td><td>' + (n ? n.label : '—') + '</td><td style="text-align:right">' + fmt(pts) + ' / ' + c.pts + '</td></tr>';
  }).join('');
  const opts = ((details && details.options) || []).filter(o => g.options.includes(o));
  return '<table class="grille"><tr><th>Fonction obligatoire</th><th>Résultat</th><th style="text-align:right">Points</th></tr>' + lignes +
    '<tr><td colspan="2"><strong>Améliorations facultatives</strong> : ' + (opts.length ? opts.map(esc).join(', ') : 'aucune') + '</td><td style="text-align:right">+ ' + fmt(r.bonus) + '</td></tr>' +
    '<tr><td colspan="2"><strong>Note finale</strong></td><td style="text-align:right"><strong>' + fmt(r.note) + ' / ' + g.noteMax + '</strong></td></tr></table>';
};
