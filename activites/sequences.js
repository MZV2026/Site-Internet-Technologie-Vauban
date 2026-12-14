/* =====================================================================
   MES SÉQUENCES EN COURS — liste des séquences (5e, 4e, 3e)
   ---------------------------------------------------------------------
   Pour ajouter une séquence : copier un bloc { ... } ci-dessous, changer
   son "id" (lettres, chiffres, tirets) et ses textes, puis déposer les
   fichiers dans  activites/<niveau>/<id>/<dossier de l'activité>/
   (voir activites/LISEZMOI.md).

   Champs d'une ressource :
     titre  : texte affiché
     type   : fiche | pdf | page | quiz | logiciel | video | image | doc
     href   : lien (relatif à la page activites/, ou adresse https://…)
              laisser vide ("") tant que le fichier n'est pas déposé :
              la ressource s'affiche alors « bientôt disponible ».
   Identité graphique : couleur (principale), couleur2 (accent),
   fond (teinte claire), motif (pixels | orbite | bulles | musee | circuit)
   et icone (jeu | fusee | goutte | musee | engrenage | puce | robot).
   ===================================================================== */
window.SEQUENCES = [

/* ------------------------------- 5e ------------------------------- */
{
  id: 'eist-ariane', niveau: '5e', numero: '', discipline: 'EIST',
  titre: "Ariane : comment évolue un objet technique ?",
  problematique: "Comment et pourquoi la fusée Ariane a-t-elle évolué depuis 1979 ?",
  duree: '', modalite: '',
  notions: ["Évolution des objets techniques", "Besoin, contraintes, solutions techniques", "Frise chronologique"],
  couleur: '#1f3b73', couleur2: '#fecc00', fond: '#e9eef8', motif: 'orbite', icone: 'fusee',
  dossier: '5e/eist-ariane/',
  activites: [
    { titre: "45 ans d'évolution d'une fusée européenne", dossier: 'activite-1-evolution-ariane/',
      resume: "Comparer les versions d'Ariane et construire une frise de son évolution.",
      fiche: { titre: "Fiche d'activité", type: 'fiche', href: '' },
      ressources: [
        { titre: "L'histoire d'Ariane (page interactive)", type: 'page', href: '../5eEIST/evolution-fusee-ariane-5e.html' }
      ] }
  ]
},
{
  id: 'eist-etats-eau', niveau: '5e', numero: '', discipline: 'EIST',
  titre: "L'eau et ses changements d'état",
  problematique: "Que se passe-t-il quand on chauffe ou refroidit de l'eau ?",
  duree: '', modalite: '',
  notions: ["Changements d'état", "Température d'ébullition, de solidification", "Mesure et graphique"],
  couleur: '#0b6e99', couleur2: '#7fc6ca', fond: '#e5f2f7', motif: 'bulles', icone: 'goutte',
  dossier: '5e/eist-etats-eau/',
  activites: [
    { titre: "La température d'ébullition de l'eau pure", dossier: 'activite-1-ebullition/',
      resume: "Mesurer la température de l'eau pendant le chauffage et exploiter la courbe.",
      fiche: { titre: "Fiche d'activité (page interactive)", type: 'page', href: '../5eEIST/activite-ebullition-eau-5e.html' },
      ressources: [] }
  ]
},

/* ------------------------------- 4e ------------------------------- */
{
  id: 'mission-labyrinthe', niveau: '4e', numero: 'Projet', discipline: 'Technologie',
  titre: "Mission Labyrinthe : concevoir et programmer un jeu vidéo",
  problematique: "Comment concevoir, organiser et programmer en équipe un jeu vidéo qui respecte un cahier des charges ?",
  duree: 'environ 12 h', modalite: 'en binômes',
  notions: ["Cahier des charges, fonctions obligatoires et facultatives", "Synoptique et recensement des tâches", "Planification d'un projet", "Programmation événementielle (Scratch)", "Tests et validation"],
  couleur: '#3b1d5e', couleur2: '#ffd400', fond: '#efe9f7', motif: 'pixels', icone: 'jeu',
  dossier: '4e/mission-labyrinthe/',
  lienProjet: { titre: "Site du projet Mission Labyrinthe", href: 'https://mzv2026.github.io/Projet-jeu-video-4e/mission-labyrinthe/' },
  activites: [
    { titre: "Du cahier des charges au synoptique", dossier: 'activite-1-cahier-des-charges/',
      resume: "Lire le cahier des charges du jeu, classer les exigences et construire le synoptique des écrans.",
      fiche: { titre: "Fiche d'activité 1", type: 'fiche', href: '4e/mission-labyrinthe/activite-1-cahier-des-charges/fiche-activite-1.pdf' },
      ressources: [
        { titre: "Jeu exemple Scratch (jouer en ligne)", type: 'logiciel', href: '4e/mission-labyrinthe/activite-1-cahier-des-charges/jeu-exemple.html' },
        { titre: "Cahier des charges du jeu", type: 'pdf', href: '4e/mission-labyrinthe/activite-1-cahier-des-charges/cahier-des-charges-jeu-labyrinthe.pdf' },
        { titre: "Quiz du cahier des charges", type: 'quiz', href: 'https://mzv2026.github.io/Projet-jeu-video-4e/Quiz_CDCF_labyrinthe_4e.html' }
      ] },
    { titre: "Recenser les tâches et planifier", dossier: 'activite-2-taches-planning/',
      resume: "Lister les tâches du projet, les répartir dans le binôme et construire le planning.",
      fiche: { titre: "Fiche d'activité 2", type: 'fiche', href: '' },
      ressources: [
        { titre: "Site Mission Labyrinthe (tâches et planning)", type: 'page', href: 'https://mzv2026.github.io/Projet-jeu-video-4e/mission-labyrinthe/' }
      ] },
    { titre: "Programmer le jeu dans Scratch", dossier: 'activite-3-programmation/',
      resume: "Créer les écrans, le labyrinthe, le personnage et le chronomètre.",
      fiche: { titre: "Fiche d'activité 3", type: 'fiche', href: '' },
      ressources: [
        { titre: "Générateur de labyrinthes", type: 'logiciel', href: 'https://mzv2026.github.io/Projet-jeu-video-4e/generateur-labyrinthe/' },
        { titre: "Scratch (éditeur en ligne)", type: 'logiciel', href: 'https://scratch.mit.edu/projects/editor/' }
      ] },
    { titre: "Tester, corriger et présenter le jeu", dossier: 'activite-4-tests-validation/',
      resume: "Vérifier chaque fonction du cahier des charges, corriger et préparer la validation finale.",
      fiche: { titre: "Fiche d'activité 4", type: 'fiche', href: '' },
      ressources: [
        { titre: "Site Mission Labyrinthe (validation finale)", type: 'page', href: 'https://mzv2026.github.io/Projet-jeu-video-4e/mission-labyrinthe/' }
      ] }
  ]
},
{
  id: 'evolution-ot', niveau: '4e', numero: '', discipline: 'Technologie',
  titre: "L'évolution des objets techniques",
  problematique: "Comment les objets techniques évoluent-ils au fil du temps ?",
  duree: '', modalite: '',
  notions: ["Famille et lignée d'objets techniques", "Évolution des solutions techniques et des matériaux"],
  couleur: '#7a5230', couleur2: '#d9a441', fond: '#f6efe6', motif: 'musee', icone: 'musee',
  dossier: '4e/evolution-ot/',
  activites: [
    { titre: "Le musée des objets techniques", dossier: 'activite-1-musee/',
      resume: "Choisir un objet du musée, retrouver sa famille et sa lignée.",
      fiche: { titre: "Fiche d'activité", type: 'fiche', href: '' },
      ressources: [
        { titre: "Musée des objets techniques", type: 'page', href: '../4e/musee-objets-techniques.html' }
      ] }
  ]
},

/* ------------------------------- 3e ------------------------------- */
{
  id: 'programmer-un-robot', niveau: '3e', numero: 'Séquence 3', discipline: 'Technologie',
  titre: "Programmer un robot",
  problematique: "Comment programmer un robot pour qu'il se déplace de façon autonome ?",
  duree: '6 h', modalite: 'en binômes',
  notions: ["Chaîne d'information et chaîne d'énergie d'un robot", "Capteurs : module à ultrasons, module de suivi de ligne", "Des grandeurs physiques aux données d'un programme", "Programmation par blocs (mBlock)"],
  couleur: '#163b5c', couleur2: '#f6c200', fond: '#e8f3fc', motif: 'circuit', icone: 'robot',
  dossier: '3e/programmer-un-robot/',
  activites: [
    { titre: "Découvrir le robot mBot", dossier: 'activite-1-decouvrir-mbot/',
      resume: "Tester les modes du robot, comprendre comment il détecte les obstacles et suit une ligne, puis construire sa chaîne fonctionnelle.",
      fiche: { titre: "Fiche d'activité 1", type: 'fiche', href: '3e/programmer-un-robot/activite-1-decouvrir-mbot/fiche-activite-1.pdf' },
      ressources: [
        { titre: "Vidéo de présentation", type: 'video', href: 'https://www.youtube.com/watch?v=M_JHzd2nApQ' },
        { titre: "Extrait de la notice du mBot", type: 'pdf', href: 'https://www.pearltrees.com/s/file/preview/178188955/Extrait%20notice.pdf?pearlId=245138889' },
        { titre: "Application : les éléments, les capteurs et la chaîne fonctionnelle du mBot", type: 'page', href: '3e/programmer-un-robot/activite-1-decouvrir-mbot/decouvrir-robot-mbot.html' }
      ] },
    { titre: "Suivre une ligne", dossier: 'activite-2-suivi-de-ligne/',
      resume: "TP : exploiter les valeurs du module de suivi de ligne et programmer le robot pour qu'il suive une ligne noire.",
      fiche: { titre: "Fiche d'activité 2", type: 'fiche', href: '' },
      ressources: [] },
    { titre: "Mesurer une distance", dossier: 'activite-3-mesure-de-distance/',
      resume: "TP : exploiter la distance mesurée par le module à ultrasons et programmer le robot pour qu'il évite les obstacles.",
      fiche: { titre: "Fiche d'activité 3", type: 'fiche', href: '' },
      ressources: [] }
  ]
}
];
