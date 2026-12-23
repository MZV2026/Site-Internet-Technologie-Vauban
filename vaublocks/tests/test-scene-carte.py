# Test du mode Scène « avec la carte » (Blockly simulé, carte simulée par un faux port série) :
# python3 vaublocks/tests/test-scene-carte.py vaublocks/index.html
import sys, pathlib, json
from playwright.sync_api import sync_playwright
STUB = open(pathlib.Path(__file__).with_name('test-scene.py')).read().split('STUB = """')[1].split('"""')[0]
FAKE_SERIAL = """
window.__sent=[];let ctrl=null;
const fakePort={async open(){},readable:new ReadableStream({start(c){ctrl=c;}}),writable:new WritableStream({write(ch){window.__sent.push(new TextDecoder().decode(ch).trim());}}),addEventListener(){},async close(){}};
Object.defineProperty(navigator,'serial',{value:{requestPort:async()=>fakePort}});
window.__carte=l=>ctrl.enqueue(new TextEncoder().encode(l+'\\n'));
"""
pp = pathlib.Path(sys.argv[1]).resolve()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1400, "height": 1300}); err = []
    pg.on("pageerror", lambda e: err.append(str(e)))
    pg.add_init_script(FAKE_SERIAL)
    pg.route("**/*", lambda r: r.fulfill(body=STUB, content_type="text/javascript") if "blockly.min.js" in r.request.url else (r.fulfill(body="") if any(h in r.request.url for h in ["unpkg", "googleapis", "gstatic"]) else r.continue_()))
    pg.goto(pp.as_uri()); res = {}
    pg.check('input[name="montageMode"][value="scene"]')
    res["scène seule : panneau de montage masqué"] = not pg.locator('.config-wide').is_visible()
    pg.check('input[name="sceneBoard"][value="maquette"]')
    res["avec la carte : panneau de montage visible"] = pg.locator('.config-wide').is_visible()
    pg.select_option('#maquetteSel', 'manette')
    ids = pg.evaluate("VB_TEST.insts().map(i=>[i.uid,i.type])"); res["modules de la manette"] = ids
    joy = [u for u, t in ids if t == 'joy'][0]; btn = [u for u, t in ids if t == 'button'][0]
    pg.select_option('#port_' + joy, 'A0'); pg.select_option('#port_' + btn, 'D2')
    cats = pg.evaluate("window.__toolbox.contents.map(c=>c.name)"); tb = json.dumps(pg.evaluate("window.__toolbox"))
    res["catégories de la scène"] = cats
    res["blocs Grove proposés"] = [x for x in ["vb_joy_axe", "vb_joy_x", "vb_joy_y", "vb_joy_pressed", "vb_button_pressed"] if x in tb]
    res["pupitre : joystick et bouton"] = [pg.locator('.joy-pad').count(), pg.locator('[data-press]').count()]
    # programme du lutin : drapeau → répéter indéfiniment { si X du joystick > 600 alors ajouter 5 à x ; si bouton appuyé alors dire « Hop » }
    N = lambda v: {"shadow": {"type": "math_number", "fields": {"NUM": v}}}
    jx = {"type": "vb_joy_axe", "id": "jx", "fields": {"INST": joy, "AXE": "X"}}
    cond1 = {"type": "sc_gt", "id": "g", "inputs": {"A": {"block": jx}, "B": N(600)}}
    if1 = {"type": "sc_if", "id": "i1", "inputs": {"COND": {"block": cond1}, "DO": {"block": {"type": "sc_change_x", "id": "cx", "inputs": {"DX": N(5)}}}}}
    if2 = {"type": "sc_if", "id": "i2", "inputs": {"COND": {"block": {"type": "vb_button_pressed", "id": "bp", "fields": {"INST": btn}}}, "DO": {"block": {"type": "sc_say", "id": "sy", "inputs": {"MSG": {"shadow": {"type": "text", "fields": {"TEXT": "Hop"}}}}}}}}
    if1["next"] = {"block": if2}
    prog = [{"type": "sc_flag", "id": "f", "next": {"block": {"type": "sc_forever", "id": "fv", "inputs": {"DO": {"block": if1}}}}}]
    pg.evaluate("p=>{window.__live={blocks:{blocks:p}};VBScene._test.dirty();const s=VBScene._test.project().sprites[0];s.x=0;s.say='';}", prog)
    pg.click('#scFlag'); frames = lambda n: pg.evaluate("n=>{for(let i=0;i<n;i++)VBScene._test.step();}", n)
    frames(10); x0 = pg.evaluate("Math.round(VBScene._test.project().sprites[0].x)")
    pg.locator('.joy-pad').scroll_into_view_if_needed(); pad = pg.locator('.joy-pad').bounding_box()
    pg.mouse.move(pad['x'] + pad['width'] * 0.5, pad['y'] + pad['height'] * 0.5); pg.mouse.down()
    pg.mouse.move(pad['x'] + pad['width'] * 0.95, pad['y'] + pad['height'] * 0.5)
    frames(10); x1 = pg.evaluate("Math.round(VBScene._test.project().sprites[0].x)")
    pg.locator('#scenePanel').screenshot(path='pupitre-virtuel.png')
    pg.mouse.up(); frames(5); x2 = pg.evaluate("Math.round(VBScene._test.project().sprites[0].x)")
    res["joystick virtuel : x au repos / poussé à droite / relâché"] = [x0, x1, x2]
    pg.locator('[data-press]').dispatch_event('pointerdown'); frames(2)
    res["bouton virtuel : le lutin dit"] = pg.evaluate("VBScene._test.project().sprites[0].say")
    pg.mouse.up()
    # carte simulée : connexion, réception des valeurs, joystick réel poussé à droite
    pg.click('#pupConn'); pg.wait_for_timeout(300)
    pg.evaluate("()=>{__carte('VAUBLOCKS-PONT 1');__carte('A,520,505,300,0,0,0;D,0,0,0,0,0,0,0');}"); pg.wait_for_timeout(200)
    res["carte : connectée, pupitre"] = [pg.evaluate("VBPont.connected()"), pg.inner_text('.pup-head strong')]
    pg.evaluate("()=>{const s=VBScene._test.project().sprites[0];s.x=0;s.say='';}"); frames(5)
    xa = pg.evaluate("Math.round(VBScene._test.project().sprites[0].x)")
    pg.evaluate("()=>__carte('A,780,505,300,0,0,0;D,1,0,0,0,0,0,0')"); pg.wait_for_timeout(200); frames(8)
    res["carte : x au centre puis joystick réel à droite ; bouton réel"] = [xa, pg.evaluate("Math.round(VBScene._test.project().sprites[0].x)"), pg.evaluate("VBScene._test.project().sprites[0].say")]
    res["carte : valeur affichée au pupitre"] = pg.inner_text('[data-val="%s"]' % joy)
    res['carte : pupitre réduit, commandes virtuelles masquées, hauteur'] = [pg.evaluate("document.getElementById('scPupitre').classList.contains('reduit')"), not pg.locator('.pup-press').first.is_visible(), pg.locator('#scPupitre').bounding_box()['height']]
    pg.locator('#scenePanel').screenshot(path='pupitre-reduit.png')
    pg.click('#scStop'); pg.wait_for_timeout(200)
    res["stop : ordres envoyés à la carte"] = pg.evaluate("window.__sent")
    pg.check('input[name="montageMode"][value="libre"]')
    res["retour au mode Libre : panneau du code visible"] = pg.locator('#codePanel').is_visible()
    res["erreurs JS"] = err
    for k, v in res.items(): print(k, ":", v)
    b.close()
