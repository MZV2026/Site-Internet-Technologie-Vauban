# Test du téléversement transparent (Blockly simulé, serveur de compilation simulé, carte simulée par un faux chargeur optiboot) :
# python3 vaublocks/tests/test-televerser.py vaublocks/index.html
import sys, pathlib, json, random
from playwright.sync_api import sync_playwright
STUB = open(pathlib.Path(__file__).with_name('test-scene.py')).read().split('STUB = """')[1].split('"""')[0]
# faux chargeur d'amorçage optiboot : répond aux commandes STK500 et garde la mémoire programmée
FAKE = """
window.__flash=new Uint8Array(32768).fill(255);window.__cmds=[];window.__ports=[];
function fakePort(){let ctrl=null,buf=[],addr=0,prog=false;const send=a=>ctrl&&ctrl.enqueue(new Uint8Array(a));
 const handle=()=>{if(window.__baudOK&&window.__baudOK!==window.__baud){buf=[];return;}for(;;){if(!buf.length)return;const c=buf[0];let need={0x30:2,0x75:2,0x50:2,0x51:2,0x55:4}[c];
  if(c===0x64||c===0x74){if(buf.length<4)return;const n=(buf[1]<<8)|buf[2];need=c===0x64?5+n:5;}if(!need){buf.shift();continue;}if(buf.length<need)return;const m=buf.splice(0,need);window.__cmds.push(c);
  if(c===0x30&&window.__flaky&&!window.__late){window.__late=1;setTimeout(()=>send([0x14,0x10]),300);continue;}
  if(c===0x64&&window.__flaky&&!window.__dropped){window.__dropped=1;continue;}
  if(c===0x30||c===0x50||c===0x51)send([0x14,0x10]);else if(c===0x75)send([0x14,0x1e,0x95,0x0f,0x10]);else if(c===0x55){addr=(m[1]|(m[2]<<8))*2;send([0x14,0x10]);}
  else if(c===0x64){const n=(m[1]<<8)|m[2];for(let i=0;i<n;i++)window.__flash[addr+i]=m[4+i];send([0x14,0x10]);}
  else if(c===0x74){const n=(m[1]<<8)|m[2];send([0x14,...window.__flash.slice(addr,addr+n),0x10]);}}};
 return {async open(o){window.__baud=o.baudRate;this._r=null;this._w=null;buf=[];},async close(){},async setSignals(s){window.__dtr=(window.__dtr||[]).concat([s.dataTerminalReady]);},
  get readable(){return this._r||(this._r=new ReadableStream({start(c){ctrl=c;}}));},
  get writable(){return this._w||(this._w=new WritableStream({write(ch){for(const b of ch)buf.push(b);handle();}}));},addEventListener(){}};}
let granted=[];Object.defineProperty(navigator,'serial',{value:{getPorts:async()=>granted,requestPort:async()=>{const p=fakePort();granted=[p];window.__prompts=(window.__prompts||0)+1;return p;}}});
"""
random.seed(3)
data = bytes(random.randrange(256) for _ in range(1000))
def hexline(addr, chunk, typ=0):
    rec = [len(chunk), addr >> 8, addr & 255, typ] + list(chunk)
    return ':' + ''.join('%02X' % b for b in rec) + '%02X' % ((-sum(rec)) & 255)
HEX = '\n'.join(hexline(a, data[a:a + 16]) for a in range(0, len(data), 16)) + '\n:00000001FF\n'
pp = pathlib.Path(sys.argv[1]).resolve()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1400, "height": 1000}); err = []; sent = []
    pg.on("pageerror", lambda e: err.append(str(e)))
    pg.add_init_script(FAKE)
    def route(r):
        u = r.request.url
        if "blockly.min.js" in u: return r.fulfill(body=STUB, content_type="text/javascript")
        if "compilation.test" in u:
            body = json.loads(r.request.post_data or '{}'); sent.append(body)
            if 'ERREUR' in body.get('code', ''): return r.fulfill(json={"ok": False, "erreurs": "programme.ino:7:3: error: 'ERREUR' was not declared in this scope"}, headers={"Access-Control-Allow-Origin": "*"})
            return r.fulfill(json={"ok": True, "hex": HEX, "taille": 1000, "max": 32256}, headers={"Access-Control-Allow-Origin": "*"})
        if any(h in u for h in ["unpkg", "googleapis", "gstatic"]): return r.fulfill(body="")
        r.continue_()
    pg.route("**/*", route)
    pg.goto(pp.as_uri()); res = {}
    pg.click('#upload'); res["sans serveur : message"] = pg.inner_text('#upMsg')
    pg.evaluate("localStorage.setItem('vb-serveur','https://compilation.test')"); pg.reload()
    pg.click('#upload'); pg.wait_for_function("document.querySelector('.uploadbar').classList.contains('ok')||document.querySelector('.uploadbar').classList.contains('err')", timeout=20000)
    res["1er téléversement : message"] = pg.inner_text('#upMsg')
    res["mémoire de la carte = programme compilé"] = pg.evaluate("n=>{const f=window.__flash;return Array.from(f.slice(0,n))}", len(data)) == list(data)
    res["vitesse (bauds), redémarrage DTR"] = [pg.evaluate("window.__baud"), pg.evaluate("window.__dtr")]
    res["commandes : synchro, signature, programmation, lecture, fin"] = [pg.evaluate("[0x30,0x75,0x50,0x64,0x74,0x51].map(c=>window.__cmds.includes(c))")]
    res["carte envoyée au serveur"] = sent[-1]["carte"]; res["code envoyé contient setup()"] = "void setup()" in sent[-1]["code"]
    pg.locator('#codePanel').screenshot(path='televerser-ok.png')
    pg.click('#upload'); pg.wait_for_timeout(300); pg.wait_for_function("document.querySelector('.uploadbar').classList.contains('ok')||document.querySelector('.uploadbar').classList.contains('err')", timeout=20000)
    res["2e téléversement : fenêtre de choix du port / message"] = ["aucune (port déjà autorisé)" if pg.evaluate("window.__prompts") == 1 else "redemandée", pg.inner_text('#upMsg')]
    pg.evaluate("()=>{window.__forceErr=1}")
    pg.route("**/compilation.test/**", lambda r: r.fulfill(json={"ok": False, "erreurs": "programme.ino:7:3: error: 'x' was not declared in this scope"}, headers={"Access-Control-Allow-Origin": "*"}))
    pg.click('#upload'); pg.wait_for_timeout(800)
    res["erreur de compilation : message / détail visible"] = [pg.inner_text('#upMsg'), pg.is_visible('#upErr')]
    pg.locator('#codePanel').screenshot(path='televerser-erreur.png')
    # carte capricieuse : réponse de synchronisation en retard puis une réponse perdue pendant l'écriture → reprise automatique
    pg.unroute("**/compilation.test/**")
    pg.evaluate("()=>{window.__flash.fill(255);window.__flaky=1;window.__late=0;window.__dropped=0;}")
    pg.click('#upload'); pg.wait_for_function("document.querySelector('.uploadbar').classList.contains('ok')||document.querySelector('.uploadbar').classList.contains('err')", timeout=30000)
    res["carte capricieuse : message / mémoire correcte"] = [pg.inner_text('#upMsg'), pg.evaluate("n=>Array.from(window.__flash.slice(0,n))", len(data)) == list(data)]
    res["erreurs JS"] = err
    for k, v in res.items(): print(k, ":", v)
    # Nano : le bon chargeur (115 200 ou 57 600 bauds) est trouvé tout seul, puis retenu
    pg.unroute("**/compilation.test/**"); fini = "document.querySelector('.uploadbar').classList.contains('ok')||document.querySelector('.uploadbar').classList.contains('err')"
    pg.click('.board-card[data-board="seeed"]')
    for bauds in (57600, 115200):
        essais = []
        for _ in range(2):
            pg.evaluate("b=>{window.__baudOK=b;window.__dtr=[];window.__flash.fill(255);}", bauds); pg.click('#upload'); pg.wait_for_timeout(300); pg.wait_for_function(fini, timeout=30000)
            essais.append([pg.inner_text('#upMsg')[:12], pg.evaluate("window.__baud"), pg.evaluate("window.__dtr.length/2"), pg.is_checked('#nanoOld')])
        print(f"Nano, chargeur à {bauds} bauds : [message, vitesse, essais, case ancien chargeur] au 1er puis au 2e envoi :", essais, "/ carte envoyée au serveur :", sent[-1]["carte"])
    print("erreurs JS :", err)
    b.close()
