# Masquer un composant, perçage aimanté, côté redessiné, robot sans roues, gabarit sumo : python3 maquette-designer/tests/test-remarques-22dec.py maquette-designer/index.html /tmp/sortie
import sys, pathlib
from playwright.sync_api import sync_playwright
page = pathlib.Path(sys.argv[1]).resolve(); out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); pg = b.new_page(viewport={"width": 1300, "height": 1000}); err = []
    pg.on("pageerror", lambda e: err.append(str(e))); pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith("file:") else r.continue_()); pg.goto(page.as_uri())
    E = pg.evaluate
    def gab(k): E("k=>{MD_TEST.setTemplate(k);document.querySelector('#plan').scrollIntoView({block:'center',behavior:'instant'})}", k)
    def ecran(x, y): return E("([x,y])=>{const s=document.querySelector('#plan'),p=s.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(s.getScreenCTM());return [q.x,q.y]}", [x, y])
    def clic(x, y, **k): pg.mouse.click(*ecran(x, y), **k)
    def glisse(a, c): pg.mouse.move(*ecran(*a)); pg.mouse.down(); pg.mouse.move(*ecran((a[0]+c[0])/2, (a[1]+c[1])/2), steps=4); pg.mouse.move(*ecran(*c), steps=4); pg.mouse.up()
    def photo(n, sel="#plan"): pg.locator(sel).screenshot(path=str(out / (n + ".png")))
    pts = "MD_TEST.state().chassis.pts.map(p=>[p.x,p.y])"
    # sans roues
    gab("deuxroues"); print("à plat avec ses roues :", E("MD_TEST.posture().x.plat"))
    E("(()=>{const s=MD_TEST.state();s.comps=s.comps.filter(c=>c.type!=='wheel');MD_TEST.select(null)})()"); r = E("(()=>{const q=MD_TEST.posture();return [q.chute,q.x.plat,q.x.phi*57.3]})()"); print("sans roues, penché :", r, E("MD_TEST.problems().length")); photo("sans-roues", "#vue"); print("état affiché :", E("document.querySelector('#vue').closest('section,.box,div').parentElement.innerText.slice(0,260)"))
    gab("vide"); print("plaque seule : pas de posture", E("MD_TEST.posture()") is None)
    # masquer un seul composant
    gab("deuxroues"); n = pg.locator("#plan .comp").count(); clic(120, 60, button="right"); print("menu :", pg.locator("#menuPlan button").all_inner_texts())
    photo("menu", "body"); pg.locator("#menuPlan button").first.click(); print("un de moins :", pg.locator("#plan .comp").count() == n - 1, pg.inner_text("#montrer")); photo("masque-un")
    pg.click("#montrer"); print("réaffiché :", pg.locator("#plan .comp").count() == n)
    clic(120, 60); print("bouton :", pg.inner_text("#masq")); pg.click("#masq"); print("masqué au bouton :", pg.locator("#plan .comp").count() == n - 1); pg.keyboard.press("Control+z"); print("annulé :", pg.locator("#plan .comp").count() == n)
    # perçage aimanté sur un module Grove
    gab("vide"); E("(()=>{MD_TEST.addComp('g_mdrv')})()"); c = E("(()=>{const c=MD_TEST.state().comps[0];return [c.x,c.y]})()"); pg.click("#addHole"); t = E("MD_TEST.trousLibres()"); print("trous proposés :", t, c)
    h0 = E("(()=>{const h=MD_TEST.state().holes.slice(-1)[0];return [h.x,h.y,h.d]})()"); glisse(h0[:2], (t[0]["x"] + 1.5, t[0]["y"] + 1)); print("perçage :", h0, "->", E("(()=>{const h=MD_TEST.state().holes.slice(-1)[0];return [h.x,h.y,h.d]})()")); photo("percage")
    glisse((t[0]["x"], t[0]["y"]), (20, 20)); print("éloigné :", E("(()=>{const h=MD_TEST.state().holes.slice(-1)[0];return [h.x,h.y,h.d]})()"))
    # côté droit supprimé puis redessiné en pointe
    gab("vide"); clic(150, 30); print("côté choisi :", E("MD_TEST.selected()"), "| forme gardée :", E("MD_TEST.state().chassis.shape")); photo("cote"); pg.keyboard.press("Delete"); clic(180, 50); photo("cote-refait"); clic(150, 100); print("pointe :", E(pts), E("MD_TEST.state().chassis.L"))
    pg.keyboard.press("Control+z"); print("annulé :", E("MD_TEST.state().chassis.shape"))
    # une partie, de point à point le long des côtés
    pg.click("#retracer"); clic(50, 0); clic(50, 20); clic(100, 20); photo("partie"); clic(100, 0); print("encoche en haut :", E(pts), E("MD_TEST.problems()"))
    pg.click("#retracer"); clic(150, 0); clic(150, 100); print("rien à l'intérieur, contour valide :", len(E(pts)), E("MD_TEST.problems().filter(p=>p.block).length"))
    gab("vide"); pg.click("#retracer"); clic(110, 0); clic(150, 40); print("coin coupé :", E(pts))
    gab("rond"); clic(190, 95); print("disque :", E("MD_TEST.selected()")); pg.keyboard.press("Escape")
    # sumo
    gab("sumo"); print("sumo :", [m["msg"] for m in E("MD_TEST.problems()")], E("(()=>{const q=MD_TEST.posture();return [q.chute,q.x.plat,q.y.plat]})()"), E("(()=>{const w=MD_TEST.state().comps.filter(c=>c.type==='wheelwt').map(w=>{const t=MD_TEST.montage(w,MD_TEST.state().comps[w.y>50?1:0]);return [w.x-t.x,w.y-t.y]});return w})()")); photo("sumo"); photo("sumo-cote", "#vue"); pg.click("#vueFace"); photo("sumo-face", "#vue")
    print("erreurs :", err); b.close()
