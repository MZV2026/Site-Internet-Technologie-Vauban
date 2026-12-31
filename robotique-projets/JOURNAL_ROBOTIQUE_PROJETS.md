# Journal — Robotique et projets (FIRST LEGO League Luxembourg)

Ce journal suit le dossier `robotique-projets/` : la page de section, l'atelier **Station animaux** et l'atelier **Point d'eau**. Méthode générale : [`REPRISE.md`](../REPRISE.md).

- Projet : FIRST LEGO League Luxembourg, saison BIOGLOW, avec des élèves de CM1-CM2. Échéance : mi-février 2027.
- Pages : https://mzv2026.github.io/Site-Internet-Technologie-Vauban/robotique-projets/
- Règle : une page dédiée par projet, sans alourdir VAUBLOCKS.

## Tâches restantes (mises à jour le 1er janvier 2027)

**À essayer sur le vrai matériel** (testé en simulation seulement)
1. Station, mission 5 : correction du logo tactile. Recharger la page (Ctrl + F5) et renvoyer le programme à la carte.
2. Station, mission 6 : radio entre les deux cartes de l'atelier (la radio de VAUBLOCKS est validée).
3. Station, mission 7 : ruban Grove de 30 DEL (WS2813), sur P1.
4. HuskyLens version 1 et capteurs Grove.
5. Point d'eau : tout, en commençant par le **télémètre HC-SR04P avec la mission 2**, sans eau ni pompe : livre à plat à 10 cm, bouton A, la carte affiche environ 10. Ensuite les missions 1 à 3, puis la pompe. L'enseignant attend du matériel ; un moteur sur MOTOR 1 peut remplacer la pompe.
   Avant d'imprimer : mesurer le boîtier de piles (66 × 100 × 21 mm au plus), la hauteur de la REKA:BIT avec la micro:bit (17,6 mm au plus) et la carte du télémètre (45 × 20 mm).
6. Station, missions 8 et 9 : matrice 16 × 16 sur P2. Commencer par « Envoyer le test de réglage » (16 réglages, de A à P).
7. Câblage du panneau : plan à vérifier au multimètre avant de brancher les cartes, surtout la polarité et la taille de la prise ronde de la REKA:BIT (non trouvées dans la documentation).

**À réaliser**
8. Station chouette : **mesurer avant d'imprimer** l'épaisseur de la HuskyLens au bord, la place de son objectif, le côté de ses prises, le dôme et la référence du détecteur PIR (tableau page 3 du plan d'assemblage). Puis corriger le modèle et préparer les fichiers d'impression.
9. Panneau au laser : mesurer l'épaisseur réelle du contreplaqué (dessins faits pour 3 mm), vérifier que la découpeuse accepte des plaques de 500 × 300 mm, puis découper, imprimer le capot et le boîtier, et monter.

**À décider**
10. Point d'eau : dessin du logo tactile dans la mission qui le demande, comme dans la station (proposé).
11. Projet retenu : les élèves choisissent parmi 5 idées. **Le Point d'eau est destiné à une autre équipe que la Station animaux** (décidé le 29 décembre) : les deux ateliers sont gardés.

## 30 et 31 décembre 2026 — Station animaux : matrice, panneau et boîtiers (Claude)

Rien n'a encore été découpé, imprimé, câblé ni essayé en vrai : tout est vérifié en simulation ou sur les modèles 3D.

### Blocs de la matrice — en ligne le 30 décembre
- Blocs de la matrice 16 × 16 dans la station, sur P2 : images, dessin libre, animal reconnu, texte, clignotement, extinction.
- Missions 8 « Le grand écran » et 9 « Quel animal ? » : la carte 1 envoie le nom de l'animal par radio, la carte 2 l'affiche. La station compte donc 9 missions.
- « Envoyer le test de réglage » cherche le sens de la matrice parmi 16 réglages (A à P). Test : `station-animaux/tests/test-matrice.py`.
- Luminosité : 6 % (douce) ou 15 % (forte, environ 1,4 A au plus).

### Panneau au laser
- Découpeuse de l'enseignant : OMTech Polar S 55 W. 7 plaques de contreplaqué de 500 × 300 × 3 mm, fichiers SVG et DXF, notice de 5 pages. Remplace le plan en planches.
- Au dos, un capot et un boîtier à imprimer (Bambu X1) : aucun fil ni borne apparent. Le boîtier contient les deux bornes Wago 221-415.
- L'interrupteur de la carte n'éteint pas les DEL : débrancher le bloc 5 V avant d'ouvrir.

### Câblage simplifié du panneau
- Matrice : souder sur le coin marqué « + − IN », jamais sur « DO − + », où l'ordre est inversé.
- Ruban : un seul câble Grove jusqu'à P1. Jaune entier, blanc laissé tel quel ; rouge et noir coupés, côté ruban vers le boîtier, côté carte isolés un par un. **Le rouge doit être coupé** : le 5 V ne doit pas arriver sur le 3,3 V de la carte.
- Résistance de 330 Ω soudée dans le fil jaune de la matrice, sous gaine. Plus de petites bornes 221-412.
- Condensateur de 1000 µF (20 mm de long au plus) sous le capot, debout au-dessus du trou de 25 mm. Passer son collier avant de fermer le panneau. Bande « − » vers le fil noir.
- Fils fins du câble Grove : pas d'embout. Dénuder 22 mm, torsader, plier en deux, torsader encore.
- Pièces chiffrées : 19,70 € hors port (au lieu de 22,65 €).

### Station chouette (carte 1)
- Boîtier en forme de chouette, 13 × 13 × 14 cm, environ 163 g de PETG : HuskyLens dans un œil, détecteur PIR dans l'autre, tête inclinable de 5° vers le haut à 30° vers le bas, dos ouvert pour la carte. Rien à souder.
- Branchements : HuskyLens sur I2C (− GND, + VCC, T SDA, R SCL), détecteur sur P8.
- Alimentation par la **prise USB du BitMaker**, pas par celle de la micro:bit. Chargeur 5 V de 1 A ou plus, plutôt qu'une batterie externe. Laisser vide la prise pour batterie.
- Contrôle de sécurité fait sur le modèle seulement : faire vérifier le premier exemplaire avant de le confier aux élèves.

### Documents remis à l'enseignant, hors dépôt
- Panneau : fichiers laser et notice, capot et boîtier (STL et 3MF), modèle 3D avec étapes de montage.
- Station : modèle 3D avec étapes de montage et animation, plan d'assemblage (PDF de 6 pages).
- Plan de câblage (PDF, 5 pages) et diaporama de la classe (20 diapositives, 9 missions) mis à jour.

## 29 décembre 2026 — Création des deux ateliers (Claude)

### Station animaux (`station-animaux/`) — en ligne
- **Mode Missions** (`index.html`, `missions.js`) : 7 missions à partir du CM1, cases cochées automatiquement, indices, lecture à voix haute. **Mode complet** (`complet.html`, `app.js`) : tous les blocs et le journal des visites.
- Reconnaissance par la webcam : oiseau, chat, chien, cheval, mouton, vache, personne. La HuskyLens peut la remplacer.
- Réglage pour deux élèves sur deux ordinateurs, une carte chacun ; le groupe radio est le numéro d'équipe.
- Mission 7 « Le panneau lumineux » : blocs du ruban de 30 DEL, ajoutés aussi à VAUBLOCKS (Uno, Nano, micro:bit). Luminosité de 8 % si la carte alimente le ruban, 40 % avec une alimentation 5 V séparée.
- Mission 5 : dessin qui montre où se trouve le logo tactile.
- **Validé par l'enseignant sur la carte** : webcam et premier téléversement.

### Point d'eau (`point-d-eau/`) — en ligne
- 8 missions et un bonus (la caméra), micro:bit sur REKA:BIT. Branchements fixes : télémètre P13, température P1, PIR P15, pompe MOTOR 1.
- **Destiné à une autre équipe** : il ne remplace pas la station.
- Choix de l'enseignant : capteurs Grove disponibles (télémètre, température, PIR), remplissage par une petite pompe, page séparée.
- Missions : 1 Réveille la carte, 2 Mesure l'eau, 3 L'eau est basse !, 4 La pompe, 5 Il se remplit tout seul, 6 Il fait chaud, 7 Compte les visites, 8 L'alerte à distance (deuxième carte), puis bonus : Qui vient boire ? (caméra).
- Réglage pour deux élèves sur deux ordinateurs, même numéro d'équipe. Groupe radio : 100 + numéro d'équipe, pour ne pas gêner la station.
- Télémètre retenu par l'enseignant le 31 décembre : **HC-SR04P** (3 à 5,5 V, 4 broches), acheté exprès pour la REKA:BIT, car son télémètre Grove n'était pas reconnu. Prise P13 par un câble Grove vers fiches femelles : noir Gnd, rouge Vcc, jaune Trig (P13), blanc Echo (P14). Réglage « Télémètre » dans la page ; le Grove version 2.0 (un seul fil de signal) reste possible. Ne jamais brancher un HC-SR04 prévu seulement pour 5 V.
- Mission 6, demandée par l'enseignant le 31 décembre : quand il fait chaud, la pompe démarre plus tôt. Bloc « lorsqu'il fait plus de … °C et que l'eau est à plus de … cm ». Le nombre de cm doit être plus petit que celui de la mission 3 (bac de 5,5 cm : 7 en mission 3, 6 en mission 6) ; la page le rappelle sinon. Mêmes sécurités de pompe.
- Caméra en bonus, après l'alerte à distance (devenue mission 8) : « on verra comment ils avancent ». Les travaux déjà enregistrés sont remis dans le nouvel ordre.
- Hauteur du télémètre, corrigée le 31 décembre : avant du capteur à 4,5 cm au-dessus du bord du bac (10 cm au-dessus du fond pour le bac de 18 × 11 × 5,5 cm), pour que la sécurité « plein » (5 cm) agisse avant le débordement. Réserve : 0,5 litre au plus. Pompe : 1 ou 2 secondes à la fois.
- Hors dépôt : diaporama de 21 diapositives, plan de câblage et matériel (PDF), modèle 3D, plan de fabrication et d'assemblage (PDF de 7 pages, 17 étapes).
- Modèle 3D (31 décembre) : support du télémètre, et boîtier de la carte (193 × 133 × 30 mm) avec couvercle vissé et volet en plexiglas (PMMA) de 3 mm au laser. Entailles P1, P13, P15, POMPE et USB ; piles tenues par une sangle. PETG, environ 283 g, sans supports d'impression, Bambu X1. Cotes de la carte prises sur la fiche Cytron et sur une photo de l'enseignant. Prévu contre les éclaboussures, pas étanche. **Rien n'est imprimé.** Imprimer d'abord le boîtier seul.
- Pompe conseillée depuis le 1er janvier 2027 : FIT0910, code Gotronic 38270, 3,10 €, 3 à 6 V, 370 mA au plus, 1 m de tuyau de 5 mm compris. Couper sa fiche ronde ; ne jamais la brancher dans la prise d'alimentation de la carte.
- Achats chez Gotronic, 17,00 € hors port avec la pompe : câbles Grove femelles 30 cm 31424, vis M3 × 10 mm 11520, colliers 2,5 mm 11800, sangles 30 cm 48456, 4 piles AA 09438. Plexiglas de 3 mm à trouver ailleurs.
- Alimentation : boîtier de 4 piles, allumé même quand le câble USB est relié. Prise P0 laissée vide.
- Montage : réserve plus basse que le bac et plus petite que la place libre dans le bac ; bout du tuyau au-dessus de l'eau ; carte au sec ; jamais de secteur près du bac. Schéma dans la page, « Le montage, pour l'adulte ».
- Essai avec un moteur à la place de la pompe : l'eau ne monte pas, donc la carte affiche « reserve ? » après 30 s de marche au total. C'est normal : verser de l'eau (au moins 1 cm) ou redémarrer la carte.
- Pas encore faits : humidité (DHT22), enregistrement des mesures dans la carte sans ordinateur. Le compteur de visites repart de 0 quand la carte s'éteint.
- Sécurités de la pompe : 5 s au plus par bloc ; refus si le bac est plein, si la mesure est impossible, ou après 30 s de pompe sans que l'eau monte.
- Utilise `station-animaux/moteur.js` : **toute modification de ce fichier concerne les deux ateliers**, changer `?v=` dans les deux.

### Erreur corrigée : visage triste à la mission 5
- Constat de l'enseignant sur la vraie carte : visage triste et erreur d'attribut.
- Cause : `pin_logo.was_touched()` n'existe pas dans MicroPython 2.1.2, et la simulation l'acceptait à tort.
- Correction dans la station, le Point d'eau et VAUBLOCKS : `is_touched()` avec mémoire de l'état précédent. Simulation rendue plus stricte.
- Nouveau test `vaublocks/tests/test-fonctions-microbit.py` : compare les fonctions utilisées à celles du vrai firmware.

### Panneau d'alerte : décisions de câblage
- Matrice 16 × 16 WS2812 (256 DEL, 115 × 115 mm) sur P2 ; ruban sur P1 ; résistance de 330 Ω sur le fil de données, condensateur de 1000 µF à l'entrée de la matrice.
- Alimentation séparée 5 V, 3 A. **REKA:BIT conseillée** pour le panneau : alimentée par sa prise ronde depuis la même source, masse commune. Avec le BitMaker : USB pour la carte et masses à relier.
- HuskyLens sur le BitMaker : elle demande 320 mA en 3,3 V, plus que ce que donnent les prises de la REKA:BIT (300 mA).
- Répartition : deux bornes Wago 221-415 dans un boîtier fermé et vissé, préparé par l'enseignant ; les élèves ne branchent que des fiches, alimentation débranchée.

### Documents remis à l'enseignant, hors dépôt
- Diaporama pour la classe (16 diapositives) et diaporama des 5 idées de projet.
- Planches de 44 photos d'animaux, avec corrigé et crédits.
- Plan de câblage (PDF, 5 pages) : station, panneau avec REKA:BIT ou BitMaker, matériel (22,65 € de pièces chiffrées, hors port), boîtier et mise en route.

### Tests
- `station-animaux/tests/` (`test-missions.py`, `test-station.py`) et `point-d-eau/tests/test-point-d-eau.py` : sans erreur en simulation le 29 décembre.
