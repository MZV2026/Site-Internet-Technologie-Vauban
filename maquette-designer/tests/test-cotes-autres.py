"""Cotes modifiables sur le plan et modules hors robotique repliés : python3 tests/test-cotes-autres.py index.html /tmp/sortie"""
import sys, os, functools, threading, http.server
from playwright.sync_api import sync_playwright
page, out = os.path.abspath(sys.argv[1]), sys.argv[2]; os.makedirs(out, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=os.path.dirname(os.path.dirname(page)))); threading.Thread(target=srv.serve_forever, daemon=True).start()
KO, err = [], []
def ok(n, c, d=""): print("ok " if c else "KO ", n, d); c or KO.append(n)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); g = b.new_page(viewport={"width": 1440, "height": 900}); g.on("pageerror", lambda e: err.append(str(e)))
    g.goto("http://127.0.0.1:%d/maquette-designer/index.html" % srv.server_port); E = g.evaluate; st = lambda: E("MD_TEST.state()")
    def clic(k): q = g.locator('#plan [data-cote="%s"]' % k).first.bounding_box(); g.mouse.click(q["x"] + q["width"] / 2, q["y"] + q["height"] / 2)
    def tape(t, fin="Enter"): g.keyboard.type(t); fin and g.keyboard.press(fin)
    E("()=>{MD_TEST.setTemplate('suiveur');MD_TEST.select(null)}"); g.click("#addLigne"); L = lambda: st()["reperes"][0]
    clic("ep"); ok("case ouverte, valeur sélectionnée", g.locator(".case-cote").input_value() == "19" and E("getSelection().toString()") in ("19", "")); g.screenshot(path=out + "/1-case.png"); tape("25,5"); ok("largeur tapée", L()["ep"] == 25.5, L()["ep"])
    clic("l"); tape("300"); ok("longueur tapée", L()["w"] == 300 and L()["ep"] == 25.5, L()); clic("ep"); tape("40", "Escape"); ok("Échap annule", L()["ep"] == 25.5); clic("ep"); tape("30", "Tab"); tape("200"); ok("Tab passe à l'autre cote", L()["ep"] == 30 and L()["w"] == 200, L())
    clic("ep"); tape("12", None); g.mouse.click(450, 75); ok("clic ailleurs : gardé", L()["ep"] == 12); E("MD_TEST.select(null)"); g.click("#addLigne"); clic("ep"); tape("abc"); ok("texte ignoré", L()["ep"] == 12); g.keyboard.press("Control+z"); ok("annuler", L()["ep"] == 30, L()["ep"])
    E("()=>{MD_TEST.setTemplate('vide');MD_TEST.select(null)}"); clic("L"); tape("180"); clic("W"); tape("90"); c = st()["chassis"]; ok("châssis", c["L"] == 180 and c["W"] == 90, c)
    g.locator("#addSlot").press("Enter"); n = len(st()["slots"]); clic("w"); tape("42", "Tab"); tape("17"); s = st()["slots"]; ok("découpe", len(s) == n and s[0]["w"] == 42 and s[0]["h"] == 17, s); g.screenshot(path=out + "/2-decoupe.png"); clic("w"); g.keyboard.press("Delete"); g.keyboard.press("Escape"); ok("Suppr dans la case n'efface pas l'élément", len(st()["slots"]) == 1)
    g.click("#addMaxi"); clic("w"); tape("200"); ok("cadre maxi", st()["reperes"][0]["w"] == 200, st()["reperes"])
    E("()=>{MD_TEST.setTemplate('rond');MD_TEST.select(null)}"); clic("L"); tape("150"); ok("diamètre", st()["chassis"]["L"] == 150)
    ok("impression sans case", "data-cote" not in (E("MD_TEST.sheetSVG?MD_TEST.sheetSVG():''") or ""))
    g.click('[data-etape="2"]'); g.click('[data-banque="libG"]'); v = lambda k: g.locator('[data-lib="%s"]' % k).is_visible(); tous = E("document.querySelectorAll('#libG [data-lib]').length")
    ok("modules hors robotique repliés", not v("g_temp") and not v("g_lcd") and v("g_ultra") and v("g_led") and v("uno"), tous); g.screenshot(path=out + "/3-liste.png"); g.click("#voirAutres"); ok("un clic les montre", v("g_temp") and v("g_lcd")); g.wait_for_timeout(300); ok("et la liste descend jusqu'à eux", E("()=>{const r=document.querySelector('#autres [data-lib]').getBoundingClientRect();return r.top>150&&r.bottom<innerHeight-10}")); g.screenshot(path=out + "/4-autres.png"); g.reload(); g.wait_for_timeout(300); ok("choix gardé", v("g_temp")); g.locator("#voirAutres").scroll_into_view_if_needed(); g.click("#voirAutres"); ok("et les replie", not v("g_temp"))
    b.close()
print("KO :", KO, "erreurs :", err); sys.exit(bool(KO or err))
