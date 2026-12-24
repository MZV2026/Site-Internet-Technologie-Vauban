# Test de la galerie « Modèles 3D à imprimer » dans Chrome : python3 maquette-designer/tests/test-modeles.py [dossier des captures] [--apercus]
# --apercus : régénère les images de modeles/apercus/ à partir des STL
# --apercus --manquants : seulement les images qui n'existent pas encore
import sys, pathlib, threading, functools, http.server, base64
from playwright.sync_api import sync_playwright
racine = pathlib.Path(__file__).resolve().parents[2]
args = [a for a in sys.argv[1:] if not a.startswith("--")]; out = pathlib.Path(args[0] if args else "/tmp")
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(racine)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = "http://127.0.0.1:%d/" % srv.server_port; url = base + "maquette-designer/modeles/"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--enable-unsafe-swiftshader"])
    def page(w, h):
        pg = b.new_page(viewport={"width": w, "height": h}); pg.erreurs = []; pg.on("pageerror", lambda e: pg.erreurs.append(str(e)))
        pg.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort()); pg.goto(url); return pg
    pg = page(1300, 1000)
    if "--apercus" in sys.argv:
        for m in pg.evaluate("MODELES.map(m=>[m.stl,m.apercu])"):
            if "--manquants" in sys.argv and (racine / "maquette-designer/modeles" / m[1]).exists(): continue
            d = pg.evaluate("async u=>{const c=document.createElement('canvas');c.style.cssText='width:720px;height:520px';document.body.append(c);await VueSTL.ouvrir(c,u);const d=c.toDataURL('image/png');c.remove();return d;}", m[0])
            (racine / "maquette-designer/modeles" / m[1]).write_bytes(base64.b64decode(d.split(",")[1]))
        pg.reload()
    print("fiches repliées :", pg.locator("details.infos[open]").count() == 0); pg.locator(".infos summary").nth(3).click(); print("fiche dépliée :", pg.locator(".carte").nth(3).locator("dl").is_visible()); pg.locator(".infos summary").nth(3).click()
    n = pg.evaluate("MODELES.length"); print("cartes :", pg.locator(".carte").count(), "/", n)
    for l in pg.eval_on_selector_all(".carte a, .carte img, .page-intro a, .brand", "e=>e.map(x=>x.href||x.src)"):
        r = pg.request.get(l.split("#")[0]); print("lien", l.replace(base, ""), r.status)
    pg.screenshot(path=str(out / "modeles.png"), full_page=True)
    for i in range(n):
        c = pg.locator(".carte").nth(i); c.get_by_role("button", name="Voir en 3D").click(); c.locator(".cmd").wait_for()
        pix = "c=>{const g=c.getContext('webgl'),d=new Uint8Array(c.width*c.height*4);g.readPixels(0,0,c.width,c.height,g.RGBA,g.UNSIGNED_BYTE,d);let s=0;for(let i=3;i<d.length;i+=4)if(d[i])s=(s*31+d[i-1]+i)%1000003;return s;}"
        cv = c.locator("canvas"); a = cv.evaluate(pix); bx = cv.bounding_box()
        pg.mouse.move(bx["x"] + 150, bx["y"] + 100); pg.mouse.down(); pg.mouse.move(bx["x"] + 230, bx["y"] + 130, steps=4); pg.mouse.up()
        print("modèle", i + 1, ": dessiné", a != 0, "· tourne", cv.evaluate(pix) != a, "· une seule vue", pg.locator("canvas").count() == 1)
    pg.screenshot(path=str(out / "modeles-3d.png"), full_page=True)
    with pg.expect_download() as dl: pg.locator(".vue .stl").first.click()
    print("téléchargement :", dl.value.suggested_filename)
    pg.get_by_role("button", name="Fermer la vue 3D").click(); print("fermeture :", pg.locator("canvas").count() == 0, "· erreurs JS :", pg.erreurs)
    m = page(390, 860); print("téléphone : pas de défilement horizontal :", m.evaluate("document.documentElement.scrollWidth<=innerWidth+1")); m.wait_for_timeout(300); m.screenshot(path=str(out / "modeles-tel.png"), full_page=True)
    b.close()
