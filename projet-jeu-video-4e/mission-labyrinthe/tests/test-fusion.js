// Fusion du travail de deux postes : node tests/test-fusion.js (depuis mission-labyrinthe/)
const assert = require('assert'); require('../fusion.js'); const F = globalThis.fusionnerProjets;
const T = (id, o) => ({ id, name: 'T' + id, cat: 'P', owner: 'a', session: 1, duration: 1, ...o }), c = x => JSON.parse(JSON.stringify(x));
const B = { game: { name: 'Jeu', goal: '' }, tasks: [T(1), T(2), T(3)], history: [{ date: 'd', msg: 'début' }], auditDone: true, missing: [], planSubmitted: false, planSubmittedAt: null };
const ids = r => r.tasks.map(t => t.id).join();
let L = c(B), D = c(B); L.tasks.push(T(4)); D.tasks.push(T(5)); L.auditDone = D.auditDone = false; L.history.unshift({ k: 'x', t: 2, msg: 'l' }); D.history.unshift({ k: 'y', t: 1, msg: 'd' });
let r = F(B, L, D); assert.equal(r.tasks.length, 5); assert.equal(r.history.map(h => h.msg).join(), 'l,d,début'); assert.equal(r.auditDone, false);
L = c(B); D = c(B); L.tasks.splice(0, 1); D.tasks[1].session = 4; r = F(B, L, D); assert.equal(ids(r), '2,3'); assert.equal(r.tasks[0].session, 4);
L = c(B); D = c(B); L.tasks[0].owner = 'b'; D.tasks[0].session = 3; r = F(B, L, D); assert.deepEqual([r.tasks[0].owner, r.tasks[0].session], ['b', 3]);
L = c(B); D = c(B); L.tasks.reverse(); D.tasks.push(T(9)); r = F(B, L, D); assert.equal(ids(r), '3,2,1,9');
L = c(B); D = c(B); L.game.name = 'A'; D.game.goal = 'but'; r = F(B, L, D); assert.deepEqual(r.game, { name: 'A', goal: 'but' });
L = c(B); D = c(B); L.tasks[0].session = 5; D.planSubmitted = true; D.planSubmittedAt = 'x'; D.planRef = [{ id: 1, session: 1 }]; r = F(B, L, D); assert.equal(r.planSubmitted, true); assert.equal(r.planRef[0].session, 1); assert.equal(r.tasks[0].session, 5); // écart gardé
r = F(B, B, D); assert.equal(r.planSubmitted, true); assert.deepEqual(F(D, D, D), D);
{ const S = c(B); S.planSubmitted = true; S.planSubmittedAt = 'x'; L = c(S); D = c(S); L.tasks[0].name = 'Titre'; D.game.name = 'Z'; r = F(S, L, D); assert.equal(r.planSubmitted, true); assert.equal(r.auditDone, true); } // simple correction pendant que l'autre poste écrit
L = c(B); D = c(B); L.tests = { chrono: true }; D.tests = { fin: true }; assert.deepEqual(F(B, L, D).tests, { fin: true, chrono: true });
{ const S = c(B); L = c(S); D = c(S); L.tasks[0].status = 'Terminé'; L.tasks.reverse(); D.planSubmitted = true; D.planSubmittedAt = 'x'; r = F(S, L, D); assert.equal(r.planSubmitted, true); assert.equal(r.tasks[2].status, 'Terminé'); } // avancement et ordre ne remettent pas le planning en cause
L = c(B); D = c(B); L.eleves = { a: 'MD', b: '' }; D.eleves = { a: 'MD', b: 'LP' }; assert.deepEqual(F({ ...B, eleves: { a: 'MD', b: '' } }, L, D).eleves, { a: 'MD', b: 'LP' });
console.log('fusion : OK');
