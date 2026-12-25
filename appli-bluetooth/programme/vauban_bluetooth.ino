// Appli Bluetooth — programme tout prêt pour Arduino Uno + shield Grove + module HC-05 (version 3)
// L'élève ne modifie pas ce programme : c'est la table d'équivalence de l'appli qui décide des broches.
//
// Branchement du HC-05 (connecteur Grove UART du shield) :
//   TXD du module → D0, RX de la Uno (fil jaune)
//   RXD du module ← D1, TX de la Uno (fil blanc) à travers un pont diviseur 1 kΩ / 2 kΩ : cette patte ne supporte que 3,3 V
//   VCC → 5 V (fil rouge)   GND → GND (fil noir)   STATE et EN : non branchés
// D0 et D1 servent aussi au câble USB : débrancher le module pendant l'envoi d'un programme.
//
// Dialogue à 9600 bauds, une ligne à la fois, terminée par * et deux chiffres de contrôle (OU exclusif des caractères) :
//   appli → carte   ?*3F     la carte répond VAUBAN-BT 3
//   appli → carte   des ordres séparés par des points-virgules, par exemple W4,1;S6,90;R0;U8*..
//     W4,1    D4 à l'état haut (0 : état bas)          P5,128  D5 à luminosité variable, de 0 à 255 (D3, D5, D6)
//     S6,90   servomoteur sur D6, angle de 0 à 180     R0      lire A0 (0 à 1023)
//     I7      lire D7 (0 ou 1)                         U8      télémètre à ultrasons sur D8, en cm (350 : rien de plus près)
//     M60,-40 robot : moteur A (gauche) à 60 %, moteur B (droite) à 40 % en arrière, par le contrôleur Grove I2C
//             (réponse M0=1 si le contrôleur est là, M0=0 sinon)
//   carte → appli   toutes les réponses sur une ligne : A0=512;D7=1;U8=35*..
// Chaque ligne donne l'état COMPLET voulu : une sortie qui n'y figure plus est éteinte.
// Sécurité : sans ligne correcte pendant 1,5 seconde, toutes les sorties sont éteintes et les servomoteurs relâchés.
// Les moteurs, eux, freinent au bout de 0,7 seconde : le contrôleur I2C garderait sinon sa dernière consigne.
// Si un fil I2C débranché bloque la carte, le chien de garde la redémarre en 1 seconde, moteurs freinés.

#include <Wire.h>
#include <avr/wdt.h>

const unsigned long DELAI_SECURITE = 1500, DELAI_MOTEURS = 700;
const byte CONTROLEUR = 0x14;                       // Grove I2C Motor Driver TB6612FNG
const byte DMIN = 2, DMAX = 8;                      // connecteurs D2 à D8 du shield
const byte RIEN = 0, TOR = 1, VARIABLE = 2, SERVO = 3;
const unsigned int LOIN = 350;

char ligne[161];
byte longueur = 0;
bool tropLong = false;
byte role[DMAX + 1];                                // ce que fait chaque sortie
volatile unsigned int impulsion[DMAX + 1];          // durée en microsecondes, 0 = pas de servomoteur
unsigned long dernier = 0;
bool liaison = false;
bool moteurs = false;                               // vrai quand l'appli commande le robot
byte controle;

// ---------- servomoteurs : une impulsion chacun son tour, toutes les 20 ms (minuterie 1) ----------
ISR(TIMER1_COMPA_vect) {
  static byte broche = 0;
  static unsigned int ecoule = 0;
  if (broche) digitalWrite(broche, LOW);
  byte suivante = broche ? broche + 1 : DMIN;
  while (suivante <= DMAX && !impulsion[suivante]) suivante++;
  if (suivante <= DMAX) {
    broche = suivante;
    digitalWrite(broche, HIGH);
    ecoule += impulsion[broche];
    OCR1A += impulsion[broche] * 2;
  } else {
    broche = 0;
    OCR1A += (20000 - ecoule) * 2;
    ecoule = 0;
  }
}

void reglerImpulsion(byte n, unsigned int us) {
  noInterrupts();
  impulsion[n] = us;
  interrupts();
}

// ---------- sorties ----------
void liberer(byte n) {
  if (role[n] == RIEN) return;
  reglerImpulsion(n, 0);
  digitalWrite(n, LOW);
  role[n] = RIEN;
}

void sortir(byte n, byte nouveau, int valeur) {
  if (role[n] != nouveau) {
    liberer(n);
    digitalWrite(n, LOW);
    pinMode(n, OUTPUT);
    role[n] = nouveau;
  }
  if (nouveau == TOR) digitalWrite(n, valeur ? HIGH : LOW);
  if (nouveau == VARIABLE) analogWrite(n, constrain(valeur, 0, 255));
  if (nouveau == SERVO) reglerImpulsion(n, map(constrain(valeur, 0, 180), 0, 180, 544, 2400));
}

// ---------- robot : contrôleur de moteurs I2C (0 = frein, 2 = avant, 3 = arrière) ----------
bool moteur(byte voie, int vitesse) {
  if (!digitalRead(SDA) || !digitalRead(SCL)) return false;  // fils I2C bloqués : ne pas attendre, la carte doit continuer à répondre
  vitesse = constrain(vitesse, -100, 100);
  Wire.beginTransmission(CONTROLEUR);
  Wire.write(vitesse == 0 ? 0 : vitesse > 0 ? 2 : 3);
  Wire.write(voie);
  if (vitesse) Wire.write(abs(vitesse) * 255 / 100);
  bool present = Wire.endTransmission() == 0;
  delay(1);
  return present;
}

void freiner() {
  if (!moteurs) return;
  moteurs = false;
  moteur(0, 0);
  moteur(1, 0);
}

// ---------- capteurs ----------
int moyenne(byte n) {
  int somme = 0;
  for (byte i = 0; i < 8; i++) somme += analogRead(A0 + n);
  return somme / 8;
}

unsigned int telemetre(byte n) {
  pinMode(n, OUTPUT);
  digitalWrite(n, LOW);
  delayMicroseconds(2);
  digitalWrite(n, HIGH);
  delayMicroseconds(5);
  digitalWrite(n, LOW);
  pinMode(n, INPUT);
  unsigned long duree = pulseIn(n, HIGH, 22000UL);  // 58 µs par cm (aller et retour du son)
  return duree == 0 ? LOIN : min(duree / 58, (unsigned long)LOIN);
}

// ---------- dialogue ----------
void ecrire(const char *texte) {
  while (*texte) {
    controle ^= *texte;
    Serial.write(*texte++);
  }
}

void finir() {
  Serial.write('*');
  if (controle < 16) Serial.write('0');
  Serial.println(controle, HEX);
  controle = 0;
}

void repondre(bool &premiere, char lettre, byte n, int valeur) {
  char t[12];
  sprintf(t, premiere ? "%c%d=%d" : ";%c%d=%d", lettre, n, valeur);
  premiere = false;
  ecrire(t);
}

// vérifie les deux chiffres de contrôle, puis les retire de la ligne
bool ligneCorrecte() {
  if (longueur < 4 || ligne[longueur - 3] != '*') return false;
  byte c = 0;
  for (byte i = 0; i < longueur - 3; i++) c ^= ligne[i];
  if (strtoul(ligne + longueur - 2, NULL, 16) != c) return false;
  ligne[longueur - 3] = 0;
  return true;
}

void executer() {
  dernier = millis();
  liaison = true;
  digitalWrite(13, HIGH);                           // la petite DEL de la carte montre que l'appli est là
  if (ligne[0] == '?') { ecrire("VAUBAN-BT 3"); finir(); return; }

  bool citee[DMAX + 1] = {false};
  byte analogiques = 0;
  unsigned int numeriques = 0, ultrasons = 0;
  bool robot = false, present = false;
  for (char *ordre = strtok(ligne, ";"); ordre; ordre = strtok(NULL, ";")) {
    int n = atoi(ordre + 1);
    char lettre = ordre[0];
    if (lettre == 'M') {
      char *droite = strchr(ordre, ',');
      if (!droite) continue;
      robot = moteurs = true;
      present = moteur(0, n);
      present = moteur(1, atoi(droite + 1)) && present;
      continue;
    }
    if (lettre == 'R') { if (n >= 0 && n <= 3) analogiques |= 1 << n; continue; }
    if (n < DMIN || n > DMAX) continue;
    if (lettre == 'I') { numeriques |= 1u << n; continue; }
    if (lettre == 'U') { ultrasons |= 1u << n; continue; }
    char *v = strchr(ordre, ',');
    if (!v) continue;
    int valeur = atoi(v + 1);
    if (lettre == 'W') sortir(n, TOR, valeur);
    else if (lettre == 'P' && (n == 3 || n == 5 || n == 6)) sortir(n, VARIABLE, valeur);
    else if (lettre == 'S') sortir(n, SERVO, valeur);
    else continue;
    citee[n] = true;
  }
  for (byte n = DMIN; n <= DMAX; n++) if (!citee[n]) liberer(n);
  if (!robot) freiner();

  if (!analogiques && !numeriques && !ultrasons && !robot) { ecrire("OK"); finir(); return; }
  bool premiere = true;
  if (robot) repondre(premiere, 'M', 0, present);
  for (byte n = 0; n < 6; n++) if (analogiques >> n & 1) repondre(premiere, 'A', n, moyenne(n));
  for (byte n = DMIN; n <= DMAX; n++) if ((numeriques >> n & 1) && !citee[n]) {
    pinMode(n, INPUT);
    repondre(premiere, 'D', n, digitalRead(n));
  }
  for (byte n = DMIN; n <= DMAX; n++) if ((ultrasons >> n & 1) && !citee[n]) repondre(premiere, 'U', n, telemetre(n));
  finir();
}

void setup() {
  wdt_enable(WDTO_1S);
  pinMode(13, OUTPUT);
  Serial.begin(9600);
  Wire.begin();
  moteurs = true;
  freiner();                                        // après un redémarrage, le robot ne repart pas tout seul
  noInterrupts();
  TCCR1A = 0;
  TCCR1B = _BV(CS11);                               // la minuterie avance toutes les 0,5 µs
  OCR1A = TCNT1 + 2000;
  TIMSK1 = _BV(OCIE1A);
  interrupts();
}

void loop() {
  wdt_reset();
  while (Serial.available()) {
    char c = Serial.read();
    if (c == '\n') {
      ligne[longueur] = 0;
      if (!tropLong && ligneCorrecte()) executer();
      longueur = 0;
      tropLong = false;
    } else if (c != '\r') {
      if (longueur < 160) ligne[longueur++] = c; else tropLong = true;
    }
  }
  if (moteurs && millis() - dernier > DELAI_MOTEURS) freiner();
  if (liaison && millis() - dernier > DELAI_SECURITE) {
    liaison = false;
    for (byte n = DMIN; n <= DMAX; n++) liberer(n);
    digitalWrite(13, LOW);
  }
}
