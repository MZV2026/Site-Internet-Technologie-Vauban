# Test de la maquette « Abribus » (Blockly simulé) : python3 vaublocks/tests/test-maquette-abribus.py vaublocks/index.html
import sys, pathlib
from playwright.sync_api import sync_playwright
STUB = pathlib.Path(__file__).with_name('test-cablage.py').read_text(encoding='utf-8').split('STUB = """')[1].split('"""')[0]
NOMS = ['Présence (PIR)', 'Luminosité', 'DEL gauche', 'DEL centre', 'DEL droite', 'Écran LCD']; PORTS = ['D5', 'A0', 'D8', 'D7', 'D6', 'I2C4']
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1500, "height": 1700}); err = []
    pg.on("pageerror", lambda e: err.append(str(e)))
    pg.route("**/*", lambda r: r.fulfill(body=STUB, content_type="text/javascript") if "blockly.min.js" in r.request.url else (r.fulfill(body="") if r.request.url.startswith("http") else r.continue_()))
    pg.goto(pathlib.Path(sys.argv[1]).resolve().as_uri())
    noms = lambda: pg.evaluate("VB_TEST.insts().map(i=>i.label+' '+i.port)"); blanc = lambda: pg.locator('#wiring [data-mod] [fill="#fff6cf"]').count()
    pg.check('input[name="montageMode"][value="maquette"]'); pg.select_option('#maquetteSel', 'abribus')
    assert noms() == [n + ' null' for n in NOMS], noms()
    assert 'DEL gauche D8' in pg.inner_text('.affect') and 'Écran LCD I2C' in pg.inner_text('.affect'), pg.inner_text('.affect')
    for u, c in zip(pg.evaluate("VB_TEST.insts().map(i=>i.uid)"), PORTS):
        pg.locator('[data-mod="%s"]' % u).click(force=True); pg.locator('[data-conn="%s"]' % c).click(force=True)
    cable = [n + ' ' + c for n, c in zip(NOMS, PORTS)]
    assert noms() == cable, noms()
    assert pg.get_attribute('#wiring svg', 'data-crossings') == '0' and blanc() == 3
    print('message :', pg.inner_text('#wiringMsg'))
    code = pg.locator('#code').text_content()
    assert 'pinMode(5, INPUT);  // Présence (PIR)' in code and all('pinMode(%d, OUTPUT);' % n in code for n in (6, 7, 8)), code
    boite = str(pg.evaluate('window.__toolbox')); assert 'vb_pirmini_detect' in boite and 'vb_light_read' in boite and 'vb_lcd_text' in boite
    d = pg.evaluate("VB_TEST.projData()")
    pg.check('input[name="montageMode"][value="libre"]'); assert blanc() == 0 and 'DEL 1 D8' in noms(), noms()
    pg.evaluate("d=>VB_TEST.projLoad(d,'essai.vaublocks')", d); assert noms() == cable and blanc() == 3
    # travail gardé avec l'ancienne maquette (2 DEL, autre détecteur, pas d'écran) : complété, ports gardés
    v = dict(d, maquette='abribus', carte='microbit', modules=[dict(uid='m1', type='led', port='D8'), dict(uid='m2', type='led', port=None), dict(uid='m3', type='pir', port='D5'), dict(uid='m4', type='light', port=None)])
    pg.evaluate("d=>VB_TEST.projLoad(d,'ancien.vaublocks')", v); assert noms() == ['Présence (PIR) D5', 'Luminosité null', 'DEL gauche D8', 'DEL centre null', 'DEL droite null', 'Écran LCD null'], noms()
    assert pg.evaluate("VB_TEST.board()") == 'uno' and '2 modules à brancher' in pg.inner_text('#wiringMsg'), pg.inner_text('#wiringMsg')
    # choisir une maquette fait passer sur l'Arduino Uno ; on ne peut plus prendre une autre carte ensuite
    for c in ('microbit', 'seeed'):
        pg.check('input[name="montageMode"][value="libre"]'); pg.evaluate("c=>VB_TEST.choisirCarte(c)", c); assert pg.evaluate("VB_TEST.board()") == c
        pg.check('input[name="montageMode"][value="maquette"]'); pg.select_option('#maquetteSel', 'abribus'); assert pg.evaluate("VB_TEST.board()") == 'uno' and len(noms()) == 6 and 'Arduino Uno choisie' in pg.inner_text('#wiringMsg')
        pg.evaluate("c=>VB_TEST.choisirCarte(c)", c); assert pg.evaluate("VB_TEST.board()") == 'uno' and 'mode Libre' in pg.inner_text('#wiringMsg')
    pg.check('input[name="montageMode"][value="scene"]'); pg.check('input[name="sceneBoard"][value="maquette"]')
    assert pg.locator('#maquetteSel option[value="abribus"]').count() == 0  # écran LCD pas pris en charge par la scène
    assert not err, err
    b.close(); print('Maquette abribus : conforme')
