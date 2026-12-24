# Capteurs de la « 2e série » en mode Scène (vrai Blockly, carte simulée puis pupitre virtuel) :
# python3 vaublocks/tests/test-scene-capteurs.py vaublocks/index.html package   (dossier « package » : voir test-scene-blockly.py)
import sys, pathlib
from playwright.sync_api import sync_playwright
src = open(pathlib.Path(__file__).with_name('test-scene-blockly.py')).read()
bl = pathlib.Path(sys.argv[2]).resolve(); pp = pathlib.Path(sys.argv[1]).resolve()
exec(src[src.index('STUBSER = '):src.index('pp = ')]); exec(src[src.index('def route'):src.index('with sync_playwright')])
bad = 0
def ok(nom, vu, att):
    global bad; bad += vu != att; print('OK   ' if vu == att else 'ERREUR', nom, ':', vu, '' if vu == att else f'(attendu {att})')
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); pg = b.new_page(viewport={"width": 1900, "height": 1300}); err = []
    pg.on("pageerror", lambda e: err.append(str(e)) if 'already registered' not in str(e) else None); pg.on("console", lambda m: err.append(m.text) if m.type == 'error' and 'Failed to load' not in m.text else None)
    pg.add_init_script(STUBSER); pg.route("**/*", route); pg.goto(pp.as_uri()); pg.wait_for_timeout(700)
    pg.check('input[name="montageMode"][value="scene"]'); pg.check('input[name="sceneBoard"][value="libre"]')
    def montage(*mods):
        pg.evaluate("m=>{VB_TEST.insts().length=0;m.forEach(([t,p])=>VB_TEST.addInst(t,p));VB_TEST.refreshAll();}", mods); pg.evaluate("VB_TEST.drawPupitre()"); pg.wait_for_timeout(150)
        return {t: u for u, t in pg.evaluate("VB_TEST.insts().map(i=>[i.uid,i.type])")}
    # valeur vue par un script de la scène : « mettre [v] à (bloc) », avec le vrai bloc enregistré par Blockly
    def lit(typ, uid, **f):
        pg.evaluate("p=>Blockly.serialization.workspaces.load(p,Blockly.getMainWorkspace())", {"variables": [{"name": "v", "id": "v1"}], "blocks": {"blocks": [{"type": "sc_flag", "x": 20, "y": 20, "next": {"block": {"type": "variables_set", "fields": {"VAR": {"id": "v1"}}, "inputs": {"VALUE": {"block": {"type": typ, "fields": {"INST": uid, **f}}}}}}}]}})
        pg.wait_for_timeout(60); pg.evaluate("VBScene._test.greenFlag()"); pg.wait_for_timeout(120); return pg.evaluate("VBScene._test.values().v1")
    def carte(a, d): pg.evaluate("v=>{window.__v=v;}", 'A,' + ','.join(map(str, a)) + ';D,' + ','.join(map(str, d))); pg.wait_for_timeout(450)
    m = montage(['sharp', 'A1']); ok("un seul capteur choisi : pupitre / blocs", [pg.locator('#scPupitre .pup-c').count(), pg.evaluate("VB_TEST.sceneGroveCats()[0].contents.map(c=>c.type)")], [1, ['vb_sharp_cm', 'vb_sharp_raw']])
    m = montage(['sound', 'A0'], ['sharp', 'A1'], ['reflect', 'A2'], ['sen147', 'A3'], ['switch', 'D2'], ['microsw', 'D3'], ['touch', 'D4'], ['water', 'D5'], ['line', 'D6'], ['sen17', 'D7'])
    pup = lambda u: pg.inner_text(f'[data-val="{u}"]'); att = lambda: pg.wait_for_timeout(200)
    att(); ok("virtuel au départ : rien n'est détecté", [pup(m[k]) for k in ('switch', 'microsw', 'touch', 'water', 'line', 'sen17', 'sharp')], ['0 (BAS)', '0 (relâché)', '0 (rien)', '1 (sec)', '0 (blanc)', '1 (blanc)', '30 cm'])
    for k, t in (('water', 'vb_water_detect'), ('sen17', 'vb_sen17_black'), ('line', 'vb_line_black')):
        a = lit(t, m[k]); pg.check(f'[data-dig="{m[k]}"]'); ok(f"virtuel {k} : décoché / coché", [a, lit(t, m[k])], [False, True])
    for c in (4, 7, 12, 20, 29, 30): pg.locator(f'[data-cm="{m["sharp"]}"]').evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));}", str(c)); ok(f"virtuel Sharp {c} cm", lit('vb_sharp_cm', m['sharp']), c)
    pg.locator('#scPupitre').screenshot(path='pupitre-capteurs.png')
    tb = pg.evaluate("VB_TEST.sceneGroveCats()[0].contents.map(c=>c.type)"); ok("blocs proposés", len(tb), 14 - 1)
    pg.click('#pupConn'); pg.wait_for_function("VBPont.etat()==='ok'")
    carte([300, 300, 700, 100, 0, 0], [1, 1, 1, 0, 1, 0, 0])
    ok("ancien pont : mise à jour proposée, bruit non affiché", [pg.inner_text('#pontPoser'), pup(m['sound'])], ['⬆ Mettre à jour le programme pont', '—'])
    def bruit(moy, ampl): pg.evaluate("v=>{window.__v=v;}", f'A,{moy},300,700,100,0,0;D,1,1,1,0,1,0,0;M,{ampl},2,2,2,2,2'); pg.wait_for_timeout(450); return lit('vb_sound_level', m['sound'])
    ok("pont 2 : silence / voix / silence avec moyenne restée à 860", [bruit(450, 8), bruit(450, 494), bruit(860, 9)], [8, 494, 9])
    ok("pont 2 : plus de message, valeur au pupitre", [pg.locator('#pontPoser').count(), pup(m['sound'])], [0, '9 (moyenne 860)'])
    carte([300, 60, 700, 100, 0, 0], [1, 1, 1, 0, 1, 0, 0]); carte([300, 300, 700, 100, 0, 0], [1, 1, 1, 0, 1, 0, 0])
    ok("carte : Sharp brut / cm, réflexion / noir, gris / 1re couleur", [lit('vb_sharp_raw', m['sharp']), lit('vb_sharp_cm', m['sharp']), lit('vb_reflect_read', m['reflect']), lit('vb_reflect_black', m['reflect']), lit('vb_gris_read', m['sen147']), lit('vb_gris_c1', m['sen147'])], [300, int(12.08 * (300 * 5 / 1023) ** -1.058), 700, True, 100, False])
    T = [('vb_switch_on', 'switch', {'LEVEL': 'HIGH'}), ('vb_switch_on', 'switch', {'LEVEL': 'LOW'}), ('vb_micro_pressed', 'microsw', {}), ('vb_touch', 'touch', {}), ('vb_water_detect', 'water', {}), ('vb_line_black', 'line', {}), ('vb_sen17_black', 'sen17', {})]
    ok("carte : tout détecté", [lit(t, m[k], **f) for t, k, f in T], [True, False, True, True, True, True, True])
    carte([0] * 6, [0, 0, 0, 1, 0, 1, 0]); ok("carte : rien détecté", [lit(t, m[k], **f) for t, k, f in T], [False, True, False, False, False, False, False])
    pg.locator('#scPupitre').screenshot(path='pupitre-capteurs-carte.png')
    # Sharp trop près : la tension redescend sous 4 cm ; on garde 4 jusqu'à dépasser 10 cm
    def s(raw): carte([0, raw, 0, 0, 0, 0], [0] * 7); return lit('vb_sharp_cm', m['sharp'])
    ok("Sharp : 30, 8, 4 (il arrive), 7 et 8 (collé, faux), 4 (il ressort), 5, 6, 8 (vrais)", [s(r) for r in (60, 300, 560, 340, 300, 600, 450, 390, 300)], [30, 8, 4, 4, 4, 4, 5, 6, 8])
    ok("Sharp : objet qui touche 4 cm puis disparaît", [s(r) for r in (560, 340, 60, 300)], [4, 4, 30, 8])
    # télémètre à ultrasons : virtuel, pont n° 2 (mise à jour proposée), pont n° 3 (la page annonce la broche à la carte)
    m = montage(['ultra', 'D3'], ['led', 'D5']); u = m['ultra']
    pg.evaluate("()=>{window.__v='A,0,0,0,0,0,0;D,0,0,0,0,0,0,0;M,0,0,0,0,0,0';}"); pg.wait_for_timeout(300)
    ok("ultrasons, pont 2 : mise à jour proposée", ['télémètre' in pg.inner_text('#scPupitre'), pg.inner_text('#pontPoser'), pup(u)], [True, '⬆ Mettre à jour le programme pont', '—'])
    def us(c): pg.evaluate("v=>{window.__v=v;}", f'A,0,0,0,0,0,0;D,0,0,0,0,0,0,0;M,0,0,0,0,0,0;U,350,{c},350,350,350,350,350'); pg.wait_for_timeout(400); return [lit('vb_ultra_cm', u), pup(u)]
    ok("ultrasons, pont 3 : 27 / 350 / pas de réponse", [us(27), us(350), us(0)], [[27, '27 cm'], [350, '350 cm'], [0, '0 cm (pas de réponse)']])
    ok("ultrasons : broche annoncée, plus de message", ['U3' in pg.evaluate("window.__sent"), pg.locator('#pontPoser').count()], [True, 0])
    n = pg.evaluate("window.__sent.length"); pg.evaluate("VBPont._parse('VAUBLOCKS-PONT 3')"); pg.wait_for_timeout(150)
    ok("carte redémarrée : broche annoncée de nouveau", pg.evaluate("n=>window.__sent.slice(n)", n), ['U3'])
    n = pg.evaluate("window.__sent.length"); m = montage(['led', 'D3']); ok("télémètre retiré : broche libérée", pg.evaluate("n=>window.__sent.slice(n)", n), ['I3'])
    # DHT22 : pont n° 3 (mise à jour proposée), puis pont n° 4
    m = montage(['dht', 'D4'], ['ultra', 'D3']); h = m['dht']; u = m['ultra']; us(27)
    ok("DHT22, pont 3 : mise à jour proposée, ultrasons toujours lus", ['DHT22' in pg.inner_text('#scPupitre .pup-pont'), pup(h), pup(m['ultra'])], [True, '—', '27 cm'])
    def th(x): pg.evaluate("v=>{window.__v=v;}", 'A,0,0,0,0,0,0;D,0,0,0,0,0,0,0;M,0,0,0,0,0,0;U,350,27,350,350,350,350,350;T' + x); pg.wait_for_timeout(400); return [lit('vb_dht_temp', h), lit('vb_dht_hum', h), pup(h)]
    ok("DHT22, pont 4 : avant la mesure / 23,5 °C 45,6 % / -4,2 °C / pas de réponse", [th(''), th(',4,235,456'), th(',4,-42,800'), th(',4,-9999,-9999')], [[0, 0, 'mesure en cours…'], [23.5, 45.6, '23,5 °C · 45,6 %'], [-4.2, 80, '-4,2 °C · 80,0 %'], [0, 0, 'pas de réponse']])
    ok("DHT22 : broche annoncée, plus de message", ['C4' in pg.evaluate("window.__sent"), pg.locator('#pontPoser').count()], [True, 0]); th(',4,235,456'); pg.locator('#scPupitre').screenshot(path='pupitre-dht-carte.png')
    m = montage(['line5', 'D2'], ['moist', 'A0']); l5 = m['line5']
    def l(d): carte([540, 0, 0, 0, 0, 0], d + [0, 0]); return [lit('vb_line5_pos', l5), lit('vb_line5_count', l5), lit('vb_line5_read', l5, N='1')]
    ok("carte 5 capteurs (noir = 0) : n° 1 / milieu / n° 4 et 5 / tout noir", [l([0, 1, 1, 1, 1]), l([1, 1, 0, 1, 1]), l([1, 1, 1, 0, 0]), l([0] * 5)], [[80, 1, 1], [0, 1, 0], [-60, 2, 0], [0, 5, 1]])
    ok("humidité du sol", lit('vb_moist_read', m['moist']), 540)
    m = montage(['mline', 'A0']); ml = m['mline']
    def mk(v): carte([v, 0, 0, 0, 0, 0], [0] * 7); return [lit('vb_mline_pos', ml), lit('vb_mline_cross', ml), lit('vb_mline_lost', ml), pup(ml)]
    ok("Maker Line : gauche / milieu / droite / perdue à droite / perdue / croisement", [mk(102), mk(512), mk(921), mk(947), mk(77), mk(1000)], [[80, False, False, 'position 80 (102)'], [0, False, False, 'position 0 (512)'], [-80, False, False, 'position -80 (921)'], [-100, False, True, 'ligne perdue (947)'], [100, False, True, 'ligne perdue (77)'], [0, True, False, 'croisement (1000)']])
    m = montage(['line3', 'D3']); l3 = m['line3']
    def t(d): carte([0] * 6, [0] + d + [0, 0, 0]); return [lit('vb_line3_pos', l3), lit('vb_line3_count', l3), lit('vb_line3_read', l3, N='3')]
    ok("carte 3 capteurs (noir = 1) : gauche / milieu / droite / perdue", [t([1, 0, 0]), t([0, 1, 0]), t([0, 0, 1]), t([0, 0, 0])], [[50, 1, 0], [0, 1, 0], [-50, 1, 1], [100, 0, 0]])
    # mémoire du côté où la ligne est perdue, pendant qu'un script tourne
    pg.evaluate("p=>Blockly.serialization.workspaces.load(p,Blockly.getMainWorkspace())", {"variables": [{"name": "v", "id": "v1"}], "blocks": {"blocks": [{"type": "sc_flag", "next": {"block": {"type": "sc_forever", "inputs": {"DO": {"block": {"type": "variables_set", "fields": {"VAR": {"id": "v1"}}, "inputs": {"VALUE": {"block": {"type": "vb_line3_pos", "fields": {"INST": l3}}}}}}}}}}]}})
    carte([0] * 6, [0, 0, 0, 1, 0, 0, 0]); pg.click('#scFlag'); pg.wait_for_timeout(200); carte([0] * 6, [0] * 7); ok("ligne perdue à droite", pg.evaluate("VBScene._test.values().v1"), -100); pg.click('#scStop')
    pg.click('#pupDisc'); pg.wait_for_timeout(200); m = montage(['ultra', 'D4']); att(); a = lit('vb_ultra_cm', m['ultra']); pg.locator(f'[data-us="{m["ultra"]}"]').evaluate("e=>{e.value=42;e.dispatchEvent(new Event('input',{bubbles:true}));}"); ok("ultrasons au pupitre virtuel : départ / curseur à 42", [a, lit('vb_ultra_cm', m['ultra'])], [350, 42]); pg.locator('#scPupitre').screenshot(path='pupitre-ultrasons.png')
    m = montage(['dht', 'D4']); att(); a = [lit('vb_dht_temp', m['dht']), lit('vb_dht_hum', m['dht'])]
    for k, v in (('t', 31.5), ('h', 80)): pg.locator(f'[data-dht="{m["dht"]}"][data-k="{k}"]').evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));}", v)
    ok("DHT22 au pupitre virtuel", [a, lit('vb_dht_temp', m['dht']), lit('vb_dht_hum', m['dht'])], [[20, 50], 31.5, 80]); pg.locator('#scPupitre').screenshot(path='pupitre-dht.png')
    ok("bouton « Avancé » grisé", [pg.locator('.bientot').is_disabled(), pg.inner_text('.bientot').split()[-1]], [True, 'Bientôt'])
    m = montage(['line5', 'D2']); att(); ok("barrette virtuelle au départ", pup(m['line5']), '□ □ ■ □ □ · 0')
    ok("erreurs JS", err, []); print('TOUT EST CONFORME' if not bad else f'{bad} ERREUR(S)'); b.close()
