"""Fenêtre de l'élément sélectionné et fils du G16 : python3 tests/test-fenetre-element.py index.html /tmp/sortie"""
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
    g.goto("http://127.0.0.1:%d/maquette-designer/index.html" % srv.server_port); E = g.evaluate; T = lambda: g.locator("#selTitre").inner_text(); P = lambda: g.locator("#selPanel").inner_text()
    E("()=>{MD_TEST.setTemplate('suiveur');MD_TEST.select(MD_TEST.state().comps.find(c=>c.type==='supg16').id)}"); ok("le nom est dans le titre", "G16" in T(), T()); ok("garde au sol de la roue montée", "11,3" in P() and "Ø 64" not in P(), P()[:120]); ok("X et Y visibles sans défiler", E("()=>{const a=document.querySelector('[data-edit=y]').getBoundingClientRect(),b=document.getElementById('selPanel').getBoundingClientRect();return a.bottom<=b.bottom}"))
    g.click(".fichetech summary"); ok("fiche technique", "Ø 64" in P() and "Télécharger le support" in P()); E("()=>MD_TEST.select(MD_TEST.state().comps.find(c=>c.type==='uno').id)"); ok("la fiche reste ouverte d'un élément à l'autre", g.locator(".fichetech").get_attribute("open") is not None and "68,6" in P()); g.click(".fichetech summary"); E("()=>MD_TEST.select(null)"); ok("rien de choisi", T() == "Élément sélectionné")
    f = lambda: g.locator("#plan .fils path").count(); E("()=>{MD_TEST.setTemplate('vide');MD_TEST.select(MD_TEST.addComp('g16').id)}"); ok("fils dessinés", f() == 2); g.click("[data-prise]"); ok("prise soudée : plus de fils, place gardée", f() == 0 and g.locator("#plan .fils rect").count() == 1); g.screenshot(path=out + "/prise.png")
    larges = lambda: E("[...document.querySelectorAll('#selPanel input[type=number]')].every(i=>i.offsetWidth>=60)")
    for i in ("#addLigne", "#addMaxi"): g.click(i); ok(i + " : cases assez larges", larges())
    for i in ("#addSlot", "#addHole"): g.locator(i).press("Enter"); ok(i + " : cases assez larges", larges()); g.screenshot(path=out + "/%s.png" % i[1:])
    E("()=>MD_TEST.select(MD_TEST.state().comps[0].id)")
    h0 = E("document.getElementById('selPanel').clientHeight"); g.click("#selPlein"); h1 = E("document.getElementById('selPanel').clientHeight"); ok("agrandir", h1 > 2 * h0 and not g.locator("#vue").is_visible(), (h0, h1)); g.click("#selPlein"); g.wait_for_timeout(300); ok("réduire", E("document.getElementById('selPanel').clientHeight") == h0 and g.locator("#vue").is_visible())
    for w, h in ((1920, 1080), (1366, 768), (1024, 700), (820, 1100), (390, 800)): g.set_viewport_size({"width": w, "height": h}); ok("%d : pas de débordement" % w, E("document.documentElement.scrollWidth<=innerWidth") and E("(()=>{const p=document.getElementById('selPanel');return p.scrollWidth<=p.clientWidth+1})()"))
    b.close()
print("KO :", KO, "erreurs :", err); sys.exit(bool(KO or err))
