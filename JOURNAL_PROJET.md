# Journal de bord — VAUBAN Espace Technologie

**Dépôt :** MZV2026/Site-Internet-Technologie-Vauban  
**Portail :** https://mzv2026.github.io/Site-Internet-Technologie-Vauban/  
**Branche principale :** `main`

Ce journal suit l'ensemble du site : portail, Systèmes intelligents et connectés, Mes activités, Robotique et projets, Maquette Designer et Tutoriels. **VAUBLOCKS a son propre journal : [`vaublocks/JOURNAL_VAUBLOCKS.md`](vaublocks/JOURNAL_VAUBLOCKS.md).**

## Tâches restantes (mise à jour : 21 décembre 2026)

Tous projets ; détail dans l'entrée « 15 décembre 2026 — Bilan et tâches restantes » et dans le journal [Mission Labyrinthe](https://github.com/MZV2026/Site-Internet-Technologie-Vauban/blob/main/projet-jeu-video-4e/JOURNAL_PROJET_MISSION_LABYRINTHE.md).

1. **Mise en service de la galerie Mission Labyrinthe** : script SQL, fonction `galerie-vote`, PR #31 du dépôt Projet-jeu-video-4e, test dépôt → publication → vote, référent RGPD.
2. **Interfaçage manette ↔ jeu** (Mission Labyrinthe partie 2) : mode Scène « avec la carte » de VAUBLOCKS développé le 15 décembre (pont Arduino + liaison USB) ; à essayer avec la vraie manette.
3. **Essai sur carte Arduino** des programmes VAUBLOCKS : 14 modules validés le 21 décembre avec le téléversement intégré (détail dans le journal VAUBLOCKS) ; restent la manette réelle, le RFID avec un vrai badge et les nouveaux modules (eau, sol, son, DHT22, écran LCD, bargraphe).
3 bis. **Serveur de compilation VAUBLOCKS** à faire installer au lycée par le service informatique (pas avant mi-janvier) : note `vaublocks/serveur-compilation/LISEZMOI.md`, et en attendant `tester-sur-mon-pc.bat` sur le PC de l'enseignant.
4. **Fiches d'activités à déposer** : Mission Labyrinthe parties 1 et 2, Ariane (5e EIST), musée des objets techniques (4e), robot mBot activités 2 et 3 (3e) ; liens à renseigner dans `activites/sequences.js`.
5. **Barème** de Mission Labyrinthe (probablement sur 40).
6. **Organisation du site** (à décider) : tuile « Robotique et projets » (rubrique à créer ou à fusionner avec « Mes séquences en cours ») ; menu du haut (« Ressources », « À propos ») ; pages Ariane, ébullition et musée à ranger dans un dossier par activité, avec redirection.
7. **Systèmes intelligents** : fiches des autres modules Grove (potentiomètre, joystick, PIR miniature, RFID…), page Actionneurs à compléter avec le matériel de la classe, illustrations à l'échelle.
8. **Fiche des liens directs** (PDF et fiche du Projet) à mettre à jour : Mes séquences en cours, séquence 3e, galerie.
9. Rubrique **Tutoriels** : autres tutoriels à ajouter (suiveur de ligne PID : tutoriel et diaporama à jour depuis le 18 décembre).
10. **Maquette Designer — roues folles** : les 4 modèles de la classe sont dans l'outil ; mesurer sur les pièces l'entraxe de la mBot N20 (15 mm ± 1) et le socle de la W420 (≈ 50 × 24 mm) avant de percer.
11. **Modèles 3D à imprimer** : imprimer et essayer les quatre supports moteur (dont celui des servomoteurs), la patte en T, les deux cales et l'entretoise du driver moteur (mesurer avant la hauteur d'une fiche Grove branchée), puis passer leur état à `valide` dans `maquette-designer/modeles/modeles.js` ; compléter la galerie au fil des modèles.
12. **Maquette Designer — prochaines réalisations** (idées notées le 15 décembre) :
    - support imprimé pour servomoteur standard (FS5106R, MG946R) ; premier essai d'impression du train avant directeur ;
    - support réglable pour la barrette bleue 5 capteurs et la Maker Line (attend l'entraxe et le diamètre des trous ; fait pour la barrette 3 capteurs) ;

## Règles de mise à jour

1. Ajouter une entrée datée à chaque séance de travail significative.
2. Noter les fichiers créés ou modifiés et les décisions prises.
3. Ne passer une tâche à « terminée » qu'après vérification.
4. Distinguer les éléments documentés, déduits et testés sur le matériel.
5. Actualiser en même temps le tableau de bord HTML et ce journal.
6. Dimensions des modules Grove : d'abord la fiche produit Gotronic, sinon le wiki Seeed Studio (système Grove). Liste des sources : `vaublocks/conception/RESSOURCES.md`.
7. Ordre du journal : la liste « Tâches restantes » en tête (tenue à jour), puis les entrées datées **du plus récent au plus ancien** — ajouter chaque nouvelle entrée juste sous le titre « Journal ».

## Journal VAUBLOCKS (fichier séparé depuis le 11 décembre 2026)

Les entrées consacrées à VAUBLOCKS (28 novembre → 11 décembre 2026 : logo et bandeau, audit et générateur, câblage graphique, modules Grove, blocs, éditeur, charte) sont dans [`vaublocks/JOURNAL_VAUBLOCKS.md`](vaublocks/JOURNAL_VAUBLOCKS.md). Ce journal garde le suivi global du site, Maquette Designer, les bilans et l'accueil.

# Journal — du plus récent au plus ancien


## 21 décembre 2026 — VAUBLOCKS : essais sur la carte, moniteur, nouveaux modules (Claude, fil « Réalisation du site technologie »)

Journée consacrée à VAUBLOCKS ; détail dans [`vaublocks/JOURNAL_VAUBLOCKS.md`](vaublocks/JOURNAL_VAUBLOCKS.md). Tout a été mis en ligne sur `main` au fil des demandes de l'enseignant.
- **Téléversement intégré** (bouton « Téléverser », serveur de compilation sur le PC de l'enseignant) validé sur une vraie Uno ; 14 modules essayés avec succès.
- **Moniteur série et courbes** intégrés (fenêtre déplaçable, plein écran, export .csv, échelle 0/1), bouton « Vider la carte ».
- **Éditeur** : Copier / Coller, aide et image (PNG) au clic droit, zoom Ctrl + molette, sauvegarde automatique, cases blanches vides, « attendre » en secondes, encadrement « a < b < c », joystick X/Y en un bloc, servomoteur avec vitesse, sous-catégories par module.
- **9 nouveaux modules Grove** (microrupteur, interrupteur, touche tactile, présence d'eau, humidité du sol, son, DHT22, écran LCD, bargraphe), aussi dans **VauMaker** ; dessins et brochages des barrettes suiveuses corrigés d'après les photos de l'enseignant ; train avant directeur rangé dans les maquettes.
- Liens : page « Liens du site Vauban » et note « besoins d'hébergement » complétées (serveur de compilation, `tester-sur-mon-pc.bat`).
## 21 décembre 2026 — Maquette Designer devient VauMaker

- **Choix de l'enseignant** : nom VauMaker, pour former une suite avec VauBlocks. Logo : « Vau » en brun, « Maker » sur la plaque percée, même anneau (cube au centre), accroche « Dessine. Assemble. Imprime. ». Planche : https://claude.ai/artifact/4yNy7GQRSnuJyCP8cLq5vK
- Renommé partout où les élèves le voient : titre, logo (`maquette-designer/vaumaker-logo.svg`, affiché à la hauteur de l'ancien), tuile de l'accueil, fils d'Ariane, fiche de conception, en-têtes STL et SVG exportés, manifeste d'installation. Autres versions du logo : `maquette-designer/logo/vaumaker-*`.
- **Inchangé** : l'adresse `maquette-designer/` (liens diffusés, raccourcis, outils installés) et le format des projets enregistrés.
- Test `maquette-designer/tests/test-designer.py` : mêmes résultats qu'avant le changement. Avec un logo plus haut, il échouait (zone de dessin décalée) : garder la hauteur de 88 px.

## 19 décembre 2026 — Installation depuis Chrome ou Edge

- **Accord de l'enseignant** : Maquette Designer (comme VAUBLOCKS) peut s'installer depuis le menu du navigateur ; raccourci avec l'anneau en couleurs, ouverture dans une fenêtre à part. Fichiers : `maquette-designer/manifest.webmanifest`, `icone-192.png`, `icone-512.png`, `icone-512-pleine.png` ; icône Windows `maquette-designer/logo/maquette-designer.ico`.
- Manifeste sans champ `id` : avec `./`, les deux outils auraient eu le même identifiant.
- Contrôlé avec Chrome (aucune erreur d'installation). Reste à essayer sur un poste du lycée.

## 19 décembre 2026 — Maquette Designer : logo en anneau

- **Validé par l'enseignant** : anneau du même style que VAUBLOCKS, cube 3D au centre, pièces roue / moteur (symbole électrique M) / impression 3D, « Designer » sur une plaque percée, accroche « Dessine. Assemble. Imprime. ». Planche : https://claude.ai/artifact/4yNy7GQRSnuJyCP8cLq5vK
- `maquette-designer/index.html` : le logo (`maquette-designer-logo.svg`) remplace le titre et le trait bleu ; icône d'onglet (`favicon.svg`, `favicon.png`, `apple-touch-icon.png`). Autres versions dans `maquette-designer/logo/`.
- Vérifié par capture d'écran, en largeur ordinateur et en fenêtre étroite. Tâche n° 13 terminée.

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

## 18 décembre 2026 — Maquette Designer : modifier un châssis, enregistrer son projet, fiche de conception (Claude) — mis en ligne le 18 décembre avec l'accord de l'enseignant

- **Demandes de l'enseignant** : modifier un châssis existant (par exemple arrondir l'avant d'un gabarit) ; enregistrer toute la conception sur l'ordinateur pour la reprendre à la séance suivante sans identification ; imprimer une fiche d'une page avec titre, les 3 vues nommées, l'inventaire des pièces et, au choix, un mode d'emploi d'assemblage.
- **Modifier un châssis existant** : la fonction existait déjà (forme « Contour libre ») mais était peu visible. Nouveau bouton « ✎ Modifier la forme de ce châssis » dans la colonne Châssis : le contour actuel (gabarit, rectangle arrondi, disque) devient modifiable sans rien perdre (composants, perçages, arrondis des coins). Ensuite : losange d'un côté → « Demi-cercle » ou courbure en mm ; rond d'un coin → rayon d'arrondi. Aide ajoutée dans le panneau ; option du menu renommée « Contour libre (modifiable) ».
- **Enregistrer / ouvrir son projet** : boutons « 💾 Enregistrer mon projet » et « 📂 Ouvrir mon projet » remontés en haut de la colonne Châssis (ils étaient en bas de la page). Fichier `.json` complet (châssis, contour, perçages, découpes, composants avec position, face, rotation, retournement, cales). Dans Chrome et Edge, fenêtre Windows « Enregistrer sous » (choix du dossier, clé USB…), sinon dossier Téléchargements. Aucun compte ni identification.
- **Fiche de conception** (bouton « 📄 Imprimer la fiche de conception » + case « ajouter le mode d'emploi d'assemblage », cochée par défaut) : une page A4 avec le nom du projet, la date et les dimensions de la plaque ; vue de dessus (pièces de dessous en transparence, perçages de fixation en rouge, cotes) ; vue de côté et vue de face (celles de l'outil, robot posé au sol) ; liste des pièces (quantité, pièce, dessus / dessous) ; mode d'emploi généré dans l'ordre : préparer la plaque, moteurs, train avant, roues, roues folles (avec les cales), alimentation, cartes, modules et capteurs, câbler et vérifier (reprend l'état « châssis horizontal » de l'outil). Les vues rapetissent quand le mode d'emploi est long, pour tenir sur une page.
- Tests : géométrie 65/65 ; parcours Maquette Designer (projet retrouvé après rechargement) et galerie 11/11 sans erreur JavaScript ; fiche en PDF pour les gabarits voiture, 2 roues (sans mode d'emploi) et suiveur : **1 page chacune** ; enregistrement puis ouverture : même forme, mêmes 7 composants ; « Modifier la forme » puis « Demi-cercle » sur l'avant du gabarit 2 roues : plaque de 160 à 220 mm avec l'avant en demi-cercle. Version `designer.js?v=20261218a`.

- **Correction du dépôt (même jour)** : ces changements avaient d'abord été envoyés dans l'ancien dépôt `Site-internet` (ancienne adresse), alors que le site de référence est maintenant `Site-Internet-Technologie-Vauban` depuis la réunion des dépôts du 17 décembre. L'enseignant ne les voyait pas depuis la page de liens. Ils ont été reportés ici à l'identique (mêmes tests : géométrie 65/65, parcours sans erreur, galerie 12/12, fiche d'une page) et mis en ligne.

## 18 décembre 2026 — Entretoise pour driver moteur sur shield Grove (Claude)

- **Demande de l'enseignant** : empiler la commande de moteurs Grove I2C 108020103 sur le shield Grove de l'Arduino Uno, puis ajouter la pièce et son plan d'assemblage à la galerie 3D.
- **Nouveau modèle** `stl/entretoise-driver-moteur-grove.stl` (et `.step` pour SolidWorks), script `modeles/sources/entretoise_driver.py` : cadre ouvert de 66,6 × 49,8 × 24,2 mm, 3 colonnes vissées sur le shield, 1 pied d'appui, 5 avant-trous pour le driver ; 8 vis M2 × 8 autotaraudeuses et 3 rondelles M2 ; ≈ 11 g de PETG.
- **Documenté** : positions des trous d'après les fichiers Eagle de Seeed Studio. **Contrôlé par calcul** : maillage fermé, aucune collision avec les cartes. **Supposé** : fiche Grove branchée de 15 mm de haut au plus (18 mm libres), à mesurer. **Jamais imprimé.**
- **Galerie 3D** : 12e fiche, nouvelle catégorie « Fixation des cartes » ; plan d'assemblage `modeles/assemblage-entretoise-driver.pdf` (2 pages : vue éclatée, montage, plan coté). `modeles.js?v=9`.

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

## 17 décembre 2026 — Support imprimé pour servomoteur standard FS5106R (Claude) — mis en ligne le 17 décembre au matin avec l'accord de l'enseignant

- **Données de l'enseignant** : fiche Feetech V1.0 puis plan coté de la spécification A/0 (29/07/2021) : corps 40,15 × 20,15 × 37,2 mm, pattes 54 mm, 4 trous Ø 4,5 à 49,5 × 10 mm, dessous des pattes à 25,9 mm et dessus à 28,55 mm de la base, cannelure 25 dents jusqu'à 42,85 mm, axe à 10,05 mm du bout du corps et au milieu de la largeur.
- **Maquette Designer** : dessin du FS5106R corrigé d'après ce plan (corps 40,15, hauteur 37,2, pattes, cannelure) ; l'axe reste à 17 mm du bout des pattes (déjà correct). Le MG946R garde ses cotes, ses pattes et son axe restent à mesurer.
- **Nouveau modèle** `stl/support-servo-standard.stl` (script `modeles/sources/build5.py`) : portique de 72 × 23,6 × 10 mm, même principe que le support 9 g ; ouverture 40,9 × 20,6 mm ; 4 trous Ø 3,3 pour vis M3 dans les pattes du servomoteur (entraxe 49,5 × 10) ; 2 pattes avec vis M3 à 64 mm sur le châssis ; ≈ 6 g de PETG. Contrôles par calcul : maillage fermé, aucune collision avec le corps (jeu 0,38 mm de chaque côté, 0,45 mm au-dessus), 2,1 mm de matière autour des trous. **Jamais imprimé.**
- Galerie 3D : fiche « Support pour servomoteur standard FS5106R » (catégorie Supports moteur). Bibliothèque : « Support imprimé + servomoteur standard FS5106R » (Moteurs avec support imprimé) et bouton « Ajouter le support imprimé » sur le FS5106R (le servomoteur ne bouge pas).
- Tests : géométrie 65/65, parcours Maquette Designer et galerie (11 cartes) sans erreur JavaScript.

## 16 décembre 2026 (soir) — Mise en ligne de la branche de travail (Claude)

- **Accord de l'enseignant** : branche `claude/maquette-supports-moteur` envoyée sur `main` — trous oblongs de la barrette HW-871 (2 perçages Ø 3,2 à 65 mm, distance au bord long **supposée** 4,6 mm), `REPRISE.md`, sources des modèles 3D (`maquette-designer/modeles/sources/`).
- Tests avant l'envoi : géométrie 65/65, parcours Maquette Designer sans erreur JavaScript, générateur VAUBLOCKS 38/38.
- **Informations promises par l'enseignant pour le 17 décembre** : distance trou ↔ bord long et côté des capteurs de la barrette HW-871 (pour son support réglable) ; position de l'axe et pattes (entraxe, diamètre des trous) du servomoteur FS5106R (pour son support imprimé).

## 16 décembre 2026 — Vue de côté et vue de face cohérentes (Claude)

- **Défaut signalé par l'enseignant** : avec une roue en moins, la vue de face restait horizontale et flottait. Chaque vue calculait son équilibre séparément.
- **Correction** : `posture()` cherche une seule position en trois dimensions (trois points de contact sous le centre de gravité) ; les deux vues la montrent. Remplace `pose` et l'ancien calcul de `bascule`. Le message précise le côté qui descend et s'il manque une roue ou une roue folle.
- Robots complets : résultats inchangés. Nouveau test : une roue enlevée sur cinq gabarits, trois contacts au sol, rien sous la ligne du sol. Position calculée avec des masses approximatives.

## 16 décembre 2026 — Trous de la barrette 5 capteurs, reprise (Claude) — mis en ligne le 16 décembre au soir avec l'accord de l'enseignant

- **Barrette HW-871** : trous oblongs 20 × 4 mm, 65 mm entre centres (mesure de l'enseignant). Deux perçages Ø 3,2 ajoutés au composant, dessin corrigé dans les deux outils. Distance au bord long **supposée** (4,6 mm).
- `REPRISE.md` : point de départ pour continuer dans un autre fil. Sources des modèles 3D ajoutées dans `maquette-designer/modeles/sources/`.

## 16 décembre 2026 — Train avant directeur, servomoteurs standards (Claude)

- **Tutoriels** : l'enseignant préfère son propre diaporama au PDF du correcteur PID ; fichier pas encore reçu, le PDF reste en ligne en attendant. (Un diaporama de remplacement, non retenu, se trouve dans le commit `605a8fb`.)
- **Maquette Designer** : servomoteurs MG946R (180°) et FS5106R (rotation continue) couchés sur le flanc ; roues Ø 70 × 11 (Gotronic 25857) et SRVT01N Ø 69 × 7,62 (Gotronic 28029), pour axe cannelé 25 dents. Cotes du corps : fiches fabricant ; position de l'axe et pattes : **à mesurer**.
- **Train avant directeur** (d'après le schéma de l'enseignant) : platine en T, 2 porte-fusées, barre d'accouplement, 2 roues libres Ø 66 (68 avec élastique). Deux versions : DF9GMS et MG946R (`stl/train-avant-*.stl`). Le palonnier d'origine sert de bras ; un trou allongé dans la barre absorbe l'écart de longueur. Pivots à ± 55 mm, bras de 20 mm, braquage 30°, 45 mm sous le châssis, donc à plat avec des FS5106R sous la plaque et des roues Ø 70.
- Contrôles par calcul : maillages fermés, aucune collision entre pièces, servomoteur, vis, roues et châssis de 100 mm jusqu'à 30° de chaque côté. **Jamais imprimé.**
- Galerie 3D : deux fiches (catégorie Direction) et notice `modeles/assemblage-train-avant.pdf`.
- Composants `train9` et `trainmg` (famille Direction) : contrôle du débattement des roues, de la largeur du châssis et de l'horizontalité ; gabarit « Voiture à direction » avec le DF9GMS, servomoteur retenu par l'enseignant pour la direction.
- **À prévoir** : support imprimé pour servomoteur standard (le gabarit voiture place les FS5106R sans support).

## 16 décembre 2026 — Cales de roue folle dans la bibliothèque (Claude)

- **Demande de l'enseignant** : proposer les cales dans la rubrique « Roues folles » de Maquette Designer.
- **Cinq entrées** : cale sur mesure (épaisseur calculée), cales imprimées de 7 et 8,75 mm pour la W420, cales Pololu de 1,6 et 3,2 mm (elles s'additionnent). La cale se pose sur la roue folle choisie ; s'il n'y en a pas, la roue folle est ajoutée avec. Repère bleu et épaisseur sur le plan.

## 16 décembre 2026 — Contour de châssis point par point (Claude)

- **Demandes de l'enseignant** : tracé du châssis point par point avec des formes arrondies ; roue folle posée hors du châssis qui tenait quand même le robot ; notice d'assemblage du support de capteurs ; LiPo de VAUBLOCKS identique à celle du designer.
- **Contour libre** : bouton « Tracer le contour point par point » ou forme « Contour libre (points) » pour modifier une forme existante. Ronds = points, losanges = courbure des côtés (arcs de cercle, vers l'intérieur ou l'extérieur), rayon par coin ou pour tous. Contour croisé refusé. Exports STL, SVG et papier compris.
- **Équilibre** : seuls les éléments fixés sur la plaque comptent (appuis, masses, garde au sol).
- **Notice** `modeles/assemblage-support-capteurs.pdf` (2 pages), liée à la fiche du support sous le nom « Assemblage du support ».
- **LiPo** : dessin partagé dans `vaublocks/grove-modules.js` (`lipoBleueCorps`), fils et prises redessinés dans les trois montages à moteurs.
- **Tests** : géométrie 65/65 (20 nouveaux cas), tracé à la souris et au doigt (simulé), VAUBLOCKS sans croisement ni erreur.

## 16 décembre 2026 — Équilibre du robot et support réglable de capteurs de ligne (Claude)

- **Bug signalé par l'enseignant** : sans roue folle, le robot restait horizontal. La vue calcule maintenant le centre de gravité (masses approximatives) et fait basculer le robot jusqu'à ce qu'une autre partie touche le sol ; message dans les contrôles.
- **Support réglable** `stl/support-ligne-3-capteurs.stl` (équerre + porte-capteurs), course de 11 mm, sous ou sur le châssis. Carte relevée sur la vue SolidWorks de l'enseignant, mise à l'échelle avec les cotes 69 × 28 mm d'un revendeur (TinyTronics) : entraxe des trous ≈ 60,7 mm, **à mesurer**. Page AliExpress inaccessible (vérification anti-robot).
- **Maquette Designer** : composant « Support réglable + barrette 3 capteurs », aimanté au bord, réglage calculé pour des capteurs à 3 mm du sol ; ajouté au gabarit « Suiveur de ligne » (robot de 195,5 mm de long). Barrette 5 capteurs HW-871 ajoutée sans trous.

## 16 décembre 2026 — Maquette Designer : plein écran, alignement, batteries LiPo (Claude)

- **Demandes de l'enseignant** : plein écran, aligner les objets comme dans un traitement de texte, deux batteries LiPo, coupleur de piles redessiné, coupleur 2 × 2 supprimé.
- **Plein écran** : bouton « Plein écran » / « Écran normal » ; si le navigateur n'a pas de plein écran (iPhone), l'outil recouvre la page.
- **Aligner** : sélection de plusieurs éléments (bouton, Maj + clic, cadre, Ctrl + A), six alignements et deux répartitions, entre éléments ou par rapport au châssis ; le groupe se glisse et se supprime ensemble ; les roues suivent leurs moteurs.
- **Batteries** : LiPo 2S 1000 mAh 45C (Technologie Services 750788, 68 × 33 × 13) et 25C (Breizh Modélisme VPLP009F, 67,5 × 34,6 × 12,7), dessinées d'après les photos, sans logos. Fils hors encombrement : prévoir 15 mm.
- **Coupleur 4 AA** : dessin des piles de VAUBLOCKS ; 63 × 58 × 11 mm (Cytron CN-BA-UM3-04-A, cotes lues chez RobotShop, page Cytron inaccessible : **à vérifier**). Le 2 × 2 n'est plus proposé mais reste lisible dans les anciens projets.
- **Gabarits** : coupleur 4 AA pour « 2 roues » et « 4 roues », LiPo 45C pour « robot rond », « suiveur » et « dragster ».

## 16 décembre 2026 — Support imprimé pour servomoteurs (Claude)

- **Demande de l'enseignant** : un support de servomoteur d'après son modèle SolidWorks (portique à deux pattes), dans la galerie et la bibliothèque.
- **Pièce** `stl/support-servo-9g.stl` : 47,5 × 15 × 8 mm, ouverture 23,8 × 12,8 mm, trous Ø 2,4 à 28 mm (hauteur 6,15 mm), trous Ø 3,2 à 40 mm. Par rapport au modèle : pattes de 3 mm, élargies pour la tête de vis M3, coins chanfreinés pour imprimer sans supports. FS90R (versions 22,5 × 12,1 et 23,2 × 12,5 mm) et DF9GMS. **À imprimer et à essayer** ; entraxe de 28 mm repris des proportions du modèle, à mesurer.
- **Galerie** : fiche, aperçu, vue 3D. **Bibliothèque** : « Support imprimé + servomoteur 180° » et « à rotation continue » ; bouton « Ajouter le support imprimé » sur un servomoteur déjà placé.

## 16 décembre 2026 — Maquette Designer : zoom, roues liées aux moteurs, demi-tour du moteur TT (Claude)

- **Demandes de l'enseignant** : un zoom ; roue et moteur aimantés l'un à l'autre sans tenir compte de la grille ; pivoter le moteur jaune et sa patte autour de l'axe Y.
- **Zoom** jusqu'à 800 % : boutons sur le plan, deux doigts, Ctrl + molette, touches + − 0 ; glisser le fond pour se déplacer. La vue de côté garde le robot entier. L'échelle ne change plus pendant un déplacement.
- **Roue et moteur** : attraction dans les deux sens, même avec l'aimant sur « non » ; la roue se met dans le bon sens, puis suit le moteur (glisser, flèches, X/Y, rotation, demi-tour). Deux moteurs s'alignent sur la même ligne d'axe. Une roue mal centrée est signalée.
- **Correction** : dans le gabarit « robot rond », les axes des moteurs étaient décalés de 20 mm par rapport au centre des roues.
- **Demi-tour** : bouton « ⇋ Retourner » (axe Y) dans la barre, et haut-bas (axe X) dans la fiche ; moteur TT et servomoteurs.
- **Tests** : roues centrées dans les 5 gabarits et pour les 4 réglages de l'aimant ; demi-tours du TT dans les 4 orientations ; zoom à la souris et à deux doigts (simulés).

## 16 décembre 2026 — Maquette Designer : aimant sur la grille (Claude)

- **Demande de l'enseignant** : positionner les éléments sur les points de la grille.
- **Liste « Aimant »** au-dessus du plan : non, 2, 5 (par défaut) ou 10 mm, choix gardé par le navigateur. Les points de la grille sont dessinés sur le châssis. Le coin d'un élément ou d'une découpe, ou le centre d'un perçage, se cale sur le point le plus proche.
- **Autres attirances**, signalées par un trait bleu : bords et milieu du châssis ; une roue se centre sur l'axe d'un moteur compatible, avec le jeu prévu (3 mm moteur TT, 2 mm supports imprimés, 1 mm servomoteurs).
- Un clic qui tremble ne déplace plus l'élément ; les flèches déplacent de 1 mm sans aimant.
- **Tests** : grille, bord, milieu, perçage, pas de 10 mm, sans aimant ; chaque roue des gabarits 2 roues, 4 roues, suiveur et dragster retrouve sa place exacte.

## 16 décembre 2026 — Maquette Designer : vue du robot posé au sol (Claude)

- **Demande de l'enseignant** : une vue sous le plan pour constater l'horizontalité du châssis.
- **Vue de côté**, alignée sur le plan et à la même échelle, et **vue de face** (bouton) : robot posé au sol d'après les hauteurs réelles des axes, roues, roues folles et cales ; angle et sens de la pente, hauteur sous la plaque aux deux bouts, garde au sol la plus faible. Mise à jour pendant les déplacements ; un clic sélectionne l'élément.
- **Limites** : hauteurs des cartes et des piles approximatives, têtes de vis non comptées ; une roue sans moteur en face et l'ancienne roue folle Ø 25 (hauteur inconnue) ne sont pas représentées. Au-delà de deux appuis, l'outil retient ceux qui encadrent le milieu du châssis, sans calculer le centre de gravité.
- **Tests** : 5 gabarits à plat ; dragster sans cale : 2,9° ; avec une cale trop haute : pente inverse.

## 16 décembre 2026 — Maquette Designer : patte en T, support WT751, trois colonnes (Claude)

- **Demandes de l'enseignant** : moteur TT posé sur le châssis ; patte en T imprimée passant par une fente ; support pour le moteur WT751 (Ø 25 mm) ; banques de composants des deux côtés du plan.
- **Moteur TT** redessiné d'après le plan coté fourni par l'enseignant (70 mm, épaisseur 18,6, hauteur 22,44, axe double 36,6). Il est posé sur la plaque ; la fente de la patte en T est découpée automatiquement. Gabarits « 2 roues », « 4 roues » et « robot rond » refaits (le robot rond passe à Ø 190 mm) ; avec des roues Ø 65, la Pololu 952 et ses deux cales fournies (4,8 mm) mettent le robot à plat.
- **Deux modèles 3D** : patte en T (26 × 32,5 × 5 mm, 2 vis M3 × 25) et berceau WT751 (47,5 × 28 × 20,5 mm), dans la galerie et dans l'outil. Axe du WT751 : 4 mm ; seule la roue TAM6427B convient, avec un moyeu Ø 4 (Pololu 2684).
- **Disposition** : châssis en bandeau, « Électronique » à gauche, plan au centre, « Mécanique » à droite, avec une vignette par composant ; réglages et exports sous le plan.
- **Documenté** : plan du TT (enseignant), plan du WT751 (arobose.com), fiche Gotronic. **Pas encore testé sur le matériel** : les deux pièces, la largeur de la fente (0,4 mm de jeu).

## 15 décembre 2026 — Maquette Designer : sélection sous la plaque et moteur TT couché (Claude)

- **Signalé par l'enseignant** : impossible de sélectionner un élément placé sous le châssis. Confirmé : la plaque, dessinée par-dessus, interceptait le clic.
- **Correction** : les éléments du dessous se sélectionnent et se déplacent à la souris ; si plusieurs éléments se recouvrent, un nouveau clic au même endroit passe au suivant. L'élément sélectionné sous la plaque est entouré en couleur.
- **Moteur TT** : dessiné couché, axe horizontal vers la roue (70 × 18,8 mm au lieu de 70 × 22), gabarits « 2 roues », « 4 roues » et « robot rond » replacés ; contrôle de la hauteur de la roue folle étendu à ce moteur. Cotes usuelles, **à mesurer**.
- **Tests** : sélection à la souris de tous les éléments des 5 gabarits, glisser d'un moteur sous la plaque.

## 15 décembre 2026 — Maquette Designer : servomoteurs couchés (Claude)

- **Remarque de l'enseignant** : sur un châssis, les servomoteurs sont couchés ; ils étaient dessinés debout (axe vers le haut).
- **Correction** : servomoteurs 180° et à rotation continue vus couchés sur le flanc, axe horizontal tourné vers la roue, encombrement 32,3 × 27,7 mm (au lieu de 46 × 14). Cotes du plan Feetech FS90R ; pour le DF9GMS, pattes et axe repris du FS90R, **à mesurer**. Bouton « Coucher sur l'autre flanc » pour aligner les axes de deux servomoteurs face à face. Dessins de VAUBLOCKS inchangés.
- **Ajout** : roue Ø 60 × 8 pour FS90R (Gotronic 35105) ; contrôle de l'axe et de la hauteur de la roue folle étendu aux servomoteurs.

## 15 décembre 2026 — Maquette Designer : roues folles, cales et accès à la galerie (Claude)

- **Demande de l'enseignant** : rendre le lien vers les modèles 3D plus visible ; références des roues folles.
- **Accès à la galerie** : bandeau avec vignettes en haut de Maquette Designer et tuile « Modèles 3D à imprimer » sur l'accueil du site.
- **Quatre roues folles** : Pololu 950 (hauteur 10,1 mm), Pololu 952 (13,5 mm), mBot N20 (16 mm), W420 (20 mm), avec perçages automatiques.
- **Contrôle de la hauteur** (robots avec support moteur imprimé) : l'outil indique si le robot penche et de combien de degrés, propose l'épaisseur de cale et crée la cale en STL. La cale est enregistrée avec le projet.
- **Gabarits** : W420 avec cale de 7 mm (dragster) et de 8,75 mm (suiveur de ligne). Ces deux cales sont dans la galerie, qui a maintenant un filtre par famille.
- **Documenté** : plans Pololu, fiches Cytron. **À mesurer** : entraxe de la N20, socle de la W420. **Pas encore testé sur le matériel** : impression et montage.

## 15 décembre 2026 — Maquette Designer : galerie des modèles 3D à imprimer (Claude)

- **Demande de l'enseignant** : réunir dans une galerie les éléments modélisés pouvant être imprimés, en commençant par les supports moteur.
- **Nouvelle page `maquette-designer/modeles/`** (lien depuis Maquette Designer) : aperçu, vue 3D à faire tourner, état (à tester / validé), cotes, visserie, conseils d'impression, STL et gabarit de perçage PDF. Filtre par famille dès la deuxième famille.
- **Ajouter un modèle** : déposer le STL dans `maquette-designer/stl/`, une image dans `modeles/apercus/` et un bloc dans `modeles/modeles.js`.
- **Fichiers** : `index.html`, `modeles.js`, `visionneuse.js` (WebGL, sans bibliothèque externe), `apercus/`, `gabarits-percage-supports.pdf`, `tests/test-modeles.py`.
- **En attente** : références des roues folles de la classe ; premier essai d'impression des supports.
- **Prochaines réalisations** notées dans les tâches restantes (n° 12) : support réglable de capteurs de ligne, cales de roue folle, barrette 5 capteurs dans l'outil, contrôle de la hauteur.

## 15 décembre 2026 — Tutoriels : premier document en ligne (Claude)

- Demande de l'enseignant : mettre le tutoriel du robot suiveur de ligne (correcteur PID) en PDF dans la rubrique Tutoriels.
- Fichier `tutoriels/electronique-robotique/suiveur-de-ligne-pid.pdf` (12 pages, 4e et 3e), lien dans la carte « Électronique et robotique » de `tutoriels/index.html`.
- Contenu : principe P / I / D, choix du capteur, câblage Uno + shield Grove, programme VAUBLOCKS, réglage, dépannage, arrivée du défi 1. Réglages de départ **non testés sur un vrai robot**.
- Convention proposée : un sous-dossier par thème (`tutoriels/<theme>/`).

## 15 décembre 2026 — Maquette Designer : supports moteur imprimés (Claude)

- **Demande de l'enseignant** : intégrer les supports moteur dessinés pour les dragsters et les suiveurs de ligne du concours de robotique de Francfort (14 avril 2027).
- **Deux composants « moteur + support »** (famille Motorisation) : FIT0564 (Gotronic) ou Cytron 570 tr/min ; Cytron G16 680 tr/min. Les 4 trous M3 du support sont percés automatiquement dans la plaque ; la fiche de l'élément donne la garde au sol (pour chaque roue compatible) et le lien de téléchargement du support en STL (`maquette-designer/stl/`).
- **Sept roues de la classe** (références Gotronic données par l'enseignant) : axe 3 mm : RW2 Ø 28 × 17, 1088 Ø 32 × 7, FIT0085 Ø 42 × 19, FIT0494 Ø 43 × 9, TAM6427B Ø 64 × 27 (moyeu hexagonal Ø 3 mm à ajouter) ; axe 5 mm (moteur TT) : DGR002 Ø 65 × 26 (largeur confirmée), WH80 Ø 80 × 20. L'outil signale une roue dont l'axe ne correspond pas au moteur.
- **Deux gabarits** : « Suiveur de ligne » (160 × 100 mm, G16) et « Dragster » (180 × 100 mm, FIT0564), moteurs et roues Ø 42 sous la plaque.
- **Réglage** : un composant posé exactement au ras du bord n'est plus signalé comme dépassant.
- **Fichiers** : `designer.js`, `index.html`, `tests/test-designer.py`, `stl/` (2 fichiers).
- **Documenté** : cotes du FIT0564 (plan DFRobot), roues (fiches Gotronic). **Déduit** : cotes du G16, tirées du plan d'un moteur équivalent (NFP-GM16-030), le site Cytron n'étant pas accessible. **Testé dans Chrome** : 6 gabarits, perçages, STL fermés, téléphone. **Pas encore testé sur le matériel** : impression des supports, montage des moteurs, hauteur de la roue folle.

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

## 10 décembre 2026 — Maquette Designer : premier prototype (châssis de robot)

- **Demande de l'enseignant** : un concepteur graphique pour dessiner un châssis 2D de robot, y implanter les composants pour juger des dimensions, et l'exporter en STL. Choix faits : formes de base + gabarits ; exports STL, SVG (découpe laser) et impression papier à l'échelle 1 ; composants Grove, Arduino + shield, motorisation, alimentation ; outil indépendant de VAUBLOCKS pour commencer.
- **Nouvelle page `maquette-designer/index.html`** (tuile « Maquette Designer » de l'accueil raccordée, mention « Prototype : châssis de robot ») :
  - châssis : rectangle, rectangle arrondi ou disque, cotes réglables, épaisseur ; perçages (Ø M2, M3, M4, 6, 10 mm) et découpes (fente de roue 69 × 28, passage de fils, collier) à glisser sur le plan ;
  - 4 gabarits : robot 2 roues + roue folle, robot 4 roues, robot rond (roues dans des découpes), plaque vide ; roues centrées sur l'axe des motoréducteurs ;
  - bibliothèque classée par famille et par ordre alphabétique, avec aperçu à l'échelle au survol : Arduino Uno + Grove Base Shield (4 trous de fixation Ø 3,2 percés automatiquement, option), 13 modules Grove, motoréducteur TT 1:48, roue Ø 65, roue folle, servomoteurs, 2 coupleurs 4 piles AA ;
  - composants « dessus » ou « dessous » (moteurs, roues et roue folle sous la plaque, en transparence) ; déplacement à la souris ou au clavier, rotation par quart de tour, annulation, cotes, quadrillage de 10 mm ;
  - vérifications : composant qui dépasse, chevauchement sur la même face, roue qui frotte contre la plaque, perçage ou découpe qui dépasse, touche un bord ou une autre ouverture (marge 1 mm) ; ces derniers points bloquent les exports ;
  - informations : surface, masse estimée (PLA plein, contreplaqué) ; enregistrement / ouverture du projet (.json) et sauvegarde automatique dans le navigateur.
- **Exports** : STL binaire (plaque extrudée, y retourné pour garder la vue de dessus) ; SVG à l'échelle 1 en mm (rouge = découpe, bleu = gravure des emplacements, option) ; feuille d'impression 1:1 avec cotes, contours des composants et règle de contrôle de 50 mm.
- **Fichiers** : `maquette-designer/geometrie.js` (contours, vérifications, triangulation par bandes verticales, STL, SVG) ; `maquette-designer/designer.js` (éditeur). Les caractéristiques et dessins des modules Grove sont désormais partagés avec VAUBLOCKS dans `vaublocks/grove-modules.js` (déplacés sans modification ; tests VAUBLOCKS toujours conformes).
- **Tests** : `maquette-designer/tests/test-geometrie.js` 45/45 (dont 40 plaques aléatoires très percées : surface exacte, maillage fermé, volume = surface × épaisseur ; plaque invalide refusée) ; `maquette-designer/tests/test-designer.py` (Chrome) : 4 gabarits sans problème, STL fermés, SVG en mm, ajout, glisser, annulation, blocage puis déblocage de l'export, rotation, impression, sauvegarde après rechargement, téléphone sans défilement horizontal, aucune erreur JavaScript.
- **Dimensions à vérifier sur le matériel** : roue Ø 65 (largeur ≈ 26 mm), roue folle Ø 25, coupleur 4 AA à plat (≈ 62 × 58). Non testé : impression réelle d'un STL et découpe laser.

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
