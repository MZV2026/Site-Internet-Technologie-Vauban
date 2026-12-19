#!/usr/bin/env python3
"""VAUBLOCKS — serveur de compilation Arduino (téléversement transparent pour les élèves).

La page VAUBLOCKS envoie le code C++ généré ; ce serveur le compile avec arduino-cli
et renvoie le fichier .hex. La page téléverse ensuite elle-même ce fichier sur la carte
par le câble USB (Chrome ou Edge). Le serveur ne fait que compiler : il n'exécute jamais
le programme des élèves et ne garde rien (dossier temporaire effacé après chaque compilation).

Uniquement la bibliothèque standard de Python 3.9+. Réglages par variables d'environnement :
  VB_PORT            port d'écoute (8080)
  VB_ORIGINES        origines autorisées, séparées par des virgules
                     (https://mzv2026.github.io par défaut)
  VB_ARDUINO_CLI     chemin d'arduino-cli (arduino-cli)
  VB_MAX_SIMULTANEES compilations en même temps (2)
  VB_MAX_PAR_MINUTE  compilations par minute et par adresse IP (20)
"""
import json, os, re, shutil, subprocess, tempfile, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION = "1"
PORT = int(os.environ.get("VB_PORT", "8080"))
ORIGINES = [o.strip() for o in os.environ.get("VB_ORIGINES", "https://mzv2026.github.io").split(",") if o.strip()]
CLI = os.environ.get("VB_ARDUINO_CLI", "arduino-cli")
MAX_SIM = int(os.environ.get("VB_MAX_SIMULTANEES", "2"))
MAX_MIN = int(os.environ.get("VB_MAX_PAR_MINUTE", "20"))
MAX_CODE = 200_000          # caractères
DUREE_MAX = 90              # secondes par compilation
CARTES = {                  # carte VAUBLOCKS -> FQBN arduino-cli
    "uno": "arduino:avr:uno",
    "nano": "arduino:avr:nano:cpu=atmega328",
    "nano_old": "arduino:avr:nano:cpu=atmega328old",
}
place = threading.BoundedSemaphore(MAX_SIM)
compteurs, verrou = {}, threading.Lock()


def trop_de_demandes(ip):
    now = time.time()
    with verrou:
        l = [t for t in compteurs.get(ip, []) if now - t < 60]
        if len(l) >= MAX_MIN:
            compteurs[ip] = l
            return True
        l.append(now)
        compteurs[ip] = l
        return False


def nettoyer(texte, dossier):
    """Retire les chemins du serveur des messages du compilateur et garde l'essentiel."""
    texte = texte.replace(dossier + os.sep, "").replace(dossier, "")
    lignes = [l for l in texte.splitlines() if l.strip()]
    utiles = [l for l in lignes if re.search(r"error|erreur|Error", l)] or lignes
    return "\n".join(utiles[-25:])


def compiler(code, carte):
    fqbn = CARTES[carte]
    dossier = tempfile.mkdtemp(prefix="vb-")
    try:
        croquis = os.path.join(dossier, "programme")
        os.makedirs(croquis)
        with open(os.path.join(croquis, "programme.ino"), "w", encoding="utf-8") as f:
            f.write(code)
        sortie = os.path.join(dossier, "sortie")
        r = subprocess.run([CLI, "compile", "--fqbn", fqbn, "--output-dir", sortie, croquis],
                           capture_output=True, text=True, timeout=DUREE_MAX)
        if r.returncode != 0:
            return {"ok": False, "erreurs": nettoyer(r.stderr + "\n" + r.stdout, dossier)}
        hexa = os.path.join(sortie, "programme.ino.hex")
        if not os.path.exists(hexa):
            return {"ok": False, "erreurs": "Compilation terminée mais fichier .hex introuvable."}
        with open(hexa, encoding="ascii") as f:
            contenu = f.read()
        m = re.search(r"Sketch uses (\d+) bytes .*?Maximum is (\d+)", r.stdout + r.stderr, re.S)
        return {"ok": True, "hex": contenu, "taille": int(m.group(1)) if m else None, "max": int(m.group(2)) if m else None}
    except subprocess.TimeoutExpired:
        return {"ok": False, "erreurs": "La compilation a pris trop de temps."}
    finally:
        shutil.rmtree(dossier, ignore_errors=True)


class Gestion(BaseHTTPRequestHandler):
    server_version = "VAUBLOCKS-compilation/" + VERSION

    def entetes_cors(self):
        o = self.headers.get("Origin", "")
        if o in ORIGINES or "*" in ORIGINES:
            self.send_header("Access-Control-Allow-Origin", o or "*")
            self.send_header("Vary", "Origin")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
            # page publique (https) qui appelle un serveur sur le poste (http://localhost) : autorisation « réseau local » de Chrome
            if self.headers.get("Access-Control-Request-Private-Network") == "true":
                self.send_header("Access-Control-Allow-Private-Network", "true")

    def repondre(self, code, data):
        corps = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(corps)))
        self.send_header("Cache-Control", "no-store")
        self.entetes_cors()
        self.end_headers()
        self.wfile.write(corps)

    def do_OPTIONS(self):
        self.send_response(204)
        self.entetes_cors()
        self.end_headers()

    def do_GET(self):
        if self.path.rstrip("/") in ("", "/etat"):
            return self.repondre(200, {"ok": True, "service": "VAUBLOCKS compilation", "version": VERSION, "cartes": list(CARTES)})
        self.repondre(404, {"ok": False, "erreurs": "Adresse inconnue."})

    def do_POST(self):
        if self.path.rstrip("/") != "/compiler":
            return self.repondre(404, {"ok": False, "erreurs": "Adresse inconnue."})
        o = self.headers.get("Origin", "")
        if o and o not in ORIGINES and "*" not in ORIGINES:
            return self.repondre(403, {"ok": False, "erreurs": "Origine non autorisée."})
        if trop_de_demandes(self.client_address[0]):
            return self.repondre(429, {"ok": False, "erreurs": "Trop de compilations : attends une minute."})
        try:
            n = int(self.headers.get("Content-Length", "0"))
            if n <= 0 or n > MAX_CODE * 2:
                return self.repondre(413, {"ok": False, "erreurs": "Programme trop long."})
            d = json.loads(self.rfile.read(n).decode("utf-8"))
            code, carte = str(d.get("code", "")), str(d.get("carte", "uno"))
        except Exception:
            return self.repondre(400, {"ok": False, "erreurs": "Demande illisible."})
        if carte not in CARTES:
            return self.repondre(400, {"ok": False, "erreurs": "Carte inconnue : " + carte})
        if not code.strip() or len(code) > MAX_CODE:
            return self.repondre(400, {"ok": False, "erreurs": "Programme vide ou trop long."})
        if not place.acquire(timeout=60):
            return self.repondre(503, {"ok": False, "erreurs": "Serveur occupé : réessaie dans un instant."})
        try:
            res = compiler(code, carte)
        finally:
            place.release()
        self.repondre(200, res)

    def log_message(self, fmt, *args):
        print("%s - %s" % (self.client_address[0], fmt % args), flush=True)


if __name__ == "__main__":
    print("Serveur de compilation VAUBLOCKS sur le port %d (origines : %s)" % (PORT, ", ".join(ORIGINES)), flush=True)
    ThreadingHTTPServer(("0.0.0.0", PORT), Gestion).serve_forever()
