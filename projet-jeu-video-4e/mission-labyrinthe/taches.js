// ============================================================
// Mission Labyrinthe — tâches attendues et reconnaissance par mots-clés
// Fichier partagé par la page élève et le portail enseignant.
//
// Une tâche du binôme « couvre » un point du cahier des charges si :
//   - elle est rangée dans la bonne famille (cat), ou dans une famille de « aussi » ;
//   - son nom contient au moins un mot de CHAQUE groupe de « mots ».
// Les mots sont écrits sans accents et en minuscules ; un début de mot suffit
// (« deplac » reconnaît déplacer, déplacement, déplace…).
// Pour accepter une nouvelle formulation, ajouter un mot dans la liste.
// Un élément entre barres (/…/) est une expression plus précise qu'un simple mot.
// ============================================================
window.TACHES_ATTENDUES = [
  { id: 'ecrans', cat: 'Graphisme et sons', obligatoire: true,
    nom: 'Créer les écrans d’accueil et de règles',
    mots: [['accueil', 'regle', 'menu', /ecrans(?! (de |du |des )?(la )?(fin|victoire|defaite|gagn|perd|credit))/]],
    indice: 'Quels écrans le joueur voit-il avant de commencer à jouer ?' },
  { id: 'ecransFin', cat: 'Graphisme et sons', obligatoire: true,
    nom: 'Créer les deux écrans de fin : gagné et perdu',
    mots: [['victoire', 'defaite', 'gagn', 'perd', 'game over', /\bfin\b/, /ecrans(?! (d |de |du |des )?(la )?(accueil|regle|menu|credit))/]],
    indice: 'Que voit le joueur quand la partie est terminée ? Il y a deux cas possibles.' },
  { id: 'credits', cat: 'Graphisme et sons', aussi: ['Programmation', 'Intégration et tests'], obligatoire: true,
    nom: 'Noter les sources et réaliser la page Crédits',
    mots: [['credit', 'source', 'licence', 'libre de droit', 'libres de droit', 'auteurs']],
    indice: 'D’où viennent vos images et vos musiques ? Le cahier des charges demande de l’indiquer aux joueurs.' },
  { id: 'labyrinthe', cat: 'Graphisme et sons', obligatoire: true,
    nom: 'Dessiner et réaliser le décor du labyrinthe : murs, chemin, départ et sortie',
    mots: [['labyrinthe', 'mur', 'chemin', 'couloir', 'parcours', 'niveau']],
    indice: 'Le labyrinthe lui-même doit être dessiné : murs, chemin, départ et sortie.' },
  { id: 'personnage', cat: 'Graphisme et sons', obligatoire: true,
    nom: 'Créer le personnage et ses costumes (apparences)',
    mots: [['personnage', 'heros', 'hero', 'sprite', 'lutin', 'costume', 'avatar']],
    indice: 'Qui le joueur dirige-t-il ? Il faut le créer, avec ses différentes apparences.' },
  { id: 'interface', cat: 'Graphisme et sons', obligatoire: true,
    nom: 'Créer les boutons et les éléments graphiques de l’interface',
    mots: [['bouton', 'interface', 'titre', 'logo', 'icone']],
    indice: 'Sur quoi le joueur clique-t-il pour passer d’un écran à l’autre ?' },
  { id: 'sons', cat: 'Graphisme et sons', aussi: ['Programmation', 'Intégration et tests'], obligatoire: true,
    nom: 'Choisir et intégrer une musique et des sons adaptés à l’univers',
    mots: [['sonore', 'musique', 'musical', 'bruit', 'audio', 'chanson', /\bsons\b/, /\b(le|un|du|de) son\b/]],
    indice: 'Qu’entend le joueur pendant la partie ? L’ambiance doit aller avec votre univers.' },
  { id: 'navigation', cat: 'Programmation', obligatoire: true,
    nom: 'Programmer la navigation entre accueil, règles, jeu et écrans de fin',
    mots: [['navigation', 'ecran', 'bouton', 'accueil', 'menu', 'regle', 'passer', 'changer', 'clic']],
    indice: 'Que se passe-t-il quand le joueur clique sur « Jouer » ou sur « Règles » ?' },
  { id: 'deplacements', cat: 'Programmation', obligatoire: true,
    nom: 'Programmer les déplacements du personnage avec les quatre flèches',
    mots: [['deplac', 'fleche', 'bouger', 'avancer', 'diriger', 'mouvement', 'clavier', 'touches', 'marcher']],
    indice: 'Comment le joueur fait-il avancer le personnage ?' },
  { id: 'collisions', cat: 'Programmation', obligatoire: true,
    nom: 'Programmer les collisions pour bloquer le personnage contre les murs',
    mots: [['collision', 'mur', 'bloqu', 'obstacle', 'traverse', 'paroi']],
    indice: 'Que doit-il se passer quand le personnage arrive contre un mur ?' },
  { id: 'chrono', cat: 'Programmation', obligatoire: true,
    nom: 'Programmer le chronométrage : démarrage, affichage et arrêt',
    mots: [['chrono', 'temps', 'minuteur', 'timer', 'rebours', 'compteur', 'seconde']],
    indice: 'Comment le temps est-il mesuré et affiché pendant la partie ?' },
  { id: 'victoire', cat: 'Programmation', obligatoire: true,
    nom: 'Programmer la détection de la sortie et la condition de victoire',
    mots: [['victoire', 'gagn', 'sortie', 'arrivee']],
    indice: 'Comment le jeu sait-il que le joueur a gagné ?' },
  { id: 'defaite', cat: 'Programmation', obligatoire: true,
    nom: 'Programmer la condition de défaite lorsque le temps est écoulé',
    mots: [['defaite', 'perd', 'ecoule', 'game over']],
    indice: 'Que se passe-t-il si le temps est écoulé avant d’atteindre la sortie ?' },
  { id: 'reinit', cat: 'Programmation', obligatoire: true,
    nom: 'Programmer le redémarrage et la remise à zéro de la partie',
    mots: [['redemarr', 'rejouer', 'recommenc', 'reinitialis', 'zero', 'remettre', /(au|point de|a l) (depart|entree)/, 'nouvelle partie', 'reset']],
    indice: 'Que doit-il se passer quand le joueur clique sur « Rejouer » ?' },
  { id: 'options', cat: 'Programmation', obligatoire: false,
    nom: 'Programmer les options facultatives choisies par le binôme',
    mots: [['option', 'bonus', 'malus', /\bvies?\b/, 'score', 'niveau', 'objet', 'animation', 'animer', 'orient', 'ennemi', 'meilleur']], indice: '' },
  { id: 'assemblage', cat: 'Intégration et tests', obligatoire: true,
    nom: 'Assembler les éléments graphiques, sonores et programmés',
    mots: [['assembl', 'integr', 'regroup', 'rassembl', 'reunir', 'mettre ensemble']],
    indice: 'À un moment, tous les éléments doivent être réunis dans un même projet Scratch.' },
  { id: 'tests', cat: 'Intégration et tests', obligatoire: true,
    nom: 'Tester les fonctions obligatoires et corriger les erreurs',
    mots: [['test', 'verifi', 'essai', 'essay', 'corrig', 'debug', 'bug', 'erreur']],
    indice: 'Comment saurez-vous que chaque fonction marche comme le demande le cahier des charges ?' },
  { id: 'retourAccueil', cat: 'Intégration et tests', obligatoire: true,
    nom: 'Vérifier le retour à l’accueil et le redémarrage complet',
    mots: [['accueil', 'redemarr', 'rejouer', 'recommenc', 'reinitialis', 'nouvelle partie', 'plusieurs parties']],
    indice: 'Avez-vous prévu de vérifier que l’on peut enchaîner plusieurs parties ?' },
  { id: 'testAutreBinome', cat: 'Intégration et tests', obligatoire: false,
    nom: 'Faire tester le jeu par un autre binôme et effectuer les dernières corrections',
    mots: [['binome', 'camarade', 'autre equipe', 'joueur exterieur']], indice: '' }
];

window.normaliserTexte = function (t) {
  return String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, ' ');
};
window.tacheCouvre = function (tache, attendue) {
  if (!tache || (tache.cat !== attendue.cat && !(attendue.aussi || []).includes(tache.cat))) return false;
  const n = window.normaliserTexte(tache.name);
  return attendue.mots.every(groupe => groupe.some(m => m instanceof RegExp ? m.test(n) : n.includes(m)));
};
window.pointsNonReconnus = function (taches) {
  return window.TACHES_ATTENDUES.filter(a => a.obligatoire && !(taches || []).some(t => window.tacheCouvre(t, a)));
};
window.trouverTache = function (taches, id) {
  const a = window.TACHES_ATTENDUES.find(x => x.id === id);
  return a ? (taches || []).find(t => window.tacheCouvre(t, a)) : undefined;
};

// ---------- Planning : cinq séances en classe, puis les finitions à la maison ----------
window.COLONNES_PLANNING = [
  { nom: 'Séance 1', detail: 'pages et lancement' }, { nom: 'Séance 2', detail: 'programmation' }, { nom: 'Séance 3', detail: 'programmation' },
  { nom: 'Séance 4', detail: 'programmation' }, { nom: 'Séance 5', detail: 'programmation' }, { nom: 'Maison', detail: 'finitions' }
];
window.quandTache = function (t) {
  const maison = window.COLONNES_PLANNING.length, a = +t.session, b = a + (+t.duration || 1) - 1;
  if (!(a >= 1)) return 'à placer dans le planning';
  if (a >= maison) return 'à la maison';
  const c = Math.min(b, maison - 1);
  return (c > a ? 'séances ' + a + ' à ' + c : 'séance ' + a) + (b >= maison ? ' + maison' : '');
};

// ---------- Vérifications du jeu (partie 10 du cahier des charges), cochées par le binôme ----------
window.VERIFICATIONS = [
  { id: 'ecrans', nom: 'Écrans et navigation', attendu: 'Les six écrans s’affichent et les boutons fonctionnent.' },
  { id: 'deplacements', nom: 'Déplacements', attendu: 'Le personnage se déplace dans les quatre directions.' },
  { id: 'collisions', nom: 'Collisions', attendu: 'Les murs bloquent le personnage, sans perte de points ni de vies.' },
  { id: 'chrono', nom: 'Chronométrage', attendu: 'Le mode choisi démarre, s’arrête et se réinitialise correctement.' },
  { id: 'fin', nom: 'Victoire / défaite', attendu: 'La bonne page de fin s’affiche selon le résultat.' },
  { id: 'rejouer', nom: 'Nouvelle partie', attendu: 'Le personnage et les variables sont réinitialisés.' },
  { id: 'univers', nom: 'Univers du jeu', attendu: 'Personnages, objets, décors, couleurs et sons vont avec le thème choisi.' }
];

// ---------- Les deux élèves, repérés par leurs initiales (jamais leur nom complet) ----------
// eleves = { a: 'MD', b: 'LP' } ; sans initiales, on affiche « Élève 1 » et « Élève 2 ».
window.nomEleve = function (v, eleves) {
  if (v === 'a') return (eleves && eleves.a) || 'Élève 1';
  if (v === 'b') return (eleves && eleves.b) || 'Élève 2';
  return v === 'both' ? 'Les deux' : 'Sans responsable';
};
// « m. d » → « MD » : lettres seulement, quatre au plus
window.initiales = v => String(v || '').normalize('NFC').replace(/[^\p{L}]/gu, '').toLocaleUpperCase('fr').slice(0, 4);

// ---------- Avancement et charge de travail ----------
window.ETATS = ['À faire', 'En cours', 'Terminé'];
window.etatTache = t => window.ETATS.includes(t.status) ? t.status : 'À faire';
window.estFinie = t => window.etatTache(t) === 'Terminé';
// Par responsable : nombre de tâches, de tâches terminées et de séances occupées (une tâche sur 2 séances compte pour 2).
window.chargeDeTravail = function (taches, eleves) {
  return ['a', 'b', 'both'].map(id => {
    const nom = window.nomEleve(id, eleves);
    const l = taches.filter(t => t.owner === id);
    return { id, nom, taches: l.length, finies: l.filter(window.estFinie).length, seances: l.reduce((s, t) => s + (t.session >= 1 ? +t.duration || 1 : 0), 0) };
  });
};
window.tachesParSeance = taches => window.COLONNES_PLANNING.map((c, i) => taches.filter(t => t.session >= 1 && t.session <= i + 1 && i + 1 < +t.session + (+t.duration || 1)).length);

// ---------- Planning envoyé et planning actuel ----------
// À l'envoi, une copie du planning est gardée (planRef). Les changements suivants n'annulent rien : ils sont listés.
window.copiePlanning = taches => taches.map(t => ({ id: t.id, name: t.name, owner: t.owner, session: t.session, duration: t.duration }));
window.ecartsPlanning = function (ref, taches, eleves) {
  if (!Array.isArray(ref)) return [];
  const qui = v => window.nomEleve(v, eleves);
  const avant = new Map(ref.map(t => [String(t.id), t])), ids = new Set(taches.map(t => String(t.id))), l = [];
  taches.forEach(t => {
    const r = avant.get(String(t.id)), c = [];
    if (!r) { l.push({ nom: t.name, texte: 'tâche ajoutée, ' + window.quandTache(t) }); return; }
    if (+r.session !== +t.session || +r.duration !== +t.duration) c.push(window.quandTache(r) + ' → ' + window.quandTache(t));
    if (r.owner !== t.owner) c.push(qui(r.owner) + ' → ' + qui(t.owner));
    if (c.length) l.push({ nom: t.name, texte: c.join(' ; ') });
  });
  ref.forEach(r => { if (!ids.has(String(r.id))) l.push({ nom: r.name, texte: 'tâche supprimée' }); });
  return l;
};
