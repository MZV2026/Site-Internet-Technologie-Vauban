# blocs propres à la micro:bit : vrai Blockly, programme exécuté dans MicroPython (WebAssembly) avec tests/microbit-simule.py
# python3 vaublocks/tests/test-microbit-blocs.py <site> <paquet blockly 12.3.1> <paquet @micropython/micropython-webassembly-pyscript>
import sys, pathlib, json, subprocess, threading, http.server, functools, tempfile
from playwright.sync_api import sync_playwright
site, bl, mp = [pathlib.Path(a).resolve() for a in sys.argv[1:4]]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(site))); threading.Thread(target=srv.serve_forever, daemon=True).start()
sim = (pathlib.Path(__file__).with_name('microbit-simule.py')).read_text()
def executer(code, appuis=None):
    src = sim + '\nAPPUIS = %r' % (appuis,) + "\ng = {}\ntry:\n    exec(%s, g)\nexcept Fin: pass\nprint(repr(J)); print(repr([''.join('1' if v else '0' for v in l) for l in ECRAN]))\n" % json.dumps(code)
    js = "import('%s/micropython.mjs').then(async m=>{const p=await m.loadMicroPython({stdout:x=>console.log(x),heapsize:4000000});p.runPython(require('fs').readFileSync(0,'utf8'));}).catch(e=>{console.log('ERREUR',e.message);process.exit(1)})" % mp
    r = subprocess.run(['node', '-e', js], input=src, capture_output=True, text=True, timeout=60); return (r.stdout + r.stderr).strip()
N = lambda n: {"shadow": {"type": "math_number", "fields": {"NUM": n}}}
def B(t, f=None, i=None): return {k: v for k, v in dict(type=t, fields=f or {}, inputs=i or {}).items() if v}
def S(*bs):
    for a, b in zip(bs, bs[1:]): a["next"] = {"block": b}
    return {"block": bs[0]}
V = lambda b: {"block": b}
MB = lambda t, f=None, i=None: B('vb_mb_' + t, f, i)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); pg = b.new_page(viewport={'width': 1400, 'height': 1000}); err = []
    pg.on('pageerror', lambda e: err.append(str(e)))
    def route(r):
        u = r.request.url
        if '127.0.0.1' in u: return r.continue_()
        if 'unpkg.com/blockly' in u: return r.fulfill(body=(bl / u.split('12.3.1/')[1]).read_text(), content_type='text/javascript')
        r.fulfill(body='')
    pg.route('**/*', route); pg.goto(f'http://127.0.0.1:{srv.server_port}/vaublocks/index.html'); pg.wait_for_timeout(500)
    choisir = lambda c: (pg.click('#mbCarte'), pg.click(f'.uno-choix[data-board="{c}"]'))
    pg.click('#mbCarte'); pg.locator('.boardsel').screenshot(path='mb-menu0.png'); pg.screenshot(path='mb-menu.png', clip=dict(x=0, y=100, width=1100, height=300)); pg.keyboard.press('Escape')
    rub = lambda: pg.evaluate("[...document.querySelectorAll('.blocklyToolboxCategoryLabel,.blocklyTreeLabel')].map(e=>e.textContent)")
    print('rubriques Uno :', rub()); choisir('microbit'); print('rubriques BitMaker :', rub()); choisir('mbseule'); print('rubriques carte seule :', rub())
    print('connecteurs, carte affichée :', pg.evaluate("[Object.keys(VB_TEST.conn()).length,document.querySelector('.carte-nom').textContent,document.querySelector('#mbCarte .menu-court').textContent]"))
    def prog(loop, setup=None, carte=None):
        st = {"blocks": {"languageVersion": 0, "blocks": [dict(B("vb_setup", None, {"DO": setup} if setup else None), x=0, y=0), dict(B("vb_loop", None, {"DO": loop} if loop else None), x=0, y=300)]}}
        pg.evaluate("s=>VB_TEST.loadWs(s)", st); pg.wait_for_timeout(150); return pg.evaluate("document.querySelector('#code').textContent")
    def essai(nom, c, montre=False):
        if montre: print(c)
        print(nom, ':', executer(c), '| avertissements :', [l for l in c.split('\n') if 'ATTENTION' in l])
    stop = B("vb_stop"); vrai = lambda c: B("controls_if", None, {"IF0": V(c), "DO0": S(MB('nombre', None, {"V": N(1)}))})
    essai('Base', prog(S(MB('nombre', None, {"V": N(7)}), MB('nombre', None, {"V": N(123)}), MB('nombre', None, {"V": V(B("math_arithmetic", {"OP": "DIVIDE"}, {"A": N(10), "B": N(3)}))}), MB('leds', {"GRILLE": "0101011111111110111000100"}), MB('icone', {"ICONE": "HEART"}), MB('texte', {"TXT": "Ça « va » l’été"}), MB('fleche', {"FLECHE": "ARROW_E"}), MB('efface'), stop)), True)
    ent = [MB('bouton', {"B": x}) for x in ('a', 'b', 'ab')] + [MB('appui', {"B": x}) for x in ('a', 'b')] + [MB('logo'), MB('touche', {"P": "1"})] + [MB('geste', {"G": g}) for g in ('shake', 'up', 'face up', 'freefall')]
    essai('Entrée (vrai / faux ; attendu 1 sauf appui B, up, freefall)', prog(S(*[B("vb_serial", {"TXT": str(k)}, {"V": V(x)}) for k, x in enumerate(ent)], stop)))
    essai('Entrée (nombres)', prog(S(*[B("vb_serial", {"TXT": x[0]}, {"V": V(MB(*x))}) for x in [('temp',), ('lum',), ('bruit',), ('bouss',)] + [('acc', {"AXE": a}) for a in ('x', 'y', 'z', 'force')]], stop)))
    essai('Musique', prog(S(MB('note', {"NOTE": "440", "S": 0.25}), MB('freq', {"S": 1}, {"F": N(1000)}), MB('melodie', {"M": "ODE", "W": "1"}), MB('melodie', {"M": "NYAN", "W": "0"}), MB('son', {"M": "GIGGLE"}), MB('volume', None, {"V": N(50)}), MB('volume', None, {"V": V(MB('lum'))}), MB('silence'), stop)))
    essai('LED', prog(S(MB('allume', None, {"X": N(2), "Y": N(0)}), MB('allume', None, {"X": N(9), "Y": N(0)}), MB('inverse', None, {"X": N(2), "Y": N(0)}), MB('inverse', None, {"X": N(4), "Y": N(1)}), vrai(MB('point', None, {"X": N(4), "Y": N(1)})), MB('eteint', None, {"X": N(0), "Y": N(0)}), stop)))
    essai('LED, graphe 400/1000 (attendu 10 DEL, 2 lignes du bas)', prog(S(MB('graphe', None, {"V": N(400), "MAX": N(1000)}), stop)))
    essai('Radio', prog(S(B("controls_if", None, {"IF0": V(MB('recu')), "DO0": S(MB('nombre', None, {"V": V(MB('recunb'))}), B("controls_if", None, {"IF0": V(MB('recutxt', {"TXT": "salut"})), "DO0": S(MB('recumtr'))}))}), MB('envnb', None, {"V": N(5)}), MB('envtxt', {"TXT": 'dit "é"'}), B("vb_delay", {"MS": 1, "UNIT": "s"})), S(MB('groupe', {"N": 7}))), True)
    choisir('microbit'); essai('BitMaker', prog(S(MB('rvb', {"N": "x", "C": "0, 60, 0"}), MB('rvb', {"N": "2", "C": "60, 0, 0"}), stop)), True); essai('carte vide', pg.evaluate("VBMicrobit.vide('microbit')"))
    choisir('mbseule'); c = prog(S(MB('rvb', {"N": "x", "C": "0, 60, 0"}))); print('carte seule, DEL de couleur :', [l for l in c.split('\n') if 'ATTENTION' in l])
    pg.evaluate("VB_TEST.choisirCarte('uno')"); c = pg.evaluate("document.querySelector('#code').textContent"); print('même programme sur Uno :', [l for l in c.split('\n') if 'ATTENTION' in l or 'ignoré' in l]); choisir('mbseule')
    # événements
    def prog_ev(tetes, loop=None, setup=None):
        bl_ = [dict(b, x=400 * k, y=0) for k, b in enumerate(tetes)] + ([dict(B("vb_setup", None, {"DO": setup}), x=0, y=300)] if setup else []) + ([dict(B("vb_loop", None, {"DO": loop}), x=0, y=500)] if loop else [])
        pg.evaluate("s=>VB_TEST.loadWs(s)", {"blocks": {"languageVersion": 0, "blocks": bl_}, "variables": [{"name": "score", "id": "s"}]}); pg.wait_for_timeout(150); return pg.evaluate("document.querySelector('#code').textContent")
    EV = lambda t, *l, **f: B('vb_mb_ev_' + t, f, {"DO": S(*l)}); T = lambda x: MB('texte', {"TXT": x}); plus = lambda: B("math_change", {"VAR": {"id": "s"}}, {"DELTA": N(1)}); score = lambda: V(B("variables_get", {"VAR": {"id": "s"}}))
    c = prog_ev([EV('bouton', plus(), MB('nombre', None, {"V": score()}), B="a"), EV('bouton', T('B'), B="b"), EV('bouton', T('AB'), B="ab"), EV('logo', T('logo')), EV('geste', T('hop'), G="shake"), EV('radio', MB('recumtr'))], S(MB('icone', {"ICONE": "HEART"}), B("vb_delay", {"MS": 2, "UNIT": "s"})), S(B("variables_set", {"VAR": {"id": "s"}}, {"VALUE": N(10)})))
    print(c); print('événements (A à 0,5 s, B à 1 s, A+B à 1,5 s, logo 2,5 s, secousse 3 s, radio 3,5 et 3,6 s, A à 5 s) :', executer(c, [(500, 'a'), (1000, 'b'), (1500, 'a'), (1530, 'b'), (2500, 'logo'), (3000, 'shake'), (3500, 'radio', 'un'), (3600, 'radio', 'deux'), (5000, 'a')]), [l for l in c.split('\n') if 'ATTENTION' in l])
    c = prog_ev([EV('bouton', MB('envnb', None, {"V": N(1)}), B="a"), EV('radio', MB('nombre', None, {"V": V(MB('recunb'))}), B("vb_delay", {"MS": 1, "UNIT": "s"}), MB('efface'))]); print(c); print('radio, deux cartes (sans boucle) :', executer(c, [(500, 'a'), (1000, 'radio', '7')]), [l for l in c.split('\n') if 'ATTENTION' in l])
    for nom, x in (('musique', MB('note', {"NOTE": "440", "S": 0.2})), ('mélodie', MB('melodie', {"M": "ODE", "W": "1"})), ('graphe', MB('graphe', None, {"V": N(4), "MAX": N(10)})), ('température', B("vb_serial", {"TXT": "T"}, {"V": V(MB('temp'))})), ('chronomètre', B("vb_timer_reset")), ('texte radio', MB('envtxt', {"TXT": "ok"}))):
        c = prog_ev([EV('bouton', x, B="a")]); print('dans un événement,', nom, ':', executer(c, [(100, 'a')]).split('\n')[0])
    pg.locator('#wsPanel').screenshot(path='mb-evenements.png')
    # grille : dessiner à la souris, puis enregistrer et relire
    prog(S(MB('leds'), MB('icone', {"ICONE": "HAPPY"}), MB('texte'))); g = pg.locator('#blocklyDiv g.blocklyBlockCanvas rect[style*="cursor"]'); print('grille : cases', g.count())
    for k in (0, 6, 12, 18, 24): g.nth(k).click()
    b1, b2 = g.nth(20).bounding_box(), g.nth(22).bounding_box(); pg.mouse.move(b1['x'] + 5, b1['y'] + 5); pg.mouse.down(); pg.mouse.move(b2['x'] + 5, b2['y'] + 5, steps=12); pg.mouse.up(); g.nth(12).click(); pg.wait_for_timeout(200)
    print('dessin :', [l.strip() for l in pg.evaluate("document.querySelector('#code').textContent").split('\n') if 'Image("' in l], '(attendu 90000:09000:00000:00090:99909)')
    pg.wait_for_timeout(1500); pg.reload(); pg.wait_for_timeout(1000); print('après rechargement :', [l.strip() for l in pg.evaluate("document.querySelector('#code').textContent").split('\n') if 'Image("' in l], pg.evaluate("VB_TEST.board()"))
    pg.screenshot(path='mb-seule.png', full_page=True); pg.evaluate("document.querySelector('#wsPanel').scrollIntoView()")
    for n, nom in ((1, 'base'), (2, 'entree'), (3, 'musique')):
        pg.locator('.blocklyToolboxCategory').nth(n).click(); pg.wait_for_timeout(300); pg.locator('#wsPanel').screenshot(path=f'mb-{nom}.png')
    pg.keyboard.press('Escape'); pg.locator('#blocklyDiv g.blocklyBlockCanvas image').first.click(); pg.wait_for_timeout(500); pg.locator('#wsPanel').screenshot(path='mb-icones.png')
    pg.keyboard.press('Escape'); print('erreurs JS :', [e for e in err if 'already registered' not in e]); b.close()
