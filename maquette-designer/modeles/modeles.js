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
  }
];
