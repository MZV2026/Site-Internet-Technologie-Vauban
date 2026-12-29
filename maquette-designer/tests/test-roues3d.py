"""Roues modélisées en 3D : cotes, liens, vitesse et planche de contrôle : python3 tests/test-roues3d.py index.html /tmp/sortie"""
import sys, os, functools, threading, http.server
from playwright.sync_api import sync_playwright
page, out = os.path.abspath(sys.argv[1]), sys.argv[2]; os.makedirs(out, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=os.path.dirname(os.path.dirname(page)))); threading.Thread(target=srv.serve_forever, daemon=True).start()
KO, err = [], []
def ok(n, c, d=""): print("ok " if c else "KO ", n, d); c or KO.append(n)
R = ["wheel28", "wheel32", "wheel42", "wheel43", "wheel80"]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); g = b.new_page(viewport={"width": 1440, "height": 900}); g.on("pageerror", lambda e: err.append(str(e))); g.on("console", lambda m: err.append(m.text) if m.type == "error" and "vue 3D" in m.text else None)
    g.goto("http://127.0.0.1:%d/maquette-designer/index.html" % srv.server_port); E = g.evaluate
    for k in R:
        q = E("""k=>{const L=MD_TEST.LIB[k];let r=0,a=1e9,z=-1e9,n=0,nan=0;VM_ROUES.de(k).forEach(s=>s.t.forEach(f=>{n++;f.forEach(p=>{if(!p.every(Number.isFinite))nan++;r=Math.max(r,Math.hypot(p[0],p[1]));a=Math.min(a,p[2]);z=Math.max(z,p[2])})}));return {d:2*r,a,z,n,nan,w:L.w,h:L.h}}""", k)
        ok(k + " : diamètre et largeur", abs(q["d"] - q["w"]) < 0.3 and q["a"] >= -0.01 and q["z"] <= q["h"] + (1.7 if k == "wheel32" else 0.01) and not q["nan"], q)
    E("""R=>{const d=document.createElement('div');d.id='pl';d.style='position:fixed;inset:0;z-index:999;background:#fff;display:grid;grid-template-columns:repeat(5,280px);gap:4px;align-content:start';R.concat(R).forEach((k,i)=>{const c=document.createElement('canvas');c.width=560;c.height=460;c.style='width:280px;height:230px';d.append(c);window.VM3D.rendre(c,MD_TEST.solides({id:'i',type:k,x:0,y:0,rot:0,face:'dessus'}),{lacet:i<5?.55:3.6,site:.3})});document.body.append(d)}""", R); g.screenshot(path=out + "/planche.png", clip={"x": 0, "y": 0, "width": 1420, "height": 470}); E("document.querySelector('#pl').remove()")
    ok("lien FIT0494", E("MD_TEST.lienDe('wheel43')") == "https://www.gotronic.fr/art-paire-de-roues-fit0494-37019.htm")
    E("()=>{MD_TEST.setTemplate('dragster');const s=MD_TEST.state();MD_TEST.select(null)}"); g.wait_for_timeout(500)
    ms = E("()=>{const c=document.querySelector('#vue3');const t=performance.now();for(let i=0;i<5;i++)VM3D.rendre(c,MD_TEST.solides(),MD_TEST.cam);return (performance.now()-t)/5}"); sans = E("()=>{const c=document.querySelector('#vue3'),v=VM_ROUES,a=v.a;v.a=()=>false;const t=performance.now();for(let i=0;i<5;i++)VM3D.rendre(c,MD_TEST.solides(),MD_TEST.cam);const r=(performance.now()-t)/5;v.a=a;return r}"); print("sans les nouvelles roues : %.0f ms" % sans); ok("vue 3D du robot assez rapide", ms < 150, "%.0f ms" % ms); g.screenshot(path=out + "/dragster.png")
    g.click('[data-etape="2"]'); g.click('[data-banque="libD"]'); q = g.locator('#libD [data-lib="wheel43"]'); q.scroll_into_view_if_needed(); g.wait_for_timeout(400); q.hover(); g.wait_for_timeout(1200); g.locator("#fiche").screenshot(path=out + "/fiche.png")
    b.close()
print("KO :", KO, "erreurs :", err); sys.exit(bool(KO or err))
