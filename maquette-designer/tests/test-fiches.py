# Fiches des composants : python3 maquette-designer/tests/test-fiches.py maquette-designer/index.html /tmp/sortie
import sys, pathlib, http.server, threading, functools
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
racine = pathlib.Path(sys.argv[1]).resolve().parents[1]; srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(racine))); threading.Thread(target=srv.serve_forever, daemon=True).start()
W = "http://127.0.0.1:%d/" % srv.server_port; out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True); err = []; manque = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); pg = b.new_page(viewport={"width": 1536, "height": 730}); pg.on("pageerror", lambda e: err.append(str(e))); pg.on("response", lambda r: manque.append(r.url) if r.status >= 400 else None)
    pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith(W) else r.continue_()); pg.goto(W + "maquette-designer/index.html"); E = pg.evaluate
    T = E("Object.entries(MD_TEST.LIB).filter(([k,l])=>!l.cache).map(([k,l])=>[k,!!MD_TEST.lienDe(k),MD_TEST.imageDe(k)?MD_TEST.imageDe(k).u:''])"); print(len(T), "composants, avec lien :", sum(t[1] for t in T), ", avec image :", sum(bool(t[2]) for t in T)); print("sans lien :", [t[0] for t in T if not t[1]])
    print("images absentes :", [t[2] for t in T if t[2] and not (racine / "maquette-designer" / t[2]).exists()])
    pg.click('[data-etape="2"]')
    for banque, k in (("libG", "g_ultra"), ("libG", "unosup"), ("libD", "supwtar"), ("libD", "ligne5"), ("libG", "ligne5"), ("libD", "wheel42"), ("libG", "lame150"), ("libD", "lame150")):
        pg.click('[data-banque="%s"]' % banque); q = pg.locator('#%s [data-lib="%s"]' % (banque, k))
        if not q.count(): continue
        q.scroll_into_view_if_needed(); pg.mouse.move(5, 5); pg.wait_for_timeout(350); q.hover(); pg.wait_for_timeout(700); r = E("(()=>{const r=document.querySelector('#fiche').getBoundingClientRect();return [r.left>=0,r.top>=0,r.right<=innerWidth,r.bottom<=innerHeight]})()"); print(k, pg.locator("#fiche").is_visible(), all(r), pg.locator("#fiche a").count()); pg.screenshot(path=str(out / (k + ".png")))
    pg.locator("#fiche").hover(); pg.wait_for_timeout(500); print("reste ouverte quand on va dessus :", pg.locator("#fiche").is_visible()); pg.mouse.move(900, 400); pg.wait_for_timeout(500); print("se ferme :", not pg.locator("#fiche").is_visible())
    n = E("MD_TEST.state().comps.length"); q.press("Enter"); print("Entrée : ajouté et fermée :", E("MD_TEST.state().comps.length") - n, not pg.locator("#fiche").is_visible()); print("panneau :", pg.locator("#selPanel a").count()); print("manquants :", manque, "erreurs :", err); b.close()
