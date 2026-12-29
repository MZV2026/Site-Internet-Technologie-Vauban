# Mode « Missions » : une solution d'enfant par mission, programmes exécutés dans MicroPython (WebAssembly) avec webcam, HuskyLens et capteurs simulés ; page essayée avec une image et une fausse liaison USB
# python3 robotique-projets/station-animaux/tests/test-missions.py <site> <paquet @micropython/micropython-webassembly-pyscript> <image d'oiseau.jpg>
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
    src = sim + '\nAPPUIS = %r\nSCENE = %r\ng = {}\ntry:\n    exec(%s, g)\nexcept Fin: pass\nprint(repr(J))\n' % (list(appuis), scene, json.dumps(code.replace('while True:\n    pass', 'while True:\n    sleep(10)')))
    js = "import('%s/micropython.mjs').then(async m=>{const p=await m.loadMicroPython({stdout:x=>console.log(x),heapsize:4000000});p.runPython(require('fs').readFileSync(0,'utf8'));}).catch(e=>{console.log('ERREUR',e.message);process.exit(1)})" % mp
    r = subprocess.run(['node', '-e', js], input=src, capture_output=True, text=True, timeout=60); return (r.stdout + r.stderr).strip()
FAUX = '''window.recus=[];window.VBMicrobitLib={DeviceSelectionMode:{},MicropythonFsHex:class{constructor(){}write(n,c){this.c=c}getIntelHex(){return this.c}},createUSBConnection:()=>{const u=new EventTarget();u.status='NoAuthorizedDevice';u.initialize=async()=>{};u.connect=async()=>{u.status='Connected'};u.flash=async f=>{window.envoye=await f('V2');await new Promise(r=>setTimeout(r,300))};window.carte=t=>{const e=new Event('serialdata');e.data=t;u.dispatchEvent(e)};u.serialWrite=async t=>{window.recus.push(t)};return u}};'''
SCENE = [(2000, 4000, 1), (8000, 10000, 2), (13000, 14000, 7)]   # oiseau, chat, personne
SOL = """({B,M,S,V,N,at,prog})=>{const ic=x=>M('icone',{ICONE:x}),setup={...B('vb_setup',null,{DO:S(ic('HAPPY'))}),deletable:false},l=[at(setup,40,40)],a=(b,y)=>l.push(at(b,40,y)),P=()=>prog(JSON.parse(JSON.stringify(l))),r=[P()];
 a(M('ev_bouton',{B:'a'},{DO:S(ic('HEART'))}),200);a(M('ev_bouton',{B:'b'},{DO:S(ic('SAD'),M('air',{M:'POWER_UP'}))}),340);r.push(P());
 a(M('ev_animal',{A:'x'},{DO:S(ic('SURPRISED'))}),520);r.push(P());l.pop();
 a(M('ev_animal',{A:'1'},{DO:S(ic('YES'))}),520);a(M('ev_animal',{A:'2'},{DO:S(ic('NO'))}),660);r.push(P());
 a(M('ev_animal',{A:'x'},{DO:S(M('ajoute'))}),800);a(M('ev_logo',null,{DO:S(M('visites'))}),940);r.push(P());
 l[l.length-2].inputs.DO=S(M('ajoute'),M('previent'));r.push(P());return r;}"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream']); pg = b.new_page(viewport={'width': 1366, 'height': 768}); err = []
    pg.on('response', lambda r: err.append(str(r.status) + ' ' + r.url) if r.status >= 400 else None); pg.on('pageerror', lambda e: err.append(str(e))); pg.on('console', lambda m: err.append(m.text) if m.type == 'error' else None); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('blob:', 'data:')) else r.fulfill(body='')); pg.add_init_script(FAUX)
    pg.goto(f'http://127.0.0.1:{srv.server_port}/robotique-projets/'); pg.screenshot(path='mi-section.png'); pg.click('text=Commencer les missions'); pg.wait_for_timeout(1000); pg.evaluate("Object.defineProperty(navigator,'usb',{value:{},configurable:true})")
    T = 'MISSIONS_TEST'; buts = lambda: ''.join('X' if x['ok'] else '.' for x in pg.evaluate(T + '.etatButs()')); sol = pg.evaluate(f'()=>({SOL})({T})'); code = lambda: pg.evaluate(T + '.generer()')
    poser = lambda s: (pg.evaluate("s=>Blockly.serialization.workspaces.load(s,MISSIONS_TEST.ws)", s), pg.wait_for_timeout(300))
    pg.evaluate("()=>{const s=document.querySelector('#equipe');s.value='12';s.dispatchEvent(new Event('change'))}")
    for i in range(6):
        pg.wait_for_timeout(300); d = buts(); types = pg.evaluate(T + ".ws.getFlyout().getWorkspace().getTopBlocks(true).map(b=>b.type.replace('vb_mb_',''))"); pg.screenshot(path=f'mi-{i+1}.png'); poser(sol[i]); m = buts(); avis = pg.evaluate("[...document.querySelectorAll('#avis li')].map(e=>e.textContent)")
        r = executer(code(), SCENE, [(1000, 'a'), (1500, 'b'), (12000, 'logo')]); pg.click('#televerser'); pg.wait_for_timeout(1200)
        if i == 2: pg.set_input_files('#wcPhoto', str(oiseau)); pg.wait_for_function("document.querySelector('#nom').textContent==='Oiseau'", timeout=60000); pg.wait_for_timeout(500)
        print(f'M{i+1}', d, m, buts(), pg.locator('#bravo:visible').count(), types, avis); print('   ', r[:620])
        if i < 5:
            for _ in range(3): pg.click('#indice') if pg.is_enabled('#indice') else None
            pg.wait_for_timeout(300); pg.screenshot(path=f'mi-{i+1}b.png', full_page=True); pg.click('#suite')
    pg.click('text=Carte 2 : le panneau'); pg.wait_for_timeout(300); print('étape carte 2 :', pg.inner_text('#etat'))
    poser(pg.evaluate("()=>{const {prog,B,M,S,N,at}=MISSIONS_TEST;return prog([at({...B('vb_setup',null,{DO:S(M('icone',{ICONE:'HAPPY'}))}),deletable:false},40,40),at(M('ev_alerte',null,{DO:S(M('icone',{ICONE:'NO'}))}),40,200)])}")); print('PANNEAU', buts(), executer(code(), [], [(2000, 'radio', 'animal')])[:300]); pg.click('#televerser'); pg.wait_for_timeout(700); print(buts()); pg.screenshot(path='mi-6b.png')
    # mission 7 : ruban de DEL sur la carte 2
    m7 = lambda: (pg.click('#pas li:nth-child(7) button'), pg.wait_for_timeout(300)); r7 = "()=>{const {prog,B,M,S,N,V,at}=MISSIONS_TEST;return prog([at({...B('vb_setup',null,{DO:S(M('icone',{ICONE:'HAPPY'}))}),deletable:false},40,40),at(M('ev_alerte',null,{DO:S(M('ruban_cligne',{C:'255, 80, 0'},{V:N(2)}))}),40,200)])}"
    m7(); print('M7 carte seule :', buts(), pg.inner_text('#numero')); pg.evaluate("document.querySelector('details').open=true"); pg.select_option('#carte', 'microbit'); pg.wait_for_timeout(300); garde = pg.evaluate("MISSIONS_TEST.etat().panneau"); poser(pg.evaluate(r7))
    print('M7 BitMaker :', buts(), pg.inner_text('#numero'), pg.inner_text('#etat')); print('   ', executer(code(), [], [(1000, 'radio', 'ANIMAL')])[:400], pg.evaluate("[...document.querySelectorAll('#avis li')].map(e=>e.textContent)")); pg.click('#televerser'); pg.wait_for_timeout(1200); print('M7 réussie :', buts(), pg.locator('#bravo:visible').count())
    for _ in range(3): pg.click('#indice') if pg.is_enabled('#indice') else None
    pg.evaluate("()=>{document.querySelector('details').open=false;scrollTo(0,0)}"); pg.wait_for_timeout(300); pg.screenshot(path='mi-7.png', full_page=True); pg.evaluate("document.querySelector('details').open=true"); pg.select_option('#prise', '2'); pg.select_option('#lum', '40'); pg.wait_for_timeout(200); print('prise P2, lumière forte :', [l for l in code().split('\n') if 'NeoPixel(' in l or l.startswith('ruban_lum')], pg.inner_text('#numero')); pg.screenshot(path='mi-reglages7.png', full_page=True)
    pg.select_option('#prise', '1'); pg.select_option('#lum', '8'); poser(garde); pg.select_option('#carte', 'mbseule'); pg.click('#pas li:nth-child(6) button'); pg.wait_for_timeout(300); pg.click('text=Carte 2 : le panneau'); pg.wait_for_timeout(300)
    c = code(); pg.click('text=Carte 1 : la station'); pg.wait_for_timeout(200); c1 = code(); e = pg.evaluate("localStorage.getItem('station-missions')"); pg.reload(); pg.wait_for_timeout(900); print('rechargé :', code() == c1, buts(), pg.locator('#pas .fait').count())
    pg.evaluate("document.querySelector('details').open=true")
    with pg.expect_download() as d: pg.click('#enregistrer')
    f = pathlib.Path('equipe.missions'); f.write_bytes(pathlib.Path(d.value.path()).read_bytes()); pg.click('#zero'); pg.wait_for_timeout(400); print('remis à zéro :', buts(), pg.locator('#pas .fait').count(), pg.inner_text('#titre')); pg.set_input_files('#ouvrir', str(f)); pg.wait_for_timeout(500); print('rouvert :', code() == c1, pg.locator('#pas .fait').count(), pg.input_value('#equipe'))
    # deux ordinateurs : chaque poste ne voit que sa carte, et la mission peut être réussie de chaque côté
    c1b, c2b = c1, c
    for poste, prog_ in (('station', c1b), ('panneau', c2b)):
        pg.evaluate("()=>{const s=JSON.parse(localStorage.getItem('station-missions'));s.envois={};s.faites=[0,1,2,3,4];localStorage.setItem('station-missions',JSON.stringify(s))}"); pg.reload(); pg.wait_for_timeout(800); pg.evaluate("()=>{Object.defineProperty(navigator,'usb',{value:{},configurable:true});document.querySelector('details').open=true}")
        pg.select_option('#poste', poste); pg.wait_for_timeout(300); a = buts(); pg.click('#televerser'); pg.wait_for_timeout(1200)
        print('POSTE', poste, a, buts(), 'réussie :', pg.locator('#bravo:visible').count(), 'onglets :', pg.locator('#onglets:visible').count(), 'webcam :', pg.locator('#webcam:visible').count(), 'bon programme :', code() == prog_, '|', pg.inner_text('#numero'))
        for _ in range(2): pg.click('#indice')
        pg.evaluate("()=>{document.querySelector('details').open=false;scrollTo(0,0)}"); pg.wait_for_timeout(300); pg.screenshot(path=f'mi-poste-{poste}.png', full_page=True)
    pg.evaluate("document.querySelector('details').open=true"); pg.screenshot(path='mi-reglages.png', full_page=True); pg.click('#pas li:nth-child(3) button'); pg.wait_for_timeout(300); print('mission 3 sur le poste 2 :', buts(), pg.locator('#webcam:visible').count(), pg.locator('#numero:visible').count()); pg.click('#pas li:nth-child(6) button'); pg.select_option('#poste', 'deux'); pg.wait_for_timeout(300); print('retour à deux cartes :', len(buts()), pg.locator('#onglets:visible').count(), code() == c1)
    pg.select_option('#source', 'husky'); pg.select_option('#carte', 'microbit'); pg.wait_for_timeout(200); print('HuskyLens :', executer(code(), SCENE, [(12000, 'logo')])[-330:], pg.locator('#webcam:visible').count(), pg.evaluate("[...document.querySelectorAll('#avis li')].map(e=>e.textContent)"))
    pg.set_viewport_size({'width': 390, 'height': 800}); pg.wait_for_timeout(300); print('déborde :', pg.evaluate('document.documentElement.scrollWidth>innerWidth')); print('erreurs :', err); b.close()
