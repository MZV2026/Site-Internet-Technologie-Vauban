# Test des réglages de l'éditeur de blocs : bloc « attendre » (s / ms), zoom Ctrl + molette, clic droit Copier / Coller,
# sauvegarde automatique (montage + programme retrouvés après actualisation, anciens « attendre … ms » conservés).
# python3 vaublocks/tests/test-editeur.py vaublocks/index.html
import sys, pathlib, json
from playwright.sync_api import sync_playwright
STUB = open(pathlib.Path(__file__).with_name('test-scene.py')).read().split('STUB = """')[1].split('"""')[0]
STUB = STUB.replace("serialization:{workspaces:{save(){return window.__live;},load(){}}},",
  "serialization:{workspaces:{save(){return window.__live;},load(st){window.__loaded=JSON.parse(JSON.stringify(st));}},blocks:{save:b=>({type:b.type}),append:(j,w)=>{window.__pasted=j;return null;}}},"
  "ContextMenuRegistry:{ScopeType:{BLOCK:'block',WORKSPACE:'workspace'},registry:{items:{blockHelp:{id:'blockHelp',displayText:'Aide',weight:5}},register(i){this.items[i.id]=i;},unregister(id){delete this.items[id];},getItem(id){return this.items[id]||null;}}},")
STUB = STUB.replace("getTopBlocks:()=>[],", "getTopBlocks:()=>window.__top||[],getBlocksBoundingBox:()=>({left:10,top:20,right:190,bottom:60}),scale:0.9,scroll(x,y){window.__scroll=[x,y];},getParentSvg:()=>document.querySelector('#blocklyDiv svg'),getCanvas:()=>window.__cv,")
STUB = STUB.replace("defineBlocksWithJsonArray(a){window.__defs=a;}","defineBlocksWithJsonArray(a){window.__defs=(window.__defs||[]).concat(a);}")
STUB = STUB.replace("inject(){", "inject(d,o){window.__opts=o;const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('class','blocklySvg');svg.setAttribute('width','600');svg.setAttribute('height','300');(typeof d==='string'?document.getElementById(d):d).appendChild(svg);const cv=document.createElementNS(NS,'g');cv.setAttribute('transform','translate(50,40)');cv.innerHTML='<g class=\\'blocklyDraggable\\' transform=\\'translate(10,20)\\'><path d=\\'M0 0h180v40H0z\\' fill=\\'#cc9a2a\\'/><text x=\\'10\\' y=\\'26\\' class=\\'blocklyText\\'>attendre 1 secondes</text></g>';svg.appendChild(cv);window.__cv=cv;")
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
    # nouveaux menus du clic droit, image du programme, aide, vue en haut à gauche
    res["menu clic droit (complet)"] = pg.evaluate("Object.values(Blockly.ContextMenuRegistry.registry.items).map(i=>i.displayText)")
    pg.evaluate("window.__top=[1]")
    with pg.expect_download() as dl: pg.click('[data-ws=img]')
    png = pathlib.Path(dl.value.path()).read_bytes()
    res["image du programme : nom / PNG valide / taille"] = [dl.value.suggested_filename, png[:4] == b'\x89PNG', len(png) > 1000]
    pg.evaluate("VB_TEST.aideBloc({type:'vb_delay',toString:()=>'attendre 1 secondes',getSvgRoot:()=>window.__cv.firstChild})"); pg.wait_for_timeout(600)
    res["aide : ouverte / titre / texte / image"] = [pg.evaluate("document.getElementById('aideBloc').open"), pg.inner_text('#abTitre'), pg.inner_text('#abTexte')[:60], pg.locator('#abImg img').count()]
    pg.screenshot(path='aide-bloc.png'); pg.click('#aideBloc button')
    pg.evaluate("window.__scroll=null;VB_TEST.loadWs(window.__live)"); pg.wait_for_timeout(100)
    res["vue après chargement : défilement (24-10×0,9 ; 24-20×0,9)"] = pg.evaluate("window.__scroll")
    # montage : aperçu à droite du menu, fiche du fabricant, touche Suppr, carte vierge
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    pg.click('.cat-btn[data-fam="0"]'); pg.hover('.cat-item[data-prev="ultra"]'); pg.wait_for_timeout(100)
    lr = pg.evaluate("(()=>{const l=document.querySelector('.cat-list').getBoundingClientRect(),p=document.querySelector('.cat-prev').getBoundingClientRect(),o=document.querySelector('.cat-pop').getBoundingClientRect();return [Math.round(p.left-l.right),Math.round(p.top-l.top),o.right<=document.documentElement.clientWidth]})()")
    res["aperçu : écart à droite de la liste / même hauteur / dans la fenêtre"] = lr
    res["aperçu : lien fiche"] = pg.locator('.cat-prev a.fiche').get_attribute('href')
    pg.locator('.cat-pop').screenshot(path='catalogue.png')
    pg.click('.cat-item[data-add="ultra"]'); pg.evaluate("VB_TEST.addInst('led','D4');VB_TEST.refreshAll()")
    res["tableau des ports : liens fiche"] = pg.locator('#portTable a.fiche').count()
    pg.click('#wiring [data-mod]'); pg.keyboard.press('Delete'); pg.wait_for_timeout(100)
    res["Suppr : modules restants / message"] = [pg.evaluate("VB_TEST.insts().map(i=>i.type)"), pg.inner_text('#wiringMsg')]
    pg.on("dialog", lambda d: d.accept())
    pg.click('#toutRetirer'); pg.wait_for_timeout(100)
    res["carte vierge : modules / message"] = [pg.evaluate("VB_TEST.insts().length"), pg.inner_text('#wiringMsg')]
    res["programme vide (sans moteurs) : extrait"] = pg.evaluate("VB_TEST.codeVide()").splitlines()[3:5]
    pg.evaluate("VB_TEST.addInst('mdrv','I2C1')")
    res["programme vide avec contrôleur : arrêt moteurs"] = 'dcMotorStop(MOTOR_CHB)' in pg.evaluate("VB_TEST.codeVide()")
    pg.evaluate("VB_TEST.loadWs({blocks:{blocks:[{type:'vb_joy_y',fields:{INST:'m1'}}]}})")
    res["ancien bloc joystick Y converti"] = pg.evaluate("window.__loaded.blocks.blocks[0]")
    res["aide Blockly retirée / aide VAUBLOCKS en dernier"] = pg.evaluate("(()=>{const it=Object.values(Blockly.ContextMenuRegistry.registry.items).filter(i=>i.scopeType==='block'||!i.scopeType);return [!Blockly.ContextMenuRegistry.registry.items.blockHelp,it.sort((a,b)=>a.weight-b.weight).pop().id]})()")
    pg.evaluate("VB_TEST.loadWs({blocks:{blocks:[{type:'vb_between',inputs:{V:{block:{type:'math_number',fields:{NUM:5}}},MIN:{block:{type:'math_number',fields:{NUM:1}}},MAX:{block:{type:'math_number',fields:{NUM:9}}}}}]}})")
    b0 = pg.evaluate("window.__loaded.blocks.blocks[0]")
    res["ancien « compris entre » converti"] = [b0["fields"], {k: v["block"]["fields"]["NUM"] for k, v in b0["inputs"].items()}]
    res["erreurs JS"] = err
    print(json.dumps(res, ensure_ascii=False, indent=1))
    b.close()
