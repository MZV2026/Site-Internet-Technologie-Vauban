// ============================================================
// Mission Labyrinthe — tâches attendues et reconnaissance par mots-clés
// Fichier partagé par la page élève et le portail enseignant.
//
// Une tâche du binôme « couvre » un point du cahier des charges si :
//   - elle est rangée dans la bonne famille (cat) ;
//   - son nom contient au moins un mot de CHAQUE groupe de « mots ».
// Les mots sont écrits sans accents et en minuscules ; un début de mot suffit
// (« deplac » reconnaît déplacer, déplacement, déplace…).
// Pour accepter une nouvelle formulation, ajouter un mot dans la liste.
// ============================================================
window.TACHES_ATTENDUES = [
  { id: 'ecrans', cat: 'Graphisme et sons', obligatoire: true,
    nom: 'Créer les décors et les six écrans du jeu',
    mots: [['ecran', 'accueil', 'regle', 'credit', 'victoire', 'defaite', 'gagne', 'perdu', 'menu']],
    indice: 'Quels écrans le joueur verra-t-il en dehors du labyrinthe ? Le cahier des charges en impose six.' },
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
  { id: 'sons', cat: 'Graphisme et sons', obligatoire: false,
    nom: 'Choisir et intégrer les musiques et effets sonores',
    mots: [['sons', 'sonore', 'musique', 'bruitage', 'audio']], indice: '' },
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
    mots: [['redemarr', 'rejouer', 'recommenc', 'reinitialis', 'zero', 'remettre', 'nouvelle partie', 'reset']],
    indice: 'Que doit-il se passer quand le joueur clique sur « Rejouer » ?' },
  { id: 'options', cat: 'Programmation', obligatoire: false,
    nom: 'Programmer les options facultatives choisies par le binôme',
    mots: [['option', 'bonus', 'malus', 'vie', 'score', 'niveau', 'objet']], indice: '' },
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
  if (!tache || tache.cat !== attendue.cat) return false;
  const n = window.normaliserTexte(tache.name);
  return attendue.mots.every(groupe => groupe.some(m => n.includes(m)));
};
window.pointsNonReconnus = function (taches) {
  return window.TACHES_ATTENDUES.filter(a => a.obligatoire && !(taches || []).some(t => window.tacheCouvre(t, a)));
};
window.trouverTache = function (taches, id) {
  const a = window.TACHES_ATTENDUES.find(x => x.id === id);
  return a ? (taches || []).find(t => window.tacheCouvre(t, a)) : undefined;
};
