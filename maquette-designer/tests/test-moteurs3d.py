"""Moteurs modélisés en 3D (FIT0564, G16), seuls et sur leurs supports : python3 tests/test-moteurs3d.py index.html /tmp/sortie"""
import sys, os, functools, threading, http.server
from playwright.sync_api import sync_playwright
page, out = os.path.abspath(sys.argv[1]), sys.argv[2]; os.makedirs(out, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=os.path.dirname(os.path.dirname(page)))); threading.Thread(target=srv.serve_forever, daemon=True).start()
KO, err = [], []
def ok(n, c, d=""): print("ok " if c else "KO ", n, d); c or KO.append(n)
M = ["fit0564", "g16", "supfit", "supg16", "supfitar", "supg16ar"]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); g = b.new_page(viewport={"width": 1440, "height": 900}); g.on("pageerror", lambda e: err.append(str(e))); g.on("console", lambda m: err.append(m.text) if m.type == "error" and "vue 3D" in m.text else None)
    g.goto("http://127.0.0.1:%d/maquette-designer/index.html" % srv.server_port); E = g.evaluate
    for k in M:
        q = E("""k=>{const l=[1e9,1e9,1e9],h=[-1e9,-1e9,-1e9];let n=0,nan=0;VM_MOTEURS.de(k).forEach(s=>s.t.forEach(f=>{n++;f.forEach(p=>{if(!p.every(Number.isFinite))nan++;p.forEach((v,i)=>{l[i]=Math.min(l[i],v);h[i]=Math.max(h[i],v)})})}));const L=MD_TEST.LIB[k],dy=VM_MOTEURS.y(k);return {l,h,n,nan,bout:l[2]+dy,axe:L.nu?L.nu.y-10:-L.saillie[0],r:-l[1],a:L.axe}}""", k)
        ok(k + " : bout de l'axe au même endroit que sur le plan", abs(q["bout"] - q["axe"]) < 0.01 and not q["nan"], q); (k == "supg16ar") or ok(k + " : ne traverse pas la plaque", q["r"] <= q["a"] + 0.01)
    E("""M=>{const d=document.createElement('div');d.id='pl';d.style='position:fixed;inset:0;z-index:999;background:#fff;display:grid;grid-template-columns:repeat(4,350px);gap:4px;align-content:start';[['fit0564',3.7],['fit0564',.55],['g16',.55],['g16',.55,1],['supfit',3.7],['supg16',.55],['supfitar',.55],['supg16ar',3.7]].forEach(([k,a,pr])=>{const c=document.createElement('canvas');c.width=700;c.height=560;c.style='width:350px;height:280px';d.append(c);window.VM3D.rendre(c,MD_TEST.solides({id:'i',type:k,x:0,y:0,rot:0,face:'dessus',prise:!!pr}),{lacet:a,site:.55})});document.body.append(d)}""", M); g.screenshot(path=out + "/planche.png", clip={"x": 0, "y": 0, "width": 1412, "height": 564}); E("document.querySelector('#pl').remove()")
    E("()=>{MD_TEST.setTemplate('vide');[['fit0564',20,10],['g16',60,10]].forEach(([k,x,y])=>Object.assign(MD_TEST.addComp(k),{x,y}));MD_TEST.select(null)}"); g.wait_for_timeout(700); g.screenshot(path=out + "/plan.png")
    n = lambda: E("MD_TEST.problems().filter(p=>/prise du moteur G16/.test(p.msg)).length")
    def pose(l): E("l=>{MD_TEST.setTemplate('vide');l.forEach(([k,x,y,rot,mir])=>{const c=MD_TEST.addComp(k);Object.assign(c,{x,y,rot,face:'dessous'});if(/g16/.test(k)&&!window.sansPrise)c.prise=true;if(mir)c.mir=true});MD_TEST.select(null)}", l)
    pose([["supg16", 20, 0, 0, 0], ["supg16", 20, 65, 180, 0]]); ok("deux G16 sur 100 mm : la place suffit", n() == 0)
    pose([["supg16", 20, 0, 0, 0], ["supg16", 20, 41, 180, 0]]); ok("dos à dos à 6 mm : les prises se touchent", n() > 0)
    pose([["g16", 40, 10, 0, 0], ["g_button", 57, 40, 0, 0]]); a = n(); pose([["g16", 40, 10, 0, 1], ["g_button", 57, 40, 0, 0]]); ok("la carte dépasse d'un côté ; retourner le moteur libère la place", a > 0 and n() == 0, (a, n()))
    pose([["g16", 30, 10, 0, 0], ["g16", 70, 10, 0, 1], ["supg16", 90, 40, 0, 0], ["supg16ar", 30, 60, 0, 0]]); g.wait_for_timeout(700); g.screenshot(path=out + "/plan-g16.png")
    E("window.sansPrise=true"); pose([["supg16", 20, 0, 0, 0], ["supg16", 20, 41, 180, 0]]); ok("G16 tel que vendu : pas de prise, pas d'alerte", n() == 0 and "f6ecc9" not in E("document.querySelector('#plan').innerHTML")); E("window.sansPrise=false")
    E("()=>{MD_TEST.setTemplate('vide');const c=MD_TEST.addComp('supg16');MD_TEST.select(c.id)}"); g.click("[data-prise]"); ok("option cochée", E("MD_TEST.state().comps[0].prise") is True and "f6ecc9" in E("document.querySelector('#plan').innerHTML")); g.locator("[data-prise]").scroll_into_view_if_needed(); g.wait_for_timeout(500); g.screenshot(path=out + "/option.png")
    g.reload(); ok("option gardée après rechargement", E("MD_TEST.state().comps[0].prise") is True); g.keyboard.press("Control+z") ; E("()=>MD_TEST.select(MD_TEST.state().comps[0].id)"); g.click("[data-prise]"); ok("option décochée", not E("MD_TEST.state().comps[0].prise"))
    for t in ("dragster", "suiveur"):
        E("t=>{MD_TEST.setTemplate(t);MD_TEST.select(null)}", t); ms = E("()=>{const c=document.querySelector('#vue3');const t=performance.now();for(let i=0;i<5;i++)VM3D.rendre(c,MD_TEST.solides(),MD_TEST.cam);return (performance.now()-t)/5}"); ok(t + " : aucune prise en contact", n() == 0); ok(t + " : vue 3D assez rapide", ms < 200, "%.0f ms" % ms)
    g.click('[data-etape="2"]'); g.click('[data-banque="libD"]')
    for k in ("fit0564", "g16"):
        q = g.locator('#libD [data-lib="%s"]' % k); q.scroll_into_view_if_needed(); g.mouse.move(700, 5); g.wait_for_timeout(500); q.hover(); g.wait_for_timeout(1200); g.locator("#fiche").screenshot(path=out + "/fiche-%s.png" % k)
    b.close()
print("KO :", KO, "erreurs :", err); sys.exit(bool(KO or err))
