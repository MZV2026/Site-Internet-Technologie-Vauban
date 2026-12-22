# Test du moniteur série et du traceur de courbes intégrés (carte simulée : programme à 9600 bauds, chargeur optiboot à 115200) :
# python3 vaublocks/tests/test-moniteur.py vaublocks/index.html
import sys, pathlib, json
from playwright.sync_api import sync_playwright
STUB = open(pathlib.Path(__file__).with_name('test-scene.py')).read().split('STUB = """')[1].split('"""')[0]
FAKE = """
window.__log=[];
function fakePort(){let ctrl=null,buf=[],timer=null,isOpen=false,baud=0,k=0;const send=a=>{try{ctrl&&ctrl.enqueue(new Uint8Array(a));}catch(e){}};
 const handle=()=>{for(;;){if(!buf.length)return;const c=buf[0];let need={0x30:2,0x75:2,0x50:2,0x51:2,0x55:4}[c];
  if(c===0x64||c===0x74){if(buf.length<4)return;const n=(buf[1]<<8)|buf[2];need=c===0x64?5+n:5;}if(!need){buf.shift();continue;}if(buf.length<need)return;const m=buf.splice(0,need);
  if(c===0x75)send([0x14,0x1e,0x95,0x0f,0x10]);else if(c===0x74){const n=(m[1]<<8)|m[2];send([0x14,...new Uint8Array(n).fill(255),0x10]);}else send([0x14,0x10]);}};
 return {async open(o){if(isOpen)throw new Error('Failed to open serial port: already open');isOpen=true;baud=o.baudRate;window.__log.push('open '+baud);this._r=null;this._w=null;buf=[];
   if(baud===9600){const enc=new TextEncoder();send(enc.encode('ur : 3'));timer=setInterval(()=>{k++;if(window.__logique){send(enc.encode('Bouton : '+(k%20<10?1:0)+'\\r\\n'));return;}const v=Math.round(400+300*Math.sin(k/6));send(enc.encode('Luminosité : '+v+'\\r\\n'));if(k%5===0)send(enc.encode('Temp\\u00e9rature : 21,5\\r\\n'));},40);}},
  async close(){if(!isOpen)throw new Error('not open');isOpen=false;clearInterval(timer);window.__log.push('close');try{ctrl&&ctrl.close();}catch(e){}},async setSignals(s){},
  get readable(){return this._r||(this._r=new ReadableStream({start(c){ctrl=c;},cancel(){ctrl=null;}}));},
  get writable(){return this._w||(this._w=new WritableStream({write(ch){for(const b of ch)buf.push(b);handle();}}));},addEventListener(){}};}
let granted=[];Object.defineProperty(navigator,'serial',{value:{getPorts:async()=>granted,requestPort:async()=>{const p=fakePort();granted=[p];return p;}}});
"""
HEX = ':10000000' + 'FF' * 16 + '00\n:00000001FF\n'
pp = pathlib.Path(sys.argv[1]).resolve()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    ctx = b.new_context(viewport={"width": 1400, "height": 1000}, accept_downloads=True); pg = ctx.new_page(); err = []
    pg.on("pageerror", lambda e: err.append(str(e))); bodies = []
    pg.add_init_script(FAKE)
    def route(r):
        u = r.request.url
        if "blockly.min.js" in u: return r.fulfill(body=STUB, content_type="text/javascript")
        if "compilation.test" in u and r.request.method == "POST": bodies.append(r.request.post_data or '')
        if "compilation.test" in u: return r.fulfill(json={"ok": True, "hex": HEX, "taille": 16, "max": 32256}, headers={"Access-Control-Allow-Origin": "*"})
        if any(h in u for h in ["unpkg", "googleapis", "gstatic"]): return r.fulfill(body="")
        r.continue_()
    pg.route("**/*", route)
    pg.goto(pp.as_uri()); pg.evaluate("localStorage.setItem('vb-serveur','https://compilation.test')"); pg.reload(); res = {}
    res["lecture des lignes"] = pg.evaluate("""()=>['Luminosité : 350','a=1, b=-2.5','512','12 34','Température : 21,5','Bonjour'].map(l=>JSON.stringify(VBMoniteur.analyser(l)))""")
    res["console repliée par défaut"] = [pg.locator('#moniteur').is_visible(), pg.inner_text('#monVoir')]
    pg.click('#monVoir'); res["console après « Voir »"] = [pg.locator('#moniteur').is_visible(), pg.inner_text('#monVoir')]
    pg.click('#monOuvrir'); pg.wait_for_timeout(900)
    res["ouvert / état"] = [pg.evaluate("VBMoniteur.ouvert()"), pg.inner_text('#monEtat')]
    res["texte reçu (dernières lignes)"] = pg.inner_text('#monTexte').splitlines()[-2:]
    pg.locator('#moniteur').screenshot(path='moniteur-texte.png')
    pg.click('[data-vue=courbe]'); pg.wait_for_timeout(1500)
    res["légende"] = pg.inner_text('#monLegende').replace('\n', ' | ')
    pg.locator('#moniteur').screenshot(path='moniteur-courbe.png')
    with pg.expect_download() as d: pg.click('#monCSV')
    csv = pathlib.Path(d.value.path()).read_text(encoding='utf-8-sig').splitlines()
    res["CSV : en-tête / nb lignes"] = [csv[0], len(csv)]
    pg.click('#monFenetre2'); pg.wait_for_timeout(300)
    r0 = pg.evaluate("(()=>{const r=document.getElementById('moniteur').getBoundingClientRect();return [r.left,r.top,r.width,r.height]})()")
    pg.mouse.move(r0[0]+150, r0[1]+12); pg.mouse.down(); pg.mouse.move(r0[0]-450, r0[1]+200, steps=8); pg.mouse.up(); pg.wait_for_timeout(200)
    r1 = pg.evaluate("(()=>{const r=document.getElementById('moniteur').getBoundingClientRect();return [r.left,r.top]})()")
    top = pg.evaluate("(()=>{const r=document.getElementById('moniteur').getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return document.getElementById('moniteur').contains(e)})()")
    res["fenêtre : déplacée de / au premier plan"] = [[round(r1[0]-r0[0]), round(r1[1]-r0[1])], top]
    pg.screenshot(path='moniteur-fenetre.png')
    pg.click('#monPlein'); pg.wait_for_timeout(400); pg.screenshot(path='moniteur-plein.png')
    res["plein écran : occupe la page"] = pg.evaluate("(()=>{const r=document.getElementById('moniteur').getBoundingClientRect();return r.width>=1390&&r.height>=990})()")
    pg.click('#monRanger'); pg.wait_for_timeout(200)
    res["rangé dans le panneau"] = pg.evaluate("!!document.querySelector('#codePanel #moniteur')")
    pg.evaluate("window.__log=[]")
    pg.click('#upload'); pg.wait_for_function("document.querySelector('.uploadbar').classList.contains('ok')||document.querySelector('.uploadbar').classList.contains('err')", timeout=20000)
    pg.wait_for_timeout(1000)
    res["téléversement moniteur ouvert : message"] = pg.inner_text('#upMsg')
    res["ordre des ouvertures du port"] = pg.evaluate("window.__log")
    res["moniteur rouvert après"] = pg.evaluate("VBMoniteur.ouvert()")
    pg.click('#monOuvrir'); pg.wait_for_timeout(200)
    res["fermeture"] = [pg.evaluate("VBMoniteur.ouvert()"), pg.inner_text('#monEtat')]
    res["séries après réouverture (pas de ligne coupée « ur »)"] = pg.evaluate("VBMoniteur.series().map(s=>s.nom)")
    # colonne de droite : on peut descendre jusqu'au moniteur
    res["colonne de droite défilante"] = pg.evaluate("(()=>{const s=document.querySelector('.layout>.side');return getComputedStyle(s).overflowY+' '+(s.scrollHeight>s.clientHeight)})()")
    # capteur logique : échelle 0 / 1
    pg.evaluate("window.__logique=1"); pg.click('#monOuvrir'); pg.click('[data-vue=courbe]'); pg.wait_for_timeout(1800)
    res["capteur logique : séries"] = pg.evaluate("VBMoniteur.series().map(s=>s.nom)")
    pg.locator('#monGraphe').screenshot(path='moniteur-logique.png')
    # vider la carte
    pg.evaluate("window.__logique=0"); n0 = len(bodies)
    pg.click('#vider'); pg.wait_for_function("document.querySelector('.uploadbar').classList.contains('ok')||document.querySelector('.uploadbar').classList.contains('err')", timeout=20000); pg.wait_for_timeout(500)
    res["vider : message / programme envoyé vide / moniteur"] = [pg.inner_text('#upMsg'), len(bodies) > n0 and 'carte vide' in bodies[-1] and 'void loop() {\n}' in json.loads(bodies[-1])['code'], pg.evaluate("VBMoniteur.ouvert()")]
    res["erreurs JS"] = err
    print(json.dumps(res, ensure_ascii=False, indent=1))
    b.close()
