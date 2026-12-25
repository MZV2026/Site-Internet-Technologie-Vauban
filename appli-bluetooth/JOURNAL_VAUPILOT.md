# Journal de bord — VauPilot

**Application :** https://mzv2026.github.io/Site-Internet-Technologie-Vauban/appli-bluetooth/  
**Dépôt :** MZV2026/Site-Internet-Technologie-Vauban (dossier `appli-bluetooth/`, branche `main`)  
**Journal du site :** [`JOURNAL_PROJET.md`](../JOURNAL_PROJET.md) · **VAUBLOCKS :** [`JOURNAL_VAUBLOCKS.md`](../vaublocks/JOURNAL_VAUBLOCKS.md)

VauPilot (« Connecte. Mesure. Pilote. ») est une page du site, installable sur un téléphone Android, qui commande une carte Arduino Uno par un module Bluetooth HC-05. L'élève compose son écran et remplit une table d'équivalence : une ligne par élément, reliée à un module et à un port. Pas de compte, pas de magasin d'applications.

## Tâches restantes (mise à jour : 25 décembre 2026)

1. **Prochaine étape, le 26 décembre : lien VAUBLOCKS ↔ VauPilot** : module Bluetooth sur la prise UART du schéma, blocs « bouton de l'appli appuyé », « valeur du curseur », « envoyer … à la jauge », « l'appli est connectée ». Exemple : la serre arrose seule, le téléphone surveille, règle le seuil et prend la main. Rappel à prévoir avant chaque téléversement : débrancher le module.
2. **Table remplie à partir d'un montage VAUBLOCKS.**
3. Déplacement des modules au doigt : geste refait le 25 décembre au soir, à confirmer sur téléphone.
4. Autres contrôleurs de moteurs (Maker Drive, MDD10).
5. iPhone : souhaité par l'enseignant, impossible avec un HC-05. Il faudrait un module BLE (HM-10) et le navigateur Bluefy.

## À savoir

- **Branchement** : prise UART du shield (choix de l'enseignant ; D2 et D3 restent libres). Jaune (RX) ← TXD ; blanc (TX) → RXD par un pont diviseur 1 kΩ / 2 kΩ ; interrupteur du shield sur 5 V. D0 et D1 servent aussi à l'USB : **débrancher le module pendant l'envoi d'un programme**.
- **Téléphone** : Chrome 138 ou plus récent (Web Serial par Bluetooth), HC-05 associé dans les réglages (code 1234). Un seul appareil connecté à la fois. Sur PC, Windows crée parfois deux ports pour le HC-05, un seul répond.
- **Programme de la carte** : `programme/vauban_bluetooth.ino` (version 3), installé depuis la page. Après un changement : `bash programme/compiler.sh`. Dialogue décrit en tête du fichier (9600 bauds, chiffres de contrôle, état complet à chaque ligne).
- **Sécurités** : sorties éteintes après 1,5 s sans message, moteurs freinés après 0,7 s ; chien de garde ; la carte répond même si les fils I²C sont bloqués.
- **Mise à jour de la page** : augmenter ensemble `CACHE` dans `sw.js` et les `?v=` dans `index.html` et `sw.js`, sinon le téléphone mélange deux versions.
- **Sens des moteurs** : A = roue gauche, B = roue droite, comme dans VAUBLOCKS. Les moteurs sont montés en miroir : si une roue tourne à l'envers, inverser les deux fils de ce moteur (fait par l'enseignant), réglage « Sens » laissé sur « Normal ».
- **Plusieurs doigts** : Chrome ne crée pas de clic pour un deuxième doigt ; `appli.js` le fait lui-même.
- **Fond personnel** : l'image reste sur l'appareil, mais elle est contenue dans le fichier du projet.

# Journal — du plus récent au plus ancien

## 25 décembre 2026 — Création (Claude, demande de l'enseignant)

**Validé par l'enseignant sur la vraie carte, avec son téléphone Android** : connexion au HC-05 par la prise UART, DEL, luminosité, modules essayés dans l'appli ; servomoteur piloté par crans (le glissement continu le faisait trembler) ; **robot au joystick** avec le contrôleur Grove I²C ; **arrêt de sécurité** : module débranché en marche, roues arrêtées environ une seconde après ; reconnexion.

**Vérifié seulement en simulation** : fils I²C bloqués, deuxième doigt sur les boutons pendant le pilotage (Uno simulée avec simavr, faux HC-05 dans le navigateur).

- **Trois modes** : Pilotage, Édition, Mise en route.
- **Éléments** : bouton, interrupteur, curseur, joystick, voyant, jauge (4 styles), valeur, courbe. **Modules** : 8 actionneurs, 13 capteurs. Ports en conflit signalés, rien n'est alors envoyé pour ces lignes.
- **Icônes animées** (`icones.js`) qui suivent l'ordre envoyé ou la mesure reçue ; 10 couleurs de fond et image personnelle.
- **Demandes de l'enseignant** : trois modules par rangée sur téléphone ; barre des fichiers en haut, sur une ligne basse ; état de connexion dans l'en-tête ; crans de 15° pour les servomoteurs (réglables) ; modules à glisser pour les ranger.
- **Nom et logo choisis par l'enseignant** : VauPilot, téléphone couché, icônes connexion, mesure, pilotage. Tuile sur la page d'accueil.
