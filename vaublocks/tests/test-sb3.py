# Test de l'ouverture d'un projet Scratch : python3 vaublocks/tests/test-sb3.py vaublocks/index.html vaublocks/tests/exemple-scratch.sb3
# (exemple-scratch.sb3 est produit par fabrique-test-sb3.py : son ADPCM, couleur touchée, message, variable, clone non pris en charge)
import sys, pathlib, base64
from playwright.sync_api import sync_playwright
STUB=open(pathlib.Path(__file__).with_name('test-scene.py')).read().split('STUB = """')[1].split('"""')[0]
pp=pathlib.Path(sys.argv[1]).resolve();sb=base64.b64encode(open(sys.argv[2],'rb').read()).decode()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]);pg=b.new_page(viewport={"width":1400,"height":1100});err=[]
    pg.on("pageerror",lambda e:err.append(str(e)));pg.on("console",lambda m:m.type=="error" and err.append(m.text))
    pg.route("**/*",lambda r:r.fulfill(body=STUB,content_type="text/javascript") if "blockly.min.js" in r.request.url else (r.fulfill(body="") if any(h in r.request.url for h in ["unpkg","googleapis","gstatic"]) else r.continue_()))
    pg.goto(pp.as_uri());pg.check('input[name="montageMode"][value="scene"]')
    r=pg.evaluate("async s=>{const b=Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;return await VBScene._test.importSb3(b,'test.sb3');}",sb)
    print("import :",r);print("statut :",pg.inner_text('#status'))
    P=pg.evaluate("()=>{const P=VBScene._test.project();return {lutins:P.sprites.map(s=>[s.name,s.rot,s.costumes.length,(s.sounds||[]).length,s.visible]),fonds:P.backdrops.map(b=>b.name),vars:P.vars.map(v=>v.name),msgs:P.messages,colors:P.colors}}")
    print(P)
    # exécution : on charge les scripts du lutin Orange comme programme courant
    pg.evaluate("()=>{const P=VBScene._test.project();window.__live=P.sprites[0].blocks;VBScene._test.dirty();}")
    pg.wait_for_timeout(300);pg.click('#scFlag')
    pg.evaluate("()=>{for(let i=0;i<40;i++)VBScene._test.step();VBScene._test.render();}")
    print("après 40 images :",pg.evaluate("()=>{const P=VBScene._test.project(),s=P.sprites[0];return [Math.round(s.x),Math.round(s.y),s.dir,JSON.stringify(VBScene._test.project().vars)]}"))
    print("score :",pg.evaluate("()=>{const t=VBScene._test;return Object.values(t.values())}"))
    print("arrière-plan courant :",pg.evaluate("VBScene._test.project().backdrop"))
    pg.locator('#scenePanel').screenshot(path='sb3-scene.png')
    print("erreurs :",err);b.close()
