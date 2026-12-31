// VAUBAN · Modèles 3D à imprimer — liste des modèles.
// Pour ajouter un modèle : déposer le .stl dans maquette-designer/stl/, une image dans apercus/, puis copier un bloc ci-dessous.
// etat : 'a-tester' (jamais imprimé) ou 'valide' (imprimé et monté avec succès). categorie : un filtre apparaît dès la deuxième catégorie.
window.MODELES = [
  {
    id: 'support-fit0564',
    nom: 'Support moteur FIT0564 / Cytron 570 tr/min',
    categorie: 'Supports moteur',
    etat: 'valide',
    usage: 'Tient le moteur du dragster sous ou sur le châssis. La face avant se place au ras du bord, côté roue.',
    stl: '../stl/support-fit0564-cytron-570rpm.stl',
    apercu: 'apercus/support-fit0564.png',
    fiche: [
      ['Dimensions', '36,5 × 42,2 × 14 mm'],
      ['Moteurs', 'FIT0564 (Gotronic 38116), Cytron 570 tr/min High Power'],
      ['Visserie', '4 vis M3 × 8 et 4 écrous M3 (châssis de 3 mm)'],
      ['Perçages', '4 trous Ø 3,2 · entraxes 27 × 26 mm'],
      ['Matière', '≈ 6 g en PETG plein'],
      ['Impression', 'à plat sur les pattes, sans supports']
    ],
    docs: [['Gabarit de perçage (PDF)', 'gabarits-percage-supports.pdf']]
  },
  {
    id: 'support-g16',
    nom: 'Support moteur Cytron G16 680 tr/min',
    categorie: 'Supports moteur',
    etat: 'valide',
    usage: 'Tient le moteur du suiveur de ligne sous ou sur le châssis. La face avant se place au ras du bord, côté roue.',
    stl: '../stl/support-cytron-g16-680rpm.stl',
    apercu: 'apercus/support-g16.png',
    fiche: [
      ['Dimensions', '36,5 × 26 × 17,5 mm'],
      ['Moteur', 'Cytron G16 680 tr/min (SPG10-20K)'],
      ['Visserie', '4 vis M3 × 8 et 4 écrous M3 (châssis de 3 mm)'],
      ['Perçages', '4 trous Ø 3,2 · entraxes 27 × 15 mm'],
      ['Matière', '≈ 5 g en PETG plein'],
      ['Impression', 'à plat sur les pattes, sans supports']
    ],
    docs: [['Gabarit de perçage (PDF)', 'gabarits-percage-supports.pdf']]
  },
  {
    id: 'patte-tt',
    nom: 'Patte en T pour moteur jaune TT',
    categorie: 'Supports moteur',
    etat: 'a-tester',
    usage: 'Passe par une fente du châssis, depuis le dessous, et se visse à travers le moteur posé sur la plaque. Une patte par moteur, côté intérieur.',
    stl: '../stl/patte-t-moteur-tt.stl',
    apercu: 'apercus/patte-tt.png',
    fiche: [
      ['Dimensions', '26 × 32,5 × 5 mm'],
      ['Moteur', 'motoréducteur TT 1:48, axe double'],
      ['Châssis', '3 mm d\'épaisseur'],
      ['Découpe', 'fente de 12,5 × 5,4 mm contre le moteur, faite par VauMaker'],
      ['Visserie', '2 vis M3 × 25 et 2 écrous M3, logés dans la patte'],
      ['Matière', '≈ 3 g en PETG plein'],
      ['Impression', 'à plat, logements d\'écrou vers le haut, sans supports']
    ],
    note: 'Laisser environ 3 mm entre le moteur et la roue pour les têtes de vis.'
  },
  {
    id: 'support-wt751',
    nom: 'Support moteur WT751 (Ø 25 mm)',
    categorie: 'Supports moteur',
    etat: 'valide',
    usage: 'Berceau ouvert : le moteur se pose par le dessus, puis deux vis le tiennent par sa face avant. La face avant se place au ras du bord, côté roue.',
    stl: '../stl/support-wt751.stl',
    apercu: 'apercus/support-wt751.png',
    fiche: [
      ['Dimensions', '47,5 × 28 × 20,5 mm'],
      ['Moteur', 'WT751, 6 V, 133 tr/min (Gotronic 25891)'],
      ['Sur le moteur', '2 vis M3 × 6, entraxe 17 mm'],
      ['Sur le châssis', '4 vis M3 × 8 et 4 écrous M3 (châssis de 3 mm)'],
      ['Perçages', '4 trous Ø 3,2 · entraxes 38 × 16 mm'],
      ['Matière', '≈ 11 g en PETG plein'],
      ['Impression', 'base à plat, sans supports']
    ],
    note: 'Axe de 4 mm : les roues pour axe de 3 mm ne se montent pas. Ne pas mettre de vis avant plus longues que 6 mm, elles toucheraient les engrenages.'
  },
  {
    id: 'support-arriere-petits',
    nom: 'Support arrière pour moteurs FIT0564, Cytron 570 et G16 (roue à creux)',
    categorie: 'Supports moteur',
    etat: 'a-tester',
    usage: 'Bride serrée sur le corps du moteur, par-dessus. Le réducteur dépasse du châssis et entre dans le creux de la roue. Une bride par moteur, la même pour les trois modèles.',
    stl: '../stl/support-arriere-fit0564-g16.stl',
    apercu: 'apercus/support-arriere-petits.png',
    fiche: [
      ['Dimensions', '36,8 × 15 × 14,5 mm'],
      ['Position du moteur', 'face avant à 13,5 mm du bord du châssis, un méplat contre la plaque'],
      ['Roues', 'JSumo orange Ø 33 (tous les moteurs) ; Cytron 3222 bleue Ø 32 (G16 seulement)'],
      ['Visserie', '4 vis M3 × 10 et 4 écrous M3 (châssis de 3 mm)'],
      ['Perçages', '4 trous Ø 3,2 · entraxes 29 × 7 mm'],
      ['Matière', '≈ 3,5 g en PETG plein'],
      ['Impression', 'à plat sur les pattes, sans supports']
    ],
    note: 'Laisser 2 mm entre la roue et le châssis. Le réducteur du FIT0564 mesure 17,7 mm en diagonale : il n\'entre pas dans le creux de 17 mm de la roue bleue.'
  },
  {
    id: 'support-wt751-arriere',
    nom: 'Support arrière pour moteurs WT751 et Cytron GM25 (roue Cytron G25T1)',
    categorie: 'Supports moteur',
    etat: 'a-tester',
    usage: 'Collier en deux moitiés serré sur l\'arrière du moteur. Il laisse le réducteur libre pour la roue Cytron G25T1 (43 × 30 mm), qui l\'entoure. La face avant se place au ras du bord, la roue tourne à l\'extérieur du châssis.',
    stl: '../stl/support-wt751-arriere.stl',
    apercu: 'apercus/support-wt751-arriere.png',
    fiche: [
      ['Dimensions', '46 × 20 × 30,8 mm, les deux moitiés montées'],
      ['Moteurs', 'WT751, Cytron GM25 580 tr/min : serrés sur 16 mm de leur corps (Ø 24,4 mm)'],
      ['Roue', 'Cytron G25T1, à 2 mm du bord du châssis ; axe de 4 mm au ras de sa face extérieure'],
      ['Visserie', '4 vis M3 × 25 et 4 écrous M3 : elles traversent le collier et le châssis de 3 mm'],
      ['Perçages', '4 trous Ø 3,2 · entraxes 38 × 10 mm'],
      ['Matière', '≈ 15 g en PETG plein'],
      ['Impression', 'debout comme dans le fichier, sans supports']
    ],
    note: 'À monter de préférence sous le châssis : posé dessus, il ne reste que 3,5 mm sous la plaque. Ne pas couvrir les ouïes ni les fils à l\'arrière du moteur.'
  },
  {
    id: 'support-servo',
    nom: 'Support pour servomoteur 9 g (FS90R, DF9GMS)',
    categorie: 'Supports moteur',
    etat: 'a-tester',
    usage: 'Portique qui passe par-dessus le servomoteur couché. Les pattes du servomoteur se vissent sur la face avant du support, côté roue.',
    stl: '../stl/support-servo-9g.stl',
    apercu: 'apercus/support-servo.png',
    fiche: [
      ['Dimensions', '47,5 × 15 × 8 mm'],
      ['Servomoteurs', 'FS90R (rotation continue), DF9GMS SER0006 (180°)'],
      ['Ouverture', '23,8 × 12,8 mm'],
      ['Sur le servomoteur', '2 vis M2 × 14 et 2 écrous M2, entraxe 28 mm'],
      ['Sur le châssis', '2 vis M3 × 10 et 2 écrous M3 (châssis de 3 mm)'],
      ['Perçages', '2 trous Ø 3,2 · entraxe 40 mm'],
      ['Matière', '≈ 2 g en PETG plein'],
      ['Impression', 'couché sur la face avant, comme dans le fichier, sans supports']
    ],
    note: 'Avant d\'imprimer, mesurer l\'entraxe des trous du servomoteur (28 mm prévus) et son corps (23,2 × 12,5 mm au maximum). Visser le servomoteur avant de monter la roue.'
  },
  {
    id: 'support-servo-standard',
    nom: 'Support pour servomoteur standard FS5106R',
    categorie: 'Supports moteur',
    etat: 'a-tester',
    usage: 'Portique qui passe par-dessus le servomoteur couché. Les pattes du servomoteur se vissent sur la face avant du support, côté roue (roue Ø 70 ou SRVT01N Ø 69).',
    stl: '../stl/support-servo-standard.stl',
    apercu: 'apercus/support-servo-standard.png',
    fiche: [
      ['Dimensions', '72 × 23,6 × 10 mm'],
      ['Servomoteur', 'FS5106R (rotation continue) : cotes du plan Feetech'],
      ['Ouverture', '40,9 × 20,6 mm (corps 40,15 × 20,15)'],
      ['Sur le servomoteur', '4 vis M3 × 16 et 4 écrous M3, entraxe 49,5 × 10 mm'],
      ['Sur le châssis', '2 vis M3 × 10 et 2 écrous M3 (châssis de 3 mm)'],
      ['Perçages', '2 trous Ø 3,2 · entraxe 64 mm'],
      ['Matière', '≈ 6 g en PETG plein'],
      ['Impression', 'couché sur la face avant, comme dans le fichier, sans supports']
    ],
    note: 'Cotes du plan du fabricant, pas encore vérifiées sur la pièce : contrôler l\'entraxe des trous des pattes (49,5 × 10 mm) avant d\'imprimer. Visser le servomoteur avant de monter la roue.'
  },
  {
    id: 'support-ligne-3',
    nom: 'Support réglable pour barrette 3 capteurs de ligne',
    categorie: 'Supports de capteurs',
    etat: 'a-tester',
    usage: 'Deux pièces : l\'équerre se visse sous ou sur l\'avant du châssis, le porte-capteurs coulisse devant pour régler la hauteur des capteurs.',
    stl: '../stl/support-ligne-3-capteurs.stl',
    apercu: 'apercus/support-ligne-3.png',
    fiche: [
      ['Équerre', '60 × 19 × 21 mm'],
      ['Porte-capteurs', '69 × 13 × 10,7 mm'],
      ['Carte', '3 capteurs TCRT5000, 69 × 28 mm, 2 trous à environ 60,7 mm'],
      ['Réglage', '11 mm de course ; viser des capteurs à 3 mm du sol'],
      ['Réglage : visserie', '2 vis M3 × 8 et 2 écrous M3, glissés dans l\'équerre'],
      ['Carte : visserie', '2 vis M3 × 10 et 2 écrous M3'],
      ['Châssis : visserie', '2 vis M3 × 10 et 2 écrous M3 (châssis de 3 mm)'],
      ['Perçages', '2 trous Ø 3,2 · entraxe 50 mm, à 8 mm du bord'],
      ['Matière', '≈ 8 g en PETG plein'],
      ['Impression', 'les deux pièces à plat comme dans le fichier, sans supports']
    ],
    note: 'Avant d\'imprimer, mesurer l\'entraxe des deux trous de la carte (prévu : 59,5 à 61,9 mm). Le robot s\'allonge de 35,5 mm : vérifier la longueur maximale du règlement.',
    docs: [['Assemblage du support', 'assemblage-support-capteurs.pdf']]
  },
  {
    id: 'support-ligne-5',
    nom: 'Support réglable pour barrette 5 capteurs de ligne (HW-871)',
    categorie: 'Supports de capteurs',
    etat: 'a-tester',
    usage: 'Deux pièces : l\'équerre se visse sous ou sur l\'avant du châssis, le porte-capteurs coulisse devant pour régler la hauteur des capteurs. L\'équerre est la même que pour la barrette 3 capteurs.',
    stl: '../stl/support-ligne-5-capteurs.stl',
    apercu: 'apercus/support-ligne-5.png',
    fiche: [
      ['Équerre', '60 × 19 × 21 mm'],
      ['Porte-capteurs', '78 × 13 × 10,7 mm'],
      ['Carte', 'HW-871, 96 × 20 mm, 2 fentes de 21 × 4 mm à 65 mm'],
      ['Réglage', '11 mm de course ; viser des capteurs à 3 mm du sol'],
      ['Réglage : visserie', '2 vis M3 × 8 et 2 écrous M3, glissés dans l\'équerre'],
      ['Carte : visserie', '2 vis M3 × 10 (tête côté capteurs) et 2 écrous M3'],
      ['Châssis : visserie', '2 vis M3 × 10 et 2 écrous M3 (châssis de 3 mm)'],
      ['Perçages', '2 trous Ø 3,2 · entraxe 50 mm, à 8 mm du bord'],
      ['Matière', '≈ 9 g en PETG plein'],
      ['Impression', 'les deux pièces à plat comme dans le fichier, sans supports']
    ],
    note: 'Le porte-capteurs est dégagé au-dessus des petites DEL et résistances de la carte ; laisser la carte à peu près centrée (± 7 mm). Le robot s\'allonge de 27,7 mm : vérifier la longueur maximale du règlement.',
    docs: [['Assemblage du support', 'assemblage-support-5-capteurs.pdf']]
  },
  {
    id: 'train-avant-df9gms',
    nom: 'Train avant directeur (servomoteur DF9GMS)',
    categorie: 'Direction',
    etat: 'a-tester',
    usage: 'Guide les deux roues avant comme sur une voiture radiocommandée : platine en T, deux porte-fusées, barre d\'accouplement et deux roues libres. Se visse sous l\'avant du châssis.',
    stl: '../stl/train-avant-df9gms.stl',
    apercu: 'apercus/train-avant-df9gms.png',
    fiche: [
      ['Monté', '176 mm de large, roues droites'],
      ['Servomoteur', 'DF9GMS, SER0006 (180°)'],
      ['Roues', 'Ø 66 mm, Ø 68 avec un élastique large de 1 mm d\'épaisseur'],
      ['Braquage', '30° de chaque côté'],
      ['Servomoteur : visserie', '2 vis M2 × 10 et 2 écrous M2'],
      ['Barre', '2 vis M3 × 12, vissées directement dans les porte-fusées'],
      ['Pivots', '2 vis M3 × 25 et 2 écrous frein M3'],
      ['Axes des roues', '2 vis M4 × 25, 4 écrous et 4 rondelles M4'],
      ['Palonnier', '1 vis M2 × 6, trou à 14 à 16 mm de l\'axe'],
      ['Châssis', '4 vis M3 × 12 et 4 écrous M3 ; entraxes 32 × 12 mm ; 98 mm de large au maximum à l\'avant'],
      ['Matière', '≈ 83 g en PETG plein, moins avec un remplissage partiel'],
      ['Impression', 'plateau de 136 × 155 mm, comme dans le fichier, sans supports']
    ],
    note: 'Avant d\'imprimer, mesurer l\'entraxe des trous du servomoteur (28 mm prévus) et son corps (22,5 × 12,5 mm au maximum). Hauteur prévue sous le châssis : 45 mm ; VauMaker calcule la cale si elle est différente.',
    docs: [['Notice d\'assemblage (PDF)', 'assemblage-train-avant.pdf']]
  },
  {
    id: 'train-avant-mg946r',
    nom: 'Train avant directeur (servomoteur MG946R)',
    categorie: 'Direction',
    etat: 'a-tester',
    usage: 'Guide les deux roues avant comme sur une voiture radiocommandée : platine en T, deux porte-fusées, barre d\'accouplement et deux roues libres. Se visse sous l\'avant du châssis.',
    stl: '../stl/train-avant-mg946r.stl',
    apercu: 'apercus/train-avant-mg946r.png',
    fiche: [
      ['Monté', '176 mm de large, roues droites'],
      ['Servomoteur', 'MG946R (180°, pignons métal)'],
      ['Roues', 'Ø 66 mm, Ø 68 avec un élastique large de 1 mm d\'épaisseur'],
      ['Braquage', '30° de chaque côté'],
      ['Servomoteur : visserie', '4 vis M3 × 10 et 4 écrous M3'],
      ['Barre', '2 vis M3 × 12, vissées directement dans les porte-fusées'],
      ['Pivots', '2 vis M3 × 25 et 2 écrous frein M3'],
      ['Axes des roues', '2 vis M4 × 25, 4 écrous et 4 rondelles M4'],
      ['Palonnier', '1 vis M2 × 8, trou à 18 à 22 mm de l\'axe'],
      ['Châssis', '4 vis M3 × 12 et 4 écrous M3 ; entraxes 32 × 12 mm ; 98 mm de large au maximum à l\'avant'],
      ['Propulsion assortie', '2 servomoteurs FS5106R sous la plaque, roues Ø 70'],
      ['Matière', '≈ 85 g en PETG plein, moins avec un remplissage partiel'],
      ['Impression', 'plateau de 136 × 173 mm, comme dans le fichier, sans supports']
    ],
    note: 'Avant d\'imprimer, mesurer le servomoteur : trous à 49,5 × 10 mm, corps 41 × 20 mm, axe à 10 mm du bord. Donner au servomoteur sa propre alimentation de 5 à 6 V : il peut demander 1,2 A.',
    docs: [['Notice d\'assemblage (PDF)', 'assemblage-train-avant.pdf']]
  },
  {
    id: 'cale-dragster',
    nom: 'Cale de 7 mm pour roue folle W420 (dragster)',
    categorie: 'Cales de roue folle',
    etat: 'a-tester',
    usage: 'Se place entre le châssis et la roue folle pour que le robot soit à plat.',
    stl: '../stl/cale-w420-7mm.stl',
    apercu: 'apercus/cale-dragster.png',
    fiche: [
      ['Dimensions', '50,7 × 23,6 × 7 mm, même forme que le socle'],
      ['Roue folle', 'Cytron W420, hauteur 20 mm'],
      ['Montage prévu', 'moteurs FIT0564 sous la plaque, roues Ø 42'],
      ['Perçages', '2 trous Ø 3,5 · entraxe 40,3 mm (accepte 40 à 40,6 mm)'],
      ['Visserie', '2 vis M3 : longueur à choisir selon le socle de la roue folle (M3 × 16 pour commencer)'],
      ['Impression', 'à plat, sans supports']
    ],
    note: 'Pour une autre roue ou une autre roue folle, VauMaker calcule l\'épaisseur et crée la cale.'
  },
  {
    id: 'cale-suiveur',
    nom: 'Cale de 8,75 mm pour roue folle W420 (suiveur de ligne)',
    categorie: 'Cales de roue folle',
    etat: 'a-tester',
    usage: 'Se place entre le châssis et la roue folle pour que le robot soit à plat.',
    stl: '../stl/cale-w420-8-75mm.stl',
    apercu: 'apercus/cale-suiveur.png',
    fiche: [
      ['Dimensions', '50,7 × 23,6 × 8,75 mm, même forme que le socle'],
      ['Roue folle', 'Cytron W420, hauteur 20 mm'],
      ['Montage prévu', 'moteurs G16 sous la plaque, roues Ø 42'],
      ['Perçages', '2 trous Ø 3,5 · entraxe 40,3 mm (accepte 40 à 40,6 mm)'],
      ['Visserie', '2 vis M3 : longueur à choisir selon le socle de la roue folle (M3 × 16 pour commencer)'],
      ['Impression', 'à plat, sans supports']
    ],
    note: 'Pour une autre roue ou une autre roue folle, VauMaker calcule l\'épaisseur et crée la cale.'
  },
  {
    id: 'support-arduino-uno',
    nom: 'Support pour carte Arduino Uno',
    categorie: 'Fixation des cartes',
    etat: 'a-tester',
    usage: 'Se visse sur le châssis et porte la carte Uno, avec ou sans shield. Même disposition que le support en plastique du commerce.',
    stl: '../stl/support-arduino-uno.stl',
    apercu: 'apercus/support-arduino-uno.png',
    fiche: [
      ['Dimensions', '80,1 × 57,1 × 6 mm, dont une patte de 7,6 mm côté prise USB'],
      ['Carte', 'Arduino Uno R3, à 4 mm du châssis'],
      ['Sur le châssis', '2 vis M3 dans la patte et 2 vis M3 à tête fraisée sous la carte, à poser en premier'],
      ['Sur la carte', '4 vis M3 × 6 autotaraudeuses'],
      ['Matière', '≈ 12 g en PLA plein'],
      ['Impression', 'à plat, comme dans le fichier, sans supports']
    ],
    note: 'Les 4 trous de fixation au châssis sont relevés sur une photo : à comparer au support du commerce avant de percer.',
    docs: [['Fichier STEP (SolidWorks)', '../stl/support-arduino-uno.step']]
  },
  {
    id: 'entretoise-driver',
    nom: 'Entretoise pour driver moteur sur shield Grove',
    categorie: 'Fixation des cartes',
    etat: 'a-tester',
    usage: 'Fixe la commande de moteurs Grove I2C au-dessus du shield Grove de l\'Arduino Uno. Les cartes s\'empilent et libèrent de la place sur le châssis. Le contrôleur se monte dans les deux sens : borniers des moteurs du côté de la prise USB, ou à l\'opposé.',
    stl: '../stl/entretoise-driver-moteur-grove.stl',
    apercu: 'apercus/entretoise-driver.png',
    fiche: [
      ['Dimensions', '66,6 × 49,8 × 24,2 mm'],
      ['Cartes', 'Grove Base Shield V2 et commande de moteurs Grove I2C 108020103'],
      ['Sur le shield', '3 vis M2 × 8 autotaraudeuses et 3 rondelles M2, par-dessous'],
      ['Sur le driver', '5 vis M2 × 8 autotaraudeuses (10 trous : 5 pour chaque sens)'],
      ['Place pour les câbles', '18 mm entre le shield et le cadre'],
      ['Matière', '≈ 11 g en PETG plein'],
      ['Version', '25 décembre 2026 : trous et creux ajoutés pour monter le contrôleur dans les deux sens'],
      ['Impression', 'cadre à plat, colonnes vers le haut, comme dans le fichier, sans supports']
    ],
    note: 'Avant d\'imprimer, mesurer la hauteur d\'une fiche Grove branchée sur le shield, câble plié compris : elle doit rester sous 18 mm.',
    docs: [['Plan d\'assemblage (PDF)', 'assemblage-entretoise-driver.pdf'], ['Fichier STEP (SolidWorks)', '../stl/entretoise-driver-moteur-grove.step']]
  },
  {
    id: 'support-maker-line',
    nom: 'Support réglable pour Maker Line (Cytron)',
    categorie: 'Supports de capteurs',
    etat: 'a-tester',
    usage: 'Deux pièces : l\'équerre se visse sous ou sur l\'avant du châssis, le porte-capteur coulisse devant pour régler la hauteur. L\'équerre est la même que pour les barrettes 3 et 5 capteurs.',
    stl: '../stl/support-maker-line.stl',
    apercu: 'apercus/support-maker-line.png',
    fiche: [
      ['Équerre', '60 × 19 × 21 mm'],
      ['Porte-capteur', '58 × 17 × 10,8 mm'],
      ['Carte', 'Cytron MAKER-LINE, 64 × 28,6 mm'],
      ['Réglage', '11 mm de course ; carte à 5 à 15 mm du sol environ, la Maker Line accepte 4 à 40 mm'],
      ['Réglage : visserie', '2 vis M3 × 8 et 2 écrous M3, glissés dans l\'équerre'],
      ['Carte : visserie', '2 vis M3 × 8 (tête sous la carte) et 2 écrous M3'],
      ['Châssis : visserie', '2 vis M3 × 10 et 2 écrous M3 (châssis de 3 mm)'],
      ['Perçages', '2 trous Ø 3,2 · entraxe 50 mm, à 8 mm du bord'],
      ['Matière', '≈ 9 g en PETG plein'],
      ['Impression', 'les deux pièces à plat comme dans le fichier, sans supports']
    ],
    note: 'Cotes de la fiche du fabricant, pas encore essayé avec une vraie carte. Régler la hauteur avant l\'étalonnage : si la hauteur change, il faut étalonner de nouveau. Le robot s\'allonge de 37,6 mm.'
  },
  {
    id: 'support-capteur-grove',
    nom: 'Support pour module Grove',
    categorie: 'Supports de capteurs',
    etat: 'valide',
    usage: 'Se visse sur une maquette, debout ou couché ; le module Grove de 20 × 20 mm se glisse dans les rainures. Exemple : le capteur de passage de la barrière de parking.',
    stl: '../stl/support-capteur-grove.stl',
    apercu: 'apercus/support-capteur-grove.png',
    fiche: [
      ['Dimensions', '23,5 × 22 × 15,3 mm'],
      ['Module', 'Grove de 20 × 20 mm : détecteur de passage infrarouge, bouton, DEL…'],
      ['Emboîtement', '2 paires de rainures de 2 mm ; 20,7 mm entre les parois'],
      ['Perçages', '4 trous Ø 3 en losange · 10 mm entre deux trous opposés'],
      ['Matière', '≈ 2 g en PETG plein'],
      ['Impression', 'fond à plat, parois vers le haut, sans supports']
    ],
    note: 'Pièce dessinée par l\'enseignant et utilisée sur la maquette de la barrière de parking.'
  },
  {
    id: 'equerre-telemetre-ultrasons',
    nom: 'Équerre pour télémètre à ultrasons Grove',
    categorie: 'Supports de capteurs',
    etat: 'a-tester',
    usage: 'Tient le télémètre à ultrasons debout sur le châssis, transducteurs vers l\'avant et connecteur vers le haut, pour repérer un obstacle ou un adversaire.',
    stl: '../stl/equerre-telemetre-ultrasons.stl',
    apercu: 'apercus/equerre-telemetre-ultrasons.png',
    fiche: [
      ['Dimensions', '50 × 18 × 28 mm'],
      ['Capteur', 'Grove Ultrasonic Ranger 101020010, carte de 50 × 25 mm'],
      ['Sur la carte', '3 vis M2 × 8 et 3 écrous M2'],
      ['Sur le châssis', '2 vis M3 × 10 et 2 écrous M3 (châssis de 3 mm)'],
      ['Perçages', '2 trous Ø 3,2 · entraxe 30 mm, à 11,4 mm de l\'avant de l\'équerre'],
      ['Matière', '≈ 6 g en PETG plein'],
      ['Impression', 'semelle à plat, sans supports']
    ],
    note: 'Pas encore essayé avec une vraie carte : présenter le télémètre sur la première pièce avant d\'en imprimer d\'autres.'
  },
  {
    id: 'equerre-capteur-sharp',
    nom: 'Équerre pour capteur de distance Sharp',
    categorie: 'Supports de capteurs',
    etat: 'a-tester',
    usage: 'Tient le capteur Sharp GP2Y0A41SK0F debout sur le châssis, face vers l\'avant et prise vers le haut. Il voit de 4 à 30 cm.',
    stl: '../stl/equerre-capteur-sharp.stl',
    apercu: 'apercus/equerre-capteur-sharp.png',
    fiche: [
      ['Dimensions', '46 × 19 × 18 mm'],
      ['Capteur', 'Sharp GP2Y0A41SK0F, 2 trous à 37 mm'],
      ['Sur le capteur', '2 vis M3 et 2 écrous M3'],
      ['Sur le châssis', '2 vis M3 × 10 et 2 écrous M3 (châssis de 3 mm)'],
      ['Perçages', '2 trous Ø 3,2 · entraxe 30 mm, à 11,4 mm de l\'avant de l\'équerre'],
      ['Matière', '≈ 6 g en PETG plein'],
      ['Impression', 'semelle à plat, sans supports']
    ],
    note: 'Cotes du plan Sharp, pas encore essayé avec un vrai capteur : imprimer une seule pièce pour commencer.'
  },
  {
    id: 'equerre-microrupteur',
    nom: 'Équerre pour microrupteur (pare-chocs)',
    categorie: 'Supports de capteurs',
    etat: 'a-tester',
    usage: 'Tient un microrupteur Grove debout à l\'avant du robot. Le galet dépasse de 20 mm et détecte un choc de face.',
    stl: '../stl/equerre-microrupteur.stl',
    apercu: 'apercus/equerre-microrupteur.png',
    fiche: [
      ['Dimensions', '49 × 18 × 29 mm'],
      ['Capteur', 'Grove Micro Switch 102020143'],
      ['Sur la carte', '3 vis M2 × 8 et 3 écrous M2'],
      ['Sur le châssis', '2 vis M3 et 2 écrous M3'],
      ['Perçages', '2 trous Ø 3,2 · entraxe 29 mm'],
      ['Matière', '≈ 8 g en PETG plein'],
      ['Impression', 'semelle à plat, sans supports']
    ],
    note: 'Trous des cartes placés selon le format Grove habituel : présenter une vraie carte sur la première pièce avant d\'en imprimer d\'autres.'
  },
  {
    id: 'equerre-deux-microrupteurs',
    nom: 'Équerre pour deux microrupteurs « moustaches »',
    categorie: 'Supports de capteurs',
    etat: 'a-tester',
    usage: 'Tient deux microrupteurs Grove en miroir à l\'avant du robot : un choc à gauche, à droite ou de face se distingue dans le programme.',
    stl: '../stl/equerre-deux-microrupteurs.stl',
    apercu: 'apercus/equerre-deux-microrupteurs.png',
    fiche: [
      ['Dimensions', '96 × 18 × 32 mm'],
      ['Capteurs', '2 × Grove Micro Switch 102020143'],
      ['Galets', 'à 54 mm l\'un de l\'autre'],
      ['Sur les cartes', '6 vis M2 × 8 et 6 écrous M2'],
      ['Sur le châssis', '4 vis M3 et 4 écrous M3'],
      ['Perçages', '4 trous Ø 3,2 · entraxes 24, 20 et 24 mm'],
      ['Matière', '≈ 16 g en PETG plein'],
      ['Impression', 'semelle à plat, sans supports']
    ],
    note: 'Imprimer d\'abord l\'équerre simple : les trous des cartes sont placés de la même façon.'
  },
  {
    id: 'plaque-isolante',
    nom: 'Plaque isolante shield de puissance / shield Grove',
    categorie: 'Fixation des cartes',
    etat: 'a-tester',
    usage: 'Se glisse entre le shield de puissance Cytron SHIELD-MDD10 et le shield Grove : les soudures du dessus ne touchent ni les borniers ni les condensateurs.',
    stl: '../../vaublocks/pieces/plaque-isolante-mdd10-grove.stl',
    apercu: 'apercus/plaque-isolante.png',
    fiche: [
      ['Dimensions', '67 × 56,1 × 3,2 mm (plaque de 1,2 mm)'],
      ['Cartes', 'Cytron SHIELD-MDD10 et Grove Base Shield V2'],
      ['Maintien', 'les broches du shield Grove traversent les deux fentes'],
      ['Matière', '≈ 6 g en PETG plein'],
      ['Impression', 'plaque à plat, cadres vers le haut, sans supports']
    ],
    note: 'Cotes lues sur une photo. Avant de brancher la batterie : rien ne doit appuyer sur la plaque, et les broches du shield Grove doivent entrer d\'au moins 4 mm.',
    docs: [['Gabarit à découper (PDF)', '../../vaublocks/pieces/gabarit-plaque-isolante.pdf']]
  },
  {
    id: 'support-maker-drive',
    nom: 'Cadre à 4 entretoises pour Maker Drive (Cytron)',
    categorie: 'Fixation des cartes',
    etat: 'a-tester',
    usage: 'Tient la Maker Drive sur le châssis, à 8 mm de hauteur. Les 4 entretoises sont reliées : une seule pièce à tenir pendant le vissage. Le dessous de la carte reste ouvert.',
    stl: '../stl/support-maker-drive.stl',
    apercu: 'apercus/support-maker-drive.png',
    fiche: [
      ['Dimensions', '37,5 × 45,1 × 8 mm'],
      ['Carte', 'Cytron MAKER-DRIVE, 35,56 × 43,18 mm'],
      ['Visserie', '4 vis M3 × 16 et 4 écrous M3 (châssis de 3 mm), tête côté carte'],
      ['Perçages', '4 trous Ø 3,2 · entraxes 30,5 × 38,1 mm'],
      ['Sans imprimante', '4 entretoises M3 de 8 à 10 mm, mêmes perçages'],
      ['Matière', '≈ 3 g en PETG plein'],
      ['Impression', 'cadre à plat, entretoises vers le haut, sans supports']
    ],
    note: 'Cotes de la fiche du fabricant, pas encore essayé avec une vraie carte. Les vis passent au plus juste dans la carte (trous de 3 mm) : visser sans forcer.'
  }
];
