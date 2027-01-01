"""Réserve de 1 cm pour les câbles des moteurs, vue 3D en plein écran : python3 tests/test-cables-plein3d.py index.html /tmp/sortie"""
import sys, os, functools, threading, http.server
from playwright.sync_api import sync_playwright
page, out = os.path.abspath(sys.argv[1]), sys.argv[2]; os.makedirs(out, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=os.path.dirname(os.path.dirname(page)))); threading.Thread(target=srv.serve_forever, daemon=True).start()
KO, err = [], []
def ok(n, c, d=""): print("ok " if c else "KO ", n, d); c or KO.append(n)
M = ["fit0564", "g16", "wt751", "gm25nu", "gm25", "supfit", "supfitar", "supg16", "supg16ar", "supwt", "supwtar", "supgmar"]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); g = b.new_page(viewport={"width": 1440, "height": 900}); g.on("pageerror", lambda e: err.append(str(e))); E = None
    g.goto("http://127.0.0.1:%d/maquette-designer/index.html" % srv.server_port); E = g.evaluate
    n = lambda: E("MD_TEST.problems().filter(p=>/Sortie des câbles/.test(p.msg)).map(p=>p.msg)")
    def pose(l): E("l=>{MD_TEST.setTemplate('vide');l.forEach(([k,x,y,rot,face,prise])=>{const c=MD_TEST.addComp(k);Object.assign(c,{x,y,rot,face:face||'dessous'});if(prise)c.prise=true});MD_TEST.select(null)}", l)
    for k in M:
        L = E("k=>{const L=MD_TEST.LIB[k];return {w:L.w,h:L.h,f:L.fils}}", k); bx = L["f"]["x"] + L["f"]["w"] / 2 - 10; r = []
        for d in (5, 9, 11): pose([[k, 20, 10, 0], ["g_button", 20 + bx, 10 + L["h"] + d, 0]]); r.append(len(n()))
        pose([[k, 20, 10, 0], ["g_button", 20 + bx, 10 + L["h"] + 5, 0, "dessus"]]); r.append(len(n())); ok(k + " : 5 et 9 mm refusés, 11 mm accepté, autre face acceptée", r == [1, 1, 0, 0], r)
    pose([["g16", 20, 10, 0, 0, 1], ["g_button", 43, 40, 0]]); ok("G16 avec prise : réserve aussi sur le côté", len(n()) == 1, n())
    for t in ("deuxroues", "quatreroues", "rond", "suiveur", "dragster", "voiture", "sumo"): E("t=>{MD_TEST.setTemplate(t);MD_TEST.select(null)}", t); ok("gabarit " + t + " : rien dans les réserves", not n(), n())
    E("()=>{MD_TEST.setTemplate('dragster');MD_TEST.select(null)}"); g.wait_for_timeout(500); g.screenshot(path=out + "/1-dragster.png")
    # plein écran
    for natif in (True, False):
        m = "natif" if natif else "sans plein écran du navigateur"
        if not natif: E("()=>{document.querySelector('#persp').requestFullscreen=undefined}")
        g.click("#perspPlein"); g.wait_for_timeout(900); q = E("()=>{const c=document.querySelector('#vue3'),r=c.getBoundingClientRect(),p=document.querySelector('#persp').getBoundingClientRect();return {w:r.width,h:r.height,cw:c.width,ch:c.height,p:[p.x,p.y,p.width,p.height],i:[innerWidth,innerHeight],f:!!document.fullscreenElement}}")
        ok(m + " : la vue remplit l'écran", q["p"] == [0, 0] + q["i"] and q["w"] > 0.95 * q["i"][0] and q["h"] > 0.8 * q["i"][1] and abs(q["cw"] / q["ch"] - q["w"] / q["h"]) < 0.02 and q["f"] == natif, q); g.screenshot(path=out + "/2-plein-%s.png" % ("natif" if natif else "repli"))
        av = E("[MD_TEST.cam.lacet,MD_TEST.cam.zoom||1]"); g.mouse.move(600, 400); g.mouse.down(); g.mouse.move(700, 430, steps=4); g.mouse.up(); g.mouse.wheel(0, -300); g.wait_for_timeout(400); ap = E("[MD_TEST.cam.lacet,MD_TEST.cam.zoom||1]"); ok(m + " : tourner et zoomer", ap[0] != av[0] and ap[1] > av[1], (av, ap))
        k = E("MD_TEST.state().comps.length"); E("MD_TEST.select(MD_TEST.state().comps[0].id)"); g.keyboard.press("Delete"); ok(m + " : Suppr n'efface rien", E("MD_TEST.state().comps.length") == k)
        g.keyboard.press("Escape") if not natif else g.click("#perspPlein"); g.wait_for_timeout(700); q = E("()=>{const c=document.querySelector('#vue3');return [c.width,c.height,document.querySelector('#persp').classList.contains('grand'),!!document.fullscreenElement]}"); ok(m + " : retour au plan", q == [680, 480, False, False], q)
    ms = E("()=>{const c=document.createElement('canvas');c.width=1600;c.height=1000;const t=performance.now();VM3D.rendre(c,MD_TEST.solides(),MD_TEST.cam);return performance.now()-t}"); print("image 1600 × 1000 : %.0f ms" % ms)
    b.close()
print("KO :", KO, "erreurs :", err); sys.exit(bool(KO or err))
