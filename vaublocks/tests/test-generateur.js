// Vérification sans carte du générateur VAUBLOCKS : node vaublocks/tests/test-generateur.js vaublocks/index.html
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
const gen = src.slice(src.indexOf('// --- générateur'), src.indexOf('// --- fin générateur ---'));

function B(type, opt = {}) {
  const b = { type, fields: opt.f || {}, inputs: opt.i || {}, next: opt.next || null };
  b.getFieldValue = n => b.fields[n];
  b.getInput = n => (n in b.inputs ? {} : null);
  b.getInputTargetBlock = n => b.inputs[n] || null;
  b.getNextBlock = () => b.next;
  return b;
}
const seq = (...bs) => { for (let i = 0; i < bs.length - 1; i++) bs[i].next = bs[i + 1]; return bs[0]; };
// caractéristiques réelles des modules (fichier partagé grove-modules.js)
const TYPES = (() => { eval(fs.readFileSync(require('path').join(__dirname, '..', 'grove-modules.js'), 'utf8') + ';globalThis.__TYPES = TYPES;'); return globalThis.__TYPES; })();
let INSTS = [];
const dom = { code: {}, status: {} };
let tops = [];
const env = new Function('$', 'ws', 'stmt', 'syncLabels', 'TYPES', 'instOf', 'INSTS', 'nextPin', 'pinsOf', "const blocksTypeOf=t=>({relayp:'relay',mdrvm:'mdrv',mkdrive:'mdrv',mdd10:'mdrv',servostd:'servo',cservostd:'cservo'}[t]||t);const BOARDS={uno:{name:'Arduino Uno R3',shield:'Grove Base Shield V2.1',ide:''}};let board='uno';" + gen + '; return generate;');
const VARS = { v1: 'compteur', v2: 'Lumière ambiante', v3: 'appui', v4: 'température', v5: 'int', v6: 'oubliée', v7: 'Kp', v8: 'erreur', v9: 'erreur_avant', v10: 'correction' };
const generate = env(id => dom[id], { getTopBlocks: () => tops, getAllBlocks: () => [], getVariableById: id => (VARS[id] ? { name: VARS[id] } : null) }, (b, n) => b && b.getInputTargetBlock(n), () => {}, TYPES, uid => INSTS.find(i => i.uid === uid), INSTS, p => p[0] + (+p.slice(1) + 1), i => TYPES[i.type].kind === 'I' ? ['A4', 'A5'] : TYPES[i.type].kind === 'S' ? i.port.split('·') : Array.from({ length: TYPES[i.type].pins || 1 }, (_, k) => i.port[0] + (+i.port.slice(1) + k)));

const base = () => [{ uid: 'L', type: 'light', port: 'A0', label: 'Capteur de luminosité' }, { uid: 'D', type: 'led', port: 'D4', label: 'DEL' }];
const light = () => B('vb_light_read', { f: { INST: 'L' } });
const num = v => B('math_number', { f: { NUM: v } });
const cmp = (op, a, z) => B('logic_compare', { f: { OP: op }, i: { A: a, B: z } });
const on = (u = 'D') => B('vb_led_on', { f: { INST: u } }), off = (u = 'D') => B('vb_led_off', { f: { INST: u } }), wait = ms => B('vb_delay', { f: { MS: ms } });
const loop = body => B('vb_loop', { i: { DO: body } });
const setup = body => B('vb_setup', { i: { DO: body } });

const calc = (OP, a, z) => B('math_arithmetic', { f: { OP }, i: { A: a, B: z } }), get = v => B('variables_get', { f: { VAR: v } }), put = (v, e) => B('variables_set', { f: { VAR: v }, i: { VALUE: e } });

const cases = [
  ['1. Clignotement', base(), () => [loop(seq(on(), wait(500), off(), wait(500)))],
   ['digitalWrite(4, HIGH);', 'delay(500);', 'digitalWrite(4, LOW);'], ['ATTENTION']],
  ['2. Seuil avec sinon', base(), () => [loop(B('controls_if', { i: { IF0: cmp('LT', light(), num(500)), DO0: on(), ELSE: off() } }))],
   ['  if (analogRead(A0) < 500) {\n    digitalWrite(4, HIGH);\n  } else {\n    digitalWrite(4, LOW);\n  }'], ['ATTENTION']],
  ['3. Sinon si', base(), () => [loop(B('controls_if', { i: { IF0: cmp('LT', light(), num(300)), DO0: on(), IF1: cmp('GT', light(), num(700)), DO1: off() } }))],
   ['} else if (analogRead(A0) > 700) {'], ['ATTENTION']],
  ['4. Booléen vrai', base(), () => [loop(B('controls_if', { i: { IF0: B('logic_boolean', { f: { BOOL: 'TRUE' } }), DO0: on() } }))],
   ['if (true) {'], ['ATTENTION']],
  ['5. Si imbriqué', base(), () => [loop(B('controls_if', { i: { IF0: cmp('GT', light(), num(100)), DO0: B('controls_if', { i: { IF0: cmp('LT', light(), num(900)), DO0: on() } }) } }))],
   ['  if (analogRead(A0) > 100) {\n    if (analogRead(A0) < 900) {\n      digitalWrite(4, HIGH);\n    }\n  }'], ['ATTENTION']],
  ['6. Démarrage + boucle', base(), () => [setup(on()), loop(wait(100))],
   ['void setup() {\n  pinMode(4, OUTPUT);  // DEL\n  digitalWrite(4, HIGH);\n}', 'delay(100);', '// Câblage : Capteur de luminosité sur A0, DEL sur D4'], ['ATTENTION']],
  ['7. Condition vide signalée', base(), () => [loop(B('controls_if', { i: { IF0: null, DO0: on() } }))],
   ['if (false) {', 'ATTENTION : Un bloc « si » n\'a pas de condition'], []],
  ['8. Bloc hors programme signalé', base(), () => [loop(on()), off()],
   ['ATTENTION : Un bloc est posé en dehors du programme'], []],
  ['9. Case vide dans une comparaison', base(), () => [loop(B('controls_if', { i: { IF0: cmp('LT', light(), null), DO0: on() } }))],
   ['if (analogRead(A0) < 0) {', 'ATTENTION : Une comparaison est incomplète'], []],
  ['10. Bouton : entrée numérique', [{ uid: 'B', type: 'button', port: 'D2', label: 'Bouton' }, ...base()], () => [loop(B('controls_if', { i: { IF0: B('vb_button_pressed', { f: { INST: 'B' } }), DO0: on(), ELSE: off() } }))],
   ['pinMode(2, INPUT);  // Bouton', '  if (digitalRead(2) == HIGH) {'], ['ATTENTION']],
  ['11. Deux DEL distinctes', [{ uid: 'D1', type: 'led', port: 'D5', label: 'DEL 1' }, { uid: 'D2', type: 'led', port: 'D7', label: 'DEL 2' }], () => [loop(seq(on('D1'), off('D2')))],
   ['pinMode(5, OUTPUT);  // DEL 1', 'pinMode(7, OUTPUT);  // DEL 2', 'digitalWrite(5, HIGH);', 'digitalWrite(7, LOW);'], ['ATTENTION']],
  ['12. Température en °C', [{ uid: 'T', type: 'temp', port: 'A1', label: 'Capteur de température' }, ...base()], () => [loop(B('controls_if', { i: { IF0: cmp('GT', B('vb_temp_read', { f: { INST: 'T' } }), num(25)), DO0: on() } }))],
   ['float lireTemperature(int broche) {', 'if (lireTemperature(A1) > 25) {'], ['ATTENTION']],
  ['13. Télémètre à ultrasons', [{ uid: 'U', type: 'ultra', port: 'D7', label: 'Télémètre à ultrasons' }, ...base()], () => [loop(B('controls_if', { i: { IF0: cmp('LT', B('vb_ultra_cm', { f: { INST: 'U' } }), num(20)), DO0: on() } }))],
   ['#include "Ultrasonic.h"', 'Ultrasonic telemetre_7(7);', 'if (telemetre_7.MeasureInCentimeters() < 20) {'], ['ATTENTION', 'pinMode(7']],
  ['14. Module utilisé mais débranché', [{ uid: 'P', type: 'pir', port: null, label: 'Détecteur PIR' }, ...base()], () => [loop(B('controls_if', { i: { IF0: B('vb_pir_detect', { f: { INST: 'P' } }), DO0: on() } }))],
   ['ATTENTION : Le module « Détecteur PIR » est utilisé dans le programme mais n\'est branché sur aucun connecteur.'], []],
  ['15. Joystick X, Y et bouton', [{ uid: 'J', type: 'joy', port: 'A0', label: 'Joystick' }, { uid: 'D', type: 'led', port: 'D4', label: 'DEL' }], () => [loop(B('controls_if', { i: { IF0: B('vb_joy_pressed', { f: { INST: 'J' } }), DO0: on(), IF1: cmp('GT', B('vb_joy_y', { f: { INST: 'J' } }), B('vb_joy_x', { f: { INST: 'J' } })), DO1: off() } }))],
   ['  if (analogRead(A0) >= 1000) {', '} else if (analogRead(A1) > analogRead(A0)) {', 'Joystick sur A0 (utilise A0 et A1)'], ['ATTENTION']],
  ['16. Buzzer et relais', [{ uid: 'Z', type: 'buzzer', port: 'D3', label: 'Buzzer' }, { uid: 'R', type: 'relay', port: 'D8', label: 'Relais' }], () => [loop(seq(B('vb_buzzer_on', { f: { INST: 'Z' } }), B('vb_relay_on', { f: { INST: 'R' } }), wait(200), B('vb_buzzer_off', { f: { INST: 'Z' } }), B('vb_relay_off', { f: { INST: 'R' } })))],
   ['pinMode(3, OUTPUT);  // Buzzer', 'pinMode(8, OUTPUT);  // Relais', 'digitalWrite(3, HIGH);', 'digitalWrite(8, LOW);'], ['ATTENTION']],
  ['17. Servomoteur 180° : angle fixe et borné', [{ uid: 'S', type: 'servo', port: 'D5', label: 'Servomoteur 180°' }], () => [loop(seq(B('vb_servo_angle', { f: { INST: 'S' }, i: { ANGLE: num(45) } }), B('vb_servo_angle', { f: { INST: 'S' }, i: { ANGLE: num(250) } })))],
   ['#include <Servo.h>', 'Servo servo_5;', '  servo_5.attach(5);', 'servo_5.write(45);', 'servo_5.write(180);'], ['ATTENTION', 'pinMode(5']],
  ['18. Servomoteur 180° piloté par une mesure', [{ uid: 'S', type: 'servo', port: 'D5', label: 'Servomoteur 180°' }, { uid: 'L', type: 'light', port: 'A0', label: 'Capteur de luminosité' }], () => [loop(B('vb_servo_angle', { f: { INST: 'S' }, i: { ANGLE: light() } }))],
   ['servo_5.write(constrain(analogRead(A0), 0, 180));'], ['ATTENTION']],
  ['19. Rotation continue : sens, vitesse, arrêt', [{ uid: 'C', type: 'cservo', port: 'D6', label: 'Servomoteur à rotation continue' }], () => [loop(seq(B('vb_cservo_run', { f: { INST: 'C', DIR: 'CW' }, i: { SPEED: num(50) } }), B('vb_cservo_run', { f: { INST: 'C', DIR: 'CCW' }, i: { SPEED: num(100) } }), B('vb_cservo_stop', { f: { INST: 'C' } })))],
   ['Servo rotation_6;', '  rotation_6.attach(6);', 'rotation_6.write(45);', 'rotation_6.write(180);', 'rotation_6.write(90);  // arrêt'], ['ATTENTION', 'pinMode(6']],
  ['20. Variable compteur', base(), () => [setup(B('variables_set', { f: { VAR: 'v1' }, i: { VALUE: num(0) } })), loop(seq(B('math_change', { f: { VAR: 'v1' }, i: { DELTA: num(1) } }), B('controls_if', { i: { IF0: cmp('GT', B('variables_get', { f: { VAR: 'v1' } }), num(10)), DO0: seq(on(), B('variables_set', { f: { VAR: 'v1' }, i: { VALUE: num(0) } })) } })))],
   ['// variables\nint compteur = 0;', '  compteur = 0;\n}', '  compteur += 1;', '  if (compteur > 10) {', '    compteur = 0;'], ['ATTENTION']],
  ['21. Nom avec accent et espace, mesure stockée', base(), () => [loop(seq(B('variables_set', { f: { VAR: 'v2' }, i: { VALUE: light() } }), B('controls_if', { i: { IF0: cmp('LT', B('variables_get', { f: { VAR: 'v2' } }), num(300)), DO0: on() } })))],
   ['int Lumiere_ambiante = 0;  // « Lumière ambiante »', 'Lumiere_ambiante = analogRead(A0);', 'if (Lumiere_ambiante < 300) {'], ['ATTENTION']],
  ['22. Variable booléenne et variable décimale', [{ uid: 'B', type: 'button', port: 'D2', label: 'Bouton' }, { uid: 'T', type: 'temp', port: 'A1', label: 'Capteur de température' }, ...base()], () => [loop(seq(B('variables_set', { f: { VAR: 'v3' }, i: { VALUE: B('vb_button_pressed', { f: { INST: 'B' } }) } }), B('variables_set', { f: { VAR: 'v4' }, i: { VALUE: B('vb_temp_read', { f: { INST: 'T' } }) } }), B('controls_if', { i: { IF0: B('variables_get', { f: { VAR: 'v3' } }), DO0: on() } })))],
   ['bool appui = false;', 'float temperature = 0;  // « température »', 'appui = (digitalRead(2) == HIGH);', 'temperature = lireTemperature(A1);', 'if (appui) {'], ['ATTENTION']],
  ['23. Nom réservé et variable jamais remplie', base(), () => [loop(seq(B('variables_set', { f: { VAR: 'v5' }, i: { VALUE: num(2.5) } }), B('controls_if', { i: { IF0: cmp('GT', B('variables_get', { f: { VAR: 'v6' } }), num(1)), DO0: on() } })))],
   ['float int_var = 0;  // « int »', 'int_var = 2.5;', 'int oubliee = 0;', 'ATTENTION : La variable « oubliée » est utilisée mais ne reçoit jamais de valeur'], []],
  ['24. Contrôleur de 2 moteurs (I2C)', [{ uid: 'M', type: 'mdrv', port: 'I2C1', label: 'Contrôleur de 2 moteurs (I²C)' }], () => [loop(seq(B('vb_motor_run', { f: { INST: 'M', MOTOR: 'AB', DIR: 'F' }, i: { SPEED: num(75) } }), wait(1000), B('vb_motor_run', { f: { INST: 'M', MOTOR: 'B', DIR: 'R' }, i: { SPEED: num(150) } }), B('vb_motor_brake', { f: { INST: 'M', MOTOR: 'A' } }), B('vb_motor_stop', { f: { INST: 'M', MOTOR: 'AB' } })))],
   ['#include <Wire.h>', '#include "Grove_Motor_Driver_TB6612FNG.h"', 'MotorDriver moteurs;', '  Wire.begin();\n  moteurs.init();', 'moteurs.dcMotorRun(MOTOR_CHA, 191);\n  moteurs.dcMotorRun(MOTOR_CHB, 191);', 'moteurs.dcMotorRun(MOTOR_CHB, -255);', 'moteurs.dcMotorBrake(MOTOR_CHA);', 'moteurs.dcMotorStop(MOTOR_CHA);\n  moteurs.dcMotorStop(MOTOR_CHB);', 'sur I2C1 (bus I2C : SDA = A4, SCL = A5)'], ['ATTENTION', 'pinMode']],
  ['25. Vitesse donnée par une mesure', [{ uid: 'M', type: 'mdrv', port: 'I2C2', label: 'Contrôleur de 2 moteurs (I²C)' }, ...base()], () => [loop(B('vb_motor_run', { f: { INST: 'M', MOTOR: 'A', DIR: 'R' }, i: { SPEED: light() } }))],
   ['moteurs.dcMotorRun(MOTOR_CHA, -map(constrain(analogRead(A0), 0, 100), 0, 100, 0, 255));'], ['ATTENTION']],
  ['26. Pompe commandée par le relais', [{ uid: 'P', type: 'relayp', port: 'D6', label: 'Relais + pompe PM3V' }, ...base()], () => [loop(B('controls_if', { i: { IF0: cmp('LT', light(), num(300)), DO0: B('vb_relay_on', { f: { INST: 'P' } }), ELSE: B('vb_relay_off', { f: { INST: 'P' } }) } }))],
   ['pinMode(6, OUTPUT);  // Relais + pompe PM3V', 'digitalWrite(6, HIGH);', 'digitalWrite(6, LOW);'], ['ATTENTION']],
  ['27. Afficheur 4 digits : nombre, deux nombres, chiffres choisis, effacer, luminosité', [{ uid: 'A', type: 'disp4', port: 'D2', label: 'Afficheur 4 digits' }, ...base()], () => [setup(B('vb_disp_bright', { f: { INST: 'A', LEVEL: '7' } })), loop(seq(B('vb_disp_num', { f: { INST: 'A' }, i: { NUM: light() } }), wait(1000), B('vb_disp_two', { f: { INST: 'A' }, i: { L: num(12), R: num(34) } }), wait(1000), B('vb_disp_pos', { f: { INST: 'A', POS: 'L' }, i: { NUM: num(3) } }), B('vb_disp_pos', { f: { INST: 'A', POS: 'R' }, i: { NUM: num(15) } }), B('vb_disp_pos', { f: { INST: 'A', POS: '4' }, i: { NUM: num(7) } }), wait(1000), B('vb_disp_clear', { f: { INST: 'A' } })))],
   ['#include "TM1637.h"', 'TM1637 afficheur_2(2, 3);', '  afficheur_2.init();\n  afficheur_2.set(BRIGHT_TYPICAL);\n  pinMode(4, OUTPUT);  // DEL\n  afficheur_2.set(7);', 'void afficherNombre(TM1637 &a, long n) {', 'void afficherDeux(TM1637 &a, long g, long d) {', 'afficherNombre(afficheur_2, analogRead(A0));', 'afficherDeux(afficheur_2, 12, 34);', 'void afficherPosition(TM1637 &a, int debut, int nb, long n) {', 'afficherPosition(afficheur_2, 0, 2, 3);  // chiffres 1-2', 'afficherPosition(afficheur_2, 2, 2, 15);  // chiffres 3-4', 'afficherPosition(afficheur_2, 3, 1, 7);  // chiffre 4', 'afficheur_2.clearDisplay();', 'Afficheur 4 digits sur D2 (utilise D2 et D3)'], ['ATTENTION', 'pinMode(2']],
  ['28. Lecteur RFID : afficher, badge précis, liste, numéro dans une variable', [{ uid: 'R', type: 'rfid', port: 'D2', label: 'Lecteur RFID 125 kHz' }, ...base()], () => [loop(seq(B('vb_rfid_print', { f: { INST: 'R' } }), B('variables_set', { f: { VAR: 'v1' }, i: { VALUE: B('vb_rfid_num', { f: { INST: 'R' } }) } }), B('controls_if', { i: { IF0: B('vb_rfid_is', { f: { INST: 'R', BADGE: '0012345678' } }), DO0: on(), ELSE: off() } }), B('controls_if', { i: { IF0: B('vb_rfid_in', { f: { INST: 'R', LISTE: '188,57934 ; 0087654321' } }), DO0: wait(500) } })))],
   ['#include <SoftwareSerial.h>', 'LecteurRFID rfid_2(2, 3);', '  Serial.begin(9600);', '  rfid_2.port.begin(9600);', 'afficherBadge(rfid_2);', 'unsigned long compteur = 0;', 'compteur = numeroBadge(rfid_2);', 'if (badgePresent(rfid_2) && numeroBadge(rfid_2) == 12345678UL) {', 'numeroBadge(rfid_2) == 12378702UL || numeroBadge(rfid_2) == 87654321UL'], ['ATTENTION', 'pinMode(2,']],
  // calculs, logique, temps
  ['29. Calculs : priorités, division décimale, grand produit, contraindre', base(), () => [loop(seq(put('v1', calc('MULTIPLY', calc('MINUS', light(), num(100)), num(100))), put('v4', calc('DIVIDE', light(), num(10))), put('v7', B('math_constrain', { i: { VALUE: light(), LOW: num(0), HIGH: num(100) } }))))],
   ['compteur = (long)(analogRead(A0) - 100) * 100;', 'float temperature = 0;', 'temperature = (float)analogRead(A0) / 10;', 'Kp = constrain(analogRead(A0), 0, 100);'], ['ATTENTION']],
  ['30. Correcteur PD : types déduits même si la variable est remplie plus loin', base(), () => [setup(put('v7', num(0.2))), loop(seq(put('v10', calc('ADD', calc('MULTIPLY', get('v7'), get('v8')), calc('MULTIPLY', num(0.4), calc('MINUS', get('v8'), get('v9'))))), put('v8', light()), put('v9', get('v10'))))],
   ['float Kp = 0;', 'int erreur = 0;', 'float erreur_avant = 0;', 'float correction = 0;', 'correction = (Kp * erreur) + (0.4 * (erreur - erreur_avant));'], ['ATTENTION']],
  ['31. Case vide dans un calcul, division par 0', base(), () => [loop(seq(put('v1', calc('ADD', light(), null)), put('v4', calc('DIVIDE', light(), num(0)))))],
   ['ATTENTION : Un calcul est incomplet', 'ATTENTION : Un calcul divise par 0'], []],
  ['32. Et, ou, pas', [{ uid: 'B', type: 'button', port: 'D2', label: 'Bouton' }, ...base()], () => [loop(B('controls_if', { i: { IF0: B('logic_operation', { f: { OP: 'AND' }, i: { A: B('vb_button_pressed', { f: { INST: 'B' } }), B: cmp('GT', light(), num(5)) } }), DO0: on(), IF1: B('logic_negate', { i: { BOOL: B('vb_button_pressed', { f: { INST: 'B' } }) } }), DO1: off() } }))],
   ['if ((digitalRead(2) == HIGH) && (analogRead(A0) > 5)) {', 'else if (!(digitalRead(2) == HIGH)) {'], ['ATTENTION']],
  ['33. Attendre jusqu’à, chronomètre, arrêter le programme', [{ uid: 'B', type: 'button', port: 'D8', label: 'Bouton' }, ...base()], () => [setup(seq(B('vb_wait_until', { i: { COND: B('vb_button_pressed', { f: { INST: 'B' } }) } }), B('vb_timer_reset'))), loop(B('controls_if', { i: { IF0: cmp('GT', B('vb_timer'), num(10)), DO0: B('vb_stop') } }))],
   ['while (!(digitalRead(8) == HIGH)) {', 'unsigned long chronoDebut = 0;', 'chronoDebut = millis();', 'if (((millis() - chronoDebut) / 1000.0) > 10) {', 'while (true) {  // fin du programme'], ['ATTENTION']],
  ['34. Suiveur de ligne Grove', [{ uid: 'S', type: 'line', port: 'D3', label: 'Capteur suiveur de ligne' }, ...base()], () => [loop(B('controls_if', { i: { IF0: B('vb_line_black', { f: { INST: 'S' } }), DO0: on(), ELSE: off() } }))],
   ['pinMode(3, INPUT);  // Capteur suiveur de ligne', 'if (digitalRead(3) == HIGH) {'], ['ATTENTION']],
  ['35. Barrette 5 capteurs : position, nombre, capteur choisi', [{ uid: 'R', type: 'line5', port: 'D2', label: 'Barrette suiveuse 5 capteurs' }, { uid: 'D', type: 'led', port: 'D7', label: 'DEL' }], () => [loop(seq(put('v8', B('vb_line5_pos', { f: { INST: 'R' } })), put('v1', calc('MULTIPLY', num(2), B('vb_line5_read', { f: { INST: 'R', N: '5' } }))), B('controls_if', { i: { IF0: cmp('EQ', B('vb_line5_count', { f: { INST: 'R' } }), num(5)), DO0: on() } })))],
   ['pinMode(2, INPUT);  // Barrette suiveuse 5 capteurs, capteur 1', 'pinMode(6, INPUT);  // Barrette suiveuse 5 capteurs, capteur 5', 'const int NOIR = LOW;', 'erreur = positionLigne(2);', 'compteur = 2 * (digitalRead(6) == NOIR);', 'if (nombreNoirs(2) == 5) {', 'utilise D2, D3, D4, D5, D6'], ['ATTENTION']],
  ['36. Barrette 3 capteurs : position, nombre, capteur choisi', [{ uid: 'R', type: 'line3', port: 'D2', label: 'Barrette suiveuse 3 capteurs' }, { uid: 'D', type: 'led', port: 'D7', label: 'DEL' }], () => [loop(seq(put('v8', B('vb_line3_pos', { f: { INST: 'R' } })), put('v1', calc('MULTIPLY', num(2), B('vb_line3_read', { f: { INST: 'R', N: '3' } }))), B('controls_if', { i: { IF0: cmp('EQ', B('vb_line3_count', { f: { INST: 'R' } }), num(3)), DO0: on() } })))],
   ['pinMode(2, INPUT);  // Barrette suiveuse 3 capteurs, capteur 1', 'pinMode(4, INPUT);  // Barrette suiveuse 3 capteurs, capteur 3', 'const int NOIR3 = HIGH;', 'erreur = positionLigne3(2);', 'compteur = 2 * (digitalRead(4) == NOIR3);', 'if (nombreNoirs3(2) == 3) {', '2 câbles ; utilise D2, D3, D4'], ['ATTENTION', 'pinMode(5', 'positionLigne(']],
  ['37. Train avant directeur : angle fixe, joystick, tout droit', [{ uid: 'T', type: 'train', port: 'D3', label: 'Train avant directeur' }, { uid: 'J', type: 'joy', port: 'A0', label: 'Joystick' }], () => [setup(B('vb_train_mid', { f: { INST: 'T' } })), loop(seq(B('vb_train_turn', { f: { INST: 'T', DIR: 'R' }, i: { ANGLE: num(20) } }), B('vb_train_turn', { f: { INST: 'T', DIR: 'L' }, i: { ANGLE: num(80) } }), B('vb_train_turn', { f: { INST: 'T', DIR: 'R' }, i: { ANGLE: calc('DIVIDE', calc('MINUS', B('vb_joy_x', { f: { INST: 'J' } }), num(450)), num(8)) } })))],
   ['Servo direction_3;', 'direction_3.attach(3);', 'direction_3.write(90);  // roues droites', 'direction_3.write(70);', 'direction_3.write(120);', 'direction_3.write(90 - constrain('], ['ATTENTION', 'rotation_', 'pinMode(3']],
  ['38. Servomoteurs standards : mêmes blocs que les petits', [{ uid: 'S', type: 'servostd', port: 'D5', label: 'Servomoteur standard 180°' }, { uid: 'C', type: 'cservostd', port: 'D6', label: 'Servomoteur standard à rotation continue' }], () => [loop(seq(B('vb_servo_angle', { f: { INST: 'S' }, i: { ANGLE: num(45) } }), B('vb_cservo_run', { f: { INST: 'C', DIR: 'CW' }, i: { SPEED: num(50) } })))],
   ['Servo servo_5;', 'servo_5.write(45);', 'Servo rotation_6;', 'rotation_6.write(45);'], ['ATTENTION']],
  ['39. Moniteur série : texte + valeur, texte seul', base(), () => [setup(B('vb_serial', { f: { TXT: 'Essai "1"' } })), loop(seq(B('vb_serial', { f: { TXT: 'Luminosité :' }, i: { V: light() } }), B('vb_serial', { f: { TXT: '' }, i: { V: num(5) } }), wait(500)))],
   ['Serial.begin(9600);', 'Serial.println("Essai \\"1\\"");', 'Serial.print("Luminosité : ");', 'Serial.println(analogRead(A0));', 'Serial.println(5);'], ['ATTENTION', 'afficherBadge', 'Serial.print(" ");']],
  ['40. Attendre : secondes (par défaut), millisecondes, anciens programmes', base(), () => [loop(seq(B('vb_delay', { f: { MS: 1.5, UNIT: 's' } }), B('vb_delay', { f: { MS: 250, UNIT: 'ms' } }), B('vb_delay', { f: { MS: 0.25, UNIT: 's' } }), wait(40)))],
   ['delay(1500);  // 1,5 s', 'delay(250);\n', 'delay(250);  // 0,25 s', 'delay(40);'], ['delay(1.5)', 'delay(0.25)']],
  ['41. Encadrement : case < case < case, signes au choix', base(), () => [loop(B('controls_if', { i: { IF0: B('vb_between', { f: { OP1: 'LT', OP2: 'LTE' }, i: { A: num(200), B: light(), C: num(600) } }), DO0: on(), IF1: B('vb_between', { f: { OP1: 'GT', OP2: 'GTE' }, i: { A: num(900), B: light(), C: B('vb_case', { f: { NUM: '700' } }) } }), DO1: off() } }))],
   ['  if (200 < analogRead(A0) && analogRead(A0) <= 600) {', '} else if (900 > analogRead(A0) && analogRead(A0) >= 700) {'], ['ATTENTION', 'estEntre']],
  ['42. Servomoteur 180° avec vitesse', [{ uid: 'S', type: 'servo', port: 'D5', label: 'Servomoteur 180°' }], () => [loop(seq(B('vb_servo_speed', { f: { INST: 'S' }, i: { ANGLE: num(180), SPEED: num(30) } }), B('vb_servo_speed', { f: { INST: 'S' }, i: { ANGLE: num(0), SPEED: num(100) } })))],
   ['void servoVers(Servo &s, int cible, int vitesse) {', 'servoVers(servo_5, 180, 30);', 'servoVers(servo_5, 0, 100);', 'Servo servo_5;', 'servo_5.attach(5);'], ['ATTENTION']],
  ['43. Joystick : un seul bloc, axe X ou Y', [{ uid: 'J', type: 'joy', port: 'A2', label: 'Joystick' }, { uid: 'D', type: 'led', port: 'D4', label: 'DEL' }], () => [loop(B('controls_if', { i: { IF0: cmp('GT', B('vb_joy_axe', { f: { INST: 'J', AXE: 'X' } }), num(600)), DO0: on(), IF1: cmp('LT', B('vb_joy_axe', { f: { INST: 'J', AXE: 'Y' } }), num(400)), DO1: off() } }))],
   ['if (analogRead(A2) > 600) {', '} else if (analogRead(A3) < 400) {'], ['ATTENTION']],
  ['44. Case blanche : remplie (virgule acceptée) ou vide', base(), () => [loop(B('controls_if', { i: { IF0: cmp('LT', light(), B('vb_case', { f: { NUM: '2,5' } })), DO0: on(), IF1: cmp('GT', light(), B('vb_case', { f: { NUM: '' } })), DO1: off() } }))],
   ['if (analogRead(A0) < 2.5) {', '} else if (analogRead(A0) > 0) {', 'ATTENTION : Une case est restée vide : elle compte pour 0.'], []],
  ['45. Microrupteur, interrupteur, touche tactile, présence d\'eau', [{ uid: 'M', type: 'microsw', port: 'D2', label: 'Microrupteur' }, { uid: 'I', type: 'switch', port: 'D3', label: 'Interrupteur' }, { uid: 'T', type: 'touch', port: 'D5', label: 'Touche tactile' }, { uid: 'W', type: 'water', port: 'D6', label: 'Eau' }, { uid: 'D', type: 'led', port: 'D4', label: 'DEL' }],
   () => [loop(B('controls_if', { i: { IF0: B('vb_micro_pressed', { f: { INST: 'M' } }), DO0: on(), IF1: B('vb_switch_on', { f: { INST: 'I', LEVEL: 'LOW' } }), DO1: on(), IF2: B('vb_touch', { f: { INST: 'T' } }), DO2: on(), IF3: B('vb_water_detect', { f: { INST: 'W' } }), DO3: off() } }))],
   ['pinMode(2, INPUT);  // Microrupteur', 'if (digitalRead(2) == HIGH) {', '} else if (digitalRead(3) == LOW) {', '} else if (digitalRead(5) == HIGH) {', '} else if (digitalRead(6) == LOW) {'], ['ATTENTION']],
  ['53. Maker Drive', [{ uid: 'M', type: 'mkdrive', port: 'D3', label: 'Maker Drive' }], () => [loop(seq(B('vb_motor_run', { f: { INST: 'M', MOTOR: 'AB', DIR: 'F' }, i: { SPEED: num(75) } }), B('vb_motor_run', { f: { INST: 'M', MOTOR: 'B', DIR: 'R' }, i: { SPEED: num(150) } }), B('vb_motor_brake', { f: { INST: 'M', MOTOR: 'A' } }), B('vb_motor_stop', { f: { INST: 'M', MOTOR: 'B' } })))],
   ['moteurMaker(3, 4, 191);  // moteur A\n  moteurMaker(5, 6, 191);  // moteur B', 'moteurMaker(5, 6, -255);', 'freinerMaker(3, 4);', 'arreterMaker(5, 6);', 'pinMode(3, OUTPUT);  // Maker Drive : M1A'], ['ATTENTION', 'Wire.h', 'dcMotor']],
  ['54. Shield de puissance, avec servomoteur signalé', [{ uid: 'M', type: 'mdd10', port: 'D8·D9·D12·D11', label: 'Shield' }, { uid: 'S', type: 'servo', port: 'D5', label: 'Servo' }], () => [loop(seq(B('vb_motor_run', { f: { INST: 'M', MOTOR: 'AB', DIR: 'R' }, i: { SPEED: num(50) } }), B('vb_motor_stop', { f: { INST: 'M', MOTOR: 'A' } }), B('vb_servo_angle', { f: { INST: 'S' }, i: { ANGLE: num(90) } })))],
   ['moteurShield(8, 9, -127);  // moteur A\n  moteurShield(12, 11, -127);  // moteur B', 'moteurShield(8, 9, 0);', 'pinMode(8, OUTPUT);  // Shield : DIR1', 'Shield empilé (cavaliers PWM2 D11, DIR2 D12, PWM1 D9, DIR1 D8)', '// Arduino Uno R3 + shield de puissance SHIELD-MDD10', 'ATTENTION : Avec un servomoteur, la broche D9'], ['Wire.h']],
  ['59. Déplacements du robot, contrôleur I²C', [{ uid: 'M', type: 'mdrv', port: 'I2C1', label: 'Ctrl' }], () => [loop(seq(B('vb_robot_av', { f: { INST: 'M' }, i: { SPEED: num(50) } }), B('vb_robot_ar', { f: { INST: 'M' }, i: { SPEED: num(50) } }), B('vb_robot_g', { f: { INST: 'M', MODE: 'P' }, i: { SPEED: num(50) } }), B('vb_robot_d', { f: { INST: 'M', MODE: 'V' }, i: { SPEED: num(50) } }), B('vb_robot_stop', { f: { INST: 'M' } })))],
   ['  // avancer\n  moteurs.dcMotorRun(MOTOR_CHA, 127);  // moteur A (gauche)\n  moteurs.dcMotorRun(MOTOR_CHB, 127);  // moteur B (droite)\n  // reculer\n  moteurs.dcMotorRun(MOTOR_CHA, -127);', '// tourner à gauche, sur place\n  moteurs.dcMotorRun(MOTOR_CHA, -127);  // moteur A (gauche)\n  moteurs.dcMotorRun(MOTOR_CHB, 127);', '// tourner à droite, en avançant\n  moteurs.dcMotorRun(MOTOR_CHA, 127);  // moteur A (gauche)\n  moteurs.dcMotorStop(MOTOR_CHB);', '// arrêter le robot\n  moteurs.dcMotorBrake(MOTOR_CHA);', 'moteurs.init();'], ['ATTENTION']],
  ['60. Déplacements du robot, shield de puissance', [{ uid: 'M', type: 'mdd10', port: 'D8·D9·D12·D11', label: 'Ctrl' }], () => [loop(seq(B('vb_robot_d', { f: { INST: 'M', MODE: 'P' }, i: { SPEED: num(50) } }), B('vb_robot_g', { f: { INST: 'M', MODE: 'V' }, i: { SPEED: num(50) } }), B('vb_robot_stop', { f: { INST: 'M' } })))],
   ['// tourner à droite, sur place\n  moteurShield(8, 9, 127);  // moteur A (gauche)\n  moteurShield(12, 11, -127);  // moteur B (droite)', '// tourner à gauche, en avançant\n  moteurShield(8, 9, 0);  // moteur A (gauche)\n  moteurShield(12, 11, 127);', 'void moteurShield('], ['ATTENTION', '-0']],
  ['61. Déplacements du robot, Maker Drive', [{ uid: 'M', type: 'mkdrive', port: 'D3', label: 'Ctrl' }], () => [loop(seq(B('vb_robot_av', { f: { INST: 'M' }, i: { SPEED: num(50) } }), B('vb_robot_g', { f: { INST: 'M', MODE: 'V' }, i: { SPEED: num(50) } }), B('vb_robot_stop', { f: { INST: 'M' } })))],
   ['// avancer\n  moteurMaker(', 'arreterMaker(', 'freinerMaker(', 'void moteurMaker('], ['ATTENTION']],
  ['58. Shield de puissance, cavaliers non indiqués : moteurs non pilotés et signalés', [{ uid: 'M', type: 'mdd10', port: null, label: 'Shield' }], () => [loop(B('vb_motor_run', { f: { INST: 'M', MOTOR: 'AB', DIR: 'R' }, i: { SPEED: num(50) } }))],
   ['ATTENTION : Shield de puissance : indique d\'abord la place des 4 cavaliers'], ['moteurShield(']],
  ['57. Shield de puissance, cavaliers déplacés (D4·D5·D7·D10), servomoteur signalé sur D10', [{ uid: 'M', type: 'mdd10', port: 'D4·D5·D7·D10', label: 'Shield' }, { uid: 'S', type: 'servo', port: 'D2', label: 'Servo' }], () => [loop(seq(B('vb_motor_run', { f: { INST: 'M', MOTOR: 'AB', DIR: 'R' }, i: { SPEED: num(50) } }), B('vb_servo_angle', { f: { INST: 'S' }, i: { ANGLE: num(90) } })))],
   ['moteurShield(4, 5, -127);  // moteur A\n  moteurShield(7, 10, -127);  // moteur B', 'pinMode(10, OUTPUT);  // PWM2', 'cavaliers PWM2 = D10, DIR2 = D7, PWM1 = D5, DIR1 = D4', 'ATTENTION : Avec un servomoteur, la broche D10'], ['la broche D9']],
  ['52. Maker Line : position, croisement, ligne perdue, brute', [{ uid: 'M', type: 'mline', port: 'A0', label: 'Maker Line' }, { uid: 'D', type: 'led', port: 'D4', label: 'DEL' }],
   () => [loop(B('controls_if', { i: { IF0: B('vb_mline_cross', { f: { INST: 'M' } }), DO0: on(), IF1: B('vb_mline_lost', { f: { INST: 'M' } }), DO1: off(), IF2: cmp('GT', B('vb_mline_pos', { f: { INST: 'M' } }), num(10)), DO2: on(), IF3: cmp('GT', B('vb_mline_raw', { f: { INST: 'M' } }), num(500)), DO3: off() } }))],
   ['if (analogRead(A0) > 972) {', '} else if (lignePerdue(A0)) {', '} else if (positionMakerLine(A0) > 10) {', '} else if (analogRead(A0) > 500) {', 'int positionMakerLine(int broche) {', 'bool lignePerdue(int broche) {'], ['ATTENTION', 'pinMode(A0']],
  ['50. Répéter 3 fois, boucles imbriquées', base(), () => [setup(B('vb_repeat', { i: { TIMES: num(3), DO: seq(on(), wait(500), B('vb_repeat', { i: { TIMES: num(2.6), DO: off() } })) } })), loop(wait(100))],
   ['  for (int tour = 0; tour < 3; tour++) {\n    digitalWrite(4, HIGH);\n    delay(500);\n    for (int tour2 = 0; tour2 < 3; tour2++) {\n      digitalWrite(4, LOW);\n    }\n  }'], ['ATTENTION']],
  ['51. Répéter : capteur, division, grand nombre, sans nombre', base(), () => [loop(seq(B('vb_repeat', { i: { TIMES: light(), DO: on() } }), B('vb_repeat', { i: { TIMES: calc('DIVIDE', light(), num(100)), DO: off() } }), B('vb_repeat', { i: { TIMES: num(40000), DO: on() } }), B('vb_repeat', { i: { TIMES: null, DO: on() } })))],
   ['for (int tour = 0, fin = analogRead(A0); tour < fin; tour++) {', 'fin = round((float)analogRead(A0) / 100); tour < fin;', 'for (long tour = 0; tour < 40000; tour++) {', 'ATTENTION : Un bloc « répéter … fois » n\'a pas de nombre'], []],
  ['46. Humidité du sol et niveau sonore', [{ uid: 'H', type: 'moist', port: 'A1', label: 'Humidité du sol' }, { uid: 'S', type: 'sound', port: 'A2', label: 'Son' }, { uid: 'D', type: 'led', port: 'D4', label: 'DEL' }],
   () => [loop(B('controls_if', { i: { IF0: cmp('LT', B('vb_moist_read', { f: { INST: 'H' } }), num(400)), DO0: on(), IF1: cmp('GT', B('vb_sound_level', { f: { INST: 'S' } }), num(600)), DO1: off() } }))],
   ['if (analogRead(A1) < 400) {', '} else if (niveauSonore(A2) > 600) {', 'int niveauSonore(int broche) {', 'return somme / 32;'], ['ATTENTION']],
  ['46b. Suiveur Maker Reflect : valeur brute et noir', [{ uid: 'R', type: 'reflect', port: 'A1', label: 'Maker Reflect' }, { uid: 'D', type: 'led', port: 'D4', label: 'DEL' }],
   () => [loop(B('controls_if', { i: { IF0: B('vb_reflect_black', { f: { INST: 'R' } }), DO0: on(), IF1: cmp('LT', B('vb_reflect_read', { f: { INST: 'R' } }), num(300)), DO1: off() } }))],
   ['if (analogRead(A1) > 512) {', '} else if (analogRead(A1) < 300) {'], ['ATTENTION', 'pinMode(A1']],
  ['46c. Suiveurs Gravity SEN0017 / SEN0147 et Sharp', [{ uid: 'L', type: 'sen17', port: 'D2', label: 'SEN0017' }, { uid: 'G', type: 'sen147', port: 'A1', label: 'SEN0147' }, { uid: 'S', type: 'sharp', port: 'A2', label: 'Sharp' }, { uid: 'D', type: 'led', port: 'D4', label: 'DEL' }],
   () => [loop(B('controls_if', { i: { IF0: B('vb_sen17_black', { f: { INST: 'L' } }), DO0: on(), IF1: B('vb_gris_c1', { f: { INST: 'G' } }), DO1: off(), IF2: cmp('LT', B('vb_sharp_cm', { f: { INST: 'S' } }), num(10)), DO2: on(), IF3: cmp('GT', B('vb_gris_read', { f: { INST: 'G' } }), num(600)), DO3: off() } }))],
   ['pinMode(2, INPUT);  // SEN0017', 'if (digitalRead(2) == LOW) {', '} else if (digitalRead(A1) == HIGH) {', '} else if (distanceSharp(A2) < 10) {', '} else if (analogRead(A1) > 600) {', 'int distanceSharp(int broche) {', 'static byte etats[8];'], ['ATTENTION']],
  ['47. DHT22 : température et humidité', [{ uid: 'H', type: 'dht', port: 'D7', label: 'Capteur DHT22' }, { uid: 'D', type: 'led', port: 'D4', label: 'DEL' }],
   () => [loop(B('controls_if', { i: { IF0: cmp('GT', B('vb_dht_temp', { f: { INST: 'H' } }), num(25)), DO0: on(), IF1: cmp('GT', B('vb_dht_hum', { f: { INST: 'H' } }), num(70)), DO1: off() } }))],
   ['#include "DHT.h"', 'DHT capteurTH_7(7, DHT22);', 'capteurTH_7.begin();', 'if (capteurTH_7.readTemperature() > 25) {', '} else if (capteurTH_7.readHumidity() > 70) {'], ['ATTENTION', 'pinMode(7']],
  ['48. Écran LCD : texte, valeur, couleur, effacer (accents et ° convertis)', [{ uid: 'E', type: 'lcd', port: 'I2C1', label: 'Écran LCD' }, { uid: 'L', type: 'light', port: 'A0', label: 'Luminosité' }],
   () => [setup(seq(B('vb_lcd_color', { f: { INST: 'E', COLOR: '0, 0, 255' } }), B('vb_lcd_text', { f: { INST: 'E', LINE: '0', TXT: 'Thé à 20° "chaud"' } }))), loop(seq(B('vb_lcd_value', { f: { INST: 'E', LINE: '1', TXT: 'Lumière :' }, i: { V: light() } }), B('vb_lcd_clear', { f: { INST: 'E' } })))],
   ['#include "rgb_lcd.h"', 'rgb_lcd ecran;', 'ecran.begin(16, 2);', 'ecran.setRGB(0, 0, 255);', 'ecrireLigne(0, String("The a 20\\337 \\"chaud\\""));', 'ecrireLigne(1, String("Lumiere : ") + String(analogRead(A0)));', 'ecran.clear();', 'void ecrireLigne(int ligne, String texte) {'], ['ATTENTION']],
  ['49. Bargraphe : nombre de DEL, jauge, une DEL, éteindre', [{ uid: 'G', type: 'ledbar', port: 'D5', label: 'Bargraphe' }, { uid: 'L', type: 'light', port: 'A0', label: 'Luminosité' }],
   () => [loop(seq(B('vb_bar_level', { f: { INST: 'G' }, i: { N: num(7) } }), B('vb_bar_gauge', { f: { INST: 'G' }, i: { V: light(), MAX: num(1023) } }), B('vb_bar_led', { f: { INST: 'G', STATE: '0' }, i: { N: num(3) } }), B('vb_bar_off', { f: { INST: 'G' } })))],
   ['unsigned int bargraphe_5 = 0;', 'pinMode(5, OUTPUT);', 'pinMode(6, OUTPUT);', 'barAfficher(5, 6, 0);', 'bargraphe_5 = barNiveau(7);\n  barAfficher(5, 6, bargraphe_5);', 'bargraphe_5 = barNiveau((float)(analogRead(A0)) * 10.0 / (1023));', 'bargraphe_5 &= ~(1u << (constrain(3, 1, 10) - 1));', 'bargraphe_5 = 0;', 'void barAfficher(int d, int h, unsigned int etat) {', 'unsigned int barNiveau(float n) {'], ['ATTENTION', 'Grove_LED_Bar', 'INPUT']]
  ,['65. Servomoteurs branchés sur les canaux de la carte 16 servomoteurs', [{ uid: 'P', type: 'pca', port: 'I2C1', label: 'Carte 16 servomoteurs' }, { uid: 'S', type: 'servo', port: 'C4', label: 'Servo A' }, { uid: 'R', type: 'cservostd', port: 'C0', label: 'Roue gauche' }, { uid: 'T', type: 'servo', port: 'D5', label: 'Servo B' }], () => [loop(seq(B('vb_servo_angle', { f: { INST: 'S' }, i: { ANGLE: num(90) } }), B('vb_servo_speed', { f: { INST: 'S' }, i: { ANGLE: num(20), SPEED: num(50) } }), B('vb_cservo_run', { f: { INST: 'R', DIR: 'CCW' }, i: { SPEED: num(40) } }), B('vb_cservo_stop', { f: { INST: 'R' } }), B('vb_servo_angle', { f: { INST: 'T' }, i: { ANGLE: num(10) } })))],
   ['orienterServo(4, 90);  // Servo A', 'orienterServoVers(4, 20, 50);', 'tournerServo(0, -40);  // Roue gauche', 'arreterServo(0);', 'servo_5.write(10);', 'servo_5.attach(5);', 'pcaDemarrer();', 'dureeServo[canal] = duree;', 'Servo A sur le canal 4 de la carte 16 servomoteurs'], ['ATTENTION', 'servo_4', 'attach(0)', 'rotation_0']]
  ,['66. Servomoteur sur un canal, carte non branchée : signalé', [{ uid: 'P', type: 'pca', port: null, label: 'Carte 16 servomoteurs' }, { uid: 'S', type: 'servo', port: 'C4', label: 'Servo A' }], () => [loop(B('vb_servo_angle', { f: { INST: 'S' }, i: { ANGLE: num(90) } }))],
   ["mais cette carte n'est pas branchée"], ['orienterServo(4']]
  ,['62. Carte 16 servomoteurs : robot, roues séparées, arrêt', [{ uid: 'P', type: 'pca', port: 'I2C1', label: 'Carte 16 servomoteurs' }, { uid: 'L', type: 'light', port: 'A0', label: 'Luminosité' }],
   () => [loop(seq(...['av', 'ar', 'g', 'd'].map(m => B('vb_pca_robot', { f: { INST: 'P', MODE: m }, i: { SPEED: num(60) } })), B('vb_pca_robot', { f: { INST: 'P', MODE: 'ar' }, i: { SPEED: calc('ADD', light(), num(1)) } }), B('vb_pca_roues', { f: { INST: 'P' }, i: { G: num(-30), D: light() } }), B('vb_pca_robot_stop', { f: { INST: 'P' } })))],
   ['#include <Wire.h>', '  pcaDemarrer();', 'roulerRobot(60, 60);  // avancer', 'roulerRobot(-60, -60);  // reculer', 'roulerRobot(-60, 60);  // pivoter à gauche', 'roulerRobot(60, -60);  // pivoter à droite', 'roulerRobot(-30, analogRead(A0));', 'arreterServo(0);', 'void roulerRobot(int gauche, int droite) {'], ['ATTENTION', 'Servo.h', 'orienterServo', 'pinMode']],
  ['63. Carte 16 servomoteurs : chaque canal, angle, réglage', [{ uid: 'P', type: 'pca', port: 'I2C1', label: 'Carte 16 servomoteurs' }],
   () => [setup(B('vb_pca_regle', { f: { INST: 'P', CANAL: '3' }, i: { US: num(1510) } })), loop(seq(B('vb_pca_run', { f: { INST: 'P', CANAL: '3', DIR: 'CW' }, i: { SPEED: num(40) } }), B('vb_pca_run', { f: { INST: 'P', CANAL: '3', DIR: 'CCW' }, i: { SPEED: num(40) } }), B('vb_pca_stop', { f: { INST: 'P', CANAL: '3' } }), B('vb_pca_angle', { f: { INST: 'P', CANAL: '15' }, i: { ANGLE: num(45) } })))],
   ['pointArret[i] = 1500;\n  pointArret[3] = constrain(1510, 1300, 1700);', 'tournerServo(3, 40);', 'tournerServo(3, -40);', 'arreterServo(3);', 'orienterServo(15, 45);'], ['ATTENTION', 'roulerRobot']],
  ['64. Carte 16 servomoteurs avec contrôleur de moteurs I2C', [{ uid: 'P', type: 'pca', port: 'I2C1', label: 'Carte' }, { uid: 'M', type: 'mdrv', port: 'I2C2', label: 'Ctrl' }],
   () => [loop(seq(B('vb_pca_stop', { f: { INST: 'P', CANAL: '0' } }), B('vb_motor_stop', { f: { INST: 'M', MOTOR: 'A' } })))],
   ['moteurs.init();', 'pcaDemarrer();', 'void arreterServo(byte canal)'], ['ATTENTION', 'pointArret', 'impulsionServo']],
  ['67. Barrière infrarouge', [{ uid: 'E', type: 'irem', port: 'D4', label: 'Émetteur' }, { uid: 'I', type: 'irrec', port: 'D8', label: 'Récepteur' }, { uid: 'D', type: 'led', port: 'D3', label: 'DEL' }],
   () => [loop(B('controls_if', { i: { IF0: B('vb_irrec_cut', { f: { INST: 'I' } }), DO0: on(), ELSE: off() } }))],
   ['pinMode(4, OUTPUT);  // Émetteur', 'pinMode(8, INPUT);  // Récepteur', 'if (faisceauCoupe(4, 8)) {', 'bool faisceauCoupe(int emetteur, int recepteur) {'], ['ATTENTION', 'eclairInfrarouge', 'signalInfrarouge']],
  ['68. Deux barrières : chaque récepteur avec son émetteur', [{ uid: 'E1', type: 'irem', port: 'D2', label: 'É1' }, { uid: 'E2', type: 'irem', port: 'D4', label: 'É2' }, { uid: 'I1', type: 'irrec', port: 'D6', label: 'R1' }, { uid: 'I2', type: 'irrec', port: 'D8', label: 'R2' }, ...base().slice(0, 1), { uid: 'D', type: 'led', port: 'D3', label: 'DEL' }],
   () => [loop(seq(B('controls_if', { i: { IF0: B('vb_irrec_cut', { f: { INST: 'I1' } }), DO0: on() } }), B('controls_if', { i: { IF0: B('vb_irrec_cut', { f: { INST: 'I2' } }), DO0: off() } })))],
   ['faisceauCoupe(2, 6)', 'faisceauCoupe(4, 8)'], ['ATTENTION']],
  ['69. Récepteur sans émetteur : signalé', [{ uid: 'I', type: 'irrec', port: 'D8', label: 'Récepteur' }, ...base()],
   () => [loop(B('controls_if', { i: { IF0: B('vb_irrec_cut', { f: { INST: 'I' } }), DO0: on() } }))], ['ATTENTION : Le bloc « faisceau coupé »', 'if (false) {'], ['bool faisceauCoupe']],
  ['70. Éclair et télécommande', [{ uid: 'E', type: 'irem', port: 'D5', label: 'Émetteur' }, { uid: 'I', type: 'irrec', port: 'D8', label: 'Récepteur' }, ...base()],
   () => [loop(seq(B('vb_irem_flash', { f: { INST: 'E' } }), B('controls_if', { i: { IF0: B('vb_irrec_signal', { f: { INST: 'I' } }), DO0: on() } })))],
   ['eclairInfrarouge(5);', 'if (signalInfrarouge(8)) {', 'pulseIn(recepteur, LOW, 120000)'], ['ATTENTION', 'faisceauCoupe']],
  ['71. Infrarouge et moteur PWM sur D3 : signalé', [{ uid: 'E', type: 'irem', port: 'D7', label: 'Émetteur' }, { uid: 'K', type: 'mkdrive', port: 'D3', label: 'Maker Drive' }],
   () => [loop(B('vb_irem_flash', { f: { INST: 'E' } }))], ['ATTENTION', 'broche 3 ou 11'], []]
];
let ok = 0;
for (const [name, insts, t, must, mustNot] of cases) {
  INSTS.length = 0; INSTS.push(...insts); tops = t();
  const code = generate(false);
  fs.writeFileSync('/tmp/vb-cas-' + name.split('.')[0] + '.ino', code);
  const miss = must.filter(m => !code.includes(m)), bad = mustNot.filter(m => code.includes(m));
  const pass = !miss.length && !bad.length;
  if (pass) ok++;
  console.log((pass ? 'OK   ' : 'ÉCHEC') + ' ' + name + (pass ? '' : '\n' + code + '\nmanque: ' + JSON.stringify(miss) + ' interdit: ' + JSON.stringify(bad)));
}
console.log(ok + '/' + cases.length + ' cas conformes');
