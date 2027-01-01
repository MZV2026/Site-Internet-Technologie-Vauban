# Plaque dessinée dès le départ, effacer la plaque, refaire, milieux et centres : python3 maquette-designer/tests/test-editeur-28dec.py maquette-designer/index.html /tmp/sortie
import sys, pathlib, http.server, threading, functools
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
racine = pathlib.Path(sys.argv[1]).resolve().parents[1]; srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(racine))); threading.Thread(target=srv.serve_forever, daemon=True).start()
W = "http://127.0.0.1:%d/" % srv.server_port; out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True); err = []; ko = []
def ok(nom, v): print(("✓ " if v else "✗ ") + nom); v or ko.append(nom)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); pg = b.new_page(viewport={"width": 1536, "height": 730}); pg.on("pageerror", lambda e: err.append(str(e)))
    pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith(W) else r.continue_()); pg.goto(W + "maquette-designer/index.html"); E = pg.evaluate
    def ec(x, y): return E("([x,y])=>{const s=document.querySelector('#plan'),p=s.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(s.getScreenCTM());return [q.x,q.y]}", [x, y])
    def clic(x, y, **k): pg.mouse.move(*ec(x, y)); pg.wait_for_timeout(30); pg.mouse.click(*ec(x, y), **k); pg.wait_for_timeout(30)
    st = lambda: E("JSON.parse(JSON.stringify(MD_TEST.state()))"); photo = lambda n: (pg.wait_for_timeout(250), pg.screenshot(path=str(out / (n + ".png")))); dis = lambda i: pg.locator("#" + i).is_disabled()
    forme = lambda: [(q["x"], q["y"]) for q in st()["chassis"].get("pts", [])]
    # 1. nouvelle plaque dessinée
    avant = st(); pg.select_option("#tpl", "dessin"); photo("1-neuf-vide"); ok("rien n'est perdu tant que le tracé n'est pas fini", st() == avant); ok("plaque et composants cachés", pg.locator("#plan [data-kind]").count() == 0); ok("export bloqué", E("document.querySelector('#expSTL').disabled"))
    pg.click("#trNon"); ok("revenir à mon projet", st() == avant and pg.locator("#plan [data-kind=comp]").count() > 0)
    pg.select_option("#tpl", "dessin")
    for q in ((0, 0), (120, 0), (150, 40), (120, 80)): clic(*q)
    pg.keyboard.press("Control+z"); ok("Ctrl+Z enlève le dernier point", E("MD_TEST.trace().pts.length") == 3); pg.keyboard.press("Control+y"); ok("Ctrl+Y le remet", E("MD_TEST.trace().pts.length") == 4); pg.click("#undo"); pg.click("#refaire"); ok("les boutons aussi", E("MD_TEST.trace().pts.length") == 4)
    clic(0, 80); photo("2-neuf-trace"); clic(0, 0); s = st(); ok("plaque dessinée, projet neuf", forme() == [(0, 0), (120, 0), (150, 40), (120, 80), (0, 80)] and not s["comps"] and s["chassis"]["L"] == 150); photo("3-neuf-fini")
    pg.click("#undo"); ok("annuler rend l'ancien projet", len(st()["comps"]) == len(avant["comps"])); ok("refaire possible", not dis("refaire")); pg.click("#refaire"); ok("refaire rend la plaque", forme()[2] == (150, 40) and dis("refaire"))
    # 2. effacer la plaque
    E("MD_TEST.setTemplate('deuxroues')"); pg.locator("#addHole").press("Enter"); E("MD_TEST.select(null)"); n = len(st()["comps"]); clic(110, 12); ok("clic sur la plaque : sélectionnée", E("MD_TEST.selected()") == "chassis"); ok("Supprimer actif", not dis("del")); photo("4-plaque-choisie"); av = st()
    pg.click("#del"); photo("5-plaque-effacee"); ok("plaque enlevée, composants visibles", pg.locator("#plan [data-kind=chassis]").count() == 0 and pg.locator("#plan [data-kind=comp]").count() == n); pg.keyboard.press("Escape"); ok("Échap remet la plaque", st() == av and pg.locator("#plan [data-kind=chassis]").count() == 1 and E("document.querySelector('#shape').value") == av["chassis"]["shape"])
    clic(110, 12); pg.keyboard.press("Delete")
    for q in ((0, 0), (170, 0), (170, 120), (0, 120), (0, 0)): clic(*q)
    s = st(); ok("nouvelle plaque, composants gardés, perçages partis", s["chassis"]["L"] == 170 and len(s["comps"]) == n and not s["holes"]); pg.keyboard.press("Control+z"); ok("un seul Ctrl+Z rend tout", st() == av)
    pg.click("#effPlaque"); pg.select_option("#shape", "circle"); s = st(); ok("une forme toute faite remplace la plaque", s["chassis"]["shape"] == "circle" and len(s["comps"]) == n and not s["holes"] and pg.locator("#trBar").is_hidden())
    # 3. refaire
    E("MD_TEST.setTemplate('vide')"); ok("rien à refaire après une nouvelle action", dis("refaire")); pg.locator("#addHole").press("Enter"); pg.locator("#addSlot").press("Enter"); pg.click("#undo"); pg.click("#undo"); pg.click("#refaire"); ok("un pas", (len(st()["holes"]), len(st()["slots"])) == (1, 0)); clic(20, 20); ok("choisir un élément ne vide pas « refaire »", not dis("refaire"))
    q = st()["holes"][0]; clic(q["x"], q["y"]); ok("cliquer un perçage non plus", not dis("refaire")); pg.keyboard.press("Control+Shift+z"); ok("Ctrl+Maj+Z", len(st()["slots"]) == 1); pg.click("#undo"); pg.locator("#addHole").press("Enter"); ok("une modification le vide", dis("refaire"))
    # 4. milieux et centres
    E("MD_TEST.setTemplate('vide')"); pg.click("#addMaxi"); s = st()["reperes"][0]; x, y, w, h = s["x"], s["y"], s["w"], s["h"]; E("([w,h])=>{const e=MD_TEST.state().reperes[0];e.w=w;e.h=h;MD_TEST.select(e.id)}", [w + 3, h + 5]); w += 3; h += 5; photo("6-cadre-choisi")
    k = 1 / E("document.querySelector('#plan').getScreenCTM().a"); pg.click("#addTrait"); pg.mouse.move(*ec(x + w / 2 + 4 * k, y + 5 * k)); photo("7-vise-milieu"); clic(x + w / 2 + 4 * k, y + 5 * k); pg.mouse.move(*ec(x + w / 2 + 5 * k, y + h + 12)); photo("8-axe"); clic(x + w / 2 + 5 * k, y + h + 12)
    t = st()["reperes"][1]; ok("axe : départ au milieu du côté", abs(t["x"] - (x + w / 2)) < 0.02 and abs(t["y"] - y) < 0.02); ok("axe bien vertical, dépasse le cadre", t["w"] == 0 and t["h"] > h); photo("9-axe-fini")
    pg.click("#addTrait"); clic(x + 3 * k, y + h / 2); clic(x + w - 3 * k, y + h / 2 + 4 * k); t = st()["reperes"][2]; ok("axe horizontal de milieu à milieu", abs(t["h"]) < 0.02 and abs(t["w"] - w) < 0.02)
    pg.click("#addTrait"); clic(x + 2 * k, y + h - 2 * k); clic(x + w / 2 + 3 * k, y + h / 2 - 3 * k); t = st()["reperes"][3]; ok("coin du cadre, puis centre", abs(t["w"] - w / 2) < 0.02 and abs(t["h"] + h / 2) < 0.02)
    E("MD_TEST.setTemplate('vide')"); pg.click("#addTrait"); clic(75 + 3 * k, 2 * k); clic(75, 50); t = st()["reperes"][0]; ok("milieu d'un côté et centre de la plaque", (t["x"], t["y"], t["w"], t["h"]) == (75, 0, 0, 50))
    pg.click("#addTrait"); pg.keyboard.press("Escape"); ok("aucune erreur", not err); print("KO :", ko, "erreurs :", err)
    for w_ in (1920, 1366, 1024, 768, 390):
        pg.set_viewport_size({"width": w_, "height": 768}); pg.wait_for_timeout(150); print(w_, "déborde" if E("document.documentElement.scrollWidth>innerWidth") else "ok", "barre", E("Math.round(document.querySelector('.barre').offsetHeight)"), "plan", E("Math.round(document.querySelector('#plan').getBoundingClientRect().height)"))
    b.close()
