# SEN0147 dessus / dessous et cartes empilées : python3 maquette-designer/tests/test-sen147-pile.py maquette-designer/index.html /tmp/sortie
import sys, pathlib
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
    pg.add_init_script("try{localStorage.setItem('vm-persp','bas')}catch(e){}")
    pg.on("pageerror", lambda e: err.append(str(e))); pg.on("console", lambda m: err.append(m.text) if "vue 3D" in m.text else None); pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith(WEB) else r.continue_()); pg.goto(adresse(page)); E = pg.evaluate
    photo = lambda n, s: (pg.wait_for_timeout(500), pg.locator(s).screenshot(path=str(out / (n + ".png")))); pan = lambda: pg.inner_text("#selPanel").replace("\n", " | ")[:430]
    con = lambda: pg.locator("#conseils li").all_inner_texts(); pb = lambda: [m["msg"] for m in E("MD_TEST.problems()")]
    fentes = "MD_TEST.plate().slots.map(s=>[s.x,s.y,s.w,s.h])"
    E("MD_TEST.setTemplate('sumo')"); pid = E("(()=>{const o=[];for(const y of [4,86]){MD_TEST.addComp('g_sen147');const c=MD_TEST.state().comps.slice(-1)[0];c.x=130;c.y=y;o.push(c.id)}MD_TEST.select(o[0]);return o})()")
    print("dessous :", E("MD_TEST.colonne(MD_TEST.state().comps.slice(-1)[0])"), E(fentes), pb()); print("  ", pan()); photo("dessous", "#duo")
    for i in pid: E("i=>MD_TEST.select(i)", i); pg.click("#flip")
    print("dessus :", E("MD_TEST.colonne(MD_TEST.state().comps.slice(-1)[0])"), E(fentes), pb()); print("  ", pan()); print("  ", con()); photo("dessus", "#duo"); photo("dessus-plan", "#plan")
    E("(()=>{const c=MD_TEST.state().comps.slice(-1)[0];c.rot=90;c.x=140;c.y=60;MD_TEST.select(c.id)})()"); print("tourné :", E(fentes)[-1])
    with pg.expect_download() as dl: pg.click("#expSTL")
    print("STL avec lumières :", dl.value.suggested_filename)
    pg.click('[data-cam="0.62,-0.6"]'); photo("dessus-3d-dessous", "#vue3"); pg.click('[data-cam="0.62,0.5"]')
    E("MD_TEST.setTemplate('sumo')"); u = E("(()=>{const c=MD_TEST.state().comps.find(c=>c.type==='uno');MD_TEST.select(c.id);return [c.x,c.y]})()"); print("bouton :", pg.inner_text('[data-uno="mdrv"]')); pg.click('[data-uno="mdrv"]')
    print("empilé, même place :", E("(()=>{const c=MD_TEST.state().comps.find(c=>c.type==='unomdrv');return [c.x,c.y]})()") == u, pb()); print("  ", pan()); print("  ", con()); photo("pile-plan", "#plan"); photo("pile", "#duo"); photo("pile-3d", "#vue3")
    pcb = "(()=>{const c=MD_TEST.state().comps.find(c=>/^uno/.test(c.type)),p=MD_TEST.LIB[c.type].pile||{ox:0,oy:0},q=MD_TEST.toWorld(c,p.ox,p.oy);return [c.type,Math.round(q[0]*100)/100,Math.round(q[1]*100)/100]})()"
    for rot in (0, 90, 180, 270):
        E("r=>{MD_TEST.setTemplate('sumo');const c=MD_TEST.state().comps.find(c=>c.type==='uno');c.rot=r;MD_TEST.select(c.id)}", rot); l = [E(pcb)]
        for k in ("sup", "mdrv", "sup", "mdrv"): pg.click('[data-uno="%s"]' % k); l.append(E(pcb))
        print("carte immobile", rot, len(set(tuple(q[1:]) for q in l)) == 1, [q[0] for q in l])
    E("(()=>{MD_TEST.setTemplate('sumo');const c=MD_TEST.state().comps.find(c=>c.type==='uno');MD_TEST.select(c.id)})()"); pg.click('[data-uno="sup"]'); print("support :", pb(), E("(()=>{const c=MD_TEST.state().comps.find(c=>c.type==='unosup');return MD_TEST.plate().fixHoles.filter(h=>h.comp===c.id).map(h=>[h.x,h.y,h.d])})()")); print("  ", pan()); photo("sup-plan", "#plan"); photo("sup", "#duo"); photo("sup-3d", "#vue3"); pg.click('[data-uno="mdrv"]'); photo("suppile-3d", "#vue3"); photo("suppile", "#duo"); print("  ", pan())
    print("catalogue Cartes :", pg.locator('#libG [data-lib="unomdrv"]').count()); photo("liste", '#libG [data-lib="unomdrv"]')
    print("erreurs :", err); b.close()
