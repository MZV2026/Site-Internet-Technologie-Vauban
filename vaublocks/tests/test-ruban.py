# Ruban Grove de 30 DEL : programme Uno compilé pour de vrai (avr-g++ et bibliothèque Adafruit NeoPixel), programme micro:bit exécuté dans MicroPython
# python3 vaublocks/tests/test-ruban.py <site> <paquet blockly 12.3.1> <paquet @micropython/micropython-webassembly-pyscript> <dossier Adafruit_NeoPixel>
import sys, pathlib, json, subprocess, threading, http.server, functools, tempfile, re
from playwright.sync_api import sync_playwright
site, bl, mp, neo = [pathlib.Path(a).resolve() for a in sys.argv[1:5]]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(site))); threading.Thread(target=srv.serve_forever, daemon=True).start()
sim = pathlib.Path(__file__).with_name('microbit-simule.py').read_text()
def executer(code):
    src = sim + "\nAPPUIS = []\ng = {}\ntry:\n    exec(%s, g)\nexcept Fin: pass\nprint(repr(J))\n" % json.dumps(code)
    js = "import('%s/micropython.mjs').then(async m=>{const p=await m.loadMicroPython({stdout:x=>console.log(x),heapsize:4000000});p.runPython(require('fs').readFileSync(0,'utf8'));}).catch(e=>{console.log('ERREUR',e.message);process.exit(1)})" % mp
    r = subprocess.run(['node', '-e', js], input=src, capture_output=True, text=True, timeout=60); return (r.stdout + r.stderr).strip()
A = pathlib.Path('/usr/share/arduino/hardware/arduino/avr')
def compiler(code):
    with tempfile.TemporaryDirectory() as d:
        d = pathlib.Path(d); (d / 'p.cpp').write_text('#include <Arduino.h>\n' + code); opt = ['-mmcu=atmega328p', '-DF_CPU=16000000L', '-DARDUINO=10819', '-DARDUINO_AVR_UNO', '-DARDUINO_ARCH_AVR', '-Os', '-ffunction-sections', '-fdata-sections', f'-I{A}/cores/arduino', f'-I{A}/variants/standard', f'-I{neo}']
        src = [d / 'p.cpp', neo / 'Adafruit_NeoPixel.cpp', *(A / 'cores/arduino').glob('*.cpp')]; c = list((A / 'cores/arduino').glob('*.c')) + list((A / 'cores/arduino').glob('*.S')); obj = []
        for f in src + c:
            o = d / (f.name + '.o'); r = subprocess.run(['avr-g++' if f.suffix == '.cpp' else 'avr-gcc', *opt, *(['-std=gnu++11', '-fpermissive', '-w', '-fno-exceptions', '-fno-threadsafe-statics'] if f.suffix == '.cpp' else ['-w']), '-c', str(f), '-o', str(o)], capture_output=True, text=True)
            if r.returncode: return 'ÉCHEC ' + r.stderr[:1500]
            obj.append(str(o))
        r = subprocess.run(['avr-g++', '-mmcu=atmega328p', '-Wl,--gc-sections', '-Os', *obj, '-lm', '-o', str(d / 'p.elf')], capture_output=True, text=True)
        return 'ÉCHEC ' + r.stderr[:1500] if r.returncode else 'compilé : ' + ' '.join(subprocess.run(['avr-size', str(d / 'p.elf')], capture_output=True, text=True).stdout.split('\n')[1].split()[:3])
N = lambda n: {"shadow": {"type": "math_number", "fields": {"NUM": n}}}
def B(t, f=None, i=None): return {k: v for k, v in dict(type=t, fields=f or {}, inputs=i or {}).items() if v}
def S(*bs):
    for a, b in zip(bs, bs[1:]): a["next"] = {"block": b}
    return {"block": bs[0]}
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox']); pg = b.new_page(viewport={'width': 1400, 'height': 1000}); err = []; pg.on('pageerror', lambda e: err.append(str(e)))
    def route(r):
        u = r.request.url
        if '127.0.0.1' in u: return r.continue_()
        if 'unpkg.com/blockly' in u: return r.fulfill(body=(bl / u.split('12.3.1/')[1]).read_text(), content_type='text/javascript')
        r.fulfill(body='')
    pg.route('**/*', route); pg.goto(f'http://127.0.0.1:{srv.server_port}/vaublocks/index.html'); pg.wait_for_timeout(600)
    def prog(u, lum=10):
        R = lambda t, i=None, **f: B('vb_ruban_' + t, dict(f, INST=u), i)
        st = {"blocks": {"languageVersion": 0, "blocks": [dict(B("vb_setup", None, {"DO": S(R('lum', {"P": N(lum)}))}), x=20, y=20), dict(B("vb_loop", None, {"DO": S(R('tout', COULEUR='255, 0, 0'), B('vb_delay', {"MS": 1, "UNIT": "s"}), R('une', {"N": N(3)}, COULEUR='0, 0, 255'), R('une', {"N": N(99)}, COULEUR='0, 0, 255'), R('cligne', {"N": N(2)}, COULEUR='255, 80, 0'), R('defile', COULEUR='0, 255, 0'), R('off'), B('vb_stop'))}), x=20, y=160)]}}
        pg.evaluate("s=>VB_TEST.loadWs(s)", st); pg.wait_for_timeout(250); return pg.evaluate("document.querySelector('#code').textContent")
    pg.evaluate("()=>{VB_TEST.addInst('ruban','D6');VB_TEST.refreshAll()}"); pg.wait_for_timeout(300); i = pg.evaluate("VB_TEST.insts()[0]"); print('module :', i['type'], i['port'])
    c = prog(i['uid']); print('UNO', compiler(c), [l for l in c.split('\n') if 'ATTENTION' in l]); print('carte vide :', compiler(pg.evaluate("VB_TEST.codeVide()"))); pg.evaluate("document.querySelector('.blocklySvg').closest('section').scrollIntoView()"); pg.wait_for_timeout(300); pg.screenshot(path='ruban-uno.png')
    pg.evaluate("VB_TEST.choisirCarte('microbit')"); pg.wait_for_timeout(300); print('BitMaker, port :', pg.evaluate("VB_TEST.insts()[0].port"))
    if not pg.evaluate("VB_TEST.insts()[0]?.port"): pg.evaluate("()=>{VB_TEST.addInst('ruban','P1');VB_TEST.refreshAll()}")
    i = pg.evaluate("VB_TEST.insts().find(x=>x.port)"); c = prog(i['uid']); print(c); print('MICRO:BIT', executer(c)); print('trop fort :', [l for l in prog(i['uid'], 60).split('\n') if 'ATTENTION' in l]); print('carte vide :', executer(pg.evaluate("p=>VBMicrobit.vide('microbit',[p])", i['port'])))
    pg.screenshot(path='ruban-microbit.png'); print('erreurs :', [e for e in err if 'already registered' not in e]); b.close()
