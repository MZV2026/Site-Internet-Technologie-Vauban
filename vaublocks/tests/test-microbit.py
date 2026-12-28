# micro:bit : vrai Blockly, traduction en Python exécutée avec un faux module microbit, fichier .hex, envoi simulé, couleurs des fenêtres
# python3 vaublocks/tests/test-microbit.py <dossier du site> <dossier du paquet blockly 12.3.1>
import sys, pathlib, json, types, threading, http.server, functools
from playwright.sync_api import sync_playwright
site = pathlib.Path(sys.argv[1]).resolve(); bl = pathlib.Path(sys.argv[2]).resolve()
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(site))); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_port}/vaublocks/index.html'
N = lambda n: {"shadow": {"type": "math_number", "fields": {"NUM": n}}}
B = lambda t, f=None, i=None, n=None: {k: v for k, v in dict(type=t, fields=f or {}, inputs=i or {}, next={"block": n} if n else None).items() if v}
def S(*bs):
    for a, b in zip(bs, bs[1:]): a["next"] = {"block": b}
    return {"block": bs[0]}
V = lambda b: {"block": b}
def executer(code, monde, tours=40):
    """exécute le programme avec un faux module microbit ; s'arrête après un certain nombre d'attentes"""
    class Fin(Exception): pass
    journal = []; t = [0, 0]
    class Pin:
        def __init__(s, n): s.n = n
        def read_digital(s): tic(); return monde(s.n, t[0])
        def read_analog(s): tic(); return monde(s.n, t[0])
        def write_digital(s, v): tic(); journal.append((s.n, v))
    def tic():
        t[1] += 1
        if t[1] > 2000: raise Fin
    def sleep(ms):
        t[0] += ms; tours_[0] += 1
        if tours_[0] > tours: raise Fin
    tours_ = [0]; m = types.ModuleType('microbit')
    for k in (0, 1, 2, 8, 12, 14, 15, 16): setattr(m, f'pin{k}', Pin(k))
    m.sleep = sleep; m.running_time = lambda: t[0]; sys.modules['microbit'] = m
    out = []; g = {'print': lambda *a: (tic(), out.append(' '.join(map(str, a))))}
    try: exec(compile(code, 'main.py', 'exec'), g)
    except Fin: pass
    return journal, out, t[0], g
FAUX = """window.__envois=[];window.__ecoute=[];Object.defineProperty(navigator,'usb',{value:{},configurable:true});
window.__poser=()=>{VBMicrobitLib.createUSBConnection=()=>({status:'Disconnected',async initialize(){},async connect(){if(window.__panne){const e=new Error('x');e.code=window.__panne;throw e;}this.status='Connected';},
 async flash(f,o){const h=await f(window.__version||'V2');o.progress('PartialFlashing',0.5);o.progress('PartialFlashing',1);window.__envois.push(h);},addEventListener(t,f){window.__ecoute.push(f);},removeEventListener(t,f){window.__ecoute=window.__ecoute.filter(x=>x!==f);}});};"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); pg = b.new_page(viewport={'width': 1400, 'height': 1000}); err = []
    pg.on('pageerror', lambda e: err.append(str(e)))
    def route(r):
        u = r.request.url
        if '127.0.0.1' in u: return r.continue_()
        if 'unpkg.com/blockly' in u: return r.fulfill(body=(bl / u.split('12.3.1/')[1]).read_text(), content_type='text/javascript')
        r.fulfill(body='')
    pg.route('**/*', route); pg.add_init_script(FAUX); pg.goto(URL); pg.wait_for_timeout(600)
    fond = lambda: pg.evaluate("[document.body.dataset.carte,getComputedStyle(document.querySelector('#codePanel')).backgroundColor,getComputedStyle(document.querySelector('.blocklySvg')).backgroundColor,document.querySelector('#wsPanel .carte-nom').textContent]")
    print('fenêtres Uno :', fond())
    pg.click('.board-card[data-board="seeed"]'); print('fenêtres Seeeduino :', fond())
    pg.click('#mbCarte'); pg.click('.uno-choix[data-board="microbit"]'); print('fenêtres micro:bit :', fond())
    print('connecteurs :', pg.evaluate("Object.keys(VB_TEST.conn()).join(' ')"))
    pg.evaluate("()=>{const A=VB_TEST.addInst;A('led','P8');A('button','P15');A('light','P0');A('temp','P1');VB_TEST.refreshAll();}")
    L, BT, LU, TE = pg.evaluate("VB_TEST.insts().map(i=>i.uid)")
    print('schéma : croisements', pg.get_attribute('#wiring svg', 'data-crossings'))
    var = {"variables": [{"name": "compteur", "id": "c"}, {"name": "for", "id": "f"}, {"name": "été", "id": "e"}]}
    W = lambda id: {"id": id}
    def charger(setup, loop):
        st = dict(var); st["blocks"] = {"languageVersion": 0, "blocks": [dict(B("vb_setup", None, {"DO": setup} if setup else None), x=0, y=0), dict(B("vb_loop", None, {"DO": loop} if loop else None), x=0, y=300)]}
        pg.evaluate("s=>VB_TEST.loadWs(s)", st); pg.wait_for_timeout(200); return pg.evaluate("document.querySelector('#code').textContent")
    att = lambda s: B("vb_delay", {"MS": s, "UNIT": "s"})
    # 1. si bouton appuyé ou luminosité < 300 : DEL allumée, sinon éteinte
    c = charger(None, S(B("controls_if", None, {"IF0": V(B("logic_operation", {"OP": "OR"}, {"A": V(B("vb_button_pressed", {"INST": BT})), "B": V(B("logic_compare", {"OP": "LT"}, {"A": V(B("vb_light_read", {"INST": LU})), "B": N(300)}))})), "DO0": S(B("vb_led_on", {"INST": L})), "ELSE": S(B("vb_led_off", {"INST": L}))}) | {"extraState": {"hasElse": True}}, att(0.5)))
    print(c); j, o, t, g = executer(c, lambda n, t: (1 if 2000 <= t < 4000 else 0) if n == 15 else (100 if t >= 6000 else 700), 16)
    print('1. DEL au fil du temps :', ''.join(str(v) for _, v in j), '(attendu 0000 1111 0000 1111)')
    # 2. variables, répéter, chronomètre, encadrement, moniteur, température, attente
    c = charger(S(B("variables_set", {"VAR": W("c")}, {"VALUE": N(5)}), B("vb_timer_reset")),
        S(B("vb_repeat", None, {"TIMES": N(3), "DO": S(B("math_change", {"VAR": W("c")}, {"DELTA": N(2)}), B("vb_repeat", None, {"TIMES": N(2), "DO": S(B("math_change", {"VAR": W("f")}, {"DELTA": N(1)}))}))}),
          B("variables_set", {"VAR": W("e")}, {"VALUE": V(B("vb_between", {"OP1": "LT", "OP2": "LTE"}, {"A": N(10), "B": V(B("variables_get", {"VAR": W("c")})), "C": N(11)}))}),
          B("vb_serial", {"TXT": "compteur :"}, {"V": V(B("variables_get", {"VAR": W("c")}))}), B("vb_serial", {"TXT": "T :"}, {"V": V(B("vb_temp_read", {"INST": TE}))}), B("vb_serial", {"TXT": "fini"}),
          B("vb_wait_until", None, {"COND": V(B("logic_compare", {"OP": "GTE"}, {"A": V(B("vb_timer")), "B": N(1)}))}), B("vb_stop")))
    print(c); j, o, t, g = executer(c, lambda n, t: 511, 300)
    print('2. moniteur :', o, '/ variables :', g['compteur'], g['for_var'], g['ete'], '/ chronomètre attendu ≥ 1 s :', t >= 1000)
    # 3. programme vide, DEL non branchée, module non disponible
    c = charger(None, None); compile(c, 'vide', 'exec'); print('3. vide : correct')
    pg.evaluate("()=>{VB_TEST.addInst('rfid');VB_TEST.refreshAll();}"); print('   catalogue RFID :', pg.evaluate("VB_TEST.addBlock('rfid')"), '/ DEL :', pg.evaluate("VB_TEST.addBlock('led')") or 'possible')
    pg.evaluate("()=>{VB_TEST.insts().pop();VB_TEST.refreshAll();}")
    c = charger(None, S(B("vb_led_on", {"INST": L}), att(1), B("vb_led_off", {"INST": L}), att(1), B("vb_serial", {"TXT": "lum :"}, {"V": V(B("vb_light_read", {"INST": LU}))})))
    # 4. fichier .hex : le programme s'y retrouve
    pg.evaluate("VBMicrobit.precharger()"); pg.wait_for_function("window.VBMicrobitLib"); pg.evaluate("__poser()")
    ok = pg.evaluate("async c=>{const h=await VBMicrobit.fichierHex(c),f=new VBMicrobitLib.MicropythonFsHex(await(await fetch('microbit/micropython-v2.hex')).text());f.importFilesFromHex(h);return [h.length+' caractères','programme relu identique : '+(f.read('main.py')===c)]}", c); print('4. fichier .hex :', ok)
    # 5. envoi simulé, moniteur, pannes
    fini = "/ (ok|err)/.test(' '+document.querySelector('.uploadbar').className)"
    pg.click('#upload'); pg.wait_for_function(fini); pg.wait_for_timeout(700); print('5. envoi :', pg.inner_text('#upMsg'), '/ fichiers envoyés :', pg.evaluate("__envois.length"), '/ moniteur ouvert :', pg.evaluate("VBMoniteur.ouvert()"))
    pg.evaluate("async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));await w(2600);for(const v of [0,350,360])for(const f of __ecoute)f({data:'lum : '+v+'\\r\\n'});await w(200);}"); print('   valeurs reçues :', pg.evaluate("JSON.stringify(VBMoniteur.series())"))
    pg.click('#vider'); pg.wait_for_function("__envois.length===2"); pg.wait_for_timeout(200); print('   vider :', pg.inner_text('#upMsg'))
    pg.evaluate("window.__version='V1'"); pg.click('#upload'); pg.wait_for_timeout(1200); print('   micro:bit V1 :', pg.inner_text('#upMsg'))
    # 6. aller-retour en mode Scène
    pg.evaluate("()=>{document.querySelector('.modesel input[value=scene]').click()}"); pg.wait_for_timeout(500); s1 = pg.evaluate("[VB_TEST.board(),getComputedStyle(document.querySelector('.blocklySvg')).backgroundColor]")
    pg.evaluate("()=>{document.querySelector('.modesel input[value=libre]').click()}"); pg.wait_for_timeout(500); print('6. scène :', s1, '/ retour :', pg.evaluate("[VB_TEST.board(),VB_TEST.insts().map(i=>i.type+'@'+i.port).join(' ')]"), '/ programme gardé :', 'pin8.write_digital(1)' in pg.evaluate("document.querySelector('#code').textContent"))
    pg.wait_for_timeout(1500); pg.reload(); pg.wait_for_timeout(1200); print('7. page rechargée :', pg.evaluate("[VB_TEST.board(),VB_TEST.insts().map(i=>i.type+'@'+i.port).join(' ')]"), 'pin8.write_digital(1)' in pg.evaluate("document.querySelector('#code').textContent"))
    pg.screenshot(path='microbit-page.png', full_page=True); pg.locator('#wiring svg').screenshot(path='microbit-schema.png')
    for c in ('seeed', 'uno'): pg.click(f'.board-card[data-board="{c}"]') if c == 'seeed' else pg.evaluate("VB_TEST.choisirCarte('uno')"); pg.wait_for_timeout(300); pg.locator('.layout').screenshot(path=f'fenetres-{c}.png')
    print('erreurs JS :', err); b.close()
