# Chaque roue sur chaque moteur, dans les quatre sens : python3 maquette-designer/tests/test-roues.py maquette-designer/index.html /tmp/sortie
import sys, pathlib, http.server, threading, functools
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
racine = pathlib.Path(sys.argv[1]).resolve().parents[1]; srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(racine))); threading.Thread(target=srv.serve_forever, daemon=True).start()
W = "http://127.0.0.1:%d/" % srv.server_port; out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True); err = []; ko = []
ATTENDU = {"supfitar": {"wheel28", "wheel32", "wheel42", "wheel3222", "wheel3320", "wheel43", "wheel64"}, "supwtar": {"wheelwt", "wheel64"}}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); g = b.new_page(viewport={"width": 1536, "height": 800}); g.on("pageerror", lambda e: err.append(str(e))); g.route("**/*", lambda r: r.abort() if not r.request.url.startswith(W) else r.continue_()); g.goto(W + "maquette-designer/index.html"); E = g.evaluate
    ec = lambda x, y: E("([x,y])=>{const s=document.querySelector('#plan'),p=s.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(s.getScreenCTM());return [q.x,q.y]}", [x, y])
    roues = E("Object.keys(MD_TEST.LIB).filter(k=>MD_TEST.LIB[k].wheel)"); moteurs = E("Object.keys(MD_TEST.LIB).filter(k=>MD_TEST.LIB[k].axe&&!MD_TEST.LIB[k].cache)")
    for m in moteurs:
        va = []
        for w in roues:
            for rot in (0, 90, 180, 270):
                # roue posée loin, puis glissée près du bout de l'axe, 3 mm à côté
                r = E("""([m,w,rot])=>{MD_TEST.setTemplate('vide');const M=MD_TEST.addComp(m);M.x=50.3;M.y=30.7;M.rot=rot;const R=MD_TEST.addComp(w);const L=MD_TEST.LIB[w],t=MD_TEST.montage(R,M);R.x=-90;R.y=-60;R.rot=t.rot;MD_TEST.select(null);const D=t.rot?[L.h,L.w]:[L.w,L.h];return {id:R.id,c:[R.x+D[0]/2,R.y+D[1]/2],b:[t.cx,t.cy],v:!t.rot}}""", [m, w, rot]); g.keyboard.press("0")
                g.mouse.move(*ec(*r["c"])); g.mouse.down(); q = ec(r["b"][0] + (3 if r["v"] else 1), r["b"][1] + (1 if r["v"] else 3)); g.mouse.move(q[0] - 9, q[1] - 9, steps=2); g.mouse.move(*q, steps=2); g.mouse.up()
                x = E("""id=>{const c=MD_TEST.state().comps.find(c=>c.id===id),M=MD_TEST.state().comps[0],L=MD_TEST.LIB[c.type],o=MD_TEST.motorOf(c),t=MD_TEST.montage(c,M);MD_TEST.select(id);return [!!o,Math.abs(t.x-c.x)+Math.abs(t.y-c.y),document.querySelector('#selPanel').innerText]}""", r["id"])
                if x[0] and x[1] > .02: ko.append((m, w, rot, "mal alignée", x[1]))
                if ("✓ Montée" in x[2]) != x[0] or (not x[0] and "⚠ Cette roue" not in x[2] and "Pas encore montée" not in x[2]): ko.append((m, w, rot, "message", x[2][-160:]))
                va.append((w, x[0]))
        s = {w for w, v in va if v}; n = {w for w, v in va if not v}
        if s & n: ko.append((m, "selon le sens", s & n))
        if m in ATTENDU and s != ATTENDU[m]: ko.append((m, s))
        print(m, sorted(s))
    E("()=>{MD_TEST.setTemplate('vide');const a=MD_TEST.addComp('supfitar');a.x=30;a.y=0;const r=MD_TEST.addComp('wheel42');MD_TEST.select(r.id)}"); g.wait_for_timeout(500); print("alertes :", E("MD_TEST.problems().map(q=>q.msg)")); g.screenshot(path=str(out / "roue.png")); print("KO :", ko, "erreurs :", err); b.close()
