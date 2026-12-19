# VAUBLOCKS — serveur de compilation Arduino
# Construction : docker build -t vaublocks-compilation .
# Lancement    : docker run -d --restart unless-stopped -p 8080:8080 -e VB_ORIGINES=https://mzv2026.github.io vaublocks-compilation
FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl python3 && rm -rf /var/lib/apt/lists/*
RUN curl -fsSL https://raw.githubusercontent.com/arduino/arduino-cli/master/install.sh | BINDIR=/usr/local/bin sh
RUN useradd -m vaublocks
USER vaublocks
WORKDIR /home/vaublocks
# carte Arduino AVR (Uno, Nano) et bibliothèques utilisées par le code généré par VAUBLOCKS (voir bibliotheques.txt)
COPY bibliotheques.txt .
RUN arduino-cli core update-index && arduino-cli core install arduino:avr \
 && while IFS= read -r lib; do case "$lib" in ''|'#'*) ;; *) arduino-cli lib install "$lib" || echo "ATTENTION : bibliothèque non installée : $lib";; esac; done < bibliotheques.txt
COPY serveur.py .
# préchauffage : première compilation (plus lente) faite à la construction
RUN mkdir -p /tmp/essai && printf 'void setup(){pinMode(4,OUTPUT);}\nvoid loop(){digitalWrite(4,HIGH);}\n' > /tmp/essai/essai.ino && arduino-cli compile --fqbn arduino:avr:uno /tmp/essai && rm -rf /tmp/essai
EXPOSE 8080
CMD ["python3", "serveur.py"]
