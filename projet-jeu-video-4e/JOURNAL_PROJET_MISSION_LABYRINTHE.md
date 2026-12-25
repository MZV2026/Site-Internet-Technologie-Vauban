# Journal de bord — Mission Labyrinthe

**Dépôt :** MZV2026/Site-Internet-Technologie-Vauban, dossier `projet-jeu-video-4e/`  
**Site élèves :** https://mzv2026.github.io/Site-Internet-Technologie-Vauban/projet-jeu-video-4e/mission-labyrinthe/  
**Portail enseignant :** https://mzv2026.github.io/Site-Internet-Technologie-Vauban/projet-jeu-video-4e/mission-labyrinthe/enseignant.html  
**Outils de création :** [labyrinthes](https://mzv2026.github.io/Site-Internet-Technologie-Vauban/projet-jeu-video-4e/generateur-labyrinthe/) · [fonds](https://mzv2026.github.io/Site-Internet-Technologie-Vauban/projet-jeu-video-4e/generateur-fonds/) · [boutons](https://mzv2026.github.io/Site-Internet-Technologie-Vauban/projet-jeu-video-4e/generateur-boutons/) · [personnages et décors](https://mzv2026.github.io/Site-Internet-Technologie-Vauban/projet-jeu-video-4e/generateur-personnages/) · [sons et musiques](https://mzv2026.github.io/Site-Internet-Technologie-Vauban/projet-jeu-video-4e/banque-de-sons/)  
**Branche principale :** `main`
**Galerie des jeux (site VAUBAN) :** https://mzv2026.github.io/Site-Internet-Technologie-Vauban/galerie/  
**Séquences sur le site VAUBAN :** [partie 1](https://mzv2026.github.io/Site-Internet-Technologie-Vauban/activites/sequence.html?s=mission-labyrinthe) · [partie 2](https://mzv2026.github.io/Site-Internet-Technologie-Vauban/activites/sequence.html?s=mission-labyrinthe-joystick)  
**Dernière mise à jour du journal :** 25 décembre 2026

### Ressources du projet

| Ressource | Où | État |
|---|---|---|
| Cahier des charges du jeu (v3, 24 décembre) | site VAUBAN (PDF), activité 1 de la partie 1 | en ligne ; à distribuer, date limite de remise à compléter à la main |
| Fiche de conception fonctionnelle v6 | fichier enseignant (PDF, hors dépôt) | distribuée aux élèves |
| Fiche Activité 1 « Du cahier des charges au synoptique » | Word (.docx, version de référence) + PDF 2 pages A4 sur le site VAUBAN ; Claude Docs (ancienne version) | prête, version pour les prochaines classes |
| Fiches Activités 2 et 3 (PDF, 2 pages A4) | site VAUBAN ; versions Word, corrigés et diaporamas (PowerPoint) chez l'enseignant, **hors dépôt** | en ligne depuis le 25 décembre, validées |
| Synthèse de cours (PDF, 2 pages A4, 4 QR codes) | chez l'enseignant ; bloc grisé sur la page de la séquence | à ouvrir en fin de séquence (déposer le PDF, puis renseigner `synthese.href` dans `sequences.js`) |
| Évaluation (1 page A4, énoncé et copie, sur 20) et corrigé | chez l'enseignant, **hors dépôt (public)** | prêts |
| Générateurs de fonds, de boutons, de personnages ; banque de sons | dossiers `generateur-*/` et `banque-de-sons/` | en ligne, essayés par l'enseignant le 25 décembre |
| Diaporama de l'activité 1 avec diapositives de correction (16 diapos) | Claude (Slides) | prêt |
| Jeu exemple de l'enseignant (allégé à 6,4 Mo) | site VAUBAN, `jeu-exemple.html` (jouable en ligne, croix tactile sur téléphone) | en ligne |
| Cahier des charges en une image | site VAUBAN (JPEG) | en ligne |
| Galerie des jeux et vote | site VAUBAN `galerie/` | **en service depuis le 24 décembre** (dépôt, publication et vote essayés par l'enseignant) |
| Maquette « Manette joystick » | VAUBLOCKS (mode Maquettes) | en ligne ; essai avec la vraie manette à faire |
| Quiz du cahier des charges | `Quiz_CDCF_labyrinthe_4e.html` | en ligne |
| Scripts Supabase | dossier `supabase/` | galerie et droits du vote exécutés le 24 décembre ; `2026-12-24_galerie_votes_a_zero.sql` **à exécuter** (non confirmé) |
| Barème de la note finale | `mission-labyrinthe/grille.js` | provisoire (/20), probablement /40 à définir |

Ce journal suit le projet pédagogique Mission Labyrinthe : cahier des charges du jeu, site de gestion de projet, portail enseignant, générateur de labyrinthes, sécurité et sauvegardes, ressources pédagogiques et évaluation.

Organisation : état actuel et tâches restantes d'abord, puis l'historique **du plus récent au plus ancien**.

## État actuel des chantiers

| Chantier | État au 25 décembre 2026 (soir) |
|---|---|
| **Site élèves** | Travail à deux postes en même temps, session gardée à l'actualisation, nouvelle saisie des tâches (17 points obligatoires), planning en 5 séances + maison, état des tâches, charge de travail, initiales des élèves, sept vérifications à cocher. Essayé par l'enseignant sur la vraie base (PC et téléphone). Première utilisation en classe prévue début janvier. |
| **Portail enseignant** | Essayé par l'enseignant le 24 décembre (validation, état des tâches). Affiche aussi les écarts avec le planning envoyé, la répartition du travail par élève et les vérifications cochées. |
| **Galerie et vote** | En service. Fonction de vote déployée sous l'adresse `bright-endpoint` (constante `FONCTION_VOTE` dans `galerie/index.html`) : ne pas la supprimer. Bouton de remise à zéro des votes en ligne, script SQL à exécuter. |
| **Évaluation** | Grille du projet final en place ; barème provisoire sur 20, passage sur 40 envisagé par l'enseignant. |
| **Sécurité Supabase** | RLS de `projects` testé en simulation ; `project_approvals` protégée ; tables de la galerie protégées (votes écrits seulement par la fonction, IP conservée sous forme d'empreinte). Autres tables, fonctions et `create-student-project` à auditer. |
| **Outils de création** | Cinq outils en ligne (fonds, labyrinthes, boutons, personnages et décors, sons), liés à l'activité 3 dans cet ordre. « Tout fonctionne » selon l'enseignant (25 décembre). |
| **Cahier des charges** | v3 en ligne : 7 séances + finitions à la maison, date limite de remise, au moins une musique ou un fond sonore. |
| **Fiches d'activités** | Partie 1 terminée : trois fiches en ligne, synthèse et évaluation prêtes. Activités 1 à 4 de la partie 2 à construire. |
| **Ressources de classe** | Quiz et jeu exemple en ligne ; cahier des charges en une image ; maquette « Manette joystick » dans VAUBLOCKS. |
| **Manette joystick** | Validée le 23 décembre avec la vraie manette dans VAUBLOCKS (mode Scène). |

## Prochaines étapes ordonnées (tâches restantes)

1. **Construire les fiches de la partie 2** : programmation Scratch (les algorithmes y seront développés, choix de l'enseignant), joystick Arduino, chaîne d'information, galerie et vote.
2. **Votes de test** : exécuter `supabase/2026-12-24_galerie_votes_a_zero.sql`, puis essayer le bouton « Remettre les votes à zéro ».
3. **Essayer depuis un poste du lycée** : connexion élève et enregistrement (le réseau pourrait bloquer Supabase) ; banque de sons (Wikimedia) ; impression du planning.
4. **Fixer le barème définitif**, probablement sur 40 (plus clair selon l'enseignant) : `grille.js` et contrainte SQL `project_approvals_score_check`.
5. **Ouvrir la synthèse** en fin de séquence : déposer `synthese-mission-labyrinthe-1.pdf` et renseigner `synthese.href`.
6. **Observer en classe la reconnaissance des tâches** et compléter les mots-clés de `taches.js`.
7. **Informer le référent RGPD** : données chez Supabase (dont les initiales des élèves), et vote avant de l'ouvrir aux familles.
8. **Finir l'audit de sécurité** : autres tables, fonctions SQL, `create-student-project`.
9. **Préparer le bilan** individuel et collectif des binômes.
10. Idée en attente, jugée lourde à gérer par l'enseignant : bilan de séance en deux phrases par binôme.

## Règles de mise à jour

1. Ajouter une entrée datée à chaque séance de travail significative, **en haut de l'historique** (du plus récent au plus ancien).
2. Noter les fichiers créés ou modifiés, les commits/PR et les décisions prises.
3. Ne passer une tâche à « terminée » qu'après vérification.
4. Distinguer les vérifications statiques du code, les tests SQL simulés, les essais dans un navigateur et les tests réalisés par les élèves.
5. Signaler explicitement les limites et les points restant à confirmer.
6. Actualiser ce journal à chaque étape importante ; conserver les idées mises en attente sans les présenter comme des travaux terminés.

## Présentation et cahier des charges pédagogique

- Projet destiné aux élèves de 4e, en binômes : 7 séances (2 de préparation, 5 de réalisation) et des finitions à la maison pendant une à deux semaines.
- Objectif : concevoir et programmer dans Scratch un jeu vidéo 2D de labyrinthe.
- Écrans obligatoires : accueil, règles, jeu, victoire, défaite et crédits.
- Depuis l'accueil, accès au jeu et aux règles ; la lecture des règles n'est pas un passage obligatoire.
- Personnage piloté par les quatre flèches ; présence d'un départ et d'une sortie.
- Les murs bloquent le personnage sans enlever de vie ni de points.
- Chronomètre visible ; mode et durée indiqués dans les règles. Il démarre au lancement du jeu, s'arrête à la fin et se réinitialise au redémarrage.
- Victoire si la sortie est atteinte avant la fin du temps ; défaite si le temps est écoulé avant la sortie.
- Depuis les écrans de fin : possibilité de rejouer ou de revenir à l'accueil, avec réinitialisation du personnage et des variables.
- Images, sons et musiques avec licence autorisant l'usage ; sources indiquées dans les crédits.
- Extensions facultatives : vies (non perdues lors d'une collision), score, objets, bonus/malus, personnages secondaires, niveaux, difficulté progressive, animations, effets sonores supplémentaires et meilleurs temps.
- Suivi par l'enseignant : trois validations (recensement des tâches, planning, projet final). La note finale porte uniquement sur le jeu : fonctions obligatoires notées réussies, partielles ou absentes, améliorations facultatives en bonus.

## Historique du projet (du plus récent au plus ancien)

## 25 décembre 2026 — Outils de création, activité 3 revue, synthèse et évaluation (Claude)

- **Fiches des activités 2 et 3** validées et mises en ligne ; versions Word, corrigés et diaporamas envoyés à l'enseignant (hors dépôt).
- **Banque de sons et musiques** (`banque-de-sons/`) : 370 sons lus directement sur Wikimedia Commons, rien n'est stocké dans le dépôt. Recherche par mot-clé, univers, ambiance, moment ; texte des crédits à copier. Openverse abandonné (limite de requêtes par jour).
- **Générateur de personnages et de décors** (`generateur-personnages/`) : 14 univers, 53 personnages, 70 objets, 70 véhicules, 70 bâtiments ; dessin lisse ou pixel art, plusieurs façons de dessiner ; export `.sprite3`, PNG, SVG. **Exportés à environ 80 de haut** : l'élève règle la taille dans Scratch (choix de l'enseignant). Aucune arme à feu ; épée, katana et étoile ninja acceptés.
- **Générateur de boutons** (`generateur-boutons/`) : 16 modèles.
- **Générateur de fonds** (`generateur-fonds/`) : 56 paysages (4 par univers, `paysages.js`), 16 fonds unis ou texturés à deux couleurs, six écrans du jeu, PNG 960 × 720 ou zip.
- **Générateur de labyrinthes** : l'export PNG contenait la solution même sans la case cochée, corrigé.
- **Présentation des outils** : vignettes et menus déroulants à la place des nombreuses « bulles », largeur d'origine conservée (la pleine largeur a été essayée puis refusée par l'enseignant).
- **Activité 3 revue** : univers et style communs ; calcul de la taille du personnage (couloir 24 − 5 = 19 pixels, 19 ÷ 80 ≈ 24 % au maximum) ; choix de l'outil à partir des croquis ; origine des images et des sons. Le calcul suppose les réglages par défaut du labyrinthe (20 × 15 cases, murs de 5 pixels). Ressources rangées : fonds, labyrinthe, boutons, personnages, sons, Scratch.
- **Synthèse de cours** : notions du programme 2024 seulement (exigences, modes de représentation, événement et condition, planification et revue de projet, ergonomie, propriété intellectuelle). Annoncée en grisé, le PDF n'est pas dans le dépôt. Nouveau champ `synthese` dans `activites/sequences.js`.
- **Évaluation** : une page A4, réponses en partie sur l'énoncé et en partie sur la copie, 4 exercices ; sans algorithmes. Hors dépôt, avec son corrigé.
- **Vérifications** : essais automatiques dans un navigateur (sans erreur, sans débordement sur téléphone), fichiers `.sprite3` contrôlés avec l'analyseur de Scratch, QR codes relus. Import des boutons et des personnages dans Scratch confirmé par l'enseignant, puis « tout fonctionne ». Essai depuis un poste du lycée : à faire.

## 24 décembre 2026 — Site de gestion de projet revu, galerie en service, fiches 2 et 3 (Claude)

- **Deux postes en même temps** (`mission-labyrinthe/fusion.js`) : avant chaque enregistrement, le site vérifie `updated_at` et réunit les modifications ; relève toutes les 10 secondes. Session gardée dans l'onglet (`sessionStorage`). Essayé par l'enseignant sur PC et téléphone.
- **Saisie des tâches** : trois colonnes, correction d'un clic, 20 tâches au plus ; responsable, séance et durée se choisissent dans le planning.
- **Tâches attendues** (`taches.js`) : 17 points obligatoires au lieu de 14. Ajout des crédits, des écrans de fin, de la musique et des sons (décision de l'enseignant).
- **Planning** : 5 séances (1 pour les pages et le lancement, 4 pour programmer) + « Maison », décision de l'enseignant. « Ranger par séance », case « Terminée », nombre de tâches par séance, charge de travail. Impression : deux exemplaires sur une page A4, jusqu'à 20 tâches.
- **Planning envoyé ou validé** : une copie est gardée (`planRef`) ; les changements n'annulent plus rien, les écarts sont affichés au binôme et au professeur. « À reprendre » permet de soumettre de nouveau.
- **Validations** : une liste de tâches complète (17 sur 17) n'attend plus la validation du professeur ; la réalisation peut commencer pendant que le planning attend la sienne.
- **Progression** : réalisation 25 % (tâches terminées), validation finale 10 %.
- **Initiales des élèves** demandées à la première connexion, à la place de « Élève 1 / 2 » (demande de l'enseignant, pour suivre l'implication). Déclaratif : le binôme partage un compte.
- **Affichage** : largeur de 1760 px comme « Mes séquences », textes agrandis d'environ 20 % sur ordinateur (demande de l'enseignant).
- **Galerie** : tables créées, jeu de l'enseignant déposé et publié, vote réussi. Supabase a donné l'adresse `bright-endpoint` à la fonction. Les nouvelles tables demandent des droits explicites pour `service_role` (`2026-12-24_galerie_droits_vote.sql`).
- **Cahier des charges v3** et affiche mis à jour (7 séances au lieu de 12 heures).
- **Fiches des activités 2 et 3** : première version (PDF et corrigés) envoyée à l'enseignant, au format de la fiche 1.
- **Essais** : `mission-labyrinthe/tests/` (`test-fusion.js`, `test-taches.js`, `test-parcours.py`, 40 contrôles dans Chrome sur une base simulée). La remise à zéro des votes n'a été essayée que sur une base simulée.

## 15 décembre 2026 (journée) — Fiche de l'activité 1 en Word, synoptique ajusté, manette VAUBLOCKS (Claude)

- **Fiche de l'activité 1 en Word (.docx)**, éditable, 2 pages A4, même présentation que le PDF : tableaux et cadres des écrans modifiables ; synoptique et logo en images.
- **Synoptique (partie 6)** : consigne précisée (« sans oublier le chemin de fin de partie jusqu'au retour à l'accueil ») ; environ 1 cm de place libre sous le schéma ; 3 lignes pour « Rejouer : quels trois blocs reviennent à leur état de départ ? » ; cadres des écrans (partie 4) un peu réduits pour tenir sur 2 pages. PDF du site VAUBAN mis à jour.
- **Décision de l'enseignant :** chaque binôme décrit **son** jeu dans le synoptique ; il n'y a pas une correction unique. La diapositive devient « Exemple — le synoptique du jeu exemple », conforme au jeu de l'enseignant (lu dans le fichier Scratch) : défaite si le temps est écoulé **ou si les 3 vies sont perdues** (vies : option ajoutée par l'enseignant) ; Gagné et Perdu passent **automatiquement par les Crédits** après la musique de fin (choix de l'enseignant, non imposé par le cahier des charges) ; la flèche des Crédits ramène à l'Accueil. Remarque enseignant : vérifier la cohérence de chaque synoptique avec les choix du binôme et le cahier des charges (rejouer ou revenir à l'accueil depuis la fin).
- **VAUBLOCKS, maquette « Manette joystick »** : vue conforme au modèle SolidWorks (A0 à A3 et USB en haut, bouton à gauche, joystick à droite), support gris au contour régulier, modules inclinés de 17°. Détail dans le journal VAUBLOCKS.
- **Niveau de validation :** rendus PDF et Word vérifiés visuellement (2 pages) ; diapositives rendues et vérifiées ; tests VAUBLOCKS 28/28.
- **À reporter si besoin :** la version Claude Docs de la fiche n'a pas reçu ces modifications (le docx fait foi).

## 15 décembre 2026 — Galerie des jeux et vote ouvert à tous (Claude)

- **Décisions de l'enseignant :** galerie sur le site VAUBAN, page à part (lien direct https://mzv2026.github.io/Site-Internet-Technologie-Vauban/galerie/ et activité 4 de la séquence « Mission Labyrinthe 2 ») ; dépôt des jeux par les binômes ; nom du jeu = nom du projet ; vote ouvert à tous (élèves, professeurs, familles) avec **une voix par navigateur** et **au plus 30 voix par heure depuis une même connexion** (l'adresse MAC n'est pas lisible par une page web).
- **Base de données** (`supabase/2026-12-15_galerie.sql`) : tables `galerie_jeux` (un jeu par binôme, statut en attente / publié / à reprendre), `galerie_reglages` (vote ouvert, résultats visibles), `galerie_votes` (écrite uniquement par la fonction de vote ; jeton du navigateur unique ; empreinte HMAC de l'adresse IP, jamais l'adresse), fonction `galerie_resultats()` (résultats visibles par tous seulement quand l'enseignant les affiche), stockage `galerie` (lecture publique, 20 Mo au plus, chaque binôme n'écrit que dans son dossier).
- **Fonction de vote** (`supabase/functions/galerie-vote/index.ts`) : vérifie vote ouvert, jeu publié, limite par connexion et jeton unique ; « Verify JWT » à désactiver.
- **Site élèves** : carte « Déposer notre jeu dans la galerie » dans « Tests et validation » (classe, fichier .sb3 vérifié, 20 Mo au plus, état du dépôt) ; un nouveau dépôt repasse en attente.
- **Portail enseignant** : section « Galerie et vote » (liste des jeux, essai, correction de la classe, publier / à reprendre avec remarque, cases « Vote ouvert » et « Résultats visibles par tous », tableau des résultats).
- **Résultats et niveau de validation :** 12 vérifications de la page galerie (vote, mémorisation, résultats, lecteur, croix tactile, aperçu enseignant) et 10 vérifications du dépôt et de la modération, avec un Supabase **simulé** ; tests précédents inchangés (22/22, 6/6). Non testé sur la vraie base.
- **Limites :** une personne qui change de navigateur peut revoter (choix assumé) ; derrière une même connexion, 30 voix par heure au plus ; les fichiers déposés sont lisibles par qui connaît leur adresse, même avant publication.
- **Mise en service :** exécuter le script SQL, déployer la fonction `galerie-vote`, fusionner la PR.

## 14 décembre 2026 — Le projet découpé en deux séquences sur le site VAUBAN (Claude)

- **Décision de l'enseignant :** deux séquences. Partie 1 (environ 6 h) : appropriation du cahier des charges, recensement et planning des tâches, réalisation graphique (écrans, personnages). Partie 2 (environ 9 h) : programmation et simulation dans Scratch, ajout d'un joystick sur Arduino pour piloter le personnage, notion de chaîne d'information.
- **Site VAUBAN :** pages des deux séquences ; activité 1 avec la fiche PDF, le cahier des charges détaillé et en une image, le quiz et le jeu exemple de l'enseignant jouable en un clic (croix tactile et plein écran sur téléphone ; musiques converties en MP3, 27 Mo → 6,4 Mo).
- **Diaporama** de l'activité 1 créé à partir du document, avec diapositives de correction.
- **VAUBLOCKS :** maquette « Manette joystick » (joystick Grove, bouton Grove, Arduino Uno + shield Grove) dessinée d'après le modèle SolidWorks de l'enseignant ; les élèves câbleront virtuellement à partir de la vraie manette. Détail dans le journal VAUBLOCKS.
- **Reporté :** interfaçage de la manette avec le jeu Scratch (déplacement du personnage).

## 10 décembre 2026 — Recensement des tâches avec les mots des élèves (Claude)

- **Objectif :** que les élèves formulent leurs tâches eux-mêmes, au lieu de recopier la liste de référence.
- **Décisions prises :** les trois évolutions proposées sont retenues ensemble.
- **Actions réalisées :**
  - `mission-labyrinthe/taches.js` (partagé) : les 14 points obligatoires du cahier des charges sont reconnus par **mots-clés et famille** (ex. « Faire bouger le perso avec les flèches » couvre les déplacements) ; liste de mots modifiable à un seul endroit ;
  - « Mes tâches » : la vérification donne des **indices** (« Que doit-il se passer quand le personnage arrive contre un mur ? ») au lieu de proposer la formulation de référence ; le bouton « Ajouter » est supprimé ;
  - le planning peut être soumis si tous les points sont reconnus **ou** si le professeur a validé le recensement : la vérification automatique devient une aide, plus un verrou ;
  - portail enseignant : la fiche du binôme liste les points non reconnus par le site, à vérifier avec le binôme avant de valider le recensement ;
  - les alertes d'ordre entre tâches du planning utilisent la même reconnaissance.
- **Résultats et niveau de validation :** 15 formulations d'élèves testées (toutes reconnues, pas de faux positif sur « touches du clavier ») ; 28 vérifications automatisées dans un navigateur avec un Supabase **simulé**.
- **Limites :** une formulation très éloignée (ex. le nom du personnage sans le mot « personnage ») ne sera pas reconnue : la validation du professeur tranche, et le mot peut être ajouté dans `taches.js`.

## 10 décembre 2026 — Validations simplifiées et note finale sur 20 (Claude)

- **Objectif :** alléger le suivi enseignant. Trois validations seulement : recensement des tâches, planning, projet final noté.
- **Décisions prises :** note finale calculée sur les seules fonctions obligatoires (/20), améliorations facultatives en bonus (+0,5 chacune, bonus maximal 2, note plafonnée à 20) ; la démarche de projet ne compte pas dans la note ; aucun ordre imposé entre les étapes ; la grille détaillée et la note sont visibles par le binôme.
- **Actions réalisées :**
  - `mission-labyrinthe/grille.js` : barème partagé (8 fonctions obligatoires issues des parties 02 à 10 du cahier des charges : écrans 3, déplacements 2, collisions 3, chronométrage 3, victoire/défaite 3, nouvelle partie 2, univers 2, crédits 2 ; chaque fonction réussie, partielle ou absente) ; à modifier à cet endroit uniquement ;
  - portail enseignant : choix de l'étape (recensement, planning, projet final), grille du projet final avec calcul de la note en direct, refus de valider tant qu'une fonction n'est pas évaluée ; note affichée sur la carte du binôme ;
  - page élève : trois points de validation sur le tableau de bord, état du recensement dans « Mes tâches », grille et note dans « Tests et validation », nouvelle répartition de la progression (conception 25, tâches recensées 10, recensement validé 15, planning validé 15, projet final 35) ;
  - `supabase/2026-12-10_validations_simplifiees.sql` : étape `tasks` ajoutée, colonnes `details` (grille) et `score` (note).
- **Résultats et niveau de validation :** 22 vérifications automatisées dans un navigateur sans interface avec un Supabase **simulé**. Non testé sur la vraie base.
- **Limites / points restant à vérifier :** l'ancienne étape « fonctions obligatoires » n'est plus utilisée ; le barème est provisoire (probablement sur 40) : modifier alors `grille.js` **et** la contrainte SQL `project_approvals_score_check` (actuellement 0 à 20).
- **Mise en service :** script SQL exécuté et PR #28 fusionnée par l'enseignant le 10 décembre ; essai réel du portail avec la grille encore à faire.

## 9 décembre 2026 — Validations réservées à l'enseignant, fiabilité des sauvegardes (Claude)

- **Objectif :** corriger le fait qu'un binôme pouvait valider lui-même ses étapes (onglet « Espace enseignant » encore présent sur la page élève, validations stockées dans `project_data`, modifiable par le binôme) alors que le portail enseignant était en lecture seule.
- **Actions réalisées :**
  - nouvelle table `project_approvals` (une ligne par projet et par étape), RLS : lecture par le binôme propriétaire ou un enseignant, écriture uniquement par un enseignant (`is_teacher()`), aucune suppression ; script `supabase/2026-12-09_validations_enseignant.sql` ;
  - page élève : suppression de l'onglet et du formulaire enseignant ; les validations sont lues dans `project_approvals` ; les anciennes valeurs `project_data.approvals` sont ignorées ;
  - validation du planning liée à la date de soumission (`planSubmittedAt`) : toute modification ultérieure du planning rend l'ancienne validation caduque ;
  - portail enseignant : formulaire « Enregistrer une décision » (étape, Validée / À reprendre, remarque visible par le binôme) ; refus de valider un planning non soumis ;
  - sauvegardes : pastille d'état visible (Enregistré / Enregistrement… / Non enregistré — cliquer pour réessayer), renouvellement automatique du jeton de session, envoi de la dernière modification à la fermeture ou au changement d'onglet, avertissement avant de quitter si une modification n'est pas enregistrée ;
  - suppression de la copie locale (`localStorage`) du projet sur les postes partagés ; historique limité à 300 événements ; le bouton « Actualiser » n'écrit plus dans l'historique ; doublon de formulation corrigé dans la tâche de référence du personnage.
- **Résultats et niveau de validation :** contrôle syntaxique des scripts et 16 vérifications automatisées dans un navigateur sans interface, avec un Supabase **simulé** (aucun appel réel). Non testé sur la vraie base.
- **Limites / points restant à vérifier :** exécuter le script SQL **avant** de publier les pages (sinon le portail enseignant ne charge plus) ; rejouer les deux tests SQL fournis en fin de script ; revalider depuis le portail les étapes déjà validées auparavant.
- **Prochaines étapes :** test réel avec deux comptes élèves et le compte enseignant ; fiches d'activités.
- **Mise en service :** script SQL exécuté et PR #27 fusionnée par l'enseignant le 9 décembre.

## 9–10 décembre 2026 — Supports pédagogiques : activité 1 et cahier des charges v2 (Claude)

- **Objectif :** produire la première fiche d'activité et corriger les incohérences des documents distribués.
- **Cahier des charges v2 :** mise en page d'origine conservée, texte corrigé : « rejouer ou quitter » remplacé par « rejouer ou revenir à l'accueil » (écrans de fin et partie 06) ; « Effets sonores et musique » remplacé par « Effets sonores supplémentaires » dans les améliorations facultatives (la musique reste attendue, partie 07) ; la phrase sur le site de suivi décrit désormais ses fonctions réelles (tâches, planning, avancement, validations) au lieu de « comparer le temps prévu au temps réel et signaler les difficultés ».
- **Fiche de conception v6 (déjà distribuée) — points relevés :** « la page Règles est facultative » contredit le cahier des charges (c'est la lecture qui est facultative, pas l'écran) ; ligne « contact avec un mur » du tableau de la page 3 redondante (condition = événement) ; numérotation en double (deux parties « 3 »).
- **Fiche Activité 1 « Du cahier des charges au synoptique » :** fusion de la fiche v6 et de propositions nouvelles : problématique, jeu exemple et quiz, classement des exigences (obligatoire / facultative / partie du cahier des charges), questions « J'argumente », tableau « Quand… / Si… / Alors… » (passerelle vers l'algorithme, étape 03 du cahier des charges), écrans à dessiner, synoptique à compléter (deux écrans sans nom, flèches à tracer), bilan à trous. Corrigé dans un onglet séparé. Tient sur 2 pages A4.
- **Format retenu pour les prochaines fiches :** en-tête modernisé (bandeau séquence / activité / date / cycle 4 · 4e et tableau compétences du programme 2024 / connaissances associées), sans lignes nom du jeu / équipe / développeurs ; compétences en 7–8 pt ; texte justifié hors tableaux et schémas ; 2 pages A4 ; schémas à compléter laissant davantage de travail aux élèves.
- **Document de travail « Séance 1 »** (Claude Docs) : contient un brouillon de recensement des tâches (formulation d'une tâche, tableau tâche / famille / responsable / antériorité, contrainte d'antériorité décor → collisions) à réutiliser pour l'activité 2.
- **Limites :** le jeu exemple Scratch évoqué dans la fiche reste à créer ; les renvois du quiz vers « Fiche de conception, parties 1 à 3 » ne correspondent plus à la fiche Activité 1.

## 8 décembre 2026 — Tests croisés des politiques RLS

- Comptes de test utilisés :
  - compte A : `494ff0fb-3a3e-48b3-80c9-89cd276c6e5c` ;
  - compte B : `6082001a-d616-4b5d-a6b2-baad7d584fa3` ;
  - compte enseignant autorisé : `fbfd06d3-40be-4030-8e79-e9a15480a98e`.
- Simulation initiale imparfaite : `auth.uid()` renvoyait `null` lorsque le claim individuel était défini de manière isolée.
- Correction de la simulation : définition du claim complet `request.jwt.claims`, puis vérification de `current_user = authenticated` et de l'identité renvoyée par `auth.uid()`.
- Test de lecture avec le compte A : seul son propre projet est visible.
- Test de modification du projet B par le compte A : résultat « Success. No rows returned » ; la modification est donc bloquée dans la transaction simulée.
- Test de lecture avec le compte enseignant : quatre projets sont visibles.
- Test de modification du projet B par l'enseignant : une ligne est retournée, ce qui confirme que l'UPDATE est autorisé dans la transaction simulée.
- Exécution du `ROLLBACK`, puis vérification indépendante : le nom du projet B est revenu à `TEST-EQUIPE-B`.
- Bilan : les quatre contrôles principaux ont donné les résultats attendus dans les transactions SQL simulées.
- Limite : ces tests vérifient les politiques RLS dans un contexte SQL simulé ; ils ne constituent pas une validation complète de la sécurité de toute l'application en conditions réelles.

## 7–8 décembre 2026 — Configuration Supabase et sécurisation des inscriptions

- Configuration de la table `teacher_access` : activation de RLS, droit SELECT pour les utilisateurs authentifiés et politique permettant à chacun de lire sa propre autorisation.
- Création/vérification de la fonction `public.is_teacher()`, en `SECURITY DEFINER`, qui vérifie la présence de l'utilisateur dans `teacher_access`.
- Politiques de la table `projects` :
  - SELECT : propriétaire du projet ou enseignant autorisé ;
  - INSERT : création de son propre projet ;
  - UPDATE : propriétaire du projet ou enseignant autorisé.
- Retrait des permissions `TRUNCATE`, `TRIGGER` et `REFERENCES` sur `projects` pour les rôles `anon` et `authenticated`.
- Création de la table `registration_attempts`, activation de RLS et restriction des droits à `service_role`.
- Création de la fonction SQL `check_registration_attempt` pour limiter les tentatives d'inscription.
- Ajout du secret `RATE_LIMIT_SECRET` dans Supabase ; sa valeur n'est pas consignée dans ce journal.
- Modification et déploiement de l'Edge Function `create-student-project` : contrôle des tentatives, empreinte HMAC de l'adresse IP, vérifications des données et réduction des détails techniques retournés au client.
- Essai utilisateur avec un mauvais code de classe : réponse 403 et tentative enregistrée.
- Essai utilisateur avec le bon code : création du projet réussie, reconnexion réussie et projet visible dans le portail enseignant.
- Point restant : confirmer dans les journaux que l'en-tête utilisé pour récupérer l'IP est bien présent et correctement traité. Le quota par IP peut être partagé par plusieurs élèves derrière une même connexion.

## 6 décembre 2026 — Audit initial du site et séparation de l'espace enseignant

- Audit du fichier `mission-labyrinthe/index.html`.
- Constat initial : l'ancien code enseignant était directement présent dans le JavaScript ; le verrou d'accès était un simple contrôle d'interface et non une authentification sécurisée.
- Constat initial : l'espace enseignant s'appuyait sur les données du projet actif et ne récupérait pas réellement tous les projets.
- Autres points repérés : navigation sans contrôle de rôle, validations qui n'étaient pas suffisamment protégées côté serveur et risque de perte de la dernière sauvegarde différée lors d'un changement de page.
- Décision de séparer clairement le portail enseignant du site élève.
- Création de `mission-labyrinthe/enseignant.html`.
- Le portail enseignant utilise l'authentification Supabase par e-mail/mot de passe, puis vérifie l'autorisation dans `teacher_access`.
- Le portail affiche les projets, compteurs, recherche, tâches, planning, validations, audit, historique et date de modification.
- Le portail est conçu en lecture seule pour les données des projets.
- Sur la page élève, retrait de l'ancien code enseignant et redirection vers `enseignant.html`.
- PR #26 fusionnée dans `main` ; commit `83c34a31c0c3d7d7cac4b8086330b81ec5bac7c9`.
- Après fusion, les deux fichiers ont été relus sur `main` ; les fins HTML ont été contrôlées.
- Les tests complets dans un navigateur et la publication effective après propagation GitHub Pages n'ont pas été revendiqués à cette étape.

## 5 décembre 2026 — Correction de l'export SVG et tutoriel Scratch

- Problème initial : les murs étaient regroupés dans un seul élément SVG, ce qui ne permettait pas de sélectionner les différents traits séparément dans Scratch.
- Première correction : export des murs sous forme d'éléments distincts ; les traits continus restaient toutefois fragmentés en plusieurs portions sélectionnables.
- Correctif suivant : fusion des segments de murs adjacents et alignés en un élément SVG par trait continu.
- PR #25 fusionnée ; commit `4a2b2147edea18cdffd1bf8367dd70898bb17462`.
- L'utilisateur a importé le SVG dans Scratch et confirmé que le résultat était correct : chaque trait continu peut être sélectionné comme un objet entier.
- Création d'un tutoriel PDF illustré pour expliquer l'import du SVG comme arrière-plan dans Scratch 3.
- Fichier remis : `tutoriel_importer_svg_scratch.pdf`.

## Début décembre 2026 — Développement du générateur de labyrinthes

- Création d'un outil indépendant du site de gestion.
- Format de référence : scène Scratch de 480 × 360 pixels.
- Réglage initial : 20 colonnes × 15 lignes ; la taille des cases est recalculée pour remplir la scène.
- Dimensions du labyrinthe ajustables.
- Trois niveaux de difficulté : Facile, Moyen et Difficile.
- Génération du labyrinthe par parcours en profondeur (DFS), avec ouverture contrôlée de passages selon la difficulté.
- Calcul du chemin solution par parcours en largeur (BFS).
- Départ et arrivée aux coins opposés, avec ouvertures de bord.
- Personnalisation des couleurs du fond extérieur, des murs, du sol, du départ et de l'arrivée.
- Réglage de l'épaisseur des murs.
- Exports disponibles : PNG, SVG et impression.
- Abandon de l'export JSON : il a été jugé trop complexe à exploiter par des élèves de 4e. La détection des collisions est envisagée dans Scratch avec le bloc de détection de couleur.
- Ajout d'options indépendantes pour afficher le chemin solution dans l'aperçu et l'inclure dans les exports PNG/SVG, ainsi que pour matérialiser le départ et la sortie.

## Fin novembre 2026 — Construction du site de gestion de projet

- Création progressive du site dans le dépôt `MZV2026/Projet-jeu-video-4e`.
- Mise en place de la connexion des binômes par nom de projet, mot de passe et code de classe.
- Création des rubriques : tableau de bord, Mon jeu, Mes tâches, planning Gantt, Réalisation/programmation, Tests/validation, Historique et Espace enseignant.
- Mise en place du stockage des projets dans Supabase.
- Ajout du glisser-déposer des tâches et des éléments du planning.
- Ajout des réglages de début et de durée des tâches dans le Gantt.
- Identification des responsables par couleur : élève 1, élève 2 ou les deux.
- Décision de faire de l'actualisation du Gantt une actualisation cohérente des autres rubriques liées au suivi.
- Suppression des statuts individuels redondants pour simplifier le suivi.
- Mise en place de compteurs des tâches obligatoires : 11 tâches de réalisation/programmation et 3 tâches d'intégration/tests, soit 14 tâches obligatoires.
- Ajout de la tâche : « Dessiner et réaliser le décor du labyrinthe : murs, chemin, départ et sortie ».
- Mise en place de règles d'antériorité sous forme d'avertissements, sans blocage systématique.
- Préparation de l'impression de deux exemplaires du planning sur une feuille A4 portrait.
- Plusieurs corrections CSS d'impression ont été publiées ; un essai réel sur imprimante reste à effectuer.

## 20 novembre 2026 — Réflexion sur le portail élèves

- Échange sur la création d'un site internet à destination des élèves.
- Volonté de disposer d'une page d'accueil servant de portail vers les différentes étapes du projet.
- Le besoin évolue vers un espace de suivi du travail des binômes : tâches, planning, réalisation, tests et historique.
- Décision de garder le portail de gestion distinct des outils de programmation.

## Novembre 2026 — Définition du projet de jeu

- Définition d'un projet de jeu vidéo de labyrinthe pour les élèves de 4e.
- Choix d'un travail en binômes sur une durée d'environ 12 heures.
- Définition des écrans obligatoires, des règles de déplacement, des collisions, du chronomètre et des conditions de victoire/défaite.
- Distinction entre fonctions obligatoires et extensions facultatives.
- Décision de faire du jeu un support de démarche de projet, et pas uniquement un exercice de programmation.

## Idées conservées pour plus tard

- **Character Lab :** générateur indépendant de personnages personnalisables (univers, dimensions, apparence, style, accessoires, poses, palettes et exports PNG/spritesheet, éventuellement SVG avec éléments séparés).
- **Sound Lab :** banque de bruitages et d'ambiances sonores avec classement, recherche, écoute, téléchargement et indication des licences ; éventuellement création de sons simples.
- **Temps réel et difficultés :** permettre aux binômes de noter le temps réellement passé sur chaque tâche et de signaler une difficulté (retiré du cahier des charges v2 tant que le site ne le propose pas).
- Décision : ces outils sont mis en attente jusqu'à la stabilisation du site et des supports pédagogiques.

## Modèle pour les prochaines entrées

Pour chaque séance de travail, ajouter une entrée selon cette structure :

### [Date] — [Titre de l'intervention]

- **Objectif :** ...
- **Actions réalisées :** ...
- **Fichiers / composants modifiés :** ...
- **Décisions prises :** ...
- **Résultats et niveau de validation :** préciser s'il s'agit d'une lecture de code, d'un test SQL, d'un essai navigateur ou d'un test en classe.
- **Limites / points restant à vérifier :** ...
- **Prochaines étapes :** ...
