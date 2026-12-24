// VAUBLOCKS — programme « pont » pour Arduino Uno / Nano + shield Grove
// À téléverser UNE SEULE FOIS sur chaque carte avec l'IDE Arduino (aucune bibliothèque à installer).
// Ensuite, la page VAUBLOCKS (mode Scène, « avec la carte ») dialogue avec la carte par le câble USB :
//  - la carte envoie l'état des entrées environ 25 fois par seconde :
//      A,<A0>,<A1>,<A2>,<A3>,<A4>,<A5>;D,<D2>,<D3>,<D4>,<D5>,<D6>,<D7>,<D8>;M,<M0>,...,<M5>;U,<U2>,...,<U8>;T[,<broche>,<température>,<humidité>]...
//      A : moyenne de toutes les mesures faites depuis l'envoi précédent ; M : écart entre la plus grande et la plus petite
//      (M sert au détecteur de bruit : son signal oscille, une seule mesure ne veut rien dire)
//      U : distance en cm des télémètres à ultrasons (350 = rien de plus près, ou pas de télémètre ; 0 = le capteur ne répond pas)
//      T : capteurs DHT22, en dixièmes (235 = 23,5 °C) ; -9999 = le capteur ne répond pas ; rien avant la première mesure
//  - la page envoie des ordres d'une ligne :
//      H4  → D4 à l'état haut (sortie)     L4  → D4 à l'état bas (sortie)
//      I4  → D4 redevient une entrée       R   → toutes les sorties à l'état bas
//      U4  → un télémètre à ultrasons est branché sur D4 (I4 pour l'arrêter)
//      C4  → un capteur DHT22 est branché sur D4 (I4 pour l'arrêter)
//      ?   → la carte répond « VAUBLOCKS-PONT 4 »
// Vitesse : 115200 bauds. Les élèves ne modifient pas ce programme.

const byte DMIN = 2, DMAX = 8;
bool sortie[DMAX + 1];
unsigned long dernierEnvoi = 0;
char ligne[16];
byte n = 0;
// mesures analogiques accumulées entre deux envois
unsigned long somme[6];
unsigned int nb[6], mini[6], maxi[6];
byte voie = 0;
// télémètres à ultrasons (une seule broche, comme le Grove Ultrasonic Ranger) : une mesure toutes les 60 ms, chacun son tour
const unsigned int LOIN = 350;
bool ultra[DMAX + 1];
unsigned int cm[DMAX + 1];
unsigned long derniereUltra = 0;
byte tour = DMIN;
// capteurs de température et d'humidité DHT22 : une mesure toutes les 2 s au maximum (limite du capteur)
bool dht[DMAX + 1];
byte rates[DMAX + 1];                 // lectures ratées de suite
bool connu[DMAX + 1];                 // une mesure (ou une absence) est à envoyer
int temperature[DMAX + 1], humidite[DMAX + 1];
unsigned long dernierDht[DMAX + 1];

void raz() { for (byte i = 0; i < 6; i++) { somme[i] = 0; nb[i] = 0; mini[i] = 1023; maxi[i] = 0; } }

// 4 mesures d'une broche ; la première, juste après le changement de broche, est jetée (elle garde une trace de la broche d'avant)
void mesurer(byte i) {
  analogRead(A0 + i);
  for (byte k = 0; k < 4; k++) {
    unsigned int v = analogRead(A0 + i);
    somme[i] += v; nb[i]++;
    if (v < mini[i]) mini[i] = v;
    if (v > maxi[i]) maxi[i] = v;
  }
}

unsigned int telemetre(byte p) {
  if (digitalRead(p)) return LOIN;                       // l'écho d'avant n'est pas terminé : rien de plus près
  pinMode(p, OUTPUT);
  digitalWrite(p, LOW); delayMicroseconds(2);
  digitalWrite(p, HIGH); delayMicroseconds(5);
  digitalWrite(p, LOW);
  pinMode(p, INPUT);
  unsigned long t = micros();
  while (!digitalRead(p)) if (micros() - t > 5000) return 0;    // pas de réponse : capteur mal branché ?
  t = micros();
  while (digitalRead(p)) if (micros() - t > LOIN * 58UL) return LOIN;
  return (micros() - t) / 58;                            // 58 µs par cm (aller et retour du son)
}

// durée (µs) pendant laquelle la broche reste à cet état ; 0 si elle n'en change pas en 200 µs
unsigned int duree(byte p, byte etat) {
  unsigned long t = micros();
  while (digitalRead(p) == etat) if (micros() - t > 200) return 0;
  return micros() - t + 1;
}

// protocole du DHT22 : la carte tire la ligne à 0, le capteur répond puis envoie 40 bits (impulsion longue = 1)
bool lireDht(byte p) {
  byte d[5] = {0, 0, 0, 0, 0};
  pinMode(p, OUTPUT); digitalWrite(p, LOW); delayMicroseconds(1500);
  pinMode(p, INPUT_PULLUP);
  duree(p, HIGH);
  if (!duree(p, LOW) || !duree(p, HIGH)) return false;
  for (byte i = 0; i < 40; i++) {
    if (!duree(p, LOW)) return false;
    unsigned int h = duree(p, HIGH);
    if (!h) return false;
    d[i / 8] = (d[i / 8] << 1) | (h > 48);
  }
  if ((byte)(d[0] + d[1] + d[2] + d[3]) != d[4] || (!d[0] && !d[1] && !d[2] && !d[3])) return false;
  humidite[p] = (d[0] << 8) | d[1];
  int t = ((d[2] & 0x7F) << 8) | d[3];
  temperature[p] = (d[2] & 0x80) ? -t : t;
  return true;
}

void setup() {
  Serial.begin(115200);
  for (byte p = DMIN; p <= DMAX; p++) { pinMode(p, INPUT); sortie[p] = false; ultra[p] = false; cm[p] = LOIN; dht[p] = false; connu[p] = false; }
  raz();
  Serial.println(F("VAUBLOCKS-PONT 4"));
}

void ordre(const char *s) {
  if (s[0] == '?') { Serial.println(F("VAUBLOCKS-PONT 4")); return; }
  if (s[0] == 'R') {
    for (byte p = DMIN; p <= DMAX; p++) if (sortie[p]) digitalWrite(p, LOW);
    return;
  }
  int p = atoi(s + 1);
  if (p < DMIN || p > DMAX) return;
  if (s[0] == 'H' || s[0] == 'L') {
    ultra[p] = false; dht[p] = false; connu[p] = false;
    if (!sortie[p]) { pinMode(p, OUTPUT); sortie[p] = true; }
    digitalWrite(p, s[0] == 'H' ? HIGH : LOW);
  } else if (s[0] == 'I' || s[0] == 'U' || s[0] == 'C') {
    pinMode(p, INPUT); sortie[p] = false; ultra[p] = s[0] == 'U'; cm[p] = LOIN;
    dht[p] = s[0] == 'C'; connu[p] = false; rates[p] = 0; dernierDht[p] = millis() - 1800;  // première mesure dans 0,2 s
  }
}

void loop() {
  while (Serial.available()) {
    char c = Serial.read();
    if (c == '\n' || c == '\r') { if (n) { ligne[n] = 0; ordre(ligne); n = 0; } }
    else if (n < sizeof(ligne) - 1) ligne[n++] = c;
  }
  mesurer(voie);
  voie = (voie + 1) % 6;
  if (millis() - derniereUltra >= 60) {
    for (byte k = DMIN; k <= DMAX; k++) {
      tour = tour >= DMAX ? DMIN : tour + 1;
      if (ultra[tour]) { derniereUltra = millis(); cm[tour] = telemetre(tour); break; }
    }
  }
  for (byte p = DMIN; p <= DMAX; p++) {
    if (dht[p] && millis() - dernierDht[p] >= 2000) {
      dernierDht[p] = millis();
      if (lireDht(p)) { rates[p] = 0; connu[p] = true; }
      else if (++rates[p] >= 3) { rates[p] = 3; connu[p] = true; temperature[p] = humidite[p] = -9999; }
      break;
    }
  }
  if (millis() - dernierEnvoi >= 40) {
    dernierEnvoi = millis();
    Serial.print('A');
    for (byte i = 0; i < 6; i++) { Serial.print(','); if (!nb[i]) mesurer(i); Serial.print(somme[i] / nb[i]); }
    Serial.print(F(";D"));
    for (byte p = DMIN; p <= DMAX; p++) { Serial.print(','); Serial.print(digitalRead(p)); }
    Serial.print(F(";M"));
    for (byte i = 0; i < 6; i++) { Serial.print(','); Serial.print(maxi[i] - mini[i]); }
    Serial.print(F(";U"));
    for (byte p = DMIN; p <= DMAX; p++) { Serial.print(','); Serial.print(cm[p]); }
    Serial.print(F(";T"));
    for (byte p = DMIN; p <= DMAX; p++) if (dht[p] && connu[p]) {
      Serial.print(','); Serial.print(p); Serial.print(','); Serial.print(temperature[p]); Serial.print(','); Serial.print(humidite[p]);
    }
    Serial.println();
    raz();
  }
}
