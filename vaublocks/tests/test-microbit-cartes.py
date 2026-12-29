# cartes REKA:BIT et SUMO:BIT : vrai Blockly, programme exécuté dans MicroPython (WebAssembly) avec tests/microbit-simule.py
# python3 vaublocks/tests/test-microbit-cartes.py <site> <paquet blockly 12.3.1> <paquet @micropython/micropython-webassembly-pyscript>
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
    def prog(loop, setup=None, carte=None):
        st = {"blocks": {"languageVersion": 0, "blocks": [dict(B("vb_setup", None, {"DO": setup} if setup else None), x=0, y=0), dict(B("vb_loop", None, {"DO": loop} if loop else None), x=0, y=300)]}}
        pg.evaluate("s=>VB_TEST.loadWs(s)", st); pg.wait_for_timeout(150); return pg.evaluate("document.querySelector('#code').textContent")
    def essai(nom, c, montre=False):
        if montre: print(c)
        print(nom, ':', executer(c), '| avertissements :', [l for l in c.split('\n') if 'ATTENTION' in l])
    stop = B("vb_stop"); err_att = lambda c: [l for l in c.split('\n') if 'ATTENTION' in l]
    rub = lambda: pg.evaluate("[...document.querySelectorAll('.blocklyToolboxCategoryLabel,.blocklyTreeLabel')].map(e=>e.textContent)")
    si = lambda c, x: B("controls_if", None, {"IF0": V(c), "DO0": S(MB('nombre', None, {"V": N(x)}))})
    ecrire = lambda k, x: B("vb_serial", {"TXT": k}, {"V": V(x)})
    mvt = lambda: S(MB('av', None, {"V": N(50)}), MB('ar', None, {"V": N(100)}), MB('tg', {"MODE": "P"}, {"V": N(40)}), MB('tg', {"MODE": "A"}, {"V": N(40)}), MB('td', {"MODE": "P"}, {"V": N(40)}), MB('td', {"MODE": "A"}, {"V": N(200)}), MB('mot', {"M": "g", "S": "-1"}, {"V": V(MB('lum'))}), MB('mot', {"M": "x", "S": "1"}, {"V": N(10)}), MB('motstop', {"M": "d"}), MB('stop'), stop)
    choisir('mbreka'); print('REKA:BIT, rubriques :', rub(), '| connecteurs :', pg.evaluate("Object.keys(VB_TEST.conn()).join(' ')"))
    essai('REKA:BIT, déplacements', prog(mvt()), True)
    essai('REKA:BIT, servomoteurs (0°, 90°, 180° : 50, 150, 250), DEL, tension 4,8 V', prog(S(MB('servo', {"N": "1"}, {"V": N(0)}), MB('servo', {"N": "4"}, {"V": N(90)}), MB('servo', {"N": "2"}, {"V": N(180)}), MB('servooff', {"N": "1"}), MB('rvb2', {"N": "x", "C": "0, 60, 0"}), MB('rvb2', {"N": "1", "C": "60, 0, 0"}), ecrire('V', MB('tension')), stop)))
    print('REKA:BIT, capteurs sumo :', err_att(prog(S(si(MB('adv', {"P": "14"}), 1), stop))))
    pg.evaluate("()=>{const A=VB_TEST.addInst;A('light','P0');A('pot','P1');A('button','P13');A('led','P15');A('temp','P2');VB_TEST.refreshAll();}")
    pg.evaluate("()=>{const s=document.querySelector('#wiring svg');s.dataset.w=s.getAttribute('width');}"); print('REKA:BIT, 5 modules : croisements', pg.get_attribute('#wiring svg', 'data-crossings'), '| ports', pg.evaluate("VB_TEST.insts().map(i=>i.type+' '+i.port).join(', ')"))
    u = pg.evaluate("VB_TEST.insts().map(i=>i.uid)"); essai('REKA:BIT, module + moteur', prog(S(B("controls_if", None, {"IF0": V(B("vb_button_pressed", {"INST": u[2]})), "DO0": S(MB('av', None, {"V": N(30)}))}), B("vb_led_on", {"INST": u[3]}), stop)))
    pg.locator('#wiring').screenshot(path='mb-reka.png'); pg.evaluate("document.querySelector('#wsPanel').scrollIntoView()"); pg.locator('.blocklyToolboxCategory').nth(6).click(); pg.wait_for_timeout(300); pg.locator('#wsPanel').screenshot(path='mb-moteurs.png'); pg.keyboard.press('Escape')
    pg.evaluate("()=>{VB_TEST.insts().length=0;const A=VB_TEST.addInst;A('line','P0');A('line','P1');A('line','P13');VB_TEST.refreshAll();}"); u = pg.evaluate("VB_TEST.insts().map(i=>i.uid)"); print('REKA:BIT, 3 suiveurs :', pg.evaluate("VB_TEST.insts().map(i=>i.port).join(' ')"), '| croisements', pg.get_attribute('#wiring svg', 'data-crossings')); pg.locator('#wiring svg').screenshot(path='mb-reka-ligne.png')
    c = prog(S(*[ecrire(p, B('vb_line_black', {"INST": u[k]})) for k, p in enumerate(('P0', 'P1', 'P13'))], stop)); print('REKA:BIT, suiveurs :', [l for l in c.split('\n') if 'read_digital' in l], err_att(c)); essai('REKA:BIT, suiveurs de ligne', c)
    essai('carte vide REKA:BIT', pg.evaluate("VBMicrobit.vide('mbreka')")); essai('carte vide SUMO:BIT', pg.evaluate("VBMicrobit.vide('mbsumo')")); essai('carte vide BitMaker', pg.evaluate("VBMicrobit.vide('microbit')"))
    c = prog(S(MB('mot', {"M": "g", "S": "1"}, {"V": N(50)}), MB('servo', {"N": "3"}, {"V": N(90)}), stop)); choisir('mbsumo'); pg.wait_for_timeout(300)
    print('menu moteur après changement de carte :', pg.evaluate("[...document.querySelectorAll('#blocklyDiv g.blocklyBlockCanvas text')].map(e=>e.textContent).filter(t=>/gauche|S3|3/.test(t))"))
    print('SUMO:BIT, modules à rebrancher :', pg.evaluate("VB_TEST.insts().filter(i=>i.port).length"), 'branché |', err_att(pg.evaluate("document.querySelector('#code').textContent")))
    pg.evaluate("()=>{VB_TEST.insts().length=0;VB_TEST.refreshAll();}"); print('SUMO:BIT, rubriques :', rub()); pg.locator('#wiring').screenshot(path='mb-sumo.png')
    essai('SUMO:BIT, déplacements', prog(mvt()), True)
    essai('SUMO:BIT, capteurs (faux capteurs : rien en vue, bord à 500)', prog(S(*[ecrire(p, MB('adv', {"P": p})) for p in ('16', '15', '14', '13', '12', '0')], ecrire('blanc', MB('blanc', {"C": "x"})), ecrire('bord', MB('bord', {"C": "1"})), ecrire('mode', MB('mode')), ecrire('gauche', MB('courant', {"M": "g"})), ecrire('droit', MB('courant', {"M": "d"})), ecrire('V', MB('tension')), MB('servo', {"N": "2"}, {"V": N(120)}), MB('rvb2', {"N": "1", "C": "0, 0, 60"}), stop), S(MB('regler'))), True)
    print('SUMO:BIT, menus « ajouter » (modules possibles) :', pg.evaluate("[...document.querySelectorAll('button')].map(b=>b.textContent).filter(t=>/ajouter…/.test(t))"), '| connecteurs', pg.evaluate("Object.keys(VB_TEST.conn()).join(' ')"))
    pg.evaluate("()=>{const A=VB_TEST.addInst;A('reflect','P1');A('reflect','P0');A('sharp','P2');VB_TEST.refreshAll();}"); u = pg.evaluate("VB_TEST.insts().map(i=>i.uid)"); print('3 capteurs : croisements', pg.get_attribute('#wiring svg', 'data-crossings'), '| rubriques', rub())
    c = prog(S(ecrire('brut', B('vb_reflect_read', {"INST": u[0]})), ecrire('noir', B('vb_reflect_black', {"INST": u[1]})), ecrire('cm', B('vb_sharp_cm', {"INST": u[2]})), ecrire('sharp brut', B('vb_sharp_raw', {"INST": u[2]})), stop)); print(c)
    for v in (60, 93, 186, 233, 372, 527): print('Sharp', v, ':', [l for l in executer('import microbit\nmicrobit.pin2.read_analog = lambda: %d\n' % v + c).split('\n') if 'cm' in l], 'attendu', max(4, min(30, int(12.08 * (v * 3.3 / 1023 / .6) ** -1.058))) if v * 3.3 / 1023 / .6 >= .35 else 30)
    c = prog(S(MB('leds', {"GRILLE": "1100000000000000000000001"}), stop)); print('image (attendue telle quelle) :', executer(c).split('\n')[0]); c = prog(S(MB('allume', None, {"X": N(0), "Y": N(0)}), si(MB('point', None, {"X": N(0), "Y": N(0)}), 1), stop)); print('un point (attendu en haut à gauche) :', executer(c).split('\n')[1])
    pg.evaluate("()=>{VB_TEST.insts().length=0;const A=VB_TEST.addInst;A('line','P16');A('line','P12');A('reflect','P14');A('reflect','P1');A('sharp','P2');VB_TEST.refreshAll();}"); u = pg.evaluate("VB_TEST.insts().map(i=>i.uid)"); print('Grove sur SUMO:BIT : croisements', pg.get_attribute('#wiring svg', 'data-crossings')); pg.locator('#wiring').screenshot(path='mb-sumo-grove.png')
    essai('suiveur Grove, reflect numérique', prog(S(ecrire('grove', B('vb_line_black', {"INST": u[0]})), ecrire('reflect P14', B('vb_reflect_black', {"INST": u[2]})), ecrire('valeur P14', B('vb_reflect_read', {"INST": u[2]})), ecrire('valeur P1', B('vb_reflect_read', {"INST": u[3]})), si(MB('adv', {"P": "16"}), 1), stop)), True)
    print('ports proposés :', pg.evaluate("[...document.querySelectorAll('#portTable select')].map(s=>[...s.options].map(o=>o.textContent.trim()+(o.disabled?' (non)':'')).join(', '))"))
    essai('texte', prog(S(MB('texte', {"TXT": "ab c"}), MB('icone', {"ICONE": "HEART"}), stop)), True); pg.evaluate("()=>{VB_TEST.insts().length=0;VB_TEST.refreshAll();}")
    print('SUMO:BIT sans réglage du noir :', err_att(prog(S(si(MB('blanc', {"C": "0"}), 1), stop)))); print('SUMO:BIT, servo 3 et relâcher :', err_att(prog(S(MB('servo', {"N": "2"}, {"V": N(5)}), MB('servooff', {"N": "1"}), stop))))
    c = prog(S(MB('av', None, {"V": N(50)}), stop)); print('carte allumée après 1 s :', executer(c.replace('from microbit import *', 'from microbit import *\nimport sys\n', 1).replace('# attend que', 'i2c.__class__.scan = lambda s: [9] if running_time() >= 1000 else []\n# attend que', 1))[:300])
    pg.evaluate("document.querySelector('#wsPanel').scrollIntoView()")
    for n, nom in ((6, 'moteurs2'), (7, 'sumo-blocs')): pg.locator('.blocklyToolboxCategory').nth(n).click(); pg.wait_for_timeout(300); pg.locator('#wsPanel').screenshot(path=f'mb-{nom}.png')
    pg.keyboard.press('Escape'); pg.evaluate("scrollTo(0,0)"); pg.click('#mbCarte'); pg.wait_for_timeout(200); pg.screenshot(path='mb-menu.png', clip=dict(x=0, y=100, width=1100, height=420)); pg.keyboard.press('Escape')
    pg.wait_for_timeout(1500); pg.reload(); pg.wait_for_timeout(1000); print('après rechargement :', pg.evaluate("VB_TEST.board()"))
    print('erreurs JS :', [e for e in err if 'already registered' not in e]); b.close()
