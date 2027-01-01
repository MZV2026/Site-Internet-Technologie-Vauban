# Plusieurs points, image au survol, mètre : python3 maquette-designer/tests/test-metre.py maquette-designer/index.html /tmp/sortie
import sys, pathlib, http.server, threading, functools
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
racine = pathlib.Path(sys.argv[1]).resolve().parents[1]; srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(racine))); threading.Thread(target=srv.serve_forever, daemon=True).start()
W = "http://127.0.0.1:%d/" % srv.server_port; out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True); err = []; ko = []
def ok(nom, v): print(("✓ " if v else "✗ ") + nom); v or ko.append(nom)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); pg = b.new_page(viewport={"width": 1536, "height": 800}); pg.add_init_script("try{localStorage.setItem('vm-autres','1')}catch(e){}"); pg.on("pageerror", lambda e: err.append(str(e))); pg.on("console", lambda m: err.append(m.text) if m.type == "error" and "ERR_" not in m.text else None)
    pg.add_init_script("try{localStorage.setItem('vm-persp-petit','1')}catch(e){}"); pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith(W) else r.continue_()); pg.goto(W + "maquette-designer/index.html"); E = pg.evaluate
    def ec(x, y): return E("([x,y])=>{const s=document.querySelector('#plan'),p=s.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(s.getScreenCTM());return [q.x,q.y]}", [x, y])
    def clic(x, y, ctrl=False):
        pg.mouse.move(*ec(x, y)); pg.wait_for_timeout(20); ctrl and pg.keyboard.down("Control"); pg.mouse.click(*ec(x, y)); ctrl and pg.keyboard.up("Control"); pg.wait_for_timeout(20)
    def glisse(a, c, ctrl=False):
        ctrl and pg.keyboard.down("Control"); pg.mouse.move(*ec(*a)); pg.mouse.down(); q = ec(*c); pg.mouse.move(q[0] - 9, q[1] - 9, steps=5); pg.mouse.move(*q, steps=3); pg.mouse.up(); ctrl and pg.keyboard.up("Control"); pg.wait_for_timeout(40)
    P = lambda: [(q["x"], q["y"]) for q in E("MD_TEST.state().chassis.pts||[]")]; n = lambda: E("MD_TEST.ptsChoisis().length"); photo = lambda f: (pg.wait_for_timeout(250), pg.screenshot(path=str(out / (f + ".png")))); pan = lambda: pg.inner_text("#selPanel")
    # 1. plusieurs points
    pg.select_option("#tpl", "dessin")
    for q in ((0, 0), (80, 0), (80, 40), (200, 40), (200, 100), (80, 100), (80, 140), (0, 140), (0, 0)): clic(*q)
    clic(200, 40); clic(200, 100, True); ok("Ctrl + clic : 2 points", n() == 2 and "2 points" in pan()); photo("1-points"); glisse((200, 40), (220, 40)); ok("ils se déplacent ensemble", P()[3:5] == [(220, 40), (220, 100)]); ok("toujours choisis", n() == 2)
    pg.locator("#plan").focus(); pg.keyboard.press("ArrowLeft"); ok("flèches", P()[3:5] == [(219, 40), (219, 100)]); pg.keyboard.press("Control+z"); clic(220, 40, True); ok("Ctrl + clic retire un point", n() == 1)
    E("MD_TEST.select('chassis')"); glisse((60, 20), (100, 120), True); ok("Ctrl + glisser : lasso de points", n() == 2); clic(80, 0, True); clic(80, 140, True); ok("on ajoute au lasso", n() == 4); glisse((80, 0), (90, 0)); ok("les 4 suivent", [P()[i][0] for i in (1, 2, 5, 6)] == [90] * 4); clic(90, 40); ok("simple clic : un seul", n() == 1)
    clic(90, 0); clic(220, 40, True); pg.click('[data-pts="y"]'); ok("aligner sur l'horizontale", P()[1][1] == P()[3][1]); pg.keyboard.press("Control+z"); m = len(P()); clic(90, 40); clic(90, 100, True); pg.locator("#plan").focus(); pg.keyboard.press("Delete"); ok("Suppr retire les deux", len(P()) == m - 2)
    # congé sur plusieurs points
    E("MD_TEST.setTemplate('vide')"); pg.select_option("#tpl", "dessin")
    for q in ((0, 0), (80, 0), (80, 40), (200, 40), (200, 100), (80, 100), (80, 140), (0, 140), (0, 0)): clic(*q)
    R = lambda: [round(2 * (q.get("r") or 0), 1) for q in E("MD_TEST.state().chassis.pts")]; clic(0, 0); clic(200, 40, True); clic(200, 100, True); clic(0, 140, True); ok("4 points", n() == 4); pg.click('[data-ptsd="20"]'); ok("congé Ø 20 sur les 4 d'un coup", R() == [20, 0, 0, 20, 20, 0, 0, 20] and n() == 4); photo("5-conges")
    pg.keyboard.press("Control+z"); ok("un seul Ctrl+Z", R() == [0] * 8); ok("sélection gardée", n() == 4); pg.select_option("#congeD", "10"); pg.click("#conger"); ok("bouton « Congé » : les points choisis", R() == [10, 0, 0, 10, 10, 0, 0, 10])
    pg.fill("[data-ptsr]", "300"); pg.press("[data-ptsr]", "Tab"); print("   au maximum :", R()); ok("trop grand : chacun à son maximum", all(v > 20 for v in (R()[0], R()[3], R()[4], R()[7])) and E("MD_TEST.problems().filter(q=>/contour|croise/i.test(q.msg)).length") == 0)
    pg.mouse.click(*ec(200, 40), button="right"); pg.wait_for_timeout(150); t = pg.inner_text("#menuPlan"); ok("clic droit : les 4 coins", "les 4 coins choisis" in t and n() == 4); photo("6-menu"); pg.locator("#menuPlan button", has_text="angle vif").click(); ok("remis à angle vif", R() == [0] * 8)
    E("MD_TEST.setTemplate('vide')"); clic(0, 0, True); clic(150, 0, True); ok("coins d'un rectangle simple", n() == 2 and E("MD_TEST.state().chassis.shape") == "libre")
    E("MD_TEST.setTemplate('dragster');MD_TEST.select(null)"); c = E("MD_TEST.state().comps.map(c=>[c.type,c.x,c.y,c.id])"); k = E("MD_TEST.state().comps.filter(c=>['uno','lipo45'].includes(c.type)).map(c=>{const L=MD_TEST.LIB[c.type];const r=c.rot%180;return [c.x+(r?L.h:L.w)/2,c.y+(r?L.w:L.h)/2]})"); clic(*k[0]); clic(*k[1], True); ok("Ctrl + clic : 2 composants", E("MD_TEST.choix().length") == 2)
    # 2. image au survol
    E("MD_TEST.select(null)"); pg.mouse.move(*ec(-20, -15)); pg.mouse.move(*ec(*k[0])); pg.wait_for_timeout(200); ok("pas tout de suite", pg.locator("#fiche").is_hidden()); pg.wait_for_timeout(1300); ok("image au survol du plan", pg.locator("#fiche canvas").is_visible()); photo("2-survol")
    pg.mouse.down(); ok("disparaît au clic", pg.locator("#fiche").is_hidden()); pg.mouse.up(); pg.uncheck("#imgOn"); pg.mouse.move(*ec(-20, -15)); pg.mouse.move(*ec(*k[0])); pg.wait_for_timeout(900); ok("désactivable", pg.locator("#fiche").is_hidden()); pg.check("#imgOn")
    pg.click('[data-etape="2"]'); pg.mouse.move(900, 780); vides = []; sheet = []
    for banque in ("libG", "libD"):
        pg.click('[data-banque="%s"]' % banque); pg.mouse.move(900, 780); pg.wait_for_timeout(300)
        for t in pg.locator("#%s [data-lib]" % banque).evaluate_all("l=>l.map(x=>x.dataset.lib)"):
            q = pg.locator('#%s [data-lib="%s"]' % (banque, t)); q.scroll_into_view_if_needed(); q.hover(); pg.wait_for_timeout(1050)
            f = pg.locator("#fiche figure").first
            if not f.is_visible(): vides.append(t); continue
            if pg.locator("#fiche canvas").count(): f.screenshot(path=str(out / ("img-" + t + ".png"))); sheet.append(t)
            pg.mouse.move(900, 780); pg.wait_for_timeout(330)
    ok("une image pour chaque composant", not vides); print("  images 3D :", len(sheet), "sans :", vides); (out / "liste.txt").write_text("\n".join(sheet))
    # 3. mètre
    E("MD_TEST.setTemplate('dragster');MD_TEST.select(null)"); w = E("MD_TEST.state().comps.filter(c=>MD_TEST.LIB[c.type].wheel).map(c=>{const L=MD_TEST.LIB[c.type];return [c.x,c.y,L.w,L.h]})"); a, d = w; pg.click("#metre"); clic(a[0] + 9, a[1] + 9); clic(d[0] + 12, d[1] + 8); L = E("MD_TEST.longMetre()"); t = pan(); print("  ", t.replace("\n", " | ")); ok("de centre à centre", abs(L - abs(a[1] - d[1])) < .02 and "De roue à roue" in t); photo("3-metre")
    ok("espace libre et hors tout", ("%g" % round(abs(a[1] - d[1]) - a[3], 2)).replace(".", ",") in t and ("%g" % round(abs(a[1] - d[1]) + a[3], 2)).replace(".", ",") in t)
    clic(0, 0); clic(180, 100); t = pan(); ok("nouvelle mesure, oblique", "205,91" in t and "180" in t and "100" in t); photo("4-oblique"); av = E("JSON.stringify(MD_TEST.state())"); pg.keyboard.press("Escape"); ok("Échap arrête, rien n'a bougé", not E("!!MD_TEST.metre()") and E("JSON.stringify(MD_TEST.state())") == av and pg.locator("#plan .metre").count() == 0); pg.locator("#plan").focus(); pg.keyboard.press("m"); ok("touche M", E("!!MD_TEST.metre()")); pg.click('[data-etape="1"]'); pg.click("#addTrait"); ok("le trait remplace le mètre", not E("!!MD_TEST.metre()"))
    print("KO :", ko, "erreurs :", err)
    for w_ in (1920, 1366, 1024, 768, 390): pg.set_viewport_size({"width": w_, "height": 768}); pg.wait_for_timeout(120); print(w_, "déborde" if E("document.documentElement.scrollWidth>innerWidth") else "ok", "barre", E("Math.round(document.querySelector('.barre').offsetHeight)"), "plan", E("Math.round(document.querySelector('#plan').getBoundingClientRect().height)"))
    b.close()
