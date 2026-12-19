# Test des réglages de l'éditeur de blocs : bloc « attendre » (s / ms), zoom Ctrl + molette, clic droit Copier / Coller,
# sauvegarde automatique (montage + programme retrouvés après actualisation, anciens « attendre … ms » conservés).
# python3 vaublocks/tests/test-editeur.py vaublocks/index.html
import sys, pathlib, json
from playwright.sync_api import sync_playwright
STUB = open(pathlib.Path(__file__).with_name('test-scene.py')).read().split('STUB = """')[1].split('"""')[0]
STUB = STUB.replace("serialization:{workspaces:{save(){return window.__live;},load(){}}},",
  "serialization:{workspaces:{save(){return window.__live;},load(st){window.__loaded=JSON.parse(JSON.stringify(st));}},blocks:{save:b=>({type:b.type}),append:(j,w)=>{window.__pasted=j;return null;}}},"
  "ContextMenuRegistry:{ScopeType:{BLOCK:'block',WORKSPACE:'workspace'},registry:{items:{},register(i){this.items[i.id]=i;},getItem(id){return this.items[id]||null;}}},")
STUB = STUB.replace("defineBlocksWithJsonArray(a){window.__defs=a;}","defineBlocksWithJsonArray(a){window.__defs=(window.__defs||[]).concat(a);}")
STUB = STUB.replace("inject(){", "inject(d,o){window.__opts=o;")
pp = pathlib.Path(sys.argv[1]).resolve()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1400, "height": 1000}); err = []
    pg.on("pageerror", lambda e: err.append(str(e)))
    def route(r):
        u = r.request.url
        if "blockly.min.js" in u: return r.fulfill(body=STUB, content_type="text/javascript")
        if any(h in u for h in ["unpkg", "googleapis", "gstatic"]): return r.fulfill(body="")
        r.continue_()
    pg.route("**/*", route)
    pg.goto(pp.as_uri()); res = {}
    d = pg.evaluate("window.__defs.find(x=>x.type==='vb_delay')")
    res["bloc attendre : texte / valeur / unités"] = [d["message0"], d["args0"][0]["value"], d["args0"][1]["options"]]
    res["zoom : molette (avec Ctrl) / déplacement molette"] = [pg.evaluate("window.__opts.zoom.wheel"), pg.evaluate("window.__opts.move.wheel")]
    res["libellés disposition"] = pg.evaluate("[Blockly.Msg.INLINE_INPUTS,Blockly.Msg.EXTERNAL_INPUTS]")
    items = pg.evaluate("Object.values(Blockly.ContextMenuRegistry.registry.items).map(i=>[i.id,i.scopeType,i.displayText])")
    res["menu clic droit"] = items
    res["copier puis coller"] = pg.evaluate("""()=>{const R=Blockly.ContextMenuRegistry.registry.items,blk={type:'vb_led_on',isDeletable:()=>true,isInFlyout:false};
      const pre=R.vbCopier.preconditionFn({block:blk});R.vbCopier.callback({block:blk});const avant=R.vbColler.preconditionFn({});R.vbColler.callback({workspace:{}});return [pre,avant,window.__pasted&&window.__pasted.type];}""")
    # sauvegarde automatique : programme ancien (attendre 500 ms, sans unité) puis actualisation
    pg.evaluate("window.__live={blocks:{languageVersion:0,blocks:[{type:'vb_loop',x:20,y:20,inputs:{DO:{block:{type:'vb_delay',fields:{MS:500}}}}}]}}")
    pg.wait_for_timeout(2600)
    res["sauvegarde dans le navigateur"] = 'vb_delay' in (pg.evaluate("localStorage.getItem('vb-auto-carte')") or '')
    pg.reload(); pg.wait_for_timeout(500)
    ld = pg.evaluate("window.__loaded")
    res["programme rechargé après actualisation / unité de l'ancien attendre"] = [bool(ld), ld and ld["blocks"]["blocks"][0]["inputs"]["DO"]["block"]["fields"]]
    res["message"] = pg.inner_text('#status')
    res["erreurs JS"] = err
    print(json.dumps(res, ensure_ascii=False, indent=1))
    b.close()
