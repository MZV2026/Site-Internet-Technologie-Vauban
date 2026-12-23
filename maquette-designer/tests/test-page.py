# Mise en page réelle (onglets, un seul écran) : python3 maquette-designer/tests/test-page.py maquette-designer/index.html /tmp/sortie
import sys, pathlib, http.server, threading, functools
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
racine = pathlib.Path(sys.argv[1]).resolve().parents[1]; srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(racine))); threading.Thread(target=srv.serve_forever, daemon=True).start()
W = "http://127.0.0.1:%d/" % srv.server_port; out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True); err = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    for w, h in ((1920, 940), (1536, 730), (1366, 640), (1100, 700), (1000, 650), (860, 900), (390, 800)):
        pg = b.new_context(viewport={"width": w, "height": h}).new_page(); pg.on("pageerror", lambda e: err.append(str(e))); pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith(W) else r.continue_()); pg.goto(W + "maquette-designer/index.html"); E = pg.evaluate
        E("(()=>{MD_TEST.setTemplate('sumo');MD_TEST.select(MD_TEST.state().comps[5].id)})()"); r = []
        for lieu in ("plan", "bas"):
            if lieu == "bas":
                if not pg.locator("#perspLieu").is_visible(): E("document.querySelector('#perspLieu').click()")
                else: pg.click("#perspLieu")
            for n in "1234":
                pg.click('[data-etape="%s"]' % n); pg.wait_for_timeout(120); d = E("[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight-innerHeight]"); r.append(d[0] if w < 1000 else d)
                if not pg.locator("#etape" + n).is_visible() or pg.locator("[role=tabpanel]:visible").count() != 1: print("   onglet", n, "mal affiché")
        if pg.locator("#perspLieu").is_visible(): pg.click("#perspLieu"); pg.wait_for_timeout(100)
        g = lambda s: E("s=>{const q=document.querySelector(s).getBoundingClientRect();return [Math.round(q.width),Math.round(q.height)]}", s)
        print(w, h, "débordements", r, "plan", g("#plan"), "élément", g(".selbox"), "vue", g("#vue")); pg.close()
    pg = b.new_page(viewport={"width": 1536, "height": 730}); pg.on("pageerror", lambda e: err.append(str(e))); pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith(W) else r.continue_()); pg.goto(W + "maquette-designer/index.html"); E = pg.evaluate
    print("première visite : étape", E("document.querySelector('[data-etape][aria-selected=true]').dataset.etape")); pg.click('[data-etape="2"]'); pg.click('[data-banque="libD"]'); n = E("MD_TEST.state().comps.length"); pg.locator('#libD [data-lib]').first.click(); print("ajouté depuis Mécanique :", E("MD_TEST.state().comps.length") - n, "| pastille :", pg.inner_text("#nbAlertes"), pg.get_attribute("#nbAlertes", "title"))
    pg.reload(); print("gardé :", E("[document.querySelector('[data-etape][aria-selected=true]').dataset.etape,document.querySelector('[data-banque][aria-pressed=true]').dataset.banque]")); pg.focus('[data-etape="2"]'); pg.keyboard.press("ArrowRight"); print("flèche :", E("document.activeElement.dataset.etape"), pg.locator("#etape3").is_visible())
    pg.click(".aide summary"); print("aide ouverte :", pg.locator(".aide .hint").is_visible()); pg.screenshot(path=str(out / "aide.png")); pg.click(".aide summary"); pg.click("#plein"); pg.wait_for_timeout(300); print("plein écran, en-tête caché :", not pg.locator(".vm-tete").is_visible()); E("document.exitFullscreen&&document.fullscreenElement&&document.exitFullscreen()"); pg.wait_for_timeout(200)
    E("MD_TEST.setTemplate('suiveur')"); pg.click('[data-etape="4"]'); pg.click('[data-coque="creer"]')
    print("avant-trous de la coque Ø :", E("""()=>{const v=MD_TEST.coque().vis[0],T=MD_TEST.coqueTriangles();let m=1e9;T.filter(t=>t.every(p=>p[2]<=14.01)&&new Set(t.map(p=>p[2])).size>1).forEach(t=>t.forEach((p,i)=>{const q=t[(i+1)%3],d=Math.hypot(p[0]-v[0],p[1]-v[1]);if(d>2||Math.hypot(q[0]-v[0],q[1]-v[1])>2)return;m=Math.min(m,Math.hypot((p[0]+q[0])/2-v[0],(p[1]+q[1])/2-v[1]));}));return Math.round(m*200)/100}""")); print("erreurs :", err); b.close()
