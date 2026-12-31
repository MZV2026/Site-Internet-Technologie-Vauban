// VAUBAN · modules Grove partagés : caractéristiques (TYPES) et dessins vue de dessus à l'échelle 1 unité = 1 mm (DRAW).
// Utilisé par VAUBLOCKS (vaublocks/index.html) et par VauMaker (maquette-designer/index.html).
// wiki : fiche du fabricant (wiki Seeed Studio, vérifiée le 21/12/2026) ; les ensembles (blocksOf) reprennent celle du module de base.
// Dimensions : fiche Gotronic d'abord, sinon wiki Seeed Studio (voir vaublocks/conception/RESSOURCES.md).
const TYPES={
light:{name:'Capteur de luminosité',wiki:'https://wiki.seeedstudio.com/Grove-Light_Sensor/',ref:'101020132',kind:'A',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
temp:{name:'Capteur de température',wiki:'https://wiki.seeedstudio.com/Grove-Temperature_Sensor_V1.2/',ref:'101020015',kind:'A',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
pot:{name:'Potentiomètre',wiki:'https://wiki.seeedstudio.com/Grove-Rotary_Angle_Sensor/',ref:'101020017',kind:'A',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
button:{name:'Bouton',wiki:'https://wiki.seeedstudio.com/Grove-Button/',ref:'101020003',kind:'D',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
pir:{name:'Détecteur PIR',wiki:'https://wiki.seeedstudio.com/Grove-PIR_Motion_Sensor/',ref:'101020020',kind:'D',w:40,h:20,dir:'in',cat:'Capteurs Grove'},
pirmini:{name:'Détecteur PIR miniature',wiki:'https://www.seeedstudio.com/Grove-mini-PIR-motion-sensor-p-2930.html',ref:'101020353',kind:'D',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
line:{name:'Capteur suiveur de ligne',wiki:'https://wiki.seeedstudio.com/Grove-Line_Finder/',ref:'101020172',kind:'D',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
// barrette HW-871 (Funduino) : 5 capteurs TCRT5000, carte 96 × 20 mm (mesurée par l'enseignant), 5 sorties numériques OUT1 à OUT5 ; noir = niveau bas ;
// 7 broches au milieu du bord arrière : GND, 5V, OUT1 … OUT5 vu de dessus
// pas de prise Grove : 3 câbles Grove → Dupont sur Dn, Dn+2 et Dn+4 (cables), fiches dessinées à gauche aux hauteurs plugs
line5:{name:'Barrette suiveuse 5 capteurs',ref:'HW-871 (Funduino)',kind:'D',w:126,h:40,dir:'in',cat:'Capteurs Grove',pins:5,cables:[0,2,4],plugs:[7,20,33],plugY:20,noLib:true},
// barrette 3 capteurs TCRT5000 (carte 67 × 27 mm mesurée par l’enseignant, coins du haut biseautés (3 mm), trous à 4 mm des bords gauche, droit et bas ; broches VCC, L, C, R, GND de gauche à droite) : 2 câbles Grove → Dupont sur Dn (L, C, alimentation) et Dn+2 (R)
// suiveur de ligne Maker Reflect (Cytron, hors Grove) : carte 18,1 × 8,4 × 4,2 mm (fiche Cytron vérifiée par l'enseignant : broches 5,6 mm hors carte,
// trou Ø 3 mm à 11,1 mm du bord côté broches et 7,0 mm du bord côté capteur), capteur IR à un bout, connecteur 3 broches
// mâles au pas de 2,54 (OUT, VCC, GND) relié par un câble Grove → Dupont ; sortie ANALOGIQUE de 0 à VCC, plus haute sur une surface foncée (fiche Cytron)
// Maker Line (Cytron, hors Grove) : carte 64 × 28,6 mm, fentes et encoches Ø 3, capteurs tous les 10 mm à 7,3 mm du bord avant (fiche Cytron, juillet 2019) ;
// une seule broche : la sortie AN donne la position de la ligne
mline:{name:'Suiveur de ligne Maker Line',wiki:'https://www.cytron.io/p-maker-line-simplifying-line-sensor-for-beginner',ref:'Cytron MAKER-LINE (hors Grove)',kind:'A',w:89,h:43,plugY:34,dir:'in',cat:'Capteurs Grove',noLib:true,deuxSens:true},
reflect:{name:'Suiveur de ligne Maker Reflect',wiki:'https://www.gotronic.fr/art-suiveur-de-ligne-maker-reflect-37235.htm',ref:'Cytron MAKER-REFLECT (hors Grove)',kind:'A',w:44,h:12,dir:'in',cat:'Capteurs Grove',noLib:true},
// suiveur de ligne DFRobot Gravity SEN0017 (hors Grove) : 28 × 10 mm (wiki DFRobot), prise Gravity 3 broches (signal, VCC, GND) reliée par un câble
// Grove → Gravity ; sortie numérique : BAS sur le noir, HAUT sur le blanc ; hauteur idéale 1 à 2 cm
sen17:{name:'Suiveur de ligne Gravity SEN0017',wiki:'https://wiki.dfrobot.com/sen0017/',ref:'DFRobot SEN0017 (hors Grove)',kind:'D',w:44,h:12,dir:'in',cat:'Capteurs Grove',noLib:true},
// capteur de niveaux de gris DFRobot Gravity SEN0147 (hors Grove) : 37 × 10 × 15 mm (wiki DFRobot), prise Gravity 3 broches ; un appui court sur le bouton
// (carte noire : prise au bout, trou au milieu, bouton et DEL près des capteurs, photo de l'enseignant) passe du mode analogique (0 à 5 V, plus clair = plus haut) au mode numérique (deux couleurs enregistrées par appui long : 1re couleur = 1, 2e couleur = 0)
sen147:{name:'Capteur de niveaux de gris Gravity SEN0147',wiki:'https://wiki.dfrobot.com/sen0147/',ref:'DFRobot SEN0147 (hors Grove)',kind:'A',w:53,h:12,dir:'in',cat:'Capteurs Grove',noLib:true},
// capteur de distance infrarouge Sharp GP2Y0A41SK0F (hors Grove), plan Sharp CY13044j02 fourni par l'enseignant : boîtier 29,5 × 13 mm, pattes arrondies R 3,75
// avec trous Ø 3,2 à 37 mm d'entraxe (44,5 mm hors tout), émetteur à 4,5 mm du bord gauche du boîtier, récepteur 19,7 mm plus loin ; prise JST S3B-PH
// (1 Vo, 2 GND, 3 Vcc) large de 10,1 mm, centrée sous le boîtier (14,75 mm de chaque bord, correction de l'enseignant) ; mesure de 4 à 30 cm, sortie analogique ; câble JST → Grove
sharp:{name:'Capteur de distance infrarouge Sharp (4 à 30 cm)',wiki:'https://www.gotronic.fr/art-capteur-de-mesure-sharp-gp2y0a41sk0f-18338.htm',ref:'Sharp GP2Y0A41SK0F (hors Grove)',kind:'A',w:62,h:27,plugY:9.5,dir:'in',cat:'Capteurs Grove',noLib:true},
line3:{name:'Barrette suiveuse 3 capteurs',ref:'3 × TCRT5000 (hors Grove)',kind:'D',w:101,h:46,dir:'in',cat:'Capteurs Grove',pins:3,cables:[0,2],plugs:[14,32],plugY:23,noLib:true},
// télémètre à ultrasons V2.0 : 50 × 25 × 16 mm (Seeed, photo), trous dans la carte (gauche à mi-hauteur, haut à 33 mm et bas à 32 mm du bord gauche),
// connecteur en bas, au centre de la longueur (plugX = 25)
ultra:{name:'Télémètre à ultrasons',wiki:'https://wiki.seeedstudio.com/Grove-Ultrasonic_Ranger/',ref:'101020010',kind:'D',w:50,h:25,plugX:25,dir:'in',cat:'Capteurs Grove',bottom:true,check:true},
// émetteur et récepteur infrarouges (photos cotées Seeed transmises par l'enseignant le 27/12/2026) : cartes de 20 × 20 mm, optique couchée, dans l'axe de la carte,
// tournée vers le bord opposé à la prise. Émetteur : DEL 940 nm de 5 mm qui dépasse de 8 mm (w = 28 avec la DEL). Récepteur : 38 kHz, sortie BASSE quand il reçoit
irem:{name:'Émetteur infrarouge',wiki:'https://www.gotronic.fr/art-module-emetteur-ir-grove-101020026-18951.htm',ref:'101020026',kind:'D',w:28,h:20,dir:'out',cat:'Actionneurs Grove'},
irrec:{name:'Récepteur infrarouge',wiki:'https://www.gotronic.fr/art-module-recepteur-ir-grove-101020016-18952.htm',ref:'101020016',kind:'D',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
led:{name:'DEL',wiki:'https://wiki.seeedstudio.com/Grove-LED_Socket_Kit/',ref:'104030005',kind:'D',w:20,h:20,dir:'out',cat:'Actionneurs Grove'},
// joystick : carte 40 × 20 ; capuchon à 30 mm au-dessus du support de la carte (mesure de l'enseignant, haut3d)
joy:{name:'Joystick',wiki:'https://wiki.seeedstudio.com/Grove-Thumb_Joystick/',ref:'101020028',kind:'A',w:40,h:27.5,haut3d:30,dir:'in',cat:'Capteurs Grove',pins:2},
buzzer:{name:'Buzzer',wiki:'https://wiki.seeedstudio.com/Grove-Buzzer/',ref:'107020000',kind:'D',w:20,h:20,dir:'out',cat:'Actionneurs Grove'},
relay:{name:'Relais',wiki:'https://wiki.seeedstudio.com/Grove-Relay/',ref:'103020005',kind:'D',w:40,h:20,dir:'out',cat:'Actionneurs Grove'},
servo:{name:'Servomoteur 180°',ref:'DF9GMS (DFRobot SER0006)',kind:'D',w:46,h:14,dir:'out',cat:'Actionneurs Grove',servo:true},
cservo:{name:'Servomoteur à rotation continue',ref:'FS90R (Feetech)',kind:'D',w:46,h:14,dir:'out',cat:'Actionneurs Grove',servo:true},
// servomoteurs standards (corps 41 × 20 mm, pattes 54 mm) : mêmes blocs que les petits servomoteurs
servostd:{name:'Servomoteur standard 180°',ref:'MG946R (Cytron)',kind:'D',w:72,h:22,dir:'out',cat:'Actionneurs Grove',servo:true,blocksOf:'servo',noLib:true},
cservostd:{name:'Servomoteur standard à rotation continue',ref:'FS5106R (Gotronic 25840)',kind:'D',w:72,h:22,dir:'out',cat:'Actionneurs Grove',servo:true,blocksOf:'cservo',noLib:true},
// même servomoteur couché, vu de côté, axe vers l'avant (maquette « Barrière automatisée ») : cotes relevées sur le modèle SolidWorks de l'enseignant
servocote:{name:'Servomoteur 180°',ref:'DF9GMS (DFRobot SER0006)',kind:'D',w:46,h:30,plugY:22,dir:'out',cat:'Actionneurs Grove',servo:true,blocksOf:'servo',noLib:true},
// train avant directeur imprimé en 3D (maquette-designer/modeles) : un seul servomoteur commande les deux roues avant ; avant du robot vers le haut
train:{name:'Train avant directeur',ref:'pièces imprimées + servomoteur 180°',kind:'D',w:180,h:114,plugY:105,dir:'out',cat:'Actionneurs Grove',servo:true,noLib:true,flat:true},
// afficheur 4 digits (TM1637) : carte Grove 40 × 20 mm (42 × 24 × 14 mm hors tout avec les oreilles, wiki Seeed), CLK = Dn (fil jaune), DIO = Dn+1 (fil blanc)
disp4:{name:'Afficheur 4 digits',wiki:'https://wiki.seeedstudio.com/Grove-4-Digit_Display/',ref:'104030003',kind:'D',w:40,h:20,dir:'out',cat:'Actionneurs Grove',pins:2,noPinMode:true,flat:true},  // flat : toujours affiché à l'horizontale (lisible), câble par la gauche
// commande I2C de 2 moteurs CC (TB6612FNG) : 60 × 40 mm (Gotronic), adresse I2C 0x14
mdrv:{name:'Contrôleur de 2 moteurs (I²C)',wiki:'https://wiki.seeedstudio.com/Grove-I2C_Motor_Driver-TB6612FNG/',ref:'108020103',kind:'I',w:60,h:40,dir:'out',cat:'Actionneurs Grove'},
// carte de commande de 16 servomoteurs PCA9685 (hors Grove) : 62,5 × 25,4 mm (Adafruit 815 et copies), adresse I2C 0x40 ; câble Grove → 4 fils (SCL, SDA, VCC, GND) ;
// les servomoteurs sont alimentés par le bornier V+ / GND (5 à 6 V), jamais par la prise Grove
pca:{name:'Carte 16 servomoteurs (I²C)',wiki:'https://learn.adafruit.com/16-channel-pwm-servo-driver',ref:'PCA9685 (hors Grove)',kind:'I',w:84,h:28,dir:'out',cat:'Actionneurs Grove',noLib:true,flat:true},
// relais qui commande une pompe PM3V alimentée par 2 piles AA (3 V) : le dessin montre tout le circuit de puissance
relayp:{name:'Relais + pompe PM3V',ref:'103020005 + PM3V',kind:'D',w:116,h:72,dir:'out',cat:'Actionneurs Grove',blocksOf:'relay',noLib:true},
// contrôleur I²C + LiPo 2S sur le bornier Power In + deux moteurs CC sur les borniers A et B ; trois modèles de moteurs (choix de l'enseignant)
// plugY : position du connecteur Grove du contrôleur dans le dessin composé (le contrôleur n'est pas centré)
// Maker Drive (Cytron, hors Grove) : 35,56 × 43,18 mm, 4 trous Ø 3 à 30,48 × 38,10 ; 2 câbles Grove → 5 fils (M1A, M1B, GND, M2A, M2B).
// pwm : connecteurs où chaque moteur a une broche PWM (3, 5 ou 6 sur l'Uno), du même côté pour les deux moteurs
mkdrive:{name:'Contrôleur Maker Drive (2 moteurs)',wiki:'https://www.cytron.io/p-maker-drive-simplifying-h-bridge-motor-driver-for-beginner',ref:'Cytron MAKER-DRIVE (hors Grove)',kind:'D',w:61,h:45,dir:'out',cat:'Actionneurs Grove',blocksOf:'mdrv',noLib:true,pins:4,cables:[0,2],plugs:[34,12],plugY:34,ports:['D3','D2']},
// shield de puissance SHIELD-MDD10 (Cytron) : 82,8 × 59,18 mm, 2 trous Ø 3 ; empilé avec l'Uno, sans câble ; broches choisies par cavaliers
mdd10:{name:'Shield de puissance 2 × 10 A',wiki:'https://www.cytron.io/p-10amp-7v-30v-dc-motor-driver-shield-for-arduino-2-channels',ref:'Cytron SHIELD-MDD10',kind:'S',w:82.8,h:59.2,dir:'out',cat:'Actionneurs Grove',blocksOf:'mdrv',noLib:true,flat:true},
// le même, avec le shield Grove posé au-dessus sur des connecteurs rehausseurs
mdd10g:{name:'Shield de puissance 2 × 10 A, shield Grove au-dessus',wiki:'https://www.cytron.io/p-10amp-7v-30v-dc-motor-driver-shield-for-arduino-2-channels',ref:'Cytron SHIELD-MDD10 + Grove Base Shield',kind:'S',w:82.8,h:59.2,dir:'out',cat:'Actionneurs Grove',blocksOf:'mdrv',noLib:true,flat:true},
mdrvm:{name:'Contrôleur + 2 moteurs TT',ref:'108020103 + 2 moteurs TT',kind:'I',w:150,h:94,plugY:62,dir:'out',cat:'Actionneurs Grove',blocksOf:'mdrv',noLib:true,flat:true},
mdrvf:{name:'Contrôleur + 2 motoréducteurs FIT0564',ref:'108020103 + 2 × FIT0564',kind:'I',w:129,h:82,plugY:62,dir:'out',cat:'Actionneurs Grove',blocksOf:'mdrv',noLib:true,flat:true},
mdrvw:{name:'Contrôleur + 2 motoréducteurs WT751',ref:'108020103 + 2 × WT751',kind:'I',w:144,h:89,plugY:62,dir:'out',cat:'Actionneurs Grove',blocksOf:'mdrv',noLib:true,flat:true},
// lecteur RFID 125 kHz : carte 40 × 20 × 15 mm et antenne 43 × 33 × 3 mm (Gotronic) ; liaison série (UART, 9600 bauds) : 2 broches
// modules ajoutés le 21/12/2026 (liste de l'enseignant) ; dimensions : Gotronic ou Seeed, corrigées par l'enseignant (présence d'eau 40 × 20 × 12, son 20 × 20 mesuré) ;
// à vérifier : capteur tactile et interrupteur (20 × 20 par défaut). Interrupteur : MARCHE = curseur à gauche. Bargraphe : DEL n° 1 à droite (verte), DEL 10 rouge à gauche.
microsw:{name:'Microrupteur',wiki:'https://www.seeedstudio.com/Grove-Micro-Switch.html',ref:'102020143',kind:'D',w:40,h:20,dir:'in',cat:'Capteurs Grove'},
switch:{name:'Interrupteur',wiki:'https://wiki.seeedstudio.com/Grove-Switch-P/',ref:'101020004',kind:'D',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
touch:{name:'Touche tactile',wiki:'https://wiki.seeedstudio.com/Grove-Touch_Sensor/',ref:'101020037',kind:'D',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
// IR Distance Interrupter v1.2 : lumière infrarouge renvoyée par un objet = niveau HAUT et voyant allumé (wiki Seeed) ; portée 7,5 à 40 cm, réglable
irdist:{name:'Détecteur de passage infrarouge',wiki:'https://wiki.seeedstudio.com/Grove-IR_Distance_Interrupter_v1.2/',ref:'101020175',kind:'D',w:20,h:20,dir:'in',cat:'Capteurs Grove',noLib:true},
// même capteur debout dans son support vissé, vu de dessus (maquette de la barrière) ; fond : distance du bord à la prise, le câble du support est dessiné avec le module
irdistd:{name:'Détecteur de passage infrarouge',wiki:'https://wiki.seeedstudio.com/Grove-IR_Distance_Interrupter_v1.2/',ref:'101020175',kind:'D',w:22,h:23.5,fond:9,dir:'in',cat:'Capteurs Grove',blocksOf:'irdist',noLib:true},
water:{name:'Capteur de présence d’eau',wiki:'https://wiki.seeedstudio.com/Grove-Water_Sensor/',ref:'101020018',kind:'D',w:40,h:20,dir:'in',cat:'Capteurs Grove'},
// capteur capacitif d'humidité du sol (anticorrosion) : 95 × 20 mm de la pointe au bord opposé (mesuré par l'enseignant), prise au milieu du bord gauche,
// deux oreilles alignées à 10 mm du bord gauche, pointe à droite
moist:{name:'Capteur d’humidité du sol (capacitif)',wiki:'https://wiki.seeedstudio.com/Grove-Capacitive_Moisture_Sensor-Corrosion-Resistant/',ref:'101020614',kind:'A',w:95,h:20,dir:'in',cat:'Capteurs Grove'},
sound:{name:'Détecteur de bruit',wiki:'https://wiki.seeedstudio.com/Grove-Sound_Sensor/',ref:'101020023',kind:'A',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
// DHT22 (AM2302) : 40 × 20 × 11 mm (Gotronic), une broche numérique, bibliothèque Seeed DHT
dht:{name:'Capteur de température et d’humidité (DHT22)',wiki:'https://wiki.seeedstudio.com/Grove-Temperature_and_Humidity_Sensor_Pro/',ref:'101020019',kind:'D',w:40,h:20,dir:'in',cat:'Capteurs Grove',noPinMode:true},
// écran LCD 2 × 16 caractères, rétroéclairage RGB, I²C (0x3E + 0x62 ou 0x30 selon la version) : carte Grove 80 × 40 mm, 83 × 44 × 13 mm hors tout
// (oreilles comprises) ; trous inversés par rapport à la règle commune (photo V2.0 : encoche à 10 mm en haut, oreille à 30 mm…) ;
// connecteur couché près du coin bas gauche (centre à 19 mm du bord gauche, 34,5 mm du haut), câble sortant vers la gauche (plugIn = 14),
// d'après la photo V2.0 fournie par l'enseignant ; écran dessiné à l'horizontale
lcd:{name:'Écran LCD 2 × 16 (rétroéclairage couleur)',wiki:'https://wiki.seeedstudio.com/Grove-LCD_RGB_Backlight/',ref:'104030001',kind:'I',w:80,h:40,dir:'out',cat:'Actionneurs Grove',flat:true,plugY:34.5,plugIn:14},
// bargraphe 10 DEL (MY9221) : 40 × 20 mm, données = Dn (fil jaune), horloge = Dn+1 (fil blanc)
ledbar:{name:'Bargraphe 10 DEL',wiki:'https://wiki.seeedstudio.com/Grove-LED_Bar/',ref:'104020006',kind:'D',w:40,h:20,dir:'out',cat:'Actionneurs Grove',pins:2,noPinMode:true,flat:true},
// ruban de 30 DEL WS2813 de 1 m : dessiné replié ; un seul fil de données (jaune)
ruban:{name:'Ruban 30 DEL de couleur',wiki:'https://www.seeedstudio.com/Grove-WS2813-RGB-LED-Strip-Waterproof-30-LED-m-1m.html',ref:'104020108',kind:'D',w:80,h:20,dir:'out',cat:'Actionneurs Grove',noPinMode:true,flat:true},
rfid:{name:'Lecteur RFID 125 kHz',wiki:'https://wiki.seeedstudio.com/Grove-125KHz_RFID_Reader/',ref:'113020002',kind:'D',w:89,h:33,dir:'in',cat:'Capteurs Grove',pins:2,noPinMode:true}
};
// servomoteurs (vue de dessus, cotes Gotronic) : prise JR + câble adaptateur Grove au bout du cordon ; corps DF9GMS 22 × 12,5 mm, FS90R 23 × 12 mm, pattes de fixation (32 mm)
// charte : servomoteur 180° = corps bleu, palonnier à un bras et graduations ; rotation continue FS90R = corps bleu foncé (couleur réelle, demande de l'enseignant), roue et flèche circulaire orange ; FS5106R = corps noir
function servoSVG(body,edge,cont,bw,bh){const bx=30-bw/2,by=7-bh/2;
let g='<rect x="1.6" y="2.5" width="4" height="9" rx="0.4" fill="#f3efe6"/>'+[-3,-1,1,3].map(d=>'<circle cx="3.6" cy="'+(7+d)+'" r="0.45" fill="#e0a11b"/>').join('')+
'<path d="M5.6 6.2H14M5.6 7H14M5.6 7.8H14" stroke-width="0.6" stroke="#c62828"/><path d="M5.6 6.2H14" stroke="#f0a020" stroke-width="0.6"/><path d="M5.6 7.8H14" stroke="#6d4c2f" stroke-width="0.6"/>'+
'<rect x="14" y="3" width="32" height="8" rx="0.8" fill="'+body+'" stroke="'+edge+'" stroke-width="0.4"/><circle cx="16.2" cy="7" r="0.9" fill="#fff"/><circle cx="43.8" cy="7" r="0.9" fill="#fff"/>'+
'<rect x="'+bx+'" y="'+by+'" width="'+bw+'" height="'+bh+'" rx="1" fill="'+body+'" stroke="'+edge+'" stroke-width="0.4"/>';
if(cont)g+='<circle cx="35" cy="7" r="5.4" fill="#eceff1" stroke="#90a4ae" stroke-width="0.4"/><circle cx="35" cy="7" r="1.3" fill="#90a4ae"/><path d="M31.6 4.4A4.3 4.3 0 1 1 30.8 8.2" fill="none" stroke="#f57c00" stroke-width="0.8"/><path d="M29.7 7.2l1.1 1.6 1.5-1.2" fill="none" stroke="#f57c00" stroke-width="0.7"/><text x="25" y="8" font-size="2.6" fill="#ffc166" text-anchor="middle" font-weight="700">360°</text>';
else g+='<path d="M29 7A6 6 0 0 1 41 7" fill="none" stroke="#fff" stroke-width="0.35" stroke-dasharray="0.6 0.8"/><rect x="34.2" y="0.6" width="1.6" height="7" rx="0.8" fill="#f5f5f5" stroke="#9e9e9e" stroke-width="0.3"/><circle cx="35" cy="7" r="1.8" fill="#f5f5f5" stroke="#9e9e9e" stroke-width="0.3"/><text x="25" y="8" font-size="2.6" fill="#fff" text-anchor="middle" font-weight="700">180°</text>';
return g;}
// servomoteur standard vu de dessus : prise et cordon à gauche, corps 40,7 × 20 mm, axe à 10 mm du bord droit
function servoStdDessusSVG(cont){const st='stroke="#0e1012" stroke-width="0.4"';
let g='<rect x="1.6" y="6.5" width="4" height="9" rx="0.4" fill="#f3efe6"/>'+[-3,-1,1,3].map(d=>'<circle cx="3.6" cy="'+(11+d)+'" r="0.45" fill="#e0a11b"/>').join('')+'<path d="M5.6 10.2H18" stroke="#f0a020" stroke-width="0.7"/><path d="M5.6 11H18" stroke="#c62828" stroke-width="0.7"/><path d="M5.6 11.8H18" stroke="#6d4c2f" stroke-width="0.7"/>';
g+='<rect x="16" y="1.4" width="54" height="19.2" rx="1" fill="#26292d" '+st+'/>'+[[18.4,6],[18.4,16],[67.6,6],[67.6,16]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.7" fill="#fff"/>').join('')+'<rect x="22.7" y="1" width="40.7" height="20" rx="1.2" fill="#33383e" '+st+'/>';
if(cont)g+='<circle cx="53.2" cy="11" r="8.6" fill="#eceff1" stroke="#90a4ae" stroke-width="0.4"/><circle cx="53.2" cy="11" r="1.8" fill="#90a4ae"/><path d="M47.8 7.2A6.6 6.6 0 1 1 46.8 12.8" fill="none" stroke="#f57c00" stroke-width="1"/><path d="M45.3 11.4l1.5 2.3 2.2-1.7" fill="none" stroke="#f57c00" stroke-width="0.9"/>';
else g+='<circle cx="53.2" cy="11" r="6" fill="#d8b04a" stroke="#8d6b1f" stroke-width="0.4"/><path d="M50.2 11L51.4 1.6a1.8 1.8 0 0 1 3.6 0L56.2 11a3 3 0 0 1-6 0z" fill="#f5f5f5" stroke="#777" stroke-width="0.35"/><circle cx="53.2" cy="11" r="1.6" fill="#9aa2a8"/>';
return g+'<text x="34" y="10" font-size="4.6" fill="'+(cont?'#f57c00':'#fff')+'" text-anchor="middle" font-weight="700">'+(cont?'360°':'180°')+'</text><text x="34" y="15.4" font-size="3" fill="#cfd6db" text-anchor="middle">'+(cont?'FS5106R':'MG946R')+'</text>';}
// train avant directeur imprimé, vu de dessus, avant du robot vers le haut du dessin (176 × 100 mm avec le MG946R, 176 × 83 mm avec le DF9GMS)
// repère : pivots à x = 88 ± 55, y = 35 ; couleurs du schéma de l'enseignant : platine verte, porte-fusées bleus, barre rouge, bras blanc
function trainAvantSVG(std) {
  const X = 88, Y = 35, pt2 = l => 'M' + l.map(([x, y]) => (X + x) + ' ' + (Y - y)).join('L') + 'Z', b = (x0, x1, y0, y1, rx, f, st, o) => '<rect x="' + (X + x0) + '" y="' + (Y - y1) + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" rx="' + rx + '" fill="' + f + '" stroke="' + st + '" stroke-width="0.4"' + (o || '') + '/>', c = (x, y, q, f, st) => '<circle cx="' + (X + x) + '" cy="' + (Y - y) + '" r="' + q + '" fill="' + f + '" stroke="' + (st || 'none') + '" stroke-width="0.35"/>';
  const fin = std ? -65 : -48, ys = std ? 0 : 6, a = std ? 20 : 14, vis = std ? [-47, -59] : [-30, -42], G2 = std ? -32 : -27; let g = '';
  [-1, 1].forEach(k => { const q = (u, v) => (k > 0 ? [u, v] : [-v, -u]), w = q(72, 83), m = q(83, 87.8), n = q(68, 72), f = q(50, 68);
    g += b(...m, -3.5, 3.5, 0.6, '#b0b8be', '#6f777e') + b(...n, -2.2, 2.2, 0.3, '#b0b8be', '#6f777e') + b(...w, -34, 34, 2, '#2a2d31', '#16181a');
    for (let y = -30; y < 33; y += 4.5) g += '<path d="M' + (X + w[0] + 1) + ' ' + (Y - y) + 'h9" stroke="#4a5056" stroke-width="1"/>';
    g += b(...f, -7, 7, 1.5, '#2d69d7', '#173f8a') + b(k * 55 - 5, k * 55 + 5, 0, 25, 5, '#2d69d7', '#173f8a'); });
  const front = std ? 20.5 : 19.8;
  g += '<path fill="#2f8f3d" stroke="#1d5c27" stroke-width="0.4" d="' + pt2([[-22, fin], [22, fin], [22, G2 - 1], [46, -12], [55, -8.5], [63, -3], [63, 3], [55, 8.5], [47, 2], [22, 2], [22, 5], [15, front], [-15, front], [-22, 5], [-22, 2], [-47, 2], [-55, 8.5], [-63, 3], [-63, -3], [-55, -8.5], [-46, -12], [-22, G2 - 1]]) + '"/>';
  g += std ? b(-9.9, 9.9, -30.5, 10.2, 1, '#26292d', '#0e1012') + c(0, 0, 6, '#d8b04a', '#8d6b1f') : b(-6.1, 6.1, ys - 16.4, ys + 6.1, 0.8, '#1e88e5', '#0d5aa7');
  g += '<text x="' + X + '" y="' + (std ? Y + 23 : Y + 8) + '" font-size="' + (std ? 4.4 : 2.9) + '" font-weight="bold" fill="#fff" text-anchor="middle">' + (std ? 'MG946R' : 'DF9GMS') + '</text>';
  g += b(-60, 60, 15, 25, 5, '#d8322c', '#8e1b17') + '<path d="M' + X + ' ' + (Y - 17.4) + 'v-5.2" stroke="#5e0f0c" stroke-width="2.4" stroke-linecap="round"/>';
  g += '<path d="M' + (X - 3.4) + ' ' + (Y - ys) + 'L' + (X - 2) + ' ' + (Y - ys - a) + 'a2 2 0 0 1 4 0L' + (X + 3.4) + ' ' + (Y - ys) + 'a3.4 3.4 0 0 1 -6.8 0z" fill="#fff" stroke="#777" stroke-width="0.35"/>' + c(0, ys, 1.7, '#9aa2a8', '#5f676d') + c(0, ys + a, 1.4, '#9aa2a8', '#5f676d');
  [-55, 55].forEach(x => { g += c(x, 0, 2.6, '#12401b', '#0b2a11') + c(x, 20, 2.6, '#7c1713', '#4d0c0a'); });
  vis.forEach(y => [-16, 16].forEach(x => { g += c(x, y, 1.6, '#fff', '#1d5c27'); }));
  return g;
}
// dessins des modules, vue de dessus, à l'échelle (1 unité = 1 mm), style des planches validées
// carte Grove vue de dessus. w × h = corps de la carte, aux dimensions du système Grove (multiples de 20 mm : 20 × 20, 40 × 20, 40 × 60…).
// Trous de fixation au milieu de chaque case de 20 mm, sur le bord : en faisant le tour de la carte (sens horaire, en partant du haut à
// gauche), ils alternent entre une OREILLE percée qui dépasse (rayon 2,2 mm) et un DEMI-CERCLE découpé dans la carte (photos Seeed :
// 20 × 20 → oreilles en haut et en bas, encoches à gauche et à droite ; 40 × 20 → haut : oreille puis encoche, droite : oreille…).
// bordGrove(w,h,trous) dessine un contour quelconque : trous = [[x,y,'o' (oreille) | 'd' (demi-cercle)]], chaque trou posé sur un bord.
const R_OR=2.2;
function trou(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="1.05" fill="#ffffff" stroke="#c9a64a" stroke-width="0.35"/>';}
function trousGrove(w,h){const T=[],pos=L=>{const a=[];for(let v=10;v<=L-10+1e-9;v+=20)a.push(v);return a.length?a:[L/2];};
pos(w).forEach(x=>T.push([x,0]));pos(h).forEach(y=>T.push([w,y]));pos(w).reverse().forEach(x=>T.push([x,h]));pos(h).reverse().forEach(y=>T.push([0,y]));
return T.map(([x,y],k)=>[x,y,k%2?'d':'o']);}
function bordGrove(w,h,trous,coul){const r=R_OR,B=[[],[],[],[]];trous.forEach(t=>{const [x,y]=t;B[y===0?0:x===w?1:y===h?2:3].push(t);});
B[0].sort((a,b)=>a[0]-b[0]);B[1].sort((a,b)=>a[1]-b[1]);B[2].sort((a,b)=>b[0]-a[0]);B[3].sort((a,b)=>b[1]-a[1]);
const A=(t,x,y)=>'A'+r+' '+r+' 0 0 '+(t==='o'?1:0)+' '+x+' '+y;let d='M0 0';
B[0].forEach(([x,,t])=>{d+='L'+(x-r)+' 0'+A(t,x+r,0);});d+='L'+w+' 0';
B[1].forEach(([,y,t])=>{d+='L'+w+' '+(y-r)+A(t,w,y+r);});d+='L'+w+' '+h;
B[2].forEach(([x,,t])=>{d+='L'+(x+r)+' '+h+A(t,x-r,h);});d+='L0 '+h;
B[3].forEach(([,y,t])=>{d+='L0 '+(y+r)+A(t,0,y-r);});
return '<path d="'+d+'Z" fill="'+(coul||'#1565c0')+'" stroke="#0d47a1" stroke-width="0.5" stroke-linejoin="round"/>'+trous.filter(t=>t[2]==='o').map(([x,y])=>trou(x,y)).join('');}
function pcb(w,h){return bordGrove(w,h,trousGrove(w,h));}
// câble Grove → fiche 3 broches (signal jaune, VCC rouge, GND noir), utilisé par les capteurs hors Grove
// r : vrai quand le module n'est pas dessiné en miroir ; le noir est alors en haut de la fiche, comme sur le câble qui y arrive
function fils3(h,x1,ys,r){let g=plugV(h);const c=h/2,C=['#f2c230','#d32f2f','#1b1b1b'],dep=r?[c+3,c-1,c-3]:[c-3,c+1,c+3];ys.forEach((y,k)=>{const d='M5.6 '+dep[k]+'C'+(5.6+(x1-5.6)*0.55)+' '+dep[k]+' '+(5.6+(x1-5.6)*0.45)+' '+y+' '+x1+' '+y;g+='<path d="'+d+'" fill="none" stroke="#2a2a2a" stroke-width="0.95"/><path d="'+d+'" fill="none" stroke="'+C[k]+'" stroke-width="0.65"/>';});return g;}
function plugV(h){return '<rect x="1.6" y="'+(h/2-4.5)+'" width="4" height="9" rx="0.4" fill="#f3efe6"/>'+[-3,-1,1,3].map(d=>'<circle cx="3.6" cy="'+(h/2+d)+'" r="0.45" fill="#e0a11b"/>').join('');}
function plugH(w,h){return '<rect x="'+(w/2-4.5)+'" y="'+(h-5.6)+'" width="9" height="4" rx="0.4" fill="#f3efe6"/>'+[-3,-1,1,3].map(d=>'<circle cx="'+(w/2+d)+'" cy="'+(h-3.6)+'" r="0.45" fill="#e0a11b"/>').join('');}
const DRAW={
// suiveur de ligne Grove (20 × 20 mm) : capteur infrarouge, vis de réglage et voyant
line:()=>pcb(20,20)+plugV(20)+'<rect x="11.8" y="6.6" width="5.2" height="6.6" rx="0.6" fill="#1f2226" stroke="#0e1012" stroke-width="0.3"/><circle cx="14.4" cy="8.4" r="1.3" fill="#5c7fd6"/><circle cx="14.4" cy="11.4" r="1.3" fill="#3a3f45" stroke="#111" stroke-width="0.2"/><circle cx="14.2" cy="15.6" r="1.5" fill="#d9dee2" stroke="#5f666c" stroke-width="0.3"/><path d="M13.2 15.6h2" stroke="#5f666c" stroke-width="0.4"/><rect x="13.4" y="3.8" width="1.8" height="1.2" rx="0.3" fill="#ff5a4d"/>',
line5:()=>{const C=['#f2c230','#f4f4f4','#1b1b1b','#d32f2f'],X=28,Y=6,cx=X+48,px=k=>cx+(k-3)*2.54;let g='';
// carte 96 × 20 mm, 2 fentes de 21 × 4 mm à 65 mm de centre à centre (mesures de l'enseignant) ; axe des fentes à 4 mm du bord arrière et
// place des capteurs relevés sur sa photo. Vue de dessus (capteurs dessous, tournés vers le sol) : rangée de 7 broches au milieu du bord arrière,
// de gauche à droite GND, 5V, OUT1 … OUT5 (sur la photo prise côté capteurs, l'ordre apparaît inversé : OUT5 … OUT1, 5V, GND)
// 3 fiches Grove : Dn → OUT1, OUT2 et l'alimentation ; Dn+2 → OUT3, OUT4 ; Dn+4 → OUT5
const cible=[[2,3,0,1],[4,5],[6]];
[7,20,33].forEach((y,n)=>{g+='<rect x="1.6" y="'+(y-4.5)+'" width="4" height="9" rx="0.4" fill="#f3efe6" stroke="#a9a193" stroke-width="0.25"/>';
 cible[n].forEach((k,j)=>{const ys=y-3+j*2,yl=32.6+(6-k)*0.92,x=px(k),d='M5.6 '+ys+'C15 '+ys+' 15 '+yl+' 24 '+yl+'H'+(x-1.4)+'Q'+x+' '+yl+' '+x+' '+(yl-1.4)+'V29.6';
  g+='<path d="'+d+'" fill="none" stroke="#2a2a2a" stroke-width="0.9"/><path d="'+d+'" fill="none" stroke="'+C[j]+'" stroke-width="0.6"/>';});});
g+='<rect x="'+X+'" y="'+Y+'" width="96" height="20" rx="1" fill="#2a6fb8" stroke="#174a82" stroke-width="0.5"/>';
[X+5,X+70].forEach(a=>{g+='<rect x="'+a+'" y="'+(Y+14)+'" width="21" height="4" rx="2" fill="#fff"/>';});
[4.2,24,48,72,91.8].forEach((d,k)=>{const x=X+d;g+='<rect x="'+(x-3)+'" y="'+(Y+0.3)+'" width="6" height="10.2" rx="0.8" fill="#1f2226" stroke="#0e1012" stroke-width="0.3"/><circle cx="'+x+'" cy="'+(Y+3.1)+'" r="1.7" fill="#5c7fd6"/><circle cx="'+x+'" cy="'+(Y+7.7)+'" r="1.7" fill="#3a3f45" stroke="#111" stroke-width="0.2"/><text x="'+(k<4?x+5:x-5)+'" y="'+(Y+6.6)+'" font-size="3" fill="#fff" text-anchor="middle" font-weight="700">'+(k+1)+'</text>';});
g+='<rect x="'+(cx-9.2)+'" y="'+(Y+17.2)+'" width="18.4" height="2.6" fill="#0c0d0f" stroke="#555" stroke-width="0.2"/>';
['GND','5V','OUT1','OUT2','OUT3','OUT4','OUT5'].forEach((t,k)=>{g+='<path d="M'+px(k)+' '+(Y+18.5)+'V29.6" stroke="#d9a520" stroke-width="0.7"/><text transform="translate('+(px(k)+0.6)+' '+(Y+16.6)+') rotate(-90)" font-size="1.7" fill="#fff">'+t+'</text>';});
return g;},
// barrette 3 capteurs, avant du robot vers le haut, vue côté composants (photo de l'enseignant) : LED L, C, R ;
// broches au bas de la carte, de gauche à droite VCC, L, C, R, GND ; potentiomètre à gauche des broches, comparateur à droite
// Maker Line vue de dessus (capteurs dessous), avant du robot vers le haut ; broches au bas, de gauche à droite VCC, GND, AN, CAL, D1 … D5
// droite : prise à droite (module placé à gauche du shield) ; la carte n'est jamais inversée, le capteur n° 1 reste à gauche
mline:droite=>{const X=droite?1:24,Y=1,mx=v=>droite?89-v:v,px=k=>X+21.84+k*2.54,C=['#f2c230','#d32f2f','#1b1b1b'];let g='<rect x="'+(droite?83.4:1.6)+'" y="29.5" width="4" height="9" rx="0.4" fill="#f3efe6" stroke="#a9a193" stroke-width="0.25"/>'+[31,33,35,37].map(y=>'<circle cx="'+mx(3.6)+'" cy="'+y+'" r="0.45" fill="#e0a11b"/>').join('');
(droite?[[31,38.4,2],[35,41.6,0],[37,40,1]]:[[31,41.6,2],[35,38.4,0],[37,40,1]]).forEach(([y0,yl,k],n)=>{const x=px(k),d='M'+mx(5.6)+' '+y0+'C'+mx(13)+' '+y0+' '+mx(13)+' '+yl+' '+mx(21)+' '+yl+'H'+(droite?x+1:x-1)+'Q'+x+' '+yl+' '+x+' '+(yl-1)+'V35.5';g+='<path d="'+d+'" fill="none" stroke="#2a2a2a" stroke-width="0.95"/><path d="'+d+'" fill="none" stroke="'+C[n]+'" stroke-width="0.65"/>';});
[0,1,2].forEach(k=>{g+='<rect x="'+(px(k)-1.15)+'" y="28" width="2.3" height="8" fill="#1d1d1d" stroke="#555" stroke-width="0.15"/>';});
const x2=X+64,y2=Y+28.6,e=Y+13;
g+='<path d="M'+(X+0.8)+' '+Y+'H'+(x2-0.8)+'Q'+x2+' '+Y+' '+x2+' '+(Y+0.8)+'V'+(e-1.5)+'H'+(x2-4.5)+'A1.5 1.5 0 0 0 '+(x2-4.5)+' '+(e+1.5)+'H'+x2+'V'+(y2-0.8)+'Q'+x2+' '+y2+' '+(x2-0.8)+' '+y2+'H'+(X+0.8)+'Q'+X+' '+y2+' '+X+' '+(y2-0.8)+'V'+(e+1.5)+'H'+(X+4.5)+'A1.5 1.5 0 0 0 '+(X+4.5)+' '+(e-1.5)+'H'+X+'V'+(Y+0.8)+'Q'+X+' '+Y+' '+(X+0.8)+' '+Y+'Z" fill="#6a2c91" stroke="#3e1757" stroke-width="0.4" stroke-linejoin="round"/>';
[1.5,45].forEach(a=>{g+='<rect x="'+(X+a)+'" y="'+(Y+24.1)+'" width="17.5" height="3" rx="1.5" fill="#fff" stroke="#c9a6e0" stroke-width="0.4"/>';});
[12,22,32,42,52].forEach((d,k)=>{const x=X+d;g+='<circle cx="'+x+'" cy="'+(Y+3.4)+'" r="1" fill="#ffe9a8" stroke="#fff" stroke-width="0.25"/><rect x="'+(x-1.7)+'" y="'+(Y+5.6)+'" width="3.4" height="3.4" rx="0.3" fill="#1f2226" fill-opacity="0.55" stroke="#d9c2ea" stroke-width="0.25" stroke-dasharray="0.8 0.5"/><text x="'+(x+3.4)+'" y="'+(Y+8.4)+'" font-size="2.6" font-weight="700" fill="#fff" text-anchor="middle">'+(k+1)+'</text>';});
g+='<text x="'+(X+3.6)+'" y="'+(Y+5)+'" font-size="1.4" fill="#fff" text-anchor="middle">ligne</text><text x="'+(X+3.6)+'" y="'+(Y+6.8)+'" font-size="1.4" fill="#fff" text-anchor="middle">claire /</text><text x="'+(X+3.6)+'" y="'+(Y+8.6)+'" font-size="1.4" fill="#fff" text-anchor="middle">foncée</text><text x="'+(X+60.2)+'" y="'+(Y+6)+'" font-size="1.4" fill="#fff" text-anchor="middle">étalon-</text><text x="'+(X+60.2)+'" y="'+(Y+7.8)+'" font-size="1.4" fill="#fff" text-anchor="middle">nage</text>';
g+='<rect x="'+(X+7)+'" y="'+(Y+13.6)+'" width="50" height="4.6" rx="0.4" fill="#fff"/><text x="'+(X+32)+'" y="'+(Y+17)+'" font-size="2.8" font-weight="700" fill="#6a2c91" text-anchor="middle">Maker Line</text>';
return g+['VCC','GND','AN','CAL','D1','D2','D3','D4','D5'].map((n,k)=>'<circle cx="'+px(k)+'" cy="'+(Y+27.2)+'" r="0.4" fill="#e8dca0"/><text transform="translate('+(px(k)+0.6)+' '+(Y+25.8)+') rotate(-90)" font-size="1.8" fill="#fff"'+(k<3?' font-weight="700"':' fill-opacity="0.6"')+'>'+n+'</text>').join('');},
reflect:r=>{const X=25,Y=1.8,C={o:'#f2c230',v:'#d32f2f',g:'#1b1b1b'};let g=plugV(12);
const fil=(y0,y1,c)=>{const d='M5.6 '+y0+'C11 '+y0+' 9 '+y1+' 14 '+y1;g+='<path d="'+d+'" fill="none" stroke="#2a2a2a" stroke-width="0.95"/><path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="0.65"/>';};
fil(r?9:3,3.46,C.o);fil(r?5:7,6,C.v);fil(r?3:9,8.54,C.g);
g+='<path d="M'+(X+1.2)+' '+Y+'H'+(X+18.1)+'V'+(Y+8.4)+'H'+X+'V'+(Y+1.2)+'Z" fill="#6a2c91" stroke="#3e1757" stroke-width="0.35" stroke-linejoin="round"/>';
[3.46,6,8.54].forEach(y=>{g+='<rect x="14" y="'+(y-1.1)+'" width="5.4" height="2.2" fill="#1d1d1d"/><path d="M19.4 '+y+'H'+(X+7.6)+'" stroke="#e8dca0" stroke-width="0.6"/>';});
g+='<rect x="'+(X+0.3)+'" y="'+(Y+0.3)+'" width="2.6" height="7.8" fill="#4a4a4a" stroke="#222" stroke-width="0.2"/><circle cx="'+(X+11.1)+'" cy="'+(Y+4.2)+'" r="1.6" fill="#fff" stroke="#c9a6e0" stroke-width="0.5"/>';
g+='<rect x="'+(X+15)+'" y="'+(Y+2.2)+'" width="2.6" height="4" rx="0.3" fill="#141414"/><circle cx="'+(X+16.3)+'" cy="'+(Y+3.2)+'" r="0.55" fill="#3a6fd8"/><circle cx="'+(X+16.3)+'" cy="'+(Y+5.2)+'" r="0.55" fill="#2b2b2b" stroke="#777" stroke-width="0.15"/>';
g+=['OUT','VCC','GND'].map((n,k)=>'<text transform="translate('+(X+8.2)+' '+(Y+0.9+k*2.54)+') rotate(90)" font-size="1.05" fill="#fff">'+n+'</text>').join('')+'<text transform="translate('+(X+14.4)+' '+(Y+7.6)+') rotate(-90)" font-size="1.1" font-weight="700" fill="#fff">cytron.io</text>';
return g;},
sen17:r=>{const X=16;let g='';
g+='<rect x="'+X+'" y="1" width="28" height="10" rx="0.8" fill="#16181b" stroke="#000" stroke-width="0.4"/><rect x="'+(X+0.6)+'" y="3.2" width="4" height="5.6" rx="0.3" fill="#f3efe6" stroke="#a9a193" stroke-width="0.25"/>'+[5,6,7].map(y=>'<circle cx="'+(X+2.6)+'" cy="'+y+'" r="0.3" fill="#e0a11b"/>').join('');
g+='<circle cx="'+(X+13)+'" cy="6" r="1.6" fill="#fff" stroke="#d0d0d0" stroke-width="0.4"/><rect x="'+(X+22.5)+'" y="2.8" width="4.2" height="6.4" rx="0.4" fill="#141414"/><circle cx="'+(X+24.6)+'" cy="4.4" r="0.9" fill="#3a6fd8"/><circle cx="'+(X+24.6)+'" cy="7.6" r="0.9" fill="#2b2b2b" stroke="#777" stroke-width="0.15"/><circle cx="'+(X+19.5)+'" cy="3" r="0.5" fill="#ff5a4d"/>';
g+=fils3(12,X+1,[5,6,7],r);return g+['S','+','−'].map((n,k)=>'<text x="'+(X+5.2)+'" y="'+(5.5+k)+'" font-size="1" fill="#fff">'+n+'</text>').join('')+'<text x="'+(X+7)+'" y="10.2" font-size="1.4" fill="#fff">Line Tracking</text>';},
sen147:r=>{const X=16;let g='<rect x="'+X+'" y="1" width="37" height="10" rx="0.8" fill="#16181b" stroke="#000" stroke-width="0.4"/><rect x="'+(X-0.6)+'" y="1.6" width="5.6" height="8.8" rx="0.3" fill="#f3efe6" stroke="#a9a193" stroke-width="0.25"/>'+[4,6,8].map(y=>'<circle cx="'+(X+2.2)+'" cy="'+y+'" r="0.35" fill="#e0a11b"/>').join('');
g+='<rect x="'+(X+8)+'" y="2.4" width="4" height="3.4" rx="0.2" fill="#2a2a2a"/><rect x="'+(X+8.4)+'" y="6.6" width="2.8" height="2.6" rx="0.2" fill="#2a2a2a"/>';
g+='<circle cx="'+(X+19.9)+'" cy="6" r="2.6" fill="none" stroke="#cfcfcf" stroke-width="0.3"/><circle cx="'+(X+19.9)+'" cy="6" r="1.6" fill="#fff"/>';
g+='<rect x="'+(X+24.2)+'" y="4.6" width="2.6" height="2.8" rx="0.3" fill="#cfcfcf"/><circle cx="'+(X+25.5)+'" cy="6" r="0.8" fill="#555"/><rect x="'+(X+24.6)+'" y="2.5" width="1.6" height="1.2" fill="#eee"/>';
g+=[[30.3,4.4],[32.6,4.4],[30.3,7.6],[32.6,7.6]].map(([a,b])=>'<circle cx="'+(X+a)+'" cy="'+b+'" r="0.75" fill="#333" stroke="#888" stroke-width="0.2"/>').join('');
g+=fils3(12,X-0.6,[4,6,8],r);return g+'<text x="'+(X+25.5)+'" y="10.5" font-size="1" fill="#ddd" text-anchor="middle">mode</text>';},
sharp:r=>{const X=17,B=X+7.5,cy=6.5;let g='';
g+='<path d="M'+(X+3.75)+' '+(cy-3.75)+'H'+(X+40.75)+'A3.75 3.75 0 0 1 '+(X+40.75)+' '+(cy+3.75)+'H'+(X+3.75)+'A3.75 3.75 0 0 1 '+(X+3.75)+' '+(cy-3.75)+'Z" fill="#2b2b2b" stroke="#000" stroke-width="0.35"/>'+[X+3.75,X+40.75].map(x=>'<circle cx="'+x+'" cy="'+cy+'" r="1.6" fill="#f4f1ea" stroke="#555" stroke-width="0.3"/>').join('');
g+='<rect x="'+B+'" y="0" width="29.5" height="13" rx="1" fill="#1a1a1a" stroke="#000" stroke-width="0.4"/><rect x="'+(B+1.2)+'" y="2.3" width="6.6" height="8.4" rx="0.8" fill="#33302c"/><rect x="'+(B+14.2)+'" y="2.3" width="14" height="8.4" rx="0.8" fill="#33302c"/>';
g+='<circle cx="'+(B+4.5)+'" cy="'+cy+'" r="2.9" fill="#3d1414" stroke="#5a2b2b" stroke-width="0.3"/><circle cx="'+(B+24.2)+'" cy="'+cy+'" r="2.9" fill="#141f3d" stroke="#2b3b5a" stroke-width="0.3"/>';
g+='<rect x="'+(B+9.7)+'" y="13" width="10.1" height="5.6" rx="0.4" fill="#f3efe6" stroke="#a9a193" stroke-width="0.25"/>'+[-2,0,2].map(d=>'<circle cx="'+(B+14.75+d)+'" cy="15.4" r="0.4" fill="#e0a11b"/>').join('')+['1','2','3'].map((n,k)=>'<text x="'+(B+14.75+(k-1)*2)+'" y="17.8" font-size="1.1" fill="#555" text-anchor="middle">'+n+'</text>').join('');
// fils : ils descendent à la verticale sous la prise (1 Vo jaune, 2 GND noir, 3 Vcc rouge), puis rejoignent la fiche Grove à gauche
g+=plugV(19);[[12.75,'#f2c230',23.6,r?12.5:6.5],[14.75,'#1b1b1b',24.8,r?6.5:12.5],[16.75,'#d32f2f',26,r?8.5:10.5]].forEach(([dx,c,yb,y0])=>{const xp=B+dx,d='M'+xp+' 18.4V'+(yb-3)+'Q'+xp+' '+yb+' '+(xp-3)+' '+yb+'H15C9.5 '+yb+' 10 '+y0+' 5.6 '+y0;g+='<path d="'+d+'" fill="none" stroke="#2a2a2a" stroke-width="0.95"/><path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="0.65"/>';});
return g+'<text x="'+(B+4.5)+'" y="12.2" font-size="1.2" fill="#aaa" text-anchor="middle">émetteur</text><text x="'+(B+24.2)+'" y="12.2" font-size="1.2" fill="#aaa" text-anchor="middle">récepteur</text><text x="'+(B+14.75)+'" y="1.7" font-size="1.3" fill="#bbb" text-anchor="middle">SHARP GP2Y0A41SK0F</text>';},
line3:()=>{const X=32,Y=3,C=['#f2c230','#f4f4f4','#1b1b1b','#d32f2f'],cx=X+33.5,px=k=>cx+(k-2)*2.54;let g='';
const fil=(y,x,c)=>{const d='M5.6 '+y+'C22 '+y+' '+(x-12)+' 43.6 '+x+' 36.5';g+='<path d="'+d+'" fill="none" stroke="#2a2a2a" stroke-width="0.95"/><path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="0.65"/>';};
[14,32].forEach(y=>{g+='<rect x="1.6" y="'+(y-4.5)+'" width="4" height="9" rx="0.4" fill="#f3efe6" stroke="#a9a193" stroke-width="0.25"/>';});
fil(17,px(0),C[3]);fil(11,px(1),C[0]);fil(13,px(2),C[1]);fil(29,px(3),C[0]);fil(15,px(4),C[2]);
g+='<path d="M'+(X+3)+' '+Y+'H'+(X+64)+'L'+(X+67)+' '+(Y+3)+'V'+(Y+24.5)+'Q'+(X+67)+' '+(Y+27)+' '+(X+64.5)+' '+(Y+27)+'H'+(X+2.5)+'Q'+X+' '+(Y+27)+' '+X+' '+(Y+24.5)+'V'+(Y+3)+'Z" fill="#1b1d20" stroke="#000" stroke-width="0.4" stroke-linejoin="round"/>'+[4,63].map(x=>'<circle cx="'+(X+x)+'" cy="'+(Y+23)+'" r="1.6" fill="#fff"/>').join('');
g+='<text x="'+(X+3)+'" y="'+(Y+3.4)+'" font-size="2" fill="#cfd6db">Tracker Sensor</text>';
[11,34,57].forEach((x,k)=>{g+='<rect x="'+(X+x-6)+'" y="'+(Y+5.2)+'" width="3" height="1.6" rx="0.3" fill="#d9d4c7"/><rect x="'+(X+x+3)+'" y="'+(Y+5.2)+'" width="3" height="1.6" rx="0.3" fill="#d9d4c7"/><rect x="'+(X+x-6)+'" y="'+(Y+9.4)+'" width="3" height="1.6" rx="0.3" fill="#d9d4c7"/><circle cx="'+(X+x)+'" cy="'+(Y+14.6)+'" r="1.9" fill="#e53935" stroke="#8e1b17" stroke-width="0.3"/><text x="'+(X+x)+'" y="'+(Y+19.4)+'" font-size="2.6" fill="#fff" text-anchor="middle" font-weight="700">'+'LCR'[k]+'</text>';});
g+='<rect x="'+(X+15.5)+'" y="'+(Y+18.4)+'" width="6.4" height="6.4" rx="0.5" fill="#2a7fc9" stroke="#174a82" stroke-width="0.3"/><circle cx="'+(X+18.7)+'" cy="'+(Y+21.6)+'" r="1.7" fill="#d9dee2"/><path d="M'+(X+17.4)+' '+(Y+21.6)+'h2.6" stroke="#6f777e" stroke-width="0.5"/>';
g+='<rect x="'+(X+44)+'" y="'+(Y+19)+'" width="11" height="5" rx="0.4" fill="#26282b"/>';
g+='<rect x="'+(cx-6.6)+'" y="'+(Y+25.4)+'" width="13.2" height="2.6" fill="#0c0d0f" stroke="#555" stroke-width="0.2"/>';
['VCC','L','C','R','GND'].forEach((t,k)=>{g+='<path d="M'+px(k)+' '+(Y+26.4)+'v7.2" stroke="#d9a520" stroke-width="0.7"/><text x="'+px(k)+'" y="'+(Y+24.6)+'" font-size="1.25" fill="#fff" text-anchor="middle">'+t+'</text>';});
return g;},
light:()=>pcb(20,20)+plugV(20)+'<circle cx="13.8" cy="12.6" r="3.6" fill="#f1dcc0" stroke="#8a6a4a" stroke-width="0.35"/><path d="M11.6 11.2h4.4M11.6 12.6h4.4M11.6 14h4.4M16 11.2v1.4M11.6 12.6v1.4" stroke="#d9771e" stroke-width="0.35" fill="none"/><circle cx="14.6" cy="5.6" r="1.2" fill="#fff"/><path d="M14.6 3.4v.8M14.6 7v.8M12.4 5.6h.8M16 5.6h.8M13 4l.5.5M15.7 6.7l.5.5M16.2 4l-.5.5M13.5 6.7l-.5.5" stroke="#fff" stroke-width="0.35"/>',
irem:()=>pcb(20,20)+plugV(20)+'<circle cx="12.8" cy="9.6" r="3" fill="none" stroke="#fff" stroke-width="0.35"/><path d="M13 8.9h6M13 11.3h6" stroke="#b9c0c6" stroke-width="0.6"/><rect x="18.7" y="7.4" width="1.3" height="5.6" rx="0.3" fill="#3f4380"/><path d="M20 7.6h5.1a2.6 2.6 0 0 1 0 5.2H20z" fill="#5a5fa8" stroke="#34386e" stroke-width="0.3"/><path d="M21 8.7h4" stroke="#9da2dc" stroke-width="0.6" stroke-linecap="round"/><rect x="9.6" y="3.4" width="1.5" height="2.4" fill="#d8c9a8"/><rect x="12.4" y="3.4" width="2" height="2" fill="#1f2226"/><rect x="15.6" y="3.4" width="1.5" height="2.4" fill="#d8c9a8"/><rect x="11.4" y="14.6" width="1.4" height="2.4" fill="#1f2226"/><rect x="13.6" y="14.6" width="1.4" height="2.4" fill="#1f2226"/>',
irrec:()=>pcb(20,20)+plugV(20)+'<path d="M13 7.4a2.7 2.7 0 0 1 0 5.4z" fill="#3a3f45" stroke="#0e1012" stroke-width="0.25"/><rect x="9" y="6.7" width="4.2" height="6.8" rx="0.5" fill="#1f2226" stroke="#0e1012" stroke-width="0.3"/><path d="M10 7.8v4.6" stroke="#4a5058" stroke-width="0.5"/><rect x="8.8" y="3.4" width="1.4" height="2.4" fill="#d8c9a8"/><rect x="10.8" y="3.4" width="1.4" height="2.4" fill="#1f2226"/>',
led:()=>pcb(20,20)+plugV(20)+'<rect x="12.4" y="4" width="3.6" height="3.6" rx="0.5" fill="#f4f1ea"/><circle cx="14.2" cy="5.8" r="1.3" fill="#e8a23a"/><path d="M13.5 5.8h1.4M14.2 5.1v1.4" stroke="#7a4b00" stroke-width="0.3"/><circle cx="14.2" cy="13" r="3" fill="#d32f2f" stroke="#8e1b1b" stroke-width="0.35"/><circle cx="13.2" cy="12" r="0.8" fill="#ff8a80"/>',
pot:()=>pcb(20,20)+plugV(20)+'<circle cx="13.6" cy="10.5" r="5" fill="#b8c0c6" stroke="#5f666c" stroke-width="0.4"/><circle cx="13.6" cy="10.5" r="3.2" fill="#2e3236"/><rect x="13.1" y="7.6" width="1" height="3.4" rx="0.4" fill="#d9dee2"/><path d="M9.4 17.2a5.5 5.5 0 0 1 8.4 0" stroke="#fff" stroke-width="0.35" fill="none"/>',
temp:()=>pcb(20,20)+plugV(20)+'<path d="M15.6 11.8V15.6M16.8 11.8V15.6" stroke="#c9c9c9" stroke-width="0.4"/><ellipse cx="16.2" cy="10.4" rx="1.8" ry="2.2" fill="#5a3a22" stroke="#2d1c10" stroke-width="0.3"/><path d="M13 4.2v6.2" stroke="#fff" stroke-width="0.9" stroke-linecap="round"/><circle cx="13" cy="11.6" r="1.5" fill="#fff"/>',
irdistd:()=>'<rect width="22" height="23.5" rx="0.4" fill="#c9ccd6" stroke="#5d6270" stroke-width="0.3"/>'+[[11,6.75],[11,16.75],[6,11.75],[16,11.75]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="1.5" fill="#f7f8fa" stroke="#5d6270" stroke-width="0.25"/>').join('')+
'<rect width="22" height="1.4" fill="#8b91a3" stroke="#5d6270" stroke-width="0.3"/><rect y="22.1" width="22" height="1.4" fill="#8b91a3" stroke="#5d6270" stroke-width="0.3"/>'+[2,5,16,19].map(x=>'<rect x="'+x+'" y="1.4" width="1" height="0.7" fill="#8b91a3"/><rect x="'+x+'" y="21.4" width="1" height="0.7" fill="#8b91a3"/>').join('')+
[['#1b1b1b',-0.93],['#d32f2f',-0.31],['#f4f4f4',0.31],['#f2c230',0.93]].map(([c,o])=>{const d='M0 '+(11.75+o)+'C4 '+(11.75+o)+' 6 '+(11.75+o*3.2)+' 10 '+(11.75+o*3.2);return '<path d="'+d+'" fill="none" stroke="#2a2a2a" stroke-width="0.85"/><path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="0.58"/>';}).join('')+'<rect x="12.6" y="6.7" width="4.7" height="10.1" rx="0.4" fill="#f3efe6" stroke="#a9a193" stroke-width="0.3"/><rect x="17.2" y="1.75" width="1.6" height="20" rx="0.2" fill="#1565c0" stroke="#0b3f7d" stroke-width="0.25"/><rect x="18.8" y="6.3" width="3" height="10.9" rx="0.4" fill="#17181b"/>',
irdist:()=>pcb(20,20)+plugV(20)+'<rect x="12.6" y="4.6" width="4.6" height="10.8" rx="0.5" fill="#17181b"/><circle cx="14.9" cy="7.4" r="1.5" fill="#3a3f4a" stroke="#6b7075" stroke-width="0.25"/><circle cx="14.9" cy="12.4" r="1.5" fill="#0c0d0f" stroke="#6b7075" stroke-width="0.25"/><rect x="9.2" y="9" width="1.6" height="2" rx="0.3" fill="#e53935"/>',
button:()=>pcb(20,20)+plugV(20)+'<rect x="9.8" y="5.8" width="8.4" height="8.4" rx="0.8" fill="#f1f1f1" stroke="#8f8f8f" stroke-width="0.35"/><circle cx="14" cy="10" r="2.6" fill="#1e88e5" stroke="#0d5aa8" stroke-width="0.35"/>'+[[10.8,6.8],[17.2,6.8],[10.8,13.2],[17.2,13.2]].map(([a,b])=>'<circle cx="'+a+'" cy="'+b+'" r="0.5" fill="#333"/>').join(''),
pir:()=>pcb(40,20)+plugV(20)+'<circle cx="27" cy="10" r="8" fill="#f5f5f5" stroke="#c4c4c4" stroke-width="0.4"/><path d="M27 2.6v14.8M20.6 6.3l12.8 7.4M20.6 13.7l12.8-7.4" stroke="#dcdcdc" stroke-width="0.35"/><circle cx="27" cy="10" r="3.2" fill="none" stroke="#dcdcdc" stroke-width="0.35"/><rect x="9" y="14.8" width="2.4" height="2.4" rx="0.3" fill="#f0c040"/><rect x="12.6" y="14.8" width="2.4" height="2.4" rx="0.3" fill="#f0c040"/>',
pirmini:()=>pcb(20,20)+plugV(20)+'<circle cx="13.6" cy="10" r="5.4" fill="#f5f5f5" stroke="#c4c4c4" stroke-width="0.4"/><path d="M13.6 4.8v10.4M9.1 7.4l9 5.2M9.1 12.6l9-5.2" stroke="#dcdcdc" stroke-width="0.3"/>',
buzzer:()=>pcb(20,20)+plugV(20)+'<circle cx="13.2" cy="10" r="5.8" fill="#1f2226" stroke="#0e1012" stroke-width="0.4"/><circle cx="13.2" cy="10" r="4.4" fill="none" stroke="#3a3f45" stroke-width="0.4"/><circle cx="13.2" cy="10" r="1" fill="#0e1012"/><text x="13.2" y="5.8" font-size="2.2" fill="#c8ccd0" text-anchor="middle">+</text>',
// relais : 42 × 20 mm vue de dessus (Gotronic 42 x 24 x 20, 24 = hauteur) ; carte 1×2 de 40 mm, le bornier à vis dépasse de 2 mm
relay:()=>pcb(40,20)+plugV(20)+'<rect x="8.6" y="2.25" width="19" height="15.5" rx="0.8" fill="#2a6fdb" stroke="#123d82" stroke-width="0.4"/><text x="18.1" y="9.6" font-size="2.6" fill="#e8f0ff" text-anchor="middle" font-weight="700">RELAIS</text><text x="18.1" y="13.2" font-size="2.1" fill="#e8f0ff" text-anchor="middle">10 A</text><circle cx="7" cy="17.6" r="0.9" fill="#e53935"/><rect x="29.5" y="3.5" width="10" height="13" rx="0.6" fill="#2e9e5b" stroke="#1b5e37" stroke-width="0.4"/>'+[6.8,13.2].map(y=>'<circle cx="34.1" cy="'+y+'" r="2.1" fill="#c9ced3" stroke="#7d848b" stroke-width="0.3"/><path d="M32.7 '+y+'h2.8" stroke="#5f666c" stroke-width="0.5"/>').join(''),
servocote:()=>'<rect x="1.6" y="17.5" width="4" height="9" rx="0.4" fill="#f3efe6"/>'+[-3,-1,1,3].map(d=>'<circle cx="3.6" cy="'+(22+d)+'" r="0.45" fill="#e0a11b"/>').join('')+
'<path d="M5.6 21.2H19" stroke="#f0a020" stroke-width="0.6"/><path d="M5.6 22H19" stroke="#c62828" stroke-width="0.6"/><path d="M5.6 22.8H19" stroke="#6d4c2f" stroke-width="0.6"/>'+
'<rect x="33.4" y="0" width="3.2" height="2.4" rx="0.3" fill="#f5f5f5" stroke="#9e9e9e" stroke-width="0.3"/><rect x="29" y="2" width="12" height="4" rx="1" fill="#1976d2" stroke="#0d5aa7" stroke-width="0.4"/>'+
'<rect x="19" y="5.4" width="22.5" height="22.6" rx="0.8" fill="#1e88e5" stroke="#0d5aa7" stroke-width="0.4"/><rect x="14" y="10" width="32" height="2.6" rx="0.4" fill="#1e88e5" stroke="#0d5aa7" stroke-width="0.4"/>'+
'<rect x="21.5" y="14.5" width="17.5" height="11.5" rx="0.6" fill="#d9a400"/><text x="30.2" y="20.6" font-size="3" fill="#302d2b" text-anchor="middle" font-weight="700">180°</text>',
servo:()=>servoSVG('#1e88e5','#0d5aa7',false,22,12.5),
cservo:()=>servoSVG('#2440d0','#12227e',true,23,12),
servostd:()=>servoStdDessusSVG(false),
cservostd:()=>servoStdDessusSVG(true),
// cordon du servomoteur : du dessous de la platine jusqu'à la prise, en bas à gauche
train:()=>{let g='<rect x="1.6" y="100.5" width="4" height="9" rx="0.4" fill="#f3efe6" stroke="#a9a193" stroke-width="0.25"/>'+[-3,-1,1,3].map(d=>'<circle cx="3.6" cy="'+(105+d)+'" r="0.45" fill="#e0a11b"/>').join('');
[['#f0a020',-0.9],['#c62828',0],['#6d4c2f',0.9]].forEach(([c,d])=>{g+='<path d="M5.6 '+(105+d)+'H'+(88-d)+'Q'+(92-d)+' '+(105+d)+' '+(92-d)+' '+(101-d)+'V40" fill="none" stroke="'+c+'" stroke-width="0.9"/>';});
return g+'<g transform="translate(4 2)">'+trainAvantSVG(false)+'</g>';},
disp4:()=>{let g=pcb(40,20)+plugV(20)+'<rect x="8.4" y="2.4" width="30" height="15.2" rx="0.8" fill="#151515" stroke="#000" stroke-width="0.4"/>';
// 4 chiffres 7 segments (allumés : 12:34), segments éteints en rouge sombre
const SEG={a:[0.6,0,3.3,0.8],b:[3.9,0.6,0.8,4.2],c:[3.9,5.6,0.8,4.2],d:[0.6,9.4,3.3,0.8],e:[-0.2,5.6,0.8,4.2],f:[-0.2,0.6,0.8,4.2],g:[0.6,4.7,3.3,0.8]};
const ON={1:'bc',2:'abged',3:'abgcd',4:'fgbc'};
[1,2,3,4].forEach((dgt,k)=>{const x=11+k*6.6+(k>1?1.5:0),y=4.9;Object.keys(SEG).forEach(sg=>{const [sx,sy,w,h]=SEG[sg];g+='<rect x="'+(x+sx)+'" y="'+(y+sy)+'" width="'+w+'" height="'+h+'" rx="0.3" fill="'+(ON[dgt].includes(sg)?'#ff3b30':'#3a1212')+'"/>';});});
return g+'<circle cx="24.6" cy="8.1" r="0.55" fill="#ff3b30"/><circle cx="24.6" cy="11.9" r="0.55" fill="#ff3b30"/>';},
mdrv:()=>{let g=pcb(60,40)+plugV(40);
const term=(x,y,l1,l2)=>'<rect x="'+x+'" y="'+y+'" width="9" height="10" rx="0.6" fill="#2e9e5b" stroke="#1b5e37" stroke-width="0.4"/>'+[2.6,7.4].map(d=>'<circle cx="'+(x+4.5)+'" cy="'+(y+d)+'" r="1.9" fill="#c9ced3" stroke="#7d848b" stroke-width="0.3"/><path d="M'+(x+3.2)+' '+(y+d)+'h2.6" stroke="#5f666c" stroke-width="0.5"/>').join('')+'<text x="'+(x-0.8)+'" y="'+(y+3.4)+'" font-size="1.9" fill="#fff" text-anchor="end">'+l1+'</text><text x="'+(x-0.8)+'" y="'+(y+8.2)+'" font-size="1.9" fill="#fff" text-anchor="end">'+l2+'</text>';
// bornier Power In tourné de 90° : entrées des fils vers le bord de la carte (indication de l'enseignant)
g+='<rect x="16.5" y="1.2" width="10" height="9" rx="0.6" fill="#2e9e5b" stroke="#1b5e37" stroke-width="0.4"/>'+[19.1,23.9].map(x=>'<rect x="'+(x-1.3)+'" y="0.6" width="2.6" height="1.6" rx="0.3" fill="#1b5e37"/><circle cx="'+x+'" cy="5.9" r="1.9" fill="#c9ced3" stroke="#7d848b" stroke-width="0.3"/><path d="M'+(x-1.3)+' 5.9h2.6" stroke="#5f666c" stroke-width="0.5"/>').join('')+'<text x="19.1" y="12.6" font-size="1.9" fill="#fff" text-anchor="middle">VM</text><text x="23.9" y="12.6" font-size="1.9" fill="#fff" text-anchor="middle">GND</text><text x="21.5" y="15.6" font-size="2" fill="#fff" text-anchor="middle">Power In</text>';
g+=term(49,2.5,'B1','B2')+term(49,27.5,'A1','A2')+'<text x="53.5" y="16.4" font-size="1.8" fill="#fff" text-anchor="middle">Moteur B</text><text x="53.5" y="26.2" font-size="1.8" fill="#fff" text-anchor="middle">Moteur A</text>';
[0,1,2,3].forEach(k=>{g+='<rect x="'+(56.2)+'" y="'+(17.6+k*1.3)+'" width="1" height="0.9" fill="#e0a11b"/>';});
g+='<rect x="15" y="18" width="10" height="9" rx="0.5" fill="#26282b"/><text x="20" y="31" font-size="1.8" fill="#fff" text-anchor="middle">MCU</text><rect x="30" y="18" width="10" height="9" rx="0.5" fill="#26282b"/><text x="35" y="31" font-size="1.8" fill="#fff" text-anchor="middle">TB6612FNG</text>';
[[33,5],[33,11],[38,33]].forEach(([x,y])=>{g+='<circle cx="'+x+'" cy="'+y+'" r="2.6" fill="#2b2b2b" stroke="#777" stroke-width="0.3"/>';});
return g+'<text x="9.5" y="37.6" font-size="2" fill="#fff">I2C · 0x14</text>';},
pca:()=>{let g=plugV(28);
// câble Grove → 4 fils : jaune SCL, blanc SDA, rouge VCC, noir GND (ordre des broches de la carte : GND, OE, SCL, SDA, VCC, V+)
[['#111',11,8.4],['#d32f2f',13,18.6],['#fff',15,16],['#f0b400',17,13.5]].forEach(([c,a,b])=>{const d='M5.6 '+a+'C12 '+a+' 14 '+b+' 21.6 '+b;if(c==='#fff')g+='<path d="'+d+'" fill="none" stroke="#8a9096" stroke-width="1"/>';g+='<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="0.7"/>';});
g+='<rect x="20" y="1.3" width="62.5" height="25.4" rx="1.8" fill="#1f4fa3" stroke="#12326b" stroke-width="0.4"/>'+[[23.3,4.5],[79.2,4.5],[23.3,23.5],[79.2,23.5]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.4" fill="#fff"/>').join('');
['GND','OE','SCL','SDA','VCC','V+'].forEach((t,k)=>{const y=8.4+k*2.54;g+='<rect x="20.8" y="'+(y-0.8)+'" width="1.6" height="1.6" fill="#e0a11b"/><text x="23.2" y="'+(y+0.6)+'" font-size="1.7" fill="#fff">'+t+'</text>';});
g+='<rect x="46" y="0.6" width="10" height="7.6" rx="0.6" fill="#2e9e5b" stroke="#1b5e37" stroke-width="0.4"/>'+[48.6,53.4].map(x=>'<circle cx="'+x+'" cy="4.4" r="1.7" fill="#c9ced3" stroke="#7d848b" stroke-width="0.3"/><path d="M'+(x-1.2)+' 4.4h2.4" stroke="#5f666c" stroke-width="0.5"/>').join('')+'<text x="45.2" y="5.2" font-size="1.9" fill="#fff" text-anchor="end">V+</text><text x="56.8" y="5.2" font-size="1.9" fill="#fff">GND</text>';
g+='<rect x="47.5" y="9.6" width="7" height="3.6" rx="0.3" fill="#26282b"/><text x="57" y="12.3" font-size="2" fill="#fff">PCA9685 · 0x40</text>';
for(let n=0;n<16;n++){const x=29.2+Math.floor(n/4)*12.3+(n%4)*2.7;g+='<text x="'+x+'" y="16.2" font-size="1.8" fill="#fff" text-anchor="middle">'+n+'</text>'+['#f0b400','#d32f2f','#151515'].map((c,k)=>'<rect x="'+(x-1.1)+'" y="'+(17+k*2.7)+'" width="2.2" height="2.4" fill="'+c+'"/><rect x="'+(x-0.4)+'" y="'+(17.8+k*2.7)+'" width="0.8" height="0.8" fill="#f3e2ad"/>').join('');}
return g;},
relayp:()=>{let g='<g transform="translate(0 26)">'+DRAW.relay()+'</g>';
// pompe PM3V couchée, vue de dessus, d'après le plan coté fourni par l'enseignant : corps Ø 27 × 58,1 mm
// (bloc moteur 30,8 mm + tête de pompe 27,3 mm), cosses côté moteur (4 mm), entrée dans l'axe Ø 4,3 × 6,3 mm, sortie verticale Ø 4,3 à 22,5 mm de la face avant
g+='<rect x="46" y="9.6" width="4.4" height="1.8" rx="0.4" fill="#c9a227"/><rect x="46" y="15.6" width="4.4" height="1.8" rx="0.4" fill="#c9a227"/>';
g+='<rect x="50" y="0" width="30.8" height="27" rx="2" fill="#2b2e33" stroke="#111" stroke-width="0.4"/><path d="M50 4.5h30.8M50 22.5h30.8" stroke="#3d4248" stroke-width="0.6"/>';
g+='<rect x="80.8" y="0" width="27.3" height="27" rx="1.5" fill="#e8eaec" stroke="#8a9096" stroke-width="0.4"/><rect x="104.6" y="-0.4" width="3.5" height="27.8" rx="0.8" fill="#d2d6da" stroke="#8a9096" stroke-width="0.4"/>';
g+='<rect x="108.1" y="11.35" width="6.3" height="4.3" rx="0.6" fill="#d2d6da" stroke="#8a9096" stroke-width="0.35"/>';
g+='<circle cx="85.6" cy="13.5" r="3.6" fill="#d2d6da" stroke="#8a9096" stroke-width="0.35"/><circle cx="85.6" cy="13.5" r="2.15" fill="#f6f7f8" stroke="#8a9096" stroke-width="0.35"/><circle cx="85.6" cy="13.5" r="1.1" fill="#9aa1a8"/>';
g+='<text x="65.4" y="12.4" font-size="3.2" fill="#fff" text-anchor="middle" font-weight="700">Pompe PM3V</text><text x="65.4" y="17.2" font-size="2.2" fill="#9fd3ff" text-anchor="middle">à plonger dans l\'eau</text>';
g+='<text x="96" y="20.6" font-size="2" fill="#5f666c" text-anchor="middle">sortie ↑</text><text x="111.2" y="9.6" font-size="1.9" fill="#5f666c" text-anchor="middle">entrée</text>';
// coupleur 2 piles AA d'après le plan coté fourni par l'enseignant : 53 × 38 × 13 mm, piles côte à côte ;
// piles AA de 50,5 × Ø 14,5 mm dessinées en relief (dégradé), montées tête-bêche (en série) : plot + d'un côté, ressort côté −
g+='<defs><linearGradient id="vbCellBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1c1c"/><stop offset=".32" stop-color="#6b6b6b"/><stop offset=".5" stop-color="#3a3a3a"/><stop offset="1" stop-color="#121212"/></linearGradient>'+
'<linearGradient id="vbCellTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5a12"/><stop offset=".32" stop-color="#f3cf6a"/><stop offset=".55" stop-color="#c99a2a"/><stop offset="1" stop-color="#5e440c"/></linearGradient>'+
'<linearGradient id="vbCellMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d9399"/><stop offset=".4" stop-color="#f2f4f6"/><stop offset="1" stop-color="#7c8288"/></linearGradient></defs>';
g+='<rect x="46" y="33" width="53" height="38" rx="1.5" fill="#262626" stroke="#000" stroke-width="0.4"/><rect x="47.2" y="34.6" width="50.6" height="16.6" rx="1" fill="#141414"/><rect x="47.2" y="52.8" width="50.6" height="16.6" rx="1" fill="#141414"/>';
const cell=(y,plusRight)=>{const x0=47.6,L=50.5,cy=y+7.25;let c='';
// corps (49,5 mm) + plot positif (Ø 5,5 × 1 mm) ; la partie dorée est du côté +
const bx=plusRight?x0:x0+1;c+='<rect x="'+bx+'" y="'+y+'" width="'+(L-1)+'" height="14.5" rx="1.6" fill="url(#vbCellBody)"/>';
c+='<rect x="'+(plusRight?bx+L-1-15:bx)+'" y="'+y+'" width="15" height="14.5" rx="1.6" fill="url(#vbCellTop)"/>';
c+='<rect x="'+(plusRight?x0+L-1:x0)+'" y="'+(cy-2.75)+'" width="1" height="5.5" rx="0.4" fill="url(#vbCellMetal)"/>';
c+='<rect x="'+(plusRight?bx:bx+L-1-0.8)+'" y="'+(y+0.6)+'" width="0.8" height="13.3" rx="0.3" fill="url(#vbCellMetal)"/>';
c+='<text x="'+(plusRight?bx+L-1-7.5:bx+7.5)+'" y="'+(cy+1.4)+'" font-size="4" fill="#3b2a05" text-anchor="middle" font-weight="700">+</text><text x="'+(plusRight?bx+16:bx+L-1-16)+'" y="'+(cy+1.1)+'" font-size="3" fill="#d0d0d0" text-anchor="middle">AA 1,5 V</text>';
// ressort au contact du pôle −
const sx=plusRight?46.4:97.6;c+='<path d="M'+sx+' '+(cy-4)+'l'+(plusRight?1:-1)+' 1.3 '+(plusRight?-1:1)+' 1.3 '+(plusRight?1:-1)+' 1.3 '+(plusRight?-1:1)+' 1.3 '+(plusRight?1:-1)+' 1.3 '+(plusRight?-1:1)+' 1.3" fill="none" stroke="#c0c4c8" stroke-width="0.45"/>';
return c;};
g+=cell(35.6,true)+cell(53.8,false);
// piles en série : barrette métallique entre le + de la pile du haut et le − de la pile du bas ; bornes du coupleur à gauche
g+='<rect x="98.3" y="41" width="0.9" height="22" rx="0.3" fill="url(#vbCellMetal)"/><text x="44.4" y="66.2" font-size="3" fill="#d32f2f" font-weight="700" text-anchor="middle">+</text><text x="44.4" y="40.4" font-size="3.4" fill="#1a1a1a" font-weight="700" text-anchor="middle">−</text>';
// câblage du circuit de puissance : + du coupleur (pile du bas) → COM du relais ; NO du relais → cosse rouge de la pompe ; cosse noire de la pompe → − du coupleur (pile du haut)
g+='<path d="M38.6 39.2 H41 V61 H47.6" fill="none" stroke="#d32f2f" stroke-width="1.1" stroke-linejoin="round"/><path d="M38.6 32.8 H39.6 V10.5 H46" fill="none" stroke="#d32f2f" stroke-width="1.1" stroke-linejoin="round"/><path d="M46 16.5 H43 V42.85 H47.6" fill="none" stroke="#1a1a1a" stroke-width="1.1" stroke-linejoin="round"/>';
return g+'<text x="35" y="29" font-size="1.8" fill="#4a3029" text-anchor="middle">NO</text><text x="35" y="45.2" font-size="1.8" fill="#4a3029" text-anchor="middle">COM</text>';},
joy:()=>'<g transform="translate(0 3.75)">'+pcb(40,20)+'</g>'+plugV(27.5)+'<path d="M37 9.6v8.3M32.9 13.75h8.2M37 9.6l-0.9 1.2M37 9.6l0.9 1.2M37 17.9l-0.9-1.2M37 17.9l0.9-1.2M32.9 13.75l1.2-0.9M32.9 13.75l1.2 0.9M41.1 13.75l-1.2-0.9M41.1 13.75l-1.2 0.9" stroke="#fff" stroke-width="0.35" fill="none" opacity="0.85"/><circle cx="20.8" cy="13.75" r="13.7" fill="#2a2d31" stroke="#16181a" stroke-width="0.4"/><circle cx="20.8" cy="13.75" r="10.6" fill="#1d1f22" stroke="#3a3f45" stroke-width="0.5"/><circle cx="20.8" cy="13.75" r="8.6" fill="#24272b"/>',
ultra:()=>{let g='<rect width="50" height="25" rx="1.2" fill="#1565c0" stroke="#0d47a1" stroke-width="0.5"/>'+[[2.2,12.5],[33,2],[32,23]].map(([a,b])=>trou(a,b)).join('');
[12.8,37.2].forEach(cx=>{g+='<circle cx="'+cx+'" cy="11" r="7.8" fill="#c9ced2" stroke="#8d959b" stroke-width="0.4"/><circle cx="'+cx+'" cy="11" r="6.1" fill="#3b4045"/><path d="M'+(cx-5)+' 9h10M'+(cx-5.6)+' 11h11.2M'+(cx-5)+' 13h10M'+(cx-2)+' 5.5v11M'+cx+' 5v12M'+(cx+2)+' 5.5v11" stroke="#555b61" stroke-width="0.25"/>';});
g+='<text x="12" y="2.6" font-size="2.2" font-weight="bold" fill="#fff">T</text><text x="36.4" y="2.6" font-size="2.2" font-weight="bold" fill="#fff">R</text><text x="1.8" y="23.4" font-size="1.5" fill="#fff">Ultrasonic Ranger V2.0</text>';
g+='<rect x="20.5" y="18.2" width="9" height="6.8" rx="0.5" fill="#f3efe6" stroke="#a9a193" stroke-width="0.35"/>'+[22,24,26,28].map(x=>'<circle cx="'+x+'" cy="21.6" r="0.45" fill="#e0a11b"/>').join('');
g+=['GND','VCC','NC','SIG'].map((n,k)=>'<text transform="translate('+(22.4+k*2)+' 17.6) rotate(-90)" font-size="1" fill="#fff">'+n+'</text>').join('');
return g;}

,mkdrive:()=>{const X=24,Y=1,W=35.56,H=43.18,px=X+3.4,py=k=>Y+15.25+k*2.54,C={j:'#f2c230',b:'#f4f4f4',r:'#d32f2f',n:'#1b1b1b'};let g='';
// carte tournée d'un demi-tour (broches vers le shield Grove) : de haut en bas M2B, M2A, GND, 5VO, M1B, M1A
g+='<rect x="'+X+'" y="'+Y+'" width="'+W+'" height="'+H+'" rx="2.5" fill="#6a2c91" stroke="#3e1757" stroke-width="0.4"/>'+[[2.54,2.54],[33.02,2.54],[2.54,40.64],[33.02,40.64]].map(([a,b])=>'<circle cx="'+(X+a)+'" cy="'+(Y+b)+'" r="1.5" fill="#fff" stroke="#c9a6e0" stroke-width="0.4"/>').join('');
[34,12].forEach(y=>{g+='<rect x="1.6" y="'+(y-4.5)+'" width="4" height="9" rx="0.4" fill="#f3efe6" stroke="#a9a193" stroke-width="0.25"/>'+[-3,-1,1,3].map(d=>'<circle cx="3.6" cy="'+(y+d)+'" r="0.45" fill="#e0a11b"/>').join('');});
[[31,5,'j'],[33,4,'b'],[37,2,'n'],[9,1,'j'],[11,0,'b']].forEach(([y0,k,c])=>{const y=py(k),d='M5.6 '+y0+'C15 '+y0+' 12 '+y+' '+(X-3)+' '+y;g+='<path d="'+d+'" fill="none" stroke="#2a2a2a" stroke-width="0.95"/><path d="'+d+'" fill="none" stroke="'+C[c]+'" stroke-width="0.65"/><rect x="'+(X-4)+'" y="'+(y-1.1)+'" width="8" height="2.2" fill="#1d1d1d" stroke="#555" stroke-width="0.15"/>';});
['M2B','M2A','GND','5VO','M1B','M1A'].forEach((n,k)=>{g+='<circle cx="'+px+'" cy="'+py(k)+'" r="0.6" fill="#e8dca0"/><text x="'+(X+5.2)+'" y="'+(py(k)+0.7)+'" font-size="1.9" fill="#fff"'+(n==='5VO'?' fill-opacity="0.6"':'')+'>'+n+'</text>';});
g+='<rect x="'+(X+13)+'" y="'+(Y+13)+'" width="6" height="6" rx="0.6" fill="#26282b"/><rect x="'+(X+13)+'" y="'+(Y+24)+'" width="6" height="6" rx="0.6" fill="#26282b"/><rect x="'+(X+19.8)+'" y="'+(Y+17)+'" width="4" height="10" rx="0.4" fill="#26282b"/><circle cx="'+(X+20)+'" cy="'+(Y+33)+'" r="3" fill="#e6e6e6" stroke="#8c8c8c" stroke-width="0.4"/><text x="'+(X+14)+'" y="'+(Y+38.6)+'" font-size="2.4" font-weight="700" fill="#fff" text-anchor="middle">Maker Drive</text>';
[['M2B','M2A','#2b2d31',6.5,'Moteur B'],['VB−','VB+','#2e9e5b',16.7,'Batterie'],['M1B','M1A','#2b2d31',26.9,'Moteur A']].forEach(([a,b,c,y,t])=>{g+='<rect x="'+(X+26.6)+'" y="'+(Y+y)+'" width="8.4" height="10" rx="0.5" fill="'+c+'" stroke="#111" stroke-width="0.35"/>'+[2.5,7.5].map(d=>'<circle cx="'+(X+30.8)+'" cy="'+(Y+y+d)+'" r="1.7" fill="#c9ced3" stroke="#7d848b" stroke-width="0.3"/>').join('')+'<text x="'+(X+26)+'" y="'+(Y+y+3.1)+'" font-size="1.7" fill="#fff" text-anchor="end">'+a+'</text><text x="'+(X+26)+'" y="'+(Y+y+8.1)+'" font-size="1.7" fill="#fff" text-anchor="end">'+b+'</text>';});
return g+'<text x="'+(X+17)+'" y="'+(Y+5.6)+'" font-size="2" fill="#fff" text-anchor="middle">Moteur B = M2</text><text x="'+(X+17)+'" y="'+(Y+42)+'" font-size="2" fill="#fff" text-anchor="middle">Moteur A = M1</text>';}
// port : broches choisies par les cavaliers, dans l'ordre DIR1·PWM1·DIR2·PWM2 ; « ? » : cavalier pas encore choisi, cadre orange
,mdd10:port=>{const sel=String(port||'D8·D9·D12·D11').split('·');let g='<rect width="82.8" height="59.2" rx="1" fill="#1f2a86" stroke="#0f1650" stroke-width="0.5"/>';
const hd=(x1,x2,y)=>{let h='<rect x="'+x1+'" y="'+(y-1.2)+'" width="'+(x2-x1)+'" height="2.4" rx="0.3" fill="#17181b" stroke="#000" stroke-width="0.2"/>';for(let x=x1+1.27;x<x2-0.5;x+=2.54)h+='<rect x="'+(x-0.45)+'" y="'+(y-0.45)+'" width="0.9" height="0.9" fill="#5a5d63"/>';return h;};
g+=hd(12.8,38.2,5.3)+hd(39.9,60.2,5.3)+hd(22,42.3,54)+hd(44.9,60.1,54);
[[14.07,['SCL','SDA','AREF','GND','13','12','11','10','9','8'],8.6],[41.17,['7','6','5','4','3','2','1','0'],8.6],[23.27,['','IOREF','RST','3V3','5V','GND','GND','VIN'],52],[46.17,['A0','A1','A2','A3','A4','A5'],52]].forEach(([x0,l,y])=>l.forEach((n,k)=>{g+='<text transform="translate('+(x0+k*2.54+0.5)+' '+(y>50?y:y-1.6)+') rotate(-90)" font-size="1.4" fill="#fff" text-anchor="'+(y>50?'start':'end')+'">'+n+'</text>';}));
[[6.3,7.8],[6.3,51.4]].forEach(([x,y])=>{g+='<circle cx="'+x+'" cy="'+y+'" r="5.1" fill="#c9ced3" stroke="#6f767d" stroke-width="0.4"/><path d="M'+(x-4.6)+' '+(y-2.2)+'A5.1 5.1 0 0 1 '+(x+4.6)+' '+(y-2.2)+'z" fill="#2b2b2b"/>';});
[['M1A','M1B','#2b2d31',14.4,'Moteur A'],['VB+','VB−','#2e9e5b',24.6,'Batterie'],['M2A','M2B','#2b2d31',34.8,'Moteur B']].forEach(([a,b,c,y,t])=>{g+='<rect x="3.4" y="'+y+'" width="8.4" height="10" rx="0.5" fill="'+c+'" stroke="#111" stroke-width="0.35"/>'+[2.5,7.5].map(d=>'<circle cx="7.6" cy="'+(y+d)+'" r="1.8" fill="#c9ced3" stroke="#7d848b" stroke-width="0.3"/>').join('')+'<text x="12.6" y="'+(y+3.2)+'" font-size="1.8" fill="#fff">'+a+'</text><text x="12.6" y="'+(y+8.2)+'" font-size="1.8" fill="#fff">'+b+'</text><text x="22.6" y="'+(y+5.8)+'" font-size="2.3" font-weight="700" fill="#fff">'+t+'</text>';});
g+=[['+','#d32f2f',27.1],['−','#111',32.1]].map(([n,c,y])=>'<circle cx="18.9" cy="'+y+'" r="1.7" fill="'+c+'" stroke="#fff" stroke-width="0.3"/><text x="18.9" y="'+(y+1.05)+'" font-size="3" font-weight="700" fill="#fff" text-anchor="middle">'+n+'</text>').join('');
[[36,12.5],[36,22],[36,31.5],[36,41]].forEach(([x,y])=>{g+='<rect x="'+x+'" y="'+y+'" width="6.6" height="6.6" rx="0.4" fill="#26282b"/>';});
[[61.21,20.7],[61.21,48.64]].forEach(([x,y])=>{g+='<circle cx="'+x+'" cy="'+y+'" r="1.5" fill="#fff" stroke="#d9a520" stroke-width="0.5"/>';});
g+='<circle cx="58" cy="39" r="4" fill="#8f969c" stroke="#5f666c" stroke-width="0.4"/><text x="52" y="29.4" font-size="2.6" font-weight="700" fill="#fff" text-anchor="middle">2 × 10 A</text><text x="52" y="32.6" font-size="2" fill="#fff" text-anchor="middle">7 à 30 V</text>';
[['DIR 1',['D2','D4','D8'],11],['PWM 1',['D3','D5','D9'],22.5],['DIR 2',['D7','D12','D13'],35],['PWM 2',['D6','D10','D11'],46.5]].forEach(([t,l,y],n)=>{g+='<rect x="64.2" y="'+(y-5.2)+'" width="12.4" height="10.6" rx="0.6" fill="none" stroke="#fff" stroke-width="0.25"/><text x="70.4" y="'+(y-3)+'" font-size="1.9" font-weight="700" fill="#fff" text-anchor="middle">'+t+'</text>'+(sel[n]==='?'?'<rect x="63.8" y="'+(y-5.6)+'" width="13.2" height="11.4" rx="0.8" fill="#ff8a00" fill-opacity="0.25" stroke="#ff8a00" stroke-width="0.9"/><text x="61.6" y="'+(y+1.6)+'" font-size="5" font-weight="700" fill="#ff8a00" text-anchor="middle">?</text>':'');
 l.forEach((p,k)=>{const x=66.6+k*3.8,on=p===sel[n];g+=(on?'<rect x="'+(x-1.4)+'" y="'+(y-2.3)+'" width="2.8" height="4.6" rx="0.4" fill="#f2c230" stroke="#111" stroke-width="0.3"/>':'')+[-1.2,1.2].map(d=>'<rect x="'+(x-0.4)+'" y="'+(y+d-0.4)+'" width="0.8" height="0.8" fill="'+(on?'#6b5410':'#d9a520')+'"/>').join('')+'<text x="'+x+'" y="'+(y+4.6)+'" font-size="1.7" fill="'+(on?'#ffe27a':'#fff')+'" text-anchor="middle"'+(on?' font-weight="700"':'')+'>'+p+'</text><rect data-cav="'+n+':'+p+'" x="'+(x-1.9)+'" y="'+(y-2.5)+'" width="3.8" height="7.6" fill="transparent" style="cursor:pointer"><title>'+t+' : cavalier sur '+p+'</title></rect>';});});
[9,14,44,49].forEach(y=>{g+='<rect x="78" y="'+(y-1.5)+'" width="3.4" height="3" rx="0.4" fill="#e2e2e2" stroke="#8c8c8c" stroke-width="0.3"/>';});
return g;}
,mdrvm:()=>drvMotors('tt'),mdrvf:()=>drvMotors('fit'),mdrvw:()=>drvMotors('wt')
,microsw:()=>{ // vu de dessus, d'après les photos : boîtier 20 × 6,6 mm debout sur la carte, levier métallique au-dessus, galet côté connecteur (à 21 mm au-dessus de la carte) ; on appuie par le dessus
let g=pcb(40,20)+plugV(20)+['GND','VCC','NC','D1'].map((n,k)=>'<text x="8.4" y="'+(7.6+k*2)+'" font-size="1.4" fill="#fff">'+n+'</text>').join('');
g+='<rect x="18" y="6.2" width="20.2" height="6.6" rx="0.4" fill="#1f2226" stroke="#0e1012" stroke-width="0.35"/><path d="M34.8 6.4V12.6" stroke="#3a3e44" stroke-width="0.3"/>';
g+='<rect x="19.2" y="7.1" width="15.4" height="4.5" rx="0.3" fill="#d5dade" stroke="#7d848b" stroke-width="0.35"/><path d="M20 8.2H34" stroke="#f4f6f7" stroke-width="0.7"/>';
g+='<rect x="15.3" y="5.8" width="4.6" height="5.6" rx="1" fill="#b9c0c6" stroke="#5f666c" stroke-width="0.4"/><path d="M16.6 6.2V11M18.6 6.2V11" stroke="#8a9197" stroke-width="0.35"/><path d="M17.3 6.2V11" stroke="#f4f6f7" stroke-width="0.6"/>';
return g+'<text x="24" y="17.2" font-size="2" fill="#fff" text-anchor="middle">Micro Switch</text>';}
,switch:()=>pcb(20,20)+plugV(20)+'<rect x="8.4" y="7" width="11" height="6" rx="0.8" fill="#c9ced3" stroke="#7d848b" stroke-width="0.35"/><rect x="9.4" y="8" width="4" height="4" rx="0.5" fill="#1f2226"/><text x="8.6" y="5.8" font-size="1.6" fill="#fff">MARCHE</text><text x="18.8" y="15.8" font-size="1.6" fill="#fff" text-anchor="end">ARRÊT</text>'
,touch:()=>pcb(20,20)+plugV(20)+'<circle cx="13.4" cy="10" r="5.6" fill="#e0a11b" stroke="#a87410" stroke-width="0.4"/><circle cx="13.4" cy="10" r="3.6" fill="none" stroke="#f6d27a" stroke-width="0.5"/><circle cx="13.4" cy="10" r="1.6" fill="#f6d27a"/><text x="13.4" y="17.8" font-size="1.7" fill="#fff" text-anchor="middle">TOUCH</text>'
,water:()=>{let g=pcb(40,20)+plugV(20)+'<rect x="8.6" y="8.4" width="2.4" height="1.4" rx="0.3" fill="#26282b"/>';for(let k=0;k<9;k++){const y=4.6+k*1.35;g+='<path d="M14.6 '+y.toFixed(2)+'H37.4" stroke="#e7eaee" stroke-width="0.6" stroke-linecap="round"/><circle cx="13.4" cy="'+y.toFixed(2)+'" r="0.4" fill="#0d47a1" stroke="#e7eaee" stroke-width="0.2"/>';}return g+'<text x="10" y="16.6" font-size="1.6" fill="#fff" text-anchor="middle">Water</text>';}
,moist:()=>{const r=R_OR,A=t=>'A'+r+' '+r+' 0 0 1 ';let g='<path d="M0 0H'+(10-r)+A()+(10+r)+' 0H88L95 10L88 20H'+(10+r)+A()+(10-r)+' 20H0Z" fill="#1a6fb5" stroke="#0d4a80" stroke-width="0.45" stroke-linejoin="round"/>'+trou(10,0)+trou(10,20)+plugV(20);
g+='<rect x="12" y="2.6" width="4.6" height="4.2" rx="0.4" fill="#1f2226"/><rect x="12" y="13.2" width="4.6" height="4.2" rx="0.4" fill="#1f2226"/><text x="14.3" y="10.6" font-size="1.3" fill="#fff" text-anchor="middle">NE555</text><path d="M23.5 2.5V17.5" stroke="#f2a33a" stroke-width="0.6"/><text x="25" y="18.8" font-size="1.5" fill="#f6d9a8">enfoncer jusqu’ici</text><path d="M27 4.5H82Q87 4.5 87 10Q87 15.5 82 15.5H27" fill="none" stroke="#5aa2dd" stroke-width="0.5"/><text x="56" y="10.9" font-size="2.2" fill="#e3f0fb" text-anchor="middle">Capacitive Moisture Sensor</text>';
return g;}
,sound:()=>pcb(20,20)+plugV(20)+'<circle cx="13.6" cy="9" r="4.4" fill="#2b2b2b" stroke="#111" stroke-width="0.4"/><circle cx="13.6" cy="9" r="3" fill="#3a3a3a"/>'+[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1],[0,0]].map(([a,b])=>'<circle cx="'+(13.6+a)+'" cy="'+(9+b)+'" r="0.42" fill="#777"/>').join('')+'<text x="13.6" y="15.8" font-size="1.5" fill="#fff" text-anchor="middle">SOUND</text>'
,dht:()=>pcb(40,20)+plugV(20)+'<rect x="15" y="2.8" width="21" height="14.4" rx="1.2" fill="#f4f4f2" stroke="#a9a9a5" stroke-width="0.4"/>'+[0,1,2,3,4,5].map(r=>[0,1,2,3,4,5,6,7].map(c=>'<rect x="'+(16.6+c*2.3)+'" y="'+(4.2+r*2.1)+'" width="1.4" height="1.2" fill="#c9cbc7"/>').join('')).join('')+'<text x="31" y="19.1" font-size="1.6" fill="#fff" text-anchor="middle">DHT22</text>'
,lcd:()=>{let g=bordGrove(80,40,trousGrove(80,40).map(([x,y,t])=>[x,y,t==='o'?'d':'o']));
g+='<rect x="2.4" y="4" width="71" height="25" rx="1" fill="#1d1f22"/><rect x="73.4" y="7" width="3.4" height="19" fill="#9aa0a6"/><rect x="7" y="7.4" width="63" height="18.4" rx="0.6" fill="#7ec8e3"/>';
g+='<text x="10" y="15.4" font-size="5.5" font-family="monospace" fill="#103a52">Bonjour !</text><text x="10" y="23.4" font-size="5.5" font-family="monospace" fill="#103a52">Temp 21.5°C</text>';
g+='<rect x="14" y="29.6" width="10.6" height="9.8" rx="0.5" fill="#f3efe6" stroke="#a9a193" stroke-width="0.35"/><rect x="14" y="31" width="3" height="7" fill="#e4ded2"/>'+[-3,-1,1,3].map(d=>'<circle cx="22.6" cy="'+(34.5+d)+'" r="0.45" fill="#e0a11b"/>').join('')+['GND','VCC','SDA','SCL'].map((n,k)=>'<text x="25.4" y="'+(32+k*2)+'" font-size="1.45" fill="#fff">'+n+'</text>').join('');
return g+'<text x="47.5" y="37.8" font-size="2" fill="#fff" font-weight="700">Grove-LCD RGB Backlight V4.0</text>';}
,ruban:()=>{let g='<rect x="0" y="4" width="8" height="12" rx="1" fill="#2b2f36"/>'+plugV(20)+'<rect x="8" y="5" width="72" height="10" rx="1.5" fill="#f7f7f2" stroke="#b9b9ae" stroke-width="0.3"/>';['#e53935','#fb8c00','#fdd835','#43a047','#00acc1','#1e88e5','#8e24aa','#ec407a'].forEach((c,k)=>{g+='<rect x="'+(11.5+k*8.4)+'" y="7.5" width="5" height="5" rx="0.6" fill="#fff" stroke="#c9c9c0" stroke-width="0.3"/><circle cx="'+(14+k*8.4)+'" cy="10" r="1.7" fill="'+c+'"/>';});return g+'<text x="44" y="18.6" font-size="2" fill="#4a4a44" text-anchor="middle">30 DEL · 1 m (dessiné replié)</text>';},ledbar:()=>{let g=pcb(40,20)+plugV(20);for(let k=0;k<10;k++){const n=10-k,c=n===10?'#e53935':n===9?'#fdd835':'#43a047';g+='<rect x="'+(9.4+k*2.8)+'" y="5" width="2" height="10" rx="0.3" fill="'+c+'"'+(n<=7?'':' fill-opacity="0.3"')+' stroke="#0e1012" stroke-width="0.2"/>';}return g+'<text x="35.6" y="18.3" font-size="1.6" fill="#fff" text-anchor="middle">n° 1</text><text x="11" y="18.3" font-size="1.6" fill="#fff" text-anchor="middle">10</text>';}
,rfid:()=>{let g='<g transform="translate(0 6.5)">'+pcb(40,20)+plugV(20);
g+='<rect x="15" y="5" width="9" height="9" rx="0.6" fill="#26282b"/><text x="19.5" y="16.8" font-size="1.7" fill="#fff" text-anchor="middle">125 kHz</text>';
g+='<rect x="30" y="3" width="6" height="5.5" rx="0.5" fill="#f3efe6" stroke="#a9a193" stroke-width="0.3"/><circle cx="31.9" cy="5.75" r="0.5" fill="#e0a11b"/><circle cx="34.1" cy="5.75" r="0.5" fill="#e0a11b"/><text x="33" y="11" font-size="1.6" fill="#fff" text-anchor="middle">antenne</text>';
g+='<text x="31" y="17.6" font-size="1.6" fill="#fff" text-anchor="middle">UART / Wiegand</text></g>';
// antenne plate 43 × 33 mm : bobine de fil de cuivre sous film
g+='<rect x="46" y="0" width="43" height="33" rx="3" fill="#f4e7c8" stroke="#b07a2a" stroke-width="0.5"/>';
[2.2,3.6,5].forEach(d=>{g+='<rect x="'+(46+d)+'" y="'+d+'" width="'+(43-2*d)+'" height="'+(33-2*d)+'" rx="'+Math.max(0.6,3-d/2)+'" fill="none" stroke="#c4802b" stroke-width="0.7"/>';});
g+='<text x="67.5" y="15.6" font-size="2.6" fill="#7a4c12" text-anchor="middle" font-weight="700">Antenne RFID</text><text x="67.5" y="19.6" font-size="2" fill="#7a4c12" text-anchor="middle">badges 125 kHz · 7 cm max.</text>';
g+='<path d="M33 12.2C40 12.2 40 4 48.2 4" stroke="#c4802b" stroke-width="0.6" fill="none"/><path d="M35 12.2C42 12.2 42 7 49.6 7" stroke="#c4802b" stroke-width="0.6" fill="none"/>';
return g;}
};

// contrôleur I²C + batterie LiPo 2S + deux moteurs (vue de dessus, 1 unité = 1 mm)
// moteurs : TT jaune à réducteur (cotes usuelles 70 × 22,5 × 18,8, axe double 37,5) ; FIT0564 (Gotronic : 49 × 12 × 15,5 mm, axe Ø 3 × 10 mm à méplat) ;
// WT751 (Gotronic : Ø 25 × 54 mm, axe Ø 4 × 10 mm à méplat). LiPo 2S 7,4 V 1000 mAh (réf. VPLP009F : 67,5 × 34,6 × 12,7 mm, prise JST-RCY, équilibrage XH).
// batterie LiPo 2S 1000 mAh 25C (réf. VPLP009F, 67,5 × 34,6 mm) vue de dessus, sans les fils ; miroir : côté des fils à droite. Utilisée aussi par VauMaker.
function lipoBleueCorps(miroir){const T=x=>miroir?67.5-x:x;
let g='<defs><linearGradient id="mdNoir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0c0d"/><stop offset=".14" stop-color="#4a4c50"/><stop offset=".4" stop-color="#222326"/><stop offset="1" stop-color="#08080a"/></linearGradient><linearGradient id="mdBleu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fc6f2"/><stop offset=".5" stop-color="#2a93d8"/><stop offset="1" stop-color="#0d5fae"/></linearGradient></defs>';
g+='<g'+(miroir?' transform="translate(67.5 0) scale(-1 1)"':'')+'><rect width="67.5" height="34.6" rx="2.6" fill="url(#mdNoir)" stroke="#000" stroke-width="0.4"/><path d="M0.4 6Q8.5 7 9 17.3Q8.5 27.6 0.4 28.6z" fill="#aeb9b8" stroke="#6f7a79" stroke-width="0.3"/>';
for(let y=8;y<28;y+=1.9)g+='<path d="M0.6 '+y.toFixed(1)+'H'+(8.6-Math.pow((y-17.3)/6.2,2)).toFixed(1)+'" stroke="#eef3f2" stroke-width="0.7"/>';
g+='<rect x="14" y="3.2" width="50" height="31.2" fill="url(#mdBleu)"/><path d="M14 30C30 18 46 30 64 12V16C48 32 32 22 14 33z" fill="#fff" fill-opacity="0.2"/><path d="M14 10C32 4 48 12 64 4" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="0.5"/></g>';
return g+'<text x="'+T(39)+'" y="19.2" font-size="12" font-weight="bold" text-anchor="middle" fill="#111" stroke="#fff" stroke-width="1.1" paint-order="stroke" letter-spacing="0.4">1000</text><text x="'+T(39)+'" y="25" font-size="3.4" font-weight="bold" text-anchor="middle" fill="#fff">mAh · LiPo 2S</text><text x="'+T(39)+'" y="30.4" font-size="3.6" font-weight="bold" font-style="italic" text-anchor="middle" fill="#fff">7,4 V · 25C</text>';}
function drvMotors(kind){const DY=42;let g='<g transform="translate(0 '+DY+')">'+DRAW.mdrv()+'</g>';
// batterie LiPo 2S au-dessus du contrôleur, à la cote (67,5 × 34,6 mm)
const wire=(x1,y1,x2,y2,c,k)=>{const d=k===undefined?'M'+x1+' '+y1+'C'+(x1+12)+' '+y1+' '+(x2-5)+' '+y2+' '+x2+' '+y2:'M'+x1+' '+y1+'C'+(x1+k)+' '+(y1+8)+' '+(x2-7)+' '+y2+' '+x2+' '+y2;return '<path d="'+d+'" stroke="#2a2a2a" stroke-width="1.05" fill="none" stroke-linecap="round"/><path d="'+d+'" stroke="'+c+'" stroke-width="0.75" fill="none" stroke-linecap="round"/>';};
// fils de la LiPo : sortent à droite, passent entre la batterie et la carte par la prise JST rouge, puis entrent dans le bornier (VM rouge, GND noir)
const fl=(d,c)=>'<path d="'+d+'" stroke="#2a2a2a" stroke-width="1.15" fill="none" stroke-linecap="round"/><path d="'+d+'" stroke="'+c+'" stroke-width="0.85" fill="none" stroke-linecap="round"/>';
g+=fl('M64 27.6C71.2 27.6 71.2 39.3 62 39.3H30C25 39.3 23.9 40.6 23.9 '+(DY+1.2),'#1b1b1b')+fl('M64 29.6C69.2 29.6 69.2 37.3 62 37.3H27C21 37.3 19.1 39 19.1 '+(DY+1.2),'#d32f2f');
g+='<rect x="40" y="35.8" width="9" height="5" rx="0.6" fill="#c81e1e" stroke="#7f1010" stroke-width="0.3"/><path d="M44.5 35.8v5" stroke="#7f1010" stroke-width="0.35"/><text x="54" y="36.5" font-size="1.6" fill="#77716c" text-anchor="middle">prise JST</text>';
g+=fl('M64 7C69 7 70 7.6 73 7.6','#1b1b1b')+fl('M64 9C69 9 70 9.6 73 9.6','#2456c4')+fl('M64 11C69 11 70 11.6 73 11.6','#d32f2f')+'<rect x="72.6" y="5" width="6.6" height="9.4" rx="0.7" fill="#f4f4f2" stroke="#a9a9a5" stroke-width="0.3"/>'+[7.6,9.6,11.6].map(v=>'<rect x="76.8" y="'+(v-0.5)+'" width="1.8" height="1" fill="#55585c"/>').join('')+'<text x="76" y="17" font-size="1.6" fill="#77716c" text-anchor="middle">équilibrage</text>';
g+=lipoBleueCorps(true);
// moteurs : bornes côté contrôleur (x = 72)
const motor=(y0,lab)=>{let m='<g transform="translate(80 '+y0+')">',t1,t2;
 if(kind==='tt'){m+='<rect x="0" y="1.85" width="25" height="18.8" rx="2.5" fill="#c3c8cd" stroke="#7d848b" stroke-width="0.4"/><path d="M4 1.85v18.8M21 1.85v18.8" stroke="#a3a9af" stroke-width="0.5"/>';
  m+='<rect x="25" y="0" width="45" height="22.5" rx="1.4" fill="#f2c230" stroke="#b8901c" stroke-width="0.45"/><rect x="31" y="-3" width="6" height="3.2" rx="0.6" fill="#f2c230" stroke="#b8901c" stroke-width="0.4"/>';
  m+='<rect x="56.4" y="-7.5" width="5.4" height="37.5" rx="1" fill="#f7f7f5" stroke="#a9a9a3" stroke-width="0.4"/><rect x="57.6" y="-7.5" width="3" height="37.5" fill="#e6e6e1"/>';
  m+='<text x="44" y="12.6" font-size="2.6" fill="#5b4510" text-anchor="middle" font-weight="700">'+lab+'</text><text x="12.5" y="12.2" font-size="2" fill="#4b5157" text-anchor="middle">moteur TT</text>';t1=7.7;t2=14.8;}
 else if(kind==='fit'){// micro-motoréducteur : moteur 24 × 12, réducteur métal 15 × 12, axe Ø 3 × 10 dans l'axe
  m+='<rect x="0" y="0" width="24" height="12" rx="2" fill="#c3c8cd" stroke="#7d848b" stroke-width="0.4"/><rect x="24" y="0" width="15" height="12" rx="0.6" fill="#b8a46a" stroke="#7c6a32" stroke-width="0.4"/><path d="M28 0v12M32 0v12M36 0v12" stroke="#8d7a40" stroke-width="0.4"/>';
  m+='<rect x="39" y="4.5" width="10" height="3" rx="0.5" fill="#d6d9dc" stroke="#8a9096" stroke-width="0.3"/><text x="12" y="7" font-size="2" fill="#4b5157" text-anchor="middle">FIT0564</text><text x="31.5" y="17" font-size="2.5" fill="#5f666c" text-anchor="middle" font-weight="700">'+lab+'</text>';t1=3.6;t2=8.4;}
 else{// WT751 : cylindre Ø 25 × 54, axe Ø 4 × 10 dans l'axe, 2 vis M3 côté axe
  m+='<rect x="0" y="0" width="30" height="25" rx="3" fill="#c3c8cd" stroke="#7d848b" stroke-width="0.4"/><rect x="30" y="0" width="24" height="25" rx="1.5" fill="#9aa1a8" stroke="#666d74" stroke-width="0.4"/><path d="M36 0v25M42 0v25M48 0v25" stroke="#7f868d" stroke-width="0.45"/>';
  m+='<rect x="54" y="10.5" width="10" height="4" rx="0.6" fill="#e8eaec" stroke="#8a9096" stroke-width="0.3"/><text x="15" y="13.6" font-size="2.4" fill="#4b5157" text-anchor="middle">WT751</text><text x="42" y="13.6" font-size="2.4" fill="#fff" text-anchor="middle" font-weight="700">'+lab+'</text>';t1=8.5;t2=16.5;}
 m+='<rect x="-2.6" y="'+(t1-1.1)+'" width="3" height="2.2" rx="0.4" fill="#c9a227"/><rect x="-2.6" y="'+(t2-1.1)+'" width="3" height="2.2" rx="0.4" fill="#c9a227"/></g>';return {m,t1:y0+t1,t2:y0+t2};};
const Y=kind==='tt'?[26,63.5]:kind==='fit'?[DY+1.5,DY+26.5]:[DY-6,DY+21];
const mb=motor(Y[0],'Moteur B'),ma=motor(Y[1],'Moteur A');g+=mb.m+ma.m;
// borniers B1/B2 (y = DY + 5,1 / 9,9) et A1/A2 (y = DY + 30,1 / 34,9), vis à x = 53,5
g+=wire(56,DY+5.1,77.4,mb.t1,'#d32f2f')+wire(56,DY+9.9,77.4,mb.t2,'#1b1b1b');
g+=wire(56,DY+30.1,77.4,ma.t1,'#d32f2f')+wire(56,DY+34.9,77.4,ma.t2,'#1b1b1b');
return g;}
