// Station animaux — copie du moteur micro:bit de VAUBLOCKS (vaublocks/vaublocks-microbit.js, 29 décembre 2026), avec les blocs Caméra, Capteurs et Journal.
// Copie volontaire : les évolutions de VAUBLOCKS ne changent pas ce projet, et l'inverse.
// Aucun serveur : le programme est ajouté au fichier MicroPython (microbit/micropython-v2.hex) dans le navigateur, puis envoyé à la carte.
(function(){'use strict';
const BASE=(typeof document!=='undefined'&&document.currentScript)?document.currentScript.src.replace(/[^/]*$/,''):'';
// broche du 2e fil (blanc) de chaque connecteur du BitMaker
const VOISINE={P0:'P1',P1:'P2',P2:'P12',P8:'P14',P15:'P16'},VOISINE_REKA={P0:'P1',P1:'P9',P2:'P12',P13:'P14',P15:'P16'};
// modules traduits en Python ; en ajouter un ici quand ses blocs sont écrits plus bas
const MODULES=['led','button','light','pot','temp','switch','microsw','touch','buzzer'];
// la SUMO:BIT n'a pas de prise Grove : capteurs à 3 fils ; P0, P1 et P2 sont analogiques, P12 à P16 ne lisent que 0 ou 1
const MODULES_SUMO=['reflect','sharp','line'],analogique=p=>/^pin[012]$/.test(p),modules=c=>c==='mbsumo'?MODULES_SUMO:MODULES;
const RESERVES=new Set('logo_touche False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield print min max round range abs sleep running_time display Image button_a button_b math lire_temperature chrono_debut temperature compass accelerometer microphone music radio audio Sound speaker set_volume neopixel int float str isinstance montrer led led_allumee inverser graphe radio_recu radio_message nombre_recu colorer pixels evenements attendre occupe i2c carte lire_carte moteur rouler servo adversaire aucun_adversaire seuils regler_bords bord_blanc tension etats_sharp distance_sharp uart lire_camera regarder nouvel_animal voit trame vu camera_recu camera_animal camera_candidat camera_depuis camera_vu camera_lu camera_annonce nb_visites ajouter_visite distance_cm distance_t distance_v noter noms_animaux machine utime distance_eau montrer_eau eau_basse eau_lue eau_vue eau_alertes donner_eau pompe_total pompe_repere il_fait_chaud chaud_dit visite_eau pir_vu ruban ruban_lum ruban_remplir ruban_une ruban_clignoter ruban_defiler neopixel'.split(' '));

// ---- blocs propres à la micro:bit : mêmes familles, noms et couleurs que MakeCode
const COUL={base:'#1e88e5',entree:'#c400c4',musique:'#d9381e',led:'#5c2d91',radio:'#d6007f',camera:'#2e7d32',capteurs:'#1565c0',ruban:'#b23a00',compteur:'#982a58',eau:'#01638f',journal:'#6b4f3f',bitmaker:'#3d4452',moteurs:'#b35900',sumo:'#00695c',del:'#3d4452'};
// [nom français, nom dans MicroPython, dessin 5 × 5 ligne par ligne] (dessins repris de MicroPython)
const ICONES=[["cœur","HEART","0101011111111110111000100"],["petit cœur","HEART_SMALL","0000001010011100010000000"],["content","HAPPY","0000001010000001000101110"],["sourire","SMILE","0000000000000001000101110"],["triste","SAD","0000001010000000111010001"],["perplexe","CONFUSED","0000001010000000101010101"],["en colère","ANGRY","1000101010000001111110101"],["endormi","ASLEEP","0000011011000000111000000"],["surpris","SURPRISED","0101000000001000101000100"],["idiot","SILLY","1000100000111110010100111"],["fabuleux","FABULOUS","1111111011000000101001110"],["bof","MEH","0101000000000100010001000"],["oui","YES","0000000001000101010001000"],["non","NO","1000101010001000101010001"],["triangle","TRIANGLE","0000000100010101111100000"],["losange","DIAMOND","0010001010100010101000100"],["petit losange","DIAMOND_SMALL","0000000100010100010000000"],["carré","SQUARE","1111110001100011000111111"],["petit carré","SQUARE_SMALL","0000001110010100111000000"],["cible","TARGET","0010001110110110111000100"],["damier","CHESSBOARD","0101010101010101010101010"],["maison","HOUSE","0010001110111110111001010"],["personnage","STICKFIGURE","0010011111001000101010001"],["fantôme","GHOST","1111110101111111111110101"],["crâne","SKULL","0111010101111110111001110"],["canard","DUCK","0110011100011110111000000"],["lapin","RABBIT","1010010100111101101011110"],["vache","COW","1000110001111110111000100"],["girafe","GIRAFFE","1100001000010000111001010"],["tortue","TORTOISE","0000001110111110101000000"],["serpent","SNAKE","1100011011010100111000000"],["papillon","BUTTERFLY","1101111111001001111111011"],["parapluie","UMBRELLA","0111011111001001010001100"],["ciseaux","SCISSORS","1100111010001001101011001"],["t-shirt","TSHIRT","1101111111011100111001110"],["épée","SWORD","0010000100001000111000100"],["noire","MUSIC_CROTCHET","0010000100001001110011100"],["croches","MUSIC_QUAVERS","0111101001010011101111011"]],
FLECHES=[["haut","ARROW_N","0010001110101010010000100"],["haut droite","ARROW_NE","0011100011001010100010000"],["droite","ARROW_E","0010000010111110001000100"],["bas droite","ARROW_SE","1000001000001010001100111"],["bas","ARROW_S","0010000100101010111000100"],["bas gauche","ARROW_SW","0000100010101001100011100"],["gauche","ARROW_W","0010001000111110100000100"],["haut gauche","ARROW_NW","1110011000101000001000001"]];
const vignette=p=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30"><rect width="30" height="30" rx="3" fill="#1b1d21"/>'+[...p].map((v,k)=>'<rect x="'+(2.5+k%5*5.3)+'" y="'+(2.5+Math.floor(k/5)*5.3)+'" width="3.8" height="3.8" rx=".8" fill="'+(v==='1'?'#ff5a45':'#3a3e45')+'"/>').join('')+'</svg>');
const choixImage=l=>l.map(([alt,nom,p])=>[{src:vignette(p),width:30,height:30,alt},nom]);
const NOTES=[['Do','262'],['Do#','277'],['Ré','294'],['Ré#','311'],['Mi','330'],['Fa','349'],['Fa#','370'],['Sol','392'],['Sol#','415'],['La','440'],['La#','466'],['Si','494'],['Do aigu','523'],['Ré aigu','587'],['Mi aigu','659'],['Fa aigu','698'],['Sol aigu','784'],['La aigu','880']];
const MELODIES=[['5e symphonie (Beethoven)','DADADADUM'],['Ode à la joie','ODE'],['Joyeux anniversaire','BIRTHDAY'],['Prélude (Bach)','PRELUDE'],['The Entertainer','ENTERTAINER'],['Mariage','WEDDING'],['Marche funèbre','FUNERAL'],['Blues','BLUES'],['Funk','FUNK'],['Nyan','NYAN'],['Sonnerie','RINGTONE'],['Poursuite','CHASE'],['Méchant','BADDY'],['Gagné','POWER_UP'],['Perdu','POWER_DOWN'],['Saut','JUMP_UP'],['Chute','JUMP_DOWN'],['Ba ding','BA_DING'],['Oh non','WAWAWAWAA'],['Chute de blague','PUNCHLINE']];
const SONS=[['rire','GIGGLE'],['content','HAPPY'],['bonjour','HELLO'],['mystérieux','MYSTERIOUS'],['triste','SAD'],['glissade','SLIDE'],['envol','SOARING'],['ressort','SPRING'],['scintillement','TWINKLE'],['bâillement','YAWN']];
const GESTES=[['secouée','shake'],['logo vers le haut','up'],['logo vers le bas','down'],['écran vers le haut','face up'],['écran vers le bas','face down'],['penchée à gauche','left'],['penchée à droite','right'],['en chute libre','freefall']];
const TEINTES=[['rouge','60, 0, 0'],['orange','60, 20, 0'],['jaune','50, 40, 0'],['vert','0, 60, 0'],['turquoise','0, 40, 40'],['bleu','0, 0, 60'],['violet','35, 0, 50'],['rose','60, 5, 25'],['blanc','35, 35, 35'],['éteint','0, 0, 0']];
const lst=(name,options)=>({type:'field_dropdown',name,options}),nbr=name=>({type:'input_value',name,check:'Number'}),txt=(name,text)=>({type:'field_input',name,text}),cst=(name,value,max,precision)=>({type:'field_number',name,value,min:0,max,precision});
// REKA:BIT et SUMO:BIT (Cytron) : registres et broches repris des extensions MakeCode officielles pxt-rekabit et pxt-sumobit (licence MIT, voir microbit/LICENCES.md)
let carteActive='mbseule';
const MOTEURS=()=>carteActive==='mbsumo'?[['gauche','g'],['droit','d'],['gauche et droit','x']]:[['gauche (MOTOR 1)','g'],['droit (MOTOR 2)','d'],['gauche et droit','x']];
const SERVOS=()=>(carteActive==='mbsumo'?[1,2]:[1,2,3,4]).map(n=>[(carteActive==='mbsumo'?'':'S')+n,String(n)]);
// même ordre que dans vaublocks-webcam.js ; avec la HuskyLens, c'est l'ordre d'apprentissage
const ANIMAUX=[['un animal','x'],['un oiseau','1'],['un chat','2'],['un chien','3'],['un cheval','4'],['un mouton','5'],['une vache','6'],['une personne','7']];
// prises Grove de la carte choisie (P0, P1 et P2 mesurent des valeurs ; les autres ne lisent que 0 ou 1)
const PRISES=()=>['0','1','2',carteActive==='mbreka'?'13':'8','15'].map(n=>['P'+n,n]),PRISES_A=[['P0','0'],['P1','1'],['P2','2']];
const COULEURS_RUBAN=[['rouge','255, 0, 0'],['orange','255, 80, 0'],['jaune','200, 150, 0'],['vert','0, 255, 0'],['turquoise','0, 150, 150'],['bleu','0, 0, 255'],['violet','130, 0, 200'],['rose','255, 20, 100'],['blanc','110, 110, 110']];
const VIRAGE=[['sur place','P'],['en avançant','A']];
// [type, famille, texte, champs, 'i' instruction · 'n' nombre · 'b' vrai ou faux, bulle d'aide, valeurs de départ]
const BLOCS=[
['nombre','base','montrer nombre %1',[nbr('V')],'i','Affiche un nombre sur l’écran de 25 DEL. Un nombre à plusieurs chiffres défile.',{V:0}],
['leds','base','montrer LEDs %1 %2',[{type:'input_dummy'},{type:'field_grille',name:'GRILLE'}],'i','Clique sur les carrés pour allumer ou éteindre les DEL de ton dessin.'],
['icone','base','montrer l’icône %1',[lst('ICONE',choixImage(ICONES))],'i','Affiche un dessin tout prêt sur l’écran.'],
['texte','base','montrer texte %1',[txt('TXT','Bonjour !')],'i','Fait défiler un texte sur l’écran. Les accents sont retirés : la carte ne les connaît pas.'],
['fleche','base','montrer flèche %1',[lst('FLECHE',choixImage(FLECHES))],'i','Affiche une flèche sur l’écran.'],
['efface','base','effacer l’écran',[],'i','Éteint les 25 DEL.'],
// 'e' : événement (bloc de tête, comme dans MakeCode)
['ev_bouton','entree','lorsque le bouton %1 est pressé',[lst('B',[['A','a'],['B','b'],['A+B','ab']])],'e','Les blocs placés à l’intérieur s’exécutent à chaque appui sur ce bouton, quoi que fasse le reste du programme. Si un texte défile ou si un son se joue « jusqu’à la fin », la réponse arrive juste après.'],
['ev_logo','entree','lorsque le logo est touché',[],'e','Les blocs placés à l’intérieur s’exécutent à chaque fois qu’un doigt touche le logo doré.'],
['ev_geste','entree','lorsque la carte est %1',[lst('G',GESTES)],'e','Les blocs placés à l’intérieur s’exécutent quand la carte est secouée ou mise dans cette position.'],
['bouton','entree','bouton %1 est pressé',[lst('B',[['A','a'],['B','b'],['A+B','ab']])],'b','Vrai tant que le bouton de la micro:bit est appuyé.'],
['appui','entree','bouton %1 a été pressé',[lst('B',[['A','a'],['B','b']])],'b','Vrai une seule fois après chaque appui, même si le programme était occupé. Pratique pour compter des appuis.'],
['logo','entree','logo est touché',[],'b','Vrai quand un doigt touche le logo doré.'],
['touche','entree','broche %1 est touchée',[lst('P',[['P0','0'],['P1','1'],['P2','2']])],'b','Vrai quand on touche la broche avec un doigt en tenant GND de l’autre main. Ne rien brancher sur cette broche.'],
['geste','entree','la carte est %1',[lst('G',GESTES)],'b','Vrai quand la carte a été secouée, ou quand elle est dans la position choisie.'],
['temp','entree','température (°C)',[],'n','Température du processeur : souvent un peu plus que celle de la pièce.'],
['lum','entree','niveau d’intensité lumineuse',[],'n','Lumière reçue par l’écran de DEL : de 0 (noir) à 255 (très clair).'],
['bruit','entree','niveau sonore',[],'n','Bruit entendu par le micro : de 0 (silence) à 255 (très fort).'],
['acc','entree','accélération (mg) %1',[lst('AXE',[['x','x'],['y','y'],['z','z'],['force','force']])],'n','x : gauche / droite, y : avant / arrière, z : haut / bas. Une carte posée à plat donne environ -1000 sur z.'],
['bouss','entree','direction de la boussole (°)',[],'n','Angle par rapport au nord, de 0 à 359. La première fois, la carte demande un réglage : penche-la dans tous les sens pour allumer toutes les DEL.'],
['note','musique','jouer %1 pendant %2 secondes',[lst('NOTE',NOTES),cst('S',0.5,60,0.05)],'i','Joue une note sur le haut-parleur de la micro:bit.'],
['freq','musique','jouer la fréquence %1 Hz pendant %2 secondes',[nbr('F'),cst('S',0.5,60,0.05)],'i','Joue un son de la fréquence choisie (440 Hz = La).',{F:440}],
['melodie','musique','jouer la mélodie %1 %2',[lst('M',MELODIES),lst('W',[['jusqu’à la fin','1'],['en arrière-plan','0']])],'i','« En arrière-plan » : le programme continue pendant que la musique joue.'],
['son','musique','jouer le son %1',[lst('M',SONS)],'i','Sons expressifs de la micro:bit V2.'],
['volume','musique','régler le volume à %1 %%',[nbr('V')],'i','De 0 (muet) à 100 (le plus fort).',{V:50}],
['silence','musique','arrêter tous les sons',[],'i','Coupe la musique et les sons en cours.'],
['allume','led','allumer x %1 y %2',[nbr('X'),nbr('Y')],'i','x : colonne de 0 (gauche) à 4 (droite) ; y : ligne de 0 (haut) à 4 (bas).',{X:0,Y:0}],
['eteint','led','éteindre x %1 y %2',[nbr('X'),nbr('Y')],'i','x : colonne de 0 (gauche) à 4 (droite) ; y : ligne de 0 (haut) à 4 (bas).',{X:0,Y:0}],
['inverse','led','inverser x %1 y %2',[nbr('X'),nbr('Y')],'i','Allume la DEL si elle est éteinte, l’éteint si elle est allumée.',{X:0,Y:0}],
['point','led','LED x %1 y %2 est allumée',[nbr('X'),nbr('Y')],'b','Vrai si cette DEL de l’écran est allumée.',{X:0,Y:0}],
['graphe','led','tracer le graphe de %1 jusqu’à %2',[nbr('V'),nbr('MAX')],'i','Remplit l’écran de bas en haut : plus la valeur est grande, plus il y a de DEL allumées.',{V:0,MAX:1023}],
['groupe','radio','radio : définir le groupe %1',[cst('N',1,255,1)],'i','Seules les cartes du même groupe se parlent. À placer dans « Au démarrage ».'],
['ev_radio','radio','lorsqu’un message est reçu par radio',[],'e','Les blocs placés à l’intérieur s’exécutent à chaque message reçu. Utilise dedans « radio : nombre reçu » ou « radio : montrer le message reçu ».'],
['envnb','radio','radio : envoyer nombre %1',[nbr('V')],'i','Envoie un nombre à toutes les cartes du groupe.',{V:0}],
['envtxt','radio','radio : envoyer texte %1',[txt('TXT','salut')],'i','Envoie un texte à toutes les cartes du groupe.'],
['recu','radio','radio : un message est arrivé',[],'b','Vrai quand un nouveau message vient d’arriver. À placer dans un bloc « si », avec les blocs ci-dessous à l’intérieur.'],
['recunb','radio','radio : nombre reçu',[],'n','Nombre contenu dans le dernier message (0 si c’était un texte).'],
['recutxt','radio','radio : le message est « %1 »',[txt('TXT','salut')],'b','Vrai si le dernier message reçu est exactement ce texte.'],
['recumtr','radio','radio : montrer le message reçu',[],'i','Affiche le dernier message sur l’écran.'],
['camera','camera','caméra : utiliser %1',[lst('S',[['la webcam de l’ordinateur','webcam'],['la HuskyLens','husky']])],'i','À placer dans « Au démarrage ». Webcam : démarre-la à droite et laisse le câble USB branché. HuskyLens : branche-la sur la prise I2C et apprends-lui les animaux dans l’ordre de la liste (oiseau en premier).'],
['ev_animal','camera','lorsque la caméra voit %1',[lst('A',ANIMAUX)],'e','Les blocs placés à l’intérieur s’exécutent une fois à chaque arrivée. « un animal » : tous les animaux de la liste, mais pas une personne.'],
['animal','camera','la caméra voit %1',[lst('A',ANIMAUX)],'b','Vrai tant que la caméra voit cet animal, et encore 2 secondes après.'],
// blocs simples du mode « Missions » (la page choisit le groupe radio et la caméra)
['ajoute','compteur','ajouter une visite',[],'i','La carte retient une visite de plus. Le compteur repart de 0 quand on rallume la carte.'],
['visites','compteur','montrer le nombre de visites',[],'i','Affiche sur l’écran le nombre de visites comptées.'],
['previent','radio','prévenir l’autre carte',[],'i','Envoie un signal sans fil à ta deuxième carte.'],
['air','musique','jouer %1',[lst('M',MELODIES)],'i','Joue une petite musique, puis continue le programme.'],
['ev_alerte','radio','lorsque l’autre carte prévient',[],'e','Les blocs placés à l’intérieur s’exécutent quand la station envoie un signal.'],
['presence','capteurs','présence détectée sur %1',[lst('P',PRISES)],'b','Détecteur de mouvement Grove (PIR) : vrai quand un animal à sang chaud bouge devant lui. Attends une minute après l’allumage : il se règle tout seul.'],
['distance','capteurs','distance (cm) du télémètre sur %1',[lst('P',PRISES)],'n','Télémètre à ultrasons Grove. Au-dessus de l’eau, la distance augmente quand le niveau baisse. Vaut 500 si rien ne renvoie le son.'],
['tempair','capteurs','température (°C) du capteur sur %1',[lst('P',PRISES_A)],'n','Capteur de température Grove, à brancher sur P0, P1 ou P2.'],
['ruban','ruban','ruban de DEL branché sur %1, alimenté %2',[lst('P',PRISES),lst('A',[['par la carte (lumière douce)','8'],['à part, en 5 V (lumière forte)','40']])],'i','À placer dans « Au démarrage ». Ruban Grove de 30 DEL. La lumière forte demande une alimentation 5 V séparée : la carte ne suffit pas.'],
['ruban_tout','ruban','ruban : tout allumer en %1',[lst('C',COULEURS_RUBAN)],'i','Allume les 30 DEL de la même couleur.'],
['ruban_une','ruban','ruban : allumer la DEL n° %1 en %2',[nbr('V'),lst('C',COULEURS_RUBAN)],'i','Allume une seule DEL, de 1 à 30, sans changer les autres. La n° 1 est la plus proche du câble.',{V:1}],
['ruban_cligne','ruban','ruban : clignoter %1 fois en %2',[nbr('V'),lst('C',COULEURS_RUBAN)],'i','Allume puis éteint tout le ruban, le nombre de fois choisi.',{V:5}],
['ruban_defile','ruban','ruban : faire défiler un point %1',[lst('C',COULEURS_RUBAN)],'i','Un point de couleur parcourt le ruban une fois.'],
['ruban_eteint','ruban','ruban : éteindre',[],'i','Éteint toutes les DEL du ruban.'],
['journal_a','journal','noter l’animal dans le journal avec la valeur %1',[nbr('V')],'i','Ajoute une ligne au journal, sous la page : l’heure, l’animal vu et la valeur de ton choix (température, nombre de visites…). La carte doit être reliée par le câble USB.',{V:0}],
['journal_t','journal','noter dans le journal %1 avec la valeur %2',[txt('TXT','niveau'),nbr('V')],'i','Ajoute une ligne au journal : l’heure, ton texte et la valeur.',{V:0}],
// blocs du projet « Point d'eau » (robotique-projets/point-d-eau) : prises fixes, REKA:BIT seulement ; absents du mode complet de la station
['montre_eau','eau','montrer la distance de l’eau',[],'i','Affiche la distance en cm entre le capteur et l’eau. Plus le nombre est grand, plus le bac est vide. « ? » : le capteur ne mesure rien.'],
['ev_basse','eau','lorsque l’eau est à plus de %1 cm du capteur',[cst('CM',12,60,1)],'e','L’eau est trop basse ! Les blocs placés à l’intérieur s’exécutent, puis recommencent toutes les 10 secondes tant que l’eau reste basse.'],
['pompe','eau','donner de l’eau pendant %1 secondes',[cst('S',2,5,1)],'i','La pompe tourne, puis s’arrête toute seule (5 secondes au plus). Elle refuse de tourner si le bac est plein, si le capteur ne mesure rien, ou si l’eau ne monte pas.'],
['ev_chaud','eau','lorsqu’il fait plus de %1 °C',[cst('C',28,50,1)],'e','Les blocs placés à l’intérieur s’exécutent une fois quand la température dépasse ce nombre.'],
['montre_temp','eau','montrer la température',[],'i','Affiche la température de l’air, en degrés.'],
['ev_visite','eau','lorsqu’un animal s’approche',[],'e','Le détecteur de mouvement a senti quelqu’un. Après l’allumage, attends une minute : il se règle tout seul.'],
['rvb','bitmaker','DEL de couleur %1 en %2',[lst('N',[['toutes','x'],['Pixel0 (haut)','0'],['Pixel1 (droite)','1'],['Pixel2 (bas)','2'],['Pixel3 (gauche)','3']]),lst('C',TEINTES)],'i','Les 4 DEL de couleur du BitMaker (broche P13).'],
['av','moteurs','⬆ avancer à %1 % de vitesse',[nbr('V')],'i','Les deux moteurs tournent en avant (0 à 100 %). Si le robot recule ou tourne, inverse les 2 fils d’un moteur sur son bornier.',{V:50}],
['ar','moteurs','⬇ reculer à %1 % de vitesse',[nbr('V')],'i','Les deux moteurs tournent en arrière (0 à 100 %).',{V:50}],
['tg','moteurs','↰ tourner à gauche %1 à %2 %',[lst('MODE',VIRAGE),nbr('V')],'i','Sur place : moteur gauche en arrière, moteur droit en avant. En avançant : moteur gauche arrêté, moteur droit en avant.',{V:50}],
['td','moteurs','↱ tourner à droite %1 à %2 %',[lst('MODE',VIRAGE),nbr('V')],'i','Sur place : moteur gauche en avant, moteur droit en arrière. En avançant : moteur gauche en avant, moteur droit arrêté.',{V:50}],
['stop','moteurs','⏹ arrêter le robot',[],'i','Arrête les deux moteurs.'],
['mot','moteurs','⚙ faire tourner le moteur %1 en %2 à %3 %',[lst('M',MOTEURS),lst('S',[['avant','1'],['arrière','-1']]),nbr('V')],'i','Commande un seul moteur, ou les deux, à la vitesse choisie (0 à 100 %).',{V:50}],
['motstop','moteurs','⚙ arrêter le moteur %1',[lst('M',MOTEURS)],'i','Arrête un seul moteur, ou les deux.'],
['servo','moteurs','servomoteur %1 : aller à %2 degrés',[lst('N',SERVOS),nbr('V')],'i','Servomoteur 180° : position de 0 à 180. Servomoteur à rotation continue : 90 = arrêt, 0 et 180 = vitesse maximale dans un sens ou dans l’autre.',{V:90}],
['servooff','moteurs','servomoteur %1 : relâcher',[lst('N',SERVOS)],'i','Le servomoteur ne force plus : on peut le tourner à la main.',null,'mbreka'],
['adv','sumo','adversaire détecté %1',[lst('P',[['à gauche','16'],['devant à gauche','15'],['devant','14'],['devant à droite','13'],['à droite','12'],['nulle part','0']])],'b','Vrai quand ce capteur voit l’adversaire. « nulle part » : vrai quand aucun des 5 capteurs ne voit rien.'],
['regler','sumo','régler les capteurs de bord sur le noir',[],'i','À placer au démarrage, robot posé sur la partie noire du dohyo : la carte retient cette valeur pour reconnaître le blanc.'],
['blanc','sumo','bord blanc vu à %1',[lst('C',[['gauche','0'],['droite','1'],['gauche ou à droite','x']])],'b','Vrai quand le capteur de bord est au-dessus du blanc. Place d’abord « régler les capteurs de bord sur le noir » au démarrage.'],
['bord','sumo','valeur du capteur de bord %1',[lst('C',[['gauche','1'],['droit','0']])],'n','Valeur de 0 à 1023 : plus petite sur le blanc que sur le noir.'],
['mode','sumo','numéro du mode (interrupteurs MODE)',[],'n','Nombre de 0 à 15 réglé avec les 4 petits interrupteurs MODE : pratique pour choisir une tactique sans ordinateur.'],
['courant','sumo','courant du moteur %1 (ampères)',[lst('M',[['gauche','g'],['droit','d']])],'n','Il augmente quand le moteur force, par exemple quand le robot pousse.'],
['rvb2','del','DEL de couleur %1 en %2',[lst('N',[['0 et 1','x'],['0','0'],['1','1']]),lst('C',TEINTES)],'i','Les 2 DEL de couleur de la carte, notées 0 et 1.'],
['tension','del','tension de la batterie (volts)',[],'n','Tension reçue par la carte. Elle baisse quand les piles ou la batterie se vident.']];
// rubriques propres à une carte ; un 8e élément dans BLOCS réserve un bloc à une seule carte
const FAM_CARTES={capteurs:['microbit','mbreka'],ruban:['microbit','mbreka'],eau:['mbreka'],bitmaker:['microbit'],moteurs:['mbreka','mbsumo'],sumo:['mbsumo'],del:['mbreka','mbsumo']},NOM_CARTE={microbit:'BitMaker V2',mbreka:'REKA:BIT',mbsumo:'SUMO:BIT'};
const cartesDe=b=>b[7]?[b[7]]:FAM_CARTES[b[1]],surCarte=(b,c)=>!cartesDe(b)||cartesDe(b).includes(c);
const FAMILLES=[['base','Base'],['entree','Entrée'],['musique','Musique'],['led','LED'],['radio','Radio'],['camera','Caméra'],['capteurs','Capteurs'],['ruban','Ruban de DEL'],['journal','Journal'],['bitmaker','DEL de couleur'],['moteurs','Moteurs'],['sumo','Capteurs sumo'],['del','DEL de couleur']];
const BOOLEENS=BLOCS.filter(b=>b[4]==='b').map(b=>'vb_mb_'+b[0]);
// champ « grille » : 25 carrés à cliquer (ou à peindre en gardant le bouton appuyé)
function definirBlocs(Blockly){if(!Blockly.Field||!Blockly.fieldRegistry||!Blockly.utils||!Blockly.utils.Size)return;
 class Grille extends Blockly.Field{constructor(v){super(/^[01]{25}$/.test(v)?v:'0'.repeat(25));this.SERIALIZABLE=true;this.CURSOR='pointer';}
  static fromJson(o){return new this(o.value);}
  doClassValidation_(v){return /^[01]{25}$/.test(v)?v:null;}
  initView(){const NS='http://www.w3.org/2000/svg',mk=a=>{const e=document.createElementNS(NS,'rect');for(const k in a)e.setAttribute(k,a[k]);if(a.fill)e.style.setProperty('fill',a.fill,'important');e.style.setProperty('stroke','none','important');this.fieldGroup_.appendChild(e);return e;};
   mk({width:122,height:122,rx:8,fill:'#1b1d21'});this.cases=[];let peint=null;
   for(let k=0;k<25;k++){const c=mk({x:6+k%5*22.5,y:6+Math.floor(k/5)*22.5,width:20,height:20,rx:4,style:'cursor:pointer'});this.cases.push(c);
    const met=v=>{const a=[...this.getValue()];a[k]=v;this.setValue(a.join(''));};
    c.addEventListener('pointerdown',e=>{const b=this.getSourceBlock();if(!b||b.isInFlyout||e.button)return;e.stopPropagation();e.preventDefault();if(c.hasPointerCapture&&c.hasPointerCapture(e.pointerId))c.releasePointerCapture(e.pointerId);if(Blockly.common&&Blockly.common.setSelected)Blockly.common.setSelected(b);Grille.peint=this.getValue()[k]==='1'?'0':'1';met(Grille.peint);});
    c.addEventListener('pointerenter',e=>{if(e.buttons&1&&Grille.peint)met(Grille.peint);});}
   if(!Grille.pret){Grille.pret=true;document.addEventListener('pointerup',()=>{Grille.peint=null;},true);}
   this.size_=new Blockly.utils.Size(122,122);this.colorie();}
  colorie(){const v=this.getValue()||'';(this.cases||[]).forEach((c,k)=>c.style.setProperty('fill',v[k]==='1'?'#ff5a45':'#3a3e45','important'));}
  doValueUpdate_(v){super.doValueUpdate_(v);this.colorie();}
  render_(){this.colorie();}
  updateSize_(){}
  showEditor_(){}
  getText_(){return 'dessin';}}
 Blockly.fieldRegistry.register('field_grille',Grille);
 Blockly.defineBlocksWithJsonArray(BLOCS.map(([t,fam,message0,args0,genre,tooltip])=>Object.assign({type:'vb_mb_'+t,message0,args0,colour:COUL[fam],tooltip,inputsInline:true},genre==='e'?{message1:'faire %1',args1:[{type:'input_statement',name:'DO'}],hat:'cap'}:genre==='i'?{previousStatement:null,nextStatement:null}:{output:genre==='b'?'Boolean':'Number'})));}
// rubriques de la bibliothèque pour la carte choisie
function rubriques(carte){return FAMILLES.filter(([f])=>!FAM_CARTES[f]||FAM_CARTES[f].includes(carte)).map(([f,name])=>({kind:'category',name,colour:COUL[f],contents:BLOCS.filter(b=>b[1]===f&&surCarte(b,carte)).map(b=>({kind:'block',type:'vb_mb_'+b[0],inputs:Object.fromEntries(Object.entries(b[6]||{}).map(([k,v])=>[k,{shadow:{type:'math_number',fields:{NUM:v}}}]))})).concat(f==='base'?[{kind:'block',type:'vb_delay'}]:[])}));}

// ---- blocs → Python
const AIDES={ // fonctions ajoutées au programme seulement quand un bloc s'en sert (« reka: » et « sumo: » : version propre à la carte)
'reka:carte':'# envoie un ordre à la REKA:BIT (bus I2C, adresse 8)\ndef carte(registre, valeur):\n    try:\n        i2c.write(8, bytes([registre, valeur]))\n    except OSError:  # carte éteinte\n        pass\n',
'sumo:carte':'# envoie un ordre à la SUMO:BIT (bus I2C, adresse 9)\ndef carte(registre, valeur):\n    try:\n        i2c.write(9, bytes([registre, valeur]))\n    except OSError:  # carte éteinte\n        pass\n',
'reka:lire_carte':'# lit une valeur dans la REKA:BIT\ndef lire_carte(registre):\n    try:\n        i2c.write(8, bytes([registre]), repeat=True)\n        return i2c.read(8, 1)[0]\n    except OSError:  # carte éteinte\n        return 0\n',
'sumo:lire_carte':'# lit une valeur dans la SUMO:BIT\ndef lire_carte(registre):\n    try:\n        i2c.write(9, bytes([registre]), repeat=True)\n        return i2c.read(9, 1)[0]\n    except OSError:  # carte éteinte\n        return 0\n',
'reka:moteur':'# moteur 0 : gauche (MOTOR 1), moteur 1 : droit (MOTOR 2) ; vitesse de -100 à 100 %\ndef moteur(n, vitesse):\n    v = int(max(-100, min(100, vitesse)) * 255 / 100)\n    carte(5 + 2 * n, max(0, v))\n    carte(6 + 2 * n, max(0, -v))\n',
'sumo:moteur':'# moteur 0 : gauche, moteur 1 : droit ; vitesse de -100 à 100 %\ndef moteur(n, vitesse):\n    r = 9 if n else 12\n    carte(r, int(min(100, abs(vitesse)) * 255 / 100))  # vitesse\n    carte(r + 1, 1 if vitesse < 0 else 0)  # sens\n    carte(r + 2, 9)  # accélération maximale\n',
rouler:'# les deux roues du robot\ndef rouler(gauche, droite):\n    moteur(0, gauche)\n    moteur(1, droite)\n',
'reka:servo':'# servomoteur n (1 à 4) : angle de 0 à 180 degrés\ndef servo(n, angle):\n    carte(n, int(max(0, min(180, angle)) * 10 / 9 + 50))\n',
'sumo:servo':'# servomoteur n (1 ou 2) : angle de 0 à 180 degrés\ndef servo(n, angle):\n    carte(2 * n, 5)  # vitesse du mouvement\n    carte(2 * n - 1, int(max(0, min(180, angle))))\n',
adversaire:'# un capteur d\'adversaire donne 0 quand il voit quelque chose\ndef adversaire(broche):\n    broche.set_pull(broche.PULL_UP)\n    return broche.read_digital() == 0\n',
aucun_adversaire:'def aucun_adversaire():\n    return not any([adversaire(b) for b in (pin16, pin15, pin14, pin13, pin12)])\n',
bords:'# capteurs de bord : gauche sur P1, droit sur P0 ; en dessous du seuil, c\'est blanc\nseuils = [400, 400]\ndef regler_bords():\n    seuils[0] = pin1.read_analog() // 2\n    seuils[1] = pin0.read_analog() // 2\ndef bord_blanc(n):\n    return (pin0 if n else pin1).read_analog() < seuils[n]\n',
distance_sharp:'# distance du capteur Sharp GP2Y0A41SK0F en cm, de 4 à 30 (courbe de la fiche Sharp, moyenne de 10 mesures)\n# la SUMO:BIT réduit la tension du capteur : 5 V deviennent 3 V environ\n# plus près que 4 cm le capteur se trompe : on garde 4 jusqu\'à ce que l\'objet recule\netats_sharp = [0, 0, 0]\ndef distance_sharp(n):\n    broche = (pin0, pin1, pin2)[n]\n    total = 0\n    for i in range(10):\n        total += broche.read_analog()\n    volts = total / 10 * 3.3 / 1023 / 0.6\n    cm = 30  # rien de plus près que 30 cm\n    if volts >= 0.35:\n        cm = max(4, min(30, int(12.08 * volts ** -1.058)))\n    e = etats_sharp[n]\n    if cm > 10:\n        e = 0\n    elif cm <= 4:\n        e = 1 if e == 0 else 3 if e == 2 else e\n    elif cm >= 6:\n        e = 2 if e == 1 else 0 if e == 3 else e\n    etats_sharp[n] = e\n    return 4 if e in (1, 2) else cm\n',
'reka:couleur':'# les 2 DEL de couleur de la REKA:BIT (broche P8) : rouge, vert, bleu\npixels = neopixel.NeoPixel(pin8, 2)\ndef colorer(numeros, couleur):\n    for n in numeros:\n        pixels[n] = couleur\n    pixels.show()\n',
'sumo:couleur':'# les 2 DEL de couleur de la SUMO:BIT : rouge, vert, bleu\ndef colorer(numeros, couleur):\n    for n in numeros:\n        for k in range(3):\n            carte(19 + 3 * n + k, couleur[k])\n',
montrer:'# affiche un nombre ou un texte : fixe s\'il n\'a qu\'un caractère, sinon il défile\ndef montrer(v):\n    if isinstance(v, float):\n        v = int(v) if v == int(v) else round(v, 2)\n    t = str(v)\n    if len(t) == 1:\n        display.show(t)\n    else:\n        display.scroll(t)\n',
led:'# allume (9) ou éteint (0) une DEL de l\'écran ; en dehors de l\'écran, rien ne se passe\ndef led(x, y, v):\n    x, y = int(x), int(y)\n    if 0 <= x <= 4 and 0 <= y <= 4:\n        display.set_pixel(x, y, v)\n',
led_allumee:'# vrai si cette DEL de l\'écran est allumée\ndef led_allumee(x, y):\n    x, y = int(x), int(y)\n    return 0 <= x <= 4 and 0 <= y <= 4 and display.get_pixel(x, y) > 0\n',
graphe:'# graphe en barres : remplit l\'écran de bas en haut\ndef graphe(v, maxi):\n    n = round(25 * v / maxi) if maxi else 0\n    for i in range(25):\n        display.set_pixel(i % 5, 4 - i // 5, 9 if i < n else 0)\n',
radio:'# radio : garde le dernier message reçu\nradio_message = ""\ndef radio_recu():\n    global radio_message\n    try:\n        m = radio.receive()\n    except ValueError:  # message d\'une autre origine (MakeCode)\n        m = None\n    if m is None:\n        return False\n    radio_message = m\n    return True\n',
nombre_recu:'def nombre_recu():\n    try:\n        v = float(radio_message)\n        return int(v) if v == int(v) else v\n    except ValueError:\n        return 0\n',
camera_webcam:'# webcam : la page envoie le numéro de l\'animal par le câble USB (exemple : ID:2)\nuart.init(115200)\ncamera_recu = b""\ndef lire_camera():\n    global camera_recu\n    if uart.any():\n        camera_recu += uart.read() or b""\n    lignes = camera_recu.split(b"\\n")\n    camera_recu = lignes.pop()[-20:]\n    for ligne in lignes[::-1]:\n        if len(ligne) == 4 and ligne[:3] == b"ID:":\n            return ligne[3] - 48\n    return None  # rien de nouveau\n',
camera_husky:'# HuskyLens (bus I2C, adresse 0x32) : messages décrits par le fabricant, DFRobot\ndef trame(commande, donnees=b""):\n    t = bytes([0x55, 0xAA, 0x11, len(donnees), commande]) + donnees\n    return t + bytes([sum(t) & 0xFF])\n\n# numéro du plus grand animal vu (0 : aucun) ; un animal passe avant une personne\ndef lire_camera():\n    try:\n        i2c.write(0x32, trame(0x24))\n        recu, attendus, surface, numero = b"", None, 0, 0\n        debut = running_time()\n        while running_time() - debut < 150:\n            recu += i2c.read(0x32, 16)\n            while True:\n                i = recu.find(b"\\x55\\xaa\\x11")\n                if i < 0:\n                    recu = recu[-2:]\n                    break\n                recu = recu[i:]\n                if len(recu) < 5 or len(recu) < recu[3] + 6:\n                    break\n                fin = recu[3] + 6\n                t = recu[:fin]\n                if sum(t[:-1]) & 0xFF != t[-1]:  # message abîmé\n                    recu = recu[3:]\n                    continue\n                recu = recu[fin:]\n                if t[4] == 0x29:  # nombre d\'animaux vus\n                    attendus = t[5]\n                elif t[4] == 0x2A and attendus:  # place et numéro d\'un animal\n                    attendus -= 1\n                    s = (t[9] + 256 * t[10]) * (t[11] + 256 * t[12]) + (0 if t[13] == 7 else 100000)\n                    if s > surface:\n                        surface, numero = s, t[13]\n                if attendus == 0:\n                    return numero\n    except OSError:  # caméra débranchée\n        pass\n    return None\n\n# attend que la HuskyLens soit allumée (croix sur l\'écran)\nwhile 0x32 not in i2c.scan():\n    display.show(Image.NO)\n    sleep(200)\ndisplay.clear()\ni2c.write(0x32, trame(0x2D, b"\\x02\\x00"))  # mode reconnaissance d\'objets\nsleep(500)\n',
camera:'# retient l\'animal présent : il doit être vu pendant 0,6 s, et il est parti après 2 s sans le voir\ncamera_animal = 0\ncamera_candidat = 0\ncamera_depuis = 0\ncamera_vu = 0\ncamera_lu = 0\ndef regarder():\n    global camera_animal, camera_candidat, camera_depuis, camera_vu, camera_lu\n    t = running_time()\n    if t - camera_lu < 100:\n        return\n    camera_lu = t\n    n = lire_camera()\n    if n is not None:\n        if n != camera_candidat:\n            camera_candidat = n\n            camera_depuis = t\n        if n and (n == camera_animal or t - camera_depuis >= 600):\n            camera_animal = n\n            camera_vu = t\n    if t - camera_vu > 2000:\n        camera_animal = 0\n',
voit:'# numéros : 1 oiseau, 2 chat, 3 chien, 4 cheval, 5 mouton, 6 vache, 7 personne\ndef voit(premier, dernier):\n    regarder()\n    return premier <= camera_animal <= dernier\n',
nouvel_animal:'# donne le numéro de l\'animal qui vient d\'arriver, sinon 0\ncamera_annonce = 0\ndef nouvel_animal():\n    global camera_annonce\n    regarder()\n    if camera_animal == camera_annonce:\n        return 0\n    camera_annonce = camera_animal\n    return camera_animal\n',
distance:'# télémètre à ultrasons Grove (un seul fil) : distance en cm, au plus une mesure toutes les 60 ms\ndistance_t = -100\ndistance_v = 500\ndef distance_cm(broche):\n    global distance_t, distance_v\n    if running_time() - distance_t < 60:\n        return distance_v\n    broche.write_digital(0)\n    utime.sleep_us(5)\n    broche.write_digital(1)\n    utime.sleep_us(10)\n    broche.write_digital(0)\n    broche.read_digital()  # la broche écoute maintenant l\'écho\n    duree = machine.time_pulse_us(broche, 1, 30000)\n    distance_v = round(duree / 58) if duree > 0 else 500\n    distance_t = running_time()\n    return distance_v\n',
// point d'eau : télémètre sur P13, température sur P1, détecteur de mouvement sur P15, pompe sur MOTOR 1
distance_eau:'# distance entre le capteur et l\'eau, en cm : la valeur du milieu de 5 mesures (500 : pas de mesure)\ndef distance_eau():\n    mesures = []\n    for i in range(5):\n        mesures.append(distance_cm(pin13))\n        sleep(70)\n    return sorted(mesures)[2]\n',
montrer_eau:'def montrer_eau():\n    d = distance_eau()\n    montrer(d if d < 500 else "?")\n',
eau_basse:'# vrai quand l\'eau devient basse, puis toutes les 10 s tant qu\'elle le reste\neau_lue = -2000\neau_vue = 500\neau_alertes = {}\ndef eau_basse(cm):\n    global eau_lue, eau_vue\n    if running_time() - eau_lue >= 2000:\n        eau_vue = distance_eau()\n        eau_lue = running_time()\n    if not cm < eau_vue < 100:  # assez d\'eau, ou mesure impossible\n        if cm in eau_alertes and eau_vue < cm:\n            del eau_alertes[cm]\n        return False\n    if cm in eau_alertes and running_time() - eau_alertes[cm] < 10000:\n        return False\n    eau_alertes[cm] = running_time()\n    return True\n',
donner_eau:'# pompe (MOTOR 1), avec trois sécurités : bac plein, capteur sans mesure, eau qui ne monte pas\npompe_total = 0\npompe_repere = 500\ndef donner_eau(secondes):\n    global pompe_total, pompe_repere\n    d = distance_eau()\n    if d >= 100:  # capteur débranché ou mal placé\n        display.scroll("?")\n        return\n    if d <= 5:\n        display.scroll("plein")\n        return\n    if d < pompe_repere:  # l\'eau est montée : tout va bien\n        pompe_total = 0\n    pompe_repere = d\n    if pompe_total + secondes > 30:  # réserve vide ou tuyau débranché\n        display.scroll("reserve ?")\n        return\n    pompe_total += secondes\n    moteur(0, 100)\n    sleep(secondes * 1000)\n    for i in range(3):  # répété : la pompe doit vraiment s\'arrêter\n        moteur(0, 0)\n        sleep(20)\n',
il_fait_chaud:'# vrai une fois quand la température dépasse la limite ; prêt à recommencer 1 degré plus bas\nchaud_dit = {}\ndef il_fait_chaud(limite):\n    t = lire_temperature(pin1)\n    if t < limite - 1:\n        chaud_dit[limite] = False\n    if t <= limite or chaud_dit.get(limite):\n        return False\n    chaud_dit[limite] = True\n    return True\n',
visite_eau:'# vrai quand quelqu\'un bouge après 5 s de calme\npir_vu = -5000\ndef visite_eau():\n    global pir_vu\n    if not pin15.read_digital():\n        return False\n    nouveau = running_time() - pir_vu >= 5000\n    pir_vu = running_time()\n    return nouveau\n',
compteur:'# compteur de visites\nnb_visites = 0\ndef ajouter_visite():\n    global nb_visites\n    nb_visites += 1\n',
noms:'noms_animaux = ("rien", "oiseau", "chat", "chien", "cheval", "mouton", "vache", "personne")\n',
noter:'# envoie une ligne au journal de la page par le câble USB\ndef noter(quoi, valeur):\n    if isinstance(valeur, float):\n        valeur = round(valeur, 1)\n    print("JOURNAL;" + quoi + ";" + str(valeur))\n',
ruban:'# ruban de 30 DEL de couleur (WS2813) : rouge, vert, bleu de 0 à 255, réduits par la luminosité (en %)\nruban_lum = 8\ndef ruban_remplir(ruban, couleur, debut=0, fin=30):\n    for n in range(debut, fin):\n        ruban[n] = tuple([c * ruban_lum // 100 for c in couleur])\n    ruban.show()\n',
ruban_une:'# une seule DEL, numérotée de 1 à 30\ndef ruban_une(ruban, numero, couleur):\n    n = int(numero) - 1\n    if 0 <= n < 30:\n        ruban_remplir(ruban, couleur, n, n + 1)\n',
ruban_clignoter:'def ruban_clignoter(ruban, couleur, fois):\n    for _ in range(max(0, min(50, int(fois)))):\n        ruban_remplir(ruban, couleur)\n        sleep(300)\n        ruban.clear()\n        sleep(300)\n',
ruban_defiler:'def ruban_defiler(ruban, couleur):\n    for n in range(30):\n        ruban_remplir(ruban, (0, 0, 0))\n        ruban_remplir(ruban, couleur, n, n + 1)\n        sleep(30)\n    ruban.clear()\n',
rvb:'# les 4 DEL de couleur du BitMaker (broche P13) : rouge, vert, bleu\npixels = neopixel.NeoPixel(pin13, 4)\ndef colorer(numeros, couleur):\n    for n in numeros:\n        pixels[n] = couleur\n    pixels.show()\n'};
function generer(C){const {ws,stmt,instOf,TYPES,warn,isNum}=C,besoin={},aide=new Set(),evts=ws.getTopBlocks(true).filter(b=>/^vb_mb_ev_/.test(b.type)&&stmt(b,'DO')),dormir=evts.length?'attendre':'sleep';let niv=0;
 // blocs propres à la carte
 const F=(b,n)=>b.getFieldValue(n),E=(b,n)=>nu(num(stmt(b,n))),ent=x=>isNum(x)?String(Math.round(+x)):'int('+x+')';
 const sansAccent=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").replace(/[«»“”]/g,'"').replace(/œ/g,'oe').replace(/[^\x20-\x7e]/g,''),chaine=t=>'"'+t.replace(/\\/g,'\\\\').replace(/"/g,'\\"')+'"';
 const radio=()=>{besoin.radio=true;},A=n=>{aide.add(n);return n;},CT=C.carte==='mbreka'?'reka:':C.carte==='mbsumo'?'sumo:':'',K=(...l)=>l.forEach(n=>aide.add(AIDES[CT+n]?CT+n:n));
 // caméra : la source est donnée par le bloc « caméra : utiliser », sinon la webcam
 const camera=()=>{if(aide.has('camera'))return;const l=ws.getAllBlocks(false).filter(b=>b.type==='vb_mb_camera'),s=l.length?F(l[0],'S'):C.source||'webcam';
  if(!l.length&&!C.source)warn('Place « caméra : utiliser » dans « Au démarrage » pour choisir la webcam ou la HuskyLens. En attendant, c’est la webcam.');if(l.some(b=>F(b,'S')!==s))warn('Le programme choisit deux caméras : seule la première est utilisée.');
  if(s==='husky'&&C.carte==='mbseule')warn('La HuskyLens se branche sur une prise I2C : choisis « sur le BitMaker V2 » ou « sur la REKA:BIT » en haut de la page.');A('camera_'+s);A('camera');};
 // capteurs Grove : la prise est choisie dans le bloc ; deux capteurs différents ne peuvent pas partager une prise
 const prises={},NOMC={presence:'détecteur de présence',distance:'télémètre',tempair:'capteur de température',ruban:'ruban de DEL'},prise=b=>{const p=F(b,'P'),q=b.type.slice(6);
  if(!PRISES().some(o=>o[1]===p))warn('La prise P'+p+' n’existe pas sur cette carte : choisis-en une autre.');if(prises[p]&&prises[p]!==q)warn('La prise P'+p+' est utilisée par deux capteurs ('+NOMC[prises[p]]+' et '+NOMC[q]+') : branche-les sur deux prises différentes.');prises[p]=q;return 'pin'+p;};
 // ruban : la prise et la puissance viennent du bloc « ruban de DEL branché sur », ou des réglages de la page (missions)
 let rub=null;const ruban=()=>{if(!rub){const l=ws.getAllBlocks(false).filter(b=>b.type==='vb_mb_ruban');if(!l.length&&!C.ruban)warn('Place « ruban de DEL branché sur » dans « Au démarrage » pour choisir sa prise. En attendant, c’est P1.');if(l.length>1)warn('Le programme choisit deux rubans : seul le premier est utilisé.');
   rub=l.length?{pin:prise(l[0]),lum:F(l[0],'A')}:{pin:'pin'+(C.ruban?C.ruban.prise:'1'),lum:C.ruban?C.ruban.lum:'8'};A('ruban');}return 'ruban';},teinteR=b=>'('+F(b,'C')+')';
 // bloc réservé à une autre carte : signalé une seule fois, puis ignoré
 const ailleurs=new Set(),pasIci=t=>{const b=BLOCS.find(x=>x[0]===t);if(!b||surCarte(b,C.carte))return false;if(!ailleurs.has(t)){ailleurs.add(t);warn('Le bloc « '+b[2].replace(/%\d/g,'…')+' » a besoin de la carte '+cartesDe(b).map(c=>NOM_CARTE[c]).join(' ou ')+' : choisis-la en haut de la page. Il est ignoré.');}return true;};
 const roues=(b,g,d)=>{K('carte','moteur','rouler');besoin.moteurs=true;const v=E(b,'V'),f=k=>k===0?'0':isNum(v)?String(k*Math.min(100,Math.max(0,+v))||0):k<0?'-('+v+')':v;return 'rouler('+f(g)+', '+f(d)+')';},
  rang={g:['0'],d:['1'],x:['0','1']},numServo=b=>{const n=+F(b,'N');if(CT==='sumo:'&&n>2){warn('La SUMO:BIT n’a que 2 prises pour servomoteurs : le servomoteur '+n+' est ignoré.');return 0;}K('carte','servo');besoin.moteurs=true;return n;};
 const MBV={presence:b=>'('+prise(b)+'.read_digital() == 1)',distance:b=>{A('distance');return 'distance_cm('+prise(b)+')';},tempair:b=>{besoin.temp=true;return 'lire_temperature('+prise(b)+')';},animal:b=>{camera();A('voit');const a=F(b,'A');return a==='x'?'voit(1, 6)':'voit('+a+', '+a+')';},bouton:b=>F(b,'B')==='ab'?'(button_a.is_pressed() and button_b.is_pressed())':'button_'+F(b,'B')+'.is_pressed()',appui:b=>{if(evts.some(e=>e.type==='vb_mb_ev_bouton'&&(F(e,'B')===F(b,'B')||F(e,'B')==='ab')))warn('Le bouton '+F(b,'B').toUpperCase()+' a déjà un bloc « lorsque le bouton est pressé » : c’est lui qui reçoit les appuis. N’utilise pas « a été pressé » en plus.');return 'button_'+F(b,'B')+'.was_pressed()';},logo:()=>'pin_logo.is_touched()',
  touche:b=>{const p='P'+F(b,'P'),i=C.INSTS.find(o=>o.port&&C.pinsOf(o).includes(p));if(i)warn('La broche '+p+' est déjà utilisée par « '+i.label+' » : elle ne peut pas servir de touche.');return 'pin'+F(b,'P')+'.is_touched()';},
  geste:b=>'accelerometer.'+(/shake|freefall/.test(F(b,'G'))?'was':'is')+'_gesture("'+F(b,'G')+'")',temp:()=>'temperature()',lum:()=>'display.read_light_level()',bruit:()=>'microphone.sound_level()',acc:b=>F(b,'AXE')==='force'?'accelerometer.get_strength()':'accelerometer.get_'+F(b,'AXE')+'()',bouss:()=>'compass.heading()',
  point:b=>A('led_allumee')+'('+E(b,'X')+', '+E(b,'Y')+')',recu:()=>{if(evts.some(e=>e.type==='vb_mb_ev_radio'))warn('« lorsqu’un message est reçu par radio » reçoit déjà les messages : n’utilise pas « un message est arrivé » en plus.');radio();A('radio');return 'radio_recu()';},recunb:()=>{radio();A('radio');return A('nombre_recu')+'()';},recutxt:b=>{radio();A('radio');return '(radio_message == '+chaine(String(F(b,'TXT')||''))+')';},
  adv:b=>{const p=F(b,'P'),pris=C.INSTS.filter(i=>/^P1[2-6]$/.test(i.port||'')&&(p==='0'||i.port==='P'+p));if(pris.length)warn('« adversaire détecté » lit la broche '+pris.map(i=>i.port+', déjà utilisée par « '+i.label+' »').join(' ; ')+'.');K('adversaire');if(p==='0'){K('aucun_adversaire');return 'aucun_adversaire()';}return 'adversaire(pin'+p+')';},
  blanc:b=>{K('bords');if(!ws.getAllBlocks(false).some(o=>o.type==='vb_mb_regler'))warn('Capteurs de bord : place « régler les capteurs de bord sur le noir » au démarrage, sinon le blanc risque d’être mal reconnu.');const c=F(b,'C');return c==='x'?'(bord_blanc(0) or bord_blanc(1))':'bord_blanc('+c+')';},
  bord:b=>'pin'+F(b,'C')+'.read_analog()',mode:()=>{K('lire_carte');return 'lire_carte(35)';},courant:b=>{K('lire_carte');const r=F(b,'M')==='g'?27:25;return '((lire_carte('+r+') * 256 + lire_carte('+(r+1)+')) / 100)';},
  tension:()=>{K('lire_carte');return CT==='reka:'?'(lire_carte(12) / 10)':'((lire_carte(31) * 256 + lire_carte(32)) / 100)';}};
 const eau=()=>{A('distance');A('distance_eau');};
 const MBI={ruban:()=>{ruban();return '# ruban de DEL sur '+rub.pin;},ruban_tout:b=>'ruban_remplir('+ruban()+', '+teinteR(b)+')',ruban_une:b=>A('ruban_une')+'('+ruban()+', '+E(b,'V')+', '+teinteR(b)+')',ruban_cligne:b=>A('ruban_clignoter')+'('+ruban()+', '+teinteR(b)+', '+E(b,'V')+')',ruban_defile:b=>A('ruban_defiler')+'('+ruban()+', '+teinteR(b)+')',ruban_eteint:()=>ruban()+'.clear()',montre_eau:()=>{eau();A('montrer');return A('montrer_eau')+'()';},pompe:b=>{eau();K('carte','moteur');besoin.moteurs=true;return A('donner_eau')+'('+Math.max(0,Math.min(5,Math.round(+F(b,'S')||0)))+')';},montre_temp:()=>{besoin.temp=true;return A('montrer')+'(round(lire_temperature(pin1)))';},air:b=>'music.play(music.'+F(b,'M')+', pin=None)',ajoute:()=>{A('compteur');return 'ajouter_visite()';},visites:()=>{A('compteur');return A('montrer')+'(nb_visites)';},previent:()=>{radio();return 'radio.send("animal")';},journal_a:b=>{camera();A('noms');A('noter');return 'noter(noms_animaux[camera_animal], '+E(b,'V')+')';},journal_t:b=>{A('noter');return 'noter('+chaine(sansAccent(F(b,'TXT')).replace(/;/g,','))+', '+E(b,'V')+')';},camera:b=>{camera();return '# caméra : '+(F(b,'S')==='husky'?'HuskyLens':'webcam de l’ordinateur');},nombre:b=>A('montrer')+'('+E(b,'V')+')',leds:b=>'display.show(Image("'+(F(b,'GRILLE')||'0'.repeat(25)).replace(/1/g,'9').match(/.{5}/g).join(':')+'"))',icone:b=>'display.show(Image.'+F(b,'ICONE')+')',fleche:b=>'display.show(Image.'+F(b,'FLECHE')+')',
  texte:b=>'display.scroll('+chaine(sansAccent(F(b,'TXT')))+')',efface:()=>'display.clear()',
  // pin=None : haut-parleur de la carte seulement, la prise P0 reste libre pour un module
  note:b=>'music.pitch('+F(b,'NOTE')+', '+Math.round(F(b,'S')*1000)+', pin=None)  # '+NOTES.find(n=>n[1]===F(b,'NOTE'))[0],freq:b=>'music.pitch('+ent(E(b,'F'))+', '+Math.round(F(b,'S')*1000)+', pin=None)',
  melodie:b=>'music.play(music.'+F(b,'M')+', pin=None'+(F(b,'W')==='0'?', wait=False':'')+')',son:b=>'audio.play(Sound.'+F(b,'M')+', pin=None)',volume:b=>{const v=E(b,'V');return 'set_volume('+(isNum(v)?Math.round(Math.min(100,Math.max(0,+v))*2.55):'int(max(0, min(100, '+v+')) * 2.55)')+')';},silence:()=>'music.stop(None)\naudio.stop()',
  allume:b=>A('led')+'('+E(b,'X')+', '+E(b,'Y')+', 9)',eteint:b=>A('led')+'('+E(b,'X')+', '+E(b,'Y')+', 0)',inverse:b=>{A('led_allumee');const x=E(b,'X'),y=E(b,'Y');return A('led')+'('+x+', '+y+', 0 if led_allumee('+x+', '+y+') else 9)';},graphe:b=>A('graphe')+'('+E(b,'V')+', '+E(b,'MAX')+')',
  groupe:b=>{radio();return 'radio.config(group='+F(b,'N')+')';},envnb:b=>{radio();return 'radio.send(str('+E(b,'V')+'))';},envtxt:b=>{radio();const t=String(F(b,'TXT')||'');if(new TextEncoder().encode(t).length>28)warn('Texte trop long pour la radio (28 caractères environ) : raccourcis-le.');return 'radio.send('+chaine(t)+')';},recumtr:()=>{radio();A('radio');return A('montrer')+'(radio_message)';},
  rvb:b=>{A('rvb');const n=F(b,'N');return 'colorer('+(n==='x'?'range(4)':'['+n+']')+', ('+F(b,'C')+'))  # '+TEINTES.find(t=>t[1]===F(b,'C'))[0];},
  av:b=>roues(b,1,1)+'  # avancer',ar:b=>roues(b,-1,-1)+'  # reculer',tg:b=>roues(b,F(b,'MODE')==='A'?0:-1,1)+'  # tourner à gauche',td:b=>roues(b,1,F(b,'MODE')==='A'?0:-1)+'  # tourner à droite',
  stop:()=>{K('carte','moteur','rouler');return 'rouler(0, 0)  # arrêter';},
  mot:b=>{K('carte','moteur');besoin.moteurs=true;const v=E(b,'V'),ar=F(b,'S')==='-1',x=isNum(v)?String((ar?-1:1)*Math.min(100,Math.max(0,+v))||0):ar?'-('+v+')':v;return rang[F(b,'M')].map(n=>'moteur('+n+', '+x+')').join('\n');},
  motstop:b=>{K('carte','moteur');return rang[F(b,'M')].map(n=>'moteur('+n+', 0)').join('\n');},
  servo:b=>{const n=numServo(b);return n?'servo('+n+', '+E(b,'V')+')':'# servomoteur ignoré';},servooff:b=>{K('carte');return 'carte('+F(b,'N')+', 0)  # relâcher le servomoteur S'+F(b,'N');},
  regler:()=>{K('bords');return 'regler_bords()';},
  rvb2:b=>{K('carte','couleur');const n=F(b,'N');return 'colorer('+(n==='x'?'range(2)':'['+n+']')+', ('+F(b,'C')+'))  # '+TEINTES.find(t=>t[1]===F(b,'C'))[0];}};
 const nomV=b=>{const v=C.varOf(b);return RESERVES.has(v.c)||/^pin\d/.test(v.c)?v.c+'_var':v.c;};
 const broche=p=>'pin'+p.slice(1);
 function mod(b){const i=instOf(b.getFieldValue('INST'));
  if(!i){warn('Un bloc utilise un module qui n\'est pas (ou plus) dans le montage.');return null;}
  if(!modules(C.carte).includes(i.type)){warn('« '+i.label+' » n\'est pas encore disponible avec cette carte : son bloc est ignoré.');return null;}
  if(!i.port){warn('Le module « '+i.label+' » est utilisé dans le programme mais n\'est branché sur aucun connecteur.');return null;}
  return broche(i.port);}
 const num=b=>{if(!b){warn('Un calcul est incomplet : une case vide a été remplacée par 0.');return '0';}return val(b);};
 const OP={ADD:'+',MINUS:'-',MULTIPLY:'*',DIVIDE:'/',POWER:'**'},CMP={EQ:'==',NEQ:'!=',LT:'<',LTE:'<=',GT:'>',GTE:'>='};
 const nu=c=>{if(c[0]!=='('||c[c.length-1]!==')')return c;let n=0;for(let k=0;k<c.length;k++){if(c[k]==='(')n++;else if(c[k]===')'&&!--n&&k<c.length-1)return c;}return c.slice(1,-1);};
 const LIRE={vb_reflect_read:p=>{if(analogique(p))return p+'.read_analog()';warn('La broche P'+p.slice(3)+' ne sait lire que 0 ou 1 : « réflexion » vaut ici 0 (clair) ou 1023 (foncé). Pour une vraie mesure, branche le Maker Reflect sur P0, P1 ou P2.');return '('+p+'.read_digital() * 1023)';},vb_sharp_raw:p=>p+'.read_analog()',vb_sharp_cm:p=>{K('distance_sharp');return 'distance_sharp('+p.slice(3)+')';},vb_light_read:p=>p+'.read_analog()',vb_pot_read:p=>p+'.read_analog()',vb_temp_read:p=>{besoin.temp=true;return 'lire_temperature('+p+')';}};
 const VRAI=p=>'('+p+'.read_digital() == 1)';
 const TEST={vb_reflect_black:p=>analogique(p)?'('+p+'.read_analog() > 465)':VRAI(p),vb_line_black:VRAI,vb_button_pressed:VRAI,vb_micro_pressed:VRAI,vb_touch:VRAI,vb_switch_on:(p,b)=>'('+p+'.read_digital() == '+(b.getFieldValue('LEVEL')==='LOW'?0:1)+')'};
 function val(b){const t=b&&b.type;
  if(!b){warn('Une comparaison est incomplète : une case vide a été remplacée par 0.');return '0';}
  if(t==='math_number')return String(Number(b.getFieldValue('NUM'))||0);
  if(t==='vb_case'){const x=String(b.getFieldValue('NUM')||'').trim().replace(',','.');if(x===''||x==='-'||x==='.'){warn('Une case est restée vide : elle compte pour 0.');return '0';}return String(Number(x)||0);}
  if(t==='variables_get')return nomV(b);
  if(t==='logic_boolean')return b.getFieldValue('BOOL')==='TRUE'?'True':'False';
  if(t==='math_arithmetic'){const o=b.getFieldValue('OP'),a=num(stmt(b,'A')),c=num(stmt(b,'B'));if(o==='DIVIDE'&&isNum(c)&&+c===0){warn('Un calcul divise par 0 : il est remplacé par 0.');return '0';}return '('+a+' '+OP[o]+' '+c+')';}
  if(t==='math_constrain')return 'max('+nu(num(stmt(b,'LOW')))+', min('+nu(num(stmt(b,'HIGH')))+', '+nu(num(stmt(b,'VALUE')))+'))';
  if(t==='logic_operation'){const A=stmt(b,'A'),B=stmt(b,'B');if(!A||!B)warn('Un bloc « et / ou » est incomplet : une case vide compte comme « faux ».');return '('+(A?val(A):'False')+(b.getFieldValue('OP')==='OR'?' or ':' and ')+(B?val(B):'False')+')';}
  if(t==='logic_negate'){const A=stmt(b,'BOOL');if(!A)warn('Un bloc « pas » est vide : il compte comme « vrai ».');return '(not '+(A?val(A):'False')+')';}
  if(t==='vb_timer'){besoin.chrono=true;return '((running_time() - chrono_debut) / 1000)';}
  if(t==='vb_between')return '('+val(stmt(b,'A'))+' '+(CMP[b.getFieldValue('OP1')]||'<')+' '+val(stmt(b,'B'))+' '+(CMP[b.getFieldValue('OP2')]||'<')+' '+val(stmt(b,'C'))+')';
  if(t==='logic_compare')return '('+val(stmt(b,'A'))+' '+CMP[b.getFieldValue('OP')]+' '+val(stmt(b,'B'))+')';
  if(/^vb_mb_/.test(t)&&MBV[t.slice(6)]&&pasIci(t.slice(6)))return C.kindOf(b)==='bool'?'False':'0';
  if(/^vb_mb_/.test(t)&&MBV[t.slice(6)])return MBV[t.slice(6)](b);
  if(LIRE[t]){const p=mod(b);return p?LIRE[t](p,b):'0';}
  if(TEST[t]){const p=mod(b);return p?TEST[t](p,b):'False';}
  if(b.getFieldValue('INST')){mod(b);return C.kindOf(b)==='bool'?'False':'0';}
  warn('Le bloc « '+t+' » n\'est pas encore traduit pour la micro:bit.');return '0';}
 const cond=b=>{if(!b){warn('Un bloc « si » n\'a pas de condition : sa partie « faire » ne s\'exécutera jamais.');return 'False';}return nu(val(b));};
 function suite(b,ind){let s='';while(b){s+=bloc(b,ind);b=b.getNextBlock();}return s;}
 const corps=(b,ind)=>{const s=suite(b,ind);return /^\s*[^\s#]/m.test(s)?s:s+ind+'pass\n';};
 const ECRIRE={vb_led_on:1,vb_led_off:0,vb_buzzer_on:1,vb_buzzer_off:0};
 function bloc(b,ind){const t=b.type,I=ind+'    ';
  if(/^vb_mb_/.test(t)&&MBI[t.slice(6)]&&pasIci(t.slice(6)))return ind+'# bloc ignoré : il a besoin d\'une autre carte\n';
  if(/^vb_mb_/.test(t)&&MBI[t.slice(6)])return MBI[t.slice(6)](b).split('\n').map(l=>ind+l+'\n').join('');
  if(t==='vb_led'||t==='vb_buzzer'){const p=mod(b);return p?ind+p+'.write_digital('+(b.getFieldValue('ETAT')==='0'?0:1)+')\n':ind+'# module non branché\n';}
  if(t in ECRIRE){const p=mod(b);return p?ind+p+'.write_digital('+ECRIRE[t]+')\n':ind+'# module non branché\n';}
  if(t==='variables_set'){const v=C.varOf(b),e=stmt(b,'VALUE');if(!e)warn('Le bloc « mettre "'+v.name+'" à » n\'a pas de valeur : 0 est utilisé.');v.set=true;v.kinds.add(C.kindOf(e));return ind+nomV(b)+' = '+(e?nu(val(e)):'0')+'\n';}
  if(t==='math_change'){const v=C.varOf(b),d=stmt(b,'DELTA');v.set=true;v.kinds.add('int');return ind+nomV(b)+' += '+(d?nu(val(d)):'1')+'\n';}
  if(t==='vb_wait_until'){const c=stmt(b,'COND');if(!c){warn('Un bloc « attendre jusqu’à ce que » n\'a pas de condition : il est ignoré.');return ind+'# attente sans condition : ignorée\n';}return ind+'while not '+(/^\(.*\)$/.test(val(c))?val(c):'('+val(c)+')')+':\n'+I+dormir+'(5)\n';}
  if(t==='vb_timer_reset'){besoin.chrono=true;return ind+'chrono_debut = running_time()  # chronomètre à zéro\n';}
  if(t==='vb_stop')return ind+'while True:  # fin du programme\n'+I+'sleep(1000)\n';
  if(t==='vb_serial'){const x=String(b.getFieldValue('TXT')||'').replace(/\\/g,'\\\\').replace(/"/g,'\\"'),v=C.valeurMon(b);return ind+'print('+(v?(x?'"'+x+'", ':'')+nu(val(v)):'"'+x+'"')+')\n';}
  if(t==='vb_delay'){const v=Math.max(0,Number(b.getFieldValue('MS'))||0),s=(b.getFieldValue('UNIT')||'ms')==='s';return ind+dormir+'('+Math.round(s?v*1000:v)+')'+(s?'  # '+String(v).replace('.',',')+' s':'')+'\n';}
  if(t==='vb_repeat'){const c=stmt(b,'TIMES');let n='0';if(c)n=nu(val(c));else warn('Un bloc « répéter … fois » n\'a pas de nombre : il est ignoré.');const x='tour'+(++niv>1?niv:''),d=corps(stmt(b,'DO'),I);niv--;return ind+'for '+x+' in range('+(isNum(n)?Math.max(0,Math.round(+n)):'round('+n+')')+'):\n'+d;}
  if(t==='controls_if'){let s='',n=0;while(b.getInput('IF'+n)){s+=ind+(n?'elif ':'if ')+cond(stmt(b,'IF'+n))+':\n'+corps(stmt(b,'DO'+n),I);n++;}if(b.getInput('ELSE'))s+=ind+'else:\n'+corps(stmt(b,'ELSE'),I);return s;}
  if(b.getFieldValue('INST')){mod(b);return ind+'# bloc ignoré : module pas encore disponible avec la micro:bit\n';}
  warn('Le bloc « '+t+' » n\'est pas encore traduit pour la micro:bit.');return ind+'# bloc non traduit : '+t+'\n';}
 const tops=ws.getTopBlocks(true),d=tops.find(b=>b.type==='vb_setup'),l=tops.find(b=>b.type==='vb_loop');
 const deb=d?suite(stmt(d,'DO'),''):'',lb=l&&stmt(l,'DO'),bcl=evts.length?(lb?'    evenements()\n'+suite(lb,'    '):'    attendre(10)\n'):corps(lb,'    ');
 const fonctions=evts.map((e,k)=>{const q=e.type.slice(9),x=q==='bouton'?'bouton_'+F(e,'B'):q==='geste'?'geste_'+F(e,'G').replace(' ','_'):q==='animal'?ANIMAUX.find(a=>a[1]===F(e,'A'))[0].replace(/^une? /,''):q;let n='quand_'+x;if(evts.slice(0,k).some(o=>o.nom===n))n+='_'+(k+1);return {q:q==='alerte'?'radio':q,nom:n,b:q==='bouton'?F(e,'B'):'',g:q==='geste'?F(e,'G'):'',a:q==='animal'?F(e,'A'):'',n:Math.round(+(F(e,'CM')||F(e,'C'))||0),corps:suite(stmt(e,'DO'),'    ')};});
 if(evts.some(e=>/^vb_mb_ev_(radio|alerte)$/.test(e.type))){besoin.radio=true;aide.add('radio');}
 if(evts.some(e=>e.type==='vb_mb_ev_animal')){camera();aide.add('nouvel_animal');}
 if(evts.some(e=>e.type==='vb_mb_ev_basse')){eau();A('eau_basse');}if(evts.some(e=>e.type==='vb_mb_ev_chaud')){besoin.temp=true;A('il_fait_chaud');}if(evts.some(e=>e.type==='vb_mb_ev_visite'))A('visite_eau');
 let tete='from microbit import *\n',g='';
 if(/^\s*music\./m.test([deb,bcl,...fonctions.map(o=>o.corps)].join('\n')))tete+='import music\n';if(besoin.radio)tete+='import radio\n';if(CT)K('carte');if(aide.has('rvb')||aide.has('reka:couleur')||rub)tete+='import neopixel\n';if(aide.has('distance'))tete+='import machine\nimport utime\n';
 if(besoin.radio)g+='\nradio.on()\n'+(C.equipe?'radio.config(group='+C.equipe+')  # le numéro de ton équipe\n':'');Object.keys(AIDES).forEach(k=>{if(aide.has(k))g+='\n'+AIDES[k];});if(rub)g+=(rub.lum==='8'?'':'ruban_lum = '+rub.lum+'  # alimentation séparée\n')+'\nruban = neopixel.NeoPixel('+rub.pin+', 30)\nruban.clear()\n';
 if(besoin.temp){tete+='import math\n';g+='\n# température en °C à partir de la thermistance (formule du fabricant, Grove Temperature Sensor V1.2)\ndef lire_temperature(broche):\n    a = min(max(broche.read_analog(), 1), 1022)\n    r = 1023 / a - 1\n    return 1 / (math.log(r) / 4275 + 1 / 298.15) - 273.15\n';}
 const vars=Object.values(C.varInfo()).filter(v=>v.used);
 if(vars.length){g+='\n# variables\n';vars.forEach(v=>{const c=RESERVES.has(v.c)||/^pin\d/.test(v.c)?v.c+'_var':v.c;g+=c+' = '+(v.kinds.size===1&&v.kinds.has('bool')?'False':'0')+(c!==v.name?'  # « '+v.name+' »':'')+'\n';if(!v.set)warn('La variable « '+v.name+' » est utilisée mais ne reçoit jamais de valeur : elle vaut 0.');});}
 if(besoin.chrono)g+=(vars.length?'':'\n')+'chrono_debut = running_time()  # départ du chronomètre\n';
 if(evts.length){const noms=vars.map(v=>RESERVES.has(v.c)||/^pin\d/.test(v.c)?v.c+'_var':v.c).concat(besoin.chrono?['chrono_debut']:[]),de=(q,x)=>fonctions.filter(o=>o.q===q&&(x===undefined||o.b===x)),app=(l,i)=>l.map(o=>i+o.nom+'()\n').join('');
  g+=fonctions.map(o=>'\ndef '+o.nom+'():\n'+(noms.length?'    global '+noms.join(', ')+'\n':'')+(/^\s*[^\s#]/m.test(o.corps)?o.corps:o.corps+'    pass\n')).join('');
  let v='';const A1=de('bouton','a'),B1=de('bouton','b'),AB=de('bouton','ab');
  if(AB.length)v+='    a, b = button_a.was_pressed(), button_b.was_pressed()\n    if a or b:\n        sleep(80)  # le temps d\'appuyer sur l\'autre bouton\n        a, b = a or button_a.was_pressed(), b or button_b.was_pressed()\n    if a and b:\n'+app(AB,'        ')+(A1.length?'    elif a:\n'+app(A1,'        '):'')+(B1.length?'    elif b:\n'+app(B1,'        '):'');
  else [['a',A1],['b',B1]].forEach(([n,l])=>{if(l.length)v+='    if button_'+n+'.was_pressed():\n'+app(l,'        ');});
  if(de('logo').length)v+='    doigt = pin_logo.is_touched()\n    nouveau = doigt and not logo_touche  # le doigt vient de se poser\n    logo_touche = doigt\n    if nouveau:\n'+app(de('logo'),'        ');
  [...new Set(de('geste').map(o=>o.g))].forEach(x=>{v+='    if accelerometer.was_gesture("'+x+'"):\n'+app(de('geste').filter(o=>o.g===x),'        ');});
  if(de('radio').length)v+='    while radio_recu():\n'+app(de('radio'),'        ');
  if(de('animal').length)v+='    vu = nouvel_animal()\n'+de('animal').map(o=>'    if '+(o.a==='x'?'1 <= vu <= 6':'vu == '+o.a)+':\n        '+o.nom+'()\n').join('');
  // deux blocs avec le même nombre partagent la même alerte : un seul test, les deux réponses
  [['basse','eau_basse'],['chaud','il_fait_chaud']].forEach(([q,f])=>[...new Set(de(q).map(o=>o.n))].forEach(n=>{v+='    if '+f+'('+n+'):\n'+app(de(q).filter(o=>o.n===n),'        ');}));
  if(de('visite').length)v+='    if visite_eau():\n'+app(de('visite'),'        ');
  g+='\n# regarde si un événement est arrivé et lance ses instructions\noccupe = False\n'+(de('logo').length?'logo_touche = False\n':'')+'def evenements():\n    global occupe'+(de('logo').length?', logo_touche':'')+'\n    if occupe:  # une réponse est déjà en cours\n        return\n    occupe = True\n'+v+'    occupe = False\n\n# attend sans rater les événements\ndef attendre(ms):\n    fin = running_time() + ms\n    evenements()\n    while running_time() < fin:\n        sleep(min(10, max(1, fin - running_time())))\n        evenements()\n';}
 // moteurs arrêtés d'abord : après un nouvel envoi, la carte garderait la vitesse du programme d'avant
 if(CT){const [ad,r0]=CT==='reka:'?[8,5]:[9,9];g+=(besoin.moteurs?'\n# attend que la carte soit allumée (croix sur l\'écran)\nwhile '+ad+' not in i2c.scan():\n    display.show(Image.NO)\n    sleep(200)\ndisplay.clear()\n':'')+'\n# moteurs'+(CT==='reka:'?' et servomoteurs':'')+' arrêtés au départ\n'+ARRET[CT];}
 return tete+g+(deb?'\n# au démarrage\n'+deb:'')+'\n# en boucle\nwhile True:\n'+bcl;}

// coloration simple du Python
function colorer(t){const esc=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 return t.split('\n').map(l=>{let q=false,i=-1;for(let k=0;k<l.length;k++){if(l[k]==='"'&&l[k-1]!=='\\')q=!q;else if(l[k]==='#'&&!q){i=k;break;}}
  const code=i>=0?l.slice(0,i):l,com=i>=0?l.slice(i):'';
  return code.split(/("(?:[^"\\]|\\.)*")/).map((m,k)=>k%2?esc(m):esc(m).replace(/\b(from|import|def|return|global|try|except|None|while|for|in|if|elif|else|not|and|or|pass|True|False)\b|\b(\d+(?:\.\d+)?)\b/g,(x,a)=>'<span class="'+(a?'k':'n')+'">'+x+'</span>')).join('')+(com?'<span class="'+(/ATTENTION/.test(com)?'w':'c')+'">'+esc(com)+'</span>':'');}).join('\n');}

// ---- envoi à la carte
let lib=null,base=null,usb=null;
const script=u=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>ko(new Error('fichier introuvable : '+u));document.head.appendChild(s);});
async function charger(){if(!window.VBMicrobitLib)await(lib=lib||script(BASE+'microbit/microbit-usb.js'));}
async function fichierHex(code){await charger();if(!base){const r=await fetch(BASE+'microbit/micropython-v2.hex');if(!r.ok)throw new Error('MicroPython introuvable sur le site');base=await r.text();}
 const fs=new VBMicrobitLib.MicropythonFsHex(base);fs.write('main.py',code);return fs.getIntelHex();}
const MSG={'no-device-selected':'Aucune carte choisie : clique de nouveau sur « Téléverser » et choisis « BBC micro:bit ».',unsupported:'Envoi possible seulement dans Chrome ou Edge sur ordinateur. Sinon : « Télécharger .hex », puis glisse le fichier sur le lecteur MICROBIT.',
 'device-in-use':'La micro:bit est déjà utilisée par une autre page (MakeCode, éditeur Python…) : ferme-la, puis réessaie.','device-disconnected':'La micro:bit a été débranchée : vérifie le câble USB, puis réessaie.',
 timeout:'La micro:bit ne répond pas : débranche-la, rebranche-la, puis réessaie.','connection-error':'La micro:bit ne répond pas : débranche-la, rebranche-la, puis réessaie.','firmware-update-required':'Cette micro:bit a besoin d’une mise à jour (microbit.org, rubrique « firmware »).'};
const expliquer=e=>MSG[e&&e.code]||'Envoi impossible : '+(e&&e.message||e);
async function connecter(){await charger();
 if(!usb){usb=VBMicrobitLib.createUSBConnection({deviceSelectionMode:VBMicrobitLib.DeviceSelectionMode.UseAnyAllowed,logging:{event(){},error(){},log(){}}});usb.addEventListener('serialdata',recevoir);await usb.initialize();}
 if(usb.status!=='Connected')await usb.connect();return usb;}
// webcam → carte : petits messages par le câble USB, jamais pendant un envoi de programme
let flashe=false,ecrit=false,reste='';const abonnes=[];
const surLigne=f=>abonnes.push(f),recevoir=d=>{const l=(reste+d.data).split('\n');reste=l.pop().slice(-200);l.forEach(x=>abonnes.forEach(f=>f(x.replace(/\r$/,''))));};
const relie=()=>!!usb&&usb.status==='Connected'&&!flashe;
async function envoyer(t){if(!relie()||ecrit)return false;ecrit=true;try{await usb.serialWrite(t);return true;}catch(e){return false;}finally{ecrit=false;}}
async function televerser(code,etape){flashe=true;try{await televerser_(code,etape);}finally{flashe=false;}}
async function televerser_(code,etape){etape('Recherche de la micro:bit…',0.05);await connecter();etape('Préparation du programme…',0.1);const hex=await fichierHex(code);
 await usb.flash(async v=>{if(v!=='V2')throw new Error('cette carte est une micro:bit V1 ; il faut une micro:bit V2');return hex;},{partial:true,progress:(s,f)=>etape(f===undefined?'Envoi à la micro:bit…':'Envoi à la micro:bit… '+Math.round(f*100)+' %',0.1+0.9*(f||0))});
 etape('✓ Programme envoyé : la micro:bit l’exécute.',1);}
const ARRET={'reka:':'for r in range(1, 9):\n    carte(r, 0)\n','sumo:':'carte(9, 0)\ncarte(12, 0)\n'};
// programme « carte vide » : écran, DEL de couleur et moteurs éteints
const vide=c=>c==='mbreka'||c==='mbsumo'?'# Programme « carte vide » envoyé par la Station animaux\nfrom microbit import *\n'+(c==='mbreka'?'import neopixel\n':'')+'display.clear()\n'+(c==='mbreka'?AIDES['reka:carte']+ARRET['reka:']+'pixels = neopixel.NeoPixel(pin8, 2)\npixels.clear()\n':AIDES['sumo:carte']+ARRET['sumo:']+'for r in range(19, 25):  # DEL de couleur\n    carte(r, 0)\n'):VIDE;
const VIDE='# Programme « carte vide » envoyé par la Station animaux\nfrom microbit import *\nimport neopixel\ndisplay.clear()\n# les DEL de couleur du BitMaker gardent leur couleur : on les éteint\npixels = neopixel.NeoPixel(pin13, 4)\npixels.clear()\n';
// carte choisie : les menus « moteur » et « servomoteur » des blocs déjà posés suivent
function choisirCarte(c,ws){carteActive=c;if(ws)ws.getAllBlocks(false).filter(b=>/^vb_mb_(mot|motstop|servo|servooff|presence|distance)$/.test(b.type)).forEach(b=>['M','N','P'].forEach(n=>{const f=b.getField(n);if(f&&f.getOptions){const o=f.getOptions(false).find(x=>x[1]===f.getValue());if(o){f.doValueUpdate_(o[1]);if(f.forceRerender&&b.rendered)f.forceRerender();}}}));}
const api={VIDE,vide,modules,choisirCarte,VOISINE_REKA,BOOLEENS,definirBlocs,rubriques,BLOCS,generer,colorer,televerser,relie,envoyer,surLigne,connecter,fichierHex,expliquer,MODULES,VOISINE,precharger:()=>charger().catch(()=>{})};
if(typeof window!=='undefined')window.VBMicrobit=api;if(typeof module!=='undefined')module.exports=api;
})();
