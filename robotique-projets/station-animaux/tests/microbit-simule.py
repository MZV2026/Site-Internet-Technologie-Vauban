# faux module microbit, exécuté dans MicroPython (WebAssembly) par test-microbit-blocs.py : note tout ce que la carte ferait
import sys
class M: pass
J = []; T = [0, 0]; ECRAN = [[0] * 5 for _ in range(5)]; APPUIS = None; RADIO = ["12", "3.5", "salut", None]
class Fin(Exception): pass
def tic(n=1):
    T[1] += n
    if T[1] > 400: raise Fin
def note(*a): J.append((T[0],) + a if APPUIS is not None else a); tic(0 if APPUIS is not None else 1)
LUS = []
class Image:
    def __init__(s, d='', nom=None): s.d = nom or d; LUS.append(s.d)
    def get_pixel(s, x, y):
        if len(s.d) == 1: return 9 if y == 0 and s.d != ' ' and x < 3 else 0  # fausse lettre : trait en haut
        d = s.d if ':' in s.d else '09000:00000:00000:00000:00009'
        return int(d.split(':')[y][x])
class IM(type): pass
for n in "HEART HEART_SMALL HAPPY SMILE SAD CONFUSED ANGRY ASLEEP SURPRISED SILLY FABULOUS MEH YES NO TRIANGLE DIAMOND DIAMOND_SMALL SQUARE SQUARE_SMALL TARGET CHESSBOARD HOUSE STICKFIGURE GHOST SKULL DUCK RABBIT COW GIRAFFE TORTOISE SNAKE BUTTERFLY UMBRELLA SCISSORS TSHIRT SWORD MUSIC_CROTCHET MUSIC_QUAVERS ARROW_N ARROW_NE ARROW_E ARROW_SE ARROW_S ARROW_SW ARROW_W ARROW_NW".split(): setattr(Image, n, Image(nom=n))
class D:
    def show(s, v): note('show', v.d if isinstance(v, Image) else v)
    def scroll(s, v): assert isinstance(v, str); note('scroll', v)
    def clear(s): note('clear')
    def set_pixel(s, x, y, v):
        if not (type(x) is int and 0 <= x <= 4 and type(y) is int and 0 <= y <= 4 and 0 <= v <= 9): raise ValueError('set_pixel')
        ECRAN[y][x] = v; tic(0)
    def get_pixel(s, x, y): return ECRAN[y][x]
    def read_light_level(s): return 200
class B:
    def __init__(s, n): s.n = n
    def is_pressed(s): tic(); return True
    def was_pressed(s):
        tic(0 if APPUIS is not None else 1)
        if APPUIS is None: return s.n == 'a'
        for e in APPUIS:
            if e[1] == s.n and e[0] <= T[0]: APPUIS.remove(e); return True
        return False
class P:
    def __init__(s, n): s.n = n
    # pas de was_touched ici : MicroPython 2.1.2 ne l'a pas, la vraie carte s'arrête sur une erreur d'attribut
    def is_touched(s):
        if s.n != 'logo' or APPUIS is None: return True
        return any(e[1] == 'logo' and e[0] <= T[0] <= e[0] + 150 for e in APPUIS)
    def read_digital(s): return 1
    def read_analog(s): return ANALOG.get(s.n, 500)
    PULL_UP = 1
    def set_pull(s, v): s.pull = v
    def write_digital(s, v): note('pin', s.n, v)
ANALOG = {}; REG = {12: 48, 25: 1, 26: 44, 27: 0, 28: 90, 31: 2, 32: 228, 35: 5}; CARTE = [8, 9]; ETEINTE = [0]  # REKA:BIT (8) et SUMO:BIT (9)
class I2C:
    def scan(s): return CARTE if T[0] >= ETEINTE[0] else []
    def write(s, a, b, repeat=False):
        assert a in (8, 9)
        if len(b) == 1: s.r = b[0]
        else: assert len(b) == 2; note('i2c', a, b[0], b[1])
    def read(s, a, n): assert n == 1; return bytes([REG.get(s.r, 0)])
class Acc:
    def get_x(s): return 100
    def get_y(s): return -200
    def get_z(s): return -1000
    def get_strength(s): return 1024
    def is_gesture(s, g): assert g in ('up', 'down', 'left', 'right', 'face up', 'face down'); return g == 'face up'
    def was_gesture(s, g):
        assert g in ('shake', 'freefall', 'up', 'down', 'left', 'right', 'face up', 'face down')
        if APPUIS is None: return g == 'shake'
        for e in APPUIS:
            if e[1] == g and e[0] <= T[0]: APPUIS.remove(e); return True
        return False
class Mic:
    def sound_level(s): return 42
class Bou:
    def heading(s): return 270
class Au:
    def play(s, x, wait=True, pin=0): assert pin is None; note('son', x)
    def stop(s): note('audio.stop')
class So: pass
for n in "GIGGLE HAPPY HELLO MYSTERIOUS SAD SLIDE SOARING SPRING TWINKLE YAWN".split(): setattr(So, n, n)
def sleep(ms):
    assert type(ms) is int and ms >= 0
    T[0] += ms
    if APPUIS is None: tic(20)
    elif T[0] > 6000: raise Fin
m = M(); d = dict(i2c=I2C(), Image=Image, display=D(), button_a=B('a'), button_b=B('b'), pin_logo=P('logo'), accelerometer=Acc(), microphone=Mic(), compass=Bou(), audio=Au(), Sound=So, sleep=sleep, running_time=lambda: T[0], temperature=lambda: 21)
for k in (0, 1, 2, 8, 9, 12, 13, 14, 15, 16): d['pin%d' % k] = P(k)
def set_volume(v): assert type(v) is int and 0 <= v <= 255; note('volume', v)
d['set_volume'] = set_volume
for k in d: setattr(m, k, d[k])
mu = M()
def pitch(f, ms=-1, pin=0, wait=True): assert type(f) is int and type(ms) is int and pin is None; note('note', f, ms)
def play(x, pin=0, wait=True, loop=False): assert pin is None; note('melodie', x, wait)
def stop(pin=0): assert pin is None; note('music.stop')
mu.pitch, mu.play, mu.stop = pitch, play, stop
for n in "DADADADUM ODE BIRTHDAY PRELUDE ENTERTAINER WEDDING FUNERAL BLUES FUNK NYAN RINGTONE CHASE BADDY POWER_UP POWER_DOWN JUMP_UP JUMP_DOWN BA_DING WAWAWAWAA PUNCHLINE".split(): setattr(mu, n, n)
ra = M()
def send(x): assert isinstance(x, str); note('radio', x)
def receive():
    if APPUIS is not None:
        for e in APPUIS:
            if e[1] == 'radio' and e[0] <= T[0]: APPUIS.remove(e); return e[2]
        return None
    tic(); return RADIO.pop(0) if RADIO else None
ra.on = lambda: note('radio.on'); ra.config = lambda group: note('groupe', group); ra.send = send; ra.receive = receive
ne = M()
class NP:
    def __init__(s, p, n): assert n == 30 or (p.n, n) in ((13, 4), (8, 2)); s.p = p.n; s.l = [(0, 0, 0)] * n
    def __setitem__(s, k, v): assert len(v) == 3; s.l[k] = v
    def show(s):
        if len(s.l) != 30: return note('pixels', tuple(s.l))
        a = [k + 1 for k, c in enumerate(s.l) if any(c)]; assert all(type(v) is int and 0 <= v <= 255 for c in s.l for v in c)
        note('ruban', s.p, (a[0], a[-1], len(a), s.l[a[0] - 1]) if a else 'éteint')   # première DEL allumée, dernière, nombre, couleur
    def clear(s): s.l = [(0, 0, 0)] * len(s.l); s.show()
ne.NeoPixel = NP
sys.modules['microbit'] = m; sys.modules['music'] = mu; sys.modules['radio'] = ra; sys.modules['neopixel'] = ne
