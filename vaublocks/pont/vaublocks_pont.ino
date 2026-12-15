// VAUBLOCKS — programme « pont » pour Arduino Uno / Nano + shield Grove
// À téléverser UNE SEULE FOIS sur chaque carte avec l'IDE Arduino (aucune bibliothèque à installer).
// Ensuite, la page VAUBLOCKS (mode Scène, « avec la carte ») dialogue avec la carte par le câble USB :
//  - la carte envoie l'état des entrées environ 25 fois par seconde :
//      A,<A0>,<A1>,<A2>,<A3>,<A4>,<A5>;D,<D2>,<D3>,<D4>,<D5>,<D6>,<D7>,<D8>
//  - la page envoie des ordres d'une ligne :
//      H4  → D4 à l'état haut (sortie)     L4  → D4 à l'état bas (sortie)
//      I4  → D4 redevient une entrée       R   → toutes les sorties à l'état bas
//      ?   → la carte répond « VAUBLOCKS-PONT 1 »
// Vitesse : 115200 bauds. Les élèves ne modifient pas ce programme.

const byte DMIN = 2, DMAX = 8;
bool sortie[DMAX + 1];
unsigned long dernierEnvoi = 0;
char ligne[16];
byte n = 0;

void setup() {
  Serial.begin(115200);
  for (byte p = DMIN; p <= DMAX; p++) { pinMode(p, INPUT); sortie[p] = false; }
  Serial.println(F("VAUBLOCKS-PONT 1"));
}

void ordre(const char *s) {
  if (s[0] == '?') { Serial.println(F("VAUBLOCKS-PONT 1")); return; }
  if (s[0] == 'R') {
    for (byte p = DMIN; p <= DMAX; p++) if (sortie[p]) digitalWrite(p, LOW);
    return;
  }
  int p = atoi(s + 1);
  if (p < DMIN || p > DMAX) return;
  if (s[0] == 'H' || s[0] == 'L') {
    if (!sortie[p]) { pinMode(p, OUTPUT); sortie[p] = true; }
    digitalWrite(p, s[0] == 'H' ? HIGH : LOW);
  } else if (s[0] == 'I') {
    pinMode(p, INPUT); sortie[p] = false;
  }
}

void loop() {
  while (Serial.available()) {
    char c = Serial.read();
    if (c == '\n' || c == '\r') { if (n) { ligne[n] = 0; ordre(ligne); n = 0; } }
    else if (n < sizeof(ligne) - 1) ligne[n++] = c;
  }
  if (millis() - dernierEnvoi >= 40) {
    dernierEnvoi = millis();
    Serial.print('A');
    for (byte i = 0; i < 6; i++) { Serial.print(','); Serial.print(analogRead(A0 + i)); }
    Serial.print(F(";D"));
    for (byte p = DMIN; p <= DMAX; p++) { Serial.print(','); Serial.print(digitalRead(p)); }
    Serial.println();
  }
}
