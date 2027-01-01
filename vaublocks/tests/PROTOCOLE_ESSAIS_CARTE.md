# VAUBLOCKS — Protocole d'essais sur la carte Arduino Uno

*Tâche restante n° 3 du journal VAUBLOCKS. Mise à jour : 24 décembre 2026.*

But : vérifier, sur le vrai matériel, que les programmes construits avec les blocs VAUBLOCKS se compilent, se téléversent et font ce qu'on attend, module par module. Chaque essai donne aussi des **mesures** qui servent à régler VAUBLOCKS (plages des capteurs, sens des axes, points d'arrêt).

Pour chaque essai : construire le montage dans VAUBLOCKS (mode 🔧 Libre ou 🧩 Maquettes), assembler les blocs indiqués (le code se met à jour tout seul dans le panneau 3), puis **⬆ Téléverser sur la carte** (serveur de compilation lancé sur le poste) ou, à défaut, **Télécharger .ino** et téléverser avec l'IDE Arduino. Noter le résultat dans les cases.

---

## 0. Préparation (une seule fois)

- [ ] IDE Arduino 2.x installé sur le poste ; carte **Arduino Uno** choisie (*Outils › Type de carte*), port COM repéré (*Outils › Port*).
- [ ] Grove Base Shield V2.1 enfiché sur l'Uno, **sélecteur d'alimentation sur 5 V**.
- [ ] Moniteur série de l'IDE réglé sur **9600 bauds** (essais 2 et suivants).
- [ ] Bibliothèques (*Outils › Gérer les bibliothèques*), seulement pour les essais concernés : **Grove Ultrasonic Ranger** (essai 9), **Grove 4-Digit Display** (essai 10), **Grove Motor Driver TB6612FNG** (essai 12).

Si le téléversement échoue tout de suite : vérifier le câble USB (câble de données, pas seulement de charge), le port COM et le pilote (clones à puce CH340).

---

## Essai 1 — Chaîne complète : la DEL clignote

**Montage** : DEL sur **D4**.
**Blocs** : `Répéter indéfiniment` → `allumer DEL` · `attendre 500 ms` · `éteindre DEL` · `attendre 500 ms`.
**Attendu** : la DEL clignote une fois par seconde.

- [ ] Code généré sans « ATTENTION » en tête
- [ ] Compilation sans erreur dans l'IDE
- [ ] Téléversement réussi
- [ ] La DEL clignote au bon rythme

Remarques : ……………………………………………………

---

## Essai 2 — Lire un capteur : luminosité au moniteur série

**Montage** : capteur de luminosité sur **A0**.
**Blocs** : `Répéter indéfiniment` → `afficher sur le moniteur série [Luminosité :] (luminosité de Capteur de luminosité)` · `attendre 200 ms` (bloc « afficher sur le moniteur série » dans la catégorie **Contrôle**).
**Attendu** : une valeur entre 0 et 1023 s'affiche 5 fois par seconde dans le moniteur de VAUBLOCKS (sous « Téléverser », il s'ouvre tout seul ; vue 📈 Courbe pour la tracer).

| Situation | Valeur lue |
|---|---|
| Lumière de la salle | 350 (19 déc.) |
| Main posée au-dessus du capteur | 8 |
| Lampe de téléphone sur le capteur | 755 |

- [x] Les valeurs changent dans le bon sens (plus de lumière = nombre plus grand)

---

## Essai 3 — Capteur + actionneur : allumer quand il fait sombre

**Montage** : luminosité sur **A0**, DEL sur **D4**.
**Blocs** : `Répéter indéfiniment` → `si (luminosité de …) < [seuil] alors allumer DEL sinon éteindre DEL`. Seuil = milieu entre « salle » et « main » de l'essai 2.
**Attendu** : la DEL s'allume quand on cache le capteur, s'éteint sinon.

- [ ] Conforme   Seuil choisi : ……

---

## Essai 4 — Joystick (deux broches) : centre, extrêmes et sens des axes

*Indispensable pour la manette de Mission Labyrinthe et le pupitre du mode Scène.*

**Montage** : joystick sur **A0** (il utilise A0 pour X et A1 pour Y).
**Blocs** : `Répéter indéfiniment` → `afficher … [X :] (position X de Joystick)` · `afficher … [Y :] (position Y de Joystick)` · `attendre 300 ms`.

| Position | X | Y |
|---|---|---|
| Au repos (centre) | 508 | 513 |
| Poussé à fond à droite | 777 | 513 |
| Poussé à fond à gauche | 245 | 513 |
| Poussé à fond vers le haut | 508 | 770 |
| Poussé à fond vers le bas | 508 | 251 |
| Enfoncé (clic) | | |

- [x] X augmente vers la droite : oui   - [x] Y augmente vers le haut : oui (manette, 23 décembre)
- [ ] Le clic donne-t-il 1023 sur X ? ……

---

## Essai 5 — Connecteur A3 et alimentation des connecteurs

**Montage** : capteur de luminosité sur **A3** (ce connecteur porte A3 et A4).
**Blocs** : comme l'essai 2.

- [ ] La valeur varie comme sur A0
- [ ] (Multimètre, facultatif) tension entre GND et VCC d'un connecteur Grove : …… V (attendu ≈ 5 V)

---

## Essai 6 — Entrées tout-ou-rien : bouton, détecteur de présence

**Montage** : bouton sur **D2**, détecteur PIR sur **D3**, DEL sur **D4**, buzzer sur **D5**.
**Blocs** : `si (Bouton est appuyé) alors allumer DEL sinon éteindre DEL` ; `si (PIR détecte un mouvement) alors faire sonner Buzzer sinon arrêter le son`.

- [ ] Bouton → DEL   - [ ] PIR → buzzer (durée de détection après le dernier mouvement : …… s)

---

## Essai 7 — Servomoteurs

**Montage** : servomoteur 180° (DF9GMS) sur **D5** ; puis servomoteur à rotation continue (FS90R) sur **D6** (adaptateur JR ↔ Grove).
**Blocs** : 180° : `orienter à 0°` · `attendre 1000` · `orienter à 90°` · `attendre 1000` · `orienter à 180°` · `attendre 1000`. Rotation continue : `faire tourner sens horaire à 50 %` · `attendre 2000` · `arrêter` · `attendre 2000`.

- [ ] 180° : les trois positions sont atteintes, sans grognement en butée
- [ ] Rotation continue : le sens « horaire » est-il bien horaire ? ……
- [ ] À l'arrêt, le servomoteur reste-t-il immobile (pas de lente rotation) ? ……

---

## Essai 8 — Température

**Montage** : capteur de température sur **A1**.
**Blocs** : `afficher … [T :] (température en °C de …)` · `attendre 1000`.

- [ ] Valeur affichée : …… °C ; thermomètre de la salle : …… °C (écart attendu < 2 °C)

---

## Essai 9 — Télémètre à ultrasons (bibliothèque)

**Montage** : télémètre sur **D7**.
**Blocs** : `afficher … [Distance :] (distance en cm mesurée par …)` · `attendre 300`.

| Distance réelle (règle) | 10 cm | 30 cm | 100 cm |
|---|---|---|---|
| Valeur lue | | | |

---

## Essai 10 — Afficheur 4 digits (bibliothèque)

**Montage** : afficheur sur **D2**.
**Blocs** : `afficher sur Afficheur le nombre (chronomètre)` · `attendre 200` ; puis essayer « à gauche / à droite » et « deux nombres ».

- [ ] Nombres lisibles, pas de chiffre fantôme   - [ ] Luminosité faible / forte : visible

---

## Essai 11 — Lecteur RFID 125 kHz et badges

**Montage** : lecteur RFID sur **D2**.
**Blocs** : `afficher sur le moniteur série le numéro du badge lu par …`.

| Badge | Numéro imprimé sur le badge | Numéro affiché |
|---|---|---|
| 1 | | |
| 2 | | |

- [ ] Les numéros affichés correspondent aux numéros imprimés (sinon, recopier les deux)

---

## Essai 12 — Contrôleur de moteurs I²C et LiPo 2S

⚠ **Robot sur cales, roues en l'air.** Brancher la LiPo en dernier, la débrancher en premier. Ne jamais laisser la LiPo branchée sans surveillance.

**Montage** : ensemble « Contrôleur + 2 moteurs » sur **I2C**, LiPo 2S sur le bornier Power In.
**Blocs** : `faire tourner le moteur A en avant à 50 %` · `attendre 2000` · `freiner` · `attendre 1000` · même chose pour le moteur B, puis « les deux moteurs » à 100 %.

- [ ] Ordre des fils du bornier VM / GND conforme au dessin ? ……
- [ ] « En avant » : sens réel du moteur A …… et du moteur B ……
- [ ] « Freiner » arrête net, « arrêter » laisse en roue libre

---

## Essai 13 — Suiveurs de ligne et train avant (robot)

- [x] **Barrette 3 capteurs** — **validée le 23/12** (blocs position, nombre et capteur) : ordre des capteurs (n° 1 à gauche ?) …… ; valeur sur le noir : …… (1 attendu)
- [x] **Barrette 5 capteurs HW-871** — **validée le 23/12** (position de -80 à 80, 100 / -100 ligne perdue) : ordre des capteurs …… ; valeur sur le noir : ……
- [ ] **Train avant directeur** : « tourner les roues de +20° » braque à droite ou à gauche ? ……

---

## Essai 14 — Mode Scène « avec la carte » (programme pont)

1. Rien à préparer dans l'IDE Arduino : le programme pont s'installe depuis la page (étape 3).
2. VAUBLOCKS dans **Chrome ou Edge** › 🎭 Scène › 🔌 Avec la carte : **Maquette** › *Manette joystick* ; brancher joystick et bouton comme sur la vraie manette.
3. **🔌 Connecter la carte** sous la scène, choisir le port ; si la carte contient un autre programme, **⬆ Installer le programme pont**.

- [x] (23 décembre) « Carte connectée » s'affiche et les valeurs du joystick bougent au pupitre
- [x] (23 décembre) Un script « si position X de Joystick > 600 alors ajouter 5 à x » déplace le lutin dans le bon sens
- [x] (23 décembre) Le bouton de la manette est vu (« Bouton est appuyé »)
- [ ] ⏹ Stop éteint une DEL allumée par la scène

---

## Essais 15 à 23 — Modules ajoutés le 21 décembre 2026

Pour chacun : ajouter le module en mode Libre, le brancher, écrire le petit programme, téléverser, regarder le moniteur (bloc « afficher sur le moniteur série ») si besoin.

| Essai | Module (port conseillé) | Programme | À vérifier / à relever |
|---|---|---|---|
| 15 | Microrupteur (D2) + DEL (D4) — **validé le 21/12** | si « est enfoncé » alors allumer la DEL sinon l'éteindre | la DEL s'allume bien quand le levier est **enfoncé** (sinon : sortie inversée, me le dire) |
| 16 | Interrupteur (D3) + DEL — **validé le 21/12** | si « est sur MARCHE » alors allumer la DEL | quel côté du curseur allume la DEL : **gauche** (21/12) |
| 17 | Touche tactile (D4) + DEL — **validé le 21/12** | si « est touchée » alors allumer la DEL | marche à travers 1 à 2 mm de plastique ou de carton ? |
| 18 | Capteur de présence d'eau (D5) + DEL — **validé le 22/12** | si « détecte de l'eau » alors allumer la DEL | une goutte d'eau sur les pistes suffit ? |
| 19 | Humidité du sol (A0) — **validé le 22/12** (air ≈ 740, dans l'eau ≈ 540) | afficher la valeur brute toutes les 500 ms | dans l'air : ___ · terre sèche : ___ · terre arrosée : ___ · verre d'eau : ___ |
| 20 | Détecteur de bruit (A1) — **validé le 22/12** | afficher le niveau sonore toutes les 100 ms (vue Courbe) | silence : ___ · voix : ___ · clap : ___ |
| 21 | Température et humidité DHT22 (D6) — **validé le 22/12** (humidité : 99 % après un souffle, redescend en quelques minutes) | afficher température et humidité toutes les 2 s | valeurs plausibles ? souffler dessus fait monter l'humidité ? (bibliothèque Seeed à installer sur le serveur) |
| 22 | Écran LCD (I2C) — **validé le 22/12** (avec le détecteur de bruit) | couleur bleu ; ligne 1 « Bonjour » ; ligne 2 « Lumière : » + luminosité | accents remplacés (é → e), ° affiché, fin de ligne effacée quand la valeur raccourcit ; version de l'écran : **V4** (21/12) |
| 23 | Bargraphe 10 DEL (D7, utilise D7 et D8) — **validé le 22/12** | jauge avec la luminosité sur 0 à 1023 ; puis allumer la DEL n° 1 seule | la jauge monte bien ; **de quel côté** est la DEL n° 1 : **à droite, côté vert** (21/12) |
| 24 | Relais (D4) — **validé le 22/12** | activer 2 s, désactiver 2 s, en boucle | le relais claque et sa DEL s'allume à chaque activation |
| 25 | Suiveur de ligne Maker Reflect (A0, câble Grove → Dupont : jaune OUT, rouge VCC, noir GND) — **validé le 23/12** (analogique et « voit du noir ») | afficher la réflexion toutes les 200 ms ; si « voit du noir » alors allumer la DEL | valeur sur le blanc : ___ · sur la ligne noire : ___ ; la DEL s'allume sur la ligne |
| 26 | Capteur de niveaux de gris Gravity SEN0147 (A1) — **validé le 23/12** | mode analogique : afficher le niveau de gris ; mode numérique (après étalonnage, fiche 📋 de « À savoir ») : DEL allumée sur la 1re couleur | valeurs sur le blanc et le noir ; la sortie suit les deux couleurs enregistrées |
| 27 | Capteur de distance Sharp GP2Y0A41SK0F (A2, câble JST → Grove) — **validé le 23/12** | afficher la distance en cm et la valeur brute | distance cohérente de 4 à 30 cm |
| 28 | Suiveur de ligne Gravity SEN0017 (D2) — à tester | si « voit du noir » alors allumer la DEL | DEL allumée au-dessus de la ligne noire, capteur à 1 ou 2 cm du sol |
| 29 | Suiveur de ligne Maker Line (A0, câble Grove → 3 fils : jaune AN, rouge VCC, noir GND) — **validé le 24/12** | afficher la position de la ligne toutes les 200 ms | position de -80 à 80, positive quand la ligne est à gauche |
| 30 | Maker Drive (D2 et D4) + 2 moteurs — **validé le 24/12** avec les blocs « Déplacer le robot » | avancer, tourner, reculer, arrêter, roues en l'air | moteur A à gauche, moteur B à droite ; sinon inverser les fils du moteur |
| 31 | Shield de puissance MDD10 + shield Grove au-dessus — **validé le 24/12** | indiquer les 4 cavaliers, puis avancer et arrêter | rien ne touche entre les deux shields ; + et − vérifiés avant de brancher la batterie |
| 32 | Robot suiveur : barrette 3 capteurs + MDD10 — à tester | si position = 0 avancer, si > 0 tourner à gauche en avançant, sinon à droite | le robot suit la ligne à 40 % de vitesse |
| 33 | Bloc « répéter … fois » — **validé le 24/12** | répéter 3 fois : allumer, attendre, éteindre | 3 clignotements |
| 34 | Carte 16 servomoteurs PCA9685 (I2C), servomoteurs alimentés à part (UBEC 5 V ou 4 NiMH, masse commune) — à tester | servomoteur 180° sur un canal : 0°, 90°, 180° ; rotation continue sur un autre : avant, arrêt, arrière | le bon canal répond ; vérifier + et − avant de brancher l'alimentation |
| 35 | Barrière infrarouge : émetteur (D4) et récepteur (D8) face à face, chacun dans un tube noir, + DEL (D3) — à tester | si « faisceau coupé » alors allumer la DEL sinon l'éteindre | la DEL s'allume quand la main passe ; distance maximale entre les modules : ___ cm |
| 36 | Récepteur infrarouge (D8) + DEL (D3) — à tester | si « reçoit un signal infrarouge » alors allumer la DEL sinon l'éteindre | la DEL s'allume avec une télécommande de télévision |
| 37 | Seeeduino Nano + Grove Shield Nano, avec un module I2C sur la prise de la carte rouge — **validé le 27/12** | choisir « Seeeduino Nano », port « I2C carte » pour le module I2C, téléverser | l'envoi marche sans cocher « ancien chargeur » ; le module répond |
| 38 | « Vider la carte » avec un afficheur (écran LCD — **validé le 27/12** ; afficheur 4 digits et bargraphe à tester) | afficher un texte ou un nombre, puis cliquer sur « Vider la carte », module toujours dans le schéma | l'écran s'efface et sa lumière s'éteint ; il se rallume au programme suivant |
| 39 | Radio entre deux micro:bit, blocs « lorsque… » — **validé le 28/12** | exemple `radio-deux-cartes.vaublocks` | l'icône s'affiche et la note se joue sur l'autre carte |
| 40 | REKA:BIT + 4 piles AA, roues en l'air — à tester | avancer à 30 %, attendre 2 s, arrêter ; servomoteur S1 à 90° ; DEL de couleur ; un module Grove | moteur gauche sur MOTOR 1, droit sur MOTOR 2 ; roue à l'envers : inverser ses 2 fils, carte éteinte |
| 41 | REKA:BIT + Grove Infrared Reflective Sensor (3,3 V) — à tester | si « voit du noir » alors allumer une DEL de l'écran sinon l'éteindre | régler la petite vis : voyant allumé sur le blanc, éteint sur le noir |
| 42 | SUMO:BIT, roues en l'air — à tester (début janvier) | moteurs ; main devant chaque capteur d'adversaire ; Maker Reflect sur P1 et P0 ; Sharp sur P2 | gauche et droite justes ; distance affichée à 10 cm : ___ et à 20 cm : ___ |
| 43 | Abribus connecté (présence D5, luminosité A0, DEL D8, D7 et D6, écran LCD sur I2C) — à tester | afficher un texte ; allumer les 3 DEL une par une ; puis « si luminosité faible et présence détectée, allumer, sinon éteindre » | DEL gauche, centre et droite à leur place ; seuil de luminosité retenu : ___ |

**En mode Scène, avec la carte** : ultrasons, DHT22 et Sharp **validés le 24/12** ; SEN0017 à tester.

## Ce qu'il faut me renvoyer

Les valeurs des essais **2, 4, 7, 9, 11, 12 et 13** (une photo des cases remplies suffit), et toute erreur de compilation recopiée telle quelle. Avec elles, je règle VAUBLOCKS : plages du joystick et du pupitre virtuel, sens des moteurs et du train avant, niveau « noir » des barrettes, correspondance des badges RFID.
