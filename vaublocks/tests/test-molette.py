# Test de la molette : fenêtres 2 (blocs) et 3 (code) déjà en haut (ou en bas) -> la page remonte (ou descend) ; sinon la fenêtre défile et la page ne bouge pas.
# Avec le vrai Blockly 12.3.1 (npm pack blockly@12.3.1, puis tar xzf).
# python3 vaublocks/tests/test-molette.py vaublocks/index.html dossier/package [chemin de Chrome]
import sys, pathlib
from playwright.sync_api import sync_playwright
pp = pathlib.Path(sys.argv[1]).resolve(); bl = pathlib.Path(sys.argv[2])
exe = sys.argv[3] if len(sys.argv) > 3 else "/usr/bin/google-chrome"
Y = "Math.round(scrollY)"
HAUT = "(()=>{const m=VBW.getMetricsManager();return Math.round(m.getViewMetrics().top-m.getScrollMetrics().top)})()"
ko = 0
def ok(nom, c, d=""):
    global ko; ko += not c; print("OK " if c else "KO ", nom, d)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe, args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1400, "height": 800}); err = []
    pg.on("pageerror", lambda e: err.append(str(e)))
    def route(r):
        u = r.request.url
        if "blockly@" in u: return r.fulfill(path=str(bl / u.split("blockly@12.3.1/")[1]))
        if u.startswith("http"): return r.fulfill(body="")
        r.continue_()
    pg.route("**/*", route); pg.goto(pp.as_uri()); pg.wait_for_timeout(1200)
    pg.evaluate("window.VBW=Blockly.getMainWorkspace()")
    pg.evaluate("""Blockly.serialization.workspaces.load({blocks:{languageVersion:0,blocks:[...Array(25)].map((_,i)=>({type:'math_number',x:40,y:40+i*80}))}},VBW)""")
    pg.wait_for_timeout(400)
    def page(): # bas des fenêtres 2 et 3 visible, page descendue
        pg.evaluate("window.scrollTo({top:document.getElementById('wsPanel').getBoundingClientRect().top+scrollY,behavior:'instant'})"); pg.wait_for_timeout(500)
        return pg.evaluate(Y)
    def sur(sel, dx=.5, dy=.5):
        r = pg.evaluate("s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left,r.top,r.width,r.height]}", sel)
        pg.mouse.move(r[0]+r[2]*dx, min(r[1]+r[3]*dy, 700))
    def roue(d, n=1):
        for _ in range(n): pg.mouse.wheel(0, d); pg.wait_for_timeout(40)
        pg.wait_for_timeout(700)
    # fenêtre 2
    y0 = page(); sur("#blocklyDiv", .7)
    pg.evaluate("(()=>{const m=VBW.getMetricsManager().getScrollMetrics();VBW.scroll(VBW.scrollX,-m.top)})()"); pg.wait_for_timeout(300)
    ok("fenêtre 2 : placée en haut", abs(pg.evaluate(HAUT)) <= 1, pg.evaluate(HAUT))
    roue(100); h = pg.evaluate(HAUT); ok("fenêtre 2, vers le bas : les blocs défilent, pas la page", h > 20 and pg.evaluate(Y) == y0, [h, pg.evaluate(Y)-y0])
    roue(100, 3); roue(-100); ok("fenêtre 2, vers le haut sans être en haut : la page ne bouge pas", pg.evaluate(Y) == y0, [pg.evaluate(HAUT), pg.evaluate(Y)-y0])
    for _ in range(40):
        if pg.evaluate(HAUT) <= 1: break
        pg.mouse.wheel(0, -100); pg.wait_for_timeout(30)
    pg.mouse.wheel(0, -100); pg.wait_for_timeout(500)
    ok("fenêtre 2 : arrivée en haut, le même élan ne fait pas partir la page", pg.evaluate(Y) == y0, pg.evaluate(Y)-y0)
    roue(-100, 2); ok("fenêtre 2 déjà en haut : la page remonte", pg.evaluate(Y) < y0-50, pg.evaluate(Y)-y0)
    y0 = page(); s0 = pg.evaluate("VBW.scale"); pg.keyboard.down("Control"); sur("#blocklyDiv", .7); roue(-100); pg.keyboard.up("Control")
    ok("Ctrl + molette : zoom, la page ne bouge pas", pg.evaluate("VBW.scale") != s0 and pg.evaluate(Y) == y0)
    # bibliothèque de blocs ouverte
    y0 = page(); pg.evaluate("VBW.getToolbox().selectItemByPosition(1)"); pg.wait_for_timeout(400)
    r = pg.evaluate("(()=>{const f=[...document.querySelectorAll('.blocklyFlyout')].map(e=>e.getBoundingClientRect()).find(r=>r.width>50);return f&&[f.left,f.top,f.width,f.height]})()")
    pg.mouse.move(r[0]+r[2]/2, r[1]+200); roue(-100, 2); ok("bibliothèque déjà en haut : la page remonte", pg.evaluate(Y) < y0-50, pg.evaluate(Y)-y0)
    pg.evaluate("VBW.getToolbox().clearSelection()")
    # fenêtre 3, code déplié
    pg.evaluate("document.getElementById('codeBox').open=true;document.getElementById('astuces').open=true"); y0 = page()
    S = "Math.round(document.querySelector('.side').scrollTop)"; pg.evaluate("document.querySelector('.side').scrollTop=0"); sur(".side", .5, .4)
    ok("fenêtre 3 : contenu plus haut que la colonne", pg.evaluate("(e=>e.scrollHeight>e.clientHeight+50)(document.querySelector('.side'))"))
    roue(100); ok("fenêtre 3, vers le bas : la colonne défile, pas la page", pg.evaluate(S) > 20 and pg.evaluate(Y) == y0, [pg.evaluate(S), pg.evaluate(Y)-y0])
    roue(-100, 2); ok("fenêtre 3, retour en haut : la page ne bouge pas", pg.evaluate(S) == 0 and pg.evaluate(Y) == y0, [pg.evaluate(S), pg.evaluate(Y)-y0])
    pg.wait_for_timeout(600); roue(-100, 2); ok("fenêtre 3 déjà en haut : la page remonte", pg.evaluate(Y) < y0-50, pg.evaluate(Y)-y0)
    # vers le bas : la page doit pouvoir descendre, on part du haut des fenêtres placé au milieu de l'écran
    def pageBas():
        pg.evaluate("window.scrollTo({top:document.getElementById('wsPanel').getBoundingClientRect().top+scrollY-350,behavior:'instant'})"); pg.wait_for_timeout(500)
        return pg.evaluate(Y)
    BAS = "(()=>{const m=VBW.getMetricsManager(),v=m.getViewMetrics(),c=m.getContentMetrics();return Math.round(v.top+v.height-c.top-c.height)})()"
    y0 = pageBas(); sur("#blocklyDiv", .7, .4)
    n = 0; vide = pg.evaluate("VBW.getMetricsManager().getViewMetrics().height/4")
    while pg.evaluate(BAS) < vide - 1 and n < 60: pg.mouse.wheel(0, 100); pg.wait_for_timeout(30); n += 1
    pg.mouse.wheel(0, 100); pg.wait_for_timeout(500)
    ok("fenêtre 2 : arrivée en bas, blocs encore visibles, la page ne bouge pas", 3 < n < 60 and pg.evaluate(Y) == y0, [n, pg.evaluate(BAS), pg.evaluate(Y)-y0])
    roue(100, 2); ok("fenêtre 2 déjà en bas : la page descend", pg.evaluate(Y) > y0+50, pg.evaluate(Y)-y0)
    y0 = pageBas(); sur("#blocklyDiv", .7, .4); h = pg.evaluate(HAUT); roue(-100); ok("fenêtre 2 en bas, vers le haut : les blocs défilent, pas la page", pg.evaluate(HAUT) < h and pg.evaluate(Y) == y0)
    pg.evaluate("VBW.getToolbox().selectItemByPosition(1)"); pg.wait_for_timeout(400); y0 = pageBas()
    r = pg.evaluate("(()=>{const f=[...document.querySelectorAll('.blocklyFlyout')].map(e=>e.getBoundingClientRect()).find(r=>r.width>50);return [f.left,f.top,f.width,f.height]})()")
    pg.mouse.move(r[0]+r[2]/2, r[1]+200); roue(100, 25); pg.wait_for_timeout(400); roue(100, 2)
    ok("bibliothèque déjà en bas : la page descend", pg.evaluate(Y) > y0+50, pg.evaluate(Y)-y0); pg.evaluate("VBW.getToolbox().clearSelection()")
    y0 = pageBas(); sur(".side", .5, .4); pg.evaluate("(e=>{e.scrollTop=e.scrollHeight-e.clientHeight-60})(document.querySelector('.side'))"); pg.wait_for_timeout(500)
    roue(100, 2); ok("fenêtre 3, arrivée en bas : la page ne bouge pas", pg.evaluate(Y) == y0, pg.evaluate(Y)-y0)
    roue(100, 2); ok("fenêtre 3 déjà en bas : la page descend", pg.evaluate(Y) > y0+50, pg.evaluate(Y)-y0)
    # programme court, puis vide : la page suit dans les deux sens
    for nom, blocs in (("court", "[{type:'math_number',x:40,y:40}]"), ("vide", "[]")):
        pg.evaluate("Blockly.serialization.workspaces.load({blocks:{languageVersion:0,blocks:"+blocs+"}},VBW);(()=>{const m=VBW.getMetricsManager().getScrollMetrics();VBW.scroll(VBW.scrollX,-m.top)})()"); pg.wait_for_timeout(400)
        y0 = pageBas(); sur("#blocklyDiv", .7, .4); roue(100, 2); y1 = pg.evaluate(Y); roue(-100, 2)
        ok("programme "+nom+" : la page descend puis remonte", y1 > y0+50 and pg.evaluate(Y) < y1-50, [y1-y0, pg.evaluate(Y)-y1])
    err = [e for e in err if "is already registered" not in e]  # message de Blockly déjà présent avant ce test (blocs chargés deux fois)
    ok("aucune erreur JavaScript", not err, err[:3]); b.close()
sys.exit(ko > 0)
