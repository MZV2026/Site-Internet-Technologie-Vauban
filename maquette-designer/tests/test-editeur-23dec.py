# Repères pointillés, copier-coller, congés : python3 maquette-designer/tests/test-editeur-23dec.py maquette-designer/index.html /tmp/sortie
import sys, pathlib, json
from playwright.sync_api import sync_playwright
# page servie en adresse web locale : avec file://, Chrome perd parfois la mémoire du navigateur au rechargement
import http.server, threading, functools
class _H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self): # tous les onglets ouverts à la fois : ces tests portent sur l'outil, test-page.py sur la mise en page
        if not self.path.split("?")[0].endswith("maquette-designer/index.html"): return super().do_GET()
        t = (pathlib.Path(self.directory) / "maquette-designer/index.html").read_text().replace("</style>", "#panneaux>section[hidden],#panneaux .lib[hidden]{display:block!important;visibility:visible!important;position:static!important;height:auto!important;width:auto!important;pointer-events:auto!important}html,body,main{height:auto!important;display:block!important}.md:not(.fichier){display:block!important}.panneaux,.selbox,.vuebox{overflow:visible!important;max-height:none!important}#plan{height:600px!important}@media (min-width:1000px){.persp.haut:not(.petit) [data-cam]{display:inline-block!important}}.banques{position:static!important}</style>", 1).encode()
        self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.send_header("Content-Length", str(len(t))); self.end_headers(); self.wfile.write(t)
_racine = pathlib.Path(sys.argv[1]).resolve().parents[1]; _srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(_H, directory=str(_racine))); threading.Thread(target=_srv.serve_forever, daemon=True).start()
WEB = "http://127.0.0.1:%d/" % _srv.server_port; adresse = lambda f: WEB + str(pathlib.Path(f).resolve().relative_to(_racine))
page = pathlib.Path(sys.argv[1]).resolve(); out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); pg = b.new_page(viewport={"width": 1300, "height": 1000}, accept_downloads=True); err = []
    pg.add_init_script("try{localStorage.setItem('vm-persp-petit','1')}catch(e){}")
    pg.on("pageerror", lambda e: err.append(str(e))); pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith(WEB) else r.continue_()); pg.goto(adresse(page)); E = pg.evaluate
    def gab(k): E("k=>{MD_TEST.setTemplate(k);MD_TEST.select(null);document.querySelector('#plan').scrollIntoView({block:'center',behavior:'instant'})}", k); pg.wait_for_timeout(100)
    def ec(x, y): return E("([x,y])=>{const s=document.querySelector('#plan'),p=s.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(s.getScreenCTM());return [q.x,q.y]}", [x, y])
    def clic(x, y, **k): pg.mouse.click(*ec(x, y), **k)
    def glisse(a, c): pg.mouse.move(*ec(*a)); pg.mouse.down(); q = ec(*c); pg.mouse.move(q[0]-9, q[1]-9, steps=5); pg.mouse.move(*q, steps=3); pg.mouse.up()
    def vue(): E("document.querySelector('#plan').scrollIntoView({block:'center',behavior:'instant'})"); pg.wait_for_timeout(60)
    photo = lambda n, s="#plan": (pg.wait_for_timeout(200), pg.locator(s).screenshot(path=str(out / (n + ".png"))))
    rep = lambda: E("(MD_TEST.state().reperes||[]).map(e=>[e.g,e.x,e.y,e.w,e.h])"); menu = lambda: pg.locator("#menuPlan button").all_inner_texts(); pan = lambda: pg.inner_text("#selPanel").replace("\n", " | ")[:230]
    svg0 = lambda: E("MD_TEST.stl ? MD_TEST.stl().byteLength : 0")
    def fichiers():
        o = []
        for i in ("expSTL", "expSVG"):
            with pg.expect_download() as dl: pg.click("#" + i)
            o.append(pathlib.Path(dl.value.path()).read_bytes())
        return o
    # repères
    gab("vide"); f0 = fichiers(); pg.click("#addTrait"); vue(); clic(20, 20); clic(100, 60); print("trait en deux clics :", rep()); pg.click("#addTrait"); vue(); glisse((0, 80), (150, 80)); print("trait glissé :", rep()[-1], "|", pan())
    vue(); glisse((150, 80), (120, 80)); print("bout déplacé :", rep()[-1]); vue(); glisse((60, 80), (60, 90)); print("trait déplacé :", rep()[-1]); print("fichiers identiques avec les repères :", fichiers() == f0)
    pg.click("#addTrait"); pg.keyboard.press("Escape"); print("Échap :", pg.inner_text("#addTrait")); pg.click("#undo"); pg.click("#undo"); print("annulé :", rep()[-1])
    gab("sumo"); pg.click("#addMaxi"); print("cadre :", rep(), "|", pan()); photo("maxi-ok"); pg.fill('[data-rep="w"]', "160"); pg.press('[data-rep="w"]', "Tab"); pg.fill('[data-rep="h"]', "160"); pg.press('[data-rep="h"]', "Tab"); print("trop petit :", rep(), "|", pan()); photo("maxi-rouge")
    pg.reload(); print("gardé après rechargement :", rep()); print("autres problèmes :", E("MD_TEST.problems()"))
    # copier-coller
    gab("sumo"); n = E("MD_TEST.state().comps.length"); clic(115, 50, button="right"); print("menu :", menu()); photo("menu", "body"); pg.locator("#menuPlan button", has_text="Copier").click(); clic(150, 85, button="right"); print("menu ailleurs :", menu()); pg.locator("#menuPlan button", has_text="Coller").click()
    print("collé :", E("MD_TEST.state().comps.length") - n, E("(()=>{const c=MD_TEST.state().comps.slice(-1)[0];return [c.type,c.x,c.y]})()"), "sélectionné", E("MD_TEST.selected()===MD_TEST.state().comps.slice(-1)[0].id")); pg.keyboard.press("Control+c"); pg.keyboard.press("Control+v"); print("Ctrl C, Ctrl V :", E("MD_TEST.state().comps.length") - n); pg.keyboard.press("Control+z"); pg.keyboard.press("Control+z"); print("annulé :", E("MD_TEST.state().comps.length") == n)
    gab("vide"); clic(75, 50, button="right"); print("collé dans un autre projet :", menu()); pg.locator("#menuPlan button", has_text="Coller").click(); print("  ", E("MD_TEST.state().comps.map(c=>c.type)"))
    E("(()=>{MD_TEST.setTemplate('suiveur');const s=MD_TEST.state();MD_TEST.select(null)})()"); vue(); pg.keyboard.press("Control+a"); k = E("MD_TEST.state().comps.length"); pg.keyboard.press("Control+c"); pg.keyboard.press("Control+v"); print("tout copié :", E("MD_TEST.state().comps.length") == 2 * k)
    # congés
    ch = lambda: E("(()=>{const c=MD_TEST.state().chassis;return [c.shape,c.r,(c.pts||[]).map(p=>p.r)]})()")
    gab("vide"); clic(150, 0); print("coin :", E("MD_TEST.selected()"), pan()); pg.fill("[data-conge]", "30"); pg.press("[data-conge]", "Tab"); print("un coin Ø 30 :", ch(), pan()); photo("conge-un"); pg.click("[data-cgt]"); print("tous :", ch()); pg.click("#undo"); pg.click("#undo"); print("annulé :", ch())
    vue(); clic(0, 100, button="right"); print("menu du coin :", menu()); pg.locator("#menuPlan button", has_text="Ø 40").click(); print("Ø 40 :", ch())
    gab("vide"); pg.select_option("#congeD", "20"); pg.click("#conger"); print("bouton, tous les coins :", ch()); pg.select_option("#congeD", "0"); pg.click("#conger"); print("angle vif :", ch())
    E("MD_TEST.conge(0,500)"); print("limité :", ch(), E("MD_TEST.problems()")); gab("rond"); pg.click("#conger"); print("disque inchangé :", ch()[0]); gab("sumo"); vue(); clic(169, 1, button="right"); print("coin du sumo :", menu()[:3]); pg.keyboard.press("Escape")
    gab("sumo"); E("MD_TEST.conge(1,40)"); E("MD_TEST.conge(2,40)"); pg.click("#addMaxi"); photo("ensemble"); photo("outils", "#etape1")
    pg.set_viewport_size({"width": 390, "height": 800}); pg.wait_for_timeout(200); print("téléphone, débordement :", E("document.documentElement.scrollWidth-innerWidth")); print("erreurs :", err); b.close()
