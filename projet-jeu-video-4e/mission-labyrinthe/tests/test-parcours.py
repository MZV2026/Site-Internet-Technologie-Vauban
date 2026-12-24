# Parcours élève sur une base simulée (aucun accès à Supabase) : python3 tests/test-parcours.py [dossier des captures]
# Deux postes en même temps, coupure du réseau, actualisation, bouton « Continuer », changement d'équipe.
import json, threading, http.server, functools, pathlib, sys
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright
racine = pathlib.Path(__file__).resolve().parents[3]; sortie = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(racine))); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_port}/projet-jeu-video-4e/mission-labyrinthe/index.html'
base = {'data': {}, 'maj': '2026-12-24T10:00:00.000001+00:00', 'n': 1, 'conflits': 0, 'panne': False, 'ap': [], 'jeton': 0, 'expire': False}
def supabase(route):
    q = route.request; u = urlparse(q.url); a = parse_qs(u.query); h = {'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*'}
    if q.method == 'OPTIONS': return route.fulfill(status=200, headers=h)
    if base['panne']: return route.abort()
    def j(d, c=200): route.fulfill(status=c, headers=h, content_type='application/json', body=json.dumps(d))
    if 'token' in u.path:
        base['jeton'] += 1
        if 'refresh_token' in u.query and base['expire']: return j({'msg': 'Invalid Refresh Token'}, 400)
        return j({'access_token': 'a', 'refresh_token': 'b', 'expires_in': 3600, 'user': {'id': 'u1'}})
    if 'logout' in u.path: return route.fulfill(status=204, headers=h)
    if 'project_approvals' in u.path: return j(base['ap'])
    if u.path.endswith('/projects'):
        if q.method == 'PATCH':
            if a.get('updated_at') != ['eq.' + base['maj']]: base['conflits'] += 1; return j([])
            base['data'] = json.loads(q.post_data)['project_data']; base['n'] += 1; base['maj'] = f"2026-12-24T10:00:00.{base['n']:06d}+00:00"; return j([{'updated_at': base['maj']}])
        return j([{'id': 'u1', 'project_name': 'Essai', 'project_data': base['data'], 'updated_at': base['maj']}])
    j({'message': 'absent'}, 404)
def ok(nom, v): print(('OK   ' if v else 'ÉCHEC'), nom); bilan.append(bool(v))
bilan = []; noms = lambda: [t['name'] for t in base['data']['tasks']]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); err = []
    def poste():
        g = b.new_context(viewport={'width': 1366, 'height': 768}).new_page(); g.on('pageerror', lambda e: err.append(str(e))); g.on('dialog', lambda d: d.accept()); g.route('**/*supabase.co/**', supabase); g.goto(URL)
        g.fill('#projectName', 'Essai'); g.fill('#projectPassword', 'motdepasse'); g.click('#loginProject'); g.wait_for_selector('#app:not(.hidden)'); return g
    def ajoute(g, n, cat='Programmation'): g.click('[data-tab=tasks]'); g.fill('#newTask', n); g.select_option('#newCat', cat); g.click('#addTask')
    fini = lambda g: g.wait_for_function("saveState!=='pending'&&!saveTimer&&!enCours")
    A, B = poste(), poste()
    ok('« Continuer » ouvre la fiche du jeu', A.inner_text('#continuer') == 'Compléter notre jeu →')
    ajoute(A, 'Poste 1'); ajoute(B, 'Poste 2'); fini(A); fini(B); ok('deux ajouts en même temps gardés', sorted(noms()) == ['Poste 1', 'Poste 2'] and base['conflits'] >= 1)
    A.evaluate('relever()'); A.wait_for_function("teamData().tasks.length===2"); ok('le poste 1 reçoit la tâche du poste 2', 'Poste 2' in A.inner_text('#taskList'))
    A.click('[data-tab=game]'); B.click('[data-tab=game]'); A.fill('#gameName', 'Le temple'); A.click('#saveGame'); fini(A)
    B.fill('#gameTheme', 'Égypte'); B.evaluate('relever()'); B.wait_for_function("document.getElementById('gameName').value==='Le temple'"); ok('saisie en cours non effacée', B.input_value('#gameTheme') == 'Égypte')
    B.click('#saveGame'); fini(B); ok('fiche du jeu réunie', base['data']['game']['name'] == 'Le temple' and base['data']['game']['theme'] == 'Égypte')
    base['panne'] = True; ajoute(A, 'Hors ligne'); A.wait_for_function("saveState==='error'"); base['panne'] = False; A.evaluate('relever()'); A.wait_for_function("saveState==='saved'"); ok('coupure du réseau : enregistré au retour', 'Hors ligne' in noms())
    A.evaluate("document.getElementById('newTask').value='Juste avant F5';addTask()"); A.reload(); A.wait_for_selector('#app:not(.hidden)'); fini(A); A.wait_for_timeout(900); fini(A)
    ok('actualisation : toujours connecté, même onglet', A.is_visible('#tasks')); ok('modification faite juste avant gardée, une seule fois', noms().count('Juste avant F5') == 1)
    for n, c in [('Dessiner les écrans', 'Graphisme et sons'), ('Dessiner le labyrinthe', 'Graphisme et sons'), ('Créer le personnage', 'Graphisme et sons'), ('Créer les boutons', 'Graphisme et sons'), ('Programmer les menus', 'Programmation'), ('Programmer les flèches', 'Programmation')]: ajoute(A, n, c); A.wait_for_timeout(5)
    fini(A); A.click('[data-tab=game]'); [A.fill('#' + i, v) for i, v in dict(gameGoal='Sortir', gameHero='Lina', timerDuration='90').items()]; A.select_option('#timerMode', index=1); A.click('#saveGame')
    A.click('[data-tab=home]'); ok('« Continuer » suit la prochaine action', A.inner_text('#continuer') == 'Vérifier nos tâches →'); A.screenshot(path=str(sortie / 'accueil.png')) if sortie else None
    A.click('#continuer'); ok('et ouvre le bon onglet', A.is_visible('#tasks')); fini(A)
    A.evaluate("authSession.expires_at=0;memo(SESSION,{nom:'Essai',session:authSession})"); j0 = base['jeton']; A.evaluate('Promise.all([loadApprovals(),lireProjet(),lireProjet()])'); ok('un seul renouvellement de session à la fois', base['jeton'] == j0 + 1)
    B.click('#switch'); B.wait_for_selector('#login:not(.hidden)'); B.reload(); B.wait_for_timeout(300); ok('« Changer d\'équipe » ferme bien la session', B.is_visible('#login'))
    base['expire'] = True; A.evaluate("authSession.expires_at=0;memo(SESSION,{nom:'Essai',session:authSession})"); A.reload(); A.wait_for_selector('#login:not(.hidden)'); ok('session trop ancienne : retour à la connexion', 'reconnectez' in A.inner_text('#authMessage'))
    ok('aucune erreur dans la page ' + str(err), not err)
sys.exit(0 if all(bilan) else 1)
