# SEN0147 dessus / dessous et cartes empilées : python3 maquette-designer/tests/test-sen147-pile.py maquette-designer/index.html /tmp/sortie
import sys, pathlib
from playwright.sync_api import sync_playwright
page = pathlib.Path(sys.argv[1]).resolve(); out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); pg = b.new_page(viewport={"width": 1300, "height": 1000}, accept_downloads=True); err = []
    pg.add_init_script("try{localStorage.setItem('vm-persp','bas')}catch(e){}")
    pg.on("pageerror", lambda e: err.append(str(e))); pg.on("console", lambda m: err.append(m.text) if "vue 3D" in m.text else None); pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith("file:") else r.continue_()); pg.goto(page.as_uri()); E = pg.evaluate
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
    E("MD_TEST.setTemplate('sumo')"); u = E("(()=>{const c=MD_TEST.state().comps.find(c=>c.type==='uno');MD_TEST.select(c.id);return [c.x,c.y]})()"); print("bouton :", pg.inner_text("[data-support]")); pg.click("[data-support]")
    print("empilé, même place :", E("(()=>{const c=MD_TEST.state().comps.find(c=>c.type==='unomdrv');return [c.x,c.y]})()") == u, pb()); print("  ", pan()); print("  ", con()); photo("pile-plan", "#plan"); photo("pile", "#duo"); photo("pile-3d", "#vue3")
    print("catalogue Cartes :", pg.locator('#libG [data-lib="unomdrv"]').count()); photo("liste", '#libG [data-lib="unomdrv"]')
    print("erreurs :", err); b.close()
