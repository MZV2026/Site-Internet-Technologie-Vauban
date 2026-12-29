# Serveur de compilation VAUBLOCKS — note pour le service informatique

## À quoi il sert

VAUBLOCKS est l'application de programmation par blocs du site de technologie (page statique hébergée sur GitHub Pages). Les élèves programment une carte **Arduino Uno** (ou Seeeduino Nano) branchée en USB sur leur poste.

Pour que le téléversement soit transparent pour l'élève (un seul bouton « Téléverser », comme dans mBlock), la page a besoin d'un **compilateur Arduino** : c'est le rôle de ce petit serveur.

1. La page envoie le code C++ généré : `POST /compiler` avec `{"code": "...", "carte": "uno"}`.
2. Le serveur le compile avec l'outil officiel **arduino-cli** et renvoie le fichier `.hex` : `{"ok": true, "hex": "...", "taille": 1234, "max": 32256}` ou `{"ok": false, "erreurs": "..."}`.
3. La page envoie elle-même le `.hex` à la carte par le câble USB (Web Serial, Chrome ou Edge). **Rien n'est installé sur les postes.**

`GET /etat` répond `{"ok": true, ...}` : c'est le test de fonctionnement.

## Essayer avant l'installation (sur le PC de l'enseignant)

En attendant le serveur de l'établissement, le serveur peut tourner sur un seul PC, pour essayer le bouton « Téléverser » avec une carte branchée sur ce PC :

1. Avoir l'**IDE Arduino 2** (son arduino-cli, ses cartes et ses bibliothèques sont réutilisés) et **Python 3** (Microsoft Store « Python 3.12 » ou python.org).
2. Télécharger [`tester-sur-mon-pc.bat`](https://mzv2026.github.io/Site-Internet-Technologie-Vauban/vaublocks/serveur-compilation/tester-sur-mon-pc.bat) et l'ouvrir (double-clic) : il retrouve arduino-cli, installe si besoin la carte AVR et les bibliothèques Grove, télécharge `serveur.py` et lance le serveur. Laisser la fenêtre ouverte.
3. Dans VAUBLOCKS (Chrome ou Edge), « Pour le professeur » › adresse du serveur : `http://localhost:8080`, puis « Tester le serveur ». Si Chrome demande l'accès au réseau local, accepter.

Ce réglage ne vaut que pour ce PC.

## Installation avec Docker (recommandée)

```sh
docker build -t vaublocks-compilation .
docker run -d --name vaublocks-compilation --restart unless-stopped \
  -p 8080:8080 -e VB_ORIGINES=https://mzv2026.github.io vaublocks-compilation
```

La construction télécharge arduino-cli, la carte Arduino AVR et les bibliothèques de `bibliotheques.txt` (environ 500 Mo d'image). Elle se fait une fois ; ensuite le serveur fonctionne sans accès à Internet.

## Installation sans Docker

Linux avec Python 3.9 ou plus récent :

```sh
curl -fsSL https://raw.githubusercontent.com/arduino/arduino-cli/master/install.sh | BINDIR=/usr/local/bin sh
arduino-cli core update-index && arduino-cli core install arduino:avr
arduino-cli lib install "Servo" "Grove Ultrasonic Ranger" "Grove 4-Digit Display" "Grove - Motor Driver TB6612FNG" "Grove - LCD RGB Backlight" "Grove Temperature And Humidity Sensor" "Adafruit NeoPixel"
VB_ORIGINES=https://mzv2026.github.io python3 serveur.py
```

(à lancer avec un compte sans privilèges, par exemple en service systemd).

## HTTPS obligatoire

La page VAUBLOCKS est servie en HTTPS : le navigateur refuse d'appeler un serveur en HTTP simple. Placer le serveur derrière le reverse proxy HTTPS de l'établissement (nginx, Apache, Traefik), par exemple `https://compilation.etablissement.lu/` → `http://127.0.0.1:8080/`.

Ensuite, l'enseignant indique cette adresse dans VAUBLOCKS (constante `VB_SERVEUR` en tête du script de la page, ou réglage « Pour le professeur »).

## Réglages (variables d'environnement)

| Variable | Rôle | Défaut |
|---|---|---|
| `VB_PORT` | port d'écoute | `8080` |
| `VB_ORIGINES` | sites autorisés à appeler le serveur (virgules) | `https://mzv2026.github.io` |
| `VB_MAX_SIMULTANEES` | compilations en même temps | `2` |
| `VB_MAX_PAR_MINUTE` | compilations par minute et par adresse IP | `20` |
| `VB_ARDUINO_CLI` | chemin d'arduino-cli | `arduino-cli` |

Une compilation dure de 2 à 10 secondes et occupe un cœur de processeur. Pour une classe de 15 binômes, 1 à 2 cœurs et 1 Go de mémoire suffisent.

## Sécurité

- Le serveur **compile** le code reçu, il ne l'**exécute jamais** (le programme tourne sur la carte Arduino de l'élève).
- Chaque compilation se fait dans un dossier temporaire effacé aussitôt ; rien n'est conservé, aucune donnée personnelle n'est reçue.
- Limites : taille du code, durée de compilation (90 s), nombre de compilations simultanées et par minute, origines autorisées (CORS).
- Le conteneur tourne avec un utilisateur sans privilèges et ne contient aucun secret.

## Mise à jour

Quand VAUBLOCKS a besoin d'une nouvelle bibliothèque, elle est ajoutée à `bibliotheques.txt` dans le dépôt GitHub ; il suffit alors de reconstruire l'image (`docker build`) et de relancer le conteneur.
