# Reprendre le travail dans un autre fil

Mise à jour : 27 décembre 2026. À lire en premier, puis `JOURNAL_PROJET.md`, `vaublocks/JOURNAL_VAUBLOCKS.md` et `maquette-designer/JOURNAL_VAUMAKER.md` (VauMaker, galerie 3D, supports imprimés ; journal séparé depuis le 22 décembre) et `appli-bluetooth/JOURNAL_VAUPILOT.md` (VauPilot, appli Bluetooth, créée le 25 décembre). **Règle de l'enseignant : journaux mis à jour en une fois, en fin de journée (économie de tokens).**

## Méthode

- **Dépôt de référence : `MZV2026/Site-Internet-Technologie-Vauban` (branche `main`).** L'ancien dépôt `Site-internet` n'est plus le site de travail : ne rien y envoyer.

- Site : https://mzv2026.github.io/Site-Internet-Technologie-Vauban/ (GitHub Pages, branche `main`, environ 1 à 2 minutes après l'envoi).
- Branche de travail : `claude/maquette-supports-moteur`. Tester, montrer un aperçu, demander l'accord, puis envoyer sur `main`.
- Changer le numéro `?v=` d'un fichier JavaScript modifié. `vaublocks/grove-modules.js` sert aussi à VauMaker (ex-Maquette Designer, dossier `maquette-designer/`) : changer le numéro dans les deux pages.
- Mettre à jour les journaux et `suivi-projet.html`.
- Tests : `maquette-designer/tests/` et `vaublocks/tests/` (mode d'emploi en tête de chaque fichier).
- Pas de logo ni de marque reproduits ; pas de bibliothèque externe, sauf Blockly.

## Matériel de la classe

- Moteurs : jaune TT, FIT0564, Cytron G16 680 tr/min, Cytron 570 tr/min, WT751.
- Servomoteurs : DF9GMS (180°, retenu pour la direction), FS90R et FS5106R (rotation continue), MG946R (vendu en 180° ; l'enseignant indique que le DF9GMS est son seul modèle non continu : à vérifier).
- Roues en silicone : Cytron G25T1 Ø 43 × 30 (autour du WT751), Cytron 3222 Ø 32 × 22 bleue, JSumo Ø 33 × 21 orange (axe 3 mm pour les deux dernières).
- Roues (Gotronic) : RW2 Ø 28, 1088 Ø 32, FIT0085 Ø 42, FIT0494 Ø 43, FS90R Ø 60, TAM6427B Ø 64, DGR002 Ø 65, SRVT01N Ø 69, FS5103R Ø 70, WH80 Ø 80.
- Roues folles : Pololu 950 et 952, Cytron WL-BTU-N20, Cytron W420.
- Batteries : LiPo 2S 750788 et VPLP009F ; coupleur 4 AA.
- Suivi de ligne : barrette 3 capteurs, barrette bleue HW-871 à 5 capteurs, Maker Line, Grove.
- Carte : Arduino Uno + Grove Base Shield. Commandes de moteurs : Grove I2C 108020103, Cytron Maker Drive, Cytron SHIELD-MDD10 (2 × 10 A).

## En attente

- Mis en ligne le 18 décembre (accord de l'enseignant) : Maquette Designer — « Modifier la forme de ce châssis », Enregistrer / Ouvrir mon projet en haut de la colonne Châssis, fiche de conception d'une page. Retours attendus : impressions de plusieurs supports lancées par l'enseignant (cotes à vérifier).

0. Mis en ligne le 16 décembre au soir (accord de l'enseignant) : trous oblongs de la barrette HW-871, ce fichier et `maquette-designer/modeles/sources/`. **Mesures promises pour le 17 décembre** : barrette HW-871 (reçues le 22 décembre, voir point 2) et FS5106R (reçues le 17 décembre).
1. Suiveur de ligne PID dans Tutoriels : **fait le 18 décembre** par le fil « Concours Robotique Francfort » (tutoriel remplacé, diaporama PDF ajouté, lien VAUBLOCKS vers la nouvelle adresse). Ne plus attendre d'autre diaporama, sauf avis contraire de l'enseignant.
2. Support réglable pour la barrette HW-871 : carte 96 × 20 mm, 2 fentes de 21 × 4 mm à 65 mm de centre à centre (mesurées le 22 décembre), leur axe à 4 mm du bord côté broches, capteurs au ras du bord opposé (photo). **Fait le 22 décembre** (`stl/support-ligne-5-capteurs.stl`), à imprimer.
3. Support imprimé pour servomoteur standard FS5106R : **fait et mis en ligne le 17 décembre** (`build5.py`, `stl/support-servo-standard.stl`), d'après le plan coté Feetech (spécification A/0) ; à imprimer et à essayer (vérifier l'entraxe 49,5 × 10 des pattes).
4. Essais d'impression : 3 modèles validés sur 23 (supports FIT0564, G16, WT751) ; pas d'imprimante avant début janvier ; entretoise du driver corrigée après un premier essai, puis adaptée aux deux sens de montage (25 décembre), à réimprimer. Liste et mesures attendues : `maquette-designer/JOURNAL_VAUMAKER.md`, tâche 2.
4 quater. **Programmer un robot (3e, mBot)** : vidéos de présentation de l’activité 1 remplacées le 25 décembre (Kivnon, BFM Tech) ; fiches des activités 2 et 3 et travail à la maison SysML déposés le 25 décembre, grisés (`disponible: false` dans `activites/sequences.js`) ; synthèse annoncée en grisé (PDF hors dépôt). Activité 4 « Une IA règle la vitesse du robot » (mBlock 5, Teachable Machine, mode Live) déposée en grisé le 27 décembre, avec la vidéo Plein Gaz ; travail à la maison placé entre les activités 1 et 2 ; à vérifier par l'enseignant : partage de la variable `Vitesse` entre lutin et mBot. Corrigés et diaporamas hors dépôt. Détail et mémo dans l'entrée du 25 décembre de `JOURNAL_PROJET.md`.
4 ter. **Mission Labyrinthe (4e)** : partie 1 terminée le 25 décembre (trois fiches en ligne, cinq outils de création, synthèse grisée, évaluation hors dépôt) ; utilisation en classe prévue début janvier. **Prochaine étape : fiches de la partie 2** (programmation avec les algorithmes, manette, chaîne d'information, galerie). Le PDF de la synthèse n'est pas dans le dépôt : le demander à l'enseignant ou le refaire avec le générateur gardé dans le Projet claude.ai. Jamais de corrigé, de diaporama ni d'évaluation dans le dépôt (public). Tâches restantes en tête de `projet-jeu-video-4e/JOURNAL_PROJET_MISSION_LABYRINTHE.md`.
4 bis. **VauMaker** : coque (première version), page en onglets et fiches des composants avec liens en ligne le 23 décembre. Attendre les impressions de l'enseignant (pas avant début janvier) avant le style de la coque (pente, arrondis, aérations, prénom), puis la base à finir dans Tinkercad. `COQUE_ACTIVE = false` dans `designer.js` la grise avec « Bientôt ». Pas de photos dans l'outil (décision de l'enseignant) : liens dans `maquette-designer/fiches.js`. Tout nouveau composant doit y avoir son lien. Hauteurs mesurées : Uno + shield 30 à 45 mm selon les câbles ; avec le contrôleur empilé, 52 mm et les fils en plus.
5. Mesures à faire : diamètre du corps noir du WT751 (24,4 mm prévus), entraxe des trous de la WL-BTU-N20, du DF9GMS (28 mm prévus) et de la barrette 3 capteurs (60,7 mm prévus).
6. Essais sur carte : sens de rotation du train avant, milieu du joystick du train avant (450 prévu ; 508 relevé sur la manette), ordre des broches et niveau « noir » de la barrette 3 capteurs.
7. VAUBLOCKS (24 décembre) : 28 modules validés sur la Uno (dont Maker Line, Maker Drive et MDD10 avec le shield Grove au-dessus, le 24) ; **prochain essai de l'enseignant : robot suiveur avec la barrette 3 capteurs et les blocs « Déplacer le robot »** ; autres montages Uno à venir (menu de la carte Uno) ; restent à essayer : SEN0017, RFID, servomoteur avec vitesse sur un meilleur servomoteur. Manette en mode Scène : valeurs et boutons validés le 23 décembre (centre 508 / 513, de 245 à 775), déplacement du lutin confirmé. Le programme pont s'installe depuis la page. Scène : ultrasons, DHT22 et Sharp validés le 24 ; SEN0017 et les autres capteurs ajoutés le 23 à essayer (bruit validé avec le pont n° 2, amplitude du signal) ; mesure du bruit inchangée dans le programme téléversé (décision de l'enseignant) ; servomoteurs et afficheurs dans la scène en suspens (enseignant). Capteurs hors Grove : câble Grove → fiche 3 broches (`fils3`), propriétés `plugX` (prise en bas), `plugIn` (prise posée sur la carte). Tout nouveau module doit aussi être ajouté à `FONCTIONS` (rangement du catalogue). Cotes Grove : `w × h` = corps en multiples de 20 mm ; trous alternés oreille / demi-cercle découpé (`trousGrove`) ; mesures de l'enseignant reçues (télémètre, sol, RFID, barrette 3 capteurs, joystick). Brochages corrigés : barrette 3 capteurs VCC, L, C, R, GND ; barrette 5 capteurs (vue de dessus) GND, 5V, OUT1 … OUT5 au milieu du bord arrière ; bargraphe : DEL n° 1 à droite (verte) ; interrupteur : HAUT = curseur à gauche.
7 quater. **Infrarouge** (27 décembre) : émetteur et récepteur Grove dans VAUBLOCKS et VauMaker, à essayer sur la carte (essais 35 et 36).
7 quinquies. **Seeeduino Nano** (27 décembre) : validée sur la vraie carte, avec sa prise I2C ; l'Arduino Nano est retirée du choix des cartes. « Vider la carte » éteint l'écran LCD (validé) ; afficheur 4 digits et bargraphe à essayer (essai 38). **Prochaine étape, 28 décembre : intégrer la micro:bit dans VAUBLOCKS.**
7 bis. **VauPilot** (25 décembre) : liaison Bluetooth, DEL, capteurs et servomoteur par crans validés sur la carte. Robot au joystick et arrêt de sécurité validés le 25 au soir. Attendue de l'enseignant : confirmation du déplacement des modules au doigt. **Prochaine étape : lien avec VAUBLOCKS** (blocs de dialogue avec l'appli, exemple de la serre autonome).
7 ter. **Carte PCA9685** (25 décembre) : à essayer sur la vraie carte ; ensuite, retirer « Montage à valider » du PDF des servomoteurs FS5106R.
8. Serveur de compilation : installation au lycée pas avant mi-janvier ; d'ici là `vaublocks/serveur-compilation/tester-sur-mon-pc.bat` sur le PC de l'enseignant.
