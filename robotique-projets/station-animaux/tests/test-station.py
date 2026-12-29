# Station animaux : programmes exécutés dans MicroPython (WebAssembly) avec webcam, HuskyLens et capteurs simulés ; page essayée avec une image et une fausse liaison USB
# python3 robotique-projets/station-animaux/tests/test-station.py <site> <paquet @micropython/micropython-webassembly-pyscript> <image d'oiseau.jpg>
import sys, pathlib, json, subprocess, threading, http.server, functools
from playwright.sync_api import sync_playwright
site, mp, oiseau = [pathlib.Path(a).resolve() for a in sys.argv[1:4]]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(site))); threading.Thread(target=srv.serve_forever, daemon=True).start()
sim = pathlib.Path(__file__).with_name('microbit-simule.py').read_text().replace('T[0] > 6000', 'T[0] > 16000') + r'''
def vu():
    for a, b, n in SCENE:
        if a <= T[0] < b: return n
    return 0
class UART:
    q = b''; suite = 0
    def init(s, v): assert v == 115200
    def any(s):
        while s.suite <= T[0]: s.q += b'ID:%d\n' % vu(); s.suite += 300
        return len(s.q)
    def read(s): n = max(1, len(s.q) - T[0] // 100 % 3); r = s.q[:n]; s.q = s.q[n:]; return r   # lignes parfois coupées
class HL(I2C):
    out = b''
    def scan(s): return [0x32, 8] if T[0] >= 1000 else []
    def write(s, a, b, repeat=False):
        if a != 0x32: return
        assert b[:3] == b'\x55\xaa\x11' and sum(b[:-1]) & 255 == b[-1]
        f = lambda c, d=b'': (lambda t: t + bytes([sum(t) & 255]))(bytes([0x55, 0xAA, 0x11, len(d), c]) + d)
        if b[4] == 0x2D: s.out = f(0x2E); return
        assert b[4] == 0x24; n = vu(); l = [n, 7] if n else []
        s.out = f(0x29, bytes([len(l), 0, 7, 0, 5, 0, 0, 0, 0, 0])) + b''.join(f(0x2A, bytes([44, 1, 100, 0, 50 if k != 7 else 200, 0, 90, 0, k, 0])) for k in l)
    def read(s, a, n): T[0] += 2; r = s.out[:n]; s.out = s.out[n:]; return r + b'\x00' * (n - len(r))
m.uart = UART(); m.i2c = HL()
def horloge():   # le temps avance aussi dans une boucle sans pause
    T[0] += 1
    if T[0] > 16000: raise Fin
    return T[0]
m.running_time = horloge
ut = M(); ut.sleep_us = lambda n: None; ma = M(); ma.time_pulse_us = lambda p, v, t: 580 if T[0] < 6000 else -1; sys.modules['utime'] = ut; sys.modules['machine'] = ma
'''
def executer(code, scene, appuis=()):
    src = sim + '\nAPPUIS = %r\nSCENE = %r\ng = {}\ntry:\n    exec(%s, g)\nexcept Fin: pass\nprint(repr(J))\n' % (list(appuis), scene, json.dumps(code))
    js = "import('%s/micropython.mjs').then(async m=>{const p=await m.loadMicroPython({stdout:x=>console.log(x),heapsize:4000000});p.runPython(require('fs').readFileSync(0,'utf8'));}).catch(e=>{console.log('ERREUR',e.message);process.exit(1)})" % mp
    r = subprocess.run(['node', '-e', js], input=src, capture_output=True, text=True, timeout=60); return (r.stdout + r.stderr).strip()
FAUX = '''window.recus=[];window.VBMicrobitLib={DeviceSelectionMode:{},MicropythonFsHex:class{constructor(){}write(n,c){this.c=c}getIntelHex(){return this.c}},createUSBConnection:()=>{const u=new EventTarget();u.status='NoAuthorizedDevice';u.initialize=async()=>{};u.connect=async()=>{u.status='Connected'};u.flash=async f=>{window.envoye=await f('V2');await new Promise(r=>setTimeout(r,300))};window.carte=t=>{const e=new Event('serialdata');e.data=t;u.dispatchEvent(e)};u.serialWrite=async t=>{window.recus.push(t)};return u}};'''
SCENE = [(2000, 4000, 1), (5000, 5300, 2), (8000, 10000, 2), (13000, 14000, 7)]   # oiseau, chat trop bref, chat, personne
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream']); pg = b.new_page(viewport={'width': 1440, 'height': 1000}); err = []; ext = []
    pg.on('response', lambda r: err.append(str(r.status) + ' ' + r.url) if r.status >= 400 else None); pg.on('pageerror', lambda e: err.append(str(e))); pg.on('console', lambda m: err.append(m.text) if m.type == 'error' else None); pg.on('dialog', lambda d: d.accept())
    def route(r):
        if '127.0.0.1' in r.request.url or r.request.url.startswith(('blob:', 'data:')): return r.continue_()
        ext.append(r.request.url[:60]); r.fulfill(body='')
    pg.route('**/*', route); pg.add_init_script(FAUX); U = f'http://127.0.0.1:{srv.server_port}/'; pg.goto(U); pg.click('text=ROBOTIQUE ET PROJETS'); pg.screenshot(path='st-section.png'); pg.click('.tuto-list a:has-text("Mode complet")'); pg.wait_for_timeout(1200)
    code = lambda: pg.evaluate("STATION_TEST.generer()"); avis = lambda: pg.evaluate("[...document.querySelectorAll('#avis li')].map(e=>e.textContent)")
    pg.screenshot(path='st-depart.png'); print('départ :', code()[-120:], avis())
    print('rubriques :', pg.evaluate("[...document.querySelectorAll('.blocklyToolboxCategoryLabel,.blocklyTreeLabel')].map(e=>e.textContent)"))
    pg.click('#exemple'); pg.wait_for_timeout(500); c = code(); print('STATION webcam :', executer(c, SCENE, [(11000, 'a')]), avis())
    pg.click('text=Carte 2 : le panneau'); pg.wait_for_timeout(300); print('webcam masquée sur la carte 2 :', pg.locator('#webcam:visible').count() == 0); pg.click('#exemple'); pg.wait_for_timeout(400); print('PANNEAU :', executer(code(), [], [(1000, 'radio', 'autre'), (2000, 'radio', 'animal')])[:260], avis()); pg.screenshot(path='st-panneau.png')
    pg.click('text=Carte 1 : la station'); pg.wait_for_timeout(300); print('programme 1 retrouvé :', code() == c)
    pg.reload(); pg.wait_for_timeout(1200); print('après rechargement :', code() == c)
    # HuskyLens et capteurs sur BitMaker
    husky = lambda extra='': pg.evaluate("""x=>{const {poser,prog,B,M,S,V,N,at}=STATION_TEST;poser(prog([at(B('vb_setup',null,{DO:S(M('camera',{S:'husky'}))}),0,0),at(M('ev_animal',{A:'x'},{DO:S(M('journal_a',null,{V:V(M('tempair',{P:'0'}))}),M('journal_t',{TXT:'niveau; é'},{V:V(M('distance',{P:x||'1'}))}))}),0,200),at(B('vb_loop',null,{DO:S({type:'controls_if',inputs:{IF0:V(M('presence',{P:'15'})),DO0:S(M('icone',{ICONE:'YES'}))}},B('vb_delay',{MS:1,UNIT:'s'}))}),0,500)]))}""", extra)
    husky(); print('HuskyLens sans prise I2C :', avis()); pg.select_option('#carte', 'microbit'); husky(); print('HUSKYLENS + capteurs :', executer(code(), SCENE)[:330], avis()); pg.screenshot(path='st-capteurs.png')
    pg.select_option('#carte', 'mbreka'); husky('0'); print('REKA, deux capteurs sur P0 :', executer(code(), SCENE)[:60], avis())
    pg.locator('.blocklyToolboxCategory', has_text='Capteurs').click(); pg.wait_for_timeout(300); pg.screenshot(path='st-rubrique.png'); pg.keyboard.press('Escape')
    # page : photo, envoi, journal
    pg.select_option('#carte', 'mbseule'); pg.click('#exemple'); pg.set_input_files('#wcPhoto', str(oiseau)); pg.wait_for_function("document.querySelector('#nom').textContent==='Oiseau'", timeout=60000)
    pg.evaluate("Object.defineProperty(navigator,'usb',{value:{},configurable:true})"); pg.click('#televerser'); pg.wait_for_timeout(2500); print(pg.inner_text('#etat'), '|', pg.inner_text('#lien'), '|', pg.evaluate('[...new Set(recus)]'))
    pg.evaluate("()=>{carte('JOURNAL;ois');carte('eau;21\\r\\nJOURNAL;chat;19.5\\nbruit\\nJOURNAL;oiseau;22\\n')}"); print('journal :', pg.inner_text('#bilan').replace('\n', ' '), '|', pg.inner_text('#lignes').replace('\n', ' / '))
    pg.screenshot(path='st-page.png', full_page=True)
    with pg.expect_download() as d: pg.click('#csv')
    print(pathlib.Path(d.value.path()).read_text(encoding='utf-8-sig'))
    with pg.expect_download() as d: pg.click('#enregistrer')
    f = pathlib.Path('projet.station'); f.write_bytes(pathlib.Path(d.value.path()).read_bytes()); c = code(); pg.click('#vierge'); pg.wait_for_timeout(300); x = code() != c; pg.set_input_files('#ouvrir', str(f)); pg.wait_for_timeout(500); print('enregistré puis rouvert :', x, code() == c)
    f.write_text('{}'); pg.set_input_files('#ouvrir', str(f)); pg.wait_for_timeout(300); print('mauvais fichier :', pg.inner_text('#etat'), code() == c)
    pg.click('#wcGo'); pg.wait_for_timeout(1500); print('webcam :', pg.inner_text('#wcGo'), '|', pg.inner_text('#wcErr')); pg.click('#wcGo'); print(pg.evaluate('recus[recus.length-1]').strip())
    pg.set_viewport_size({'width': 390, 'height': 800}); pg.wait_for_timeout(300); pg.screenshot(path='st-tel.png', full_page=True); print('déborde en largeur :', pg.evaluate('document.documentElement.scrollWidth>innerWidth'))
    print('extérieur :', sorted(set(ext))); print('erreurs :', err); b.close()
