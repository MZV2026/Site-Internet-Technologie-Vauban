# Barrière de parking : une solution d'élève et des erreurs fréquentes par mission, dans la vraie page avec le vrai Blockly.
# python3 systemes-intelligents/maquettes/barriere/tests/test-barriere.py <site> <dossier du paquet npm blockly@12.3.1> <dossier des captures>
import sys, random, pathlib, threading, http.server, functools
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
def plaque_img(nom, n, larg=None):  # plaque dessinée, vue par une webcam : taille, inclinaison, lumière et flou variables
    from PIL import Image, ImageDraw, ImageFont, ImageFilter
    a = random.Random(nom + str(n)); f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf', 72)
    p = Image.new('RGB', (600, 124), (245, 214, 30)); d = ImageDraw.Draw(p); d.rectangle((0, 0, 599, 123), outline=(25, 25, 25), width=6); d.rectangle((6, 6, 88, 117), fill=(20, 50, 150)); d.text((345, 62), nom, font=f, fill=(28, 28, 26), anchor='mm')
    w = larg or a.randint(230, 420); p = p.resize((w, int(w * .207))).convert('RGBA').rotate(a.uniform(-5, 5), expand=True, resample=Image.BICUBIC)
    im = Image.new('RGB', (640, 480), tuple(a.randint(60, 190) for _ in 'rgb')); im.paste(p, (a.randint(20, 600 - w), a.randint(120, 300)), p)
    return im.filter(ImageFilter.GaussianBlur(a.uniform(0, 1))).point(lambda v, k=a.uniform(.55, 1.05): min(255, int(v * k)))
def fichiers(nom, n0, n):
    l = []
    for k in range(n0, n0 + n): f = out / ('%s-%d.jpg' % (nom.replace(' ', ''), k)); plaque_img(nom, k).save(f, quality=80); l.append(str(f))
    return l
def video():  # webcam simulée : la plaque AA 1234
    d = b''
    for k in range(12): Y, U, V = plaque_img('AA 1234', 500 + k, 300).convert('YCbCr').split(); d += b'FRAME\n' + Y.tobytes() + U.resize((320, 240)).tobytes() + V.resize((320, 240)).tobytes()
    (out / 'cam.y4m').write_bytes(b'YUV4MPEG2 W640 H480 F3:1 Ip A1:1 C420jpeg\n' + d); return str(out / 'cam.y4m')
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
plaque = lambda q: {'block': {'type': 'vb_plaque', 'fields': {'ETAT': q}}}
entreeP = lambda q='A': si(plaque(q), S(ang(90), jq(ir()), jq(non(ir())), att(1), ang(0)))
sortie = lambda: si(ir(), S(ang(90), jq(non(ir())), att(3), ang(0)))
parc = lambda a=1: P(S(si(bp(), S(att(a), ang(90), att(1), R(0), V(1), att(5), V(0), R(1), att(1), ang(0)))), S(R(1), V(0), ang(0)))
BON = {1: P(S(R(1), V(0), att(2), R(0), V(1), att(2))), 2: P(S(si(bp(), S(R(1), att(3)), S(R(0))))), 3: P(S(ang(0), att(2), ang(90), att(2))),
 4: P(S(si(bp(), S(ang(90), att(5)), S(ang(0))))), 5: parc(), 6: P(S({'type': 'variables_set', 'fields': {'VAR': {'id': 'pv'}}, 'inputs': {'VALUE': ir()}}), var=1),
 7: P(S(entree()), S(ang(0))), 8: P(S(entree(), sortie()), S(ang(0))), 10: P(S(entreeP()), S(ang(0)))}
FAUX = {1: [P(S(R(1), V(0), att(2), R(0), V(1))), P(S(R(1), V(1), att(2), R(0), V(0), att(2)))], 2: [P(S(si(bp(), S(R(1), att(3))))), P(S(si(bp(), S(R(1)), S(R(0)))))], 3: [P(S(ang(0), ang(90))), P(S(ang(45), att(2), ang(90), att(2)))],
 4: [P(S(si(bp(), S(ang(90)), S(ang(0))))), P(S(ang(90), att(5), ang(0), att(5)))], 5: [parc(3), P(S(si(bp(), S(ang(90), att(5), ang(0)))))],
 6: [P(S(si(ir(), S(V(1)))))], 7: [P(S(si(bp(), S(ang(90), att(5), ang(0)))), S(ang(0))), P(S(si(bp(), S(ang(90), jq(ir()), ang(0)))), S(ang(0)))], 8: [P(S(entree()), S(ang(0))), P(S(entree(), si(ir(), S(ang(90), jq(non(ir())), ang(0)))), S(ang(0)))], 10: [P(S(entree()), S(ang(0))), P(S(entreeP('R')), S(ang(0))), P(S(si(plaque('A'), S(ang(90), att(5), ang(0)))), S(ang(0)))]}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-file-for-fake-video-capture=' + video()]); c = b.new_context(viewport={'width': 1500, 'height': 1000}); pg = c.new_page(); err = []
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
    # mission 10 : l'élève apprend deux plaques à l'IA
    pg.click('#suite'); pg.wait_for_timeout(300); assert buts() == [False] * 3 and not pg.is_visible('#voirProg') and pg.is_visible('#webcam')
    def ajouter(nom): pg.fill('#nouvelle', nom); pg.press('#nouvelle', 'Enter')
    def photos(k, l): pg.locator('#categories li').nth(k).locator('input[type=file]').set_input_files(l)
    def compte(k, n): pg.wait_for_function('([k,n])=>parseInt(document.querySelectorAll("#categories .nb")[k].textContent)===n', arg=[k, n], timeout=30000)
    def entrainer(): pg.click('#entrainer'); pg.wait_for_function('/^✓|échoué/.test(document.getElementById("bilan").textContent+document.getElementById("camErr").textContent)', timeout=60000); assert not pg.inner_text('#camErr'), pg.inner_text('#camErr')
    def tester(f): pg.set_input_files('#camPhoto', f); pg.wait_for_timeout(1500); return pg.inner_text('#lue'), pg.inner_text('#reponse') if pg.is_visible('#reponse') else ''
    ajouter('aa 1234'); ajouter('BB 1234'); ajouter('bb 1234'); assert pg.inner_text('#listeErr') and pg.locator('#categories li').count() == 2 and pg.is_disabled('#entrainer')
    pg.click('#camGo'); pg.wait_for_timeout(1200); pg.locator('#categories li').nth(0).get_by_role('button', name='Prendre 10 images').click(); compte(0, 10); pg.screenshot(path=str(out / 'ia-photos.png')); pg.click('#camGo')
    photos(0, fichiers('AA 1234', 0, 5)); compte(0, 15); photos(1, fichiers('BB 1234', 0, 12)); compte(1, 12); assert buts() == [True, False, False]
    entrainer(); assert buts() == [True] * 3, (buts(), pg.inner_text('#bilan')); print(pg.inner_text('#bilan'))
    assert tester(fichiers('AA 1234', 100, 1)[0])[0] == 'AA 1234' and tester(fichiers('BB 1234', 100, 1)[0])[0] == 'BB 1234'; pg.screenshot(path=str(out / 'ia-10.png'))
    print('plaques jamais montrées, sans « Autres plaques » :', [tester(fichiers(n, 100, 1)[0])[0] for n in ('AA 4567', 'CC 1234', 'BB 9876')])
    # mission 11 : autres plaques, droits, programme, essai
    pg.click('#suite'); pg.wait_for_timeout(300); assert buts() == [False] * 5, buts()
    for f in FAUX[10]: pg.evaluate('b=>MISSIONS_TEST.charger(b)', f); assert not all(buts()[1:4]), ('erreur acceptée', buts())
    pg.evaluate('b=>MISSIONS_TEST.charger(b)', BON[10]); assert buts() == [False, True, True, True, False], buts()
    code = pg.evaluate('document.getElementById("vaublocks").contentWindow.VBMissions.code()'); assert "plaqueVue('A')" in code and 'Serial.begin(9600)' in code
    pg.evaluate('''()=>{const w=document.getElementById('vaublocks').contentWindow;w.envois=[];const port={async open(){this.readable=new w.ReadableStream({});this.writable=new w.WritableStream({write(b){w.envois.push(new TextDecoder().decode(b));}});},async close(){}};Object.defineProperty(w.navigator,'serial',{configurable:true,value:{getPorts:async()=>[port],requestPort:async()=>port}});}''')
    envoi = lambda: pg.evaluate('document.getElementById("vaublocks").contentWindow.envois.at(-1)')
    pg.click('#voirCam'); pg.click('#ajoutAutres'); photos(2, sum([fichiers(n, 0, 4) for n in ('AA 4567', 'CC 1234', 'DD 5521', 'EL 8080')], [])); compte(2, 16); entrainer(); pg.click('#relier')
    pg.locator('#categories li').nth(0).get_by_label('Autorisée à entrer').check()
    for nom, lu, rep, q in [('AA 1234', 'AA 1234', 'autorisée', 'A'), ('BB 1234', 'BB 1234', 'refusée', 'R'), ('CC 1234', 'Inconnue', 'refusée', 'R'), ('AA 4567', 'Inconnue', 'refusée', 'R')]:
        a = tester(fichiers(nom, 200, 1)[0]); assert a[0] == lu and rep in a[1] and envoi() == q, (nom, a, envoi())
    assert all(buts()), buts(); pg.screenshot(path=str(out / 'ia-11.png'), full_page=True)
    tester(fichiers('AA 1234', 201, 1)[0]); pg.click('#jouer'); pg.wait_for_timeout(2600); assert 'ouverte' in pg.inner_text('#lecture'), pg.inner_text('#lecture'); pg.locator('#essai').screenshot(path=str(out / 'plaque-sim.png')); pg.click('#jouer')
    pg.click('#camGo'); pg.wait_for_function('document.getElementById("lue").textContent==="AA 1234"', timeout=10000); pg.click('#camGo'); pg.wait_for_timeout(400); assert envoi() == '0'
    # voitures dessinées, sans webcam
    pg.select_option('#maPlaque', 'BB 1234'); pg.click('#jouer'); pg.click('#entrer'); pg.wait_for_timeout(2500); assert 'fermée. Plaque refusée' in pg.inner_text('#lecture').replace('\u00a0', ' '); pg.click('#jouer')
    pg.select_option('#maPlaque', 'AA 1234'); pg.click('#jouer'); pg.click('#entrer'); pg.wait_for_timeout(2300); assert 'ouverte' in pg.inner_text('#lecture'); pg.click('#jouer')
    # essai à l'écran : entrée au bouton puis sortie au capteur
    pg.click('#pas button >> nth=8'); pg.click('#jouer'); pg.wait_for_timeout(400); pg.click('#entrer'); pg.wait_for_timeout(1500); assert 'fermée' in pg.inner_text('#lecture')
    z = pg.evaluate('MISSIONS_TEST.voiture().z'); assert z < .2, z
    pg.click('#bp'); pg.wait_for_timeout(1300); assert 'ouverte' in pg.inner_text('#lecture'); pg.locator('#essai').screenshot(path=str(out / 'entree.png'))
    pg.wait_for_function('!MISSIONS_TEST.voiture()', timeout=9000); pg.wait_for_timeout(1500); assert 'fermée' in pg.inner_text('#lecture'), pg.inner_text('#lecture')
    pg.click('#sortir'); pg.wait_for_timeout(2300); assert 'ouverte' in pg.inner_text('#lecture'); pg.locator('#essai').screenshot(path=str(out / 'sortie.png'))
    pg.wait_for_function('!MISSIONS_TEST.voiture()', timeout=9000); assert not pg.is_visible('#incident'); pg.wait_for_timeout(3000); assert 'fermée' in pg.inner_text('#lecture')
    # mission 6 avec une voiture arrivée trop tard : la barrière retombe
    pg.click('#pas button >> nth=4'); pg.click('#jouer'); pg.click('#bp'); pg.wait_for_timeout(4150); pg.click('#entrer'); pg.wait_for_timeout(2000); assert pg.is_visible('#incident')
    # le travail est retrouvé après actualisation ; celui de VAUBLOCKS n'est pas touché
    pg.reload(); pg.wait_for_function('document.getElementById("charge").hidden', timeout=30000); pg.wait_for_timeout(600); assert pg.locator('#pas .fait').count() == 11
    assert pg.evaluate('localStorage.getItem("vb-auto-carte")') is None
    pg.click('#pas button >> nth=7'); [pg.click('#indice') for _ in range(3)]; assert pg.is_visible('#algo'); pg.screenshot(path=str(out / 'indices.png'), full_page=True)
    pg.eval_on_selector('.reglages', 'e=>e.open=true')
    for l, h in [(1500, 1000), (1366, 650), (1100, 700), (1920, 1080), (800, 900)]:
        pg.set_viewport_size({'width': l, 'height': h})
        for i in range(11):
            pg.click('#pas button >> nth=%d' % i)
            for v in (['cablage'] if i == 0 else ['ia'] if i == 9 else ['cablage', 'programme', 'ia'] if i == 10 else ['cablage', 'programme']):
                pg.click('[data-vue=%s]' % v); pg.wait_for_timeout(120)
                for y in [0, 300, 99999]:
                    r = pg.evaluate("y=>{scrollTo(0,y);const b=s=>document.querySelector(s).getBoundingClientRect(),z=b('#zone'),p=b('.reglages'),c=b('.cote');return [p.top-z.bottom,p.top-c.bottom,b('.travail').top-b('#pas').bottom]}", y)
                    assert r[0] >= 0 and r[1] >= 0 and r[2] >= -1, ('chevauchement', l, h, i + 1, v, y, r)
    pg.set_viewport_size({'width': 600, 'height': 900}); assert pg.evaluate('document.documentElement.scrollWidth') <= 600
    print('erreurs JS :', [x for x in err if 'contextMenu_variableDynamic' not in x]); print('11 missions : conformes'); b.close()
