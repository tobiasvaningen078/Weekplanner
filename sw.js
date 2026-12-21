// Eerst het internet, en zonder verbinding de bewaarde versie.
const C='weekplanner';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon-agenda.png','manifest.webmanifest'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;if(e.request.url.endsWith('version.txt'))return;e.respondWith(fetch(e.request.mode=='navigate'?new Request(e.request.url,{cache:'no-cache'}):e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
