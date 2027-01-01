# Test de Maquette Designer dans Chrome (sans réseau) : python3 maquette-designer/tests/test-designer.py maquette-designer/index.html
import sys, pathlib, struct, json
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
page_path = pathlib.Path(sys.argv[1]).resolve()
out = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else "/tmp")
def stl_ok(path, dec=3):
    d = open(path, "rb").read(); n = struct.unpack("<I", d[80:84])[0]
    if len(d) != 84 + 50 * n: return "taille incohérente"
    edges = {}
    for i in range(n):
        v = struct.unpack("<12f", d[84 + 50 * i:84 + 50 * i + 48])[3:]
        P = [tuple(round(x, dec) for x in v[k:k + 3]) for k in (0, 3, 6)]
        for k in range(3):
            e = (P[k], P[(k + 1) % 3]); edges[e] = edges.get(e, 0) + 1
    bad = sum(1 for (a, b), c in edges.items() if c != 1 or edges.get((b, a)) != 1)
    return "%d triangles, %s" % (n, "fermé" if bad == 0 else "%d arêtes ouvertes" % bad)
res = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    pg = b.new_page(viewport={"width": 1300, "height": 1000}, accept_downloads=True)
    pg.add_init_script("try{localStorage.setItem('vm-persp-petit','1')}catch(e){}")  # vue 3D réduite : elle ne gêne pas les gestes du test
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith(WEB) else r.continue_())
    # le plan est ramené à l'écran à chaque gabarit : le test ne dépend plus de la hauteur de la page
    pg.add_init_script("addEventListener('load',()=>{const f=MD_TEST.setTemplate;MD_TEST.setTemplate=k=>{const r=f(k);document.querySelector('#plan').scrollIntoView({block:'center',behavior:'instant'});return r;};})")
    pg.goto(adresse(page_path))
    for k in ["deuxroues", "quatreroues", "rond", "suiveur", "dragster", "voiture", "sumo", "vide"]:
        pg.evaluate("k=>MD_TEST.setTemplate(k)", k)
        pbs = pg.evaluate("MD_TEST.problems().map(p=>p.msg)")
        res["gabarit " + k + " : problèmes"] = pbs or "aucun"
        with pg.expect_download() as dl: pg.click("#expSTL")
        f = out / ("md-" + k + ".stl"); dl.value.save_as(f); res["gabarit " + k + " : STL"] = stl_ok(f)
        with pg.expect_download() as dl: pg.click("#expSVG")
        f2 = out / ("md-" + k + ".svg"); dl.value.save_as(f2); t = open(f2).read()
        res["gabarit " + k + " : SVG"] = ("mm" in t.split("\n")[1]) and t.count("<circle") + t.count("<rect")
        pg.locator("#plan").screenshot(path=str(out / ("md-" + k + ".png")))
    # ajout d'un composant depuis la bibliothèque + glisser hors du châssis
    pg.evaluate("MD_TEST.setTemplate('deuxroues')")
    n0 = pg.evaluate("MD_TEST.state().comps.length")
    res["banques"] = [pg.locator("#libG button").count(), pg.locator("#libD button").count(), pg.locator("[data-lib] svg.vg").count() == pg.evaluate("Object.values(MD_TEST.LIB).filter(l=>!l.cache).length")]
    pg.click("#masq"); res["composants masqués, trous visibles"] = [pg.locator("#plan .comp").count() == 0, pg.evaluate("MD_TEST.state().comps.length") == n0]
    bx = pg.locator("#plan").bounding_box(); pg.mouse.click(bx["x"] + bx["width"] / 2, bx["y"] + bx["height"] / 2)
    res["masqués : un clic ne choisit pas de composant"] = not str(pg.evaluate("MD_TEST.selected()") or "").startswith("c") or pg.evaluate("MD_TEST.selected()") == "chassis"
    pg.click("#masq"); res["composants réaffichés"] = pg.locator("#plan .comp").count() == n0
    pg.press('[data-lib="g_ultra"]', "Enter")
    res["composant ajouté"] = pg.evaluate("MD_TEST.state().comps.length") == n0 + 1
    cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    pg.evaluate("document.querySelector('#plan').scrollIntoView({block:'center',behavior:'instant'})")
    box = pg.locator('#plan [data-id="%s"]' % cid).bounding_box()
    pg.mouse.move(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2); pg.mouse.down()
    pg.mouse.move(box["x"] + 600, box["y"] + box["height"] / 2, steps=8); pg.mouse.up()
    res["glissé hors du châssis : signalé"] = [m for m in pg.evaluate("MD_TEST.problems().map(p=>p.msg)") if "Télémètre" in m]
    pg.keyboard.press("Control+z")
    res["annuler : revenu en place"] = [m for m in pg.evaluate("MD_TEST.problems().map(p=>p.msg)") if "Télémètre" in m] == [] or "(chevauchement possible)"
    # perçage sur le bord : export bloqué
    pg.locator("#addHole").press("Enter"); h = pg.evaluate("MD_TEST.state().holes.slice(-1)[0].id")
    pg.evaluate("id=>{const h=MD_TEST.state().holes.find(x=>x.id===id);h.x=1;h.y=50;MD_TEST.select(id);}", h)
    res["perçage au bord : STL bloqué"] = pg.locator("#expSTL").is_disabled()
    res["message"] = pg.locator("#checks li.block").first.inner_text()
    pg.evaluate("id=>MD_TEST.select(id)", h); pg.click("#del")
    res["perçage supprimé : STL débloqué"] = not pg.locator("#expSTL").is_disabled()
    # supports moteur imprimés : fixation percée, STL fourni fermé, garde au sol
    for k in ["supfit", "supg16", "supwt"]:
        pg.evaluate("MD_TEST.setTemplate('vide')"); pg.press('[data-lib="%s"]' % k, "Enter")
        res["support " + k + " : trous percés"] = pg.evaluate("MD_TEST.plate().fixHoles.length") == 4
        res["support " + k + " : fiche"] = pg.locator("#selPanel").inner_text().replace("\n", " ")
        res["support " + k + " : STL"] = stl_ok(page_path.parent / pg.locator("#selPanel a[download]").get_attribute("href"), 6)
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.press('[data-lib="g_ultra"]', "Enter"); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    # roues de la classe : montage possible ou non selon l'axe du moteur
    for tpl, old, new in [("dragster", "wheel42", "wheel64"), ("dragster", "wheel42", "wheel80"), ("deuxroues", "wheel", "wheel80"), ("deuxroues", "wheel", "wheel28")]:
        pg.evaluate("k=>MD_TEST.setTemplate(k)", tpl)
        pg.evaluate("([o,n])=>{const w=MD_TEST.state().comps.find(c=>c.type===o),L=MD_TEST.LIB;w.x+=(L[o].w-L[n].w)/2;if(w.y<0)w.y+=L[o].h-L[n].h;w.type=n;MD_TEST.select(w.id);}", [old, new])
        res["roue " + new + " sur " + tpl] = pg.evaluate("MD_TEST.problems().map(p=>p.msg)") or "compatible"
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.press('[data-lib="g_ultra"]', "Enter"); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    # roues folles : robot à plat, penché, cale proposée, cale STL fermée, cale conservée à l'enregistrement
    import base64
    P = "MD_TEST.problems().map(p=>p.msg)"
    pg.evaluate("MD_TEST.setTemplate('dragster')")
    fid = pg.evaluate("MD_TEST.state().comps.find(c=>c.type==='follew420').id")
    pg.evaluate("id=>{MD_TEST.state().comps.find(c=>c.id===id).cale=0;MD_TEST.select(id);}", fid)
    res["roue folle sans cale"] = pg.evaluate(P)
    pg.click("#selPanel [data-cale]"); res["roue folle, cale réglée"] = [pg.evaluate("id=>MD_TEST.state().comps.find(c=>c.id===id).cale", fid), pg.evaluate(P) or "à plat"]
    with pg.expect_download() as dl: pg.click("#selPanel [data-calestl]")
    dl.value.save_as(out / "cale.stl"); res["cale : STL"] = [dl.value.suggested_filename, stl_ok(out / "cale.stl")]
    pg.reload(); res["cale retrouvée après rechargement"] = pg.evaluate("MD_TEST.state().comps.find(c=>c.type==='follew420').cale")
    for k in ["folle950", "folle952", "follen20", "follew420"]:
        res["hauteur " + k] = pg.evaluate("k=>{const c=MD_TEST.state().comps.find(c=>/^folle/.test(c.type));c.type=k;c.cale=0;return MD_TEST.problems().map(p=>p.msg);}", k)
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.press('[data-lib="g_ultra"]', "Enter"); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    # servomoteurs couchés : axe au ras du bord, roue FS90R montée, robot à plat avec sa cale
    pg.evaluate("MD_TEST.setTemplate('vide')")
    pg.evaluate("()=>{const S=MD_TEST.state(),a=(t,x,y,r,f)=>{const c=MD_TEST.addComp(t);Object.assign(c,{x,y,rot:r,face:f||c.face});return c;};a('g_cservo',10,0,0);a('g_cservo',10,72.3,180);a('wheel60',-9,-9.5,0);a('wheel60',-9,101.5,0);a('follew420',115,25,90);MD_TEST.select(MD_TEST.state().comps[1].id);}")
    pg.click("#selPanel [data-flanc]"); pg.evaluate("MD_TEST.select(null)")
    ax = pg.evaluate("()=>{const g=[...document.querySelectorAll('#plan .comp')].filter(e=>MD_TEST.state().comps.find(c=>c.id===e.dataset.id).type==='g_cservo'),m=document.getElementById('plan').getScreenCTM().inverse();return g.map(e=>{const r=e.querySelector('rect[fill=\"#f4f4f4\"]').getBoundingClientRect();return Math.round(((r.x+r.width/2)*m.a+m.e)*10)/10;});}")
    res["axes des deux servomoteurs alignés"] = [ax, ax[0] == ax[1]]
    res["servomoteurs : roue folle sans cale"] = pg.evaluate("MD_TEST.problems().map(p=>p.msg)")
    pg.evaluate("()=>{const c=MD_TEST.state().comps.find(c=>c.type==='follew420');c.cale=16.05;MD_TEST.select(null);}")
    res["servomoteurs couchés, cale posée"] = pg.evaluate("MD_TEST.problems().map(p=>p.msg)") or "aucun problème"
    pg.reload(); res["flanc conservé après rechargement"] = pg.evaluate("MD_TEST.state().comps.filter(c=>c.mir).length") == 1
    pg.locator("#plan").screenshot(path=str(out / "md-servos.png"))
    pg.evaluate("()=>{MD_TEST.state().comps.find(c=>c.type==='wheel60').type='wheel42';MD_TEST.select(null);}")
    res["roue 3 mm sur servomoteur"] = [m for m in pg.evaluate("MD_TEST.problems().map(p=>p.msg)") if "monte pas" in m]
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.press('[data-lib="g_ultra"]', "Enter"); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    # sélection à la souris : éléments sous la plaque, éléments recouverts, glisser
    nom = "MD_TEST.LIB[MD_TEST.state().comps.find(c=>c.id===MD_TEST.selected()).type].name"
    ok = True
    for tpl in ["deuxroues", "quatreroues", "rond", "suiveur", "dragster"]:
        pg.evaluate("k=>MD_TEST.setTemplate(k)", tpl)
        for c in pg.evaluate("MD_TEST.state().comps.map(c=>c.id)"):
            b0 = pg.locator('#plan [data-id="%s"] > rect' % c).last.bounding_box(); pg.evaluate("MD_TEST.select(null)")
            vus = []
            for _ in range(5):
                pg.mouse.click(b0["x"] + b0["width"] * .4, b0["y"] + b0["height"] * .35); vus.append(pg.evaluate("MD_TEST.selected()"))
            if c not in vus: ok = False; res["non sélectionnable " + tpl + " " + c] = vus
    res["sélection : tous les éléments des gabarits"] = ok
    pg.evaluate("MD_TEST.setTemplate('dragster')"); c = pg.evaluate("MD_TEST.state().comps[0]"); b0 = pg.locator('#plan [data-id="%s"] > rect' % c["id"]).last.bounding_box()
    x, y = b0["x"] + b0["width"] / 2, b0["y"] + b0["height"] / 2
    pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x + 60, y + 30, steps=5); pg.mouse.up(); c2 = pg.evaluate("MD_TEST.state().comps[0]")
    res["glisser un moteur sous la plaque"] = [c2["x"] > c["x"], c2["y"] > c["y"], pg.evaluate(nom)]
    pg.evaluate("MD_TEST.select(MD_TEST.state().comps[0].id)"); pg.locator("#plan").screenshot(path=str(out / "md-dessous.png"))
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.press('[data-lib="g_ultra"]', "Enter"); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    # moteur TT : fente de la patte en T, STL de la plaque fermé ; WT751 et roue TAM6427B
    pg.evaluate("MD_TEST.setTemplate('quatreroues')"); res["patte en T : fentes"] = pg.evaluate("MD_TEST.plate().slots.filter(f=>f.comp).map(f=>[f.x,f.y,f.w,f.h].map(v=>+v.toFixed(2)))")
    res["patte en T : STL"] = stl_ok(page_path.parent / "stl/patte-t-moteur-tt.stl", 6)
    pg.evaluate("MD_TEST.setTemplate('vide')"); pg.evaluate("()=>{const a=(t,x,y)=>Object.assign(MD_TEST.addComp(t),{x,y});a('supwt',20,0);a('wheel64',11.75,-30);a('folle952',110,42);MD_TEST.select(null);}")
    res["WT751 + TAM6427B"] = pg.evaluate("MD_TEST.problems().map(p=>p.msg)")
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.press('[data-lib="g_ultra"]', "Enter"); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    # vue de côté : tous les gabarits à plat, robot penché signalé, alignement avec le plan
    etat = lambda: pg.locator("#vueEtat").inner_text()
    for tpl in ["deuxroues", "quatreroues", "rond", "suiveur", "dragster", "voiture", "sumo", "vide"]:
        pg.evaluate("k=>MD_TEST.setTemplate(k)", tpl); r = [etat()]
        pg.locator(".vuebox").screenshot(path=str(out / ("vue-%s.png" % tpl))); pg.click("#vueFace"); r.append(etat()); pg.locator(".vuebox").screenshot(path=str(out / ("face-%s.png" % tpl))); pg.click("#vueCote")
        res["vue " + tpl] = r + [pg.locator("#vueInfo").inner_text().split(").")[0]]
    pg.evaluate("MD_TEST.setTemplate('dragster')"); pg.evaluate("()=>{MD_TEST.state().comps.find(c=>c.type==='follew420').cale=0;MD_TEST.select(null);}")
    res["vue sans cale"] = [etat(), pg.evaluate("MD_TEST.problems().map(p=>p.msg)")]; pg.locator(".vuebox").screenshot(path=str(out / "vue-penche.png"))
    pg.evaluate("()=>{const c=MD_TEST.state().comps.find(c=>c.type==='follew420');c.cale=15;MD_TEST.select(null);}"); res["vue cale trop haute"] = etat()
    pg.evaluate("MD_TEST.setTemplate('dragster')"); ids = pg.evaluate("MD_TEST.state().comps.filter(c=>c.type==='wheel42').map(c=>c.id)")
    res["vue alignée sur le plan"] = pg.evaluate("id=>{const m=s=>{const r=document.querySelector(s+' [data-id=\"'+id+'\"]').getBoundingClientRect();return r.x+r.width/2;};return Math.abs(m('#plan')-m('#vue'))<3;}", ids[0])
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.press('[data-lib="g_ultra"]', "Enter"); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    # aimant : grille, bord, milieu, axe de moteur, clic sans déplacement, déplacement libre
    def glisse(i, x, y):  # amène le coin de l'élément vers (x, y), en mm du plan
        pg.evaluate("document.querySelector('#plan').scrollIntoView({block:'center',behavior:'instant'})")
        e = pg.evaluate("id=>{const S=MD_TEST.state(),e=S.comps.concat(S.holes).find(c=>c.id===id);MD_TEST.select(id);return [e.x,e.y,(()=>{const m=document.querySelector('#plan').getScreenCTM(),L=e.type?MD_TEST.LIB[e.type]:{w:0,h:0},r=e.rot%180;const w=r?L.h:L.w,h=r?L.w:L.h;return [m.a,m.e+(e.x+w/2)*m.a,m.f+(e.y+h/2)*m.a]})()]}", i)
        k, px, py = e[2]
        pg.mouse.move(px, py); pg.mouse.down(); pg.mouse.move(px + (x - e[0]) * k, py + (y - e[1]) * k, steps=6); g = pg.locator("#plan .guide").count(); pg.mouse.up()
        return pg.evaluate("id=>{const S=MD_TEST.state(),e=S.comps.concat(S.holes).find(c=>c.id===id);return [e.x,e.y]}", i) + [g]
    res["aimant par défaut"] = pg.evaluate("document.querySelector('#aimant').value")
    for t, x, y, att in [("g_ultra", 31.7, 12.1, [30, 10, 0]), ("g_ultra", 108, 78.3, [107, 77, 2]), ("g_ultra", 54.5, 22, [53.5, 20, 1])]:
        pg.evaluate("MD_TEST.setTemplate('vide')"); i = pg.evaluate("t=>MD_TEST.addComp(t).id", t); v = glisse(i, x, y); res["aimant %s %s" % (x, y)] = v == att or v
    pg.evaluate("MD_TEST.setTemplate('vide')"); pg.locator("#addHole").press("Enter"); v = glisse(pg.evaluate("MD_TEST.state().holes[0].id"), 32, 18.4); res["aimant perçage"] = v == [30, 20, 0] or v
    for tpl in ["deuxroues", "quatreroues", "rond", "suiveur", "dragster"]:  # chaque roue retrouve la place prévue dans le gabarit
        pg.evaluate("k=>MD_TEST.setTemplate(k)", tpl); bon = []
        for w in pg.evaluate("MD_TEST.state().comps.filter(c=>MD_TEST.LIB[c.type].wheel).map(c=>[c.id,c.x,c.y])"):
            glisse(w[0], w[1] + 4, w[2] + 2); pg.evaluate("w=>{const e=MD_TEST.state().comps.find(c=>c.id===w[0]);e.x=w[1]+20;MD_TEST.select(w[0]);}", w)
            v = glisse(w[0], w[1] + 3, w[2] - 1.5); bon.append(abs(v[0] - w[1]) < .02 and abs(v[1] - w[2]) < .02 and v[2] == 1 or [w, v])
        res["aimant axe " + tpl] = bon
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); w = pg.evaluate("MD_TEST.state().comps[1]"); v = glisse(w["id"], w["x"] + .5, w["y"]); res["clic tremblé : rien ne bouge"] = v[:2] == [w["x"], w["y"]]
    pg.select_option("#aimant", "10"); pg.evaluate("MD_TEST.setTemplate('vide')"); i = pg.evaluate("MD_TEST.addComp('g_ultra').id"); res["aimant 10"] = glisse(i, 24, 16)
    pg.select_option("#aimant", "0"); res["aimant non"] = glisse(i, 33.2, 17.1); pg.select_option("#aimant", "5")
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.press('[data-lib="g_ultra"]', "Enter"); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    # roues et moteurs : centrage des gabarits, attraction dans les deux sens, roue qui suit, quel que soit l'aimant
    pos = lambda i: pg.evaluate("id=>{const c=MD_TEST.state().comps.find(c=>c.id===id);return [c.x,c.y,c.rot]}", i)
    ecarts = "()=>MD_TEST.state().comps.filter(c=>MD_TEST.LIB[c.type].wheel).map(w=>{const m=MD_TEST.motorOf(w);if(!m)return 'sans moteur';const t=MD_TEST.montage(w,m);return Math.round(Math.hypot(t.x-w.x,t.y-w.y)*100)/100+(t.rot!==w.rot%180?90:0)})"
    for tpl in ["deuxroues", "quatreroues", "rond", "suiveur", "dragster"]:
        pg.evaluate("k=>MD_TEST.setTemplate(k)", tpl); res["roues centrées " + tpl] = pg.evaluate(ecarts)
    for a in ["0", "2", "5", "10"]:
        pg.select_option("#aimant", a); pg.evaluate("MD_TEST.setTemplate('vide')")
        m, w = pg.evaluate("()=>{const a=(t,x,y)=>Object.assign(MD_TEST.addComp(t),{x,y}).id,r=[a('supg16',60,10),a('wheel42',23.3,-40.7)];MD_TEST.select(null);return r}")
        glisse(m, 24, -15); r1 = pg.evaluate(ecarts); glisse(m, 41.3, 0.4); res["aimant %s : moteur vers roue, puis roue qui suit" % a] = [r1, pg.evaluate(ecarts), pos(m)[:2]]
        glisse(w, 100, 60); r2 = pg.evaluate(ecarts); glisse(w, 47, -18); res["aimant %s : roue retirée, puis remise" % a] = [r2, pg.evaluate(ecarts)]
    pg.select_option("#aimant", "5")
    pg.evaluate("MD_TEST.setTemplate('vide')"); m, w = pg.evaluate("()=>{const a=(t,x,y,r)=>Object.assign(MD_TEST.addComp(t),{x,y,rot:r||0}).id,r=[a('supg16',0,30,270),a('wheel42',60,60)];MD_TEST.select(null);return r}")
    glisse(w, -35, 37); res["roue en travers : tournée toute seule"] = [pg.evaluate(ecarts), pos(w)]
    pg.evaluate("MD_TEST.setTemplate('vide')"); i = pg.evaluate("()=>{const a=(t,x,y,r)=>Object.assign(MD_TEST.addComp(t),{x,y,rot:r||0}).id,r=[a('supg16',31.3,0),a('supg16',80,65,180)];MD_TEST.select(null);return r}")
    res["deux moteurs sur la même ligne d'axe"] = glisse(i[1], 33, 63.5)
    # demi-tours du moteur TT : axe Y = miroir gauche-droite, axe X = miroir haut-bas ; la roue suit
    for rot in [0, 90, 180, 270]:
        pg.evaluate("MD_TEST.setTemplate('vide')"); m = pg.evaluate("r=>{const m=MD_TEST.addComp('tt');Object.assign(m,{x:40,y:30,rot:r});const w=MD_TEST.addComp('wheel'),t=MD_TEST.montage(w,m);Object.assign(w,{x:t.x,y:t.y,rot:t.rot});MD_TEST.select(m.id);return m.id}", rot)
        etat2 = "()=>{const s=MD_TEST.state().comps,m=s[0],d=m.rot%180?[23.6,70]:[70,23.6],w=s[1],e=w.rot?[26,65]:[65,26],f=MD_TEST.plate().slots[0];return [f.x+f.w/2-m.x-d[0]/2,f.y+f.h/2-m.y-d[1]/2,w.x+e[0]/2-m.x-d[0]/2,w.y+e[1]/2-m.y-d[1]/2]}"
        e0 = pg.evaluate(etat2); pg.click("#ret"); e1 = pg.evaluate(etat2); pg.keyboard.press("y"); pg.click('#selPanel [data-flanc="x"]'); e2 = pg.evaluate(etat2)
        ok = lambda a, b: all(abs(u - v) < .02 for u, v in zip(a, b))
        res["TT %d° : axe Y, axe X, roue" % rot] = [ok(e1, [-e0[0], e0[1], -e0[2], e0[3]]), ok(e2, [e0[0], -e0[1], e0[2], -e0[3]]), pg.evaluate(ecarts)]
    # support imprimé de servomoteur : monté à partir du servomoteur seul sans le déplacer, trous percés, roue conservée, demi-tours
    res["support servo : STL"] = stl_ok(page_path.parent / "stl/support-servo-9g.stl", 6)
    for rot in [0, 90, 180, 270]:
        pg.evaluate("MD_TEST.setTemplate('vide')"); i = pg.evaluate("r=>{const m=MD_TEST.addComp('g_cservo');Object.assign(m,{x:50,y:35,rot:r,face:'dessus'});const w=MD_TEST.addComp('wheel60'),t=MD_TEST.montage(w,m);Object.assign(w,{x:t.x,y:t.y,rot:t.rot});MD_TEST.select(m.id);return m.id}", rot)
        pg.click("#selPanel [data-support]"); a = pg.evaluate(ecarts); t = pg.evaluate("MD_TEST.plate().fixHoles.map(f=>[f.x,f.y])"); ent = round(abs(t[0][0] - t[1][0]) + abs(t[0][1] - t[1][1]), 2)
        pg.click("#ret"); pg.click('#selPanel [data-flanc="x"]'); res["support servo %d°" % rot] = [a, ent, pg.evaluate(ecarts), pg.evaluate("MD_TEST.state().comps[0].type")]
    pg.evaluate("MD_TEST.setTemplate('vide')"); pg.evaluate("()=>{const a=(t,x,y,o)=>{const c=MD_TEST.addComp(t);Object.assign(c,{x,y},o);return c};const r=w=>{const m=MD_TEST.state().comps.slice(-2)[0],t=MD_TEST.montage(w,m);Object.assign(w,{x:t.x,y:t.y,rot:t.rot})};a('supcservo',20,0);r(a('wheel60',0,0));a('supcservo',20,72.3,{rot:180,mir:true});r(a('wheel60',0,0));const f=a('follew420',95,38,{rot:90});f.y=25;MD_TEST.select(null);}")
    res["robot à deux supports servo"] = [pg.evaluate("MD_TEST.problems().map(p=>p.msg)"), pg.evaluate(ecarts), pg.evaluate("MD_TEST.plate().fixHoles.length")]
    pg.locator(".planbox").screenshot(path=str(out / "md-servo.png")); pg.evaluate("MD_TEST.select(MD_TEST.state().comps[0].id)"); pg.locator("#selPanel").screenshot(path=str(out / "md-servo-fiche.png")); res["support servo : fiche"] = pg.locator("#selPanel").inner_text().replace("\n", " ")
    # équilibre : sans roue folle le robot bascule ; barrette de capteurs : réglage, bord du châssis, aimant
    for tpl in ["deuxroues", "rond", "suiveur", "dragster"]:
        pg.evaluate("k=>MD_TEST.setTemplate(k)", tpl); r = [etat()]; pg.evaluate("()=>{MD_TEST.choisir(MD_TEST.state().comps.filter(c=>c.type.startsWith('folle')).map(c=>c.id))}"); pg.keyboard.press("Delete"); r += [etat(), len([m for m in pg.evaluate("MD_TEST.problems().map(p=>p.msg)") if "bascule" in m])]; pg.click("#undo"); res["sans roue folle " + tpl] = r + [etat() == r[0]]
    # une roue enlevée : les deux vues montrent la même position, le robot touche le sol en trois points et rien ne passe dessous
    for tpl in ("deuxroues", "quatreroues", "dragster", "suiveur", "voiture"):
        pg.evaluate("k=>{MD_TEST.setTemplate(k);const c=MD_TEST.state().comps,i=c.findIndex(q=>q.type.startsWith('wheel'));const id=c[i].id;c.splice(i,1);MD_TEST.select(null);}", tpl); r = []
        for v in ("#vueCote", "#vueFace"): pg.click(v); r.append(pg.locator("#vueEtat").inner_text())
        r.append(pg.evaluate("()=>{const q=MD_TEST.posture(),h=MD_TEST.pointsBas().map(p=>p[0]*q.n[0]+p[1]*q.n[1]+p[2]*q.n[2]-q.bas);return [Math.min(...h)>-1e-6,h.filter(x=>x<0.02).length>=3]}"))
        # dessin : rien ne passe sous la ligne du sol (cercles inclinés exclus : leur cadre est plus grand qu'eux)
        for v in ("#vueCote", "#vueFace"):
            pg.click(v); r.append(pg.evaluate("()=>{const v=document.querySelector('#vue'),sol=v.querySelector('rect').getBoundingClientRect().top,e=v.viewBox.baseVal.width/v.getBoundingClientRect().width;const b=[...v.querySelectorAll('g.comp rect,g.comp path')].map(n=>n.getBoundingClientRect().bottom);return (Math.max(...b)-sol)*e<0.6}"))
        res["une roue en moins " + tpl] = r
    pg.click("#vueCote")
    pg.evaluate("MD_TEST.setTemplate('quatreroues')"); res["4 roues : stable"] = pg.evaluate("[MD_TEST.bascule('x'),MD_TEST.bascule('y')]")
    # barrette 5 capteurs HW-871 : même équerre, réglage à 3 mm du sol, vue de côté
    pg.evaluate("MD_TEST.setTemplate('suiveur')"); res["support HW-871"] = pg.evaluate("()=>{const S=MD_TEST.state();S.comps.splice(S.comps.findIndex(c=>c.type==='ligne3'),1);const c=MD_TEST.addComp('supligne5');return [c.x,c.y,Math.round(MD_TEST.reglage(c).sol*10)/10,MD_TEST.problems().map(p=>p.msg)]}")
    res["support HW-871 : STL"] = stl_ok(page_path.parent / "stl/support-ligne-5-capteurs.stl", 6)
    pg.evaluate("MD_TEST.setTemplate('suiveur')")
    # barrette HW-871 seule : au ras du bord avant, 2 trous, entretoises calculées, hauteur choisie, fiche
    pg.evaluate("()=>{const S=MD_TEST.state();S.comps.splice(S.comps.findIndex(c=>c.type==='ligne3'),1);MD_TEST.addComp('ligne5')}")
    l5 = "MD_TEST.state().comps.find(c=>c.type==='ligne5')"
    res["HW-871 seule"] = pg.evaluate("()=>{const c=%s,t=MD_TEST.plate().fixHoles.filter(h=>h.comp===c.id).map(h=>[h.x,h.y,h.d]);return [c.x,c.y,c.rot,c.face,t,MD_TEST.entretoise(c),MD_TEST.problems().map(p=>p.msg)]}" % l5)
    res["HW-871 seule : fiche"] = "2 entretoises rondes de" in " ".join(pg.evaluate("MD_TEST.etapesAssemblage('')"))
    pg.fill('[data-edit="cale"]', "5"); pg.press('[data-edit="cale"]', "Tab"); res["HW-871 : hauteur choisie"] = [pg.evaluate("MD_TEST.entretoise(%s).h" % l5), pg.evaluate("MD_TEST.problems().map(p=>p.msg)")]
    pg.click('[data-cale="0"]'); res["HW-871 : hauteur calculée"] = pg.evaluate("MD_TEST.entretoise(%s).choisie" % l5) is False
    with pg.expect_download() as dl: pg.click("[data-entrestl]")
    f = out / dl.value.suggested_filename; dl.value.save_as(str(f)); res["HW-871 : entretoises STL"] = f.name + " · " + str(stl_ok(f, 2))
    pg.evaluate("()=>{MD_TEST.setTemplate('vide');MD_TEST.addComp('ligne5')}"); q = pg.locator('#plan [data-id="%s"] > rect' % pg.evaluate("MD_TEST.selected()")).last.bounding_box(); gx, gy = q["x"] + q["width"] / 2, q["y"] + q["height"] * .4
    for a, b_ in [(0, -150), (-150, -3)]: pg.mouse.move(gx + a, gy); pg.mouse.down(); pg.mouse.move(gx + b_, gy, steps=8); pg.mouse.up()
    res["HW-871 glissée au bord : aimantée, percée"] = pg.evaluate("()=>{const c=%s;return [c.x,c.y,MD_TEST.plate().fixHoles.length,MD_TEST.problems().map(p=>p.msg)]}" % l5)
    pg.evaluate("%s.x=170;MD_TEST.select(null)" % l5); res["HW-871 loin du bord : signalée"] = len([m for m in pg.evaluate("MD_TEST.problems().map(p=>p.msg)") if "deux fentes" in m])
    pg.evaluate("MD_TEST.setTemplate('suiveur')")
    # WT751 tenu par l'arrière, roue autour du moteur ; ancienne roue folle de 25 mm : retirée de la liste et signalée
    res["WT751 arrière"] = pg.evaluate("()=>{MD_TEST.setTemplate('vide');const m=Object.assign(MD_TEST.addComp('supwtar'),{x:20,y:0,rot:0}),w=MD_TEST.addComp('wheelwt'),t=MD_TEST.montage(w,m);Object.assign(w,{x:t.x,y:t.y,rot:t.rot});const v=Object.assign(MD_TEST.addComp('wheel64'),{x:20,y:-29});MD_TEST.select(null);return [w.y+30,MD_TEST.motorOf(w)===m,!!MD_TEST.motorOf(v),MD_TEST.plate().fixHoles.length]}")
    res["WT751 arrière : STL"] = stl_ok(page_path.parent / "stl/support-wt751-arriere.stl", 5); res["cales W420 : STL"] = [stl_ok(page_path.parent / ("stl/cale-w420-%smm.stl" % k), 5) for k in ("7", "8-75")]
    res["FIT0564 et G16 arrière"] = pg.evaluate("()=>[['supfitar','wheel3320'],['supfitar','wheel3222'],['supg16ar','wheel3320'],['supg16ar','wheel3222'],['supg16ar','wheel42']].map(([k,r])=>{MD_TEST.setTemplate('vide');const m=Object.assign(MD_TEST.addComp(k),{x:20,y:0,rot:0}),w=MD_TEST.addComp(r),t=MD_TEST.montage(w,m);Object.assign(w,{x:t.x,y:t.y,rot:t.rot});return MD_TEST.motorOf(w)===m})"); res["bride arrière : STL"] = stl_ok(page_path.parent / "stl/support-arriere-fit0564-g16.stl", 5)
    res["GM25"] = pg.evaluate("()=>[['supgmar','wheelwt'],['gm25','wheel64'],['gm25','wheelwt']].map(([k,r])=>{MD_TEST.setTemplate('vide');const m=Object.assign(MD_TEST.addComp(k),{x:20,y:0,rot:0}),w=MD_TEST.addComp(r),t=MD_TEST.montage(w,m);Object.assign(w,{x:t.x,y:t.y,rot:t.rot});return MD_TEST.motorOf(w)===m})")
    res["ancienne roue folle"] = pg.evaluate("()=>{MD_TEST.setTemplate('vide');MD_TEST.addComp('caster');return [!!document.querySelector('[data-lib=caster]'),MD_TEST.problems().filter(p=>p.msg.includes('hauteur est inconnue')).length]}"); pg.evaluate("MD_TEST.setTemplate('suiveur')")
    res["support ligne : STL"] = stl_ok(page_path.parent / "stl/support-ligne-3-capteurs.stl", 6)
    pg.evaluate("MD_TEST.setTemplate('suiveur')"); l3 = pg.evaluate("MD_TEST.state().comps.slice(-1)[0]"); res["barrette : réglage"] = pg.evaluate("MD_TEST.reglage(MD_TEST.state().comps.slice(-1)[0])")
    res["barrette : longueur du robot"] = pg.evaluate("()=>{const c=MD_TEST.state().comps;return Math.max(...c.map(k=>k.x+(k.rot%180?MD_TEST.LIB[k.type].h:MD_TEST.LIB[k.type].w)))}")
    v = glisse(l3["id"], l3["x"] + 5, l3["y"] + 3); res["barrette : aimantée au bord"] = v[0] == l3["x"] or v
    pg.evaluate("id=>{const c=MD_TEST.state().comps.find(c=>c.id===id);c.x=120;MD_TEST.select(id)}", l3["id"]); res["barrette mal placée : signalée"] = len([m for m in pg.evaluate("MD_TEST.problems().map(p=>p.msg)") if "bord droit" in m])
    # roue folle hors du châssis : ne porte pas le robot
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.evaluate("()=>{const a=MD_TEST.addComp('follew420');a.x=200;a.y=48;MD_TEST.select(null)}"); r = [etat(), "ne compte pas" in pg.locator("#vueInfo").inner_text()]
    pg.evaluate("()=>{const S=MD_TEST.state();S.comps=S.comps.filter(c=>c.type!=='folle952');MD_TEST.select(null)}"); res["roue folle hors du châssis"] = r + [etat()]
    # contour libre : tracé point par point, points, courbes, recalage, annulation, fichier
    XY = lambda x, y: pg.evaluate("([x,y])=>{const m=document.querySelector('#plan').getScreenCTM();return [m.e+x*m.a,m.f+y*m.a]}", [x, y])
    vue0 = "document.querySelector('#plan').scrollIntoView({block:'center',behavior:'instant'})"; ch = lambda: pg.evaluate("(({shape,L,W,pts})=>[shape,L,W,(pts||[]).map(p=>[p.x,p.y,p.r,p.f])])(MD_TEST.state().chassis)")
    def tire(sel_, dx, dy):
        pg.evaluate(vue0); b0 = pg.locator(sel_).bounding_box(); X, Y = b0["x"] + b0["width"] / 2, b0["y"] + b0["height"] / 2; a = pg.evaluate("document.querySelector('#plan').getScreenCTM().a"); pg.mouse.move(X, Y); pg.mouse.down(); pg.mouse.move(X + dx * a, Y + dy * a, steps=6); pg.mouse.up()
    pg.evaluate("MD_TEST.setTemplate('vide')"); pg.click("#tracer"); pg.evaluate(vue0)
    for x, y in [(21, 9), (141, 11), (160, 50), (140, 91)]: pg.mouse.click(*XY(x, y))
    pg.locator(".stagebox").screenshot(path=str(out / "md-trace.png")); r = [pg.evaluate("MD_TEST.trace().pts.length")]; pg.mouse.click(*XY(60, 60)); pg.click("#trMoins"); pg.mouse.click(*XY(20, 90)); pg.mouse.click(*XY(20, 10))
    res["tracé point par point"] = r + [ch(), pg.evaluate("MD_TEST.trace()"), pg.evaluate("MD_TEST.problems().length")]
    tire('#plan [data-pt] >> nth=2', 20, 0); res["point glissé"] = ch(); tire('#plan [data-co] >> nth=4', -15, 0); res["côté bombé vers l'extérieur (contour recalé)"] = ch()
    pg.fill('#selPanel [data-ct="f"]', "-10"); pg.keyboard.press("Tab"); res["côté creusé"] = ch(); pg.click('#selPanel [data-cb="droit"]'); pg.click('#selPanel [data-cb="plus"]'); res["point ajouté"] = len(ch()[3]); pg.keyboard.press("Delete"); res["point retiré"] = len(ch()[3])
    pg.mouse.click(*XY(60, 20)); pg.fill('#selPanel [data-conge="tous"]', "24"); pg.keyboard.press("Tab"); res["coins arrondis"] = [p[2] for p in ch()[3]]; pg.locator("#plan").screenshot(path=str(out / "md-libre.png")); pg.locator("#selPanel").screenshot(path=str(out / "md-libre-fiche.png"))
    with pg.expect_download() as d: pg.click("#expSTL")
    d.value.save_as(str(out / "libre.stl")); res["contour libre : STL"] = stl_ok(out / "libre.stl", 1); av = ch(); pg.reload(); res["contour libre retrouvé après rechargement"] = ch() == av
    pg.select_option("#shape", "circle"); pg.select_option("#shape", "libre"); r = ch(); pg.click("#undo"); res["disque converti en points"] = [r[0], r[1], r[2], len(r[3]), ch()[0]]
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); n1 = etat(); pg.select_option("#shape", "libre"); res["gabarit converti : rien ne change"] = [etat() == n1, pg.evaluate("MD_TEST.problems().length"), pg.evaluate("MD_TEST.plate().chassis.L")]
    pg.click("#tracer"); pg.keyboard.press("Escape"); res["tracé annulé"] = [pg.evaluate("MD_TEST.trace()"), ch()[0]]
    # cales de la bibliothèque : sur la roue folle choisie, sur mesure, cumul des cales Pololu, roue folle ajoutée si besoin
    cales = lambda: pg.evaluate("MD_TEST.state().comps.filter(c=>c.type.startsWith('folle')).map(c=>[c.type,c.cale||0])"); r = []
    pg.evaluate("MD_TEST.setTemplate('dragster')"); pg.evaluate("()=>{MD_TEST.state().comps.find(c=>c.type==='follew420').cale=0;MD_TEST.select(null)}"); r.append(etat())
    pg.click('[data-cale-lib="mesure"]'); r += [cales(), etat()]; pg.click('[data-cale-lib="w875"]'); r.append(cales()); pg.click('[data-cale-lib="w7"]'); r += [cales(), etat()]; pg.click("#undo"); r.append(cales())
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.evaluate("()=>{MD_TEST.state().comps.find(c=>c.type==='folle952').cale=0;MD_TEST.select(null)}"); pg.click('[data-cale-lib="p16"]'); pg.click('[data-cale-lib="p32"]'); r += [cales(), etat(), pg.locator("#plan .cale").count()]; pg.locator("main").screenshot(path=str(out / "md-cale.png")); pg.locator("#libD").evaluate("e=>e.scrollTop=e.scrollHeight"); pg.locator("#libD").screenshot(path=str(out / "md-cale-lib.png"))
    pg.evaluate("MD_TEST.setTemplate('vide')"); pg.click('[data-cale-lib="w7"]'); res["cales de la bibliothèque"] = r + [cales()]
    # sélection multiple, alignement, répartition, déplacement de groupe
    pg.evaluate("MD_TEST.setTemplate('vide')"); ids = pg.evaluate("()=>{const a=(t,x,y)=>Object.assign(MD_TEST.addComp(t),{x,y}).id,r=[a('g_led',5,8),a('g_ultra',32,40),a('g_button',110,70)];MD_TEST.select(null);return r}")
    xy = lambda: [pg.evaluate("id=>{const c=MD_TEST.state().comps.find(c=>c.id===id);return [c.x,c.y]}", i) for i in ids]
    def clic(i, **k): pg.evaluate("document.querySelector('#plan').scrollIntoView({block:'center',behavior:'instant'})"); b0 = pg.locator('#plan [data-id="%s"] > rect' % i).last.bounding_box(); pg.mouse.click(b0["x"] + b0["width"] / 2, b0["y"] + b0["height"] / 2)
    clic(ids[0]); pg.keyboard.down("Shift"); clic(ids[1]); clic(ids[2]); n3 = pg.evaluate("MD_TEST.choix().length"); clic(ids[1]); n2 = pg.evaluate("MD_TEST.choix().length"); clic(ids[1]); pg.keyboard.up("Shift"); res["Maj + clic : 3, 2, 3"] = [n3, n2, pg.evaluate("MD_TEST.choix().length")]
    pg.click("#al"); att = {"g": [[5, 8], [5, 40], [5, 70]], "c": [[57.5, 8], [46, 40], [57.5, 70]], "d": [[110, 8], [87, 40], [110, 70]], "h": [[5, 8], [32, 8], [110, 8]], "m": [[5, 39], [32, 37.5], [110, 39]], "b": [[5, 70], [32, 67], [110, 70]], "H": [[5, 8], [46, 40], [110, 70]], "V": [[5, 8], [32, 37.5], [110, 70]]}
    for k, v in att.items():
        pg.click('[data-al="%s"]' % k); a = xy(); pg.click("#undo"); res["aligner " + k] = all(abs(p - q) < .02 for u, w in zip(a, v) for p, q in zip(u, w)) or a
    res["annuler garde la sélection"] = pg.evaluate("MD_TEST.choix().length")
    pg.select_option("#alRef", "chassis"); pg.click('[data-al="c"]'); pg.click('[data-al="V"]'); res["aligner sur le châssis"] = xy(); pg.click("#undo"); pg.click("#undo"); pg.select_option("#alRef", "eux")
    a = xy(); glisse2 = pg.evaluate("id=>{const c=MD_TEST.state().comps.find(c=>c.id===id),m=document.querySelector('#plan').getScreenCTM();return [m.a,m.e+(c.x+10)*m.a,m.f+(c.y+10)*m.a]}", ids[0]); k, px, py = glisse2
    pg.mouse.move(px, py); pg.mouse.down(); pg.mouse.move(px + 10 * k, py + 7 * k, steps=5); pg.mouse.up(); z2 = xy(); res["groupe déplacé ensemble"] = [z2[0], all(abs((q[0] - p[0]) - (z2[0][0] - a[0][0])) < .02 and abs((q[1] - p[1]) - (z2[0][1] - a[0][1])) < .02 for p, q in zip(a, z2)), pg.evaluate("MD_TEST.choix().length")]
    pg.keyboard.press("ArrowRight"); res["groupe : flèche"] = [round(q[0] - p[0], 2) for p, q in zip(z2, xy())]
    m = pg.evaluate("()=>{const m=document.querySelector('#plan').getScreenCTM();return [m.a,m.e,m.f]}"); P = lambda x, y: (m[1] + x * m[0], m[2] + y * m[0])
    pg.mouse.click(*P(140, 10)); n0b = pg.evaluate("MD_TEST.choix().length"); pg.mouse.move(*P(2, 2)); pg.mouse.down(); pg.mouse.move(*P(90, 70), steps=5); cad = pg.locator("#plan .lasso").count(); pg.mouse.up(); res["cadre de sélection"] = [n0b, cad, pg.evaluate("MD_TEST.choix().length")]
    pg.keyboard.press("Delete"); res["groupe supprimé"] = pg.evaluate("MD_TEST.state().comps.length"); pg.click("#al")
    pg.evaluate("MD_TEST.setTemplate('quatreroues')"); pg.evaluate("()=>{const c=MD_TEST.state().comps;c[1].x+=0;MD_TEST.choisir([c[0].id,c[4].id,c[3].id]);MD_TEST.aligner('c')}"); res["moteurs alignés : roues montées"] = [pg.evaluate(ecarts), pg.evaluate("[0,3].map(i=>MD_TEST.state().comps[i].x)")]
    # plein écran
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); h0 = pg.locator("#plan").bounding_box()["height"]; pg.click("#plein"); pg.wait_for_timeout(300); r = [pg.evaluate("!!document.fullscreenElement"), pg.locator("#plein").inner_text(), pg.locator("#plan").bounding_box()["height"] > h0, etat()]; pg.screenshot(path=str(out / "md-plein.png"))
    pg.click("#plein"); pg.wait_for_timeout(300); r += [pg.evaluate("!!document.fullscreenElement"), pg.locator("#plein").inner_text()]
    pg.click("#plein"); pg.wait_for_timeout(200); pg.evaluate("document.exitFullscreen()"); pg.wait_for_timeout(300); res["plein écran"] = r + [pg.evaluate("document.body.className")]
    # ancien projet avec le coupleur 2 × 2 : toujours lisible
    pg.evaluate("()=>{MD_TEST.setTemplate('vide');Object.assign(MD_TEST.addComp('aa22'),{x:20,y:20});MD_TEST.select(null)}"); pg.reload(); res["ancien coupleur conservé"] = [pg.evaluate("MD_TEST.state().comps.map(c=>c.type)"), pg.locator('[data-lib="aa22"]').count()]
    # zoom : boutons, molette, déplacement du fond, glisser précis en zoom, deux doigts
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); z = lambda: pg.locator("#zNiv").inner_text(); r = [z()]; pg.click("#zPlus"); pg.click("#zPlus"); r.append(z())
    bb = pg.locator("#plan").bounding_box(); cx, cy = bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2; k0 = pg.evaluate("MD_TEST.cadre()")
    pg.evaluate("MD_TEST.select(null)"); s0 = pg.evaluate("JSON.stringify(MD_TEST.state())"); ech = pg.evaluate("document.querySelector('#plan').getScreenCTM().a")
    vide = pg.evaluate("()=>{const m=document.querySelector('#plan').getScreenCTM();return [m.e+82*m.a,m.f+30*m.a]}")
    pg.mouse.move(*vide); pg.mouse.down(); pg.mouse.move(vide[0] + 60, vide[1] + 30, steps=4); pg.mouse.up(); k1 = pg.evaluate("MD_TEST.cadre()")
    res["zoom : niveaux"] = r; res["zoom : fond déplacé"] = [round((k0["x"] - k1["x"]) * ech), round((k0["y"] - k1["y"]) * ech), pg.evaluate("JSON.stringify(MD_TEST.state())") == s0]
    pg.locator(".planbox").screenshot(path=str(out / "md-zoom.png"))
    res["zoom : vue de côté inchangée"] = etat()
    pg.click("#zNiv"); res["zoom : retour"] = z()
    pg.keyboard.down("Control"); pg.mouse.move(vide[0], vide[1]); pg.mouse.wheel(0, -60); pg.mouse.wheel(0, -60); pg.keyboard.up("Control"); res["zoom : Ctrl + molette"] = z()
    w = pg.evaluate("MD_TEST.state().comps[5]"); res["zoom : glisser l'Arduino"] = glisse(w["id"], 81, 31) ; pg.click("#zNiv")
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.press('[data-lib="g_ultra"]', "Enter"); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    # rotation
    pg.evaluate("id=>MD_TEST.select(id)", cid); pg.click("#rot")
    res["rotation"] = pg.evaluate("id=>MD_TEST.state().comps.find(c=>c.id===id).rot", cid)
    # roue déplacée sur la plaque : frottement signalé
    pg.evaluate("MD_TEST.setTemplate('deuxroues')")
    pg.evaluate("()=>{const w=MD_TEST.state().comps.find(c=>c.type==='wheel');w.y=10;MD_TEST.select(w.id);}")
    res["roue sur la plaque : signalée"] = [m for m in pg.evaluate("MD_TEST.problems().map(p=>p.msg)") if "frotte" in m]
    pg.keyboard.press("Control+z")
    # impression 1:1
    s = pg.evaluate("MD_TEST.printSheet()"); res["impression : unités mm"] = 'mm" height' in s and "50 mm" in s
    # sauvegarde automatique : rechargement
    pg.reload(); res["projet retrouvé après rechargement"] = pg.evaluate("MD_TEST.state().comps.length") == n0 + 1
    # téléphone
    m = b.new_page(viewport={"width": 390, "height": 860}); m.route("**/*", lambda r: r.abort() if not r.request.url.startswith(WEB) else r.continue_())
    m.goto(adresse(page_path)); m.screenshot(path=str(out / "md-mobile.png"), full_page=False)
    res["téléphone : pas de défilement horizontal"] = m.evaluate("document.documentElement.scrollWidth<=window.innerWidth+1")
    c = b.new_context(viewport={"width": 390, "height": 860}, has_touch=True, is_mobile=True).new_page(); c.add_init_script("try{localStorage.setItem('vm-persp-petit','1')}catch(e){}"); c.route("**/*", lambda r: r.abort() if not r.request.url.startswith(WEB) else r.continue_()); c.goto(adresse(page_path))
    c.evaluate("document.querySelector('#plan').scrollIntoView({block:'center',behavior:'instant'})"); cd = c.context.new_cdp_session(c); bb = c.locator("#plan").bounding_box(); X, Y = bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2
    s0 = c.evaluate("JSON.stringify(MD_TEST.state())"); T = lambda t, d: cd.send("Input.dispatchTouchEvent", {"type": t, "touchPoints": [{"x": X - d, "y": Y, "id": 1}, {"x": X + d, "y": Y, "id": 2}] if d else []})
    cd.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": X - 40, "y": Y, "id": 1}]}); T("touchStart", 40)
    for d in range(45, 101, 5): T("touchMove", d)
    T("touchEnd", 0); res["zoom : deux doigts"] = [c.locator("#zNiv").inner_text(), c.evaluate("JSON.stringify(MD_TEST.state())") == s0]; c.screenshot(path=str(out / "md-pince.png"))
    pg.screenshot(path=str(out / "md-page.png"), full_page=True)
    res["erreurs JS"] = errors
    b.close()
for k, v in res.items(): print(k, ":", v)
