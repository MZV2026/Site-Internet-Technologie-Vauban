# Blocs DEL et buzzer à menu (allumer / éteindre), anciens programmes convertis, « Dupliquer avec les blocs du dessous ». Vrai Blockly 12.3.1.
# python3 vaublocks/tests/test-blocs-fusion.py vaublocks/index.html dossier/package [chemin de Chrome] [image.png]
import sys, pathlib
from playwright.sync_api import sync_playwright
pp = pathlib.Path(sys.argv[1]).resolve(); bl = pathlib.Path(sys.argv[2])
exe = sys.argv[3] if len(sys.argv) > 3 else "/usr/bin/google-chrome"; ko = 0
def ok(nom, c, d=""):
    global ko; ko += not c; print("OK " if c else "KO ", nom, d)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe, args=["--no-sandbox"]); pg = b.new_page(viewport={"width": 1400, "height": 1000}); err = []
    pg.on("pageerror", lambda e: err.append(str(e)))
    def route(r):
        u = r.request.url
        if "blockly@" in u: return r.fulfill(path=str(bl / u.split("blockly@12.3.1/")[1]))
        if u.startswith("http"): return r.fulfill(body="")
        r.continue_()
    pg.route("**/*", route); pg.goto(pp.as_uri()); pg.wait_for_timeout(1000)
    pg.evaluate("window.W=Blockly.getMainWorkspace();VB_TEST.addInst('led','D4');VB_TEST.addInst('buzzer','D3');VB_TEST.addInst('relay','D8');VB_TEST.refreshAll()")
    ids = pg.evaluate("Object.fromEntries(VB_TEST.insts().map(i=>[i.type,i.uid]))")
    pg.evaluate("""u=>{const c=(t,i,n)=>({type:t,fields:{INST:i},...(n?{next:{block:n}}:{})});
      VB_TEST.loadWs({blocks:{languageVersion:0,blocks:[{type:'vb_loop',x:20,y:20,inputs:{DO:{block:c('vb_led_on',u.led,c('vb_buzzer_on',u.buzzer,{type:'vb_delay',fields:{MS:1,UNIT:'s'},next:{block:c('vb_led_off',u.led,c('vb_buzzer_off',u.buzzer))}}))}}}]}});VB_TEST.refreshAll();}""", ids)
    pg.wait_for_timeout(500)
    types = lambda: pg.evaluate("W.getAllBlocks(true).map(b=>b.type+(b.getFieldValue('ETAT')??''))")
    ok("ancien programme converti", types() == ["vb_loop", "vb_led1", "vb_buzzer1", "vb_delay", "vb_led0", "vb_buzzer0"], types())
    code = pg.evaluate("document.getElementById('code').textContent"); l = [x.strip() for x in code.split("void loop")[1].splitlines() if "digitalWrite" in x]
    ok("code Arduino", l == ["digitalWrite(4, HIGH);", "digitalWrite(3, HIGH);", "digitalWrite(4, LOW);", "digitalWrite(3, LOW);"], l)
    tb = pg.evaluate("JSON.stringify(W.options.languageTree)")
    ok("bibliothèque : un seul bloc par module", all(f'"{t}"' in tb for t in ("vb_led", "vb_buzzer")) and not any(t in tb for t in ("vb_led_on", "vb_led_off", "vb_buzzer_on", "vb_buzzer_off")))
    ok("relais : un seul bloc proposé", '"vb_relay"' in tb and "vb_relay_on" not in tb and "vb_relay_off" not in tb)
    rel = pg.evaluate("""u=>{const av=VB_TEST.projData?Blockly.serialization.workspaces.save(W):null;
      VB_TEST.loadWs({blocks:{languageVersion:0,blocks:[{type:'vb_loop',x:20,y:20,inputs:{DO:{block:{type:'vb_relay_on',fields:{INST:u.relay},next:{block:{type:'vb_relay_off',fields:{INST:u.relay}}}}}}}]}});VB_TEST.refreshAll();window.__av=av;return W.getAllBlocks(true).map(b=>b.type+(b.getFieldValue('ETAT')??''))}""", ids)
    pg.wait_for_timeout(500); cr = [x.strip() for x in pg.evaluate("document.getElementById('code').textContent").split("void loop")[1].splitlines() if "digitalWrite" in x]
    ok("relais : ancien programme converti et code", rel == ["vb_loop", "vb_relay1", "vb_relay0"] and cr == ["digitalWrite(8, HIGH);", "digitalWrite(8, LOW);"], [rel, cr])
    pg.evaluate("VB_TEST.loadWs(window.__av);VB_TEST.refreshAll()"); pg.wait_for_timeout(400)
    pg.evaluate("W.getAllBlocks().find(b=>b.type==='vb_led').setFieldValue('0','ETAT')"); pg.wait_for_timeout(400)
    ok("changer le menu change le code", pg.evaluate("document.getElementById('code').textContent").count("digitalWrite(4, LOW)") >= 2)
    # duplication par le vrai menu du clic droit
    pg.evaluate("document.getElementById('wsPanel').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(400)
    r = pg.evaluate("(()=>{const r=W.getAllBlocks().find(b=>b.type==='vb_buzzer').getSvgRoot().querySelector('path').getBoundingClientRect();return [r.left+6,r.top+r.height/2]})()")
    pg.mouse.click(r[0], r[1], button="right"); pg.wait_for_timeout(300)
    menu = pg.evaluate("[...document.querySelectorAll('.blocklyContextMenu .blocklyMenuItem')].map(e=>e.textContent)"); ok("menu", "Dupliquer avec les blocs du dessous" in menu, menu)
    if len(sys.argv) > 4: pg.screenshot(path=sys.argv[4])
    pg.get_by_text("Dupliquer avec les blocs du dessous", exact=True).click(); pg.wait_for_timeout(400)
    tops = pg.evaluate("W.getTopBlocks(true).map(t=>{const l=[];for(let b=t;b;b=b.getNextBlock())l.push(b.type);return l.join()})")
    ok("la suite est dupliquée, l'original intact", sorted(tops) == ["vb_buzzer,vb_delay,vb_led,vb_buzzer", "vb_loop"] and len(types()) == 10, tops)
    ids2 = pg.evaluate("new Set(W.getAllBlocks().map(b=>b.id)).size"); ok("identifiants tous différents", ids2 == 10)
    pg.evaluate("W.undo(false)"); pg.wait_for_timeout(300); ok("une seule annulation retire la copie", len(types()) == 6, types())
    # mode Scène, carte simulée à l'écran : le bloc allume puis éteint le témoin de la DEL
    pg.evaluate("document.querySelector('input[name=montageMode][value=scene]').click()"); pg.wait_for_timeout(500)
    pg.evaluate("document.querySelector('input[name=sceneBoard][value=libre]').click()"); pg.wait_for_timeout(500)
    def scene(etat):
        pg.evaluate("""e=>{const i=VB_TEST.insts().find(x=>x.type==='led');Blockly.serialization.workspaces.load({blocks:{languageVersion:0,blocks:[{type:'sc_flag',x:20,y:20,next:{block:{type:'vb_led',fields:{INST:i.uid,ETAT:e}}}}]}},W);VBScene._test.dirty();}""", etat)
        pg.wait_for_timeout(300); pg.evaluate("document.getElementById('scFlag').click()"); pg.wait_for_timeout(500)
        return pg.evaluate("[...document.querySelectorAll('.pup-led.pup-led, .pup-led')].some(e=>e.classList.contains('on'))")
    pg.evaluate("if(!VB_TEST.insts().some(x=>x.type==='led')){VB_TEST.addInst('led','D4');VB_TEST.refreshAll()}")
    a, z = scene('1'), scene('0'); ok("mode Scène : allumer puis éteindre", a and not z, [a, z])
    tb = pg.evaluate("JSON.stringify(VB_TEST.sceneGroveCats())"); ok("mode Scène : un seul bloc DEL proposé", '"vb_led"' in tb and "vb_led_on" not in tb)
    err = [e for e in err if "is already registered" not in e]; ok("aucune erreur JavaScript", not err, err[:3]); b.close()
sys.exit(ko > 0)
