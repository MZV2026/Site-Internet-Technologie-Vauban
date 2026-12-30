# Matrice 16 x 16 : les 16 câblages possibles, tous les blocs, missions 8 et 9 ; programmes exécutés dans MicroPython (WebAssembly)
# python3 robotique-projets/station-animaux/tests/test-matrice.py <site> <paquet @micropython/micropython-webassembly-pyscript>
import sys, re, pathlib, json, subprocess, threading, http.server, functools
from playwright.sync_api import sync_playwright
ici = pathlib.Path(__file__).parent; site, mp = [pathlib.Path(a).resolve() for a in sys.argv[1:3]]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(site))); threading.Thread(target=srv.serve_forever, daemon=True).start()
# simulateur commun, avec la webcam de test-missions.py et une matrice qui note chaque affichage
t = (ici / 'test-missions.py').read_text(); extra = re.search(r"\+ r'''\n(.*?)'''\ndef executer", t, re.S).group(1); FAUX = re.search(r"FAUX = '''(.*?)'''", t, re.S).group(1)
sim = (ici / 'microbit-simule.py').read_text().replace('T[0] > 6000', 'T[0] > 16000') + extra + '''
class Mat:
    def __init__(s, p, n): assert n == 256; s.p = p.n; s.l = [(0, 0, 0)] * n
    def __setitem__(s, k, v): assert type(k) is int and 0 <= k < 256 and len(v) == 3 and all(type(c) is int and 0 <= c <= 255 for c in v); s.l[k] = v
    def show(s): note('mat', s.p, list(s.l))
    def clear(s): s.l = [(0, 0, 0)] * 256; s.show()
ne.NeoPixel = lambda p, n: Mat(p, n) if n == 256 else NP(p, n)
def lettre(s, x, y):   # vraies lettres « L » et « I » du test
    return 9 if s.d == 'I' and x == 2 or s.d == 'L' and (x == 0 or y == 4 and x < 4) else 0
'''
def executer(code, scene=(), appuis=(), lettres=False):
    src = sim + ('\nImage.get_pixel = lettre\n' if lettres else '') + '\nAPPUIS = %r\nSCENE = %r\ng = {}\ntry:\n    exec(%s, g)\nexcept Fin: pass\nprint(repr(J))\n' % (list(appuis), list(scene), json.dumps(code.replace('while True:\n    pass', 'while True:\n    sleep(10)')))
    js = "import('%s/micropython.mjs').then(async m=>{const p=await m.loadMicroPython({stdout:x=>console.log(x),heapsize:32000000});p.runPython(require('fs').readFileSync(0,'utf8'));}).catch(e=>{console.log('ERREUR',e.message);process.exit(1)})" % mp
    r = subprocess.run(['node', '-e', js], input=src, capture_output=True, text=True, timeout=120); s = (r.stdout + r.stderr).strip()
    if r.returncode: print(s[-1500:]); sys.exit(1)
    return eval(s)
# 16 vraies matrices : coin de départ, sens de la première ligne, zigzag ou non ; chemin suivi par le fil, DEL après DEL
def chemin(cx, cy, vertical, zigzag):
    l = []
    for i in range(16):
        for j in range(16):
            j2 = 15 - j if zigzag and i % 2 else j; x, y = (i, j2) if vertical else (j2, i); l.append((15 - x if cx else x, 15 - y if cy else y))
    return l
MATRICES = [chemin(a, b, c, d) for d in (1, 0) for c in (0, 1) for a in (0, 1) for b in (0, 1)]
def vue(pixels, fil):
    g = [['.'] * 16 for _ in range(16)]
    for (x, y), c in zip(fil, pixels): g[y][x] = '#' if any(c) else '.'
    return '\n'.join(''.join(r) for r in g)
ok = lambda nom, c: (print(('OK   ' if c else 'FAUX ') + nom), c or sys.exit(1))
mats = lambda j: [e for e in j if e[1] == 'mat']
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream']); pg = b.new_page(viewport={'width': 1366, 'height': 900}); err = []
    pg.on('pageerror', lambda e: err.append(str(e))); pg.on('console', lambda m: err.append(m.text) if m.type == 'error' else None); pg.on('dialog', lambda d: d.accept())
    pg.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('blob:', 'data:')) else r.fulfill(body='')); pg.add_init_script(FAUX)
    U = f'http://127.0.0.1:{srv.server_port}/robotique-projets/station-animaux/'; pg.goto(U); pg.wait_for_timeout(900); pg.evaluate("Object.defineProperty(navigator,'usb',{value:{},configurable:true})")
    T = 'MISSIONS_TEST'; code = lambda: pg.evaluate(T + '.generer()'); buts = lambda: ''.join('X' if x['ok'] else '.' for x in pg.evaluate(T + '.etatButs()')); avis = lambda: pg.evaluate("[...document.querySelectorAll('#avis li')].map(e=>e.textContent)")
    poser = lambda js: (pg.evaluate("()=>{const {ws,prog,B,M,S,V,N,at}=MISSIONS_TEST;const d=at({...B('vb_setup',null,{DO:S(M('icone',{ICONE:'HAPPY'}))}),deletable:false},40,40);Blockly.serialization.workspaces.load(prog([d," + js + "]),ws)}"), pg.wait_for_timeout(300))
    aller = lambda n: (pg.click(f'#pas li:nth-child({n}) button'), pg.wait_for_timeout(300))
    # mission 8
    aller(8); print('M8 carte seule :', buts(), pg.inner_text('#numero')); pg.evaluate("document.querySelector('details').open=true"); pg.select_option('#carte', 'microbit'); print('M8 départ :', buts(), pg.inner_text('#numero'))
    # test de réglage : les 16 essais, sur les 16 matrices
    pg.click('#mtest'); pg.wait_for_timeout(900); env = pg.evaluate('envoye'); ok('programme de réglage envoyé, blocs de l’élève intacts', 'matrice_chercher()' in env and 'matrice_chercher' not in code()); print('    ', pg.inner_text('#etat'))
    j = executer(env, appuis=[(500 * i, 'a') for i in range(1, 16)]); F = [e[3] for e in mats(j)][1:]; lettres = [e[2] for e in j if e[1] == 'show']; ok('16 essais, lettres A à P', len(F) == 16 and ''.join(lettres) == 'ABCDEFGHIJKLMNOP')
    droit = vue([(1, 0, 0) if c == '1' else (0, 0, 0) for c in re.search(r'matrice_montrer\("([0-9A]{256})"', env).group(1)], [(i % 16, i // 16) for i in range(256)]); print(droit)
    bons = [[k for k, f in enumerate(F) if vue(f, m) == droit] for m in MATRICES]; ok('chaque matrice a un seul bon réglage, tous différents', all(len(x) == 1 for x in bons) and len({x[0] for x in bons}) == 16)
    # dans chaque réglage, le programme de l'élève s'affiche droit
    poser("at(M('ev_alerte',null,{DO:S(M('mat_image',{I:'attention'}),M('mat_cligne',null,{V:N(2)}),M('mat_eteint'))}),40,200)"); print('M8 blocs posés :', buts(), avis())
    vues = set()
    for m, x in zip(MATRICES, bons): pg.select_option('#msens', str(x[0])); vues.add(vue(mats(executer(code(), appuis=[(1000, 'radio', 'animal')]))[1][3], m))
    ok('image droite avec les 16 réglages', len(vues) == 1); print(vues.pop())
    pg.select_option('#msens', '0'); fil = chemin(0, 0, 0, 1); assert bons[0] == [0]
    j = mats(executer(code(), appuis=[(1000, 'radio', 'animal')])); print('    ', [(e[0], sum(any(c) for c in e[3])) for e in j]); ok('prise P2, 2 clignotements puis éteinte', j[0][2] == 2 and [any(map(any, e[3])) for e in j] == [False, True, False, True, False, True, False])
    # courant : toutes les DEL dans la teinte la plus gourmande, 20 mA par couleur à fond et 1 mA de repos par puce
    for lum in ('6', '15'):
        pg.select_option('#mlum', lum); poser("at(M('ev_alerte',null,{DO:S(M('mat_dessin',{D:'8'.repeat(256)}))}),40,200)"); mA = sum(sum(c) for c in mats(executer(code(), appuis=[(1000, 'radio', 'animal')]))[-1][3]) * 20 / 255 + 256; print(f'     lumière {lum} % : {mA:.0f} mA au plus'); assert mA < 1500
    pg.select_option('#mlum', '6')
    # texte : « LI » doit passer lisible
    poser("at(M('ev_alerte',null,{DO:S(M('mat_texte',{TXT:'LI',C:'255, 0, 0'}))}),40,200)"); f = [vue(e[3], fil) for e in mats(executer(code(), appuis=[(1000, 'radio', 'animal')], lettres=True))]; print('     texte :', len(f), 'images'); print(f[18])
    poser("at(M('ev_alerte',null,{DO:S(M('mat_dessin'))}),40,200)"); print('dessin vide :', buts(), avis())
    # dessiner à la souris, avec une autre encre, puis gommer
    pg.evaluate("scrollTo(0,0)")
    q = lambda k: pg.evaluate("k=>{const f=MISSIONS_TEST.ws.getAllBlocks().find(b=>b.type==='vb_mb_mat_dessin').getField('D'),r=(k<256?f.cases[k]:f.pots[k-256]).getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}", k); D = lambda: pg.evaluate("MISSIONS_TEST.ws.getAllBlocks().find(b=>b.type==='vb_mb_mat_dessin').getFieldValue('D')")
    pg.mouse.click(*q(256 + 4)); pg.mouse.move(*q(17)); pg.mouse.down(); [pg.mouse.move(*q(k)) for k in (18, 19, 20)]; pg.mouse.up(); a = D(); pg.mouse.click(*q(18)); pg.mouse.click(*q(256)); pg.mouse.click(*q(20)); ok('peindre, effacer, gommer', a[17:21] == '4444' and D()[16:22] == '040400' and D().strip('0') == '404')
    ok('le dessin est gardé après rechargement', (pg.wait_for_timeout(300), pg.reload(), pg.wait_for_timeout(900), D())[-1].strip('0') == '404'); print('M8 dessin :', buts()); pg.evaluate("Object.defineProperty(navigator,'usb',{value:{},configurable:true})")
    pg.click('#televerser'); pg.wait_for_timeout(900); print('M8 réussie :', buts(), pg.locator('#bravo:visible').count())
    [pg.click('#indice') for _ in range(3)]; pg.wait_for_timeout(300); pg.screenshot(path='mat-8.png', full_page=True)
    pg.evaluate("document.querySelector('details').open=true"); pg.select_option('#prise', '2'); pg.wait_for_timeout(200); poser("at(M('ev_alerte',null,{DO:S(M('mat_image',{I:'chat'}),M('ruban_tout'))}),40,200)"); print('même prise :', avis()); pg.select_option('#prise', '1'); pg.wait_for_timeout(200); print('prises différentes :', avis()); pg.screenshot(path='mat-reglages.png', full_page=True); pg.evaluate("document.querySelector('details').open=false")
    # mission 9 : la carte 1 envoie le nom, la carte 2 montre le bon animal
    aller(9); print('M9 départ :', buts()); poser("at(M('ev_animal',{A:'x'},{DO:S(M('ajoute'),M('previent_nom'))}),40,200)"); m = [e[2] for e in executer(code(), [(2000, 4000, 1), (6000, 8000, 2), (10000, 12000, 6)]) if e[1] == 'radio']; print('     carte 1 envoie :', m, buts()); ok('noms envoyés', m == ['animal 1', 'animal 2', 'animal 6']); pg.click('#televerser'); pg.wait_for_timeout(900)
    pg.click('text=Carte 2 : le panneau'); pg.wait_for_timeout(300); poser("at(M('ev_alerte',null,{DO:S(M('mat_animal'))}),40,200)"); c = code(); imgs = re.search(r'dessins_animaux = \((.*?)\n\)', c, re.S).group(1).split(); j = mats(executer(c, appuis=[(1000 + 1000 * k, 'radio', x) for k, x in enumerate(['animal 1', 'animal 2', 'animal 6', 'animal', 'animal x', 'animal 9'])]))[1:]
    num = [next(k for k, i in enumerate(imgs) if [c != '0' for c in i.strip('",')] == [any(e[3][fil.index((n % 16, n // 16))]) for n in range(256)]) for e in j]; ok('bon dessin, sinon panneau attention', num == [1, 2, 6, 0, 0, 0]); pg.click('#televerser'); pg.wait_for_timeout(900); print('M9 réussie :', buts(), pg.locator('#bravo:visible').count(), avis())
    [pg.click('#indice') for _ in range(3)]; pg.wait_for_timeout(300); pg.screenshot(path='mat-9.png', full_page=True)
    pg.evaluate("document.querySelector('details').open=true")
    for r in ('station', 'panneau'): pg.select_option('#poste', r); pg.wait_for_timeout(300); print('poste', r, ':', buts(), pg.inner_text('#consigne')[:70], pg.locator('#onglets:visible').count())
    # mode complet
    pg.goto(U + 'complet.html'); pg.wait_for_timeout(900); pg.click('text=Carte 2 : le panneau'); pg.select_option('#carte', 'mbreka'); pg.locator('.blocklyToolboxCategory', has_text='Matrice').click(); pg.wait_for_timeout(400); pg.screenshot(path='mat-complet.png'); pg.keyboard.press('Escape')
    c = pg.evaluate("()=>{const {poser,generer,prog,B,M,S,at}=STATION_TEST;poser(prog([at(B('vb_setup',null,{DO:S(M('mat',{P:'1',R:'9',A:'15'}),M('ruban',{P:'1'}),M('mat_texte',{TXT:'Été'}))}),0,0)]));return generer()}"); print([l for l in c.split('\n') if re.match(r'matrice(_lum|_sens)? =|matrice_texte\(', l)], avis()); print('erreurs :', err); b.close()
