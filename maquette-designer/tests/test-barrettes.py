"""Barrettes 3 et 5 capteurs sans support, sous et sur le châssis : python3 tests/test-barrettes.py index.html /tmp/sortie"""
import sys, os, functools, threading, http.server
from playwright.sync_api import sync_playwright
page, out = os.path.abspath(sys.argv[1]), sys.argv[2]; os.makedirs(out, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=os.path.dirname(os.path.dirname(page)))); threading.Thread(target=srv.serve_forever, daemon=True).start()
KO, err = [], []
def ok(n, c, d=""): print("ok " if c else "KO ", n, d); c or KO.append(n)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); g = b.new_page(viewport={"width": 1440, "height": 900}); g.on("pageerror", lambda e: err.append(str(e))); g.on("console", lambda m: err.append(m.text) if "vue 3D" in m.text else None)
    g.goto("http://127.0.0.1:%d/maquette-designer/index.html" % srv.server_port); E = g.evaluate
    for k, n in (("ligne5", 12), ("ligne3nue", 18), ("mlinenue", 17)):
        E("k=>{MD_TEST.setTemplate('suiveur');const S=MD_TEST.state();S.comps=S.comps.filter(c=>c.type!=='ligne3');MD_TEST.addComp(k)}", k); I = lambda: g.locator("#selPanel").inner_text(); m = lambda: E("MD_TEST.problems().map(p=>p.msg)")
        ok(k + " dessous : entretoises", "entretoises rondes" in I() and E("MD_TEST.ouvertures().length") == 1, m()); print(E("MD_TEST.pieces().map(p=>p.nom+' '+p.fic)")); g.wait_for_timeout(700); g.screenshot(path=out + "/%s-dessous.png" % k)
        h = E("MD_TEST.state().comps.find(c=>c.id===MD_TEST.selected())"); e = E("([c])=>{const a=MD_TEST.LIB[c.type].holes.map(q=>MD_TEST.toWorld(c,q[0],q[1]));return Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])}", [h]); ok(k + " : écart des vis", abs(e - {"ligne5": 65, "ligne3nue": 60, "mlinenue": 43.5}[k]) < 0.01, e)
        E("()=>{const S=MD_TEST.state(),c=S.comps.find(c=>c.id===MD_TEST.selected());c.x=S.chassis.L-MD_TEST.LIB[c.type].h;MD_TEST.select(c.id)}")
        g.click("#flip"); ok(k + " dessus, capteurs sur la plaque : prévenu", any("dépassent du bord" in x for x in m()), m())
        E("n=>{const S=MD_TEST.state(),c=S.comps.find(c=>c.id===MD_TEST.selected());S.comps=S.comps.filter(k=>k.type!=='uno');c.x=S.chassis.L-MD_TEST.LIB[c.type].h+n;MD_TEST.select(c.id)}", n); ok(k + " avancée : à plat, capteurs devant le bord", "à plat" in I() and not any("dépassent du bord" in x for x in m()), (I()[-160:].replace("\n", " "), m()))
        for s, nom in ((0.45, "haut"), (-0.25, "bas")): E("s=>{MD_TEST.cam.site=s;MD_TEST.cam.lacet=0.9;MD_TEST.select(MD_TEST.selected())}", s); g.click("#perspPlein"); g.wait_for_timeout(900); g.screenshot(path=out + "/%s-%s.png" % (k, nom)); g.click("#perspPlein")
        g.screenshot(path=out + "/%s-plan.png" % k)
    g.click('[data-etape="2"]'); g.click('[data-banque="libG"]'); q = g.locator('[data-lib="ligne3nue"]'); q.scroll_into_view_if_needed(); ok("barrette 3 seule dans la liste", q.is_visible()); q.hover(); g.wait_for_timeout(1300); g.screenshot(path=out + "/liste.png")
    q = g.locator('[data-lib="mlinenue"]'); q.scroll_into_view_if_needed(); g.mouse.move(900, 780); g.wait_for_timeout(300); q.hover(); g.wait_for_timeout(1300); ok("Maker Line seule dans la liste", q.is_visible()); g.screenshot(path=out + "/liste-mk.png")
    b.close()
print("KO :", KO, "erreurs :", err); sys.exit(bool(KO or err))
