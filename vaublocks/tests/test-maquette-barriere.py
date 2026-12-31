# Test de la maquette « Barrière automatisée » (Blockly simulé) : python3 vaublocks/tests/test-maquette-barriere.py vaublocks/index.html
import sys, pathlib
from playwright.sync_api import sync_playwright
STUB = pathlib.Path(__file__).with_name('test-cablage.py').read_text(encoding='utf-8').split('STUB = """')[1].split('"""')[0]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1500, "height": 1300}); err = []
    pg.on("pageerror", lambda e: err.append(str(e)))
    pg.route("**/*", lambda r: r.fulfill(body=STUB, content_type="text/javascript") if "blockly.min.js" in r.request.url else (r.fulfill(body="") if r.request.url.startswith("http") else r.continue_()))
    pg.goto(pathlib.Path(sys.argv[1]).resolve().as_uri())
    noms = lambda: pg.evaluate("VB_TEST.insts().map(i=>i.label+' '+i.port)")
    pg.check('input[name="montageMode"][value="maquette"]'); pg.select_option('#maquetteSel', 'barriere')
    assert noms() == ['Bouton-poussoir null', 'Servomoteur null', 'DEL rouge null', 'DEL verte null'], noms()
    assert 'DEL verte D7' in pg.inner_text('.affect')
    for u, c in zip(pg.evaluate("VB_TEST.insts().map(i=>i.uid)"), ['D2', 'D3', 'D6', 'D7']):
        pg.locator('[data-mod="%s"]' % u).click(force=True); pg.locator('[data-conn="%s"]' % c).click(force=True)
    cable = ['Bouton-poussoir D2', 'Servomoteur D3', 'DEL rouge D6', 'DEL verte D7']
    assert noms() == cable, noms()
    code = pg.locator('#code').text_content()
    assert 'pinMode(2, INPUT);  // Bouton-poussoir' in code and 'pinMode(7, OUTPUT);  // DEL verte' in code
    assert 'croisement' in pg.inner_text('#wiringMsg')  # avertissement gardé (décision de l'enseignant)
    assert 'vb_servo_angle' in str(pg.evaluate('window.__toolbox'))
    vert = lambda: pg.locator('#wiring [data-mod] [fill="#2e9e44"]').count()
    assert vert() == 1
    d = pg.evaluate("VB_TEST.projData()")
    pg.check('input[name="montageMode"][value="libre"]'); assert vert() == 0 and 'DEL 1 D6' in noms(), noms()
    pg.evaluate("d=>VB_TEST.projLoad(d,'essai.vaublocks')", d); assert noms() == cable and vert() == 1
    pg.select_option('#maquetteSel', 'manette'); assert noms() == ['Joystick null', 'Bouton null'] and pg.locator('.affect').count() == 0
    pg.check('input[name="montageMode"][value="scene"]'); pg.check('input[name="sceneBoard"][value="maquette"]')
    assert pg.locator('#maquetteSel option[value="barriere"]').count() == 0  # servomoteur pas encore pris en charge par la scène
    assert not err, err
    b.close(); print('Maquette barrière : conforme')
