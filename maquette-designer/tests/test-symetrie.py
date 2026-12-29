# Guides, cotes des côtés, moteurs seuls, symétrie : python3 maquette-designer/tests/test-symetrie.py maquette-designer/index.html /tmp/sortie
import sys, pathlib, http.server, threading, functools
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
racine = pathlib.Path(sys.argv[1]).resolve().parents[1]; srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(racine))); threading.Thread(target=srv.serve_forever, daemon=True).start()
W = "http://127.0.0.1:%d/" % srv.server_port; out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True); err = []; ko = []
def ok(nom, v): print(("✓ " if v else "✗ ") + nom); v or ko.append(nom)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); pg = b.new_page(viewport={"width": 1536, "height": 800}); pg.on("pageerror", lambda e: err.append(str(e)))
    pg.add_init_script("try{localStorage.setItem('vm-persp-petit','1')}catch(e){}"); pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith(W) else r.continue_()); pg.goto(W + "maquette-designer/index.html"); E = pg.evaluate
    def ec(x, y): return E("([x,y])=>{const s=document.querySelector('#plan'),p=s.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(s.getScreenCTM());return [q.x,q.y]}", [x, y])
    def clic(x, y): pg.mouse.move(*ec(x, y)); pg.wait_for_timeout(30); pg.mouse.click(*ec(x, y)); pg.wait_for_timeout(30)
    def glisse(a, c, lache=True): pg.mouse.move(*ec(*a)); pg.mouse.down(); q = ec(*c); pg.mouse.move(q[0] - 9, q[1] - 9, steps=5); pg.mouse.move(*q, steps=3); lache and pg.mouse.up(); pg.wait_for_timeout(50)
    st = lambda: E("JSON.parse(JSON.stringify(MD_TEST.state()))"); photo = lambda n: (pg.wait_for_timeout(250), pg.screenshot(path=str(out / (n + ".png")))); pan = lambda: pg.inner_text("#selPanel")
    # plaque de la photo, avec le point décalé de 5 mm
    pg.select_option("#tpl", "dessin")
    for q in ((0, 0), (75, 0), (80, 40), (220, 40), (220, 105), (80, 105), (80, 140), (0, 140), (0, 0)): clic(*q)
    cotes = lambda: pg.locator("#plan .cotec").all_text_contents(); print("cotes :", cotes()); ok("cotes intermédiaires", {"75", "140", "65", "35", "80", "40,3"} <= set(cotes()))
    k = 1 / E("document.querySelector('#plan').getScreenCTM().a"); glisse((75, 0), (80 + 4 * k, 3 * k), False); photo("1-guide"); ok("guides pendant le déplacement", pg.locator("#plan .guide").count() == 2); pg.mouse.up(); P = st()["chassis"]["pts"]; ok("point aligné", (P[1]["x"], P[1]["y"]) == (80, 0)); pg.uncheck("#cotesOn"); ok("cotes masquables", not cotes()); pg.check("#cotesOn")
    # axe de symétrie : plaque non symétrique (40 et 35)
    pg.click("#addAxe"); t = pan(); ok("plaque signalée non symétrique", "⚠ Plaque" in t); print(t.replace("\n", " | ")[:260])
    i = [n for n, q in enumerate(P) if (q["x"], q["y"]) == (80, 105)][0]; E("i=>MD_TEST.select('pt:'+MD_TEST.state().chassis.pts[i].id)", i); glisse((80, 105), (80 + 3 * k, 100 - 3 * k), False); photo("2-point-sym"); ok("mot « symétrique »", "symétrique" in pg.locator("#plan").text_content()); pg.mouse.up(); P = st()["chassis"]["pts"]; ok("point symétrique", (P[i]["x"], P[i]["y"]) == (80, 100))
    # moteurs seuls
    pg.click('[data-etape="2"]'); pg.click('[data-banque="libD"]')
    ok("4 moteurs seuls dans la bibliothèque", all(pg.locator('#libD [data-lib="%s"]' % m).count() == 1 for m in ("fit0564", "g16", "wt751", "gm25nu"))); photo("3-biblio")
    pg.press('[data-lib="fit0564"]', "Enter"); a = st()["comps"][-1]["id"]; E("id=>{const c=MD_TEST.state().comps.find(x=>x.id===id);c.x=15;c.y=0;c.rot=0;MD_TEST.select(id)}", a); t = pan(); ok("propose le symétrique", "Créer le symétrique" in t); pg.click("[data-symdup]"); c = st()["comps"]; ok("symétrique créé", (c[1]["x"], round(c[1]["y"], 2), c[1]["rot"]) == (15, 140 - 39.5, 180)); ok("symétrie confirmée", "✓ Symétrique" in pan()); photo("4-moteurs-ok")
    E("id=>{const c=MD_TEST.state().comps[1];c.y-=3;c.x+=2;MD_TEST.select(MD_TEST.state().reperes[0].id)}"); t = pan(); print(t.replace("\n", " | ")[:400]); ok("écart chiffré", "3 mm" in t and "2 mm" in t and "Corriger la paire" in t); photo("5-ecart"); pg.click("[data-symfix]"); ok("corrigé", "⚠ 2" not in pan() and st()["comps"][1]["x"] == 15); photo("6-axe-ok")
    c = st()["comps"][1]; E("id=>{const c=MD_TEST.state().comps[1];c.x=60;MD_TEST.select(null)}"); glisse((60 + 7.75, c["y"] + 20), (15 + 7.75 + 1.5, c["y"] + 21.2)); c2 = st()["comps"][1]; ok("l'aimant retrouve la place symétrique", (c2["x"], c2["y"]) == (15, c["y"])); print(c2)
    # support : l'axe ne bouge pas
    bout = lambda: E("(()=>{const c=MD_TEST.state().comps[1],f=MD_TEST.LIB[c.type].bouts[0];return MD_TEST.toWorld(c,f[0],f[1]).map(v=>Math.round(v*100)/100)})()"); E("MD_TEST.select(MD_TEST.state().comps[1].id)"); b0 = bout(); pg.click("[data-support]"); ok("support ajouté, axe en place", st()["comps"][1]["type"] == "supfit" and bout() == b0); pg.click("[data-support]"); ok("support retiré", st()["comps"][1]["type"] == "fit0564" and bout() == b0)
    # roue montée : suit dans la copie
    for m, w in (("fit0564", "wheel42"), ("g16", "wheel3222"), ("wt751", "wheel64"), ("gm25nu", "wheel64"), ("tt", "wheel")):
        E("MD_TEST.setTemplate('vide')"); pg.click('[data-etape="1"]'); pg.click("#addAxe"); E("([m,w])=>{const c=MD_TEST.addComp(m);c.x=40;c.y=0;MD_TEST.addComp(w);MD_TEST.select(c.id)}", [m, w]); n = len(st()["comps"]); pg.click("[data-symdup]"); s = st(); r = E("MD_TEST.symetrie(MD_TEST.axes()[0])"); mo = E("MD_TEST.state().comps.filter(c=>MD_TEST.LIB[c.type].wheel).every(c=>!!MD_TEST.motorOf(c))"); ok("%s et sa roue : copie en miroir" % m, n == 2 and len(s["comps"]) == 4 and all(q["ok"] for q in r["paires"]) and len(r["paires"]) == 1 and mo); photo("7-" + m)
    for g in ("deuxroues", "quatreroues", "rond", "suiveur", "dragster", "sumo", "voiture"):
        E("g=>MD_TEST.setTemplate(g)", g); pg.click("#addAxe"); r = E("(()=>{const o=MD_TEST.symetrie(MD_TEST.axes()[0]);return [o.paires.map(k=>k.p.e.type+(k.ok?'':' ECART '+k.d+k.sens)),o.centres.map(k=>k.e.type),o.seuls.map(k=>(k.e.type||'trou')+' '+k.d)]})()"); print(g, r)
    print("KO :", ko, "erreurs :", err); b.close()
