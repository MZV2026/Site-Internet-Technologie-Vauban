# Journal de bord — VAUBLOCKS

**Application :** https://mzv2026.github.io/Site-Internet-Technologie-Vauban/vaublocks/  
**Dépôt :** MZV2026/Site-Internet-Technologie-Vauban (dossier `vaublocks/`)  
**Tableau de suivi (commun au site) :** https://mzv2026.github.io/Site-Internet-Technologie-Vauban/suivi-projet.html  
**Journal du site internet :** [`JOURNAL_PROJET.md`](../JOURNAL_PROJET.md)

Ce journal suit la plateforme de programmation par blocs VAUBLOCKS (Arduino Uno R3 + Grove Base Shield V2) : câblage graphique, modules Grove, blocs, génération du code, tests et charte graphique. Les entrées antérieures au 11 décembre 2026 ont été déplacées depuis le journal du site, sans modification.

## Tâches restantes VAUBLOCKS (mise à jour : 1er janvier 2027)

1. **Maquette « Manette joystick »** : essai dans l'interface réelle (vrai Blockly) avec la manette en main.
2. **Interfaçage manette ↔ jeu** (Mission Labyrinthe partie 2) : solution retenue le 15 décembre = mode Scène « avec la carte » (programme pont Arduino + liaison USB Web Serial, pupitre virtuel sans carte) ; **essayé avec la vraie manette le 23 décembre** : valeurs, sens des axes et les deux boutons validés. Déplacement du lutin confirmé le 23 décembre au soir.
3. **Essai sur carte Arduino** (protocole `vaublocks/tests/PROTOCOLE_ESSAIS_CARTE.md`) — **validés du 19 au 23 décembre** sur la Uno avec le téléversement intégré : DEL, luminosité, joystick X/Y, température, PIR miniature, ultrasons, bouton, potentiomètre, buzzer, afficheur 4 digits, contrôleur de moteurs, microrupteur, interrupteur, touche tactile, DHT22, bruit, présence d'eau, humidité du sol, écran LCD, bargraphe, relais, barrettes 3 et 5 capteurs, Maker Reflect, SEN0147, Sharp ; manette en mode Scène. **Validés le 24 décembre** : bloc « répéter … fois », ultrasons, DHT22 et Sharp en mode Scène, Maker Line (sortie AN), shield de puissance MDD10 avec le shield Grove au-dessus, Maker Drive avec les blocs de déplacement. **Restent** : SEN0017 (carte et scène), RFID, servomoteur avec vitesse sur un servomoteur de meilleure qualité (le DF9GMS saccade même avec l'exemple « balayage »).
4. **Maquettes** : barrière automatisée (31 décembre) et abribus (1er janvier) faites d'après ses modèles SolidWorks, à essayer sur les vraies maquettes ; autres maquettes : attendre ses modèles.
5. **micro:bit V2** : intégrée le 28 décembre (MicroPython, envoi par USB sans serveur), seule ou avec le BitMaker V2, la REKA:BIT ou la SUMO:BIT. **Validés sur la vraie carte le 28** : étape 1 avec le BitMaker, radio entre deux cartes avec les blocs « lorsque… ». **Restent à essayer** : REKA:BIT (pas encore de retour de l'enseignant), SUMO:BIT (carte disponible début janvier), autres blocs propres à la micro:bit (essais 39 à 42 du protocole). Ensuite : autres modules Grove un par un (DHT22, PIR…).
6. **Modules suivants** : écran LCD, interrupteur, touche tactile **faits le 21 décembre** (avec microrupteur, présence d'eau, humidité du sol, son, DHT22, bargraphe) ; bloc « répéter … fois » **fait et validé le 24 décembre**. Autres montages avec la carte Uno annoncés par l'enseignant : attendre ses références.
   **Suiveur de ligne** : essai de l'enseignant prévu sur un robot avec la barrette 3 capteurs, le shield de puissance et les blocs de déplacement ; puis PID (réglage de Kp et Kd, distance d'arrêt).
7. **Mode Scène** : voir la liste « ce qui n'est pas encore pris en charge » ci-dessous.
8. **Téléversement transparent (UPLOAD)** — **développé et essayé avec succès sur une vraie Uno le 19 décembre** (serveur lancé sur le PC de l'enseignant) ; **reste : faire installer le serveur de compilation au lycée (pas avant mi-janvier)** par le service informatique (`vaublocks/serveur-compilation/LISEZMOI.md`), renseigner son adresse (`VB_SERVEUR`), puis essai sur carte. **Mode LIVE** (capteurs en direct pendant le programme) : déjà possible dans le mode Scène « avec la carte ».
9. **Mode avancé** (idée de l'enseignant, 19 décembre ; **pas prioritaire**, bouton grisé « Bientôt » depuis le 24 décembre) : programmer sans passer par l'affectation des entrées / sorties ni le câblage graphique ; le **port se choisit directement dans chaque bloc** (ex. « allumer DEL sur [D4 ▾] », « luminosité sur [A0 ▾] »). À concevoir : liste des ports proposés selon le type de module (analogique, numérique, I²C), contrôle des conflits de broches dans le code, passage d'un mode à l'autre sans perdre le programme.
10. **Lien avec VauPilot** (appli Bluetooth) : prochaine étape. Module HC-05 sur la prise UART et blocs de dialogue avec l'appli ; voir [`appli-bluetooth/JOURNAL_VAUPILOT.md`](../appli-bluetooth/JOURNAL_VAUPILOT.md).
11. **Carte 16 servomoteurs PCA9685** : à essayer sur la vraie carte, avec une alimentation séparée pour les servomoteurs (UBEC 5 V ou 4 NiMH).
12. **Émetteur et récepteur infrarouges** (27 décembre) : à essayer sur la carte (essais 35 et 36 du protocole).
13. **« Vider la carte » avec un afficheur** : **écran LCD validé le 27 décembre** ; restent l'afficheur 4 digits et le bargraphe (essai 38 du protocole).

## Règles de mise à jour (communes au site)

1. Ajouter une entrée datée à chaque séance de travail significative.
2. Noter les fichiers créés ou modifiés et les décisions prises.
3. Ne passer une tâche à « terminée » qu'après vérification.
4. Distinguer les éléments documentés, déduits et testés sur le matériel.
5. Actualiser en même temps le tableau de bord HTML et ce journal.
6. Dimensions des modules Grove : d'abord la fiche produit Gotronic, sinon le wiki Seeed Studio (système Grove). Liste des sources : `vaublocks/conception/RESSOURCES.md`.
7. Ordre du journal : la liste « Tâches restantes » en tête (tenue à jour), puis les entrées datées **du plus récent au plus ancien** — ajouter chaque nouvelle entrée juste sous le titre « Journal ».

## Mode Scène — ce qui n’est pas encore pris en charge (liste à tenir à jour)

*Mise à jour : 12 décembre 2026. Quand un élément est développé, le retirer de cette liste et le noter dans l’entrée datée correspondante.*

### Ouverture des projets Scratch (.sb3) : blocs ignorés à l’ouverture
Les blocs ci-dessous sont retirés à l’ouverture ; la barre d’état en donne la liste pour chaque projet. Les scripts qui commencent par un de ces blocs sont ignorés en entier.

| Famille Scratch | Blocs concernés |
|---|---|
| Clones | créer un clone de…, quand je commence comme un clone, supprimer ce clone |
| Listes | tous les blocs de listes (ajouter, supprimer, insérer, remplacer, élément, longueur, contient, montrer / cacher la liste) |
| Mes blocs | blocs personnalisés (définir…, appel du bloc) |
| Capteurs | demander … et attendre, réponse, … de (propriété d’un autre lutin), date et heure, jours depuis 2000, volume sonore du micro, nom d’utilisateur, mode glissable, couleur … touche couleur … ? |
| Événements | quand l’arrière-plan bascule sur…, quand (volume sonore / chronomètre) > … |
| Mouvement | glisser en … secondes à (lutin / position aléatoire / pointeur) |
| Apparence | effets graphiques (couleur, fantôme, mosaïque…), effacer les effets, avancer / reculer de … couches |
| Son | effets sonores (hauteur, panoramique), annuler les effets |
| Opérateurs | lettre … de …, longueur de …, … contient … ?, fonctions mathématiques (valeur absolue, racine, sin, cos, arrondi inférieur…) |
| Extensions | stylo, musique, détection vidéo, synthèse vocale, traduction, et toutes les autres |

### Blocs traduits de façon approchée
- « penser … » devient « dire … » (bulle de parole et non de pensée).
- « envoyer à tous … et attendre » devient « envoyer à tous … » (le script n’attend pas la fin des scripts déclenchés).
- « stop autres scripts dans le lutin » devient « stop ce script ».
- « aller à l’arrière-plan » (couche) devient « aller au premier plan ».
- « (numéro / nom) du costume » et « (numéro / nom) de l’arrière-plan » donnent toujours le numéro.
- Les variables « pour ce lutin uniquement » deviennent des variables communes à tous les lutins.
- Les scripts de la scène Scratch sont placés dans un lutin invisible « Scène (scripts) » (VAUBLOCKS n’a pas de scripts propres à l’arrière-plan).
- Les moniteurs de variables : toutes les variables s’affichent en haut à gauche de la scène (pas de choix « afficher / cacher », pas de curseur ni de grand affichage).
- Projets Scratch 2 (.sb2) et projets en ligne (lien scratch.mit.edu) : non pris en charge.

### Fonctions du mode Scène encore absentes (même sans Scratch)
- Clones, listes, blocs personnalisés, stylo.
- Scripts propres à l’arrière-plan.
- Éditeur de dessin (costumes et arrière-plans) et éditeur de sons : on importe des images et des sons.
- Effets graphiques et effets sonores, « demander et attendre ».
- Lien avec la carte : **fait le 15 décembre pour l’Arduino Uno / Nano** (voir l’entrée du jour) ; restent la micro:bit, et dans la scène les modules qui demandent de compléter le programme pont : télémètre à ultrasons, DHT22, RFID, servomoteurs, moteurs, afficheur 4 digits, écran LCD, bargraphe. Joystick et bouton essayés sur une vraie Uno le 23 décembre.

# Journal — du plus récent au plus ancien

## 1er janvier 2027 — Maquette de l'abribus connecté (Claude, demandes de l'enseignant)

- **Maquette `abribus`** refaite d'après les captures du modèle SolidWorks de l'enseignant : PIR miniature (D5), capteur de luminosité (A0), 3 DEL (D8, D7, D6), écran LCD à rétroéclairage de couleur (I2C). Modules confirmés par l'enseignant ; ports proposés par Claude. Toit vu de dessus en haut, abribus vu de face en bas ; cotes estimées d'après la taille de la Uno (socle de 200 × 80 mm environ). Aucun croisement de câbles avec ces ports. Pas proposée en mode Scène (écran LCD).
- **Travail enregistré avec une ancienne version d'une maquette** : complété à l'ouverture (`completerMaquette`), ports gardés. Cause du défaut signalé par l'enseignant : la sauvegarde automatique rechargeait l'abribus provisoire.
- **Arduino Uno choisie automatiquement** avec une maquette ; les autres cartes sont refusées avec un message qui propose le mode Libre (demande de l'enseignant).
- Nouveaux réglages des maquettes : `dep` (départ du câble à côté du connecteur), `null` en hauteur dans `via`, `sansLegende`, `delBlanche`.
- **Affichage vérifié par l'enseignant le soir même** (« tout fonctionne »). Rien d'essayé sur la vraie maquette (essai 43).
- Test : `tests/test-maquette-abribus.py`.

## 1er janvier 2027 — Bloc « l'IA voit une plaque » (Claude)

- Bloc `vb_plaque` (autorisée / refusée), visible seulement dans les missions 10 et 11 de la barrière (maquette `barriere-plaque`). Le programme lit A, R ou 0 sur la liaison USB à 9600 bauds ; sans nouvelles de l'ordinateur pendant 3 secondes, la carte considère qu'il n'y a pas de plaque.
- `vaublocks-moniteur.js` : envoi d'un message à la carte (`VBMoniteur.ecrire`).
- Code généré compilé et exécuté sur une carte simulée ; à essayer sur la vraie Uno.

## 31 décembre 2026 — Maquette de la barrière automatisée (Claude)

- Deux maquettes : `barriere` (bouton D2, servomoteur DF9GMS D3, DEL rouge D6, DEL verte D7) et `barriere-passage` (capteur de passage D5 en plus). Socle de 120 × 90 mm, positions d'après le modèle SolidWorks de l'enseignant ; barrière fermée à 0°, ouverte vers 90°.
- Noms des modules et affectation donnés par la maquette (`noms`, `ports`) ; câbles du bouton et du servomoteur qui contournent le socle (`via`), demande de l'enseignant ; avertissement de croisement gardé.
- Nouveau module : Grove IR Distance Interrupter v1.2 (`irdist`, bloc « détecte un passage »), et sa version debout dans son support (`irdistd`). Servomoteur couché vu de côté : `servocote`.
- Affichage « missions » (`?missions`) pour la page de la barrière ; il ne touche pas à la sauvegarde habituelle de VAUBLOCKS.
- Test : `tests/test-maquette-barriere.py`. Rien d'essayé sur la vraie carte. Non proposée en mode Scène (servomoteur).

## 29 décembre 2026 — VAUBLOCKS : suiveur de ligne sur la REKA:BIT

- **Capteur suiveur de ligne ajouté à la REKA:BIT** (demande de l'enseignant), sur P0, P1, P2, P13 et P15, avec le bloc existant. Testé sur carte simulée seulement.
- **Deux capteurs Grove, un seul bloc** (décision de l'enseignant, qui a les deux) : Line Finder et Infrared Reflective Sensor donnent tous deux 1 sur le noir et 0 sur le blanc. Le Line Finder est prévu pour 5 V (Uno, SUMO:BIT) ; l'Infrared Reflective Sensor accepte 3,3 à 5 V : c'est lui qu'il faut sur la REKA:BIT, dont les prises Grove sont en 3,3 V.
- Envoyés par un autre fil le même jour (voir les commits `63e6c14` et `c495641`) : blocs du ruban Grove de 30 DEL ; correction du logo tactile de la micro:bit (`was_touched` n'existe pas dans MicroPython 2.1.2, remplacé par `is_touched`).
- Fichiers : `vaublocks-microbit.js`, `index.html`, `tests/test-microbit-cartes.py`.

## 28 décembre 2026 — VAUBLOCKS : la micro:bit et ses cartes d'extension

- **Micro:bit V2 programmée dans VAUBLOCKS** : les blocs sont traduits en MicroPython (`vaublocks-microbit.js`) et envoyés par USB depuis Chrome ou Edge, sans serveur de compilation (`microbit/`, licences dans `microbit/LICENCES.md`).
- **Étape 1, validée par l'enseignant sur la vraie carte** : BitMaker V2 redessiné d'après ses photos, modules DEL, bouton, luminosité, etc.
- **Étape 2** : choix « Carte seule », blocs propres à la carte avec les noms et couleurs de MakeCode (affichage, dessin à cliquer, boutons, gestes, sons, radio), blocs « lorsque… » (demande de l'enseignant). **Radio entre deux cartes validée sur le matériel.** Pas de dialogue radio avec une carte programmée dans MakeCode : jugé non gênant.
- **Tutoriel** « Faire communiquer deux micro:bit par radio » en ligne : `tutoriels/programmation/radio-deux-microbit.pdf` et exemple `vaublocks/exemples/radio-deux-cartes.vaublocks`.
- **Fenêtres 2 et 3 à la couleur de la carte choisie** (demande de l'enseignant). Idée pour plus tard : distinguer aussi le mode Scène.
- **REKA:BIT (Cytron)** : 6 prises Grove en 3,3 V, 2 moteurs (MOTOR 1 à gauche, MOTOR 2 à droite), 4 servomoteurs, 2 DEL de couleur, tension des piles (3,6 à 6 V).
- **SUMO:BIT (Cytron)** : moteurs, 2 servomoteurs, 5 capteurs d'adversaire, 2 capteurs de bord, interrupteurs MODE, courant des moteurs, batterie de 7 à 25 V. 8 connecteurs à 3 broches : P0, P1 et P2 lisent une valeur (Sharp, Maker Reflect), P12 à P16 seulement 0 ou 1. Carte dessinée micro:bit à l'endroit, avant du robot en bas (demande de l'enseignant).
- Commandes des deux cartes reprises des extensions MakeCode officielles (licence MIT). **Aucune des deux n'est encore essayée sur le matériel.** Sharp sur la SUMO:BIT : distance calculée avec 5 V ramenés à 3 V environ, à vérifier à 10 et 20 cm.
- Au départ de chaque programme et avec « Vider la carte », les moteurs s'arrêtent. Une croix sur l'écran : la carte d'extension ne répond pas.
- **Couleurs des fils corrigées** (signalé par l'enseignant) : même ordre des deux côtés de la fiche pour Maker Reflect, Sharp, SEN0017 et SEN0147, sur toutes les cartes.
- Dans un autre fil, le même jour : molette qui fait défiler la page, blocs DEL, buzzer et relais à menu, duplication avec les blocs du dessous.
- Tests : `test-microbit.py`, `test-microbit-blocs.py`, `test-microbit-cartes.py` (vrai MicroPython, carte simulée).

## 27 décembre 2026 — Seeeduino Nano, chargeur trouvé tout seul, afficheurs éteints au vidage (Claude, demandes de l'enseignant)

- **Première vraie Nano essayée et validée par l'enseignant** : Seeeduino Nano (rouge, USB-C) sur le Grove Shield pour Nano, envoi réussi du premier coup, sans la case « ancien chargeur ».
- **Carte « Seeeduino Nano » ajoutée** (nom interne `seeed`), dessinée d'après la photo de l'enseignant, avec sa prise Grove I2C sur la carte. Dans la liste des ports : « I2C carte » (mêmes fils A4 et A5 que la prise I2C du shield ; ordre SCL, SDA, 5V, GND de haut en bas). **Prise I2C validée par l'enseignant.**
- **Arduino Nano bleue retirée** : l'enseignant n'en a pas. Un ancien fichier enregistré avec elle s'ouvre avec la Seeeduino, aux mêmes ports.
- **Chargeur de la Nano trouvé automatiquement** : sans réponse à 115 200 bauds, la page essaie à 57 600 (ou l'inverse) et retient sur le poste la vitesse qui marche. Testé avec une carte simulée seulement ; la carte de l'enseignant n'en a pas besoin.
- **« Vider la carte » éteint les afficheurs du montage** : écran LCD (texte et lumière), afficheur 4 digits, bargraphe. Le module doit être présent dans le schéma. **Écran LCD validé par l'enseignant sur la carte** ; afficheur 4 digits et bargraphe compilés, pas encore essayés.
- Limite : VauPilot n'est prévu que pour la Uno.
- Tests : générateur 71/71, câblage, téléversement (deux vitesses), éditeur, moniteur et scène conformes. Fichiers : `index.html`, `vaublocks-televerser.js`, `tests/test-cablage.py`, `tests/test-televerser.py`.

## 27 décembre 2026 — Émetteur et récepteur infrarouges Grove (Claude, fil « Concours Robotique Francfort »)

- **Deux modules ajoutés** dans « Communication / identification » : émetteur 101020026 (`irem`) et récepteur 101020016 (`irrec`), dessinés d'après les photos cotées transmises par l'enseignant. Mis en ligne avec son accord.
- **Trois blocs** : « faisceau coupé » (barrière : 3 éclairs à 38 kHz, environ 6 ms), « reçoit un signal infrarouge » (écoute 0,12 s au plus), « envoyer un éclair infrarouge ». Avec deux barrières, le 1er récepteur va avec le 1er émetteur, le 2e avec le 2e.
- **À savoir** : mettre chaque module dans un tube noir, sinon les reflets faussent la réception. L'émetteur utilise la même horloge que la vitesse d'un moteur sur la broche 3 ou 11 : un avertissement s'affiche.
- Tests 67 à 71 ajoutés, 71 cas du générateur conformes. **Pas encore compilé ni essayé sur la carte** : essais 35 et 36 du protocole.
- **Usage prévu** : portiques de chronométrage du suiveur de ligne, avec un afficheur 4 digits (104030003) par portique. Programmes Arduino gardés dans le Projet claude.ai « Concours Robotique Francfort ».

## 27 décembre 2026 — Blocs de la rubrique Variables (Claude, demandes de l'enseignant)

- **« mettre … à 0 »** remplace « définir … à », avec une case blanche contenant 0 au lieu d'une case vide.
- **« ajouter 1 à … »** remplace « incrémenter … de 1 », comme dans Scratch.
- Valable en mode Scène et pour la programmation de la carte (espace de blocs commun). Les anciens projets s'ouvrent normalement ; une case restée vide dans un ancien bloc le reste. **Validé par l'enseignant.**
- Technique : textes `VARIABLES_SET` et `MATH_CHANGE_TITLE` de `Blockly.Msg`, et `registerToolboxCategoryCallback('VARIABLE', …)` pour la case à 0. Faux Blockly des tests complété en conséquence ; 71 cas du générateur conformes.

## 25 décembre 2026 — Carte PCA9685, nouveau slogan (Claude)

- **Carte 16 servomoteurs PCA9685 (I²C)** et ses blocs `vb_pca_*` (fil « Concours Robotique Francfort »).
- **Servomoteurs branchés sur ses canaux dans le schéma** : leurs blocs habituels utilisent alors le canal (`orienterServo`, `orienterServoVers`, `tournerServo`, `arreterServo`). Fils aux couleurs réelles, sans croisement.
- Tests : 66 cas du générateur conformes, programme simulé (bonnes impulsions). **Rien n'a encore été essayé sur une vraie carte PCA9685.**
- Mode Scène et train avant directeur sur cette carte : non demandés par l'enseignant.
- **Logo** : « Imagine. Câble. Programme. » (choix de l'enseignant), icônes ampoule, fiche et câble, blocs.














## 24 décembre 2026 — Shield de puissance, Maker Drive, Maker Line, blocs de déplacement, loupe

**Validé par l'enseignant sur la carte** : ultrasons, DHT22 et Sharp en mode Scène ; bloc « répéter … fois » ; Maker Line ; shield MDD10 avec le shield Grove au-dessus ; Maker Drive avec les nouveaux blocs de déplacement. **Pas encore essayé** : SEN0017, RFID, robot suiveur avec la barrette 3 capteurs.

- **Mode Scène** : ultrasons (programme pont n° 3) puis DHT22 (pont n° 4). Sharp : valeur bridée à 4 cm quand l'objet est trop près, en suivant le sens du mouvement (demande de l'enseignant ; une attente jusqu'à 10 cm a été refusée).
- **Bloc « répéter … fois »** ; bouton « ⚡ Avancé · Bientôt » grisé.
- **Maker Line (Cytron)** : sortie analogique AN, blocs position, croisement, ligne perdue, valeur brute, fiche d'étalonnage. **En note** : les sorties logiques D1 à D5 (une par capteur, niveau HAUT sur la ligne) ne sont pas dans VAUBLOCKS.
- **Maker Drive (Cytron)** : 2 câbles Grove → fils, mêmes blocs moteurs.
- **Shield de puissance SHIELD-MDD10 (Cytron, 2 × 10 A)**, deux montages : seul sur l'Uno (modules branchés par fils) ou **avec le shield Grove au-dessus** (`mdd10g`).
  - **Cavaliers** : 3 positions chacun (DIR1 : D2, D4, D8 ; PWM1 : D3, D5, D9 ; DIR2 : D7, D12, D13 ; PWM2 : D6, D10, D11), à choisir dans les listes ou d'un clic sur le dessin. **L'élève doit indiquer les 4 cavaliers** (rien de proposé) : téléverser, télécharger et copier restent bloqués tant qu'il en manque un. Ordre affiché, demandé par l'enseignant : PWM2, DIR2, PWM1, DIR1. Un module dont la broche est prise est débranché avec un message. D9 et D10 refusées avec un servomoteur (bibliothèque Servo). Choix en cours enregistré dans le projet (`cav`).
  - **Entre les deux shields** : la photo de l'enseignant montre que les broches du shield Grove sont assez longues, sans rehausseur (connecteurs 8,5 mm, condensateurs ≈ 10 mm, soudures du shield Grove ≈ 12,5 mm). **Plaque isolante** : `vaublocks/pieces/` (STL et gabarit PDF), à essayer.
- **Blocs « Déplacer le robot »** : avancer, reculer, tourner à gauche / à droite (« sur place » ou « en avançant »), arrêter. Sans nom de module, pour rester courts. **Convention : moteur A = gauche, moteur B = droite.** Aide de chaque bloc et fiche « Faire avancer et tourner le robot » : tableau du sens de chaque moteur, blocs « faire tourner » équivalents. Pour les trois contrôleurs.
- **Choix de la carte** : les montages de la carte Uno sont dans un menu déroulant (la ligne reste à 3 cartes). Ajouter un montage : bouton `uno-choix` dans la page et `choisirCarte`.
- **Loupe** au passage de la souris sur la carte, les shields et les modules ; **coupée par défaut** (demande de l'enseignant), choix gardé sur le poste.
- **Dessins** : microrupteur refait d'après les photos de l'enseignant ; ordre des fils corrigé pour les modules à gauche du shield ; + et − repérés sur le bornier du MDD10.
- **Contrôleur Grove I²C, documenté** (wiki Seeed) : la prise pas-à-pas et les borniers sont reliés, OUT1 = A1, OUT2 = A2, OUT3 = B1, OUT4 = B2. Fiche « Brancher le contrôleur de moteurs I²C » ajoutée dans « À savoir » (alimentation, moteurs, prise OUT).
- **Tests** : `test-generateur.js` 61/61, `test-cablage.py`, `test-editeur.py`, `test-televerser.py`, `test-scene-carte.py`, `test-scene-capteurs.py`, `test-pont-installation.py` conformes.

## 23 décembre 2026 (soir) — Page en pleine largeur, 2e série de capteurs dans la scène, direction du lutin

- **Clic du joystick** : laissé tel quel (décision de l'enseignant) ; X passe à 1023, l'élève écrit « 600 < X < 1000 ».
- **Pleine largeur** dans les trois modes ; en mode Scène, l'éditeur descend jusqu'au bas du cadre « Lutins » et « À savoir » passe dessous.
- **Bibliothèque de blocs réduite** (`ECH_BIBLIO` = 0,7 ; blocs du programme à 0,82, un cran de moins qu'avant).
- **Bloc « compris entre »** (`vb_between`) dans les Opérateurs de la scène.
- **Direction du lutin** : cadran et sens de rotation (à 360°, gauche-droite, ne pas tourner) en cliquant sur « direction ».
- **2e série de capteurs dans la scène**, sans changer le programme pont : interrupteur, microrupteur, touche tactile, bruit, eau, humidité du sol, suiveur Grove, Maker Reflect, SEN0017, SEN0147, Sharp, barrettes 3 et 5 capteurs. Mêmes règles que le code Arduino. Seuls les modules du montage apparaissent (blocs et pupitre). Bruit et Sharp lissés sur les dernières mesures (25 par seconde).
- Tests : nouveau `test-scene-capteurs.py`, `test-scene-blockly.py` complété. **À essayer sur la carte**, d'abord Sharp et SEN0017 (bruit validé le soir même).
- **Détecteur de bruit en mode Scène : corrigé et validé sur la carte par l'enseignant.** Avec le pont n° 1 (une mesure toutes les 40 ms), la valeur montait à 860 et ne redescendait plus, alors qu'une fois téléversé le programme donnait environ 450 au repos et des pics qui redescendent. **Programme pont n° 2** : mesure en continu ; envoie la moyenne (`A`) et l'écart entre maximum et minimum (`M`). Dans la scène, « niveau de bruit » = cet écart (proche de 0 en silence). La page propose la mise à jour si la carte a encore le pont n° 1 (seulement avec un détecteur de bruit). Cause exacte du blocage à 860 non établie.
- **Décision de l'enseignant** : ne pas changer pour le moment la mesure du bruit dans le programme téléversé (moyenne de 32 mesures, environ 450 au repos) ; les seuils diffèrent donc entre la scène et la carte seule.
- **Suite proposée** : télémètre à ultrasons dans la scène (programme pont à compléter).

## 23 décembre 2026 (après-midi) — Manette en mode Scène : programme pont installé depuis la page, joystick réparé

- **Programme pont installé depuis la page** (demande de l'enseignant) : à la connexion, si la carte contient un autre programme (pas de ligne « A,…;D,… » valable en 4,5 s), le pupitre propose « ⬆ Installer le programme pont ». Le programme est déjà compilé dans `vaublocks-pont-programme.js`, donc **sans IDE Arduino ni serveur de compilation**. Après un changement de `pont/vaublocks_pont.ino`, relancer `pont/compiler-pont.sh`.
- « Carte connectée » ne s'affiche plus que si le pont répond. À la déconnexion, la lecture est terminée avant de fermer le port (il pouvait rester occupé).
- **Pupitre réduit** quand la carte est connectée : une petite étiquette par module.
- **Valeurs relevées par l'enseignant sur la vraie manette** (joystick sur A0, bouton sur D2) : repos X 508 / Y 513 ; droite X 777 ; gauche X 245 ; haut Y 770 ; bas Y 251. X augmente vers la droite, Y vers le haut. Seuils 400 et 600 adaptés. Bouton poussoir et clic du joystick : fonctionnent.
- **Défaut corrigé** : le bloc « position [X / Y] de … » (créé le 21 décembre) arrêtait le script en mode Scène (`getFieldValue` appelé sur un bloc enregistré). Les tests utilisaient encore l'ancien bloc `vb_joy_x`.
- **Script en cours en surbrillance** jaune, comme dans Scratch (`showRunning`).
- **Coordonnées de la souris dans le titre « Scène »** : la scène ne descend plus au passage de la souris.
- **Personnages de la bibliothèque affichés à 70 %** (`ECH_PERSO`) ; objets inchangés ; les projets déjà enregistrés gardent leur taille.
- Tests : nouveaux `test-scene-blockly.py` (**vrai Blockly 12.3.1**, valeurs réelles de la manette) et `test-pont-installation.py` ; programme pont compilé vérifié sur une Uno simulée (simavr).
- Déplacement du lutin **confirmé par l'enseignant sur la vraie manette** le soir même. À savoir : le clic du joystick met X à 1023, donc « si X > 600 » fait aussi partir le lutin à droite.

## 22 décembre (soir) et 23 décembre 2026 — Nouveaux capteurs hors Grove, écran LCD, position de la ligne, essais

- **Écran LCD** (photo V2.0 de l'enseignant) : connecteur couché près du coin bas gauche, câble sortant vers la gauche (nouvelle propriété `plugIn` : distance au bord où le câble entre dans une prise posée sur la carte) ; trous oreille / demi-cercle en alternance inversée par rapport aux autres cartes ; `flat:true` pour rester à l'horizontale.
- **Nouveaux capteurs hors Grove** (fil commun `fils3` : câble Grove → fiche 3 broches) :
  - **Maker Reflect** (Cytron) : 18,1 × 8,4 mm, broches 5,6 mm hors carte, trou à 11,1 / 7,0 mm des bords (fiche Cytron) ; blocs « réflexion (valeur brute) » et « voit du noir » (> 512) ;
  - **Gravity SEN0017** (DFRobot) : 28 × 10 mm, carte noire, sortie numérique BAS sur le noir ; bloc « voit du noir » ;
  - **Gravity SEN0147** (DFRobot) : 37 × 10 mm, carte noire (photo), blocs « niveau de gris (mode analogique) » et « voit la 1re couleur (mode numérique) » ; **fiche repliée « 📋 Étalonner le SEN0147 »** dans « À savoir » dès que le capteur est dans le montage ;
  - **Sharp GP2Y0A41SK0F** : plan Sharp CY13044j02 (boîtier 29,5 × 13, pattes R 3,75 à 37 mm d'entraxe, prise JST de 10,1 mm **centrée**, fils qui descendent à la verticale) ; blocs « distance en cm (4 à 30) » (fonction `distanceSharp`, moyenne de 10 mesures, courbe de la fiche Sharp) et « valeur brute ».
- **Catalogue des capteurs de nouveau rangé par fonction** : les nouveaux capteurs étaient absents de `FONCTIONS`, ce qui repassait tout le menu en ordre alphabétique ; un élément oublié va désormais dans « Autres ».
- **Position de la ligne** (barrette 5 capteurs) : de -80 à 80 (capteur n° 1 seul : 80, n° 2 : 40…), 100 / -100 réservés à la ligne perdue, y compris tout blanc dès le départ (barrette 3 capteurs : même règle au départ). Vérifié en simulation.
- **Boutons** : « Téléverser sur la carte » réduit, « 🧹 Vider la carte » de nouveau en toutes lettres.
- **Validés sur la carte** : présence d'eau, humidité du sol (air ≈ 740, eau ≈ 540), relais, Maker Reflect (analogique et commutation), SEN0147, Sharp, barrettes 3 et 5 capteurs. **Reste à tester** : SEN0017, RFID, servomoteur avec vitesse (meilleur servomoteur), manette en mode Scène.

## 22 décembre 2026 (17 h) — Oreilles et encoches Grove, cotes mesurées, console série repliée, bargraphe validé

- **Contour des cartes Grove** (photos Seeed fournies par l'enseignant) : les trous de fixation, au milieu de chaque case de 20 mm sur le bord, **alternent** en faisant le tour de la carte entre une oreille percée qui dépasse et un demi-cercle découpé (`trousGrove`, `bordGrove` ; 20 × 20 : oreilles en haut et en bas, encoches à gauche et à droite ; 40 × 20 : haut oreille puis encoche, droite oreille, etc.). Écran LCD redessiné avec le même contour (six oreilles de la photo).
- **Cotes mesurées ou fournies par l'enseignant** :
  - télémètre à ultrasons : **50 × 25 mm**, trous dans la carte (gauche à mi-hauteur, haut à 33 mm, bas à 32 mm du bord gauche), connecteur en bas au centre (nouvelle propriété `plugX`, prise en compte par le câblage) ;
  - humidité du sol : **95 × 20 mm** pointe comprise, connecteur au milieu du bord gauche, deux oreilles à 10 mm du bord gauche ;
  - lecteur RFID : carte 40 × 20 avec ses oreilles (antenne inchangée) ;
  - barrette 3 capteurs : **67 × 27 mm**, coins du haut biseautés (photo), trous à 4 mm des bords gauche, droit et bas ;
  - joystick : capuchon à 30 mm au-dessus du support de la carte (`haut3d:30`, pour VauMaker).
- **Console série repliée par défaut** : bouton « 🖥 Voir la console série » / « Masquer », choix mémorisé (`vb-mon-visible`) ; toujours visible en fenêtre ou en plein écran. Test du moniteur complété.
- **Bargraphe 10 DEL validé sur la carte le 22/12.**

## 22 décembre 2026 (16 h) — Cotes Grove (corps + oreilles), écran LCD horizontal et validé, colonne de droite allégée

- **Cotes des modules Grove** (demande de l'enseignant, photo de l'écran LCD) : `w × h` = corps de la carte, en multiples de 20 mm ; les oreilles de fixation (2,2 mm) sont dessinées hors du corps par `pcb()` (fonctions `oreille`, `trou`). Afficheur 4 digits 42 × 24 → **40 × 20**, relais 42 × 20 → **40 × 20**. Aperçu du catalogue élargi pour ne pas couper les oreilles.
- **Écran LCD** : carte 80 × 40 (83 × 44 hors tout, cote des revendeurs), **à l'horizontale** à la demande de l'enseignant, six oreilles comme sur la photo (V4.0), connecteur sur le grand côté bas (`bottom:true`). Blocs de l'écran **validés sur la carte le 22/12** (avec le détecteur de bruit).
- **Colonne de droite** (trop d'ascenseurs, photo de l'enseignant) : code Arduino replié sous « Voir le code Arduino (n lignes) », choix mémorisé, dépliage automatique s'il y a une ligne ATTENTION ; code déplié sans ascenseur propre (lignes renvoyées) ; une seule barre de défilement fine, visible au survol. Tests adaptés (`text_content` du code replié).
- **À mesurer par l'enseignant** : télémètre à ultrasons, capteur d'humidité du sol, lecteur RFID (carte + antenne), barrette 3 capteurs, hauteur du capuchon du joystick.

## 22 décembre 2026 (15 h) — Encadré « À savoir » contextuel

- Accord de l'enseignant après aperçu. L'encadré affiche maintenant :
  - **les alertes de sécurité du montage**, toujours visibles : servomoteur standard (alimentation séparée de 5 à 6 V), moteurs (batterie LiPo sur le contrôleur, à débrancher en fin de séance) ;
  - **un seul conseil, choisi selon ce que fait l'élève** : montage vide, module pas branché, programme vide, ligne ATTENTION dans le code, pas encore téléversé, téléversement en cours, échec (programme qui ne se compile pas, pas de serveur, aucune carte choisie, carte occupée, carte qui ne répond pas), puis moniteur, nombres de 0 à 1023 ou « change un seuil et observe » ; en mode Scène, deux conseils de démarrage ;
  - **les autres astuces repliées** sous « Toutes les astuces » (bibliothèques complétées : écran LCD, DHT22) ; « Pour le professeur » replié à part.
- Le conseil se met à jour quand le montage, les blocs ou l'état du téléversement changent (fonction `majConseil`). Vérifié avec un Blockly simulé ; à confirmer dans la vraie page.

## 22 décembre 2026 (après-midi) — DHT22 et détecteur de bruit validés ; boutons sur une ligne

- **Validés sur la carte** : DHT22 (température ; humidité redescendue après le souffle, il fallait laisser sécher le capteur) et capteur de son.
- Le capteur de son s'appelle maintenant **« Détecteur de bruit »** (VAUBLOCKS et VauMaker, `grove-modules.js`), son bloc « niveau de bruit de … », groupe « Bruit » du catalogue.
- **Téléverser / Vider** de nouveau sur une seule ligne : le bouton devient « 🧹 Vider » (l'infobulle dit « Vider la carte : … »), le bouton Téléverser prend la place restante.
- Proposition faite à l'enseignant pour l'encadré « À savoir » (trop long) : astuces affichées selon ce que fait l'élève, le reste replié. Acceptée (voir l'entrée suivante).

## 22 décembre 2026 — Moniteur coupé en bas, menu des capteurs coupé ; essai du DHT22

- **Moniteur coupé en bas** (constaté de nouveau par l'enseignant) : la règle « le premier panneau de la colonne ne rétrécit pas » visait le panneau de code, mais le premier panneau de la colonne est en fait celui du mode Scène (caché). Le panneau de code rétrécissait donc et coupait le bas du moniteur. Corrigé : aucun panneau de la colonne ne rétrécit, c'est la colonne qui défile (vérifié en fenêtre de 1366 × 700 : panneau de code entier, colonne défilante).
- **Capteur de son impossible à choisir** : le menu « + ajouter… » des capteurs était coupé par le bas du cadre « Affectation des E/S » (cadre à bords arrondis qui masque ce qui dépasse) puis caché sous le cadre Programmation. Le menu déborde maintenant du cadre, au premier plan ; « Capteur de son » est visible et cliquable (vérifié).
- **DHT22** : température validée. L'humidité est montée à 99 % en soufflant et n'est pas redescendue tout de suite : condensation probable sur le capteur (il lui faut quelques minutes pour sécher) ; programme sans pause, qui interroge le capteur en continu. Conseils donnés : attendre 2 s entre deux mesures, laisser sécher, relancer l'essai.

## 22 décembre 2026 — Barrette 5 capteurs : dessin aux cotes mesurées (fait depuis le fil VauMaker)

- Mesures et photo de l'enseignant : carte **96 × 20 mm** (au lieu de 96,5 × 20,3), fentes de 21 × 4 mm à 65 mm de centre à centre ; petits trous ronds retirés ; capteurs au ras du bord avant et espacés comme sur la carte. Dessin seulement : broches, fils et code ne changent pas. `grove-modules.js?v=20261222a`.

## 21 décembre 2026 (23 h) — Catégories par module, interrupteur HAUT / BAS, liens et note pour le service informatique

- **Liste des blocs trop longue** (on n'atteignait pas le bas de « Capteurs Grove » ou « Actionneurs Grove ») : quand une de ces catégories contient plus de 7 blocs et plusieurs modules, elle s'ouvre maintenant sur **une sous-catégorie par module** (ex. Capteurs Grove ▸ Interrupteur, Capteur de son…). Vérifié avec un Blockly simulé (9 modules) : à confirmer dans la vraie page.
- **Interrupteur** : le bloc devient « Interrupteur (D4) est sur [HAUT / BAS] » ; l'élève choisit le niveau (HAUT = 1, curseur à gauche ; BAS = 0). Les blocs déjà posés gardent HAUT. Fonctionnement validé par l'enseignant, comme la touche tactile et le microrupteur.
- **Page « Liens du site Vauban »** (artefact privé) mise à jour : note du serveur de compilation, `tester-sur-mon-pc.bat`, protocole d'essais, exemples, VauMaker. **Note « besoins d'hébergement »** (doc Claude) complétée par le serveur de compilation (HTTPS, Docker, ressources).
- Tests : générateur 49/49 (interrupteur sur BAS), non-régression des tests du navigateur.

## 21 décembre 2026 (22 h 30) — Dessins des suiveurs de ligne, eau et son ; train avant

- **Train avant directeur** retiré du catalogue des actionneurs (mode Libre) : il reste disponible dans la maquette « Train avant directeur : servomoteur + joystick » (et pour les anciens projets).
- **Capteur suiveur de ligne Grove** : émetteur et récepteur infrarouges tournés de 90° (l'un au-dessus de l'autre).
- **Barrette 3 capteurs** (photo de l'enseignant) : broches au bas de la carte, de gauche à droite **VCC, L, C, R, GND** (avant : L, C, R, −, +) ; LED L, C, R ; potentiomètre à gauche des broches, comparateur à droite ; fils Dupont rebranchés dans ce nouvel ordre (le code ne change pas : L = Dn, C = Dn+1, R = Dn+2).
- **Barrette 5 capteurs** (photos fournisseur) : carte **96,5 × 20,3 mm** ; 7 broches **au milieu du bord arrière**. Sur la photo prise côté capteurs : OUT5, OUT4, OUT3, OUT2, OUT1, 5V, GND ; vue de dessus (capteurs tournés vers le sol, comme dans VAUBLOCKS) l'ordre est inversé : GND, 5V, OUT1 … OUT5, ce qui place le capteur 1 à gauche comme dans les blocs. Fils Dupont redessinés sous la carte sans croisement. Le code ne change pas (OUT1 = Dn … OUT5 = Dn+4).
- **Présence d'eau** : pistes droites parallèles (photo). **Capteur de son** : 20 × 20 mm (mesure de l'enseignant).

## 21 décembre 2026 (22 h) — Nouveaux modules : retours de l'enseignant

- Microrupteur : niveau haut quand il est enfoncé, validé. Interrupteur : MARCHE = curseur à **gauche** (dessin et aide du bloc corrigés). Bargraphe : la DEL n° 1 est **à droite, côté vert**, et le pilotage sans bibliothèque fonctionne ; dessin refait (rouge à gauche, jaune, 8 vertes, n° 1 à droite) et aides des blocs précisées. Écran LCD : version **V4** (rétroéclairage à l'adresse 0x62, gérée par la bibliothèque).
- Cotes corrigées : capteur de présence d'eau **40 × 20 × 12 mm** (dessin refait avec les pistes en peigne), capteur de son **24 × 20 mm** (fiche Seeed, et non Gotronic). Capteur d'humidité du sol : dessin refait d'après la photo du fabricant (carte bleue, NE555 et LMV358, ligne d'enfoncement maximal, pointe courte et fine).

## 21 décembre 2026 (soir) — Neuf nouveaux modules Grove

Liste de l'enseignant ; caractéristiques prises sur les fiches Seeed (wiki, page produit) et Gotronic.
- **Microrupteur** (102020143, 40 × 20 mm) : « est enfoncé » (niveau haut supposé, comme le bouton : à confirmer, essai 15).
- **Interrupteur** (Switch(P), 101020004, 20 × 20) : « est sur MARCHE » (niveau haut).
- **Touche tactile** (TTP223, 101020037, 20 × 20 supposé) : « est touchée » (niveau haut quand un doigt touche).
- **Capteur de présence d'eau** (101020018, 20 × 20) : « détecte de l'eau » (niveau **bas** quand l'eau relie les pistes, d'après le wiki).
- **Humidité du sol capacitif** (anticorrosion, 101020614, 92,1 × 23,5 mm) : valeur brute 0–1023, qui **baisse** quand la terre est humide.
- **Capteur de son** (LM358, 101020023, 40 × 20 d'après Gotronic ; Seeed indique 24 × 20) : « niveau sonore » = moyenne de 32 mesures (fonction `niveauSonore`, comme l'exemple du fabricant).
- **Température et humidité DHT22** (Pro, 101020019, 40 × 20) : 2 blocs (°C, %), bibliothèque Seeed « Grove Temperature And Humidity Sensor » (`DHT.h`).
- **Écran LCD 2 × 16 RGB** (104030001, 84 × 45 mm, I2C) : écrire un texte sur la ligne 1 ou 2, écrire un texte + une valeur, couleur du rétroéclairage (9 couleurs), effacer. Les accents sont remplacés (l'écran ne les connaît pas), « ° » devient le caractère 223 de l'écran, la fin de ligne est effacée (`ecrireLigne`). Bibliothèque « Grove - LCD RGB Backlight » (`rgb_lcd.h`). Un seul écran possible (adresse fixe).
- **Bargraphe 10 DEL** (MY9221, 104020006, 40 × 20, 2 broches) : nombre de DEL (0–10), jauge (valeur sur une échelle), allumer / éteindre une DEL, tout éteindre. **Piloté sans bibliothèque** (`barAfficher`, même protocole que la bibliothèque Seeed) : la seule version de « Grove LED Bar » dans le gestionnaire de bibliothèques date de 2018 et son constructeur peut différer de la version GitHub. Côté de la DEL n° 1 à vérifier (essai 23).
- Catalogue : les entrées « à venir » Interrupteur, Microrupteur, Touche tactile, Écran LCD, DHT11, humidité du sol capacitif, niveau d'eau sont devenues disponibles (DHT22 à la place du DHT11, présence d'eau à la place du niveau d'eau) ; nouveau groupe « Son ». Fiches du fabricant (ⓘ) pour les 9.
- Partagé avec VauMaker : les 9 modules apparaissent dans la bibliothèque de pièces (groupes Température et humidité ; Eau, sol et son ; Appui et contact ; Signal lumineux ; Affichage).
- Serveur de compilation : `bibliotheques.txt`, `tester-sur-mon-pc.bat` et LISEZMOI complétés avec les 2 nouvelles bibliothèques (à réinstaller : relancer `tester-sur-mon-pc.bat`).
- Constructeur de blocs Grove : listes déroulantes (`drops`) et champ texte (`txt`) génériques ; cases blanches vides par défaut pour les valeurs sans valeur prévue.
- Tests : générateur 49/49 (cas 45 à 49, le test lit maintenant les vraies caractéristiques de `grove-modules.js`), simulation C++ du bargraphe (208 bits envoyés = 13 × 16), montage des 9 modules dans le navigateur, non-régression VAUBLOCKS et VauMaker. Protocole : essais 15 à 23.

## 21 décembre 2026 (soir) — Servomoteur : diagnostic

- Essai « balayage » (exemple Sweep : bloc orienter sans vitesse, +1° toutes les 15 ms) : **saccadé aussi** avec le petit servomoteur → la saccade vient du servomoteur (ou de son alimentation), pas du bloc vitesse. À refaire avec un servomoteur de meilleure qualité (l'enseignant n'en a pas sous la main). Bloc « orienter … à la vitesse … » conservé tel quel.

## 21 décembre 2026 (12 h 30) — Encadrement avec signes au choix, ascenseur, menu d'aide

- **Encadrement** à la place de « … est compris entre … et … » : « case [< ▾] case [< ▾] case », chaque signe au choix (<, ≤, >, ≥) pour faire travailler les signes aux élèves. Code : `(a < b && b <= c)`. Les blocs « compris entre » déjà enregistrés deviennent « min ≤ valeur ≤ max ». La fonction `estEntre` n'est plus utilisée.
- **Ascenseur de l'espace de travail** : Blockly laisse une hauteur d'écran vide au-dessus (et à gauche) des blocs, donc même avec le programme remonté, l'ascenseur n'était pas en haut et on pouvait « descendre » sans fin. Un gestionnaire de dimensions (inspiré du greffon Blockly « fixed-edges ») retire cette zone vide : le haut de l'ascenseur correspond au haut du programme.
- **Menu du clic droit** : l'« Aide » de Blockly (lien vers une page anglaise) est retirée ; « ❓ Aide sur ce bloc » passe en dernier.
- **Servomoteur avec vitesse** : saccadé même à 50 % → la cause n'est pas la résolution. Code généré relu (rien d'anormal). Diagnostic demandé à l'enseignant : essai « balayage » classique (bloc orienter sans vitesse + attendre 15 ms + ajouter 1) et description du programme utilisé.
- Tests : générateur 44/44 (cas 41 encadrement), conversion des anciens blocs, ordre du menu ; non-régression. Le gestionnaire de dimensions dépend du vrai Blockly : à vérifier dans la page.

## 21 décembre 2026 (midi bis) — Calculs en case blanche ; servomoteur, suite

- **Calculs** : les blocs +, −, ×, ÷ et « contraindre » arrivent aussi avec des cases blanches vides (au lieu de 1, 50, 0, 100).
- **Petit servomoteur (DF9GMS)** : c'est mieux, mais il saccade encore à vitesse réduite. La position est maintenant recalculée toutes les 2 ms (au lieu de 10), pour que chaque impulsion du servomoteur (toutes les 20 ms) reçoive le même petit pas. Limite probable : à 10 %, ce pas vaut environ 10 µs, à peu près la zone morte d'un micro-servomoteur (il ne bouge pas tant que l'écart est plus petit) → il avance par petits à-coups. À vérifier sur la carte : à 50 % (pas ≈ 50 µs), le mouvement doit être fluide ; sinon, chercher du côté de l'alimentation.

## 21 décembre 2026 (après-midi) — Case blanche vide, « Nettoyer les blocs », servomoteur fluide

- **Case blanche vide** à la place de la bulle « 0 » (demande de l'enseignant) : nouveau bloc-ombre `vb_case` (champ texte qui n'accepte qu'un nombre, virgule ou point). Utilisé dans la comparaison, « compris entre », le moniteur série et automatiquement dans toute case vide qui attend un nombre. Une case laissée vide compte pour 0, avec un avertissement en tête du code.
- **Nettoyer les blocs** (menu du clic droit de Blockly) : le programme est remonté en haut à gauche, au niveau du haut de la liste des catégories, comme avec le bouton « Ranger ».
- **Servomoteur avec vitesse : mouvement saccadé** sous 100 % (constaté sur la carte). Le mouvement degré par degré est remplacé par un mouvement continu : position recalculée toutes les 10 ms en microsecondes (sauts de 6 µs à 10 %, au lieu d'un degré ≈ 10 µs toutes les 30 ms), avec départ et arrivée en douceur. Les durées ne changent pas (50 % ≈ 1 s pour 180°, 10 % ≈ 5 s), vérifiées par simulation.
- Tests : générateur 44/44 (cas 44 case blanche remplie / vide), simulation C++ de `servoVers`, non-régression des tests du navigateur.

## 21 décembre 2026 (midi) — Essais sur la Uno validés ; nouveaux blocs

- **Essais sur la carte Uno, tous validés par l'enseignant** : DEL, capteur de luminosité, joystick (X et Y), capteur de température, PIR miniature, télémètre à ultrasons, bouton, potentiomètre, buzzer, afficheur 4 digits, contrôleur de moteurs.
- **Bulle blanche « 0 »** dans les cases vides qui attendent un nombre : dans la boîte à outils (comparaison « = », « afficher sur le moniteur série ») et automatiquement dès qu'un bloc est posé avec une case vide (par exemple « mettre … à »). Les calculs gardent leurs valeurs par défaut (1).
- **Servomoteur 180° avec vitesse** : nouveau bloc « orienter … à 90 ° à la vitesse 50 % » (fonction `servoVers` : degré par degré, 100 % = le plus vite possible, 50 % ≈ 1 s pour 180°, 10 % ≈ 5 s). Le bloc « orienter … à … ° » sans vitesse reste disponible.
- **Joystick : un seul bloc** « position [X / Y] de … », et le port affiché suit l'axe. Les anciens blocs « position X / Y » des programmes enregistrés sont convertis au chargement ; l'exemple « direction au joystick » est mis à jour. Le mode Scène propose aussi le nouveau bloc.
- **Logique : « … est compris entre … et … »** (bornes comprises, dans n'importe quel ordre ; fonction `estEntre`), avec 0 et 100 par défaut.
- Tests : générateur 43/43 (cas 41 compris entre, 42 servo avec vitesse, 43 joystick X / Y), conversion des anciens blocs joystick, non-régression des tests du navigateur. La bulle « 0 » automatique dépend des événements du vrai Blockly : à vérifier dans la page.

## 21 décembre 2026 — Retours de l'enseignant : moniteur, carte vide, image et aide des blocs, montage

- **Moniteur** :
  - il n'était plus accessible sous le bouton Téléverser : la colonne de droite (code, téléversement, moniteur, À savoir) **défile** maintenant ;
  - **capteurs logiques** : quand toutes les valeurs valent 0 ou 1, l'axe va de « 0 faux » à « 1 vrai » et la courbe est tracée en créneaux ;
  - séries fantômes (« valeurvaleur ») : c'était la ligne coupée par le redémarrage de la carte. La première ligne reçue juste après l'ouverture est ignorée, et chaque lecture repart de zéro (plus d'anciennes courbes d'un autre programme) ;
  - « Liaison coupée » à tort : les erreurs passagères de la liaison (bruit au redémarrage de la carte) n'arrêtent plus la lecture.
- **🧹 Vider la carte** (à côté de Téléverser) : envoie un programme vide qui met toutes les broches au repos. Si le montage contient le contrôleur de moteurs I²C, il arrête aussi les deux moteurs : ce contrôleur garde sa dernière consigne même quand la carte redémarre.
- **Image des blocs** : clic droit sur un bloc → « Enregistrer / Copier ce bloc comme image » ; clic droit sur le fond → « Enregistrer / Copier le programme comme image » ; bouton 📷 dans la barre d'outils de l'espace de travail. Le PNG est en double résolution, sur fond blanc, avec la police Fira Sans intégrée (si Google Fonts répond). La copie se colle directement (Ctrl+V) dans un compte rendu ou un diaporama.
- **❓ Aide sur ce bloc** (clic droit) : image du bloc, explication avec un exemple (blocs de base, logique, calculs, variables), explication du bloc Grove et lien vers la fiche du fabricant.
- **Blocs en haut à gauche** : après un chargement, une actualisation, « Ranger », « 1:1 » ou le plein écran, le programme est placé en haut à gauche, à côté de la liste des catégories (au lieu d'être centré plus bas).
- **Montage** :
  - bouton **🗑 Carte vierge** (mode Libre) au-dessus de l'affectation des ports : retire tous les modules après confirmation ;
  - **touche Suppr** : clic sur un module du schéma puis Suppr → le module est retiré (mode Libre) ;
  - **fiche du fabricant** : lien « Fiche du fabricant ↗ » dans l'aperçu du catalogue et ⓘ dans l'affectation des ports, pour les 15 modules Seeed (wiki Seeed Studio, liens vérifiés le 21/12 ; page produit pour le PIR miniature, qui n'a pas de page wiki). Champ `wiki` dans `grove-modules.js` ; les ensembles (contrôleur + moteurs, relais + pompe) reprennent la fiche du module de base ;
  - aperçu du catalogue **toujours à droite** de la liste (largeur fixe, dessin réduit si besoin) ; le menu se décale vers la gauche s'il dépasse de la fenêtre.
- Tests : `test-editeur.py` (menus, image PNG, aide, position de la vue, aperçu à droite, liens, Suppr, carte vierge, programme vide avec ou sans moteurs), `test-moniteur.py` (ligne coupée, colonne défilante, échelle logique, Vider la carte), non-régression : générateur 40/40, téléversement, scène, scène avec la carte, sons, sb3, câblage, Maquette Designer. Menus du clic droit, image et aide sont vérifiés avec un Blockly simulé : à confirmer avec le vrai Blockly.

## 19 décembre 2026 — Installation depuis Chrome ou Edge

- **Accord de l'enseignant** : VAUBLOCKS peut s'installer depuis le menu du navigateur ; raccourci avec l'anneau en couleurs, ouverture dans une fenêtre à part. Fichiers : `vaublocks/manifest.webmanifest`, `icone-192.png`, `icone-512.png`, `icone-512-pleine.png` ; icône Windows `vaublocks/conception/visuals/vaublocks.ico`.
- Manifeste sans champ `id` : avec `./`, les deux outils auraient eu le même identifiant.
- Contrôlé avec Chrome (aucune erreur d'installation). Reste à essayer sur un poste du lycée.









## 19 décembre 2026 (midi) — Retours de l'enseignant : moniteur en fenêtre, éditeur de blocs

- **Moniteur** :
  - en grand, il passait sous la liste des catégories de blocs. Il devient une **fenêtre déplaçable** (barre de titre) et **redimensionnable** (coin en bas à droite), au premier plan. Il peut aussi passer en **plein écran** (vrai plein écran, Échap pour sortir) ; « ✕ Ranger » le remet sous le bouton Téléverser. La position de la fenêtre est mémorisée ;
  - « pics extrêmes » sur la courbe : c'était le bruit normal du capteur (± 1, par exemple 756 ↔ 757), grossi par l'échelle automatique. L'écart affiché vaut maintenant au moins 10 % de la valeur (et au moins 10 pour des entiers), donc une mesure stable donne une courbe plate ;
  - le bouton « Fermer le moniteur » ne faisait qu'arrêter la lecture : il s'appelle maintenant « ▶ Lire la carte » / « ■ Arrêter la lecture ».
- **Éditeur de blocs** :
  - clic droit sur un bloc → **Copier** ; clic droit sur le fond → **Coller** (Ctrl+C / Ctrl+V marchent aussi) ;
  - « Entrées en ligne / Entrées externes » (choix de Blockly : les cases d'un bloc sur une ligne, ou empilées à droite) renommé « Disposition : cases sur une ligne / cases empilées à droite » ;
  - **Ctrl + molette** pour zoomer (la molette seule fait défiler), zoom de 50 % à 180 % ;
  - **sauvegarde automatique** dans le navigateur, toutes les 2 s et en quittant la page : montage, câblage, carte et programme (modes Maquettes et Libre) et projet de scène sont retrouvés après une actualisation. Un projet de scène trop lourd pour le navigateur est signalé ;
  - bloc **attendre** : « attendre 1 secondes » par défaut, unité au choix (secondes / millisecondes). Les anciens programmes et les exemples gardent leurs millisecondes (conversion au chargement).
- Tests : générateur 40/40 (cas 40 « attendre »), nouveau `tests/test-editeur.py` (bloc attendre, zoom, menus Copier / Coller, sauvegarde puis actualisation avec un ancien « attendre 500 ms »), `test-moniteur.py` complété (fenêtre déplacée et au premier plan, plein écran, rangement), non-régression téléversement, scène, sons, sb3, câblage. Le menu Copier / Coller est vérifié avec un Blockly simulé : à confirmer avec le vrai Blockly.

## 19 décembre 2026 — Moniteur série et traceur de courbes intégrés

- **Essai 2 réussi** (après le correctif de robustesse) : capteur de luminosité sur A0 → lumière de la salle **350**, main posée **8**, éclairé **755**.
- **Moniteur intégré** (`vaublocks-moniteur.js`, demandé par l'enseignant) sous le bouton « Téléverser » :
  - 🗒 **Texte** (comme le moniteur de l'IDE, 400 dernières lignes) et 📈 **Courbe** (comme le traceur série) ;
  - lignes comprises : « Luminosité : 350 », « a=1, b=2 », « 512 » ou « 12 34 » (une courbe par valeur, virgule décimale acceptée) ;
  - légende avec la valeur actuelle (clic = masquer / afficher), durée affichée 10 s → tout, échelle fixe 0–1023, ⛶ plein écran, ⏸ pause, effacer, vitesse 9600 → 115200 bauds ;
  - ⬇ **Mesures .csv** (séparateur « ; », virgule décimale : s'ouvre directement dans un tableur).
- **Automatique** : le moniteur se ferme pendant le téléversement et se rouvre ensuite ; il s'ouvre tout seul après le téléversement d'un programme qui utilise le moniteur série (vue Courbe si le programme envoie des valeurs). Le pupitre du mode Scène ferme le moniteur avant de prendre le port.
- Test : `tests/test-moniteur.py` (carte simulée qui envoie des mesures, lecture des lignes, courbe, CSV, plein écran, téléversement moniteur ouvert → fermeture puis réouverture à 9600 bauds). Non-régression : générateur 39/39, téléversement, scène, scène avec la carte.

## 19 décembre 2026 — Téléversement plus robuste (« pas de réponse de la carte »)

- **Essai de l'enseignant** (essai 2, programme qui écrit au moniteur série) : « Téléversement impossible : pas de réponse de la carte ». Le message apparaît après une synchronisation réussie : une réponse du chargeur d'amorçage s'est perdue ou est arrivée en retard (cas connu quand le programme précédent écrit sur la liaison série au moment du redémarrage), ce qui décale ou interrompt les échanges.
- **Correctifs** (`vaublocks-televerser.js?v=20261219c`) :
  - après la première synchronisation, attente puis vidage des réponses en retard et **deux synchronisations de contrôle** (comme avrdude) ;
  - **reprise automatique** : jusqu'à 3 tentatives complètes (nouvelle ouverture, nouveau redémarrage) ; la barre indique « (essai 2) » ;
  - messages d'erreur précis : carte qui ne répond pas (câble, choix Uno / Nano, moniteur série ou pupitre ouverts), carte déjà utilisée par un autre logiciel, ou étape interrompue après 3 essais (redémarrage, synchronisation, signature, écriture, vérification).
- Test du navigateur complété : carte simulée « capricieuse » (réponse de synchronisation en retard + une réponse perdue pendant l'écriture) → reprise automatique, mémoire correcte ; second téléversement sans fenêtre vérifié jusqu'au bout. La carte simulée recrée ses flux à chaque ouverture, comme la vraie liaison.

## 19 décembre 2026 — Nouveau logo « anneau » et icône d'onglet

- **Choix de l'enseignant** : logo en anneau (moitié brune, trois pièces emboîtées lecture / engrenage / robot, `</>` au centre), redessiné en vectoriel à partir de l'ancien. Planche : https://claude.ai/artifact/4yNy7GQRSnuJyCP8cLq5vK
- En-tête de `vaublocks/index.html` : `vaublocks-logo.svg` (une copie PNG est à côté). Icône d'onglet ajoutée : `favicon.svg`, `favicon.png`, `apple-touch-icon.png`.
- `conception/visuals/` : version complète avec le bandeau, version pour fond sombre, ancien logo conservé (`vaublocks-logo-ancien.png`).
- Vérifié par capture d'écran, en largeur ordinateur et en fenêtre étroite.
- À venir : un logo en anneau du même style pour Maquette Designer.

## 19 décembre 2026 — Téléversement transparent : essai réussi sur une vraie carte

- **Essai de l'enseignant** : serveur de compilation lancé sur son PC (`tester-sur-mon-pc.bat`), Arduino Uno en USB, bouton « ⬆ Téléverser sur la carte » dans Chrome : **le programme est compilé et téléversé, la carte l'exécute**, sans passer par l'IDE Arduino. Un ou deux messages d'erreur au début, disparus ensuite (détail demandé à l'enseignant).
- Reste : installation du serveur au lycée (mi-janvier), puis `VB_SERVEUR` à renseigner pour tous les postes.

## 19 décembre 2026 — Correctif du téléversement ; bouton « Générer le code » retiré

- **Essai de l'enseignant** (serveur lancé sur son PC) : « Failed to execute 'requestPort' on 'Serial': Must be handling a user gesture ». Cause : la fenêtre de choix du port était demandée après la compilation, alors que le navigateur ne l'autorise que pendant le clic. **Correctif** : le port est choisi dès le clic sur « Téléverser », avant la compilation (`VBTeleverser.choisirPort()` puis `televerser({…, port})`). La compilation par le serveur local a donc bien fonctionné jusque-là. Script `vaublocks-televerser.js?v=20261219b`.
- **Bouton « Générer le code » retiré** (remarque de l'enseignant : inutile) : le code se met déjà à jour tout seul à chaque changement de bloc ou de câblage, et « Téléverser », « Copier » et « Télécharger .ino » le régénèrent avant usage. Protocole d'essais ajusté.
- Tests : téléversement (carte et serveur simulés), Scène, Scène avec la carte, câblage, générateur 39/39 : conformes.

## 19 décembre 2026 — Essayer le téléversement avant l'installation au lycée

- **Contrainte de l'enseignant** : le serveur ne pourra pas être installé au lycée avant mi-janvier ; il veut essayer avant.
- **Essai sur le PC de l'enseignant** : `vaublocks/serveur-compilation/tester-sur-mon-pc.bat` (double-clic) retrouve l'arduino-cli de l'IDE Arduino 2 (mêmes cartes et bibliothèques), installe si besoin la carte AVR et les bibliothèques Grove, télécharge `serveur.py` depuis le site et le lance ; dans VAUBLOCKS, adresse `http://localhost:8080`. Le serveur répond maintenant à l'autorisation « réseau local » de Chrome (`Access-Control-Allow-Private-Network`), nécessaire quand une page publique en HTTPS appelle `localhost` (testé avec curl). Mode d'emploi ajouté en tête de `LISEZMOI.md`.
- Téléversement mis en ligne sur `main` (bouton actif ; sans serveur, il renvoie vers « Télécharger .ino » + Arduino IDE).
- Liens à jour : section « Accès au projet » de `suivi-projet.html` et fiche « Liens et sites » du Project Claude.

## 19 décembre 2026 — Téléversement transparent : serveur de compilation et bouton « Téléverser »

- **Choix de l'enseignant** : piste « serveur de compilation » (rien à installer sur les postes ; serveur à faire héberger par le service informatique), pour que l'élève n'ait plus à passer par l'IDE Arduino, comme dans mBlock 5.
- **Serveur** `vaublocks/serveur-compilation/` : `serveur.py` (Python, bibliothèque standard seulement) qui compile avec **arduino-cli** et renvoie le `.hex` (`POST /compiler`, `GET /etat`) ; cartes `uno`, `nano`, `nano_old` ; limites (taille, 90 s, 2 compilations simultanées, 20 par minute et par IP), origines autorisées (CORS), dossier temporaire effacé, n'exécute jamais le code ; `Dockerfile` (arduino-cli, carte AVR, bibliothèques de `bibliotheques.txt`, compilation de préchauffage) ; `LISEZMOI.md` pour le service informatique (Docker ou installation directe, HTTPS obligatoire, réglages, sécurité, mise à jour). Noms des bibliothèques Seeed **à confirmer** à la première construction (le Dockerfile signale celles qui manquent).
- **Page** `vaublocks/vaublocks-televerser.js` : lecture du `.hex`, envoi à la carte par Web Serial avec le protocole du chargeur d'amorçage (STK500 v1 : redémarrage DTR, synchronisation, signature, écriture par pages de 128 octets, **relecture et vérification**, fin) ; 115 200 bauds (Uno, Nano), 57 600 (Nano à ancien chargeur) ; le port autorisé la première fois est réutilisé ensuite **sans fenêtre** ; le programme pont du mode Scène est déconnecté s'il est ouvert.
- **Interface** (panneau 3) : bouton « ⬆ Téléverser sur la carte » à la place des boutons LIVE / UPLOAD inactifs, barre de progression et messages (compilation, recherche de la carte, envoi en %, « ✓ Programme téléversé ») ; erreurs de compilation affichées sous le bouton ; sans serveur configuré, renvoi vers « Télécharger .ino » + Arduino IDE. Aide « Tester mon programme » réécrite ; carte « Bientôt » limitée au mode LIVE.
- **Réglage professeur** (« Pour le professeur ») : adresse du serveur (gardée sur le poste), case « Nano à ancien chargeur », bouton « Tester le serveur » ; pour tous les postes : constante `VB_SERVEUR` en tête du script (vide tant que le serveur n'existe pas).
- Tests : serveur avec un faux arduino-cli (`faux-arduino-cli-pour-tests.sh`) : état, compilation, erreur, origine refusée, carte inconnue, limite par minute ; navigateur `tests/test-televerser.py` (serveur simulé + **faux chargeur optiboot**) : mémoire de la carte identique au programme compilé, 115 200 bauds, redémarrage DTR, 2e téléversement sans fenêtre, erreur de compilation affichée ; tous les autres tests conformes (générateur 39/39). **Non testé avec le vrai serveur ni sur une vraie carte.**

## 19 décembre 2026 — Boutons animés ; téléversement transparent à décider

- **Retour de l'enseignant** après l'essai 1 (DEL : fonctionne) : on ne sait pas si un clic sur un bouton a été pris en compte ; le passage par l'IDE Arduino doit devenir transparent pour les élèves (comme dans mBlock 5).
- **Retour visuel des boutons** (toute l'application, modes carte et Scène) : enfoncement au clic, onde qui part du point cliqué, survol légèrement éclairci, contour visible au clavier ; « Générer le code », « Copier » et « Télécharger .ino » passent 1,4 s au vert avec « ✓ Code généré / Copié / Téléchargé » ; la barre d'état s'illumine à chaque nouveau message. Animations coupées si le système demande moins d'animations. Testé dans Chrome (Blockly simulé), aucune erreur ; générateur 39/39.
- **Téléversement transparent** : pistes présentées à l'enseignant (serveur de compilation + téléversement depuis le navigateur, petit logiciel installé sur les postes, ou carte programmée une fois qui exécute les programmes envoyés) ; choix attendu.

## 19 décembre 2026 — Essais sur la carte Uno : protocole et bloc « moniteur série »

- **Demande de l'enseignant** : s'attaquer à la tâche restante n° 3, la programmation avec la carte Uno.
- **Protocole** `vaublocks/tests/PROTOCOLE_ESSAIS_CARTE.md` : préparation de l'IDE, puis 14 essais avec montage, blocs, résultat attendu et cases à remplir ; tableau final des valeurs à renvoyer (luminosité, joystick, servomoteurs, ultrasons, RFID, moteurs, suiveurs de ligne).
- **Nouveau bloc « afficher sur le moniteur série [texte] (valeur) »** (catégorie Contrôle) : nécessaire pour lire les capteurs sur la carte. Code : `Serial.begin(9600)` ajouté au démarrage, `Serial.print("texte ")` puis `Serial.println(valeur)` ; sans valeur, le texte seul ; guillemets du texte protégés. Partage `Serial.begin` avec le bloc RFID sans dupliquer la fonction `afficherBadge`.
- Tests : générateur 39/39 (nouveau cas 39). Non testé sur carte : c'est l'objet du protocole.
- **À régler après les essais** : centre du joystick (450 relevé à l'essai dans REPRISE.md, 512 supposé dans le pupitre virtuel du mode Scène), sens des axes.

## 16 décembre 2026 — Servomoteurs standards et train avant directeur

- Types `servostd` (MG946R, blocs de `servo`) et `cservostd` (FS5106R, blocs de `cservo`).
- Type `train` : train avant directeur, un seul servomoteur ; blocs « tourner les roues de … à droite / à gauche de … ° » (limité à 30°) et « mettre tout droit ». Code : `Servo direction_N`, 90 = tout droit. Sens à vérifier sur le matériel.
- Maquette « Train avant directeur : servomoteur + joystick » et exemple `exemples/direction-joystick.vaublocks` (milieu du joystick pris à 450, à ajuster). Pas encore utilisable en mode Scène.
- Encadré : alimentation séparée de 5 à 6 V pour les servomoteurs standards.
- Tests : 38 cas du générateur. Rien n'a été essayé sur une carte.

## 16 décembre 2026 — Maquettes « suiveur de ligne » et moteurs à l'horizontale

- **Demande de l'enseignant** : deux maquettes, suiveur de ligne 3 capteurs et 5 capteurs, avec commande de 2 moteurs ; ensemble contrôleur + moteurs à l'horizontale.
- **Maquettes** `suiveur3` et `suiveur5` : barrette + contrôleur I²C avec 2 moteurs TT + bouton de départ. Non proposées en mode Scène (modules pas encore pris en charge).
- **Schéma** : les trois ensembles (TT, FIT0564, WT751) ne pivotent plus (`flat`) ; moteurs écartés de 8 mm pour que leurs fils ne croisent plus ceux de la batterie.
- Tests : câblage sans croisement (40 montages de 6 modules, 15 de 11 modules), générateur 36/36, scène et sons sans erreur.

## 16 décembre 2026 — Barrette suiveuse 3 capteurs

- **Demande de l'enseignant** : ajouter sa barrette à 3 capteurs TCRT5000 (carte 69 × 28 mm) au suivi de ligne.
- **Module `line3`** : 2 câbles Grove → Dupont sur Dn (L, C, alimentation) et Dn+2 (R), 3 broches réservées. Blocs : position de la ligne (0, ±25, ±50, ±100 si perdue), nombre de capteurs sur le noir, capteur n° …
- **Tracé des câbles** généralisé aux modules à 2 câbles ; ordre des fiches fixe, pour que le schéma montre les bons fils.
- **À vérifier sur la carte** : ordre des broches imprimé (dessin : L, C, R, −, +), capteur L à gauche, et valeur sur le noir. Les vendeurs se contredisent ; `NOIR3 = HIGH` par défaut (TinyTronics), à passer à `LOW` si besoin.
- Tests : générateur 36/36, câblage sans croisement, scène et sons sans erreur. Non testé sur une vraie carte ; pas encore utilisable dans le mode Scène.

## 15 décembre 2026 — Blocs de calcul et suiveurs de ligne : un correcteur PID est programmable

- **Demande de l'enseignant** : pouvoir programmer un correcteur PID pour le robot suiveur de ligne (défi 1 du concours de Francfort, 14 avril 2027) ; publication directe sur `main`.
- **Catégorie « Calculs »** : + − × ÷ (et puissance), « contraindre … entre … et … ». **Logique** : « et / ou », « pas ». **Contrôle** : « attendre jusqu'à ce que », chronomètre (secondes) et remise à zéro, « arrêter le programme ».
- **Générateur** : le type des variables est déduit des calculs (une division donne un `float`), avec plusieurs lectures du programme quand une variable est remplie plus loin ; produit de deux entiers calculé en `long` s'il risque de dépasser 32767 ; avertissement pour une case vide ou une division par 0.
- **Module « Capteur suiveur de ligne »** (Grove 101020172, numérique, noir = 1) : bloc « voit du noir ».
- **Module « Barrette suiveuse 5 capteurs »** (HW-871, 97 × 26 mm, hors catalogue Grove) : 3 câbles Grove → Dupont sur Dn, Dn+2, Dn+4 (D2, D3 ou D4 sur Uno ; D2 sur Nano), 5 broches réservées, conflits détectés. Blocs : position de la ligne (-100 à 100, avec mémoire du côté où la ligne est perdue), nombre de capteurs sur le noir, capteur n° … (1 = noir).
- **Exemple** `exemples/suiveur-pid.vaublocks`, ouvert par le bouton « Ouvrir l'exemple » (encadré « À savoir ») : barrette sur D2, contrôleur + 2 moteurs TT sur I2C1, bouton sur D8.
- **Documenté** : Grove noir = niveau haut (wiki Seeed) ; HW-871 noir = niveau bas, dimensions (fiches Funduino). **Supposé** : OUT1 à gauche, brochage de la barrette et emplacement des 5 capteurs sur le dessin. La constante `NOIR` en haut du code permet d'inverser si besoin.
- Tests : générateur 35/35 (7 nouveaux cas), câblage sans croisement, scène, sons et sb3 conformes. Programme de l'exemple compilé (g++, fonctions Arduino simulées) et essayé sur une piste simulée : ligne de 5 cm suivie dans des virages de 10 à 40 cm de rayon, arrêt après la bande d'arrivée.
- Vérifié dans Chrome avec le vrai Blockly 12.3.1 : ouverture de l'exemple, schéma à 3 câbles, catégories Calculs et Capteurs Grove, code généré.
- **Non testé sur une vraie carte ni sur un robot.** Les réglages de départ (Vbase 50, Kp 0,2, Kd 0,4, 800 ms à l'arrivée, durée minimale 10 s) sont à ajuster. Ces nouveaux modules ne sont pas encore utilisables dans le mode Scène.

## 15 décembre 2026 — Mode Scène « avec la carte » : piloter un lutin avec le joystick (Arduino Uno)

- **Décisions de l’enseignant** : tout se passe dans le mode Scène ; on y retrouve le montage complet, avec le choix **Maquette** (ex. manette joystick de Mission Labyrinthe) ou **Libre** ; un mode sans carte (pupitre virtuel) ; on commence par l’**Arduino Uno**.
- **Barre « 🔌 Avec la carte Arduino : Non · Maquette · Libre »** sous le sélecteur de mode (mode Scène seulement). Avec la carte, le panneau « 1 Affectation des entrées / sorties » réapparaît en haut (montage, schéma, ports) ; il suit le choix Maquette / Libre (fonction `montageKind()`), le reste de la page Scène ne change pas.
- **Blocs Grove dans la scène** : catégories bleues « Capteurs Grove » et « Actionneurs Grove » ajoutées à la scène pour les modules du montage. Pris en charge dans la scène : joystick (X, Y, bouton appuyé), bouton, potentiomètre, luminosité, température (°C), détecteurs PIR, DEL, buzzer, relais. Les autres modules sont signalés « pas encore dans la scène ». Le Stop éteint les sorties.
- **Pupitre sous la scène** : état de la liaison, bouton « 🔌 Connecter la carte » ; **sans carte, pupitre virtuel** (joystick à faire glisser avec bouton « appuyer », bouton poussoir, curseurs potentiomètre / luminosité / température, case « mouvement » pour le PIR, voyants DEL / relais, buzzer qui bipe) ; avec la carte, valeurs réelles affichées en direct.
- **Programme pont** `vaublocks/pont/vaublocks_pont.ino` (à téléverser une fois par carte avec l’IDE Arduino, sans bibliothèque) : envoie `A,a0..a5;D,d2..d8` toutes les 40 ms à 115200 bauds ; reçoit `H4` / `L4` (sortie haute / basse), `I4` (entrée), `R` (tout éteindre), `?` (version). Lien de téléchargement dans l’aide du mode Scène.
- **Liaison USB** `vaublocks/vaublocks-pont.js` : Web Serial (Chrome ou Edge sur ordinateur), lecture ligne à ligne, déconnexion propre.
- **Valeurs du joystick virtuel** : 200 à 800 (centre 512), 1023 quand on appuie, comme indiqué pour le joystick Grove. **À vérifier avec la vraie manette** : sens des axes (X vers la droite, Y vers le haut ?) et plage réelle.
- Tests : nouveau `tests/test-scene-carte.py` (Blockly simulé + **faux port série**) : panneau de montage masqué / affiché, maquette manette, blocs joystick et bouton proposés, joystick virtuel qui déplace le lutin, bouton virtuel qui fait parler le lutin, connexion de la carte simulée, joystick et bouton « réels » qui pilotent le lutin, Stop → ordre `R`, retour au mode Libre ; aucune erreur. Programme pont compilé sans erreur (g++, fonctions Arduino simulées). Tests Scène, Sons, sb3, câblage (0 croisement) et générateur 28/28 conformes. Scripts `?v=20261215a`.
- **Non testé sur une vraie carte** : à essayer avec la manette (téléverser le pont, cocher « Avec la carte » › Maquette › Manette joystick, brancher A0 et D2, « Connecter la carte »).

## 15 décembre 2026 — Tâches restantes liées à Mission Labyrinthe

- La maquette « Manette joystick » est la ressource des activités 2 et 3 de la séquence « Mission Labyrinthe 2 » (câblage virtuel d'après la vraie manette, chaîne d'information).
- **À faire :** essayer la maquette dans l'interface réelle (vrai Blockly) avec la manette en main ; puis concevoir avec l'enseignant l'**interfaçage manette ↔ jeu Scratch** (lecture de l'Arduino par le navigateur, mode Scène de VAUBLOCKS ou extension Scratch : solution à choisir) ; enfin valider sur carte Arduino.
- La galerie des jeux (site VAUBAN, `galerie/`) n'utilise pas VAUBLOCKS ; sa mise en service est suivie dans le journal du site et celui de Mission Labyrinthe.

## 14 décembre 2026 — Maquette « Manette joystick » (4e · Mission Labyrinthe)

- Ajout dans `MAQUETTES` (mode Maquettes) de la manette réalisée en classe : **joystick Grove** (101020028, entrée analogique, occupe A0 et A1 sur le port choisi) et **bouton poussoir Grove** (101020003, entrée numérique), sur Arduino Uno + Grove Base Shield. Support découpé (modélisé sous SolidWorks, « Manette.SLDPRT »).
- Usage prévu : séquence 4e « Mission Labyrinthe 2 », activité 2 (diriger le personnage du jeu avec le joystick) et activité 3 (chaîne d'information : le câblage virtuel aide à repérer acquérir / traiter / communiquer).
- Les ports ne sont pas imposés : les élèves branchent les deux modules eux-mêmes (photo de l'enseignant : ports exacts à confirmer).
- À venir : relier la manette au jeu Scratch de chaque binôme (mode Scène de VAUBLOCKS ou lecture des .sb3, déjà prévue).
- Vérification : ajout identique à la maquette « Abribus » (types `joy` et `button` existants) ; essai dans l'interface non fait ici (Blockly chargé depuis unpkg, inaccessible depuis l'environnement de Claude).
- **Complément (14 décembre, soir) — support de la manette dessiné** : les maquettes peuvent maintenant avoir un **support** (`support` : contour, trous, cadre) et des **emplacements fixes** (`places`, par type de module). Pour la manette : haricot jaune d'après le modèle SolidWorks, Arduino + shield au centre, **joystick sur le lobe gauche** (côté connecteurs analogiques) et **bouton sur le lobe droit** (côté connecteurs numériques). Les modules restent à leur place, branchés ou non ; l'élève tire seulement les câbles (A0 et D2 dans l'essai : 0 croisement). Le dessin est inversé gauche-droite par rapport à la photo pour garder des câbles courts. Nouvelles fonctions `maquetteCourante`, `layoutSupport`, `supportSVG` ; les autres modes ne changent pas (tests câblage et générateur 28/28 inchangés).
- **Complément (15 décembre) — forme exacte du support** : contour redessiné d'après la vue de dessus du modèle SolidWorks de l'enseignant (forme régulière et symétrique, 165 × 69 mm : bord haut bombé, bord bas creusé au milieu), 4 trous de fixation et 10 fentes des supports de modules relevés sur le modèle ; ensemble toujours inversé gauche-droite (joystick côté connecteurs analogiques). Essai A0 + D2 : 0 croisement, aucune erreur.
- **Complément (15 décembre) — orientation fidèle** : à la demande de l'enseignant, la carte est maintenant orientée comme sur la vraie manette. Le support est tourné de 90° autour du shield (connecteurs A0 à A3 vers le bord du support, comme sur le modèle SolidWorks) : **joystick en haut, bouton en bas**, plus d'inversion gauche-droite ; le shield dépasse légèrement du support, comme sur le modèle. Essai A0 + D2 : 0 croisement, aucune erreur.

- **Complément (15 décembre, nuit) — manette affichée à l'horizontale** : à la demande de l'enseignant, tout l'ensemble (support, carte, modules, câbles) est affiché pivoté de 90° : **joystick à gauche, bouton à droite**, comme une manette tenue en main. Nouvelle option `tourner` des maquettes (ici −90°) ; les textes restent horizontaux et les légendes (modules, shield, support) sont replacées sous les objets. Les autres modes et maquettes ne changent pas. Vérifié : A0 + D2 sans croisement, aucune erreur, tests câblage et générateur 28/28.

- **Complément (15 décembre, nuit) — vue conforme au modèle SolidWorks** : d'après une nouvelle capture du modèle complet, l'ensemble est pivoté dans l'autre sens (`tourner:90`) : **connecteurs A0 à A3 et prise USB en haut, bouton à gauche, joystick à droite**. Support en **gris** (comme le modèle). Contour **redessiné à partir de la capture** (échelle prise sur la carte, 5,665 px/mm ; 166 × 70 mm) : rendu symétrique par rapport à l'axe du support, lissé (rééchantillonnage + filtre de 1,6 mm) et tracé en courbes de Bézier pour des formes régulières ; le bord haut caché par la carte est prolongé par la parabole relevée de part et d'autre. Les trous et fentes de l'ancien dessin sont retirés (non visibles sur ce modèle). Vérifié : A0 + D2 sans croisement, aucune erreur, tests câblage et générateur 28/28.

- **Complément (15 décembre, nuit) — modules inclinés** : comme sur le modèle, le bouton et le joystick sont inclinés de 17° en V vers la carte. Nouvelle option `incl` (degrés) des emplacements de maquette : le module, sa fiche et la sortie du câble tournent autour du centre du module (fonction `inclineGeom`). Vérifié : A0 + D2 sans croisement, aucune erreur, tests 28/28.

## 12 décembre 2026 — Blocs du lecteur RFID ; LiPo 2S à la cote

- **Blocs RFID** (les 5 proposés, validés par l'enseignant), bleus comme les autres modules Grove :
  1. « [lecteur] lit un badge : » (vrai / faux) — vrai pendant 1 seconde après le passage d'un badge ;
  2. « numéro du badge lu par [lecteur] » (valeur) — dans une variable, celle-ci devient `unsigned long` (le numéro ne tient pas dans un `int` de l'Uno) ;
  3. « [lecteur] lit le badge n° [0012345678] » (vrai / faux) — numéro tapé par l'élève, au format imprimé sur le badge (10 chiffres, ou « 188,57934 ») ; zéros de tête retirés dans le code (sinon C++ lirait de l'octal) ; numéro incorrect signalé en tête du code ;
  4. « [lecteur] lit un badge de la liste [n° ; n°] » (vrai / faux) — numéros séparés par des points-virgules, sans passer par les listes de la librairie Variables ;
  5. « afficher sur le moniteur série le numéro du badge lu par [lecteur] » — écrit chaque nouveau badge (9600 bauds), pour découvrir le numéro de ses badges.
- **Code** : `SoftwareSerial` (fournie avec l'IDE, rien à installer) sur Dn (données du lecteur) et Dn+1 ; structure `LecteurRFID` et fonctions `lireRFID`, `badgePresent`, `numeroBadge`, `afficherBadge` ajoutées seulement si les blocs sont utilisés ; `Serial.begin(9600)` ajouté si le bloc d'affichage est utilisé ; pas de `pinMode` sur les broches du lecteur. Avertissement si deux lecteurs (une seule liaison série logicielle écoute à la fois).
- **Déduit, à vérifier avec un vrai badge** : correspondance entre la trame du lecteur (0x02 + 10 caractères hexadécimaux + 2 de contrôle + 0x03) et le numéro imprimé sur le badge (8 derniers caractères en décimal).
- **LiPo 2S** : modèle donné par l'enseignant (7,4 V 1000 mAh 25C, réf. VPLP009F, 67,5 × 34,6 × 12,7 mm, prise JST-RCY, équilibrage XH) dessiné à la cote ; fils rouge et noir qui descendent dans le bornier Power In tourné vers le bord (rotation faite juste avant dans une autre session) ; contrôleur décalé vers le bas dans les trois ensembles « contrôleur + 2 moteurs ».
- Tests : générateur 28/28 (cas 28 RFID), code RFID compilé sans erreur (g++ avec bibliothèques simulées) ; navigateur : 5 blocs RFID proposés quand le lecteur est dans le montage, 0 croisement pour les trois ensembles moteurs, tous les contrôles précédents conformes, aucune erreur JavaScript. Non testé sur carte. Version `?v=20261212g`.

## 12 décembre 2026 — Bornier Power In tourné vers le bord de la carte

- **Précision de l'enseignant** : « dans l'autre sens » signifiait le bornier tourné de 90°, entrées des fils vers le bord de la carte.
- Bornier Power In redessiné : vis côte à côte (VM à gauche, GND à droite sur la carte non tournée), ouvertures des fils vers le bord ; les fils de la LiPo arrivent par le bord. Ordre VM / GND **à confirmer** sur la carte réelle.
- Caractéristiques de la LiPo 2S demandées (message incomplet). Version `?v=20261212g` ; 0 croisement pour les trois modèles.

## 12 décembre 2026 — Contrôleur de moteurs : LiPo 2S, bornier retourné, trois modèles de moteurs

- **Retours de l'enseignant** : le bornier d'alimentation du contrôleur est dans l'autre sens ; alimentation par une **LiPo 2S** ; plusieurs modèles de moteurs utilisés (TT, FIT0564, WT751).
- Bornier Power In : VM en haut, GND en bas (interprétation « dans l'autre sens » = ordre des bornes inversé, **à confirmer**).
- Les ensembles composés montrent maintenant la **batterie LiPo 2S (7,4 V)** au-dessus du contrôleur, reliée à VM (fil rouge) et GND (fil noir), avec sa prise d'équilibrage ; taille dessinée indicative (52 × 27 mm) en attendant le modèle.
- **Trois modules** dans « actionneurs › Mouvement » : « Contrôleur + 2 moteurs TT », « Contrôleur + 2 motoréducteurs FIT0564 » (49 × 12 × 15,5 mm, axe Ø 3 × 10 mm, Gotronic) et « Contrôleur + 2 motoréducteurs WT751 » (Ø 25 × 54 mm, axe Ø 4 × 10 mm, Gotronic). Moteurs reliés aux borniers A et B ; mêmes blocs que le contrôleur ; un seul contrôleur par montage.
- Code : le connecteur Grove d'un dessin composé peut ne pas être au milieu (`plugY`), pour que le câble arrive bien sur la fiche du contrôleur dans toutes les positions.
- **micro:bit V2** : shield **BitMaker V2** (6 connecteurs Grove : P0/P1, P1/P2, P2/P12, P8/P14, P15/P16, I2C ; 4 DEL RVB) et programmation **MakeCode** notés dans les ressources ; adaptation de l'environnement prévue plus tard.
- Tests : 0 croisement pour chaque modèle (Uno et Nano), tous les contrôles précédents conformes, générateur 27/27, aucune erreur JavaScript. Version `?v=20261212f`.

## 12 décembre 2026 — Choix de la carte (Uno, Nano, micro:bit), lecteur RFID, moteurs sur le contrôleur

- **Demandes de l'enseignant** : en mode pilotage de carte, choisir la carte en haut avec une représentation cliquable de chacune (Arduino Uno, Arduino Nano A000005 avec le Grove Shield Nano 103100124, micro:bit V2) qui affiche l'environnement adéquat ; ajouter le lecteur RFID Grove 125 kHz (113020002) dans Communication, blocs plus tard ; ajouter des moteurs branchés sur les deux borniers du contrôleur de moteurs.
- **Choix de la carte** : bandeau « Ma carte » sous le choix du mode (caché en mode Scène), trois cartes dessinées et cliquables. L'en-tête de la page, le schéma, les messages de branchement et l'en-tête du code suivent la carte choisie. Changer de carte garde chaque module sur son port s'il existe sur la nouvelle carte (I2C1… devient I2C sur la Nano), sinon le module est débranché et signalé. La carte est enregistrée dans le fichier `.vaublocks` et restaurée à l'ouverture.
- **Arduino Nano + Grove Shield Nano** :
  - **documenté** : shield 45 × 41 × 11 mm, 8 connecteurs (3 analogiques, 3 numériques, I2C, UART) d'après Gotronic ; brochage A0, A2, A6, D2, D4, D6 d'après le wiki Seeed ; Nano 45 × 18 mm, mini-USB, ATmega328 ;
  - **relevé sur la photo du fabricant** : D2, D4, D6, UART sur le bord du haut, A0, A2, A6, I2C sur le bord du bas, connecteurs couchés ; rangées de broches recopiées (sérigraphie) ; prise USB à gauche ;
  - **déduit** : ordre des broches dans chaque connecteur (GND, VCC, Dn+1, Dn, comme sur l'Uno) ; A6/A7 étant des entrées analogiques seulement sur la Nano, les connecteurs analogiques n'acceptent que des modules analogiques (déjà le cas) ;
  - les câbles partent dans l'axe des connecteurs (vers le haut ou le bas) ; recherche de disposition sans croisement inchangée ;
  - code : identique à l'Uno (même microcontrôleur) ; en-tête « Arduino Nano + Grove Shield pour Arduino Nano » et rappel du réglage de l'IDE (Arduino Nano, ATmega328P, sinon « Old Bootloader »).
- **micro:bit V2** : carte affichée avec la mention « bientôt » ; un clic affiche « environnement en préparation » sans changer de carte. **En attente de l'enseignant** : accessoire utilisé (shield Grove pour micro:bit ?) et langage visé (MakeCode, MicroPython).
- **Lecteur RFID 125 kHz** (famille « communication / identification », groupe « Identification (RFID) ») : carte 40 × 20 mm reliée à son antenne plate 43 × 33 mm, cotes Gotronic. Branché sur un connecteur numérique (2 broches, liaison série logicielle comme l'exemple Seeed). Pas encore de blocs.
- **Contrôleur + 2 moteurs** : nouveau module composé du contrôleur I2C et de deux moteurs à courant continu branchés sur les borniers A (A1, A2) et B (B1, B2) par des fils rouge et noir. Il utilise les mêmes blocs que le contrôleur seul ; un seul contrôleur possible (adresse 0x14), seul ou avec moteurs. **Moteurs supposés** : moteurs « TT » jaunes à réducteur (70 × 22,5 × 18,8 mm, axe double) — référence à confirmer. Le bornier d'alimentation (VM / GND) reste à relier à des piles (non dessinées).
- Tests : générateur 27/27 ; navigateur : tous les contrôles précédents conformes, plus Nano (8 connecteurs, 0 croisement avec 6 modules dont RFID et moteurs, en-tête du code, refus d'une DEL sur A6, enregistrement de la carte), micro:bit en préparation, retour à l'Uno avec ports conservés ; Maquette Designer conforme ; aucune erreur JavaScript. Non testé sur carte.
- Version : `?v=20261212e`.

## 12 décembre 2026 — Bouton grand écran dans le titre ; liste des limites

- **Demande de l’enseignant** : placer l’icône du grand écran au niveau du titre « Scène », à droite ; consigner dans le journal ce qui n’est pas encore pris en charge.
- Le bouton ⛶ est maintenant dans la barre de titre « 3 Scène », à droite. En grand écran, la barre de titre reste visible (bouton 🗗 pour revenir, ou Échap) et la scène se calcule sous la barre des boutons.
- Nouvelle section permanente en tête du journal : **« Mode Scène — ce qui n’est pas encore pris en charge »** (blocs Scratch ignorés à l’ouverture, traductions approchées, fonctions absentes). Les noms des blocs ignorés affichés à l’ouverture d’un .sb3 sont désormais en français.
- L’enseignant va tester l’ouverture d’un vrai fichier .sb3. Script `?v=20261212q`.

## 12 décembre 2026 — Ouverture des projets Scratch (.sb3)

- **Demande de l’enseignant** : pouvoir ouvrir des fichiers Scratch .sb3 (le format `.vaub` reste en réflexion).
- **📂 Ouvrir** accepte maintenant `.vaub` et `.sb3`. Le zip est lu dans le navigateur, sans bibliothèque ajoutée (`DecompressionStream`), puis chaque élément est traduit :
  - lutins (position, direction, taille, visibilité, sens de rotation, costumes avec leur **centre de rotation** Scratch, images PNG haute définition), arrière-plans, sons (y compris les WAV « IMA ADPCM » de Scratch, décodés par VAUBLOCKS car les navigateurs ne les lisent pas), variables et leurs valeurs, messages ;
  - **≈ 80 blocs Scratch** traduits vers les blocs VAUBLOCKS (événements, mouvement, apparence, son, contrôle, capteurs, opérateurs, variables) ; « penser » devient « dire », « envoyer à tous et attendre » devient « envoyer à tous » ;
  - les scripts de la **scène** Scratch vont dans un lutin invisible « Scène (scripts) » ;
  - « couleur touchée » garde la couleur exacte du projet Scratch (ajoutée au menu des couleurs du projet).
- **Blocs non pris en charge** (clones, listes, stylo, blocs personnalisés, demander/réponse, effets graphiques, extensions…) : ignorés, et la barre d’état indique lesquels, pour que l’élève ou l’enseignant sache quoi refaire.
- Les centres de rotation et les couleurs du projet sont aussi gardés dans les fichiers `.vaub`.
- Barre de la scène : boutons sur une seule ligne (passage à la ligne propre quand la colonne est étroite).
- Tests : `tests/test-sb3.py` avec `tests/exemple-scratch.sb3` (fabriqué par `tests/fabrique-test-sb3.py`) : 16 blocs traduits, 3 scripts, clones signalés, le lutin avance, rebondit, compte le score en touchant le rouge, le message change l’arrière-plan ; aucune erreur. Tests Scène conformes. Script `?v=20261212p`.
- **À vérifier** avec de vrais projets d’élèves (ex. les 4 exercices de révision 3e et Mission Labyrinthe).

## 12 décembre 2026 — Scène en grand écran ; lutin mBot

- **Bouton ⛶ dans la barre de la scène** : la scène occupe toute la fenêtre (fond sombre, proportions 4:3 conservées, la barre drapeau / stop / ouvrir / enregistrer reste en haut). Retour par le bouton 🗗 ou la touche Échap ; la taille suit la fenêtre.
- **Lutin mBot** (robot éducatif à roues, dessin original sans logo de marque, en attendant l’icône de la fiche 3e qui n’est pas dans le dépôt) : 3 costumes — vue de dessus orientée vers la droite (pour les jeux de déplacement et de suivi de ligne), vue de face (capteur à ultrasons en « yeux »), vue de profil. Sons de départ : Pop et Moteur. 17 lutins.
- Tests Scène conformes ; grand écran testé à 1366 × 768 (scène 929 × 697), sortie par Échap. Script `?v=20261212n`.

## 12 décembre 2026 — Ouvrir et enregistrer un programme (modes Maquettes et Libre)

- **Demande de l'enseignant** : pouvoir charger un fichier ou l'enregistrer via le navigateur (Windows), en haut à côté du bouton « Nouveau programme ».
- Deux boutons **« Ouvrir… »** et **« Enregistrer »** à droite de « Nouveau programme », visibles en modes Maquettes et Libre (cachés en mode Scène, qui a déjà ses propres boutons).
- **Fichier `.vaublocks`** (texte JSON) : application, version du format, date, mode (maquette ou libre), maquette choisie, modules avec leur identifiant et leur port, blocs du programme (sérialisation Blockly).
- **Enregistrer** : dans Chrome et Edge, fenêtre Windows « Enregistrer sous » (choix du dossier et du nom, nom proposé `mon-programme.vaublocks`, puis le dernier nom utilisé) ; dans les autres navigateurs (Firefox…), le fichier va dans **Téléchargements**.
- **Ouvrir** : demande de confirmation si un montage ou un programme est en cours, puis fenêtre Windows d'ouverture (`.vaublocks` ou `.json`). Le mode, les modules, les ports et les blocs sont restaurés ; les étiquettes de port des blocs se remettent à jour. Un module inconnu est ignoré et signalé ; un fichier qui n'est pas un programme VAUBLOCKS est refusé sans toucher au montage.
- Tests (navigateur, Blockly simulé) : enregistrement → fichier `mon-programme.vaublocks` avec luminosité A0, DEL D4, buzzer D7 ; montage vidé puis fichier rouvert → mêmes modules, mêmes ports, listes synchronisées ; fichier invalide refusé ; boutons cachés en mode Scène ; aucune erreur JavaScript. **Aller-retour des blocs à vérifier avec le vrai Blockly** (en ligne).
- Version : `index.html?v=20261212d`.

## 12 décembre 2026 — Costume d’époque pour Vauby et Margot

- **Retour de l’enseignant** : Vauby encore plus masculin et costume plus d’époque ; Margot : garder la tête, même costume que Vauby avec une autre couleur.
- **Costume Louis XIV commun** (option `coat` du gabarit) : justaucorps long jusqu’aux genoux, rangée de boutons dorés, grands parements de manches bordés d’or, poches à rabat, baudrier en écharpe, cravate de dentelle, bas blancs, souliers à boucle dorée.
- **Vauby** : bleu roi, parements et baudrier rouges ; visage plus masculin (mâchoire marquée, yeux plus petits, moustache en croc, mouche sous la lèvre, sillons des joues) ; perruque plus fournie sous le tricorne.
- **Margot** : même tête (chignon, ruban, perles, cils), même costume en bordeaux avec parements et baudrier verts.
- Tests Scène conformes. Script `?v=20261212m`.

## 12 décembre 2026 — Vauby plus masculin, Margot pour la parité

- **Retour de l’enseignant** : Vauby faisait trop féminin ; demande d’un personnage masculin et d’un personnage féminin.
- **Vauby** : visage plus carré, sourcils épais, fine moustache, plus de joues rosées, perruque plus courte ; justaucorps bleu plus sombre. Il reste le personnage par défaut.
- **Margot**, ingénieure du XVIIe siècle (nouveau) : chignon avec ruban vert, robe bordeaux à ceinture verte, boucles d’oreilles en perle, cils ; mêmes accessoires que Vauby (plan, compas) et mêmes 3 costumes (plan, marche, compas). Sons de départ : Pop et Harpe.
- Gabarit humain enrichi (options visage carré, sourcils épais, moustache, cils, jupe dessinée derrière les bras). 16 lutins. Tests Scène conformes. Script `?v=20261212l`.

## 12 décembre 2026 — Personnages plus chaleureux, deux collégiens

- **Retour de l’enseignant** : rendre les personnages plus « humains », couleurs plus chaudes, dessins plus réalistes.
- **Gabarit humain commun** (proportions enfant, dégradés de peau et de vêtements, yeux avec iris et reflet, sourcils, nez, joues rosées, ombre au sol) ; 3 costumes chacun : debout, marche, coucou (bras levé, bouche ouverte).
- Personnages redessinés avec ce gabarit : **Vauby** (ingénieur XVIIe : tricorne avec cocarde, perruque, justaucorps, plan / compas) et **Stella** (le visage se voit maintenant derrière la visière).
- **Nouveaux** : **Léa** (cheveux auburn, pull corail, jean) et **Tom** (cheveux bouclés, sweat jaune).
- Robo, Drony, Rovi, Gloup et Roux : volumes en dégradé, reflets, contours colorés au lieu de noirs, teintes plus chaudes ; Pixel : palette plus chaude avec ombres en pixels.
- 15 lutins dans la bibliothèque. Tests Scène conformes. Script `?v=20261212j`.
- Correction : la bibliothèque (sons, lutins, arrière-plans) s’ouvrait par-dessus le panneau et était coupée en bas ; elle s’affiche maintenant dans le panneau, sous les onglets, qui s’agrandit pour tout montrer (39 sons visibles). Script `?v=20261212k`.

## 12 décembre 2026 — Sons plus réalistes, instruments, panneau en onglets

- **Retour de l’enseignant** : sons trop « métalliques » ; demande de sons d’instruments ; panneau à renommer et à mieux séparer (lutins, décors, sons).
- **Nouvelle synthèse** (toujours calculée dans le navigateur, sans fichier ni droits) : corde pincée (Karplus-Strong) pour guitare et harpe, partiels légèrement inharmoniques et marteau pour le piano, souffle filtré et vibrato pour la flûte, archet et formants pour le violon, filtre qui s’ouvre pour la trompette, bruits filtrés pour les percussions, réverbération légère sur la plupart des sons.
- **39 sons** en 3 familles : Effets (pop, goutte, bulle, bip, clic, toc toc, pas, applaudissements, tic-tac, klaxon, pièce, saut, woosh, laser, explosion, moteur, alarme, ding, cloche d’église), Instruments (piano, guitare, harpe, violon, flûte, trompette, xylophone, orgue, grosse caisse, caisse claire, charleston, cymbale, clap), Musiques (victoire, défaite, fanfare, roulement de tambour, mélodie joyeuse, berceuse à la harpe). Les anciens projets gardent leurs sons (mêmes identifiants).
- **Bloc « jouer la note »** : 8 instruments réalistes (piano, guitare, harpe, violon, flûte, trompette, xylophone, orgue) et 13 notes, de do grave à sol aigu.
- **Panneau « Lutins, arrière-plans et sons »** en 3 onglets colorés avec compteurs : 🧍 Lutins (lutins, réglages, costumes), 🏞️ Arrière-plans, 🔊 Sons (choix du lutin, sons, bibliothèque classée par famille). Étape 1 du bandeau renommée « Lutins, décor et sons ».
- Sons du projet préparés en arrière-plan à l’ouverture du mode Scène (le plus long, la mélodie, se calcule en 0,2 s). Tests Scène et Sons conformes, aucune valeur invalide dans les 39 sons. Script `?v=20261212i`.

## 12 décembre 2026 — Bibliothèque de sons (mode Scène)

- **18 sons libres de droits**, créés par synthèse dans le navigateur (Web Audio) : aucun fichier téléchargé, aucune licence à vérifier. Pop, Bip, Clic, Saut, Pièce, Bulle, Ding, Laser, Woosh, Tambour, Explosion, Alarme, Moteur, Cloche, Victoire, Défaite, Fanfare, Mélodie joyeuse (4 s). Volumes égalisés (crête à 70 %).
- **Import** de ses propres sons (MP3, WAV, OGG, 2 Mo au maximum), enregistrés dans le projet `.vaub`.
- **Panneau des lutins** : ligne « Sons de … » (▶ écouter, ✕ retirer, ＋ Son). Vauby démarre avec Pop et Fanfare ; les autres lutins avec Pop.
- **Nouvelle catégorie de blocs « Son »** (rose #c2549f) : jouer le son, jouer le son jusqu’au bout, arrêter tous les sons, jouer la note (do à mi aigu) pendant … secondes avec piano / flûte / orgue / synthé, mettre / ajouter au volume, volume. Le bouton Stop coupe aussi les sons.
- Tests : `tests/test-sons.py` (bibliothèque, ajout, « jusqu’au bout » attend la fin du son) ; tests Scène conformes ; les 18 sons produisent bien un signal. Script `?v=20261212h`.

## 12 décembre 2026 — Tricorne de Vauby redessiné

- Le chapeau de Vauby ressemblait à un croissant ; il est redessiné en vrai tricorne vu de face (pointe avant vers le bas, deux cornes sur les côtés, bord doré). Script `?v=20261212f`.
- Mode Scène aligné sur la nouvelle charte vauban.lu : polices Asap / Fira Sans et turquoise #008e96 dans la scène et le panneau des lutins. Script `?v=20261212g`.

## 12 décembre 2026 — Charte vauban.lu dans VAUBLOCKS

- Charte du site alignée sur vauban.lu (détail dans `JOURNAL_PROJET.md`) : polices Asap / Fira Sans, couleurs d'interface Vauban.
- Couleurs des blocs : **Capteurs et Actionneurs Grove inchangés (#1565c0)**, pour rester identiques aux modules du câblage et ne pas se confondre avec le bleu Vauban ; Démarrage → turquoise lycée #008e96 ; Logique et Maths → rouge Vauban #e53157 ; Variables → prune #982a58 ; Contrôle reste or #c99a2a (le jaune #fecc00 rendrait le texte blanc illisible).
- Tests : générateur 27/27 ; navigateur : tous les contrôles conformes, aucune erreur JavaScript.

## 12 décembre 2026 — Nouveaux personnages ; Vauby devient un ingénieur du XVIIe siècle

- **Personnage principal** (proposé par défaut) : Vauby, petit ingénieur inspiré de l'époque et du métier de Vauban (tricorne bordé d'or, perruque, justaucorps bleu, plan roulé, compas). Dessin original, sans portrait. 3 costumes : « plan », « marche », « compas » (bras levé, bouche ouverte).
- L'ancien robot Vauby devient **Robo** (2 costumes).
- **Bibliothèque** : 6 personnages de plus, 2 costumes chacun (animation) : Drony (drone), Rovi (rover à chenilles), Gloup (goutte, costume aplati), Stella (astronaute, saut), Roux (renard bricoleur), Pixel (héros 8-bit, marche). Total : 13 lutins.
- **Nouvel arrière-plan « Citadelle »** : fort en étoile vu de dessus (fossé en eau, remparts, cour, bâtiments). 6 arrière-plans au total.
- Version du script : `?v=20261212e`. Tests Scène conformes, sans erreur JavaScript.

## 12 décembre 2026 — Moteur du mode Scène (type Scratch)

- **Nouveau fichier `vaublocks/vaublocks-scene.js`** (chargé par `index.html`, `?v=20261212d`) : tout le mode Scène, séparé de la partie Arduino.
- **Scène 480 × 360** (repère Scratch : centre 0,0 ; x de -240 à 240, y de -180 à 180), coordonnées de la souris affichées, drapeau vert, stop. On peut déplacer les lutins à la souris ; un clic sur un lutin lance ses scripts « quand ce lutin est cliqué ».
- **Lutins, costumes, arrière-plans** : bibliothèque de dessins originaux VAUBLOCKS (Vauby le robot avec 2 costumes, balle, étoile, voiture vue de dessus, flèche, pomme) et 5 arrière-plans (blanc, quadrillage gradué pour apprendre les coordonnées, prairie, espace, labyrinthe avec murs noirs et arrivée verte). Import d'images PNG, JPG, GIF ou SVG depuis l'ordinateur. Réglages du lutin : nom, x, y, direction, taille, visible.
- **Un programme par lutin**, comme dans Scratch : cliquer sur un lutin affiche ses scripts. Variables communes à tous les lutins, affichées en haut à gauche de la scène.
- **67 blocs en français**, dans 7 catégories : Événements (drapeau, touche, clic sur le lutin, messages), Mouvement, Apparence (dire, costumes, arrière-plans, taille, montrer/cacher, premier plan), Contrôle (attendre, répéter, répéter indéfiniment, si / sinon, attendre jusqu'à, répéter jusqu'à, stop), Capteurs (lutin/bord/souris touché, couleur touchée parmi 12 couleurs, distance, touche pressée, souris, chronomètre), Opérateurs, Variables. Couleurs : teintes adoucies de la charte ; Mouvement en bleu-violet pour rester distinct du bleu des blocs Grove.
- **Interpréteur** : chaque script tourne en parallèle (30 images par seconde), comme dans Scratch ; collisions au pixel près (lutins entre eux, couleurs, bord). Un clic sur un groupe de blocs l'exécute seul (un 2e clic l'arrête) ; un clic sur un bloc valeur affiche sa valeur.
- **Enregistrer / Ouvrir** : fichier `.vaub` (projet complet : lutins, images, scripts, variables). « Nouveau programme » en mode Scène repart d'un projet neuf, après confirmation.
- **Tests** : nouveau `vaublocks/tests/test-scene.py` (Blockly simulé) : boucle, touche, couleur touchée dans le labyrinthe, messages et variables, deux lutins, stop, retour au mode carte, sans erreur JavaScript. En ligne avec le vrai Blockly 12.3.1 : les 67 blocs se créent sans erreur, un script drapeau + répéter + avancer + costume suivant s'exécute. Câblage : résultats inchangés ; générateur 27/27.
- **Pas encore fait** : sons, clones, stylo, scripts de l'arrière-plan, lien avec la carte (joystick Grove → lutin, via le mode LIVE). Dans le labyrinthe fourni, mettre Vauby à 50 % de taille pour qu'il passe dans les couloirs.

## 12 décembre 2026 — Trois modes de travail : Scène, Maquettes, Libre

- **Décision de l'enseignant** : VAUBLOCKS accueillera aussi un environnement de type Scratch (scène, lutins, arrière-plans), comme deuxième mode de la même page plutôt qu'un outil séparé. La simulation des montages Arduino restera dans les modes carte (schéma de câblage animé), plus tard.
- **Sélecteur en haut de page** « Je travaille avec : 🎭 Scène · 🧩 Maquettes · 🔧 Libre ». Il remplace le choix « Montage : Maquettes / Libre » du panneau 1, où ne reste que la liste des maquettes (mode Maquettes).
- **Modes Maquettes et Libre** : écran inchangé. « Générer le code » et le mode d'exécution (LIVE / UPLOAD) passent dans le panneau 3 « Code à téléverser sur la carte » ; « Nouveau programme » reste en haut, dans les deux familles de modes.
- **Mode Scène (squelette)** : bandeau d'étapes « Lutins et décor · Programmation · Je teste » ; câblage, code et mention Arduino/Grove masqués ; panneau « Scène » (480 × 360, drapeau vert et stop, désactivés) et panneau « Lutins et arrière-plans », à remplir à l'étape suivante ; catégories de blocs Événements, Mouvement, Apparence, Contrôle, Capteurs, Opérateurs, Variables (vides pour l'instant).
- **Programmes séparés** : la scène et la carte gardent chacune leur programme ; passer de l'une à l'autre puis revenir ne perd rien (sérialisation Blockly). Revenir de la scène vers le même mode carte conserve aussi le montage.
- **Prévu (question de l'enseignant)** : commander un lutin avec un module Grove (ex. joystick) en reliant la scène à la carte par le mode LIVE (Web Serial + firmware de communication).
- Tests : câblage — résultats identiques à la version précédente ; générateur 27/27 ; changement de mode et conservation des programmes vérifiés dans Chrome (Blockly simulé), aucune erreur JavaScript. À essayer en ligne avec le vrai Blockly.

## 12 décembre 2026 — Montage vide au démarrage

- **Demande de l'enseignant** : à l'ouverture, n'afficher que la carte Arduino et le shield, sans le capteur de luminosité (A0) ni la DEL (D4) ajoutés jusqu'ici par défaut. L'enseignant a aussi approuvé la note dépliable « Pour le professeur » du cadre d'aide.
- Au chargement : 0 module, code vide (`setup` et `loop` sans instruction). Le message de câblage invite à ajouter les modules avec les menus ; la zone « Affectation des ports » affiche un encadré en pointillés « Aucun module pour l'instant… ».
- Tests : la page est d'abord vérifiée vide (0 module, messages présents), puis chaque scénario part d'un montage de test luminosité A0 + DEL D4 ajouté par le script (`VB_TEST.addInst`). Tous les contrôles conformes, aucune erreur JavaScript ; générateur 27/27.
- Version des scripts : `?v=20261212b`.

## 12 décembre 2026 — Affectation des ports à côté du câblage ; hauteurs alignées

- **Demande de l'enseignant** : utiliser la place libre à droite du schéma de câblage pour l'affectation des ports, afin de faire remonter l'écran de programmation ; aligner en hauteur l'écran de programmation et les aides.
- **Ports** : la grille de listes sous le schéma est supprimée. À droite du schéma, sous la consigne de câblage, un bloc « Affectation des ports » donne **une ligne par module** : nom, type d'entrée/sortie et référence, liste du connecteur, bouton ✕ pour retirer le module (mode libre seulement). Ligne bleue quand le module est branché, beige quand il ne l'est pas. L'ancienne liste « Débrancher / Retirer » faisait doublon et disparaît (débrancher = choisir « non branché »). Le schéma et les listes restent synchronisés.
- **Hauteurs** : espace de programmation à 680 px de zone de blocs ; la colonne de droite (code + « À savoir ») prend exactement la même hauteur (mesuré : 759 px de chaque côté), les cartes d'aide défilent à l'intérieur de leur cadre. Sur tablette et téléphone (moins de 900 px de large), la mise en page en une colonne est inchangée.
- Version des scripts : `?v=20261212a`.
- Tests : générateur 27/27 ; navigateur : tous les contrôles conformes (listes, refus, retrait, croisements), aucune erreur JavaScript ; captures à 1280 et 1366 px de large.

## 12 décembre 2026 — Cadre « À savoir » repensé pour les élèves

- **Demande de l'enseignant** : rendre les informations du cadre « À savoir pour ce prototype » plus visibles et attractives pour des collégiens.
- Le paragraphe unique devient **6 cartes courtes**, chacune avec une icône, un titre et la couleur de la catégorie de blocs concernée :
  1. 🚀 Tester mon programme : Générer le code → Copier / Télécharger .ino → téléverser avec Arduino IDE (touches dessinées comme les boutons de la page) ;
  2. 📏 Des nombres de 0 à 1023 (luminosité, potentiomètre : ni lux ni degrés, à mesurer soi-même) ;
  3. 🌡️ La température en °C ;
  4. 🎚️ C'est toi qui règles les seuils ;
  5. 📚 Bibliothèques à installer : Grove Ultrasonic Ranger, Grove 4-Digit Display, Grove Motor Driver TB6612FNG (mêmes noms que les commentaires du code généré ; le contrôleur de moteurs et l'afficheur n'étaient pas mentionnés avant) ;
  6. 🚧 Bientôt : modes LIVE et UPLOAD.
- Les informations techniques (génération locale, firmware du mode LIVE) passent dans une note dépliable « Pour le professeur ».
- Titre raccourci en « 💡 À savoir » ; le lien « Aide » du bandeau y mène toujours.
- Vérifié en capture (Chrome, Blockly simulé) : affichage correct dans la colonne de droite, aucune erreur JavaScript.

## 11 décembre 2026 — Afficheur horizontal, choix des chiffres, plein écran

- **Les 4 blocs de l'afficheur sont validés par l'enseignant.**
- **Afficheur à l'horizontale** (demande de l'enseignant, pour la lecture) : dans le schéma de câblage, l'afficheur n'est plus tourné d'un quart de tour au-dessus du shield ; il reste à plat, chiffres lisibles, et le câble arrive par la gauche, là où se trouve son connecteur sur le dessin (propriété `flat` dans `grove-modules.js`). Vérifié : 0 croisement avec DEL et buzzer, et toujours 0 sur les 15 montages à 11 modules.
- **Choix des chiffres** (exemple de l'enseignant : tableau de score, deux chiffres par équipe) : nouveau bloc « 🔢 afficher sur [afficheur] [à gauche (chiffres 1-2) / à droite (chiffres 3-4) / sur le chiffre 1…4] le nombre [ ] ». Il n'efface pas les autres chiffres. 0 à 99 sur deux chiffres, 0 à 9 sur un seul ; le zéro inutile est éteint (3 s'affiche « ␣3 »). Code : fonction `afficherPosition(afficheur, début, nb, n)`. Le bloc « deux nombres » (12:34) reste disponible pour afficher les deux scores d'un coup avec les deux points.
- **Console C++** : colonne plus étroite (la zone des blocs passe d'environ 67 % à 75 % de la largeur), police du code 12,5 → 11 px.
- **Plein écran** : nouveau bouton en haut des outils de l'espace de travail ; la zone des blocs recouvre toute la page, retour par le même bouton ou la touche Échap. Fait en CSS (et non avec l'API plein écran du navigateur) pour que les menus déroulants des blocs restent visibles.
- Version des scripts : `?v=20261211f`.
- Tests : générateur 27/27 (cas 27 complété), code de l'afficheur compilé sans erreur (g++ avec bibliothèques simulées) ; navigateur : afficheur plus large que haut, plein écran 1017 px de haut pour une fenêtre de 1100, retour par Échap, aucune erreur JavaScript. **À vérifier en ligne avec le vrai Blockly** ; non testé sur carte.

## 11 décembre 2026 — Aimantation sur la grille

- **Demande de l'enseignant** : caler les blocs sur la grille pour qu'ils s'alignent.
- L'aimantation était déjà activée avec un pas de 20 px, trop fin pour que l'alignement se voie. Le pas passe à **40 px**, avec des points de grille plus visibles : en lâchant un groupe de blocs, son coin se cale sur le point le plus proche, et deux groupes s'alignent facilement.
- Nouveau bouton **« Ranger »** (sous les boutons de zoom) : aligne tous les groupes de blocs en colonne, à gauche, sans chevauchement (fonction Blockly `cleanUp`, également disponible par clic droit « Nettoyer les blocs »).
- À vérifier en ligne avec le vrai Blockly.

## 11 décembre 2026 — Blocs Grove au bleu des modules

- **Demande de l'enseignant** : tous les blocs des modules Grove (capteurs et actionneurs) prennent le **bleu des modules du schéma de câblage** (#1565c0) : le lien entre le module branché et ses blocs se voit tout de suite. Catégories « Capteurs Grove » et « Actionneurs Grove » dans le même bleu.
- Les couleurs appréciées sont reprises pour les autres catégories : **Démarrage en turquoise** (#07999b), **Logique en terracotta** (#d9774f) ; Contrôle (ocre) et Variables (framboise) inchangés.
- Numéro de version des scripts changé (`?v=20261211d`). Rendu du thème à vérifier en ligne.

## 11 décembre 2026 — Journal VAUBLOCKS séparé du journal du site

- **Demande de l'enseignant** : un journal propre à VAUBLOCKS. Les entrées VAUBLOCKS du 28 novembre au 11 décembre ont été déplacées de `JOURNAL_PROJET.md` vers ce fichier (`vaublocks/JOURNAL_VAUBLOCKS.md`), sans réécriture. Le journal du site garde ses propres entrées (suivi global, Maquette Designer, bilans, accueil) et renvoie ici pour VAUBLOCKS.
- Bandeau de VAUBLOCKS (même jour) : pastille « Prototype en développement », liens « Aide » et « Espace Technologie » ; la tuile VAUBLOCKS de l'accueil ouvre l'application (détail dans le journal du site).
- À partir de maintenant : les séances VAUBLOCKS sont notées ici ; le tableau de suivi `suivi-projet.html` reste commun.

## 11 décembre 2026 — Charte B « VAUBAN modernisé » appliquée à VAUBLOCKS ; cotes de l'afficheur confirmées

- **Choix de l'enseignant : planche B** (parmi 4 planches proposées : A Atelier clair, B VAUBAN modernisé, C Façon Scratch, D Mode sombre).
- Appliqué à `vaublocks/index.html` :
  - polices Poppins (titres) et DM Sans (texte et blocs), chargées depuis Google Fonts ;
  - couleurs des catégories de blocs : Démarrage brun #49352f, Capteurs Grove turquoise #07999b, Actionneurs Grove terracotta #d9774f, Logique violet #6c63b5, Contrôle ocre #c99a2a, Variables framboise #b4537a (thème Blockly : styles de blocs et de catégories, fond de l'espace de travail crème, insertion turquoise) ; les capteurs et les actionneurs Grove ont désormais deux couleurs distinctes ;
  - page : fond papier, cartes arrondies et ombrées, pastilles turquoise ;
  - code : fond brun foncé, coloration des mots-clés, nombres, commentaires et avertissements.
- **Afficheur 4 digits** : cotes confirmées par l'enseignant sur la fiche Gotronic : 42 (longueur) × 24 (largeur) × 14 (hauteur) mm, comme le dessin.
- Tests : générateur 27/27 ; navigateur conformes, aucune erreur JavaScript. **Rendu du thème Blockly à vérifier en ligne** (non visible avec le Blockly simulé des tests).

## 11 décembre 2026 — Afficheur 4 digits, broches à jour dans les blocs, éditeur stabilisé

- **Afficheur 4 digits Grove 104030003 (TM1637)** (remplace « Afficheur LED 4 chiffres », famille Affichage › Texte et nombres) : 42 × 24 × 14 mm (wiki Seeed ; la fiche Gotronic n'a pas pu être relue) ; se branche sur un connecteur numérique et utilise ses deux fils (CLK = Dn, DIO = Dn+1, comme le joystick sur deux broches) ; dessin avec 4 chiffres à 7 segments (« 12:34 »).
  - 4 blocs **proposés, à valider par l'enseignant** : « afficher le nombre » (0 à 9999), « afficher deux nombres » séparés par « : » (minutes et secondes, par exemple), « effacer », « luminosité » (faible / moyenne / forte).
  - Code : bibliothèque Seeed « Grove 4-Digit Display » (`TM1637.h`) ; `TM1637 afficheur_2(2, 3); init(); set(BRIGHT_TYPICAL);` ; fonctions `afficherNombre` et `afficherDeux` ajoutées au programme (n'utilisent que `display`, `point` et `clearDisplay` de la bibliothèque).
- **Broche affichée dans les blocs mise à jour automatiquement** (signalé : DEL déplacée de D4 à D3, le bloc affichait toujours D4) : la broche est désormais une étiquette du bloc, recalculée à chaque changement du câblage ; le nom du module (DEL → DEL 1) est aussi actualisé.
- **Éditeur de blocs stabilisé** (signalé : icônes floues, taille des blocs instable) : le zoom à la molette et au pavé tactile est désactivé (la molette fait défiler) ; zoom limité entre 70 % et 120 % ; les icônes floues de Blockly (images) sont remplacées par quatre boutons nets : agrandir, réduire, taille normale, recentrer ; redimensionnement suivi automatiquement. Corbeille retirée : pour supprimer un bloc, le glisser sur la liste des catégories ou appuyer sur Suppr (rappel sous l'éditeur).
- **Catégorie Variables placée en dernier** dans la boîte à outils.
- Tests : générateur 27/27 (afficheur, syntaxe C++ vérifiée avec une bibliothèque simulée) ; navigateur : broche du bloc DEL D4 → D3 suivie, Variables en dernier, blocs de l'afficheur proposés, aucun croisement, aucune erreur JavaScript. **Non testé avec le vrai Blockly ni sur carte** : à vérifier en ligne (boutons de zoom, étiquette de broche).

## 11 décembre 2026 — Piles réalistes et mise à jour forcée des dessins

- **Retour de l'enseignant** : les piles ne paraissaient pas réelles, et le nouveau dessin de la pompe ne s'affichait pas chez lui.
- **Pompe non mise à jour** : le navigateur gardait en mémoire l'ancien fichier `grove-modules.js`. Les pages chargent maintenant les scripts avec un numéro de version (`?v=20261211a`) : à chaque modification des dessins, le numéro change et le navigateur recharge le fichier. Règle à appliquer désormais pour tout fichier JavaScript partagé.
- **Piles AA dessinées en relief** (50,5 × Ø 14,5 mm) : corps sombre et capot doré dégradés, plot + métallique, ressort côté −, mention « AA 1,5 V » ; montées tête-bêche en série avec une barrette métallique ; bornes du coupleur à gauche : + (pile du bas) vers le COM du relais, − (pile du haut) vers la cosse noire de la pompe ; repères NO / COM au-dessus et au-dessous du bornier. Aucun croisement de fils.
- Tests navigateur conformes, aucune erreur JavaScript.

## 11 décembre 2026 — Coupleur 2 piles, relais 42 mm et aperçus à la même échelle

- **Coupleur 2 piles AA** redessiné d'après le plan coté fourni par l'enseignant : 53 × 38 × 13 mm, deux piles côte à côte, ressorts, deux trous de fixation au centre ; ensemble relais + pompe + piles : 116 × 72 mm, toujours sans croisement de fils.
- **Relais à 42 × 20 mm** vue de dessus (Gotronic 42 x 24 x 20 mm, 24 = hauteur) : carte 1×2 de 40 mm, bornier à vis qui dépasse de 2 mm.
- **Aperçus des menus à la même échelle dans une famille** (signalé par l'enseignant : le relais n'avait pas la même taille seul et dans l'ensemble relais + pompe, car les grands dessins étaient réduits pour tenir dans le cadre). Chaque famille a maintenant une échelle commune (3 px/mm, ou moins si un élément est très grand, comme dans Actionneurs) et chaque aperçu affiche une règle de 10 mm.
- Tests navigateur conformes, aucune erreur JavaScript.

## 11 décembre 2026 — Pompe PM3V redessinée d'après le plan coté

- Plan coté fourni par l'enseignant : corps cylindrique Ø 27 mm, longueur 58,1 mm (tête de pompe 27,3 mm + bloc moteur), cosses de 4 mm côté moteur, entrée d'eau dans l'axe (Ø 4,3 × 6,3 mm), sortie verticale Ø 4,3 mm (hauteur 8 mm).
- Pompe dessinée couchée, vue de dessus, à l'échelle : bloc moteur sombre avec ses deux cosses (côté relais), tête de pompe claire avec la sortie vue de dessus (« sortie ↑ ») et l'entrée dans l'axe ; circuit réorganisé sans croisement : + piles → COM, NO → cosse rouge de la pompe, cosse noire → − piles. Emprise de l'ensemble : 116 × 62 mm.
- Écart à noter : la fiche Gotronic annonce 38,5 × 23,9 × 42,6 mm, différent du plan coté ; le plan de l'enseignant est retenu.
- Tests navigateur conformes (aucun croisement, aucune erreur JavaScript).

## 11 décembre 2026 — Contrôleur de 2 moteurs (I²C) et pompe commandée par relais

- **Retours de l'enseignant** : création de variables testée en ligne avec le vrai Blockly, **fonctionne** ; hauteur du relais confirmée (42 × 24 × 20 mm, 24 = hauteur) ; Maquette Designer mis en pause (le tracé de polygones point par point, attendu par l'enseignant, n'existe pas dans le prototype, limité aux formes de base et aux gabarits) : priorité aux modules Grove, les maquettes viendront ensuite.
- **Contrôleur de 2 moteurs CC Grove 108020103 (TB6612FNG)**, famille Actionneurs › Mouvement :
  - premier module **I²C** : se branche sur I2C1 à I2C4 (refusé ailleurs) ; occupe le bus I²C (A4 = SDA, A5 = SCL sur l'Uno) : un joystick sur A3 (qui utilise A4) est refusé ; un seul contrôleur possible (adresse fixe 0x14) ;
  - dessin 60 × 40 mm (Gotronic) d'après la photo fournie : connecteur I2C à gauche, bornier Power In (GND, VM), borniers moteur A et B, sorties pas-à-pas, MCU et TB6612FNG ;
  - 3 blocs repris des 6 blocs conçus avec ChatGPT (choix « moteur A / moteur B / les deux moteurs » dans le bloc) : « ⚙ faire tourner … en avant / en arrière à [75] % de vitesse », « ⚙ arrêter » (roue libre), « ⚙ freiner » (blocage) ;
  - code : bibliothèque Seeed `Grove_Motor_Driver_TB6612FNG` + `Wire`, `MotorDriver moteurs;`, `Wire.begin(); moteurs.init();`, `dcMotorRun(MOTOR_CHA, vitesse)` (vitesse en % convertie en −255 à 255), `dcMotorStop`, `dcMotorBrake` ; rappel en commentaire : moteurs alimentés par le bornier Power In (2,5 à 12 V).
- **Pompe PM3V commandée par relais** (Actionneurs › Eau, « Pompe PM3V (avec relais) ») : un seul élément regroupe le relais Grove et son circuit de puissance, dessinés à l'échelle : support 2 piles AA (3 V), pompe (38,5 × 23,9 mm, vue de dessus) et fils : + des piles → COM du relais, NO du relais → fil rouge de la pompe, fil noir de la pompe → − des piles. L'élève programme le relais (mêmes blocs « activer / désactiver ») et voit ce qu'il commande.
- Câblage : toute l'emprise d'un module est cliquable ; les textes des modules placés à gauche du shield restent lisibles (plus de texte en miroir).
- Tests : générateur 26/26 (contrôleur, vitesse donnée par une mesure, pompe ; syntaxe C++ vérifiée avec une bibliothèque simulée) ; navigateur : contrôleur refusé sur D5, accepté sur I2C2, conflit joystick A3 / bus I²C, second contrôleur refusé, blocs proposés, aucun croisement, aucune erreur JavaScript. **Non testé sur carte** ; bibliothèque Seeed à installer dans l'IDE Arduino.

## 10 décembre 2026 — Toutes les familles rangées par fonction ; carte Uno visible sous le shield

- **Rangement par fonction** étendu à toutes les familles du mode libre (choix de l'enseignant), avec intertitres :
  - commandes manuelles : Appui et contact (bouton, interrupteur, microrupteur, touche tactile) ; Réglage et direction (joystick, potentiomètre) ;
  - affichage / signalisation : Signal lumineux (DEL) ; Signal sonore (buzzer) ; Texte et nombres (écran LCD, afficheur 4 chiffres) ;
  - actionneurs : Mouvement (contrôleur moteur, servomoteurs) ; Commutation (relais) ; Eau (pompe) ;
  - communication : Sans fil (Bluetooth) ; Infrarouge (émetteur, récepteur).
  - Maquette Designer : même rangement dans la bibliothèque (modules Grove par fonction ; motorisation en Moteurs / Roues).
- **Câblage : on devine la carte Arduino Uno sous le Grove Base Shield** (demande de l'enseignant) : bord bleu-vert de la carte autour du shield, prise USB-B qui dépasse de 6,35 mm à gauche et prise d'alimentation, aux cotes standard de l'Uno ; légende « monté sur une Arduino Uno ».
- Tests : VAUBLOCKS (câblage sans croisement, aucune erreur JavaScript) et Maquette Designer conformes.

## 10 décembre 2026 — Menu « Capteurs » rangé par fonction

- **Demande de l'enseignant** : dans le menu des capteurs (mode libre), un classement par fonction est plus logique que l'ordre alphabétique.
- Le menu « Capteurs » affiche maintenant des intertitres : Lumière ; Température et humidité de l'air ; Présence et mouvement ; Distance et obstacles ; Suivi de ligne ; Eau et sol. Ordre alphabétique à l'intérieur de chaque groupe. Les autres familles restent par ordre alphabétique. Aperçu au survol inchangé.
- Tests navigateur conformes, aucune erreur JavaScript.

## 10 décembre 2026 — Catégorie « Variables » dans l'éditeur

- **Demande de l'enseignant** : ajouter la bibliothèque de variables de Blockly.
- Nouvelle catégorie **Variables** (catégorie dynamique standard de Blockly, en français) : bouton « Créer une variable… », blocs « mettre … à », « ajouter … à » (incrémenter) et le bloc qui lit la variable.
- **Traduction en C++** : chaque variable utilisée devient une variable globale, déclarée en tête du programme et initialisée à 0 ; type déduit des valeurs reçues : `bool` (état d'un bouton, d'un PIR, résultat d'une comparaison), `float` (température, nombre décimal), sinon `int` (mesures analogiques, compteurs). Nom rendu valide en C++ : accents et espaces retirés (« Lumière ambiante » → `Lumiere_ambiante`, avec le nom d'origine en commentaire), mots réservés évités (`int` → `int_var`), doublons numérotés. Avertissement si une variable est lue sans jamais recevoir de valeur, ou si « mettre … à » n'a pas de valeur.
- Tests : générateur 23/23 (compteur, mesure stockée, booléen et décimal, nom réservé et variable jamais remplie ; syntaxe C++ vérifiée avec g++) ; navigateur : catégorie présente, aucune erreur JavaScript. **Non testé avec le vrai Blockly** (bibliothèque en ligne inaccessible depuis l'environnement de test) : à essayer en ligne (création d'une variable, renommage).

## 10 décembre 2026 — Joystick : broche affichée dans les blocs

- **Signalé par l'enseignant** : dans les blocs, X doit être sur la 1re broche analogique et Y sur la 2e (joystick sur A0 : X sur A0, Y sur A1).
- Le code généré était déjà correct (`analogRead(A0)` pour X, `analogRead(A1)` pour Y, test n° 15), mais **le menu du bloc « position Y » affichait « Joystick · A0 »**, le connecteur et non la broche lue : source de confusion. Corrigé : le bloc Y affiche maintenant « Joystick · A1 », les blocs X et bouton « Joystick · A0 ». Infobulles précisées.

## 10 décembre 2026 — Menus du mode libre : ordre alphabétique et aperçu au survol

- **Demande de l'enseignant** : éléments rangés par ordre alphabétique ; l'image du module apparaît au survol pour lever les hésitations.
- Les menus natifs du navigateur ne peuvent pas afficher d'image : **menus déroulants reconstruits** (un bouton par famille, liste à gauche, aperçu à droite).
- Liste par ordre alphabétique (ordre français, accents compris) ; survoler un élément, ou le parcourir au clavier (flèches haut/bas), affiche son **dessin vue de dessus, à la même échelle pour tous** (3 px par mm), avec sa référence et ses dimensions ; éléments « à venir » ou sans connecteur libre grisés, avec « illustration à venir » le cas échéant ; clic = ajout ; Échap ou clic ailleurs = fermeture.
- Téléphone : la liste s'ouvre sur toute la largeur, l'aperçu en dessous (au toucher, l'aperçu s'affiche au moment du choix).
- Tests navigateur : ordre alphabétique, aperçu au survol, fermeture par Échap, ajout par le menu, aucune erreur JavaScript ; générateur 19/19.

## 10 décembre 2026 — Plus de limite fixe de 6 modules

- **Précision de l'enseignant** : 6 modules est un repère d'expérience, pas une limite ; il doit être possible d'en brancher plus.
- **Nouvelle règle** : la seule limite est le nombre de connecteurs du shield, soit 4 analogiques (A0 à A3) et 7 numériques (D2 à D8), donc 11 modules au plus (le joystick compte pour deux connecteurs analogiques). Dans les menus, un élément est grisé « plus de connecteur libre » seulement quand son type de connecteur est épuisé.
- Compteur : « x modules · libres : n A, n D » ; au-delà de 6, simple remarque « schéma chargé : en classe, 5 ou 6 modules suffisent souvent ».
- **Disposition sans croisement renforcée** pour les montages chargés (recherche qui accepte parfois une étape moins bonne pour sortir des impasses, et qui continue tant qu'il reste un croisement) : 15 montages aléatoires de 11 modules, aucun croisement (4 sur 15 avec l'ancienne recherche) ; calcul en 30 à 150 ms. Montages de 6 modules : toujours aucun croisement sur 40.
- Tests : générateur 19/19 ; navigateur : 11 modules ajoutés, DEL refusée quand les connecteurs numériques sont tous pris, aucune erreur JavaScript.

## 10 décembre 2026 — Mode libre : un menu déroulant par famille

- **Demande de l'enseignant** : la liste des 29 éléments affichée en boutons était trop longue.
- Remplacée par **5 menus déroulants** (capteurs, commandes manuelles, affichage / signalisation, actionneurs, communication / identification) : chaque menu indique le nombre d'éléments disponibles ; choisir un élément l'ajoute au montage et le menu revient à « + ajouter » ; les éléments pas encore programmés restent visibles, grisés, avec la mention « à venir ».
- Compteur « x / 6 modules » ; au 6e module, les menus sont désactivés (« montage complet »).
- Disposition : menus côte à côte sur ordinateur, sur deux colonnes ou empilés sur téléphone.
- Tests navigateur mis à jour (ajout par les menus) : tous conformes, aucune erreur JavaScript ; générateur 19/19.

## 10 décembre 2026 — Ordre des cotes Gotronic et relais redessiné

- **Hypothèse de l'enseignant** : chez Gotronic, l'ordre serait longueur × hauteur × largeur pour tous les modules Grove. **Vérification** : vrai pour le joystick (40 x 33 x 20) et le relais (42 x 24 x 20), mais pas pour le capteur de température (20 x 20 x 13 : la hauteur est la dernière cote) ni pour le télémètre à ultrasons (43 x 25 x 15 : 25 = largeur avec le connecteur, confirmé par la photo du fabricant). L'ordre varie donc d'une fiche à l'autre.
- **Règle de lecture retenue** (dans `vaublocks/conception/RESSOURCES.md`) : les deux cotes qui correspondent à un format Grove donnent la vue de dessus, la troisième est la hauteur ; contrôle sur photo en cas de doute.
- **Relais redessiné en 40 × 20 mm** (format 1×2 ; 42 mm avec le connecteur) au lieu de 42 × 24 : relais bleu 19 × 15,5 mm, bornier à vis vert, voyant rouge. Seeed indique 42 × 24 × 18,5 mm : **cote à confirmer en mesurant le module**.
- Autres modules relus, inchangés : luminosité, température, potentiomètre, bouton, PIR miniature, DEL et buzzer 20 × 20 ; PIR 40 × 20 ; joystick 40 × 20 (manette 27,5) ; ultrasons 43 × 23 (photo).

## 10 décembre 2026 — Références réelles des actionneurs (liens Gotronic de l'enseignant)

- **Buzzer Grove 107020000** : 20 × 20 mm (Gotronic) ; redessiné en 1×1. Modèle actif (précision de l'enseignant).
- **Servomoteur 180° = DFRobot DF9GMS (SER0006)**, et non le servomoteur Grove 316010005 supposé : corps 22 × 12,5 × 29,5 mm, course 2 × 90°, connecteur JR.
- **Servomoteur à rotation continue = Feetech FS90R**, et non le FT90R supposé : corps 23 × 12 × 28 mm, 4,8 à 6 V.
- Les deux servomoteurs ont une prise JR : **un câble adaptateur Grove est nécessaire** (confirmé par l'enseignant). Le dessin montre le cordon terminé par la fiche Grove de l'adaptateur.
- Code inchangé (bibliothèque Servo, 0–180° ; rotation continue : 90 = arrêt). À vérifier sur le matériel : le FS90R peut nécessiter un réglage de son point milieu (potentiomètre sous le boîtier) pour s'arrêter exactement à 90.

## 10 décembre 2026 — Joystick : correction de la lecture des cotes

- **Précision de l'enseignant** (photos Seeed, dont la vue de dessous avec règles graduées) : les cotes Gotronic « 40 x 33 x 20 mm » correspondent en réalité à 40 × 20 mm de carte (format Grove 1×2) et 33 mm de hauteur avec la manette.
- **Joystick redessiné** d'après la photo de dessus (mesurée à 15,4 px/mm) : carte 40 × 20 mm ; manette ronde d'environ 27 mm de diamètre, centrée à 19 mm du bord opposé au connecteur, qui dépasse d'environ 3,7 mm de chaque côté de la carte ; connecteur Grove sur le petit côté ; flèches sérigraphiées de l'autre côté. Encombrement vu de dessus : 40 × 27,5 mm. Mention « à vérifier » retirée.

## 10 décembre 2026 — Actionneurs : buzzer, relais, servomoteur 180° et servomoteur à rotation continue

- **Choix de l'enseignant** : buzzer simple de type actif (pas de notes) ; servomoteur commandé par un angle de 0 à 180° ; servomoteur à rotation continue en plus, **à distinguer graphiquement**.
- **Charte graphique des deux servomoteurs** : servomoteur 180° = corps bleu, palonnier à un bras, arc gradué, mention « 180° », blocs précédés de « ∠ » ; rotation continue = corps noir, roue avec flèche circulaire orange, mention « 360° », blocs précédés de « ↻ ».
- **Blocs ajoutés** (catégorie Actionneurs Grove, proposés seulement si le module est dans le montage) :
  - buzzer : « faire sonner », « arrêter le son de » → `digitalWrite(broche, HIGH/LOW)` ;
  - relais : « activer », « désactiver » → `digitalWrite(broche, HIGH/LOW)` ;
  - servomoteur 180° : « ∠ orienter … à [90] ° » → `servo_N.write(angle)`, angle borné à 0–180 (borné dès la génération si c'est un nombre, avec `constrain` sinon) ;
  - rotation continue : « ↻ faire tourner … dans le sens horaire / anti-horaire à [50] % de vitesse » et « ↻ arrêter » → `write(90)` = arrêt, vers 0 = sens horaire, vers 180 = sens anti-horaire (`map` si la vitesse vient d'une mesure).
  - Bibliothèque `Servo.h` (fournie avec l'IDE Arduino) et `attach()` ajoutés seulement si un servomoteur est utilisé ; pas de `pinMode` pour les servomoteurs.
- **Dimensions** : relais 42 × 24 mm (Gotronic) ; FT90R 23 × 12 mm de corps (Gotronic) ; buzzer 24 × 20 mm et servomoteur Grove 32 × 11 mm avec pattes (distributeurs, fiche Gotronic non trouvée : à vérifier). Les servomoteurs sont dessinés avec leur câble terminé par une fiche Grove.
- **À vérifier** : référence exacte du servomoteur à rotation continue (FT90R supposé, d'après la conception avec ChatGPT ; son connecteur est un JR, il faut un câble adaptateur Grove) ; sens réel de rotation et point d'arrêt (90) sur le matériel ; le buzzer est actif (un son fixe).
- Câblage : les noms longs réservent leur largeur au-dessus et en dessous du shield (plus de chevauchement des étiquettes).
- Tests : générateur 19/19 (4 nouveaux cas, syntaxe C++ vérifiée avec g++) ; navigateur : montage luminosité + DEL + relais + buzzer + 2 servomoteurs sans croisement, 7 blocs proposés, aucune erreur JavaScript. Non testé sur carte.

## 10 décembre 2026 — Inventaire des blocs retrouvé par ChatGPT

- Réponse de ChatGPT transmise par l'enseignant, rangée et comparée à l'application dans `vaublocks/conception/BLOCS_RETROUVES.md`.
- Défini : DEL, bouton, luminosité, température (conversion non figée à l'époque). Concepts : joystick, buzzer, servomoteur, relais, 6 blocs moteurs CC (TB6612FNG). Rien de retrouvé pour LCD, afficheur, interrupteur, PIR, ultrasons et autres capteurs.
- Convention « le bloc affiche le port » : déjà respectée (menu « DEL 1 · D4 »).
- Joystick : la page Gotronic indiquée par l'enseignant donne 40 × 33 × 20 mm, cote déjà appliquée (40 × 33 mm vue de dessus, 20 mm de hauteur).

## 10 décembre 2026 — Règle de disposition : actionneurs en haut, capteurs sur les côtés

- **Règle validée par l'enseignant** : les actionneurs (DEL, puis buzzer, servomoteur… quand ils seront ajoutés) se placent au-dessus du shield, les capteurs sur les côtés. Le télémètre à ultrasons reste une exception (au-dessus). Les règles « pas de croisement » et « regroupement des modules de même type » restent prioritaires.
- Mise en œuvre : point de départ de la recherche avec les actionneurs en haut (dans l'ordre des connecteurs), pénalités pour un actionneur hors du haut et pour un capteur en haut ou en bas.
- Tests (40 montages aléatoires de 6 modules) : aucun croisement ; capteurs sur les côtés 158/160 ; DEL au-dessus 31/40 (les autres cas : la place du haut est prise par le télémètre ou un câble se croiserait) ; télémètre au-dessus 27/40 (31 auparavant, il partage maintenant le haut avec les DEL). Cas signalé (DEL sur D8 et D6) : les deux DEL sont au-dessus, côte à côte. Générateur 15/15.

## 10 décembre 2026 — Sources des dimensions Grove et joystick à l'échelle

- **Règle de l'enseignant** : les dimensions des modules Grove se cherchent d'abord sur la fiche produit Gotronic, sinon sur le wiki Seeed Studio « Grove System ». Règle ajoutée aux règles de mise à jour (n° 6).
- **Nouveau fichier `vaublocks/conception/RESSOURCES.md`** : Gotronic (catalogue Grove et fiches déjà utilisées : ultrasons, température, joystick, Base Shield) et Seeed Studio (wiki Grove System : 5 formats, couleurs et brochage des connecteurs ; wiki du joystick).
- **Joystick redessiné à 40 × 33 mm** d'après la fiche Gotronic (40 × 33 × 20 mm ; ce n'est pas un format 2×2 standard, la cote de 33 mm reste à contrôler sur le module réel). Plage indiquée dans l'aide des blocs corrigée : 200 à 700 (fiche Gotronic), 1023 quand on appuie.
- Statut : dimension **documentée (distributeur)**, non mesurée sur le matériel.

## 10 décembre 2026 — Choix du montage (maquette imposée / libre) et nouveaux capteurs

- **Deux modes de montage en haut de l'étape 1**, d'après le fonctionnement prévu avec ChatGPT :
  - **Maquette imposée** : on choisit une maquette, ses capteurs et actionneurs sont imposés (pas d'ajout ni de retrait), l'élève les branche. Exemple provisoire : Abribus (2 DEL, détecteur PIR, capteur de luminosité, écran LCD). **La liste des maquettes est à fournir par l'enseignant** ; le nom de ce mode reste à confirmer.
  - **Libre** : on ajoute les modules de son choix parmi les 28 composants du catalogue de conception ; ceux qui ne sont pas encore programmés sont affichés « à venir ».
- **Les blocs bleus Grove dépendent du montage** : la boîte à outils ne propose que les blocs des modules présents. Chaque bloc a un menu pour choisir l'exemplaire (DEL 1, DEL 2…).
- **Nouveaux capteurs**, dessinés à leur format réel (dimensions fabricant / distributeurs) :
  - capteur de température 101020015 : 1×1 avec thermistance qui dépasse (24 × 20 mm) ; bloc « température en °C » (formule du fabricant, thermistance 100 kΩ, B = 4275) ;
  - potentiomètre 101020017 : 1×1 (19 × 19 mm) ; bloc « position » (0 à 1023) ;
  - bouton 101020003 : 1×1 (20 × 20 mm) ; bloc « est appuyé » ;
  - détecteur PIR 101020020 : 1×2 (20 × 40 mm) ; détecteur PIR miniature 101020353 : 1×1 (20 × 20 mm) ; bloc « détecte un mouvement » ;
  - télémètre à ultrasons 101020010 : 50 × 25 mm (**format à vérifier**, une ancienne fiche indique 43 × 20 mm) ; bloc « distance en cm » (bibliothèque Grove Ultrasonic Ranger à installer).
- **Générateur** : `pinMode` automatique pour chaque module numérique branché (entrée ou sortie), ligne « Câblage : … » en tête du code, bibliothèque et fonction ajoutées seulement si besoin, avertissement si un module utilisé n'est pas branché.
- **Règle « pas de croisement » maintenue avec beaucoup de modules** : les modules peuvent aussi se placer au-dessus et en dessous du shield ; recherche par échanges successifs de la disposition la plus courte sans croisement. 40 montages aléatoires de 7 modules : aucun croisement.
- Liste des ports : une liste par module (accessible au clavier), toujours synchronisée avec le schéma.
- Tests : `test-generateur.js` 14/14 (dont bouton, deux DEL, température, ultrasons, module débranché) ; programmes générés vérifiés en syntaxe C++ (g++, fonctions Arduino simulées) ; `test-cablage.py` (Chrome, Blockly simulé) : ajouts, retraits, refus, synchronisation, mode maquette, aucune erreur JavaScript.
- Non testé avec le vrai Blockly ni sur carte.
- **Corrections du 10 décembre au soir (retours de l'enseignant) :**
  - dimensions reprises de la fiche Gotronic indiquée par l'enseignant : télémètre à ultrasons 43 × 25 mm, capteur de température 20 × 20 mm (thermistance dessinée sur la carte) ;
  - **connecteur du télémètre à ultrasons signalé comme incorrect** : position à corriger d'après les photos que l'enseignant fournira ;
  - mode « Maquette imposée » renommé « Maquettes » ;
  - montage limité à 6 modules (usage en classe : 5 ou 6) ; boutons d'ajout désactivés au-delà ;
  - test : 40 montages aléatoires de 6 modules, aucun croisement de câbles.
- **Télémètre à ultrasons redessiné d'après la photo du fabricant fournie par l'enseignant** (mesurée à 12,65 px/mm) : carte 43 × 21,1 mm ; connecteur Grove **vertical au centre du bord bas, qui dépasse d'environ 2 mm et s'ouvre vers le bas** (broches GND, VCC, NC, SIG) ; transducteurs T et R, trous de fixation à leur position. Encombrement total 43 × 23 mm. Nom du module affiché au-dessus pour que le câble ne le traverse pas.
- **Rotation des modules (demande de l'enseignant)** : un module placé au-dessus du shield pivote d'un quart de tour pour présenter son connecteur vers le bas, un module placé en dessous pivote vers le haut (le télémètre, dont le connecteur est déjà en bas, fait un demi-tour sous le shield). Le câble arrive droit, sans boucle ; les noms des modules restent horizontaux.
- Préférence de l'enseignant : le télémètre à ultrasons se place au-dessus du shield (sauf si cela obligeait des câbles à se croiser).
- **Joystick 101020028 ajouté** (catalogue « commandes manuelles ») avec les 3 blocs définis avec ChatGPT : « position X », « position Y » et « bouton appuyé ». Le module utilise les deux fils de signal : X sur la broche du connecteur, Y sur la suivante (joystick sur A0 → X = A0, Y = A1). Bouton détecté quand X atteint 1023 (comportement du fabricant), seuil retenu : 1000. Format dessiné 40 × 40 mm **à vérifier** (dimensions non trouvées).
- **Conflits de broches** : un branchement qui réutiliserait une broche déjà prise (par exemple un capteur sur A1 alors que le joystick sur A0 utilise A1) est refusé avec une explication. La ligne « Câblage » du code indique les deux broches du joystick.
- **Blocs « valeur » conservés** (choix de l'enseignant) plutôt que la version « dans [variable] » de l'archive.
- **Disposition améliorée (retour de l'enseignant)** : les modules de même type sont regroupés du même côté et côte à côte. Cas signalé (DEL sur D8 et D6, PIR sur D5) : les deux DEL sont maintenant ensemble.
- Tests : générateur 15/15 (joystick compris, syntaxe C++ vérifiée) ; navigateur : conflits de broches, regroupement, aucun croisement sur 40 montages de 6 modules.

## 9 décembre 2026 — Prototype du câblage graphique (luminosité + DEL)

- Objectif : remplacer progressivement les listes déroulantes de l'étape ① par un schéma de câblage, en attendant le test matériel.
- Règles de dessin reprises des échanges avec ChatGPT : vue de dessus, cinq formats Grove (1×1 = 20 × 20 mm, 1×2 = 20 × 40 mm, 1×3 = 20 × 60 mm, 2×2 = 40 × 40 mm, 2×3 = 40 × 60 mm), proportions identiques entre tous les modules ; style des planches validées (circuit bleu, connecteur blanc à gauche, trous de fixation et encoches).
- Ajout dans `vaublocks/index.html` :
  - Grove Base Shield V2.1 dessiné à 69 × 53 mm, avec ses 16 connecteurs (A0–A3, D2–D8, 4 × I²C, UART) ; capteur de luminosité et DEL au format 1×1 (20 × 20 mm), à la même échelle (1 unité du dessin = 1 mm).
  - Branchement au clic : module, puis connecteur. Câble dessiné entre les deux.
  - Contrôles : module analogique uniquement sur A0–A3, sortie numérique uniquement sur D2–D8, connecteurs I²C et UART refusés pour ces modules, connecteur déjà occupé refusé ; message explicatif à chaque refus.
  - Synchronisation dans les deux sens avec les listes, les étiquettes des blocs et le code généré ; avertissement dans le code si un module utilisé n'est pas branché.
  - Liste du capteur de luminosité limitée à A0–A3 (le shield n'a pas de connecteur Grove A4 ou A5).
  - Utilisable au clavier (Tab puis Entrée).
- **Limite :** la disposition des connecteurs sur le shield est indicative (planche ChatGPT) et doit être calée sur une photo ou le schéma de la carte réelle. Les formats des autres modules restent à associer à leur référence.
- Tests : `vaublocks/tests/test-cablage.py` (Chrome sans connexion, Blockly simulé) : branchement, refus des mauvais connecteurs, synchronisation liste ↔ schéma ↔ code, débranchement ; aucune erreur JavaScript. Les 9 programmes de référence du générateur restent conformes.
- À vérifier par l'enseignant : utilisation réelle dans le navigateur avec Blockly, sur ordinateur et sur tablette. Aucun test sur carte.
- **Règle ajoutée par l'enseignant : les câbles ne doivent pas se croiser.** Les modules branchés se placent désormais automatiquement à gauche ou à droite du shield (3 emplacements de chaque côté). VAUBLOCKS essaie toutes les dispositions et retient la plus courte sans aucun croisement ; s'il n'en existe pas, un message le signale. Testé sur les 28 combinaisons luminosité (A0–A3) × DEL (D2–D8) : aucun croisement.
- Limite connue : un câble peut encore passer au-dessus d'un autre connecteur du shield (sans croiser de câble).
- **Shield redessiné d'après la vue de dessus du fabricant** fournie par l'enseignant (avec règles graduées) : position et taille de chaque connecteur mesurées sur l'image (échelle 4,92 px/mm), contour de l'Arduino Uno (68,58 × 53,34 mm), carte noire, barrettes bleues, 4 connecteurs analogiques sur le bord gauche (A3 en haut, A0 en bas), grille de 12 connecteurs (D4 D3 D2 UART / D8 D7 D6 D5 / 4 × I2C), sélecteur 3V3/5V, RST, voyant PWR, connecteur ISP, broches sérigraphiées à côté de chaque connecteur. Les trois trous de fixation visibles concordent avec les cotes standard de l'Uno.
- **Conflit A3 / I²C confirmé par la sérigraphie** : le connecteur A3 porte « GND VCC A4 A3 », il utilise donc bien A4 (SDA). Le conflit ne concerne toujours que les modules qui se servent du deuxième fil. Profil `grove_base_shield_v2.json` passé en `manufacturer_declared`.
- **9 décembre 2026 — Essai par l'enseignant :** le câblage graphique a été essayé en ligne avec le vrai Blockly (PR #15 fusionnée) ; retour positif. Reste non testé sur carte.
- **9 décembre 2026 — Repères d'étapes :** les pastilles bleues numérotées 1, 2, 3 du parcours sont reprises devant le titre de chaque fenêtre (Affectation, Programmation, Code généré), à la place des caractères ①②③.
- Fenêtre 3 renommée « Code à téléverser sur la carte », pour correspondre à l'étape 3 « Test sur la carte ».

## 8 décembre 2026 — Récupération de la conception VAUBLOCKS (export ChatGPT)

- Ajout de `vaublocks/conception/` : archive de conception exportée de ChatGPT par l'enseignant (39 fichiers, JSON tous valides). Dossier documentaire : il n'est pas utilisé par l'application.
- Contenu : catalogue, 28 fiches composants, profils Arduino Uno R3 et Grove Base Shield V2.1, liste des blocs, notes de générateur, cahier des charges.
- **Catalogue : 28 composants retrouvés, et non 30 ou 31.** Les entrées manquantes n'ont pas été reconstituées.
- **Fiches : fiches d'inventaire seulement.** Nom, référence Grove et type de connexion sont renseignés, presque tous en `to_verify`. Brochages, tensions, courants, bibliothèques et code de génération sont vides.
- **Bibliothèques et versions : absentes.** Couleurs des blocs et code C++ des six blocs moteurs : non retrouvés.
- Constat : la mention « définition des blocs largement réalisée » du tableau de bord était surestimée. Il existe un inventaire et des intentions de blocs, pas des spécifications prêtes à intégrer.
- Point à vérifier dans le profil du shield (corrigé le même jour, formulation initiale trop affirmative) : selon la convention Grove, le connecteur A3 porterait A3 (fil jaune) et A4 (fil blanc), et A4 est aussi la ligne SDA de l'I²C sur l'Uno. Non confirmé sur la documentation officielle du Base Shield V2 : à vérifier au multimètre ou sur le schéma. Même dans ce cas, le conflit ne concerne que les modules qui utilisent le fil blanc (par exemple le joystick), pas les capteurs à un seul signal.

**Niveau de validation :** fichiers relus et JSON contrôlé ; aucune donnée technique vérifiée sur fiche fabricant ni sur le matériel.

## 8 décembre 2026 — Étapes 1 et 2 : audit bloc par bloc et fiabilisation du générateur

**Étape 1 — Matrice blocs / code (avant correction)**

| Bloc | Code attendu | État avant correction |
|---|---|---|
| Au démarrage de la carte | contenu dans `setup()` | correct |
| Répéter indéfiniment | contenu dans `loop()` | correct |
| Allumer / éteindre la DEL | `digitalWrite(4, HIGH/LOW);` | correct |
| Attendre … ms | `delay(…);` | correct |
| Lire la luminosité | `analogRead(A0)` | correct |
| Nombre | valeur | correct |
| Comparer | `a < b`… | partiel : seulement placé directement dans un « si » |
| Vrai / faux | `true` / `false` | faux : produisait toujours `0` |
| Si … alors | `if (…) { }` | correct |
| Sinon / sinon si | `else` / `else if` | absent : ignoré sans avertissement |

Autres défauts : blocs posés hors du programme et second bloc « Répéter » ignorés sans avertissement ; condition vide transformée en `if (0)` ; indentation incorrecte des « si » imbriqués.

**Étape 2 — Corrections dans `vaublocks/index.html` (apparence inchangée)**

- Booléens traduits en `true` / `false` ; comparaisons traduites où qu'elles soient placées.
- « sinon si » et « sinon » pris en charge.
- Indentation correcte des blocs imbriqués.
- Avertissements visibles en tête du code (`// ATTENTION : …`) et dans la barre d'état pour : condition vide, case vide dans une comparaison, bloc hors programme, bloc « Répéter » manquant ou en double, bloc non traduit. Le code n'est plus produit silencieusement incomplet.
- Ajout de `vaublocks/tests/test-generateur.js` : 9 programmes de référence (clignotement, seuil avec sinon, sinon si, booléen, si imbriqué, démarrage + boucle, condition vide, bloc hors programme, case vide).

**Niveau de validation**

- Testé hors navigateur : les 9 programmes de référence produisent le code attendu (9/9).
- Vérifié : un programme combinant démarrage, sinon si, si imbriqué, booléen et sinon passe la vérification de syntaxe C++ (g++ avec des fonctions Arduino simulées). Ce n'est pas une compilation Arduino réelle.
- À vérifier par l'enseignant : fonctionnement dans le navigateur (le mutateur « si » de Blockly pour ajouter « sinon si » et « sinon »).
- Aucun test sur carte.
- Tableau de bord `suivi-projet.html` actualisé.

**Prochaine étape :** étape 3 complétée en partie par ces tests ; préparer ensuite le protocole de test matériel (étape 4).

## 8 décembre 2026 — Audit complet du dépôt et corrections VAUBLOCKS (reprise par Claude)

**Audit du dépôt (lecture de toutes les branches, de toutes les PR et de l'arborescence)**

- **Fiches et blocs des 30 composants absents du dépôt :** aucune fiche JSON, aucune fiche composant ni définition de bloc en dehors du capteur de luminosité et de la DEL n'existe sur GitHub, dans aucune branche. Ce travail, conçu dans des conversations ChatGPT, doit être récupéré et déposé avant de pouvoir être intégré.
- **VAUBLOCKS :** 2 composants intégrés sur 30 prévus (capteur de luminosité, DEL). Configurateur automatique, détection des conflits, modes LIVE et UPLOAD : non commencés.
- **Systèmes intelligents et connectés :** rubrique Capteurs avec 3 fiches complètes (ultrasons v27, luminosité v11, PIR v6) et 2 pages en préparation (bouton, température). Actionneurs, Cartes et Communication : page d'accueil seule. Les 3 illustrations SVG de capteurs sont décoratives et doivent être refaites à l'échelle réelle des modules Grove.
- **Tutoriels :** page avec 4 thèmes, tous « à ajouter ».
- **Suivi :** PR #2 (second détecteur PIR, références 101020353 et 101020020) et PR #4 encore ouvertes et dépassées ; décompte du catalogue incohérent (30 sur le site, 31 dans la PR #2) ; 10 branches déjà fusionnées pouvant être supprimées.

**Corrections apportées à `vaublocks/index.html`**

- **Port D4 de la DEL :** l'option était mal écrite (`<option>D4 selected>D4</option>`). En choisissant D4, le code généré devenait `pinMode(4 selected>D4, OUTPUT)` et ne pouvait pas compiler. Corrigé en `<option selected>D4</option>` ; D4 est désormais le port proposé par défaut, comme dans les blocs.
- **Alignement des champs d'affectation :** trois règles CSS commençaient par les caractères `\n` au lieu d'un retour à la ligne (`.port-field`, `.port-field label`, `.port-field select`). Le navigateur les ignorait : l'alignement prévu par la PR #8 n'était donc pas appliqué. Corrigé ; le rendu des deux champs peut légèrement changer.
- Aucune autre modification de l'application.
- Tableau de bord `suivi-projet.html` actualisé (journal de bord).

**Niveau de validation**

- Vérifié : syntaxe JavaScript contrôlée automatiquement ; différence avec l'ancien fichier limitée aux deux corrections.
- À vérifier par l'enseignant : rendu dans le navigateur (ordinateur et mobile) et choix du port D4 dans le code généré.
- Aucun test sur carte Arduino.

**Prochaines étapes**

1. Récupérer les fiches et blocs conçus avec ChatGPT et les déposer dans le dépôt.
2. Fermer les PR #2 et #4 après report de l'information utile (deux PIR distincts) ; fixer le décompte exact du catalogue.
3. Corriger le générateur (booléens, « sinon », imbrications) selon la matrice blocs / code attendu.

## 8 décembre 2026 — Reprise du chantier VAUBLOCKS : préparation des tests sans matériel

- Relecture du journal, du tableau de bord et du fichier réellement publié `vaublocks/index.html` avant de définir la suite.
- L'enseignant ne dispose pas actuellement de la carte Arduino Uno R3, du Grove Base Shield, du capteur de luminosité et de la DEL : le test physique est donc reporté. Aucun essai matériel n'est revendiqué.
- Le code actuel contient déjà un premier générateur C++ et les blocs de démarrage, boucle, lecture de luminosité, commande de DEL, attente, condition, comparaison et valeur numérique.
- Vérification statique du générateur : le contenu de « Au démarrage de la carte » est bien ajouté à `setup()` dans la version actuelle. Cela corrige le défaut décrit dans l'entrée du 28 novembre.
- Limites repérées à traiter avant tout essai matériel : la génération des conditions ne couvre qu'un cas limité de comparaison dans `controls_if` ; les booléens, les comparaisons hors de ce cas, les blocs imbriqués plus complexes et les alternatives de type « sinon » ne sont pas correctement pris en charge par le générateur actuel. La liste des blocs visibles dans la boîte à outils est donc plus large que ce que le générateur sait réellement traduire.
- Décision : ne pas ajouter de nouveaux composants ni reprendre l'interface à ce stade. Fiabiliser d'abord la chaîne Blockly → code C++ et préparer des scénarios de vérification reproductibles, sans prétendre remplacer le test sur carte.
- Prochaines étapes ordonnées : (1) établir la matrice blocs / code attendu ; (2) corriger et sécuriser le générateur ; (3) vérifier les programmes de référence et les cas limites ; (4) préparer le protocole de test Arduino ; (5) effectuer compilation, téléversement et essais réels dès que le matériel sera disponible ; (6) seulement après validation, étendre les blocs et engager les modes LIVE et UPLOAD.
- Fichiers de suivi actualisés : `JOURNAL_PROJET.md` et `suivi-projet.html`. Aucun fichier de l'application VAUBLOCKS n'a été modifié pendant cette séance.
- Niveau de validation : lecture du code et audit statique uniquement ; aucune exécution automatisée, compilation Arduino ou validation matérielle.

## 28 novembre 2026 — Compactage du bandeau VAUBLOCKS (PR #9)

- Retour de l'enseignant : malgré la réduction précédente de 15 %, le bandeau contenant le logo occupait encore trop de hauteur.
- Correction ciblée de l'en-tête dans `vaublocks/index.html` :
  - ordinateur : logo limité à 350 px de large et 112 px de haut ;
  - mobile : logo limité à 250 px de large et 78 px de haut ;
  - padding vertical du header réduit de 14 px à 6 px ;
  - espacement entre les éléments du bandeau diminué.
- PR #9 fusionnée dans `main` (squash), commit `49d2bb3f5ef020223151efe33983afac9f32bb15`.
- L'enseignant a vérifié le rendu dans son navigateur et confirmé que le bandeau lui convient.
- Les champs d'affectation analogique et numérique restent alignés depuis la PR #8 ; ils n'ont pas été modifiés dans cette intervention.
- Aucun test sur carte Arduino n'a été réalisé.
- Prochaine étape : l'enseignant doit inventorier les capteurs disponibles afin de préparer un test réel du code généré sur Arduino Uno R3.

## 28 novembre 2026 — Fusion des ajustements visuels VAUBLOCKS

- PR #8 fusionnée dans `main` (squash), commit `22c829f88784d7fe12192b2c180b2d179545d734`.
- Logo réduit d'environ 15 % sans déformation.
- Alignement des champs d'affectation analogique et numérique harmonisé.
- Fichier modifié : `vaublocks/index.html` ; tableau de bord actualisé.
- Le rendu publié dans le navigateur et le responsive restent à contrôler.
- Prochaine étape technique : vérifier la génération du code puis le compiler et le tester sur Arduino Uno R3 avec le capteur de luminosité et la DEL Grove.

## 28 novembre 2026 — Ajustements visuels VAUBLOCKS

- Réduction de 15 % de la largeur maximale du logo dans l'en-tête (560 px à 476 px) et de sa hauteur maximale (190 px à 162 px), sans modifier ses proportions.
- Correction de l'alignement des champs d'affectation : les deux colonnes utilisent la même grille, les libellés disposent d'une hauteur homogène et les sélecteurs sont alignés.
- Fichier modifié : `vaublocks/index.html`.
- Tableau de bord actualisé : `suivi-projet.html`.
- Modifications proposées dans la branche `fix/vaublocks-logo-port-alignment` et une PR dédiée ; aucun changement sur `main`.
- Vérifications effectuées sur le contenu HTML/CSS et les deux champs. Le rendu dans un navigateur, l'affichage mobile et le déploiement GitHub Pages restent à vérifier.

## 28 novembre 2026 — Restauration du logo et clarification du parcours VAUBLOCKS

- L'enseignant a retrouvé et transmis le logo original VauBlocks en PNG.
- Création de la branche `feature/vaublocks-logo-parcours` à partir de `main` (commit de départ `425c15f`).
- Intégration proposée du PNG original dans l'en-tête, en remplacement du SVG simplifié ; adaptation responsive prévue.
- Réorganisation de l'interface dans l'ordre pédagogique validé : 1) affectation des entrées/sorties, 2) programmation Blockly, 3) test sur la carte.
- Ajout de repères visuels pour les deux modes décidés : LIVE (direct USB) et UPLOAD (compilation/téléversement). Les commandes restent désactivées car les fonctions ne sont pas développées.
- Correction d'un défaut identifié dans le générateur : le contenu du bloc « Au démarrage de la carte » était calculé mais non inséré dans la fonction `setup()`.
- Décision d'étudier Web Serial et un firmware de communication pour le mode LIVE ; aucune installation logicielle obligatoire n'est retenue à ce stade pour les navigateurs compatibles.
- Aucun test réel sur carte n'a été effectué dans cette étape. Le mode direct, la compilation et le téléversement restent à développer et valider.

## 28 novembre 2026 — Identité visuelle et première prise en main de VAUBLOCKS

- L'enseignant a testé la page publiée VAUBLOCKS : les blocs sont déplaçables et paramétrables.
- Demande de réintégrer le logo VAUBLOCKS défini dans les travaux précédents et d'utiliser le bleu caractéristique de Grove pour les blocs correspondants.
- Ajout d'un logo vectoriel dans l'en-tête de VAUBLOCKS et application d'une couleur bleue dédiée aux catégories « Capteurs Grove » et « DEL Grove », ainsi qu'aux blocs du capteur et de la DEL.
- PR #5 fusionnée dans `main` : https://github.com/MZV2026/Site-internet/pull/5
- Fichiers modifiés : `vaublocks/index.html`, ajout de `vaublocks/vaublocks-logo.svg`.
- État : modification intégrée dans GitHub. La disponibilité de la version publiée après déploiement Pages reste à vérifier dans le navigateur.
- Limites inchangées : prototype restreint au capteur de luminosité et à la DEL Grove ; génération du code encore à tester/corriger ; aucune simulation ni téléversement physique.
