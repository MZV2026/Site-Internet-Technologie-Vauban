# Journal de bord — VauMaker (ex-Maquette Designer)

**Application :** https://mzv2026.github.io/Site-Internet-Technologie-Vauban/maquette-designer/  
**Galerie des modèles 3D :** https://mzv2026.github.io/Site-Internet-Technologie-Vauban/maquette-designer/modeles/  
**Dépôt :** MZV2026/Site-Internet-Technologie-Vauban (dossier `maquette-designer/`, branche `main`)  
**Tableau de suivi (commun au site) :** https://mzv2026.github.io/Site-Internet-Technologie-Vauban/suivi-projet.html  
**Journal du site internet :** [`JOURNAL_PROJET.md`](../JOURNAL_PROJET.md) · **Journal VAUBLOCKS :** [`vaublocks/JOURNAL_VAUBLOCKS.md`](../vaublocks/JOURNAL_VAUBLOCKS.md)

Ce journal suit VauMaker, l'outil de conception de châssis de robot (bibliothèque de composants, vues de dessus / côté / face, équilibre, export STL et SVG, fiche de conception), la galerie des modèles 3D à imprimer et leurs sources (`maquette-designer/modeles/sources/`). Fichier séparé depuis le 22 décembre 2026 : les entrées antérieures ont été déplacées sans réécriture depuis `JOURNAL_PROJET.md`.

À savoir : l'adresse reste `maquette-designer/` ; `vaublocks/grove-modules.js` sert aussi à VauMaker (changer son numéro `?v=` dans les deux pages) ; tests dans `maquette-designer/tests/` (mode d'emploi en tête de chaque fichier).

## Tâches restantes VauMaker (mise à jour : 1er janvier 2027)

1. **Maquette Designer — roues folles** : les 4 modèles de la classe sont dans l'outil ; redessinées le 22 décembre d'après les plans ; vérifier au premier montage l'entraxe de la WL-BTU-N20 (15 mm ± 1) et de la W420 (40 ou 40,6 mm).
2. **Modèles 3D à imprimer** (24 dans la galerie, 4 validés : FIT0564, G16, WT751, support pour module Grove). **L'enseignant n'a pas d'imprimante avant début janvier.** À imprimer d'abord, une pièce de chaque : équerre pour un microrupteur (valide aussi la double), plaque isolante MDD10, support Maker Line, cadre Maker Drive, équerres du télémètre et du Sharp. Puis : entretoise du driver (version du 25 décembre, deux sens), support de la Uno, support arrière du WT751 / GM25, support arrière FIT0564 / G16, support des servomoteurs, patte en T, cales, supports des barrettes 3 et 5 capteurs. Aussi, téléchargées depuis VauMaker : entretoises des barrettes sans support, coque, lame de sumo, entretoises des petits capteurs de ligne. Passer ensuite leur état à `valide` dans `maquette-designer/modeles/modeles.js`.
    - **Mesures attendues** : 3 entraxes des trous de fixation du support de la Uno (48,2, 38,4 et 62 mm relevés sur photo) ; équerre métal du GM25 (hauteur de l'axe, trous, sens de la semelle) ; trous de l'équerre MPSH02 du Sharp ; épaisseur du SEN0017 (8 mm supposés) ; moteurs N20 de l'enseignant ; portée réelle du SEN0147 posé sur le châssis.
    - **Coque** : première version en ligne le 23 décembre, à imprimer (pas avant début janvier). Suite : style (pente, arrondis, aérations, prénom en relief), puis base à finir dans Tinkercad.
    - **À confirmer** : couleur réelle du DF9GMS ; liens Cytron et AliExpress des fiches ; hauteurs des montages MDD10 (28 et 43 mm supposées), de la REKA:BIT (21 mm) et de la SUMO:BIT (35 mm), entretoises comprises ; épaisseur des composants sous la Maker Line (3 mm) ; côté de la prise de la batterie de secours ; version du capteur de température de la classe (le dessin montre l'ancienne, avec une perle ; la V1.2 a une sonde à plat).
    - **Prochaine étape : modéliser en 3D** les moteurs WT751, GM25 et TT (FIT0564 et G16 faits le 31 décembre), puis les batteries et les autres roues, d'après les images que l'enseignant enverra.
    - **Tests à adapter** : `test-coque.py` et `test-page.py`, arrêtés sur le bouton de la coque grisée.
3. **Maquette Designer — prochaines réalisations** (idées notées le 15 décembre) :
    - support imprimé pour servomoteur standard (FS5106R, MG946R) — **fait le 17 décembre pour le FS5106R, pas encore imprimé** ; premier essai d'impression du train avant directeur ;
    - support réglable pour la barrette bleue 5 capteurs et la Maker Line (HW-871 : fait le 22 décembre, à imprimer ; Maker Line : fait le 24 décembre d'après la fiche du fabricant, à imprimer ; fait pour la barrette 3 capteurs) ;

## Règles de mise à jour (communes au site)

1. Ajouter une entrée datée à chaque séance de travail significative.
2. Noter les fichiers créés ou modifiés et les décisions prises.
3. Ne passer une tâche à « terminée » qu'après vérification.
4. Distinguer les éléments documentés, déduits et testés sur le matériel.
5. Actualiser en même temps le tableau de bord HTML et ce journal.
6. Ordre du journal : « Tâches restantes » en tête, puis les entrées datées **du plus récent au plus ancien** — ajouter chaque nouvelle entrée juste sous le titre « Journal ».
7. Le dépôt est partagé avec d'autres fils (site complet, VAUBLOCKS, Concours Robotique Francfort) : récupérer `main` avant toute modification.

# Journal — du plus récent au plus ancien

## 1er janvier 2027 (après-midi et soir) — Capteurs de ligne, pièces à imprimer, cartes micro:bit, saisie sur le plan (Claude)

Toutes les demandes viennent de l'enseignant. Testé dans Chrome et en ligne ; rien n'est encore imprimé ni monté.

- **Vues** : vue 3D en plein écran ; elle reste toujours sous la vue de côté (l'ancien réglage « dans le coin du plan » est supprimé).
- **Câbles des moteurs** : 1 cm réservé derrière chaque moteur, seul ou avec support (`LIB[k].fils`), partageable entre deux moteurs dos à dos ; moteur TT non concerné. Avec la carte à prise soudée du G16, les fils ne sont plus dessinés, la place reste.
- **Ligne noire** (repère `g: 'ligne'`, largeur `ep`, 19 mm par défaut) : ni découpée, ni imprimée ; point rouge sur les capteurs qui la voient (`CAPT` : position des capteurs et de la prise de chaque module).
- **Ouverture pour les câbles** : 14 × 8 mm, percée automatiquement près de la prise de tout capteur de ligne placé sous la plaque (`ouvertures()`). La déplacer en fait une découpe ordinaire, qui ne suit plus le capteur ; `c.ouv = false` la désactive.
- **Pièces à imprimer** (onglet Fabrication) : liste avec quantités, un STL par pièce ou tout en .zip (`pieces()`, `zip()`). L'ancien bouton ne donnait que la plaque.
- **Cartes REKA:BIT et SUMO:BIT** avec leur micro:bit (`cartes-microbit.js`) : dessins **recopiés** de `vaublocks/index.html`, à reporter si on les change là-bas. Cotes et trous des fiches Cytron ; **hauteurs estimées** (21 et 35 mm, entretoises comprises).
- **Découpes et perçages** : tenus au bout de la souris jusqu'au clic ; huit poignées autour d'une découpe ; **cotes du plan modifiables en cliquant dessus** (ligne, découpes, traits, cadre maxi, châssis ; pas les côtés d'un châssis dessiné point par point). Corrigé : une valeur tapée dans le panneau était perdue si on cliquait ensuite sur le plan.
- **Liste réduite à la robotique** : 18 modules Grove derrière « Autres modules » (`AUTRES` dans `designer.js`).
- **Barrettes sans support** : 3 capteurs (`ligne3nue`) et Maker Line (`mlinenue`), en plus de la HW-871. Cotes dans `BARRE3`, `BARRE5`, `BARREMK`. Sous la plaque sur deux entretoises, ou à plat dessus, capteurs vers le sol devant le bord (avant, ils n'avaient pas d'épaisseur dans ce cas).
- **Mesuré par l'enseignant** : encoches de la barrette 3 capteurs à **60 mm** de centre à centre. Lien vendeur : Pixel Electric.
- **Fenêtre de l'élément sélectionné** réorganisée : nom dans le titre, réglages d'abord, fiche technique repliée, bouton « Agrandir ».
- **À mesurer** : hauteur de la REKA:BIT et de la SUMO:BIT avec la micro:bit, place des cartes moteurs sous la SUMO:BIT, épaisseur des composants sous la Maker Line (3 mm supposés).
- **Tests ajoutés** : `test-cables-plein3d.py`, `test-ligne-pieces.py`, `test-poignees.py`, `test-cotes-autres.py`, `test-barrettes.py`, `test-fenetre-element.py`.

## 31 décembre 2026 et 1er janvier 2027 — Moteurs FIT0564 et G16 en 3D (Claude)

- **Modélisés d'après les photos de l'enseignant** (nouveau fichier `moteurs3d.js`), seuls et dans leurs supports, avant et arrière. Les supports ont leur vraie forme, relevée sur nos fichiers STL. Réducteurs aussi redessinés sur le plan.
- **Sens de montage lu sur les supports** : le G16 est tenu sur la tranche dans le support principal, à plat dans le support arrière ; le FIT0564 est à plat.
- **Carte avec prise du G16** : vendue à part, soudée par l'enseignant. **En option** (bouton « Carte avec prise soudée à l'arrière » du panneau, propriété `prise`) ; par défaut, le G16 est dessiné tel que vendu (choix de l'enseignant). L'option suit la copie et le changement de support.
- **Relevé sur la photo avec la règle, à 0,5 mm près** : 38 mm de la façade au bout de la prise, 6,5 mm de dépassement sur un côté, prise ouverte sur le côté. L'outil prévient si elle touche un autre élément de la même face ; la place du fil n'est pas comptée. « Retourner » change la carte de côté.
- **Estimés** : épaisseur du réducteur du FIT0564 (10 mm), place des engrenages, cosses arrière du G16 sans carte.
- **Test ajouté** : `test-moteurs3d.py`.

## 1er janvier 2027 — Support pour module Grove (Claude)

- Nom raccourci à la demande de l'enseignant : la pièce se monte debout ou couchée.

## 31 décembre 2026 — Support debout pour module Grove (Claude)

- Pièce de l'enseignant ajoutée à la galerie (24 modèles) : `stl/support-capteur-grove.stl`, 23,5 × 22 × 15,3 mm, 4 trous Ø 3. Forme inchangée ; seulement tournée pour être posée à plat. Notée « validée » : l'enseignant l'utilise sur la maquette de la barrière.

## 29 décembre 2026 — Placement à la souris, photos, roues en 3D (Claude)

- **Placement à la souris** (demande de l'enseignant) : l'élément choisi dans la liste suit le pointeur, un clic sur le plan le pose ; aimant, guides et enclenchement roue-moteur actifs pendant le déplacement. R tourne, Échap ou clic droit annule ; on peut aussi tirer depuis la liste. Au doigt et au clavier : ajout direct, comme avant (`prendre`, `entrer`, `lacher` dans `designer.js` ; `addComp` inchangé).
- **Photos réelles pour 29 éléments** : 24 modules Grove, télémètre debout et 4 montages Uno. Wiki de Seeed Studio, licence CC BY-SA 4.0, crédit affiché, images **affichées par lien** (rien dans le dépôt). Si le réseau bloque `files.seeedstudio.com`, la photo disparaît et la fiche reste. Affichage vérifié sur le site en ligne. Liste : `reelles` dans `fiches.js`.
- **Moteurs, roues, batteries** : pas de photo libre des modèles exacts. Solution retenue avec l'enseignant : les **modéliser en 3D nous-mêmes** d'après les images qu'il envoie.
- **Cinq roues modélisées** (nouveau fichier `roues3d.js`) : RW2, 1088, FIT0085, FIT0494, WH80, dans les fiches et sur le robot. Diamètre et largeur d'après les vendeurs ; face arrière et épaisseurs estimées. Lien de la FIT0494 corrigé (Gotronic).
- **Congé appliqué à plusieurs points** du contour choisis avec Ctrl. **Axes des moteurs** visibles de côté, de face et en 3D. **Pile 9 V** et **batterie de secours USB 2200 mAh** ajoutées.
- **Vitesse** : vue 3D du robot à environ 0,10 s par image avec deux nouvelles roues (0,07 s avant), sur la machine de test : à observer en classe.
- **Tests ajoutés** : `test-pointeur.py`, `test-roues3d.py`, `test-axes.py`. Les tests qui ajoutent un élément depuis la liste passent maintenant par la touche Entrée.

## 28 décembre 2026 — Plaque dessinée, alignements, moteurs seuls, MDD10, mètre (Claude)

- **Plaque** : gabarit « Ma plaque, dessinée point par point », bouton « Effacer la plaque », bouton « Refaire », milieux et centres accrochés par les traits pointillés.
- **Alignement** : guides pendant le déplacement, cotes des côtés d'un contour libre, axe et contrôle de symétrie avec création de l'élément en miroir.
- **Moteurs sans support** : FIT0564, G16, WT751 et GM25.
- **Roues ordinaires sur les supports arrière**, du côté où l'axe est nu ; message quand une roue est montée ou incompatible.
- **Shield de puissance MDD10** sur la Uno, seul ou avec le shield Grove au-dessus, avec ou sans support. **Hauteurs approximatives (28 et 43 mm), à mesurer.**
- **Sélection multiple** avec Ctrl (éléments et points), **mètre** (touche M), **image 3D au survol** des composants du plan (case « Image au survol »).
- **Tests ajoutés** : `test-editeur-28dec.py`, `test-symetrie.py`, `test-roues.py`, `test-mdd10.py`, `test-metre.py`.

## 27 décembre 2026 — Émetteur et récepteur infrarouges Grove (Claude, fil « Concours Robotique Francfort »)

- Nouveau groupe « Infrarouge » dans les composants électroniques : émetteur (28 × 20 mm avec la DEL) et récepteur (20 × 20 mm), avec leur lien Gotronic. Dessins partagés avec VAUBLOCKS. Mis en ligne avec l'accord de l'enseignant.
- Cotes relevées sur les photos cotées ; hauteurs de la DEL et de la lentille au-dessus de la carte à mesurer.

## 25 décembre 2026 (soir) — Entretoise du contrôleur de moteurs I2C dans les deux sens (Claude)

- **Demande de l'enseignant** (photo de son robot) : tourner le contrôleur de 180°, car les moteurs sont du côté de la prise USB.
- **Une seule pièce pour les deux sens** : 5 trous et un creux ajoutés en haut du cadre, une deuxième patte entre deux prises Grove. Colonnes, pied, hauteur de 18 mm et dimensions extérieures inchangés. Dans le nouveau sens, le contrôleur est décalé de 3 mm vers la rangée du bouton RST (`DY2`, `DR2` dans `entretoise_driver.py`).
- Contrôle par calcul dans les deux sens : aucune collision. **Pas encore imprimée.** Au premier montage : vérifier les 5 trous et le passage des câbles de chaque côté de la nouvelle patte.
- STL, STEP, image, fiche de la galerie et notice PDF refaits. Dans VauMaker, le contrôleur empilé est dessiné avec les moteurs côté USB (`etageMdrv`, `mdrvSVG`), aussi pour les projets déjà enregistrés.
- **Tests** : `test-coque.py` et `test-page.py` s'arrêtent sur le bouton de la coque tant que `COQUE_ACTIVE = false` (déjà le cas avant cette modification) : à adapter. Les autres passent.

## 25 décembre 2026 — Logo, support de la carte PCA9685 (Claude)

- **Logo** : « Dessine. Imprime. Assemble. » (ordre proposé par l'enseignant), icônes crayon, imprimante 3D, clé.
- **Support imprimé de la carte 16 servomoteurs PCA9685**, au-dessus de la Uno : modèle fait dans un autre fil (https://claude.ai/artifact/HUb7HmT48SpUP9rNRXFJWM), pas encore dans la galerie. Mesures attendues de l'enseignant : entraxe des trous (55,9 × 19 mm supposés), entretoises sous la Uno (6 mm supposées), hauteur totale des câbles Grove (44 mm prévus).

## 24 décembre 2026 — Microrupteurs, Maker Line, Maker Drive, galerie repliée (Claude)

- **Microrupteur** redessiné d'après les photos de l'enseignant ; galet à **22 mm du châssis (mesuré)**. Posé à plat, il détecte un appui par le dessus.
- **Équerres imprimées pour microrupteurs** : `microswd` (un, pare-chocs) et `microsw2` (deux en miroir, « moustaches », galets à 54 mm). Galet à ≈ 20 mm devant l'équerre. Trous M2 placés selon le format Grove habituel : à vérifier sur la première pièce.
- **Maker Line** (`supmline`) : même équerre que les barrettes 3 et 5 capteurs, porte-capteur propre (`build9.py`) ; aucune collision au contrôle. Le robot s'allonge de 37,6 mm. Sans imprimante : entretoises M3 sous le châssis.
- **Maker Drive** (`supmkdrive`) sur le châssis, choix de l'enseignant : cadre à 4 entretoises de 8 mm (`build10.py`) ou 4 entretoises M3 du commerce. Hauteur des composants estimée. Le conseil « quel module commande les moteurs ? » la reconnaît.
- **Galerie** : textes repliés sous chaque modèle, vignettes plus petites, boutons « STL » et « Voir en 3D » sur l'image. 7 modèles ajoutés (23 au total) : équerres pour un et deux microrupteurs, plaque isolante MDD10 / shield Grove, supports Maker Line et Maker Drive, équerres du télémètre à ultrasons et du capteur Sharp.
- **Images de la galerie** : `test-modeles.py --apercus --manquants` ne fabrique que celles qui manquent.
- **Tests** : fiches, capteurs, designer, pile, remarques, éditeur, modèles conformes. `test-page.py` et `test-coque.py` échouent depuis que la coque est grisée (`COQUE_ACTIVE`) : ils cherchent « Créer la coque ».

## 23 décembre 2026 (soir) — Coque, page en onglets, éditeur, fiches des composants, FS90R en bleu (Claude)

- **Coque imprimée, première version** : suit le contour du châssis, ouvertures pour les roues, le capteur avant et la prise USB, vissée au châssis ; STL calculé dans l'outil. Code : `coque()`, `coqueTriangles()`, `boitesCoque()`, maillage dans `coque.js`. **Jamais imprimée.** Pour la griser avec la mention « Bientôt » : `COQUE_ACTIVE = false` dans `designer.js` (l'enseignant se réserve ce choix après ses essais).
- **Avant-trous à Ø 2,8 mm** (coque et support de la Uno), au lieu de 2,6 : demande de l'enseignant, retrait du PLA. Le support de la Uno est à retélécharger avant impression.
- **Page réorganisée** (demande de l'enseignant) : quatre onglets (Châssis, Composants, Fabrication, Coque), tout sur un seul écran, plan toujours visible, élément sélectionné et vue de côté à droite.
- **Éditeur** : traits de repère et cadre maximal en pointillés, copier-coller au clic droit, congés (coins arrondis) au clic droit.
- **Fiche au survol des composants** (`fiches.js`) : dessin agrandi, dimensions, vue 3D pour la plupart de nos pièces imprimées, lien vers la page du vendeur pour les éléments achetés (76 composants sur 78, les deux autres étant les lames imprimées). Sur tablette, l'image et le lien sont dans « Élément sélectionné ».
    - **Décision de l'enseignant** : pas de photos dans l'outil ; un lien pour les éléments vendus, nos propres images pour nos pièces.
    - Liens Cytron et AliExpress donnés par l'enseignant, non ouverts par Claude : à essayer d'un clic. La page du support de la Uno (Technologie Services 275979) indique un produit qui n'est plus disponible.
- **FS90R en bleu foncé** avec une étiquette (couleur réelle, demande de l'enseignant), dans VauMaker et VAUBLOCKS (`grove-modules.js`). DF9GMS bleu clair : couleur réelle à confirmer. FS5106R et MG946R restent noirs.
- **Roue SRVT01N** : code Gotronic corrigé, 35900 (28029 est le numéro de la page).
- **Vue 3D des lames de sumo** : `modeles/apercus/lame-100.png` et `lame-150.png`, source `modeles/sources/lame_apercu.py`.
- **Tests** : nouveaux `test-coque.py`, `test-coque.js`, `test-editeur-23dec.py`, `test-page.py`, `test-fiches.py`. Les tests de la page passent par un petit serveur http local : avec `file://`, Chrome perd parfois la sauvegarde au rechargement.
- **Impressions** : pas avant une dizaine de jours (enseignant).

## 23 décembre 2026 — Capteurs hors Grove, cartes empilées, support de la Uno, vue en perspective (Claude)

- **Quatre capteurs de VAUBLOCKS ajoutés** : Sharp GP2Y0A41SK0F, Maker Reflect, SEN0017, SEN0147. Dessin partagé (`grove-modules.js`), recadré sur la carte seule.
    - Petits capteurs de ligne : une entretoise ronde Ø 6,5 mm, de hauteur calculée d'après les roues (`LIB[...].colonne`). Distance visée : Maker Reflect 3 mm (1 à 40), SEN0017 12 mm (10 à 20), SEN0147 10 mm (à régler par un essai).
    - **SEN0147** (mesuré par l'enseignant) : le capteur dépasse de 6,5 mm sous la carte ; posé sur le châssis, trou de vis et lumière de 9 × 7 mm (9 mm dans la longueur) percés automatiquement (`LIB[...].perce`).
    - Sharp debout : équerre métal Gotronic MPSH02 (46 × 19 × 17 mm, trous dessinés d'après la photo, non percés) ou équerre imprimée de 46 × 19 × 18 mm (STL depuis l'outil).
- **Cartes empilées** (rubrique Cartes) : Uno, shield et contrôleur de moteurs I2C sur l'entretoise imprimée. Mesuré à la règle : cadre à 40,6 mm ; environ 52 mm avec les borniers, fils en plus.
- **Support de la carte Uno** : `stl/support-arduino-uno.stl` et `.step`, source `modeles/sources/support_uno.py` (cadquery), 16e fiche de la galerie. D'après le plan et la photo de l'enseignant ; carte à 4 mm du châssis. **Relevé sur la photo, à vérifier** : les 4 trous de fixation. Dans VauMaker, deux boutons ajoutent ou enlèvent le support et le contrôleur sans déplacer la carte (`typeUno`).
- **Vue en perspective** : dans le coin inférieur droit du plan (choix de l'enseignant), réductible, ou sous le plan ; choix gardé dans le navigateur ; elle s'efface pendant qu'on déplace un élément.
- **Tests** : `test-capteurs-23dec.py`, `test-sen147-pile.py`.

## 22 décembre 2026 (soir) — Robot sumo, conseils, lame, 3D et retours de l'enseignant (Claude)

- **Support arrière FIT0564 / G16** `stl/support-arriere-fit0564-g16.stl` (source `build8.py`) pour les roues à creux 3222 et JSumo ; le FIT0564 ne va pas dans la 3222.
- **WT751** redessiné argenté. **Moteur Cytron GM25 580 tr/min** (carter noir) ajouté : dans le même collier arrière que le WT751, ou avec son équerre métal (cotes supposées, perçage à la main).
- **Retours corrigés** : sans ses roues, le robot retombe et penche ; éléments identiques jamais empilés à l'ajout ; alertes regroupées, avec un bouton pour retirer les doublons ; une roue ajoutée va sur le premier moteur libre compatible.
- **Masquer un seul composant** : bouton ou clic droit. **Perçages** au-dessus du composant pendant la pose, aimantés à ses trous et au bon diamètre. **Côté du châssis** à supprimer et redessiner ; bouton « Redessiner une partie » (`redessiner`, `remplacerPartie`).
- **Gabarit robot sumo** de base (170 × 100 mm), à compléter par l'élève. Décision de l'enseignant : ne pas imposer le règlement du concours, les élèves doivent le lire.
- **Conseils à l'élève** pour les missions sumo, suiveur et dragster (`conseils`, `S.mission`) : ils n'empêchent pas d'exporter.
- **Lame de sumo** (100 ou 150 mm) à 1 mm du sol et **télémètre debout** sur équerre : STL calculés dans l'outil. **À tester.**
- **Vue 3D** sans bibliothèque : `vue3d.js` (rendu) et `solides()` dans `designer.js`.
- **Entretoise du driver** : la première impression butait sur le connecteur bleu du shield (11,4 mm de haut et non 8,5). Patte dégagée de 2,3 mm, STL, STEP et plan refaits. **À réimprimer.**
- **Hauteur Uno + shield** donnée par l'enseignant : 30 à 45 mm selon les câbles.
- **Test** : `test-remarques-22dec.py`.

## 22 décembre 2026 — Trois roues en silicone, collier du WT751 vérifié avec la vraie roue (Claude)

- **Règle demandée par l'enseignant** : journal mis à jour en une fois, en fin de journée.
- **Roue Cytron G25T1** (rouge) : 43 × 30 mm, 50 g, moyeu à collerette pour axe de 4 mm, intérieur de 25 mm environ (enseignant). Remplace la « roue imprimée Ø 42 mm » relevée sur photo ; un projet qui l'utilisait prend la nouvelle roue tout seul. Se monte seulement avec le support arrière du WT751.
- **Roue Cytron 3222** (bleu clair) : 32 × 22 mm, 21,5 g, axe 3 mm, creux de 17 mm (cotes données par l'enseignant).
- **Roue JSumo** (orange) : Ø 33 mm, 21 mm de large, pneu de 18 mm, jante Ø 27 mm, axe 3 mm, creux Ø 18 × 14,5 mm (plan fourni par l'enseignant).
- **Attention pour ces deux roues** : le creux est prévu pour que le moteur entre dedans. Avec les supports FIT0564 et G16, dont la face avant est au ras du châssis, l'axe de 10 mm n'atteint le moyeu que si le creux est tourné vers l'extérieur (indiqué dans la fiche de chaque roue).
- **Collier du WT751** : pièce inchangée, STL identique. Avec la vraie roue à 2 mm du bord, l'axe arrive au ras de sa face extérieure ; aucune collision. Sous le châssis : 5,7 mm entre le collier et le sol ; dessus : 3,5 mm sous la plaque.
- Les roues colorées gardent leur couleur dans les vues de côté et de face ; leur vraie masse sert au calcul d'équilibre.
- Les fiches Cytron n'ont pas pu être lues (site inaccessible aux outils) : cotes confirmées par des revendeurs (MakerPH pour la G25T1, RobotShop pour la JSumo).
- Fiches des supports FIT0564, G16 et WT751 : « imprimé et validé » ; garde au sol sans diamètre en double.
- `designer.js?v=20261222f`. Reste à mesurer avant d'imprimer le collier : diamètre du corps noir du WT751 (24,4 mm prévus).

## 22 décembre 2026 — Roues folles redessinées, support arrière du WT751, dessous plus visible (Claude)

- **Imprimés et validés par l'enseignant** : supports FIT0564 / Cytron 570, Cytron G16 et WT751 (état `valide` dans la galerie).
- **Plan** : les composants placés sous la plaque se voient nettement mieux (plaque plus transparente, hachures plus fines), aussi sur la fiche de conception.
- **Roue folle à bille Ø 25 mm** (RobotShop CW-25) : présente depuis le premier prototype, l'enseignant ne l'a pas. Retirée de la liste. Dans un ancien projet, un message demande de la remplacer (hauteur inconnue, donc absente de la vue de côté).
- **Quatre roues folles redessinées** (plan et vue de côté) :
  - Pololu 950 (3/8") : 19,1 × 12,1 mm, hauteur 10,1, socle 1,5, 2 vis M2 à 13,5 mm (plan Pololu) ;
  - Pololu 952 (1/2") : 20,3 × 15,2 mm, hauteur 13,5, socle 2,1, 2 vis M2 à 14,7 mm (plan Pololu) ;
  - « mBot N20 » renommée **Cytron WL-BTU-N20** : 23,7 × 15,7 mm, hauteur 16 ; encoches ouvertes de 4 mm à 15 mm (± 1) : 2 vis M3 avec rondelles au lieu de M4. Position des griffes et des encoches déduite de la photo ;
  - **W420** : 50,7 × 23,6 mm, socle en losange. Hauteur 20 mm (fiche Cytron ; 20,4 sur le plan LMA Robotics). Entraxe 40 mm (fiche) ou 40,6 mm (plan) : trous Ø 3,5 à 40,3 mm, qui acceptent les deux.
- **Cales** : même contour que le socle de la roue folle, nouveaux entraxes ; `cale-w420-7mm.stl` et `cale-w420-8-75mm.stl` refaites. Hauteurs inchangées.
- **Support arrière du WT751** `stl/support-wt751-arriere.stl` (source `build7.py`) : collier en deux moitiés serré sur 16 mm du corps noir, 4 vis M3 × 25 à travers le châssis (38 × 10 mm), axe à 15 mm. Pour la roue imprimée de la classe, qui entoure le réducteur. Aucune collision dans le modèle. **À tester.**
- **VauMaker** : composants « Support arrière imprimé + WT751 » et « Roue imprimée Ø 42 mm autour du WT751 ». Roue relevée sur photo (environ 42 × 25 mm) : **diamètre, largeur et longueur de moteur libre derrière la roue à mesurer** (26 mm nécessaires). À monter de préférence sous le châssis : posé dessus, il ne reste que 3 mm sous la plaque.
- `designer.js?v=20261222e`.

## 22 décembre 2026 — VauMaker habillé comme VAUBLOCKS (Claude)

- **Demande de l'enseignant** : reprendre l'interface de VAUBLOCKS, en gardant le bouton vers les modèles 3D et la phrase « Dessine le châssis de ton robot à l'échelle, place les composants, puis exporte la plaque. »
- **En-tête blanc** : logo VauMaker, phrase à côté, boutons arrondis « Modèles 3D à imprimer » et « Espace Technologie » (retour au site). Le menu et le pied de page du site ne sont plus sur cette page ; `styles.css` n'y est plus chargé.
- **Trois étapes** (Châssis, Composants, Fabrication), cadres à bandeau de titre, turquoise `#008e96`, boutons blancs, icônes Ouvrir / Enregistrer / zoom comme dans VAUBLOCKS. Bouton « Masquer les composants » raccourci en « Masquer ».
- Fonctionnement inchangé (tests identiques avant et après). `designer.js?v=20261222d`. Si l'habillage de VAUBLOCKS change, reporter ici.

## 22 décembre 2026 — Barrette HW-871 seule, sur deux entretoises (Claude)

- **Demande de l'enseignant** : barrette utilisable sans le support réglable, trous percés automatiquement quand on la met en bordure du châssis, fixée par 2 entretoises rondes, 2 vis et 2 écrous dans les fentes, pour que les soudures des broches ne touchent pas la plaque.
- **Placement** : un clic dans la liste la met sous le bord avant, capteurs au ras du bord ; si une roue folle ou un moteur gêne, elle avance de 10 mm au plus. Elle s'aimante au bord quand on la glisse. Elle peut dépasser de la plaque, à condition que ses deux fentes restent dessous. 2 trous Ø 3,2 à 65 mm.
- **Entretoises** (`ENTRE`, `entretoise()`) : hauteur calculée d'après les roues pour des capteurs à 3 mm du sol, arrondie à 0,5 mm (4 à 40 mm) ; modifiable (champ enregistré `cale`), avec un bouton pour revenir au calcul. Longueur de vis M3 indiquée. Ø 6,5 mm au plus, à cause des DEL de la carte à 3,3 mm de l'axe des fentes.
- **STL des 2 entretoises** à la hauteur affichée ; vues de côté et de face ; mode d'emploi de la fiche de conception complété.
- **Fiches des fils** : elles sortent à l'arrière sur 13 mm environ (photo) ; VauMaker demande 15 mm libres derrière la carte et les dessine en pointillé.
- Gabarits : 18 mm sur « Suiveur de ligne », 7,5 mm sur les robots à moteurs TT. Avec une roue folle à l'avant, il faut la reculer (message affiché) ou prendre le support réglable.
- `designer.js?v=20261222c`. Pas encore essayé en vrai.

## 22 décembre 2026 — Support réglable pour la barrette 5 capteurs HW-871 (Claude)

- **Mesures de l'enseignant** : capteurs de 6 mm de haut, circuit d'un peu moins de 2 mm (1,8 mm pris dans le modèle).
- **`stl/support-ligne-5-capteurs.stl`**, source `modeles/sources/build6.py` : l'équerre est **la même** que pour la barrette 3 capteurs (2 vis M3 à 50 mm sur le châssis, course de 11 mm) ; seul le porte-capteurs change (78 mm, 2 vis M3 à 65 mm dans les fentes, ± 7 mm de jeu dans la largeur). ≈ 9 g en PETG, sans supports d'impression.
- Contrôlé : maillage fermé, aucune collision aux réglages 6,2, 11 et 17,4 mm (circuit, capteurs, composants du dos, fiches des fils, vis, écrous, châssis), carte centrée ou décalée de 7 mm. Bas des capteurs de 20,2 à 31,4 mm sous le haut de l'équerre.
- **VauMaker** : composant « Support réglable + barrette 5 capteurs de ligne (HW-871) » (`LIB.supligne5`), aimanté au bord, réglage calculé pour 3 mm du sol, vues de côté et de face. Sur le gabarit « Suiveur de ligne » : réglage 11,8 mm. `designer.js?v=20261222b`.
- **Galerie** : 13e modèle, « à tester ».
- **Dos de la carte** (photo de l'enseignant) : DEL et résistances à partir de 7,3 mm du bord arrière, condensateur à 13 mm du milieu d'une fente. Pattes du porte-capteurs raccourcies (12 mm de large), renforcées à l'arrière et creusées de 1,4 mm au-dessus des DEL. Hauteurs supposées : 1 mm pour ces composants, 2,2 mm pour le condensateur.
- **Notice** `modeles/assemblage-support-5-capteurs.pdf` (2 pages : pièces, montage, réglage), liée dans la galerie ; source `modeles/sources/notice_ligne5.py`.
- Pas encore imprimé.

## 22 décembre 2026 — Barrettes de capteurs de ligne : cotes reprises de VAUBLOCKS (Claude)

- **Signalé par l'enseignant** : les cotes ont été mises à jour le 21 décembre dans le fil VAUBLOCKS. VauMaker utilise le même dessin (`DRAW.line5`) mais gardait l'ancien format : depuis le 21 décembre au soir, les 2 perçages de la HW-871 tombaient **sous les capteurs** et non dans les fentes.
- **HW-871, mesures de l'enseignant** : carte **96 × 20 mm**, 2 fentes de **21 × 4 mm** à **65 mm** de centre à centre, bouts à 4,5 mm environ des petits côtés. Sa photo, redressée à l'échelle, le confirme et donne en plus : axe des fentes à **4 mm** du bord côté broches, capteurs au ras du bord opposé, à 4,2 / 24 / 48 / 72 / 91,8 mm (relevés à 1 mm près environ).
- **VauMaker** : encombrement 96 × 23,6 mm avec les broches, perçages Ø 3,2 au milieu des fentes.
- **Dessin partagé avec VAUBLOCKS** (`grove-modules.js?v=20261222a`) : format, fentes et place des capteurs corrigés ; les 2 petits trous ronds, absents de la vraie carte, sont retirés. Broches et fils inchangés.
- Contrôlé dans les 4 orientations. Un projet enregistré se corrige tout seul à l'ouverture ; une plaque déjà exportée depuis le 21 décembre au soir est à refaire.
- **Barrette 3 capteurs** : potentiomètre à gauche des broches et comparateur à droite, comme sur la photo de l'enseignant (dessin seulement).
- Géométrie 65/65, parcours sans erreur JavaScript. `designer.js?v=20261222a`.
- Rappel : après un changement de `DRAW.line5` ou de ses cotes dans `vaublocks/grove-modules.js`, vérifier `LIB.ligne5` dans `designer.js`.

## 22 décembre 2026 — Page resserrée : le plan visible dès l'ouverture (Claude)

- **Constat** : le plan commençait à environ 900 px du haut ; sur un écran 1366 × 768, il fallait faire défiler la page pour le voir. **Accord de l'enseignant** pour resserrer le haut de la page.
- **Changements** (`index.html` seulement) : bandeau du site moins haut sur cette page, logo réduit (268 px de large), phrase d'introduction sur une ligne, bandeau « Modèles 3D à imprimer » transformé en bouton. Colonne Châssis sur trois lignes : titre et fichiers, cotes, outils ; le Ø et la taille de découpe sont à côté de leur bouton. Case renommée « Percer les fixations » (détail au survol) ; la consigne sur les perçages et la légende des couleurs sont passées sous le plan.
- **Résultat** : début du plan à 438 px au lieu de 868 (1920 × 950) et 903 (1366 × 650) ; sur téléphone, 1003 px au lieu de 1466.
- **Test `test-designer.py`** : il cliquait parfois sur un point hors de l'écran et s'arrêtait à l'étape du zoom. Il ramène maintenant le plan à l'écran ; la règle « garder le logo à 88 px de haut » n'est plus nécessaire. Résultats identiques sur l'ancienne et la nouvelle page, sans erreur JavaScript.
- `suivi-projet.html` : tâches VauMaker remises en accord avec ce journal.

## 22 décembre 2026 — Journal séparé (Claude, fil « Réalisation du site technologie »)

- **Demande de l'enseignant** : un fil de discussion consacré à VauMaker. Création de ce journal ; entrées et tâches déplacées depuis `JOURNAL_PROJET.md`.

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

## 15 décembre 2026 — Maquette Designer : supports moteur imprimés (Claude)

- **Demande de l'enseignant** : intégrer les supports moteur dessinés pour les dragsters et les suiveurs de ligne du concours de robotique de Francfort (14 avril 2027).
- **Deux composants « moteur + support »** (famille Motorisation) : FIT0564 (Gotronic) ou Cytron 570 tr/min ; Cytron G16 680 tr/min. Les 4 trous M3 du support sont percés automatiquement dans la plaque ; la fiche de l'élément donne la garde au sol (pour chaque roue compatible) et le lien de téléchargement du support en STL (`maquette-designer/stl/`).
- **Sept roues de la classe** (références Gotronic données par l'enseignant) : axe 3 mm : RW2 Ø 28 × 17, 1088 Ø 32 × 7, FIT0085 Ø 42 × 19, FIT0494 Ø 43 × 9, TAM6427B Ø 64 × 27 (moyeu hexagonal Ø 3 mm à ajouter) ; axe 5 mm (moteur TT) : DGR002 Ø 65 × 26 (largeur confirmée), WH80 Ø 80 × 20. L'outil signale une roue dont l'axe ne correspond pas au moteur.
- **Deux gabarits** : « Suiveur de ligne » (160 × 100 mm, G16) et « Dragster » (180 × 100 mm, FIT0564), moteurs et roues Ø 42 sous la plaque.
- **Réglage** : un composant posé exactement au ras du bord n'est plus signalé comme dépassant.
- **Fichiers** : `designer.js`, `index.html`, `tests/test-designer.py`, `stl/` (2 fichiers).
- **Documenté** : cotes du FIT0564 (plan DFRobot), roues (fiches Gotronic). **Déduit** : cotes du G16, tirées du plan d'un moteur équivalent (NFP-GM16-030), le site Cytron n'étant pas accessible. **Testé dans Chrome** : 6 gabarits, perçages, STL fermés, téléphone. **Pas encore testé sur le matériel** : impression des supports, montage des moteurs, hauteur de la roue folle.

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
