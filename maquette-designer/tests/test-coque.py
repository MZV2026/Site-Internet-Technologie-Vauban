# Coque dans VauMaker, sur les gabarits et un sumo complet : python3 maquette-designer/tests/test-coque.py maquette-designer/index.html /tmp/sortie
import sys, pathlib, struct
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
    photo = lambda n, s: (pg.wait_for_timeout(700), pg.locator(s).screenshot(path=str(out / (n + ".png"))))
    def stl(d):
        n = struct.unpack("<I", d[80:84])[0]; ar = {}; vol = 0; P = []
        for i in range(n):
            v = struct.unpack("<9f", d[96 + 50 * i:132 + 50 * i]); q = [tuple(round(c, 3) for c in v[k:k + 3]) for k in (0, 3, 6)]; P += q; a, c, e = q
            vol += (a[0]*(c[1]*e[2]-c[2]*e[1])-a[1]*(c[0]*e[2]-c[2]*e[0])+a[2]*(c[0]*e[1]-c[1]*e[0]))/6
            for k in range(3): z = (q[k], q[(k+1) % 3]); ar[z] = ar.get(z, 0) + 1
        return n, "ouvertes", sum(1 for (a, c), k in ar.items() if ar.get((c, a)) != k), "cm3", round(vol/1000, 1), [round(max(p[k] for p in P) - min(p[k] for p in P), 1) for k in range(3)]
    def essai(nom):
        pg.locator('[data-coque="creer"]').click(); q = E("(()=>{const q=MD_TEST.coque();return {H:q.H,vis:q.vis,notes:q.notes,ouv:q.ouv.map(o=>[o.nom,...[o.x,o.y,o.w,o.h,o.z0,o.z1].map(v=>Math.round(v*10)/10)])}})()")
        print("==", nom, "H", q["H"], "vis", q["vis"], "problèmes", [m["msg"] for m in E("MD_TEST.problems()")]); [print("   ouverture", o) for o in q["ouv"]]; [print("   !", n) for n in q["notes"]]
        with pg.expect_download() as dl: pg.click('[data-coque="stl"]')
        f = out / dl.value.suggested_filename; dl.value.save_as(str(f)); print("  ", f.name, *stl(f.read_bytes()))
        photo(nom + "-voile", "#vue3"); pg.select_option("[data-coque-vue]", "pleine"); photo(nom, "#vue3")
        print("   points de composants dans la coque :", E("""()=>{ // lancer de rayon vertical dans le maillage
          const T=MD_TEST.coqueTriangles(),S=MD_TEST.state();let n=0,t=0,g=5;const al=()=>(g=g*16807%2147483647)/2147483647;
          const dans=(x,y,z)=>{let k=0;for(const [a,b,c] of T){const d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(Math.abs(d)<1e-9)continue;const u=((x-a[0])*(c[1]-a[1])-(y-a[1])*(c[0]-a[0]))/d,v=((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]))/d;if(u<0||v<0||u+v>1)continue;if(a[2]+u*(b[2]-a[2])+v*(c[2]-a[2])>z)k++;}return k%2===1;};
          S.comps.forEach(c=>MD_TEST.boitesCoque(c).forEach(q=>{const k=MD_TEST.zone(c,q[0],q[1],q[2],q[3]);for(let i=0;i<250;i++){t++;if(dans(k.x+al()*k.w,k.y+al()*k.h,Math.max(0,q[4])+al()*(q[5]-Math.max(0,q[4]))))n++;}}));return n+' / '+t}"""))
    for k in ("deuxroues", "quatreroues", "rond", "suiveur", "dragster", "voiture"): E("k=>MD_TEST.setTemplate(k)", k); essai(k)
    E("(()=>{MD_TEST.setTemplate('sumo');const s=MD_TEST.state(),u=s.comps.find(c=>c.type==='uno');s.comps=s.comps.filter(c=>c.type!=='uno');MD_TEST.addComp('unomdrv');let c=s.comps.slice(-1)[0];c.x=76;c.y=23.3;c.rot=0;MD_TEST.addComp('lame100');MD_TEST.addComp('ultrad');MD_TEST.select(null)})()"); essai("sumo"); photo("sumo-plan", "#plan"); photo("sumo-cote", "#vue"); photo("panneau", "#coquePanel")
    pg.click('[data-cam="-2.5,0.5"]'); photo("sumo-arriere", "#vue3"); pg.click('[data-cam="0.62,-0.6"]'); photo("sumo-dessous", "#vue3")
    n0 = E("MD_TEST.plate().fixHoles.length"); pg.fill("[data-coque-h]", "30"); pg.press("[data-coque-h]", "Tab"); print("trop basse :", E("MD_TEST.coque().notes")); pg.click('[data-coque="auto"]')
    pg.reload(); print("gardée après rechargement :", E("!!MD_TEST.state().coque"), E("MD_TEST.plate().fixHoles.length") == n0); print("temps :", E("(()=>{const s=MD_TEST.state();s.chassis.t=3.1;const t=performance.now();MD_TEST.coqueTriangles();return Math.round(performance.now()-t)})()"), "ms")
    pg.click('[data-coque="enlever"]'); print("enlevée, trous en moins :", n0 - E("MD_TEST.plate().fixHoles.length")); print("erreurs :", err); b.close()
