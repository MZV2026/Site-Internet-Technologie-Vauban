# Mode Scène avec le VRAI Blockly (les autres tests utilisent un Blockly simulé) et une carte simulée :
#   npm pack blockly@12.3.1 && tar xzf blockly-12.3.1.tgz      → dossier « package »
#   python3 vaublocks/tests/test-scene-blockly.py vaublocks/index.html package
import sys, pathlib
from playwright.sync_api import sync_playwright
STUBSER = """
let ctrl=null;const fakePort={async open(){this.readable=new ReadableStream({start(c){ctrl=c;},cancel(){ctrl=null;}});this.writable=new WritableStream({write(c){(window.__sent=window.__sent||[]).push(new TextDecoder().decode(c).trim());}});},addEventListener(){},async close(){}};
Object.defineProperty(navigator,'serial',{value:{getPorts:async()=>[],requestPort:async()=>fakePort}});
window.__v='A,508,513,0,0,0,0;D,0,0,0,0,0,0,0';setInterval(()=>{if(ctrl)ctrl.enqueue(new TextEncoder().encode(window.__v+'\\n'));},40);
"""
pp = pathlib.Path(sys.argv[1]).resolve(); bl = pathlib.Path(sys.argv[2]).resolve(); res = {}
def route(r):
    u = r.request.url
    if 'unpkg.com/blockly@' in u:
        f = bl / u.split('blockly@')[1].split('/', 1)[1].split('?')[0]
        return r.fulfill(path=str(f)) if f.is_file() else r.fulfill(status=404, body='')
    if u.startswith('http'): return r.fulfill(body='')
    r.continue_()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1500, "height": 1250}); err = []
    pg.on("pageerror", lambda e: err.append(str(e))); pg.on("console", lambda m: err.append(m.text) if m.type == 'error' and 'Failed to load' not in m.text else None)
    pg.on("dialog", lambda d: d.accept())
    pg.add_init_script(STUBSER); pg.route("**/*", route); pg.goto(pp.as_uri()); pg.wait_for_timeout(800)
    pg.check('input[name="montageMode"][value="scene"]'); pg.check('input[name="sceneBoard"][value="maquette"]'); pg.select_option('#maquetteSel', 'manette')
    ids = {t: u for u, t in pg.evaluate("VB_TEST.insts().map(i=>[i.uid,i.type])")}
    pg.select_option('#port_' + ids['joy'], 'A0'); pg.select_option('#port_' + ids['button'], 'D2'); pg.click('#pupConn'); pg.wait_for_function("VBPont.etat()==='ok'")
    N = lambda v: {"shadow": {"type": "math_number", "fields": {"NUM": v}}}
    def si(axe, op, seuil, bloc, champ, pas, suite=None):
        o = {"type": "sc_if", "inputs": {"COND": {"block": {"type": op, "inputs": {"A": {"block": {"type": "vb_joy_axe", "fields": {"INST": ids['joy'], "AXE": axe}}}, "B": N(seuil)}}}, "DO": {"block": {"type": bloc, "inputs": {champ: N(pas)}}}}}
        if suite: o["next"] = {"block": suite}
        return o
    dit = {"type": "sc_if", "inputs": {"COND": {"block": {"type": "vb_button_pressed", "fields": {"INST": ids['button']}}}, "DO": {"block": {"type": "sc_say", "inputs": {"MSG": {"shadow": {"type": "text", "fields": {"TEXT": "Hop"}}}}}}}}
    corps = si('X', 'sc_gt', 600, 'sc_change_x', 'DX', 5, si('X', 'sc_lt', 400, 'sc_change_x', 'DX', -5, si('Y', 'sc_gt', 600, 'sc_change_y', 'DY', 5, si('Y', 'sc_lt', 400, 'sc_change_y', 'DY', -5, dit))))
    pg.evaluate("p=>Blockly.serialization.workspaces.load(p,Blockly.getMainWorkspace())", {"blocks": {"blocks": [{"type": "sc_flag", "id": "drap", "x": 30, "y": 30, "next": {"block": {"type": "sc_forever", "inputs": {"DO": {"block": corps}}}}}]}})
    pg.wait_for_timeout(300); pos = lambda: pg.evaluate("(()=>{const s=VBScene._test.project().sprites[0];return [Math.round(s.x),Math.round(s.y)]})()")
    def essai(v, d='0', ms=500):
        pg.evaluate("()=>{const s=VBScene._test.project().sprites[0];s.x=0;s.y=0;}"); pg.evaluate("v=>{window.__v=v;}", f"A,{v},0,0,0,0;D,{d},0,0,0,0,0,0"); pg.wait_for_timeout(ms); return pos()
    on = lambda: pg.locator('.sc-script-on').count()
    res["surbrillance avant"] = on(); pg.click('#scFlag'); pg.wait_for_timeout(200); res["surbrillance pendant (drapeau vert)"] = on()
    # valeurs relevées par l'enseignant sur la vraie manette (23 décembre 2026)
    for n, v in [("repos", "508,513"), ("droite", "777,513"), ("gauche", "245,513"), ("haut", "508,770"), ("bas", "508,251")]: res["joystick " + n] = (essai(v), pos())[0]
    essai("508,513", '1'); res["bouton : dit"] = pg.evaluate("VBScene._test.project().sprites[0].say")
    pg.screenshot(path='scene-blockly.png')
    pg.click('#scStop'); pg.wait_for_timeout(200); res["surbrillance après Stop"] = on()
    pg.evaluate("()=>{window.__v='A,777,513,0,0,0,0;D,0,0,0,0,0,0,0'}")
    pg.locator('[data-id="drap"]').first.click(position={"x": 12, "y": 25}); pg.wait_for_timeout(500); res["clic sur le script : surbrillance / position"] = [on(), pos()]; pg.click('#scStop')
    for w in (1500, 1280, 1100):
        pg.set_viewport_size({"width": w, "height": 900}); pg.wait_for_timeout(200); y = lambda: round(pg.locator('#stage').bounding_box()['y'] - pg.locator('#scenePanel').bounding_box()['y'], 1)
        pg.mouse.move(5, 5); pg.locator('#stage').scroll_into_view_if_needed(); pg.wait_for_timeout(100); a = y(); bb = pg.locator('#stage canvas').bounding_box(); pg.mouse.move(bb['x'] + 40, bb['y'] + 40); pg.wait_for_timeout(100); res[f"largeur {w} : haut de la scène sans / avec la souris"] = [a, y(), pg.inner_text('#scXY')]
    res["taille de Vauby (sur 480 × 360)"] = pg.evaluate("(()=>{const c=VBScene._test.project().sprites[0].costumes[0];return [Math.round(c.w),Math.round(c.h)]})()")
    # encadrement « a < b < c » dans la scène, luminosité qui change le décor, réglage de la direction, place des cadres
    ENC = lambda a, o1, m, o2, c: {"type": "vb_between", "fields": {"OP1": o1, "OP2": o2}, "inputs": {"A": N(a), "B": N(m), "C": N(c)}}
    pg.set_viewport_size({"width": 1920, "height": 1080}); pg.wait_for_timeout(300)
    def drapeau(*blocs):
        for x, y in zip(blocs, blocs[1:]): x["next"] = {"block": y}
        pg.click('#scStop'); pg.evaluate("p=>Blockly.serialization.workspaces.load(p,Blockly.getMainWorkspace())", {"blocks": {"blocks": [{"type": "sc_flag", "x": 20, "y": 20, "next": {"block": blocs[0]}}]}}); pg.wait_for_timeout(200); pg.click('#scFlag'); pg.wait_for_timeout(300)
    def vrai(e):
        pg.evaluate("()=>{const s=VBScene._test.project().sprites[0];s.x=0;}"); drapeau({"type": "sc_if", "inputs": {"COND": {"block": e}, "DO": {"block": {"type": "sc_set_x", "inputs": {"X": N(77)}}}}}); return pos()[0] == 77
    res["encadrement : 0<25<50, 0<60<50, 18≤18≤22, 0<50<50, 50>25≥25"] = [vrai(ENC(0, 'LT', 25, 'LT', 50)), vrai(ENC(0, 'LT', 60, 'LT', 50)), vrai(ENC(18, 'LTE', 18, 'LTE', 22)), vrai(ENC(0, 'LT', 50, 'LT', 50)), vrai(ENC(50, 'GT', 25, 'GTE', 25))]
    # capteur de luminosité branché sur A2 : le décor change (valeurs de la salle : 350 au jour, 8 main posée)
    pg.click('#scStop'); pg.click('#pupDisc'); pg.check('input[name="sceneBoard"][value="libre"]'); pg.evaluate("()=>{VB_TEST.addInst('light','A2');VB_TEST.refreshAll();const t=VBScene._test;t.addFromLib('backdrop',1);t.addFromLib('backdrop',2);}")
    lum = pg.evaluate("VB_TEST.insts().find(i=>i.type==='light').uid"); fonds = pg.evaluate("VBScene._test.project().backdrops.map(b=>b.name)")
    pg.evaluate("()=>{window.__v='A,508,513,350,0,0,0;D,0,0,0,0,0,0,0'}"); pg.click('#pupConn'); pg.wait_for_function("VBPont.etat()==='ok'")
    fond = lambda n: {"block": {"type": "sc_backdrop", "fields": {"BACKDROP": n}}}
    drapeau({"type": "sc_forever", "inputs": {"DO": {"block": {"type": "sc_ifelse", "inputs": {"COND": {"block": {"type": "sc_lt", "inputs": {"A": {"block": {"type": "vb_light_read", "fields": {"INST": lum}}}, "B": N(100)}}}, "DO": fond(fonds[1]), "ELSE": fond(fonds[2])}}}}})
    f = lambda: pg.evaluate("(()=>{const p=VBScene._test.project();return p.backdrops[p.backdrop].name})()")
    jour = f(); pg.evaluate("()=>{window.__v='A,508,513,8,0,0,0;D,0,0,0,0,0,0,0'}"); pg.wait_for_timeout(300); res["luminosité 350 / 8 : décor (attendu %s / %s)" % (fonds[2], fonds[1])] = [jour, f()]
    # direction : cadran et sens de rotation
    pg.click('[data-prop="dir"]'); d = pg.locator('.sc-dial').bounding_box(); pg.mouse.click(d['x'] + d['width'] * .5, d['y'] + d['height'] * .85)
    r = [pg.input_value('[data-prop="dir"]')]; pg.mouse.click(d['x'] + d['width'] * .1, d['y'] + d['height'] * .5); r.append(pg.input_value('[data-prop="dir"]'))
    for k in ('lr', 'none', 'all'): pg.click(f'[data-rot="{k}"]'); r.append(pg.evaluate("VBScene._test.project().sprites[0].rot"))
    pg.click('[data-rot="lr"]'); pg.screenshot(path='scene-direction.png'); pg.keyboard.press('Escape'); r.append(pg.locator('.sc-dir').is_visible()); res["direction : bas, gauche, sens, refermé"] = r
    for w in (1920, 1366, 1100):
        pg.set_viewport_size({"width": w, "height": 1000}); pg.wait_for_timeout(400); B = lambda q: pg.locator(q).bounding_box()
        a, l, m, z = B('#wsPanel'), B('#spritesPanel'), B('main'), B('.blocklySvg'); res[f"largeur {w} : bas programmation / lutins, hauteur de l'éditeur, largeur utilisée"] = [round(a['y'] + a['height']), round(l['y'] + l['height']), round(z['height']), round(m['width'])]
    pg.set_viewport_size({"width": 1920, "height": 1300}); pg.wait_for_timeout(300)
    pg.locator('.blocklyToolboxCategory', has_text='Opérateurs').first.click(); pg.wait_for_timeout(400); pg.locator('#wsPanel').scroll_into_view_if_needed(); pg.screenshot(path='scene-large.png')
    res["erreurs JS"] = err
    for k, v in res.items(): print(k, ":", v)
    b.close()
