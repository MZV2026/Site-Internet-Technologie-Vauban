# Journal de bord — VAUBAN Espace Technologie

**Dépôt :** MZV2026/Site-Internet-Technologie-Vauban  
**Portail :** https://mzv2026.github.io/Site-Internet-Technologie-Vauban/  
**Branche principale :** `main`

Ce journal suit l'ensemble du site : portail, Systèmes intelligents et connectés, Mes activités, Robotique et projets, et Tutoriels. **VAUBLOCKS, VauMaker et VauPilot ont leur propre journal : [`appli-bluetooth/JOURNAL_VAUPILOT.md`](appli-bluetooth/JOURNAL_VAUPILOT.md), [`vaublocks/JOURNAL_VAUBLOCKS.md`](vaublocks/JOURNAL_VAUBLOCKS.md) et [`maquette-designer/JOURNAL_VAUMAKER.md`](maquette-designer/JOURNAL_VAUMAKER.md).** Robotique et projets (FIRST LEGO League) aussi, depuis le 29 décembre : [`robotique-projets/JOURNAL_ROBOTIQUE_PROJETS.md`](robotique-projets/JOURNAL_ROBOTIQUE_PROJETS.md).

## Tâches restantes (mise à jour : 1er janvier 2027)

Tous projets ; détail dans l'entrée « 15 décembre 2026 — Bilan et tâches restantes » et dans le journal [Mission Labyrinthe](https://github.com/MZV2026/Site-Internet-Technologie-Vauban/blob/main/projet-jeu-video-4e/JOURNAL_PROJET_MISSION_LABYRINTHE.md).

1. **Mission Labyrinthe** : partie 1 terminée le 25 décembre (fiches, cinq outils de création, synthèse, évaluation). Restent les fiches de la partie 2, la remise à zéro des votes de test (script SQL), un essai depuis un poste du lycée et le référent RGPD.
2. **Interfaçage manette ↔ jeu** (Mission Labyrinthe partie 2) : validé avec la vraie manette le 23 décembre.
3. **Essai sur carte Arduino** des programmes VAUBLOCKS : 14 modules validés le 21 décembre avec le téléversement intégré (détail dans le journal VAUBLOCKS) ; restent la manette réelle, le RFID avec un vrai badge et les nouveaux modules (eau, sol, son, DHT22, écran LCD, bargraphe).
3 ter. **micro:bit dans VAUBLOCKS** (28 et 29 décembre) : en ligne ; essais de la REKA:BIT puis de la SUMO:BIT à faire (détail dans le journal VAUBLOCKS).
3 bis. **Serveur de compilation VAUBLOCKS** à faire installer au lycée par le service informatique (pas avant mi-janvier) : note `vaublocks/serveur-compilation/LISEZMOI.md`, et en attendant `tester-sur-mon-pc.bat` sur le PC de l'enseignant.
4. **Fiches d'activités à déposer** : Mission Labyrinthe partie 2 (activités 1 à 4), Ariane (5e EIST), musée des objets techniques (4e), robot mBot (3e : fiches 2, 3 et travail à la maison déposées le 25 décembre, fiche 4 le 27, toutes grisées) ; liens à renseigner dans `activites/sequences.js`.
5. **Barème** de Mission Labyrinthe (probablement sur 40).
6. **Organisation du site** : accueil en trois lignes (29 décembre) et « Nouveautés » à la place de « Ressources » (1er janvier) faits. Restent **« À propos »** (contenu à définir avec l'enseignant, prévu le 2 janvier) et les pages Ariane, ébullition et musée à ranger dans un dossier par activité, avec redirection. Tenir à jour `nouveautes/nouveautes.js` à chaque mise en ligne.
7. **Systèmes intelligents** : fiches des autres modules Grove (potentiomètre, joystick, PIR miniature, RFID…), page Actionneurs à compléter avec le matériel de la classe, illustrations à l'échelle.
8. **Fiche des liens directs** (PDF et fiche du Projet) à mettre à jour : Mes séquences en cours, séquence 3e, galerie.
9. Rubrique **Tutoriels** : autres tutoriels à ajouter (suiveur de ligne PID : tutoriel et diaporama à jour depuis le 18 décembre ; roue de dragster en ligne le 29 décembre, prototype à valider : voir l'entrée du 29 décembre).
10. **VauMaker (ex-Maquette Designer), galerie 3D et modèles à imprimer** : liste détaillée dans [`maquette-designer/JOURNAL_VAUMAKER.md`](maquette-designer/JOURNAL_VAUMAKER.md).
11. **VauPilot (appli Bluetooth pour téléphone)** : robot validé le 25 décembre ; prochaine étape, le lien avec VAUBLOCKS. Liste dans [`appli-bluetooth/JOURNAL_VAUPILOT.md`](appli-bluetooth/JOURNAL_VAUPILOT.md).
12. **Rubrique « Maquettes »** (Systèmes intelligents) : barrière de parking à essayer sur la vraie maquette (sens du servomoteur, niveau du capteur), avec une vraie webcam pour l'IA ; badge RFID (mission 12) remis à plus tard ; missions de l'abribus connecté à développer plus tard (page « en préparation »).
13. **Robotique et projets (FIRST LEGO League)** : ateliers Station animaux et Point d'eau en ligne ; matrice et missions 8 et 9 de la station ajoutées le 30 décembre ; panneau et boîtiers dessinés, à fabriquer ; essais sur le matériel à faire. Liste dans [`robotique-projets/JOURNAL_ROBOTIQUE_PROJETS.md`](robotique-projets/JOURNAL_ROBOTIQUE_PROJETS.md).

## Règles de mise à jour

1. Ajouter une entrée datée à chaque séance de travail significative.
2. Noter les fichiers créés ou modifiés et les décisions prises.
3. Ne passer une tâche à « terminée » qu'après vérification.
4. Distinguer les éléments documentés, déduits et testés sur le matériel.
5. Actualiser en même temps le tableau de bord HTML et ce journal.
6. Dimensions des modules Grove : d'abord la fiche produit Gotronic, sinon le wiki Seeed Studio (système Grove). Liste des sources : `vaublocks/conception/RESSOURCES.md`.
7. Ordre du journal : la liste « Tâches restantes » en tête (tenue à jour), puis les entrées datées **du plus récent au plus ancien** — ajouter chaque nouvelle entrée juste sous le titre « Journal ».

## Journal VAUBLOCKS (fichier séparé depuis le 11 décembre 2026)

Les entrées consacrées à VAUBLOCKS (28 novembre → 11 décembre 2026 : logo et bandeau, audit et générateur, câblage graphique, modules Grove, blocs, éditeur, charte) sont dans [`vaublocks/JOURNAL_VAUBLOCKS.md`](vaublocks/JOURNAL_VAUBLOCKS.md). Ce journal garde le suivi global du site, les bilans et l'accueil.

## Journal VauMaker (fichier séparé depuis le 22 décembre 2026)

Les entrées consacrées à Maquette Designer / VauMaker, à la galerie des modèles 3D et aux supports imprimés (10 → 21 décembre 2026) sont dans [`maquette-designer/JOURNAL_VAUMAKER.md`](maquette-designer/JOURNAL_VAUMAKER.md).

# Journal — du plus récent au plus ancien

## 1er janvier 2027 — Bilan de fin de journée (Claude, fil « Réalisation du site technologie »)

- **En ligne aujourd'hui** : barrière de parking (missions 10 et 11, l'élève entraîne l'IA), page Abribus connecté « en préparation », VauMaker (capteurs de ligne, pièces à imprimer, cartes micro:bit, saisie sur le plan, support de module Grove), menu « Nouveautés ».
- **Liste des tâches mise à jour** : organisation du site (reste « À propos »), nouvelle ligne pour la rubrique Maquettes.
- **Prochaine séance** : contenu de la page « À propos » (2 janvier, fin de journée).

## 1er janvier 2027 (soir) — Menu du haut : « Ressources » remplacé par « Nouveautés » (Claude, fil « Réalisation du site technologie ») — mis en ligne avec l'accord de l'enseignant

- **Demande de l'enseignant** : enlever « Ressources », qui ne servait pas, et mettre à la place une rubrique des derniers ajouts. « À propos » sera revu ensuite.
- Nouvelle page `nouveautes/` : liste tirée de `nouveautes/nouveautes.js` (13 ajouts du 18 décembre au 1er janvier), du plus récent au plus ancien, regroupée par mois, filtres par rubrique, pastille « Nouveau » pendant 7 jours. L'abribus (en préparation) et les séquences grisées n'y sont pas.
- Lien « Nouveautés » (étoile) dans le menu des 7 pages qui avaient « Ressources » : accueil, Mes séquences en cours (2 pages), Tutoriels (2 pages), Robotique et projets, galerie des modèles 3D. Les pages de Systèmes intelligents ont leur propre menu : inchangées.
- **Règle ajoutée dans `REPRISE.md`** : chaque fil ajoute une ligne dans `nouveautes/nouveautes.js` à chaque mise en ligne visible par les élèves.
- Vérifié : 13 liens valides, aucune erreur JavaScript, captures en largeur ordinateur et téléphone.

## 1er janvier 2027 — Rubrique « Maquettes » : abribus connecté (Claude)

- Carte « Abribus connecté » dans la rubrique et page `systemes-intelligents/maquettes/abribus/` : maquette, ports conseillés, plan provisoire de 6 missions marqué « En préparation ». **Missions à développer plus tard** (décision de l'enseignant).
- Détail de la maquette dans le journal VAUBLOCKS.

## 1er janvier 2027 — Barrière de parking : l'élève entraîne l'IA (Claude)

- Mission 10 « Entraîne l'IA » et mission 11 « L'accès sécurisé » en ligne. Choix de l'enseignant : l'élève fait lui-même l'apprentissage, choisit les plaques autorisées, puis teste. Un lecteur de caractères tout prêt a été essayé puis écarté.
- `ia.js` : repérage de la plaque et petit réseau de neurones entraîné dans le navigateur ; `atelier-ia.js` : onglet « IA » (images, entraînement, droits, essai, liaison avec la carte). Aucune image envoyée sur Internet.
- Sans la catégorie « Autres plaques », une plaque inconnue est prise pour une plaque connue : c'est la leçon de sécurité de la mission 11.
- Test : `tests/test-barriere.py` (11 missions, plaques dessinées, webcam et carte simulées). À essayer avec une vraie webcam et la vraie carte.
- Reste : badge RFID (mission 12 grisée), remis à plus tard par l'enseignant.

## 31 décembre 2026 — Rubrique « Maquettes » et barrière de parking (Claude)

- Nouvelle rubrique `systemes-intelligents/maquettes/` (choix de l'enseignant : dans Systèmes intelligents et connectés).
- Page `systemes-intelligents/maquettes/barriere/` : 9 missions progressives tirées des défis de l'enseignant (câblage, feu, minuterie, angles, bouton, parking complet, capteur de passage, fermeture après la voiture, sortie). VAUBLOCKS est affiché dans la page (`?missions`) ; `simulateur.js` exécute les blocs pour l'essai sans la carte et la vérification.
- Test : `systemes-intelligents/maquettes/barriere/tests/test-barriere.py` (une bonne solution et des erreurs fréquentes par mission, chevauchements sur 5 tailles d'écran).
- À faire : essai sur la vraie maquette (sens du servomoteur, niveau du capteur : 1 = voiture supposé) ; mission « Lis la plaque » (webcam, ordinateur, ordre par USB) ; badge RFID en option.

## 29 décembre 2026 — Tutoriels : fabriquer une roue de dragster (Claude, fil « Concours Robotique Francfort ») — mis en ligne avec l'accord de l'enseignant

**Fait**

- Premier tutoriel de la rubrique « Fabrication et prototypage » : `tutoriels/fabrication-prototypage/roue-dragster/`. Jante imprimée en 3D et pneu en silicone coulé dans un moule imprimé, Ø 42 × 10 mm, axe de 3 mm en D.
- Fichiers STL joints (`stl/`) : cale d'essai, six jantes (jeu de 0,00 à 0,25 mm, par pas de 0,05), coupelle et couvercle du moule, pneu en TPU 95A (variante).
- Huit illustrations des étapes, dessinées à partir des STL ; scripts de dessin dans `sources/`.
- Vérifié : page et liens testés en largeur ordinateur et téléphone, maillages fermés, aucune collision dans le modèle 3D.

**À valider : rien n'a encore été imprimé.** La page porte la mention « Prototype à valider ».

**Attendu de l'enseignant**

1. Cotes de l'axe du moteur : diamètre, épaisseur au méplat (2,5 mm supposés) et longueur qui dépasse (environ 9 mm supposés).
2. Trou retenu sur la cale d'essai.
3. Résultat du premier pneu : démoulage, bulles, accroche sur la jante ; tenue du moyeu quand le moteur force.

**Ensuite** : corriger le modèle, les STL et les images si besoin, puis retirer la mention « Prototype à valider » (page du tutoriel et liste des tutoriels). Déclinaisons proposées, non demandées : Ø 32 pour les suiveurs de ligne, version large pour les sumos.

## 29 décembre 2026 — Robotique et projets : ateliers Station animaux et Point d'eau (Claude) — en ligne

- Section créée, avec deux ateliers micro:bit par missions pour la FIRST LEGO League Luxembourg. Détail dans [`robotique-projets/JOURNAL_ROBOTIQUE_PROJETS.md`](robotique-projets/JOURNAL_ROBOTIQUE_PROJETS.md).

## 29 décembre 2026 — Accueil : tuiles réorganisées en trois lignes (Claude, fil « Réalisation du site technologie ») — mis en ligne avec l'accord de l'enseignant

- **Demande de l'enseignant** : ligne 1 Systèmes intelligents et connectés, Mes séquences en cours, Tutoriels ; ligne 2 les trois logiciels VAUBLOCKS, VAUMAKER, VAUPILOT ; ligne 3 Robotique et projets, Modèles 3D à imprimer (sur deux cases).
- `index.html` : ordre des tuiles changé, textes inchangés ; tuile VAUPILOT passée du turquoise au bleu comme les deux autres logiciels. Sur téléphone, les tuiles restent l'une sous l'autre dans le même ordre.
- Vérifié par capture d'écran en largeur ordinateur.

## 27 décembre 2026 — 3e « Programmer un robot » : activité 4 « Une IA règle la vitesse du robot » (Claude) — fiche grisée

**Fait**
- Nouvelle activité 4 (prolongement de l'ancienne S23A4 sur les panneaux) : l'IA (extension Teachable Machine du lutin, mBlock 5 en ligne) reconnaît STOP / 30 / fin 30 / aucun panneau à la webcam ; la variable `Vitesse`, partagée en mode Live, règle la puissance du mBot (0 %, 30 %, 60 %).
- Robots en USB (la plupart) : posés sur leur support, roues dans le vide. Robots en Bluetooth : défi suivi de ligne de l'activité 2 avec la variable `Vitesse`.
- Fiche déposée en grisé : `activites/3e/programmer-un-robot/activite-4-ia-vitesse/fiche-activite-4.pdf` (+ LISEZMOI). Ressource : vidéo Plein Gaz « Comment fonctionne le nouveau limiteur de vitesse intelligent obligatoire sur les voitures neuves » (3 min 07), https://www.youtube.com/watch?v=n-BwYu8TiHc (choix de l'enseignant).
- Corrigé et diaporama avec correction (15 diapositives) remis à l'enseignant, hors dépôt.
- Travail à la maison SysML remonté entre l'activité 1 et l'activité 2 (demande de l'enseignant). `sequence.html` numérote désormais les activités sans compter les entrées hors série (`numAct`) : l'ordre affiché reste 1, ⌂, 2, 3, 4. `sequences.js?v=26`.

**À vérifier (enseignant, sur un mBot)**
- Le lutin et le mBot partagent-ils bien la variable `Vitesse` en mode Live ? Sinon, passer par des messages (« envoyer à tous ») reçus par le mBot.
- Libellés exacts des blocs mBlock 5 en français (« résultat de la reconnaissance », « avancer à la puissance … % »).

**Mémo** : pour ouvrir la fiche, retirer `, disponible: false` sur la ligne « Fiche d'activité 4 » de `activites/sequences.js`.

## 25 décembre 2026 — Ménage sur GitHub (Claude, accord de l'enseignant)

- Anciens dépôts `Site-internet` et `Projet-jeu-video-4e` : suppression décidée, contenu comparé et repris ici. Les anciennes adresses ne sont pas redirigées (jamais données aux élèves). **Seul dépôt à utiliser : `Site-Internet-Technologie-Vauban`.**
- Retirés d'ici : 5 branches `claude/…` déjà intégrées à `main`, 22 captures de test (recréées par `vaublocks/tests/test-cablage.py`, ne pas les déposer).

## 25 décembre 2026 — 3e « Programmer un robot » : activités 2 et 3, travail à la maison SysML (Claude) — tout est grisé en attendant l'accord de l'enseignant

**Fait**
- Activité 2 « Suivre une ligne » (TP noté) : `activites/3e/programmer-un-robot/activite-2-suivi-de-ligne/fiche-activite-2.pdf`.
- Activité 3 « Éviter les obstacles » (TP noté, ancien titre « Mesurer une distance ») : `activite-3-mesure-de-distance/fiche-activite-3.pdf`.
- Travail à la maison « Le mBot en SysML » : `maison-sysml/fiche-sysml.pdf` et l'application `maison-sysml/mbot-sysml.html` (glisser-déposer des diagrammes des cas d'utilisation et des blocs internes). Les QR codes de la fiche ouvrent `#etape1` et `#etape2`.
- Synthèse de la séquence annoncée en grisé (PDF prêt, remis dans la conversation, pas déposé).
- `activites/activites.js` (v5) : une fiche ou une ressource avec `disponible: false` s'affiche grisée « bientôt disponible », sans lien.
- `activites/sequence.html` et `index.html` : champs facultatifs `etiquette` et `puce` pour une entrée hors activités numérotées (ici « Travail à la maison », puce ⌂), non comptée dans le nombre d'activités. `sequences.js` v24.
- Ce travail avait d'abord été envoyé par erreur sur l'ancien dépôt `Site-internet` ; il est reporté ici le même soir.

- Activité 1 : la vidéo de présentation (M_JHzd2nApQ) est remplacée par deux vidéos choisies par l'enseignant : « Magnetic Navigation, by Kivnon » (suivi d'un circuit magnétique et étiquettes RFID) puis « Comment Amazon fait pour vous livrer le soir même » (BFM Tech, juin 2026). `sequences.js` v25.

**Mémo enseignant**
- **Ouvrir une fiche ou une ressource grisée** : dans `activites/sequences.js`, supprimer `, disponible: false` sur la ligne concernée, puis enregistrer. Lignes concernées : fiche d'activité 2, fiche d'activité 3, fiche du travail à la maison, application SysML. Pour la synthèse, déposer le PDF puis renseigner son `href`.
- **Afficher les corrections dans les applications** : ajouter `?prof` à la fin de l'adresse, avant le `#` s'il y en a un. Un bouton « Correction (enseignant) » apparaît sous chaque exercice.
  - Activité 1 : `https://mzv2026.github.io/Site-Internet-Technologie-Vauban/activites/3e/programmer-un-robot/activite-1-decouvrir-mbot/decouvrir-robot-mbot.html?prof`
  - Travail à la maison : `https://mzv2026.github.io/Site-Internet-Technologie-Vauban/activites/3e/programmer-un-robot/maison-sysml/mbot-sysml.html?prof` (ou `?prof#etape2`)
- **Dépôt public** : les PDF déposés restent accessibles à qui connaît leur adresse, même grisés. Les corrigés et les diaporamas enseignant (activités 2 et 3, défis de l'étape 4, SysML) ne sont jamais déposés.
- **Après une mise à jour** : si un changement n'apparaît pas, recharger la page sans le cache (Ctrl + F5, ou Cmd + Maj + R sur Mac).

**À vérifier sur le matériel**
- Signe de la puissance de M1 dans le bloc « activer le moteur » (corrigé du défi « plus en douceur » de l'activité 2) : −30 et −120 supposés pour faire avancer la roue gauche.
- Durées du contournement minuté (défi de l'activité 3) : quart de tour ≈ 0,4 s à vitesse 100.

## 25 décembre 2026 — VauPilot, logos de la famille, servomoteurs (Claude)

- **VauPilot**, nouvelle appli Bluetooth pour téléphone Android : tuile sur la page d'accueil, à côté des modèles 3D. Liaison validée par l'enseignant sur la vraie carte. Détail dans son journal.
- **Logos** : une icône par mot du slogan, de haut en bas (idée de l'enseignant). VauMaker : « Dessine. Imprime. Assemble. » ; VauBlocks : « Imagine. Câble. Programme. » ; VauPilot : « Connecte. Mesure. Pilote. » Versions pour fond sombre et PNG à jour ; icônes d'onglet inchangées. Les logos déjà collés dans des documents sont à remplacer.
- **Tutoriels** : fiche PDF de montage de deux servomoteurs FS5106R (`tutoriels/electronique-robotique/servomoteurs-fs5106r-montage.pdf`). Encadré « Montage à valider » à retirer de la page 1 après l'essai.

## 25 décembre 2026 — Mission Labyrinthe : outils de création, partie 1 terminée (Claude, fil « Réalisation du site technologie »)

- Quatre nouveaux outils (fonds, boutons, personnages et décors, sons), activité 3 revue, synthèse annoncée en grisé. Détail dans `projet-jeu-video-4e/JOURNAL_PROJET_MISSION_LABYRINTHE.md`.
- `activites/sequence.html` : bloc « Ce qu'il faut retenir » pour toute séquence qui a un champ `synthese`.

## 23 décembre 2026 — VAUBLOCKS : capteurs hors Grove, position de la ligne, essais (Claude, fil « Réalisation du site technologie »)

- Écran LCD corrigé d'après photo ; Maker Reflect, Gravity SEN0017 / SEN0147 (avec fiche d'étalonnage) et Sharp GP2Y0A41SK0F ajoutés ; catalogue de nouveau rangé par fonction ; position de la ligne de -80 à 80 (100 / -100 = ligne perdue) ; boutons rééquilibrés ; 7 modules de plus validés. Détail dans [`vaublocks/JOURNAL_VAUBLOCKS.md`](vaublocks/JOURNAL_VAUBLOCKS.md).

## 22 décembre 2026 (17 h) — VAUBLOCKS : contours Grove fidèles, cotes mesurées, console repliée (Claude, fil « Réalisation du site technologie »)

- Oreilles et demi-cercles découpés alternés sur toutes les cartes Grove ; télémètre, humidité du sol, RFID, barrette 3 capteurs et joystick aux cotes de l'enseignant ; console série repliée par défaut ; bargraphe validé. Détail dans [`vaublocks/JOURNAL_VAUBLOCKS.md`](vaublocks/JOURNAL_VAUBLOCKS.md).

## 22 décembre 2026 (16 h) — VAUBLOCKS : cotes Grove, écran LCD validé, colonne de droite allégée (Claude, fil « Réalisation du site technologie »)

- Modules Grove redessinés en multiples de 20 mm avec leurs oreilles de fixation ; écran LCD à l'horizontale (80 × 40) et validé sur la carte ; code Arduino replié et une seule barre de défilement dans la colonne de droite. Détail dans [`vaublocks/JOURNAL_VAUBLOCKS.md`](vaublocks/JOURNAL_VAUBLOCKS.md). Mis en ligne avec l'accord de l'enseignant.

## 22 décembre 2026 — Journal VauMaker séparé (Claude, fil « Réalisation du site technologie »)

- **Demande de l'enseignant** : un fil de discussion consacré à VauMaker, avec son propre journal. Les 25 entrées sur Maquette Designer / VauMaker, la galerie 3D et les supports imprimés (10 → 21 décembre) sont déplacées sans réécriture dans `maquette-designer/JOURNAL_VAUMAKER.md`, avec les tâches restantes correspondantes (anciens n° 10 à 12). Ce journal garde un renvoi ; `REPRISE.md` et le tableau de suivi donnent le lien.

## 21 décembre 2026 — VAUBLOCKS : essais sur la carte, moniteur, nouveaux modules (Claude, fil « Réalisation du site technologie »)

Journée consacrée à VAUBLOCKS ; détail dans [`vaublocks/JOURNAL_VAUBLOCKS.md`](vaublocks/JOURNAL_VAUBLOCKS.md). Tout a été mis en ligne sur `main` au fil des demandes de l'enseignant.
- **Téléversement intégré** (bouton « Téléverser », serveur de compilation sur le PC de l'enseignant) validé sur une vraie Uno ; 14 modules essayés avec succès.
- **Moniteur série et courbes** intégrés (fenêtre déplaçable, plein écran, export .csv, échelle 0/1), bouton « Vider la carte ».
- **Éditeur** : Copier / Coller, aide et image (PNG) au clic droit, zoom Ctrl + molette, sauvegarde automatique, cases blanches vides, « attendre » en secondes, encadrement « a < b < c », joystick X/Y en un bloc, servomoteur avec vitesse, sous-catégories par module.
- **9 nouveaux modules Grove** (microrupteur, interrupteur, touche tactile, présence d'eau, humidité du sol, son, DHT22, écran LCD, bargraphe), aussi dans **VauMaker** ; dessins et brochages des barrettes suiveuses corrigés d'après les photos de l'enseignant ; train avant directeur rangé dans les maquettes.
- Liens : page « Liens du site Vauban » et note « besoins d'hébergement » complétées (serveur de compilation, `tester-sur-mon-pc.bat`).
## 18 décembre 2026 (soir) — Tutoriels : suiveur de ligne PID mis à jour, diaporama ajouté (Claude, fil « Concours Robotique Francfort ») — mis en ligne à la demande de l'enseignant

- **Demande de l'enseignant** : corriger le lien internet dans le diaporama et le PDF, remplacer le tutoriel de la rubrique, prévenir le fil du site.
- **Lien corrigé** : VAUBLOCKS pointait vers l'ancienne adresse (`Site-internet`) ; il mène maintenant à `https://mzv2026.github.io/Site-Internet-Technologie-Vauban/vaublocks/`.
- **Remplacé** : `tutoriels/electronique-robotique/suiveur-de-ligne-pid.pdf` (12 pages, même nom de fichier ; seul le lien change).
- **Ajouté** : `tutoriels/electronique-robotique/suiveur-de-ligne-pid-diaporama.pdf` (12 diapositives) et son lien dans `tutoriels/index.html`. Le PowerPoint n'est pas déposé : il contient les notes de l'enseignant.
- **Confirmé par l'enseignant le 18 décembre** : ce diaporama est bien celui que l'on attendait de lui ; la tâche est retirée de la liste.
- Réglages Vbase, Kp et Kd : valeurs de départ calculées, **jamais essayées sur un vrai robot**.

## 18 décembre 2026 — Actionneurs : animation interactive de l'alternateur (Claude) — mis en ligne le 18 décembre à la demande de l'enseignant

- **Demande de l'enseignant** : ajouter dans la rubrique Actionneurs l'animation de l'alternateur réalisée le 8 décembre (création du champ par rotation, rôle des aimants et du cuivre, production d'électricité, phases d'attraction et de répulsion).
- **Nouveau fichier** `systemes-intelligents/actionneurs/alternateur.html` : page autonome (coupe animée rotor/stator, oscilloscope tension + champ, lampe, réglages vitesse / spires / type de rotor / triphasé, figer l'image et avancer de 1/16 de tour, bandeau des 4 phases, étapes, chaîne d'énergie, défis élèves). Ajouts pour le site : fil d'Ariane aux couleurs VAUBAN et paragraphe « Lien avec les actionneurs » (l'alternateur fait l'inverse d'un moteur).
- **Modifié** `systemes-intelligents/actionneurs/index.html` : carte « Animation interactive : l'alternateur » sous les panneaux existants, avec lien vers la page.
- Testé : script sans erreur de syntaxe (node --check). Modèle simplifié (une paire de pôles, rotation ralentie, tensions indicatives), indiqué sur la page.

## 17 décembre 2026 — Réunion des deux dépôts (Claude)

- **Demande de l'enseignant :** un seul dépôt, `Site-Internet-Technologie-Vauban`, en vue d'un hébergement sur un serveur interne.
- Contenu de `Site-internet` à la racine, contenu de `Projet-jeu-video-4e` dans `projet-jeu-video-4e/` ; historique des deux dépôts conservé.
- Liens entre les deux parties rendus relatifs : ils fonctionneront aussi sur le futur serveur, quelle que soit son adresse.
- Les numéros de PR cités dans les journaux renvoient aux anciens dépôts. Supabase est inchangé.

## 17 décembre 2026 (soir) — 4e : fiche élève de la séquence IA déposée, séquence toujours grisée (Claude)

- **Demande de l'enseignant** : faire les PDF de l'activité 1 (mise en page revue) et mettre le site à jour.
- **Fichier** `activites/4e/comprendre-ia/activite-1-apprentissage/fiche-activite-1.pdf` (2 pages A4), lien renseigné dans `sequences.js` (`?v=12`). Le corrigé n'est pas déposé : dépôt public.
- La séquence reste grisée (`disponible: false`). **Pour l'activer** : supprimer cette ligne et augmenter le numéro de version.

## 17 décembre 2026 — 4e : séquence sur l'intelligence artificielle, grisée (Claude)

- **Demande de l'enseignant** : ajouter la séquence sur le site, en grisé et non consultable ; il dira quand l'activer. Pas de numéro de séquence pour le moment.
- **Nouveau champ** `disponible: false` dans `activites/sequences.js` : carte grise « Bientôt disponible » sans lien, page de séquence fermée même par son adresse directe. `sequences.js?v=11`.
- **Séquence** `comprendre-ia` (4e, environ 2 h, en binômes). La fiche n'est pas déposée, car le dépôt est public ; elle est conservée avec son corrigé par l'enseignant.
- **Pour l'activer** : déposer la fiche élève dans `activites/4e/comprendre-ia/activite-1-apprentissage/`, renseigner son `href`, supprimer la ligne `disponible`, augmenter le numéro de version.

## 15 décembre 2026 — Tutoriels : premier document en ligne (Claude)

- Demande de l'enseignant : mettre le tutoriel du robot suiveur de ligne (correcteur PID) en PDF dans la rubrique Tutoriels.
- Fichier `tutoriels/electronique-robotique/suiveur-de-ligne-pid.pdf` (12 pages, 4e et 3e), lien dans la carte « Électronique et robotique » de `tutoriels/index.html`.
- Contenu : principe P / I / D, choix du capteur, câblage Uno + shield Grove, programme VAUBLOCKS, réglage, dépannage, arrivée du défi 1. Réglages de départ **non testés sur un vrai robot**.
- Convention proposée : un sous-dossier par thème (`tutoriels/<theme>/`).

## 15 décembre 2026 — Bilan et tâches restantes, tous projets (Claude)

Les trois projets sont liés : le site VAUBAN héberge les séquences et la galerie de Mission Labyrinthe ; VAUBLOCKS sert à câbler la manette de la partie 2 ; le site Mission Labyrinthe (dépôt Projet-jeu-video-4e) gère les comptes, les validations, le dépôt des jeux et le vote. Journaux : [Mission Labyrinthe](https://github.com/MZV2026/Site-Internet-Technologie-Vauban/blob/main/projet-jeu-video-4e/JOURNAL_PROJET_MISSION_LABYRINTHE.md) · [VAUBLOCKS](vaublocks/JOURNAL_VAUBLOCKS.md).

### Où on en est
| Chantier | État |
|---|---|
| Mes séquences en cours | 3e « Programmer un robot » (activités 1 à 3) ; 4e Mission Labyrinthe partie 1 (activité 1 complète : fiche, cahier des charges, jeu exemple jouable, quiz) et partie 2 (structure, VAUBLOCKS en ressource, activité 4 galerie) ; pages 5e EIST et musée 4e raccordées. |
| Galerie Mission Labyrinthe | Page publique en ligne (`galerie/`) ; **affiche « Galerie en préparation » tant que la mise en service n'est pas faite**. |
| VAUBLOCKS | Maquette « Manette joystick » dessinée et orientée comme la vraie ; tests câblage et générateur 28/28. Toujours pas d'essai sur carte. |
| Maquette Designer | En cours : supports moteur, roues de la classe et galerie des modèles 3D en ligne ; roues folles et essais d'impression en attente. |

### Tâches restantes (dans l'ordre)
1. **Mise en service de la galerie** (reportée faute de temps) : exécuter `supabase/2026-12-15_galerie.sql`, déployer la fonction `galerie-vote` (Verify JWT désactivé), fusionner la PR #31 du dépôt Projet-jeu-video-4e, tester dépôt → publication → vote ; prévenir le référent RGPD avant d'ouvrir le vote aux familles. Procédure détaillée dans le journal Mission Labyrinthe.
2. **Interfaçage manette ↔ jeu Scratch** (Mission Labyrinthe partie 2) : choisir la solution avec l'enseignant.
3. **Essai sur carte Arduino** des programmes VAUBLOCKS (protocole matériel puis manette réelle).
4. **Fiches d'activités** manquantes : Mission Labyrinthe partie 1 (activités 2 et 3) et partie 2 (activités 1 à 4), au format de la fiche 1 ; leurs liens sont à renseigner dans `activites/sequences.js`.
5. **Barème** de Mission Labyrinthe (probablement sur 40).
6. Rubriques à cadrer : Robotique et projets, Tutoriels ; illustrations des capteurs à l'échelle.

## 15 décembre 2026 — Galerie Mission Labyrinthe (Claude)
- Nouvelle page `galerie/index.html` (lien direct : https://mzv2026.github.io/Site-Internet-Technologie-Vauban/galerie/) : jeux publiés regroupés par classe avec filtres, lecteur Scratch intégré (même moteur que le jeu exemple, croix tactile sur téléphone), vote « une voix par navigateur » via la fonction Supabase `galerie-vote` (30 voix par heure au plus depuis une même connexion), résultats avec rangs quand l'enseignant les rend visibles, aperçu enseignant avec `?essai=<id>`.
- Séquence « Mission Labyrinthe 2 » : activité 4 « La galerie : présenter son jeu et voter » (`activites/sequences.js`, version 10).
- Vérifié avec un Supabase simulé (12 vérifications) ; dépend de la PR #31 du dépôt Projet-jeu-video-4e et de sa mise en service (script SQL + fonction).

## 14 décembre 2026 — 4e « Mission Labyrinthe » découpé en deux séquences, jeu allégé, cahier des charges en une image

- **Deux séquences** (demande de l'enseignant), chacune avec son identité graphique :
  - `mission-labyrinthe` — **Mission Labyrinthe 1 : du cahier des charges à l'univers graphique du jeu** (violet / jaune, motif pixels) : activité 1 « Du cahier des charges au synoptique », activité 2 « Recenser les tâches et planifier », activité 3 « Réaliser l'univers graphique du jeu » (écrans, labyrinthe, personnages ; nouveau dossier `activite-3-realisation-graphique/`).
  - `mission-labyrinthe-joystick` — **Mission Labyrinthe 2 : programmer le jeu et le piloter avec un joystick** (bleu nuit / orange, motif circuit) : activité 1 « Programmer et tester le jeu dans Scratch » (ancien dossier `activite-3-programmation/` déplacé), activité 2 « Diriger le personnage avec un joystick » (Arduino), activité 3 « La chaîne d'information du système ». Dossier `activites/4e/mission-labyrinthe-joystick/`.
  - Ancien dossier `activite-4-tests-validation/` supprimé (il ne contenait qu'un LISEZMOI) : les tests et la validation sont dans l'activité 1 de la partie 2. Durées des deux séquences à renseigner.
- **Jeu exemple allégé** : les quatre musiques (un WAV et trois MP3) réencodées en MP3 64 kbit/s, 44,1 kHz, sans métadonnées : le fichier passe de 27 Mo à 6,4 Mo ; texte de la page mis à jour.
- **Cahier des charges en une image** : affiche de l'enseignant (`cahier-des-charges-en-une-image.jpg`, JPEG 1199 × 1312, 0,5 Mo) ajoutée en 2e ressource de l'activité 1 ; le PDF devient « Cahier des charges détaillé ».
- `sequences.js?v=8`. Vérifié (Chrome, fichiers locaux) : 3 séquences en 4e, pages des deux séquences, liens de l'activité 1, aucune erreur JavaScript.
- **Complément (14 décembre, soir)** : durées renseignées (partie 1 : environ 6 h ; partie 2 : environ 9 h) ; VAUBLOCKS ajouté en ressource des activités 2 et 3 de la partie 2 ; nouvelle maquette « Manette joystick » dans VAUBLOCKS (voir `vaublocks/JOURNAL_VAUBLOCKS.md`) ; `sequences.js?v=9`.

## 14 décembre 2026 — 4e « Mission Labyrinthe » : activité 1 complétée, jeu exemple jouable en ligne

- **Dossier `activites/4e/mission-labyrinthe/activite-1-cahier-des-charges/`** : fiche d'activité 1 (`fiche-activite-1.pdf`, 2 pages A4), cahier des charges du jeu v2 (`cahier-des-charges-jeu-labyrinthe.pdf`), jeu Scratch de l'enseignant (`jeu-exemple-labyrinthe.sb3`, 27 Mo) et page `jeu-exemple.html` : écran façon borne d'arcade aux couleurs de la séquence ; un clic charge le jeu et le lance directement (lecteur TurboWarp intégré, `turbowarp.org/embed?autoplay&project_url=…`), boutons Recommencer et Plein écran, rappel des flèches, consigne d'observation et lien de téléchargement du .sb3 en secours.
- **`activites/sequences.js`** : liens de la fiche, du jeu exemple (en premier) et du cahier des charges renseignés ; `sequences.js?v=7`.
- **Limites** : le lecteur dépend du site turbowarp.org (à vérifier depuis le réseau du collège) ; le jeu pèse 27 Mo, surtout à cause de trois musiques (dont un WAV de 9,7 Mo), chargés seulement au clic.

- **Complément (14 décembre)** : le jeu exemple tourne désormais directement dans la page (moteur TurboWarp « scaffolding » 0.4.0 chargé depuis jsDelivr), ce qui permet une **croix directionnelle et une touche Espace à l'écran** sur téléphone et tablette (affichées seulement sur écran tactile) ; mode plein écran revu (fonctionne aussi sur iPhone, croix à droite en paysage, sous le jeu en portrait), barre de progression du chargement ; si le moteur ne se charge pas, retour automatique au lecteur TurboWarp en ligne (sans croix). Vérifié avec un moteur simulé (portrait, paysage, ordinateur) ; essai réel sur téléphone à faire.

## 13 décembre 2026 — 3e « Programmer un robot » : activités 2 et 3, fiches en nouvel onglet

- **Activités 2 et 3 préparées** dans `activites/sequences.js` : « Suivre une ligne » (TP suivi de ligne) et « Mesurer une distance » (TP mesure de distance), fiches « bientôt disponibles » ; dossiers `activite-2-suivi-de-ligne/` et `activite-3-mesure-de-distance/` créés avec un `LISEZMOI.md`.
- **Fiches d'activité et PDF ouverts dans un nouvel onglet** (`activites/activites.js`, toutes les séquences) ; scripts appelés en `sequences.js?v=5` et `activites.js?v=3`.
- **Fiche de l'activité 1 mise à jour** : partie 4 sans relevé des valeurs du module (vu en activité 2), cadre de réponse agrandi pour le schéma et l'explication ; cadre de la partie 3 agrandi.
- Vérifié (Chrome, fichiers locaux) : 3 activités affichées, fiche de l'activité 1 en nouvel onglet, aucune erreur JavaScript.
- **Complément** : fiche de l'activité 1, tableau des compétences réduit à environ 1 cm de haut (5,5 pt) au profit de la vue éclatée.
- **Complément (14 décembre)** : tableau des compétences remis en 6 pt avec les repères de 3e (environ 1 cm de moins qu'à l'origine) ; plus de place au-dessus des lignes pointillées de réponse.
- **Complément (14 décembre)** : application de l'activité 1, vignette « Moteurs » de l'étape 4 remplacée par le motoréducteur jaune du mBot (vue éclatée de la notice).
- **Complément (14 décembre)** : « Extrait de la notice du mBot » (PDF sur Pearltrees) ajouté en 2e ressource de l'activité 1 ; `sequences.js?v=6`.

## 12 décembre 2026 — 3e : séquence « Programmer un robot » (mBot)

- **Demande de l'enseignant** : intégrer en 3e la séquence 3 « Programmer un robot », sur le même modèle que les séquences de 4e.
- **`activites/sequences.js`** : nouvelle séquence `programmer-un-robot` (3e, « Séquence 3 », en binômes ; identité bleu nuit #163b5c, accent jaune #f6c200, motif circuit, nouvelle icône robot). Activité 1 « Découvrir le robot mBot » : fiche d'activité (PDF) et 5 ressources (application, notice mBot de l'académie de Bordeaux, Pearltrees de l'activité, vidéo de présentation, mBlock en ligne).
- **`activites/activites.js`** : icône `robot` ajoutée ; scripts appelés en `?v=2` dans `activites/index.html` et `activites/sequence.html` pour forcer la mise à jour.
- **Dossier `activites/3e/programmer-un-robot/activite-1-decouvrir-mbot/`** : `fiche-activite-1.pdf` (fiche élève, 2 pages) et `decouvrir-robot-mbot.html` (application en 4 étapes : vue éclatée et classement par fonction, animation du capteur à ultrasons avec mode continu, animation du module de suivi de ligne, construction de la chaîne fonctionnelle avec vérification et impression A4 paysage ; correction avec `?prof`), avec un `LISEZMOI.md`. Le diaporama de l'enseignant (corrections) n'est pas publié.
- **Vérifié** (Chrome, fichiers locaux) : niveau 3e et carte de la séquence, page de séquence (1366 px et 390 px), liens internes de la fiche et de l'application, retour de l'application vers la séquence, aucune erreur JavaScript. Liens externes non ouverts.
- **Complément** : durée de la séquence « Programmer un robot » fixée à 6 h (donnée par l'enseignant) ; `sequences.js` appelé en `?v=3`.
- **Complément** : ressources de l'activité 1 réduites à la vidéo de présentation puis à l'application (notice, Pearltrees et mBlock retirés à la demande de l'enseignant) ; `sequences.js` appelé en `?v=4`.
- **Complément** : fiche d'activité mise à jour (tableau des compétences en 6 pt et raccourci ; renvois des parties vers les étapes de l'application et vers mBlock).
- **Complément** : fiche d'activité remise en page (colonne des compétences élargie, problématique à écrire par l'élève, tableau 1 plus haut, vue éclatée agrandie).

## 12 décembre 2026 — Rubrique renommée « Mes séquences en cours »

- Titre choisi par l'enseignant (mélange de « Mes séquences » et de « en cours »), à la place de « Mes activités ».
- Modifié : tuile de l'accueil (« MES SÉQUENCES EN COURS », sous-titre « Fiches d'activité et ressources de ton niveau »), titre et onglet de la page, fils d'Ariane des pages de séquence, LISEZMOI. L'adresse reste `activites/` (aucun lien cassé).

## 12 décembre 2026 — Rubrique « Mes activités »

- **Demande de l'enseignant** : préparer la rubrique Mes activités pour déposer toutes ses séquences par niveau (5e, 4e, 3e) ; intégrer en 4e une séquence sur l'ensemble du projet jeu vidéo ; un dossier par activité contenant la fiche d'activité et les ressources ; une identité graphique par séquence.
- **Pages** :
  - `activites/index.html` : choix du niveau (5e / 4e / 3e, mémorisé dans l'adresse `#4e`), cartes de séquences (bandeau coloré avec motif et icône propres, problématique, nombre d'activités, durée, modalité) ; 3e : « arrivent bientôt ».
  - `activites/sequence.html?s=<id>` : page de séquence aux couleurs de la séquence (bandeau, problématique, notions, lien de projet), activités numérotées avec la **fiche d'activité** en évidence et la liste des **ressources** (icône par type : fiche, PDF, page, quiz, logiciel, vidéo, image) ; une ressource sans fichier s'affiche « bientôt disponible ».
  - Tuile « Mes activités » de l'accueil raccordée (`activites/`).
- **Données** : `activites/sequences.js` (le seul fichier à modifier pour l'affichage) ; mode d'emploi `activites/LISEZMOI.md`.
- **Dossiers** : `activites/<niveau>/<séquence>/<activité>/` créés pour chaque activité, avec un `LISEZMOI.md` qui dit quoi y déposer.
- **Séquences déjà raccordées** (déduites des pages existantes et du journal Mission Labyrinthe, titres et problématiques à valider par l'enseignant) :
  - 5e EIST « Ariane : comment évolue un objet technique ? » (identité bleu nuit, orbites, fusée) → page `5eEIST/evolution-fusee-ariane-5e.html` ;
  - 5e EIST « L'eau et ses changements d'état » (bleu, bulles, goutte) → page `5eEIST/activite-ebullition-eau-5e.html` ;
  - 4e « Mission Labyrinthe : concevoir et programmer un jeu vidéo » (violet arcade, pixels jaunes, manette), 4 activités : 1. Du cahier des charges au synoptique (quiz en ligne ; fiche, cahier des charges et jeu exemple à déposer), 2. Recenser les tâches et planifier, 3. Programmer le jeu dans Scratch (générateur de labyrinthes, Scratch), 4. Tester, corriger et présenter (validation finale sur le site du projet) ; le portail enseignant n'est pas affiché ;
  - 4e « L'évolution des objets techniques » (brun musée, vitrines, temple) → `4e/musee-objets-techniques.html`.
- Les pages existantes restent à leur adresse actuelle (aucun lien cassé).
- Vérifié en capture (Chrome, 1366 px et 390 px) : niveaux, cartes, pages de séquence, aucune erreur JavaScript. Liens externes non ouverts.

## 12 décembre 2026 — Charte graphique alignée sur vauban.lu

- **Demande de l'enseignant** : faire correspondre la charte graphique à celle de https://www.vauban.lu/.
- **Relevé** (styles calculés de la page d'accueil, dans le Chrome de l'enseignant via l'extension Claude) :
  - polices : **Asap** (titres, graisse 500) et **Fira Sans** (texte) ;
  - texte **#4c4143**, taupe **#9f8d83**, fond beige **#f2ebe5**, bleu des boutons et du bandeau **#006896**, jaune du bouton Menu **#fecc00** ;
  - couleurs des cycles : maternelle #e53157, élémentaire #982a58, collège #7fc6ca, lycée #008e96 ;
  - boutons arrondis, texte 14 px graisse 500.
- **Appliqué** au portail (`index.html`, `styles.css`), aux pages Systèmes intelligents (et sous-pages, fiches capteurs comprises), Tutoriels, Maquette Designer et VAUBLOCKS : Google Fonts remplacé (DM Sans / Manrope / Poppins → Fira Sans / Asap), turquoises → bleu Vauban (#006896, #005a82 au survol), bruns → #4c4143, fonds → #f2ebe5, jaunes → #fecc00 ; titres en graisse 600 au lieu de 800, sans lettres resserrées. Les barres de couleur des tuiles de l'accueil reprennent les couleurs lycée, collège et jaune.
- **Logo** : symbole et texte inchangés (d'après l'original de l'enseignant) ; seules les couleurs passent aux valeurs exactes de Vauban (#4c4143, #9f8d83, pistes #006896).
- **Non modifiés** : pages d'activités 4e et 5e EIST (identité propre), page de suivi, dessins des modules Grove (couleurs réelles du matériel).
- `styles.css?v=4`, scripts VAUBLOCKS `?v=20261212c`.

## 11 décembre 2026 — Logo du portail redessiné d'après l'original

- **Signalé par l'enseignant** (logo original fourni) : demi-cercles déformés et pistes électroniques visibles entre les deux demi-cercles.
- Symbole redessiné dans le logo SVG du bandeau, sur les 8 pages qui l'utilisent (accueil, Systèmes intelligents et ses 4 sous-pages, Tutoriels, Maquette Designer) :
  - deux vrais demi-anneaux de même rayon (64), chacun centré sur sa propre moitié, séparés par un espace de 5 unités, autour d'un trou circulaire (rayon 22, proportions de l'original) ; suppression du disque clair qui était posé par-dessus et déformait le trou ;
  - les six pistes turquoise s'arrêtent au bord extérieur de chaque demi-cercle : plus rien dans l'espace central ni dans le trou ;
  - couleurs, texte et séparateur inchangés.

## 11 décembre 2026 — Journal VAUBLOCKS séparé

- **Demande de l'enseignant** : un journal propre à VAUBLOCKS. Ses 31 entrées (28 novembre → 11 décembre) sont déplacées sans réécriture dans `vaublocks/JOURNAL_VAUBLOCKS.md` ; ce journal garde le suivi global, Maquette Designer, les bilans et l'accueil, avec un renvoi en tête. Le tableau de suivi reste commun et donne les deux liens.

## 11 décembre 2026 — Bandeau de VAUBLOCKS, tuile VAUBLOCKS activée, fiche des liens

- **Bandeau de VAUBLOCKS** (signalé : vide à droite) : remplacé par une petite barre de navigation, sans surcharge : pastille « Prototype en développement », lien « Aide » (vers le panneau « À savoir ») et lien « Espace Technologie » (retour à l'accueil du site). Sur téléphone, les liens passent sous le logo.
- **Accueil du site : tuile VAUBLOCKS activée** (demande de l'enseignant) : elle ouvre `vaublocks/`, avec la mention « Prototype ».
- **Fiche PDF « Liens directs des projets en cours »** (hors dépôt, remise à l'enseignant ; liste aussi enregistrée dans les documents du Project Claude) : site VAUBAN (accueil, suivi, journal, dépôt), VAUBLOCKS et ses ressources, Maquette Designer, Mission Labyrinthe (site élèves, portail enseignant, générateur, quiz, journal, dépôt), pages d'activités 4e et 5e EIST.

## 11 décembre 2026 — Bilan de la séance du 10 décembre et état des chantiers

Séance longue et productive : une vingtaine de publications sur `main`, chacune testée avant d'être poussée. Synthèse ci-dessous ; le détail figure dans les entrées du 10 décembre.

### VAUBLOCKS — où on en est

| Domaine | État | Vérifié |
|---|---|---|
| Câblage graphique | Shield d'après la vue de dessus du fabricant, carte Uno visible dessous (USB, jack) ; câbles Grove à 4 fils sans croisement jusqu'à 11 modules ; actionneurs au-dessus, capteurs sur les côtés, modules de même type regroupés | tests automatiques (Chrome, Blockly simulé) |
| Choix du montage | Modes « Maquettes » (liste à fournir) et « Libre » ; 5 menus par famille, rangés par fonction, aperçu à l'échelle au survol ; limite = connecteurs du shield (4 A + 7 D), 6 modules = simple repère | tests automatiques |
| Modules disponibles (13) | luminosité, température, potentiomètre, bouton, PIR, PIR miniature, ultrasons, joystick, DEL, buzzer, relais, servomoteur 180° (DF9GMS), servomoteur à rotation continue (FS90R) | dimensions Gotronic ou photo fabricant ; non testés sur carte |
| Blocs et code C++ | blocs bleus selon le montage, broche affichée dans chaque bloc ; conflits de broches refusés ; variables (bool / int / float) ; bibliothèque Servo | générateur 23/23, syntaxe C++ vérifiée (g++) |
| Ressources | `vaublocks/conception/RESSOURCES.md` (Gotronic, Seeed Studio, règle de lecture des cotes) ; `BLOCS_RETROUVES.md` (inventaire ChatGPT comparé à l'application) ; `vaublocks/grove-modules.js` (modules partagés) | — |

### Maquette Designer — nouveau

- Prototype en ligne (tuile de l'accueil raccordée) : châssis 2D de robot à l'échelle, 4 gabarits, perçages et découpes, composants dessus / dessous, vérifications, exports STL / SVG / impression 1:1, projet enregistrable.
- Vérifié : 45 plaques générées (maillages fermés), parcours complet dans Chrome. **Pas encore essayé** : impression 3D, découpe laser, gabarit papier.

### En attente de l'enseignant

- Liste des maquettes (mode « Maquettes ») et photos pour leur interface.
- Composants supplémentaires pour Maquette Designer (batteries, roues, roues folles…) avec liens Gotronic ou photos avec règle.
- Mesures à confirmer : hauteur du relais, roue Ø 65 (largeur), roue folle Ø 25, coupleur 4 AA à plat.
- Essai en ligne de la catégorie Variables avec le vrai Blockly.

### Prochaines étapes proposées

1. Protocole de test matériel puis essai sur carte Arduino (luminosité + DEL, puis un module par famille) : point de passage obligé avant de qualifier un module de « vérifié ».
2. Blocs de calcul (+, −, ×, ÷) et « répéter … fois », utiles avec les variables.
3. Modules suivants : écran LCD, interrupteur, touche tactile, capteurs « à venir ».
4. Maquette Designer : composants supplémentaires, puis lien avec le montage VAUBLOCKS.
5. Modes UPLOAD puis LIVE, après la validation matérielle.

## 28 novembre 2026 — Mise en place du suivi global

- Lecture de la page d'accueil actuelle du dépôt.
- Constat : l'accueil présente déjà les rubriques, mais VAUBLOCKS, Mes activités, Robotique et projets et Maquette Designer sont encore indiqués comme à venir ou non raccordés.
- Création d'une branche de développement séparée : `feature/vaublocks-catalogue-integration`.
- Décision de tenir un suivi global du site, et non un suivi limité à VAUBLOCKS.
- Création de `suivi-projet.html` comme tableau de bord de l'avancement.
- Les pages et contenus internes des autres rubriques restent à auditer : leur état détaillé n'est pas encore établi.


## État initial des chantiers

- **Portail d'accueil :** prototype existant ; raccordements, contrôles et finitions à réaliser.
- **Systèmes intelligents et connectés :** contenu à inventorier et auditer.
- **VAUBLOCKS :** prototype et cahier des charges existants ; conception des composants et blocs avancée ; catalogue exact, fiches JSON, configurateur, génération de code et tests à poursuivre.
- **Mes activités :** organisation et contenu à définir.
- **Robotique et projets :** projets et ressources à inventorier puis organiser.
- **Maquette Designer :** projet prévu, conception et développement à réaliser.
- **Tutoriels :** ressources à inventorier, classer et publier.
