# Test de l'installation du programme pont depuis la page (carte simulée : faux chargeur optiboot, puis faux programme) :
# python3 vaublocks/tests/test-pont-installation.py vaublocks/index.html
import sys, pathlib, hashlib, re
from playwright.sync_api import sync_playwright
ici = pathlib.Path(__file__)
STUB = open(ici.with_name('test-scene.py')).read().split('STUB = """')[1].split('"""')[0]
CARTE = """
// une seule carte : le port refuse d'être ouvert deux fois ou fermé pendant une lecture, comme le vrai Web Serial
window.__flash=new Uint8Array(32768).fill(255);window.__pont=false;window.__muette=false;window.__ouvert=false;window.__bauds=[];
const port={async open(o){if(window.__ouvert)throw new Error('Failed to open: already open');window.__ouvert=true;window.__bauds.push(o.baudRate);let ctrl,buf=[],addr=0,boot=false;
  const send=a=>{try{ctrl.enqueue(new Uint8Array(a));}catch(e){}},txt=t=>send(new TextEncoder().encode(t));
  this.readable=new ReadableStream({start(c){ctrl=c;},async cancel(){await new Promise(r=>setTimeout(r,80));}});
  this.writable=new WritableStream({write:ch=>{if(!boot||window.__muette)return;for(const b of ch)buf.push(b);for(;;){if(!buf.length)return;const c=buf[0];let n=0,need={0x30:2,0x75:2,0x50:2,0x51:2,0x55:4}[c];
    if(c===0x64||c===0x74){if(buf.length<4)return;n=(buf[1]<<8)|buf[2];need=c===0x64?5+n:5;}if(!need){buf.shift();continue;}if(buf.length<need)return;const m=buf.splice(0,need);
    if(c===0x75)send([0x14,0x1e,0x95,0x0f,0x10]);else if(c===0x74)send([0x14,...window.__flash.slice(addr,addr+n),0x10]);
    else{if(c===0x55)addr=(m[1]|(m[2]<<8))*2;if(c===0x64)window.__flash.set(m.slice(4,4+n),addr);if(c===0x51)window.__pont=true;send([0x14,0x10]);}}}});
  this.t=setInterval(()=>{if(!boot)txt(window.__pont?'A,780,505,300,0,0,0;D,1,0,0,0,0,0,0\\n':'Luminosite : 350\\n');},40);this.boot=()=>{boot=true;};},
 async setSignals(){this.boot();},async close(){if(this.readable.locked||this.writable.locked)throw new TypeError('Cannot close a locked port');clearInterval(this.t);window.__ouvert=false;},addEventListener(){}};
let ok=[];Object.defineProperty(navigator,'serial',{value:{getPorts:async()=>ok,requestPort:async()=>{ok=[port];return port;}}});
"""
pp = pathlib.Path(sys.argv[1]).resolve(); res = {}
js = (pp.parent / 'vaublocks-pont-programme.js').read_text()
res["programme compilé à jour avec vaublocks_pont.ino"] = re.search(r'sha256 (\w+)', js)[1] == hashlib.sha256((pp.parent / 'pont/vaublocks_pont.ino').read_bytes()).hexdigest()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1400, "height": 1300}); err = []
    pg.on("pageerror", lambda e: err.append(str(e))); pg.add_init_script(CARTE)
    pg.route("**/*", lambda r: r.fulfill(body=STUB, content_type="text/javascript") if "blockly.min.js" in r.request.url else (r.fulfill(body="") if any(h in r.request.url for h in ["unpkg", "googleapis", "gstatic"]) else r.continue_()))
    pg.goto(pp.as_uri()); pg.check('input[name="montageMode"][value="scene"]'); pg.check('input[name="sceneBoard"][value="maquette"]'); pg.select_option('#maquetteSel', 'manette')
    for u, t in pg.evaluate("VB_TEST.insts().map(i=>[i.uid,i.type])"): pg.select_option('#port_' + u, 'A0' if t == 'joy' else 'D2')
    titre = lambda: pg.inner_text('.pup-head strong')
    pg.click('#pupConn'); pg.wait_for_timeout(300); res["autre programme : pendant la vérification"] = titre()
    pg.wait_for_selector('#pontPoser', timeout=8000); res["autre programme : après"] = [titre(), pg.inner_text('#pontMsg')]
    pg.locator('#scenePanel').screenshot(path='pont-absent.png')
    # carte muette : échec annoncé, puis nouvel essai réussi
    pg.evaluate("()=>{window.__muette=true;}"); pg.click('#pontPoser'); pg.wait_for_timeout(500); pg.wait_for_selector('#pontPoser', timeout=40000)
    res["carte muette"] = [pg.inner_text('#pontMsg'), pg.inner_text('#pontPoser')]
    pg.evaluate("()=>{window.__muette=false;}"); pg.click('#pontPoser')
    pg.wait_for_function("(document.getElementById('pontMsg')||{}).textContent?.startsWith('Envoi')", timeout=10000); pg.locator('#scenePanel').screenshot(path='pont-envoi.png')
    pg.wait_for_function("VBPont.etat()==='ok'", timeout=20000)
    res["mémoire de la carte = programme pont"] = pg.evaluate("()=>{const i=VBTeleverser.lireHex(VB_PONT_HEX);return i.length>3000&&i.every((x,k)=>x===window.__flash[k]);}")
    pg.wait_for_timeout(200); res["après installation"] = [titre(), pg.inner_text('.pup-joy .pup-val'), pg.locator('#pontPoser').count()]
    pg.click('#pupDisc'); pg.wait_for_timeout(500); res["déconnexion : port libéré, pupitre virtuel"] = [not pg.evaluate("window.__ouvert"), pg.locator('.pup-press').first.is_visible()]
    pg.click('#pupConn'); pg.wait_for_function("VBPont.etat()==='ok'", timeout=6000); res["reconnexion"] = titre()
    res["erreurs JS"] = err
    for k, v in res.items(): print(k, ":", v)
    b.close()
