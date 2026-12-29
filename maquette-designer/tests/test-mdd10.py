# Arduino Uno + shield de puissance MDD10 : python3 maquette-designer/tests/test-mdd10.py maquette-designer/index.html /tmp/sortie
import sys, pathlib, http.server, threading, functools
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
racine = pathlib.Path(sys.argv[1]).resolve().parents[1]; srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(racine))); threading.Thread(target=srv.serve_forever, daemon=True).start()
W = "http://127.0.0.1:%d/" % srv.server_port; out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True); err = []; ko = []
def ok(nom, v): print(("✓ " if v else "✗ ") + nom); v or ko.append(nom)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); g = b.new_page(viewport={"width": 1536, "height": 800}); g.on("pageerror", lambda e: err.append(str(e))); g.route("**/*", lambda r: r.abort() if not r.request.url.startswith(W) else r.continue_()); g.goto(W + "maquette-designer/index.html"); E = g.evaluate
    g.click('[data-etape="2"]'); t = g.locator("#libG [data-lib]").evaluate_all("l=>l.map(x=>x.dataset.lib)"); ok("2 montages dans la bibliothèque", "unomdd" in t and "unomddg" in t and "unomddsup" not in t and "mddimg" not in t)
    trous = lambda: E("MD_TEST.plate().fixHoles.map(h=>[Math.round(h.x*100)/100,Math.round(h.y*100)/100]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])"); typ = lambda: E("MD_TEST.state().comps[0].type"); etage = lambda v: g.click('[data-etage-uno="%s"]' % v)
    E("MD_TEST.setTemplate('vide')"); g.press('[data-lib="uno"]', "Enter"); t0 = trous(); ok("4 trous", len(t0) == 4)
    for v, k in (("mdd", "unomdd"), ("mddg", "unomddg")):
        etage(v); ok(k + " : la carte et ses trous ne bougent pas", typ() == k and trous() == t0); g.wait_for_timeout(700); g.screenshot(path=str(out / (k + ".png")))
        print("  hauteur", E("k=>[MD_TEST.LIB[k].dessus,Math.max(...MD_TEST.LIB[k].pieces(0).map(q=>q[4]+q[5]))]", k), "encombrement", E("k=>[MD_TEST.LIB[k].w,MD_TEST.LIB[k].h]", k))
        g.click('[data-uno="sup"]'); ok(k + " sur le support", typ() == k + "sup"); g.wait_for_timeout(500); g.screenshot(path=str(out / (k + "sup.png"))); g.click('[data-uno="sup"]'); ok("support retiré", typ() == k and trous() == t0)
    etage("mdd"); etage(""); ok("retour à la Uno", typ() == "uno" and trous() == t0); etage("mdrv"); ok("contrôleur I2C", typ() == "unomdrv"); etage(""); ok("sans", typ() == "uno")
    g.wait_for_timeout(200); etage("mdd"); E("MD_TEST.setTemplate('dragster');MD_TEST.state().comps.filter(c=>c.type==='uno').forEach(c=>c.type='unomddg');MD_TEST.select(null)"); g.click('[data-etape="3"]'); g.wait_for_timeout(600); g.screenshot(path=str(out / "dragster.png")); print("  conseils :", g.inner_text("#conseils")[:200], "| alertes :", E("MD_TEST.problems().map(q=>q.msg)"))
    g.reload(); ok("projet relu", "unomddg" in E("MD_TEST.state().comps.map(c=>c.type)")); print("KO :", ko, "erreurs :", err); b.close()
