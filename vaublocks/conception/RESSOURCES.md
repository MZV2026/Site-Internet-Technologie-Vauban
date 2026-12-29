# Ressources de référence — modules Grove (VAUBLOCKS)

Sources à consulter pour dessiner les modules à l'échelle et vérifier leurs caractéristiques.

## Règle de recherche des dimensions (décision de l'enseignant, 10 décembre 2026)

1. **D'abord Gotronic** : chaque fiche produit indique les dimensions du module (ligne « Dimensions »).
2. **Sinon le wiki Seeed Studio** (système Grove) : formats normalisés et brochage des connecteurs.
3. En cas de doute, mesurer le module réel ou travailler sur une photo de dessus avec règle.

Toute dimension reprise dans `vaublocks/index.html` indique sa source dans le journal (`JOURNAL_PROJET.md`).

## Lire les dimensions Gotronic (vérifié le 10 décembre 2026)

L'ordre des trois cotes **n'est pas le même sur toutes les fiches** :

| Module | Fiche Gotronic | Lecture retenue (vue de dessus, hauteur) | Contrôle |
|---|---|---|---|
| Joystick 101020028 | 40 x 33 x 20 mm | 40 × 20 mm, hauteur 33 mm | photo Seeed avec règle |
| Relais 103020005 | 42 x 24 x 20 mm | 42 × 20 mm (carte 1×2 de 40 mm + bornier qui dépasse), hauteur 24 mm | **confirmé par l'enseignant** (24 = hauteur) |
| Température 101020015 | 20 x 20 x 13 mm | 20 × 20 mm, hauteur 13 mm | format 1×1 |
| Ultrasons 101020010 | 43 x 25 x 15 mm | 43 × 21 mm + connecteur, hauteur 15 mm | photo fabricant |
| Buzzer 107020000 | 20 x 20 mm | 20 × 20 mm | format 1×1 |

**Règle de lecture** : les deux cotes qui correspondent à un format Grove (20, 40, 60 mm, parfois + 2 mm de connecteur) donnent la vue de dessus ; la cote restante est la hauteur. En cas de doute, contrôler sur une photo de dessus avec règle.

## Distributeur : Gotronic

- Catalogue des modules Grove : https://www.gotronic.fr/cat-modules-grove-1361.htm
- Télémètre à ultrasons 101020010 : https://www.gotronic.fr/art-telemetre-a-ultrasons-grove-101020010-18976.htm
- Capteur de température 101020015 : https://www.gotronic.fr/art-capteur-de-temperature-grove-101020015-18965.htm
- Joystick 101020028 (fiche produit, code 31297) : https://www.gotronic.fr/download-product-page/19059 — dimensions « 40 x 33 x 20 mm » à lire 40 × 20 mm de carte (format 1×2) et 33 mm de hauteur (précision de l'enseignant) ; sortie 200 à 700, 1023 bouton appuyé.
- Relais 103020005 (fiche produit, code 31371) : https://gotronic.fr/download-product-page/19046 — dimensions 42 × 24 × 20 mm ; contact normalement ouvert, 10 A / 30 Vcc ; voyant allumé quand la sortie est à HIGH.
- Buzzer 107020000 : https://www.gotronic.fr/art-module-buzzer-grove-107020000-19009.htm — dimensions 20 × 20 mm ; commandé par une sortie numérique (modèle actif selon l'enseignant).
- Servomoteur 180° DFRobot DF9GMS (SER0006) : https://www.gotronic.fr/art-servomoteur-180-df9gms-19377.htm — dimensions 22 × 12,5 × 29,5 mm ; course 2 × 90° ; connecteur JR (adaptateur Grove).
- Servomoteur à rotation continue Feetech FS90R : https://www.gotronic.fr/art-servomoteur-fs90r-25838.htm — dimensions 23 × 12 × 28 mm ; 4,8 à 6 V ; adaptateur Grove nécessaire (précision de l'enseignant).
- Commande I2C de 2 moteurs CC 108020103 (TB6612FNG) : https://www.gotronic.fr/art-commande-i2c-de-2-moteurs-cc-grove-108020103-29016.htm — 60 × 40 × 13 mm ; adresse I2C 0x14 ; moteurs 2,5 à 12 V sur bornier ; 1,2 A par voie ; bibliothèque Seeed Grove_Motor_Driver_TB6612FNG (wiki : https://wiki.seeedstudio.com/Grove-I2C_Motor_Driver-TB6612FNG/).
- Pompe miniature submersible PM3V : https://www.gotronic.fr/art-pompe-miniature-submersible-pm3v-32875.htm — fiche : 38,5 × 23,9 × 42,6 mm ; 3 V ; 100 mA maxi ; ne doit jamais tourner à sec. **Dessin d'après le plan coté fourni par l'enseignant** : Ø 27 × 58,1 mm (tête 27,3 mm), entrée et sortie Ø 4,3 mm.
- Coupleur 2 piles AA (pour la pompe, 3 V) : **plan coté fourni par l'enseignant** : 53 × 38 × 13 mm, piles côte à côte, 2 trous de fixation au centre.
- Afficheur 4 digits 104030003 (TM1637) : https://www.gotronic.fr/art-afficheur-4-digits-grove-104030003-19020.htm — 42 × 24 × 14 mm (longueur × largeur × hauteur, **confirmé par l'enseignant sur la fiche Gotronic**) ; CLK = fil jaune, DIO = fil blanc ; bibliothèque Seeed « Grove 4-Digit Display » (TM1637.h).
- Grove Base Shield V2 : https://www.gotronic.fr/art-module-grove-base-shield-sld12148p-19068.htm
- Arduino Nano A000005 : https://www.gotronic.fr/art-arduino-nano-a000005-12422.htm — 45 × 18 × 18 mm ; ATmega328 16 MHz ; prise mini-USB ; 14 E/S dont 6 PWM, 8 entrées analogiques. **Retirée de VAUBLOCKS le 27 décembre** (l'enseignant n'en a pas).
- **Seeeduino Nano** (carte de l'enseignant, photo du 27 décembre) : mêmes broches que l'Arduino Nano, ATmega328P, prise USB-C, prise Grove I2C sur la carte (de haut en bas : SCL, SDA, 5V, GND).
- Grove Shield pour Arduino Nano 103100124 (v1.3) : https://www.gotronic.fr/art-shield-grove-nano-103100124-30913.htm — 45 × 41 × 11 mm ; 8 connecteurs : 3 analogiques, 3 numériques, 1 I2C, 1 UART ; sélecteur 3,3 V / 5 V (5 V pour la Nano classique). Brochage (wiki Seeed, https://wiki.seeedstudio.com/Grove_Shield_for_Arduino_Nano/) : A0, A2, A6 (A6/A7 = entrées analogiques seulement sur la Nano), D2, D4, D6. **Position des connecteurs relevée sur la photo du fabricant** : D2, D4, D6, UART sur le bord du haut ; A0, A2, A6, I2C sur le bord du bas ; prise USB de la Nano à gauche.
- Lecteur RFID Grove 125 kHz 113020002 : https://www.gotronic.fr/art-lecteur-rfid-grove-125-khz-113020002-19038.htm — carte 40 × 20 × 15 mm, antenne 43 × 33 × 3 mm ; UART TTL 9600 bauds ou Wiegand 26 bits (cavalier) ; 5 V ; badges 125 kHz, 7 cm maxi. Dessiné sur un connecteur numérique (liaison série logicielle sur Dn / Dn+1, comme l'exemple Seeed). Trame UART : 0x02, 10 caractères hexadécimaux (2 de version + 8 du numéro), 2 de contrôle, 0x03 ; le numéro imprimé sur les badges EM4100 correspond aux 8 derniers caractères en décimal (format « 0012345678 », ou « 188,57934 » = 2 nombres de 8 et 16 bits) — **déduit, à vérifier avec un vrai badge**.
- Moteurs sur le contrôleur I2C (l'enseignant utilise plusieurs modèles) :
  - moteur « TT » jaune à réducteur : cotes usuelles 70 × 22,5 × 18,8 mm, axe double 37,5 mm (non documenté par Gotronic) ;
  - motoréducteur FIT0564 : https://www.gotronic.fr/art-motoreducteur-fit0564-36483.htm — 49 × 12 × 15,5 mm, axe Ø 3 mm à méplat, 10 mm ; 6 V, 570 tr/min à vide ; pignons métalliques ; deux broches à souder. Répartition moteur / réducteur du dessin **déduite** ;
  - motoréducteur WT751 : https://www.gotronic.fr/art-motoreducteur-wt751-17751.htm — Ø 25 × 54 mm, axe Ø 4 mm à méplat, 10 mm ; 6 V, 75:1, environ 133 tr/min ; fixation par 2 vis M3 côté axe (entraxe 17 mm). Répartition moteur / réducteur du dessin **déduite**.
- Alimentation du contrôleur de moteurs : **batterie LiPo 2S 7,4 V 1000 mAh 25C, réf. VPLP009F** (référence donnée par l'enseignant) : https://breizh-modelisme.com/products/batterie-lipo-2s-7-4v-1000mah-25c-jst-vplp009f — 67,5 × 34,6 × 12,7 mm, 53 g, prise principale JST-RCY (BEC), équilibrage XH ; branchée sur le bornier Power In.
- Bornier Power In du contrôleur : **tourné de 90° vers le bord de la carte** (précision de l'enseignant), VM à gauche, GND à droite.
- micro:bit V2 + **BitMaker V2** (TinkerGen, Seeed 114992653) : https://www.gotronic.fr/art-module-bitmaker-v2-34970.htm — 70 × 57 × 12 mm ; 6 connecteurs Grove : P0/P1, P1/P2, P2/P12, P8/P14, P15/P16 et I2C ; P0, P1, P2, 3V3, GND sur plots banane / crocodile ; 4 DEL RVB adressables ; micro-USB pour l'alimentation et la charge d'une LiPo (connecteur JST) ; sélecteur 3,3 V / 5 V ; écran de DEL du micro:bit tourné vers les connecteurs Grove. Programmation : MakeCode (environnement à adapter plus tard).

## Fabricant : Seeed Studio

- Système Grove (formats, connecteurs) : https://wiki.seeedstudio.com/Grove_System/
  - formats : 1×1 = 20 × 20 mm, 1×2 = 20 × 40 mm, 1×3 = 20 × 60 mm, 2×2 = 40 × 40 mm, 2×3 = 40 × 60 mm ;
  - connecteur 4 broches : jaune = broche 1, blanc = broche 2, rouge = VCC, noir = GND ;
  - numérique Dn / Dn+1, analogique An / An+1, UART RX / TX, I²C SCL / SDA.
- Wiki du joystick : https://wiki.seeedstudio.com/Grove-Thumb_Joystick/

## Maquette Designer : composants hors Grove (dimensions vue de dessus)

- Arduino Uno R3 : 68,6 × 53,3 mm, 4 trous Ø 3,2 mm (cotes standard de la carte).
- Motoréducteur TT 1:48 : corps 70 × 22 × 18 mm (fiches Adafruit et SunFounder).
- Roue Ø 65 mm pour moteur TT : largeur ≈ 26 mm, **à mesurer**.
- Roue folle à bille Ø 25 mm (RobotShop CW-25) : **à mesurer**.
- Coupleur 4 piles AA 2 × 2 (Pololu 1154) : 57 × 32 × 30 mm ; coupleur 4 AA à plat ≈ 62 × 58 × 15 mm, **à mesurer**.

## Cartes micro:bit et suiveurs de ligne (28 et 29 décembre 2026)

- REKA:BIT : https://www.gotronic.fr/art-module-reka-bit-37240.htm ; brochage https://static.cytron.io/image/catalog/products/REKABIT/REKABIT-pinout-lres.png ; code officiel https://github.com/CytronTechnologies/pxt-rekabit. Carte 103,8 × 71,8 mm.
- SUMO:BIT : https://www.cytron.io/p-sumo-bit ; fiche technique https://cdn.robotshop.com/media/C/Cyt/RB-Cyt-429/pdf/sumobit-expansion-board-for-microbit-datasheet.pdf ; code officiel https://github.com/CytronTechnologies/pxt-sumobit. Carte 125 × 80 mm, 4 trous Ø 3,2 mm.
- Grove Line Finder (5 V) : https://wiki.seeedstudio.com/Grove-Line_Finder/
- Grove Infrared Reflective Sensor (3,3 à 5 V, 4 à 15 mm du sol, vis de réglage) : https://wiki.seeedstudio.com/Grove-Infrared_Reflective_Sensor/
