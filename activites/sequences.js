/* =====================================================================
   MES SÉQUENCES EN COURS — liste des séquences (5e, 4e, 3e)
   ---------------------------------------------------------------------
   Pour ajouter une séquence : copier un bloc { ... } ci-dessous, changer
   son "id" (lettres, chiffres, tirets) et ses textes, puis déposer les
   fichiers dans  activites/<niveau>/<id>/<dossier de l'activité>/
   (voir activites/LISEZMOI.md).

   Champ facultatif d'une séquence :
     disponible : false  → carte grisée « Bientôt disponible », page non consultable.
                  Supprimer la ligne pour ouvrir la séquence.

     synthese   : { titre, type, href, resume } → bloc « Ce qu'il faut retenir » sous les activités,
                  grisé « bientôt disponible » tant que href est vide.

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
  id: 'mission-labyrinthe', niveau: '4e', numero: 'Projet · partie 1', discipline: 'Technologie',
  titre: "Mission Labyrinthe 1 : du cahier des charges à l'univers graphique du jeu",
  problematique: "Comment passer d'un cahier des charges à un jeu organisé, planifié et dessiné, prêt à être programmé ?",
  duree: 'environ 6 h', modalite: 'en binômes',
  notions: ["Cahier des charges, fonctions obligatoires et facultatives", "Synoptique des écrans", "Recensement des tâches et planification", "Réalisation graphique : écrans, labyrinthe, personnages", "Droits d'utilisation des images et des sons"],
  couleur: '#3b1d5e', couleur2: '#ffd400', fond: '#efe9f7', motif: 'pixels', icone: 'jeu',
  dossier: '4e/mission-labyrinthe/',
  lienProjet: { titre: "Site du projet Mission Labyrinthe", href: '../projet-jeu-video-4e/mission-labyrinthe/' },
  // synthèse grisée tant que href est vide ; pour l'ouvrir : déposer le PDF puis mettre
  // href: '4e/mission-labyrinthe/synthese-mission-labyrinthe-1.pdf'
  synthese: { titre: "Synthèse de cours (PDF, 2 pages)", type: 'pdf', href: '', resume: "Distribuée en fin de séquence." },
  activites: [
    { titre: "Du cahier des charges au synoptique", dossier: 'activite-1-cahier-des-charges/',
      resume: "Jouer au jeu exemple, lire le cahier des charges, classer les exigences et construire le synoptique des écrans.",
      fiche: { titre: "Fiche d'activité 1", type: 'fiche', href: '4e/mission-labyrinthe/activite-1-cahier-des-charges/fiche-activite-1.pdf' },
      ressources: [
        { titre: "Jeu exemple Scratch (jouer en ligne)", type: 'logiciel', href: '4e/mission-labyrinthe/activite-1-cahier-des-charges/jeu-exemple.html' },
        { titre: "Le cahier des charges en une image", type: 'image', href: '4e/mission-labyrinthe/activite-1-cahier-des-charges/cahier-des-charges-en-une-image.jpg' },
        { titre: "Cahier des charges détaillé", type: 'pdf', href: '4e/mission-labyrinthe/activite-1-cahier-des-charges/cahier-des-charges-jeu-labyrinthe.pdf' },
        { titre: "Quiz du cahier des charges", type: 'quiz', href: '../projet-jeu-video-4e/Quiz_CDCF_labyrinthe_4e.html' }
      ] },
    { titre: "Recenser les tâches et planifier", dossier: 'activite-2-taches-planning/',
      resume: "Lister les tâches du projet, les répartir dans le binôme et construire le planning.",
      fiche: { titre: "Fiche d'activité 2", type: 'fiche', href: '4e/mission-labyrinthe/activite-2-taches-planning/fiche-activite-2.pdf' },
      ressources: [
        { titre: "Site Mission Labyrinthe (tâches et planning)", type: 'page', href: '../projet-jeu-video-4e/mission-labyrinthe/' }
      ] },
    { titre: "Réaliser l'univers graphique du jeu", dossier: 'activite-3-realisation-graphique/',
      resume: "Créer les écrans du jeu et le labyrinthe, puis insérer les personnages et les éléments graphiques dans Scratch.",
      fiche: { titre: "Fiche d'activité 3", type: 'fiche', href: '4e/mission-labyrinthe/activite-3-realisation-graphique/fiche-activite-3.pdf' },
      ressources: [
        { titre: "Générateur de fonds", type: 'logiciel', href: '../projet-jeu-video-4e/generateur-fonds/' },
        { titre: "Générateur de labyrinthes", type: 'logiciel', href: '../projet-jeu-video-4e/generateur-labyrinthe/' },
        { titre: "Générateur de boutons", type: 'logiciel', href: '../projet-jeu-video-4e/generateur-boutons/' },
        { titre: "Générateur de personnages et de décors", type: 'logiciel', href: '../projet-jeu-video-4e/generateur-personnages/' },
        { titre: "Banque de sons et musiques", type: 'logiciel', href: '../projet-jeu-video-4e/banque-de-sons/' },
        { titre: "Scratch (éditeur en ligne)", type: 'logiciel', href: 'https://scratch.mit.edu/projects/editor/' }
      ] }
  ]
},
{
  id: 'mission-labyrinthe-joystick', niveau: '4e', numero: 'Projet · partie 2', discipline: 'Technologie',
  titre: "Mission Labyrinthe 2 : programmer le jeu et le piloter avec un joystick",
  problematique: "Comment programmer notre jeu, puis le piloter avec un vrai joystick relié à une carte Arduino ?",
  duree: 'environ 9 h', modalite: 'en binômes',
  notions: ["Programmation événementielle (Scratch) : événements, conditions, variables", "Simulation, tests et validation", "Carte Arduino et joystick (capteur)", "Chaîne d'information : acquérir, traiter, communiquer"],
  couleur: '#123a5c', couleur2: '#ff9f1c', fond: '#e8f0f8', motif: 'circuit', icone: 'jeu',
  dossier: '4e/mission-labyrinthe-joystick/',
  lienProjet: { titre: "Site du projet Mission Labyrinthe", href: '../projet-jeu-video-4e/mission-labyrinthe/' },
  activites: [
    { titre: "Programmer et tester le jeu dans Scratch", dossier: 'activite-1-programmation-scratch/',
      resume: "Programmer la navigation, les déplacements, les collisions et le chronomètre, puis tester le jeu en simulation.",
      fiche: { titre: "Fiche d'activité 1", type: 'fiche', href: '' },
      ressources: [
        { titre: "Scratch (éditeur en ligne)", type: 'logiciel', href: 'https://scratch.mit.edu/projects/editor/' },
        { titre: "Site Mission Labyrinthe (suivi et validation)", type: 'page', href: '../projet-jeu-video-4e/mission-labyrinthe/' }
      ] },
    { titre: "Diriger le personnage avec un joystick", dossier: 'activite-2-joystick-arduino/',
      resume: "Câbler virtuellement la manette (joystick, bouton poussoir, Arduino et shield Grove) dans VAUBLOCKS, puis l'utiliser pour diriger le personnage du jeu.",
      fiche: { titre: "Fiche d'activité 2", type: 'fiche', href: '' },
      ressources: [
        { titre: "VAUBLOCKS (maquette « Manette joystick »)", type: 'logiciel', href: '../vaublocks/' }
      ] },
    { titre: "La chaîne d'information du système", dossier: 'activite-3-chaine-information/',
      resume: "Identifier comment l'information circule du joystick jusqu'à l'écran : acquérir, traiter, communiquer.",
      fiche: { titre: "Fiche d'activité 3", type: 'fiche', href: '' },
      ressources: [
        { titre: "VAUBLOCKS (câblage virtuel de la manette)", type: 'logiciel', href: '../vaublocks/' }
      ] },
    { titre: "La galerie : présenter son jeu et voter", dossier: 'activite-4-galerie/',
      resume: "Déposer son jeu dans la galerie, essayer les jeux des autres binômes et voter pour son préféré.",
      fiche: { titre: "Fiche d'activité 4", type: 'fiche', href: '' },
      ressources: [
        { titre: "Galerie Mission Labyrinthe (jouer et voter)", type: 'page', href: '../galerie/' },
        { titre: "Site Mission Labyrinthe (déposer son jeu)", type: 'page', href: '../projet-jeu-video-4e/mission-labyrinthe/' }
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
      fiche: { titre: "Fiche d'activité", type: 'fiche', href: '4e/evolution-ot/activite-1-musee/fiche-activite-1.pdf', disponible: false },
      ressources: [
        { titre: "Fiche ressource : famille et lignée (l'éclairage)", type: 'pdf', href: '4e/evolution-ot/activite-1-musee/fiche-ressource-famille-lignee.pdf', disponible: false },
        { titre: "Musée des objets techniques", type: 'page', href: '../4e/musee-objets-techniques.html' }
      ] }
  ]
},
{
  // Grisée : la fiche élève est déposée, pas le corrigé (dépôt public). Pour l'activer : supprimer la ligne « disponible ».
  id: 'comprendre-ia', niveau: '4e', numero: '', discipline: 'Technologie',
  disponible: false,
  titre: "L'intelligence artificielle : comment une machine apprend-elle ?",
  problematique: "Comment une machine peut-elle apprendre à reconnaître un objet, et peut-on toujours lui faire confiance ?",
  duree: 'environ 2 h', modalite: 'en binômes',
  notions: ["Programme classique et intelligence artificielle", "Données, entraînement, modèle, taux de confiance", "Grands types d'apprentissage des IA", "Biais et esprit critique"],
  couleur: '#0f5a52', couleur2: '#ffb84d', fond: '#e6f3f1', motif: 'circuit', icone: 'puce',
  dossier: '4e/comprendre-ia/',
  activites: [
    { titre: "Comment une machine apprend-elle ?", dossier: 'activite-1-apprentissage/',
      resume: "Jouer le rôle de la machine, entraîner une IA à reconnaître des canettes et des bouteilles, puis chercher ses erreurs.",
      fiche: { titre: "Fiche d'activité", type: 'fiche', href: '4e/comprendre-ia/activite-1-apprentissage/fiche-activite-1.pdf' },
      ressources: [
        { titre: "Vittascience IA : reconnaissance d'images", type: 'logiciel', href: 'https://fr.vittascience.com/ia/' }
      ] }
  ]
},

/* ------------------------------- 3e ------------------------------- */
{
  id: 'programmer-un-robot', niveau: '3e', numero: 'Séquence 3', discipline: 'Technologie',
  titre: "Programmer un robot",
  problematique: "Comment programmer un robot pour qu'il se déplace de façon autonome ?",
  duree: '6 h', modalite: 'en binômes',
  notions: ["Chaîne d'information et chaîne d'énergie d'un robot", "Capteurs : module à ultrasons, module de suivi de ligne", "Des grandeurs physiques aux données d'un programme", "Programmation par blocs (mBlock)", "Intelligence artificielle : apprentissage et reconnaissance d'images"],
  couleur: '#163b5c', couleur2: '#f6c200', fond: '#e8f3fc', motif: 'circuit', icone: 'robot',
  dossier: '3e/programmer-un-robot/',
  activites: [
    { titre: "Découvrir le robot mBot", dossier: 'activite-1-decouvrir-mbot/',
      resume: "Tester les modes du robot, comprendre comment il détecte les obstacles et suit une ligne, puis construire sa chaîne fonctionnelle.",
      fiche: { titre: "Fiche d'activité 1", type: 'fiche', href: '3e/programmer-un-robot/activite-1-decouvrir-mbot/fiche-activite-1.pdf' },
      ressources: [
        { titre: "Vidéo : des robots qui suivent un circuit magnétique (Kivnon, 2 min 31)", type: 'video', href: 'https://www.youtube.com/watch?v=iOAJ6QBdaRs' },
        { titre: "Vidéo : l'entrepôt robotisé d'Amazon en France (BFM Tech, 3 min 10)", type: 'video', href: 'https://www.youtube.com/watch?v=1J2n90dPz4c' },
        { titre: "Extrait de la notice du mBot", type: 'pdf', href: 'https://www.pearltrees.com/s/file/preview/178188955/Extrait%20notice.pdf?pearlId=245138889' },
        { titre: "Application : les éléments, les capteurs et la chaîne fonctionnelle du mBot", type: 'page', href: '3e/programmer-un-robot/activite-1-decouvrir-mbot/decouvrir-robot-mbot.html' }
      ] },
    { titre: "Le mBot en SysML", dossier: 'maison-sysml/', etiquette: 'Travail à la maison', puce: '⌂',
      resume: "Compléter le diagramme des cas d'utilisation et le diagramme des blocs internes du robot, puis les relier à la chaîne fonctionnelle.",
      fiche: { titre: "Fiche du travail à la maison", type: 'fiche', href: '3e/programmer-un-robot/maison-sysml/fiche-sysml.pdf', disponible: false },
      ressources: [
        { titre: "Application : compléter les diagrammes SysML", type: 'page', href: '3e/programmer-un-robot/maison-sysml/mbot-sysml.html', disponible: false }
      ] },
    { titre: "Suivre une ligne", dossier: 'activite-2-suivi-de-ligne/',
      resume: "TP : exploiter les valeurs du module de suivi de ligne et programmer le robot pour qu'il suive une ligne noire.",
      fiche: { titre: "Fiche d'activité 2", type: 'fiche', href: '3e/programmer-un-robot/activite-2-suivi-de-ligne/fiche-activite-2.pdf', disponible: false },
      ressources: [] },
    { titre: "Éviter les obstacles", dossier: 'activite-3-mesure-de-distance/',
      resume: "TP : exploiter la distance mesurée par le module à ultrasons et programmer le robot pour qu'il ralentisse, change de direction ou recule selon la distance.",
      fiche: { titre: "Fiche d'activité 3", type: 'fiche', href: '3e/programmer-un-robot/activite-3-mesure-de-distance/fiche-activite-3.pdf', disponible: false },
      ressources: [] },
    { titre: "Une IA règle la vitesse du robot", dossier: 'activite-4-ia-vitesse/',
      resume: "Entraîner une intelligence artificielle à reconnaître des panneaux avec la webcam (mBlock 5), puis programmer le mBot pour qu'il adapte sa vitesse au panneau reconnu.",
      fiche: { titre: "Fiche d'activité 4", type: 'fiche', href: '3e/programmer-un-robot/activite-4-ia-vitesse/fiche-activite-4.pdf', disponible: false },
      ressources: [
        { titre: "Vidéo : le limiteur de vitesse intelligent obligatoire sur les voitures neuves (Plein Gaz, 3 min 07)", type: 'video', href: 'https://www.youtube.com/watch?v=n-BwYu8TiHc' }
      ] }
  ],
  synthese: { titre: "Synthèse de cours (PDF, 2 pages)", type: 'pdf', href: '', resume: "Distribuée en fin de séquence." }
},
{
  id: 'evolution-robotique', niveau: '3e', numero: '', discipline: 'Technologie',
  titre: "L'évolution de la robotique",
  problematique: "Comment est-on passé de l'automate au robot ?",
  duree: '', modalite: '',
  notions: ["Automate et robot : capter, traiter, agir", "Invention, innovation et innovation de rupture", "Liens entre découvertes scientifiques et technologies", "Effets des robots sur la société"],
  couleur: '#1f5d6b', couleur2: '#ff9a4d', fond: '#e6f2f4', motif: 'circuit', icone: 'musee',
  dossier: '3e/evolution-robotique/',
  activites: [
    { titre: "Le musée de la robotique", dossier: 'activite-1-musee/',
      resume: "Parcourir 21 dates clés, de l'Antiquité à aujourd'hui, et décider quelles machines sont vraiment des robots.",
      fiche: { titre: "Fiche d'activité", type: 'fiche', href: '' },
      ressources: [
        { titre: "Musée de la robotique", type: 'page', href: '3e/evolution-robotique/activite-1-musee/musee-robotique.html' }
      ] }
  ]
}
];
