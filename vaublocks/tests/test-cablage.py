import json
# Test du câblage graphique dans Chrome sans connexion (Blockly simulé) : python3 vaublocks/tests/test-cablage.py vaublocks/index.html
import sys, pathlib, random, json
from playwright.sync_api import sync_playwright

page_path = pathlib.Path(sys.argv[1]).resolve()
STUB = """
window.Blockly={Msg:{},Blocks:{},setLocale(){},Themes:{Zelos:{}},Theme:{defineTheme:()=>({})},
FieldDropdown:class{constructor(o){this.o=o}},FieldLabel:class{constructor(t){this.t=t}},Events:{isEnabled:()=>true,disable(){},enable(){}},svgResize(){},
defineBlocksWithJsonArray(){},
inject(){window.__blocks=[];return {getTopBlocks:()=>[],getAllBlocks:()=>window.__blocks,addChangeListener(){},clear(){},registerToolboxCategoryCallback(){},updateToolbox(t){window.__toolbox=t;},scrollCenter(){}};}};
"""
def start(pg):
    # page neuve (carte + shield seuls), puis le montage de départ des tests : luminosité sur A0, DEL sur D4
    pg.goto(page_path.as_uri())
    pg.evaluate("()=>{VB_TEST.addInst('light','A0');VB_TEST.addInst('led','D4');VB_TEST.refreshAll();}")

def add(pg, t):
    # ajoute un module : ouvrir le menu de sa famille puis cliquer sur son nom
    fam = pg.evaluate("t=>{const i=CATALOGUE_FAM(t);return i;}".replace("CATALOGUE_FAM(t)", "VB_TEST.famOf(t)"), t)
    pg.click('.cat-btn[data-fam="%s"]' % fam)
    pg.click('.cat-item[data-add="%s"]' % t)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1280, "height": 1100})
    pg.add_init_script("try{['vb-auto-carte','vb-auto-scene','vb-auto-mode'].forEach(k=>localStorage.removeItem(k));}catch(e){}")  # chaque montage repart de zéro (pas de sauvegarde automatique)
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    def route(r):
        if "blockly.min.js" in r.request.url: r.fulfill(body=STUB, content_type="text/javascript")
        elif "unpkg.com" in r.request.url: r.fulfill(body="", content_type="text/javascript")
        else: r.continue_()
    pg.route("**/*", route)
    pg.goto(page_path.as_uri())
    res = {}
    res["affichage par défaut : carte et shield seuls (0 module)"] = pg.locator("[data-mod]").count()
    res["affichage par défaut : message"] = pg.locator("#wiringMsg").inner_text() + " / " + pg.locator("#portTable").inner_text()
    pg.locator("#wiring").screenshot(path="defaut.png")
    start(pg)
    code = lambda: pg.locator("#code").text_content()
    # bloc « allumer DEL » posé, puis DEL déplacée de D4 à D3 : la broche affichée dans le bloc suit
    pg.evaluate("""()=>{const mk=v=>({v,getValue(){return this.v},setValue(x){this.v=x}});const inst=mk('m2'),port=mk('');inst.getText=()=>'DEL';
      window.__blocks.push({type:'vb_led_on',getField:n=>n==='INST'?inst:n==='PORT'?port:null,_port:port});VB_TEST.refreshAll();}""")
    avant = pg.evaluate("window.__blocks[0]._port.v")
    pg.evaluate("()=>{VB_TEST.insts().find(i=>i.uid==='m2').port='D3';VB_TEST.refreshAll();}")
    res["bloc DEL : broche mise à jour automatiquement"] = avant + " -> " + pg.evaluate("window.__blocks[0]._port.v")
    pg.evaluate("()=>{VB_TEST.insts().find(i=>i.uid==='m2').port='D4';window.__blocks.length=0;VB_TEST.refreshAll();}")
    res["montage initial (2 modules)"] = pg.locator("[data-mod]").count()
    res["code initial DEL sur D4"] = "pinMode(4, OUTPUT)" in code()
    pg.click('[data-mod="m2"]'); pg.click('[data-conn="D7"]')
    res["DEL sur D7 -> liste"] = pg.eval_on_selector("#port_m2", "e=>e.value")
    pg.click('[data-mod="m2"]'); pg.click('[data-conn="A2"]')
    res["DEL sur A2 refusée"] = pg.locator("#wiringMsg").inner_text()
    pg.click('[data-mod="m2"]')
    pg.click('[data-mod="m1"]'); pg.click('[data-conn="I2C1"]')
    res["luminosité sur I2C refusée"] = "réservé aux modules I²C" in pg.locator("#wiringMsg").inner_text()
    pg.click('[data-conn="A3"]')
    res["luminosité sur A3 -> liste"] = pg.eval_on_selector("#port_m1", "e=>e.value")
    # mode libre : ajout de capteurs
    for t in ["button", "temp", "pir", "ultra"]:
        add(pg, t)
    res["menus par famille"] = pg.locator(".cat-btn").count()
    pg.click('.cat-btn[data-fam="0"]')
    noms = pg.evaluate("[...document.querySelectorAll('.cat-pop .cat-item')].map(b=>b.dataset.name)")
    res["capteurs rangés par fonction"] = pg.evaluate("[...document.querySelectorAll('.cat-pop li')].map(l=>l.classList.contains('cat-sub')?'['+l.textContent+']':l.textContent.replace(/ à venir$/,''))")
    pg.hover('.cat-item[data-prev="ultra"]')
    res["survol : aperçu du télémètre"] = pg.locator(".cat-prev").inner_text().replace("\n", " ")
    pg.hover('.cat-item[data-name="Capteur IR réfléchissant"]')
    res["survol : élément à venir"] = pg.locator(".cat-prev").inner_text().replace("\n", " ")
    pg.locator("#montage").screenshot(path="menu-apercu.png")
    pg.keyboard.press("Escape")
    res["Échap ferme le menu"] = pg.locator(".cat-pop").count() == 0
    res["compteur"] = pg.locator(".cat-count").inner_text()
    res["modules après ajout"] = pg.locator("[data-mod]").count()
    tb = pg.evaluate("JSON.stringify(window.__toolbox)")
    res["blocs bleus proposés"] = sorted(set(x for x in ["vb_light_read","vb_temp_read","vb_button_pressed","vb_pir_detect","vb_ultra_cm","vb_led_on","vb_pot_read"] if x in tb))
    # règle : pas de croisement, sur des montages tirés au hasard
    random.seed(1); bad = []; ultra_top = 0; act_ok = act_n = sens_ok = sens_n = 0
    SIDES = "()=>VB_TEST.insts().filter(i=>i.port).map(i=>{const r=document.querySelector('[data-mod=\"'+i.uid+'\"]').getBoundingClientRect(),s=document.querySelector('#wiring svg path').getBoundingClientRect();return [i.type,r.bottom<s.top+5?'haut':r.left>s.right-5?'droite':r.right<s.left+5?'gauche':'bas'];})"
    A = ["A0","A1","A2","A3"]; D = ["D2","D3","D4","D5","D6","D7","D8"]
    for essai in range(40):
        a = random.sample(A, 2); d = random.sample(D, 4)
        ports = {"m1": a[0], "m4": a[1], "m3": d[0], "m5": d[1], "m6": d[2], "m2": d[3]}
        pg.evaluate("p=>{VB_TEST.insts().forEach(i=>i.port=p[i.uid]||null);VB_TEST.refreshAll();}", ports)
        if pg.get_attribute("#wiring svg", "data-crossings") != "0": bad.append(ports)
        for typ, side in pg.evaluate(SIDES):
            if typ == "led": act_n += 1; act_ok += side == "haut"
            elif typ != "ultra": sens_n += 1; sens_ok += side in ("gauche", "droite")
        if pg.evaluate("()=>{const r=document.querySelector('[data-mod=\"m6\"]').getBoundingClientRect(),s=document.querySelector('#wiring svg path').getBoundingClientRect();return r.bottom<s.top+5;}"): ultra_top += 1
    res["montages à 6 modules avec croisement (sur 40)"] = len(bad)
    res["télémètre placé au-dessus du shield (sur 40)"] = ultra_top
    res["actionneurs au-dessus du shield"] = "%d/%d" % (act_ok, act_n)
    res["capteurs sur les côtés"] = "%d/%d" % (sens_ok, sens_n)
    pg.evaluate("p=>{VB_TEST.insts().forEach(i=>i.port=p[i.uid]||null);VB_TEST.refreshAll();}", {"m1":"A0","m4":"A2","m3":"D2","m5":"D4","m6":"D7","m2":"D6"})
    pg.locator("#wiring svg").screenshot(path="cablage-test.png")
    # retirer un module
    pg.click('[data-remove="m6"]')
    res["après retrait (5)"] = pg.locator("[data-mod]").count()
    add(pg, "led")
    res["deux DEL numérotées"] = pg.evaluate("VB_TEST.insts().filter(i=>i.type==='led').map(i=>i.label)")
    # mode maquette imposée
    pg.check('input[name="montageMode"][value="maquette"]')
    pg.select_option("#maquetteSel", "abribus")
    res["abribus : modules"] = pg.evaluate("VB_TEST.insts().map(i=>i.label)")
    res["abribus : message"] = pg.locator("#wiringMsg").inner_text()
    res["abribus : bouton Retirer absent"] = pg.locator("[data-remove]").count() == 0
    res["abribus : catalogue masqué"] = pg.locator(".cat-btn").count() == 0
    # cas signalé par l'enseignant : les deux DEL doivent être regroupées du même côté
    start(pg)
    for t in ["led", "pir"]: add(pg, t)
    ids = pg.evaluate("VB_TEST.insts().map(i=>i.uid)")
    pg.evaluate("p=>{const I=VB_TEST.insts();I[0].port='A0';I[1].port='D8';I[2].port='D6';I[3].port='D5';VB_TEST.refreshAll();}")
    tops = pg.evaluate("()=>[1,2].map(k=>{const u=VB_TEST.insts()[k].uid,r=document.querySelector('[data-mod=\"'+u+'\"]').getBoundingClientRect(),s=document.querySelector('#wiring svg path').getBoundingClientRect();return r.bottom<s.top+5?'haut':r.left>s.right-5?'droite':r.right<s.left+5?'gauche':'bas';})")
    res["DEL 1 (D8) et DEL 2 (D6) placées"] = tops
    pg.locator("#wiring svg").screenshot(path="deux-del.png")
    # joystick : occupe deux broches, conflit détecté
    pg.click('[data-remove="%s"]' % ids[3]); add(pg, "joy")
    j = pg.evaluate("VB_TEST.insts().slice(-1)[0].uid")
    pg.select_option("#port_" + j, "A3")
    pg.evaluate("p=>{const I=VB_TEST.insts();I[0].port='A0';VB_TEST.refreshAll();}")
    pg.click('[data-mod="%s"]' % j); pg.click('[data-conn="A1"]')
    res["joystick sur A1 avec luminosité sur A0 : accepté (A1+A2)"] = pg.eval_on_selector("#port_" + j, "e=>e.value")
    pg.click('[data-mod="%s"]' % ids[0]); pg.click('[data-conn="A2"]')
    res["luminosité sur A2 alors que le joystick utilise A2 : refus"] = pg.locator("#wiringMsg").inner_text()
    # actionneurs : buzzer, relais, servomoteur 180° et servomoteur à rotation continue
    start(pg)
    for t in ["buzzer", "relay", "servo", "cservo"]: add(pg, t)
    pg.evaluate("()=>{const I=VB_TEST.insts();const p=['A0','D4','D2','D8','D5','D7'];I.forEach((i,k)=>i.port=p[k]);VB_TEST.refreshAll();}")
    res["actionneurs : croisements"] = pg.get_attribute("#wiring svg", "data-crossings")
    tb = json.dumps(pg.evaluate("window.__toolbox"))
    res["actionneurs : blocs proposés"] = [x for x in ["vb_buzzer_on","vb_buzzer_off","vb_relay_on","vb_relay_off","vb_servo_angle","vb_cservo_run","vb_cservo_stop"] if x in tb]
    res["actionneurs : case angle préremplie (90)"] = '"NUM": 90' in tb
    res["actionneurs : pinMode buzzer et relais (servos : attach seulement s'ils sont utilisés)"] = [x for x in ["pinMode(2, OUTPUT);  // Buzzer", "pinMode(8, OUTPUT);  // Relais"] if x in pg.locator("#code").text_content()]
    pg.locator("#wiring svg").screenshot(path="actionneurs.png")
    # au-delà de 6 : pas de limite fixe, seulement le nombre de connecteurs du shield (4 A + 7 D)
    start(pg)
    for t in ["temp", "pot", "light", "button", "pir", "ultra", "buzzer", "servo", "cservo"]: add(pg, t)
    res["11 modules ajoutés"] = pg.evaluate("VB_TEST.insts().length")
    pg.click('.cat-btn[data-fam="2"]')
    res["plus de connecteur libre (DEL refusée)"] = pg.evaluate("()=>{const b=document.querySelector('.cat-item[data-name=\"DEL\"]');return !!b&&b.getAttribute('aria-disabled')==='true'&&!b.dataset.add;}")
    pg.keyboard.press("Escape")
    res["compteur 11"] = pg.locator(".cat-count").inner_text()
    random.seed(2); bad11 = 0
    for essai in range(15):
        a = random.sample(A, 4); d = random.sample(D, 7)
        pg.evaluate("p=>{const I=VB_TEST.insts();let a=0,d=0;I.forEach(i=>{const an=['light','temp','pot','joy'].includes(i.type);i.port=an?p.a[a++]:p.d[d++];});VB_TEST.refreshAll();}", {"a": a, "d": d})
        if pg.get_attribute("#wiring svg", "data-crossings") != "0": bad11 += 1
    res["montages à 11 modules avec croisement (sur 15)"] = bad11
    pg.locator("#wiring svg").screenshot(path="onze.png")
    # contrôleur de moteurs I2C et pompe commandée par relais
    start(pg)
    for t in ["mdrv", "relayp", "joy"]: add(pg, t)
    I = pg.evaluate("VB_TEST.insts().map(i=>i.uid)")
    pg.click('[data-mod="%s"]' % I[2]); pg.click('[data-conn="D5"]')
    res["contrôleur sur D5 : refusé"] = pg.locator("#wiringMsg").inner_text()
    pg.click('[data-conn="I2C2"]')  # le module reste choisi après un refus
    res["contrôleur sur I2C2 : accepté"] = pg.eval_on_selector("#port_" + I[2], "e=>e.value") + " · " + pg.locator("#wiringMsg").inner_text()
    pg.click('[data-mod="%s"]' % I[4]); pg.click('[data-conn="A3"]')
    res["joystick sur A3 avec le bus I2C (A4) : refusé"] = pg.locator("#wiringMsg").inner_text()
    pg.click('[data-conn="A1"]')
    pg.click('[data-mod="%s"]' % I[3]); pg.click('[data-conn="D6"]')
    pg.click('.cat-btn[data-fam="3"]')
    res["second contrôleur : refusé dans le menu"] = pg.evaluate("()=>{const b=document.querySelector('.cat-item[data-prev=\"mdrv\"]');return b.getAttribute('aria-disabled')+' / '+b.textContent;}")
    pg.hover('.cat-item[data-prev="relayp"]'); pg.locator(".cat-pop").screenshot(path="menu-pompe.png")
    pg.keyboard.press("Escape")
    tb = json.dumps(pg.evaluate("window.__toolbox"))
    res["blocs moteurs et relais proposés"] = [x for x in ["vb_robot_av", "vb_robot_ar", "vb_robot_g", "vb_robot_d", "vb_robot_stop", "vb_motor_run", "vb_motor_stop", "vb_motor_brake", "vb_relay_on", "vb_relay_off"] if x in tb]
    res["croisements (moteurs + pompe)"] = pg.get_attribute("#wiring svg", "data-crossings")
    pg.locator("#wiring svg").screenshot(path="moteurs-pompe.png")
    res["catégorie Variables en dernier"] = [c["name"] for c in pg.evaluate("window.__toolbox").get("contents")][-1]
    start(pg); add(pg, "disp4")
    tb = json.dumps(pg.evaluate("window.__toolbox"))
    res["afficheur 4 digits : blocs"] = [x for x in ["vb_disp_num", "vb_disp_pos", "vb_disp_two", "vb_disp_clear", "vb_disp_bright"] if x in tb]
    add(pg, "led"); add(pg, "buzzer")
    for k, port in enumerate(["D2", "D4", "D5"]):
        pg.click('[data-mod="%s"]' % pg.evaluate("()=>VB_TEST.insts()[%d].uid" % k)); pg.click('[data-conn="%s"]' % port)
    res["afficheur horizontal (largeur > hauteur)"] = pg.evaluate("()=>{const r=document.querySelector('[data-mod=\"'+VB_TEST.insts().find(i=>i.type==='disp4').uid+'\"] [fill=\"#1565c0\"]').getBoundingClientRect();return Math.round(r.width)+' x '+Math.round(r.height)+' -> '+(r.width>r.height);}")
    res["croisements (afficheur + DEL + buzzer)"] = pg.get_attribute("#wiring svg", "data-crossings")
    pg.locator("#wiring svg").screenshot(path="afficheur-horizontal.png")
    vh = pg.evaluate("innerHeight"); pg.click('[data-ws="full"]')
    res["plein écran : hauteur zone blocs / fenêtre"] = pg.evaluate("()=>Math.round(document.getElementById('blocklyDiv').getBoundingClientRect().height)+' / '+innerHeight")
    pg.screenshot(path="plein-ecran.png")
    pg.keyboard.press("Escape")
    res["plein écran : retour par Échap"] = pg.evaluate("()=>!document.getElementById('wsPanel').classList.contains('ws-full')&&!document.body.classList.contains('ws-lock')")
    pg.screenshot(path="mode-normal.png", full_page=True)
    # enregistrer / ouvrir un programme (.vaublocks)
    start(pg); add(pg, "buzzer")
    pg.evaluate("()=>{VB_TEST.insts()[2].port='D7';VB_TEST.refreshAll();}")
    pg.evaluate("()=>{window.showSaveFilePicker=undefined}")
    with pg.expect_download() as dl: pg.click("#projSave")
    d = dl.value; txt = open(d.path()).read(); data = json.loads(txt)
    res["enregistrer : nom du fichier"] = d.suggested_filename
    res["enregistrer : contenu"] = [data["app"], data["mode"], [(m["type"], m["port"]) for m in data["modules"]]]
    pg.evaluate("()=>{const I=VB_TEST.insts();I.length=0;VB_TEST.refreshAll();}")
    res["après vidage : modules"] = pg.locator("[data-mod]").count()
    pg.set_input_files("#projFile", files=[{"name": "essai.vaublocks", "mimeType": "application/json", "buffer": txt.encode()}])
    pg.wait_for_timeout(300)
    res["ouvrir : modules et ports retrouvés"] = pg.evaluate("VB_TEST.insts().map(i=>i.uid+':'+i.type+'@'+i.port).join(' ')")
    res["ouvrir : liste des ports"] = pg.eval_on_selector("#port_m3", "e=>e.value")
    res["ouvrir : message"] = pg.locator("#wiringMsg").inner_text()
    pg.set_input_files("#projFile", files=[{"name": "faux.vaublocks", "mimeType": "application/json", "buffer": b'{"x":1}'}])
    pg.wait_for_timeout(300)
    res["fichier invalide : montage conservé"] = pg.evaluate("VB_TEST.insts().length")
    res["boutons cachés en mode Scène"] = pg.evaluate("()=>{const r=document.querySelector('input[name=montageMode][value=scene]');r.click();const h=getComputedStyle(document.querySelector('.file-btns')).display==='none';document.querySelector('input[name=montageMode][value=libre]').click();return h;}")
    # barrette suiveuse 5 capteurs : 3 câbles, 5 broches, conflits et programme d'exemple
    start(pg); pg.evaluate("()=>{VB_TEST.insts().length=0;VB_TEST.refreshAll();}")
    for t in ["line5", "mdrvm", "button", "line"]: add(pg, t)
    I = pg.evaluate("VB_TEST.insts().map(i=>i.uid)")
    res["barrette : ports proposés"] = pg.evaluate("u=>[...document.querySelectorAll('#port_'+u+' option')].map(o=>o.textContent)", I[0])
    pg.click('[data-mod="%s"]' % I[0]); pg.click('[data-conn="D5"]')
    res["barrette sur D5 : refusée"] = pg.locator("#wiringMsg").inner_text()
    pg.click('[data-conn="D2"]')
    res["barrette sur D2"] = pg.locator("#wiringMsg").inner_text()
    pg.click('[data-mod="%s"]' % I[2]); pg.click('[data-conn="D4"]')
    res["bouton sur D4 : refusé"] = pg.locator("#wiringMsg").inner_text()
    pg.click('[data-conn="D8"]'); pg.click('[data-mod="%s"]' % I[3]); pg.click('[data-conn="D7"]')
    pg.click('[data-mod="%s"]' % I[1]); pg.click('[data-conn="I2C1"]')
    res["barrette + moteurs + bouton + suiveur : croisements"] = pg.get_attribute("#wiring svg", "data-crossings")
    res["barrette : broches initialisées"] = pg.locator("#code").text_content().count("Barrette suiveuse 5 capteurs, capteur")
    tb = json.dumps(pg.evaluate("window.__toolbox"))
    res["barrette et calculs : blocs proposés"] = [x for x in ["vb_line_black", "vb_line5_pos", "vb_line5_count", "vb_line5_read", "math_arithmetic", "math_constrain", "logic_operation", "logic_negate", "vb_wait_until", "vb_timer", "vb_stop"] if '"%s"' % x in tb]
    pg.locator("#wiring svg").screenshot(path="barrette.png")
    # barrette 3 capteurs : 2 câbles, 3 broches
    start(pg); pg.evaluate("()=>{VB_TEST.insts().length=0;VB_TEST.refreshAll();}")
    for t in ["line3", "mdrvm", "button"]: add(pg, t)
    I = pg.evaluate("VB_TEST.insts().map(i=>i.uid)")
    res["barrette 3 : ports proposés"] = pg.evaluate("u=>[...document.querySelectorAll('#port_'+u+' option')].map(o=>o.textContent)", I[0])
    pg.click('[data-mod="%s"]' % I[0]); pg.click('[data-conn="D2"]'); pg.click('[data-mod="%s"]' % I[2]); pg.click('[data-conn="D4"]')
    res["barrette 3 : bouton sur D4 refusé"] = pg.locator("#wiringMsg").inner_text()
    pg.click('[data-conn="D8"]'); pg.click('[data-mod="%s"]' % I[1]); pg.click('[data-conn="I2C1"]')
    res["barrette 3 : croisements, broches, blocs"] = [pg.get_attribute("#wiring svg", "data-crossings"), pg.locator("#code").text_content().count("Barrette suiveuse 3 capteurs, capteur"), json.dumps(pg.evaluate("window.__toolbox")).count('"vb_line3_')]
    pg.locator("#wiring svg").screenshot(path="barrette3.png")
    ex = page_path.parent / "exemples" / "suiveur-pid.vaublocks"
    pg.set_input_files("#projFile", str(ex)); pg.wait_for_timeout(300)
    res["exemple suiveur PID : montage"] = pg.evaluate("VB_TEST.insts().map(i=>i.type+'@'+i.port).join(' ')")
    res["exemple : croisements"] = pg.get_attribute("#wiring svg", "data-crossings")
    pg.locator("#wiring svg").screenshot(path="exemple-pid.png")
    # maquettes « suiveur de ligne » : modules imposés, ensemble contrôleur + moteurs à l'horizontale, programme
    pg.goto(page_path.as_uri()); pg.evaluate("document.querySelector('input[name=montageMode][value=maquette]').click()")
    res["maquettes proposées"] = pg.evaluate("[...document.querySelectorAll('#maquetteSel option')].length")
    for m, port in (("suiveur3", "D2"), ("suiveur5", "D2")):
        pg.select_option("#maquetteSel", m); I = pg.evaluate("VB_TEST.insts().map(i=>i.uid)"); pg.click('[data-mod="%s"]' % I[0]); pg.click('[data-conn="%s"]' % port); pg.click('[data-mod="%s"]' % I[1]); pg.click('[data-conn="I2C1"]'); pg.click('[data-mod="%s"]' % I[2]); pg.click('[data-conn="D8"]')
        v = [float(x) for x in pg.get_attribute("#wiring svg", "viewBox").split()]
        res["maquette " + m] = [pg.evaluate("VB_TEST.insts().map(i=>i.type+'@'+i.port).join(' ')"), "croisements " + pg.get_attribute("#wiring svg", "data-crossings"), "plus large que haut : %s" % (v[2] > v[3])]
    # choix de la carte : Arduino Nano + Grove Shield Nano
    pg.goto(page_path.as_uri()); pg.click('.board-card[data-board="seeed"]')
    res["Nano : connecteurs"] = pg.evaluate("Object.keys(VB_TEST.conn()).join(' ')")
    pg.evaluate("""()=>{const A=VB_TEST.addInst;A('light','A0');A('pot','A2');A('button','D2');A('led','D4');A('rfid','D6');A('mdrvm','I2C');VB_TEST.refreshAll();}""")
    res["Nano : croisements (6 modules dont RFID et moteurs)"] = pg.get_attribute("#wiring svg", "data-crossings")
    res["RFID : blocs proposés"] = pg.evaluate("()=>JSON.stringify(window.__toolbox||'').match(/vb_rfid_[a-z]+/g)")
    res["Nano : en-tête du code"] = pg.locator("#code").text_content().split("\n")[1]
    res["Nano : DEL sur A6 refusée"] = pg.evaluate("()=>{const i=VB_TEST.insts().find(x=>x.type==='led');return 1}") and (pg.click('[data-mod="'+pg.evaluate("VB_TEST.insts().find(x=>x.type==='led').uid")+'"]') or pg.click('[data-conn="A6"]') or pg.locator("#wiringMsg").inner_text())
    res["Nano : enregistrement"] = pg.evaluate("VB_TEST.projData().carte")
    # Seeeduino Nano : une prise I2C de plus sur la carte
    pg.click('.board-card[data-board="seeed"]')
    res["Seeeduino Nano : connecteurs"] = pg.evaluate("Object.keys(VB_TEST.conn()).join(' ')")
    pg.evaluate("()=>{VB_TEST.addInst('lcd','I2C carte');VB_TEST.refreshAll();}")
    res["Seeeduino Nano : 7 modules, croisements / ports"] = [pg.get_attribute("#wiring svg", "data-crossings"), pg.evaluate("VB_TEST.insts().map(i=>i.type+'@'+i.port).join(' ')"), pg.evaluate("VB_TEST.projData().carte"), pg.locator("#code").text_content().split("\n")[1]]
    pg.locator('#wiring').screenshot(path='seeeduino.png')
    res["ancien fichier « nano » : carte / ports"] = pg.evaluate("()=>{const d=VB_TEST.projData();d.carte='nano';VB_TEST.projLoad&&VB_TEST.projLoad(d,'');return [!!VB_TEST.projLoad,VB_TEST.board(),VB_TEST.insts().map(i=>i.type+'@'+i.port).join(' ')]}")
    res["vider : écran éteint"] = 'ecran.noDisplay();' in pg.evaluate("VB_TEST.codeVide()")
    pg.click('#mbCarte'); pg.click('.uno-choix[data-board="microbit"]')
    res["micro:bit : en préparation (carte inchangée)"] = pg.evaluate("VB_TEST.board()") + " / " + pg.locator("#wiringMsg").inner_text()[:40]
    pg.click('#unoCarte'); pg.click('.uno-choix[data-board="uno"]')
    res["retour Uno : ports conservés"] = pg.evaluate("VB_TEST.insts().map(i=>i.port).join(' ')")
    res["erreurs JS"] = errors
    for k, v in res.items(): print(k, ":", v)
    b.close()
