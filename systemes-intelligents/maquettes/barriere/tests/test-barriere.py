# Barrière de parking : une solution d'élève et des erreurs fréquentes par mission, dans la vraie page avec le vrai Blockly.
# python3 systemes-intelligents/maquettes/barriere/tests/test-barriere.py <site> <dossier du paquet npm blockly@12.3.1> <dossier des captures>
import sys, pathlib, threading, http.server, functools
from playwright.sync_api import sync_playwright
site, bl, out = [pathlib.Path(a).resolve() for a in sys.argv[1:4]]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(site))); threading.Thread(target=srv.serve_forever, daemon=True).start()
def rt(r):
    u = r.request.url
    if 'unpkg.com/blockly' in u: r.fulfill(body=(bl / u.split('12.3.1/')[1]).read_text(encoding='utf8'), content_type='text/javascript')
    elif '127.0.0.1' in u or u.startswith('blob:'): r.continue_()
    else: r.fulfill(body='')
S = lambda *l: [a.__setitem__('next', {'block': b}) for a, b in zip(l, l[1:])] and {'block': l[0]} or {'block': l[0]}
led = lambda i, on: {'type': 'vb_led', 'fields': {'INST': i, 'ETAT': '1' if on else '0'}}
R = lambda on: led('m3', on)
V = lambda on: led('m4', on)
att = lambda s: {'type': 'vb_delay', 'fields': {'MS': s, 'UNIT': 's'}}
ang = lambda a: {'type': 'vb_servo_angle', 'fields': {'INST': 'm2'}, 'inputs': {'ANGLE': {'shadow': {'type': 'math_number', 'fields': {'NUM': a}}}}}
bp = lambda: {'block': {'type': 'vb_button_pressed', 'fields': {'INST': 'm1'}}}
ir = lambda: {'block': {'type': 'vb_passage', 'fields': {'INST': 'm5'}}}
non = lambda x: {'block': {'type': 'logic_negate', 'inputs': {'BOOL': x}}}
jq = lambda c: {'type': 'vb_wait_until', 'inputs': {'COND': c}}
def si(c, do, sinon=None):
    b = {'type': 'controls_if', 'inputs': {'IF0': c, 'DO0': do}}
    if sinon: b['extraState'] = {'hasElse': True}; b['inputs']['ELSE'] = sinon
    return b
def P(loop=None, setup=None, var=None):
    l = []
    if setup: l.append({'type': 'vb_setup', 'x': 40, 'y': 30, 'inputs': {'DO': setup}})
    if loop: l.append({'type': 'vb_loop', 'x': 40, 'y': 300 if setup else 30, 'inputs': {'DO': loop}})
    d = {'blocks': {'languageVersion': 0, 'blocks': l}}
    if var: d['variables'] = [{'name': 'passage', 'id': 'pv'}]
    return d
entree = lambda: si(bp(), S(ang(90), jq(ir()), jq(non(ir())), att(1), ang(0)))
sortie = lambda: si(ir(), S(ang(90), jq(non(ir())), att(3), ang(0)))
parc = lambda a=1: P(S(si(bp(), S(att(a), ang(90), att(1), R(0), V(1), att(5), V(0), R(1), att(1), ang(0)))), S(R(1), V(0), ang(0)))
BON = {1: P(S(R(1), V(0), att(2), R(0), V(1), att(2))), 2: P(S(si(bp(), S(R(1), att(3)), S(R(0))))), 3: P(S(ang(0), att(2), ang(90), att(2))),
 4: P(S(si(bp(), S(ang(90), att(5)), S(ang(0))))), 5: parc(), 6: P(S({'type': 'variables_set', 'fields': {'VAR': {'id': 'pv'}}, 'inputs': {'VALUE': ir()}}), var=1),
 7: P(S(entree()), S(ang(0))), 8: P(S(entree(), sortie()), S(ang(0)))}
FAUX = {1: [P(S(R(1), V(0), att(2), R(0), V(1))), P(S(R(1), V(1), att(2), R(0), V(0), att(2)))], 2: [P(S(si(bp(), S(R(1), att(3))))), P(S(si(bp(), S(R(1)), S(R(0)))))], 3: [P(S(ang(0), ang(90))), P(S(ang(45), att(2), ang(90), att(2)))],
 4: [P(S(si(bp(), S(ang(90)), S(ang(0))))), P(S(ang(90), att(5), ang(0), att(5)))], 5: [parc(3), P(S(si(bp(), S(ang(90), att(5), ang(0)))))],
 6: [P(S(si(ir(), S(V(1)))))], 7: [P(S(si(bp(), S(ang(90), att(5), ang(0)))), S(ang(0))), P(S(si(bp(), S(ang(90), jq(ir()), ang(0)))), S(ang(0)))], 8: [P(S(entree()), S(ang(0))), P(S(entree(), si(ir(), S(ang(90), jq(non(ir())), ang(0)))), S(ang(0)))]}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); c = b.new_context(viewport={'width': 1500, 'height': 1000}); pg = c.new_page(); err = []
    pg.on('pageerror', lambda e: err.append(str(e))); pg.on('dialog', lambda d: d.accept()); pg.route('**/*', rt)
    pg.goto('http://127.0.0.1:%d/systemes-intelligents/maquettes/barriere/' % srv.server_port); pg.wait_for_function('document.getElementById("charge").hidden', timeout=30000)
    fr = pg.frame_locator('#vaublocks'); buts = lambda: [x == 'ok' for x in pg.eval_on_selector_all('#buts li', 'l=>l.map(x=>x.className)')]
    assert buts() == [False] * 4, buts()
    for m, d in zip(['m1', 'm2', 'm3', 'm4'], ['D2', 'D3', 'D6', 'D7']): fr.locator('#port_' + m).select_option(d)
    pg.wait_for_timeout(700); assert buts() == [True] * 4 and pg.is_visible('#bravo'); pg.screenshot(path=str(out / 'm1.png'))
    for i in range(1, 9):
        pg.click('#suite'); pg.wait_for_timeout(300); assert not all(buts()), (i + 1, 'réussie sans rien faire')
        if i == 6: fr.locator('#port_m5').select_option('D5'); pg.click('#voirProg')
        for f in FAUX[i]:
            pg.evaluate('b=>MISSIONS_TEST.charger(b)', f); assert not all(buts()), (i + 1, 'erreur acceptée', buts())
        pg.evaluate('b=>MISSIONS_TEST.charger(b)', BON[i]); pg.wait_for_timeout(500); assert all(buts()), (i + 1, buts()); pg.screenshot(path=str(out / ('m%d.png' % (i + 1))))
    # essai à l'écran : entrée au bouton puis sortie au capteur
    pg.click('#jouer'); pg.wait_for_timeout(400); pg.click('#entrer'); pg.wait_for_timeout(1500); assert 'fermée' in pg.inner_text('#lecture')
    z = pg.evaluate('MISSIONS_TEST.voiture().z'); assert z < .2, z
    pg.click('#bp'); pg.wait_for_timeout(1300); assert 'ouverte' in pg.inner_text('#lecture'); pg.locator('#essai').screenshot(path=str(out / 'entree.png'))
    pg.wait_for_function('!MISSIONS_TEST.voiture()', timeout=9000); pg.wait_for_timeout(1500); assert 'fermée' in pg.inner_text('#lecture'), pg.inner_text('#lecture')
    pg.click('#sortir'); pg.wait_for_timeout(2300); assert 'ouverte' in pg.inner_text('#lecture'); pg.locator('#essai').screenshot(path=str(out / 'sortie.png'))
    pg.wait_for_function('!MISSIONS_TEST.voiture()', timeout=9000); assert not pg.is_visible('#incident'); pg.wait_for_timeout(3000); assert 'fermée' in pg.inner_text('#lecture')
    # mission 6 avec une voiture arrivée trop tard : la barrière retombe
    pg.click('#pas button >> nth=4'); pg.click('#jouer'); pg.click('#bp'); pg.wait_for_timeout(4150); pg.click('#entrer'); pg.wait_for_timeout(2000); assert pg.is_visible('#incident')
    # le travail est retrouvé après actualisation ; celui de VAUBLOCKS n'est pas touché
    pg.reload(); pg.wait_for_function('document.getElementById("charge").hidden', timeout=30000); pg.wait_for_timeout(600); assert all(buts()) and pg.locator('#pas .fait').count() == 9
    assert pg.evaluate('localStorage.getItem("vb-auto-carte")') is None
    pg.click('#pas button >> nth=7'); [pg.click('#indice') for _ in range(3)]; assert pg.is_visible('#algo'); pg.screenshot(path=str(out / 'indices.png'), full_page=True)
    pg.eval_on_selector('.reglages', 'e=>e.open=true')
    for l, h in [(1500, 1000), (1366, 650), (1100, 700), (1920, 1080), (800, 900)]:
        pg.set_viewport_size({'width': l, 'height': h})
        for i in range(9):
            pg.click('#pas button >> nth=%d' % i)
            for v in ['cablage', 'programme'][:1 if i == 0 else 2]:
                pg.click('[data-vue=%s]' % v); pg.wait_for_timeout(120)
                for y in [0, 300, 99999]:
                    r = pg.evaluate("y=>{scrollTo(0,y);const b=s=>document.querySelector(s).getBoundingClientRect(),z=b('#zone'),p=b('.reglages'),c=b('.cote');return [p.top-z.bottom,p.top-c.bottom,b('.travail').top-b('#pas').bottom]}", y)
                    assert r[0] >= 0 and r[1] >= 0 and r[2] >= -1, ('chevauchement', l, h, i + 1, v, y, r)
    pg.set_viewport_size({'width': 600, 'height': 900}); assert pg.evaluate('document.documentElement.scrollWidth') <= 600
    print('erreurs JS :', [x for x in err if 'contextMenu_variableDynamic' not in x]); print('9 missions : conformes'); b.close()
