# Test de Maquette Designer dans Chrome (sans réseau) : python3 maquette-designer/tests/test-designer.py maquette-designer/index.html
import sys, pathlib, struct, json
from playwright.sync_api import sync_playwright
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
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith("file:") else r.continue_())
    pg.goto(page_path.as_uri())
    for k in ["deuxroues", "quatreroues", "rond", "suiveur", "dragster", "vide"]:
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
    res["banques"] = [pg.locator("#libG button").count(), pg.locator("#libD button").count(), pg.locator("#libG svg.vg").count() + pg.locator("#libD svg.vg").count() == pg.evaluate("Object.keys(MD_TEST.LIB).length")]
    pg.click('[data-lib="g_ultra"]')
    res["composant ajouté"] = pg.evaluate("MD_TEST.state().comps.length") == n0 + 1
    cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    box = pg.locator('#plan [data-id="%s"]' % cid).bounding_box()
    pg.mouse.move(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2); pg.mouse.down()
    pg.mouse.move(box["x"] + 600, box["y"] + box["height"] / 2, steps=8); pg.mouse.up()
    res["glissé hors du châssis : signalé"] = [m for m in pg.evaluate("MD_TEST.problems().map(p=>p.msg)") if "Télémètre" in m]
    pg.keyboard.press("Control+z")
    res["annuler : revenu en place"] = [m for m in pg.evaluate("MD_TEST.problems().map(p=>p.msg)") if "Télémètre" in m] == [] or "(chevauchement possible)"
    # perçage sur le bord : export bloqué
    pg.click("#addHole"); h = pg.evaluate("MD_TEST.state().holes.slice(-1)[0].id")
    pg.evaluate("id=>{const h=MD_TEST.state().holes.find(x=>x.id===id);h.x=1;h.y=50;MD_TEST.select(id);}", h)
    res["perçage au bord : STL bloqué"] = pg.locator("#expSTL").is_disabled()
    res["message"] = pg.locator("#checks li.block").first.inner_text()
    pg.evaluate("id=>MD_TEST.select(id)", h); pg.click("#del")
    res["perçage supprimé : STL débloqué"] = not pg.locator("#expSTL").is_disabled()
    # supports moteur imprimés : fixation percée, STL fourni fermé, garde au sol
    for k in ["supfit", "supg16", "supwt"]:
        pg.evaluate("MD_TEST.setTemplate('vide')"); pg.click('[data-lib="%s"]' % k)
        res["support " + k + " : trous percés"] = pg.evaluate("MD_TEST.plate().fixHoles.length") == 4
        res["support " + k + " : fiche"] = pg.locator("#selPanel").inner_text().replace("\n", " ")
        res["support " + k + " : STL"] = stl_ok(page_path.parent / pg.locator("#selPanel a[download]").get_attribute("href"), 6)
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.click('[data-lib="g_ultra"]'); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    # roues de la classe : montage possible ou non selon l'axe du moteur
    for tpl, old, new in [("dragster", "wheel42", "wheel64"), ("dragster", "wheel42", "wheel80"), ("deuxroues", "wheel", "wheel80"), ("deuxroues", "wheel", "wheel28")]:
        pg.evaluate("k=>MD_TEST.setTemplate(k)", tpl)
        pg.evaluate("([o,n])=>{const w=MD_TEST.state().comps.find(c=>c.type===o),L=MD_TEST.LIB;w.x+=(L[o].w-L[n].w)/2;if(w.y<0)w.y+=L[o].h-L[n].h;w.type=n;MD_TEST.select(w.id);}", [old, new])
        res["roue " + new + " sur " + tpl] = pg.evaluate("MD_TEST.problems().map(p=>p.msg)") or "compatible"
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.click('[data-lib="g_ultra"]'); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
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
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.click('[data-lib="g_ultra"]'); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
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
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.click('[data-lib="g_ultra"]'); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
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
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.click('[data-lib="g_ultra"]'); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    # moteur TT : fente de la patte en T, STL de la plaque fermé ; WT751 et roue TAM6427B
    pg.evaluate("MD_TEST.setTemplate('quatreroues')"); res["patte en T : fentes"] = pg.evaluate("MD_TEST.plate().slots.filter(f=>f.comp).map(f=>[f.x,f.y,f.w,f.h].map(v=>+v.toFixed(2)))")
    res["patte en T : STL"] = stl_ok(page_path.parent / "stl/patte-t-moteur-tt.stl", 6)
    pg.evaluate("MD_TEST.setTemplate('vide')"); pg.evaluate("()=>{const a=(t,x,y)=>Object.assign(MD_TEST.addComp(t),{x,y});a('supwt',20,0);a('wheel64',11.75,-30);a('folle952',110,42);MD_TEST.select(null);}")
    res["WT751 + TAM6427B"] = pg.evaluate("MD_TEST.problems().map(p=>p.msg)")
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.click('[data-lib="g_ultra"]'); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
    # vue de côté : tous les gabarits à plat, robot penché signalé, alignement avec le plan
    etat = lambda: pg.locator("#vueEtat").inner_text()
    for tpl in ["deuxroues", "quatreroues", "rond", "suiveur", "dragster", "vide"]:
        pg.evaluate("k=>MD_TEST.setTemplate(k)", tpl); r = [etat()]
        pg.locator(".vuebox").screenshot(path=str(out / ("vue-%s.png" % tpl))); pg.click("#vueFace"); r.append(etat()); pg.locator(".vuebox").screenshot(path=str(out / ("face-%s.png" % tpl))); pg.click("#vueCote")
        res["vue " + tpl] = r + [pg.locator("#vueInfo").inner_text().split(").")[0]]
    pg.evaluate("MD_TEST.setTemplate('dragster')"); pg.evaluate("()=>{MD_TEST.state().comps.find(c=>c.type==='follew420').cale=0;MD_TEST.select(null);}")
    res["vue sans cale"] = [etat(), pg.evaluate("MD_TEST.problems().map(p=>p.msg)")]; pg.locator(".vuebox").screenshot(path=str(out / "vue-penche.png"))
    pg.evaluate("()=>{const c=MD_TEST.state().comps.find(c=>c.type==='follew420');c.cale=15;MD_TEST.select(null);}"); res["vue cale trop haute"] = etat()
    pg.evaluate("MD_TEST.setTemplate('dragster')"); ids = pg.evaluate("MD_TEST.state().comps.filter(c=>c.type==='wheel42').map(c=>c.id)")
    res["vue alignée sur le plan"] = pg.evaluate("id=>{const m=s=>{const r=document.querySelector(s+' [data-id=\"'+id+'\"]').getBoundingClientRect();return r.x+r.width/2;};return Math.abs(m('#plan')-m('#vue'))<3;}", ids[0])
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.click('[data-lib="g_ultra"]'); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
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
    pg.evaluate("MD_TEST.setTemplate('vide')"); pg.click("#addHole"); v = glisse(pg.evaluate("MD_TEST.state().holes[0].id"), 32, 18.4); res["aimant perçage"] = v == [30, 20, 0] or v
    for tpl in ["deuxroues", "quatreroues", "suiveur", "dragster"]:  # chaque roue retrouve la place prévue dans le gabarit
        pg.evaluate("k=>MD_TEST.setTemplate(k)", tpl); bon = []
        for w in pg.evaluate("MD_TEST.state().comps.filter(c=>MD_TEST.LIB[c.type].wheel).map(c=>[c.id,c.x,c.y])"):
            glisse(w[0], w[1] + 4, w[2] + 2); pg.evaluate("w=>{const e=MD_TEST.state().comps.find(c=>c.id===w[0]);e.x=w[1]+20;MD_TEST.select(w[0]);}", w)
            v = glisse(w[0], w[1] + 3, w[2] - 1.5); bon.append(abs(v[0] - w[1]) < .02 and abs(v[1] - w[2]) < .02 and v[2] == 1 or [w, v])
        res["aimant axe " + tpl] = bon
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); w = pg.evaluate("MD_TEST.state().comps[1]"); v = glisse(w["id"], w["x"] + .5, w["y"]); res["clic tremblé : rien ne bouge"] = v[:2] == [w["x"], w["y"]]
    pg.select_option("#aimant", "10"); pg.evaluate("MD_TEST.setTemplate('vide')"); i = pg.evaluate("MD_TEST.addComp('g_ultra').id"); res["aimant 10"] = glisse(i, 24, 16)
    pg.select_option("#aimant", "0"); res["aimant non"] = glisse(i, 33.2, 17.1); pg.select_option("#aimant", "5")
    pg.evaluate("MD_TEST.setTemplate('deuxroues')"); pg.click('[data-lib="g_ultra"]'); cid = pg.evaluate("MD_TEST.state().comps.slice(-1)[0].id")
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
    m = b.new_page(viewport={"width": 390, "height": 860}); m.route("**/*", lambda r: r.abort() if not r.request.url.startswith("file:") else r.continue_())
    m.goto(page_path.as_uri()); m.screenshot(path=str(out / "md-mobile.png"), full_page=False)
    res["téléphone : pas de défilement horizontal"] = m.evaluate("document.documentElement.scrollWidth<=window.innerWidth+1")
    pg.screenshot(path=str(out / "md-page.png"), full_page=True)
    res["erreurs JS"] = errors
    b.close()
for k, v in res.items(): print(k, ":", v)
