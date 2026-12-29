# Masquer un composant, perçage aimanté, côté redessiné, robot sans roues, gabarit sumo : python3 maquette-designer/tests/test-remarques-22dec.py maquette-designer/index.html /tmp/sortie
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
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); pg = b.new_page(viewport={"width": 1300, "height": 1000}); err = []
    pg.add_init_script("try{localStorage.setItem('vm-persp-petit','1')}catch(e){}")  # vue 3D réduite : elle ne gêne pas les gestes du test
    pg.on("pageerror", lambda e: err.append(str(e))); pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith(WEB) else r.continue_()); pg.goto(adresse(page))
    E = pg.evaluate
    def gab(k): E("k=>{MD_TEST.setTemplate(k);document.querySelector('#plan').scrollIntoView({block:'center',behavior:'instant'})}", k)
    def ecran(x, y): return E("([x,y])=>{const s=document.querySelector('#plan'),p=s.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(s.getScreenCTM());return [q.x,q.y]}", [x, y])
    def clic(x, y, **k): pg.mouse.click(*ecran(x, y), **k)
    def glisse(a, c): pg.mouse.move(*ecran(*a)); pg.mouse.down(); pg.mouse.move(*ecran((a[0]+c[0])/2, (a[1]+c[1])/2), steps=4); pg.mouse.move(*ecran(*c), steps=4); pg.mouse.up()
    def photo(n, sel="#plan"): pg.locator(sel).screenshot(path=str(out / (n + ".png")))
    pts = "MD_TEST.state().chassis.pts.map(p=>[p.x,p.y])"
    # sans roues
    gab("deuxroues"); print("à plat avec ses roues :", E("MD_TEST.posture().x.plat"))
    E("(()=>{const s=MD_TEST.state();s.comps=s.comps.filter(c=>c.type!=='wheel');MD_TEST.select(null)})()"); r = E("(()=>{const q=MD_TEST.posture();return [q.chute,q.x.plat,q.x.phi*57.3]})()"); print("sans roues, penché :", r, E("MD_TEST.problems().length")); photo("sans-roues", "#vue"); print("état affiché :", E("document.querySelector('#vue').closest('section,.box,div').parentElement.innerText.slice(0,260)"))
    gab("vide"); print("plaque seule : pas de posture", E("MD_TEST.posture()") is None)
    # masquer un seul composant
    gab("deuxroues"); n = pg.locator("#plan .comp").count(); clic(120, 60, button="right"); print("menu :", pg.locator("#menuPlan button").all_inner_texts())
    photo("menu", "body"); pg.locator("#menuPlan button", has_text="Masquer").first.click(); print("un de moins :", pg.locator("#plan .comp").count() == n - 1, pg.inner_text("#montrer")); photo("masque-un")
    pg.click("#montrer"); print("réaffiché :", pg.locator("#plan .comp").count() == n)
    clic(120, 60); print("bouton :", pg.inner_text("#masq")); pg.click("#masq"); print("masqué au bouton :", pg.locator("#plan .comp").count() == n - 1); pg.keyboard.press("Control+z"); print("annulé :", pg.locator("#plan .comp").count() == n)
    # perçage aimanté sur un module Grove
    gab("vide"); E("(()=>{MD_TEST.addComp('g_mdrv')})()"); c = E("(()=>{const c=MD_TEST.state().comps[0];return [c.x,c.y]})()"); pg.click("#addHole"); t = E("MD_TEST.trousLibres()"); print("trous proposés :", t, c)
    h0 = E("(()=>{const h=MD_TEST.state().holes.slice(-1)[0];return [h.x,h.y,h.d]})()"); glisse(h0[:2], (t[0]["x"] + 1.5, t[0]["y"] + 1)); print("perçage :", h0, "->", E("(()=>{const h=MD_TEST.state().holes.slice(-1)[0];return [h.x,h.y,h.d]})()")); photo("percage")
    glisse((t[0]["x"], t[0]["y"]), (20, 20)); print("éloigné :", E("(()=>{const h=MD_TEST.state().holes.slice(-1)[0];return [h.x,h.y,h.d]})()"))
    # côté droit supprimé puis redessiné en pointe
    gab("vide"); clic(150, 30); print("côté choisi :", E("MD_TEST.selected()"), "| forme gardée :", E("MD_TEST.state().chassis.shape")); photo("cote"); pg.keyboard.press("Delete"); clic(180, 50); photo("cote-refait"); clic(150, 100); print("pointe :", E(pts), E("MD_TEST.state().chassis.L"))
    pg.keyboard.press("Control+z"); print("annulé :", E("MD_TEST.state().chassis.shape"))
    # une partie, de point à point le long des côtés
    pg.click("#retracer"); clic(50, 0); clic(50, 20); clic(100, 20); photo("partie"); clic(100, 0); print("encoche en haut :", E(pts), E("MD_TEST.problems()"))
    pg.click("#retracer"); clic(150, 0); clic(150, 100); print("rien à l'intérieur, contour valide :", len(E(pts)), E("MD_TEST.problems().filter(p=>p.block).length"))
    gab("vide"); pg.click("#retracer"); clic(110, 0); clic(150, 40); print("coin coupé :", E(pts))
    gab("rond"); clic(190, 95); print("disque :", E("MD_TEST.selected()")); pg.keyboard.press("Escape")
    # sumo : base, conseils, lame, télémètre debout, vue en perspective
    import struct
    def stl(nom, js):
        d = bytes(E("Array.from(new Uint8Array(%s))" % js)); (out / nom).write_bytes(d); n = struct.unpack("<I", d[80:84])[0]; ar = {}; vol = 0; P = []
        for i in range(n):
            v = struct.unpack("<9f", d[96 + 50 * i:132 + 50 * i]); q = [tuple(round(c, 3) for c in v[k:k + 3]) for k in (0, 3, 6)]; P += q; a, b_, c = q
            vol += (a[0]*(b_[1]*c[2]-b_[2]*c[1])-a[1]*(b_[0]*c[2]-b_[2]*c[0])+a[2]*(b_[0]*c[1]-b_[1]*c[0]))/6
            for k in range(3): e = (q[k], q[(k+1) % 3]); ar[e] = ar.get(e, 0) + 1
        print(nom, n, "triangles, arêtes ouvertes :", sum(1 for (a, b_), k in ar.items() if ar.get((b_, a)) != k), "volume", round(vol), "encombrement", [round(max(p[k] for p in P) - min(p[k] for p in P), 1) for k in range(3)])
    msg = lambda: [m["msg"] for m in E("MD_TEST.problems()")]; con = lambda: pg.locator("#conseils li").all_inner_texts()
    def attendre(): pg.wait_for_timeout(500)
    gab("sumo"); attendre(); print("sumo :", msg(), E("(()=>{const q=MD_TEST.posture();return [q.chute,q.x.plat,q.y.plat]})()")); print(*con(), sep="\n  "); photo("sumo"); pg.click("#perspPetit"); attendre(); photo("sumo-3d", "#vue3")
    E("MD_TEST.addComp('g_mdrv')"); E("(()=>{const c=MD_TEST.state().comps.slice(-1)[0];c.rot=90;c.x=2;c.y=20;MD_TEST.select(null)})()")
    for k in ("lame100", "ultrad"): E("k=>{MD_TEST.addComp(k)}", k); print(k, E("(()=>{const c=MD_TEST.state().comps.slice(-1)[0];return [c.x,c.y,c.rot,c.face]})()"), msg())
    for y in (0, 80): E("MD_TEST.addComp('g_line')"); E("y=>{const c=MD_TEST.state().comps.slice(-1)[0];c.face='dessous';c.x=134;c.y=y;MD_TEST.select(null)}", y); print("  ", con())
    attendre(); print("complet :", msg(), E("(()=>{const q=MD_TEST.posture();return [q.chute,q.x.plat]})()"), "lame", E("MD_TEST.lameH()")); photo("sumo-complet"); pg.click("#vueCote"); photo("sumo-cote", "#vue"); photo("complet-3d", "#vue3"); pg.click('[data-cam="0.62,-0.6"]'); attendre(); photo("complet-dessous", "#vue3"); pg.click('[data-cam="0.62,0.5"]'); attendre()
    pg.click("#vueFace"); photo("sumo-face", "#vue"); photo("panneau", ".vuebox"); photo("verifier", "#etape3")
    print("temps de la vue 3D (ms) :", E("(()=>{const t=performance.now();MD_TEST.vue3();return Math.round(performance.now()-t)})()"))
    stl("lame.stl", "MD_TEST.lameSTL(100,35.5)"); stl("equerre.stl", "MD_TEST.equerreSTL()")
    for k in ("deuxroues", "quatreroues", "rond", "suiveur", "dragster", "voiture"): gab(k); attendre(); photo("3d-" + k, "#vue3"); print(k, con())
    # éléments ajoutés plusieurs fois : jamais empilés ; anciens projets : un message et un bouton
    al = lambda: pg.locator("#checks li").all_inner_texts()
    gab("suiveur"); E("(()=>{const s=MD_TEST.state();s.comps=s.comps.filter(c=>c.type!=='wheel42');MD_TEST.select(null)})()")
    for i in range(4): pg.press('[data-lib="wheel28"]', "Enter")
    print("roues posées :", E("MD_TEST.state().comps.filter(c=>c.type==='wheel28').map(c=>[c.x,c.y,!!MD_TEST.motorOf(c)])")); print("alertes :", al())
    gab("suiveur"); E("(()=>{const s=MD_TEST.state();for(let i=0;i<6;i++)s.comps.push({id:'z'+i,type:'wheel28',x:66,y:41.5,rot:0,face:'dessous'});MD_TEST.select(null)})()"); print("pile de 6 :", al()); photo("pile", "#checks")
    pg.click("[data-doublons]"); print("après le bouton :", al()); E("MD_TEST.select('z0')"); pg.click("#del"); print("roue retirée :", al())
    pg.set_viewport_size({"width": 390, "height": 800}); gab("sumo"); attendre(); print("téléphone, débordement :", E("document.documentElement.scrollWidth-innerWidth")); photo("tel", ".vuebox")
    print("erreurs :", err); b.close()
