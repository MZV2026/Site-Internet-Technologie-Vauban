"""Placement à la souris depuis la bibliothèque et photos réelles : python3 tests/test-pointeur.py index.html /tmp/sortie [dossier de photos pour l'aperçu]"""
import sys, os, functools, threading, http.server
from playwright.sync_api import sync_playwright
page, out = os.path.abspath(sys.argv[1]), sys.argv[2]; os.makedirs(out, exist_ok=True); photos = sys.argv[3] if len(sys.argv) > 3 else None
rac = os.path.dirname(os.path.dirname(page))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=rac)); threading.Thread(target=srv.serve_forever, daemon=True).start()
KO, err = [], []
def ok(n, c, d=""): print("ok " if c else "KO ", n, d); c or KO.append(n)
PX = b'<svg xmlns="http://www.w3.org/2000/svg" width="700" height="525"><rect width="700" height="525" fill="#cfe3f5"/></svg>'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); cx = b.new_context(viewport={"width": 1440, "height": 900}); g = cx.new_page(); g.add_init_script("try{localStorage.setItem('vm-autres','1')}catch(e){}"); g.on("pageerror", lambda e: err.append(str(e)))
    coupe = [False]
    def photo(r):
        f = photos and os.path.join(photos, os.path.basename(r.request.url))
        if coupe[0]: r.abort()
        elif f and os.path.exists(f): r.fulfill(path=f)
        else: r.fulfill(body=PX, content_type="image/svg+xml")
    cx.route("https://files.seeedstudio.com/**", photo)
    g.goto("http://127.0.0.1:%d/maquette-designer/index.html" % srv.server_port); E = g.evaluate; g.click('[data-etape="2"]')
    n = lambda: E("MD_TEST.state().comps.length"); der = lambda: E("MD_TEST.state().comps.slice(-1)[0]")
    def ecran(x, y): return E("([x,y])=>{const m=document.querySelector('#plan').getScreenCTM();return [m.e+x*m.a,m.f+y*m.d]}", [x, y])
    def va(x, y, s=6): g.mouse.move(*ecran(x, y), steps=s)
    def centre(c): return E("c=>{const L=MD_TEST.LIB[c.type],r=c.rot%180;return [c.x+(r?L.h:L.w)/2,c.y+(r?L.w:L.h)/2]}", c)
    def banque(q): g.click('[data-banque="%s"]' % q)
    E("MD_TEST.setTemplate('vide')"); ch = E("MD_TEST.state().chassis"); s0 = E("JSON.stringify(MD_TEST.state())"); banque("libG")
    g.click('[data-lib="g_light"]'); ok("au clic, rien n'est encore posé", n() == 0 and g.locator("#porte svg").is_visible() and g.locator("#porteAide").is_visible())
    r = g.locator('[data-lib="g_light"]').bounding_box(); g.mouse.move(r["x"] + 60, r["y"] - 60); g.screenshot(path=out + "/1-tenu.png")
    q = g.locator("#porte svg").bounding_box(); ok("l'image suit le pointeur", abs(q["x"] + q["width"] / 2 - r["x"] - 60) < 2, q)
    va(60, 50); ok("sur le plan, l'élément suit", n() == 1 and max(abs(a - b) for a, b in zip(centre(der()), (60, 50))) < 3 and not g.locator("#porte svg").is_visible(), centre(der())); g.screenshot(path=out + "/2-plan.png")
    g.mouse.move(r["x"] + 5, r["y"] + 5); ok("sorti du plan : plus dans le projet", n() == 0)
    va(70, 40); g.mouse.down(); g.mouse.up(); va(120, 80); ok("un clic pose, la suite ne bouge plus", n() == 1 and max(abs(a - b) for a, b in zip(centre(der()), (70, 40))) < 3 and E("MD_TEST.porte()") is None, centre(der()))
    g.keyboard.press("Control+z"); ok("un seul Annuler", E("JSON.stringify(MD_TEST.state())") == s0); g.keyboard.press("Control+y"); ok("Refaire", n() == 1); g.keyboard.press("Control+z")
    for nom, f in (("Échap", lambda: g.keyboard.press("Escape")), ("clic droit", lambda: g.mouse.click(*ecran(60, 50), button="right")), ("Ctrl+Z", lambda: g.keyboard.press("Control+z")), ("bouton Annuler", lambda: g.click("#undo", force=True))):
        E("MD_TEST.setTemplate('vide')"); g.click('[data-lib="g_light"]'); va(60, 50); f(); ok("renoncer : " + nom, E("JSON.stringify(MD_TEST.state())") == E("(MD_TEST.setTemplate('vide'),JSON.stringify(MD_TEST.state()))") and E("MD_TEST.porte()") is None and g.locator("#menuPlan").is_hidden())
    g.click('[data-lib="g_ultra"]'); va(60, 50); g.keyboard.press("r"); ok("R tourne", der()["rot"] == 90 and max(abs(a - b) for a, b in zip(centre(der()), (60, 50))) < 3, der()); g.mouse.down(); g.mouse.up()
    g.click('[data-lib="g_ultra"]'); g.click('[data-lib="g_button"]'); va(100, 50); g.mouse.down(); g.mouse.up(); ok("changer d'avis dans la liste", [c["type"] for c in E("MD_TEST.state().comps")] == ["g_ultra", "g_button"])
    g.locator('[data-lib="g_pot"]').scroll_into_view_if_needed(); r = g.locator('[data-lib="g_pot"]').bounding_box(); g.mouse.move(r["x"] + 20, r["y"] + 10); g.mouse.down(); va(40, 80, 12); g.mouse.up(); ok("tirer depuis la liste", der()["type"] == "g_pot" and n() == 3 and E("MD_TEST.porte()") is None)
    g.mouse.move(r["x"] + 20, r["y"] + 10); g.mouse.down(); g.mouse.move(r["x"] + 20, r["y"] + 80, steps=4); g.mouse.up(); ok("relâché hors du plan : rien", n() == 3 and E("MD_TEST.porte()") is None)
    banque("libD"); E("()=>{MD_TEST.setTemplate('vide');const m=MD_TEST.addComp('supfit');m.x=40;m.y=0;MD_TEST.select(null)}"); g.click('[data-lib="wheel42"]')
    m = E("()=>{const c=MD_TEST.state().comps[0],t=MD_TEST.montage({type:'wheel42'},c);return [t.cx,t.cy]}"); va(m[0] + 2, m[1] + 2); g.screenshot(path=out + "/3-roue.png"); g.mouse.down(); g.mouse.up()
    ok("la roue s'enclenche sur l'axe", E("()=>{const s=MD_TEST.state().comps;return !!MD_TEST.motorOf(s[1])}"), centre(der()))
    k = n(); g.press('[data-lib="wheel28"]', "Enter"); ok("au clavier : ajout direct", n() == k + 1)
    k = n(); E("MD_TEST.setTemplate('vide')"); tous = E("Object.keys(MD_TEST.LIB).filter(k=>!MD_TEST.LIB[k].cache)"); rate = []
    for t in tous:
        if not g.locator('[data-lib="%s"]' % t).is_visible(): banque("libG" if g.locator('#libG [data-lib="%s"]' % t).count() else "libD")
        E("MD_TEST.setTemplate('vide')"); g.click('[data-lib="%s"]' % t); va(90, 60, 3); g.mouse.down(); g.mouse.up()
        if n() != 1 or der()["type"] != t or E("MD_TEST.porte()") is not None: rate.append(t)
    ok("tous les éléments se posent (%d)" % len(tous), not rate, rate)
    # photos
    banque("libG"); g.mouse.move(700, 5); av = [t for t in tous if E("k=>!!MD_TEST.photoDe(k)", t)]; print("avec photo : %d ; sans : %d" % (len(av), len(tous) - len(av)), av)
    q = g.locator('[data-lib="g_light"]'); q.scroll_into_view_if_needed(); q.hover(); g.wait_for_timeout(1200); f = g.locator("#fiche .reelle"); ok("photo dans la fiche, avec crédit", f.count() == 1 and "CC BY-SA 4.0" in f.inner_text() and E("document.querySelector('#fiche .reelle img').naturalWidth>0")); g.locator("#fiche").screenshot(path=out + "/4-fiche.png")
    z = g.locator("#fiche").bounding_box(); ok("fiche entière à l'écran", z["y"] >= 0 and z["y"] + z["height"] <= 900, z)
    E("()=>{MD_TEST.setTemplate('vide');Object.assign(MD_TEST.addComp('g_ultra'),{x:60,y:40});MD_TEST.select(null)}"); g.mouse.move(700, 5); g.wait_for_timeout(400); va(75, 50); g.wait_for_timeout(1300); ok("photo au survol du plan", g.locator("#fiche .reelle").count() == 1); g.screenshot(path=out + "/5-survol.png")
    coupe[0] = True; g.mouse.move(700, 5); g.wait_for_timeout(400); q = g.locator('[data-lib="g_buzzer"]'); q.scroll_into_view_if_needed(); q.hover(); g.wait_for_timeout(1200); ok("sans réseau : la photo disparaît, la fiche reste", g.locator("#fiche .reelle").count() == 0 and g.locator("#fiche").is_visible())
    # tablette
    c2 = b.new_context(viewport={"width": 1024, "height": 768}, has_touch=True, is_mobile=True); t = c2.new_page(); t.add_init_script("try{localStorage.setItem('vm-autres','1')}catch(e){}"); t.on("pageerror", lambda e: err.append(str(e))); t.goto(g.url); t.tap('[data-etape="2"]'); t.evaluate("MD_TEST.setTemplate('vide')"); t.tap('[data-lib="g_light"]'); ok("au doigt : ajout direct", t.evaluate("MD_TEST.state().comps.length") == 1 and t.evaluate("MD_TEST.porte()") is None)
    b.close()
print("KO :", KO, "erreurs :", err); sys.exit(bool(KO or err))
