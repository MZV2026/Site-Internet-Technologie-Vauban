// VAUBAN · Modèles 3D à imprimer — liste des modèles.
// Pour ajouter un modèle : déposer le .stl dans maquette-designer/stl/, une image dans apercus/, puis copier un bloc ci-dessous.
// etat : 'a-tester' (jamais imprimé) ou 'valide' (imprimé et monté avec succès). categorie : un filtre apparaît dès la deuxième catégorie.
window.MODELES = [
  {
    id: 'support-fit0564',
    nom: 'Support moteur FIT0564 / Cytron 570 tr/min',
    categorie: 'Supports moteur',
    etat: 'a-tester',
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
    etat: 'a-tester',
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
    note: 'Avant d\'imprimer, mesurer le moteur : réducteur Ø 15,5 mm, corps 12 mm entre méplats.',
    docs: [['Gabarit de perçage (PDF)', 'gabarits-percage-supports.pdf']]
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
      ['Dimensions', '50 × 24 × 7 mm'],
      ['Roue folle', 'Cytron W420, hauteur 20 mm'],
      ['Montage prévu', 'moteurs FIT0564 sous la plaque, roues Ø 42'],
      ['Perçages', '2 trous Ø 3,2 · entraxe 40 mm'],
      ['Visserie', '2 vis M3 : longueur à choisir selon le socle de la roue folle (M3 × 16 pour commencer)'],
      ['Impression', 'à plat, sans supports']
    ],
    note: 'Pour une autre roue ou une autre roue folle, Maquette Designer calcule l\'épaisseur et crée la cale.'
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
      ['Dimensions', '50 × 24 × 8,75 mm'],
      ['Roue folle', 'Cytron W420, hauteur 20 mm'],
      ['Montage prévu', 'moteurs G16 sous la plaque, roues Ø 42'],
      ['Perçages', '2 trous Ø 3,2 · entraxe 40 mm'],
      ['Visserie', '2 vis M3 : longueur à choisir selon le socle de la roue folle (M3 × 16 pour commencer)'],
      ['Impression', 'à plat, sans supports']
    ],
    note: 'Pour une autre roue ou une autre roue folle, Maquette Designer calcule l\'épaisseur et crée la cale.'
  }
];
