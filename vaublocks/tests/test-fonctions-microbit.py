# Chaque fonction micro:bit employée par les générateurs doit exister dans le MicroPython réellement envoyé à la carte
# python3 vaublocks/tests/test-fonctions-microbit.py <site>
import re, sys, pathlib
site = pathlib.Path(sys.argv[1]); txt = (site / 'vaublocks/microbit/micropython-v2.hex').read_text()
d = b''.join(bytes.fromhex(x[:-2]) for t, x in re.findall(r':[0-9A-Fa-f]{6}(0[0-9A-Fa-f])([0-9A-Fa-f]*)', txt) if t.upper() in ('00', '0D') and len(x) % 2 == 0)
OBJ = r'\b(?:pin\w*|button_[ab]|display|accelerometer|compass|microphone|speaker|audio|music|radio|i2c|uart|Image|Sound|SoundEvent|neopixel|machine|utime|math|ruban|pixels)\.([A-Za-z_]+)'
mal = 0
for f in ('vaublocks/vaublocks-microbit.js', 'robotique-projets/station-animaux/moteur.js'):
    s = '\n'.join(re.findall(r"'(?:[^'\\\n]|\\.)*'", (site / f).read_text())); n = set(re.findall(OBJ, s)); a = sorted(x for x in n if x.encode() not in d); mal += len(a)
    print(f, len(n), 'fonctions,', 'absentes de la carte : ' + ', '.join(a) if a else 'toutes présentes sur la carte')
sys.exit(1 if mal else 0)
