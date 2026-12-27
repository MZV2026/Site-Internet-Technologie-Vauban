# Test du mode Scène dans Chrome sans connexion (Blockly simulé) : python3 vaublocks/tests/test-scene.py vaublocks/index.html
import sys, pathlib, json
from playwright.sync_api import sync_playwright
page_path = pathlib.Path(sys.argv[1]).resolve()
STUB = """
window.__live={blocks:{blocks:[]}};window.Blockly={Msg:{},Blocks:{},setLocale(){},Themes:{Zelos:{}},Theme:{defineTheme:()=>({})},
FieldDropdown:class{constructor(o){this.o=o}},FieldLabel:class{constructor(t){this.t=t}},Events:{isEnabled:()=>true,disable(){},enable(){},CLICK:'click'},svgResize(){},
defineBlocksWithJsonArray(a){window.__defs=a;},serialization:{workspaces:{save(){return window.__live;},load(){}}},
inject(){window.__blocks=[];return {getTopBlocks:()=>[],getAllBlocks:()=>window.__blocks,addChangeListener(){},clear(){},registerToolboxCategoryCallback(){},updateToolbox(t){window.__toolbox=t;},scrollCenter(){}};}};
"""
N=lambda v:{"shadow":{"type":"math_number","fields":{"NUM":v}}}
T=lambda v:{"shadow":{"type":"text","fields":{"TEXT":v}}}
def chain(*bs):
    for a,b in zip(bs,bs[1:]): a["next"]={"block":b}
    return bs[0]
def blk(t,i="x",**kw): d={"type":t,"id":i+t}; d.update(kw); return d
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1400, "height": 1100}); errors=[]
    pg.on("pageerror", lambda e: errors.append(str(e)))
    def route(r):
        u=r.request.url
        if "blockly.min.js" in u: r.fulfill(body=STUB, content_type="text/javascript")
        elif "unpkg.com" in u or "googleapis" in u or "gstatic" in u: r.fulfill(body="", content_type="text/javascript")
        else: r.continue_()
    pg.route("**/*", route); pg.goto(page_path.as_uri())
    pg.check('input[name="montageMode"][value="scene"]')
    print("blocs définis :", len(pg.evaluate("window.__defs")), "| catégories :", [c["name"] for c in pg.evaluate("window.__toolbox")["contents"]])
    def setprog(prog): pg.evaluate("p=>{window.__live={blocks:{blocks:p}};VBScene._test.dirty();}", prog)
    def frames(n): pg.evaluate("n=>{for(let i=0;i<n;i++)VBScene._test.step();VBScene._test.render();}", n)
    sp = lambda: pg.evaluate("()=>{const s=VBScene._test.project().sprites[0];return [Math.round(s.x),Math.round(s.y),s.dir,s.say||''];}")
    # 1. drapeau : aller à 0,0 puis répéter 10 fois avancer de 10
    rep = blk("sc_repeat","a",inputs={"TIMES":N(10),"DO":{"block":blk("sc_move","a",inputs={"STEPS":N(10)})}})
    setprog([chain(blk("sc_flag","a"),blk("sc_goto_xy","a",inputs={"X":N(0),"Y":N(0)}),rep)])
    pg.click("#scFlag"); frames(15); print("1. répéter 10 × avancer 10 :", sp())
    # 2. touche flèche gauche : s'orienter à -90 et avancer 30
    setprog([chain(blk("sc_key","k",fields={"KEY":"ArrowLeft"}),blk("sc_point_dir","k",inputs={"DIR":N(-90)}),blk("sc_move","k",inputs={"STEPS":N(30)}))])
    pg.focus("#stage canvas"); pg.keyboard.press("ArrowLeft"); frames(3); print("2. flèche gauche :", sp())
    # 3. labyrinthe : couleur noire touchée contre un mur
    pg.click('[data-tab="backdrops"]'); pg.click('[data-lib="backdrop"]'); pg.click('.sc-lib [data-item="5"]'); pg.wait_for_timeout(300)
    r = pg.evaluate("()=>{const t=VBScene._test,s=t.project().sprites[0];s.x=-134;s.y=60;const mur=t.touchingColor(s,'#000000');s.size=50;s.x=-174;s.y=110;const libre=t.touchingColor(s,'#000000');s.x=160;s.y=-125;s.size=40;const arr=t.touchingColor(s,'#2e9e4f');s.size=100;return [mur,libre,arr];}")
    print("3. noir touché (mur / couloir) , vert touché (arrivée) :", r)
    # 4. message + variable + dire
    setprog([chain(blk("sc_flag","m"),blk("variables_set","m",fields={"VAR":{"id":"v1"}},inputs={"VALUE":N(0)}),blk("sc_broadcast","m",fields={"MSG":"message1"})),
             chain(blk("sc_receive","r",fields={"MSG":"message1"}),blk("math_change","r",fields={"VAR":{"id":"v1"}},inputs={"DELTA":N(5)}),blk("sc_say","r",inputs={"MSG":{"block":blk("sc_join","r",inputs={"A":T("score : "),"B":{"block":blk("variables_get","r",fields={"VAR":{"id":"v1"}})}})}}))])
    pg.evaluate("()=>{const p=VBScene._test.project();p.vars=[{id:'v1',name:'score'}];const s=p.sprites[0];s.x=-185;s.y=110;}")
    pg.click("#scFlag"); frames(4); print("4. message + variable :", sp())
    # 5. deux lutins qui se touchent + premier plan
    pg.click('[data-tab="sprites"]'); pg.click('[data-lib="sprite"]'); pg.click('.sc-lib [data-item="1"]'); pg.wait_for_timeout(300)
    r = pg.evaluate("()=>{const t=VBScene._test,[a,b]=t.project().sprites;b.x=a.x+20;b.y=a.y;const oui=t.touchingSprite(a,b);b.x=a.x+150;return [t.project().sprites.length,oui,t.touchingSprite(a,b),t.cur()===b.id];}")
    print("5. 2 lutins, se touchent / ne se touchent plus, nouveau lutin sélectionné :", r)
    pg.evaluate("()=>{const [a,b]=VBScene._test.project().sprites;b.x=60;b.y=-40;a.say='Bonjour, je suis Vauby !';VBScene._test.render();}")
    pg.locator("#scenePanel").screenshot(path="scene.png"); pg.locator("#spritesPanel").screenshot(path="lutins.png")
    # 6. stop tout
    setprog([chain(blk("sc_flag","f"),blk("sc_forever","f",inputs={"DO":{"block":blk("sc_turn_right","f",inputs={"DEG":N(15)})}}))])
    pg.click("#scFlag"); frames(5); n1=pg.evaluate("document.getElementById('scFlag').classList.contains('sc-running')"); pg.click("#scStop"); frames(2)
    print("6. boucle infinie en cours puis stop :", n1, pg.evaluate("document.getElementById('scFlag').classList.contains('sc-running')"))
    pg.check('input[name="montageMode"][value="libre"]'); print("7. retour mode libre, scène masquée :", not pg.locator("#scenePanel").is_visible())
    pg.screenshot(path="page-scene.png")
    print("erreurs JS :", errors); b.close()
