/* Derniers ajouts du site, du plus récent au plus ancien.
   Pour ajouter une nouveauté : copier une ligne en tête de la liste.
   date : AAAA-MM-JJ · rubrique : un des noms de RUBRIQUES · lien : chemin depuis la racine du site. */
const RUBRIQUES={
  'Systèmes intelligents':'teal','Mes séquences en cours':'sand','Tutoriels':'teal',
  'VAUBLOCKS':'blue','VauMaker':'blue','VauPilot':'blue',
  'Robotique et projets':'sand','Modèles 3D':'sand'
};
const NOUVEAUTES=[
  {date:'2027-01-01',rubrique:'Systèmes intelligents',titre:'Barrière de parking : entraîne l’IA',texte:'Deux nouvelles missions : tu apprends à une intelligence artificielle à reconnaître les plaques, tu choisis les voitures autorisées, puis tu testes la sécurité.',lien:'systemes-intelligents/maquettes/barriere/'},
  {date:'2027-01-01',rubrique:'VauMaker',titre:'Capteurs de ligne, cartes micro:bit et saisie sur le plan',texte:'De nouveaux composants dans la bibliothèque et des pièces à imprimer proposées avec ton robot.',lien:'maquette-designer/'},
  {date:'2027-01-01',rubrique:'Modèles 3D',titre:'Support pour module Grove',texte:'Un support à imprimer pour fixer un module Grove à plat ou debout sur ta maquette.',lien:'maquette-designer/modeles/'},
  {date:'2026-12-31',rubrique:'Systèmes intelligents',titre:'Nouvelle rubrique « Maquettes »',texte:'Programme une barrière de parking en 9 missions progressives, avec VAUBLOCKS dans la page et un essai possible sans la carte.',lien:'systemes-intelligents/maquettes/'},
  {date:'2026-12-31',rubrique:'Robotique et projets',titre:'Station animaux : panneau lumineux',texte:'Nouvelle mission avec le ruban de 30 DEL et les boîtiers à fabriquer pour la station.',lien:'robotique-projets/station-animaux/'},
  {date:'2026-12-29',rubrique:'Tutoriels',titre:'Fabriquer une roue de dragster',texte:'Un guide illustré, étape par étape, pour fabriquer ta roue.',lien:'tutoriels/fabrication-prototypage/roue-dragster/'},
  {date:'2026-12-29',rubrique:'Robotique et projets',titre:'Ateliers Station animaux et Point d’eau',texte:'Deux ateliers micro:bit par missions : une caméra qui reconnaît les animaux et un abreuvoir qui se remplit tout seul.',lien:'robotique-projets/'},
  {date:'2026-12-28',rubrique:'VAUBLOCKS',titre:'La micro:bit et ses cartes d’extension',texte:'Programme aussi la micro:bit avec des blocs, avec ses cartes d’extension.',lien:'vaublocks/'},
  {date:'2026-12-28',rubrique:'Tutoriels',titre:'Faire communiquer deux micro:bit par radio',texte:'Un tutoriel PDF et son programme VAUBLOCKS.',lien:'tutoriels/programmation/radio-deux-microbit.pdf'},
  {date:'2026-12-27',rubrique:'VAUBLOCKS',titre:'Émetteur et récepteur infrarouges Grove',texte:'De nouveaux blocs pour envoyer et recevoir un signal infrarouge.',lien:'vaublocks/'},
  {date:'2026-12-25',rubrique:'VauPilot',titre:'VauPilot, l’appli pour piloter ta carte',texte:'Commande ta carte Arduino, ton robot ou ta serre depuis un téléphone, en Bluetooth.',lien:'appli-bluetooth/'},
  {date:'2026-12-18',rubrique:'Systèmes intelligents',titre:'Comment fonctionne un alternateur ?',texte:'Une animation interactive sur la page Actionneurs.',lien:'systemes-intelligents/actionneurs/alternateur.html'},
  {date:'2026-12-18',rubrique:'Tutoriels',titre:'Suiveur de ligne PID',texte:'Le tutoriel mis à jour et un diaporama pour comprendre la régulation.',lien:'tutoriels/'}
];
