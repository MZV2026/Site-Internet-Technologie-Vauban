"""Poignées des découpes et de la ligne noire, ouverture déplacée à la souris, perçages et découpes au pointeur : python3 tests/test-poignees.py index.html /tmp/sortie"""
import sys, os, functools, threading, http.server
from playwright.sync_api import sync_playwright
page, out = os.path.abspath(sys.argv[1]), sys.argv[2]; os.makedirs(out, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=os.path.dirname(os.path.dirname(page)))); threading.Thread(target=srv.serve_forever, daemon=True).start()
KO, err = [], []
def ok(n, c, d=""): print("ok " if c else "KO ", n, d); c or KO.append(n)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); g = b.new_page(viewport={"width": 1440, "height": 900}); g.on("pageerror", lambda e: err.append(str(e)))
    g.goto("http://127.0.0.1:%d/maquette-designer/index.html" % srv.server_port); E = g.evaluate; M = g.mouse
    def ecran(x, y): return E("([x,y])=>{const m=document.getElementById('plan').getScreenCTM();return [m.a*x+m.e,m.d*y+m.f]}", [x, y])
    def glisse(a, d): M.move(*a); M.down(); M.move(a[0] + d[0] / 2, a[1] + d[1] / 2, steps=3); M.move(a[0] + d[0], a[1] + d[1], steps=3); M.up()
    def centre(s): q = g.locator(s).first.bounding_box(); return [q["x"] + q["width"] / 2, q["y"] + q["height"] / 2]
    st = lambda: E("MD_TEST.state()"); ech = lambda: E("document.getElementById('plan').getScreenCTM().a")
    # ligne noire
    E("()=>{MD_TEST.setTemplate('suiveur');MD_TEST.select(null)}"); g.click("#addLigne"); L = lambda: st()["reperes"][0]
    glisse(centre('[data-poig="ep"]'), (0, 15 * ech())); ok("poignée : ligne élargie de 30 mm", abs(L()["ep"] - 49) <= 1, L()["ep"]); g.screenshot(path=out + "/1-ligne.png")
    glisse(centre('[data-poig="ep"]'), (0, -19.5 * ech())); ok("puis rétrécie à 10 mm", abs(L()["ep"] - 10) <= 1, L()["ep"])
    g.locator('[data-rep="ep"]').click(); g.keyboard.press("Control+a"); g.keyboard.type("25"); M.click(*ecran(60, 130)); ok("valeur tapée puis clic sur le plan", L()["ep"] == 25, L()["ep"]); E("MD_TEST.select(null)")
    y0 = L()["y"]; a = ecran(-10, y0 + 9); M.move(*a); glisse(a, (0, 20 * ech())); ok("la bande se prend ailleurs que sur son axe", abs(L()["y"] - y0 - 20) <= 5, L()["y"]); g.keyboard.press("Control+z"); ok("annuler", L()["y"] == y0)
    # ouverture des câbles
    E("()=>{MD_TEST.setTemplate('suiveur');MD_TEST.select(null)}"); o = E("MD_TEST.ouvertures()[0]"); n = len(st()["slots"]); glisse(centre("[data-ouvid]"), (-15 * ech(), 10 * ech())); s = st()["slots"]
    ok("ouverture déplacée à la souris", len(s) == n + 1 and E("MD_TEST.ouvertures().length") == 0 and abs(s[-1]["x"] - o["x"] + 15) < 5 and abs(s[-1]["y"] - o["y"] - 10) < 5, (o, s[-1])); g.screenshot(path=out + "/2-ouverture.png")
    a = s[-1]; glisse(centre('[data-poig="se"]'), (6 * ech(), 4 * ech())); z = st()["slots"][-1]; ok("coin tiré : coin opposé fixe", z["x"] == a["x"] and z["y"] == a["y"] and abs(z["w"] - a["w"] - 6) <= 1 and abs(z["h"] - a["h"] - 4) <= 1, z)
    glisse(centre('[data-poig="o"]'), (-5 * ech(), 0)); y = st()["slots"][-1]; ok("côté gauche tiré", abs(y["x"] + y["w"] - z["x"] - z["w"]) < 0.02 and abs(y["w"] - z["w"] - 5) <= 1 and y["h"] == z["h"], y)
    glisse(centre('[data-poig="e"]'), (-90 * ech(), 0)); ok("jamais moins de 2 mm", st()["slots"][-1]["w"] == 2); g.keyboard.press("Control+z"); ok("annuler la taille", st()["slots"][-1]["w"] == y["w"])
    # au pointeur
    E("()=>{MD_TEST.setTemplate('vide');MD_TEST.select(null)}"); g.click("#addSlot"); ok("découpe tenue, rien de posé", len(st()["slots"]) == 0 and E("!document.getElementById(\"porte\").hidden")); g.screenshot(path=out + "/3-tenue.png")
    q = ecran(50, 40); M.move(*q, steps=5); g.keyboard.press("r"); M.move(q[0] + 2, q[1], steps=2); g.screenshot(path=out + "/4-plan.png"); M.down(); M.up(); s = st()["slots"]; ok("découpe posée, tournée, centrée sous le pointeur", len(s) == 1 and s[0]["w"] == 10 and s[0]["h"] == 30 and abs(s[0]["x"] + 5 - 50) <= 3 and abs(s[0]["y"] + 15 - 40) <= 3, s); ok("poignées visibles", g.locator("[data-poig]").count() == 8); g.screenshot(path=out + "/5-posee.png")
    g.click("#addHole"); q = ecran(100, 60); M.move(*q, steps=5); M.down(); M.up(); h = st()["holes"]; ok("perçage posé sous le pointeur", len(h) == 1 and abs(h[0]["x"] - 100) <= 3 and abs(h[0]["y"] - 60) <= 3, h)
    g.click("#addHole"); M.move(*ecran(20, 20), steps=4); g.keyboard.press("Escape"); ok("Échap : rien d'ajouté", len(st()["holes"]) == 1); g.click("#addSlot"); M.click(700, 30); ok("clic hors du plan : rien d'ajouté", len(st()["slots"]) == 1)
    g.keyboard.press("Control+z"); g.keyboard.press("Control+z"); ok("annuler les deux poses", not st()["holes"] and not st()["slots"]); g.locator("#addHole").press("Enter"); ok("au clavier : au centre", len(st()["holes"]) == 1)
    t = b.new_context(viewport={"width": 820, "height": 1100}, has_touch=True).new_page(); t.goto(g.url); t.evaluate("()=>MD_TEST.setTemplate('vide')"); t.tap("#addSlot"); ok("au doigt : au centre", t.evaluate("MD_TEST.state().slots.length") == 1)
    b.close()
print("KO :", KO, "erreurs :", err); sys.exit(bool(KO or err))
