// ============================================================
// Mission Labyrinthe — fusion du travail de deux postes
// base   : dernier état connu du projet en ligne
// local  : état sur ce poste ; distant : état en ligne, modifié par l'autre poste
// Chaque modification est gardée ; si les deux postes ont changé la même
// information, celle du poste qui enregistre l'emporte.
// Essais : tests/test-fusion.js
// ============================================================
(function (global) {
  'use strict';
  const egal = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
  const choix = (b, l, d) => egal(l, b) ? d : l;
  function champs(b, l, d) {
    const o = {};
    new Set([...Object.keys(d || {}), ...Object.keys(l || {})]).forEach(k => { const v = choix((b || {})[k], (l || {})[k], (d || {})[k]); if (v !== undefined) o[k] = v; });
    return o;
  }
  function taches(B, L, D) {
    const par = T => new Map(T.map(t => [String(t.id), t])), b = par(B), l = par(L), d = par(D);
    const reste = id => l.has(id) && d.has(id) || !b.has(id); // supprimée sur un poste : supprimée
    const communs = T => T.map(t => String(t.id)).filter(id => b.has(id) && l.has(id) && d.has(id));
    const ordreLocal = !egal(communs(L), communs(B)), un = ordreLocal ? L : D, deux = ordreLocal ? D : L;
    const ids = [...new Set([...un, ...deux].map(t => String(t.id)))].filter(reste);
    return ids.map(id => l.has(id) && d.has(id) ? champs(b.get(id), l.get(id), d.get(id)) : l.get(id) || d.get(id));
  }
  function historique(B, L, D) {
    const cle = h => h.k || h.date + '|' + h.msg, vus = new Set(D.map(cle)), connus = new Set(B.map(cle));
    return L.filter(h => !vus.has(cle(h)) && !connus.has(cle(h))).concat(D).sort((a, b) => (b.t || 0) - (a.t || 0)).slice(0, 300);
  }
  function fusionner(base, local, distant) {
    const B = base || {}, L = local, D = distant, T = x => x.tasks || [], r = champs(B, L, D);
    r.game = champs(B.game, L.game, D.game);
    if (L.eleves || D.eleves) r.eleves = champs(B.eleves, L.eleves, D.eleves);
    if (L.tests || D.tests) r.tests = champs(B.tests, L.tests, D.tests);
    r.tasks = taches(T(B), T(L), T(D));
    r.history = historique(B.history || [], L.history || [], D.history || []);
    // La vérification et la soumission ne valent que pour la liste de tâches sur laquelle elles ont été faites.
    // Si aucun des deux postes n'y a touché depuis la dernière lecture, elles restent telles quelles.
    const qui = k => !egal(L[k], B[k]) ? L : !egal(D[k], B[k]) ? D : null, tri = x => T(x).map(t => t.id + t.cat + t.name).sort();
    const a = qui('auditDone'); if (a) r.auditDone = !!a.auditDone && egal(tri(r), tri(a)); r.missing = r.auditDone ? (a || D).missing || [] : [];
    // Le planning envoyé garde sa copie (planRef) : les changements de l'autre poste apparaissent comme des écarts.
    const p = qui('planSubmittedAt'); if (p) { r.planSubmitted = !!p.planSubmitted; r.planSubmittedAt = r.planSubmitted ? p.planSubmittedAt : null; r.planRef = r.planSubmitted ? p.planRef || null : null; }
    return r;
  }
  global.fusionnerProjets = fusionner;
})(typeof window === 'undefined' ? globalThis : window);
