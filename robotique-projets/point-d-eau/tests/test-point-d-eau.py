# Point d'eau : une solution d'enfant par mission, programmes exécutés dans MicroPython (WebAssembly) avec un bac d'eau, une pompe et des capteurs simulés
# python3 robotique-projets/point-d-eau/tests/test-point-d-eau.py <site> <paquet @micropython/micropython-webassembly-pyscript> <dossier des captures>
import sys, pathlib, json, subprocess, threading, http.server, functools
from playwright.sync_api import sync_playwright
site, mp, sortie = [pathlib.Path(a).resolve() for a in sys.argv[1:4]]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(site))); threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = (site / 'robotique-projets/station-animaux/tests/microbit-simule.py').read_text().replace('T[0] > 6000', 'T[0] > FIN')
SIM = r'''
BAC = {'d': D0, 't': 0, 'pompe': 0}   # distance capteur-eau en cm ; la pompe fait monter l'eau de 1 cm par seconde
def couler():
    dt = (T[0] - BAC['t']) / 1000; BAC['t'] = T[0]
    BAC['d'] += FUITE * dt
    if BAC['pompe'] and RESERVE: BAC['d'] -= dt
class Bus(I2C):
    def write(s, a, b, repeat=False):
        couler()
        if len(b) == 2 and b[0] == 5 and a == 8: 
            if (b[1] > 0) != (BAC['pompe'] > 0): J.append((T[0], 'POMPE', b[1], round(BAC['d'], 1)))
            BAC['pompe'] = b[1]
m.i2c = Bus()
class Uart:
    def init(s, v): pass
    def any(s): return CAM[0][0] <= T[0] if CAM else False
    def read(s): return b'ID:%d\n' % CAM.pop(0)[1]
m.uart = Uart()
def horloge():
    T[0] += 1
    if T[0] > FIN: raise Fin
    return T[0]
m.running_time = horloge
class Pir(P):
    def read_digital(s): return 1 if any(a <= T[0] < b for a, b in PIR) else 0
m.pin15 = Pir(15)
class Therm(P):
    def read_analog(s):
        t = 22 if T[0] < 5000 or FROID else 31
        import math
        r = math.exp((1 / (t + 273.15) - 1 / 298.15) * 4275); return int(1023 / (r + 1))
m.pin1 = Therm(1)
def ECHO(): return m.pin14 if DEUX else m.pin13
class Broche(P):
    def write_digital(s, v): pass
m.pin13 = Broche(13)
m.pin14 = Broche(14)
def pouls(p, v, t): assert p is ECHO(); couler(); T[0] += 2; return -1 if CAPTEUR == 0 else int(BAC['d'] * 58)
ut = M(); ut.sleep_us = lambda n: None; ma = M(); ma.time_pulse_us = pouls; sys.modules['utime'] = ut; sys.modules['machine'] = ma
'''
def executer(code, fin=16000, d0=10, fuite=0, reserve=1, capteur=1, appuis=(), pir=(), cam=(), deux=1, froid=0):
    tete = 'DEUX=%d\nFROID=%d\n' % (deux, froid) + 'FIN,D0,FUITE,RESERVE,CAPTEUR,PIR,CAM=%r,%r,%r,%r,%r,%r,%r\n' % (fin, d0, fuite, reserve, capteur, list(pir), list(cam))
    src = tete + BASE + SIM + '\nAPPUIS = %r\ng = {}\ntry:\n    exec(%s, g)\nexcept Fin: pass\nprint(repr([x for x in J if x[1] != "pin"]))\nprint("eau", round(BAC["d"], 1), "pompe", BAC["pompe"])\n' % (list(appuis), json.dumps(code.replace('while True:\n    pass', 'while True:\n    sleep(10)')))
    js = "import('%s/micropython.mjs').then(async m=>{const p=await m.loadMicroPython({stdout:x=>console.log(x),heapsize:8000000});p.runPython(require('fs').readFileSync(0,'utf8'));}).catch(e=>{console.log('ERREUR',e.message);process.exit(1)})" % mp
    r = subprocess.run(['node', '-e', js], input=src, capture_output=True, text=True, timeout=120); return (r.stdout + r.stderr).strip()
FAUX = '''window.VBMicrobitLib={DeviceSelectionMode:{},MicropythonFsHex:class{constructor(){}write(n,c){this.c=c}getIntelHex(){return this.c}},createUSBConnection:()=>{const u=new EventTarget();u.status='NoAuthorizedDevice';u.initialize=async()=>{};u.connect=async()=>{u.status='Connected'};u.flash=async f=>{window.envoye=await f('V2')};u.serialWrite=async t=>{};return u}};'''
SOL = """({B,M,S,V,N,at,prog})=>{const ic=x=>M('icone',{ICONE:x}),l=[at({...B('vb_setup',null,{DO:S(ic('HAPPY'))}),deletable:false},40,40)],a=(b,y)=>l.push(at(b,40,y)),r=[],P=()=>r.push(prog(JSON.parse(JSON.stringify(l))));P();
 a(M('ev_bouton',{B:'a'},{DO:S(M('montre_eau'))}),200);P();
 a(M('ev_basse',{CM:12},{DO:S(ic('SAD'))}),340);const basse=l[2];P();
 a(M('ev_bouton',{B:'b'},{DO:S(M('pompe',{S:2}))}),480);P();
 basse.inputs.DO=S(ic('SAD'),M('pompe',{S:2}));P();
 a(M('ev_logo',null,{DO:S(M('montre_temp'))}),620);a(M('ev_chaud_basse',{C:28,CM:10},{DO:S(ic('ANGRY'),M('pompe',{S:2}))}),760);P();
 a(M('ev_visite',null,{DO:S(M('ajoute'))}),900);a(M('ev_bouton',{B:'ab'},{DO:S(M('visites'))}),1040);P();
 basse.inputs.DO=S(ic('SAD'),M('pompe',{S:2}),M('previent'));P();
 a(M('ev_animal',{A:'1'},{DO:S(ic('DUCK'))}),1180);a(M('ev_animal',{A:'2'},{DO:S(ic('GHOST'))}),1320);P();return r;}"""
ok = lambda nom, v, info='': (print(('OK   ' if v else 'RATÉ '), nom, '' if v else info), RATES.append(nom) if not v else None)
RATES = []
with sync_playwright() as p:
    import os
    exe = os.environ.get('CHROME'); b = p.chromium.launch(args=['--no-sandbox', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'], **({'executable_path': exe} if exe else {})); pg = b.new_page(viewport={'width': 1366, 'height': 768}); err = []
    pg.on('response', lambda r: err.append(str(r.status) + ' ' + r.url) if r.status >= 400 else None); pg.on('pageerror', lambda e: err.append(str(e))); pg.on('console', lambda m: err.append(m.text) if m.type == 'error' else None); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('blob:', 'data:')) else r.fulfill(body='')); pg.add_init_script(FAUX)
    pg.goto(f'http://127.0.0.1:{srv.server_port}/robotique-projets/'); pg.screenshot(path=str(sortie / 'accueil.png'), full_page=True); pg.click('a[href="point-d-eau/"]'); pg.wait_for_timeout(1000); pg.evaluate("Object.defineProperty(navigator,'usb',{value:{},configurable:true})")
    T = 'MISSIONS_TEST'; buts = lambda: ''.join('X' if x['ok'] else '.' for x in pg.evaluate(T + '.etatButs()')); sol = pg.evaluate(f'()=>({SOL})({T})'); code = lambda: pg.evaluate(T + '.generer()')
    poser = lambda s: (pg.evaluate("s=>Blockly.serialization.workspaces.load(s,MISSIONS_TEST.ws)", s), pg.wait_for_timeout(250)); codes = []; attendu = ['X.', 'X.', 'X.', 'X.', 'X.', 'XX.', 'XX.', 'X...', 'XX..']
    for i in range(9):
        pg.wait_for_timeout(250); pg.screenshot(path=str(sortie / f'pe-{i+1}.png')); d = buts(); poser(sol[i]); m = buts(); av = pg.evaluate("[...document.querySelectorAll('#avis li')].map(e=>e.textContent)"); codes.append(code()); pg.click('#televerser'); pg.wait_for_timeout(500)
        ok(f'mission {i+1} : cases {d} {m} {buts()}', m == attendu[i] and not av, av)
        for _ in range(3): pg.click('#indice') if pg.is_enabled('#indice') else None
        pg.wait_for_timeout(250); pg.screenshot(path=str(sortie / f'pe-{i+1}b.png'), full_page=True)
        if i == 8: pg.evaluate("()=>{MISSIONS_TEST.etat().vus[8]=true}"); poser(sol[8])
        if i == 7: pg.evaluate('MISSIONS_TEST.aller(8)')
        elif i < 7: pg.click('#suite')
    c = codes
    ok('HC-SR04P par défaut : Trig P13, Echo P14', 'distance_deux(pin13, pin14)' in c[1] and 'distance_cm' not in c[1], c[1])
    poser(sol[1]); pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)"); pg.select_option('#telemetre', 'grove'); pg.wait_for_timeout(200); grove = code(); pg.select_option('#telemetre', 'hcsr04p'); poser(sol[8])
    ok('réglage Grove : un seul fil', 'distance_cm(pin13)' in grove and 'pin14' not in grove, grove); r = executer(grove, d0=10, appuis=[(1000, 'a')], deux=0); ok('Grove : montre 10', "'10'" in r, r)
    r = executer(c[1], d0=10, appuis=[(1000, 'a')]); ok('bouton A : montre 10', "'10'" in r, r)
    r = executer(c[1], capteur=0, appuis=[(1000, 'a')]); ok('capteur débranché : ?', "'?'" in r, r)
    r = executer(c[2], fin=30000, d0=10, fuite=.5); ok('alerte quand l’eau descend, répétée', 1 < r.count("0000001010000000111010001") + r.count("'SAD'") <= 4, r)
    r = executer(c[2], d0=10); ok('pas d’alerte bac plein', 'SAD' not in r, r)
    r = executer(c[2], capteur=0); ok('pas d’alerte sans mesure', 'SAD' not in r, r)
    r = executer(c[3], d0=10, appuis=[(1000, 'b')]); ok('bouton B : 2 s de pompe', r.count('POMPE') == 2 and 'eau 8' in r and 'pompe 0' in r, r)
    r = executer(c[3], d0=4, appuis=[(1000, 'b')]); ok('bac plein : pompe refusée', 'POMPE' not in r and 'plein' in r, r)
    r = executer(c[3], capteur=0, appuis=[(1000, 'b')]); ok('capteur débranché : pompe refusée', 'POMPE' not in r and "'?'" in r, r)
    r = executer(c[4], fin=120000, d0=16, fuite=.02); n = float(r.split('eau ')[1].split()[0]); ok('remplissage automatique, eau à %s cm' % n, 9 < n < 13.5 and 'pompe 0' in r, r)
    r = executer(c[4], fin=600000, d0=16, reserve=0); ok('réserve vide : 30 s de pompe en tout, puis arrêt', r.count('POMPE') == 30 and 'reserve ?' in r and 'pompe 0' in r, (r.count('POMPE'), r[-400:]))
    r = executer(c[5], d0=10, appuis=[(1000, 'logo')]); ok('le logo montre 22', "'22'" in r, r)
    r = executer(c[5], fin=60000, d0=12, froid=1); ok('classe à 22, eau à 12 : pas de pompe', 'POMPE' not in r, r)
    r = executer(c[5], fin=60000, d0=12); n = float(r.split('eau ')[1].split()[0]); ok('31 degrés : remplissage plus tôt, eau à %s cm' % n, 'POMPE' in r and int(r.split('POMPE')[0].split('(')[-1].split(',')[0]) > 5000 and 8 < n <= 10.5 and 'pompe 0' in r, r)
    r = executer(c[5], fin=60000, d0=10); ok('31 degrés, assez d’eau : pas de pompe', 'POMPE' not in r, r)
    r = executer(c[5], fin=60000, d0=12, capteur=0); ok('31 degrés, capteur débranché : pas de pompe', 'POMPE' not in r, r)
    r = executer(c[5], fin=600000, d0=16, reserve=0); ok('31 degrés, réserve vide : arrêt après 30 s de pompe', r.count('POMPE') == 30 and 'reserve ?' in r and 'pompe 0' in r, r.count('POMPE'))
    r = executer(c[5].replace('chaud_et_basse(28, 10)', 'chaud_et_basse(28, 0)'), fin=200000, d0=12); n = float(r.split('eau ')[1].split()[0]); ok('mauvais nombre (0 cm) : la sécurité « plein » arrête à %s cm' % n, n > 3 and 'plein' in r, r[-300:])
    r = executer(c[6], fin=40000, d0=10, pir=[(2000, 4000), (6000, 7000), (20000, 21000)], appuis=[(30000, 'a'), (30000, 'b')]); ok('2 visites comptées (A+B)', "'2'" in r, r)
    r = executer(c[8], d0=10, cam=[(2000 + 300 * k, 1) for k in range(6)] + [(9000 + 300 * k, 2) for k in range(6)]); ok('oiseau puis chat', 'DUCK' in r and 'GHOST' in r, r)
    r = executer(c[7], d0=14, appuis=[]); ok('carte 1 prévient par radio, groupe 100+', "'animal'" in r and "'groupe', 1" in r, r)
    faux = json.loads(json.dumps(sol[5]))
    for x in faux['blocks']['blocks']:
        if x['type'] == 'vb_mb_ev_chaud_basse': x['fields']['CM'] = 12
    poser(faux); av = pg.inner_text('#avis'); ok('conseil si le nombre « chaud » n’est pas plus petit', 'plus petit que 12' in av, av)
    pg.evaluate("MISSIONS_TEST.aller(7)"); pg.wait_for_timeout(250); poser(sol[7]); pg.click('#onglets [data-role=panneau]'); pg.wait_for_timeout(250)
    poser(pg.evaluate("()=>{const {prog,B,M,S,at}=MISSIONS_TEST;return prog([at({...B('vb_setup',null,{DO:S(M('icone',{ICONE:'HAPPY'}))}),deletable:false},40,40),at(M('ev_alerte',null,{DO:S(M('icone',{ICONE:'NO'}))}),40,200)])}")); c2 = code(); r = executer(c2, appuis=[(2000, 'radio', 'animal')])
    ok('carte 2 réagit, sans code REKA:BIT', "'NO'" in r or '1000101010001000101010001' in r, r); ok('carte 2 : aucun ordre REKA', 'i2c' not in c2, c2[:300]); pg.click('#televerser'); pg.wait_for_timeout(400); ok('alerte à distance finie ' + buts(), buts() == 'XXXX')
    pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)"); pg.wait_for_timeout(200); pg.screenshot(path=str(sortie / 'reglages.png'), full_page=True)
    pg.select_option('#poste', 'panneau'); pg.wait_for_timeout(300); ok('ordinateur de la carte 2 seulement : ' + buts(), buts() == 'XX' and not pg.is_visible('#onglets'))
    pg.reload(); pg.wait_for_timeout(900); ok('travail gardé', pg.locator('#pas .fait').count() == 9 and pg.input_value('#poste') == 'panneau', pg.locator('#pas .fait').count())
    pg.evaluate("()=>{const k='point-d-eau-missions',d=JSON.parse(localStorage.getItem(k));delete d.ordre;d.mission=8;d.poste='deux';d.faites=[0,7];d.envois={'0station':true,'8panneau':true};d.vus={7:true};localStorage.setItem(k,JSON.stringify(d))}")
    pg.goto('about:blank'); pg.goto(f'http://127.0.0.1:{srv.server_port}/robotique-projets/point-d-eau/'); pg.wait_for_timeout(900)
    r = pg.evaluate("()=>{const e=MISSIONS_TEST.etat();return [e.mission,e.faites,e.envois,e.vus]}"); ok('ancien travail remis dans le nouvel ordre', r[0] == 7 and 8 in r[1] and '7panneau' in r[2] and '8' in r[3], r)
    pg.set_viewport_size({'width': 390, 'height': 800}); pg.wait_for_timeout(300); ok('téléphone : rien ne déborde', not pg.evaluate('document.documentElement.scrollWidth>innerWidth'))
    ok('aucune erreur dans la page', not err, err); b.close()
(sortie / 'mission5.py').write_text(c[4]); print('ratés :', RATES); sys.exit(bool(RATES))
