# Capteurs Maker Reflect, SEN0017, SEN0147, Sharp et place de la vue en perspective : python3 maquette-designer/tests/test-capteurs-23dec.py maquette-designer/index.html /tmp/sortie
import sys, pathlib, struct
from playwright.sync_api import sync_playwright
page = pathlib.Path(sys.argv[1]).resolve(); out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); pg = b.new_page(viewport={"width": 1400, "height": 1000}); err = []
    pg.on("pageerror", lambda e: err.append(str(e))); pg.on("console", lambda m: err.append(m.text) if "vue 3D" in m.text else None); pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith("file:") else r.continue_()); pg.goto(page.as_uri()); E = pg.evaluate
    photo = lambda n, s: (pg.wait_for_timeout(500), pg.locator(s).screenshot(path=str(out / (n + ".png"))))
    con = lambda: pg.locator("#conseils li").all_inner_texts()
    print("dans la liste :", [k for k in ("g_reflect", "g_sen17", "g_sen147", "g_sharp", "sharpimp", "sharpmet") if pg.locator('[data-lib="%s"]' % k).count()])
    E("MD_TEST.setTemplate('sumo')"); E("MD_TEST.addComp('g_mdrv')"); E("(()=>{const c=MD_TEST.state().comps.slice(-1)[0];c.rot=90;c.x=2;c.y=20;MD_TEST.select(null)})()")
    pose = "([k,x,y])=>{MD_TEST.addComp(k);const c=MD_TEST.state().comps.slice(-1)[0];if(x!==null){c.x=x;c.y=y}MD_TEST.select(c.id);return [c.type,c.x,c.y,c.rot,c.face,MD_TEST.colonne&&MD_TEST.LIB[k].colonne?MD_TEST.colonne(c):'']}"
    print(E(pose, ["lame100", None, None])); print(E(pose, ["g_sharp", 60, 0])); print("à plat :", con()); pg.click("#del")
    for k in ("sharpmet", "sharpimp"):
        print(E(pose, [k, None, None])); print("  ", [m["msg"] for m in E("MD_TEST.problems()")], pg.inner_text("#selPanel")[:420].replace("\n", " | "))
        if k == "sharpmet": photo("sharp-metal", "#plan"); photo("sharp-metal-cote", "#duo"); pg.click("#del")
    for k in ("g_reflect", "g_sen17", "g_sen147"):
        for y in (1, 98 - E("k=>MD_TEST.LIB[k].h+0", k) + 0): print(E(pose, [k, 116, y]))
        print("  ", pg.inner_text("#selPanel")[:380].replace("\n", " | ")); photo(k + "-cote", "#duo"); print("  ", con(), [m["msg"] for m in E("MD_TEST.problems()")])
        if k != "g_reflect" and k != "g_sen17": break
        for _ in (0, 1): E("(()=>{const s=MD_TEST.state();MD_TEST.select(s.comps.slice(-1)[0].id)})()"); pg.click("#del")
    d = bytes(E("Array.from(new Uint8Array(MD_TEST.equerreSharpSTL()))")); n = struct.unpack("<I", d[80:84])[0]; ar = {}; P = []
    for i in range(n):
        v = struct.unpack("<9f", d[96 + 50 * i:132 + 50 * i]); q = [tuple(round(c, 3) for c in v[k:k + 3]) for k in (0, 3, 6)]; P += q
        for k in range(3): e = (q[k], q[(k + 1) % 3]); ar[e] = ar.get(e, 0) + 1
    print("équerre Sharp : arêtes ouvertes", sum(1 for (a, c), k in ar.items() if ar.get((c, a)) != k), [round(max(p[k] for p in P) - min(p[k] for p in P), 1) for k in range(3)]); (out / "equerre-sharp.stl").write_bytes(d)
    E("MD_TEST.select(null)"); E("document.querySelector('#plan').scrollIntoView({block:'start',behavior:'instant'})"); photo("page-A", ".stage")
    pg.click("#perspLieu"); photo("page-B", ".stage"); pg.reload(); print("place gardée :", E("document.querySelector('#persp').className")); pg.click("#perspLieu")
    for w in (1100, 860, 390):
        pg.set_viewport_size({"width": w, "height": 900}); pg.wait_for_timeout(300); print(w, "débordement", E("document.documentElement.scrollWidth-innerWidth")); photo("large-%d" % w, ".vuebox")
    print("erreurs :", err); b.close()
