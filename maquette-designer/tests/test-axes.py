# Axes des moteurs (vues de côté et de face, 3D), pile 9 V, batterie de secours : python3 maquette-designer/tests/test-axes.py maquette-designer/index.html /tmp/sortie
import sys, pathlib, http.server, threading, functools
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
racine = pathlib.Path(sys.argv[1]).resolve().parents[1]; srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(racine))); threading.Thread(target=srv.serve_forever, daemon=True).start()
W = "http://127.0.0.1:%d/" % srv.server_port; out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True); err = []; ko = []
def ok(nom, v): print(("✓ " if v else "✗ ") + nom); v or ko.append(nom)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); g = b.new_page(viewport={"width": 1536, "height": 800}); g.on("pageerror", lambda e: err.append(str(e))); g.on("console", lambda m: err.append(m.text) if m.type == "error" and "ERR_" not in m.text else None); g.route("**/*", lambda r: r.abort() if not r.request.url.startswith(W) else r.continue_()); g.goto(W + "maquette-designer/index.html"); E = g.evaluate
    n = 0
    for m in E("Object.keys(MD_TEST.LIB).filter(k=>MD_TEST.LIB[k].axe&&!MD_TEST.LIB[k].cache)"):
        for rot in (0, 90, 180, 270):
            for face in ("dessus", "dessous"):
                E("([m,r,f])=>{MD_TEST.setTemplate('vide');const c=MD_TEST.addComp(m);c.rot=r;c.face=f;c.x=30;c.y=30;MD_TEST.select(c.id)}", [m, rot, face])
                for v in ("De côté", "De face"):
                    g.get_by_role("button", name=v, exact=True).click(); k = g.locator("#vue .axem"); n += 1
                    if not k.count() or "NaN" in g.inner_html("#vue"): ko.append((m, rot, face, v, k.count()))
    ok("axe visible partout (%d vues)" % n, not ko)
    for t in ("dragster", "sumo", "deuxroues", "voiture"):
        E("t=>{MD_TEST.setTemplate(t);MD_TEST.select(null)}", t); g.get_by_role("button", name="De face", exact=True).click(); g.wait_for_timeout(400); g.locator("#vue").screenshot(path=str(out / (t + ".png")))
    g.click('[data-etape="2"]'); E("MD_TEST.setTemplate('vide')")
    for k, h in (("pile9", 17.5), ("secours", 21)): g.press('[data-lib="%s"]' % k, "Enter"); ok(k + " ajoutée", E("k=>MD_TEST.state().comps.some(c=>c.type===k)", k) and E("k=>!!MD_TEST.lienDe(k)", k))
    E("(()=>{const c=MD_TEST.state().comps;c[0].x=60;c[0].y=10;c[0].rot=0;c[1].x=35;c[1].y=60;c[1].rot=0;MD_TEST.select(c[1].id)})()"); g.wait_for_timeout(700); g.screenshot(path=str(out / "batteries.png")); print("KO :", ko, "erreurs :", err); b.close()
