"""Ligne noire, ouvertures des câbles, pièces à imprimer, cartes micro:bit : python3 tests/test-ligne-pieces.py index.html /tmp/sortie"""
import sys, os, functools, threading, http.server, zipfile, struct
from playwright.sync_api import sync_playwright
page, out = os.path.abspath(sys.argv[1]), sys.argv[2]; os.makedirs(out, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=os.path.dirname(os.path.dirname(page)))); threading.Thread(target=srv.serve_forever, daemon=True).start()
KO, err = [], []
def ok(n, c, d=""): print("ok " if c else "KO ", n, d); c or KO.append(n)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); g = b.new_page(viewport={"width": 1440, "height": 900}, accept_downloads=True); g.on("pageerror", lambda e: err.append(str(e))); g.on("console", lambda m: err.append(m.text) if m.type == "error" and "vue 3D" in m.text else None)
    g.goto("http://127.0.0.1:%d/maquette-designer/index.html" % srv.server_port); E = g.evaluate
    # ouvertures
    def pose(l): E("l=>{MD_TEST.setTemplate('vide');l.forEach(([k,x,y,rot,face])=>{const c=MD_TEST.addComp(k);Object.assign(c,{x,y,rot,face:face||'dessous'})});MD_TEST.select(null)}", l)
    for k, x, y, r in (("g_line", 60, 40, 0), ("g_reflect", 60, 40, 90), ("g_sen17", 60, 40, 180), ("g_sen147", 60, 40, 270), ("ligne5", 20, 5, 0), ("ligne3", 40, -35.5, 0), ("supligne5", 25, -27.7, 0), ("supmline", 40, -37.6, 0), ("supmline", 136, 18, 90)):
        pose([[k, x, y, r]]); o = E("MD_TEST.ouvertures()"); q = E("MD_TEST.problems().filter(p=>/ouverture|perce|découpe/i.test(p.msg)||p.block).map(p=>p.msg)"); ok("%s (%d°) : une ouverture, rien de bloquant" % (k, r), len(o) == 1 and not q and sorted((o[0]["w"], o[0]["h"])) == [8, 14], (o[0] if o else None, q))
    pose([["g_line", 60, 40, 0, "dessus"]]); ok("capteur sur le châssis : pas d'ouverture", E("MD_TEST.ouvertures().length") == 0)
    pose([["g_line", 60, 40, 0], ["uno", 10, 30, 0, "dessus"]]); o = E("MD_TEST.ouvertures()[0]"); ok("carte au-dessus : l'ouverture se décale", o and not (o["x"] < 78.6 and o["y"] < 83.3 and o["y"] + o["h"] > 30 and o["x"] + o["w"] > 10), o)
    for t in ("deuxroues", "quatreroues", "rond", "suiveur", "dragster", "voiture", "sumo"):
        E("t=>{MD_TEST.setTemplate(t);MD_TEST.select(null)}", t); q = E("MD_TEST.problems().map(p=>p.msg)"); print("gabarit", t, "ouvertures", E("MD_TEST.ouvertures().length"), q)
    E("()=>{MD_TEST.setTemplate('suiveur');MD_TEST.select(MD_TEST.state().comps.find(c=>c.type==='ligne3').id)}"); s = E("MD_TEST.state().slots.length"); g.click("[data-ouv=libre]"); ok("déplacer : découpe ordinaire", E("MD_TEST.state().slots.length") == s + 1 and E("MD_TEST.ouvertures().length") == 0)
    g.keyboard.press("Control+z"); E("()=>MD_TEST.select(MD_TEST.state().comps.find(c=>c.type==='ligne3').id)"); g.click("[data-ouv=non]"); ok("désactivée", E("MD_TEST.ouvertures().length") == 0); g.reload(); ok("choix gardé", E("MD_TEST.ouvertures().length") == 0)
    # ligne noire
    E("()=>{MD_TEST.setTemplate('suiveur');MD_TEST.select(null)}"); g.click('[data-etape="1"]'); g.click("#addLigne"); q = E("MD_TEST.state().reperes[0]"); ok("ligne ajoutée", q["g"] == "ligne" and q["ep"] == 19 and q["h"] == 0, q)
    v = lambda: E("MD_TEST.yeux().map(o=>o.p.map(MD_TEST.surLigne))"); ok("seul le capteur du milieu la voit", v() == [[False, True, False]], v()); g.fill('[data-rep="ep"]', "60"); g.keyboard.press("Tab"); ok("ligne de 60 mm : les trois la voient", v() == [[True, True, True]], v())
    g.fill('[data-rep="ep"]', "19"); g.keyboard.press("Tab"); g.wait_for_timeout(600); g.screenshot(path=out + "/1-ligne.png"); g.reload(); ok("ligne gardée", E("MD_TEST.state().reperes[0].ep") == 19); ok("ni découpée ni exportée", "ligne" not in (E("MD_TEST.exportSVG&&MD_TEST.exportSVG()") or ""))
    E("()=>{MD_TEST.cam.site=-0.7;MD_TEST.select(null)}"); g.click("#perspPlein"); g.wait_for_timeout(900); g.screenshot(path=out + "/2-dessous.png"); g.click("#perspPlein"); E("()=>{MD_TEST.cam.site=0.5}")
    # pièces
    for t in ("suiveur", "dragster", "deuxroues", "sumo", "voiture"): E("t=>{MD_TEST.setTemplate(t);MD_TEST.select(null)}", t); print(t, ":", E("MD_TEST.pieces().map(p=>p.n+' × '+p.nom)"))
    E("()=>{MD_TEST.setTemplate('dragster');const c=MD_TEST.addComp('ligne5');Object.assign(c,{x:130,y:2,rot:90});['g_reflect','g_reflect'].forEach((k,i)=>Object.assign(MD_TEST.addComp(k),{x:110,y:8+70*i}));MD_TEST.select(null)}"); g.click('[data-etape="3"]'); g.wait_for_timeout(300); g.locator("#pieces").scroll_into_view_if_needed(); g.screenshot(path=out + "/3-pieces.png")
    with g.expect_download() as d: g.click("#expZip")
    f = out + "/pieces.zip"; d.value.save_as(f); z = zipfile.ZipFile(f); ok("archive lisible", z.testzip() is None); n = z.namelist(); print(d.value.suggested_filename, n)
    ok("plaque, supports et entretoises dedans", any("plaque" in x for x in n) and any(x.startswith("2x_support-fit0564") for x in n) and any("entretoises-hw-871" in x for x in n) and any("entretoises-capteur" in x for x in n))
    for x in n: t = z.read(x); k = struct.unpack("<I", t[80:84])[0]; ok("STL valide : " + x, len(t) == 84 + 50 * k and k > 10, k)
    with g.expect_download() as d: g.click('[data-piece="1"]')
    ok("une pièce seule", d.value.suggested_filename.endswith(".stl"), d.value.suggested_filename)
    # cartes
    E("()=>{MD_TEST.setTemplate('vide');MD_TEST.setChassis&&0;Object.assign(MD_TEST.addComp('mbreka'),{x:5,y:5});MD_TEST.select(null)}"); g.wait_for_timeout(700); g.screenshot(path=out + "/4-reka.png"); E("()=>{MD_TEST.setTemplate('vide');Object.assign(MD_TEST.addComp('mbsumo'),{x:5,y:8});MD_TEST.select(null)}"); g.wait_for_timeout(700); g.screenshot(path=out + "/5-sumo.png")
    g.click('[data-etape="2"]'); g.click('[data-banque="libG"]'); ok("dans la rubrique Cartes", g.locator('#libG [data-lib="mbreka"]').is_visible() and g.locator('#libG [data-lib="mbsumo"]').is_visible()); g.screenshot(path=out + "/6-biblio.png")
    b.close()
print("KO :", KO, "erreurs :", err); sys.exit(bool(KO or err))
