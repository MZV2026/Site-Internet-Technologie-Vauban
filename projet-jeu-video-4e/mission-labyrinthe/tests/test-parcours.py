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
    def ajoute(g, n, cat='Programmation'): g.click('[data-tab=tasks]'); g.fill('#newTask', n); g.click(f'.fam:has([value="{cat}"])'); g.press('#newTask', 'Enter')
    fini = lambda g: g.wait_for_function("saveState!=='pending'&&!saveTimer&&!enCours")
    A, B = poste(), poste()
    ok('initiales demandées en premier', A.inner_text('#continuer') == 'Saisir nos initiales →' and A.is_visible('#iniA')); A.screenshot(path=str(sortie / 'initiales.png')) if sortie else None
    A.fill('#iniA', 'm.d'); A.fill('#iniB', 'MD'); A.press('#iniB', 'Enter'); ok('initiales identiques refusées', 'différentes' in A.inner_text('#elevesMsg')); A.fill('#iniB', 'lp'); A.press('#iniB', 'Enter'); fini(A); ok('initiales enregistrées', base['data']['eleves'] == {'a': 'MD', 'b': 'LP'} and 'LP' in A.inner_text('#elevesCard'))
    B.evaluate('relever()'); B.wait_for_function("teamData().eleves?.b==='LP'"); ok('initiales reçues sur l’autre poste', B.locator('#iniA').count() == 0)
    ok('« Continuer » ouvre la fiche du jeu', A.inner_text('#continuer') == 'Compléter notre jeu →')
    ajoute(A, 'Poste 1'); ajoute(B, 'Poste 2'); fini(A); fini(B); ok('deux ajouts en même temps gardés', sorted(noms()) == ['Poste 1', 'Poste 2'] and base['conflits'] >= 1)
    A.evaluate('relever()'); A.wait_for_function("teamData().tasks.length===2"); ok('le poste 1 reçoit la tâche du poste 2', 'Poste 2' in A.inner_text('#taskList'))
    A.click('[data-tab=game]'); B.click('[data-tab=game]'); A.fill('#gameName', 'Le temple'); A.click('#saveGame'); fini(A)
    B.fill('#gameTheme', 'Égypte'); B.evaluate('relever()'); B.wait_for_function("document.getElementById('gameName').value==='Le temple'"); ok('saisie en cours non effacée', B.input_value('#gameTheme') == 'Égypte')
    B.click('#saveGame'); fini(B); ok('fiche du jeu réunie', base['data']['game']['name'] == 'Le temple' and base['data']['game']['theme'] == 'Égypte')
    base['panne'] = True; ajoute(A, 'Hors ligne'); A.wait_for_function("saveState==='error'"); base['panne'] = False; A.evaluate('relever()'); A.wait_for_function("saveState==='saved'"); ok('coupure du réseau : enregistré au retour', 'Hors ligne' in noms())
    A.evaluate("showTab('tasks');document.getElementById('newTask').value='Juste avant F5';addTask()"); A.reload(); A.wait_for_selector('#app:not(.hidden)'); fini(A); A.wait_for_timeout(900); fini(A)
    ok('actualisation : toujours connecté, même onglet', A.is_visible('#tasks')); ok('modification faite juste avant gardée, une seule fois', noms().count('Juste avant F5') == 1)
    for n, c in [('Dessiner les écrans', 'Graphisme et sons'), ('Dessiner le labyrinthe', 'Graphisme et sons'), ('Créer le personnage', 'Graphisme et sons'), ('Créer les boutons', 'Graphisme et sons'), ('Programmer les menus', 'Programmation'), ('Programmer les flèches', 'Programmation')]: ajoute(A, n, c); A.wait_for_timeout(5)
    fini(A); A.click('[data-tab=game]'); [A.fill('#' + i, v) for i, v in dict(gameGoal='Sortir', gameHero='Lina', timerDuration='90').items()]; A.select_option('#timerMode', index=1); A.click('#saveGame')
    A.click('[data-tab=home]'); ok('« Continuer » suit la prochaine action', A.inner_text('#continuer') == 'Vérifier nos tâches →'); A.screenshot(path=str(sortie / 'accueil.png')) if sortie else None
    A.click('#continuer'); ok('et ouvre le bon onglet', A.is_visible('#tasks')); fini(A)
    # saisie des tâches : corriger, changer de famille, organiser
    P = lambda n: next(t for t in base['data']['tasks'] if t['name'] == n)
    ok('nouvelle tâche sans séance ni responsable', P('Poste 1')['session'] == 0 and P('Poste 1')['owner'] == '')
    ajoute(A, 'poste 1'); ok('doublon refusé', 'déjà' in A.inner_text('#taskMsg')); A.fill('#newTask', '')
    A.click('.ouvrir:text-is("Poste 1")'); A.fill('#editNom', 'Programmer le chrono'); B.click('[data-tab=tasks]'); B.evaluate('relever()'); B.wait_for_timeout(200); ajoute(B, 'Bloquer contre les murs'); fini(B); A.evaluate('relever()'); A.wait_for_function("teamData().tasks.some(t=>t.name.startsWith('Bloquer'))")
    ok('correction en cours gardée pendant une mise à jour', A.input_value('#editNom') == 'Programmer le chrono'); A.press('#editNom', 'Enter'); fini(A); ok('tâche renommée', 'Programmer le chrono' in noms() and 'Poste 1' not in noms())
    A.click('.ouvrir:text-is("Hors ligne")'); A.fill('#editNom', 'Assembler le jeu'); A.select_option('#editCat', 'Intégration et tests'); A.click('.edition .primary'); fini(A); ok('famille changée', P('Assembler le jeu')['cat'] == 'Intégration et tests')
    A.drag_and_drop('.task:has-text("Juste avant F5") .drag-handle', '.colonne.fam-t h3'); fini(A); ok('glisser vers une autre colonne', P('Juste avant F5')['cat'] == 'Intégration et tests')
    A.click('.ouvrir:text-is("Juste avant F5")'); A.fill('#editNom', 'Tester le jeu'); A.press('#editNom', 'Enter')
    for n, c in [('Programmer la victoire', 'Programmation'), ('Programmer la défaite', 'Programmation'), ('Programmer le bouton rejouer', 'Programmation'), ('Tester plusieurs parties', 'Intégration et tests'), ('Noter les sources des images', 'Graphisme et sons'), ('Choisir la musique', 'Graphisme et sons')]: ajoute(A, n, c)
    ok('compteur 17 sur 17', '17 points sur 17' in A.inner_text('#pointsReconnus')); A.click('#audit'); A.screenshot(path=str(sortie / 'taches.png'), full_page=True) if sortie else None
    A.click('#versPlanning'); ok('planning : tâches à placer annoncées', 'à placer' in A.inner_text('#aPlacer') and A.locator('#submitPlan').count() == 0)
    n = A.evaluate('teamData().tasks.length')
    for i in range(n):
        if i == n - 2 and sortie: A.screenshot(path=str(sortie / 'planning.png'), full_page=True)
        A.locator('#gantt select').nth(i).select_option(['a', 'b', 'both'][i % 3]); A.locator('#gantt .name').nth(i).locator('xpath=following-sibling::button[%d]' % (i % 6 + 1)).click()
    A.click('#submitPlan'); fini(A); ok('planning soumis', base['data']['planSubmitted'])
    A.click('[data-tab=home]'); ok('planning envoyé : la réalisation peut commencer', 'Vous pouvez commencer' in A.inner_text('#nextAction') and 'Commencer la réalisation' in A.inner_text('#continuer')); A.click('[data-tab=plan]')
    A.click('#rangerPlan'); fini(A); se = [t['session'] for t in base['data']['tasks']]; ok('ranger : lignes dans l’ordre des séances, soumission gardée', se == sorted(se) and base['data']['planSubmitted'])
    A.locator('#gantt .fait-case input').nth(0).check(); A.locator('#gantt .fait-case input').nth(1).check(); A.click('[data-tab=programming]'); A.locator('#programmingList .etats button:text-is("En cours")').nth(3).click(); fini(A)
    ok('états enregistrés, soumission gardée', [t['status'] for t in base['data']['tasks']].count('Terminé') == 2 and [t['status'] for t in base['data']['tasks']].count('En cours') == 1 and base['data']['planSubmitted']); A.screenshot(path=str(sortie / 'realisation.png'), full_page=True) if sortie else None
    B.evaluate('relever()'); B.wait_for_function('teamData().tasks.filter(estFinie).length===2'); ok('avancement reçu sur l’autre poste', True)
    A.click('[data-tab=plan]'); ok('charge de travail et tâches par séance', 'MD : ' in A.inner_text('#gantt .charge') and 'Élève 1' not in A.inner_text('#plan') and 'LP' in A.locator('#gantt select').first.inner_text() and 'tâches' in A.inner_text('#gantt .head >> nth=1')); A.screenshot(path=str(sortie / 'planning-suivi.png'), full_page=True) if sortie else None
    A.click('[data-tab=tasks]'); A.click('.ouvrir:text-is("Tester le jeu")'); A.fill('#editNom', 'Tester tout le jeu'); A.press('#editNom', 'Enter'); fini(A); ok('corriger un mot garde la soumission', base['data']['planSubmitted'])
    # planning validé puis modifié : la validation reste, l'écart est affiché ; « à reprendre » permet de soumettre de nouveau
    def decide(st): base['ap'] = [{'stage': 'planning', 'status': st, 'note': '', 'plan_submitted_at': base['data']['planSubmittedAt'], 'decided_at': base['data']['planSubmittedAt'], 'details': None, 'score': None}]; A.click('[data-tab=home]'); A.wait_for_function("effectiveApprovals().planning?.status==='%s'" % st)
    decide('approved'); av = A.inner_text('#percent'); A.click('[data-tab=plan]'); A.locator('#gantt .name').nth(2).locator('xpath=following-sibling::button[4]').click(); A.locator('#gantt select').nth(3).select_option('both'); ajoute(A, 'Ajouter un score'); fini(A)
    A.click('[data-tab=plan]'); ok('planning modifié : validation gardée, écarts affichés', base['data']['planSubmitted'] and '3 changements' in A.inner_text('#planSubmission') and 'validé' in A.inner_text('#planSubmission')); A.screenshot(path=str(sortie / 'ecarts.png'), full_page=True) if sortie else None
    A.click('[data-tab=home]'); ok('progression gardée', abs(int(A.inner_text('#percent').split()[0]) - int(av.split()[0])) <= 1 and 'Compléter le planning' in A.inner_text('#nextAction'))
    A.click('[data-tab=tasks]'); A.click('.ouvrir:text-is("Ajouter un score")'); A.click('.edition button:text-is("Supprimer")'); fini(A)
    decide('todo'); A.click('[data-tab=plan]'); A.locator('#gantt .name').nth(2).locator('xpath=following-sibling::button[2]').click(); fini(A); ok('à reprendre : nouvelle soumission possible', not base['data']['planSubmitted'])
    A.click('[data-tab=tasks]'); A.click('#audit'); A.click('[data-tab=plan]'); A.click('#submitPlan'); fini(A); ok('nouvelle référence', base['data']['planSubmitted'] and 'changement' not in A.inner_text('#planSubmission strong >> nth=0'))
    A.click('[data-tab=tests]'); A.click('.verif:has-text("Collisions")'); A.click('.verif:has-text("Déplacements")'); fini(A); ok('vérifications enregistrées', base['data']['tests'] == {'collisions': True, 'deplacements': True}); A.screenshot(path=str(sortie / 'verifications.png'), full_page=True) if sortie else None
    A.click('[data-tab=plan]'); ok('colonne Maison', 'Maison' in A.inner_text('#gantt') and 'Séance 6' not in A.inner_text('#gantt') and 'à la maison' in A.inner_text('#gantt')); A.emulate_media(media='print'); A.pdf(path=str(sortie / 'planning.pdf'), prefer_css_page_size=True, print_background=False) if sortie else None; A.emulate_media(media='screen')
    A.evaluate("while(teamData().tasks.length<MAX_TACHES)teamData().tasks.push({...teamData().tasks[0],id:Date.now()*1000+teamData().tasks.length,name:'Programmer une option avec un nom de tâche plutôt long '+teamData().tasks.length});renderAll()"); A.emulate_media(media='print'); pdf = A.pdf(prefer_css_page_size=True)
    import re; ok('20 tâches : deux exemplaires sur une page A4', len(re.findall(rb'/Type\s*/Page\b', pdf)) == 1); A.emulate_media(media='screen'); (sortie / 'planning-20.pdf').write_bytes(pdf) if sortie else None
    A.evaluate("authSession.expires_at=0;memo(SESSION,{nom:'Essai',session:authSession})"); j0 = base['jeton']; A.evaluate('Promise.all([loadApprovals(),lireProjet(),lireProjet()])'); ok('un seul renouvellement de session à la fois', base['jeton'] == j0 + 1)
    B.click('#switch'); B.wait_for_selector('#login:not(.hidden)'); B.reload(); B.wait_for_timeout(300); ok('« Changer d\'équipe » ferme bien la session', B.is_visible('#login'))
    base['expire'] = True; A.evaluate("authSession.expires_at=0;memo(SESSION,{nom:'Essai',session:authSession})"); A.reload(); A.wait_for_selector('#login:not(.hidden)'); ok('session trop ancienne : retour à la connexion', 'reconnectez' in A.inner_text('#authMessage'))
    ok('aucune erreur dans la page ' + str(err), not err)
sys.exit(0 if all(bilan) else 1)
