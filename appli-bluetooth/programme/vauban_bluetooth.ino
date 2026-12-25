// Appli Bluetooth — programme tout prêt pour Arduino Uno + shield Grove + module HC-05
// L'élève ne modifie pas ce programme : c'est la table d'équivalence de l'appli qui décide des broches.
//
// Branchement du HC-05 (connecteur Grove UART du shield) :
//   TXD du module → D0, RX de la Uno (fil jaune)
//   RXD du module ← D1, TX de la Uno (fil blanc) à travers un pont diviseur 1 kΩ / 2 kΩ : cette patte ne supporte que 3,3 V
//   VCC → 5 V (fil rouge)   GND → GND (fil noir)   STATE et EN : non branchés
// D0 et D1 servent aussi au câble USB : débrancher le module pendant l'envoi d'un programme.
//
// Dialogue à 9600 bauds, une ligne à la fois, terminée par * et deux chiffres de contrôle (OU exclusif des caractères) :
//   appli → carte   ?*3F          la carte répond VAUBAN-BT 1
//   appli → carte   W4,1;R0*..    D4 à l'état haut, puis lire A0 : la carte répond A0=512*..
// Chaque ligne donne l'état COMPLET voulu : une sortie qui n'y figure plus est éteinte.
// Sécurité : sans ligne correcte pendant 1,5 seconde, toutes les sorties sont éteintes.

const unsigned long DELAI_SECURITE = 1500;
char ligne[61];
byte longueur = 0;
bool tropLong = false;
unsigned int sorties = 0;        // bit n = la broche Dn est utilisée comme sortie
unsigned long dernier = 0;
bool liaison = false;

void envoyer(const char *texte) {
  byte c = 0;
  for (const char *p = texte; *p; p++) c ^= *p;
  Serial.print(texte);
  Serial.print('*');
  if (c < 16) Serial.print('0');
  Serial.println(c, HEX);
}

void eteindre(unsigned int gardees) {
  for (byte n = 2; n <= 12; n++)
    if ((sorties >> n & 1) && !(gardees >> n & 1)) digitalWrite(n, LOW);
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
  digitalWrite(13, HIGH);        // la petite DEL de la carte montre que l'appli est là
  if (ligne[0] == '?') { envoyer("VAUBAN-BT 1"); return; }
  unsigned int citees = 0;
  byte lectures = 0;
  for (char *ordre = strtok(ligne, ";"); ordre; ordre = strtok(NULL, ";")) {
    int n = atoi(ordre + 1);
    if (ordre[0] == 'W' && n >= 2 && n <= 12) {
      char *v = strchr(ordre, ',');
      if (!v) continue;
      digitalWrite(n, v[1] == '1' ? HIGH : LOW);
      pinMode(n, OUTPUT);
      sorties |= 1u << n;
      citees |= 1u << n;
    }
    if (ordre[0] == 'R' && n >= 0 && n <= 5) lectures |= 1 << n;
  }
  eteindre(citees);
  for (byte n = 0; n < 6; n++) if (lectures >> n & 1) {
    char reponse[10];
    sprintf(reponse, "A%d=%d", n, analogRead(A0 + n));
    envoyer(reponse);
  }
}

void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  while (Serial.available()) {
    char c = Serial.read();
    if (c == '\n') {
      ligne[longueur] = 0;
      if (!tropLong && ligneCorrecte()) executer();
      longueur = 0;
      tropLong = false;
    } else if (c != '\r') {
      if (longueur < 60) ligne[longueur++] = c; else tropLong = true;
    }
  }
  if (liaison && millis() - dernier > DELAI_SECURITE) {
    liaison = false;
    eteindre(0);
    digitalWrite(13, LOW);
  }
}
