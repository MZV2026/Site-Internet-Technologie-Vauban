// Garde l'appli utilisable sans internet : version en ligne d'abord, copie du téléphone sinon.
// À chaque changement : augmenter CACHE ici et les « ?v= » dans index.html, pour ne jamais mélanger deux versions.
const CACHE='appli-bt-8';
const FICHIERS=['./','appli.js?v=8','icones.js?v=8','programme-compile.js?v=8','manifest.webmanifest','icone.svg','icone-192.png','../vaublocks/vaublocks-televerser.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'reload'})))));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('appli-bt-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put(e.request,c)));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));});
